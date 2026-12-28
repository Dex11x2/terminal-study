// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "CSS: مين بيكسب ومساحة كل عنصر",
      pre: [
        { to: "css/<!doctype html>", why: R`ملف الـ CSS بيتربط من الـ head بـ link` },
      ],
      projects: [
        { lvl: "صغير",
          dir: "menu-card",
          t: R`كارت منيو بملف CSS خارجي`,
          site: 1,
          pic: "menu-card",
          what: R`مطعم الزيتونة (متخيل) بيطبع منيو صغير بيتحط مع كل أوردر توصيل. السفرة والأطباق جاهزين، والمنيو نفسه لسه كلام من غير شكل. هتربط بيه ملف CSS خارجي وتلبّسه:
• في [[index.html]]: سطر [[<link>]] لملف [[css/style.css]] بعد [[page.css]]، و [[class="card"]] على [[<main>]]، و [[class="btn"]] على الزرار. ومتغيّرش حاجة تانية.
• [[box-sizing: border-box]] على كل العناصر.
• الكارت عرضه 320px، وجواه 24px، وحده 2px زيتوني [[#3a4a1e]]، وأركانه 16px، وكلامه [[#2e2a1c]] في النص.
• العنوان 28px أخضر [[#4a6018]]، والفقرات [[line-height: 1.7]].
• الزرار كبسولة لونها شطة [[#a8391f]] وكلامه أبيض تقيل، ولونه بيغمق لـ [[#86290f]] مع الماوس، وحواليه إطار واضح مع الـ Tab.
من دروس «مقدمة CSS» و «selectors» و «box model».`,
          tree: R`menu-card/ | فولدر الموقع
  index.html | المنيو كله. جاهز، وعليك فيه سطر و class مرتين
  css/ | ملفات الشكل، في ملفين | السفرة حاجة والمنيو حاجة: تقدر تاخد style.css لوحده وتحطه على منيو تاني
    page.css | السفرة والأطباق ومكان المنيو. جاهز ومتلمسهوش
    style.css | شكل المنيو. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    cloth.svg | مربع واحد من مفرش الخيامية، وبيتكرر
    foul.svg | طبق الفول والعيش
    taameya.svg | الطعمية والسلطة والطحينة
    logo.svg | غصن الزيتون: اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/style.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>منيو التوصيل | مطعم الزيتونة</title>
  <link rel="stylesheet" href="css/page.css">
</head>
<body>
  <img src="images/foul.svg" alt="" width="420" height="520">

  <main>
    <img src="images/logo.svg" alt="لوجو المطعم: غصن زيتون في دايرة" width="120" height="120">
    <h1>مطعم الزيتونة</h1>
    <p>أكل بيتي كل يوم، من ٨ الصبح لـ ١٢ بالليل. والتوصيل ببلاش لحد باب البيت.</p>
    <ul>
      <li>فول بزيت الزيتون <span>٢٥</span></li>
      <li>طعمية بالسمسم <span>٢٠</span></li>
      <li>ملوخية بالفراخ <span>١٢٠</span></li>
      <li>ورق عنب بالليمون <span>٩٠</span></li>
      <li>سلطة بلدي <span>١٥</span></li>
    </ul>
    <p>الأسعار بالجنيه. كلّمنا على <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    <button type="button">اطلب دلوقتي</button>
  </main>

  <img src="images/taameya.svg" alt="" width="420" height="520">
</body>
</html>
~~~

~~~css css/page.css
/* جاهز، ومتلمسهوش: السفرة والأطباق ومكان المنيو عليها. مفيش هنا أي شكل للمنيو نفسه: ده شغلك في style.css */

body { min-height: 100vh; margin: 0; background: #20395a url("../images/cloth.svg"); display: grid; grid-template-columns: 1fr 380px 1fr; align-items: center; }
body > img { width: min(100%, 420px); height: auto; justify-self: center; }
main { justify-self: center; background: #fffdf5; }

/* الأصناف: الاسم في ناحية والسعر في التانية */
main ul { margin: 0 0 16px; padding: 0; list-style: none; }
main li { display: flex; justify-content: space-between; padding: 7px 0; border-bottom: 1px dashed #b9ad85; }
main li span { font-weight: 700; }
main a { white-space: nowrap; }

/* على الموبايل: طبق فوق وطبق تحت، والمنيو بينهم */
@media (max-width: 860px) {
  body { grid-template-columns: 100%; justify-items: center; }
  body > img { width: 300px; margin-block: -130px -40px; }
  body > img:last-child { margin-block: -40px -150px; }
  main { position: relative; }
}
~~~

~~~svg images/cloth.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" width="180" height="180">
  <rect width="180" height="180" fill="#20395a"/>
  <path d="M90 6 174 90 90 174 6 90Z" fill="none" stroke="#e9c46a" stroke-width="3"/>
  <g transform="translate(90 90)"><g fill="#f4ead2"><rect x="-34" y="-34" width="68" height="68"/><rect x="-34" y="-34" width="68" height="68" transform="rotate(45)"/></g>
    <g fill="#b5402a"><rect x="-23" y="-23" width="46" height="46"/><rect x="-23" y="-23" width="46" height="46" transform="rotate(45)"/></g><circle r="13" fill="#e9c46a"/><circle r="5" fill="#20395a"/></g>
  <g transform="translate(0 0)"><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(0)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(45)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(90)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(135)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(180)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(225)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(270)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(315)"/><circle r="9" fill="#b5402a"/></g>
  <g transform="translate(180 0)"><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(0)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(45)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(90)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(135)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(180)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(225)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(270)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(315)"/><circle r="9" fill="#b5402a"/></g>
  <g transform="translate(0 180)"><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(0)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(45)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(90)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(135)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(180)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(225)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(270)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(315)"/><circle r="9" fill="#b5402a"/></g>
  <g transform="translate(180 180)"><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(0)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(45)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(90)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(135)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(180)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(225)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#f4ead2" transform="rotate(270)"/><path d="M0 0C10-12 12-30 0-44C-12-30-10-12 0 0Z" fill="#5c7f95" transform="rotate(315)"/><circle r="9" fill="#b5402a"/></g>
</svg>
~~~

~~~svg images/foul.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 520" width="420" height="520">
  <g transform="translate(120 110) rotate(20) scale(1.15)"><circle r="72" fill="#c98f4e"/><circle r="66" fill="#e3b271"/><path d="M-50-20C-30-50 20-56 44-34" fill="none" stroke="#f2cf98" stroke-width="7" stroke-linecap="round"/><g fill="#a86d33"><ellipse cx="-18" cy="6" rx="13" ry="8"/><ellipse cx="22" cy="-14" rx="9" ry="6"/><ellipse cx="14" cy="28" rx="15" ry="8"/><ellipse cx="-34" cy="32" rx="7" ry="5"/><ellipse cx="42" cy="12" rx="6" ry="8"/></g></g><g transform="translate(268 92) rotate(-30) scale(1.05)"><circle r="72" fill="#c98f4e"/><circle r="66" fill="#e3b271"/><path d="M-50-20C-30-50 20-56 44-34" fill="none" stroke="#f2cf98" stroke-width="7" stroke-linecap="round"/><g fill="#a86d33"><ellipse cx="-18" cy="6" rx="13" ry="8"/><ellipse cx="22" cy="-14" rx="9" ry="6"/><ellipse cx="14" cy="28" rx="15" ry="8"/><ellipse cx="-34" cy="32" rx="7" ry="5"/><ellipse cx="42" cy="12" rx="6" ry="8"/></g></g>
  <ellipse cx="232" cy="330" rx="158" ry="158" fill="#101f33" opacity=".35"/>
  <g transform="translate(220 318)"><circle r="156" fill="#b8713a"/><circle r="146" fill="#d99457"/><circle r="124" fill="#a9622f"/><circle r="104" fill="#6b3518"/><ellipse cx="74.8" cy="0" rx="13" ry="9" transform="rotate(52 74.8 0)" fill="#8a4b25"/><ellipse cx="-7.5" cy="-56.4" rx="13" ry="9" transform="rotate(59 -7.5 -56.4)" fill="#9c5a2e"/><ellipse cx="1.7" cy="-57.4" rx="13" ry="9" transform="rotate(123 1.7 -57.4)" fill="#7a3f1d"/><ellipse cx="15.5" cy="-35.1" rx="13" ry="9" transform="rotate(67 15.5 -35.1)" fill="#9c5a2e"/><ellipse cx="-5.8" cy="-17.1" rx="13" ry="9" transform="rotate(123 -5.8 -17.1)" fill="#7a3f1d"/><ellipse cx="61.8" cy="-33" rx="13" ry="9" transform="rotate(22 61.8 -33)" fill="#7a3f1d"/><ellipse cx="57.2" cy="-30.2" rx="13" ry="9" transform="rotate(116 57.2 -30.2)" fill="#7a3f1d"/><ellipse cx="63.1" cy="-39.2" rx="13" ry="9" transform="rotate(67 63.1 -39.2)" fill="#7a3f1d"/><ellipse cx="23.3" cy="-38.4" rx="13" ry="9" transform="rotate(27 23.3 -38.4)" fill="#8a4b25"/><ellipse cx="-38.1" cy="18.5" rx="13" ry="9" transform="rotate(169 -38.1 18.5)" fill="#7a3f1d"/><ellipse cx="-9.7" cy="-72.4" rx="13" ry="9" transform="rotate(11 -9.7 -72.4)" fill="#8a4b25"/><ellipse cx="-51.7" cy="-20.6" rx="13" ry="9" transform="rotate(76 -51.7 -20.6)" fill="#8a4b25"/><ellipse cx="15.3" cy="-9.9" rx="13" ry="9" transform="rotate(66 15.3 -9.9)" fill="#7a3f1d"/><ellipse cx="-38.5" cy="-64.3" rx="13" ry="9" transform="rotate(93 -38.5 -64.3)" fill="#8a4b25"/><ellipse cx="-34.4" cy="23.3" rx="13" ry="9" transform="rotate(66 -34.4 23.3)" fill="#7a3f1d"/><ellipse cx="-28.1" cy="49.4" rx="13" ry="9" transform="rotate(111 -28.1 49.4)" fill="#8a4b25"/><ellipse cx="43.8" cy="-29.4" rx="13" ry="9" transform="rotate(155 43.8 -29.4)" fill="#7a3f1d"/><ellipse cx="-37.3" cy="-41.8" rx="13" ry="9" transform="rotate(91 -37.3 -41.8)" fill="#9c5a2e"/><ellipse cx="45.6" cy="-18.3" rx="13" ry="9" transform="rotate(127 45.6 -18.3)" fill="#8a4b25"/><ellipse cx="-39.5" cy="-23.9" rx="13" ry="9" transform="rotate(60 -39.5 -23.9)" fill="#7a3f1d"/><ellipse cx="20.1" cy="-70.3" rx="13" ry="9" transform="rotate(20 20.1 -70.3)" fill="#9c5a2e"/><ellipse cx="43.9" cy="23.3" rx="13" ry="9" transform="rotate(28 43.9 23.3)" fill="#8a4b25"/><ellipse cx="36.6" cy="-1" rx="13" ry="9" transform="rotate(114 36.6 -1)" fill="#8a4b25"/><ellipse cx="-57.9" cy="16.1" rx="13" ry="9" transform="rotate(25 -57.9 16.1)" fill="#9c5a2e"/><ellipse cx="54.9" cy="-49" rx="13" ry="9" transform="rotate(159 54.9 -49)" fill="#9c5a2e"/><ellipse cx="2.8" cy="-40.8" rx="13" ry="9" transform="rotate(2 2.8 -40.8)" fill="#8a4b25"/><ellipse cx="2.8" cy="1.4" rx="13" ry="9" transform="rotate(111 2.8 1.4)" fill="#8a4b25"/><ellipse cx="-3.2" cy="-54.5" rx="13" ry="9" transform="rotate(124 -3.2 -54.5)" fill="#8a4b25"/><ellipse cx="27.8" cy="-25.6" rx="13" ry="9" transform="rotate(67 27.8 -25.6)" fill="#9c5a2e"/><ellipse cx="40.2" cy="36.9" rx="13" ry="9" transform="rotate(1 40.2 36.9)" fill="#9c5a2e"/><ellipse cx="-49" cy="-56.7" rx="13" ry="9" transform="rotate(4 -49 -56.7)" fill="#9c5a2e"/><ellipse cx="29.1" cy="71" rx="13" ry="9" transform="rotate(102 29.1 71)" fill="#9c5a2e"/><ellipse cx="-3.7" cy="36.6" rx="13" ry="9" transform="rotate(38 -3.7 36.6)" fill="#7a3f1d"/><ellipse cx="64.8" cy="22.1" rx="13" ry="9" transform="rotate(126 64.8 22.1)" fill="#9c5a2e"/>
    <path d="M-62-10C-40-50 20-60 48-28S30 48-14 40-40-4-6-8 26 14 6 22" fill="none" stroke="#d7b43a" stroke-width="8" stroke-linecap="round" opacity=".9"/>
    <circle cx="135" cy="0" r="4" fill="#b8713a"/><circle cx="130.4" cy="34.9" r="4" fill="#b8713a"/><circle cx="116.9" cy="67.5" r="4" fill="#b8713a"/><circle cx="95.5" cy="95.5" r="4" fill="#b8713a"/><circle cx="67.5" cy="116.9" r="4" fill="#b8713a"/><circle cx="34.9" cy="130.4" r="4" fill="#b8713a"/><circle cx="0" cy="135" r="4" fill="#b8713a"/><circle cx="-34.9" cy="130.4" r="4" fill="#b8713a"/><circle cx="-67.5" cy="116.9" r="4" fill="#b8713a"/><circle cx="-95.5" cy="95.5" r="4" fill="#b8713a"/><circle cx="-116.9" cy="67.5" r="4" fill="#b8713a"/><circle cx="-130.4" cy="34.9" r="4" fill="#b8713a"/><circle cx="-135" cy="0" r="4" fill="#b8713a"/><circle cx="-130.4" cy="-34.9" r="4" fill="#b8713a"/><circle cx="-116.9" cy="-67.5" r="4" fill="#b8713a"/><circle cx="-95.5" cy="-95.5" r="4" fill="#b8713a"/><circle cx="-67.5" cy="-116.9" r="4" fill="#b8713a"/><circle cx="-34.9" cy="-130.4" r="4" fill="#b8713a"/><circle cx="0" cy="-135" r="4" fill="#b8713a"/><circle cx="34.9" cy="-130.4" r="4" fill="#b8713a"/><circle cx="67.5" cy="-116.9" r="4" fill="#b8713a"/><circle cx="95.5" cy="-95.5" r="4" fill="#b8713a"/><circle cx="116.9" cy="-67.5" r="4" fill="#b8713a"/><circle cx="130.4" cy="-34.9" r="4" fill="#b8713a"/>
    <path transform="translate(-20 -70) rotate(-20)" d="M0 0C8-10 26-12 40 0C26 10 8 10 0 0Z" fill="#5d8a3a"/><path transform="translate(24 58) rotate(30)" d="M0 0C8-10 26-12 40 0C26 10 8 10 0 0Z" fill="#74a347"/><path transform="translate(-60 40) rotate(150)" d="M0 0C8-10 26-12 40 0C26 10 8 10 0 0Z" fill="#5d8a3a"/></g>
  <g transform="translate(66 456) rotate(12)"><circle r="24" fill="#e2b213"/><circle r="20" fill="#fdf3c0"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(0)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(45)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(90)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(135)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(180)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(225)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(270)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(315)"/></g><g transform="translate(108 482) rotate(40)"><circle r="24" fill="#e2b213"/><circle r="20" fill="#fdf3c0"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(0)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(45)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(90)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(135)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(180)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(225)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(270)"/><path d="M0-2 6-16A17 17 0 0 0-6-16Z" fill="#f6d64a" transform="rotate(315)"/></g>
</svg>
~~~

~~~svg images/taameya.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 520" width="420" height="520">
  <circle cx="218" cy="186" r="160" fill="#101f33" opacity=".35"/>
  <g transform="translate(206 174)"><circle r="158" fill="#fbf6e8"/><circle r="158" fill="none" stroke="#2f6d8c" stroke-width="7"/><circle r="118" fill="#f1e8d0"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(138 0)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(134.5 30.7)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(124.3 59.9)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(107.9 86)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(86 107.9)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(59.9 124.3)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(30.7 134.5)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(0 138)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-30.7 134.5)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-59.9 124.3)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-86 107.9)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-107.9 86)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-124.3 59.9)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-134.5 30.7)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-138 0)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-134.5 -30.7)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-124.3 -59.9)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-107.9 -86)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-86 -107.9)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-59.9 -124.3)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(-30.7 -134.5)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(0 -138)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(30.7 -134.5)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(59.9 -124.3)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(86 -107.9)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(107.9 -86)" fill="#b5402a"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(124.3 -59.9)" fill="#2f6d8c"/><path d="M0-8 7 0 0 8-7 0Z" transform="translate(134.5 -30.7)" fill="#b5402a"/>
    <path transform="translate(-104 30) rotate(200)" d="M0 0C8-10 26-12 40 0C26 10 8 10 0 0Z" fill="#74a347"/><path transform="translate(70 86) rotate(40)" d="M0 0C8-10 26-12 40 0C26 10 8 10 0 0Z" fill="#74a347"/><path transform="translate(60 -92) rotate(-40)" d="M0 0C8-10 26-12 40 0C26 10 8 10 0 0Z" fill="#5d8a3a"/>
    <g transform="translate(0 0) rotate(0)"><circle r="34" fill="#6d4a1f"/><circle r="29" fill="#8d6430"/><g fill="#f3e3bd"><ellipse cx="14.7" cy="3.1" rx="3.6" ry="2.1" transform="rotate(20 14.7 3.1)"/><ellipse cx="15.4" cy="16.5" rx="3.6" ry="2.1" transform="rotate(124 15.4 16.5)"/><ellipse cx="21.5" cy="5.1" rx="3.6" ry="2.1" transform="rotate(159 21.5 5.1)"/><ellipse cx="21.5" cy="-1" rx="3.6" ry="2.1" transform="rotate(172 21.5 -1)"/><ellipse cx="-17.3" cy="9.6" rx="3.6" ry="2.1" transform="rotate(45 -17.3 9.6)"/><ellipse cx="14.1" cy="-12.9" rx="3.6" ry="2.1" transform="rotate(72 14.1 -12.9)"/><ellipse cx="-8.4" cy="5.8" rx="3.6" ry="2.1" transform="rotate(160 -8.4 5.8)"/><ellipse cx="-9.5" cy="12.9" rx="3.6" ry="2.1" transform="rotate(112 -9.5 12.9)"/><ellipse cx="-9.8" cy="16.6" rx="3.6" ry="2.1" transform="rotate(131 -9.8 16.6)"/></g></g><g transform="translate(66.9 20.7) rotate(0)"><circle r="34" fill="#6d4a1f"/><circle r="29" fill="#8d6430"/><g fill="#f3e3bd"><ellipse cx="4.3" cy="12.9" rx="3.6" ry="2.1" transform="rotate(56 4.3 12.9)"/><ellipse cx="23.7" cy="-0.9" rx="3.6" ry="2.1" transform="rotate(114 23.7 -0.9)"/><ellipse cx="18.9" cy="-10.7" rx="3.6" ry="2.1" transform="rotate(36 18.9 -10.7)"/><ellipse cx="11.6" cy="13.2" rx="3.6" ry="2.1" transform="rotate(90 11.6 13.2)"/><ellipse cx="2.1" cy="-15.9" rx="3.6" ry="2.1" transform="rotate(170 2.1 -15.9)"/><ellipse cx="5.7" cy="13.5" rx="3.6" ry="2.1" transform="rotate(80 5.7 13.5)"/><ellipse cx="-4.7" cy="-7.7" rx="3.6" ry="2.1" transform="rotate(94 -4.7 -7.7)"/><ellipse cx="-16.1" cy="-0.7" rx="3.6" ry="2.1" transform="rotate(136 -16.1 -0.7)"/><ellipse cx="0" cy="-12.5" rx="3.6" ry="2.1" transform="rotate(5 0 -12.5)"/></g></g><g transform="translate(15.5 68.3) rotate(50)"><circle r="34" fill="#6d4a1f"/><circle r="29" fill="#8d6430"/><g fill="#f3e3bd"><ellipse cx="-11" cy="-2.9" rx="3.6" ry="2.1" transform="rotate(36 -11 -2.9)"/><ellipse cx="-4.8" cy="18.4" rx="3.6" ry="2.1" transform="rotate(42 -4.8 18.4)"/><ellipse cx="-16.1" cy="7.7" rx="3.6" ry="2.1" transform="rotate(14 -16.1 7.7)"/><ellipse cx="8.8" cy="-17.9" rx="3.6" ry="2.1" transform="rotate(165 8.8 -17.9)"/><ellipse cx="-9.5" cy="-20.3" rx="3.6" ry="2.1" transform="rotate(173 -9.5 -20.3)"/><ellipse cx="0.5" cy="-6.4" rx="3.6" ry="2.1" transform="rotate(108 0.5 -6.4)"/><ellipse cx="15.2" cy="-11.4" rx="3.6" ry="2.1" transform="rotate(7 15.2 -11.4)"/><ellipse cx="7.4" cy="4.1" rx="3.6" ry="2.1" transform="rotate(19 7.4 4.1)"/><ellipse cx="7.5" cy="0.4" rx="3.6" ry="2.1" transform="rotate(109 7.5 0.4)"/></g></g><g transform="translate(-51.3 47.6) rotate(100)"><circle r="34" fill="#6d4a1f"/><circle r="29" fill="#8d6430"/><g fill="#f3e3bd"><ellipse cx="8.2" cy="21.5" rx="3.6" ry="2.1" transform="rotate(24 8.2 21.5)"/><ellipse cx="-4.4" cy="-8.6" rx="3.6" ry="2.1" transform="rotate(44 -4.4 -8.6)"/><ellipse cx="14.2" cy="-0.6" rx="3.6" ry="2.1" transform="rotate(76 14.2 -0.6)"/><ellipse cx="2.7" cy="-17.9" rx="3.6" ry="2.1" transform="rotate(71 2.7 -17.9)"/><ellipse cx="12.5" cy="5.1" rx="3.6" ry="2.1" transform="rotate(41 12.5 5.1)"/><ellipse cx="20.3" cy="-3.4" rx="3.6" ry="2.1" transform="rotate(27 20.3 -3.4)"/><ellipse cx="-22.6" cy="-1.2" rx="3.6" ry="2.1" transform="rotate(22 -22.6 -1.2)"/><ellipse cx="-7.8" cy="-5.9" rx="3.6" ry="2.1" transform="rotate(31 -7.8 -5.9)"/><ellipse cx="-1" cy="7.3" rx="3.6" ry="2.1" transform="rotate(116 -1 7.3)"/></g></g><g transform="translate(-66.9 -20.6) rotate(150)"><circle r="34" fill="#6d4a1f"/><circle r="29" fill="#8d6430"/><g fill="#f3e3bd"><ellipse cx="-15.9" cy="2" rx="3.6" ry="2.1" transform="rotate(179 -15.9 2)"/><ellipse cx="-6.3" cy="3.8" rx="3.6" ry="2.1" transform="rotate(57 -6.3 3.8)"/><ellipse cx="6.1" cy="0.2" rx="3.6" ry="2.1" transform="rotate(74 6.1 0.2)"/><ellipse cx="0.8" cy="7.6" rx="3.6" ry="2.1" transform="rotate(166 0.8 7.6)"/><ellipse cx="1.7" cy="-19.9" rx="3.6" ry="2.1" transform="rotate(79 1.7 -19.9)"/><ellipse cx="20.8" cy="-5.1" rx="3.6" ry="2.1" transform="rotate(144 20.8 -5.1)"/><ellipse cx="-16.1" cy="-7.8" rx="3.6" ry="2.1" transform="rotate(63 -16.1 -7.8)"/><ellipse cx="-13.3" cy="0.3" rx="3.6" ry="2.1" transform="rotate(89 -13.3 0.3)"/><ellipse cx="-2.9" cy="-16" rx="3.6" ry="2.1" transform="rotate(120 -2.9 -16)"/></g></g><g transform="translate(-15.6 -68.2) rotate(200)"><circle r="34" fill="#6d4a1f"/><circle r="29" fill="#8d6430"/><g fill="#f3e3bd"><ellipse cx="-2.3" cy="-17.2" rx="3.6" ry="2.1" transform="rotate(159 -2.3 -17.2)"/><ellipse cx="21.2" cy="-1.6" rx="3.6" ry="2.1" transform="rotate(79 21.2 -1.6)"/><ellipse cx="14.2" cy="-4" rx="3.6" ry="2.1" transform="rotate(176 14.2 -4)"/><ellipse cx="10.9" cy="5.9" rx="3.6" ry="2.1" transform="rotate(62 10.9 5.9)"/><ellipse cx="-5.7" cy="-21.1" rx="3.6" ry="2.1" transform="rotate(133 -5.7 -21.1)"/><ellipse cx="5.3" cy="-22.6" rx="3.6" ry="2.1" transform="rotate(37 5.3 -22.6)"/><ellipse cx="3.1" cy="-9.8" rx="3.6" ry="2.1" transform="rotate(19 3.1 -9.8)"/><ellipse cx="6.9" cy="-21.4" rx="3.6" ry="2.1" transform="rotate(114 6.9 -21.4)"/><ellipse cx="-18.3" cy="-4.2" rx="3.6" ry="2.1" transform="rotate(80 -18.3 -4.2)"/></g></g><g transform="translate(51.3 -47.6) rotate(250)"><circle r="34" fill="#6d4a1f"/><circle r="29" fill="#8d6430"/><g fill="#f3e3bd"><ellipse cx="-20" cy="-8.4" rx="3.6" ry="2.1" transform="rotate(157 -20 -8.4)"/><ellipse cx="-4.2" cy="-10" rx="3.6" ry="2.1" transform="rotate(78 -4.2 -10)"/><ellipse cx="5" cy="12.1" rx="3.6" ry="2.1" transform="rotate(106 5 12.1)"/><ellipse cx="8.2" cy="-6.1" rx="3.6" ry="2.1" transform="rotate(148 8.2 -6.1)"/><ellipse cx="-5" cy="-11" rx="3.6" ry="2.1" transform="rotate(158 -5 -11)"/><ellipse cx="-2.9" cy="7.6" rx="3.6" ry="2.1" transform="rotate(166 -2.9 7.6)"/><ellipse cx="4.1" cy="4.4" rx="3.6" ry="2.1" transform="rotate(72 4.1 4.4)"/><ellipse cx="-2.3" cy="-6" rx="3.6" ry="2.1" transform="rotate(162 -2.3 -6)"/><ellipse cx="2.2" cy="8.9" rx="3.6" ry="2.1" transform="rotate(171 2.2 8.9)"/></g></g></g>
  <circle cx="296" cy="412" r="92" fill="#101f33" opacity=".35"/>
  <g transform="translate(286 404)"><circle r="92" fill="#3d6b4f"/><circle r="80" fill="#fbf6e8"/><circle r="70" fill="#dfe8c4"/>
    <g transform="translate(38 0) rotate(0)"><circle r="17" fill="#8fb25a"/><circle r="13" fill="#d6e6b0"/><path d="M-9 0H9M0-9V9" stroke="#8fb25a" stroke-width="2.5"/></g><g transform="translate(23.6 29.8) rotate(60)"><circle r="17" fill="#c93a2b"/><circle r="13" fill="#e2604c"/><path d="M-9 0H9M0-9V9" stroke="#f6b3a2" stroke-width="2.5"/></g><g transform="translate(-8.6 37) rotate(120)"><circle r="17" fill="#8fb25a"/><circle r="13" fill="#d6e6b0"/><path d="M-9 0H9M0-9V9" stroke="#8fb25a" stroke-width="2.5"/></g><g transform="translate(-34.4 16.2) rotate(180)"><circle r="17" fill="#c93a2b"/><circle r="13" fill="#e2604c"/><path d="M-9 0H9M0-9V9" stroke="#f6b3a2" stroke-width="2.5"/></g><g transform="translate(-34.1 -16.8) rotate(240)"><circle r="17" fill="#8fb25a"/><circle r="13" fill="#d6e6b0"/><path d="M-9 0H9M0-9V9" stroke="#8fb25a" stroke-width="2.5"/></g><g transform="translate(-8 -37.1) rotate(300)"><circle r="17" fill="#c93a2b"/><circle r="13" fill="#e2604c"/><path d="M-9 0H9M0-9V9" stroke="#f6b3a2" stroke-width="2.5"/></g><g transform="translate(24.1 -29.4) rotate(360)"><circle r="17" fill="#8fb25a"/><circle r="13" fill="#d6e6b0"/><path d="M-9 0H9M0-9V9" stroke="#8fb25a" stroke-width="2.5"/></g><path transform="translate(-18 4) rotate(10)" d="M0 0C8-10 26-12 40 0C26 10 8 10 0 0Z" fill="#5d8a3a"/></g>
  <g transform="translate(84 420)"><ellipse rx="52" ry="52" fill="#101f33" opacity=".35" cx="6" cy="7"/><circle r="52" fill="#fbf6e8"/><circle r="42" fill="#efe0b9"/><path d="M-24-6C-10-28 22-22 24 0S-6 26-14 10 4-8 8 4" fill="none" stroke="#d7a52f" stroke-width="6" stroke-linecap="round"/><circle cx="-14" cy="20" r="4" fill="#b5402a"/><circle cx="20" cy="22" r="3" fill="#b5402a"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <circle cx="60" cy="60" r="58" fill="#3a4a1e"/><circle cx="60" cy="60" r="50" fill="none" stroke="#b7c777" stroke-width="2"/>
  <path d="M96 30C74 34 46 52 28 88" fill="none" stroke="#b9a56a" stroke-width="4" stroke-linecap="round"/>
  <g fill="#b7c777"><path d="M80 36C76 24 82 16 92 14 94 26 90 34 80 36Z"/><path d="M62 46C54 36 56 26 64 20 70 30 70 40 62 46Z"/><path d="M46 62C36 54 34 44 42 36 50 44 52 54 46 62Z"/></g>
  <g fill="#93a953"><path d="M84 38C94 38 100 46 100 56 88 54 82 48 84 38Z"/><path d="M38 78C50 74 60 80 62 90 50 92 40 88 38 78Z"/></g>
  <ellipse cx="72" cy="66" rx="13" ry="17" fill="#a9bb4f"/><ellipse cx="68" cy="60" rx="3" ry="6" fill="#dde6a0"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[menu-card.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[menu-card]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd menu-card
ni css/style.css
code .
~~~

~~~bash
cd menu-card
touch css/style.css
code .
~~~

**٣. افتح [[index.html]] بدبل كليك.** هتلاقي السفرة والأطباق، والكلام في النص على ورقة بيضا بخط المتصفح. ده اللي هتشتغل عليه.

**٤. ابدأ بالربط قبل الشكل.** ضيف سطر الـ [[<link>]] والـ class مرتين، واكتب في [[style.css]] قاعدة واحدة: [[.card { color: red; }]]. احفظ ودوس [[Ctrl+R]]. لو الكلام احمر يبقى الملف مربوط صح، وساعتها امسحها واكتب شغلك.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`في Computed: [[.card]] عرضه [[320px]] ومعاه [[box-sizing: border-box]]، و [[.card p]] سطرها [[27.2px]] (يعني 16 × 1.7)، والزرار [[rgb(168, 57, 31)]] ومع الماوس [[rgb(134, 41, 15)]]. ومفيش scroll أفقي على 320px. ومفيش في شغلك ولا [[style=""]] ولا id.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>منيو التوصيل | مطعم الزيتونة</title>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <img src="images/foul.svg" alt="" width="420" height="520">

  <main class="card">
    <img src="images/logo.svg" alt="لوجو المطعم: غصن زيتون في دايرة" width="120" height="120">
    <h1>مطعم الزيتونة</h1>
    <p>أكل بيتي كل يوم، من ٨ الصبح لـ ١٢ بالليل. والتوصيل ببلاش لحد باب البيت.</p>
    <ul>
      <li>فول بزيت الزيتون <span>٢٥</span></li>
      <li>طعمية بالسمسم <span>٢٠</span></li>
      <li>ملوخية بالفراخ <span>١٢٠</span></li>
      <li>ورق عنب بالليمون <span>٩٠</span></li>
      <li>سلطة بلدي <span>١٥</span></li>
    </ul>
    <p>الأسعار بالجنيه. كلّمنا على <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    <button type="button" class="btn">اطلب دلوقتي</button>
  </main>

  <img src="images/taameya.svg" alt="" width="420" height="520">
</body>
</html>
~~~

~~~css css/style.css
/* العرض اللي بتكتبه يبقى عرض الصندوق كله: المحتوى والـ padding والحد */
*, *::before, *::after { box-sizing: border-box; }

.card {
  width: 320px;
  max-width: 100%;
  padding: 24px;
  border: 2px solid #3a4a1e;
  border-radius: 16px;
  color: #2e2a1c;
  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;
  text-align: center;
}

.card h1 { margin: 12px 0 8px; font-size: 28px; color: #4a6018; }
.card p { margin: 0 0 16px; line-height: 1.7; }
.card a { color: #4a6018; font-weight: 700; }

.btn {
  padding: 12px 32px;
  border: 0;
  border-radius: 999px;
  background: #a8391f;
  color: white;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.btn:hover { background: #86290f; }
.btn:focus-visible { outline: 3px solid #20395a; outline-offset: 3px; }
~~~

~~~view 760 1080 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>منيو التوصيل | مطعم الزيتونة</title>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <img src="images/foul.svg" alt="" width="420" height="520">

  <main class="card">
    <img src="images/logo.svg" alt="لوجو المطعم: غصن زيتون في دايرة" width="120" height="120">
    <h1>مطعم الزيتونة</h1>
    <p>أكل بيتي كل يوم، من ٨ الصبح لـ ١٢ بالليل. والتوصيل ببلاش لحد باب البيت.</p>
    <ul>
      <li>فول بزيت الزيتون <span>٢٥</span></li>
      <li>طعمية بالسمسم <span>٢٠</span></li>
      <li>ملوخية بالفراخ <span>١٢٠</span></li>
      <li>ورق عنب بالليمون <span>٩٠</span></li>
      <li>سلطة بلدي <span>١٥</span></li>
    </ul>
    <p>الأسعار بالجنيه. كلّمنا على <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    <button type="button" class="btn">اطلب دلوقتي</button>
  </main>

  <img src="images/taameya.svg" alt="" width="420" height="520">
</body>
</html>
~~~

**هتشوف إيه:** ورقة منيو مدوّرة الأركان على مفرش خيامية كحلي، والفول على يمينها والطعمية على شمالها. وعلى الموبايل طبق فوق وطبق تحت. والماوس على الزرار بيغمّق لونه.

**ليه كل سطر:**

- **[[box-sizing: border-box]] على [[*]] و [[::before]] و [[::after]]:** من غيره [[width: 320px]] معناها عرض المحتوى بس. الـ padding (24 من كل ناحية) والحد (2 من كل ناحية) بيتزوّدوا عليه، فالكارت يطلع 372. ومعاه الـ 320 هي الكارت كله، والمحتوى ياخد اللي فاضل: 268.
- **[[max-width: 100%]]:** على شاشة أضيق من 320 الكارت بيصغر بدل ما يعمل scroll أفقي.
- **[[.card h1]] و [[.card p]]:** selector من class وعنصر جواه، ووزنه (0,1,1). الألوان دي للكارت بس، ولو حطيت [[<p>]] برّه الكارت مش هياخدها.
- **[[font: inherit]] على الزرار:** الزراير مش بتورث خط الصفحة لوحدها، المتصفح بيدّيها خطه. السطر ده بيرجّعلها خط الكارت. و [[font-weight: 700]] لازم تيجي بعده، لأن [[font]] المختصرة بتصفّر الوزن.
- **[[border-radius: 999px]]:** أي رقم أكبر من نص ارتفاع الزرار بيخلّي طرفيه نص دايرة.
- **[[:focus-visible]]:** الإطار بيظهر لما توصل للزرار بالـ Tab، مش لما تدوس عليه بالماوس.

**ليه [[style.css]] بعد [[page.css]]:** لو الملفين كتبوا نفس الخاصية بنفس الوزن، اللي مربوط **آخر واحد** بيكسب. الجاهز الأول، وشغلك بعده.

**الغلطة الشايعة:** تكتب [[href="style.css"]] والملف جوه فولدر [[css]]. الصفحة بتفتح عادي من غير أي رسالة فيها، بس من غير شكل. افتح [[F12]] وتاب Network، وهتلاقي [[style.css]] أحمر.

**ومفيش id ولا [[style=""]]:** الـ id وزنه (1,0,0)، يعني بيغلب أي عدد من الـ classes، ولو حبيت تغيّر حاجة بعد كده هتضطر تكتب selector أتقل منه. والـ [[style=""]] أتقل من الاتنين.

~~~text القياس من Chrome
عرض الكارت                              320
نفس الكارت بـ box-sizing: content-box    372   (= 320 + 24×2 + 2×2)
على شاشة 390 و 320                      الكارت 320، ومفيش scroll أفقي
.card p                                 line-height: 27.2px
.btn                                    rgb(168, 57, 31)   ومع الماوس rgb(134, 41, 15)
~~~` },
        { lvl: "صغير",
          dir: "css-shapes",
          t: R`٦ أشكال بالـ CSS بس`,
          site: 1,
          pic: "css-shapes",
          what: R`بوستر «مهرجان الآيس كريم»: الكلام وأماكنه جاهزين، وكل اللي بيترسم فيه **من غير ولا صورة**. عليك ست أشكال في [[css/shapes.css]]:
• [[.circle]] دايرة 88px: دي بولة الآيس كريم.
• [[.pill]] كبسولة بمبي [[#c7264e]] للتاريخ.
• [[.triangle]] مثلث راسه لتحت، عرضه 80 وطوله 120، من الحدود بس: ده القمع.
• [[.bubble]] فقاعة كلام [[#4a1f2b]] بسنّة صغيرة تحتها من [[::after]].
• [[.ticket]] تذكرة عرضها 280 صفرا [[#ffd166]] بخط متقطع جوه الحافة، ونص دايرة مقصوصة من كل جنب.
• [[.ribbon]] شريط مايل على ركن الكارت مكتوب عليه «جديد»، واللي طالع برّه الكارت مقصوص.
من دروس «selectors» و «box model» و «pseudo-elements» و «position».`,
          tree: R`css-shapes/ | فولدر البوستر
  index.html | كلام البوستر، و div لكل بولة وقمع. جاهز ومتغيّرش فيه حاجة
  css/ | ملفات الشكل، في ملفين | الأشكال ملهاش دعوة بمكانها: shapes.css تاخده على أي صفحة تانية
    poster.css | الورقة والخطوط والأماكن وألوان الطعوم. جاهز ومتلمسهوش
    shapes.css | الست أشكال. انت اللي بتعمله`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/shapes.css]]، ومفيهوش فولدر صور أصلًا. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مهرجان الآيس كريم</title>
  <link rel="stylesheet" href="css/poster.css">
  <link rel="stylesheet" href="css/shapes.css">
</head>
<body>
  <main>
    <header>
      <p class="pill">الجمعة ٩ يوليو، من ٤ العصر</p>
      <h1>مهرجان الآيس&nbsp;كريم</h1>
      <p>عشرين طعم في جنينة واحدة. البولة الأولى علينا، والباقي على مزاجك.</p>
      <div class="ticket">
        <b>تذكرة دخول</b>
        <span>فرد واحد، ومعاها بولة</span>
      </div>
    </header>

    <div class="cones">
      <figure>
        <p class="bubble">أنا مانجا!</p>
        <div class="circle mango"></div>
        <div class="circle milk"></div>
        <div class="triangle"></div>
      </figure>
      <figure>
        <p class="bubble">كلنا مع بعض</p>
        <div class="circle berry"></div>
        <div class="circle milk"></div>
        <div class="circle mango"></div>
        <div class="triangle"></div>
      </figure>
      <figure>
        <p class="bubble">نعناع، أهلًا</p>
        <div class="circle mint"></div>
        <div class="triangle"></div>
      </figure>
      <figure>
        <p class="bubble">فراولة</p>
        <div class="circle milk"></div>
        <div class="circle berry"></div>
        <div class="triangle"></div>
      </figure>
    </div>

    <section>
      <h2>طعوم السنة دي</h2>
      <ul>
        <li class="card">
          <span class="ribbon">جديد</span>
          <h3>كركديه بالليمون</h3>
          <p>لاذع ومن غير لبن.</p>
        </li>
        <li class="card">
          <h3>قشطة بالعسل</h3>
          <p>على طريقة البيت.</p>
        </li>
        <li class="card">
          <span class="ribbon">جديد</span>
          <h3>بلح ومكسرات</h3>
          <p>سكره من البلح بس.</p>
        </li>
      </ul>
    </section>
  </main>
</body>
</html>
~~~

~~~css css/poster.css
/* جاهز، ومتلمسهوش: ورقة البوستر، وأماكن الحاجات، والخط، وألوان الطعوم.
   مفيش هنا ولا شكل: الأشكال شغلك في shapes.css */

body { min-height: 100vh; margin: 0; padding: 24px 16px; box-sizing: border-box; background: #7fd1c0; color: #4a1f2b; font: 18px/1.6 system-ui, "Segoe UI", Tahoma, sans-serif; }
h1, h2, h3, p, ul, figure { margin: 0; padding: 0; }
main { max-width: 1080px; margin-inline: auto; background: #fff3dc; border: 10px solid #4a1f2b; display: grid; grid-template-columns: 5fr 6fr; }

header { padding: 40px 36px; display: flex; flex-direction: column; align-items: flex-start; gap: 20px; }
h1 { font-size: 60px; line-height: 1.15; font-weight: 800; color: #c7264e; }
.ticket { margin-top: auto; }
.ticket b, .ticket span { display: block; }
.ticket b { font-size: 24px; }

/* الأقماع: كل قمع واقف في عمود، البولة فوق المثلث */
.cones { background: #ffb8c6; padding: 36px 16px 28px; display: flex; justify-content: space-evenly; align-items: flex-end; }
figure { display: flex; flex-direction: column; align-items: center; }
.bubble { margin-bottom: 26px; white-space: nowrap; }
.circle { position: relative; margin-bottom: -26px; }
.mango { background: #ffa51f; }
.berry { background: #e8436a; }
.milk { background: #fffaf0; }
.mint { background: #35a58b; }

section { grid-column: 1 / -1; padding: 28px 36px 36px; background: #4a1f2b; color: #fff3dc; display: grid; grid-template-columns: 200px 1fr; gap: 16px 36px; align-items: center; }
h2 { font-size: 30px; line-height: 1.3; }
ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; list-style: none; }
.card { padding: 20px; min-height: 110px; background: #ffd166; color: #4a1f2b; }
.card h3 { padding-inline-end: 44px; font-size: 21px; line-height: 1.4; }

@media (max-width: 860px) {
  main { grid-template-columns: minmax(0, 1fr); border-width: 6px; }
  header { padding: 28px 20px; }
  h1 { font-size: 44px; }
  .ticket { margin-top: 8px; }
  .cones { padding-inline: 4px; }
  figure:last-child { display: none; }
  .bubble { font-size: 14px; }
  section { grid-template-columns: minmax(0, 1fr); padding: 24px 20px; }
  ul { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 319px) {
  figure:nth-child(3) { display: none; }
}
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[css-shapes.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[css-shapes]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd css-shapes
ni css/shapes.css
code .
~~~

~~~bash
cd css-shapes
touch css/shapes.css
code .
~~~

**٣. افتح [[index.html]] بدبل كليك.** البوستر موجود، بس مكان الآيس كريم فاضي: الـ div فاضي، والعنصر الفاضي ملوش طول.

**٤. اعمل الأشكال بالترتيب ده:** الدايرة، والكبسولة، والمثلث، وبعدهم الفقاعة (فيها مثلث تاني)، والتذكرة، والشريط. بعد كل شكل احفظ ودوس [[Ctrl+R]].

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`اختار الشكل في DevTools وشوف مقاسه: الدايرة [[88 × 88]]، والمثلث [[80 × 120]] مع إن [[width]] و [[height]] بتوعه صفر، والتذكرة عرضها 280. والشريط مبيطلعش برّه الكارت. وتاب Network مفيهوش ولا صورة. ومفيش scroll أفقي على 360px.`,
          sol: R`~~~css css/shapes.css
*, *::before, *::after { box-sizing: border-box; }

/* ١. دايرة: مربع، ونص قطر الركن 50% */
.circle { width: 88px; height: 88px; border-radius: 50%; }

/* ٢. كبسولة: أي رقم أكبر من نص الارتفاع بيدوّر الطرفين */
.pill { padding: 8px 22px; border-radius: 999px; background: #c7264e; color: white; font-weight: 700; }

/* ٣. مثلث: عنصر مقاسه صفر، وكله حدود. الحد اللي فوق هو المثلث،
      والحدين اللي على الجنب شفافين وبيدّوله عرضه (40 + 40 = 80) */
.triangle {
  width: 0;
  height: 0;
  border-inline: 40px solid transparent;
  border-block-start: 120px solid #c98436;
}

/* ٤. فقاعة كلام: مستطيل مدوّر، ومثلث صغير تحته بـ ::after */
.bubble { position: relative; padding: 8px 14px; border-radius: 14px; background: #4a1f2b; color: white; font-weight: 700; }
.bubble::after {
  content: "";
  position: absolute;
  top: 100%;
  inset-inline-start: 50%;
  border-inline: 9px solid transparent;
  border-block-start: 12px solid #4a1f2b;
}

/* ٥. تذكرة: خط متقطع جوه الحافة، ونص دايرة على كل جنب بلون الورقة */
.ticket {
  position: relative;
  width: 280px;
  max-width: 100%;
  padding: 20px 36px;
  background: #ffd166;
  outline: 2px dashed #8a4b0f;
  outline-offset: -8px;
}
.ticket::before, .ticket::after {
  content: "";
  position: absolute;
  top: 50%;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #fff3dc;
  transform: translateY(-50%);
}
.ticket::before { inset-inline-start: -14px; }
.ticket::after { inset-inline-end: -14px; }

/* ٦. شريط على الركن: مايل، والكارت بيقص اللي طالع منه */
.card { position: relative; overflow: hidden; }
.ribbon {
  position: absolute;
  top: 16px;
  inset-inline-end: -36px;
  width: 130px;
  background: #c7264e;
  color: white;
  font-size: 15px;
  font-weight: 700;
  text-align: center;
  transform: rotate(-45deg);
}
~~~

~~~view 760 1330 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مهرجان الآيس كريم</title>
  <link rel="stylesheet" href="css/poster.css">
  <link rel="stylesheet" href="css/shapes.css">
</head>
<body>
  <main>
    <header>
      <p class="pill">الجمعة ٩ يوليو، من ٤ العصر</p>
      <h1>مهرجان الآيس&nbsp;كريم</h1>
      <p>عشرين طعم في جنينة واحدة. البولة الأولى علينا، والباقي على مزاجك.</p>
      <div class="ticket">
        <b>تذكرة دخول</b>
        <span>فرد واحد، ومعاها بولة</span>
      </div>
    </header>

    <div class="cones">
      <figure>
        <p class="bubble">أنا مانجا!</p>
        <div class="circle mango"></div>
        <div class="circle milk"></div>
        <div class="triangle"></div>
      </figure>
      <figure>
        <p class="bubble">كلنا مع بعض</p>
        <div class="circle berry"></div>
        <div class="circle milk"></div>
        <div class="circle mango"></div>
        <div class="triangle"></div>
      </figure>
      <figure>
        <p class="bubble">نعناع، أهلًا</p>
        <div class="circle mint"></div>
        <div class="triangle"></div>
      </figure>
      <figure>
        <p class="bubble">فراولة</p>
        <div class="circle milk"></div>
        <div class="circle berry"></div>
        <div class="triangle"></div>
      </figure>
    </div>

    <section>
      <h2>طعوم السنة دي</h2>
      <ul>
        <li class="card">
          <span class="ribbon">جديد</span>
          <h3>كركديه بالليمون</h3>
          <p>لاذع ومن غير لبن.</p>
        </li>
        <li class="card">
          <h3>قشطة بالعسل</h3>
          <p>على طريقة البيت.</p>
        </li>
        <li class="card">
          <span class="ribbon">جديد</span>
          <h3>بلح ومكسرات</h3>
          <p>سكره من البلح بس.</p>
        </li>
      </ul>
    </section>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** أربع أقماع، وكل واحد عليه بولة أو أكتر وفوقه فقاعة كلام. والتاريخ جوه كبسولة، وتذكرة دخول صفرا مقصوصة من الجنبين، وتحت تلات طعوم اتنين منهم على ركنهم شريط «جديد».

**إزاي كل شكل اتعمل:**

- **الدايرة:** مربع و [[border-radius: 50%]]. لو الطول غير العرض هتطلع بيضاوي.
- **الكبسولة:** [[border-radius: 999px]]. أي رقم أكبر من نص الارتفاع بيدّي طرفين نص دايرة، أيًّا كان طول الكلام.
- **المثلث:** عنصر مقاسه صفر، وكل شكله من الحدود. الحدود بتتقابل عند الأركان بخط مايل. فلو لوّنت الحد اللي **فوق** (120px) وخليت الجنبين شفافين (40px كل واحد)، اللي بيبان مثلث عرضه 80 وراسه لتحت. ولو عايز الراس لفوق، لوّن الحد اللي تحت.
- **الفقاعة:** مستطيل مدوّر، و [[::after]] مثلث صغير بنفس الطريقة. [[position: relative]] على الفقاعة عشان [[position: absolute]] بتاع المثلث يتحسب منها. و [[top: 100%]] بيحطه تحتها على طول.
- **التذكرة:** الخط المتقطع [[outline]] مش [[border]]، لأن [[outline-offset: -8px]] بيدخّله لجوه. والقصّتين [[::before]] و [[::after]]: دايرتين **بلون الورقة اللي ورا**، ونص كل واحدة برّه التذكرة. يعني مفيش حاجة اتقصّت فعلًا.
- **الشريط:** [[rotate(-45deg)]]، والكارت عليه [[overflow: hidden]]، فاللي طالع برّه مبيبانش. و [[inset-inline-end]] في صفحة عربي معناها الشمال.

**[[top: 50%]] و [[translateY(-50%)]] مع بعض:** الـ 50% بتاعة [[top]] من طول **الأب**، فبتنزّل أول العنصر لنص الأب. والـ 50% بتاعة [[translateY]] من طول العنصر **نفسه**، فبتطلّعه لفوق نص طوله. النتيجة: نص العنصر على نص الأب، أيًّا كانت المقاسات.

**ليه [[::before]] مش div زيادة:** سنّة الفقاعة والقصّتين رسمة ملهاش معنى، فمكانها الـ CSS. والـ HTML فضل فيه الكلام بس.

**الغلطة الشايعة:** تنسى [[content: ""]]. من غيرها [[::before]] و [[::after]] مش بيترسموا خالص، ومفيش أي رسالة.

~~~text القياس من Chrome (العرض × الطول)
.circle     88 × 88
.triangle   80 × 120        في الـ CSS: width: 0 و height: 0
.ticket     280 × 107.2
.bubble::after              الحد اللي فوق 12px، وكل جنب 9px
على زوم 125% و 150%          المثلث لسه 80 × 120
~~~` },
        { lvl: "متوسط",
          dir: "gym-bem",
          t: R`صفحة أسعار جيم بالـ BEM`,
          site: 1,
          pic: "gym-bem",
          what: R`«الحلبة» جيم ملاكمة (متخيل). الصفحة جاهزة ما عدا تلات باقات لسه عناصر من غير ولا class. الأسامي شغلك المرة دي قبل الشكل:
• في [[index.html]]: ادّي الباقات أسامي BEM: [[.plan]] للكارت، و [[.plan__name]] و [[.plan__price]] و [[.plan__unit]] و [[.plan__features]] و [[.plan__feature]] و [[.plan__cta]] و [[.plan__badge]] للي جواه، و [[.plan--featured]] للباقة المميزة.
• في [[css/plans.css]] أول سطر [[@layer reset, components, utilities;]]، وكل حاجة تكتبها جوه طبقة من التلاتة.
• كل كارت فوقه شريط 4px بلون الباقة من [[::before]]، واللون من المتغيّر [[--plan-color]] اللي على كل كارت في الـ HTML.
• الماوس على الكارت بيطلّعه 4px وظله بيكبر، **من غير ما أي حاجة حواليه تتحرك**.
• الكروت عليها [[margin-block-start: 32px]]، والمميزة عليها كمان [[.mt-0]] من طبقة utilities، فبتقف أعلى من جيرانها.
من دروس الوحدة كلها.`,
          tree: R`gym-bem/ | فولدر الموقع
  index.html | الصفحة كلها. جاهزة، وعليك أسامي الـ class بتاعة الباقات
  css/ | ملفات الشكل، في ملفين | الباقات ملفها لوحدها، فتقدر تحطها في صفحة تانية من غير الهيدر والهيرو
    page.css | الهيدر والهيرو والأرضية ومكان الكروت. جاهز ومتلمسهوش
    plans.css | الباقات، في تلات طبقات. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    ring.svg | الحلبة والجوانتيين
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/plans.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الباقات | جيم الحلبة</title>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/plans.css">
</head>
<body>
  <header class="top">
    <a class="brand" href="#start"><img src="images/logo.svg" alt="" width="56" height="56"> الحلبة</a>
    <nav aria-label="أجزاء الصفحة">
      <a href="#plans">الباقات</a>
      <a href="#visit">أول حصة</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="start">
      <div>
        <h1>ادخل الحلبة</h1>
        <p>جيم ملاكمة للمبتدئين والكبار. أول حصة هتتعلم تقف وتحمي وشك، قبل ما تضرب أي ضربة.</p>
      </div>
      <img src="images/ring.svg" alt="حلبة ملاكمة، ومعلّق على حبالها جوانتي أحمر وجوانتي أزرق" width="720" height="480">
    </section>

    <section class="floor" id="plans">
      <h2>الباقات</h2>
      <div class="ring">
        <article style="--plan-color: #1f4e9e">
          <h3>شهر</h3>
          <p>٦٠٠ <span>جنيه</span></p>
          <ul>
            <li>٨ حصص جماعية</li>
            <li>جوانتي سلف من الجيم</li>
          </ul>
          <a href="#visit" aria-label="اشترك في باقة شهر">اشترك</a>
        </article>
        <article style="--plan-color: #c8202f">
          <p>الأشهر</p>
          <h3>٣ شهور</h3>
          <p>١٥٠٠ <span>جنيه</span></p>
          <ul>
            <li>٢٤ حصة جماعية</li>
            <li>٤ حصص مع مدرب لوحدك</li>
            <li>رباط إيد هدية</li>
          </ul>
          <a href="#visit" aria-label="اشترك في باقة ٣ شهور">اشترك</a>
        </article>
        <article style="--plan-color: #8a5a00">
          <h3>سنة</h3>
          <p>٤٨٠٠ <span>جنيه</span></p>
          <ul>
            <li>حصص من غير عدد</li>
            <li>١٢ حصة مع مدرب لوحدك</li>
            <li>تجميد الاشتراك شهر</li>
          </ul>
          <a href="#visit" aria-label="اشترك في باقة سنة">اشترك</a>
        </article>
      </div>
    </section>

    <section class="visit" id="visit">
      <h2>أول حصة عليك إيه؟</h2>
      <p>هدوم رياضة، وإزازة مية، وتيجي بدري ربع ساعة. الجوانتي والرباط علينا.</p>
      <p>كلّمنا نحجزلك: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ جيم الحلبة (اسم متخيل)</footer>
</body>
</html>
~~~

~~~css css/page.css
/* جاهز، ومتلمسهوش: الهيدر والمقدمة والأرضية ومكان الكروت التلاتة جنب بعض.
   الملف ده برّه أي @layer، فهو أقوى من كل طبقاتك. عشان كده مفيهوش ولا سطر عن الكروت نفسها: دي شغلك في plans.css */

body { margin: 0; background: #f3e7cf; color: #1b1b1f; font: 18px/1.6 system-ui, "Segoe UI", Tahoma, sans-serif; }
img { display: block; max-width: 100%; height: auto; }
.top, .hero, .floor, .visit, .end { padding-inline: max(20px, (100% - 1080px) / 2); }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; padding-block: 12px; background: #1b1b1f; color: #f3e7cf; }
.top a { color: inherit; }
.top nav a { margin-inline-start: 20px; }
.brand { display: flex; align-items: center; gap: 12px; font-size: 26px; font-weight: 800; text-decoration: none; }
.brand img { width: 40px; }

/* التلات خطوط اللي تحت الهيرو هما حبال الحلبة */
.hero { display: grid; grid-template-columns: 5fr 7fr; gap: 24px 48px; align-items: center; padding-block: 32px 60px;
  background: linear-gradient(#c8202f, #c8202f) 0 calc(100% - 30px) / 100% 6px no-repeat, linear-gradient(#fff8e6, #fff8e6) 0 calc(100% - 17px) / 100% 6px no-repeat, linear-gradient(#1f4e9e, #1f4e9e) 0 calc(100% - 4px) / 100% 6px no-repeat, #f2b632; }
.hero h1 { margin: 0 0 12px; font-size: clamp(44px, 6.4vw, 76px); line-height: 1.1; font-weight: 900; }
.hero p { margin: 0; max-width: 26em; font-size: 20px; }

.floor { padding-block: 40px 56px; }
.floor h2, .visit h2 { margin: 0 0 8px; font-size: 32px; line-height: 1.3; }
.ring { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; align-items: start; }

.visit { padding-block: 36px; background: #1b1b1f; color: #f3e7cf; }
.visit p { margin: 0 0 8px; }
.visit a { color: #f2b632; }
.end { padding-block: 16px; font-size: 16px; }
.top :focus-visible, .visit :focus-visible { outline: 3px solid #f2b632; outline-offset: 3px; }

@media (max-width: 860px) {
  .hero, .ring { grid-template-columns: minmax(0, 1fr); }
  .hero { padding-top: 24px; }
}
~~~

~~~svg images/ring.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480" width="720" height="480">
  <path d="M360 0 180 300H540Z" fill="#fff" opacity=".5"/>
  <path d="M170 236H550L700 400H20Z" fill="#fff8e6"/><path d="M20 400H700V448H20Z" fill="#1b1b1f"/>
  <path d="M250 250H470L540 372H180Z" fill="none" stroke="#c8202f" stroke-width="5"/>
  <path d="M100 412h36v24h-36zM240 412h36v24h-36zM380 412h36v24h-36zM520 412h36v24h-36zM620 412h36v24h-36z" fill="#f2b632"/>
  <path d="M157 96h26v146h-26Z" fill="#1b1b1f"/><path d="M148 108h44v81.76h-44Z" fill="#fff8e6"/><circle cx="170" cy="90" r="15" fill="#1b1b1f"/><path d="M537 96h26v146h-26Z" fill="#1b1b1f"/><path d="M528 108h44v81.76h-44Z" fill="#fff8e6"/><circle cx="550" cy="90" r="15" fill="#1b1b1f"/>
  <g stroke-width="7" fill="none"><path d="M170 124H550" stroke="#c8202f"/><path d="M170 160H550" stroke="#fff8e6"/><path d="M170 196H550" stroke="#1f4e9e"/></g>
  <g stroke-width="9" fill="none"><path d="M170 124 42 196M550 124 678 196" stroke="#c8202f"/><path d="M170 160 42 246M550 160 678 246" stroke="#fff8e6"/><path d="M170 196 42 296M550 196 678 296" stroke="#1f4e9e"/></g>
  <path d="M29 166h26v236h-26Z" fill="#1b1b1f"/><path d="M20 178h44v132.16000000000003h-44Z" fill="#1f4e9e"/><circle cx="42" cy="160" r="15" fill="#1b1b1f"/><path d="M665 166h26v236h-26Z" fill="#1b1b1f"/><path d="M656 178h44v132.16000000000003h-44Z" fill="#c8202f"/><circle cx="678" cy="160" r="15" fill="#1b1b1f"/>
  <g stroke-width="12" fill="none"><path d="M42 206Q360 222 678 206" stroke="#c8202f"/><path d="M42 256Q360 274 678 256" stroke="#fff8e6"/><path d="M42 306Q360 326 678 306" stroke="#1f4e9e"/></g>
  <path d="M330 214C322 240 306 258 296 282M392 214C402 240 416 256 426 280" stroke="#1b1b1f" stroke-width="4" fill="none"/>
  <g transform="translate(292 334) rotate(14) scale(1 1)"><path d="M-30-62H26V-38H-30Z" fill="#f3e7cf"/><path d="M-30-54H26" stroke="#1b1b1f" stroke-width="3"/><path d="M-32-38H28C54-20 62 8 58 34 54 62 30 74 2 74-32 74-50 54-48 24-47 0-40-18-32-38Z" fill="#c8202f"/><path d="M-32-34C-62-36-74-14-66 8-60 24-44 26-34 14-28 6-28-6-32-18Z" fill="#96131f"/><path d="M-20 52C6 62 34 54 44 30" fill="none" stroke="#f3e7cf" stroke-width="5" stroke-linecap="round" opacity=".55"/><path d="M-14-60V-40M2-60V-40M16-60V-40" stroke="#96131f" stroke-width="3"/></g><g transform="translate(430 334) rotate(-14) scale(-1 1)"><path d="M-30-62H26V-38H-30Z" fill="#f3e7cf"/><path d="M-30-54H26" stroke="#1b1b1f" stroke-width="3"/><path d="M-32-38H28C54-20 62 8 58 34 54 62 30 74 2 74-32 74-50 54-48 24-47 0-40-18-32-38Z" fill="#1f4e9e"/><path d="M-32-34C-62-36-74-14-66 8-60 24-44 26-34 14-28 6-28-6-32-18Z" fill="#143670"/><path d="M-20 52C6 62 34 54 44 30" fill="none" stroke="#f3e7cf" stroke-width="5" stroke-linecap="round" opacity=".55"/><path d="M-14-60V-40M2-60V-40M16-60V-40" stroke="#143670" stroke-width="3"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <path d="M8 8H48V48H8Z" fill="#c8202f"/><g stroke="#f3e7cf" stroke-width="4"><path d="M8 20H48M8 29H48M8 38H48"/></g><path d="M8 6h7v44H8zM41 6h7v44h-7z" fill="#1b1b1f"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[gym-bem.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[gym-bem]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd gym-bem
ni css/plans.css
code .
~~~

~~~bash
cd gym-bem
touch css/plans.css
code .
~~~

**٣. افتح [[index.html]] في VS Code وانزل لـ [[id="plans"]].** هتلاقي تلات [[<article>]]، وكل واحد عليه لون الباقة بس.

**٤. سمّي الأول، وبعدين لوّن.** اكتب كل الـ classes في الـ HTML قبل أول سطر CSS. وبعدها ابدأ [[plans.css]] بسطر ترتيب الطبقات.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`في Computed: [[.plan]] عليه [[margin-top: 32px]] والمميزة [[0px]]، فهي أعلى من جيرانها بـ 32px. وكل selector في components فيه class واحدة، ممكن معاها [[:hover]] أو [[::before]]. ولو كتبت جوه طبقة components قاعدة أتقل زي [[.ring .plan { margin-block-start: 32px; }]]، المميزة لسه [[0px]]. ومفيش في شغلك [[!important]] ولا id.`,
          sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الباقات | جيم الحلبة</title>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/plans.css">
</head>
<body>
  <header class="top">
    <a class="brand" href="#start"><img src="images/logo.svg" alt="" width="56" height="56"> الحلبة</a>
    <nav aria-label="أجزاء الصفحة">
      <a href="#plans">الباقات</a>
      <a href="#visit">أول حصة</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="start">
      <div>
        <h1>ادخل الحلبة</h1>
        <p>جيم ملاكمة للمبتدئين والكبار. أول حصة هتتعلم تقف وتحمي وشك، قبل ما تضرب أي ضربة.</p>
      </div>
      <img src="images/ring.svg" alt="حلبة ملاكمة، ومعلّق على حبالها جوانتي أحمر وجوانتي أزرق" width="720" height="480">
    </section>

    <section class="floor" id="plans">
      <h2>الباقات</h2>
      <div class="ring">
        <article class="plan" style="--plan-color: #1f4e9e">
          <h3 class="plan__name">شهر</h3>
          <p class="plan__price">٦٠٠ <span class="plan__unit">جنيه</span></p>
          <ul class="plan__features">
            <li class="plan__feature">٨ حصص جماعية</li>
            <li class="plan__feature">جوانتي سلف من الجيم</li>
          </ul>
          <a class="plan__cta" href="#visit" aria-label="اشترك في باقة شهر">اشترك</a>
        </article>
        <article class="plan plan--featured mt-0" style="--plan-color: #c8202f">
          <p class="plan__badge">الأشهر</p>
          <h3 class="plan__name">٣ شهور</h3>
          <p class="plan__price">١٥٠٠ <span class="plan__unit">جنيه</span></p>
          <ul class="plan__features">
            <li class="plan__feature">٢٤ حصة جماعية</li>
            <li class="plan__feature">٤ حصص مع مدرب لوحدك</li>
            <li class="plan__feature">رباط إيد هدية</li>
          </ul>
          <a class="plan__cta" href="#visit" aria-label="اشترك في باقة ٣ شهور">اشترك</a>
        </article>
        <article class="plan" style="--plan-color: #8a5a00">
          <h3 class="plan__name">سنة</h3>
          <p class="plan__price">٤٨٠٠ <span class="plan__unit">جنيه</span></p>
          <ul class="plan__features">
            <li class="plan__feature">حصص من غير عدد</li>
            <li class="plan__feature">١٢ حصة مع مدرب لوحدك</li>
            <li class="plan__feature">تجميد الاشتراك شهر</li>
          </ul>
          <a class="plan__cta" href="#visit" aria-label="اشترك في باقة سنة">اشترك</a>
        </article>
      </div>
    </section>

    <section class="visit" id="visit">
      <h2>أول حصة عليك إيه؟</h2>
      <p>هدوم رياضة، وإزازة مية، وتيجي بدري ربع ساعة. الجوانتي والرباط علينا.</p>
      <p>كلّمنا نحجزلك: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ جيم الحلبة (اسم متخيل)</footer>
</body>
</html>
~~~

~~~css css/plans.css
/* ترتيب الطبقات هو اللي بيقرر مين يكسب، قبل ما المتصفح يبص على وزن الـ selector:
   اللي في طبقة متأخرة بيغلب أي حاجة في طبقة قبلها */
@layer reset, components, utilities;

@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
  h3, p, ul { margin: 0; }
  ul { padding: 0; list-style: none; }
}

@layer components {
  .plan {
    position: relative;
    margin-block-start: 32px;
    padding: 28px 24px 24px;
    border: 2px solid #1b1b1f;
    background: #fffaf0;
    box-shadow: 0 2px 0 #1b1b1f;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  /* شريط بلون الباقة فوق الكارت */
  .plan::before { content: ""; position: absolute; inset: 0 0 auto; height: 4px; background: var(--plan-color); }
  /* transform بيحرّك الكارت لوحده. margin كان هيزق اللي حواليه */
  .plan:hover { transform: translateY(-4px); box-shadow: 0 14px 22px rgb(27 27 31 / 0.25); }

  .plan--featured { border-color: var(--plan-color); }

  .plan__badge { position: absolute; top: 24px; inset-inline-end: 24px; padding: 2px 14px; background: var(--plan-color); color: white; font-size: 16px; font-weight: 700; }
  .plan__name { font-size: 24px; line-height: 1.4; }
  .plan__price { margin-block: 4px 12px; font-size: 48px; line-height: 1.2; font-weight: 900; color: var(--plan-color); }
  .plan__unit { font-size: 18px; font-weight: 400; color: #4a4640; }
  .plan__features { margin-block-end: 20px; }
  .plan__feature { padding-block: 6px; border-block-start: 1px dashed #b9a988; }
  .plan__cta { display: block; padding: 12px; background: #1b1b1f; color: white; font-weight: 700; text-align: center; text-decoration: none; }
  .plan__cta:hover { background: var(--plan-color); }
  .plan__cta:focus-visible { outline: 3px solid var(--plan-color); outline-offset: 3px; }
}

@layer utilities {
  /* وزنها (0,1,0) زي .plan، وبتكسب عشان طبقتها بعدها */
  .mt-0 { margin-block-start: 0; }
}
~~~

~~~view 760 1500 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الباقات | جيم الحلبة</title>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/plans.css">
</head>
<body>
  <header class="top">
    <a class="brand" href="#start"><img src="images/logo.svg" alt="" width="56" height="56"> الحلبة</a>
    <nav aria-label="أجزاء الصفحة">
      <a href="#plans">الباقات</a>
      <a href="#visit">أول حصة</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="start">
      <div>
        <h1>ادخل الحلبة</h1>
        <p>جيم ملاكمة للمبتدئين والكبار. أول حصة هتتعلم تقف وتحمي وشك، قبل ما تضرب أي ضربة.</p>
      </div>
      <img src="images/ring.svg" alt="حلبة ملاكمة، ومعلّق على حبالها جوانتي أحمر وجوانتي أزرق" width="720" height="480">
    </section>

    <section class="floor" id="plans">
      <h2>الباقات</h2>
      <div class="ring">
        <article class="plan" style="--plan-color: #1f4e9e">
          <h3 class="plan__name">شهر</h3>
          <p class="plan__price">٦٠٠ <span class="plan__unit">جنيه</span></p>
          <ul class="plan__features">
            <li class="plan__feature">٨ حصص جماعية</li>
            <li class="plan__feature">جوانتي سلف من الجيم</li>
          </ul>
          <a class="plan__cta" href="#visit" aria-label="اشترك في باقة شهر">اشترك</a>
        </article>
        <article class="plan plan--featured mt-0" style="--plan-color: #c8202f">
          <p class="plan__badge">الأشهر</p>
          <h3 class="plan__name">٣ شهور</h3>
          <p class="plan__price">١٥٠٠ <span class="plan__unit">جنيه</span></p>
          <ul class="plan__features">
            <li class="plan__feature">٢٤ حصة جماعية</li>
            <li class="plan__feature">٤ حصص مع مدرب لوحدك</li>
            <li class="plan__feature">رباط إيد هدية</li>
          </ul>
          <a class="plan__cta" href="#visit" aria-label="اشترك في باقة ٣ شهور">اشترك</a>
        </article>
        <article class="plan" style="--plan-color: #8a5a00">
          <h3 class="plan__name">سنة</h3>
          <p class="plan__price">٤٨٠٠ <span class="plan__unit">جنيه</span></p>
          <ul class="plan__features">
            <li class="plan__feature">حصص من غير عدد</li>
            <li class="plan__feature">١٢ حصة مع مدرب لوحدك</li>
            <li class="plan__feature">تجميد الاشتراك شهر</li>
          </ul>
          <a class="plan__cta" href="#visit" aria-label="اشترك في باقة سنة">اشترك</a>
        </article>
      </div>
    </section>

    <section class="visit" id="visit">
      <h2>أول حصة عليك إيه؟</h2>
      <p>هدوم رياضة، وإزازة مية، وتيجي بدري ربع ساعة. الجوانتي والرباط علينا.</p>
      <p>كلّمنا نحجزلك: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
    </section>
  </main>

  <footer class="end">© ٢٠٢٦ جيم الحلبة (اسم متخيل)</footer>
</body>
</html>
~~~

**هتشوف إيه:** تلات كروت على أرضية الحلبة: «شهر» بشريط أزرق، و «٣ شهور» بشريط وحدود حمر وشارة «الأشهر» وواقفة أعلى من جيرانها، و «سنة» بشريط دهبي. والماوس على أي كارت بيرفعه شوية.

**الـ BEM في تلات سطور:**

- [[.plan]] هو الـ **Block**: الحاجة المستقلة.
- [[.plan__price]] هو الـ **Element**: حتة جوه البلوك (اسم البلوك وشرطتين تحت).
- [[.plan--featured]] هو الـ **Modifier**: نسخة مختلفة من نفس البلوك (اسم البلوك وشرطتين)، وبيتكتب **مع** [[.plan]] مش بداله.

الفايدة: كل selector فيه class واحدة، فالأوزان متساوية تقريبًا، ومفيش [[.floor .ring article h3 span]] محدش يعرف يغلبه بعد كده.

**الـ [[@layer]]:** السطر الأول بيحدد الترتيب. المتصفح بيبص على الطبقة **قبل** الـ specificity: أي قاعدة في طبقة متأخرة بتغلب أي قاعدة في طبقة قبلها، مهما كان وزن الـ selector. وده اللي بيخلّي [[.mt-0]] تكسب دايمًا.

**اللون من الـ HTML:** [[style="--plan-color: #1f4e9e"]] مش بيحط شكل، بيحط متغيّر بس. والـ CSS هو اللي بيقرر يستخدمه فين: الشريط، والسعر، وحد المميزة، وإطار الـ focus. لو زوّدت باقة رابعة مش محتاج تكتب CSS جديد.

**ليه [[transform]] مش [[margin]] للـ hover:** الـ margin بيغيّر الـ layout، فالمتصفح بيحسب أماكن اللي حوالين الكارت من الأول. جرّبنا الاتنين: لو كارت «سنة» اتحرك 4px بـ [[margin]]، القسم الأسود اللي تحت الكروت كله بيطلع 4px معاه. وبـ [[transform]] مبيتحركش.

**[[aria-label]] على اللينكات (جاهز):** التلات لينكات اسمهم «اشترك». اللي بيستخدم قارئ شاشة وفتح لستة اللينكات هيسمع «اشترك في باقة ٣ شهور» بدل «اشترك» تلات مرات.

**خد بالك:** CSS مكتوب من غير [[@layer]] أقوى من **أي** طبقة. [[page.css]] هنا من غير طبقات، وعشان كده مفيهوش ولا سطر عن الكروت. لو ضفت ملف قديم بيلمسها هيغلب [[.mt-0]]. الحل: حطه هو كمان في طبقة: [[@import url("old.css") layer(legacy);]]

**القياس من Chrome:** [[margin-top]] بتاع الباقة المميزة في خمس تجارب:

- الحل زي ما هو: **0px**.
- زوّدنا [[.ring .plan { margin-block-start: 32px; }]] جوه components: **لسه 0px**. الطبقة كسبت الوزن.
- نفس الزيادة، بس شلنا كل الـ [[@layer]] من الملف: **32px**. الوزن (0,2,0) غلب (0,1,0).
- كتبنا [[.plan { margin-block-start: 32px; }]] برّه أي طبقة: **32px**. اللي برّه الطبقات بيغلب.
- قلبنا السطر الأول لـ [[@layer utilities, components, reset;]]: **32px**. السطر ده هو اللي بيقرر.` },
        { lvl: "صغير",
          dir: "featured-plan",
          t: R`كارت الباقة المميزة أكبر من جيرانه وفوقه شارة سطرين`,
          site: 1,
          pic: "featured-plan",
          what: R`«مركز مرجان» بيعلّم غوص (متخيل)، وعنده تلات كورسات. البحر والقاع والكلام جاهزين، والكروت عليك في [[css/plans.css]]:
• [[.plan]]: عرضه 270 وأرضيته [[#fffaf0]] وحده 2px [[#5cc4c4]] وأركانه 14px. ورقم العمق [[.plan__depth]] كبير 46px، والسعر فوقه خط متقطع.
• [[.plan--featured]]: أكبر من جيرانه: عرضه 310 وجواه مسافة أكبر فوق وتحت، وحده 4px مرجاني [[#e4572e]]، وتحته ظل.
• فوقه شارة سطرين («الأكتر طلبًا» و «وفّر ٢٥٪») نصها فوق الكارت ونصها جواه، من [[::before]] ومن غير ولا عنصر زيادة في الـ HTML.
من دروس «pseudo-elements» و «position» و «box model».`,
          tree: R`featured-plan/ | فولدر الموقع
  index.html | الصفحة كلها. جاهزة، والكروت عليها أسامي الـ class
  css/ | ملفات الشكل، في ملفين | المكان في ملف والكارت في ملف: تغيّر شكل الباقة المميزة من غير ما تلمس الصفحة
    page.css | الهيدر والبحر والقاع ومكان الكروت. جاهز ومتلمسهوش
    plans.css | الكروت والشارة. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    sea.svg | المركب والغطاس والسمك
    reef.svg | الشعاب المرجانية في آخر الصفحة
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/plans.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كورسات الغوص | مركز مرجان</title>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/plans.css">
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="56" height="56"> مركز مرجان</p>
    <p>كلّمنا: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
  </header>

  <main>
    <h1>اتعلّم الغوص من أول نفس</h1>
    <img class="sea" src="images/sea.svg" alt="مركب غوص على وش المية، وغطاس نازل منها وسط السمك" width="1440" height="420">

    <section class="deep">
      <h2>تنزل لحد فين؟</h2>
      <ul class="plans">
        <li class="plan">
          <h3>تجربة</h3>
          <p class="plan__depth">٥ متر</p>
          <p>غطسة واحدة مع مدرب ماسك إيدك.</p>
          <p class="plan__price">٩٠٠ جنيه</p>
        </li>
        <li class="plan plan--featured">
          <h3>غطّاس مبتدئ</h3>
          <p class="plan__depth">١٨ متر</p>
          <p>أربع أيام، وخمس غطسات، ورخصة باسمك في الآخر.</p>
          <p class="plan__price">٦٥٠٠ جنيه</p>
        </li>
        <li class="plan">
          <h3>متقدم</h3>
          <p class="plan__depth">٣٠ متر</p>
          <p>للي معاه رخصة: غطس ليلي وملاحة.</p>
          <p class="plan__price">٥٢٠٠ جنيه</p>
        </li>
      </ul>
      <p class="note">البدلة والأنبوبة والمركب جوه السعر. ولازم تكون بتعرف تعوم.</p>
    </section>
  </main>

  <footer>
    <img src="images/reef.svg" alt="" width="1440" height="200">
    <p>© ٢٠٢٦ مركز مرجان للغوص (اسم متخيل)</p>
  </footer>
</body>
</html>
~~~

~~~css css/page.css
/* جاهز، ومتلمسهوش: الهيدر والبحر والقاع، ومكان الكروت التلاتة.
   مفيش هنا أي شكل للكروت: ده شغلك في plans.css */

body { margin: 0; background: #0a2f4c; color: #0b2c47; font: 18px/1.6 system-ui, "Segoe UI", Tahoma, sans-serif; }
img { display: block; max-width: 100%; height: auto; }
h1, h2, h3, p, ul { margin: 0; }
.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; padding: 14px max(20px, (100% - 1080px) / 2) 0; background: #ffe3bd; }
.top a { color: inherit; }
.brand { display: flex; align-items: center; gap: 12px; font-size: 24px; font-weight: 800; }
.brand img { width: 36px; }
h1 { padding: 28px 20px 8px; background: #ffe3bd; font-size: clamp(34px, 5vw, 58px); line-height: 1.2; font-weight: 900; text-align: center; }
.sea { width: 100%; min-height: 240px; object-fit: cover; object-position: 40% 50%; }

.deep { padding: 36px 20px 8px; background: linear-gradient(#107387, #0a2f4c); color: #fffaf0; text-align: center; }
.deep h2 { margin-bottom: 64px; font-size: 32px; }
.note { margin-top: 40px; }

/* الكروت جنب بعض ومتوسّطين بالطول، وبيلفّوا تحت بعض على الموبايل. 48px بين السطور عشان الشارة تلاقي مكان */
.plans { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 48px 24px; padding: 0; list-style: none; }

footer { color: #fffaf0; text-align: center; }
footer img { width: 100%; min-height: 110px; object-fit: cover; }
footer p { padding: 12px 20px 20px; font-size: 16px; }
:focus-visible { outline: 3px solid #e4572e; outline-offset: 3px; }
~~~

~~~svg images/sea.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 420" width="1440" height="420">
  <rect width="1440" height="420" fill="#ffe3bd"/><circle cx="1010" cy="96" r="54" fill="#ff8f6b"/>
  <path d="M0 176 160 96 280 150 420 70 600 176Z" fill="#e9b98f"/><path d="M300 176 470 118 640 176ZM1080 176 1240 104 1440 160V176Z" fill="#d99f78"/>
  <path d="M0 176H1440V420H0Z" fill="#23a3ad"/><path d="M0 176q30-14 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V196H0Z" fill="#5cc4c4"/>
  <path d="M0 268Q360 236 720 268T1440 262V420H0Z" fill="#178a99"/><path d="M0 352Q360 322 720 350T1440 344V420H0Z" fill="#107387"/>
  <g transform="translate(640 176)"><path d="M-130-26H150C142 14 116 26 84 26H-86C-112 26-126 4-130-26Z" fill="#fffaf0"/><path d="M-130-26H150L146-12H-128Z" fill="#e4572e"/><path d="M-50-76H70V-26H-50Z" fill="#fffaf0"/><path d="M-62-84H84V-74H-62Z" fill="#0b2c47"/><path d="M-38-66H-10V-44H-38ZM2-66H30V-44H2ZM42-66H62V-44H42Z" fill="#5cc4c4"/><path d="M112-26V-112" stroke="#0b2c47" stroke-width="5"/><path d="M114-112H166V-78H114Z" fill="#e4572e"/><path d="M114-104 166-84" stroke="#fffaf0" stroke-width="8"/></g>
  <path d="M560 202C552 252 512 270 486 292" stroke="#fffaf0" stroke-width="3" fill="none" stroke-dasharray="7 6"/>
  <g transform="translate(430 306) rotate(12)"><path d="M-70-6C-40-22 10-22 34-10 40 4 34 14 20 16H-60Z" fill="#0b2c47"/><path d="M-22-34H24C32-34 32-18 24-18H-22Z" fill="#ffb52e"/><circle cx="50" cy="-4" r="17" fill="#f1c8a0"/><path d="M34-10C36-26 60-28 66-14L64-6 40-2Z" fill="#0b2c47"/><path d="M48-10H70V4H50Z" fill="#5cc4c4" stroke="#e4572e" stroke-width="4"/><path d="M-66-4-112-18-116-4-68 8ZM-62 10-106 22-102 36-58 16Z" fill="#e4572e"/><path d="M10 10 44 30" stroke="#0b2c47" stroke-width="11" stroke-linecap="round"/></g>
  <g fill="none" stroke="#d6f3f0" stroke-width="3"><circle cx="508" cy="276" r="7"/><circle cx="522" cy="252" r="5"/><circle cx="514" cy="232" r="4"/></g>
  <g transform="translate(860 280) scale(0.9 0.9)"><path d="M-34 0C-16-22 18-22 34 0 18 22-16 22-34 0Z" fill="#ffb52e"/><path d="M-28 0-52-16V16Z" fill="#e4572e"/><path d="M4-17C10-8 10 8 4 17M-10-16C-5-7-5 7-10 16" stroke="#e4572e" stroke-width="5" fill="none"/><circle cx="20" cy="-4" r="4" fill="#0b2c47"/></g><g transform="translate(960 320) scale(0.7 0.7)"><path d="M-34 0C-16-22 18-22 34 0 18 22-16 22-34 0Z" fill="#ffb52e"/><path d="M-28 0-52-16V16Z" fill="#e4572e"/><path d="M4-17C10-8 10 8 4 17M-10-16C-5-7-5 7-10 16" stroke="#e4572e" stroke-width="5" fill="none"/><circle cx="20" cy="-4" r="4" fill="#0b2c47"/></g><g transform="translate(220 300) scale(-0.8 0.8)"><path d="M-34 0C-16-22 18-22 34 0 18 22-16 22-34 0Z" fill="#fffaf0"/><path d="M-28 0-52-16V16Z" fill="#ff8f6b"/><path d="M4-17C10-8 10 8 4 17M-10-16C-5-7-5 7-10 16" stroke="#ff8f6b" stroke-width="5" fill="none"/><circle cx="20" cy="-4" r="4" fill="#0b2c47"/></g><g transform="translate(1210 300) scale(-1.1 1.1)"><path d="M-34 0C-16-22 18-22 34 0 18 22-16 22-34 0Z" fill="#ff8f6b"/><path d="M-28 0-52-16V16Z" fill="#e4572e"/><path d="M4-17C10-8 10 8 4 17M-10-16C-5-7-5 7-10 16" stroke="#e4572e" stroke-width="5" fill="none"/><circle cx="20" cy="-4" r="4" fill="#0b2c47"/></g><g transform="translate(1100 360) scale(-0.6 0.6)"><path d="M-34 0C-16-22 18-22 34 0 18 22-16 22-34 0Z" fill="#fffaf0"/><path d="M-28 0-52-16V16Z" fill="#ffb52e"/><path d="M4-17C10-8 10 8 4 17M-10-16C-5-7-5 7-10 16" stroke="#ffb52e" stroke-width="5" fill="none"/><circle cx="20" cy="-4" r="4" fill="#0b2c47"/></g><g transform="translate(120 360) scale(-0.6 0.6)"><path d="M-34 0C-16-22 18-22 34 0 18 22-16 22-34 0Z" fill="#ffb52e"/><path d="M-28 0-52-16V16Z" fill="#e4572e"/><path d="M4-17C10-8 10 8 4 17M-10-16C-5-7-5 7-10 16" stroke="#e4572e" stroke-width="5" fill="none"/><circle cx="20" cy="-4" r="4" fill="#0b2c47"/></g>
</svg>
~~~

~~~svg images/reef.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 200" width="1440" height="200">
  <path d="M0 150Q180 96 360 142T760 138 1140 150 1440 120V200H0Z" fill="#06223a"/>
  <g transform="translate(180 200) scale(1.1)" stroke="#e4572e" stroke-width="16" stroke-linecap="round" fill="none"><path d="M0 0V-96M0-40C-34-46-40-70-38-92M0-56C30-60 40-82 38-108M-24-52C-40-50-58-58-60-76M26-66C42-62 60-66 64-84"/></g><g transform="translate(330 200) scale(0.7)" stroke="#ff8f6b" stroke-width="16" stroke-linecap="round" fill="none"><path d="M0 0V-96M0-40C-34-46-40-70-38-92M0-56C30-60 40-82 38-108M-24-52C-40-50-58-58-60-76M26-66C42-62 60-66 64-84"/></g><path d="M90 200C72 161 108 122 90 70" stroke="#2f9e7e" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M120 200C102 173 138 146 120 110" stroke="#2f9e7e" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M560 200C542 167 578 134 560 90" stroke="#2f9e7e" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M590 200C572 177.2 608 154.4 590 124" stroke="#2f9e7e" stroke-width="12" stroke-linecap="round" fill="none"/><g transform="translate(720 200) scale(0.9)" stroke="#ffb52e" stroke-width="16" stroke-linecap="round" fill="none"><path d="M0 0V-96M0-40C-34-46-40-70-38-92M0-56C30-60 40-82 38-108M-24-52C-40-50-58-58-60-76M26-66C42-62 60-66 64-84"/></g><g transform="translate(860 200) scale(0.6)" stroke="#e4572e" stroke-width="16" stroke-linecap="round" fill="none"><path d="M0 0V-96M0-40C-34-46-40-70-38-92M0-56C30-60 40-82 38-108M-24-52C-40-50-58-58-60-76M26-66C42-62 60-66 64-84"/></g><g transform="translate(1120 200) scale(1.2)" stroke="#ff8f6b" stroke-width="16" stroke-linecap="round" fill="none"><path d="M0 0V-96M0-40C-34-46-40-70-38-92M0-56C30-60 40-82 38-108M-24-52C-40-50-58-58-60-76M26-66C42-62 60-66 64-84"/></g><path d="M1010 200C992 164 1028 128 1010 80" stroke="#2f9e7e" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M1250 200C1232 171.2 1268 142.4 1250 104" stroke="#2f9e7e" stroke-width="12" stroke-linecap="round" fill="none"/><g transform="translate(1340 200) scale(0.8)" stroke="#e4572e" stroke-width="16" stroke-linecap="round" fill="none"><path d="M0 0V-96M0-40C-34-46-40-70-38-92M0-56C30-60 40-82 38-108M-24-52C-40-50-58-58-60-76M26-66C42-62 60-66 64-84"/></g>
  <path d="M0 176Q240 146 480 172T980 168 1440 160V200H0Z" fill="#0a2f4c"/>
  <g transform="translate(470 160)"><path d="M0-22 7-7 23-6 11 5 15 21 0 12-15 21-11 5-23-6-7-7Z" fill="#ffb52e"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56"><path d="M4 10H52V46H4Z" fill="#e4572e"/><path d="M4 10 52 46" stroke="#fffaf0" stroke-width="12"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[featured-plan.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[featured-plan]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd featured-plan
ni css/plans.css
code .
~~~

~~~bash
cd featured-plan
touch css/plans.css
code .
~~~

**٣. افتح [[index.html]] بدبل كليك.** البحر تمام، وتحته أسعار مكتوبة على المية من غير كروت.

**٤. ابدأ بالكارت العادي، وبعده المميز، وآخر حاجة الشارة.** ولما توصل للشارة اكتب [[top: 0]] الأول من غير [[transform]]، وشوف هي فين، وبعدها ضيف [[translateY(-50%)]] وشوف الفرق.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`الشارة سطرين، ونصها فوق حد الكارت ونصها تحته. كبّر خطها من 18px لـ 26px من DevTools: لسه واقفة في النص. والكارت المميز 310 وأطول من جيرانه (270) من غير ما يغطّي عليهم. وعلى 390px الكروت تحت بعض، والشارة مش راكبة على الكارت اللي فوقها، ومفيش scroll أفقي.`,
          sol: R`~~~css css/plans.css
*, *::before, *::after { box-sizing: border-box; }

.plan {
  position: relative;
  width: 270px;
  padding: 28px 24px;
  border: 2px solid #5cc4c4;
  border-radius: 14px;
  background: #fffaf0;
  color: #0b2c47;
}
.plan h3 { font-size: 22px; }
.plan__depth { font-size: 46px; line-height: 1.3; font-weight: 900; color: #0f6f82; }
.plan__price { margin-top: 12px; padding-top: 12px; border-top: 2px dashed #5cc4c4; font-size: 22px; font-weight: 700; }

/* أكبر من جيرانه بـ padding وحد حقيقيين: بياخد مكان فعلي، فمبيغطّيش على حد */
.plan--featured {
  width: 310px;
  padding-block: 60px 44px;
  border: 4px solid #e4572e;
  box-shadow: 0 18px 36px rgb(3 20 36 / 0.5);
}

/* الشارة: أولها على أول الكارت، وبعدين تطلع لفوق نص طولها هي */
.plan--featured::before {
  content: "الأكتر طلبًا\A وفّر ٢٥٪";
  white-space: pre;
  position: absolute;
  top: 0;
  inset-inline: 0;
  width: max-content;
  margin-inline: auto;
  padding: 8px 24px;
  border-radius: 10px;
  background: #b83a16;
  color: white;
  font-weight: 700;
  line-height: 1.4;
  transform: translateY(-50%);
}
~~~

~~~view 1100 2000 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كورسات الغوص | مركز مرجان</title>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/plans.css">
</head>
<body>
  <header class="top">
    <p class="brand"><img src="images/logo.svg" alt="" width="56" height="56"> مركز مرجان</p>
    <p>كلّمنا: <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
  </header>

  <main>
    <h1>اتعلّم الغوص من أول نفس</h1>
    <img class="sea" src="images/sea.svg" alt="مركب غوص على وش المية، وغطاس نازل منها وسط السمك" width="1440" height="420">

    <section class="deep">
      <h2>تنزل لحد فين؟</h2>
      <ul class="plans">
        <li class="plan">
          <h3>تجربة</h3>
          <p class="plan__depth">٥ متر</p>
          <p>غطسة واحدة مع مدرب ماسك إيدك.</p>
          <p class="plan__price">٩٠٠ جنيه</p>
        </li>
        <li class="plan plan--featured">
          <h3>غطّاس مبتدئ</h3>
          <p class="plan__depth">١٨ متر</p>
          <p>أربع أيام، وخمس غطسات، ورخصة باسمك في الآخر.</p>
          <p class="plan__price">٦٥٠٠ جنيه</p>
        </li>
        <li class="plan">
          <h3>متقدم</h3>
          <p class="plan__depth">٣٠ متر</p>
          <p>للي معاه رخصة: غطس ليلي وملاحة.</p>
          <p class="plan__price">٥٢٠٠ جنيه</p>
        </li>
      </ul>
      <p class="note">البدلة والأنبوبة والمركب جوه السعر. ولازم تكون بتعرف تعوم.</p>
    </section>
  </main>

  <footer>
    <img src="images/reef.svg" alt="" width="1440" height="200">
    <p>© ٢٠٢٦ مركز مرجان للغوص (اسم متخيل)</p>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** تلات كروت نازلين في مية بتغمق. اللي في النص (غطّاس مبتدئ، ١٨ متر) أكبر وحده مرجاني وتحته ظل، وفوقه شارة حمرا فيها سطرين.

**الشارة خطوة خطوة:**

1. [[content: "الأكتر طلبًا\A وفّر ٢٥٪"]]: الكلام نفسه. [[\A]] هو كود سطر جديد في CSS، والمسافة اللي بعده بتقفل الكود ومش بتظهر.
2. [[white-space: pre]]: من غيره المتصفح بيعامل السطر الجديد كأنه مسافة، والكلام يطلع سطر واحد.
3. [[position: absolute]] و [[top: 0]]: أول الشارة عند أول الكارت من جوه، يعني تحت الحد على طول. والكارت عليه [[position: relative]] عشان الحساب يبقى منه.
4. [[inset-inline: 0]] و [[width: max-content]] و [[margin-inline: auto]]: عرضها قد كلامها، وفي نص الكارت.
5. [[transform: translateY(-50%)]]: الـ 50% هنا من طول الشارة **نفسها**. فبتطلع لفوق نص طولها، أيًّا كان طولها.

**ليه مش [[top: -30px]]:** هيبقى صح للخط ده بس. كبّر الخط أو زوّد سطر، والشارة تتزق من مكانها. شوف القياس تحت.

**ليه الكارت أكبر بالـ padding مش بـ [[scale()]]:** [[transform: scale(1.1)]] بيكبّر الرسمة بس، والمكان المحجوز للكارت زي ما هو، فممكن يركب على جيرانه. أما العرض والـ padding فبيكبّروا الكارت فعلًا، والتانيين بيوسّعوله.

**على الموبايل:** الكروت بتنزل تحت بعض، والشارة طالعة 33px فوق كارتها. عشان كده المسافة بين السطور في [[page.css]] 48px، والمسافة بين الأعمدة 24px: [[gap: 48px 24px]].

**الكلام في [[::before]]:** Chrome بيوصّله لقارئ الشاشة، بس مش هتعرف تعلّمه وتنسخه، وأدوات الترجمة ممكن متشوفوش. الشارة هنا تسويق. لو كانت معلومة مهمة، زي السعر، لازم تبقى في الـ HTML.

**الغلطة الشايعة:** [[overflow: hidden]] على الكارت المميز عشان الأركان المدوّرة. ده بيقص نص الشارة اللي فوق.

~~~text القياس من Chrome (على شاشة 1200)
الكروت (العرض × الطول)          270 × 273.8     310 × 325.8     270 × 273.8
حد الكارت المميز                من 659.2 لـ 663.2
نص الشارة بخط 18px              663.2     (طولها 66.4 وطلعت 33.2)
نص الشارة بخط 26px              663.2     (طولها 88.8 وطلعت 44.4)
نفس الـ 26px بـ top: -20px       687.6     اتزقت 24px لتحت
~~~` },
        { lvl: "متوسط",
          dir: "bg-library",
          t: R`مكتبة خلفيات من غير صور`,
          site: 1,
          pic: "bg-library",
          what: R`«ورشة لفّة» بتبيع ورق حيطة (متخيلة)، وده الكتالوج: صالة فيها كنبة، وحيطتها بتلبس النقشة اللي تختارها. الصالة والزراير جاهزين، والنقشات التمنية عليك في [[css/patterns.css]]، **كل نقشة قاعدة واحدة في سطر واحد** وبالـ gradients بس:
• [[.dots]] نقط، بـ [[radial-gradient]] و [[background-size]].
• [[.grid]] مربعات كراسة، باتنين [[linear-gradient]].
• [[.stripes]] خطوط مايلة، بـ [[repeating-linear-gradient]].
• [[.checker]] شطرنج، بـ [[conic-gradient]].
• [[.aurora]] هالة ناعمة: تلات [[radial-gradient]] شفافين فوق لون.
• [[.duo]] تدرّج لونين.
• [[.waves]] أمواج، من حلقات مقصوصة.
• [[.plaid]] كاروهات، من خطوط شفافة في الاتجاهين.
من درس الـ gradients والخلفيات.`,
          tree: R`bg-library/ | فولدر الكتالوج
  index.html | الصالة وتمن لفّات، وكل لفّة عليها class نقشتها. جاهز
  css/ | ملفات الشكل، في ملفين | النقشات لوحدها عشان الملف ده هو اللي هتاخده معاك لأي مشروع
    page.css | الصالة واللفّات والزراير. جاهز ومتلمسهوش
    patterns.css | التمن نقشات. انت اللي بتعمله
  js/ | السكريبتات
    rolls.js | بيعلّق النقشة على الحيطة، وبيكتب كودها تحتها، وبينسخه. جاهز
  images/ | الرسومات، جاهزة
    room.svg | الكنبة والأباجورة والمكتبة. الحيطة فيها شفافة، فالنقشة بتبان من وراها
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/patterns.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كتالوج ورق الحيطة | ورشة لفّة</title>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/patterns.css">
</head>
<body>
  <header>
    <p class="brand"><img src="images/logo.svg" alt="" width="56" height="56"> ورشة لفّة</p>
    <h1>ورق حيطة، من غير ولا صورة</h1>
    <p>تمن نقشات مكتوبة CSS. دوس «علّقها» وشوفها على الحيطة، وخد الكود معاك.</p>
  </header>

  <main>
    <div class="wall dots" id="wall">
      <img src="images/room.svg" alt="صالة فيها كنبة خضرا وأباجورة ومكتبة صغيرة، والحيطة وراهم عليها النقشة" width="1080" height="460">
    </div>
    <p class="now" role="status">على الحيطة: نقط</p>

    <ul class="rolls">
      <li>
        <div class="roll dots"></div>
        <h2>نقط</h2>
        <p>أوضة الأطفال</p>
        <pre><code data-rule=".dots"></code></pre>
        <button type="button" data-hang="dots" aria-label="علّق نقشة نقط">علّقها</button>
        <button type="button" data-copy=".dots" aria-label="انسخ الـ CSS بتاع نقط">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll grid"></div>
        <h2>مربعات كراسة</h2>
        <p>المكتب</p>
        <pre><code data-rule=".grid"></code></pre>
        <button type="button" data-hang="grid" aria-label="علّق نقشة مربعات كراسة">علّقها</button>
        <button type="button" data-copy=".grid" aria-label="انسخ الـ CSS بتاع مربعات كراسة">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll stripes"></div>
        <h2>خطوط مايلة</h2>
        <p>المدخل</p>
        <pre><code data-rule=".stripes"></code></pre>
        <button type="button" data-hang="stripes" aria-label="علّق نقشة خطوط مايلة">علّقها</button>
        <button type="button" data-copy=".stripes" aria-label="انسخ الـ CSS بتاع خطوط مايلة">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll checker"></div>
        <h2>شطرنج</h2>
        <p>المطبخ</p>
        <pre><code data-rule=".checker"></code></pre>
        <button type="button" data-hang="checker" aria-label="علّق نقشة شطرنج">علّقها</button>
        <button type="button" data-copy=".checker" aria-label="انسخ الـ CSS بتاع شطرنج">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll aurora"></div>
        <h2>هالة ناعمة</h2>
        <p>أوضة النوم</p>
        <pre><code data-rule=".aurora"></code></pre>
        <button type="button" data-hang="aurora" aria-label="علّق نقشة هالة ناعمة">علّقها</button>
        <button type="button" data-copy=".aurora" aria-label="انسخ الـ CSS بتاع هالة ناعمة">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll duo"></div>
        <h2>تدرّج لونين</h2>
        <p>الصالة</p>
        <pre><code data-rule=".duo"></code></pre>
        <button type="button" data-hang="duo" aria-label="علّق نقشة تدرّج لونين">علّقها</button>
        <button type="button" data-copy=".duo" aria-label="انسخ الـ CSS بتاع تدرّج لونين">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll waves"></div>
        <h2>أمواج</h2>
        <p>الحمام</p>
        <pre><code data-rule=".waves"></code></pre>
        <button type="button" data-hang="waves" aria-label="علّق نقشة أمواج">علّقها</button>
        <button type="button" data-copy=".waves" aria-label="انسخ الـ CSS بتاع أمواج">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll plaid"></div>
        <h2>كاروهات</h2>
        <p>السفرة</p>
        <pre><code data-rule=".plaid"></code></pre>
        <button type="button" data-hang="plaid" aria-label="علّق نقشة كاروهات">علّقها</button>
        <button type="button" data-copy=".plaid" aria-label="انسخ الـ CSS بتاع كاروهات">انسخ الـ CSS</button>
      </li>
    </ul>
  </main>

  <script src="js/rolls.js"></script>
</body>
</html>
~~~

~~~css css/page.css
/* جاهز، ومتلمسهوش: الأوضة والكروت والزراير. النقشات نفسها شغلك في patterns.css */

*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: #f4efe4; color: #26302d; font: 17px/1.6 system-ui, "Segoe UI", Tahoma, sans-serif; }
img { display: block; max-width: 100%; height: auto; }
h1, h2, p, ul, pre { margin: 0; padding: 0; }
header, main { max-width: 1120px; margin-inline: auto; padding-inline: 20px; }
header { padding-block: 20px; }
.brand { display: flex; align-items: center; gap: 10px; font-size: 22px; font-weight: 800; }
.brand img { width: 36px; }
h1 { margin-block: 12px 4px; font-size: clamp(30px, 4.4vw, 46px); line-height: 1.25; }

/* الحيطة: الرسمة شفافة من ورا، فالنقشة بتبان وراها. و resize بيخليك تكبّر الحيطة وتتأكد إن النقشة بتتكرر من غير قطع */
.wall { height: 460px; padding-top: 0; border: 10px solid #26302d; overflow: hidden; resize: both; max-width: 100%; display: flex; align-items: flex-end; background-color: #e2d9c6; }
.wall img { width: 100%; }
.now { padding-block: 10px 28px; font-weight: 700; }

.rolls { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr)); gap: 36px 24px; padding-bottom: 48px; list-style: none; }
.rolls li { display: flex; flex-wrap: wrap; align-content: flex-start; gap: 0 8px; }
.rolls li > :not(button) { flex: 0 0 100%; }

/* الرول: ماسورة فوق، والورقة نازلة منها */
.roll { position: relative; height: 190px; margin-top: 12px; background-color: #e2d9c6; }
.roll::before { content: ""; position: absolute; inset: -12px -6px auto; height: 20px; border-radius: 10px; background: linear-gradient(#fdfaf3, #b9ac90); }
.rolls h2 { margin-top: 10px; font-size: 21px; }
.rolls pre { min-height: 92px; margin-block: 8px; padding: 10px; background: #26302d; color: #f4efe4; font-size: 13px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; direction: ltr; text-align: left; }
button { min-height: 44px; padding: 6px 16px; border: 2px solid #26302d; background: none; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
button[data-hang] { background: #26302d; color: #f4efe4; }
button:hover { background: #c8553d; border-color: #c8553d; color: #fff; }
button[data-hang][aria-pressed="true"] { background: #2e6f4a; border-color: #2e6f4a; }
:focus-visible { outline: 3px solid #c8553d; outline-offset: 3px; }

@media (max-width: 700px) {
  .wall { height: 300px; }
  .wall img { width: 180%; max-width: none; margin-inline-start: -45%; }
}
~~~

~~~js js/rolls.js
// جاهز. بيعمل تلات حاجات: يكتب قاعدة كل نقشة تحتها، ويعلّقها على الحيطة، وينسخها.
// من سيرفر (npx serve أو Live Server): القواعد بتيجي من patterns.css نفسه، حرف بحرف زي ما كتبتها.
// بدبل كليك (file://): المتصفح بيمنع قراية الملفات، فبناخد القيمة اللي هو حسبها للعنصر.
// نفس النقشة، بس مكتوبة بطريقته (#fff بتبقى rgb(255, 255, 255))
async function readRules() {
  const rules = {};
  if (location.protocol.startsWith('http')) {
    const res = await fetch('css/patterns.css').catch(() => null);
    if (res?.ok) {
      for (const line of (await res.text()).split('\n')) {
        const m = line.match(/^(\.[\w-]+) \{/);
        if (m) rules[m[1]] = line.trim();
      }
      return rules;
    }
  }
  for (const roll of document.querySelectorAll('.roll')) {
    const name = '.' + roll.classList[1];
    const css = getComputedStyle(roll);
    // المتصفح بيزوّد القيم الافتراضية لكل طبقة (repeat scroll وغيرها). بنشيلها عشان القاعدة تتقري
    const value = css.background.replace(/ repeat scroll| padding-box border-box| 0% 0% \/ auto|^rgba\(0, 0, 0, 0\) /g, '').replaceAll('rgba(0, 0, 0, 0)', 'transparent');
    if (css.backgroundImage !== 'none') rules[name] = $__bt$__{name} { background: $__{value}; }$__bt;
  }
  return rules;
}

const wall = document.querySelector('#wall');
const now = document.querySelector('.now');
const hangs = document.querySelectorAll('[data-hang]');

function hang(btn) {
  wall.className = 'wall ' + btn.dataset.hang;
  for (const b of hangs) b.setAttribute('aria-pressed', b === btn);
  now.textContent = 'على الحيطة: ' + btn.closest('li').querySelector('h2').textContent;
}
for (const b of hangs) b.addEventListener('click', () => { hang(b); wall.scrollIntoView({ block: 'center' }); });
hang(hangs[0]);

readRules().then(rules => {
  for (const code of document.querySelectorAll('[data-rule]')) code.textContent = rules[code.dataset.rule] || 'لسه مكتبتهاش';
  for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(rules[b.dataset.copy] || '');
      now.textContent = 'اتنسخ الـ CSS بتاع: ' + b.closest('li').querySelector('h2').textContent;
    } catch {
      now.textContent = 'المتصفح منع النسخ. علّم الكود واعمل Ctrl+C.';
    }
  });
});
~~~

~~~svg images/room.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 460" width="1080" height="460">
  <path d="M0 382H1080V460H0Z" fill="#b98a5e"/><path d="M0 366H1080V386H0Z" fill="#fdfaf3"/><path d="M0 410H1080M0 436H1080M180 386V410M420 410V436M660 386V410M900 410V436M300 436V460M780 436V460" stroke="#a0744b" stroke-width="3"/>
  <ellipse cx="520" cy="424" rx="330" ry="24" fill="#e8dcc4"/><ellipse cx="520" cy="424" rx="290" ry="18" fill="none" stroke="#2f4b45" stroke-width="4"/>
  <path d="M330 262C330 236 352 224 376 224H664C688 224 710 236 710 262V330H330Z" fill="#2f4b45"/><path d="M344 300H696V372H344Z" fill="#3d6259"/><path d="M520 300V340M344 340H696" stroke="#2f4b45" stroke-width="4"/>
  <path d="M296 286C296 262 340 262 344 290V376H296ZM696 290C700 262 744 262 744 286V376H696Z" fill="#26403a"/><path d="M316 376h14v28h-14ZM710 376h14v28h-14Z" fill="#7a5230"/>
  <path d="M388 258 452 246 464 304 400 314Z" fill="#e9b44c"/><path d="M592 250 652 262 640 316 582 302Z" fill="#f4efe4"/><path d="M590 268 648 280M587 284 644 296" stroke="#c8553d" stroke-width="5"/>
  <path d="M820 404V170" stroke="#2b2b2b" stroke-width="7"/><path d="M784 404H856" stroke="#2b2b2b" stroke-width="10" stroke-linecap="round"/><path d="M778 176 796 100H846L864 176Z" fill="#f4efe4"/><path d="M778 176H864" stroke="#c8553d" stroke-width="6"/>
  <path d="M900 330H1020V346H900Z" fill="#7a5230"/><path d="M912 346V404M1008 346V404" stroke="#7a5230" stroke-width="9"/><path d="M930 286H990L982 330H938Z" fill="#c8553d"/>
  <g fill="#3d7a4e"><path d="M960 290C930 250 902 246 890 252 898 280 930 294 960 290Z"/><path d="M960 290C952 236 966 200 984 190 1000 220 988 264 960 290Z"/><path d="M960 290C996 262 1024 262 1034 270 1020 294 988 300 960 290Z"/></g><path d="M960 290C942 242 936 212 944 196 962 214 968 250 960 290Z" fill="#5a9a68"/>
  <path d="M96 404V236H232V404" fill="none" stroke="#7a5230" stroke-width="10"/><path d="M96 300H232M96 356H232" stroke="#7a5230" stroke-width="8"/><path d="M110 258h16v38h-16zM130 250h14v46h-14zM148 262h18v34h-18z" fill="#2f4b45"/><path d="M170 254h14v42h-14zM188 262h16v34h-16z" fill="#e9b44c"/><path d="M116 318h44v34h-44z" fill="#f4efe4"/><path d="M172 312h16v40h-16zM192 320h20v32h-20z" fill="#c8553d"/>
  <ellipse cx="164" cy="212" rx="24" ry="24" fill="#f4efe4"/><circle cx="164" cy="212" r="17" fill="#fff"/><path d="M164 200V212L172 218" stroke="#2b2b2b" stroke-width="3" fill="none"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56"><path d="M10 8H46V40C46 50 32 50 32 42V16H10Z" fill="#c8553d"/><path d="M10 8C4 8 4 16 10 16H32V8Z" fill="#e9b44c"/><path d="M18 24H26M18 32H26" stroke="#f4efe4" stroke-width="4"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[bg-library.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[bg-library]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd bg-library
ni css/patterns.css
code .
~~~

~~~bash
cd bg-library
touch css/patterns.css
code .
~~~

**٣. افتح [[index.html]].** الصالة موجودة وحيطتها سادة، وتحت كل لفّة مكتوب «لسه مكتبتهاش».

**٤. اكتب النقشات من الأسهل للأصعب:** [[duo]] ثم [[stripes]] ثم [[dots]] ثم [[grid]] ثم [[checker]] ثم [[plaid]] ثم [[aurora]] ثم [[waves]]. وبعد كل واحدة دوس «علّقها»: العيب اللي مبيبانش في اللفّة الصغيرة بيبان على الحيطة.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`كل نقشة بتتكرر على الحيطة من غير قطع عند الوصلات. و [[.dots]] في Computed عليها [[background-size: 36px 36px]]. وزرار «انسخ الـ CSS» بينسخ القاعدة، و [[patterns.css]] تمن سطور. وفي Network مفيش صورة لأي نقشة: الصور هي الصالة واللوجو بس.`,
          sol: R`~~~css css/patterns.css
.dots { background: radial-gradient(#c8553d 5px, transparent 5.5px) 0 0 / 36px 36px #fbe9d0; }
.grid { background: linear-gradient(#8fb0b5 1px, transparent 1px) 0 0 / 28px 28px, linear-gradient(90deg, #8fb0b5 1px, transparent 1px) 0 0 / 28px 28px #f7fbfa; }
.stripes { background: repeating-linear-gradient(45deg, #e9b44c 0 14px, #f3cf83 14px 28px); }
.checker { background: conic-gradient(#2f4b45 25%, #f4efe4 0 50%, #2f4b45 0 75%, #f4efe4 0) 0 0 / 60px 60px; }
.aurora { background: radial-gradient(at 20% 30%, rgb(244 162 120 / 0.75), transparent 55%), radial-gradient(at 80% 20%, rgb(120 180 190 / 0.7), transparent 55%), radial-gradient(at 50% 95%, rgb(233 180 76 / 0.6), transparent 60%) #fdf3e4; }
.duo { background: linear-gradient(160deg, #f7d9c4, #8fb8a8); }
.waves { background: radial-gradient(circle at 50% 0, transparent 13px, #2b7a8c 13.5px 16.5px, transparent 17px) 0 0 / 60px 30px, radial-gradient(circle at 50% 100%, transparent 13px, #2b7a8c 13.5px 16.5px, transparent 17px) 30px 0 / 60px 30px #d8ecec; }
.plaid { background: repeating-linear-gradient(90deg, rgb(200 85 61 / 0.35) 0 16px, transparent 16px 48px), repeating-linear-gradient(rgb(200 85 61 / 0.35) 0 16px, transparent 16px 48px) #fff6e8; }
~~~

~~~view 1100 1500 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>كتالوج ورق الحيطة | ورشة لفّة</title>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/patterns.css">
</head>
<body>
  <header>
    <p class="brand"><img src="images/logo.svg" alt="" width="56" height="56"> ورشة لفّة</p>
    <h1>ورق حيطة، من غير ولا صورة</h1>
    <p>تمن نقشات مكتوبة CSS. دوس «علّقها» وشوفها على الحيطة، وخد الكود معاك.</p>
  </header>

  <main>
    <div class="wall dots" id="wall">
      <img src="images/room.svg" alt="صالة فيها كنبة خضرا وأباجورة ومكتبة صغيرة، والحيطة وراهم عليها النقشة" width="1080" height="460">
    </div>
    <p class="now" role="status">على الحيطة: نقط</p>

    <ul class="rolls">
      <li>
        <div class="roll dots"></div>
        <h2>نقط</h2>
        <p>أوضة الأطفال</p>
        <pre><code data-rule=".dots"></code></pre>
        <button type="button" data-hang="dots" aria-label="علّق نقشة نقط">علّقها</button>
        <button type="button" data-copy=".dots" aria-label="انسخ الـ CSS بتاع نقط">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll grid"></div>
        <h2>مربعات كراسة</h2>
        <p>المكتب</p>
        <pre><code data-rule=".grid"></code></pre>
        <button type="button" data-hang="grid" aria-label="علّق نقشة مربعات كراسة">علّقها</button>
        <button type="button" data-copy=".grid" aria-label="انسخ الـ CSS بتاع مربعات كراسة">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll stripes"></div>
        <h2>خطوط مايلة</h2>
        <p>المدخل</p>
        <pre><code data-rule=".stripes"></code></pre>
        <button type="button" data-hang="stripes" aria-label="علّق نقشة خطوط مايلة">علّقها</button>
        <button type="button" data-copy=".stripes" aria-label="انسخ الـ CSS بتاع خطوط مايلة">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll checker"></div>
        <h2>شطرنج</h2>
        <p>المطبخ</p>
        <pre><code data-rule=".checker"></code></pre>
        <button type="button" data-hang="checker" aria-label="علّق نقشة شطرنج">علّقها</button>
        <button type="button" data-copy=".checker" aria-label="انسخ الـ CSS بتاع شطرنج">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll aurora"></div>
        <h2>هالة ناعمة</h2>
        <p>أوضة النوم</p>
        <pre><code data-rule=".aurora"></code></pre>
        <button type="button" data-hang="aurora" aria-label="علّق نقشة هالة ناعمة">علّقها</button>
        <button type="button" data-copy=".aurora" aria-label="انسخ الـ CSS بتاع هالة ناعمة">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll duo"></div>
        <h2>تدرّج لونين</h2>
        <p>الصالة</p>
        <pre><code data-rule=".duo"></code></pre>
        <button type="button" data-hang="duo" aria-label="علّق نقشة تدرّج لونين">علّقها</button>
        <button type="button" data-copy=".duo" aria-label="انسخ الـ CSS بتاع تدرّج لونين">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll waves"></div>
        <h2>أمواج</h2>
        <p>الحمام</p>
        <pre><code data-rule=".waves"></code></pre>
        <button type="button" data-hang="waves" aria-label="علّق نقشة أمواج">علّقها</button>
        <button type="button" data-copy=".waves" aria-label="انسخ الـ CSS بتاع أمواج">انسخ الـ CSS</button>
      </li>
      <li>
        <div class="roll plaid"></div>
        <h2>كاروهات</h2>
        <p>السفرة</p>
        <pre><code data-rule=".plaid"></code></pre>
        <button type="button" data-hang="plaid" aria-label="علّق نقشة كاروهات">علّقها</button>
        <button type="button" data-copy=".plaid" aria-label="انسخ الـ CSS بتاع كاروهات">انسخ الـ CSS</button>
      </li>
    </ul>
  </main>

  <script src="js/rolls.js"></script>
</body>
</html>
~~~

**هتشوف إيه:** صالة بكنبة خضرا، وتحتها تمن لفّات ورق، وتحت كل لفّة الكود بتاعها. دوس «علّقها» على أي واحدة والحيطة كلها تلبسها.

**إزاي كل نقشة اتعملت:**

- **النقط:** [[radial-gradient(#c8553d 5px, transparent 5.5px)]] بيرسم دايرة في نص البلاطة. و [[/ 36px 36px]] بيقول البلاطة مقاسها كام، والخلفية بتتكرر لوحدها. النص بكسل بين 5 و 5.5 بينعّم حافة الدايرة.
- **الكراسة:** خلفيتين فوق بعض بفاصلة: خط أفقي 1px، وخط رأسي ([[90deg]]).
- **الخطوط المايلة:** [[repeating-linear-gradient]] بيكرر نفسه ([[0 14px]] لون، و [[14px 28px]] لون تاني)، فمش محتاج [[background-size]].
- **الشطرنج:** [[conic-gradient]] بيلف حوالين النص، ربع لون وربع لون. و [[0 50%]] معناها «ابدأ من مكان ما اللي قبله خلص». البلاطة 60×60 فيها أربع مربعات.
- **الهالة:** تلات بقع شفافة ([[rgb(244 162 120 / 0.75)]]) في أماكن مختلفة. الشفافية هي اللي بتخلّي الألوان تدخل في بعض.
- **الأمواج:** طبقتين، في كل واحدة حلقة رفيعة مقصوصة نصين بالبلاطة. الأولى مركزها فوق فبيبان نصها اللي تحت (∪)، والتانية مركزها تحت ومتزحلقة 30px (نص البلاطة) فبيبان نصها اللي فوق (∩). جنب بعض بيعملوا موجة.
- **الكاروهات:** نفس الخطوط المتكررة في الاتجاهين بلون شفاف، فمكان ما بيتقاطعوا بيغمق لوحده.

**سر الأمواج:** الحلقة نصها عند 15px (من 13.5 لـ 16.5)، والبلاطة عرضها 60، يعني 4 × 15. كده آخر كل نص دايرة بيقع على أول اللي بعدها بالظبط. غيّر الـ 60 لـ 56 وشوف الوصلة وهي بتتكسر.

**اللون في الآخر:** اللون السادة بيتكتب مع **آخر** طبقة بس، زي [[#fbe9d0]] في النقط. لو كتبته في طبقة قبلها، المتصفح بيرمي السطر كله.

**الكود اللي تحت كل لفّة:** من سيرفر ([[npx serve]] أو Live Server) السكريبت بيقرا [[patterns.css]] نفسه، فبتشوف سطرك حرف بحرف. وبدبل كليك المتصفح بيمنع القراية، فالسكريبت بياخد القيمة اللي المتصفح حسبها. نفس النقشة، بس مكتوبة بطريقته: [[#c8553d]] بتبقى [[rgb(200, 85, 61)]].

**في المعاينة هنا** النسخ ممكن ميشتغلش، لأنها جوه إطار مقفول، وساعتها بتظهرلك رسالة. على جهازك بيشتغل.

~~~text القياس
patterns.css                1222 بايت للتمن نقشات
أقصر قاعدة وأطول قاعدة       duo  63 بايت      waves  254 بايت
عدد الطبقات                  aurora 3    grid و waves و plaid 2    والباقي 1
~~~` },
        { lvl: "كبير",
          dir: "clinic-styled",
          t: R`صفحة العيادة بالتصميم الكامل`,
          site: 1,
          pic: "clinic-styled",
          what: R`«عيادة ابتسامة» تاني، بس المرة دي **انت المصمم**. الـ HTML والرسومات وأماكن الحاجات جاهزين، والباقي كله عليك في ملف واحد، [[css/style.css]]:
• أول سطر [[@layer reset, base, components, utilities;]]، وكل حاجة جوه طبقتها.
• الهيرو خلفيته هالة من تلات [[radial-gradient]] شفافين فوق لون.
• كروت الخدمات بشريط لون على الجنب، وظل، وبتطلع 4px مع الماوس. و [[.service-card--red]] شريطه أحمر.
• الأقسام بخلفية متبادلة: أبيض و [[.section--alt]].
• قبل الأسعار شريط معجون أسنان مايل بعرض الشاشة ([[.section--slanted::before]]) **من غير ما يعمل scroll أفقي**.
• كارت الحجز [[.ticket]] شكله تذكرة: خط متقطع، ونص دايرة مقصوصة من كل جنب.
• [[.visually-hidden]] في utilities: «خمس نجوم من خمسة» يتخفي عن العين ويفضل لقارئ الشاشة.
يجمع الوحدة دي مع وحدات HTML.`,
          tree: R`clinic-styled/ | فولدر الموقع
  index.html | سبع أجزاء، وكل جزء بأسامي BEM. جاهز ومتغيّرش فيه حاجة
  css/ | ملفات الشكل، في ملفين | مين جنب مين في ملف، والشكل في ملف: تغيّر ألوان العيادة كلها من غير ما حاجة تتحرك من مكانها
    layout.css | مين جنب مين، والهامش اللي على الجنبين. جاهز ومتلمسهوش
    style.css | الخط والألوان والكروت والتذكرة. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    hero.svg | السنة والمراية والفرشة
    salma.svg | د. سلمى
    karim.svg | د. كريم
    map.svg | خريطة العنوان
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه كل حاجة ما عدا [[css/style.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عيادة ابتسامة لطب الأسنان</title>
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header class="site-header">
    <a class="site-header__logo" href="#top"><img src="images/logo.svg" alt="" width="56" height="56"> عيادة ابتسامة</a>
    <nav class="site-header__links" aria-label="أجزاء الصفحة">
      <a href="#services">الخدمات</a>
      <a href="#steps">الخطوات</a>
      <a href="#doctors">الأطبا</a>
      <a href="#prices">الأسعار</a>
      <a href="#faq">الأسئلة</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="top">
      <div>
        <h1>سنانك في إيد أمينة</h1>
        <p class="hero__text">كشف وتنضيف وتقويم في مكان واحد، ومن غير ما تستنى بالساعات.</p>
        <a class="btn" href="#contact">احجز كشف</a>
      </div>
      <img src="images/hero.svg" alt="سنة بيضا مبتسمة، على يمينها مراية كشف وعلى شمالها فرشة" width="640" height="560">
    </section>

    <section class="section" id="services">
      <h2>الخدمات</h2>
      <ul class="services">
        <li class="service-card"><h3>كشف وأشعة</h3><p>أشعة بانوراما في نفس الزيارة، وبتشوفها مع الدكتور على الشاشة.</p></li>
        <li class="service-card service-card--red"><h3>تنضيف وتلميع</h3><p>إزالة الجير، وتلميع، ونصايح للفرشة اللي تناسبك.</p></li>
        <li class="service-card service-card--red"><h3>حشو وعلاج عصب</h3><p>حشو بلون السنة، وعلاج العصب في جلسة أو اتنين.</p></li>
        <li class="service-card"><h3>تقويم شفاف</h3><p>بيتفك وقت الأكل، ومتابعة كل شهر.</p></li>
      </ul>
    </section>

    <section class="section section--alt" id="steps">
      <h2>الخطوات</h2>
      <ol class="steps">
        <li><h3>كلّمنا</h3><p>بنحجزلك أقرب ميعاد، ومش هتستنى في العيادة أكتر من ربع ساعة.</p></li>
        <li><h3>الكشف والأشعة</h3><p>في نفس الزيارة، وبنشرحلك اللي شايفينه.</p></li>
        <li><h3>خطة بالسعر</h3><p>بتاخدها مكتوبة قبل ما نبدأ أي علاج.</p></li>
      </ol>
    </section>

    <section class="section" id="doctors">
      <h2>الأطبا</h2>
      <div class="doctors">
        <article class="doctor">
          <img src="images/salma.svg" alt="د. سلمى فؤاد بحجاب أحمر وبالطو أبيض" width="320" height="360" loading="lazy">
          <h3>د. سلمى فؤاد</h3>
          <p>تقويم الأسنان، ١٢ سنة خبرة.</p>
        </article>
        <article class="doctor">
          <img src="images/karim.svg" alt="د. كريم ناجي بنضارة وبالطو أبيض" width="320" height="360" loading="lazy">
          <h3>د. كريم ناجي</h3>
          <p>علاج العصب والحشو التجميلي.</p>
        </article>
        <figure class="quote">
          <blockquote><p>أول مرة أروح لدكتور سنان ومخافش. شرحولي كل خطوة قبل ما يعملوها.</p></blockquote>
          <p><span class="quote__stars" aria-hidden="true">★★★★★</span><span class="visually-hidden">خمس نجوم من خمسة</span></p>
          <figcaption>منى، من المرضى</figcaption>
        </figure>
      </div>
    </section>

    <section class="section section--alt section--slanted" id="prices">
      <h2>الأسعار</h2>
      <ul class="prices">
        <li>الكشف والأشعة <b>٣٠٠ جنيه</b></li>
        <li>التنضيف والتلميع <b>٥٠٠ جنيه</b></li>
        <li>الحشو <b>من ٦٠٠ جنيه</b></li>
        <li>علاج العصب <b>من ١٤٠٠ جنيه</b></li>
      </ul>
    </section>

    <section class="section" id="faq">
      <h2>الأسئلة</h2>
      <div>
        <details class="faq" open>
          <summary class="faq__q">الكشف بياخد قد إيه؟</summary>
          <p>حوالي نص ساعة، بالأشعة.</p>
        </details>
        <details class="faq">
          <summary class="faq__q">بتقبلوا التأمين؟</summary>
          <p>أيوه، مع أغلب شركات التأمين الطبي.</p>
        </details>
        <details class="faq">
          <summary class="faq__q">بتعالجوا أطفال؟</summary>
          <p>من سن ٤ سنين، ويوم السبت كله ليهم.</p>
        </details>
      </div>
    </section>

    <section class="section section--alt contact" id="contact">
      <div class="ticket">
        <h2>احجز ميعادك</h2>
        <p>كل يوم من ١٠ الصبح لـ ٩ بالليل، والجمعة إجازة.</p>
        <p><a class="ticket__phone" href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
        <address>١٤ شارع النخيل، الدور التاني، قدام الجنينة</address>
      </div>
      <img src="images/map.svg" alt="خريطة: العيادة على ناصية شارع النخيل، قدام الجنينة" width="640" height="420" loading="lazy">
    </section>
  </main>

  <footer class="site-footer">© ٢٠٢٦ عيادة ابتسامة (اسم متخيل)</footer>
</body>
</html>
~~~

~~~css css/layout.css
/* جاهز، ومتلمسهوش: مين جنب مين بس (Grid و Flexbox، وحدتهم قدام). ومعاهم الهامش اللي على الجنبين. مفيش هنا أي لون ولا حد ولا حاجة جوه كارت.
   الملف ده طبقة لوحده، ومربوط الأول، فأي طبقة عندك في style.css بتغلبه */
@layer layout {
  /* خلفية كل جزء بعرض الشاشة، والكلام جواه 1120px بالكتير وفي النص */
  .site-header, .hero, .section, .site-footer { padding-inline: max(20px, (100% - 1120px) / 2); }
  .site-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 24px; }
  .site-header__logo { display: flex; align-items: center; gap: 10px; }
  .site-header__links { display: flex; flex-wrap: wrap; gap: 4px 20px; }
  .services, .prices { display: grid; gap: 20px 32px; }
  .steps, .doctors { display: grid; gap: 32px; }
  .prices li { display: flex; justify-content: space-between; }

  @media (min-width: 861px) {
    .hero { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: center; }
    .section { display: grid; grid-template-columns: 1fr 3fr; gap: 32px; align-items: start; }
    .services, .prices { grid-template-columns: 1fr 1fr; }
    .steps { grid-template-columns: repeat(3, 1fr); }
    .doctors { grid-template-columns: 1fr 1fr 1.4fr; align-items: start; }
    .contact { grid-template-columns: 5fr 6fr; gap: 56px; align-items: center; }
  }
}
~~~

~~~svg images/hero.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 560" width="640" height="560">
  <circle cx="330" cy="270" r="236" fill="#a8d8ee"/>
  <path d="M108 350a236 236 0 0 0 444 0z" fill="#f0848b"/><path d="M108 350q222 60 444 0-40 26-222 34-182-8-222-34z" fill="#d92b3a"/>
  <g transform="translate(330 300) scale(1.62)"><path d="M-92-60c0-50 34-76 70-66 14 4 30 4 44 0 36-10 70 16 70 66 0 60-22 80-30 138-5 36-34 36-40 0-5-28-8-44-22-44s-17 16-22 44c-6 36-35 36-40 0-8-58-30-78-30-138z" fill="#fff"/><path d="M66-98c18 12 26 34 24 62-4 44-20 66-27 110-3 22-14 32-24 28 10-40 34-90 38-140 2-24-2-46-11-60z" fill="#d3e6f4"/><path d="M-34-28q34 40 68 0" fill="#d92b3a"/><path d="M-24-24q24 10 48 0l-4 6q-20 8-40 0z" fill="#fff"/><circle cx="-32" cy="-52" r="7" fill="#12305a"/><circle cx="32" cy="-52" r="7" fill="#12305a"/><circle cx="-52" cy="-32" r="10" fill="#f6b8ad"/><circle cx="52" cy="-32" r="10" fill="#f6b8ad"/></g>
  <g transform="rotate(24 540 200)"><rect x="530" y="180" width="20" height="260" rx="10" fill="#12305a"/><circle cx="540" cy="140" r="50" fill="#12305a"/><circle cx="540" cy="140" r="38" fill="#eaf5fc"/><path d="M516 152l38-38M534 162l28-28" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>
  <g transform="rotate(-28 112 200)"><rect x="100" y="150" width="24" height="270" rx="12" fill="#ffc533"/><rect x="92" y="72" width="40" height="86" rx="8" fill="#fff"/><path d="M100 78v74M112 78v74M124 78v74" stroke="#a8d8ee" stroke-width="5"/></g>
  <g fill="#ffc533"><path d="M452 60l7 17 18 7-18 7-7 17-7-17-18-7 18-7zM196 40l5 12 13 5-13 5-5 12-5-12-13-5 13-5z"/></g>
</svg>
~~~

~~~svg images/salma.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 360" width="320" height="360">
  <rect width="320" height="360" fill="#f7cfc4"/><path d="M84 262c-8-60-14-180 76-184 90 4 84 124 76 184z" fill="#a81f30"/><path d="M20 360c4-78 54-108 140-108s136 30 140 108z" fill="#fff"/><path d="M118 252l42 58 42-58-8-20h-68z" fill="#d92b3a"/><path d="M134 218h52v34q-26 26-52 0z" fill="#e0a57f"/><path d="M118 256l-14 62 40-14zM202 256l14 62-40-14z" fill="#eaf5fc"/><ellipse cx="160" cy="164" rx="52" ry="64" fill="#e0a57f"/><path d="M106 164c0-60 24-78 54-78s54 18 54 78c-10-36-30-48-54-48s-44 12-54 48z" fill="#86182a"/><circle cx="138" cy="160" r="5" fill="#12305a"/><circle cx="182" cy="160" r="5" fill="#12305a"/><path d="M142 188q18 16 36 0" stroke="#12305a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M108 210q52 60 104 0l6 38q-58 40-116 0z" fill="#a81f30"/>
</svg>
~~~

~~~svg images/karim.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 360" width="320" height="360">
  <rect width="320" height="360" fill="#bfe3f5"/><path d="M20 360c4-78 54-108 140-108s136 30 140 108z" fill="#fff"/><path d="M118 252l42 58 42-58-8-20h-68z" fill="#2f7f77"/><path d="M134 218h52v34q-26 26-52 0z" fill="#c98d63"/><path d="M118 256l-14 62 40-14zM202 256l14 62-40-14z" fill="#eaf5fc"/><ellipse cx="160" cy="160" rx="54" ry="66" fill="#c98d63"/><path d="M104 154c-6-60 20-82 56-82s64 20 56 82c-6-30-16-40-30-44-20 6-50 6-62-2-10 8-16 20-20 46z" fill="#2a2320"/><path d="M108 172c2 44 24 58 52 58s50-14 52-58c-8 20-18 24-30 22-14-6-30-6-44 0-12 2-22-2-30-22z" fill="#2a2320"/><circle cx="138" cy="160" r="5" fill="#12305a"/><circle cx="182" cy="160" r="5" fill="#12305a"/><path d="M144 200q16 12 32 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="none" stroke="#12305a" stroke-width="4"><rect x="120" y="146" width="34" height="28" rx="10"/><rect x="166" y="146" width="34" height="28" rx="10"/><path d="M154 158h12"/></g>
</svg>
~~~

~~~svg images/map.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
  <rect width="640" height="420" fill="#e3f1fb"/>
  <path d="M0 270h640M230 0v420M470 0v420M0 90h230" stroke="#fff" stroke-width="44"/><path d="M0 270h640M230 0v420" stroke="#f3dfae" stroke-width="6" stroke-dasharray="26 20"/>
  <g fill="#c3d9e8"><rect x="24" y="134" width="162" height="92" rx="8"/><rect x="24" y="312" width="162" height="84" rx="8"/><rect x="272" y="312" width="154" height="84" rx="8"/><rect x="512" y="24" width="104" height="202" rx="8"/><rect x="512" y="312" width="104" height="84" rx="8"/></g>
  <rect x="24" y="16" width="162" height="50" rx="8" fill="#b9d9a8"/><g fill="#6d9c62"><circle cx="54" cy="41" r="14"/><circle cx="90" cy="45" r="16"/><circle cx="130" cy="38" r="15"/><circle cx="160" cy="46" r="12"/></g>
  <rect x="272" y="24" width="154" height="202" rx="8" fill="#a8d8ee"/>
  <path d="M350 212c-46-56-64-80-64-108a64 64 0 0 1 128 0c0 28-18 52-64 108z" fill="#d92b3a"/><circle cx="350" cy="102" r="42" fill="#fff"/><g transform="translate(350 108) scale(0.28)"><path d="M-92-60c0-50 34-76 70-66 14 4 30 4 44 0 36-10 70 16 70 66 0 60-22 80-30 138-5 36-34 36-40 0-5-28-8-44-22-44s-17 16-22 44c-6 36-35 36-40 0-8-58-30-78-30-138z" fill="#fff"/><path d="M66-98c18 12 26 34 24 62-4 44-20 66-27 110-3 22-14 32-24 28 10-40 34-90 38-140 2-24-2-46-11-60z" fill="#d3e6f4"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <path d="M4 18c0 22 10 34 24 34s24-12 24-34c-14 8-34 8-48 0z" fill="#d92b3a"/><path d="M10 22c10 5 26 5 36 0l-2 9c-9 5-23 5-32 0z" fill="#fff"/><path d="M19 25v8M28 26v9M37 25v8" stroke="#f0c9c4" stroke-width="2"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[clinic-styled.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[clinic-styled]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd clinic-styled
ni css/style.css
code .
~~~

~~~bash
cd clinic-styled
touch css/style.css
code .
~~~

**٣. افتح [[index.html]] واقراه من فوق لتحت.** من غير شكلك الصفحة لسه مقروءة ومترتبة: ده شغل الـ HTML. واكتب على ورقة أسامي الـ classes، هي دي اللستة اللي هتلوّنها.

**٤. امشي بترتيب الطبقات:** سطر الترتيب، ثم reset، ثم base (الخط والعناوين)، ثم الأجزاء جزء جزء من فوق لتحت، وآخر حاجة utilities. بعد كل جزء احفظ وشوف.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`على 390 و 860 و 1200 مفيش scroll أفقي، حتى والشريط المايل أعرض من الشاشة. وأول كارت خدمة بيطلع 4px مع الماوس. و [[.visually-hidden]] مقاسها 1px. و Lighthouse في Accessibility ميطلعش مشكلة تباين. ومفيش [[!important]] ولا id. ولو شلت سطر [[style.css]] الصفحة لسه مقروءة.`,
          ext: R`لما توصل لوحدة «الوحدات والمتغيرات» حوّل الألوان والمسافات لـ tokens. ولما توصل لوحدات Flexbox و Grid امسح [[layout.css]] واكتبه انت.`,
          sol: R`~~~css css/style.css
/* ترتيب الطبقات = مين يكسب: utilities بتغلب components، و components بتغلب base */
@layer reset, base, components, utilities;

@layer reset {
  *, *::before, *::after { box-sizing: border-box; }
  body, h1, h2, h3, p, ul, ol, figure, blockquote { margin: 0; }
  ul { padding: 0; list-style: none; }
  img { display: block; max-width: 100%; height: auto; }
}

@layer base {
  html { scroll-behavior: smooth; }
  body { background: white; color: #12305a; font: 18px/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; }
  h1 { font-size: clamp(42px, 6vw, 74px); line-height: 1.2; }
  h2 { margin-block-end: 12px; font-size: 34px; line-height: 1.4; }
  h3 { font-size: 21px; }
  a { color: inherit; }
  address { font-style: normal; }
  :focus-visible { outline: 3px solid #d92b3a; outline-offset: 3px; }
}

@layer components {
  /* ---------- الهيدر ---------- */
  .site-header { padding-block: 12px; border-block-end: 6px solid #d92b3a; }
  .site-header__logo { font-size: 22px; font-weight: 800; text-decoration: none; }
  .site-header__links a { padding-block: 8px; text-decoration: none; }
  .site-header__links a:hover { color: #b51d2b; text-decoration: underline; }

  /* ---------- الهيرو: تلات هالات شفافة فوق لون ---------- */
  .hero {
    padding-block: 40px;
    background:
      radial-gradient(circle at 12% 20%, rgb(255 197 51 / 0.45), transparent 40%),
      radial-gradient(circle at 88% 85%, rgb(240 132 139 / 0.45), transparent 45%),
      radial-gradient(circle at 50% 50%, rgb(255 255 255 / 0.9), transparent 60%),
      #ddf0fb;
  }
  .hero__text { max-width: 26em; margin-block: 12px 28px; font-size: 21px; }
  .btn { display: inline-block; padding: 14px 36px; border-radius: 999px; background: #c42233; color: white; font-weight: 700; text-decoration: none; }
  .btn:hover { background: #12305a; }

  /* ---------- الأقسام بخلفية متبادلة ---------- */
  .section { padding-block: 64px; }
  .section--alt { background: #eaf5fc; }

  /* شريط معجون مايل بين جزئين: أعرض من الشاشة، و overflow: clip بيقص اللي طالع */
  .section--slanted { position: relative; overflow: clip; padding-block-start: 150px; }
  .section--slanted::before {
    content: "";
    position: absolute;
    inset-inline: -5%;
    top: 40px;
    height: 54px;
    background: linear-gradient(#d92b3a 0 33%, white 33% 66%, #2fa9c4 66%);
    transform: rotate(-2deg);
  }

  /* ---------- الخدمات ---------- */
  .service-card { position: relative; padding: 24px 32px 24px 24px; border-radius: 12px; background: white; box-shadow: 0 4px 16px rgb(18 48 90 / 0.14); transition: transform 0.2s, box-shadow 0.2s; }
  .service-card::before { content: ""; position: absolute; inset-block: 16px; inset-inline-start: 0; width: 8px; border-start-end-radius: 8px; border-end-end-radius: 8px; background: #2fa9c4; }
  .service-card--red::before { background: #d92b3a; }
  .service-card:hover { transform: translateY(-4px); box-shadow: 0 14px 28px rgb(18 48 90 / 0.2); }

  /* ---------- الخطوات والأطبا ---------- */
  .steps { padding-inline-start: 28px; list-style: arabic-indic; }
  .steps li::marker { color: #b51d2b; font-size: 30px; font-weight: 800; }
  .doctor img { width: 180px; margin-block-end: 12px; border-radius: 90px 90px 12px 12px; }
  .quote { padding: 28px; border-radius: 12px 48px 12px 12px; background: #12305a; color: white; font-size: 21px; }
  .quote__stars { color: #ffc533; letter-spacing: 4px; }
  .quote figcaption { margin-block-start: 12px; font-size: 17px; color: #ffc533; }

  /* ---------- الأسعار والأسئلة ---------- */
  .prices li { padding-block: 12px; border-block-end: 2px dashed #86a9c4; }
  .faq { margin-block-end: 12px; padding: 16px 20px; border: 2px solid #c3d9e8; border-radius: 12px; }
  .faq[open] { border-color: #2fa9c4; background: #eaf5fc; }
  .faq__q { cursor: pointer; font-weight: 700; }

  /* ---------- كارت الحجز على شكل تذكرة ---------- */
  .ticket { position: relative; padding: 36px 48px; border-radius: 12px; background: #ffc533; outline: 2px dashed #12305a; outline-offset: -12px; }
  .ticket::before, .ticket::after { content: ""; position: absolute; top: 50%; width: 36px; height: 36px; border-radius: 50%; background: #eaf5fc; transform: translateY(-50%); }
  .ticket::before { inset-inline-start: -18px; }
  .ticket::after { inset-inline-end: -18px; }
  .ticket__phone { font-size: 26px; font-weight: 800; }
  .contact img { border-radius: 12px; }

  .site-footer { padding-block: 20px; background: #12305a; color: white; font-size: 16px; }
}

@layer utilities {
  /* الكلام مخفي عن العين، وقارئ الشاشة بيقراه */
  .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
}
~~~

~~~view 1100 2600 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عيادة ابتسامة لطب الأسنان</title>
  <link rel="stylesheet" href="css/layout.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header class="site-header">
    <a class="site-header__logo" href="#top"><img src="images/logo.svg" alt="" width="56" height="56"> عيادة ابتسامة</a>
    <nav class="site-header__links" aria-label="أجزاء الصفحة">
      <a href="#services">الخدمات</a>
      <a href="#steps">الخطوات</a>
      <a href="#doctors">الأطبا</a>
      <a href="#prices">الأسعار</a>
      <a href="#faq">الأسئلة</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="top">
      <div>
        <h1>سنانك في إيد أمينة</h1>
        <p class="hero__text">كشف وتنضيف وتقويم في مكان واحد، ومن غير ما تستنى بالساعات.</p>
        <a class="btn" href="#contact">احجز كشف</a>
      </div>
      <img src="images/hero.svg" alt="سنة بيضا مبتسمة، على يمينها مراية كشف وعلى شمالها فرشة" width="640" height="560">
    </section>

    <section class="section" id="services">
      <h2>الخدمات</h2>
      <ul class="services">
        <li class="service-card"><h3>كشف وأشعة</h3><p>أشعة بانوراما في نفس الزيارة، وبتشوفها مع الدكتور على الشاشة.</p></li>
        <li class="service-card service-card--red"><h3>تنضيف وتلميع</h3><p>إزالة الجير، وتلميع، ونصايح للفرشة اللي تناسبك.</p></li>
        <li class="service-card service-card--red"><h3>حشو وعلاج عصب</h3><p>حشو بلون السنة، وعلاج العصب في جلسة أو اتنين.</p></li>
        <li class="service-card"><h3>تقويم شفاف</h3><p>بيتفك وقت الأكل، ومتابعة كل شهر.</p></li>
      </ul>
    </section>

    <section class="section section--alt" id="steps">
      <h2>الخطوات</h2>
      <ol class="steps">
        <li><h3>كلّمنا</h3><p>بنحجزلك أقرب ميعاد، ومش هتستنى في العيادة أكتر من ربع ساعة.</p></li>
        <li><h3>الكشف والأشعة</h3><p>في نفس الزيارة، وبنشرحلك اللي شايفينه.</p></li>
        <li><h3>خطة بالسعر</h3><p>بتاخدها مكتوبة قبل ما نبدأ أي علاج.</p></li>
      </ol>
    </section>

    <section class="section" id="doctors">
      <h2>الأطبا</h2>
      <div class="doctors">
        <article class="doctor">
          <img src="images/salma.svg" alt="د. سلمى فؤاد بحجاب أحمر وبالطو أبيض" width="320" height="360" loading="lazy">
          <h3>د. سلمى فؤاد</h3>
          <p>تقويم الأسنان، ١٢ سنة خبرة.</p>
        </article>
        <article class="doctor">
          <img src="images/karim.svg" alt="د. كريم ناجي بنضارة وبالطو أبيض" width="320" height="360" loading="lazy">
          <h3>د. كريم ناجي</h3>
          <p>علاج العصب والحشو التجميلي.</p>
        </article>
        <figure class="quote">
          <blockquote><p>أول مرة أروح لدكتور سنان ومخافش. شرحولي كل خطوة قبل ما يعملوها.</p></blockquote>
          <p><span class="quote__stars" aria-hidden="true">★★★★★</span><span class="visually-hidden">خمس نجوم من خمسة</span></p>
          <figcaption>منى، من المرضى</figcaption>
        </figure>
      </div>
    </section>

    <section class="section section--alt section--slanted" id="prices">
      <h2>الأسعار</h2>
      <ul class="prices">
        <li>الكشف والأشعة <b>٣٠٠ جنيه</b></li>
        <li>التنضيف والتلميع <b>٥٠٠ جنيه</b></li>
        <li>الحشو <b>من ٦٠٠ جنيه</b></li>
        <li>علاج العصب <b>من ١٤٠٠ جنيه</b></li>
      </ul>
    </section>

    <section class="section" id="faq">
      <h2>الأسئلة</h2>
      <div>
        <details class="faq" open>
          <summary class="faq__q">الكشف بياخد قد إيه؟</summary>
          <p>حوالي نص ساعة، بالأشعة.</p>
        </details>
        <details class="faq">
          <summary class="faq__q">بتقبلوا التأمين؟</summary>
          <p>أيوه، مع أغلب شركات التأمين الطبي.</p>
        </details>
        <details class="faq">
          <summary class="faq__q">بتعالجوا أطفال؟</summary>
          <p>من سن ٤ سنين، ويوم السبت كله ليهم.</p>
        </details>
      </div>
    </section>

    <section class="section section--alt contact" id="contact">
      <div class="ticket">
        <h2>احجز ميعادك</h2>
        <p>كل يوم من ١٠ الصبح لـ ٩ بالليل، والجمعة إجازة.</p>
        <p><a class="ticket__phone" href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
        <address>١٤ شارع النخيل، الدور التاني، قدام الجنينة</address>
      </div>
      <img src="images/map.svg" alt="خريطة: العيادة على ناصية شارع النخيل، قدام الجنينة" width="640" height="420" loading="lazy">
    </section>
  </main>

  <footer class="site-footer">© ٢٠٢٦ عيادة ابتسامة (اسم متخيل)</footer>
</body>
</html>
~~~

**هتشوف إيه:** هيرو ألوانه دايبة في بعض وفيه سنة مبتسمة، والعنوان كبير وزرار أحمر. بعده كروت الخدمات بشريط أحمر أو تركواز، والأقسام مرة أبيض ومرة لبني. قبل الأسعار شريط معجون أحمر وأبيض وتركواز مايل بعرض الشاشة. وفي الآخر تذكرة صفرا وجنبها الخريطة.

**الطبقات:** [[reset]] بيصفّر هوامش المتصفح. [[base]] للعناصر نفسها: الخط والعناوين واللينكات. [[components]] لكل جزء باسمه. [[utilities]] أدوات صغيرة. وعشان الترتيب محدد فوق، أي قاعدة في [[components]] بتغلب اللي في [[base]] حتى لو selector بتاعها أخف. و [[layout.css]] مربوط قبل ملفك، فطبقته هي الأضعف: لو كتبت أي حاجة عكسه، شغلك اللي بيكسب.

**أهم الحتت:**

- **هالة الهيرو:** أول gradient مكتوب هو اللي **فوق**، واللون السادة آخر واحد وتحت الكل.
- **شريط الخدمات:** [[::before]] لازق على [[inset-inline-start]] (اليمين في العربي). وركنيه المدوّرين [[border-start-end-radius]] و [[border-end-end-radius]]: أسامي logical معناها «الركن اللي ناحية آخر السطر»، فبيتقلبوا لوحدهم لو الصفحة بقت إنجليزي.
- **[[.service-card--red]] سطر واحد:** الـ modifier مبيكتبش الكارت من الأول، بيغيّر لون الشريط بس.
- **الشريط المايل:** أعرض من الشاشة ([[inset-inline: -5%]]) عشان أطرافه متبانش لما يميل، والقسم عليه [[overflow: clip]] بيقص اللي طالع.
- **[[overflow: clip]] مش [[hidden]]:** الاتنين بيقصوا. بس [[hidden]] بيخلّي القسم صندوق ممكن يتحرك من جواه بالكود، و [[clip]] بيقص بس.
- **التذكرة:** نفس فكرة مشروع «٦ أشكال»، والقصّتين بلون القسم [[#eaf5fc]].
- **[[scroll-behavior: smooth]] على [[html]]:** لينكات الهيدر بتوصّلك للجزء بحركة بدل ما تنط.
- **[[.visually-hidden]] مش [[display: none]]:** النجوم عليها [[aria-hidden]]، والكلام المخفي بيقول معناها. [[display: none]] كان هيخفيه عن قارئ الشاشة كمان.

**الغلطة الشايعة:** تكتب [[p { margin: 0; }]] برّه الطبقات على إنه reset. اللي برّه الطبقات بيغلب الكل، فمسافة 28px اللي تحت كلام الهيرو بتختفي، وتفضل تدوّر مين اللي شالها. ونفس الحكاية لو حطيت [[reset]] آخر واحد في السطر الأول.

~~~text القياس من Chrome
الشريط المايل على شاشة 1200            عرضه 1320، وبيبدأ من -60px
scrollWidth مع overflow: clip          1200
scrollWidth من غيره                   1261
scrollWidth على 860 و 390 و 320        زي عرض الشاشة بالظبط
h1                                    72px على 1200     51.6px على 860     42px على 390
.hero__text                           margin-bottom: 28px
نفس المسافة و p { margin: 0 } برّه الطبقات      0px
نفس المسافة و reset آخر الترتيب                 0px
~~~` },
        { lvl: "فكرة",
          dir: "zen-two",
          t: R`نفس الـ HTML بشكلين`,
          site: 1,
          pic: "zen-two",
          what: R`زي مسابقة CSS Zen Garden: صفحة HTML واحدة، وملفين CSS مختلفين خالص، [[classic.css]] و [[modern.css]]. ممنوع تلمس الـ HTML عشان تعمل الشكل التاني.

**اختار موضوعك:** مقال، أو وصفة، أو منيو، أو صفحة عنك. ولو معندكش فكرة نزّل مقال «مجلة فنجان» الجاهز واشتغل عليه. وقبل ما تكتب، حدد لكل شكل تلات قرارات: الخط، ولون الخلفية، والعنوان في النص ولا من أول السطر.`,
          tree: R`zen-two/ | فولدر المجلة
  index.html | المقال، وسطر link واحد. جاهز
  css/ | الشكلين، وكل واحد ملف كامل لوحده | الصفحة بتحمّل واحد منهم بس، فمفيش سطر في ده معتمد على سطر في ده
    classic.css | الشكل القديم. انت اللي بتعمله
    modern.css | الشكل الجديد. انت اللي بتعمله
  js/ | السكريبتات
    swap.js | زرار «بدّل الشكل»، وبيفتكر اختيارك. جاهز
  images/ | الرسومات، جاهزة
    tea.svg | براد الشاي والكوباية. خلفيتها شفافة عشان تمشي مع الشكلين`,
          ready: R`المقال والرسمة والزرار، من غير فولدر [[css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>إزاي تعمل كوباية شاي مظبوطة | مجلة فنجان</title>
  <link rel="stylesheet" href="css/classic.css" id="theme">
</head>
<body>
  <header>
    <p>مجلة «فنجان»</p>
    <button type="button" id="swap" hidden>بدّل الشكل</button>
  </header>

  <main>
    <article>
      <h1>كوباية شاي مظبوطة</h1>
      <p class="lead">الشاي سهل. بس الفرق بين كوباية عادية وكوباية مظبوطة في تلات حاجات صغيرة: المية، والوقت، والكمية.</p>
      <img src="images/tea.svg" alt="براد شاي برتقاني، وجنبه كوباية شاي بالنعناع وتلات مكعبات سكر" width="900" height="420">

      <h2><b>١</b> المية</h2>
      <p>سيبها تغلي، وبعدين استنى نص دقيقة. المية اللي لسه بتفور بتحرق الورق وتطلّع طعم مر.</p>

      <h2><b>٢</b> الوقت</h2>
      <p>تلات لأربع دقايق للشاي الأسود. أكتر من كده الطعم بيقلب.</p>
      <blockquote><p>الشاي الحلو مش محتاج سكر كتير، محتاج صبر شوية.</p></blockquote>

      <h2><b>٣</b> الكمية</h2>
      <ul>
        <li>معلقة صغيرة لكل كوباية.</li>
        <li>لو هتحط لبن، زوّد نص معلقة.</li>
        <li>النعناع في الآخر، بعد ما تطفي النار.</li>
      </ul>
    </article>
  </main>

  <footer><p>© ٢٠٢٦ مجلة «فنجان» (اسم متخيل)</p></footer>
  <script src="js/swap.js"></script>
</body>
</html>
~~~

~~~js js/swap.js
// جاهز. الزرار بيبدّل ملف الـ CSS من غير ما الصفحة تعمل Refresh، ويفتكر اختيارك.
// لو الـ JavaScript مشتغلش، الزرار بيفضل مستخبي والصفحة بشكل classic
const link = document.getElementById('theme');
const btn = document.getElementById('swap');
const KEY = 'fingan-theme';

function use(name) {
  link.href = 'css/' + name + '.css';
  btn.textContent = name === 'classic' ? 'الشكل المودرن' : 'الشكل الكلاسيك';
}
let saved = null;
try { saved = localStorage.getItem(KEY); } catch {}
use(saved === 'modern' ? 'modern' : 'classic');
btn.hidden = false;

btn.addEventListener('click', () => {
  const next = link.href.endsWith('classic.css') ? 'modern' : 'classic';
  use(next);
  try { localStorage.setItem(KEY, next); } catch {}
});
~~~

~~~svg images/tea.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 420" width="900" height="420">
  <path d="M60 372H840" stroke="#3b2417" stroke-width="8" stroke-linecap="round"/>
  <g transform="translate(250 0)"><path d="M20 170C-60 168-74 268 8 288L14 262C-36 250-30 194 24 196Z" fill="#b8472a"/><path d="M178 190C236 178 236 118 282 104L292 118C258 146 262 236 182 262Z" fill="#b8472a"/>
    <path d="M100 126C172 126 200 188 200 248 200 316 164 364 100 364S0 316 0 248C0 188 28 126 100 126Z" fill="#d95f3b"/><path d="M28 230C28 188 50 160 78 150" stroke="#f4a582" stroke-width="12" stroke-linecap="round" fill="none"/>
    <path d="M52 132C52 108 148 108 148 132Z" fill="#8f3218"/><circle cx="100" cy="102" r="13" fill="#3b2417"/><path d="M40 364H160V372H40Z" fill="#8f3218"/><g fill="#fbe3c4"><path d="M100 214 108 236 130 236 112 250 119 272 100 259 81 272 88 250 70 236 92 236Z"/></g></g>
  <g transform="translate(590 0)"><path d="M0 206H104C104 244 86 262 86 292 86 326 96 340 96 356H8C8 340 18 326 18 292 18 262 0 244 0 206Z" fill="#f6fbfa" stroke="#3b2417" stroke-width="5"/><path d="M5 232H99C96 254 82 268 82 292 82 322 90 336 91 351H13C14 336 22 322 22 292 22 268 8 254 5 232Z" fill="#a8320f"/><path d="M5 232H99L97 244H7Z" fill="#d95f3b"/>
    <path d="M-34 356H138C132 368 118 372 104 372H0C-14 372-28 368-34 356Z" fill="#f6fbfa" stroke="#3b2417" stroke-width="5"/><g fill="#3f8a4a"><path d="M60 236C40 196 58 162 88 150 100 186 88 218 60 236Z"/><path d="M58 236C22 226 12 196 18 176 48 182 62 206 58 236Z" fill="#5fa866"/></g></g>
  <g fill="none" stroke="#b9a58f" stroke-width="7" stroke-linecap="round"><path d="M620 140C606 118 634 104 620 80"/><path d="M668 128C654 106 682 92 668 62"/></g>
  <g transform="translate(120 318)"><path d="M0 14H44V54H0Z" fill="#fff" stroke="#3b2417" stroke-width="4"/><path d="M30-22H70V18H44V14H30Z" fill="#fff" stroke="#3b2417" stroke-width="4"/><path d="M50 18H92V54H50Z" fill="#fff" stroke="#3b2417" stroke-width="4"/></g>
  <g transform="translate(760 330) rotate(-14)"><ellipse cx="0" cy="0" rx="22" ry="13" fill="#c9b8a3" stroke="#3b2417" stroke-width="4"/><path d="M20 4 96 30" stroke="#3b2417" stroke-width="7" stroke-linecap="round"/></g>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[zen-two.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[zen-two]] جواه الملفات اللي في الشجرة.

**٢. اعمل فولدر [[css]] وملفينك.** من الترمنال:

~~~powershell
cd zen-two
mkdir css
ni css/classic.css, css/modern.css
code .
~~~

~~~bash
cd zen-two
mkdir css
touch css/classic.css css/modern.css
code .
~~~

**٣. افتح [[index.html]] بدبل كليك.** المقال مقروء من غير أي شكل: عنوان كبير، وصورة، وتلات أقسام.

**٤. خلّص شكل واحد للآخر، وبعدين التاني.** ومتنسخش الأول وتعدّل فيه: ابدأ من ملف فاضي، وإلا الاتنين هيطلعوا شبه بعض.

**٥. قارن.** [[F12]]، واختار العنصر، وتاب Computed، وشوف الأرقام اللي في «تعرف إنك خلصت». وبعدها افتح الحل.`,
          done: R`بتبدّل بين الشكلين بتغيير [[href]] في سطر الـ [[<link>]] بس (أو بالزرار). والاتنين مقروءين على 360px من غير scroll أفقي. ووري الشكلين لواحد صاحبك من غير ما تقوله حاجة: لو قال «ده نفس الموقع بألوان تانية» يبقى لسه.`,
          ext: R`اعمل شكل تالت للطباعة: [[<link rel="stylesheet" href="css/print.css" media="print">]]، وافتحه بـ [[Ctrl+P]].`,
          sol: R`الموضوع اللي اخترناه: مقال قصير عن الشاي في «مجلة فنجان».

~~~css css/classic.css
/* «كلاسيك»: ورقة مجلة قديمة. خط مشبّك، وعمود ضيق، وكل العناوين في النص، وخطوط مزدوجة */
*, *::before, *::after { box-sizing: border-box; }

body { margin: 0; padding: 24px 16px; background: #d9c7a3; color: #3b2417; font: 26px/1.6 "Traditional Arabic", "Times New Roman", serif; }

header, main, footer { max-width: 760px; margin-inline: auto; padding-inline: 24px; background: #f8efdc; }

header { padding-block: 20px 12px; border-top: 10px solid #7a1f12; text-align: center; }
header p { margin: 0; font-size: 40px; line-height: 1.4; font-weight: 700; color: #7a1f12; }
button { padding: 4px 18px; border: 1px solid #3b2417; background: transparent; color: inherit; font: inherit; font-size: 22px; cursor: pointer; }
button:hover { background: #3b2417; color: #f8efdc; }

main { padding-block: 8px 32px; }
article { max-width: 600px; margin-inline: auto; }
h1 { margin: 0; padding-block: 16px; border-block: 6px double #7a1f12; font-size: 54px; line-height: 1.4; text-align: center; }
.lead { font-size: 30px; text-align: center; }
img { display: block; width: 100%; height: auto; padding: 16px; border: 1px solid #3b2417; background: #efdfbd; }

/* رقم القسم فوق عنوانه، وعلى جنبه خطين صغيرين */
h2 { margin: 36px 0 0; font-size: 38px; line-height: 1.3; text-align: center; color: #7a1f12; }
h2 b { display: block; }
h2 b::before { content: "— "; }
h2 b::after { content: " —"; }
p { margin-block: 12px; }

blockquote { margin: 24px 0; padding: 8px 32px; border-inline: 4px double #7a1f12; font-size: 32px; text-align: center; }
footer { padding-block: 12px; border-top: 1px solid #3b2417; border-bottom: 10px solid #7a1f12; font-size: 22px; text-align: center; }
:focus-visible { outline: 3px solid #7a1f12; outline-offset: 3px; }
~~~

~~~css css/modern.css
/* «مودرن»: بوستر. لون واحد صارخ، وعنوان ضخم من أول السطر، وحدود سميكة، وأرقام كبيرة على الجنب */
*, *::before, *::after { box-sizing: border-box; }

body { margin: 0; background: #c9ec6b; color: #0f3d2e; font: 20px/1.7 system-ui, "Segoe UI", Tahoma, sans-serif; }

header { position: relative; padding: 16px max(20px, (100% - 1080px) / 2); background: #0f3d2e; color: #c9ec6b; }
header p { margin: 0; font-size: 24px; line-height: 44px; font-weight: 900; }
button { position: absolute; top: 16px; inset-inline-end: max(20px, (100% - 1080px) / 2); min-height: 44px; padding: 4px 20px; border: 0; border-radius: 999px; background: #ff8fb4; color: #0f3d2e; font: inherit; font-size: 17px; font-weight: 700; cursor: pointer; }
button:hover { background: white; }

main { max-width: 1080px; margin-inline: auto; padding: 32px 20px 64px; }
h1 { margin: 0; font-size: clamp(56px, 11vw, 136px); line-height: 1.1; font-weight: 900; }
article .lead { max-width: 24em; margin-block: 24px 32px; font-size: 26px; font-weight: 600; }
img { display: block; width: 100%; height: auto; padding: 16px 16px 0; border: 6px solid #0f3d2e; border-radius: 40px; background: #ff8fb4; }

/* رقم القسم ضخم وجنب عنوانه في نفس السطر، وحدّه أغمق منه */
h2 { margin-block: 40px 0; font-size: 48px; line-height: 1.3; font-weight: 900; }
h2 b { display: inline-block; margin-inline-end: 16px; font-size: 130px; line-height: 1.2; color: #ff8fb4; vertical-align: middle; -webkit-text-stroke: 4px #0f3d2e; }
article p { max-width: 34em; margin-block: 8px; font-size: 22px; }

blockquote { max-width: 800px; margin: 32px 0; padding: 28px 36px; border-radius: 36px 36px 0 36px; background: #0f3d2e; color: #c9ec6b; }
article blockquote p { margin: 0; font-size: 30px; line-height: 1.5; font-weight: 800; }
ul { max-width: 800px; padding: 0; list-style: none; }
li { padding-block: 14px; border-top: 4px solid #0f3d2e; font-weight: 600; }
footer { padding: 16px max(20px, (100% - 1080px) / 2); background: #0f3d2e; color: #c9ec6b; font-size: 16px; }
:focus-visible { outline: 4px solid #0f3d2e; outline-offset: 4px; }
header :focus-visible { outline-color: white; }
~~~

~~~view 900 1500 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>إزاي تعمل كوباية شاي مظبوطة | مجلة فنجان</title>
  <link rel="stylesheet" href="css/classic.css" id="theme">
</head>
<body>
  <header>
    <p>مجلة «فنجان»</p>
    <button type="button" id="swap" hidden>بدّل الشكل</button>
  </header>

  <main>
    <article>
      <h1>كوباية شاي مظبوطة</h1>
      <p class="lead">الشاي سهل. بس الفرق بين كوباية عادية وكوباية مظبوطة في تلات حاجات صغيرة: المية، والوقت، والكمية.</p>
      <img src="images/tea.svg" alt="براد شاي برتقاني، وجنبه كوباية شاي بالنعناع وتلات مكعبات سكر" width="900" height="420">

      <h2><b>١</b> المية</h2>
      <p>سيبها تغلي، وبعدين استنى نص دقيقة. المية اللي لسه بتفور بتحرق الورق وتطلّع طعم مر.</p>

      <h2><b>٢</b> الوقت</h2>
      <p>تلات لأربع دقايق للشاي الأسود. أكتر من كده الطعم بيقلب.</p>
      <blockquote><p>الشاي الحلو مش محتاج سكر كتير، محتاج صبر شوية.</p></blockquote>

      <h2><b>٣</b> الكمية</h2>
      <ul>
        <li>معلقة صغيرة لكل كوباية.</li>
        <li>لو هتحط لبن، زوّد نص معلقة.</li>
        <li>النعناع في الآخر، بعد ما تطفي النار.</li>
      </ul>
    </article>
  </main>

  <footer><p>© ٢٠٢٦ مجلة «فنجان» (اسم متخيل)</p></footer>
  <script src="js/swap.js"></script>
</body>
</html>
~~~

**هتشوف إيه:** نفس الكلام مرتين. دوس الزرار اللي في الهيدر وشوف:

- **كلاسيك:** ورقة مجلة قديمة. خط مشبّك، وعمود ضيق، وكل العناوين في النص بين خطوط مزدوجة، والأرقام صغيرة فوق العناوين.
- **مودرن:** بوستر. لون ليموني صارخ، والعنوان 132px من أول السطر، وحدود سميكة، والأرقام أكبر من العناوين نفسها.

**الفكرة:** الـ HTML بيقول الكلام ده **إيه**: عنوان، وفقرة، واقتباس، ولستة. والـ CSS بيقول **شكله** إيه. لو الـ HTML مكتوب صح (من غير [[style=""]] ولا [[<br>]] للمسافات)، تقدر تغيّر شكله كله من غير ما تلمسه.

**إيه اللي خلّاهم مختلفين فعلًا:** مش الألوان. جرّب تبدّل لونين بس وهتلاقيه نفس الموقع. الفرق جه من تلات حاجات: عرض العمود (600 قدام 1040)، والمحاذاة (نص قدام أول السطر)، ونسبة العنوان للكلام (54 على 26 يعني الضعف، قدام 132 على 20 يعني ست مرات ونص).

**الرقم [[<b>]] جوه [[<h2>]]:** نفس العنصر عمل دورين. في الكلاسيك [[display: block]] فبقى سطر لوحده فوق العنوان، وفي المودرن [[inline-block]] جنبه وحجمه 130px.

**الزرار (جاهز، وفكرته سهلة):**

- عليه [[hidden]] في الـ HTML، والـ JavaScript هو اللي بيظهّره. لو السكريبت مشتغلش، مش هيبقى في زرار مبيعملش حاجة.
- [[link.href = 'css/modern.css']] بيغيّر الملف، والمتصفح بيرسم الجديد على طول من غير Refresh.
- الاختيار بيتحفظ في [[localStorage]]، فلو قفلت الصفحة ورجعت هتلاقي آخر شكل اخترته.

**حاجة هتلاحظها:** لو الاختيار المحفوظ «مودرن»، الصفحة بتطلب [[classic.css]] الأول لأنه المكتوب في الـ HTML، وبعدها السكريبت بيبدّله. على نت بطيء ممكن تلمح الكلاسيك لحظة. الحل سكريبت صغير جوه [[<head>]]، وده في كورس JavaScript.

~~~text القياس من Chrome على شاشة 1200
                classic                 modern
الخلفية          rgb(217, 199, 163)      rgb(201, 236, 107)
خط الكلام        26px                    20px
h1              54px في النص             132px من أول السطر
عرض المقال       600                     1040
طول الصفحة       1667                    2323
~~~` }
      ],
      l: 1,
      n: "الـ selector بيختار، والـ cascade بيقرر مين يكسب، والـ box model بيحسب المساحة",
      items: [
        {
          cmd: "مقدمة CSS وتنسيق العناصر",
          ref: [
            { t: "MDN: CSS syntax", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Syntax/Introduction" },
            { t: "MDN: <number>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/number" },
            { t: "MDN Curriculum: CSS fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/" },
            { t: "MDN Curriculum: CSS text styling", url: "https://developer.mozilla.org/en-US/curriculum/core/css-text-styling/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في الـ CSS سطرين: [[colr: red;]] (حرف ناقص) و [[font-size: big;]] (قيمة مش موجودة). العنوان هيتغيّر؟ والسطور التانية اللي في نفس القاعدة هتشتغل؟`, done: R`السطرين اتجاهلوا والعنوان فضل بلونه وحجمه، والسطور التانية في نفس القاعدة اشتغلت عادي. في DevTools › Styles هتلاقي السطرين متشطّب عليهم وجنبهم علامة تحذير. المتصفح بيرمي السطر الغلط بس، مش القاعدة كلها.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>توقّع</title>
<style>
  h1 {
    colr: red;
    font-size: big;
    background: lightyellow;
    letter-spacing: 2px;
  }
</style>
</head>
<body>
<h1>العنوان</h1>
</body>
</html>
~~~

**الإجابة:** العنوان لونه وحجمه مش هيتغيّروا، والسطرين التانيين هيشتغلوا.

CSS مبيقفش عند الغلط زي JavaScript. لما يلاقي خاصية مش معروفة زي [[colr]] أو قيمة مش معروفة زي [[big]]، بيرمي السطر ده بس ويكمّل. وده مقصود: الموقع القديم ميقعش لما الـ CSS يكبر، والمتصفح القديم يتجاهل الخاصية الجديدة بس.

**إزاي تلاقي الغلط:** مفيش أي رسالة في الـ Console. افتح DevTools، ثم Styles: السطر الغلط متشطّب عليه وجنبه علامة تحذير.

**الغلطة الشائعة:** تدوّر على الغلط في الـ Console وتلاقيه نضيف، فتقول «الكود سليم». أخطاء CSS مبتظهرش هناك خالص.

~~~text الناتج
color = rgb(0, 0, 0)      (أسود الافتراضي، colr اتجاهلت)
font-size = 32px  (حجم h1 الافتراضي، big اتجاهلت)
background-color = rgb(255, 255, 224)   اشتغل
letter-spacing = 2px     اشتغل
رسايل في الـ Console: 0
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** كارت «بُن الصباح» (متجر قهوة متخيل): عنوان h2 لونه بني غامق، وفقرة رمادي بمسافة سطور 1.6، وسعر تقيل، وزرار [[.btn]] بخلفية وكلام أبيض وزوايا 8px. كل ده في [[style.css]] لوحده.`, done: R`الصفحة من غير الـ CSS لسه مفهومة، ومعاه شكلها كارت، والـ Computed بتاع الزرار بيقول [[border-radius: 8px]]، ومفيش أي CSS جوه الـ HTML.`, sol: R`~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<main>
  <h1>منتجاتنا</h1>
  <article class="card">
    <h2>بن يمني</h2>
    <p>تحميص وسط وطعم فواكه خفيف، مناسب للفلتر والإسبريسو.</p>
    <p class="price">٣٢٠ جنيه</p>
    <a class="btn" href="#buy">اشتري</a>
  </article>
</main>
</body>
</html>
~~~

~~~css style.css
body {
  font-family: system-ui;
  background: #faf7f2;
  margin: 16px;
}
.card {
  max-width: 320px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
}
.card h2 { color: #4a2c17; margin-block-start: 0; }
.card p { color: #52525b; line-height: 1.6; }
.card .price { color: #18181b; font-weight: 700; }
.btn {
  display: inline-block;
  padding: 10px 16px;
  background: #4a2c17;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
}
~~~

~~~view 340 340 الشكل في المتصفح (من ملفات الحل)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح</title>
<style>
body {
  font-family: system-ui;
  background: #faf7f2;
  margin: 16px;
}
.card {
  max-width: 320px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
}
.card h2 { color: #4a2c17; margin-block-start: 0; }
.card p { color: #52525b; line-height: 1.6; }
.card .price { color: #18181b; font-weight: 700; }
.btn {
  display: inline-block;
  padding: 10px 16px;
  background: #4a2c17;
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
}
</style>
</head>
<body>
<main>
  <h1>منتجاتنا</h1>
  <article class="card">
    <h2>بن يمني</h2>
    <p>تحميص وسط وطعم فواكه خفيف، مناسب للفلتر والإسبريسو.</p>
    <p class="price">٣٢٠ جنيه</p>
    <a class="btn" href="#buy">اشتري</a>
  </article>
</main>
</body>
</html>
~~~

**ليه ملف منفصل:** الملف بيتحمّل مرة ويتخزّن، وكل الصفحات تستخدمه، وتعديل واحد يغيّر الكل. و [[style=""]] جوه الـ HTML بيتكرر في كل عنصر، وبيبقى صعب تغطيه.

- [[line-height: 1.6]] من غير وحدة: المسافة بتتحسب من حجم خط العنصر نفسه.
- [[.card .price]] وزنها (0,2,0) أكبر من [[.card p]] (0,1,1)، فالسعر بياخد اللون الغامق رغم إنه فقرة.
- [[display: inline-block]] على اللينك عشان الـ padding يزق اللي حواليه.

**الغلطة الشائعة:** تكتب الألوان في [[style=""]] جوه الـ HTML. تغيير لون واحد هيبقى في كل صفحة، بدل سطر واحد في [[style.css]].

~~~text الناتج
border-radius الزرار = 8px
لون h2 = rgb(74, 44, 23)   line-height الفقرة = 25.6px   وزن السعر = 700
تباين كلام الزرار على خلفيته = 12.62:1
عدد style="" و <style> في الـ HTML = 0
من غير الـ CSS: ترتيب القراءة: h2 ثم p ثم p ثم a
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** ٣ أشكال من div فاضي: دايرة 80px، وكبسولة 160×40، ومثلث بالحدود بس: [[width: 0; height: 0; border-inline: 20px solid transparent; border-bottom: 30px solid black;]].`, done: R`الدايرة مدورة بالظبط ([[border-radius: 50%]])، والكبسولة جنابها نص دايرة ([[999px]])، والمثلث [[getBoundingClientRect]] بتاعه 40×30 رغم إن width و height صفر: الحدود هي اللي رسمته، والشفافين قصّوا الجنبين.`, sol: R`~~~live 200 200
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أشكال</title>
<style>
  .circle { width: 80px; height: 80px; border-radius: 50%; background: #0f766e; }
  .pill { width: 160px; height: 40px; border-radius: 999px; background: #1d4ed8; margin-block: 16px; }
  .triangle {
    width: 0;
    height: 0;
    border-inline: 20px solid transparent;
    border-bottom: 30px solid black;
  }
</style>
</head>
<body>
<div class="circle"></div>
<div class="pill"></div>
<div class="triangle"></div>
</body>
</html>
~~~

**إزاي المثلث بيتكوّن:** الحدود الأربعة بتتقابل عند الزوايا بخط مايل. لما العنصر مقاسه صفر، الحدود بتبقى هي الشكل كله. عندك ٣ حدود: اليمين والشمال 20px شفافين، والتحتاني 30px أسود. فالمساحة السودا هي مثلث قاعدته 40 وطوله 30.

- [[border-inline]] اختصار لحدود الجنبين، و [[transparent]] بيخليهم يقصّوا الجنبين.
- [[border-radius: 50%]]: نص العرض ونص الطول، فمع مربع بتبقى دايرة.
- [[999px]]: رقم كبير، والمتصفح بيصغّره لنص الارتفاع، فالجنبين نص دايرة. لو كتبت [[50%]] على الكبسولة هتطلع بيضاوي.

**الغلطة الشائعة:** تكتب [[height: auto]] أو تسيب نص جوه المثلث، فالقاعدة تعرض وتبوّظ الشكل.

~~~text الناتج
الدايرة 80×80   border-radius = 50%
الكبسولة 160×40
المثلث 40×30   رغم إن width = 0px و height = 0px
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** زرار [[class="o1"]] عليه ٣ قواعد: في [[ext.css]] (مربوط الأول) [[.o1 { color: blue; }]]، وفي [[<style>]] بعده [[.o1 { color: green; }]]، وعلى زرار تاني نفس الـ class ومعاه [[style="color: red"]]. لون كل زرار إيه؟`, done: R`الأول أخضر ([[rgb(0, 128, 0)]]): نفس الوزن فاللي بعد يكسب، والملف الخارجي مش أقوى ولا أضعف من [[<style>]]. والتاني أحمر: الـ [[style=""]] أقوى من الاتنين. اتقاس في Chrome.`, sol: R`~~~html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الألوان</title>
<link rel="stylesheet" href="ext.css">
<style>
  .o1 { color: green; }
</style>
</head>
<body>
<button id="a" class="o1">الأول</button>
<button id="b" class="o1" style="color: red">التاني</button>
</body>
</html>
~~~

~~~css ext.css
.o1 { color: blue; }
~~~

~~~view 120 120 الشكل في المتصفح (من ملفات الحل)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الألوان</title>
<style>
.o1 { color: blue; }
</style>
<style>
  .o1 { color: green; }
</style>
</head>
<body>
<button id="a" class="o1">الأول</button>
<button id="b" class="o1" style="color: red">التاني</button>
</body>
</html>
~~~

**الإجابة:**

- الزرار الأول: الملف الخارجي و [[<style>]] ليهم نفس المكانة. الاتنين author CSS. نفس الوزن، فاللي **بعد** في الصفحة يكسب، و [[<style>]] مكتوب بعد الـ link.
- الزرار التاني: [[style=""]] على العنصر أقوى من أي selector عادي.

**جرّب تبدّل:** لو حطيت [[<style>]] قبل [[<link>]] الأزرق هو اللي هيكسب. فالمسألة ترتيب مش مكان.

**الغلطة الشائعة:** تفتكر إن الملف الخارجي أضعف أو أقوى من [[<style>]]. مفيش فرق خالص بينهم.

~~~text الناتج
الأول  = rgb(0, 128, 0)  (أخضر)
التاني = rgb(255, 0, 0)  (أحمر)
لو <style> قبل <link>: الأول = rgb(0, 0, 255)  (أزرق)
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من صفحة [[<color>]] على MDN اكتب نفس الأزرق بـ ٣ طرق: [[#2563eb]] و [[hsl(221 83% 53%)]] و [[oklch(0.55 0.2 260)]]، واقرا [[getComputedStyle(el).color]] لكل واحد.`, done: R`الـ hex رجع [[rgb(37, 99, 235)]] والـ hsl رجع [[rgb(36, 99, 235)]] (قريب جدًا بس مش نفسه: التقريب بيفرق)، والـ oklch رجع زي ما هو [[oklch(0.55 0.2 260)]] من غير ما يتحول لـ rgb في Chrome 156.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أزرق</title>
<style>
  .a { color: #2563eb; }
  .b { color: hsl(221 83% 53%); }
  .c { color: oklch(0.55 0.2 260); }
</style>
</head>
<body>
<p class="a">hex</p>
<p class="b">hsl</p>
<p class="c">oklch</p>
</body>
</html>
~~~

| الصيغة | معناها |
|---|---|
| [[#2563eb]] | أحمر وأخضر وأزرق بالـ hex، كل لون رقمين |
| [[hsl(221 83% 53%)]] | درجة اللون ثم التشبع ثم الإضاءة |
| [[oklch(0.55 0.2 260)]] | إضاءة ثم قوة اللون ثم درجته، بطريقة أقرب لعين الإنسان |

**ليه الـ hsl طلع مختلف بدرجة:** الـ hex القيمة بالظبط، أما hsl مكتوب بأرقام صحيحة، فالتقريب غيّر رقم الأحمر من 37 لـ 36. الفرق مبيتشافش، بس لو بتقارن ألوان في اختبار، خد بالك.

**ليه oklch فضلت زي ما هي:** ده لون ممكن يكون أوسع من sRGB، فالمتصفح مبيحوّلهوش عشان ميخسرش.

**الغلطة الشائعة:** تكتب اختبار بيقارن [[getComputedStyle]] بـ [[rgb(...)]] على لون oklch. هيفشل، لأن القيمة راجعة بنفس الصيغة.

~~~text الناتج
hex    → rgb(37, 99, 235)
hsl    → rgb(36, 99, 235)
oklch  → oklch(0.55 0.2 260)
~~~` },
          ],
          title: "CSS بيتربط بالصفحة إزاي، والقاعدة بتتكتب إزاي؟",
          desc: R`[[CSS]] اختصار Cascading Style Sheets. الـ HTML بيقول «ده عنوان»، والـ CSS بيقول «العنوان ده لونه أزرق وحجمه كذا ومكانه فين». الألوان والخطوط والمسافات وترتيب العناصر على الشاشة كلها CSS. من غيره المتصفح بيعرض الصفحة بتنسيقه الافتراضي: خط أسود على خلفية بيضا ولينكات زرقا.

فيه ٣ طرق تحط بيها CSS على صفحة:
• ملف لوحده (الأحسن): تعمل [[style.css]] وتربطه من الـ HTML بـ [[<link rel="stylesheet" href="style.css">]]. نفس الملف ينفع لكل صفحات الموقع، والمتصفح بيحفظه (cache) فمش بيحمّله تاني مع كل صفحة.
• جوه الصفحة: بين [[<style>]] و [[</style>]]. مناسب لتجربة سريعة أو صفحة واحدة.
• على العنصر نفسه: [[style="color: red"]]. اتجنبه غير لو مضطر، لأنه بيغلب أغلب القواعد التانية وصعب تلاقيه بعدين.

القاعدة (rule) شكلها كده: [[h1 { color: blue; }]]
• الـ selector: الجزء اللي قبل القوس، وبيقول القاعدة دي على مين. [[h1]] معناها كل عناصر h1، و [[.btn]] (بنقطة في الأول) معناها أي عنصر عليه [[class="btn"]].
• القوسين [[{ }]]: جواهم التنسيق كله.
• كل سطر جوه اسمه declaration: اسم الخاصية، وبعده [[:]]، وبعده القيمة، وبعده [[;]] تقفل السطر.

الدروس الجاية في القسم ده بتكمّل: «selectors» (كل طرق الاختيار)، و «specificity» و «cascade» (لو قاعدتين على نفس العنصر مين يكسب)، و «box model» (المسافات بتتحسب إزاي).`,
          example: R`h1 {
  color: #2563eb;
  font-size: 28px;
  text-align: center;
}
p {
  color: #374151;
  font-size: 16px;
  line-height: 1.6;
}
.btn {
  background-color: #10b981;
  color: white;
  border-radius: 6px;
}`,
          try: R`في نفس الفولدر بتاع [[index.html]] (من درس «مقدمة HTML والـ Tags») اعمل ملف [[style.css]] وحط فيه القواعد دي. في [[index.html]] ضيف السطر ده تحت سطر الـ meta: [[<link rel="stylesheet" href="style.css">]]، وغيّر الزرار لـ [[<button type="button" class="btn">بحث</button>]]. احفظ الاتنين واعمل refresh. بعدين امسح الـ [[;]] من آخر سطر [[color: #2563eb;]] واعمل refresh تاني، وشوف إيه اللي اتغير في العنوان.`,
          flag: "script",
          deep: {
            why: R`فصل الهيكل (HTML) عن الشكل (CSS) معناه إنك تقدر تغيّر شكل الموقع كله من ملف واحد من غير ما تلمس ولا صفحة HTML. وأي أداة هتشتغل بيها بعد كده (Tailwind أو CSS Modules أو shadcn) في الآخر بتطلّع قواعد CSS بنفس الشكل ده.`,
            how: R`المتصفح بيبني شجرة الـ DOM من الـ HTML، ويقرا الـ CSS، ويشوف كل قاعدة بتنطبق على أنهي عناصر. بعدين يحسب مكان ومقاس كل عنصر (layout)، وبعدين يرسم الألوان والخطوط (paint).

الألوان هنا مكتوبة hex: [[#]] وبعدها ٦ حروف/أرقام، كل اتنين منهم كمية أحمر وأخضر وأزرق. تقدر تكتب أسامي ألوان زي [[white]] كمان. و [[px]] وحدة بيكسل، و [[line-height: 1.6]] من غير وحدة معناها «١.٦ ضعف حجم الخط».

كلمة Cascading معناها إن فيه قواعد كتير ممكن تنطبق على نفس العنصر (منك، ومن مكتبة، ومن تنسيق المتصفح الافتراضي)، والمتصفح عنده ترتيب ثابت يحدد مين يكسب. ده موضوع درسي «specificity» و «cascade».`,
            when: "أي صفحة محتاجة شكل. ابدأ بملف CSS منفصل، ولما تدخل React هتقابل Tailwind (المستوى التاني)، بس فهم القاعدة دي هو اللي هيخليك تعرف Tailwind بيعمل إيه.",
            mistakes: R`تنسى [[;]] في آخر السطر: المتصفح بيقرا السطر ده واللي بعده كأنهم قيمة واحدة غلط، فبيتجاهل الاتنين ويكمل عادي بعدهم. وتنسى النقطة قبل اسم الـ class ([[btn]] بدل [[.btn]]) فالقاعدة تدوّر على عنصر اسمه btn مش موجود. وتحط كل التنسيق في [[style=""]] جوه الـ HTML فيبقى صعب تعدّله.`
          },
          teach: R`## الفكرة في سطرين

3 قواعد: واحدة للعناوين، وواحدة للفقرات، وواحدة لأي عنصر عليه [[class="btn"]]. ربطتهم بصفحة درس «مقدمة HTML والـ Tags» (بعد ما زوّدت [[class="btn"]] على الزرار) وفتحتها في Chrome (headless)، وقريت التنسيق النهائي لكل عنصر بـ [[getComputedStyle()]]:

~~~text index.html
<meta charset="utf-8">
<link rel="stylesheet" href="style.css">
<h1>متجري</h1>
...
<button type="button" class="btn">بحث</button>
~~~

---

## ١. تشريح قاعدة

~~~text style.css
h1 {
  color: #2563eb;
}
~~~

~~~text الأجزاء
h1        { color  :  #2563eb  ;  }
│         │ │      │  │        │  │
│         │ │      │  │        │  └─ قفلة القاعدة
│         │ │      │  │        └──── آخر الـ declaration
│         │ │      │  └───────────── القيمة
│         │ │      └──────────────── بين الخاصية والقيمة
│         │ └─────────────────────── الخاصية (property)
│         └───────────────────────── بداية التنسيق
└─────────────────────────────────── الـ selector: على مين
~~~

السطر [[color: #2563eb;]] كله اسمه declaration (خاصية وقيمة).

---

## ٢. قاعدة الـ [[h1]]

| السطر | معناه | اتقاس |
|---|---|---|
| [[color: #2563eb;]] | لون الكلام | [[rgb(37, 99, 235)]] |
| [[font-size: 28px;]] | حجم الخط | [[28px]] (كان 32 من غيرها) |
| [[text-align: center;]] | الكلام في نص السطر | [[center]] |

### الـ hex بيتقري إزاي؟

[[#2563eb]] بعد الـ [[#]] 6 خانات، كل اتنين منهم رقم بالنظام الست عشري (hexadecimal: أرقام من 0 لـ 9 وبعدها a لـ f، يعني 16 رمز):

| الخانتين | اللون | بالعشري |
|---|---|---|
| [[25]] | أحمر | 2×16 + 5 = 37 |
| [[63]] | أخضر | 6×16 + 3 = 99 |
| [[eb]] | أزرق | 14×16 + 11 = 235 |

وده بالظبط اللي المتصفح رجّعه: [[rgb(37, 99, 235)]]. كل لون من 0 لـ 255، والأزرق هنا أكترهم فاللون أزرق.

---

## ٣. قاعدة الـ [[p]]

| السطر | اتقاس |
|---|---|
| [[color: #374151;]] | [[rgb(55, 65, 81)]]: رمادي غامق (الـ 3 قريبين من بعض وصغيرين) |
| [[font-size: 16px;]] | [[16px]] |
| [[line-height: 1.6;]] | [[25.6px]] |

[[line-height]] هو ارتفاع السطر. الرقم من غير وحدة معناه «مضروب في حجم الخط»: 16 × 1.6 = 25.6.

---

## ٤. قاعدة الـ [[.btn]]

النقطة قبل الاسم = class. فدي بتمسك أي عنصر عليه [[class="btn"]]، مهما كان نوعه.

| السطر | اتقاس | من غير القاعدة |
|---|---|---|
| [[background-color: #10b981;]] | [[rgb(16, 185, 129)]] أخضر | [[rgb(240, 240, 240)]] رمادي فاتح |
| [[color: white;]] | [[rgb(255, 255, 255)]] | أسود |
| [[border-radius: 6px;]] | [[6px]] | [[0px]] |

[[white]] اسم لون جاهز. و [[border-radius]] نص قطر الزوايا المدورة.

اللينك محدش لمسه: لونه فضل [[rgb(0, 0, 238)]] الأزرق الافتراضي.

---

## ٥. لو نسيت [[;]]

مسحت الـ [[;]] بعد [[#2563eb]]. المتصفح بيعرض القاعدة اللي فهمها في [[document.styleSheets]]:

~~~text القاعدة زي ما المتصفح فهمها
قبل:  h1 { color: rgb(37, 99, 235); font-size: 28px; text-align: center; }
بعد:  h1 { text-align: center; }
~~~

اللون والحجم الاتنين اختفوا. المتصفح قرا [[color: #2563eb font-size: 28px]] كقيمة واحدة للـ color، ودي قيمة مش مفهومة، فرماها كلها لحد الـ [[;]] اللي بعدها. والنتيجة: الـ h1 بقى أسود و 32px، والـ [[text-align]] اشتغل عادي. يعني الغلطة بتبوّظ سطرين مش واحد، والباقي بيكمّل.

---

## ٦. لو اسم الملف غلط

كتبت [[href="styles.css"]] (بـ s زيادة): السيرفر رد 404، والـ Console فيه «Failed to load resource: the server responded with a status of 404»، وكل العناصر رجعت لتنسيق المتصفح: الـ h1 أسود و 32 ومش في النص، والـ p [[line-height: normal]]، والزرار رمادي.

---

## الخلاصة

| الحتة | مثال |
|---|---|
| selector بالنوع | [[h1]] |
| selector بالـ class | [[.btn]] |
| declaration | [[color: #2563eb;]] |
| hex | [[#RRGGBB]]، كل خانتين لون من 0 لـ 255 |
| رقم من غير وحدة في [[line-height]] | مضروب في حجم الخط |

- الملف بيتربط بـ [[<link rel="stylesheet" href="style.css">]].
- [[;]] ناقصة = السطر ده واللي بعده بيضيعوا.`,
          lines: [
            R`القاعدة دي على كل عناصر [[h1]]، وبعدها [[{]] بداية التنسيق.`,
            R`لون الكلام: أزرق، مكتوب hex.`,
            R`حجم الخط ٢٨ بيكسل.`,
            R`الكلام في نص السطر.`,
            R`[[}]] قفلة قاعدة الـ h1.`,
            R`قاعدة لكل الفقرات [[p]].`,
            R`رمادي غامق بدل الأسود.`,
            R`حجم الخط ١٦ بيكسل (ده حجم المتصفح الافتراضي أصلًا).`,
            R`المسافة بين السطور ١.٦ ضعف حجم الخط، فالكلام أريح في القراية.`,
            R`قفلة قاعدة الـ p.`,
            R`النقطة معناها class: أي عنصر عليه [[class="btn"]].`,
            R`لون خلفية الزرار: [[#10b981]] أخضر. [[background-color]] بيلوّن مساحة الصندوق كله (المحتوى والـ padding)، مش الكلام بس.`,
            R`لون الكلام جوه الزرار أبيض عشان يتقري على الأخضر. أي لون خلفية لازم يتكتب معاه لون الكلام، عشان التباين يفضل مضمون.`,
            R`زوايا مدورة بنص قطر ٦ بيكسل.`,
            R`قفلة قاعدة الـ btn.`
          ],
          sol: R`بعد الـ refresh: «متجري» بقى أزرق وفي نص الصفحة وحجمه 28px (أصغر شوية من حجم h1 الافتراضي اللي هو 32px). الفقرة بقت رمادي غامق والسطور فيها مسافة أوسع. الزرار بقى خلفيته خضرا وكلامه أبيض وزواياه مدورة. اللينك والحقل محدش لمسهم فهيفضلوا زي ما هم.

لو مفيش أي حاجة اتغيرت: غالبًا اسم الملف في [[href]] مش مطابق لاسمه الحقيقي، أو الملفين مش في نفس الفولدر. افتح DevTools › Console هتلاقي غلطة 404 أو [[ERR_FILE_NOT_FOUND]].

ولما تمسح [[;]] بعد اللون: العنوان بيرجع أسود وبحجم الـ h1 الافتراضي، بس لسه في النص. السبب إن المتصفح قرا [[color: #2563eb font-size: 28px]] كقيمة واحدة للـ color، ودي قيمة غلط فاتجاهلها، فضاع اللون والحجم مع بعض، و [[text-align]] اللي بعدهم اشتغل عادي. في DevTools › Styles هتلاقي السطر متشطّب وجنبه علامة تحذير.`
        },
        {
          cmd: "selectors",
          ref: [
            { t: "MDN: Type selectors", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Type_selectors" },
            { t: "MDN: Class selectors", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Class_selectors" },
            { t: "MDN: Attribute selectors", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Attribute_selectors" },
            { t: "MDN: Child combinator", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Child_combinator" },
            { t: "MDN: Descendant combinator", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Descendant_combinator" },
            { t: "MDN: Pseudo-classes", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-classes" },
            { t: "MDN: Pseudo-elements", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements" },
            { t: "MDN: :focus-visible", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:focus-visible" },
            { t: "MDN Curriculum: CSS fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[<ul class="menu">]] فيه ٣ [[li]]، وأول li جواه [[ul]] تاني فيه ٢ [[li]]. كام عنصر بيرجع من [[.menu > li]]؟ ومن [[.menu li]]؟ ومن [[.menu li:nth-child(odd)]]؟ وبعدين اسأل [[querySelectorAll]].`, done: R`٣ و ٥ و ٣: الـ [[>]] الأولاد المباشرين بس، والمسافة كل الأحفاد، والـ odd اختار الأول والتالت في القايمة الكبيرة والأول في الصغيرة (كل li بيتعدّ وسط إخواته هو بس).`, sol: R`~~~live 130 130
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>selectors</title>
</head>
<body>
<ul class="menu">
  <li>أول
    <ul>
      <li>فرعي ١</li>
      <li>فرعي ٢</li>
    </ul>
  </li>
  <li>تاني</li>
  <li>تالت</li>
</ul>
</body>
</html>
~~~

| الـ selector | العدد | ليه |
|---|---|---|
| [[.menu > li]] | ٣ | الأولاد المباشرين بس |
| [[.menu li]] | ٥ | أي li تحت [[.menu]] في أي عمق |
| [[.menu li:nth-child(odd)]] | ٣ | الأول والتالت في الكبيرة، والأول في الصغيرة |

**الفكرة في** [[nth-child]]**:** العد بيتحسب وسط إخوات العنصر نفسه، مش في الصفحة كلها. فـ «فرعي ١» رقم 1 في قايمته الصغيرة، مش رقم 2.

**الغلطة الشائعة:** تكتب [[.menu li]] وانت عايز القايمة الأولى بس، فالتنسيق ينزل على القايمة الفرعية. لو عايز المستوى الأول استخدم [[>]].

~~~text الناتج
.menu > li                  → 3
.menu li                    → 5
.menu li:nth-child(odd)     → 3   (أول ، فرعي ١ ، تالت)
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الكارت فيه h3 وبعده p، والـ CSS [[.card p:first-child { color: red; }]] مش شغال على الفقرة.`, done: R`عرفت إن [[:first-child]] معناها «أول ابن خالص» والـ h3 هو الأول، فالـ p مش first-child. بعد [[:first-of-type]] (أول p وسط إخواته) القاعدة اشتغلت.`, sol: R`~~~live 130 130
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكارت</title>
<style>
  .card p:first-of-type { color: red; }
</style>
</head>
<body>
<article class="card">
  <h3>العنوان</h3>
  <p>الفقرة الأولى</p>
  <p>الفقرة التانية</p>
</article>
</body>
</html>
~~~

**السبب:** [[p:first-child]] معناها «عنصر هو p **و** هو أول ابن في أبوه». وأول ابن هنا [[h3]]، فمفيش p يحقق الشرطين.

أما [[p:first-of-type]] فمعناها «أول p وسط إخواته»، ومش مهم فيه إيه قبله.

| الـ selector | بيعدّ إيه |
|---|---|
| [[:first-child]] | كل الإخوات من أي نوع |
| [[:first-of-type]] | الإخوات من نفس النوع بس |

**الغلطة الشائعة:** تقرا [[.card p:first-child]] كأنها «أول p في الكارت». الـ selector مش بيعمل فلتر بالترتيب ده. وتذكّر إن [[type]] هنا نوع العنصر، مش الـ class: [[.x:first-of-type]] مش معناها «أول عنصر عليه x».

~~~text الناتج
قبل (first-child): لون الفقرة الأولى = rgb(0, 0, 0)
بعد (first-of-type): لون الفقرة الأولى = rgb(255, 0, 0)
                     لون الفقرة التانية = rgb(0, 0, 0)
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** تذكرة حفلة متخيلة: كارت فيه خط متقطع ([[border-top: 2px dashed]]) بيفصل الجزء اللي بيتقطع، ونص دايرة على كل جنب عند الخط ده ([[::before]] و [[::after]] دواير بلون خلفية الصفحة)، ورقم المقعد بخط كبير.`, done: R`التذكرة شكلها مقطوعة من الجنبين عند الخط المتقطع بالظبط، والدايرتين من غير أي عنصر زيادة في الـ HTML (اتنين pseudo-elements بس)، والتذكرة على 360px مش طالعة برّه الشاشة.`, sol: R`~~~live 410 410
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>تذكرة</title>
<style>
  :root { --page: #e7e5e4; }
  body { background: var(--page); font-family: system-ui; margin: 16px; }
  .ticket { max-width: 320px; margin-inline: auto; background: #fff; border-radius: 12px; }
  .ticket__main { padding: 20px; }
  .ticket__stub {
    position: relative;
    padding: 20px;
    border-top: 2px dashed #a1a1aa;
    text-align: center;
  }
  .ticket__stub::before,
  .ticket__stub::after {
    content: "";
    position: absolute;
    top: -13px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: var(--page);
  }
  .ticket__stub::before { inset-inline-start: -12px; }
  .ticket__stub::after { inset-inline-end: -12px; }
  .seat { font-size: 2.5rem; font-weight: 700; }
</style>
</head>
<body>
<main>
<article class="ticket">
  <div class="ticket__main">
    <h1>حفلة الربيع</h1>
    <p>١٥ أبريل، الساعة ٨ مساءً</p>
  </div>
  <div class="ticket__stub">
    <p>المقعد</p>
    <p class="seat">B12</p>
  </div>
</article>
</main>
</body>
</html>
~~~

**الخدعة:** الدايرتين مش مقصوصين من التذكرة فعلًا. هما دايرتين بنفس لون خلفية الصفحة، قاعدين فوق حافة الكارت، فالعين بتشوفها قطعة ناقصة.

- [[content: ""]] لازم موجود، وإلا الـ pseudo-element مش هيترسم.
- [[position: relative]] على الأب، عشان [[absolute]] يتحسب منه.
- [[top: -13px]]: نص الدايرة 12 + نص الخط 1، فمركزها بالظبط على الخط.
- [[inset-inline-start]] بدل [[left]]: الشكل يشتغل في RTL و LTR.
- [[--page]] متغير: لو غيّرت لون الصفحة الدايرتين يمشوا معاها.

**الغلطة الشائعة:** تكتب لون الصفحة بإيدك في الدايرتين، وبعدين تغيّر خلفية الصفحة فالدواير تبان. والخدعة دي مش هتنفع لو الخلفية صورة، ووقتها استخدم [[mask]].

~~~text الناتج
مركز الدايرة y = 179.875   ومركز الخط y = 179.875
الدايرة اليمين مركزها على حافة التذكرة: يمين التذكرة 340، وأقصى يمين الدايرة 352 جوه الشاشة
عناصر زيادة في الـ HTML للدواير: 0 (اتنين pseudo-elements)
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** قايمة تنقل لموقع مكتبة متخيلة: اللينك الحالي عليه [[aria-current="page"]] وبيتلوّن بـ [[a[aria-current="page"] ]] (مش class)، و [[a:hover]] بيعمل خط تحت، و [[a:focus-visible]] حلقة 3px.`, done: R`لما تغيّر الصفحة الحالية بتغيّر الـ attribute بس والتنسيق بيمشي وراه، والحلقة بتظهر بالكيبورد بس مش بالماوس، وقارئ الشاشة بيعرف إنه الصفحة الحالية من الـ attribute نفسه مش من اللون.`, sol: R`~~~live 130 130
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكتب</title>
<style>
  nav { display: flex; gap: 8px; font-family: system-ui; }
  nav a { padding: 8px 12px; color: #1e3a8a; text-decoration: none; border-radius: 6px; }
  a[aria-current="page"] { background: #1e3a8a; color: #fff; }
  a:hover { text-decoration: underline; }
  a:focus-visible { outline: 3px solid #b45309; outline-offset: 2px; }
</style>
</head>
<body>
<header>
  <nav aria-label="الرئيسية">
    <a href="#home">الرئيسية</a>
    <a href="#books" aria-current="page">الكتب</a>
    <a href="#contact">تواصل</a>
  </nav>
</header>
<main><h1>الكتب</h1></main>
</body>
</html>
~~~

**ليه attribute مش class:** [[aria-current="page"]] بتعمل حاجتين في سطر واحد: قارئ الشاشة بيقول «الصفحة الحالية»، والـ CSS بيلوّنها. لو استخدمت [[.active]] لازم تكتب الاتنين وتفتكر تحافظ عليهم. كده مصدر واحد مستحيل يختلف.

- [[a[aria-current="page"]]]: selector بيختار بالـ attribute، ومش محتاج أي class.
- [[:focus-visible]]: المتصفح بيقرر، الحلقة تظهر للكيبورد، ومبتظهرش لضغطة الماوس على اللينك.
- [[outline-offset]]: مسافة بين الحلقة والعنصر.

**الغلطة الشائعة:** تكتب [[a:focus { outline: none; }]] عشان الحلقة «وحشة». كده اللي بيستخدم الكيبورد ضاع.

~~~text الناتج
الصفحة الحالية: الخلفية = rgb(30, 58, 138)
بعد نقل aria-current للرئيسية: الرئيسية = rgb(30, 58, 138)   والكتب = rgba(0, 0, 0, 0)
hover: text-decoration = underline
بالكيبورد: outline = 3px solid rgb(180, 83, 9)
بالماوس:   outline-style = none
اسم اللينك: - link "الكتب":
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**مسألة:** على لستة ١٠ كروت اكتب selector لكل واحدة: كل تالت كارت من التاني (٢ و ٥ و ٨)، وآخر كارتين، وكل الكروت ما عدا الأخير، والكارت الوحيد لو اللستة فيها كارت واحد بس.`, done: R`[[:nth-child(3n+2)]] رجّع ٣، و [[:nth-last-child(-n+2)]] رجّع ٢، و [[:not(:last-child)]] رجّع ٩، و [[:only-child]] رجّع صفر على العشرة وواحد لما سبت كارت واحد. واتأكدت من كل رقم بـ [[querySelectorAll().length]].`, sol: R`~~~live 200 200
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكروت</title>
</head>
<body>
<section id="list"></section>
<script>
  for (let i = 1; i <= 10; i++) {
    const card = document.createElement('article');
    card.textContent = 'كارت ' + i;
    document.querySelector('#list').append(card);
  }
$__lt/script>
</body>
</html>
~~~

~~~js
const c = (s) => document.querySelectorAll('#list > ' + s).length;
c(':nth-child(3n+2)');
c(':nth-last-child(-n+2)');
c(':not(:last-child)');
c(':only-child');
~~~

**قراءة كل واحد:**

- [[:nth-child(3n+2)]]: n بتبدأ من صفر: 2 ثم 5 ثم 8. الـ 3 هي الخطوة، والـ 2 نقطة البداية.
- [[:nth-last-child(-n+2)]]: العد من الآخر. [[-n+2]] بتدّي 2 و 1 و 0، فآخر اتنين بس.
- [[:not(:last-child)]]: مفيدة جدًا لحط فاصل بين العناصر من غير ما يبقى بعد الأخير.
- [[:only-child]]: الأول والأخير في نفس الوقت.

**الغلطة الشائعة:** تكتب [[:nth-child(2 + 3n)]] أو تتوقع إن n بتبدأ من 1. والصيغة الصحيحة [[an+b]] بالترتيب ده، ومن غير مسافات حوالين n.

~~~text الناتج
:nth-child(3n+2)        → 3 كروت: 2 و 5 و 8
:nth-last-child(-n+2)   → 2: 9 و 10
:not(:last-child)       → 9
:only-child             → 0 على العشرة
بعد ما سبت كارت واحد   → 1
~~~` },
          ],
          title: "تختار العناصر اللي عايز تنسّقها",
          desc: R`الـ selector هو الجزء اللي قبل [[{]]: بيقول القاعدة دي على مين. بالنوع [[p]]، أو بالـ class [[.card]]، أو بالـ attribute [[[type="email"]]]، أو بالمكان: [[.card p]] (أي p جوه card) و [[.menu > li]] (الأولاد المباشرين بس).

وفيه pseudo-classes لحالة العنصر: [[:hover]] و [[:focus-visible]] و [[:first-child]] و [[:nth-child(odd)]]، و pseudo-elements بتعمل حتة مش موجودة في الـ HTML: [[::before]] و [[::after]] و [[::placeholder]].`,
          example: R`p { line-height: 1.7; }
.card { padding: 1rem; }
.card p { color: gray; }
.menu > li { display: inline-block; }
input[type="email"] { direction: ltr; }
a:hover { text-decoration: underline; }
button:focus-visible { outline: 2px solid blue; }
li:nth-child(odd) { background: whitesmoke; }
.required::after { content: " *"; color: red; }`,
          try: R`في DevTools › Console جرّب [[document.querySelectorAll(".card p")]] بنفس الـ selectors، وشوف رجّعلك كام عنصر. نفس اللغة بالظبط بتاعة الـ CSS.`,
          flag: "script",
          deep: {
            why: R`كل CSS بيبدأ بسؤال: القاعدة دي على مين؟ لو الـ selector واسع قوي هتبوّظ حاجات مش قصدك، ولو ضيق قوي هتكتب نفس القاعدة عشر مرات. ونفس اللغة دي بتستخدمها في JavaScript ([[querySelector]]) وفي اختبارات المتصفح (Playwright).`,
            how: R`المتصفح بيقرا الـ selector من اليمين للشمال. [[.card p]] معناها: هات كل p، وبعدين شوف مين فيهم ليه جد عليه card. عشان كده الجزء اللي على اليمين هو اللي بيحدد التكلفة. في الواقع المتصفحات سريعة جدًا والفرق مش محسوس غير في صفحات ضخمة.

الـ combinators: المسافة (أي حفيد)، و [[>]] (ابن مباشر)، و [[+]] (الأخ اللي بعده على طول)، و [[~]] (أي أخ بعده).

[[:hover]] و [[:focus]] حالات. [[:focus-visible]] ذكية: بتظهر لما المستخدم بيستخدم الكيبورد، ومش بتظهر لما يضغط بالماوس، فتقدر تحط outline واضح من غير ما يضايق حد.

[[::before]] و [[::after]] محتاجين [[content]] (حتى لو فاضي [[""]]) وإلا مش بيظهروا. وبيتحطوا كأنهم أول وآخر ابن جوه العنصر، عشان كده مش بيشتغلوا على [[<img>]] و [[<input>]] (ملهمش أولاد).`,
            when: R`class لكل حاجة بتنسّقها (أسهل في الـ specificity). والـ attributes والـ pseudo-classes للحالات. ومع Tailwind أغلب الكلام ده بيبقى variants زي [[hover:]] و [[focus-visible:]] (المستوى التاني).`,
            mistakes: R`selectors طويلة زي [[.page .main .content .card .title]] بتربط التنسيق بشكل الـ HTML، وأول ما الهيكل يتغير يبوظ. و id في الـ CSS بيعمل specificity عالية صعب تغلبها (الدرس الجاي). و [[::after]] من غير [[content]].`
          },
          teach: R`## الفكرة في سطرين

9 قواعد، كل واحدة بتختار عناصر بطريقة مختلفة: بالنوع، بالـ class، بالمكان، بالـ attribute، بالحالة، أو حتة مش موجودة في الـ HTML. حطيتهم على صفحة الحل (كارتين، وفقرة برا، ومنيو جواها منيو، وحقلين) وزوّدت لينك وزرار، وفتحتها في Chrome (headless). عدّيت كل selector بـ [[querySelectorAll]] وقريت التنسيق اللي اتطبق:

~~~text index.html
<div class="card"><p>وصف</p><p class="required">الاسم</p></div>
<div class="card"><h3>عنوان</h3><div><p>جوه div جوه الكارت</p></div></div>
<p>برا أي كارت</p>
<ul class="menu"><li>أ</li><li>ب<ul><li>ج</li></ul></li><li>د</li></ul>
<input type="email"><input type="text">
~~~

---

## ١. بالنوع وبالـ class

| السطر | بيختار | عدد | اتقاس |
|---|---|---|---|
| [[p { line-height: 1.7; }]] | كل [[<p>]] | 4 | [[line-height]] = 27.2px (16 × 1.7) |
| [[.card { padding: 1rem; }]] | كل عنصر عليه [[class="card"]] | 2 | [[padding]] = 16px |

[[1rem]] = حجم خط الصفحة، 16px افتراضيًا.

---

## ٢. بالمكان: المسافة و [[>]]

الرموز اللي بين الـ selectors اسمها combinators:

| الـ selector | معناه | عدد | مين |
|---|---|---|---|
| [[.card p]] | أي p **جوه** card مهما كان عميق | 3 | وصف، الاسم، جوه div جوه الكارت |
| [[.card > p]] | p ابن **مباشر** لـ card | 2 | وصف، الاسم |
| [[.menu > li]] | li ابن مباشر لـ menu | 3 | أ، ب، د |
| [[.menu li]] | أي li جوه menu | 4 | أ، ب، ج، د |

- المسافة = descendant (أي حفيد). الفقرة «جوه div جوه الكارت» حفيدة، فـ [[.card p]] مسكها و [[.card > p]] لأ.
- [[>]] = child (ابن مباشر بس). الـ «ج» جوه [[ul]] تاني، فهي حفيدة لـ menu مش ابنها.

واتقاس أثرهم: [[.card p]] لونها [[rgb(128, 128, 128)]] (ده [[gray]])، والفقرة اللي برا [[rgb(0, 0, 0)]]. و [[.menu > li { display: inline-block; }]]: أ و ب و د بقوا [[inline-block]]، و «ج» فضلت [[list-item]] (عرض الـ li الافتراضي).

---

## ٣. بالـ attribute: [[input[type="email"]]]

الأقواس المربعة [[[ ]]] = attribute بقيمة معيّنة. ولزقها في [[input]] من غير مسافة يعني «input **و** عليه الـ attribute ده». عدد: 1. واتقاس: حقل الإيميل [[direction: ltr]]، وحقل الـ text فضل [[rtl]] زي الصفحة.

---

## ٤. بالحالة: pseudo-classes

بتبدأ بـ [[:]] واحدة، وبتوصف حالة العنصر دلوقتي.

### [[a:hover]]

الماوس فوق اللينك. في الـ Console طلعت 0 (مفيش ماوس فوق حاجة). حرّكت الماوس المتقلّد فوق اللينك فبقت 1. واللينك أصلًا عليه خط من المتصفح، فالقاعدة دي بتفرق لو انت شايل الخط في مكان تاني.

### [[button:focus-visible]]

الزرار واخد focus والمتصفح شايف إن المستخدم محتاج يشوفه:

| إزاي الزرار اخد الـ focus | [[:focus]] | [[:focus-visible]] | الـ outline |
|---|---|---|---|
| ضغطة ماوس | أيوه | لأ | [[none]] |
| Tab من الكيبورد | أيوه | أيوه | [[rgb(0, 0, 255) solid 2px]] |

ده بالظبط الفرق بينها وبين [[:focus]]: الحلقة الزرقا بتظهر للي بيستخدم الكيبورد بس.

### [[li:nth-child(odd)]]

[[nth-child]] = العنصر رقم كذا بين إخواته، و [[odd]] = الفردي (1، 3، 5...). عدد: 3، وهم أ و ج و د. ليه «ج»؟ لأنها الابن **الأول** في الـ ul بتاعها، فهي فردية بين إخواتها. والـ «ب» التاني فخلفيتها فضلت شفافة، والباقي [[rgb(245, 245, 245)]] ([[whitesmoke]]).

---

## ٥. حتة مش موجودة: [[::before]] و [[::after]]

بتبدأ بـ [[::]] اتنين، واسمها pseudo-elements.

~~~text style.css
.required::after { content: " *"; color: red; }
~~~

- [[::after]]: حتة جديدة كأنها آخر ابن جوه العنصر.
- [[content: " *"]]: الكلام اللي فيها. من غير [[content]] مش بتظهر خالص.

[[querySelectorAll(".required::after")]] رجعت 0، لأن الحتة دي مش عنصر في الـ DOM. بس [[getComputedStyle(el, "::after")]] بيقراها: [[content]] = [[" *"]] واللون [[rgb(255, 0, 0)]].

---

## الخلاصة

| النوع | مثال | معناه |
|---|---|---|
| type | [[p]] | كل p |
| class | [[.card]] | عليه [[class="card"]] |
| descendant | [[.card p]] | أي حفيد |
| child | [[.menu > li]] | ابن مباشر |
| attribute | [[[type="email"]]] | attribute بقيمة |
| pseudo-class | [[:hover]] و [[:focus-visible]] و [[:nth-child(odd)]] | حالة |
| pseudo-element | [[::after]] | حتة جديدة، محتاجة [[content]] |`,
          lines: [
            R`بالنوع: كل [[<p>]] في الصفحة من غير استثنا، فالمسافة بين السطور بقت 1.7 في كل الفقرات.`,
            R`أي عنصر عليه [[class="card"]].`,
            "أي p جوه card مهما كان عميق (المسافة = أي حفيد).",
            "الـ li اللي أولاد مباشرين لـ menu بس، مش الأحفاد.",
            "بالـ attribute: حقول الإيميل بس.",
            "لما الماوس ييجي على اللينك.",
            "لما الزرار ياخد focus من الكيبورد (مش من ضغطة ماوس).",
            "الصفوف الفردية: 1 و 3 و 5...",
            "حتة مش موجودة في الـ HTML بتتضاف بعد الكلام: نجمة الحقل المطلوب."
          ],
          sol: R`على الصفحة اللي في الحل تحت (كارتين وفقرة برا ومنيو فيها منيو جوه منيو)، الـ Console بيرجع: [[querySelectorAll("p")]] ‏4، و [[".card p"]] ‏3 (بما فيهم الـ p اللي جوه div جوه الكارت، لأن المسافة معناها «أي حفيد»)، و [[".card > p"]] ‏2 بس (أولاد مباشرين). و [[".menu > li"]] ‏3 بينما [[".menu li"]] ‏4 لأن الـ li اللي في المنيو الداخلية حفيد مش ابن. و [[li:nth-child(odd)]] ‏3، و [[input[type="email"]]] ‏1.

فيه اتنين هيطلعولك 0 وده صح: [[a:hover]] لأن مفيش حاجة الماوس واقف عليها وانت بتكتب في الـ Console، و [[.required::after]] لأن الـ pseudo-element مش عنصر في الـ DOM أصلًا، بيتشاف بس في Styles. لو رقم طلع أكبر من المتوقع، غالبًا نسيت الفرق بين المسافة و [[>]].`,
          solCode: R`<div class="card"><p>وصف</p><p class="required">الاسم</p></div>
<div class="card"><h3>عنوان</h3><div><p>جوه div جوه الكارت</p></div></div>
<p>برا أي كارت</p>
<ul class="menu"><li>أ</li><li>ب<ul><li>ج</li></ul></li><li>د</li></ul>
<input type="email"><input type="text">
<!-- في الـ Console -->
document.querySelectorAll(".card p").length   // 3
document.querySelectorAll(".card > p").length // 2
document.querySelectorAll(".menu > li").length // 3
document.querySelectorAll(".menu li").length   // 4`
        },
        {
          cmd: "specificity",
          ref: [
            { t: "MDN: Specificity", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity" },
            { t: "MDN: ID selectors", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/ID_selectors" },
            { t: "MDN Curriculum: CSS fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/" },
          ],
          practice: [
            { lvl: 'تطبيق', t: R`**مسألة:** رتّب الـ selectors دي من الأضعف للأقوى، واكتب وزن كل واحد: [[ul li a]] و [[.nav a:hover]] و [[#main .btn]] و [[a[href^="http"] ]] و [[:is(#a, .b) p]] و [[:where(#a) p]]. وبعدين اتأكد بالماوس في DevTools.`, done: R`[[:where(#a) p]] (0,0,1)، و [[ul li a]] (0,0,3)، و [[a[href^="http"] ]] (0,1,1)، و [[.nav a:hover]] (0,2,1)، و [[:is(#a, .b) p]] (1,0,1) لأن is بتاخد وزن أقوى حاجة جواها، و [[#main .btn]] (1,1,0). والـ tooltip في DevTools قال نفس الأرقام.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الوزن</title>
<style>
  ul li a { color: black; }
  .nav a:hover { color: red; }
  #main .btn { color: blue; }
  a[href^="http"] { color: green; }
  :is(#a, .b) p { color: teal; }
  :where(#a) p { color: orange; }
</style>
</head>
<body>
<div id="main">
  <nav class="nav"><ul><li><a class="btn" href="https://example.com">لينك</a></li></ul></nav>
</div>
<div id="a"><p>فقرة</p></div>
</body>
</html>
~~~

**العد:** ٣ خانات (ids, classes, elements). الـ class والـ attribute والـ pseudo-class خانة الوسط، والعنصر الخانة الأخيرة. والمقارنة خانة خانة من الشمال، مش جمع.

**الاستثناءين هنا:**

- [[:is(#a, .b)]] بتاخد وزن **أقوى** حاجة جواها، فـ id كامل حتى لو العنصر اختير بالـ class.
- [[:where()]] وزنها صفر دايمًا، مهما كان جواها.

**الغلطة الشائعة:** تحسب [[:is(#a, .b) p]] على أساس [[.b]] لو ده اللي طابق. الوزن ثابت، مش بيعتمد على اللي طابق فعلًا.

~~~text الناتج
الترتيب من الأضعف للأقوى، والأرقام من Chrome نفسه:
(0,0,1)  :where(#a) p
(0,0,3)  ul li a
(0,1,1)  a[href^="http"]
(0,2,1)  .nav a:hover
(1,0,1)  :is(#a, .b) p
(1,1,0)  #main .btn
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** ملف فيه ٣ قواعد للزرار كلهم [[!important]] (واحدة للون، وواحدة في الـ hover، وواحدة جوه الـ footer)، وكل واحد زوّد [[!important]] عشان يغلب اللي قبله. شيلهم كلهم من غير ما الشكل يتغيّر.`, done: R`[[grep -c "!important"]] على الملف بقى صفر، والزرار في التلات حالات نفس الشكل (screenshot قبل وبعد)، والحل كان ترتيب القواعد أو modifier واحد زي [[.btn--footer]] بدل selector أطول.`, sol: R`قبل:

~~~css before.css
.btn { background: #1d4ed8 !important; color: #fff !important; padding: 8px 16px; }
.btn:hover { background: #1e3a8a !important; }
footer .btn { background: #166534 !important; }
~~~

بعد:

~~~css after.css
.btn { background: #1d4ed8; color: #fff; padding: 8px 16px; }
.btn:hover { background: #1e3a8a; }
.btn--footer { background: #166534; }
~~~

والصفحة، ومعاها التغيير الوحيد في الـ HTML:

~~~html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأزرار</title>
<link rel="stylesheet" href="after.css">
</head>
<body>
<main><button id="m" class="btn">عادي</button></main>
<footer><button id="f" class="btn btn--footer">في الفوتر</button></footer>
</body>
</html>
~~~

~~~view 120 120 الشكل في المتصفح (من ملفات الحل)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأزرار</title>
<style>
.btn { background: #1d4ed8; color: #fff; padding: 8px 16px; }
.btn:hover { background: #1e3a8a; }
.btn--footer { background: #166534; }
</style>
</head>
<body>
<main><button id="m" class="btn">عادي</button></main>
<footer><button id="f" class="btn btn--footer">في الفوتر</button></footer>
</body>
</html>
~~~

**إزاي شلناهم:**

- مفيش خناقة أصلًا بين [[.btn]] و [[.btn:hover]]: الـ hover أقوى بطبيعته (0,2,0) ضد (0,1,0).
- [[footer .btn]] كانت بتعتمد على مكان الزرار. [[.btn--footer]] بتقول المعنى صراحة، وبنفس وزن [[.btn]]، وهي مكتوبة بعدها فتكسب بالترتيب.
- في الفوتر الـ hover لسه كسبان (0,2,0) ضد (0,1,0)، زي ما كان قبل.

**الغلطة الشائعة:** تستبدل [[!important]] بـ selector أطول زي [[footer .wrapper .btn.btn]]. دي نفس المشكلة بشكل تاني، والقاعدة الجاية هتحتاج أطول.

~~~text الناتج
grep -c "!important" before.css → 3
grep -c "!important" after.css  → 0

مقارنة الـ screenshot قبل وبعد، بايت ببايت:
من غير hover (الزرارين ظاهرين)  متطابق
hover على الزرار العادي          متطابق
hover على زرار الفوتر            متطابق
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[<p style="color: red">]] وفي الـ CSS [[p.imp { color: blue !important; }]]. مين بيكسب: الـ inline ولا الـ important؟`, done: R`الأزرق ([[rgb(0, 0, 255)]] في Chrome): [[!important]] أقوى من الـ [[style=""]] العادي. ده سبب إن الـ important مشكلة: حتى الـ inline اللي JavaScript بيحطه مبقاش يقدر يغيّر اللون.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مين يكسب</title>
<style>
  p.imp { color: blue !important; }
</style>
</head>
<body>
<p class="imp" style="color: red">كلام</p>
</body>
</html>
~~~

**الإجابة:** الأزرق. [[!important]] بيقلب الترتيب: بيتحسب في طبقة فوق كل حاجة عادية، بما فيها [[style=""]].

وعشان كده هو مشكلة: JavaScript بيغيّر الألوان بـ [[el.style.color = ...]]، وده مش هيأثر:

~~~js
const p = document.querySelector('p');
p.style.color = 'green';
getComputedStyle(p).color;
~~~

والوحيد اللي يغلبه من الـ inline: [[el.style.setProperty('color', 'green', 'important')]]، يعني important تانية.

**الغلطة الشائعة:** تشغّل كود بيغيّر اللون وتلاقيه ماتغيّرش، وتدوّر على باج في الـ JavaScript، والسبب سطر CSS بعيد. افتح Computed وشوف مين كسب.

~~~text الناتج
اللون = rgb(0, 0, 255)  (أزرق)
بعد p.style.color = 'green': rgb(0, 0, 255)  (لسه أزرق)
بعد setProperty(..., 'important'): rgb(0, 128, 0)
~~~` },
            { lvl: 'سريع', t: R`**قارن وقيس:** نفس العنصر عليه [[id="main"]]. قارن وزن [[#main]] بوزن [[ [id="main"] ]]. وبعدين جرّب الاتنين ضد [[.nav .btn.primary]].`, done: R`[[#main]] (1,0,0) و [[ [id="main"] ]] (0,1,0) مع إنهم بيختاروا نفس العنصر: الـ attribute وزنه زي class. فـ [[.nav .btn.primary]] (0,3,0) غلب [[ [id="main"] ]] وخسر قدام [[#main]].`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>id</title>
<style>
  .nav .btn.primary { color: green; }
</style>
</head>
<body>
<nav class="nav"><button id="main" class="btn primary">اضغط</button></nav>
</body>
</html>
~~~

جرّب تضيف كل مرة سطر واحد من دول، **قبل** [[.nav .btn.primary]]:

~~~css
#main { color: red; }
[id="main"] { color: red; }
~~~

| الـ selector | الوزن | بيختار نفس العنصر؟ |
|---|---|---|
| [[#main]] | (1,0,0) | أيوه |
| [[[id="main"]]] | (0,1,0) | أيوه |
| [[.nav .btn.primary]] | (0,3,0) | أيوه |

**الفكرة:** الوزن من شكل الـ selector، مش من العنصر اللي بيختاره. ووزن id واحد بيغلب أي عدد من الـ classes، لأن المقارنة خانة خانة.

**إمتى ده مفيد:** لو مضطر تختار عنصر بالـ id، بس عايز وزن قليل (مثلًا عنصر من مكتبة)، اكتبه [[[id="main"]]].

**الغلطة الشائعة:** تعتقد إن كتير من الـ classes ممكن يغلبوا id. المقارنة خانة خانة، ومفيش جمع.

~~~text الناتج
#main ضد .nav .btn.primary          → rgb(255, 0, 0)  (أحمر، id كسب)
[id="main"] ضد .nav .btn.primary    → rgb(0, 128, 0)  (أخضر، attribute خسر)
~~~` },
            { lvl: 'سريع', t: R`**اشرحها:** ليه ملفات الـ reset والمكتبات الحديثة بتكتب قواعدها جوه [[:where()]]؟ ٣ سطور لزميل.`, done: R`الشرح فيه: [[:where()]] وزنها صفر، فأي قاعدة يكتبها صاحب الموقع (حتى [[p]] لوحدها) بتغلبها من غير ما يكبّر الـ selector أو يستخدم important، والمكتبة كده بتدّي شكل افتراضي بس.`, sol: R`**الرد النموذجي لزميلك:**

~~~text الشرح
:where() وزنها صفر مهما كان جواها، فأي قاعدة صاحب الموقع يكتبها، حتى p لوحدها، بتغلب قاعدة المكتبة.
كده المكتبة بتدّي شكل افتراضي بس، ومش بتتخانق مع اللي بيستخدمها.
ومن غيرها كان هيضطر يكبّر الـ selector أو يستخدم !important عشان يغيّر حاجة بسيطة.
~~~

~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>where</title>
<style>
  /* المكتبة */
  :where(.prose) p { color: gray; }
  .prose2 p { color: gray; }
  /* صاحب الموقع */
  p { color: black; }
</style>
</head>
<body>
<div class="prose"><p id="a">بـ where</p></div>
<div class="prose2"><p id="b">من غير where</p></div>
</body>
</html>
~~~

**الغلطة الشائعة:** تستخدم [[:where()]] في كود الموقع نفسه لأي حاجة. دي مناسبة للي **المفروض** يتكسر بسهولة زي reset أو مكتبة، مش لقواعد عايزها تثبت.

~~~text الناتج
:where(.prose) p  ضد  p  → rgb(0, 0, 0)  (p كسبت)
.prose2 p         ضد  p  → rgb(128, 128, 128)  (المكتبة كسبت)
~~~` },
          ],
          title: "ليه القاعدة بتاعتي مش بتتطبق؟",
          desc: R`لما قاعدتين بيختاروا نفس العنصر ويغيّروا نفس الخاصية، المتصفح بيدّي كل selector وزن من 3 خانات: (id، class، نوع). الأعلى يكسب، ولو اتساووا اللي مكتوب آخر يكسب.

id واحد أقوى من أي عدد classes. و [[style=""]] في الـ HTML أقوى منهم كلهم، و [[!important]] بيقلب اللعبة كلها (ودا سبب إنه مشكلة).`,
          example: R`button { color: black; }
.btn { color: blue; }
.nav .btn { color: green; }
nav .btn:hover { color: orange; }
.btn.primary { color: white; }
:where(.nav) .btn { color: purple; }
nav#main .btn { color: red; }`,
          try: R`اعمل زرار عليه [[class="btn primary"]] جوه [[<nav class="nav" id="main">]] وحط القواعد دي. افتح DevTools › Elements › Styles: هتلاقي القواعد اللي خسرت متشطّب عليها. وقف بالماوس على أي selector وهيقولك الـ specificity بتاعته.`,
          flag: "script",
          deep: {
            why: R`أشهر مشكلة CSS: كتبت قاعدة ومش بتتطبق، فتحط [[!important]]، وبعدين قاعدة تانية محتاجة تغلبها فتحط [[!important]] تاني، لحد ما الملف يبقى حرب. لو فهمت الوزن هتعرف ليه قاعدة خسرت وتصلّحها صح.`,
            how: R`الوزن بيتحسب كده: A = عدد الـ ids. B = عدد الـ classes والـ attributes ([[[type]]]) والـ pseudo-classes ([[:hover]]). C = عدد أنواع العناصر ([[div]]) والـ pseudo-elements ([[::before]]). المقارنة خانة خانة من الشمال: A الأول، ولو اتساوت B، ولو اتساوت C. عشان كده 11 class مش بيغلبوا id واحد، مفيش «تحويل» بين الخانات.

حاجات ملهاش وزن: [[*]]، والـ combinators ([[>]] و [[+]] والمسافة)، و [[:where()]]. و [[:is()]] و [[:not()]] و [[:has()]] وزنهم = وزن أتقل حاجة جواهم.

الـ specificity بتتقارن بس بين قواعد في نفس المستوى من الـ cascade. قبلها فيه حاجات أهم: [[!important]] والـ cascade layers (الدرس الجاي). والوراثة ملهاش specificity خالص: أي قاعدة مباشرة على العنصر، حتى [[*]]، بتغلب قيمة جاية بالوراثة من الأب.

[[style="..."]] في الـ HTML بيكسب أي selector، و [[!important]] في ملف CSS بيكسب الـ inline.`,
            when: "كل مرة قاعدة مش بتتطبق: افتح Styles في DevTools وشوف مين كسب وليه، قبل ما تلمس !important.",
            mistakes: R`تحل كل حاجة بـ [[!important]]. تستخدم id في التنسيق. وفي مشروع حقيقي كان فيه قواعد للعربي مكتوبة [[html[lang="ar"] .hero-title { font-size: ... !important }]] عشان تغلب utility بتاعة Tailwind: الأنضف إنها تبقى variant زي [[rtl:]]، أو CSS variable قيمته بتتغير حسب اللغة.`
          },
          teach: R`## الفكرة في سطرين

7 قواعد كلهم بيمسكوا نفس الزرار وكلهم بيغيّروا [[color]]. واحدة بس هتكسب، والمتصفح بيقرر بالـ specificity (وزن الـ selector). جرّبتهم في Chrome (headless) على [[<nav class="nav" id="main"><button class="btn primary">]]، وخدت الوزن اللي Chrome نفسه حسبه لكل selector (من [[CSS.getMatchedStylesForNode]] في DevTools Protocol، نفس الرقم اللي بيظهر لما تقف على الـ selector في Styles).

---

## ١. الوزن 3 خانات (A, B, C)

| الخانة | بتعد إيه |
|---|---|
| A | الـ ids: [[#main]] |
| B | الـ classes [[.btn]]، والـ attributes [[[type]]]، والـ pseudo-classes [[:hover]] |
| C | أنواع العناصر [[button]]، والـ pseudo-elements [[::after]] |

المقارنة خانة خانة من الشمال، زي ما بتقارن أرقام تليفون: اللي A بتاعه أكبر كسب على طول، ولو اتساووا بص على B، وبعدين C.

---

## ٢. السطور واحد واحد

ده اللي Chrome حسبه (كل الـ 7 بيمسكوا الزرار، و [[:hover]] بس لما الماوس عليه):

| السطر | الحسبة | الوزن |
|---|---|---|
| [[button]] | نوع واحد | (0,0,1) |
| [[.btn]] | class واحدة | (0,1,0) |
| [[.nav .btn]] | 2 class، والمسافة ملهاش وزن | (0,2,0) |
| [[nav .btn:hover]] | نوع + class + pseudo-class | (0,2,1) |
| [[.btn.primary]] | 2 class لازقين = عنصر عليه الاتنين | (0,2,0) |
| [[:where(.nav) .btn]] | [[:where()]] وزنها صفر مهما كان جواها، فاللي فاضل [[.btn]] | (0,1,0) |
| [[nav#main .btn]] | نوع + id + class | (1,1,1) |

Chrome فك [[:where(.nav) .btn]] وحسب حتة واحدة بس: [[.btn]].

---

## ٣. مين كسب؟

| الحالة | اللون اللي اتقاس | الكسبان |
|---|---|---|
| الكود زي ما هو | [[rgb(255, 0, 0)]] أحمر | [[nav#main .btn]] (1,1,1) |
| نفس الكلام والماوس عليه | [[rgb(255, 0, 0)]] أحمر | لسه هو: (0,2,1) أقل من (1,1,1) |
| شلت سطر الـ id | [[rgb(255, 255, 255)]] أبيض | [[.btn.primary]] |
| من غير الـ id والماوس عليه | [[rgb(255, 165, 0)]] برتقاني | [[nav .btn:hover]] (0,2,1) |

### ليه الأبيض كسب الأخضر؟

[[.nav .btn]] و [[.btn.primary]] الاتنين (0,2,0). لما الوزن يتساوى، اللي **مكتوب آخر** في الملف يكسب، و [[.btn.primary]] بعدها.

---

## ٤. تجارب زيادة

| التجربة | اللون | ليه |
|---|---|---|
| [[.a.a.a.a.a.a.a.a.a.a.a]] (11 class) ضد [[#x]] | أحمر بتاع الـ id | (0,11,0) ضد (1,0,0): A الأول، ومفيش «تحويل» بين الخانات |
| [[style="color:green"]] ضد [[#x]] | أخضر | الـ inline style أقوى من أي selector |
| [[p { color: blue !important }]] ضد inline و id | أزرق | [[!important]] بيقلب الترتيب كله |

---

## الخلاصة

- الوزن (ids، classes، types) والمقارنة من الشمال.
- id واحد أقوى من أي عدد classes.
- [[:where()]] وزنها صفر، والمسافة و [[>]] ملهمش وزن.
- لو اتساووا: الأخير في الملف يكسب.
- [[style=""]] أقوى من الـ selectors، و [[!important]] أقوى من الكل. استخدم classes بس، وارجع لـ DevTools › Styles تشوف مين كسب قبل ما تفكر في [[!important]].`,
          lines: [
            "(0,0,1): نوع عنصر بس. أضعف حاجة.",
            "(0,1,0): class واحدة تغلب أي عدد أنواع.",
            R`(0,2,0): اتنين class ([[.nav]] و [[.btn]])، فبتغلب [[.btn]] لوحدها اللي (0,1,0)، والزرار بقى أخضر.`,
            R`(0,2,1): class و pseudo-class ([[:hover]] وزنها زي class) ونوع.`,
            R`(0,2,0): زي [[.nav .btn]] بالظبط، فاللي مكتوبة آخر تكسب، ودي هي.`,
            R`(0,1,0): [[:where()]] وزنها صفر مهما كان جواها، فدي وزنها وزن [[.btn]] بس.`,
            "(1,1,1): فيها id، فتغلب كل اللي فوق حتى لو فيهم عشر classes."
          ],
          sol: R`الزرار هيطلع أحمر، وهيفضل أحمر حتى لما تقف عليه بالماوس. في Styles هتلاقي [[nav#main .btn]] فوق ومش متشطّب، وكل اللي تحته ([[.btn.primary]] و [[.nav .btn]] و [[:where(.nav) .btn]] و [[.btn]] و [[button]]) الـ color بتاعهم متشطّب.

الأرقام اللي هتظهر لما تقف على كل selector: [[nav#main .btn]] ‏(1,1,1)، و [[nav .btn:hover]] ‏(0,2,1)، و [[.nav .btn]] و [[.btn.primary]] ‏(0,2,0) (متعادلين، والأخير في الملف كسب بينهم)، و [[:where(.nav) .btn]] ‏(0,1,0) لأن [[:where]] بيصفّر اللي جواه، و [[.btn]] ‏(0,1,0)، و [[button]] ‏(0,0,1). الـ id لوحده بيغلب أي عدد من الكلاسات.

الغلط الشائع: تتوقع الـ hover يطلّع برتقاني لأنه «أحدث». (0,2,1) أقل من (1,1,1) فبيخسر. ولو امسحت سطر [[nav#main .btn]] هيبقى أبيض، ومع الـ hover برتقاني لأن (0,2,1) أكبر من (0,2,0).`
        },
        {
          cmd: "cascade",
          ref: [
            { t: "MDN: Introduction to the CSS cascade", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Introduction" },
            { t: "MDN: Inheritance", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Inheritance" },
            { t: "MDN: color", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color" },
            { t: "MDN: @layer", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer" },
            { t: "MDN Curriculum: CSS fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** الـ body عليه [[font-family: "Times New Roman"]]. زرار [[<button>]] جوه الصفحة خطه هيبقى إيه؟ ورث من الـ body؟`, done: R`لأ: في Chrome على ويندوز الزرار طلع [[Arial]] وحجمه [[13.3333px]]، لأن المتصفح بيدّي الأزرار والحقول خط من عنده بيغلب الوراثة. الحل اللي في كل reset: [[button, input, select, textarea { font: inherit; }]].`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الخط</title>
<style>
  body { font-family: "Times New Roman"; }
</style>
</head>
<body>
<p>فقرة</p>
<button>زرار</button>
<input value="حقل">
</body>
</html>
~~~

**الإجابة:** لأ، الزرار مش بيورث. [[font-family]] خاصية بتتورّث فعلًا، بس الوراثة أضعف حاجة في الـ cascade: أي قاعدة على العنصر نفسه تغلبها. والمتصفح عنده ملف CSS داخلي بيدّي الأزرار والحقول خط وحجم من عنده، وده بيغلب الوراثة.

**الحل اللي في كل reset:**

~~~css
button, input, select, textarea {
  font: inherit;
}
~~~

[[inherit]] بتقول «خد قيمة أبوك» صراحة، فبقت قاعدة على العنصر نفسه.

**الغلطة الشائعة:** تعمل خط عربي جميل على الـ body، والأزرار تفضل Arial، وتزوّد الخط على كل زرار لوحده.

~~~text الناتج
                   font-family            font-size
الفقرة             "Times New Roman"        16px
الزرار قبل         Arial                  13.3333px
الزرار بعد inherit "Times New Roman"        16px
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** موقعك فيه [[.btn { padding: 4px; }]] ومكتبة جاهزة (مربوطة بعدك) فيها [[.btn { padding: 20px; }]]، فأزرارك كلها اتغيّرت. حطها في طبقة: [[@import url("lib.css") layer(vendor);]] في أول ملفك.`, done: R`الـ padding رجع [[4px]] في Computed مع إن المكتبة لسه موجودة: قواعدك اللي برّه أي طبقة بتغلب أي طبقة، مهما كان ترتيب الملفات أو الـ specificity جوه المكتبة.`, sol: R`~~~css style.css
@import url("lib.css") layer(vendor);

.btn { padding: 4px; }
~~~

~~~css lib.css
.btn { padding: 20px; }
~~~

~~~html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأزرار</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<button class="btn">زرار</button>
</body>
</html>
~~~

~~~view 120 120 الشكل في المتصفح (من ملفات الحل)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأزرار</title>
<style>
@import url("lib.css") layer(vendor);

.btn { padding: 4px; }
</style>
</head>
<body>
<button class="btn">زرار</button>
</body>
</html>
~~~

**ليه ده بيحل المشكلة:** قبل كده الاتنين في نفس المكانة، ونفس الوزن، فاللي آخر كسب. الـ [[layer(vendor)]] بيحط كل المكتبة في طبقة. والقاعدة: **أي CSS برّه الطبقات بيغلب أي CSS جوه طبقة**، مهما كان الوزن ومهما كان الترتيب.

[[@import]] لازم يبقى أول سطر في الملف، قبل أي قاعدة، وإلا المتصفح بيتجاهله.

**الغلطة الشائعة:** تظن إن الحل تحويل قواعدك لـ [[#id]] أو [[!important]]. وفي الـ layers الـ [[!important]] بيتقلب: important في طبقة بيغلب important برّه الطبقات، فمتستخدمهوش كحل هنا.

~~~text الناتج
قبل (lib.css مربوط بعد ملفك): padding = 20px
بعد (layer):                  padding = 4px
حتى لو المكتبة فيها #x .btn { padding: 20px }: 4px
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** ملف CSS واحد بـ [[@layer reset, components, utilities;]]: reset فيه box-sizing و [[font: inherit]] و margin صفر، و components فيه [[.card]] بـ [[display: grid]] و [[margin-block-end: 24px]]، و utilities فيه [[.mt-0 { margin-block-start: 0; }]] و [[.hidden { display: none; }]].`, done: R`[[<div class="card hidden">]] مختفي رغم إن الاتنين class واحدة، لأن utilities آخر طبقة. ولو بدّلت ترتيب الطبقات في أول سطر بس (من غير ما تحرّك القواعد) الكارت بيرجع يظهر.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطبقات</title>
<style>
  @layer reset, components, utilities;

  @layer reset {
    *, *::before, *::after { box-sizing: border-box; }
    body, h1, p { margin: 0; }
    button, input { font: inherit; }
  }

  @layer components {
    .card {
      display: grid;
      gap: 8px;
      padding: 16px;
      margin-block-end: 24px;
      border: 1px solid #d4d4d8;
    }
  }

  @layer utilities {
    .mt-0 { margin-block-start: 0; }
    .hidden { display: none; }
  }
</style>
</head>
<body>
<main>
  <h1>الكروت</h1>
  <div id="a" class="card">كارت عادي</div>
  <div id="b" class="card hidden">كارت مخفي</div>
</main>
</body>
</html>
~~~

**السطر الأول هو كل الحكاية:** [[@layer reset, components, utilities;]] بيحدد الترتيب من الأضعف للأقوى، مهما كان مكان القواعد نفسها في الملف.

[[.card]] و [[.hidden]] نفس الوزن (0,1,0). لكن الطبقات بتتقارن **قبل** الوزن، و [[utilities]] آخر طبقة فتكسب. فتقدر تطمن إن [[.hidden]] هتشتغل دايمًا، من غير [[!important]].

**الغلطة الشائعة:** تسيب قواعد برّه أي طبقة وهي المفروض تبقى جوه. أي قاعدة برّه بتغلب كل الطبقات، حتى [[utilities]]، فـ [[.hidden]] هتخسر قدامها.

~~~text الناتج
.card hidden: display = none  (مخفي)
بعد تبديل أول سطر لـ utilities, reset, components:
.card hidden: display = grid  (ظهر، من غير ما نحرّك ولا قاعدة)
box-sizing للكارت = border-box
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من MDN اعرف الفرق بين [[inherit]] و [[initial]] و [[unset]] و [[revert]]، وجرّب الأربعة على [[color]] لـ p جوه div أحمر، وعلى [[display]] لـ div.`, done: R`على color: inherit و unset أحمر (color بيتورّث)، و initial أسود، و revert كمان أحمر (المتصفح مالوش لون خاص بالـ p، فرجع للوراثة). وعلى display: initial و unset بقوا [[inline]] (مش block!)، و revert رجّع [[block]]. فعرفت إن initial مش «بتاع المتصفح».`, sol: R`~~~live 200 200
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>القيم</title>
<style>
  .red { color: red; }
  .i1 { color: inherit; }
  .i2 { color: initial; }
  .i3 { color: unset; }
  .i4 { color: revert; }
  .d1 { display: initial; }
  .d2 { display: unset; }
  .d3 { display: revert; }
</style>
</head>
<body>
<div class="red">
  <p class="i1">inherit</p>
  <p class="i2">initial</p>
  <p class="i3">unset</p>
  <p class="i4">revert</p>
</div>
<div class="d1">a</div>
<div class="d2">b</div>
<div class="d3">c</div>
</body>
</html>
~~~

| الكلمة | معناها |
|---|---|
| [[inherit]] | خد قيمة الأب، حتى لو الخاصية مبتتورّثش |
| [[initial]] | القيمة الأولية من مواصفة CSS، مش بتاعة المتصفح |
| [[unset]] | لو الخاصية بتتورّث يبقى inherit، ولو لأ يبقى initial |
| [[revert]] | ارجع لشكل المتصفح الافتراضي لو فيه، وبعدها الوراثة |

**ليه** [[display: initial]] **طلع inline:** القيمة الأولية لـ [[display]] في المواصفة هي [[inline]] لكل العناصر. إن div يبقى block ده قاعدة في ملف المتصفح، مش في المواصفة. عشان كده [[revert]] رجّعته block.

**الغلطة الشائعة:** تكتب [[display: initial]] عشان «ترجّع» عنصر مخفي. الـ div هيرجع inline وشكله هيتكسر. اكتب [[revert]].

~~~text الناتج
color لـ p جوه div أحمر:
inherit  rgb(255, 0, 0)
initial  rgb(0, 0, 0)
unset    rgb(255, 0, 0)
revert   rgb(255, 0, 0)

display لـ div:
initial  inline
unset    inline
revert   block
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** افتح أي صفحة كبيرة (موقع أخبار أو متجر)، واختار زرار، وفي DevTools › Styles عدّ: كام قاعدة بتطبّق عليه؟ كام واحدة متشطّب عليها؟ وكام [[!important]]؟ وفي Computed اضغط السهم جنب [[color]] تعرف مين كسب.`, done: R`كتبت الأرقام التلاتة لزرار واحد، وعرفت القاعدة اللي كسبت في color و padding واسم الملف بتاعها، وكتبت جملة: الكسب كان بسبب الطبقة ولا الـ specificity ولا الترتيب.`, sol: R`التمرين على موقع حقيقي من اختيارك، فالأرقام هتختلف. عشان تشوف شكل الإجابة، ده معمل بيقلّد موقع متجر متخيل، بنفس طريقة القراءة:

~~~html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>متجر</title>
<link rel="stylesheet" href="vendor.css">
<style>
  .btn { padding: 12px 24px; }
  .product .btn { color: white; }
  .btn-buy { background: green !important; }
</style>
</head>
<body>
<main class="product">
  <h1>المنتج</h1>
  <button class="btn btn-buy">اشتري</button>
</main>
</body>
</html>
~~~

~~~css vendor.css
.btn { padding: 8px; color: black; background: gray; border: 0; }
.btn:hover { background: darkgray; }
~~~

~~~view 130 130 الشكل في المتصفح (من ملفات الحل)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>متجر</title>
<style>
.btn { padding: 8px; color: black; background: gray; border: 0; }
.btn:hover { background: darkgray; }
</style>
<style>
  .btn { padding: 12px 24px; }
  .product .btn { color: white; }
  .btn-buy { background: green !important; }
</style>
</head>
<body>
<main class="product">
  <h1>المنتج</h1>
  <button class="btn btn-buy">اشتري</button>
</main>
</body>
</html>
~~~

**الخطوات في DevTools:** كليك يمين على الزرار، ثم Inspect. في Styles عدّ القواعد واللي متشطّب عليه. وفي Computed دوّر على [[color]] واضغط السهم: هيوديك للقاعدة الكسبانة والملف بتاعها.

**الغلطة الشائعة:** تعد القواعد من غير ما تفرق بين اللي جاي من «user agent stylesheet» وقواعد الموقع. والموقع الكبير غالبًا CSS بتاعه متجمّع في ملف واحد، فاسم الملف مش هيوضّح المصدر.

**إجابة نموذجية على المعمل:**

~~~text الناتج
القواعد اللي بتطبّق (من غير بتاعة المتصفح): 4
  .btn
  .btn
  .btn-buy
  .product .btn

السطور المتشطّب عليها: 3  (.btn → padding ، .btn → color ، .btn → background)
عدد !important: 1

color = rgb(255, 255, 255): كسبت .product .btn من ملف <style>
       السبب: الـ specificity (0,2,0) أكبر من .btn في vendor.css (0,1,0)
padding = 12px 24px: كسبت .btn من ملف <style>
       السبب: الترتيب، نفس الوزن واللي بعد يكسب
background = rgb(0, 128, 0): كسبت .btn-buy
       السبب: !important
~~~` },
            { lvl: 'تطبيق', t: R`**حالة:** شارة «جديد» لونها أخضر غامق في الكود، وعلى الشاشة باهتة. ومفيش [[opacity]] في القاعدة بتاعتها. وفي نفس الصفحة شارة تانية بنفس الكلاس باهتة برضه. لاقي سبب كل واحدة من تبويب Computed، وصلّح الأولى من غير [[!important]].`, done: R`قلت لكل شارة الـ opacity بتاعتها في Computed، ومين السبب، والاتنين رجعوا أخضر غامق.`, sol: R`~~~live 130 الصفحة قبل التصليح
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>الشارات</title>
<style>
  body { font: 18px/1.6 system-ui; margin: 1rem; }
  .bar > * { opacity: .7; }
  .side { opacity: .7; }
  .new { background: #166534; color: #fff; padding: 2px 10px; border-radius: 99px; font-weight: 700; }
</style>
</head>
<body>
<div class="bar"><span>الكورسات</span> <span class="new" id="one">جديد</span></div>
<div class="side"><span class="new" id="two">جديد</span></div>
</body>
</html>
~~~

الاتنين نفس الشكل، والسبب مختلف. والسؤال اللي بيفرّق بينهم: **الـ [[opacity]] في Computed بتاعة الشارة نفسها كام؟**

~~~text getComputedStyle(...).opacity
الشارة   عليها   على أبوها
#one     0.7     1
#two     1       0.7
~~~

- **الأولى [[0.7]]:** فيه قاعدة طابقت الشارة نفسها. اضغط السهم جنب [[opacity]] في Computed، يوديك لـ [[.bar > *]]. النجمة معناها «أي حاجة»، فالشارة داخلة معاهم. دي **مش وراثة**: [[opacity]] مبتتورّثش.
- **التانية [[1]]:** الشارة سليمة، وأبوها هو الباهت. المتصفح بيرسم الأب بكل اللي جواه، وبعدين يبهّت الرسمة كلها. فاطلع في شجرة العناصر لحد ما تلاقي واحد مش [[1]].

**التصليح:**

~~~css
.bar > .new { opacity: 1; }                 /* الأولى: قاعدة أخص */
.side { opacity: 1; color: #52525b; }       /* التانية: بهّت الكلام باللون، مش العنصر كله */
~~~

الأولى: [[.bar > .new]] وزنها (0,2,0)، و [[.bar > *]] وزنها (0,1,0)، فمش محتاج [[!important]].

**الغلطة الشائعة:** تحط [[opacity: 1]] على الشارة التانية. مش هيغيّر حاجة: الابن مايقدرش يبقى أوضح من أبوه. ونفس الفخ لو عايز كارت باهت وعليه زرار واضح.

~~~text بعد التصليح
الشارة   عليها   على أبوها
#one     1       1
#two     1       1
~~~` }
          ],
          title: "قاعدتين بيتخانقوا: الترتيب الكامل للي بيكسب",
          desc: R`الـ cascade هو الخوارزمية اللي بتقرر القيمة النهائية لكل خاصية. بالترتيب: [[!important]] الأول، وبعدين الـ inline style، وبعدين الـ layer ([[@layer]])، وبعدين الـ specificity، وآخر حاجة الترتيب في الملف (الآخر يكسب).

ولو مفيش ولا قاعدة على العنصر، بعض الخصائص بتتورث من الأب (زي [[color]] و [[font-family]] و [[line-height]])، وبعضها لأ (زي [[padding]] و [[border]] و [[background]]).`,
          example: R`@layer base, components;
@layer base {
  a { color: blue; }
}
@layer components {
  .link { color: green; }
}
a { color: red; }
body { color: black; font-family: system-ui; }
.card { border: inherit; }`,
          try: R`حط الكود ده في صفحة فيها [[<a class="link">]] وشوف لونه أحمر. امسح سطر [[a { color: red; }]] يبقى أخضر. وبعدين في DevTools › Elements › Computed دوّر على color واضغط على السهم يوديك للقاعدة اللي كسبت.`,
          flag: "script",
          deep: {
            why: "الـ CSS اسمه Cascading Style Sheets، والـ cascade هو قلبه. أي تنسيق فيه أكتر من مصدر (ملفك، ومكتبة، و Tailwind، والمتصفح نفسه) هيبقى فيه تعارض، ولازم قاعدة واضحة تحسمه.",
            how: R`الترتيب الكامل من الأقوى: 1) الـ origin والـ importance: [[!important]] بتاعة المستخدم والمتصفح، وبعدين [[!important]] بتاعتك، وبعدين العادي بتاعك، وبعدين تنسيق المتصفح الافتراضي. 2) الـ inline style. 3) الـ layers: في الكلام العادي اللي برا أي layer أقوى، وبين الـ layers اللي اتعلنت آخر أقوى (وفي [[!important]] الترتيب بيتعكس). 4) الـ specificity. 5) الترتيب في الكود.

ودا مهم جدًا مع Tailwind v4: هو بيحط كل حاجة في layers حقيقية ([[theme]] و [[base]] و [[components]] و [[utilities]]). فأي CSS تكتبه في globals.css برا layer بيغلب كل الـ utilities، حتى لو الـ specificity بتاعته أقل. عايز قاعدة تتغلب بـ utility؟ حطها في [[@layer base]] أو [[@layer components]].

الوراثة: خصائص الكلام (color و font و line-height و direction و visibility) بتتورث، لأن منطقي إن الكلام جوه كارت ياخد خط الكارت. خصائص الصندوق (margin و padding و border و background و width) مش بتتورث. وعندك كلمات خاصة لأي خاصية: [[inherit]] (خد من الأب)، و [[initial]] (القيمة الافتراضية للخاصية)، و [[unset]] (inherit لو بتتورث و initial لو لأ).`,
            when: "لما تكتب CSS جنب مكتبة (Tailwind أو Bootstrap)، وعايز تتحكم مين يغلب مين من غير !important.",
            mistakes: R`تكتب CSS عادي في globals.css جنب Tailwind v4 وتستغرب إن [[p-4]] مش شغال على العنصر: قاعدتك برا layer فبتكسب. وتفتكر إن [[!important]] حل: بيحل مرة ويعمل مشكلة كل مرة بعدها. وتستنى إن [[padding]] يتورث من الأب.`
          },
          teach: R`## الفكرة في سطرين

3 قواعد بيلوّنوا اللينك بـ 3 ألوان، والـ cascade هو اللي بيقرر مين يكسب. والفكرة الجديدة هنا الـ layers ([[@layer]]): طبقات بتحدد الأولوية **قبل** ما الـ specificity تتحسب أصلًا. وآخر سطرين عن الوراثة. جرّبت الكود في Chrome (headless) على الصفحة دي، وقريت [[getComputedStyle]]:

~~~text index.html
<a class="link" href="#">لينك</a>
<a href="#">لينك عادي</a>
<section style="border: 3px dashed green; padding: 4px">
  <div class="card">كارت</div>
  <div class="plain">عادي</div>
</section>
~~~

---

## ١. [[@layer base, components;]]

[[@]] في CSS معناها at-rule: أمر للمتصفح مش قاعدة تنسيق. السطر ده بيعلن أسامي الطبقات **وترتيبها**: اللي مكتوبة آخر أقوى. فـ [[components]] أقوى من [[base]].

---

## ٢. القواعد جوه الطبقات

~~~text style.css
@layer base {
  a { color: blue; }
}
@layer components {
  .link { color: green; }
}
~~~

[[@layer base { ... }]] = القواعد اللي جوه القوسين دول تبع طبقة base. لاحظ إن [[a]] وزنه (0,0,1) و [[.link]] وزنه (0,1,0)، بس ده مش هيفرق، الطبقة هي اللي بتحسم.

---

## ٣. قاعدة برا أي طبقة

~~~text style.css
a { color: red; }
~~~

القواعد اللي برا الطبقات أقوى من أي طبقة. والنتايج:

| الكود | [[.link]] | اللينك العادي |
|---|---|---|
| زي ما هو | [[rgb(255, 0, 0)]] أحمر | أحمر |
| من غير [[a { color: red; }]] | [[rgb(0, 128, 0)]] أخضر | [[rgb(0, 0, 255)]] أزرق |
| ومعاه قلبت الترتيب لـ [[@layer components, base;]] | [[rgb(0, 0, 255)]] أزرق | أزرق |
| من غير أي CSS | [[rgb(0, 0, 238)]] | [[rgb(0, 0, 238)]] |

اقرا الجدول:

1. السطر الأول: [[a]] (أضعف selector) غلب [[.link]] لأنه برا الطبقات.
2. التاني: [[.link]] أخضر لأن components بعد base. واللينك العادي أزرق لأن [[.link]] مش بتمسكه.
3. التالت: لما base بقت الأخيرة، [[a]] كسب [[.link]] رغم إن وزنه أقل. ده الدليل إن الطبقة بتتحسب قبل الـ specificity.
4. الرابع: [[rgb(0, 0, 238)]] لون اللينك من تنسيق المتصفح نفسه.

### و [[!important]]؟

جرّبت نفس الـ 3 قواعد بس كلهم [[!important]]: اللون بقى **أزرق** (بتاع base). مع [[!important]] الترتيب بيتعكس: الطبقة الأولى أقوى، والقواعد اللي برا الطبقات أضعف.

---

## ٤. الوراثة: [[body { color: black; font-family: system-ui; }]]

- [[font-family]]: الخط. [[system-ui]] = خط نظام التشغيل.
- لو عنصر ملوش قاعدة لخاصية بتتورث، بياخد قيمة أبوه.

اللي اتقاس على اللينك:

| الخاصية | قيمتها على اللينك | ليه |
|---|---|---|
| [[font-family]] | [[system-ui]] | بتتورث، واللينك ملوش قاعدة font. (من غير CSS كانت [[Times New Roman]]) |
| [[color]] | أحمر مش أسود | الـ color بيتورث، بس اللينك عليه قاعدة مباشرة (منك أو من المتصفح نفسه) والوراثة بتخسر قدام أي قاعدة مباشرة |
| [[padding]] | [[0px]] | مش بيتورث أصلًا |

حتى في حالة «من غير أي CSS» الـ body أسود واللينك فضل [[rgb(0, 0, 238)]]: قاعدة المتصفح للينكات مباشرة على الـ a، فغلبت الوراثة.

---

## ٥. [[.card { border: inherit; }]]

[[border]] مش بيتورث لوحده. [[inherit]] كلمة بتجبر الخاصية تاخد قيمة الأب:

| العنصر | [[border]] |
|---|---|
| [[.card]] | [[3px dashed rgb(0, 128, 0)]] (نفس الـ section) |
| [[.plain]] | [[0px none]] |

[[dashed]] = خط متقطّع.

---

## الخلاصة

الترتيب من الأقوى للأضعف (للقواعد العادية من غير [[!important]]):

| الخطوة | السؤال |
|---|---|
| ١ | inline style؟ |
| ٢ | برا الطبقات ولا جوه؟ (برا أقوى، وبين الطبقات الأخيرة أقوى) |
| ٣ | الـ specificity |
| ٤ | الأخير في الملف |
| ٥ | مفيش ولا قاعدة؟ وراثة من الأب (لو الخاصية بتتورث) |

- Tailwind v4 بيحط الـ utilities في طبقة، فأي CSS برا الطبقات بيغلبها.
- خصائص الكلام بتتورث (color و font)، وخصائص الصندوق لأ (padding و border و background).`,
          lines: [
            "بنعلن ترتيب الـ layers: اللي بعد أقوى. components تغلب base مهما كانت الـ specificity.",
            "بداية layer اسمها base.",
            R`كل اللينكات أزرق، بس جوه أضعف طبقة: أي قاعدة في components أو برا الطبقات هتغلبها.`,
            "قفلة الـ layer.",
            R`بداية طبقة components: أقوى من base عشان اتكتبت بعدها في سطر [[@layer base, components;]]، مش عشان مكانها في الملف.`,
            R`[[.link]] أخضر، وبتغلب اللي في base.`,
            "قفلة.",
            R`قاعدة برا أي layer: بتغلب كل الـ layers، فكل اللينكات هتبقى حمرا حتى [[.link]].`,
            R`[[color]] و [[font-family]] بيتورّثوا: كل اللي جوه body هياخدهم لو ملوش قاعدة.`,
            R`[[border]] مش بيتورّث، بس [[inherit]] بيجبره ياخد قيمة الأب.`
          ],
          sol: R`بالكود زي ما هو: اللينك أحمر. الـ [[a { color: red; }]] برا أي layer، والقواعد اللي برا الـ layers بتكسب أي قاعدة جوه layer مهما كانت الـ specificity، فحتى [[.link]] (كلاس) خسر قدام [[a]] (عنصر).

بعد ما تمسح السطر: أخضر، لأن [[components]] متعرّف بعد [[base]] في أول سطر، فهو الأقوى بين الطبقتين، مش عشان [[.link]] specificity أعلى. (لو قلبت الترتيب لـ [[@layer components, base;]] هيبقى أزرق رغم إن [[a]] أضعف.) في Computed › color السهم بيوديك لـ [[.link]] جوه [[@layer components]]، وتحتها القواعد اللي خسرت.

والـ [[font-family]] اللي على body هتلاقيها في Computed على اللينك كمان لأنها بتتورث، لكن [[border]] مش بيتورث لوحده، عشان كده محتاج [[inherit]] صريح. لو اللينك طلع أزرق من الأول يبقى غالبًا الـ CSS متحطّش خالص وده لون المتصفح الافتراضي للينكات.`
        },
        {
          cmd: "box model",
          ref: [
            { t: "MDN: Introduction to the CSS basic box model", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction" },
            { t: "MDN: box-sizing", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/box-sizing" },
            { t: "MDN: Mastering margin collapsing", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing" },
            { t: "MDN: Universal selectors", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Universal_selectors" },
            { t: "MDN: Selector list", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Selector_list" },
            { t: "MDN: Next-sibling combinator", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Next-sibling_combinator" },
            { t: "MDN Curriculum: CSS fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/" },
            { t: "MDN Curriculum: CSS layout", url: "https://developer.mozilla.org/en-US/curriculum/core/css-layout/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** [[width: 300px; padding: 20px; border: 5px solid; margin: 10px]]. احسب العرض اللي العنصر بياخده على الشاشة (من الحد للحد) والمساحة اللي بيحجزها شامل الـ margin، مرة بـ [[content-box]] ومرة بـ [[border-box]].`, done: R`content-box: الصندوق 350 (300 + 40 + 10) والمحجوز 370، والمحتوى 300. border-box: الصندوق 300 والمحجوز 320 والمحتوى 250. والرسمة في Computed قالت نفس الأرقام.`, sol: R`~~~live 170 170
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الصندوق</title>
<style>
  .box { width: 300px; padding: 20px; border: 5px solid; margin: 10px; }
  .a { box-sizing: content-box; }
  .b { box-sizing: border-box; }
</style>
</head>
<body>
<div class="box a">content-box</div>
<div class="box b">border-box</div>
</body>
</html>
~~~

**الحساب بالأرقام:**

| | content-box | border-box |
|---|---|---|
| المحتوى | 300 | 300 − 40 − 10 = 250 |
| الصندوق من الحد للحد | 300 + 40 + 10 = 350 | 300 |
| المساحة المحجوزة بالـ margin | 350 + 20 = 370 | 300 + 20 = 320 |

**الفكرة:** [[width]] في [[content-box]] معناها عرض المحتوى، فالـ padding والـ border بيزيدوا عليه. وفي [[border-box]] معناها الصندوق كله، فهم بياكلوا من المحتوى.

والـ margin برّه الصندوق في الحالتين، و [[getBoundingClientRect]] مبيحسبهوش.

**الغلطة الشائعة:** تعتبر [[width: 300px]] معناها إن العنصر 300 على الشاشة، فتتفاجئ بـ 350. عشان كده كل reset حديث بيحط [[box-sizing: border-box]].

~~~text الناتج
                       الصندوق    المحتوى    بالـ margin
content-box            350      300      370
border-box             300      250      320
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** عنصرين ورا بعض: الأول [[margin-bottom: 24px]] والتاني [[margin-top: 16px]]. المسافة بينهم كام؟ وبعدين حطهم جوه أب عليه [[display: flex; flex-direction: column]] وقيس تاني.`, done: R`عادي المسافة 24 (الـ margins بيتداخلوا وياخد الأكبر)، وجوه flex بقت 40 (الـ flex مفيهوش margin collapse). ودا سبب إن [[gap]] أريح من الـ margins في الـ layouts.`, sol: R`~~~live 240 240
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>margin</title>
<style>
  .a { margin-bottom: 24px; height: 40px; background: #bfdbfe; }
  .b { margin-top: 16px; height: 40px; background: #bbf7d0; }
  .flex { display: flex; flex-direction: column; }
</style>
</head>
<body>
<section id="n">
  <div class="a"></div>
  <div class="b"></div>
</section>
<section id="f" class="flex">
  <div class="a"></div>
  <div class="b"></div>
</section>
</body>
</html>
~~~

**الإجابة:** في الوضع العادي 24، وجوه flex بقت 40.

في الـ block العادي الـ margins الرأسية اللي بتتقابل بتتداخل، ده اسمه margin collapse، والمسافة بتبقى **أكبر** الاتنين مش مجموعهم. دي كانت فكرة قديمة للنصوص: مسافة بعد العنوان ومسافة قبل الفقرة ميتجمعوش.

جوه flex و grid مفيش collapse، فالاتنين بيتجمعوا.

**ليه** [[gap]] **أريح:** بتحط المسافة في الأب مرة واحدة، فمفيش حساب، ومفيش margin زيادة بعد آخر عنصر.

**الغلطة الشائعة:** تزوّد margin على عنصر ومتلاقيش المسافة زادت، لأن العنصر اللي جنبه margin بتاعه أكبر. وفيه حالات تانية للـ collapse، زي margin أول ابن مع أبوه.

~~~text الناتج
عادي: المسافة = 24px  (الأكبر)
flex: المسافة = 40px  (المجموع)
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** كارت باقة عليه [[width: 100%; padding: 24px; border: 2px solid]] جوه صندوق على موبايل 360، وطالع برّه الشاشة من الشمال وعامل scroll أفقي.`, done: R`قبل: الكارت 364 جوه صندوق 312 (اتقاس في Chrome)، يعني طالع 52px. بعد [[box-sizing: border-box]] الكارت بقى 312 بالظبط ومفيش scroll أفقي.`, sol: R`~~~live 210 210
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الباقة</title>
<style>
  body { margin: 0; font-family: system-ui; }
  .box { padding: 24px; }
  .plan {
    box-sizing: border-box;
    width: 100%;
    padding: 24px;
    border: 2px solid #0f766e;
  }
</style>
</head>
<body>
<main class="box">
  <h1>الباقة</h1>
  <article class="plan">٣ شهور، ١٣٠٠ جنيه</article>
</main>
</body>
</html>
~~~

**السبب:** [[width: 100%]] يعني عرض الصندوق الأب، 312 هنا. ومن غير [[border-box]] الـ padding والـ border بيتزوّدوا فوقها: 312 + 48 + 4 = 364.

ولأن الصفحة RTL، العنصر بيبدأ من اليمين، فالزيادة بتطلع من **الشمال**.

**الحل على الموقع كله:** مش كارت كارت، سطر واحد في الـ reset:

~~~css
*, *::before, *::after { box-sizing: border-box; }
~~~

**الغلطة الشائعة:** تعالجها بـ [[width: calc(100% - 52px)]]. هتشتغل، بس كل ما الـ padding يتغيّر الرقم هيتغيّر.

~~~text الناتج
على 360:
             الأب    الكارت    طالع     overflow الصفحة
قبل          312     364     52px     28px
بعد          312     312     0px      0px
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** شريط مايل بين جزئين في الصفحة: [[width: 106%; transform: rotate(-1.4deg)]]، وعامل scroll أفقي على الموبايل. حد اقترح [[html, body { overflow-x: hidden }]].`, done: R`قبل: [[scrollWidth]] كان 382 على شاشة 360. بعد [[overflow-x: clip]] على الـ section اللي فيه الشريط بس بقى 360، من غير ما تلمس الـ body (عشان الـ sticky يفضل شغال، شوف تمرين «جدول responsive»).`, sol: R`~~~live 180 180
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الشريط</title>
<style>
  body { margin: 0; font-family: system-ui; }
  .band { overflow-x: clip; padding-block: 24px; }
  .strip {
    box-sizing: border-box;
    width: 106%;
    margin-inline-start: -3%;
    padding: 12px;
    background: #0f766e;
    color: #fff;
    text-align: center;
    transform: rotate(-1.4deg);
  }
</style>
</head>
<body>
<main>
  <h1>العروض</h1>
  <section class="band">
    <div class="strip">خصم ٢٠٪ النهارده بس</div>
  </section>
</main>
</body>
</html>
~~~

**ليه مش** [[html, body]]**:** [[overflow-x: hidden]] على الصفحة بيحل الشكل، بس بيكسر أي [[position: sticky]] فيها، زي تمرين «جدول responsive». وهو كمان حل واسع لمشكلة في مكان واحد.

**الحل المحدود:** [[overflow-x: clip]] على الـ section اللي فيه الشريط بس. [[clip]] بيقص من غير ما يعمل منطقة scroll.

و [[padding-block]] عشان الشريط المايل ميتقصّش من فوق وتحت، لأن [[overflow-x: clip]] بيقص أفقي بس، بس لو كتبت [[overflow: clip]] هيقص الاتنين.

و [[margin-inline-start: -3%]] زيادة صغيرة: بتوسّط الشريط، فالـ 6% الزيادة تطلع من الناحيتين بالتساوي.

**الغلطة الشائعة:** تخلي الشريط [[width: 100%]] عشان تتجنب المشكلة. الزوايا المايلة هتبان فاضية في الجناب، وده سبب الـ 106%.

~~~text الناتج
على 360:
scrollWidth قبل (من غير clip): 382
scrollWidth بعد:               360
sticky في نفس الصفحة بيشتغل: top = 0 بعد النزول
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** ٤ كروت حالة لجدول تمارين متخيل (مكتمل، ناقص، تحذير، راحة): فوق كل كارت شريط 4px بلون الحالة بـ [[::before]]، وخلفية الكارت نفس اللون فاتح جدًا، ولما الماوس ييجي عليه [[transform: translateY(-4px)]] وظل أكبر.`, done: R`الشريط جوه الكارت مش زايد عليه (الكارت ارتفاعه ثابت قبل وبعد الشريط، أو محسوب)، والـ hover مش بيحرّك الكروت اللي جنبه (اتأكد إن مكانهم ثابت)، والحالة مكتوبة كلام كمان مش لون بس.`, sol: R`~~~live 250 410
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>جدول التمارين</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; max-width: 760px; margin-inline: auto; }
  .status {
    --c: #15803d;
    --soft: #f0fdf4;
    position: relative;
    overflow: hidden;
    padding: 20px 16px 16px;
    background: var(--soft);
    border-radius: 8px;
    transition: transform .15s, box-shadow .15s;
  }
  .status::before {
    content: "";
    position: absolute;
    inset-block-start: 0;
    inset-inline: 0;
    height: 4px;
    background: var(--c);
  }
  .status:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgb(0 0 0 / .15);
  }
  .status--miss { --c: #b91c1c; --soft: #fef2f2; }
  .status--warn { --c: #a16207; --soft: #fefce8; }
  .status--rest { --c: #1d4ed8; --soft: #eff6ff; }
</style>
</head>
<body>
<main>
<h1>تمارين الأسبوع</h1>
<div class="grid">
  <article class="status"><h2>السبت</h2><p>مكتمل</p></article>
  <article class="status status--miss"><h2>الأحد</h2><p>ناقص</p></article>
  <article class="status status--warn"><h2>الاتنين</h2><p>تحذير</p></article>
  <article class="status status--rest"><h2>التلات</h2><p>راحة</p></article>
</div>
</main>
</body>
</html>
~~~

**اللي يفرق هنا:**

- [[position: absolute]] على الشريط: مش بياخد مكان، فالكارت ارتفاعه مبيتغيّرش.
- [[overflow: hidden]]: عشان الشريط ياخد انحناء الزوايا بتاع الكارت.
- [[--c]] و [[--soft]]: كل modifier بيغيّر متغيرين بس.
- [[transform]]: بيحرّك العنصر في الرسم، من غير ما يغيّر الـ layout، فالجيران مبيتحركوش. لو استخدمت [[margin-top: -4px]] الصف كله هيتهز.

**الغلطة الشائعة:** الشريط بـ [[border-top: 4px solid]]. الحدود بتزوّد ارتفاع الكارت، والزوايا المدورة بتخلي طرفها رفيع.

~~~text الناتج
ارتفاع الكارت بالشريط 144.81px، ومن غير الشريط 144.81px
مكان الكارت اللي جنبه قبل hover x=646 y=85.88، وبعده x=646 y=85.88
الكارت نفسه طلع 4px
أقل تباين لكلام الحالة: 19.2:1
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**قارن وقيس:** لينك عليه [[:hover { border: 4px solid }]] ولينك تاني [[:hover { outline: 4px solid }]]، وبعد كل واحد كلمة. حط الماوس على كل واحد وقيس الكلمة اللي بعده اتحركت كام.`, done: R`مع border الكلمة اتحركت 8px (4 من كل ناحية) فالسطر بيترعش، ومع outline اتحركت صفر لأن الـ outline مش جزء من الـ box model. فالـ focus ring والـ hover اللي بيرسم حدود يبقوا outline أو [[box-shadow]].`, sol: R`~~~live 150 150
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الحدود</title>
<style>
  a { color: #1d4ed8; }
  #a:hover { border: 4px solid; }
  #b:hover { outline: 4px solid; }
  .x { display: inline-block; }
</style>
</head>
<body>
<main>
<h1>الفرق</h1>
<p><a id="a" href="#one">لينك بحدود</a> <span class="x" id="ax">كلمة</span></p>
<p><a id="b" href="#two">لينك بـ outline</a> <span class="x" id="bx">كلمة</span></p>
</main>
</body>
</html>
~~~

**ليه الفرق:** الـ [[border]] جزء من الـ box model، فظهوره بيزوّد العرض 4 من كل ناحية، و الكلمة اللي بعده بتتزق. والـ [[outline]] بيترسم فوق الصفحة، برّه الحسابات خالص، فمحدش بيتحرك.

**لو عايز حدود حقيقية من غير رعشة:** حط [[border: 4px solid transparent]] من الأول، وغيّر اللون بس في الـ hover. أو استخدم [[box-shadow: 0 0 0 4px]].

**الغلطة الشائعة:** حلقة الـ focus بـ [[border]]. كل ما المستخدم يتنقل بـ Tab، الصفحة تتهز.

~~~text الناتج
الكلمة بعد اللينك بـ border: اتحركت 8px
الكلمة بعد اللينك بـ outline: اتحركت 0px
ارتفاع الفقرة قبل وبعد: 18 و 18 (اللينك inline فالحدود الرأسية مبتزقّش)
~~~` },
          ],
          title: "كل عنصر صندوق: المساحة بتتحسب إزاي",
          desc: R`كل عنصر في الصفحة صندوق من 4 طبقات من جوه لبرا: [[content]] (المحتوى)، و [[padding]] (مسافة جوه الحدود)، و [[border]] (الحدود)، و [[margin]] (مسافة برا بينه وبين اللي جنبه).

الافتراضي [[box-sizing: content-box]]: الـ [[width]] للمحتوى بس، والـ padding والـ border بيتزودوا عليه. عشان كده كل مشروع بيبدأ بـ [[box-sizing: border-box]]، فالـ width يبقى العرض الكامل شامل الـ padding والـ border.`,
          example: R`*, *::before, *::after {
  box-sizing: border-box;
}
.card {
  width: 300px;
  padding: 16px;
  border: 1px solid lightgray;
  margin: 0 auto 24px;
}
.stack > * + * {
  margin-top: 16px;
}`,
          try: R`اعمل div بـ [[width: 300px; padding: 20px; border: 5px solid]] وافتح DevTools › Computed: هتلاقي رسمة الصندوق بالأرقام، والعرض 350. ضيف [[box-sizing: border-box]] وشوفه بقى 300 والمحتوى صغر لـ 250.`,
          flag: "script",
          deep: {
            why: "لو مش فاهم الصندوق، كل تصميم هيطلع بكسلات زيادة: عمودين كل واحد 50% ومعاهم padding مش هيقفوا جنب بعض. و border-box بيخلي الحساب زي ما دماغك بتفكر: العرض اللي كتبته هو العرض اللي هتشوفه.",
            how: R`مع [[content-box]]: العرض الظاهر = width + الـ padding يمين وشمال + الـ border يمين وشمال. مع [[border-box]]: العرض الظاهر = width، والمحتوى هو اللي بيصغر. والـ margin برا الحساب في الحالتين.

Margin collapse: الـ margin الرأسي بين عنصرين block فوق بعض مش بيتجمع، الأكبر بس اللي بيفضل. فقرة تحتها 24 واللي بعدها فوقها 16، المسافة 24 مش 40. وكمان الـ margin-top بتاع أول ابن ممكن «يخرج» من الأب لو الأب ملوش padding ولا border. ده مش بيحصل جوه flex أو grid، ولا في الـ margin الأفقي.

[[margin: auto]] الأفقي على عنصر block ليه عرض بيقسّم المساحة الفاضية بالتساوي، فيتوسّط. و [[padding]] بالنسبة المئوية بيتحسب من عرض الأب، حتى الـ padding الرأسي.

Tailwind بيحط [[box-sizing: border-box]] على كل حاجة في الـ Preflight بتاعه، عشان كده مش بتفكر فيه. و [[space-y-4]] في Tailwind نفس فكرة [[.stack]]، و [[gap]] في flex و grid أحسن من الاتنين.`,
            when: "أول سطر في أي CSS بتكتبه من الصفر. وكل ما تلاقي حاجة أعرض من المتوقع أو مسافة غريبة، افتح رسمة الصندوق في DevTools.",
            mistakes: R`تنسى إن الـ margin الرأسي بيعمل collapse فتفضل تزوّده وهو مش بيتغير. تحط [[width: 100%]] مع padding من غير border-box فيظهر scroll أفقي. وتستخدم margin للمسافات بين عناصر flex أو grid بدل [[gap]].`
          },
          teach: R`## الفكرة في سطرين

كل عنصر صندوق من 4 طبقات، والـ CSS ده بيقول 3 حاجات: احسب العرض شامل الحشو والحدود، واعمل كارت عرضه 300 في النص، وحط مسافة 16 بين العناصر اللي جوه [[.stack]]. جرّبته في Chrome (headless) في نافذة عرضها 800 (والـ body من غير margin عشان الأرقام تبقى سهلة) على كارتين و 3 عناصر جوه stack.

---

## ١. الطبقات الأربعة

~~~text الصندوق من برا لجوه
┌──────────── margin ────────────┐
│ ┌────────── border ──────────┐ │
│ │ ┌──────── padding ───────┐ │ │
│ │ │        content         │ │ │
│ │ └────────────────────────┘ │ │
│ └────────────────────────────┘ │
└────────────────────────────────┘
~~~

| الطبقة | معناها | بتاخد لون الخلفية؟ |
|---|---|---|
| content | الكلام أو الأولاد | أيوه |
| padding | مسافة جوه الحدود | أيوه |
| border | الحدود نفسها | لونها هي |
| margin | مسافة برا، بينه وبين اللي جنبه | لأ، شفافة دايمًا |

---

## ٢. [[*, *::before, *::after { box-sizing: border-box; }]]

- [[*]]: كل العناصر. والفاصلة: «و». فالقاعدة على كل عنصر وكل [[::before]] و [[::after]].
- [[box-sizing]]: الـ [[width]] بيقيس إيه بالظبط.

قست الكارت (عرضه 300 و padding 16 و border 1):

| | [[box-sizing]] | العرض على الشاشة | عرض المحتوى |
|---|---|---|---|
| مع السطر ده | [[border-box]] | 300 | 266 |
| من غيره | [[content-box]] (الافتراضي) | 334 | 300 |

- [[content-box]]: الـ 300 للمحتوى بس، والباقي بيتزوّد: 300 + 16×2 + 1×2 = 334.
- [[border-box]]: الـ 300 هي العرض كله، والمحتوى بيصغر: 300 − 32 − 2 = 266.

---

## ٣. الكارت

~~~text style.css
.card {
  width: 300px;
  padding: 16px;
  border: 1px solid lightgray;
  margin: 0 auto 24px;
}
~~~

### [[border: 1px solid lightgray]]

اختصار لـ 3 قيم: التخانة، والشكل ([[solid]] خط متصل)، واللون.

### [[margin: 0 auto 24px]]

3 قيم معناها: فوق، والجنبين، وتحت.

| الجزء | القيمة | اتقاس |
|---|---|---|
| فوق | 0 | الكارت الأول عند y = 0 |
| يمين وشمال | [[auto]] | [[250px]] من كل ناحية |
| تحت | 24px | المسافة بين الكارتين 24 |

[[auto]] في الـ margin الأفقي بيقسم الفاضي بالتساوي: (800 − 300) ÷ 2 = 250، فالكارت بقى في النص. ومن غير border-box الكارت 334، فالـ margin بقى 233 من كل ناحية.

---

## ٤. [[.stack > * + *]]

اقراه من اليمين للشمال:

1. [[*]] الأخيرة: أي عنصر...
2. [[+ *]]: ...قبله على طول أخ (عنصر تاني على نفس المستوى)...
3. [[.stack >]]: ...وهو ابن مباشر لـ stack.

يعني كل الأولاد **ما عدا الأول**. حطيت 3 divs جوه stack:

| | margin-top للأولاد | المسافات بينهم |
|---|---|---|
| مع القاعدة | 0، 16، 16 | 16، 16 |
| من غيرها | 0، 0، 0 | 0، 0 |

الأول مخدش margin، فمفيش مسافة زيادة فوق الـ stack.

---

## ٥. الـ margin الرأسي بيتداخل (margin collapse)

جرّبت عنصرين فوق بعض: الأول [[margin-bottom: 24px]] والتاني [[margin-top: 16px]]:

| المكان | المسافة اللي اتقاست |
|---|---|
| جوه block عادي | 24 (الأكبر بس، مش 40) |
| جوه [[display: flex]] | 40 (اتجمعوا) |

وجرّبت [[<p style="margin-top: 30px">]] أول ابن جوه div ملوش padding ولا border: الـ p طلع لازق في أول الـ div (المسافة 0)، والـ 30 «خرجت» وبقت فوق الـ div نفسه. ده برضه margin collapse.

---

## ٦. التجربة اللي في «جرّب»

[[width: 300px; padding: 20px; border: 5px solid]]:

| [[box-sizing]] | [[offsetWidth]] | المحتوى |
|---|---|---|
| [[content-box]] | 350 | 300 |
| [[border-box]] | 300 | 250 |

[[offsetWidth]] = العرض شامل الـ padding والـ border (من غير الـ margin).

---

## الخلاصة

| | العرض الظاهر |
|---|---|
| [[content-box]] | width + padding × 2 + border × 2 |
| [[border-box]] | width بالظبط |

- الـ margin برا الحساب دايمًا.
- [[margin: 0 auto]] بيوسّط عنصر block ليه عرض.
- الـ margin الرأسي بين عنصرين block بياخد الأكبر، وجوه flex أو grid بيتجمع. وفي flex و grid استخدم [[gap]].`,
          lines: [
            "على كل العناصر وكل before و after.",
            "الـ width والـ height يشملوا الـ padding والـ border.",
            "قفلة.",
            R`قاعدة الكارت: أي عنصر عليه [[class="card"]].`,
            "العرض الكلي 300 بالظبط (بسبب border-box). من غيرها كان هيبقى 334.",
            "مسافة جوه الكارت من الـ 4 نواحي.",
            R`حدود من كل ناحية: سُمكها [[1px]] وشكلها [[solid]] (خط متصل) ولونها رمادي فاتح، وبتتحسب جوه الـ 300 بسبب border-box.`,
            R`فوق صفر، والجنبين [[auto]] (يتوسّط أفقي)، وتحت 24.`,
            "قفلة.",
            "أي عنصر جوه stack وقبله أخ: المسافة بين العناصر بس، مش قبل الأول.",
            "16 بكسل فوق كل عنصر من التاني ورايح.",
            "قفلة."
          ],
          sol: R`في Computed هتلاقي رسمة الصندوق: المحتوى 300 × (ارتفاع السطر)، والـ padding 20 من كل ناحية، والـ border 5، والـ margin 0. العرض اللي بيتشاف على الشاشة ([[offsetWidth]]) = 300 + 20×2 + 5×2 = [[350]].

بعد [[box-sizing: border-box]]: [[offsetWidth]] بقى [[300]]، والمحتوى جوه الرسمة بقى 250 (300 − 40 − 10). يعني الـ width بقت تحسب الـ padding والـ border جواها بدل ما تزودهم.

لو مشفتش فرق، اتأكد إن مفيش reset عندك (زي Tailwind أو الكود اللي في المثال) عامل border-box على كل حاجة أصلًا، فانت كده شايف 300 من الأول. ولو العرض طلع أكبر من 350، يبقى فيه scrollbar أو margin داخل في حسابك؛ الـ margin برا الصندوق ومش بيتحسب في العرض.`
        },
        {
          cmd: "display",
          ref: [
            { t: "MDN: display", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/display" },
            { t: "MDN: <display-legacy>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-legacy" },
            { t: "MDN: <display-outside>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/display-outside" },
            { t: "MDN: opacity", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/opacity" },
            { t: "MDN: pointer-events", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/pointer-events" },
            { t: "MDN: visibility", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/visibility" },
            { t: "MDN: inset()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/inset" },
            { t: "MDN Curriculum: CSS fundamentals", url: "https://developer.mozilla.org/en-US/curriculum/core/css-fundamentals/" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** لينك جوه فقرة عليه [[padding: 10px; margin-top: 20px; margin-bottom: 20px]]. الفقرة هتطول؟ والفقرة اللي تحتها هتنزل؟`, done: R`لأ: ارتفاع الفقرة فضل 18 ومكان الفقرة اللي تحتها فضل زي ما هو، رغم إن Computed بيقول [[margin-top: 20px]]. الـ inline بيتجاهل الـ margin الرأسي، والـ padding بيترسم (خلفية اللينك كبرت) بس مش بيزق السطور فممكن يغطي على السطر اللي فوقه.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>inline</title>
<style>
  a { padding: 10px; margin-top: 20px; margin-bottom: 20px; background: #fde68a; }
</style>
</head>
<body>
<p id="p1">فقرة فيها <a href="#x">لينك</a> عادي.</p>
<p id="p2">الفقرة اللي تحتها.</p>
</body>
</html>
~~~

**الإجابة:** لأ، الفقرة مش هتطول، واللي تحتها مش هتنزل.

عناصر الـ inline بتتحط جوه خط الكلام. ارتفاع السطر بييجي من [[line-height]]، مش من مقاس العنصر. فـ:

- الـ margin الرأسي: محسوب في Computed بس مالوش أي تأثير.
- الـ padding الرأسي: بيترسم، والخلفية بتكبر، بس مبيزقّش حاجة. ولو كبر كفاية بيغطي السطر اللي فوقه.
- الـ padding والـ margin **الأفقيين** بيشتغلوا عادي.

**الحل:** [[display: inline-block]]: العنصر يفضل في السطر، بس يتعامل كصندوق كامل.

**الغلطة الشائعة:** تزوّد margin-top للينك عشان ينزل، وتتحيّر ليه مبيتحركش.

~~~text الناتج
                       ارتفاع الفقرة     مكان الفقرة التانية
inline (الافتراضي)      18             50
من غير padding/margin   18             50
inline-block            78             110

margin-top في Computed: 20px   ومع كده مالوش أثر
ارتفاع خلفية اللينك: 37px
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** شيل سطر [[.modal[hidden] { display: none; }]] من المثال وخلي [[.modal { display: flex; }]]. المودال عليه [[hidden]] ولسه ظاهر!`, done: R`[[getComputedStyle(modal).display]] رجّع [[flex]]: الـ [[hidden]] شغله [[display: none]] من المتصفح نفسه بأضعف وزن، فأي [[display]] منك بيغلبه. رجّعت السطر (أو [[ [hidden] { display: none !important; }]] في الـ reset زي مكتبات كتير) والمودال اختفى.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>المودال</title>
<style>
  .modal { display: flex; position: fixed; inset: 0; background: rgb(0 0 0 / .5); }
  .modal[hidden] { display: none; }
</style>
</head>
<body>
<main><h1>الصفحة</h1></main>
<div class="modal" hidden><p>أهلًا</p></div>
</body>
</html>
~~~

**السبب:** [[hidden]] مش سحر. المتصفح بيترجمه لقاعدة في ملفه الداخلي: [[[hidden] { display: none }]]. وملف المتصفح أضعف مكان في الـ cascade، فأي [[display]] تكتبه انت، حتى class واحدة، بيغلبها.

**الحلين:**

- [[.modal[hidden] { display: none; }]]: وزنها (0,2,0)، أكبر من [[.modal]].
- سطر عام في الـ reset، وده بيغطي كل العناصر:

~~~css
[hidden] { display: none !important; }
~~~

ده من الأماكن القليلة اللي [[!important]] فيها معقولة، لأن [[hidden]] معناه واضح ومفيش سبب تغلبه.

**الغلطة الشائعة:** تعمل [[modal.hidden = true]] من JavaScript، والمودال يفضل ظاهر، فتفتكر إن فيه باج في الكود. افتح Computed وشوف الـ [[display]].

~~~text الناتج
من غير السطر: display = flex   (ظاهر رغم hidden)
مع .modal[hidden]: display = none
بديل reset [hidden]: display = none
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صندوق عرضه 300px جواه ٣ [[span]] عليهم [[display: inline-block; width: 100px]] ومكتوبين في الـ HTML بمسافة بينهم. هيقفوا جنب بعض في سطر واحد؟`, done: R`لأ: التالت نزل سطر جديد (اتقاس: أول اتنين top واحد والتالت تحتهم)، لأن المسافات اللي بين الـ spans في الـ HTML بقت مسافات كلام حقيقية جنب الـ inline-block فالمجموع زاد عن 300. وده من أسباب إن الـ layouts بقت flex و grid.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الصف</title>
<style>
  .row { width: 300px; background: #f4f4f5; }
  .row span { display: inline-block; width: 100px; background: #bfdbfe; }
</style>
</head>
<body>
<div class="row" id="a">
  <span>١</span>
  <span>٢</span>
  <span>٣</span>
</div>
</body>
</html>
~~~

**الإجابة:** لأ، التالت هينزل. السطر الجديد والمسافات بين الـ spans في الـ HTML بقت مسافة كلام واحدة. والـ inline-block بيقف في السطر زي الحروف، فالمسافة بتتحسب. والمجموع: 100 + مسافة + 100 + مسافة + 100، وده أكبر من 300.

**الحلول القديمة** كانت [[font-size: 0]] على الأب، أو تلزق الـ tags. كلها ترقيعات.

**الحل الحديث:**

~~~css
.row { display: flex; }
.row span { width: 100px; }
~~~

**الغلطة الشائعة:** تعمل [[width: 33%]] فوق بعض وتتفاجئ بنفس المشكلة. وعرض المسافة نفسه بيعتمد على الخط، فالرقم هيتغيّر من صفحة للتانية.

~~~text الناتج
inline-block:
top للتلاتة: 8 , 8 , 26   التالت نزل سطر
عرض المسافة: 4px

flex:
top للتلاتة: 8 , 8 , 8   في سطر واحد
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** شريط خطوات طلب (١ اتطلب، ٢ بيتحضّر، ٣ في الطريق، ٤ وصل): كل خطوة دايرة 32px فيها الرقم ([[display: inline-grid; place-items: center]])، وبينهم خط 40×2px [[inline-block]]، والخطوات اللي خلصت لونها مختلف.`, done: R`الدواير والخطوط على نفس الخط بالظبط (الـ top واحد أو [[vertical-align: middle]])، والرقم في نص الدايرة، والشريط كله في سطر واحد على 360px (لو مش كفاية: الخطوط تقصر)، والخطوة الحالية عليها [[aria-current="step"]].`, sol: R`~~~live 140 140
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>متابعة الطلب</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  ol { list-style: none; padding: 0; margin: 0; white-space: nowrap; text-align: center; }
  li { display: inline; }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .step {
    display: inline-grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #e4e4e7;
    color: #18181b;
    vertical-align: middle;
    font-weight: 700;
  }
  .line {
    display: inline-block;
    width: clamp(12px, 8vw, 40px);
    height: 2px;
    background: #d4d4d8;
    vertical-align: middle;
  }
  .done .step { background: #0f766e; color: #fff; }
  .done .line { background: #0f766e; }
  [aria-current="step"] .step { outline: 3px solid #0f766e; outline-offset: 2px; }
</style>
</head>
<body>
<main>
<h1>طلبك</h1>
<ol aria-label="حالة الطلب">
  <li class="done"><span class="step">١</span><span class="sr">اتطلب</span><span class="line"></span></li>
  <li class="done"><span class="step">٢</span><span class="sr">بيتحضّر</span><span class="line"></span></li>
  <li aria-current="step"><span class="step">٣</span><span class="sr">في الطريق</span><span class="line"></span></li>
  <li><span class="step">٤</span><span class="sr">وصل</span></li>
</ol>
</main>
</body>
</html>
~~~

**اللي بيخلّيه يقف على خط واحد:**

- [[display: inline-grid]]: الدايرة بتقف في السطر، وجواها grid يوسّط الرقم.
- [[vertical-align: middle]] على الاتنين: بدونها الخط 2px يقف على خط الكلام تحت، مش في نص الدايرة.
- [[clamp(12px, 8vw, 40px)]]: على الموبايل الخطوط بتقصر، والشريط يفضل في سطر واحد.
- [[white-space: nowrap]]: ممنوع النزول سطر.
- [[aria-current="step"]]: قارئ الشاشة يعرف الخطوة الحالية، وبرضه بنستخدمها في الـ CSS.
- [[.sr]]: اسم الخطوة نص حقيقي مخفي بالشكل بس، فقارئ الشاشة يقراه.

**الغلطة الشائعة:** تعتمد على اللون بس في «الخطوات اللي خلصت». الحلقة حوالين الحالية والأرقام نفسها بيخلوا المعنى واضح من غير لون.

~~~text الناتج
مركز الدواير y: 102
مركز الخطوط y: 102
مركز الرقم في الدايرة الأولى: دايرة (278, 102) ورقم (278, 102)
عرض الشريط على 360: 228px من 328px  وفي سطر واحد: true
عرض الخط على 360: 28.8px  وعلى 1280: 40px
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من MDN اعرف [[display: contents]] و [[display: flow-root]]. جرّب [[flow-root]] على أب فيه ابن عليه [[margin-top: 30px]].`, done: R`من غير flow-root الـ margin بتاع الابن طلع برّه الأب (الأب نزل 30 كله)، ومعاه الـ margin بقى جوه الأب. وعرفت إن [[contents]] بيشيل صندوق العنصر نفسه وبيسيب أولاده، وإنه زمان كان بيضيّع الـ role بتاع العنصر في بعض المتصفحات.`, sol: R`~~~live 160 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>flow-root</title>
<style>
  body { margin: 0; }
  .parent { background: #bfdbfe; }
  .child { margin-top: 30px; background: #fde68a; height: 40px; }
  .fix { display: flow-root; }
  .list { display: flex; gap: 8px; }
  .group { display: contents; }
</style>
</head>
<body>
<div class="parent" id="a"><div class="child"></div></div>
<div class="parent fix" id="b"><div class="child"></div></div>
<div class="list"><div class="group"><span id="s1">١</span><span id="s2">٢</span></div></div>
</body>
</html>
~~~

**[[flow-root]]:** بيعمل block formatting context، يعني عالم مقفول: الـ margin بتاع الابن ميخرجش من الأب، والـ float مبيطلعش برّه. من غيره، الـ margin العلوي للابن بيتداخل مع أبوه، والأب كله بينزل 30 بدل ما الابن ينزل جواه.

**[[contents]]:** العنصر نفسه بيختفي من الـ layout، وأولاده بيبقوا كأنهم أولاد جدهم. فـ [[.group]] مبقاش ليه صندوق، و [[١]] و [[٢]] بقوا flex items في [[.list]] مباشرة. والـ [[gap]] بيشتغل بينهم.

**الفخ التاريخي:** [[display: contents]] كان بيضيّع الـ role بتاع العنصر في بعض المتصفحات، زي [[button]] أو [[table]]. متستخدمهوش على عناصر ليها معنى من غير ما تختبر. الجزء ده من MDN.

**الغلطة الشائعة:** تحط [[padding-top: 1px]] أو [[overflow: hidden]] على الأب عشان توقف الـ collapse. [[flow-root]] معمول لكده، ومن غير آثار جانبية.

~~~text الناتج
من غير flow-root:
top الأب = 30   ارتفاعه = 40   (الـ margin طلع برّه، فالأب نزل كله)

بـ flow-root:
top الأب = 0   ارتفاعه = 70   (الـ margin بقى جوه)

display: contents: المسافة بين ١ و ٢ = 8px   (الـ gap شغال عليهم)
~~~` },
          ],
          title: "بلوك ولا جوه السطر؟ وإخفاء العناصر",
          desc: R`[[block]] بياخد سطر كامل وتقدر تحدد عرضه وطوله ([[div]] و [[p]] و [[h1]]). [[inline]] بيمشي جوه السطر مع الكلام وبيتجاهل [[width]] و [[height]] والـ margin الرأسي ([[span]] و [[a]] و [[strong]]). [[inline-block]] في النص: جوه السطر بس بيقبل مقاسات.

و [[display: none]] بيشيل العنصر خالص من الصفحة، و [[visibility: hidden]] بيخفيه ومكانه يفضل فاضي، و [[opacity: 0]] بيخفيه وهو لسه بيتضغط.`,
          example: R`.badge { display: inline-block; padding: 2px 8px; }
.menu a { display: block; }
.modal[hidden] { display: none; }
.ghost { visibility: hidden; }
.fade { opacity: 0; pointer-events: none; }
.sr-only {
  position: absolute; width: 1px; height: 1px;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap;
}`,
          try: R`اعمل 3 [[<span>]] وادّيهم width و height: مش هيتأثروا. غيّر لـ [[inline-block]] وبعدين [[block]] وشوف الفرق. وجرّب none و visibility و opacity على زرار، وحاول توصله بـ Tab في كل حالة.`,
          flag: "script",
          deep: {
            why: R`نص مشاكل التنسيق للمبتدئ من هنا: «ليه الـ width مش شغال على الـ span؟» و «ليه اللينك مش واخد السطر؟». وكمان الإخفاء: فيه فرق كبير بين إنك تخفي حاجة عن العين بس، أو عن الكل، أو تسيبها بتتضغط وهي مش باينة.`,
            how: R`[[display]] ليه وشّين: برّاني بيحدد العنصر نفسه بيتصرف إزاي مع اللي جنبه (block أو inline)، وجوّاني بيحدد أولاده بيترصّوا إزاي (عادي، أو flex، أو grid). [[display: flex]] = block من برا و flex من جوه، و [[inline-flex]] = inline من برا و flex من جوه.

العناصر الـ inline بتتحط على سطر كلام، وارتفاعها من [[line-height]] والخط، مش من [[height]]. عشان كده الـ padding الرأسي على [[<a>]] بيترسم بس مش بيزق السطور اللي فوق وتحت. و [[<img>]] أصلًا inline، ودا سبب المسافة الصغيرة الغريبة تحت الصور (مكان ديل حروف زي g و y). الحل [[display: block]] للصورة، و Preflight بتاع Tailwind بيعملها لوحده.

الإخفاء: [[display: none]] بيشيله من الـ layout ومن شجرة الـ accessibility. [[visibility: hidden]] بيسيب المكان ويشيله من الـ accessibility. [[opacity: 0]] بيسيبه في كل حاجة: مكانه، وبيتضغط، وبياخد focus، وقارئ الشاشة بيقراه. و [[.sr-only]] (موجودة في Tailwind بنفس الاسم) العكس: مخفي عن العين ومقروء لقارئ الشاشة، مثالية لـ label حقل بحث أو اسم زرار أيقونة.`,
            when: R`[[hidden]] أو display none للحاجات المقفولة (مودال، منيو). visibility لو عايز المكان يفضل ثابت. opacity للحركة (بتتعمل لها transition، و display لأ). و sr-only للكلام اللي لازم يتقري ومش لازم يظهر.`,
            mistakes: R`تخفي منيو بـ [[opacity: 0]] بس، فاللينكات اللي جواها لسه بتاخد focus بـ Tab وبتتضغط وهي مش باينة. مسافة تحت الصورة ومش عارف منين (هي inline). وتحط width على span وتستغرب.`
          },
          teach: R`## الفكرة في سطرين

[[display]] بيقول العنصر بيقف لوحده في سطر ولا جوه السطر مع الكلام، والسطور الباقية 4 طرق مختلفة لإخفاء حاجة. جرّبت كل سطر في Chrome (headless): قست المقاسات بـ [[getBoundingClientRect()]]، ودوست Tab و Enter، وطلّعت شجرة الـ accessibility.

---

## ١. block و inline و inline-block

حطيت 3 [[<span>]] عليهم [[width: 100px; height: 50px]] وغيّرت الـ display:

| [[display]] | مقاس كل span | مكانهم |
|---|---|---|
| [[inline]] (الافتراضي للـ span) | على قد الحرف: عرض 3 لـ 11، وارتفاع 17 | جنب بعض |
| [[inline-block]] | 100 × 50 | جنب بعض، وبين كل واحد والتاني 4px |
| [[block]] | 100 × 50 | تحت بعض: y = 0 ثم 50 ثم 100 |

- [[inline]] تجاهل الـ width والـ height خالص، وارتفاعه جه من الخط.
- [[inline-block]] قبل المقاسات وفضل في السطر. والـ 4px دي مش margin: دي المسافة (الـ Enter بين الـ tags في الـ HTML) اللي بتتعرض كمسافة كلام.
- [[block]] قبل المقاسات وكل واحد خد سطر.

---

## ٢. السطور الأولى في المثال

| السطر | اتقاس |
|---|---|
| [[.badge { display: inline-block; padding: 2px 8px; }]] | الشارة جوه الفقرة في نفس السطر، و 39 × 22 بالـ padding |
| [[.menu a { display: block; }]] | اللينك عرضه 784 (السطر كله)، فالضغط شغال على العرض كله مش على الكلمة بس |

و [[padding: 2px 8px]] قيمتين: فوق وتحت 2، والجنبين 8.

---

## ٣. 4 طرق إخفاء

حطيت 5 أزرار: «قبل»، وبعده واحد بكل طريقة، وبعدهم «بعد».

### [[.modal[hidden] { display: none; }]]

[[.modal[hidden]]]: عنصر عليه class [[modal]] **و** عليه attribute [[hidden]]. و [[display: none]] بيشيله من الصفحة خالص: المقاس اتقاس 0 × 0.

### [[.ghost { visibility: hidden; }]]

مستخبي بس مكانه محجوز: اتقاس 62 × 21 في مكانه.

### [[.fade { opacity: 0; pointer-events: none; }]]

[[opacity]] الشفافية من 0 (مش باين) لـ 1. و [[pointer-events: none]] يعني الماوس بيعدّي من خلاله. اتقاس 58 × 21 في مكانه، ولما ضغطت بالماوس على مكانه الضغطة راحت للي وراه.

### اللي حصل بالكيبورد وقارئ الشاشة

~~~text Tab من زرار «قبل»
قبل  →  opacity  →  بعد
~~~

| الطريقة | مكانه | Tab بيوصله | في شجرة الـ accessibility | الماوس |
|---|---|---|---|---|
| [[display: none]] | لأ | لأ | لأ | لأ |
| [[visibility: hidden]] | أيوه | لأ | لأ | لأ |
| [[opacity: 0]] + [[pointer-events: none]] | أيوه | **أيوه** | **أيوه** ([[button "opacity"]]) | لأ |

والأخطر: وقفت على زرار الـ opacity (مش باين) ودوست Enter، والـ [[onclick]] بتاعه اشتغل. [[pointer-events]] بيمنع الماوس بس، مش الكيبورد.

---

## ٤. [[.sr-only]]: مخفي عن العين بس

~~~text style.css
.sr-only {
  position: absolute; width: 1px; height: 1px;
  overflow: hidden; clip-path: inset(50%); white-space: nowrap;
}
~~~

[[sr]] اختصار screen reader. كل سطر:

| الخاصية | بتعمل إيه |
|---|---|
| [[position: absolute]] | تطلّعه من ترتيب الصفحة فميزقّش حاجة |
| [[width: 1px; height: 1px]] | يصغر لبكسل (مش 0، عشان بعض قارئات الشاشة بتتجاهل الصفر) |
| [[overflow: hidden]] | أي حاجة أكبر من البكسل متتعرضش |
| [[clip-path: inset(50%)]] | يقص من كل ناحية 50%، فمفيش ولا بكسل باين |
| [[white-space: nowrap]] | الكلام ميتكسرش لسطور (قارئ الشاشة كان ممكن يقرا الكلمات لازقة) |

جرّبته على زرار فيه أيقونة SVG بس و [[<span class="sr-only">بحث</span>]]: الـ span اتقاس 1 × 1، والزرار في شجرة الـ accessibility اسمه [[button "بحث"]].

---

## ٥. المسافة اللي تحت الصورة

[[<img>]] أصلًا inline، فبيقف على خط الكلام، وتحته مكان لديل الحروف (زي g و y). صورة 100 × 100 جوه div:

| | ارتفاع الـ div |
|---|---|
| الصورة inline (الافتراضي) | 104 |
| [[img { display: block; }]] | 100 |

---

## الخلاصة

| | سطر لوحده | بيقبل width و height |
|---|---|---|
| [[block]] | أيوه | أيوه |
| [[inline]] | لأ | لأ |
| [[inline-block]] | لأ | أيوه |

| الإخفاء | المكان | الكيبورد وقارئ الشاشة |
|---|---|---|
| [[display: none]] / [[hidden]] | بيتشال | مش شايفينه |
| [[visibility: hidden]] | محجوز | مش شايفينه |
| [[opacity: 0]] | محجوز | **لسه شايفينه** |
| [[.sr-only]] | بكسل | شايفينه، والعين لأ |`,
          lines: [
            "شارة جوه السطر، بس الـ padding بتاعها بيحجز مكان.",
            "لينكات المنيو تاخد السطر كله، فالضغط يشتغل على العرض كله.",
            R`العنصر اللي عليه [[hidden]]: شيله خالص، مش بياخد مكان ولا بيتقري.`,
            "مستخبي بس مكانه محجوز، ومش بيتضغط ولا بيتقري.",
            R`شفاف: مكانه محجوز وهيفضل بيتضغط، عشان كده [[pointer-events: none]] معاه.`,
            "كلاس لإخفاء حاجة عن العين بس، وقارئ الشاشة لسه بيقراها.",
            "بيطلّعه من الترتيب العادي ويصغّره لبكسل.",
            "بيقصّ أي حاجة ظاهرة وميكسرش السطر.",
            "قفلة."
          ],
          sol: R`الـ [[<span>]] العادي ([[inline]]): الـ width و الـ height ملهمش أي تأثير، والصندوق على قد الكلام بس. [[inline-block]]: بياخدوا 100×50 وبيفضلوا جنب بعض في نفس السطر (وهتلاقي فراغ صغير بينهم حوالي 4px سببه الـ enter أو المسافة اللي بينهم في الـ HTML). [[block]]: نفس المقاس بس كل واحد في سطر لوحده تحت اللي قبله.

مع Tab على الزرار: [[display: none]] و [[visibility: hidden]] الـ focus بيعدّي من فوقهم للعنصر اللي بعدهم، لأنهم مش موجودين بالنسبة للكيبورد وقارئ الشاشة. أما [[opacity: 0]] مع [[pointer-events: none]]: الـ focus بيقف على زرار مش باين، ولو دوست Enter هيشتغل. الـ [[pointer-events]] بيمنع الماوس بس.

دي أخطر نتيجة في التجربة: مودال أو منيو مخفي بـ opacity بيفضل ياخد Tab ويتقري لقارئ الشاشة. لو عايز تخفيه بحركة fade، ضيف [[visibility: hidden]] أو [[inert]] بعد ما الحركة تخلص.`
        },
        {
          cmd: "BEM و CSS Modules",
          ref: [
            { t: "BEM: Methodology", url: "https://en.bem.info/methodology/" },
            { t: "CSS Modules (GitHub)", url: "https://github.com/css-modules/css-modules" },
            { t: "MDN: @scope", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@scope" },
          ],
          title: "تنظيم الـ CSS: أسماء classes مبتتخانقش (BEM و CSS Modules و @scope)",
          desc: R`كل الـ CSS في الصفحة عالمي: أي [[.title]] في أي ملف بيطبّق على أي عنصر عليه [[class="title"]] في الموقع كله. فلما ملف الهيدر وملف الكارت الاتنين فيهم [[.title]]، اللي اتحمّل آخر بيكسب والتاني بيبوظ. ده سبب أغلب «قاعدتي مش شغالة» و [[!important]] اللي بيتكتب في كل حتة.

فيه ٣ حلول بيستخدمهم الشغل الحقيقي:
• **BEM** (Block, Element, Modifier): اتفاق على الأسماء بس. الكارت [[.card]]، وأي حتة جواه [[.card__title]]، وأي نسخة مختلفة منه [[.card--featured]]. الأسماء مستحيل تتكرر، وكل selector وزنه class واحدة.
• **CSS Modules**: ملف اسمه [[card.module.css]] بتكتب فيه [[.title]] عادي، والأداة (Vite أو Next.js) بتغيّر الاسم لاسم فريد زي [[_title_1wc96_1]]، وانت بتستخدمه من JavaScript بـ [[styles.title]].
• **[[@scope]]**: من المتصفح نفسه، بيحدد إن القواعد دي جوه [[.card]] بس.

وتقدر تجمعهم مع [[@layer]] من درس «cascade» عشان ترتّب الملفات نفسها: reset، وبعدين components، وبعدين utilities.`,
          example: R`<article class="card card--featured">
  <h3 class="card__title">باقة سنوية</h3>
  <p class="card__price">3,600 ج</p>
  <a class="card__cta" href="/join">اشترك</a>
</article>
// card.css (BEM: block__element--modifier)
.card { padding: 16px; border: 1px solid #ddd; border-radius: 12px; }
.card__title { font-size: 1.25rem; margin: 0; }
.card__price { font-weight: 700; }
.card--featured { border-color: #2563eb; }
.card--featured .card__cta { background: #2563eb; color: white; }
// card.module.css (CSS Modules: Vite و Next.js بيدعموها من غير إعداد)
.title { font-size: 1.25rem; color: #2563eb; }
// main.js
import styles from './card.module.css';
document.querySelector('#plan-title').className = styles.title;`,
          try: R`اعمل صفحة فيها [[<h1 class="title">]] في الهيدر، وملفين CSS: [[header.css]] فيه [[.title { font-size: 2rem; }]] و [[card.css]] فيه [[.title { font-size: 1.25rem; }]]، واربط الاتنين بالترتيب ده. قيس حجم الـ h1 من Computed. بعدين سمّي قاعدة الكارت [[.card__title]] بالـ BEM وقيس تاني. ولو معاك Vite: سمّي ملف الكارت [[card.module.css]] واستورده في [[main.js]]، واطبع [[styles]] في الـ Console.`,
          flag: "script",
          deep: {
            why: R`الموقع الصغير بملف CSS واحد بيمشي. أول ما الملفات تبقى ١٠ والصفحات ٢٠ واتنين بيكتبوا CSS، الأسماء بتتكرر من غير ما حد ياخد باله: [[.card]] في صفحة المنتجات و [[.card]] في صفحة المدونة، و [[.title]] في كل حتة. والحل اللي الناس بتلجأ له ([[!important]] أو selector أطول) بيعمل حرب: القاعدة الجاية لازم تبقى أقوى من اللي قبلها. التنظيم بيمنع الحرب من الأول.`,
            how: R`**BEM** مالوش أي سحر: المتصفح شايف classes عادية. الفايدة إن كل selector بقى class واحدة، فالـ specificity كلها (0,1,0) والترتيب في الملف بس هو اللي بيفرق، ومفيش اسم بيتكرر لأن اسم الـ block جزء من كل اسم. الاستثنا الوحيد المقبول [[.card--featured .card__cta]] (0,2,0): modifier على الـ block بيغيّر element جواه.

**CSS Modules**: وقت الـ build، Vite بيقرا أي ملف اسمه [[*.module.css]]، ويغيّر كل class فيه لاسم فريد (في Vite 8.3 [[.title]] بقت [[._title_1wc96_1]] في ملف الـ CSS النهائي)، ويرجّع لـ JavaScript object فيه الاسم القديم والجديد: [[{"title":"_title_1wc96_1"}]]. فـ [[.title]] بتاع الهيدر (ملف عادي) فضل [[.title]] ومحدش لمسه، والاتنين عايشين في نفس الصفحة.

**[[@scope (.promo) to (.promo__content)]]**: المتصفح بيطبّق القواعد على العناصر اللي جوه [[.promo]] بس، ويقف عند [[.promo__content]] (حدود من تحت). اتجرّب في Chrome 156: صورة جوه promo بقت مدورة، وصورة جوه promo__content فضلت زي ما هي. Chrome بيدعمه من 118؛ شوف درس «Baseline و @supports» قبل ما تعتمد عليه في كل المتصفحات.`,
            when: R`موقع HTML و CSS عادي (landing page، أو موقع شركة): BEM أو prefix لكل صفحة ([[.pricing-]] و [[.blog-]]). مشروع React أو Vue بـ Vite أو Next.js: CSS Modules لكل component، أو Tailwind (وحدة Tailwind قدام) اللي بيحل نفس المشكلة بطريقة تانية. و [[@scope]] لما تحط CSS لحتة جوه صفحة مش بتاعتك (widget جوه موقع حد تاني) أو عايز تحدد «لحد هنا».`,
            mistakes: R`تكتب الـ modifier لوحده: [[<article class="card--featured">]] من غير [[card]]، فالكارت بيخسر كل تنسيقه الأساسي (اتقاس: الـ padding بقى 0 والحدود اختفت). أو تعمل element جوه element: [[.card__title__icon]] (الصح [[.card__icon]]، الـ BEM مسطّح). أو تكتب اسم غلط في CSS Modules: [[styles.titel]] بترجّع [[undefined]] والـ class بيبقى حرفيًا [[class="undefined"]] من غير أي error. أو تسمّي الملف [[card.css]] وتستغرب إن الأسماء متغيّرتش (لازم [[.module.css]]). أو تخلط BEM مع selectors زي [[.card h3]]، فترجع الأسماء تتخانق تاني.`
          },
          teach: R`## الفكرة في سطرين

الـ CSS مفيهوش «ملف خاص»: كل class بتشتغل على الصفحة كلها. فلازم يا إما أسماء مستحيل تتكرر (BEM)، يا إما أداة تغيّر الأسماء لوحدها (CSS Modules)، يا إما حدود من المتصفح ([[@scope]]). الأرقام هنا من Chrome 156 و Vite 8.3.5.

---

## ١. المشكلة بالأرقام

صفحة فيها هيدر بـ [[<h1 class="title">]] وكارت، وملفين اتربطوا بالترتيب ده:

~~~css الملفين
/* header.css */ .title { font-size: 2rem; }
/* card.css */   .title { font-size: 1.25rem; }
~~~

الـ h1 بتاع الهيدر طلع [[20px]] بدل [[32px]]: الاتنين نفس الوزن (0,1,0)، فاللي اتكتب آخر كسب (درس «cascade»). صاحب ملف الكارت مكانش يعرف إن فيه [[.title]] تانية أصلًا.

---

## ٢. BEM: اسم الـ block في كل اسم

~~~text شكل الاسم
card            ← block: الحاجة اللي لوحدها ليها معنى
card__title     ← element: حتة جوه الـ block (شرطتين تحت)
card--featured  ← modifier: نسخة مختلفة من الـ block (شرطتين)
~~~

### الـ HTML

- [[class="card card--featured"]]: الـ block **والـ** modifier مع بعض. الـ modifier بيزوّد على الأساسي مش بيحل محله.
- [[card__title]] و [[card__price]] و [[card__cta]]: كل حتة جوه الكارت ليها اسم بيبدأ بـ [[card__]]. ومفيش [[card__title__text]]: لو فيه حتة جوه العنوان تبقى [[card__text]] على طول.

### الـ CSS

| القاعدة | الوزن | ليه |
|---|---|---|
| [[.card]] | (0,1,0) | الشكل الأساسي لأي كارت |
| [[.card__title]] | (0,1,0) | العنوان بس، ومستحيل يلمس [[.title]] بتاع الهيدر |
| [[.card--featured]] | (0,1,0) | لون الحدود بس اتغيّر، والباقي من [[.card]] |
| [[.card--featured .card__cta]] | (0,2,0) | الـ modifier بيغيّر element جواه: الزرار بقى أزرق في الكارت المميز بس |

اتقاس: الكارت المميز حدوده [[rgb(37, 99, 235)]] و padding بتاعه 16px، والزرار خلفيته نفس الأزرق.

### الفخ: الـ modifier لوحده

[[<article class="card--featured">]] من غير [[card]]: الـ padding طلع [[0px]] والحدود [[none 0px]]. الـ modifier مكتوب فيه لون الحدود بس، والحدود نفسها في [[.card]] اللي مش موجودة.

---

## ٣. CSS Modules: الأداة بتغيّر الأسماء

~~~css card.module.css
.title { font-size: 1.25rem; color: #2563eb; }
~~~

~~~js main.js
import styles from './card.module.css';
document.querySelector('#plan-title').className = styles.title;
~~~

- [[.module.css]] في آخر الاسم هي اللي بتقول لـ Vite «غيّر الأسماء في الملف ده». ملف [[header.css]] العادي محدش بيلمسه.
- [[import styles]]: [[styles]] object، و [[console.log]] طبعه [[{"title":"_title_1wc96_1"}]].
- [[styles.title]]: الاسم الجديد. الـ h3 بقى [[class="_title_1wc96_1"]] وحجمه 20px، والـ h1 بتاع الهيدر فضل 32px.

ده ملف الـ CSS اللي [[vite build]] طلّعه (الاتنين مع بعض):

~~~css dist/assets/index.css
.title{font-size:2rem}._title_1wc96_1{color:#2563eb;font-size:1.25rem}
~~~

### الفخ: اسم غلط

[[bad.className = styles.titel]] (حرفين متبدلين): مفيش error في الـ build ولا في الـ Console، والعنصر بقى [[class="undefined"]]. لو شغال TypeScript بيقولك، من غيره لازم تبص بعينك.

وفي React بتكتبها [[className={styles.title}]]، وفي Next.js نفس الفكرة بالظبط.

---

## ٤. [[@scope]]: حدود من المتصفح

~~~css @scope
@scope (.promo) to (.promo__content) {
  img { border-radius: 50%; }
}
~~~

صورة جوه [[.promo]] طلعت [[50%]]، وصورة جوه [[.promo__content]] (اللي جوه promo) طلعت [[0px]]. يعني القاعدة شغالة من [[.promo]] لحد ما توصل لـ [[.promo__content]] وتقف.

---

## ٥. تختار إيه؟

| المشروع | الأنسب |
|---|---|
| موقع HTML و CSS من غير build | BEM، أو prefix لكل صفحة زي [[.pricing-card]] |
| React أو Vue أو Next.js | CSS Modules لكل component، أو Tailwind (وحدة قدام) |
| CSS لحتة جوه صفحة حد تاني | [[@scope]]، أو prefix طويل مستحيل يتكرر |
| ترتيب الملفات نفسها | [[@layer reset, components, utilities;]] فوق أي طريقة منهم |

---

## الخلاصة

- كل class عالمية، والتكرار بيبوّظ صفحات تانية من غير ما تحس.
- BEM: [[block__element--modifier]]، وزن واحد لكل حاجة، والـ modifier دايمًا مع الـ block.
- CSS Modules: [[*.module.css]] و [[styles.name]]، والاسم الغلط بيبقى [[undefined]] ساكت.
- [[@scope]] بيحدد مكان القواعد من المتصفح نفسه.`,
          lines: [
            R`الـ block: [[card]] الكارت الأساسي، و [[card--featured]] modifier بيقول «النسخة المميزة». الاتنين لازم مع بعض.`,
            R`element جوه الـ block: [[card__title]] (شرطتين تحت) يعني «العنوان بتاع الكارت»، فمستحيل يتخانق مع [[.title]] تانية.`,
            R`element تاني: السعر. كل حتة جوه الكارت اسمها بيبدأ بـ [[card__]].`,
            R`element تالت: زرار «اشترك» (لينك لأنه بيودّي صفحة تانية)، واسمه [[card__cta]] (CTA = call to action).`,
            R`نهاية الـ block: كل اللي جواه اسمه بيبدأ بـ [[card__]]، وأي كارت تاني في الصفحة بنفس الأسامي مش هيتأثر غير بالـ modifier بتاعه.`,
            R`الشكل الأساسي لأي كارت: مسافة جوه، وحدود رمادي، وزوايا مدورة. وزنها class واحدة (0,1,0).`,
            R`العنوان جوه الكارت بس: حجم 1.25rem ومن غير margin. ميأثرش على أي عنوان تاني في الموقع.`,
            R`السعر تقيل (700 = bold).`,
            R`الـ modifier بيغيّر لون الحدود بس. باقي الشكل جاي من [[.card]]، وعشان كده الاتنين لازم على نفس العنصر.`,
            R`الاستثنا الوحيد: الـ modifier بيغيّر element جواه، فالزرار أزرق في الكارت المميز بس. وزنها (0,2,0).`,
            R`في CSS Modules بتكتب اسم قصير عادي [[.title]]، والأداة هي اللي هتغيّره لاسم فريد وقت الـ build.`,
            R`[[import]] بيرجّع object: المفتاح الاسم اللي كتبته ([[title]])، والقيمة الاسم الجديد ([[_title_1wc96_1]] في Vite 8.3).`,
            R`حط الاسم الجديد على العنصر. لو كتبت [[styles.titel]] غلط هيتحط [[undefined]] كاسم class من غير أي error.`
          ],
          sol: R`مع الملفين العاديين: الـ h1 بتاع الهيدر حجمه [[20px]] (من [[card.css]] لأنه اتربط آخر) بدل [[32px]]. بعد ما قاعدة الكارت بقت [[.card__title]]: الـ h1 رجع [[32px]] وعنوان الكارت [[20px]]، ومفيش ولا [[!important]].

بالـ CSS Modules: الـ Console طبع [[{"title":"_title_1wc96_1"}]] (الحروف اللي في النص hash وممكن تختلف عندك، والرقم اللي في الآخر رقم السطر في الملف: class في السطر التاني بقت [[_2]])، وعنوان الكارت عليه الاسم ده، و [[.title]] بتاع الهيدر شغال زي ما هو.`,
          practice: [
            { lvl: 'تطبيق', t: R`**refactor:** صفحة فيها CSS بالشكل ده: [[.card h3]] و [[.card .btn]] و [[#sidebar .card p]] و [[.card.big]]. حوّلها لـ BEM: كل حاجة class واحدة، والكبير modifier.`, done: R`كل الـ selectors بقت (0,1,0) ما عدا modifier بيغيّر element (0,2,0)، ومفيش id في الـ CSS، والصفحة شكلها نفس الشكل بالظبط (screenshot قبل وبعد)، وتقدر تحط الكارت في الـ sidebar من غير ما شكله يتغيّر.`, sol: R`قبل:

~~~live 430 430 before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكروت</title>
<style>
  .card { padding: 16px; border: 1px solid #ccc; }
  .card h3 { margin: 0; color: #124; }
  .card .btn { background: #124; color: #fff; }
  #sidebar .card p { font-size: 14px; }
  .card.big { padding: 32px; }
  .card.big h3 { font-size: 28px; }
</style>
</head>
<body>
<main>
  <h1>الكروت</h1>
  <h2>العروض</h2>
  <article class="card big"><h3>كبير</h3><p>نص</p><button class="btn">شوف</button></article>
  <aside id="sidebar">
    <article class="card"><h3>جانبي</h3><p>نص</p><button class="btn">شوف</button></article>
  </aside>
</main>
</body>
</html>
~~~

بعد:

~~~live 430 430 after.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكروت</title>
<style>
  .card { padding: 16px; border: 1px solid #ccc; }
  .card__title { margin: 0; color: #124; }
  .card__text { margin-block: 1em; }
  .card__btn { background: #124; color: #fff; }
  .card--big { padding: 32px; }
  .card--big .card__title { font-size: 28px; }
  .card--compact .card__text { font-size: 14px; }
</style>
</head>
<body>
<main>
  <h1>الكروت</h1>
  <h2>العروض</h2>
  <article class="card card--big"><h3 class="card__title">كبير</h3><p class="card__text">نص</p><button class="card__btn">شوف</button></article>
  <aside id="sidebar">
    <article class="card card--compact"><h3 class="card__title">جانبي</h3><p class="card__text">نص</p><button class="card__btn">شوف</button></article>
  </aside>
</main>
</body>
</html>
~~~

**الأسماء:** [[block__element--modifier]]. الـ block هو [[card]]، والعنصر جواه [[card__title]]، والحالة أو النوع [[card--big]].

**إيه اللي اتغيّر فعليًا:**

- [[.card h3]] كانت بتعتمد على شكل الـ HTML. لو غيّرتها لـ h2 الشكل يبوظ. [[.card__title]] مش بتهتم بالـ tag.
- [[#sidebar .card p]] كانت بتربط الشكل بالمكان. الكارت لو اتنقل برّه الـ sidebar بيتغيّر. [[.card--compact]] بتروح مع الكارت أينما كان.
- كل selector وزنه (0,1,0)، ماعدا modifier بيغيّر element فهو (0,2,0)، فمفيش خناقات.

**الغلطة الشائعة:** تعمل [[.card__body__title]]. الـ BEM مفيهوش عناصر متداخلة: كل element تابع للـ block مباشرة، مهما كان عمقه في الـ HTML.

~~~text الناتج
الـ screenshot قبل وبعد: متطابق بايت ببايت
عدد selectors فيها id في الـ CSS بعد: 0
أوزان الـ selectors بعد:
(0,1,0)  .card__title
(0,2,0)  .card--big .card__title
(0,1,0)  .card__text
(0,2,0)  .card--compact .card__text
(0,1,0)  .card
(0,1,0)  .card--big
(0,1,0)  .card__btn
نقلنا الكارت الجانبي برّه الـ aside: حجم النص = 14px  (لسه نفس الشكل)
axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** زميلك كتب [[<article class="card--featured">]] والكارت المميز طالع من غير حدود ولا مسافات، مع إن [[.card--featured { border-color: blue; }]] موجودة.`, done: R`عرفت إن الـ modifier بيغيّر لون الحدود بس والحدود نفسها في [[.card]]، فحطيت الاتنين [[class="card card--featured"]]، و Computed بقى بيقول [[border-top-style: solid]] و padding 16px.`, sol: R`~~~live 140 140
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الكروت</title>
<style>
  .card { border: 1px solid #ccc; padding: 16px; margin-block-end: 8px; }
  .card--featured { border-color: blue; }
</style>
</head>
<body>
<main>
<h1>الكروت</h1>
<article class="card card--featured">مميز</article>
</main>
</body>
</html>
~~~

**السبب:** الـ modifier مش بديل للـ block، ده إضافة عليه. [[.card--featured]] فيها سطر واحد للون الحدود بس. أما الحدود نفسها والمسافات ففي [[.card]]. فلو كتبت الـ modifier لوحده، مفيش حدود أصلًا عشان تتلوّن.

**القاعدة:** الاتنين مع بعض دايمًا: [[class="card card--featured"]].

**الغلطة الشائعة:** تنسخ كل قواعد [[.card]] جوه [[.card--featured]] عشان تشتغل لوحدها. كده لما تغيّر [[.card]] المميز مش هيتغيّر معاها.

~~~text الناتج
قبل (class="card--featured"):
border-top-style = none   padding = 0px

بعد (class="card card--featured"):
border-top-style = solid   padding = 16px   لون الحدود = rgb(0, 0, 255)
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** ملفين CSS فيهم [[.title]] بحجمين مختلفين. اعكس ترتيب الـ [[<link>]] بتاعهم وقيس حجم الـ h1 في كل مرة. وبعدين حوّل واحد منهم لـ [[.module.css]] في Vite وقيس تاني.`, done: R`الحجم بيتغيّر مع ترتيب الـ link (اللي آخر يكسب: 20px أو 32px)، وبعد الـ module الحجم ثابت مهما كان الترتيب، وفي [[dist/assets]] لقيت الاسم الجديد زي [[._title_xxxxx_1]].`, sol: R`~~~css a.css
.title { font-size: 20px; }
~~~

~~~css b.module.css
.title { font-size: 32px; }
~~~

~~~js main.js
import './a.css';
import styles from './b.module.css';

document.querySelector('h1').className = styles.title;
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>العنوان</title>
</head>
<body>
<main><h1>العنوان</h1></main>
<script type="module" src="/main.js">$__lt/script>
</body>
</html>
~~~

وعشان تجربة الترتيب من غير modules: ملفين [[a.css]] و [[b.css]] فيهم نفس الـ class، و [[<h1 class="title">]]، وبدّل سطور [[<link>]].

بعد كده [[npm create vite@latest]] ثم [[npx vite build]].

**ليه الترتيب بطّل يفرق:** CSS Modules بتغيّر اسم الـ class وقت البناء لاسم فريد. فـ [[.title]] في الموديول مبقاش [[.title]] أصلًا. ومفيش خناقة، لأن الاسمين مختلفين.

**الغلطة الشائعة:** تكتب [[class="title"]] في الـ HTML وتستنى الموديول يشتغل. الاسم الجديد موجود في [[styles.title]] بس.

~~~text الناتج
ملفين عاديين:
a ثم b  → 32px
b ثم a  → 20px

b.module.css:
a ثم الموديول  → 32px
الموديول ثم a  → 32px

الاسم في dist/assets: ._title_1tx54_1
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** component بيعمل [[el.className = styles.titel]] وشكله مش متنسّق، والـ Console نضيف خالص.`, done: R`في Elements لقيت [[class="undefined"]]، وطبعت [[styles]] ولقيت المفتاح اسمه [[title]]، وصلّحته. وزوّدت سطر بيتأكد: [[if (!styles.title) throw new Error('class ناقصة')]] أو استخدمت TypeScript.`, sol: R`~~~js
import styles from './card.module.css';

if (!styles.title) throw new Error('class ناقصة: title');

const el = document.querySelector('h2');
el.className = styles.title;
~~~

**ليه الـ Console نضيف:** في JavaScript، قراية مفتاح مش موجود في object مش خطأ، بترجّع [[undefined]]. و [[el.className = undefined]] بيحوّلها لنص، فالـ class بيبقى كلمة [[undefined]] حرفيًا. مفيش ولا error، بس مفيش تنسيق.

**خطوات الوصول للسبب:**

1. Elements: لقيت [[class="undefined"]].
2. [[console.log(styles)]]: لقيت المفتاح [[title]] مش [[titel]].
3. صلّحت الاسم، وزوّدت سطر فحص، فالغلطة الجاية تصرخ بدل ما تسكت.

**الوقاية:** TypeScript مع [[typescript-plugin-css-modules]] بيطلّع خطأ في المحرر قبل ما تشغّل.

**الغلطة الشائعة:** تدوّر في ملف الـ CSS وتعيد كتابة القاعدة. القاعدة سليمة، المشكلة في السطر اللي بيقراها.

~~~text الناتج
قبل (styles.titel):
class في Elements = undefined
Console: 0 رسالة خطأ
console.log(styles) = {"title":"_title_1s69e_1"}

بعد (styles.title):
class في Elements = _title_1s69e_1
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** مكتبة كروت صغيرة بالـ BEM لموقع جيم متخيل: [[.plan]] و [[.plan__name]] و [[.plan__price]] و [[.plan__features]] و [[.plan__cta]]، و ٣ modifiers: [[--featured]] (حدود ملونة وشارة «الأشهر» بـ [[::before]])، و [[--muted]] (رمادي)، و [[--compact]] (padding أقل).`, done: R`٣ كروت جنب بعض كل واحد بـ modifier مختلف، وكل modifier أقل من ٤ سطور CSS لأنه بيغيّر بس، وتقدر تجمع اتنين ([[plan plan--featured plan--compact]]) والاتنين يشتغلوا، ومفيش [[!important]] في الملف.`, sol: R`~~~live 380 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الباقات</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  .plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; max-width: 800px; margin-inline: auto; }
  .plan { position: relative; padding: 24px; border: 2px solid #d4d4d8; border-radius: 12px; }
  .plan__name { margin: 0; font-size: 1.25rem; }
  .plan__price { font-size: 1.75rem; font-weight: 700; }
  .plan__features { padding-inline-start: 20px; }
  .plan__cta { display: inline-block; padding: 10px 16px; background: #0f766e; color: #fff; border-radius: 8px; text-decoration: none; }

  .plan::before {
    position: absolute; top: -12px; inset-inline-start: 16px;
    padding: 0 8px; background: #0f766e; color: #fff; border-radius: 999px; font-size: .75rem;
  }

  .plan--featured { border-color: #0f766e; }
  .plan--featured::before { content: "الأشهر"; }

  .plan--muted { color: #52525b; background: #f4f4f5; }
  .plan--muted .plan__cta { background: #52525b; }

  .plan--compact { padding: 12px; }
</style>
</head>
<body>
<main>
<h1>الباقات</h1>
<div class="plans">
  <article class="plan plan--muted">
    <h2 class="plan__name">أساسي</h2>
    <p class="plan__price">٥٠٠ ج</p>
    <ul class="plan__features"><li>صالة</li></ul>
    <a class="plan__cta" href="#basic">اشترك في الأساسي</a>
  </article>
  <article class="plan plan--featured">
    <h2 class="plan__name">ذهبي</h2>
    <p class="plan__price">٩٠٠ ج</p>
    <ul class="plan__features"><li>صالة</li><li>حصص</li></ul>
    <a class="plan__cta" href="#gold">اشترك في الذهبي</a>
  </article>
  <article class="plan plan--featured plan--compact">
    <h2 class="plan__name">سريع</h2>
    <p class="plan__price">٣٠٠ ج</p>
    <ul class="plan__features"><li>أسبوع</li></ul>
    <a class="plan__cta" href="#quick">اشترك في السريع</a>
  </article>
</div>
</main>
</body>
</html>
~~~

**ليه الـ modifiers قصيرة:** كل واحد بيقول الفرق بس. كل حاجة مشتركة في [[.plan]]. وعشان كده تقدر تجمع اتنين: كل واحد بيلمس خصايص مختلفة، فمفيش تعارض.

- [[position: relative]] على [[.plan]] عشان الشارة [[::before]] تتحسب منه.
- [[.plan--muted .plan__cta]]: modifier بيغيّر element، وزنها (0,2,0). دي الحالة الوحيدة اللي بنستخدم فيها selector مركّب.
- شكل الشارة في [[.plan::before]]، وده مش بيترسم لوحده لأن مفيهوش [[content]]. فالـ modifier بيكتب [[content]] بس، وبيفضل سطر واحد.
- [[content: "الأشهر"]] زينة، وقارئ الشاشة ممكن يقراها. لو المعلومة مهمة خليها نص حقيقي.

**الغلطة الشائعة:** تعمل [[.plan--featured-compact]] لكل تركيبة. كده الأسماء هتتضاعف مع كل modifier جديد.

~~~text الناتج
padding: عادي 24px   compact 12px
الاتنين مع بعض: حدود rgb(15, 118, 110) و padding 12px و شارة: "الأشهر"
عدد سطور CSS في كل modifier: featured 2، muted 2، compact 1
!important في الملف: 0
مواضع الكروت على 1280: 86 , 86 , 86 (نفس السطر)
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** في وثائق Vite (صفحة Features › CSS Modules) اعرف إزاي تخلي الأسماء في الـ JavaScript camelCase (يعني [[.plan-card]] تتقري [[styles.planCard]])، وإيه [[:global()]].`, done: R`لقيت [[css.modules.localsConvention]] في [[vite.config]] وجرّبتها، وفهمت إن [[:global(.x)]] بتسيب الاسم زي ما هو جوه ملف module (مثلًا عشان class جاي من مكتبة).`, sol: R`~~~js vite.config.js
export default {
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
    },
  },
};
~~~

~~~css plan.module.css
.plan-card { padding: 16px; }
:global(.lib-tooltip) { color: teal; }
~~~

~~~js main.js
import styles from './plan.module.css';

console.log(JSON.stringify(styles));
document.querySelector('h1').className = styles.planCard;
~~~

**الإجابات:**

- [[css.modules.localsConvention]]: بتتحكم في شكل المفاتيح في الـ JavaScript. [[camelCase]] بتسيب الاسم الأصلي وتضيف نسخة camelCase، و [[camelCaseOnly]] بتسيب الـ camelCase بس.
- [[:global(.x)]]: جوه ملف موديول، اسم الـ class بيتسيب زي ما هو من غير hash. بتحتاجه لما class جاي من مكتبة، أو لما تكتب على عنصر برّه الموديول.

**الغلطة الشائعة:** تكتب [[styles['plan-card']]] في كل مكان وتتعب، أو تنسى تعيد تشغيل Vite بعد تعديل الـ config.

~~~text الناتج
camelCaseOnly: مفاتيح styles = planCard
camelCase:     مفاتيح styles = plan-card , planCard
من غير config: مفاتيح styles = plan-card

:global في الملف الناتج: .lib-tooltip{color:teal}
~~~` },
          ]
        },
        {
          cmd: "تلبّس موقع قديم شكل جديد بـ @layer",
          title: R`الشكل الجديد مبيظهرش فوق القديم: حط القديم كله في طبقة، وخد بالك إن الـ !important بيتعكس`,
          pre: ["css/cascade", "css/specificity"],
          learn: R`تركّب تصميم جديد على موقع شغال من غير ما تمسح سطر من القديم ومن غير حرب [[!important]]، وتعرف ليه [[!important]] جديدة بتخسر قدام [[!important]] قديمة.`,
          out: R`نفس الـ CSS الجديد: خسر في ٣ من ٤ خصايص، وبعد سطرين كسب فيهم كلهم.`,
          desc: R`موقع مكتبة شغال من سنين، وملف CSS فيه آلاف السطور محدش عايز يلمسه. كتبت شكل جديد في [[new.css]]، وحطيته بعد القديم. الكروت فضلت بيضا بإطار رمادي، واللينكات زرقا، والأزرار زرقا.

تزوّد [[!important]] على الجديد؟ هتشتغل في الكروت، وهتخسر في الزراير، وبعد شهر كل ملفك الجديد هيبقى [[!important]].`,
          example: R`@layer force, site;
@import url("old.css") layer(site);
.book { background: #fffbeb; padding: 16px; }
@layer force {
  .btn { background: #92400e !important; }
}`,
          try: R`في الصفحة الأخيرة تحت، اقلب أول سطر لـ [[@layer site, force;]] بزرار «عدّل وجرّب». أنهي حاجة واحدة اتغيّرت؟`,
          deep: {
            why: R`الملف القديم اتكتب على مراحل، وكل مرحلة رفعت الـ specificity شوية عشان تكسب اللي قبلها. لو دخلت نفس الحرب هتخلّص المشروع بـ selectors أطول من القديمة، ومحدش هيقدر يعدّل بعدك.`,
            how: R`المتصفح بيقارن الطبقات **قبل** الـ specificity. في القواعد العادية: اللي برّه أي طبقة بيغلب اللي جوه، والطبقة المتأخرة بتغلب اللي قبلها.

مع [[!important]] الترتيب كله **بيتقلب**: الطبقة الأولى هي الأقوى، واللي برّه الطبقات هو الأضعف. القصد منها إن الأساس يقدر يحمي حاجة مهمة من أي حد ييجي بعده.`,
            when: R`إعادة تصميم على موقع شغال، أو CSS مكتبة بيغلب على كلامك، أو نقل تدريجي صفحة صفحة.`,
            mistakes: R`تحط الجديد في طبقة والقديم برّه: العكس بالظبط. تكتب [[!important]] برّه الطبقات وتستنى تكسب. تنسى سطر الترتيب فوق، فالترتيب يبقى حسب مين ظهر الأول. وتستعمل اسم class عام زي [[.card]] في الجديد من غير ما تدوّر عليه في القديم.`
          },
          teach: R`## الصفحة قبل أي حاجة

الملفين في صفحة واحدة: القديم فوق والجديد تحته.

~~~live 190 القديم وبعده الجديد
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مكتبة الحي</title>
<style>
.page .books .book { background: #ffffff; border: 1px solid #cbd5e1; padding: 8px; }
#menu a { color: #1d4ed8; }
.book .btn { background: #1d4ed8 !important; color: #ffffff; padding: 6px 12px; border: 0; }
.book { background: #fffbeb; border: 0; border-radius: 14px; padding: 16px; }
.link { color: #92400e; }
.btn  { background: #92400e; border-radius: 999px; }
</style>
</head>
<body class="page">
<nav id="menu"><a class="link" href="#">الكتب</a></nav>
<main class="books">
  <article class="book"><h2>ليالي الشتا</h2><button class="btn">استعير</button></article>
</main>
</body>
</html>
~~~

الجديد نزل **بعده**، ومع ذلك خسر:

| العنصر | القديم | الجديد | مين كسب وليه |
|---|---|---|---|
| خلفية الكارت | [[.page .books .book]] وزنه (٠،٣،٠) | [[.book]] وزنه (٠،١،٠) | القديم: وزنه أكبر |
| لون اللينك | [[#menu a]] وزنه (١،٠،١) | [[.link]] وزنه (٠،١،٠) | القديم: فيه id |
| خلفية الزرار | [[!important]] | عادي | القديم |
| استدارة الزرار | مكتبهاش | [[999px]] | الجديد: مفيش منافس |

---

## الخطوة ١: القديم كله في طبقة

~~~live 210 القديم جوه @layer site
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مكتبة الحي</title>
<style>
@layer site {
  .page .books .book { background: #ffffff; border: 1px solid #cbd5e1; padding: 8px; }
  #menu a { color: #1d4ed8; }
  .book .btn { background: #1d4ed8 !important; color: #ffffff; padding: 6px 12px; border: 0; }
}
.book { background: #fffbeb; border: 0; border-radius: 14px; padding: 16px; }
.link { color: #92400e; }
.btn  { background: #92400e; border-radius: 999px; }
</style>
</head>
<body class="page">
<nav id="menu"><a class="link" href="#">الكتب</a></nav>
<main class="books">
  <article class="book"><h2>ليالي الشتا</h2><button class="btn">استعير</button></article>
</main>
</body>
</html>
~~~

الكروت واللينك اتغيّروا من غير ما نلمس ولا selector. [[.book]] الضعيفة كسبت [[#menu]] ورفاقه، لأن الطبقة بتحسم قبل ما حد يعدّ الأوزان.

ومش لازم تفتح الملف القديم وتلفّه بقوسين. من ملفك الجديد:

~~~css
@import url("old.css") layer(site);
~~~

الزرار لسه أزرق.

---

## الخطوة ٢: الفخ

الطبيعي تكتب [[!important]] على الزرار الجديد:

~~~text getComputedStyle(btn).backgroundColor
.btn { background: #92400e !important; }   برّه الطبقات   →   rgb(29, 78, 216)   لسه أزرق
~~~

[[!important]] قدام [[!important]]، والجديد **خسر**، مع إنه برّه الطبقات. الترتيب اتقلب:

| | من الأضعف للأقوى |
|---|---|
| قواعد عادية | [[force]] ثم [[site]] ثم **برّه الطبقات** |
| قواعد [[!important]] | برّه الطبقات ثم [[site]] ثم **[[force]]** |

---

## الخطوة ٣: طبقة قبل القديم

~~~live 210 الشكل النهائي
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مكتبة الحي</title>
<style>
@layer force, site;
@layer site {
  .page .books .book { background: #ffffff; border: 1px solid #cbd5e1; padding: 8px; }
  #menu a { color: #1d4ed8; }
  .book .btn { background: #1d4ed8 !important; color: #ffffff; padding: 6px 12px; border: 0; }
}
.book { background: #fffbeb; border: 0; border-radius: 14px; padding: 16px; }
.link { color: #92400e; }
.btn  { background: #92400e; border-radius: 999px; }
@layer force {
  .btn { background: #92400e !important; }
}
</style>
</head>
<body class="page">
<nav id="menu"><a class="link" href="#">الكتب</a></nav>
<main class="books">
  <article class="book"><h2>ليالي الشتا</h2><button class="btn">استعير</button></article>
</main>
</body>
</html>
~~~

- **[[@layer force, site;]]** أول سطر في الملف كله. بيحدد الترتيب بس، ومفيهوش قواعد. [[force]] الأولى، يعني الأضعف في العادي، والأقوى في [[!important]].
- **[[force]]** بتتكتب فيها الردود على [[!important]] القديمة، **وبس**. باقي الجديد برّه الطبقات.
- كل [[!important]] جديدة بقت في مكان واحد. لما القديم يتمسح، تمسح البلوك ده كله معاه.

~~~text القياس في Chrome (خلفية الكارت، لون اللينك، خلفية الزرار)
القديم وبعده الجديد       rgb(255, 255, 255)   rgb(29, 78, 216)   rgb(29, 78, 216)
القديم في site            rgb(255, 251, 235)   rgb(146, 64, 14)   rgb(29, 78, 216)
force, site               rgb(255, 251, 235)   rgb(146, 64, 14)   rgb(146, 64, 14)
site, force (مقلوبة)      rgb(255, 251, 235)   rgb(146, 64, 14)   rgb(29, 78, 216)
~~~

**التأكد:** Inspect › Styles: اسم الطبقة مكتوب فوق كل قاعدة جاية من طبقة، فتعرف مين جاي منين.

**اللي اترفض:** تمسح القديم وتبدأ من الأول (كل صفحة هتتكسر في نفس اليوم)، وتزوّد [[body.new]] قدام كل selector (نفس حرب الأوزان، والـ [[!important]] لسه كسبانة).`,
          lines: [
            R`ترتيب الطبقات، قبل أي حاجة. [[force]] قبل [[site]] عشان تكسب في [[!important]].`,
            R`الملف القديم كله جوه [[site]] من غير ما تعدّله. لازم قبل أي قاعدة.`,
            R`الجديد العادي برّه الطبقات: بيغلب [[site]] مهما كان وزنها.`,
            R`بلوك الردود على [[!important]] القديمة.`,
            R`[[!important]] في أول طبقة: الأقوى.`,
            R`قفلة البلوك.`,
          ],
          sol: R`لون الزرار بس رجع أزرق. الكروت واللينك مش فارق معاهم الترتيب، لأنهم برّه الطبقات أصلًا، ومفيهمش [[!important]].

ده بيقولك إن سطر الترتيب شغلته هنا حاجة واحدة: مين يكسب لما الاتنين [[!important]].

القياسات كلها من Chrome على ويندوز.`,
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** لوحة مواعيد. الكلام اتظبط، والشارة لسه حمرا ومكتوب عليها «مفتوح». خليها خضرا [[#15803d]] من غير ما تلمس اللي جوه [[@layer site]].`, done: R`الشارة خضرا، واللي جوه [[site]] زي ما هو، وكل الشروط ✓.`, work: { h: 130, start: R`<style>
@layer site {
  #hours p { color: #64748b; font-size: 12px; }
  .badge { background: #dc2626 !important; color: #ffffff; padding: 4px 10px; }
}
.hours-text { color: #1c1917; font-size: 18px; }
.badge { background: #15803d; border-radius: 999px; }
</style>
<div id="hours"><p class="hours-text">من ٩ لـ ٥</p></div>
<span class="badge">مفتوح</span>`, checks: [
              { say: R`الشارة خلفيتها [[#15803d]]`, q: ".badge", style: ["background-color", "rgb(21, 128, 61)"] },
              { say: R`الكلام لسه 18px`, q: ".hours-text", style: ["font-size", "18px"] },
              { say: R`القاعدة القديمة لسه موجودة`, src: "#dc2626 !important" },
            ] }, sol: R`~~~live 130 الحل
<style>
@layer force, site;
@layer site {
  #hours p { color: #64748b; font-size: 12px; }
  .badge { background: #dc2626 !important; color: #ffffff; padding: 4px 10px; }
}
.hours-text { color: #1c1917; font-size: 18px; }
.badge { background: #15803d; border-radius: 999px; }
@layer force {
  .badge { background: #15803d !important; }
}
</style>
<div id="hours"><p class="hours-text">من ٩ لـ ٥</p></div>
<span class="badge">مفتوح</span>
~~~

- زوّد طبقة **قبل** [[site]] في سطر الترتيب، وحط فيها الرد بـ [[!important]].
- **الغلط الشائع:** [[.badge { background: #15803d !important; }]] برّه الطبقات. جرّبها: لسه حمرا، لأن برّه الطبقات هو أضعف مكان لـ [[!important]].
- لو كتبت [[@layer force]] من غير سطر الترتيب، [[site]] ظهرت الأول في الملف فبقت هي الأولى، وهتخسر برضه.` },
            { lvl: 'تطبيق', t: R`**٤ كروت بدل ٥:** صفحة العروض فيها [[.offers .cards]] بخمس أعمدة، والصفحة بتستورد كمان [[home.css]] اللي فيه [[.home .cards]] بأربعة. على جهازك ٥، وبعد الـ build بقوا ٤ والخامس لوحده تحت. ليه؟ وصلّحها من غير ما تعتمد على ترتيب الملفات.`, done: R`الصفحة ٥ أعمدة حتى و [[home.css]] نازل بعد [[offers.css]].`, sol: R`~~~html index.html
<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>x</title>
<style>/* offers.css */ .home.offers .cards { display: grid; grid-template-columns: repeat(5, 1fr); }</style>
<style>/* home.css: نزل بعده */ .home .cards { display: grid; grid-template-columns: repeat(4, 1fr); }</style></head>
<body class="home offers"><div class="cards"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div></body></html>
~~~

~~~text getComputedStyle(cards).gridTemplateColumns.split(' ').length
.offers .cards         4
.home.offers .cards    5
~~~

**السبب:** الوزنين متساويين (٠،٢،٠)، فاللي ينزل **آخر** يكسب. والـ bundler بيقسّم الـ CSS لملفات، وبيحمّلها بترتيب مش دايمًا زي ترتيب الـ [[import]].

**الحل:** ارفع الوزن بحاجة حقيقية: العنصر عليه الاتنين [[home]] و [[offers]]، فـ [[.home.offers .cards]] وزنه (٠،٣،٠) ومش فارق معاه الترتيب. أو كل ملف في طبقة باسمه.

**الغلط الشائع:** تقلب سطرين الـ [[import]]. هيشتغل النهارده، ويرجع لما الـ bundler يقسّم الملفات بشكل تاني.` },
            { lvl: 'تحدي', t: R`**مكوّن مش بتاعك:** مشغّل فيديو مشترك كاتب خلفيته جوه الـ HTML: [[<section class="player" style="background: #ffffff">]]. في صفحة العرض الغامقة عايزها شفافة، وصفحات تانية بتستعمله زي ما هو. إيه أقل تعديل؟ وليه الـ class لوحده مش كفاية؟`, done: R`شفافة في صفحة العرض بس، والمكوّن متلمسش.`, sol: R`~~~html index.html
<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>x</title><style>
.player { background: #0f172a; }
.promo .player { background: transparent !important; }
</style></head><body><div class="promo"><section class="player" id="a" style="background: #ffffff">فيديو</section></div></body></html>
~~~

~~~text getComputedStyle(player).backgroundColor
.promo .player { background: transparent; }              rgb(255, 255, 255)
.promo .player { background: transparent !important; }   rgba(0, 0, 0, 0)
~~~

- الـ inline style بيغلب أي selector وأي طبقة، حتى الـ id. اللي بيغلبه [[!important]] بس.
- [[.promo]] لفّة حوالين المكوّن في الصفحة دي لوحدها، فباقي الصفحات زي ما هي.
- ده من الأماكن القليلة اللي [[!important]] فيها ليها سبب: الكود التاني مش بتاعك، والـ inline مالوش حل تاني من CSS.
- **الأحسن لو تقدر تعدّل المكوّن:** يكتب [[background: var(--player-bg, #ffffff)]]، وكل صفحة تغيّر المتغير.` },
          ],
          ref: [
            { t: "MDN: @layer", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@layer" },
            { t: "MDN: !important", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/important" },
            { t: "MDN: @import", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@import" },
            { t: "MDN Learn: Cascade layers", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers" },
          ],
        },
      ]
    }
]);
