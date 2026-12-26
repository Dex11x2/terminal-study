// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "الجداول",
      pre: [
        { to: "css/semantic HTML", why: R`الجدول للبيانات بس، والاختيار ده بنفس منطق الـ semantic HTML` },
      ],
      projects: [
        { lvl: 'صغير', dir: "gym-compare", site: 1, pic: "gym-compare", t: R`جدول باقات جيم متخيل`, what: R`«جيم الموجة» (اسم متخيل) عنده حمام سباحة وتلات باقات: شهري، و٣ شهور، وسنوي. والزبون عايز يعرف الفرق في نظرة. المصمم رسم الجدول كأنه حمام سباحة وكل باقة حارة، وبعتلك التصميم وصفحة الاشتراك جاهزين. عليك [[index.html]]:
• الهيدر، وصورة الحمام أول حاجة في الـ [[main]]، و [[h1]]، وفقرة.
• الجدول: [[caption]]، و [[th]] عليه [[scope="col"]] لكل باقة، و [[th]] عليه [[scope="row"]] لكل ميزة (السعر، والحصص، والساونا، والتجميد).
• علامة ✓ أو ✗ في الخلايا، ومعاها كلام مخفي بالشكل لقارئ الشاشة («موجود» أو «مش موجود»). الكلاس [[visually-hidden]] جاهز في التصميم.
• [[tfoot]] فيه لينك «اشترك» لكل باقة: [[signup.html?plan=month]]، و [[plan=quarter]]، و [[plan=year]].
• تحته مواعيد الحمام في [[dl]].
من درس «table».`, tree: R`gym-compare/ | فولدر الجيم
  index.html | صفحة المقارنة، انت اللي بتكتبها | اسمها index عشان دي أول صفحة بتفتح
  signup.html | فورم الاشتراك، جاهزة | صفحة لوحدها: التلات لينكات بيفتحوها هي، والفرق في اللي بعد علامة الاستفهام
  thanks.html | بعد الإرسال، جاهزة
  css/ | ملفات الشكل
    site.css | تصميم الموقع | التلات صفحات بتشاور عليه
  images/ | الرسومات
    logo.svg | اللوجو
    pool.svg | الحمام، أول الصفحة
    rope.svg | حبل العوامات | الـ CSS هو اللي بيحطه بين الأعمدة، فمش هتكتبه في الـ HTML
    wave.svg | الموج، خلفية الخلايا | زي الحبل: زينة، والزينة مكانها الـ CSS`, done: R`الأعمدة التلاتة حارات زرقا بينها حبل عوامات، وأسامي المميزات على أرضية بيضا. تاب Accessibility بيقول [[columnheader]] لأسامي الباقات و [[rowheader]] للمميزات، واسم الجدول من الـ [[caption]]، وخلية الساونا بتاعة السنوي بتتقري «موجود» مش «✓» بس. ولينك «اشترك» بتاع السنوي بيفتح صفحة الاشتراك والباقة السنوي متعلّم عليها.`, ready: R`الزرار بينزّل فولدر [[gym-compare]] جاهز ناقصه [[index.html]] بس. فكّه، واعمل الملف جواه، وأول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]].

~~~html signup.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اشترك | جيم الموجة</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="46" height="46"> جيم الموجة</a>
  <a href="index.html">قارن الباقات</a>
</header>
<main>
  <h1>اشترك</h1>
  <p>اختار الباقة وسيب رقمك، وهنكلّمك نأكّد أول ميعاد.</p>
  <form action="thanks.html" method="get">
    <fieldset>
      <legend>الباقة</legend>
      <label><span><input type="radio" name="plan" value="month" required> شهري</span> ٥٠٠ ج</label>
      <label><span><input type="radio" name="plan" value="quarter"> ٣ شهور</span> ١٣٠٠ ج</label>
      <label><span><input type="radio" name="plan" value="year"> سنوي</span> ٤٥٠٠ ج</label>
    </fieldset>
    <p><label for="name">الاسم</label><input id="name" name="name" autocomplete="name" required></p>
    <p><label for="phone">الموبايل</label><input id="phone" name="phone" type="tel" autocomplete="tel" dir="ltr" required></p>
    <button>ابعت</button>
  </form>
</main>
<footer>
  <p>جيم الموجة، ٣ شارع الشط. <a href="tel:+200000000000">كلّمنا</a></p>
</footer>
<script>
  // signup.html?plan=year: علّم على الباقة اللي جاي منها
  const plan = new URLSearchParams(location.search).get('plan');
  for (const r of document.querySelectorAll('[name="plan"]')) r.checked = r.value === plan;
</script>
</body>
</html>
~~~

~~~html thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>طلبك وصل | جيم الموجة</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="46" height="46"> جيم الموجة</a>
  <a href="index.html">قارن الباقات</a>
</header>
<main>
  <img src="images/pool.svg" alt="" width="1200" height="300">
  <h1>طلبك وصل</h1>
  <p>هنكلّمك النهارده على الرقم اللي كتبته. هات معاك مايوه وبونيه أول مرة.</p>
  <p><a href="index.html">ارجع للباقات</a></p>
</main>
<footer>
  <p>جيم الموجة، ٣ شارع الشط. <a href="tel:+200000000000">كلّمنا</a></p>
</footer>
</body>
</html>
~~~

~~~css css/site.css
/* تصميم جيم الموجة: الجدول هو حمام السباحة، وكل باقة حارة. التصميم بيمسك الـ tags وأماكنها، فالجدول لازم يبقى متكوّن صح. */
:root { --pool: #0a6f7e; --deep: #07434d; --coral: #ff6b4a; --deck: #f3efe6; --tile: #ded7c7; --ink: #12313a }
* { box-sizing: border-box }
body { margin: 0; display: flex; flex-direction: column; min-height: 100vh; background: var(--deck); color: var(--ink); font: 17px/1.7 "Segoe UI", Tahoma, sans-serif }
h1, h2, p, dl, dd { margin: 0 }
img { display: block; max-width: 100%; height: auto }
a { color: var(--pool) }
:focus-visible { outline: 3px solid #ffd23f; outline-offset: 3px; box-shadow: 0 0 0 6px var(--deep) }

/* الهيدر والعنوان */
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 24px; padding: 12px max(16px, calc(50% - 520px)); background: #fff }
header a:first-child { display: flex; align-items: center; gap: 12px; color: var(--ink); font-size: 22px; font-weight: 800; text-decoration: none }
main > img { grid-column: 1 / -1; width: 100%; height: max(170px, 25vw); object-fit: cover; border-block: 12px solid; border-image: repeating-linear-gradient(90deg, var(--deep) 0 12px, #4fb3bf 12px 24px, #fff 24px 36px) 12 }
main { display: grid; grid-template-columns: minmax(16px, 1fr) minmax(0, 1040px) minmax(16px, 1fr); padding-bottom: 56px }
main > * { grid-column: 2 }
h1 { margin-top: 32px; font-size: clamp(32px, 5.4vw, 54px); font-weight: 900; line-height: 1.25 }
h1 + p { max-width: 54ch; margin: 6px 0 34px; font-size: 19px }

/* الجدول: العناوين مكعبات البداية، والخلايا حارات بينها حبل عوامات */
table { width: 100%; border-spacing: 0; table-layout: fixed }
caption { padding-bottom: 14px; font-size: 20px; font-weight: 800; text-align: start }
th, td { padding: 15px 8px; text-align: center; vertical-align: middle }
thead th { position: relative; padding: 16px 8px 12px; background: #fff; border: solid var(--deck); border-width: 0 8px; border-radius: 12px 12px 0 0; font-size: clamp(17px, 2.6vw, 25px); font-weight: 900; line-height: 1.3; box-shadow: inset 0 -8px var(--coral) }
tbody th { background: #fff; border-bottom: 2px solid var(--tile); font-weight: 700; line-height: 1.4; text-align: start; padding-inline: 14px 10px }
tbody tr:first-child th { border-start-start-radius: 12px }
tbody tr:last-child th { border-end-start-radius: 12px }
tbody td { background: url("../images/rope.svg") right 0 top 0 / 9px auto repeat-y, url("../images/wave.svg") right 20px top 0, var(--pool); color: #fff; font-size: 19px; font-weight: 700; box-shadow: inset 0 -1px rgb(255 255 255 / .22) }
tbody tr:first-child td { font-size: clamp(20px, 3vw, 30px); font-weight: 900 }
tbody td:last-child { border-inline-end: 6px solid var(--deep) }
tbody span[aria-hidden] { display: inline-grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; font-size: 19px; line-height: 1 }
.yes { background: #fff; color: #0b6b35 }
.no { border: 2px dashed #a9dbe1; color: #d8f1f4 }
tfoot td { padding: 18px 6px 0 }
tfoot a { display: block; padding: 11px 4px; border-radius: 999px; background: #c63a1c; color: #fff; font-weight: 800; text-decoration: none }
tfoot a:hover { background: var(--deep) }

/* كلام لقارئ الشاشة بس: موجود في الصفحة، ومش مرسوم */
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap }

/* مواعيد الحمام: قايمة أسماء وقيم */
section { display: grid; grid-template-columns: auto 1fr; gap: 12px 40px; align-items: start; margin-top: 48px; padding: 24px 28px; background: #fff; border-inline-start: 10px solid var(--coral) }
h2 { font-size: 24px; line-height: 1.4 }
dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(190px, 100%), 1fr)); gap: 14px 28px }
dt { font-weight: 800 }

/* صفحة الاشتراك */
form { display: grid; gap: 18px; max-width: 560px; padding: 26px; background: #fff; border-top: 12px solid var(--coral); border-radius: 12px }
fieldset { display: grid; gap: 8px; margin: 0; padding: 0; border: 0 }
legend { margin-bottom: 6px; font-weight: 800 }
fieldset label { display: flex; justify-content: space-between; gap: 10px; padding: 12px 14px; background: var(--deck); border-radius: 8px; font-weight: 600 }
fieldset label:has(:checked) { background: var(--pool); color: #fff }
[type="radio"] { width: 20px; height: 20px; margin: 4px 0 0 10px; accent-color: var(--coral) }
form p label { display: block; font-weight: 700 }
form p input { width: 100%; padding: 11px 12px; border: 2px solid #6f8f95; border-radius: 8px; background: #fff; color: inherit; font: inherit }
button { padding: 13px; border: 0; border-radius: 999px; background: #c63a1c; color: #fff; font: inherit; font-size: 19px; font-weight: 800; cursor: pointer }
button:hover { background: var(--deep) }

footer { margin-top: auto; padding: 22px max(16px, calc(50% - 520px)); background: var(--deep); color: #d9f0f3 }
footer a { color: #ffd23f }

@media (max-width: 620px) {
  main { grid-template-columns: 10px minmax(0, 1fr) 10px }
  thead th { border-width: 0 3px }
  th, td { padding: 13px 4px }
  tbody th { padding-inline: 9px 6px; font-size: 15px }
  tbody td { font-size: 16px; background-size: 6px auto, auto, auto }
  tfoot a { font-size: 15px }
  section { grid-template-columns: 1fr; padding: 18px }
}
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <circle cx="48" cy="48" r="46" fill="#ff6b4a"/><path d="M8 54c10-12 20-12 30 0s20 12 30 0 16-10 22-4a46 46 0 0 1-84 16z" fill="#fff"/><circle cx="60" cy="30" r="10" fill="#fff"/><path d="M20 44l24-18 14 16-10 8z" fill="#fff"/>
</svg>
~~~

~~~svg images/pool.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 300" width="1200" height="300">
  <rect width="1200" height="300" fill="#0a7f90"/><g fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="4"><path d="M-40 28q30-14 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/><path d="M-27 72q30-14 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/><path d="M-14 128q30-14 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/><path d="M-1 172q30-14 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/><path d="M12 228q30-14 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/><path d="M25 272q30-14 60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0t60 0"/></g><g fill="#075f6d" opacity=".55"><path d="M90 42h1000v16H90zM90 142h1000v16H90zM90 242h1000v16H90z"/><path d="M82 32h14v36H82zM82 132h14v36H82zM82 232h14v36H82zM1084 32h14v36h-14zM1084 132h14v36h-14zM1084 232h14v36h-14z"/></g><g><rect x="0" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="47" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="94" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="141" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="188" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="235" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="282" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="329" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="376" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="423" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="470" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="517" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="564" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="611" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="658" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="705" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="752" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="799" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="846" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="893" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="940" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="987" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="1034" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="1081" y="94" width="44" height="12" rx="6" fill="#fff"/><rect x="1128" y="94" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="1175" y="94" width="44" height="12" rx="6" fill="#fff"/></g><g><rect x="0" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="47" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="94" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="141" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="188" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="235" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="282" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="329" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="376" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="423" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="470" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="517" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="564" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="611" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="658" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="705" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="752" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="799" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="846" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="893" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="940" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="987" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="1034" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="1081" y="194" width="44" height="12" rx="6" fill="#fff"/><rect x="1128" y="194" width="44" height="12" rx="6" fill="#ff6b4a"/><rect x="1175" y="194" width="44" height="12" rx="6" fill="#fff"/></g><g transform="translate(760 50)"><path d="M96-14q26-10 46-2M96 14q26 12 48 2M150-20l14-6M156 4l18 0M150 22l14 8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/><path d="M60-9l64-5M60 9l64 7" stroke="#c98a5b" stroke-width="13" stroke-linecap="round"/><path d="M-18-6C-40-30-64-34-92-26M-6 14C-24 38-46 42-66 36" stroke="#c98a5b" stroke-width="12" stroke-linecap="round" fill="none"/><rect x="-26" y="-19" width="96" height="38" rx="19" fill="#1d2f52"/><path d="M-26 0a19 19 0 0 1 19-19h20v38h-20a19 19 0 0 1-19-19z" fill="#c98a5b"/><circle cx="-42" r="19" fill="#ffd23f"/><path d="M-50-17a19 19 0 0 0 0 34" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/></g><g transform="translate(520 150)"><path d="M96-14q26-10 46-2M96 14q26 12 48 2M150-20l14-6M156 4l18 0M150 22l14 8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/><path d="M60-9l64-5M60 9l64 7" stroke="#8d5a3a" stroke-width="13" stroke-linecap="round"/><path d="M-18-6C-40-30-64-34-92-26M-6 14C8 40 34 44 58 34" stroke="#8d5a3a" stroke-width="12" stroke-linecap="round" fill="none"/><rect x="-26" y="-19" width="96" height="38" rx="19" fill="#ffd23f"/><path d="M-26 0a19 19 0 0 1 19-19h20v38h-20a19 19 0 0 1-19-19z" fill="#8d5a3a"/><circle cx="-42" r="19" fill="#ff6b4a"/><path d="M-50-17a19 19 0 0 0 0 34" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/></g><g transform="translate(280 250)"><path d="M96-14q26-10 46-2M96 14q26 12 48 2M150-20l14-6M156 4l18 0M150 22l14 8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".85"/><path d="M60-9l64-5M60 9l64 7" stroke="#d9a077" stroke-width="13" stroke-linecap="round"/><path d="M-18-6C-40-30-64-34-92-26M-6 14C-24 38-46 42-66 36" stroke="#d9a077" stroke-width="12" stroke-linecap="round" fill="none"/><rect x="-26" y="-19" width="96" height="38" rx="19" fill="#ff6b4a"/><path d="M-26 0a19 19 0 0 1 19-19h20v38h-20a19 19 0 0 1-19-19z" fill="#d9a077"/><circle cx="-42" r="19" fill="#fff"/><path d="M-50-17a19 19 0 0 0 0 34" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/></g>
</svg>
~~~

~~~svg images/rope.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 48" width="14" height="48">
  <rect width="14" height="24" rx="6" fill="#ff6b4a"/><rect y="24" width="14" height="24" rx="6" fill="#fff"/>
</svg>
~~~

~~~svg images/wave.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 48" width="160" height="48">
  <path d="M0 14q20-12 40 0t40 0 40 0 40 0M-20 38q20-12 40 0t40 0 40 0 40 0 40 0" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="3"/>
</svg>
~~~`, sol: R`~~~live 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>قارن الباقات | جيم الموجة</title>
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="46" height="46"> جيم الموجة</a>
  <a href="tel:+200000000000">كلّمنا</a>
</header>
<main>
  <img src="images/pool.svg" alt="حمام السباحة من فوق: تلات سبّاحين، كل واحد في حارة" width="1200" height="300">
  <h1>باقات جيم الموجة</h1>
  <p>كل باقة فيها الحمام وصالة الأجهزة. الفرق في الحصص والساونا والتجميد.</p>
  <table>
    <caption>قارن الباقات التلاتة</caption>
    <thead>
      <tr>
        <td></td>
        <th scope="col">شهري</th>
        <th scope="col">٣ شهور</th>
        <th scope="col">سنوي</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">السعر</th>
        <td>٥٠٠ ج</td>
        <td>١٣٠٠ ج</td>
        <td>٤٥٠٠ ج</td>
      </tr>
      <tr>
        <th scope="row">حصص مع مدرب</th>
        <td>٢</td>
        <td>٨</td>
        <td>٤٠</td>
      </tr>
      <tr>
        <th scope="row">الساونا</th>
        <td><span class="no" aria-hidden="true">✗</span><span class="visually-hidden">مش موجود</span></td>
        <td><span class="yes" aria-hidden="true">✓</span><span class="visually-hidden">موجود</span></td>
        <td><span class="yes" aria-hidden="true">✓</span><span class="visually-hidden">موجود</span></td>
      </tr>
      <tr>
        <th scope="row">تجميد الاشتراك</th>
        <td><span class="no" aria-hidden="true">✗</span><span class="visually-hidden">مش موجود</span></td>
        <td><span class="no" aria-hidden="true">✗</span><span class="visually-hidden">مش موجود</span></td>
        <td><span class="yes" aria-hidden="true">✓</span><span class="visually-hidden">موجود</span></td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td></td>
        <td><a href="signup.html?plan=month" aria-label="اشترك في الباقة الشهري">اشترك</a></td>
        <td><a href="signup.html?plan=quarter" aria-label="اشترك في باقة ٣ شهور">اشترك</a></td>
        <td><a href="signup.html?plan=year" aria-label="اشترك في الباقة السنوي">اشترك</a></td>
      </tr>
    </tfoot>
  </table>
  <section aria-labelledby="pool">
    <h2 id="pool">مواعيد الحمام</h2>
    <dl>
      <div><dt>رجالة</dt><dd>من ٦ الصبح لـ ١٠ الصبح</dd></div>
      <div><dt>ستات</dt><dd>من ١١ الصبح لـ ٣ العصر</dd></div>
      <div><dt>عائلات</dt><dd>من ٥ العصر لـ ١٠ بالليل</dd></div>
    </dl>
  </section>
</main>
<footer>
  <p>جيم الموجة، ٣ شارع الشط. مفتوح كل يوم من ٦ الصبح لـ ١١ بالليل.</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** تلات سبّاحين في تلات حارات، وتحتهم الجدول: أسامي الباقات مكعبات بيضا، وتحت كل واحدة حارة زرقا فيها السعر والحصص والعلامات، وبين الحارات حبل عوامات، وفي الآخر «اشترك» تحت كل حارة.

**ليه كل حتة:**

- [[<caption>]] اسم الجدول. قارئ الشاشة بيقوله أول ما يدخل الجدول.
- [[<th scope="col">]] لأسامي الباقات و [[<th scope="row">]] لأسامي المميزات: كده كل خلية ليها عنوانين، وقارئ الشاشة وانت ماشي في الجدول بيقول «سنوي، الساونا، موجود».
- الخانة الفاضية اللي فوق على اليمين [[<td>]] مش [[<th>]]: هي مش عنوان لحاجة. ولازم تتكتب حتى لو فاضية، وإلا كل الأسامي هتتزق خانة (أول غلطة في الجدول تحت).
- ✓ و ✗ عليهم [[aria-hidden="true"]]، وجنبهم كلام مخفي بالشكل بس. جرّبت من غيره: خلايا الساونا التلاتة طلعوا [[cell]] من غير أي كلام، يعني اللي مش شايف ميعرفش مين فيها ساونا.
- [[<tfoot>]] للينكات: صف تحت كل الأعمدة. وكل لينك عليه [[aria-label]] باسم الباقة، عشان اللي بيعرض لستة اللينكات ميلاقيش «اشترك» تلات مرات ومش عارف أنهي.
- [[signup.html?plan=year]]: صفحة واحدة، واللي بعد [[?]] بيقولها جاي من أنهي باقة. تلات سطور سكربت في آخرها بيقروه ويعلّموا على الاختيار.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| «شهري» فوق أسامي المميزات، وآخر حارة من غير اسم | نسيت الـ [[<td>]] الفاضية في أول صف العناوين. الـ validator بيحذّر: [[A table row was 4 columns wide and exceeded the column count established by the first row (3)]] | [[<td></td>]] قبل أول [[<th>]] |
| أسامي المميزات نزلت الماية (لونها أزرق زي الخلايا) | مكتوبة [[<td>]]. في شجرة الـ accessibility كل واحدة بقت [[cell]] بدل [[rowheader]] | [[<th scope="row">]] |
| الاسم ظاهر في مكانه، والـ validator بيقول [[Element “caption” not allowed as child of element “table” in this context]] | الـ [[<caption>]] مكتوب بعد الـ [[<thead>]]. الشكل مبيتغيّرش، فمش هتعرف من غير الـ validator | أول حاجة جوه [[<table>]] |

~~~text الناتج (Chrome 159، شجرة الـ accessibility)
table "قارن الباقات التلاتة"
  cell (فاضية)   columnheader "شهري"   columnheader "٣ شهور"   columnheader "سنوي"
  rowheader "السعر"           cell "٥٠٠ ج"     cell "١٣٠٠ ج"    cell "٤٥٠٠ ج"
  rowheader "حصص مع مدرب"    cell "٢"          cell "٨"          cell "٤٠"
  rowheader "الساونا"         cell "مش موجود"  cell "موجود"     cell "موجود"
  rowheader "تجميد الاشتراك"  cell "مش موجود"  cell "مش موجود"  cell "موجود"
  cell "اشترك في الباقة الشهري"   cell "اشترك في باقة ٣ شهور"   cell "اشترك في الباقة السنوي"
signup.html?plan=year      الاختيار المتعلّم عليه: year
عرض 360                     الأربع أعمدة ظاهرين، و scrollWidth = 360
axe: 0 violations   الـ validator: مفيش رسايل
~~~` },
        { lvl: 'صغير', dir: "clinic-hours", site: 1, pic: "clinic-hours", t: R`مواعيد عيادة على الموبايل`, what: R`«عيادات النبض» (اسم متخيل) فيها خمس دكاترة، وكل واحد له أيامه. الجدول ٨ أعمدة، والناس بتفتحه من الموبايل. المصمم سلّمك الشكل في [[css/site.css]] وصور الدكاترة، وساب اللي بيخلي الجدول يشتغل على الموبايل ليك: ملف [[css/table.css]] انت اللي بتكتبه.
• [[index.html]]: الهيدر، والجدول، وقسم «قبل ما تيجي» بقايمة. وفي الـ [[head]] لينكين CSS: [[site.css]] وبعده [[table.css]].
• الجدول: عمود لكل يوم بـ [[scope="col"]]، وصف لكل دكتور بـ [[scope="row"]] فيه صورته واسمه وتخصصه في [[small]]. واليوم اللي مش موجود فيه: خلية [[class="off"]] مكتوب فيها «إجازة».
• الجدول جوه [[<div class="scroll">]] عليه [[tabindex="0"]] و [[role="region"]] و [[aria-labelledby]] بيشاور على الـ [[caption]].
• [[table.css]]: الصندوق بيعمل scroll بالعرض ([[overflow-x: auto]])، والجدول [[min-width: 820px]]، واسم الدكتور [[position: sticky]] على [[inset-inline-start: 0]].
من درس «جدول responsive».`, tree: R`clinic-hours/ | فولدر العيادات
  index.html | المواعيد، انت اللي بتكتبها
  css/ | ملفات الشكل، وبقوا ملفين
    site.css | شكل الموقع، من المصمم | متعدّلش فيه: لو بعتلك نسخة أحدث هتحطها مكانه من غير ما تخاف على شغلك
    table.css | سلوك الجدول، انت اللي بتكتبه | لوحده عشان تعرف إيه بتاعك، وبعد site.css في الـ head عشان لو الاتنين قالوا حاجتين يكسب هو
  images/ | الصور
    logo.svg | اللوجو
    pulse.svg | خط رسم القلب، خلفية الهيدر
    paper.svg | مربع من ورق رسم القلب، والـ CSS بيكرره
    salma.svg | د. سلمى
    karim.svg | د. كريم
    hala.svg | د. هالة
    sherif.svg | د. شريف
    nada.svg | د. ندى`, done: R`على 360 الصفحة مفيهاش scroll أفقي ([[document.documentElement.scrollWidth]] = 360) والجدول بس اللي بيتحرك، واسم الدكتور فاضل مكانه وانت بتتحرك. و Tab بيقف على الصندوق (برواز أزرق) والأسهم بتحرّكه.`, ready: R`فك فولدر [[clinic-hours]]، واعمل جواه [[index.html]]، وجوه [[css]] اعمل ملف فاضي اسمه [[table.css]]. اكتب الـ HTML الأول وافتحه على عرض 360: هتشوف المشكلة بعينك، وبعدين اكتب [[table.css]] وحلّها.

~~~css css/site.css
/* تصميم عيادات النبض: ورق رسم القلب ورا، وشاشة الجهاز فوق. */
:root { --ink: #1f2a33; --red: #b3202e; --pink: #fbe4e0; --green: #1f6b45 }
* { box-sizing: border-box }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: url("../images/paper.svg"); color: var(--ink); font: 17px/1.7 "Segoe UI", Tahoma, sans-serif }
h1, h2, p, ul { margin: 0 }
img { display: block; max-width: 100% }
a { color: var(--red) }
:focus-visible { outline: 4px solid #1668c7; outline-offset: 3px }

/* الهيدر: شاشة جهاز رسم القلب */
header { padding: 14px max(16px, calc(50% - 540px)) 0; background: var(--ink) url("../images/pulse.svg") center bottom 6px / 1200px auto no-repeat; color: #fff }
header > p { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid #4a5863; font-size: 20px; font-weight: 800 }
header > p a { margin-inline-start: auto; color: #fff; font-size: 16px; font-weight: 400 }
h1 { padding-top: 20px; font-size: clamp(32px, 5vw, 50px); font-weight: 900; line-height: 1.3 }
h1 + p { max-width: 54ch; padding-bottom: 176px; color: #d3dbe1; font-size: 18px; font-weight: 400 }

main { width: min(1080px, 100% - 24px); margin: -26px auto 0; padding-bottom: 56px }

/* الجدول */
table { width: 100%; background: #fff; border-collapse: collapse }
caption { padding: 16px 18px; background: var(--red); color: #fff; font-size: 19px; font-weight: 800; text-align: start }
th, td { padding: 12px; border-bottom: 1px solid #ecd6d2; text-align: center }
thead th { background: var(--pink); font-weight: 800 }
thead th:first-child { text-align: start }
tbody th { background: #fff; text-align: start; line-height: 1.4 }
tbody th img { float: inline-start; width: 46px; margin-inline-end: 12px }
tbody th small { display: block; color: #5b6771; font-size: 14px; font-weight: 400 }
tbody td { color: var(--green); font-size: 18px; font-weight: 800; font-variant-numeric: tabular-nums }
tbody td.off { background: #faf6f5; color: #6b6461; font-size: 15px; font-weight: 400 }

section { margin-top: 30px; padding: 22px 26px; background: #fff; border-top: 5px solid var(--red) }
h2 { font-size: 23px; line-height: 1.4 }
ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(270px, 100%), 1fr)); gap: 4px 40px; padding: 8px 20px 0 0 }
li { padding: 3px 0 }
li::marker { color: var(--red) }

footer { margin-top: auto; padding: 20px max(16px, calc(50% - 540px)); background: var(--ink); color: #d3dbe1 }

@media (max-width: 640px) {
  header { background-size: 760px auto }
  h1 + p { padding-bottom: 136px }
  tbody th img { float: none; width: 40px; margin: 0 0 4px }
}
~~~

~~~svg images/hala.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <circle cx="48" cy="48" r="48" fill="#ffe6b8"/><path d="M14 90c2-22 16-30 34-30s32 8 34 30a48 48 0 0 1-68 0z" fill="#fff"/><path d="M38 60h20l-10 20z" fill="#c77a1b"/><path d="M40 50h16v12l-8 8-8-8z" fill="#c98a5b"/><ellipse cx="48" cy="38" rx="15" ry="18" fill="#c98a5b"/><path d="M48 12c-16 0-20 12-19 26 0 10-1 18-5 24 8 2 12-2 14-6-6-6-6-14-5-22 8 0 16-4 20-10 4 6 8 8 10 10 1 8 1 16-5 22 2 4 6 8 14 6-4-6-5-14-5-24 1-14-3-26-19-26z" fill="#6b3a24"/><path d="M42 39v2M54 39v2" stroke="#2b1c18" stroke-width="3" stroke-linecap="round"/><path d="M42 47q6 5 12 0" stroke="#2b1c18" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M36 62c-6 10-2 18 4 20" stroke="#1f2a33" stroke-width="3" fill="none"/><circle cx="41" cy="83" r="4" fill="#1f2a33"/>
</svg>
~~~

~~~svg images/karim.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <circle cx="48" cy="48" r="48" fill="#cfe6d6"/><path d="M14 90c2-22 16-30 34-30s32 8 34 30a48 48 0 0 1-68 0z" fill="#fff"/><path d="M38 60h20l-10 20z" fill="#2f6b4f"/><path d="M40 50h16v12l-8 8-8-8z" fill="#b97b50"/><ellipse cx="48" cy="38" rx="15" ry="18" fill="#b97b50"/><path d="M32 34c-2-18 8-22 17-22s18 4 15 22c-3-8-6-10-16-10s-13 2-16 10z" fill="#2b1c18"/><path d="M34 44c2 14 8 16 14 16s12-2 14-16c0 8-6 8-14 6-8 2-14 2-14-6z" fill="#2b1c18"/><path d="M42 39v2M54 39v2" stroke="#2b1c18" stroke-width="3" stroke-linecap="round"/><path d="M42 47q6 5 12 0" stroke="#2b1c18" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M36 62c-6 10-2 18 4 20" stroke="#1f2a33" stroke-width="3" fill="none"/><circle cx="41" cy="83" r="4" fill="#1f2a33"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect width="96" height="96" rx="22" fill="#b3202e"/><path d="M12 52h20l8-22 14 42 10-28 5 8h15" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
~~~

~~~svg images/nada.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <circle cx="48" cy="48" r="48" fill="#f6cfe0"/><path d="M14 90c2-22 16-30 34-30s32 8 34 30a48 48 0 0 1-68 0z" fill="#fff"/><path d="M38 60h20l-10 20z" fill="#2f6b4f"/><path d="M40 50h16v12l-8 8-8-8z" fill="#8d5a3a"/><ellipse cx="48" cy="38" rx="15" ry="18" fill="#8d5a3a"/><path d="M48 12c-20 0-26 16-25 32 1 12 6 20 14 24-4-8-7-18-7-28 0-12 7-18 18-18s18 6 18 18c0 10-3 20-7 28 8-4 13-12 14-24 1-16-5-32-25-32z" fill="#2f6b4f"/><path d="M34 62q14 12 28 0l4 10q-18 12-36 0z" fill="#2f6b4f"/><path d="M42 39v2M54 39v2" stroke="#2b1c18" stroke-width="3" stroke-linecap="round"/><path d="M42 47q6 5 12 0" stroke="#2b1c18" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M36 62c-6 10-2 18 4 20" stroke="#1f2a33" stroke-width="3" fill="none"/><circle cx="41" cy="83" r="4" fill="#1f2a33"/>
</svg>
~~~

~~~svg images/paper.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60">
  <rect width="60" height="60" fill="#fff6f4"/><path d="M12 0v60M24 0v60M36 0v60M48 0v60M0 12h60M0 24h60M0 36h60M0 48h60" stroke="#fbe4e0"/><path d="M0 0v60M0 0h60" stroke="#f5cdc7" stroke-width="2"/>
</svg>
~~~

~~~svg images/pulse.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 170" width="1200" height="170">
  <path d="M-20 96h60l12-14 12 14h16l8 10 14-86 16 122 12-46h18q16-34 34 0h60l12-14 12 14h16l8 10 14-86 16 122 12-46h18q16-34 34 0h60l12-14 12 14h16l8 10 14-86 16 122 12-46h18q16-34 34 0h60l12-14 12 14h16l8 10 14-86 16 122 12-46h18q16-34 34 0h60l12-14 12 14h16l8 10 14-86 16 122 12-46h18q16-34 34 0h60l12-14 12 14h16l8 10 14-86 16 122 12-46h18q16-34 34 0h60" fill="none" stroke="#5be08a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/salma.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <circle cx="48" cy="48" r="48" fill="#ffd9d2"/><path d="M14 90c2-22 16-30 34-30s32 8 34 30a48 48 0 0 1-68 0z" fill="#fff"/><path d="M38 60h20l-10 20z" fill="#b3202e"/><path d="M40 50h16v12l-8 8-8-8z" fill="#d9a077"/><ellipse cx="48" cy="38" rx="15" ry="18" fill="#d9a077"/><path d="M48 12c-20 0-26 16-25 32 1 12 6 20 14 24-4-8-7-18-7-28 0-12 7-18 18-18s18 6 18 18c0 10-3 20-7 28 8-4 13-12 14-24 1-16-5-32-25-32z" fill="#b3202e"/><path d="M34 62q14 12 28 0l4 10q-18 12-36 0z" fill="#b3202e"/><path d="M42 39v2M54 39v2" stroke="#2b1c18" stroke-width="3" stroke-linecap="round"/><path d="M42 47q6 5 12 0" stroke="#2b1c18" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M36 62c-6 10-2 18 4 20" stroke="#1f2a33" stroke-width="3" fill="none"/><circle cx="41" cy="83" r="4" fill="#1f2a33"/>
</svg>
~~~

~~~svg images/sherif.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <circle cx="48" cy="48" r="48" fill="#d7dde3"/><path d="M14 90c2-22 16-30 34-30s32 8 34 30a48 48 0 0 1-68 0z" fill="#fff"/><path d="M38 60h20l-10 20z" fill="#1f2a33"/><path d="M40 50h16v12l-8 8-8-8z" fill="#e0ac84"/><ellipse cx="48" cy="38" rx="15" ry="18" fill="#e0ac84"/><path d="M31 36c-1-6 0-10 2-13l2 9zM65 36c1-6 0-10-2-13l-2 9z" fill="#9aa4ad"/><path d="M36 36h10v8H36zM50 36h10v8H50zM46 39h4" fill="none" stroke="#1f2a33" stroke-width="2.5"/><path d="M40 47q8-5 16 0-8 4-16 0z" fill="#9aa4ad"/><path d="M42 39v2M54 39v2" stroke="#2b1c18" stroke-width="3" stroke-linecap="round"/><path d="M42 47q6 5 12 0" stroke="#2b1c18" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M36 62c-6 10-2 18 4 20" stroke="#1f2a33" stroke-width="3" fill="none"/><circle cx="41" cy="83" r="4" fill="#1f2a33"/>
</svg>
~~~`, sol: R`~~~live 880 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مواعيد الدكاترة | عيادات النبض</title>
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/table.css">
</head>
<body>
<header>
  <p><img src="images/logo.svg" alt="" width="44" height="44"> عيادات النبض <a href="tel:+200000000000">احجز بالتليفون</a></p>
  <h1>مواعيد الدكاترة</h1>
  <p>خمس تخصصات تحت سقف واحد. شوف يوم الدكتور قبل ما تنزل من البيت.</p>
</header>
<main>
  <div class="scroll" role="region" aria-labelledby="cap" tabindex="0">
    <table>
      <caption id="cap">مواعيد الأسبوع</caption>
      <thead>
        <tr>
          <th scope="col">الدكتور</th>
          <th scope="col">السبت</th>
          <th scope="col">الحد</th>
          <th scope="col">الاتنين</th>
          <th scope="col">التلات</th>
          <th scope="col">الأربع</th>
          <th scope="col">الخميس</th>
          <th scope="col">الجمعة</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row"><img src="images/salma.svg" alt="" width="46" height="46"> د. سلمى فؤاد <small>قلب</small></th>
          <td>٥–٩</td>
          <td class="off">إجازة</td>
          <td>٥–٩</td>
          <td class="off">إجازة</td>
          <td>٥–٩</td>
          <td>١٠–٢</td>
          <td class="off">إجازة</td>
        </tr>
        <tr>
          <th scope="row"><img src="images/karim.svg" alt="" width="46" height="46"> د. كريم ناجي <small>عظام</small></th>
          <td class="off">إجازة</td>
          <td>٤–٨</td>
          <td class="off">إجازة</td>
          <td>٤–٨</td>
          <td class="off">إجازة</td>
          <td>٤–٨</td>
          <td class="off">إجازة</td>
        </tr>
        <tr>
          <th scope="row"><img src="images/hala.svg" alt="" width="46" height="46"> د. هالة سمير <small>جلدية</small></th>
          <td>١٠–٢</td>
          <td>١٠–٢</td>
          <td>١٠–٢</td>
          <td class="off">إجازة</td>
          <td>٦–١٠</td>
          <td class="off">إجازة</td>
          <td class="off">إجازة</td>
        </tr>
        <tr>
          <th scope="row"><img src="images/sherif.svg" alt="" width="46" height="46"> د. شريف منير <small>باطنة</small></th>
          <td>٦–١٠</td>
          <td class="off">إجازة</td>
          <td>٦–١٠</td>
          <td>٦–١٠</td>
          <td class="off">إجازة</td>
          <td>٦–١٠</td>
          <td class="off">إجازة</td>
        </tr>
        <tr>
          <th scope="row"><img src="images/nada.svg" alt="" width="46" height="46"> د. ندى جلال <small>أطفال</small></th>
          <td>٤–٨</td>
          <td>٤–٨</td>
          <td class="off">إجازة</td>
          <td>١٠–٢</td>
          <td>٤–٨</td>
          <td>٤–٨</td>
          <td>٥–٨</td>
        </tr>
      </tbody>
    </table>
  </div>
  <section aria-labelledby="before">
    <h2 id="before">قبل ما تيجي</h2>
    <ul>
      <li>اوصل قبل ميعادك بعشر دقايق.</li>
      <li>هات آخر تحاليل وأشعة عندك، حتى لو قديمة.</li>
      <li>لو مش هتقدر تيجي، كلّمنا قبلها بيوم.</li>
    </ul>
  </section>
</main>
<footer>
  <p>عيادات النبض، ١٥ شارع السلام، الدور التالت. الطوارئ مش بالحجز.</p>
</footer>
</body>
</html>
~~~

~~~css css/table.css
/* الصندوق ده بس اللي بيتحرك بالعرض، مش الصفحة */
.scroll { overflow-x: auto; background: white; }
.scroll:focus-visible { outline: 4px solid #1668c7; outline-offset: 3px; }

/* كل كلمة على سطر واحد، فالجدول بيبقى أعرض من الموبايل */
.scroll table { min-width: 820px; border-collapse: separate; border-spacing: 0; }
.scroll th, .scroll td { white-space: nowrap; }

/* اسم الدكتور بيفضل مكانه، والأيام بتعدّي تحته */
tbody th, thead th:first-child {
  position: sticky;
  inset-inline-start: 0;
  border-inline-end: 2px solid #b3202e;
}
thead th:first-child { z-index: 1; }
~~~

**هتشوف إيه:** خط رسم قلب أخضر على شاشة غامقة، وتحته الجدول على ورق رسم قلب. على الكمبيوتر الأسبوع كله ظاهر. على «موبايل» الدكتور وجنبه السبت والحد وحتة من الاتنين، والحتة المقصوصة دي بتقول للقارئ إن فيه حاجة يسحبها.

**ليه كده:**

- **[[overflow-x: auto]] على الـ [[div]]، مش على الجدول ولا الصفحة:** الجدول عرضه 820، والصندوق بس اللي بيعمل scroll. الصفحة عرضها 360 زي ما هي.
- **[[tabindex="0"]]:** عشان اللي بالكيبورد يقف على الصندوق ويحرّكه بالأسهم. جرّبت أشيله في Chrome 159 والصندوق فضل بياخد focus، لأن Chrome بقى بيعمل كده لوحده للصندوق اللي بيعمل scroll ومفيهوش حاجة بتاخد focus. مش كل المتصفحات كده، فاكتبها. و [[role="region"]] و [[aria-labelledby]] بيدّوه اسم، عشان قارئ الشاشة يقول واقف على إيه.
- **[[position: sticky]] و [[inset-inline-start: 0]]:** [[inset-inline-start]] معناها «أول السطر»: يمين في العربي وشمال في الإنجليزي.
- **[[z-index: 1]] على خانة «الدكتور»:** هي لازقة وجنبها عناوين الأيام، فلازم تبقى فوقهم.
- **[[border-collapse: separate]]:** مع [[collapse]] الخط الأحمر اللي جنب الاسم اختفى وانت بتسحب (جرّبتها). الحدود المشتركة بتتبع الجدول، مش الخلية اللازقة.
- **[[white-space: nowrap]]:** «١٠–٢» و «د. سلمى فؤاد» كل واحدة على سطر.
- **«إجازة» مكتوبة مش خانة فاضية:** الخانة الفاضية ممكن تتفهم «نسينا نكتب».
- صورة الدكتور [[alt=""]]: اسمه مكتوب جنبها، ولو اتوصفت هيتقري مرتين.

**فخ اتقاس:** في صفحة [[dir="rtl"]] الـ [[scrollLeft]] بيبدأ من [[0]] ويروح **بالسالب**: بعد ٣ أسهم بقى [[-120]]. لو كتبت JavaScript بيقول «لو [[scrollLeft > 0]] يبقى المستخدم اتحرك»، مش هيشتغل في العربي أبدًا. استخدم [[Math.abs(box.scrollLeft)]].

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| الصفحة كلها بتتحرك بالعرض، والهيدر مقصوص ([[scrollWidth]] = 832 على شاشة 360) | الجدول عليه [[min-width]] ومفيش [[overflow-x: auto]] على الصندوق | [[overflow-x: auto]] على [[.scroll]] |
| المواعيد باينة من ورا اسم الدكتور وراكبة عليه | الخلية اللازقة من غير لون. هنا [[site.css]] حاطط [[background: #fff]]. جرّبت أشيله | [[background]] على كل خلية لازقة |
| اسم الدكتور بيتحرك مع الأيام | [[left: 0]] بدل [[inset-inline-start: 0]]: الاسم في العربي على اليمين، فـ [[left]] مش ناحيته | [[inset-inline-start: 0]] |

~~~text الناتج (Chrome 159، موبايل 360)
الصفحة                scrollWidth = 360 من 360 (مفيش scroll أفقي)
الصندوق               scrollWidth = 820 جوه 336
Tab                   الـ focus على .scroll
٣ ضغطات سهم شمال      scrollLeft = -120
اسم الدكتور           حافته عند 348 قبل وبعد
السبت                 حافته اتحركت من 193 لـ 313 (دخل تحت عمود الاسم)
على 1200              الجدول 1080 جوه 1080، الأسبوع كله ظاهر
axe: 0 violations     الـ validator: مفيش رسايل
~~~` },
        { lvl: 'صغير', dir: "progress-report", site: 1, pic: "progress-report", t: R`تقرير تقدّم مشروع: كروت أرقام وجدول بأشرطة`, what: R`«رسمة» (اسم متخيل) برنامج رسوم متحركة لسه بيتبني، والفريق بيبعت كل أسبوع تقرير من صفحة واحدة: وصلنا لفين؟ نمط أي فريق هيطلبه منك. HTML و CSS بس، من غير JavaScript. المصمم سلّمك الألوان والكادرات في [[css/site.css]]، والشغل اللي الدرس عليه في ملف [[css/report.css]] بتكتبه انت:
• [[index.html]]: الهيدر بصورة البرنامج، و ٤ كروت أرقام في [[<ul class="kpis">]]، والجدول، و «الأسبوع الجاي» في [[ol]].
• الكروت grid بـ [[auto-fit]] و [[minmax(min(150px, 100%), 1fr)]].
• الجدول: اسم الجزء [[<th scope="row">]]، وشريط تقدّم، والاختبارات [[class="num"]]، وشارة حالة [[class="badge done"]] أو [[doing]] أو [[todo]].
• الشريط عرضه جاي من رقم مكتوب في الـ HTML نفسه: [[style="--p: 85"]] و [[width: calc(var(--p) * 1%)]]، والرقم مكتوب جنبه كلام.
من دروس «table» و «جدول responsive».`, tree: R`progress-report/ | فولدر التقرير
  index.html | التقرير، انت اللي بتكتبه | الأرقام كلها هنا: تقرير الأسبوع الجاي نسخة منه بأرقام جديدة
  css/ | ملفات الشكل
    site.css | ألوان البرنامج وكادرات الفيلم، من المصمم
    report.css | الكروت والشرايط، انت اللي بتكتبه | مفيهوش ولا رقم من التقرير، فمش هيتلمس الأسبوع الجاي
  images/ | الرسومات
    logo.svg | لوجو رسمة
    studio.svg | شاشة البرنامج: كورة بتنط والتايم لاين تحتها`, done: R`تغيير [[--p]] في سطر واحد في الـ HTML بيغيّر طول الشريط ده بس (من غير ما تلمس الـ CSS). والشرايط 100% و 85% و 70% و 40% و 0% من عرض مكانها. والكروت ٤ جنب بعض على 800، واتنين في السطر على 360 من غير scroll أفقي. و axe صفر violations (التباين كمان على الخلفية الغامقة).`, ready: R`فك فولدر [[progress-report]]، واعمل جواه [[index.html]]، وجوه [[css]] ملف [[report.css]]. في الـ [[head]] لينكين: [[css/site.css]] وبعده [[css/report.css]].

~~~css css/site.css
/* تصميم تقرير «رسمة»: ألوان برنامج رسوم متحركة، والكروت كادرات فيلم */
:root { --bg: #1c1e24; --panel: #2a2d35; --edge: #3f4450; --text: #f0ede6; --soft: #b9beca; --lime: #d4f55c; --sky: #58c4ff; --coral: #ff7a5c }
* { box-sizing: border-box }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: var(--bg); color: var(--text); font: 17px/1.7 "Segoe UI", Tahoma, sans-serif }
h1, h2, p, ul, ol { margin: 0 }
img { display: block; max-width: 100%; height: auto }
a { color: var(--sky) }
:focus-visible { outline: 3px solid var(--lime); outline-offset: 3px }

/* الهيدر: الكلام في ناحية وشاشة البرنامج في الناحية التانية */
header { display: grid; grid-template-columns: 1.1fr 1fr; align-items: center; gap: 12px 56px; width: min(1080px, 100% - 32px); margin: 0 auto; padding: 44px 0 40px }
header > * { grid-column: 1 }
header > p:first-child { display: flex; align-items: center; gap: 12px; font-size: 20px; font-weight: 800; align-self: end }
h1 { font-size: clamp(36px, 5.4vw, 62px); font-weight: 900; line-height: 1.2 }
header > p:last-of-type { align-self: start; color: var(--soft); font-size: 18px }
header > img { grid-column: 2; grid-row: 1 / 4 }

main { width: min(1080px, 100% - 32px); margin: 0 auto; padding-bottom: 64px }

/* الكروت: كادرات فيلم بخرومه */
.kpis { padding: 0; list-style: none }
.kpis li { padding: 30px 18px 26px; background: radial-gradient(circle, var(--bg) 0 4.5px, transparent 5px) 0 5px / 22px 14px repeat-x, radial-gradient(circle, var(--bg) 0 4.5px, transparent 5px) 0 calc(100% - 5px) / 22px 14px repeat-x, var(--panel) }
.kpis b { display: block; color: var(--lime); font-size: 42px; font-weight: 900; line-height: 1.25; font-variant-numeric: tabular-nums }
.kpis li:nth-child(2) b { color: var(--sky) }
.kpis li:nth-child(3) b { color: #ffd166 }
.kpis li:nth-child(4) b { color: #ff9c85 }
.kpis span { color: var(--soft) }

/* الجدول: تايم لاين، وكل صف طبقة */
table { width: 100%; margin-top: 44px; border-collapse: collapse; background: var(--panel) }
caption { padding-bottom: 12px; font-size: 25px; font-weight: 900; text-align: start }
th, td { padding: 13px 16px; border-bottom: 2px solid var(--bg); text-align: start }
thead th { background: var(--edge); color: var(--text); font-size: 15px; font-weight: 600 }
tbody th { font-weight: 700 }
thead th:nth-child(2) { width: 44% }
.num { text-align: end; font-variant-numeric: tabular-nums }
.meter { display: flex; align-items: center; gap: 14px }
.meter span { min-width: 3.2em; font-weight: 700; font-variant-numeric: tabular-nums }
.meter i { flex: 1; height: 22px; border-radius: 5px; background: repeating-linear-gradient(to left, transparent 0 calc(10% - 1px), #59606f calc(10% - 1px) 10%) var(--bg); color: var(--sky) }
tr:has(.done) i { color: var(--lime) }
.badge { display: inline-block; padding: 2px 12px; border-radius: 5px; font-size: 15px; font-weight: 800; white-space: nowrap }
.done { background: var(--lime); color: #1c1e24 }
.doing { background: var(--sky); color: #0d2230 }
.todo { box-shadow: inset 0 0 0 2px #8f96a6; color: var(--text) }

section { margin-top: 48px; padding-inline-start: 22px; border-inline-start: 6px solid var(--coral) }
h2 { font-size: 25px; font-weight: 900; line-height: 1.4 }
ol { padding: 6px 22px 0 0 }
li::marker { color: var(--coral); font-weight: 800 }

footer { margin-top: auto; padding: 18px max(16px, calc(50% - 540px)); background: var(--panel); color: var(--soft) }

@media (max-width: 720px) {
  header { grid-template-columns: 1fr; padding: 24px 0 }
  header > img { grid-column: 1; grid-row: auto }
  th, td { padding: 11px 8px; font-size: 15px }
  thead th { font-size: 14px }
  thead th:nth-child(2) { width: auto }
  .kpis li { padding-inline: 12px }
  .meter { flex-direction: column-reverse; align-items: stretch; gap: 3px }
  .meter i { flex: none; height: 14px }
  .badge { padding-inline: 8px; font-size: 14px }
}
@media (max-width: 340px) { main { width: calc(100% - 20px) } th, td { padding-inline: 6px } thead th { font-size: 13px } }
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect width="96" height="96" rx="20" fill="#d4f55c"/><path d="M22 74l6-22 34-34 16 16-34 34z" fill="#1c1e24"/><path d="M28 52l16 16M56 24l16 16" stroke="#d4f55c" stroke-width="4"/><circle cx="74" cy="74" r="8" fill="#ff7a5c"/>
</svg>
~~~

~~~svg images/studio.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400">
  <rect width="640" height="400" rx="16" fill="#2a2d35"/><path d="M0 16A16 16 0 0 1 16 0h608a16 16 0 0 1 16 16v26H0z" fill="#383c47"/><g fill="#ff7a5c"><circle cx="24" cy="21" r="6"/></g><circle cx="44" cy="21" r="6" fill="#ffd166"/><circle cx="64" cy="21" r="6" fill="#d4f55c"/>
  <rect x="70" y="54" width="556" height="214" fill="#f4f1ea"/><path d="M70 268V240h556v28z" fill="#e0dbcf"/><path d="M566 236Q386-90 206 236" fill="none" stroke="#9a9486" stroke-width="3" stroke-dasharray="4 9"/><g transform="translate(566 236) scale(1 1)" opacity="0.14"><circle r="34" fill="#ff7a5c"/><circle cx="-11" cy="-12" r="8" fill="#ffc0b0"/></g><g transform="translate(506 150) scale(1 1)" opacity="0.23"><circle r="34" fill="#ff7a5c"/><circle cx="-11" cy="-12" r="8" fill="#ffc0b0"/></g><g transform="translate(446 96) scale(1 1)" opacity="0.32"><circle r="34" fill="#ff7a5c"/><circle cx="-11" cy="-12" r="8" fill="#ffc0b0"/></g><g transform="translate(386 82) scale(1 1)" opacity="0.41000000000000003"><circle r="34" fill="#ff7a5c"/><circle cx="-11" cy="-12" r="8" fill="#ffc0b0"/></g><g transform="translate(326 104) scale(1 1)" opacity="0.5"><circle r="34" fill="#ff7a5c"/><circle cx="-11" cy="-12" r="8" fill="#ffc0b0"/></g><g transform="translate(266 166) scale(1 1)" opacity="0.59"><circle r="34" fill="#ff7a5c"/><circle cx="-11" cy="-12" r="8" fill="#ffc0b0"/></g><g transform="translate(206 218) scale(1.22 0.74)" opacity="1"><circle r="34" fill="#ff7a5c"/><circle cx="-11" cy="-12" r="8" fill="#ffc0b0"/></g><ellipse cx="206" cy="250" rx="50" ry="7" fill="#b8b1a1"/>
  <g transform="translate(14 60)"><rect width="42" height="200" rx="8" fill="#383c47"/><rect x="5" y="6" width="32" height="32" rx="6" fill="#58c4ff"/><g stroke="#aeb4c2" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M13 30l4-11 9-6 4 5-7 8zM12 68l18-12M12 58l8 14" transform="translate(0 -1)"/><circle cx="21" cy="104" r="9"/><path d="M12 146h18v-16H12zM13 180q8-20 16 0"/></g><path d="M14 29l4-10 9-5 3 5-7 7z" fill="#1c1e24"/></g>
  <g transform="translate(14 280)"><rect width="612" height="106" rx="8" fill="#1c1e24"/><g fill="#6b7182"><path d="M16 0h2v12h-2z"/><path d="M36 0h2v6h-2z"/><path d="M56 0h2v6h-2z"/><path d="M76 0h2v6h-2z"/><path d="M96 0h2v6h-2z"/><path d="M116 0h2v12h-2z"/><path d="M136 0h2v6h-2z"/><path d="M156 0h2v6h-2z"/><path d="M176 0h2v6h-2z"/><path d="M196 0h2v6h-2z"/><path d="M216 0h2v12h-2z"/><path d="M236 0h2v6h-2z"/><path d="M256 0h2v6h-2z"/><path d="M276 0h2v6h-2z"/><path d="M296 0h2v6h-2z"/><path d="M316 0h2v12h-2z"/><path d="M336 0h2v6h-2z"/><path d="M356 0h2v6h-2z"/><path d="M376 0h2v6h-2z"/><path d="M396 0h2v6h-2z"/><path d="M416 0h2v12h-2z"/><path d="M436 0h2v6h-2z"/><path d="M456 0h2v6h-2z"/><path d="M476 0h2v6h-2z"/><path d="M496 0h2v6h-2z"/><path d="M516 0h2v12h-2z"/><path d="M536 0h2v6h-2z"/><path d="M556 0h2v6h-2z"/><path d="M576 0h2v6h-2z"/><path d="M596 0h2v6h-2z"/></g><rect x="60" y="20" width="430" height="20" rx="5" fill="#ff7a5c"/><rect x="180" y="47" width="380" height="20" rx="5" fill="#58c4ff"/><rect x="30" y="74" width="250" height="20" rx="5" fill="#d4f55c"/><g fill="#1c1e24"><path d="M100 24l6 6-6 6-6-6zM220 24l6 6-6 6-6-6zM400 24l6 6-6 6-6-6zM240 51l6 6-6 6-6-6zM460 51l6 6-6 6-6-6zM90 78l6 6-6 6-6-6z"/></g><path d="M330 0v106" stroke="#fff" stroke-width="3"/><path d="M320 0h20l-10 14z" fill="#fff"/></g>
</svg>
~~~`, sol: R`~~~live 880 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>تقرير الأسبوع ٤٧ | رسمة</title>
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/report.css">
</head>
<body>
<header>
  <p><img src="images/logo.svg" alt="" width="46" height="46"> رسمة</p>
  <h1>وصلنا لفين الأسبوع ده؟</h1>
  <p>الأسبوع ٤٧: التايم لاين خلص، والصوت لسه مبدأش.</p>
  <img src="images/studio.svg" alt="شاشة برنامج رسمة: كورة بتنط، وتحتها التايم لاين" width="640" height="400">
</header>
<main>
  <ul class="kpis">
    <li><b>٧٢٪</b> <span>من الميزات خلصت</span></li>
    <li><b>٤٧٨</b> <span>فريم من ٤٨٠ زي المرجع</span></li>
    <li><b>١٢</b> <span>باج اتقفل الأسبوع ده</span></li>
    <li><b>٣</b> <span>لسه مفتوحين</span></li>
  </ul>
  <table>
    <caption>أجزاء البرنامج</caption>
    <thead>
      <tr>
        <th scope="col">الجزء</th>
        <th scope="col">التقدّم</th>
        <th scope="col" class="num">الاختبارات</th>
        <th scope="col">الحالة</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">التايم لاين</th>
        <td><div class="meter"><i style="--p: 100" aria-hidden="true"></i><span>١٠٠٪</span></div></td>
        <td class="num">٤٢</td>
        <td><span class="badge done">خلص</span></td>
      </tr>
      <tr>
        <th scope="row">أدوات الرسم</th>
        <td><div class="meter"><i style="--p: 85" aria-hidden="true"></i><span>٨٥٪</span></div></td>
        <td class="num">٣١</td>
        <td><span class="badge doing">شغالين</span></td>
      </tr>
      <tr>
        <th scope="row">الطبقات</th>
        <td><div class="meter"><i style="--p: 70" aria-hidden="true"></i><span>٧٠٪</span></div></td>
        <td class="num">١٨</td>
        <td><span class="badge doing">شغالين</span></td>
      </tr>
      <tr>
        <th scope="row">التصدير</th>
        <td><div class="meter"><i style="--p: 40" aria-hidden="true"></i><span>٤٠٪</span></div></td>
        <td class="num">٦</td>
        <td><span class="badge doing">شغالين</span></td>
      </tr>
      <tr>
        <th scope="row">الصوت</th>
        <td><div class="meter"><i style="--p: 0" aria-hidden="true"></i><span>٠٪</span></div></td>
        <td class="num">٠</td>
        <td><span class="badge todo">لسه</span></td>
      </tr>
    </tbody>
  </table>
  <section aria-labelledby="next">
    <h2 id="next">الأسبوع الجاي</h2>
    <ol>
      <li>التصدير MP4 يوصل لـ ٧٠٪.</li>
      <li>أول تجربة لتسجيل الصوت جنب التايم لاين.</li>
      <li>نقفل التلات باجات المفتوحين.</li>
    </ol>
  </section>
</main>
<footer>
  <p>كتبته منى سامي يوم <time datetime="2026-11-19">١٩ نوفمبر ٢٠٢٦</time>. المرجع: النسخة ٣ من البرنامج.</p>
</footer>
</body>
</html>
~~~

~~~css css/report.css
/* الكروت: كل ما الشاشة تكفّي زوّد كارت في السطر، ومفيش كارت أضيق من 150px */
.kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 10px;
}

/* الشريط: عرضه من الرقم المكتوب في الـ HTML، يعني style="--p: 85" */
.meter i::before {
  content: "";
  display: block;
  width: calc(var(--p) * 1%);
  height: 100%;
  border-radius: inherit;
  background: currentColor;
}
~~~

**هتشوف إيه:** شاشة برنامج رسوم متحركة فيها كورة بتنط، وتحتها ٤ كادرات فيلم كل واحد فيه رقم كبير. وبعدهم الجدول: كل صف طبقة في التايم لاين، والشريط واقف عند نسبته على مسطرة من ١٠ خانات، ولونه أخضر فاقع لو الجزء خلص.

**ليه كده:**

- **الشريط من متغيّر:** [[style="--p: 85"]] على العنصر، والـ CSS بيقول [[width: calc(var(--p) * 1%)]]. الرقم في مكان واحد، ولما التقرير يتعمل من بيانات (في كورس JavaScript) السكربت هيغيّر [[--p]] بس.
- **[[background: currentColor]]:** لون الشريط هو لون الكلام في العنصر. المصمم مدّي [[.meter i]] لون لبني، ومدّيه أخضر في الصف اللي فيه [[.done]]. فالشريط بيتلوّن لوحده من غير كلاس زيادة.
- **الشريط [[aria-hidden="true"]] والرقم مكتوب جنبه:** الشريط شكل بس، والرقم هو المعلومة. كده قارئ الشاشة بيقرا «٨٥٪» مرة واحدة. (البديل [[<progress>]] أو [[<meter>]]، بس تلوينهم في كل المتصفحات أصعب بكتير.)
- **الكروت [[<ul>]]:** ٤ حاجات من نفس النوع، فهي قايمة. قارئ الشاشة بيقول إنها قايمة من ٤.
- **[[minmax(min(150px, 100%), 1fr)]]:** الكارت ميصغرش عن 150px، و [[min(..., 100%)]] بتمنعه يطلع برّه الشاشة لو هي أضيق منه.
- **الشارة كلام مع اللون:** «خلص» و «شغالين» و «لسه» مكتوبين، فاللي مبيفرّقش بين الأخضر والأزرق فاهم برضه.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| كل الشرايط مليانة للآخر | [[width: var(--p)%]]: الـ CSS مبيلزقش رقم في علامة %، فالسطر كله اتجاهل والعرض فضل كامل | [[calc(var(--p) * 1%)]] |
| شريط واحد بس مليان، والباقي مظبوط | الرقم مكتوب [[--p: 85%]] في الـ HTML، و [[85% * 1%]] مش حسبة مسموحة | الرقم لوحده: [[--p: 85]] |
| الكروت طالعة برّه الشاشة على الموبايل | [[minmax(340px, 1fr)]] من غير [[min(..., 100%)]]: على شاشة 300 الكارت فضل 340 والصفحة بقت 356 | [[minmax(min(340px, 100%), 1fr)]] |

~~~text الناتج (Chrome 159)
عرض الشرايط من مكانها     100% 85% 70% 40% 0%      (على 360 و 800 و 1200)
--p: 85 بقت --p: 60       شريط «أدوات الرسم» بس بقى 60%
الكروت على 800            ٤ أعمدة كل واحد 184.5px
الكروت على 360            عمودين كل واحد 159px، و scrollWidth = 360
axe: 0 violations         الـ validator: مفيش رسايل
~~~` },
        { lvl: 'متوسط', dir: "orders-board", site: 1, pic: "orders-board", t: R`لوحة طلبات لمتجر متخيل`, what: R`«متجر نسمة» (اسم متخيل) بيبيع مراوح أونلاين، وفريق الشحن عايز لوحة واحدة فيها كل الطلبات. المصمم بعت الكراتين والملصق في [[css/site.css]]، وزميلك بعت الطلبات في [[js/orders.js]]. عليك الباقي:
• [[index.html]]: الهيدر، والملخص (كام طلب مدفوع ومستني وملغي) في [[dl]]، والجدول فاضي: العناوين بس، وزرار جوه كل [[th]].
• [[css/board.css]]: صندوق [[max-height: 70vh]] بيعمل scroll، والعناوين لازقة فوق، والصفوف مخططة، والأرقام [[tabular-nums]]، وحالة كل طلب شارة لونها فاتح وكلامها غامق من نفس العيلة.
• [[js/app.js]]: بيرسم الـ ٣٠ طلب، وبيرتّبهم لما تدوس على العنوان، وبيحط [[aria-sort]]، والترتيب كله في الـ URL.
من دروس الوحدة كلها.`, tree: R`orders-board/ | فولدر اللوحة
  index.html | الهيكل: الجدول فيه العناوين بس | الصفوف بتيجي من js، فلو الطلبات زادت الملف ده مش هيتلمس
  css/ | ملفات الشكل
    site.css | الكرتون والملصق، من المصمم
    board.css | الجدول من جوه، انت اللي بتكتبه
  js/ | الكود اللي بيشتغل في المتصفح | نوع تالت من الملفات، فخد فولدر لوحده زي css و images
    orders.js | الطلبات، من زميلك: بيانات بس | البيانات في ملف والكود في ملف: لما الطلبات تيجي من سيرفر، ده بس اللي بيتشال
    app.js | الرسم والترتيب والـ URL، انت اللي بتكتبه
  images/ | الرسومات
    logo.svg | لوجو المتجر
    belt.svg | سير الكراتين، أول الصفحة
    barcode.svg | الباركود اللي تحت الجدول`, done: R`الضغط على «الإجمالي» بيرتب تصاعدي وتاني ضغطة تنازلي، والـ URL بيتغيّر و Back بيرجّع الترتيب اللي قبله، والـ refresh بيفتح على نفس الترتيب، وكل شارة تباينها 4.5:1 أو أكتر في DevTools، والملخص مكتوب فيه ١٥ و ١٠ و ٥، و axe صفر violations.`, ready: R`فك فولدر [[orders-board]]، واعمل جواه [[index.html]]، وجوه [[css]] ملف [[board.css]]، وجوه [[js]] ملف [[app.js]]. في الـ [[head]]: لينك [[site.css]] وبعده [[board.css]]، وبعدهم سكربت [[orders.js]] وبعده [[app.js]]، والاتنين عليهم [[defer]].

~~~css css/site.css
/* تصميم متجر نسمة: كرتون وشريط لازق، والجدول ملصق شحن. الجدول نفسه من جوه في board.css */
:root { --kraft: #dcbb8d; --box: #c4915a; --ink: #2a1d12; --label: #fffdf7; --tape: #b23a26 }
* { box-sizing: border-box }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: var(--kraft); color: var(--ink); font: 16px/1.6 "Segoe UI", Tahoma, sans-serif }
h1, p, dl, dd { margin: 0 }
img { display: block; max-width: 100% }
:focus-visible { outline: 3px solid #1257a8; outline-offset: 3px }

header { background: #f0dfc3 }
header > p { display: flex; align-items: center; gap: 12px; padding: 12px max(16px, calc(50% - 540px)); font-size: 20px; font-weight: 800 }
header > img { width: 100%; height: max(120px, 18.8vw); object-fit: cover; object-position: center bottom }

main { width: min(1080px, 100% - 24px); margin: 0 auto; padding: 28px 0 48px }

/* العنوان والملخص */
.top { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 14px 40px; margin-bottom: 20px }
h1 { font-size: clamp(34px, 5vw, 52px); font-weight: 900; line-height: 1.2 }
dl { display: flex; flex-wrap: wrap; gap: 8px 30px }
dl div { display: flex; align-items: baseline; gap: 8px; padding-top: 4px; border-top: 4px solid var(--ink) }
dd { font-size: 28px; font-weight: 900; line-height: 1.2; font-variant-numeric: tabular-nums }

/* ملصق الشحن: شريط أحمر فوق، وباركود تحت */
.label { background: var(--label); border-top: 12px solid var(--tape); box-shadow: 0 3px 0 var(--box) }
.label > p { display: flex; align-items: center; justify-content: space-between; gap: 20px; padding: 14px 16px; border-top: 2px dashed var(--ink); font-size: 15px }
.label > p img { width: 150px; height: 36px; object-fit: cover }

footer { margin-top: auto; padding: 16px max(16px, calc(50% - 540px)); background: var(--ink); color: #ecd9bb }

@media (max-width: 560px) {
  dl { gap: 8px 18px }
  dd { font-size: 23px }
}
~~~

~~~js js/orders.js
// ٣٠ طلب لمتجر متخيل: نفس شكل الـ JSON اللي السيرفر هيبعته بعدين
const ORDERS = [
  { id: 1001, name: "منى سامي", date: "2026-11-01", items: 1, total: 120, status: "paid" },
  { id: 1002, name: "ياسين طارق", date: "2026-11-01", items: 2, total: 257, status: "pending" },
  { id: 1003, name: "ليلى فؤاد", date: "2026-11-02", items: 3, total: 394, status: "paid" },
  { id: 1004, name: "كريم ناجي", date: "2026-11-02", items: 4, total: 531, status: "cancelled" },
  { id: 1005, name: "هدى رمزي", date: "2026-11-03", items: 1, total: 668, status: "paid" },
  { id: 1006, name: "عمر خالد", date: "2026-11-04", items: 2, total: 805, status: "pending" },
  { id: 1007, name: "سارة علي", date: "2026-11-04", items: 3, total: 942, status: "paid" },
  { id: 1008, name: "آدم شريف", date: "2026-11-05", items: 4, total: 199, status: "pending" },
  { id: 1009, name: "نور حسام", date: "2026-11-05", items: 1, total: 336, status: "paid" },
  { id: 1010, name: "حسن عادل", date: "2026-11-06", items: 2, total: 473, status: "cancelled" },
  { id: 1011, name: "منى سامي", date: "2026-11-07", items: 3, total: 610, status: "paid" },
  { id: 1012, name: "ياسين طارق", date: "2026-11-07", items: 4, total: 747, status: "pending" },
  { id: 1013, name: "ليلى فؤاد", date: "2026-11-08", items: 1, total: 884, status: "paid" },
  { id: 1014, name: "كريم ناجي", date: "2026-11-08", items: 2, total: 141, status: "pending" },
  { id: 1015, name: "هدى رمزي", date: "2026-11-09", items: 3, total: 278, status: "paid" },
  { id: 1016, name: "عمر خالد", date: "2026-11-10", items: 4, total: 415, status: "cancelled" },
  { id: 1017, name: "سارة علي", date: "2026-11-10", items: 1, total: 552, status: "paid" },
  { id: 1018, name: "آدم شريف", date: "2026-11-11", items: 2, total: 689, status: "pending" },
  { id: 1019, name: "نور حسام", date: "2026-11-11", items: 3, total: 826, status: "paid" },
  { id: 1020, name: "حسن عادل", date: "2026-11-12", items: 4, total: 963, status: "pending" },
  { id: 1021, name: "منى سامي", date: "2026-11-13", items: 1, total: 220, status: "paid" },
  { id: 1022, name: "ياسين طارق", date: "2026-11-13", items: 2, total: 357, status: "cancelled" },
  { id: 1023, name: "ليلى فؤاد", date: "2026-11-14", items: 3, total: 494, status: "paid" },
  { id: 1024, name: "كريم ناجي", date: "2026-11-14", items: 4, total: 631, status: "pending" },
  { id: 1025, name: "هدى رمزي", date: "2026-11-15", items: 1, total: 768, status: "paid" },
  { id: 1026, name: "عمر خالد", date: "2026-11-16", items: 2, total: 905, status: "pending" },
  { id: 1027, name: "سارة علي", date: "2026-11-16", items: 3, total: 162, status: "paid" },
  { id: 1028, name: "آدم شريف", date: "2026-11-17", items: 4, total: 299, status: "cancelled" },
  { id: 1029, name: "نور حسام", date: "2026-11-17", items: 1, total: 436, status: "paid" },
  { id: 1030, name: "حسن عادل", date: "2026-11-18", items: 2, total: 573, status: "pending" }
];
~~~

~~~svg images/barcode.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 64" width="220" height="64">
  <path d="M0 0h4v64h-4zM8 0h2v64h-2zM14 0h4v64h-4zM20 0h4v64h-4zM26 0h6v64h-6zM34 0h6v64h-6zM42 0h2v64h-2zM50 0h2v64h-2zM58 0h4v64h-4zM68 0h4v64h-4zM76 0h4v64h-4zM82 0h2v64h-2zM88 0h6v64h-6zM96 0h2v64h-2zM102 0h6v64h-6zM112 0h2v64h-2zM116 0h4v64h-4zM126 0h2v64h-2zM130 0h4v64h-4zM138 0h6v64h-6zM148 0h6v64h-6zM156 0h4v64h-4zM166 0h2v64h-2zM170 0h6v64h-6zM180 0h4v64h-4zM186 0h2v64h-2zM194 0h2v64h-2zM202 0h4v64h-4zM212 0h2v64h-2z" fill="#2a1d12"/>
</svg>
~~~

~~~svg images/belt.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 226" width="1200" height="226">
  <g transform="scale(.75)"><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"><path d="M470 52q40-30 80 0t80-6M500 84q34-24 66 0t70-8M150 40q30-22 60 0t60-6"/></g>
  <g transform="translate(70 124)"><rect width="170" height="120" fill="#b98350"/><path d="M0 0h170v8H0z" fill="#000" opacity=".1"/><rect x="71" width="28" height="120" fill="#e8d9bd"/><g transform="translate(12 60)"><rect width="66" height="46" fill="#fffdf7"/><path d="M8 9h30v5H8zM8 19h42v4H8z" fill="#3b2a1a"/><path d="M8 29v10M12 29v10M18 29v10M21 29v10M27 29v10M33 29v10M36 29v10M42 29v10M48 29v10M54 29v10" stroke="#3b2a1a" stroke-width="2.4"/></g><g transform="translate(118 20)" stroke="#7a4a22" stroke-width="5" fill="none"><path d="M10 34V8M2 16l8-9 8 9M34 34V8M26 16l8-9 8 9M0 42h44"/></g></g><g transform="translate(96 48)"><rect width="120" height="76" fill="#cf9d66"/><path d="M0 0h120v8H0z" fill="#000" opacity=".1"/><rect x="46" width="28" height="76" fill="#e8d9bd"/><g transform="translate(14 16)" fill="#7a4a22"><path d="M4 0h28l-4 20a11 11 0 0 1-20 0zM16 28h4v12h-4zM8 40h20v5H8z"/></g></g>
  <g transform="translate(330 152)"><rect width="150" height="92" fill="#cf9d66"/><path d="M0 0h150v8H0z" fill="#000" opacity=".1"/><rect x="61" width="28" height="92" fill="#c4452f"/><g transform="translate(74 32)"><rect width="66" height="46" fill="#fffdf7"/><path d="M8 9h30v5H8zM8 19h42v4H8z" fill="#3b2a1a"/><path d="M8 29v10M12 29v10M18 29v10M21 29v10M27 29v10M33 29v10M36 29v10M42 29v10M48 29v10M54 29v10" stroke="#3b2a1a" stroke-width="2.4"/></g></g>
  <path d="M560 244V128l-34-26h250l-34 26v116z" fill="#a87440"/><path d="M560 128h182v116H560z" fill="#b98350"/><g transform="translate(651 88)"><path d="M-6 60h12v44H-6zM-34 104h68v12h-68z" fill="#2f4858"/><circle r="62" fill="#eaf4f4"/><g fill="#4f9da6"><path d="M0 0C-30-14-34-46-10-54 8-50 12-24 0 0zM0 0c28-18 58-4 54 20C38 34 14 22 0 0zM0 0c2 32-24 50-42 34C-46 14-24 0 0 0z"/></g><circle r="11" fill="#2f4858"/><circle r="62" fill="none" stroke="#2f4858" stroke-width="7"/><circle r="40" fill="none" stroke="#2f4858" stroke-width="2.5"/></g><path d="M560 150h182v94H560z" fill="#c4915a"/><path d="M560 150h182v8H560z" fill="#000" opacity=".12"/><g transform="translate(576 176)"><rect width="66" height="46" fill="#fffdf7"/><path d="M8 9h30v5H8zM8 19h42v4H8z" fill="#3b2a1a"/><path d="M8 29v10M12 29v10M18 29v10M21 29v10M27 29v10M33 29v10M36 29v10M42 29v10M48 29v10M54 29v10" stroke="#3b2a1a" stroke-width="2.4"/></g><g transform="translate(676 176)" stroke="#7a4a22" stroke-width="5" fill="none"><path d="M10 34V8M2 16l8-9 8 9M34 34V8M26 16l8-9 8 9M0 42h44"/></g>
  <g transform="translate(820 94)"><rect width="120" height="150" fill="#c4915a"/><path d="M0 0h120v8H0z" fill="#000" opacity=".1"/><rect x="46" width="28" height="150" fill="#e8d9bd"/><g transform="translate(10 86)"><rect width="66" height="46" fill="#fffdf7"/><path d="M8 9h30v5H8zM8 19h42v4H8z" fill="#3b2a1a"/><path d="M8 29v10M12 29v10M18 29v10M21 29v10M27 29v10M33 29v10M36 29v10M42 29v10M48 29v10M54 29v10" stroke="#3b2a1a" stroke-width="2.4"/></g><g transform="translate(76 20)" fill="#7a4a22"><path d="M4 0h28l-4 20a11 11 0 0 1-20 0zM16 28h4v12h-4zM8 40h20v5H8z"/></g></g><g transform="translate(960 140)"><rect width="176" height="104" fill="#b98350"/><path d="M0 0h176v8H0z" fill="#000" opacity=".1"/><rect x="74" width="28" height="104" fill="#c4452f"/><g transform="translate(12 42)"><rect width="66" height="46" fill="#fffdf7"/><path d="M8 9h30v5H8zM8 19h42v4H8z" fill="#3b2a1a"/><path d="M8 29v10M12 29v10M18 29v10M21 29v10M27 29v10M33 29v10M36 29v10M42 29v10M48 29v10M54 29v10" stroke="#3b2a1a" stroke-width="2.4"/></g><g transform="translate(116 46)" stroke="#7a4a22" stroke-width="5" fill="none"><path d="M10 34V8M2 16l8-9 8 9M34 34V8M26 16l8-9 8 9M0 42h44"/></g></g><g transform="translate(990 76)"><rect width="96" height="64" fill="#cf9d66"/><path d="M0 0h96v8H0z" fill="#000" opacity=".1"/><rect x="34" width="28" height="64" fill="#e8d9bd"/></g>
  <g transform="translate(1180 158)"><rect width="130" height="86" fill="#cf9d66"/><path d="M0 0h130v8H0z" fill="#000" opacity=".1"/><rect x="51" width="28" height="86" fill="#e8d9bd"/><g transform="translate(12 34)"><rect width="66" height="46" fill="#fffdf7"/><path d="M8 9h30v5H8zM8 19h42v4H8z" fill="#3b2a1a"/><path d="M8 29v10M12 29v10M18 29v10M21 29v10M27 29v10M33 29v10M36 29v10M42 29v10M48 29v10M54 29v10" stroke="#3b2a1a" stroke-width="2.4"/></g></g><g transform="translate(1350 108)"><rect width="180" height="136" fill="#b98350"/><path d="M0 0h180v8H0z" fill="#000" opacity=".1"/><rect x="76" width="28" height="136" fill="#c4452f"/><g transform="translate(12 80)"><rect width="66" height="46" fill="#fffdf7"/><path d="M8 9h30v5H8zM8 19h42v4H8z" fill="#3b2a1a"/><path d="M8 29v10M12 29v10M18 29v10M21 29v10M27 29v10M33 29v10M36 29v10M42 29v10M48 29v10M54 29v10" stroke="#3b2a1a" stroke-width="2.4"/></g><g transform="translate(136 24)" fill="#7a4a22"><path d="M4 0h28l-4 20a11 11 0 0 1-20 0zM16 28h4v12h-4zM8 40h20v5H8z"/></g><g transform="translate(122 84)" stroke="#7a4a22" stroke-width="5" fill="none"><path d="M10 34V8M2 16l8-9 8 9M34 34V8M26 16l8-9 8 9M0 42h44"/></g></g><g transform="translate(1390 50)"><rect width="90" height="58" fill="#cf9d66"/><path d="M0 0h90v8H0z" fill="#000" opacity=".1"/><rect x="31" width="28" height="58" fill="#e8d9bd"/></g><rect y="244" width="1600" height="26" fill="#2b2f33"/><path d="M0 244h1600v5H0z" fill="#4a5056"/><g fill="#6d747b"><circle cx="30" cy="258" r="8"/><circle cx="87" cy="258" r="8"/><circle cx="144" cy="258" r="8"/><circle cx="201" cy="258" r="8"/><circle cx="258" cy="258" r="8"/><circle cx="315" cy="258" r="8"/><circle cx="372" cy="258" r="8"/><circle cx="429" cy="258" r="8"/><circle cx="486" cy="258" r="8"/><circle cx="543" cy="258" r="8"/><circle cx="600" cy="258" r="8"/><circle cx="657" cy="258" r="8"/><circle cx="714" cy="258" r="8"/><circle cx="771" cy="258" r="8"/><circle cx="828" cy="258" r="8"/><circle cx="885" cy="258" r="8"/><circle cx="942" cy="258" r="8"/><circle cx="999" cy="258" r="8"/><circle cx="1056" cy="258" r="8"/><circle cx="1113" cy="258" r="8"/><circle cx="1170" cy="258" r="8"/><circle cx="1227" cy="258" r="8"/><circle cx="1284" cy="258" r="8"/><circle cx="1341" cy="258" r="8"/><circle cx="1398" cy="258" r="8"/><circle cx="1455" cy="258" r="8"/><circle cx="1512" cy="258" r="8"/><circle cx="1569" cy="258" r="8"/></g><path d="M0 270h1600v32H0z" fill="#3b2a1a"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <path d="M10 30L48 12l38 18v40L48 88 10 70z" fill="#c4915a"/><path d="M10 30l38 18v40L10 70z" fill="#a87440"/><path d="M10 30L48 12l38 18-38 18z" fill="#dcb27c"/><path d="M29 21l38 18v14l-9-4V44L20 26z" fill="#f4ead6"/><path d="M58 66q8-7 14-2t14-3M58 76q8-7 14-2t10-2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>
~~~`, sol: R`~~~live 900 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطلبات | متجر نسمة</title>
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/board.css">
<script src="js/orders.js" defer></script>
<script src="js/app.js" defer></script>
</head>
<body>
<header>
  <p><img src="images/logo.svg" alt="" width="46" height="46"> متجر نسمة</p>
  <img src="images/belt.svg" alt="" width="1200" height="226">
</header>
<main>
  <div class="top">
    <h1>الطلبات</h1>
    <dl>
      <div><dt>مدفوع</dt><dd id="paid"></dd></div>
      <div><dt>مستني</dt><dd id="pending"></dd></div>
      <div><dt>ملغي</dt><dd id="cancelled"></dd></div>
    </dl>
  </div>
  <div class="label">
    <div class="scroll" role="region" aria-labelledby="cap" tabindex="0">
      <table>
        <caption id="cap">آخر ٣٠ طلب</caption>
        <thead>
          <tr>
            <th scope="col" data-key="id"><button type="button">رقم الطلب</button></th>
            <th scope="col" data-key="name"><button type="button">العميل</button></th>
            <th scope="col" data-key="date"><button type="button">التاريخ</button></th>
            <th scope="col" data-key="items" class="num"><button type="button">القطع</button></th>
            <th scope="col" data-key="total" class="num"><button type="button">الإجمالي</button></th>
            <th scope="col">الحالة</th>
          </tr>
        </thead>
        <tbody id="rows"></tbody>
      </table>
    </div>
    <p>دوس على عنوان أي عمود عشان ترتّب بيه. <img src="images/barcode.svg" alt="" width="220" height="64"></p>
  </div>
</main>
<footer>
  <p>متجر نسمة للمراوح والتكييف. الصفحة دي لفريق الشحن بس.</p>
</footer>
</body>
</html>
~~~

~~~css css/board.css
/* الصندوق بيعمل scroll في الاتجاهين، فالعناوين بتلزق في أوله هو مش في أول الصفحة */
.scroll { max-height: 70vh; overflow: auto; }
.scroll:focus-visible { outline: 3px solid #1257a8; outline-offset: 3px; }
table { width: 100%; min-width: 610px; border-collapse: separate; border-spacing: 0; }
caption { padding: 14px 16px; font-size: 18px; font-weight: 800; text-align: start; }
th, td { padding: 10px 16px; border-bottom: 1px solid #e6d8c0; text-align: start; }
.num { text-align: end; font-variant-numeric: tabular-nums; }

thead th { position: sticky; top: 0; z-index: 1; padding: 0; background: #2a1d12; color: white; }
thead th:last-child { padding: 10px 16px; }
thead button { width: 100%; padding: 10px 16px; border: 0; background: none; color: inherit; font: inherit; font-weight: 700; text-align: inherit; white-space: nowrap; cursor: pointer; }
thead button:hover { background: #4b3522; }
thead button:focus-visible { outline: 3px solid #ffd166; outline-offset: -5px; }

/* السهم جاي من aria-sort نفسه: اللي باين واللي قارئ الشاشة بيقوله مستحيل يختلفوا */
th[aria-sort] { background: #b23a26; }
th[aria-sort="ascending"] button::after { content: " ▲"; }
th[aria-sort="descending"] button::after { content: " ▼"; }

tbody tr:nth-child(even) { background: #f8f0e1; }
tbody tr:hover { background: #f0dfc3; }

.badge { display: inline-block; padding: 2px 12px; border-radius: 4px; font-size: 14px; font-weight: 800; }
.paid { background: #d5ecd8; color: #14532d; }
.pending { background: #fbe6b0; color: #6b3f05; }
.cancelled { background: #f7d5cf; color: #8c1d18; }
~~~

~~~js js/app.js
const rows = document.getElementById('rows');
const heads = [...document.querySelectorAll('th[data-key]')];
const LABEL = { paid: 'مدفوع', pending: 'مستني', cancelled: 'ملغي' };
const num = n => n.toLocaleString('ar-EG', { useGrouping: false });
const money = n => n.toLocaleString('ar-EG') + ' ج';
// التاريخ من غير ساعة بيتقرا بتوقيت UTC، فلازم يتكتب بيه برضه
const day = d => new Date(d).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', timeZone: 'UTC' });

// الملخص اللي فوق: كام طلب في كل حالة
for (const status in LABEL) {
  document.getElementById(status).textContent = ORDERS.filter(o => o.status === status).length.toLocaleString('ar-EG');
}

// الترتيب عايش في الـ URL: ?sort=total&dir=desc
function readState() {
  const p = new URLSearchParams(location.search);
  const sort = heads.some(h => h.dataset.key === p.get('sort')) ? p.get('sort') : 'id';
  const dir = p.get('dir') === 'desc' ? 'desc' : 'asc';
  return { sort, dir };
}

function render() {
  const { sort, dir } = readState();
  const list = [...ORDERS].sort((a, b) => {
    const x = a[sort], y = b[sort];
    const c = typeof x === 'number' ? x - y : x.localeCompare(y, 'ar');
    return dir === 'asc' ? c : -c;
  });
  rows.innerHTML = '';
  for (const o of list) {
    const tr = document.createElement('tr');
    tr.innerHTML =
      '<td>' + num(o.id) + '</td><td></td><td>' + day(o.date) + '</td>' +
      '<td class="num">' + num(o.items) + '</td><td class="num">' + money(o.total) + '</td>' +
      '<td><span class="badge ' + o.status + '">' + LABEL[o.status] + '</span></td>';
    tr.children[1].textContent = o.name; // اسم كتبه عميل: نص، مش HTML أبدًا
    rows.append(tr);
  }
  for (const h of heads) {
    if (h.dataset.key === sort) h.setAttribute('aria-sort', dir === 'asc' ? 'ascending' : 'descending');
    else h.removeAttribute('aria-sort');
  }
}

for (const h of heads) {
  h.querySelector('button').addEventListener('click', () => {
    const { sort, dir } = readState();
    const next = sort === h.dataset.key && dir === 'asc' ? 'desc' : 'asc';
    // pushState: كل ترتيب خطوة في الـ history، فـ Back بيرجّع اللي قبله
    history.pushState(null, '', '?sort=' + h.dataset.key + '&dir=' + next);
    render();
  });
}
window.addEventListener('popstate', render);
render();
~~~

**هتشوف إيه:** سير كراتين وفي نصه مروحة طالعة من كرتونتها، وتحته ملصق شحن فيه الجدول. العمود اللي مترتب بيه عنوانه أحمر وجنبه سهم. دوس «الإجمالي» والطلبات تترتب من الأرخص، ودوسة تانية من الأغلى. وانزل جوه الصندوق: صف العناوين بيفضل فوق.

**ليه البيانات في [[orders.js]] مش [[orders.json]]:** [[fetch('orders.json')]] مبيشتغلش لو فتحت الصفحة كملف ([[file://]]). [[orders.js]] فيه نفس شكل الـ JSON بالظبط، وبيشتغل من غير سيرفر.

**ليه كده:**

- **[[defer]] وترتيب السكربتات:** [[defer]] بيستنى الصفحة تتقري، وبيشغّل الملفات بترتيب كتابتها. فـ [[app.js]] بيلاقي الجدول موجود و [[ORDERS]] معرّفة.
- **العناوين لازقة جوه الصندوق:** [[position: sticky]] و [[top: 0]] على الـ [[th]]. الصندوق عليه [[overflow: auto]]، فالعناوين بتلزق في أوله هو مش في أول الصفحة. وده سبب [[max-height: 70vh]]: جرّبت أشيلها ونزلت بالصفحة، والعناوين طلعت برّه الشاشة، لأن الصندوق بقى طويل على قد الجدول ومفيش scroll جواه يلزق فيه.
- **زرار جوه الـ [[th]]:** العنوان نفسه مش بيتداس بالكيبورد. الزرار بيتوصله بـ Tab وبيشتغل بـ Enter والمسافة.
- **السهم من [[aria-sort]]:** [[th[aria-sort="ascending"] button::after]]. حالة واحدة بيقراها قارئ الشاشة وبيشوفها اللي بيبص، فمستحيل الاتنين يختلفوا.
- **الترتيب في الـ URL بـ [[pushState]]:** كل ترتيب خطوة في الـ history، فـ Back بيرجّع اللي قبله، و [[popstate]] بيعيد الرسم. والـ refresh بيقرا الـ URL فبيفتح على نفس الترتيب، واللينك اللي تبعته لحد بيفتح عنده بنفس الترتيب.
- **[[readState()]] مبتصدّقش الـ URL:** أي حد ممكن يكتب [[?sort=hack]]. لو الاسم مش عمود عندنا، بنرجع لرقم الطلب (جرّبتها).
- **اسم العميل [[textContent]] مش [[innerHTML]]:** الاسم كتبه عميل. غيّرت اسم في البيانات لـ [[<img src=x onerror=...>]] وحطيته بـ [[innerHTML]]: السكربت اللي جواه اشتغل. بـ [[textContent]] طلع كلام عادي في الخلية.
- **الشارات:** خلفية فاتحة وكلام غامق من نفس اللون. قست التباين: كلهم فوق 6:1 (المطلوب 4.5:1).

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| الجدول فاضي، و Console فيه [[ORDERS is not defined]] | [[app.js]] مكتوب قبل [[orders.js]] | البيانات الأول، وبعدها الكود اللي بيستخدمها |
| الجدول فاضي، و Console فيه [[Cannot set properties of null (setting 'textContent')]] | السكربتات في الـ [[head]] من غير [[defer]]، فاشتغلت قبل ما الـ [[body]] يتقري | [[defer]] على الاتنين |
| Back بيخرّجك من الصفحة بدل ما يرجّع الترتيب | كتبت [[replaceState]]: بتغيّر الـ URL من غير ما تزوّد خطوة | [[pushState]] |

~~~text الناتج (Chrome 159)
أول فتح                      ١٢٠ ج | ٢٥٧ ج | ٣٩٤ ج   (الترتيب برقم الطلب)   ملخص: ١٥ و ١٠ و ٥
ضغطة على «الإجمالي»           ?sort=total&dir=asc    ١٢٠ ج | ١٤١ ج | ١٦٢ ج   aria-sort=ascending
ضغطة تانية                   ?sort=total&dir=desc   ٩٦٣ ج | ٩٤٢ ج | ٩٠٥ ج   aria-sort=descending
Back                         ?sort=total&dir=asc    ١٢٠ ج | ١٤١ ج | ١٦٢ ج
Refresh                      ?sort=total&dir=asc    نفس الترتيب
scroll 400 جوه الصندوق        مكان صف العناوين: 57px من فوق قبل، و 0px بعد (لزق)
تباين الشارات                 مدفوع 7.30:1   مستني 7.29:1   ملغي 6.67:1
عرض 360                      الصفحة scrollWidth = 360، والجدول 610 جوه صندوق 336
axe: 0 violations   الـ validator: مفيش رسايل
~~~` },
        { lvl: 'متوسط', dir: "books-catalog", site: 1, pic: "books-catalog", t: R`كتالوج كتب بالبحث والصفحات`, what: R`«دار الورّاق» (اسم متخيل) مكتبة استعارة فيها ١٠٠ كتاب، والناس كانت بتدوّر في أدراج كروت. المصمم رسم الأدراج والكارت، وعليك تخلّي الكارت يدوّر بنفسه. التصميم كله جاهز، وشغلك في ملفين:
• [[index.html]]: الهيدر، وخانة بحث [[type="search"]] جوه [[label]]، وعداد [[<p id="count" aria-live="polite">]]، وجدول فيه العناوين بس، و [[nav]] فيه [[ul]] فاضية لأرقام الصفحات.
• [[js/app.js]]: بحث بالعنوان أو الكاتب بيكتب [[?q=]] في الـ URL بـ [[replaceState]] (مش خطوة history لكل حرف)، وصفحات ٢٠ كتاب بأرقام ولينكين «اللي قبلها» و «اللي بعدها»، والعداد بيقول لقينا كام.
من درس «ترتيب وصفحات في الـ URL».`, tree: R`books-catalog/ | فولدر الفهرس
  index.html | الهيكل: الجدول وأرقام الصفحات فاضيين، انت اللي بتكتبه
  css/ | ملفات الشكل
    site.css | الأدراج والكارت، جاهز
  js/ | البيانات والكود
    books.js | الـ ١٠٠ كتاب، جاهز | بيانات بس، من غير ولا سطر منطق
    app.js | البحث والصفحات والـ URL، انت اللي بتكتبه | كتاب زيادة بيتكتب في books.js والملف ده مش هيحس
  images/ | الرسومات
    logo.svg | كارت الفهرس، اللوجو
    cabinet.svg | الأدراج، أول الصفحة
    cards.svg | درج مفتوح جنب العنوان`, done: R`كتابة «نجيب» بتفلتر من غير reload وزرار Back بيرجّعك للصفحة اللي قبل البحث بضغطة واحدة، و [[?page=99]] بيفتح آخر صفحة مش صفحة فاضية، و [[?q=]] بكلمة عربي بيشتغل لو اتبعت لحد تاني، والكلمة نفسها مكتوبة في خانة البحث عنده.`, ready: R`فك فولدر [[books-catalog]]، واعمل جواه [[index.html]]، وجوه [[js]] ملف [[app.js]]. في الـ [[head]]: لينك التصميم، وبعده [[books.js]] وبعده [[app.js]]، والاتنين عليهم [[defer]].

~~~css css/site.css
/* تصميم دار الورّاق: دولاب أدراج معدن، والجدول كارت فهرس طالع من الدرج */
:root { --wine: #571722; --metal: #8a2f3b; --brass: #d9b25a; --card: #fffaf0; --ink: #33131a; --rule: #cfdfe6 }
* { box-sizing: border-box }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: var(--wine); color: var(--ink); font: 17px/1.6 "Segoe UI", Tahoma, sans-serif }
h1, p, ul { margin: 0 }
img { display: block; max-width: 100%; height: auto }
:focus-visible { outline: 3px solid #1a62b5; outline-offset: 2px }

header { background: #3f0f18; color: #fbf0dc }
header > p { display: flex; align-items: center; gap: 12px; padding: 12px max(16px, calc(50% - 520px)); font-size: 21px; font-weight: 800 }
header > img { width: 100%; height: max(130px, 17.7vw); object-fit: cover }

/* كارت الفهرس: خط أحمر تحت العنوان وسطور زرقا */
main { width: min(1040px, 100% - 24px); margin: 0 auto; padding: 34px clamp(14px, 4vw, 48px) 26px; background: var(--card); box-shadow: 0 -14px 0 -7px #e9dcc0, 0 -26px 0 -14px #d8c8a6 }
.top { display: grid; grid-template-columns: 1fr 250px; gap: 8px 40px; align-items: center }
h1 { font-size: clamp(32px, 5vw, 50px); font-weight: 900; line-height: 1.25 }
.search { display: grid; gap: 6px; max-width: 520px; margin-top: 14px; font-weight: 700 }
.search input { width: 100%; padding: 11px 14px; border: 2px solid var(--metal); border-radius: 0; background: #fff; color: inherit; font: inherit }
#count { min-height: 1.6em; margin-top: 20px; padding-bottom: 8px; border-bottom: 3px solid #b23a4a; font-weight: 700 }

table { width: 100%; border-collapse: collapse }
th, td { padding: 9px 10px; border-bottom: 1.5px solid var(--rule); text-align: start }
thead th { color: #7a1f2d; font-size: 15px }
tbody td:first-child { font-weight: 700 }
tbody tr:hover { background: #fbeecb }
.num { font-variant-numeric: tabular-nums }

/* الصفحات: لوحات نحاس زي اللي على الأدراج */
nav ul { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; padding: 24px 0 0; list-style: none }
nav a { display: grid; place-items: center; min-width: 46px; height: 46px; padding: 0 10px; background: #f4e3b4; border: 2px solid var(--brass); border-radius: 4px; color: var(--ink); font-size: 18px; font-weight: 800; text-decoration: none }
nav a:hover { background: var(--brass) }
nav a[aria-current="page"] { background: var(--wine); border-color: var(--wine); color: #fff }
nav a[aria-disabled="true"] { background: none; border-color: #d9cdb4; color: #6f6250; pointer-events: none }

/* كلام لقارئ الشاشة بس */
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap }

/* خرم الكارت */
main::after { content: ""; display: block; width: 26px; height: 26px; margin: 26px auto 0; border-radius: 50%; background: var(--wine) }

footer { margin-top: auto; padding: 26px max(16px, calc(50% - 520px)); color: #f3dcc9 }

@media (max-width: 640px) {
  .top { grid-template-columns: 1fr }
  .top img { display: none }
  th, td { padding-inline: 6px }
  nav ul { gap: 6px }
  nav a { min-width: 40px; height: 44px; padding: 0 6px }
}
~~~

~~~js js/books.js
// ١٠٠ كتاب متخيل
const BOOKS = [
  { id: 1, title: "ليالي البحر", author: "نجيب سالم", year: 1990 },
  { id: 2, title: "بيت البحر", author: "منى فهمي", year: 1997 },
  { id: 3, title: "رسايل البحر", author: "طارق شاكر", year: 2004 },
  { id: 4, title: "حكايات البحر", author: "ليلى عادل", year: 2011 },
  { id: 5, title: "أسرار البحر", author: "نجيب حمدي", year: 2018 },
  { id: 6, title: "طريق البحر", author: "هالة نصر", year: 1990 },
  { id: 7, title: "مدينة البحر", author: "يوسف عادل", year: 1997 },
  { id: 8, title: "نجوم البحر", author: "سلوى رأفت", year: 2004 },
  { id: 9, title: "بحر البحر", author: "نجيب سالم", year: 2011 },
  { id: 10, title: "شتا البحر", author: "منى فهمي", year: 2018 },
  { id: 11, title: "ليالي الجدة", author: "طارق شاكر", year: 1990 },
  { id: 12, title: "بيت الجدة", author: "ليلى عادل", year: 1997 },
  { id: 13, title: "رسايل الجدة", author: "نجيب حمدي", year: 2004 },
  { id: 14, title: "حكايات الجدة", author: "هالة نصر", year: 2011 },
  { id: 15, title: "أسرار الجدة", author: "يوسف عادل", year: 2018 },
  { id: 16, title: "طريق الجدة", author: "سلوى رأفت", year: 1990 },
  { id: 17, title: "مدينة الجدة", author: "نجيب سالم", year: 1997 },
  { id: 18, title: "نجوم الجدة", author: "منى فهمي", year: 2004 },
  { id: 19, title: "بحر الجدة", author: "طارق شاكر", year: 2011 },
  { id: 20, title: "شتا الجدة", author: "ليلى عادل", year: 2018 },
  { id: 21, title: "ليالي الصحرا", author: "نجيب حمدي", year: 1990 },
  { id: 22, title: "بيت الصحرا", author: "هالة نصر", year: 1997 },
  { id: 23, title: "رسايل الصحرا", author: "يوسف عادل", year: 2004 },
  { id: 24, title: "حكايات الصحرا", author: "سلوى رأفت", year: 2011 },
  { id: 25, title: "أسرار الصحرا", author: "نجيب سالم", year: 2018 },
  { id: 26, title: "طريق الصحرا", author: "منى فهمي", year: 1990 },
  { id: 27, title: "مدينة الصحرا", author: "طارق شاكر", year: 1997 },
  { id: 28, title: "نجوم الصحرا", author: "ليلى عادل", year: 2004 },
  { id: 29, title: "بحر الصحرا", author: "نجيب حمدي", year: 2011 },
  { id: 30, title: "شتا الصحرا", author: "هالة نصر", year: 2018 },
  { id: 31, title: "ليالي القمر", author: "يوسف عادل", year: 1990 },
  { id: 32, title: "بيت القمر", author: "سلوى رأفت", year: 1997 },
  { id: 33, title: "رسايل القمر", author: "نجيب سالم", year: 2004 },
  { id: 34, title: "حكايات القمر", author: "منى فهمي", year: 2011 },
  { id: 35, title: "أسرار القمر", author: "طارق شاكر", year: 2018 },
  { id: 36, title: "طريق القمر", author: "ليلى عادل", year: 1990 },
  { id: 37, title: "مدينة القمر", author: "نجيب حمدي", year: 1997 },
  { id: 38, title: "نجوم القمر", author: "هالة نصر", year: 2004 },
  { id: 39, title: "بحر القمر", author: "يوسف عادل", year: 2011 },
  { id: 40, title: "شتا القمر", author: "سلوى رأفت", year: 2018 },
  { id: 41, title: "ليالي الغريب", author: "نجيب سالم", year: 1990 },
  { id: 42, title: "بيت الغريب", author: "منى فهمي", year: 1997 },
  { id: 43, title: "رسايل الغريب", author: "طارق شاكر", year: 2004 },
  { id: 44, title: "حكايات الغريب", author: "ليلى عادل", year: 2011 },
  { id: 45, title: "أسرار الغريب", author: "نجيب حمدي", year: 2018 },
  { id: 46, title: "طريق الغريب", author: "هالة نصر", year: 1990 },
  { id: 47, title: "مدينة الغريب", author: "يوسف عادل", year: 1997 },
  { id: 48, title: "نجوم الغريب", author: "سلوى رأفت", year: 2004 },
  { id: 49, title: "بحر الغريب", author: "نجيب سالم", year: 2011 },
  { id: 50, title: "شتا الغريب", author: "منى فهمي", year: 2018 },
  { id: 51, title: "ليالي النيل", author: "طارق شاكر", year: 1990 },
  { id: 52, title: "بيت النيل", author: "ليلى عادل", year: 1997 },
  { id: 53, title: "رسايل النيل", author: "نجيب حمدي", year: 2004 },
  { id: 54, title: "حكايات النيل", author: "هالة نصر", year: 2011 },
  { id: 55, title: "أسرار النيل", author: "يوسف عادل", year: 2018 },
  { id: 56, title: "طريق النيل", author: "سلوى رأفت", year: 1990 },
  { id: 57, title: "مدينة النيل", author: "نجيب سالم", year: 1997 },
  { id: 58, title: "نجوم النيل", author: "منى فهمي", year: 2004 },
  { id: 59, title: "بحر النيل", author: "طارق شاكر", year: 2011 },
  { id: 60, title: "شتا النيل", author: "ليلى عادل", year: 2018 },
  { id: 61, title: "ليالي الحارة", author: "نجيب حمدي", year: 1990 },
  { id: 62, title: "بيت الحارة", author: "هالة نصر", year: 1997 },
  { id: 63, title: "رسايل الحارة", author: "يوسف عادل", year: 2004 },
  { id: 64, title: "حكايات الحارة", author: "سلوى رأفت", year: 2011 },
  { id: 65, title: "أسرار الحارة", author: "نجيب سالم", year: 2018 },
  { id: 66, title: "طريق الحارة", author: "منى فهمي", year: 1990 },
  { id: 67, title: "مدينة الحارة", author: "طارق شاكر", year: 1997 },
  { id: 68, title: "نجوم الحارة", author: "ليلى عادل", year: 2004 },
  { id: 69, title: "بحر الحارة", author: "نجيب حمدي", year: 2011 },
  { id: 70, title: "شتا الحارة", author: "هالة نصر", year: 2018 },
  { id: 71, title: "ليالي الشمال", author: "يوسف عادل", year: 1990 },
  { id: 72, title: "بيت الشمال", author: "سلوى رأفت", year: 1997 },
  { id: 73, title: "رسايل الشمال", author: "نجيب سالم", year: 2004 },
  { id: 74, title: "حكايات الشمال", author: "منى فهمي", year: 2011 },
  { id: 75, title: "أسرار الشمال", author: "طارق شاكر", year: 2018 },
  { id: 76, title: "طريق الشمال", author: "ليلى عادل", year: 1990 },
  { id: 77, title: "مدينة الشمال", author: "نجيب حمدي", year: 1997 },
  { id: 78, title: "نجوم الشمال", author: "هالة نصر", year: 2004 },
  { id: 79, title: "بحر الشمال", author: "يوسف عادل", year: 2011 },
  { id: 80, title: "شتا الشمال", author: "سلوى رأفت", year: 2018 },
  { id: 81, title: "ليالي المطر", author: "نجيب سالم", year: 1990 },
  { id: 82, title: "بيت المطر", author: "منى فهمي", year: 1997 },
  { id: 83, title: "رسايل المطر", author: "طارق شاكر", year: 2004 },
  { id: 84, title: "حكايات المطر", author: "ليلى عادل", year: 2011 },
  { id: 85, title: "أسرار المطر", author: "نجيب حمدي", year: 2018 },
  { id: 86, title: "طريق المطر", author: "هالة نصر", year: 1990 },
  { id: 87, title: "مدينة المطر", author: "يوسف عادل", year: 1997 },
  { id: 88, title: "نجوم المطر", author: "سلوى رأفت", year: 2004 },
  { id: 89, title: "بحر المطر", author: "نجيب سالم", year: 2011 },
  { id: 90, title: "شتا المطر", author: "منى فهمي", year: 2018 },
  { id: 91, title: "ليالي الحديقة", author: "طارق شاكر", year: 1990 },
  { id: 92, title: "بيت الحديقة", author: "ليلى عادل", year: 1997 },
  { id: 93, title: "رسايل الحديقة", author: "نجيب حمدي", year: 2004 },
  { id: 94, title: "حكايات الحديقة", author: "هالة نصر", year: 2011 },
  { id: 95, title: "أسرار الحديقة", author: "يوسف عادل", year: 2018 },
  { id: 96, title: "طريق الحديقة", author: "سلوى رأفت", year: 1990 },
  { id: 97, title: "مدينة الحديقة", author: "نجيب سالم", year: 1997 },
  { id: 98, title: "نجوم الحديقة", author: "منى فهمي", year: 2004 },
  { id: 99, title: "بحر الحديقة", author: "طارق شاكر", year: 2011 },
  { id: 100, title: "شتا الحديقة", author: "ليلى عادل", year: 2018 }
];
~~~

~~~svg images/cabinet.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 212" width="1200" height="212">
  <rect width="1200" height="212" fill="#571722"/><g transform="translate(1008 8)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">أ</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(808 8)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">ب</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(608 8)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">ت ث</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(408 8)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">ج</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(208 8)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">ح خ</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(8 8)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">د</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(1008 110)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">ر ز</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(808 110)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">س</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(608 110)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">ش ص</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(408 110)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">ع</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(208 110)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">ف ق</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
  <g transform="translate(8 110)"><rect width="184" height="92" rx="5" fill="#8a2f3b"/><path d="M5 5h174v5H5z" fill="#fff" opacity=".12"/><path d="M5 84h174v4H5z" fill="#000" opacity=".22"/><rect x="52" y="14" width="80" height="34" rx="3" fill="#d9b25a"/><rect x="57" y="19" width="70" height="24" fill="#fbf5e3"/><text x="92" y="38" font-family="Segoe UI,Tahoma,sans-serif" font-size="20" font-weight="700" fill="#4a121b" text-anchor="middle">ك</text><path d="M72 58h40v5a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="#d9b25a"/><path d="M72 58h40v5H72z" fill="#f0d48c"/></g>
</svg>
~~~

~~~svg images/cards.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" width="420" height="300">
  <g transform="translate(30 20)"><path d="M0 110h360v160H0z" fill="#8a2f3b"/><path d="M0 110h360v14H0z" fill="#571722"/><g transform="translate(44 6) "><path d="M0 0h272v60H0z" fill="#fffaf0" stroke="#cdbb95" stroke-width="1.5"/><path d="M46 0v-15a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4V0z" fill="#b9d0c4"/></g><g transform="translate(39 21) "><path d="M0 0h282v60H0z" fill="#f3e9d0" stroke="#cdbb95" stroke-width="1.5"/><path d="M92 0v-15a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4V0z" fill="#d9b25a"/></g><g transform="translate(34 36) "><path d="M0 0h292v60H0z" fill="#fffaf0" stroke="#cdbb95" stroke-width="1.5"/><path d="M138 0v-15a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4V0z" fill="#e7a49a"/></g><g transform="translate(29 51) "><path d="M0 0h302v60H0z" fill="#f3e9d0" stroke="#cdbb95" stroke-width="1.5"/><path d="M184 0v-15a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4V0z" fill="#b9d0c4"/></g><g transform="translate(24 66) "><path d="M0 0h312v60H0z" fill="#fffaf0" stroke="#cdbb95" stroke-width="1.5"/><path d="M230 0v-15a4 4 0 0 1 4-4h44a4 4 0 0 1 4 4V0z" fill="#d9b25a"/></g><path d="M0 124h360v146H0z" fill="#8a2f3b"/><path d="M8 132h344v6H8z" fill="#fff" opacity=".12"/><rect x="120" y="156" width="120" height="44" rx="4" fill="#d9b25a"/><rect x="127" y="163" width="106" height="30" fill="#fbf5e3"/><path d="M146 174h68v5h-68zM158 183h44v4h-44z" fill="#4a121b"/><path d="M148 214h64v8a22 22 0 0 1-22 22h-20a22 22 0 0 1-22-22z" fill="#d9b25a"/><path d="M148 214h64v8h-64z" fill="#f0d48c"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect width="96" height="96" rx="12" fill="#d9b25a"/><path d="M16 24h64v48H16z" fill="#fffaf0"/><path d="M16 34h64" stroke="#b23a4a" stroke-width="3"/><path d="M26 44h44M26 52h34" stroke="#4a121b" stroke-width="4"/><circle cx="48" cy="64" r="4" fill="#d9b25a"/><path d="M44 24v-8h22v8z" fill="#8a2f3b"/>
</svg>
~~~`, sol: R`~~~live 900 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فهرس الكتب | دار الورّاق</title>
<link rel="stylesheet" href="css/site.css">
<script src="js/books.js" defer></script>
<script src="js/app.js" defer></script>
</head>
<body>
<header>
  <p><img src="images/logo.svg" alt="" width="46" height="46"> دار الورّاق</p>
  <img src="images/cabinet.svg" alt="" width="1200" height="212">
</header>
<main>
  <div class="top">
    <div>
      <h1>فهرس الكتب</h1>
      <label class="search">دوّر بالعنوان أو الكاتب
        <input id="q" type="search" autocomplete="off">
      </label>
    </div>
    <img src="images/cards.svg" alt="" width="420" height="300">
  </div>
  <p id="count" aria-live="polite"></p>
  <table>
    <caption class="visually-hidden">كتب دار الورّاق</caption>
    <thead>
      <tr>
        <th scope="col">العنوان</th>
        <th scope="col">الكاتب</th>
        <th scope="col">السنة</th>
      </tr>
    </thead>
    <tbody id="rows"></tbody>
  </table>
  <nav aria-label="صفحات الفهرس">
    <ul id="pages"></ul>
  </nav>
</main>
<footer>
  <p>دار الورّاق، ٢١ شارع المطبعة. الاستعارة أسبوعين، وكتابين في المرة.</p>
</footer>
</body>
</html>
~~~

~~~js js/app.js
const PER = 20;
const q = document.getElementById('q');
const count = document.getElementById('count');
const rows = document.getElementById('rows');
const pages = document.getElementById('pages');
const num = n => n.toLocaleString('ar-EG', { useGrouping: false });

// أ إ آ → ا، ة → ه، ى → ي، ومن غير تشكيل: «أسرار» و «اسرار» يلاقوا نفس الكتب
const norm = s => s.normalize('NFKD').replace(/[ً-ٟ]/g, '')
  .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase().trim();

function state() {
  const p = new URLSearchParams(location.search);
  return { q: p.get('q') || '', page: parseInt(p.get('page'), 10) || 1 };
}
function url(s) {
  const p = new URLSearchParams();
  if (s.q) p.set('q', s.q);
  if (s.page > 1) p.set('page', s.page);
  return '?' + p.toString();
}

function render() {
  const s = state();
  const found = BOOKS.filter(b => norm(b.title + ' ' + b.author).includes(norm(s.q)));
  const last = Math.max(1, Math.ceil(found.length / PER));
  // ?page=99 → آخر صفحة، مش صفحة فاضية
  const page = Math.min(Math.max(1, s.page), last);
  if (page !== s.page) history.replaceState(null, '', url({ q: s.q, page }));

  count.textContent = !found.length ? 'مفيش كتاب بالاسم ده. جرّب كلمة أقصر.'
    : 'لقينا ' + num(found.length) + ' كتاب' + (last > 1 ? '، صفحة ' + num(page) + ' من ' + num(last) : '');
  rows.innerHTML = '';
  for (const b of found.slice((page - 1) * PER, page * PER)) {
    const tr = rows.insertRow();
    tr.insertCell().textContent = b.title;
    tr.insertCell().textContent = b.author;
    const y = tr.insertCell(); y.textContent = num(b.year); y.className = 'num';
  }

  pages.innerHTML = '';
  const link = (text, n, label) => {
    const a = document.createElement('a');
    a.textContent = text;
    a.href = url({ q: s.q, page: n });
    if (label) a.setAttribute('aria-label', label);
    if (n === page && !label) a.setAttribute('aria-current', 'page');
    if (n < 1 || n > last) a.setAttribute('aria-disabled', 'true');
    const li = document.createElement('li'); li.append(a); pages.append(li);
  };
  link('‹', page - 1, 'الصفحة اللي قبلها');
  for (let n = 1; n <= last; n++) link(num(n), n);
  link('›', page + 1, 'الصفحة اللي بعدها');
}

// الكتابة بتغيّر الـ URL في مكانه (مفيش خطوة history لكل حرف)، فـ Back بيخرج من البحث بضغطة
q.addEventListener('input', () => {
  history.replaceState(null, '', url({ q: q.value.trim(), page: 1 }));
  render();
});
// لينكات الصفحات: خطوة في الـ history من غير reload
pages.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a || a.getAttribute('aria-disabled') === 'true') return;
  e.preventDefault();
  history.pushState(null, '', a.getAttribute('href'));
  render();
});
// Back و Forward و الـ refresh: خانة البحث تتكتب من الـ URL هي كمان
function fromURL() { q.value = state().q; render(); }
window.addEventListener('popstate', fromURL);
fromURL();
~~~

**هتشوف إيه:** دولاب أدراج معدن بلوحات نحاس، وتحته كارت فهرس فيه خانة بحث، و «لقينا ١٠٠ كتاب، صفحة ١ من ٥»، و ٢٠ كتاب، وتحتهم أرقام الصفحات. اكتب «نجيب» والكتب بتتفلتر وانت بتكتب.

**ليه كده:**

- **البحث بـ [[replaceState]]:** كل حرف بيغيّر الـ URL من غير ما يزوّد خطوة في الـ history. جرّبتها بـ [[pushState]]: «نجيب» زوّدت ٤ خطوات، يعني ٤ ضغطات Back عشان تخرج.
- **الصفحات بـ [[pushState]]:** تقليب الصفحات خطوة حقيقية، فـ Back بيرجّع الصفحة اللي قبلها. والأرقام لينكات [[<a href="?page=2">]] حقيقية (تتفتح في تاب جديد بالضغطة الوسطانية)، والـ JavaScript بيمنع الـ reload بس.
- **[[?page=99]]:** بنحسب آخر صفحة ونرجع لها، وبنصلّح الـ URL بـ [[replaceState]] عشان ميفضلش 99.
- **بحث عربي سليم:** [[norm()]] بتشيل التشكيل وبتخلي [[أ إ آ]] = [[ا]] و [[ة]] = [[ه]] و [[ى]] = [[ي]]. الناس بتكتب «اسرار» من غير همزة، والكتاب اسمه «أسرار».
- **[[URLSearchParams]]:** بيعمل encode للعربي لوحده ([[?q=%D9%86%D8%AC...]]) وبيرجّعه نص لما تقراه، فاللينك العربي بيشتغل لو اتبعت.
- **[[fromURL()]]:** الـ URL هو المرجع. أول ما الصفحة تفتح، ومع كل Back، خانة البحث والجدول بيتكتبوا منه.
- **العداد [[aria-live="polite"]]:** قارئ الشاشة بيقول «لقينا ٢٥ كتاب» بعد ما تخلص كتابة.
- **[[aria-current="page"]]** على رقم الصفحة الحالية، و [[aria-label]] على ‹ و › لأن السهم لوحده ملوش اسم.
- **الـ [[<caption>]] مخفي بالشكل** ([[visually-hidden]]): العنوان الكبير فوقه بيقول نفس الكلام للي شايف، والجدول لازم يفضل ليه اسم.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| Back رجّع كل الكتب، ولسه «نجيب» مكتوبة في الخانة | [[popstate]] بينادي [[render]] بس، ومحدش بيرجّع يكتب الخانة. ده باج كان في حلي الأول | [[fromURL]]: الخانة والجدول من نفس المكان |
| دوست «٣» والصفحة عملت reload | نسيت [[e.preventDefault()]]: اللينك حقيقي، فالمتصفح راح له | أول سطر بعد ما تتأكد إن اللي اتداس لينك شغال |
| «اسرار» بتطلّع «مفيش كتاب بالاسم ده» | المقارنة من غير [[norm()]] على الناحيتين | [[norm]] على كلام القارئ وعلى اسم الكتاب |

~~~text الناتج (Chrome 159)
أول فتح                     لقينا ١٠٠ كتاب، صفحة ١ من ٥   (٧ لينكات: ‹ ١ ٢ ٣ ٤ ٥ ›)
كتبت «نجيب» بالكيبورد        ?q=نجيب   لقينا ٢٥ كتاب، صفحة ١ من ٢   أول كتاب: ليالي البحر · نجيب سالم · ١٩٩٠
history.length              3 قبل الكتابة و 3 بعدها (مفيش خطوة لكل حرف)
Back                        رجّعني للصفحة اللي قبل الفهرس على طول
?page=99                    الـ URL بقى ?page=5   صفحة ٥ من ٥   20 صف
?q=اسرار (لينك متبعت)        لقينا ١٠ كتاب، أولهم «أسرار البحر»، و «اسرار» مكتوبة في الخانة
?q=zzz                      مفيش كتاب بالاسم ده. جرّب كلمة أقصر.
axe: 0 violations   الـ validator: مفيش رسايل   عرض 360: التلات أعمدة ظاهرين، و scrollWidth = 360
~~~` },
        { lvl: 'كبير', dir: "shop-invoice", site: 1, pic: "shop-invoice", t: R`فاتورة ومخزن لمحل متخيل`, what: R`«أدوات البيت» (محل متخيل) شغّال بدفتر ورق، وصاحبه عايز برنامج صغير يفتح في المتصفح: يعمل فاتورة، ويطبعها، ويعرف فاضل إيه على الرف. من غير سيرفر: كل حاجة محفوظة على جهاز المحل. التصميم جاهز في [[css/site.css]] والأصناف في [[js/data.js]]، وعليك أربع صفحات بنفس الهيدر:
• [[index.html]]: **فاتورة جديدة**. فورم (الصنف، والكمية، والسعر) بيزوّد سطر في الجدول، والضريبة والإجمالي في الـ [[tfoot]]، وحذف سطر بزرار ليه [[aria-label]] باسم الصنف، و «احفظ الفاتورة».
• [[invoice.html?n=3]]: **الورقة**. نفس الجدول من غير حذف، وزرار «اطبع».
• [[invoices.html]]: **الدفتر**. كل الفواتير، والأحدث فوق، والرقم لينك للورقة.
• [[stock.html]]: **المخزن**. الموجود من كل صنف وحالته، وفورم «بضاعة وصلت». وحفظ الفاتورة بيخصم منه لوحده.
• الغلط بيترفض برسالة جنب الحقل: اسم فاضي، أو كمية 0، أو سعر سالب، أو كمية أكتر من الموجود.
• [[css/print.css]]: ورقة A4 بهامش 12mm، ورقم «صفحة ١ من ٢» تحت، والـ [[thead]] والـ [[tfoot]] بيتكرروا، والصف مبيتقطعش، ومفيش زرار ولا قايمة في الورق، واللوجو ولون صف العناوين بيتطبعوا.
يجمع الوحدة دي مع وحدة الفورم.`, tree: R`shop-invoice/ | فولدر المحل
  index.html | فاتورة جديدة | أكتر صفحة هتتفتح في اليوم، فهي اللي بتفتح لوحدها
  invoice.html | ورقة الفاتورة | صفحة واحدة لكل الفواتير: رقم الفاتورة بييجي بعد ?n=
  invoices.html | الدفتر
  stock.html | المخزن
  css/ | ملفات الشكل
    site.css | الشاشة، من المصمم
    print.css | الورق، انت اللي بتكتبه | بتلينك عليه invoice.html بس: هي الوحيدة اللي بتتطبع
  js/ | الكود، كل ملف له شغلانة
    data.js | الأصناف أول يوم، جاهز
    store.js | الحفظ والقراية من localStorage | المكان الوحيد اللي بيكلّم التخزين: لما يبقى فيه سيرفر، هو بس اللي هيتغيّر
    table.js | الحساب ورسم سطور الفاتورة | صفحتين محتاجينه، فاتكتب مرة واحدة
    new.js | صفحة الفاتورة الجديدة | ملف لكل صفحة: لو المخزن فيه غلطة، تفتح stock.js على طول
    invoice.js | صفحة الورقة
    invoices.js | صفحة الدفتر
    stock.js | صفحة المخزن
  images/ | الرسومات
    logo.svg | اللوجو، في الهيدر وعلى الورقة
    shelf.svg | الرف، أول الصفحة
    broom.svg | مقشة
    bucket.svg | جردل
    pot.svg | حلة
    kettle.svg | براد
    mugs.svg | كوباية
    bulb.svg | لمبة
    knife.svg | سكينة
    driver.svg | مفك`, done: R`زوّدت «حلة صاج» والسعر اتكتب لوحده، والـ refresh مضيّعش الفاتورة، وكمية ٦ اترفضت لأن الموجود ٥. دوست «احفظ»: الورقة فتحت برقمها، والدفتر زاد سطر، والحلل في المخزن نقصت. وبـ ٤٠ صنف الـ Save as PDF بيطلّع ورقتين، كل ورقة فيها العناوين فوق والإجمالي تحت ورقمها، ومفيش زرار ولا حقل في الورق. والطباعة مرتين ورا بعض بتطلّع نفس الكلام، و axe صفر violations على الشاشة.`, ext: R`زوّد تصدير CSV بزرار في الدفتر، وفلتر بالتاريخ في الـ URL، و «إلغاء فاتورة» بيرجّع الكمية للمخزن، ونسخة «إيصال كاشير» بـ [[size: 80mm 200mm]]. وخلي الـ PDF يتعمل في السيرفر بـ Playwright ([[page.pdf]]) لما تتعلم Node.`, ready: R`فك فولدر [[shop-invoice]] وافتحه في VS Code. اللي ناقص: الأربع صفحات، و [[css/print.css]]، وجوه [[js]]: [[store.js]] و [[table.js]] و [[new.js]] و [[invoice.js]] و [[invoices.js]] و [[stock.js]]. اعمل ملف واحد وجرّبه قبل ما تعمل اللي بعده. الترتيب في أول الحل.

~~~css css/site.css
/* تصميم أدوات البيت: صاج أبيض بحافة زرقا، زي البراد والحلة. الشاشة بس، والورق في print.css */
:root { --rim: #1d3f94; --deep: #10265e; --enamel: #fdfdfa; --wall: #c9d6de; --red: #c22f1e; --ink: #1b2333; --line: #d6dee4 }
* { box-sizing: border-box }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: var(--wall); color: var(--ink); font: 17px/1.6 "Segoe UI", Tahoma, sans-serif }
h1, p { margin: 0 }
img { display: block; max-width: 100%; height: auto }
[hidden] { display: none !important }
a { color: var(--rim) }
:focus-visible { outline: 3px solid var(--red); outline-offset: 3px }

/* الهيدر: يافطة صاج، واللينكات عليها */
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 30px; padding: 12px max(16px, calc(50% - 520px)); background: var(--enamel); border-bottom: 7px solid var(--rim) }
header > a { display: flex; align-items: center; gap: 12px; color: var(--deep); font-size: 23px; font-weight: 900; text-decoration: none }
nav { display: flex; gap: 6px }
nav a { padding: 8px 16px; border-radius: 10px; font-weight: 700; text-decoration: none }
nav a:hover { background: #e4eaf6 }
nav a[aria-current="page"] { background: var(--rim); color: #fff }

/* المحتوى: صينية صاج */
main { width: min(1040px, 100% - 24px); margin: 34px auto 48px; padding: clamp(16px, 3.4vw, 34px); background: var(--enamel); border: 8px solid var(--rim); border-radius: 30px }
main > img { width: calc(100% + 2 * clamp(16px, 3.4vw, 34px)); max-width: none; height: clamp(96px, 13vw, 150px); margin: calc(-1 * clamp(16px, 3.4vw, 34px)); margin-bottom: 26px; border-radius: 20px 20px 0 0; object-fit: cover }
h1 { font-size: clamp(28px, 4.6vw, 44px); font-weight: 900; line-height: 1.3 }
main > p { margin-top: 18px }

/* الفورم */
form { display: grid; grid-template-columns: 2.2fr 1fr 1.2fr auto; gap: 6px 14px; align-items: start; margin: 18px 0 26px; padding: 16px 18px 12px; background: #e4eaf6; border-radius: 16px }
#in { grid-template-columns: 2fr 1fr auto }
.field { display: grid; gap: 4px; min-width: 0 }
label { font-weight: 700 }
input, select { width: 100%; height: 48px; padding: 8px 12px; border: 2px solid #6d7f9f; border-radius: 10px; background: #fff; color: inherit; font: inherit }
[aria-invalid="true"] { border-color: var(--red); background: #fdeeeb }
.err { min-height: 1.6em; color: #a8230f; font-size: 15px; font-weight: 600 }
#in .field { margin-bottom: 8px }
form button { margin-top: 31px }
button { height: 48px; padding: 0 24px; border: 0; border-radius: 10px; background: var(--red); color: #fff; font: inherit; font-weight: 800; cursor: pointer }
button:hover { background: #96200f }
button:disabled { background: #e3e6ea; color: #5d6673; cursor: not-allowed }
td button { height: 36px; padding: 0 12px; background: none; box-shadow: inset 0 0 0 2px var(--red); color: var(--red); font-size: 15px }
td button:hover { color: #fff }

/* الجداول */
.scroll { overflow-x: auto }
.scroll table { min-width: 560px }
table { width: 100%; border-collapse: collapse }
caption { padding-bottom: 10px; font-weight: 700; text-align: start }
th, td { padding: 11px 12px; border-bottom: 2px solid var(--line); text-align: start }
thead th, thead td { background: var(--rim); color: #fff; font-size: 16px }
thead > tr > :first-child { border-start-start-radius: 12px }
thead > tr > :last-child { border-start-end-radius: 12px }
.num { text-align: end; font-variant-numeric: tabular-nums }
tbody th { font-weight: 700 }
tbody th::before { content: ""; display: inline-block; width: 46px; height: 46px; margin-inline-end: 12px; background: var(--wall) center / 36px no-repeat; border-radius: 10px; vertical-align: middle }
[data-pic="broom"]::before { background-image: url("../images/broom.svg") }
[data-pic="bucket"]::before { background-image: url("../images/bucket.svg") }
[data-pic="pot"]::before { background-image: url("../images/pot.svg") }
[data-pic="kettle"]::before { background-image: url("../images/kettle.svg") }
[data-pic="mugs"]::before { background-image: url("../images/mugs.svg") }
[data-pic="bulb"]::before { background-image: url("../images/bulb.svg") }
[data-pic="knife"]::before { background-image: url("../images/knife.svg") }
[data-pic="driver"]::before { background-image: url("../images/driver.svg") }
tfoot th { font-weight: 600; text-align: end }
tfoot tr:last-child > * { border-bottom: 0; color: var(--deep); font-size: 21px; font-weight: 900 }
#empty { padding: 20px; border: 3px dashed #a9b9d6; border-radius: 14px; text-align: center }

/* حالة المخزن */
.badge { display: inline-block; padding: 2px 12px; border-radius: 99px; font-size: 15px; font-weight: 800; white-space: nowrap }
.ok { background: #d9ecd9; color: #1c5226 }
.low { background: #ffe3a3; color: #653f00 }
.out { background: var(--red); color: #fff }

/* الورقة على الشاشة */
#paper { padding: 26px; background: #fff; box-shadow: 0 0 0 1px var(--line), 0 10px 0 -5px #eef1f4, 0 11px 0 -5px var(--line) }
.shop { display: flex; align-items: center; gap: 16px; margin-bottom: 22px }
.shop h1 { font-size: 32px }
#paper > p { margin-top: 20px }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap }

footer { margin-top: auto; padding: 16px max(16px, calc(50% - 520px)); background: var(--deep); color: #d5dff5 }

@media (max-width: 700px) {
  nav { width: 100% }
  nav a { flex: 1; padding-inline: 4px; text-align: center }
  main { margin-block: 16px 30px; border-width: 6px; border-radius: 22px }
  form, #in { grid-template-columns: 1fr 1fr }
  form .field:first-child, form button { grid-column: 1 / -1 }
  form button { margin-top: 0 }
  th, td { padding: 9px 6px; font-size: 15px }
  thead th { font-size: 14px }
  tbody th::before { display: block; margin: 0 }
  .scroll table { min-width: 0 }
  .scroll :is(th, td) { padding-inline: 4px }
  td button { padding: 0 7px; font-size: 14px }
  #paper { padding: 14px 8px }
  .shop h1 { font-size: 25px }
}
@media (max-width: 340px) { .badge { padding-inline: 7px; font-size: 13px; white-space: normal } }
~~~

~~~js js/data.js
// أصناف المحل أول يوم: السعر بالجنيه، و low هو العدد اللي لو وصلنا له نطلب بضاعة
const PRODUCTS = [
  { name: "مقشة", price: 85, stock: 24, low: 6, pic: "broom" },
  { name: "جردل", price: 60, stock: 18, low: 6, pic: "bucket" },
  { name: "حلة صاج", price: 320, stock: 5, low: 5, pic: "pot" },
  { name: "براد شاي", price: 145, stock: 9, low: 4, pic: "kettle" },
  { name: "كوباية صاج", price: 45.5, stock: 60, low: 20, pic: "mugs" },
  { name: "لمبة LED", price: 38.25, stock: 3, low: 15, pic: "bulb" },
  { name: "سكينة مطبخ", price: 70, stock: 0, low: 5, pic: "knife" },
  { name: "مفك", price: 55, stock: 31, low: 8, pic: "driver" }
];

// فاتورتين قدام عشان الدفتر ميبدأش فاضي
const INVOICES = [
  { number: 1, date: "2026-12-20", items: [{ name: "جردل", qty: 2, price: 60 }, { name: "مقشة", qty: 1, price: 85 }] },
  { number: 2, date: "2026-12-21", items: [{ name: "كوباية صاج", qty: 6, price: 45.5 }, { name: "براد شاي", qty: 1, price: 145 }] }
];
~~~

~~~svg images/broom.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 74" width="74" height="74">
  <path d="M34 4h6v36h-6z" fill="#c98b4a"/><path d="M22 40h30v10H22z" fill="#1d3f94"/><path d="M22 50h30l6 20H16z" fill="#e6b44c"/><path d="M26 52l-3 17M33 52l-1 17M41 52l1 17M48 52l3 17" stroke="#b5832a" stroke-width="2"/>
</svg>
~~~

~~~svg images/bucket.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 74" width="74" height="74">
  <path d="M14 24a23 20 0 0 1 46 0" fill="none" stroke="#6b7480" stroke-width="3.5"/><path d="M12 26h50l-6 42H18z" fill="#fdfdfa"/><path d="M12 26h50l-1 7H13z" fill="#1d3f94"/><path d="M26 56l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/><path d="M18 68h38l1-5H17z" fill="#cfd9e2"/>
</svg>
~~~

~~~svg images/bulb.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 74" width="74" height="74">
  <path d="M37 6a22 22 0 0 0-12 40c3 3 3 6 3 9h18c0-3 0-6 3-9A22 22 0 0 0 37 6z" fill="#ffd75e"/><path d="M29 28l8 8 8-8M37 36v18" fill="none" stroke="#b5832a" stroke-width="3"/><path d="M28 56h18v5H28zM30 63h14v5H30z" fill="#6b7480"/>
</svg>
~~~

~~~svg images/driver.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 74" width="74" height="74">
  <g transform="rotate(40 37 37)"><path d="M34 34h6v28l2 8H32l2-8z" fill="#8c96a3"/><path d="M27 2h20l2 26-6 8H31l-6-8z" fill="#d23c2a"/><path d="M33 5v25M41 5v25" stroke="#9e2416" stroke-width="3"/></g>
</svg>
~~~

~~~svg images/kettle.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 74" width="74" height="74">
  <path d="M18 30q20-30 40 0" fill="none" stroke="#1d3f94" stroke-width="5"/><path d="M58 44l14-14v10L60 58z" fill="#fdfdfa"/><path d="M58 44l14-14v5L59 49z" fill="#1d3f94"/><path d="M12 62q-2-32 26-32t26 32q0 8-8 8H20q-8 0-8-8z" fill="#fdfdfa"/><path d="M26 32q12-10 24 0z" fill="#1d3f94"/><circle cx="38" cy="24" r="4" fill="#1d3f94"/><path d="M20 70h36q6 0 8-5H12q2 5 8 5z" fill="#1d3f94"/><path d="M26 52l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/>
</svg>
~~~

~~~svg images/knife.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 74" width="74" height="74">
  <g transform="rotate(35 37 37)"><path d="M30 2q14 16 14 42H30z" fill="#cfd9e2"/><path d="M30 2v42h4V8z" fill="#fff"/><path d="M28 44h18v5H28z" fill="#6b7480"/><path d="M30 49h13v22q-6 4-13 0z" fill="#1d3f94"/><circle cx="36" cy="56" r="2" fill="#fff"/><circle cx="36" cy="64" r="2" fill="#fff"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect x="4" y="4" width="88" height="88" rx="22" fill="#fdfdfa" stroke="#1d3f94" stroke-width="8"/><path d="M24 50L48 26l24 24" fill="none" stroke="#1d3f94" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M34 50v20h28V50" fill="none" stroke="#1d3f94" stroke-width="7"/><path d="M44 70V58h8v12" fill="#d23c2a"/>
</svg>
~~~

~~~svg images/mugs.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 74" width="74" height="74">
  <path d="M44 34h16v14H44" fill="none" stroke="#1d3f94" stroke-width="4"/><path d="M8 22h38v46H8z" fill="#fdfdfa"/><path d="M8 22h38v6H8zM8 63h38v5H8z" fill="#1d3f94"/><path d="M20 40l7 7 11-12" fill="none" stroke="#d23c2a" stroke-width="4"/><path d="M12 54l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/>
</svg>
~~~

~~~svg images/pot.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74 74" width="74" height="74">
  <path d="M2 36h70v7H2z" fill="#1d3f94"/><path d="M12 30h50v32a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill="#fdfdfa"/><path d="M10 26h54v7H10z" fill="#1d3f94"/><path d="M16 26q21-16 42 0z" fill="#fdfdfa"/><circle cx="37" cy="14" r="5" fill="#1d3f94"/><path d="M44 52l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/>
</svg>
~~~

~~~svg images/shelf.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 170" width="1200" height="170">
  <rect width="1200" height="170" fill="#c9d6de"/><path d="M0 0h1200v14H0z" fill="#b3c3cd"/><g fill="#dbe5ea"><path d="M0 14h1200v4H0z"/></g><g transform="translate(60 38) scale(1.55)"><path d="M18 30q20-30 40 0" fill="none" stroke="#1d3f94" stroke-width="5"/><path d="M58 44l14-14v10L60 58z" fill="#fdfdfa"/><path d="M58 44l14-14v5L59 49z" fill="#1d3f94"/><path d="M12 62q-2-32 26-32t26 32q0 8-8 8H20q-8 0-8-8z" fill="#fdfdfa"/><path d="M26 32q12-10 24 0z" fill="#1d3f94"/><circle cx="38" cy="24" r="4" fill="#1d3f94"/><path d="M20 70h36q6 0 8-5H12q2 5 8 5z" fill="#1d3f94"/><path d="M26 52l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/></g><g transform="translate(220 40) scale(1.55)"><path d="M44 34h16v14H44" fill="none" stroke="#1d3f94" stroke-width="4"/><path d="M8 22h38v46H8z" fill="#fdfdfa"/><path d="M8 22h38v6H8zM8 63h38v5H8z" fill="#1d3f94"/><path d="M20 40l7 7 11-12" fill="none" stroke="#d23c2a" stroke-width="4"/><path d="M12 54l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/></g><g transform="translate(290 40) scale(1.55)"><path d="M44 34h16v14H44" fill="none" stroke="#1d3f94" stroke-width="4"/><path d="M8 22h38v46H8z" fill="#fdfdfa"/><path d="M8 22h38v6H8zM8 63h38v5H8z" fill="#1d3f94"/><path d="M20 40l7 7 11-12" fill="none" stroke="#d23c2a" stroke-width="4"/><path d="M12 54l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/></g><g transform="translate(420 36) scale(1.55)"><path d="M2 36h70v7H2z" fill="#1d3f94"/><path d="M12 30h50v32a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill="#fdfdfa"/><path d="M10 26h54v7H10z" fill="#1d3f94"/><path d="M16 26q21-16 42 0z" fill="#fdfdfa"/><circle cx="37" cy="14" r="5" fill="#1d3f94"/><path d="M44 52l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/></g><g transform="translate(600 40) scale(1.55)"><path d="M14 24a23 20 0 0 1 46 0" fill="none" stroke="#6b7480" stroke-width="3.5"/><path d="M12 26h50l-6 42H18z" fill="#fdfdfa"/><path d="M12 26h50l-1 7H13z" fill="#1d3f94"/><path d="M26 56l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/><path d="M18 68h38l1-5H17z" fill="#cfd9e2"/></g><g transform="translate(760 36) scale(1.55)"><path d="M34 4h6v36h-6z" fill="#c98b4a"/><path d="M22 40h30v10H22z" fill="#1d3f94"/><path d="M22 50h30l6 20H16z" fill="#e6b44c"/><path d="M26 52l-3 17M33 52l-1 17M41 52l1 17M48 52l3 17" stroke="#b5832a" stroke-width="2"/></g><g transform="translate(860 40) scale(1.55)"><path d="M37 6a22 22 0 0 0-12 40c3 3 3 6 3 9h18c0-3 0-6 3-9A22 22 0 0 0 37 6z" fill="#ffd75e"/><path d="M29 28l8 8 8-8M37 36v18" fill="none" stroke="#b5832a" stroke-width="3"/><path d="M28 56h18v5H28zM30 63h14v5H30z" fill="#6b7480"/></g><g transform="translate(950 36) scale(1.55)"><path d="M2 36h70v7H2z" fill="#1d3f94"/><path d="M12 30h50v32a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill="#fdfdfa"/><path d="M10 26h54v7H10z" fill="#1d3f94"/><path d="M16 26q21-16 42 0z" fill="#fdfdfa"/><circle cx="37" cy="14" r="5" fill="#1d3f94"/><path d="M44 52l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/></g><g transform="translate(1076 40) scale(1.55)"><path d="M44 34h16v14H44" fill="none" stroke="#1d3f94" stroke-width="4"/><path d="M8 22h38v46H8z" fill="#fdfdfa"/><path d="M8 22h38v6H8zM8 63h38v5H8z" fill="#1d3f94"/><path d="M20 40l7 7 11-12" fill="none" stroke="#d23c2a" stroke-width="4"/><path d="M12 54l7-4 6 5-2 7-8 1z" fill="#2a2f3a"/></g><path d="M0 148h1200v22H0z" fill="#1d3f94"/><path d="M0 148h1200v5H0z" fill="#4a6bc0"/>
</svg>
~~~`, sol: R`**ترتيب البناء** (كل خطوة بتتجرّب لوحدها):

1. [[index.html]] بسطرين مكتوبين بإيدك في الـ [[tbody]]، لحد ما الشكل يظبط. وبعدين امسحهم.
2. [[table.js]]: الحساب والرسم. جرّبه من الـ Console: [[totals([{ name: 'مقشة', qty: 2, price: 0.1 }])]].
3. [[store.js]]: اقرا واحفظ. وبعده [[new.js]]: ارسم، وبعدين زوّد، وبعدين احذف، وبعدين رسايل الغلط.
4. [[invoice.html]] و [[invoice.js]]، وبعدها زرار «احفظ» في [[new.js]].
5. الدفتر، وبعده المخزن.
6. آخر حاجة الورق: اضغط Ctrl+P وانت واقف على الورقة، أو DevTools › Rendering › Emulate CSS media type › print.

## فاتورة جديدة

~~~live 900 1000 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فاتورة جديدة | أدوات البيت</title>
<link rel="stylesheet" href="css/site.css">
<script src="js/data.js" defer></script>
<script src="js/store.js" defer></script>
<script src="js/table.js" defer></script>
<script src="js/new.js" defer></script>
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="50" height="50"> أدوات البيت</a>
  <nav aria-label="صفحات المحل">
    <a href="index.html" aria-current="page">فاتورة جديدة</a>
    <a href="stock.html">المخزن</a>
    <a href="invoices.html">الدفتر</a>
  </nav>
</header>
<main>
  <img src="images/shelf.svg" alt="" width="1200" height="170">
  <h1>فاتورة رقم <span id="number"></span></h1>
  <form id="add" novalidate>
    <div class="field">
      <label for="item">الصنف</label>
      <input id="item" name="item" list="names" autocomplete="off" maxlength="60" required aria-describedby="item-err">
      <span class="err" id="item-err"></span>
    </div>
    <datalist id="names"></datalist>
    <div class="field">
      <label for="qty">الكمية</label>
      <input id="qty" name="qty" type="number" min="1" step="1" value="1" required aria-describedby="qty-err">
      <span class="err" id="qty-err"></span>
    </div>
    <div class="field">
      <label for="price">سعر الوحدة</label>
      <input id="price" name="price" type="number" min="0.01" step="0.01" required aria-describedby="price-err">
      <span class="err" id="price-err"></span>
    </div>
    <button>زوّد</button>
  </form>
  <div class="scroll" role="region" aria-labelledby="cap" tabindex="0">
    <table>
      <caption id="cap">أصناف الفاتورة</caption>
      <thead>
        <tr>
          <th scope="col">م</th>
          <th scope="col">الصنف</th>
          <th scope="col" class="num">الكمية</th>
          <th scope="col" class="num">السعر</th>
          <th scope="col" class="num">المجموع</th>
          <td></td>
        </tr>
      </thead>
      <tbody></tbody>
      <tfoot>
        <tr>
          <th scope="row" colspan="4">قبل الضريبة</th>
          <td class="num" data-total="sub"></td>
          <td></td>
        </tr>
        <tr>
          <th scope="row" colspan="4">ضريبة ١٤٪</th>
          <td class="num" data-total="vat"></td>
          <td></td>
        </tr>
        <tr>
          <th scope="row" colspan="4">الإجمالي</th>
          <td class="num" data-total="total"></td>
          <td></td>
        </tr>
      </tfoot>
    </table>
  </div>
  <p id="empty">الفاتورة لسه فاضية. زوّد أول صنف من فوق.</p>
  <p><button type="button" id="done">احفظ الفاتورة</button></p>
</main>
<footer>
  <p>أدوات البيت، ٨ شارع السوق. البيانات محفوظة على الجهاز ده بس.</p>
</footer>
</body>
</html>
~~~

~~~js js/store.js
// كل اللي المحل بيفتكره: المخزن، والفواتير المحفوظة، والفاتورة اللي لسه مفتوحة. مفيش ملف تاني بيكلّم localStorage
const KEY = 'home-tools';

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && [s.products, s.invoices, s.draft].every(Array.isArray)) return s;
  } catch {}
  return { products: PRODUCTS, invoices: INVOICES, draft: [] };
}

const shop = load();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(shop)); } catch {}
}

const findProduct = name => shop.products.find(p => p.name === name);
const nextNumber = () => Math.max(0, ...shop.invoices.map(i => i.number)) + 1;
~~~

~~~js js/table.js
// الحساب والرسم اللي كذا صفحة محتاجاه
const VAT = 0.14;

const money = n => n.toLocaleString('ar-EG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num = n => n.toLocaleString('ar-EG');
const serial = n => n.toLocaleString('ar-EG', { minimumIntegerDigits: 4, useGrouping: false });
const day = d => new Date(d).toLocaleDateString('ar-EG', { dateStyle: 'long', timeZone: 'UTC' });

// الفلوس بالقروش (أرقام صحيحة)، عشان 0.1 + 0.2 متبقاش 0.30000000000000004
const lineTotal = it => Math.round(it.price * 100) * it.qty / 100;
function totals(items) {
  const sub = items.reduce((sum, it) => sum + Math.round(it.price * 100) * it.qty, 0);
  const vat = Math.round(sub * VAT);
  return { sub: sub / 100, vat: vat / 100, total: (sub + vat) / 100 };
}

function addCell(tr, text, className) {
  const td = tr.insertCell();
  td.textContent = text;
  if (className) td.className = className;
  return td;
}

// أصناف فاتورة في جدول: صفحة «فاتورة جديدة» وصفحة الورقة بيستخدموها هي هي
function drawItems(table, items) {
  const body = table.tBodies[0];
  body.innerHTML = '';
  items.forEach((it, i) => {
    const tr = body.insertRow();
    addCell(tr, num(i + 1));
    addCell(tr, it.name);
    addCell(tr, num(it.qty), 'num');
    addCell(tr, money(it.price), 'num');
    addCell(tr, money(lineTotal(it)), 'num');
  });
  const t = totals(items);
  for (const k in t) table.querySelector('[data-total="' + k + '"]').textContent = money(t[k]);
}
~~~

~~~js js/new.js
// صفحة «فاتورة جديدة»
const form = document.getElementById('add');
const table = document.querySelector('table');
const SAY = { item: 'اكتب اسم الصنف.', qty: 'الكمية رقم صحيح، من ١ وطالع.', price: 'السعر أكبر من صفر.' };

function render() {
  document.getElementById('number').textContent = serial(nextNumber());
  drawItems(table, shop.draft);
  [...table.tBodies[0].rows].forEach((tr, i) => {
    const name = shop.draft[i].name;
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'احذف';
    b.setAttribute('aria-label', 'احذف ' + name);
    b.addEventListener('click', () => { shop.draft.splice(i, 1); save(); render(); });
    tr.insertCell().append(b);
  });
  document.getElementById('empty').hidden = shop.draft.length > 0;
  document.getElementById('done').disabled = shop.draft.length === 0;
}

for (const p of shop.products) document.getElementById('names').append(new Option('', p.name));

// اختار صنف من المخزن: سعره بيتكتب لوحده
form.item.addEventListener('change', () => {
  const p = findProduct(form.item.value.trim());
  if (p) form.price.value = p.price;
});

// كل خطأ بيتكتب جنب الحقل بتاعه
function check() {
  const name = form.item.value.trim(), p = findProduct(name);
  const before = shop.draft.filter(it => it.name === name).reduce((n, it) => n + it.qty, 0);
  const tooMany = p && before + form.qty.valueAsNumber > p.stock;
  form.qty.setCustomValidity(tooMany ? 'الموجود في المخزن ' + num(p.stock) + ' بس.' : '');
  let first = null;
  for (const id in SAY) {
    const f = form[id], ok = f.checkValidity();
    f.setAttribute('aria-invalid', String(!ok));
    document.getElementById(id + '-err').textContent = ok ? '' : f.validity.customError ? f.validationMessage : SAY[id];
    if (!ok && !first) first = f;
  }
  if (first) first.focus();
  return !first;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!check()) return;
  shop.draft.push({ name: form.item.value.trim(), qty: form.qty.valueAsNumber, price: form.price.valueAsNumber });
  save();
  render();
  form.reset();
  form.item.focus();
});

// احفظ: الفاتورة تدخل الدفتر، والكمية تتخصم من المخزن، وتفتح الورقة
document.getElementById('done').addEventListener('click', () => {
  const invoice = { number: nextNumber(), date: new Date().toISOString().slice(0, 10), items: shop.draft };
  for (const it of invoice.items) {
    const p = findProduct(it.name);
    if (p) p.stock -= it.qty;
  }
  shop.invoices.push(invoice);
  shop.draft = [];
  save();
  location.href = 'invoice.html?n=' + invoice.number;
});

render();
~~~

- **مين بيعمل إيه:** [[store.js]] بيفتكر، و [[table.js]] بيحسب ويرسم، و [[new.js]] بيسمع اللي بيحصل في الصفحة دي بس. كل صفحة بتحمّل التلاتة بالترتيب ده بـ [[defer]]، وبعدهم ملفها.
- **الفلوس بالقروش:** [[Math.round(price * 100) * qty]] وبنقسم على 100 في الآخر بس. لأن الكسور في JavaScript مش مظبوطة: [[0.1 + 0.2]] = [[0.30000000000000004]]، ومع فاتورة طويلة الفرق بيبان في آخر رقم.
- **[[minimumFractionDigits: 2]]:** رقمين بعد العلامة دايمًا ([[٤٥٫٥٠]] مش [[٤٥٫٥]])، فالأرقام بتقف تحت بعض.
- **[[load()]] بتتأكد من الشكل** قبل ما تصدّق البيانات. لو حد عدّلها من DevTools بإيده، البرنامج بيبدأ من [[data.js]] ومبيقعش.
- **الأخطاء جنب الحقل:** [[novalidate]] على الفورم عشان رسايلنا تظهر في السطر اللي تحت الحقل ([[aria-describedby]] بيربطهم) بدل فقاعة المتصفح. وفحص المخزن بـ [[setCustomValidity]]: بيخلي الحقل «غلط» بقاعدة من عندنا، والباقي بيتعامل معاه زي أي غلط.
- **[[datalist]]:** اقتراحات من المخزن، ومسموح تكتب حاجة تانية. «توصيل» مش صنف، فبيتكتب بسعره ومبيتخصمش من حتة.
- **الحذف:** كل زرار [[aria-label="احذف مقشة"]]، لأن «احذف» عشرين مرة في لستة الأزرار ملهاش معنى.

## الورقة

~~~html invoice.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فاتورة | أدوات البيت</title>
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/print.css">
<script src="js/data.js" defer></script>
<script src="js/store.js" defer></script>
<script src="js/table.js" defer></script>
<script src="js/invoice.js" defer></script>
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="50" height="50"> أدوات البيت</a>
  <nav aria-label="صفحات المحل">
    <a href="index.html">فاتورة جديدة</a>
    <a href="stock.html">المخزن</a>
    <a href="invoices.html" aria-current="page">الدفتر</a>
  </nav>
</header>
<main>
  <article id="paper">
    <div class="shop">
      <img src="images/logo.svg" alt="" width="64" height="64">
      <div>
        <h1>فاتورة <span id="number"></span></h1>
        <p>أدوات البيت، ٨ شارع السوق. <span id="date"></span></p>
      </div>
    </div>
    <table>
      <caption class="visually-hidden">أصناف الفاتورة</caption>
      <thead>
        <tr>
          <th scope="col">م</th>
          <th scope="col">الصنف</th>
          <th scope="col" class="num">الكمية</th>
          <th scope="col" class="num">السعر</th>
          <th scope="col" class="num">المجموع</th>
        </tr>
      </thead>
      <tbody></tbody>
      <tfoot>
        <tr>
          <th scope="row" colspan="4">قبل الضريبة</th>
          <td class="num" data-total="sub"></td>
        </tr>
        <tr>
          <th scope="row" colspan="4">ضريبة ١٤٪</th>
          <td class="num" data-total="vat"></td>
        </tr>
        <tr>
          <th scope="row" colspan="4">الإجمالي</th>
          <td class="num" data-total="total"></td>
        </tr>
      </tfoot>
    </table>
    <p>الاستبدال خلال ١٤ يوم بالفاتورة دي.</p>
    <p class="no-print"><button type="button" id="print">اطبع</button></p>
  </article>
</main>
<footer>
  <p>أدوات البيت، ٨ شارع السوق. البيانات محفوظة على الجهاز ده بس.</p>
</footer>
</body>
</html>
~~~

~~~js js/invoice.js
// صفحة الورقة: invoice.html?n=2
const n = Number(new URLSearchParams(location.search).get('n'));
const invoice = shop.invoices.find(i => i.number === n);

if (invoice) {
  document.title = 'فاتورة ' + serial(invoice.number) + ' | أدوات البيت';
  document.getElementById('number').textContent = serial(invoice.number);
  document.getElementById('date').textContent = day(invoice.date);
  drawItems(document.querySelector('table'), invoice.items);
  document.getElementById('print').addEventListener('click', () => print());
} else {
  document.querySelector('main').innerHTML = '<h1>مفيش فاتورة بالرقم ده</h1><p>شوف كل الفواتير في <a href="invoices.html">الدفتر</a>.</p>';
}
~~~

~~~css css/print.css
/* الورق: مقاس الورقة وهوامشها، ورقمها تحت */
@page {
  size: A4;
  margin: 12mm;
  @bottom-center { content: "صفحة " counter(page) " من " counter(pages); font: 10pt "Segoe UI", Tahoma, sans-serif; }
}

@media print {
  /* اللي مالوش لازمة في الورق */
  header, footer, .no-print { display: none !important; }

  /* الورقة هي الإطار: شيل الصينية والظل */
  body { display: block; background: none; }
  main { width: auto; margin: 0; padding: 0; border: 0; }
  #paper { padding: 0; box-shadow: none; }

  /* خط الورق أصغر من الشاشة: فاتورة ٤٠ صنف تطلع في ورقتين بدل تلاتة */
  body { font-size: 11pt; }
  #paper :is(th, td) { padding: 5px 8px; font-size: 11pt; }

  /* الصف ميتقسمش بين ورقتين */
  tr { break-inside: avoid; }

  /* لون صف العناوين واللوجو يتطبعوا حتى لو الخلفيات مقفولة في نافذة الطباعة */
  thead th, .shop img { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
}
~~~

- **[[?n=3]]:** صفحة واحدة لكل الفواتير، والرقم بيقولها ترسم أنهي. ولو الرقم مش موجود بتقول كده وبتدّيك لينك الدفتر.
- **[[@page { size: A4; margin: 12mm; }]]**، وجواها [[@bottom-center]] فيه [[counter(page)]] و [[counter(pages)]]: رقم الصفحة من عدد الصفحات. (Chrome بيدعم مربعات هامش الصفحة دي من نسخة 131.)
- **[[thead]] و [[tfoot]] بيتكرروا في كل ورقة لوحدهم**، ده سلوكهم الافتراضي في الطباعة. متكتبش [[display: block]] عليهم.
- **[[tr { break-inside: avoid; }]]:** الصف ميتقسمش نصه في ورقة ونصه في اللي بعدها.
- **الخط بـ [[pt]]:** مقاس الورق. بخط الشاشة الـ ٤٠ صنف طلعوا في ٣ ورقات، وبـ [[11pt]] وحشو أقل طلعوا في اتنين.
- **[[print-color-adjust: exact]]:** نافذة الطباعة فيها «Background graphics» مقفولة من الأول. جرّبت من غير السطر ده والخلفيات مقفولة: الأزرق اختفى، والكلام الأبيض اتطبع رمادي باهت.

## الدفتر

~~~live 560 640 invoices.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الدفتر | أدوات البيت</title>
<link rel="stylesheet" href="css/site.css">
<script src="js/data.js" defer></script>
<script src="js/store.js" defer></script>
<script src="js/table.js" defer></script>
<script src="js/invoices.js" defer></script>
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="50" height="50"> أدوات البيت</a>
  <nav aria-label="صفحات المحل">
    <a href="index.html">فاتورة جديدة</a>
    <a href="stock.html">المخزن</a>
    <a href="invoices.html" aria-current="page">الدفتر</a>
  </nav>
</header>
<main>
  <h1>دفتر الفواتير</h1>
  <table>
    <caption>الأحدث فوق. دوس على الرقم عشان تفتح الورقة.</caption>
    <thead>
      <tr>
        <th scope="col">الرقم</th>
        <th scope="col">اليوم</th>
        <th scope="col" class="num">الأصناف</th>
        <th scope="col" class="num">الإجمالي</th>
      </tr>
    </thead>
    <tbody></tbody>
    <tfoot>
      <tr>
        <th scope="row" colspan="3">المجموع</th>
        <td class="num" id="sum"></td>
      </tr>
    </tfoot>
  </table>
</main>
<footer>
  <p>أدوات البيت، ٨ شارع السوق. البيانات محفوظة على الجهاز ده بس.</p>
</footer>
</body>
</html>
~~~

~~~js js/invoices.js
// صفحة الدفتر: كل الفواتير، الأحدث فوق
const table = document.querySelector('table');
let sum = 0;

for (const inv of [...shop.invoices].reverse()) {
  const tr = table.tBodies[0].insertRow(), t = totals(inv.items).total;
  sum += Math.round(t * 100);
  const a = document.createElement('a');
  a.href = 'invoice.html?n=' + inv.number;
  a.textContent = serial(inv.number);
  tr.insertCell().append(a);
  addCell(tr, day(inv.date));
  addCell(tr, num(inv.items.length), 'num');
  addCell(tr, money(t), 'num');
}
document.getElementById('sum').textContent = money(sum / 100);
~~~

- [[[...shop.invoices].reverse()]]: نسخة بالعكس. [[reverse()]] لوحدها بتقلب المصفوفة الأصلية نفسها، وأول حفظ بعدها كان هيلخبط الدفتر.

## المخزن

~~~live 900 1100 stock.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>المخزن | أدوات البيت</title>
<link rel="stylesheet" href="css/site.css">
<script src="js/data.js" defer></script>
<script src="js/store.js" defer></script>
<script src="js/table.js" defer></script>
<script src="js/stock.js" defer></script>
</head>
<body>
<header>
  <a href="index.html"><img src="images/logo.svg" alt="" width="50" height="50"> أدوات البيت</a>
  <nav aria-label="صفحات المحل">
    <a href="index.html">فاتورة جديدة</a>
    <a href="stock.html" aria-current="page">المخزن</a>
    <a href="invoices.html">الدفتر</a>
  </nav>
</header>
<main>
  <h1>المخزن</h1>
  <form id="in">
    <div class="field">
      <label for="product">بضاعة وصلت</label>
      <select id="product" name="product"></select>
    </div>
    <div class="field">
      <label for="count">العدد</label>
      <input id="count" name="count" type="number" min="1" step="1" required>
    </div>
    <button>سجّل</button>
  </form>
  <p id="said" role="status"></p>
  <table>
    <caption>الموجود على الرف</caption>
    <thead>
      <tr>
        <th scope="col">الصنف</th>
        <th scope="col" class="num">السعر</th>
        <th scope="col" class="num">الموجود</th>
        <th scope="col">الحالة</th>
      </tr>
    </thead>
    <tbody></tbody>
  </table>
</main>
<footer>
  <p>أدوات البيت، ٨ شارع السوق. البيانات محفوظة على الجهاز ده بس.</p>
</footer>
</body>
</html>
~~~

~~~js js/stock.js
// صفحة المخزن: الموجود من كل صنف، وتسجيل بضاعة جديدة
const form = document.getElementById('in');
const body = document.querySelector('tbody');

const state = p => p.stock === 0 ? ['out', 'خلص'] : p.stock <= p.low ? ['low', 'اطلب بضاعة'] : ['ok', 'تمام'];

function render() {
  body.innerHTML = '';
  for (const p of shop.products) {
    const tr = body.insertRow();
    const th = document.createElement('th');
    th.scope = 'row';
    th.dataset.pic = p.pic; // site.css بيحط الرسمة من الاسم ده
    th.textContent = p.name;
    tr.append(th);
    addCell(tr, money(p.price), 'num');
    addCell(tr, num(p.stock), 'num');
    const [className, text] = state(p), badge = document.createElement('span');
    badge.className = 'badge ' + className;
    badge.textContent = text;
    tr.insertCell().append(badge);
  }
}

for (const p of shop.products) form.product.append(new Option(p.name));

form.addEventListener('submit', e => {
  e.preventDefault();
  const p = findProduct(form.product.value);
  p.stock += form.count.valueAsNumber;
  save();
  render();
  document.getElementById('said').textContent = 'اتسجّل: ' + p.name + ' بقى ' + num(p.stock) + '.';
  form.reset();
});

render();
~~~

- الرسمة جنب الصنف زينة، فمكانها الـ CSS: [[stock.js]] بيكتب اسمها بس ([[th.dataset.pic = p.pic]])، و [[site.css]] عنده قاعدة لكل اسم.
- الحالة كلام ولون: «تمام»، و «اطلب بضاعة» لما نوصل لحد الطلب، و «خلص» عند الصفر.
- [[<p id="said" role="status">]]: بعد ما تسجّل بضاعة، قارئ الشاشة بيقول «اتسجّل: سكينة مطبخ بقى ١٢» من غير ما الفوكس يتنقل.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| زرار «زوّد» مبيعملش حاجة، و Console فيه [[Cannot set properties of null]] | بتلف على كل [[form.elements]]، والزرار نفسه واحد منهم وملوش سطر خطأ. ده باج كان في حلي الأول | لف على الحقول اللي ليها رسالة بس ([[for (const id in SAY)]]) |
| في الورق عمود «م» عريض قوي، والعناوين مش فوق أعمدتها ومش بتتكرر | [[thead, tfoot { display: block; }]]: مبقوش جزء من الجدول | سيب الـ [[display]] زي ما هو |
| الحلل نقصت مرتين | دوست «احفظ» مرتين والفاتورة لسه مفتوحة | [[shop.draft = []]] قبل ما تنقل للورقة، والزرار [[disabled]] لما الفاتورة تبقى فاضية |

~~~text الناتج (Chrome 159)
كمية 0 وسعر -5          الكمية رقم صحيح، من ١ وطالع.  /  السعر أكبر من صفر.
                        الـ focus راح لـ #qty، ومفيش صف اتزوّد
الصنف فاضي              اكتب اسم الصنف.
٦ حلل والموجود ٥        الموجود في المخزن ٥ بس.
٢ حلة + ٦ كوبايات + ٣ لمبات
                        قبل الضريبة ١٬٠٢٧٫٧٥   الضريبة ١٤٣٫٨٩   الإجمالي ١٬١٧١٫٦٤   (وبعد الـ refresh نفسهم)
زرار الحذف               aria-label="احذف حلة صاج"
احفظ                    فتحت invoice.html?n=3 ، والتاب «فاتورة ٠٠٠٣ | أدوات البيت»
المخزن بعدها             حلة صاج ٥ ← ٣ «اطلب بضاعة»   كوباية صاج ٦٠ ← ٥٤   لمبة LED ٣ ← ٠ «خلص»
الدفتر                   ٣ فواتير، والمجموع ١٬٨٨١٫٨٦ ، والفاتورة الجاية رقم ٠٠٠٤

الطباعة بـ 40 صنف (والخلفيات مقفولة):
  ورقتين A4: من ١ لـ ٢٢ في الأولى، ومن ٢٣ لـ ٤٠ في التانية
  كل ورقة: صف العناوين فوق، والتلات سطور بتوع الإجمالي تحت، و «صفحة 1 من 2» و «صفحة 2 من 2»
  «احذف» و «زوّد» و «اطبع» وقايمة الصفحات: مش موجودين في الورق
  الطبعتين: نفس النص بالظبط
axe: 0 violations في الأربع صفحات   الـ validator: مفيش رسايل   عرض 360: scrollWidth = 360
~~~` },
        { lvl: 'فكرة', dir: "my-tracker", site: 1, pic: "my-tracker", t: R`جدول لحاجة بتتابعها انت`, what: R`مصاريفك، أو ماتشات فريقك، أو مذاكرتك: جدول بياناته حقيقية من عندك، بترتيب وبحث وصفحة طباعة. انت اللي تحدد الأعمدة. التصميم الجاهز طابعة قديمة، والجدول هو الورقة المخططة اللي طالعة منها، ولون الورقة والطابعة متغيرات في أول [[css/site.css]] لو عايز تغيّرهم. وعليك:
• [[index.html]]: العنوان، وشاشة الطابعة [[<p id="lcd" role="status">]]، وخانة البحث، وزرار «اطبع»، والجدول.
• [[js/data.js]]: بياناتك انت، ٣٠ صف على الأقل.
• [[js/app.js]]: الترتيب والبحث، والاتنين في الـ URL.
• [[css/print.css]]: الورقة بس، من غير الطابعة ولا البحث.`, tree: R`my-tracker/ | فولدر المتابعة
  index.html | الصفحة، والجدول فيها فاضي
  css/ | ملفات الشكل
    site.css | الطابعة والورقة، جاهز
    print.css | ورقة A4، انت اللي بتكتبه
  js/ | بياناتك والكود
    data.js | الصفوف بتاعتك | كل يوم هتفتح الملف ده بس، فمفيش فيه كود يتكسر
    app.js | الترتيب والبحث والـ URL
  images/ | الرسومات
    printer.svg | الطابعة، أول الصفحة
    logo.svg | أيقونة التاب`, done: R`فيه ٣٠ صف حقيقي على الأقل، والترتيب والبحث في الـ URL، والطباعة نضيفة، وواحد صاحبك فتح اللينك وشاف نفس الترتيب.`, ext: R`زوّد رسم بياني بسيط بـ SVG أو CSS (أعمدة بـ [[height]] من متغير) جنب الجدول. وشهر تاني في ملف بيانات لوحده.`, ready: R`فك فولدر [[my-tracker]]، واعمل جواه [[index.html]] و [[css/print.css]] وفولدر [[js]] فيه [[data.js]] و [[app.js]].

~~~css css/site.css
/* تصميم «مصاريفي»: طابعة قديمة، والجدول هو الورقة المخططة اللي طالعة منها */
:root { --desk: #b7ad97; --body: #e6dfcd; --edge: #c3b9a1; --paper: #fbfdf7; --bar: #dcf0dc; --green: #1f5c38; --ink: #202b24; --hot: #b53f1b }
* { box-sizing: border-box }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: var(--desk); color: var(--ink); font: 17px/1.6 "Segoe UI", Tahoma, sans-serif }
h1, p { margin: 0 }
img { display: block; max-width: 100%; height: auto }
:focus-visible { outline: 3px solid #0b57a4; outline-offset: 2px }

/* جسم الطابعة: العنوان والبحث والشاشة الصغيرة */
header { width: min(1040px, 100% - 24px); margin: 26px auto 0 }
.panel { position: relative; display: grid; margin-inline: 2.3%; grid-template-columns: 1fr auto; gap: 18px 34px; align-items: center; padding: 24px clamp(18px, 8vw, 104px) 40px; background: var(--body); border-bottom: 12px solid #26332c; border-radius: 0 0 26px 26px }
.panel::before { content: ""; position: absolute; inset: 0 0 auto; height: 2px; background: var(--edge) }
h1 { font-size: clamp(32px, 5.4vw, 54px); font-weight: 900; line-height: 1.2 }
.lcd { min-width: 230px; padding: 10px 18px; background: #203a2b; border: 4px solid #9c937d; border-radius: 10px; color: #c9f7b4; font: 700 22px/1.5 Consolas, "Courier New", monospace; text-align: center }
.tools { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 14px; align-items: end }
.tools label { flex: 1 1 240px; display: grid; gap: 4px; font-weight: 700 }
.tools input { width: 100%; padding: 11px 14px; background: #fff; border: 2px solid #7a7260; border-radius: 10px; color: inherit; font: inherit }
.tools button { padding: 11px 30px; background: var(--hot); border: 2px solid var(--hot); border-bottom: 6px solid #7d2709; border-radius: 12px; color: #fff; font: inherit; font-weight: 800; cursor: pointer }
.tools button:hover { background: #9c3413 }
.tools button:active { transform: translateY(3px); border-bottom-width: 3px }

/* الورقة: خرمين على الجنب، وسطر أخضر وسطر أبيض */
main { width: min(860px, 100% - 40px); margin: -12px auto 0; padding: 26px 48px 30px; position: relative; background-color: var(--paper); background-image: radial-gradient(circle at 50% 50%, #978d76 6.5px, transparent 7.2px), radial-gradient(circle at 50% 50%, #978d76 6.5px, transparent 7.2px); background-size: 40px 28px; background-repeat: repeat-y; background-position: left top, right top; box-shadow: 0 16px 0 -6px #e3e6d9, inset 0 14px 14px -10px #0007 }
main::before { content: ""; position: absolute; inset: 0 40px; border-inline: 2px dashed #b9c9b6; pointer-events: none }
table { position: relative; width: 100%; border-collapse: collapse }
caption { padding: 0 14px 12px; text-align: start; color: #4b5a4f }
th, td { padding: 8px 14px; text-align: start }
thead th { border-block: 3px double var(--green); padding-block: 0 }
thead button { all: unset; box-sizing: border-box; width: 100%; padding: 9px 0; color: var(--green); font-weight: 800; cursor: pointer; white-space: nowrap }
thead button:hover { text-decoration: underline }
thead button:focus-visible { outline: 3px solid #0b57a4 }
/* السهم من aria-sort، فالشكل والمعنى مبيختلفوش */
thead button::after { content: "\00a0↕"; color: #6c7c70; font-weight: 400 }
[aria-sort="ascending"] button::after { content: "\00a0▲"; color: var(--hot) }
[aria-sort="descending"] button::after { content: "\00a0▼"; color: var(--hot) }
tbody tr:nth-child(odd) { background: var(--bar) }
tbody tr:hover { background: #ffeeb8 }
.num { text-align: end; font-variant-numeric: tabular-nums; white-space: nowrap }
tfoot :is(th, td) { border-top: 3px double var(--green); padding-top: 12px; font-size: 21px; font-weight: 900 }

footer { margin-top: auto; padding: 44px 20px 24px; text-align: center }

@media (max-width: 640px) {
  .panel { grid-template-columns: 1fr; gap: 14px; padding: 16px 16px 30px }
  .lcd { min-width: 0 }
  .tools button { flex: 1 }
  main { padding-inline: 24px; background-size: 22px 28px }
  caption { padding-inline: 6px }
  main::before { inset-inline: 22px }
  main { background-image: radial-gradient(circle at 50% 50%, #978d76 4.5px, transparent 5.2px), radial-gradient(circle at 50% 50%, #978d76 4.5px, transparent 5.2px) }
  th, td { padding-inline: 5px }
  body { font-size: 16px }
}
@media (max-width: 340px) { body { font-size: 14px } main { width: calc(100% - 24px); padding-inline: 22px } th, td { padding-inline: 2px } thead button::after { content: none } }
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect width="96" height="96" rx="18" fill="#1f5c38"/><path d="M22 14h52v68H22z" fill="#fbfdf7"/><path d="M32 24h32v10H32zM32 44h32v10H32zM32 64h32v10H32z" fill="#9fd1a5"/><path d="M27 20v56M69 20v56" stroke="#1f5c38" stroke-width="4" stroke-linecap="round" stroke-dasharray="0.1 9"/>
</svg>
~~~

~~~svg images/printer.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 190" width="1040" height="190">
  <path d="M210 0h620v96H210z" fill="#fbfdf7"/><path d="M246 8h548v16H246z" fill="#cfe8d0"/><path d="M246 40h548v16H246z" fill="#cfe8d0"/><path d="M246 72h548v16H246z" fill="#cfe8d0"/><path d="M246 0v96M794 0v96" stroke="#b9c9b6" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="228" cy="8" r="3.6" fill="#a9a08b"/><circle cx="228" cy="24" r="3.6" fill="#a9a08b"/><circle cx="228" cy="40" r="3.6" fill="#a9a08b"/><circle cx="228" cy="56" r="3.6" fill="#a9a08b"/><circle cx="228" cy="72" r="3.6" fill="#a9a08b"/><circle cx="228" cy="88" r="3.6" fill="#a9a08b"/><circle cx="812" cy="8" r="3.6" fill="#a9a08b"/><circle cx="812" cy="24" r="3.6" fill="#a9a08b"/><circle cx="812" cy="40" r="3.6" fill="#a9a08b"/><circle cx="812" cy="56" r="3.6" fill="#a9a08b"/><circle cx="812" cy="72" r="3.6" fill="#a9a08b"/><circle cx="812" cy="88" r="3.6" fill="#a9a08b"/>
  <path d="M300 13h150M300 29h220M300 45h120M300 61h190M620 13h60M640 29h60M620 45h80M630 61h50" stroke="#5a6b5c" stroke-width="4" stroke-dasharray="4 3"/>
  <path d="M24 190V120a34 34 0 0 1 34-34h924a34 34 0 0 1 34 34v70z" fill="#e6dfcd"/><path d="M58 86h924a34 34 0 0 1 34 34v6H24v-6a34 34 0 0 1 34-34z" fill="#f3eee0"/>
  <rect x="170" y="112" width="700" height="52" rx="10" fill="#26332c"/><path d="M170 146h700v8a10 10 0 0 1-10 10H180a10 10 0 0 1-10-10z" fill="#151d19"/><path d="M186 137h668" stroke="#8fa096" stroke-width="5"/>
  <rect x="560" y="118" width="76" height="38" rx="6" fill="#d9542b"/><rect x="570" y="126" width="56" height="8" rx="2" fill="#fbd9c6"/><path d="M584 156h28l-6 8h-16z" fill="#2b2b2b"/><path d="M636 128c60-14 130-12 200 4" fill="none" stroke="#d8d0bb" stroke-width="7"/><path d="M636 128c60-14 130-12 200 4" fill="none" stroke="#8d8471" stroke-width="7" stroke-dasharray="1.5 5"/>
  <path d="M8 142h16v36H8a8 8 0 0 1-8-8v-20a8 8 0 0 1 8-8zM1016 142h16a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8h-16z" fill="#5f5a4d"/><path d="M6 146v28M12 146v28M18 146v28M1022 146v28M1028 146v28M1034 146v28" stroke="#3d392f" stroke-width="2.5"/>
</svg>
~~~`, sol: R`نسخة نموذجية: مصاريف شهر واحد (٣٠ بند، والأرقام متخيلة). انت هتحط بياناتك الحقيقية مكان [[DATA]].

~~~live 900 1000 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مصاريف نوفمبر</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/site.css">
<link rel="stylesheet" href="css/print.css" media="print">
<script src="js/data.js" defer></script>
<script src="js/app.js" defer></script>
</head>
<body>
<header>
  <img src="images/printer.svg" alt="" width="1040" height="190">
  <div class="panel">
    <h1>مصاريف نوفمبر</h1>
    <p class="lcd" id="lcd" role="status"></p>
    <div class="tools">
      <label>دوّر في البند أو القسم
        <input id="q" type="search" autocomplete="off">
      </label>
      <button type="button" id="print">اطبع</button>
    </div>
  </div>
</header>
<main>
  <table>
    <caption>دوس على اسم العمود عشان ترتّب بيه.</caption>
    <thead>
      <tr>
        <th scope="col" data-key="day"><button type="button">اليوم</button></th>
        <th scope="col" data-key="what"><button type="button">البند</button></th>
        <th scope="col" data-key="kind"><button type="button">القسم</button></th>
        <th scope="col" data-key="amount" class="num"><button type="button">المبلغ</button></th>
      </tr>
    </thead>
    <tbody id="rows"></tbody>
    <tfoot>
      <tr>
        <th scope="row" colspan="3">المجموع</th>
        <td class="num" id="sum"></td>
      </tr>
    </tfoot>
  </table>
</main>
<footer>
  <p>اللينك بيفتكر الترتيب والبحث. ابعته زي ما هو.</p>
</footer>
</body>
</html>
~~~

~~~js js/app.js
const q = document.getElementById('q');
const rows = document.getElementById('rows');
const heads = document.querySelectorAll('th[data-key]');
const num = n => n.toLocaleString('ar-EG');

// الـ URL هو المرجع: ?q=مواصلات&sort=amount&dir=desc
function state() {
  const p = new URLSearchParams(location.search);
  const sort = [...heads].some(h => h.dataset.key === p.get('sort')) ? p.get('sort') : 'day';
  return { q: p.get('q') || '', sort, dir: p.get('dir') === 'desc' ? 'desc' : 'asc' };
}
function url(s) {
  const p = new URLSearchParams();
  if (s.q) p.set('q', s.q);
  p.set('sort', s.sort);
  p.set('dir', s.dir);
  return '?' + p;
}

function render() {
  const s = state();
  const list = DATA.filter(r => (r.what + ' ' + r.kind).includes(s.q));
  list.sort((a, b) => {
    const x = a[s.sort], y = b[s.sort];
    const c = typeof x === 'number' ? x - y : x.localeCompare(y, 'ar');
    return s.dir === 'asc' ? c : -c;
  });

  rows.innerHTML = '';
  for (const r of list) {
    const tr = rows.insertRow();
    tr.insertCell().textContent = num(r.day);
    tr.insertCell().textContent = r.what;
    tr.insertCell().textContent = r.kind;
    const amount = tr.insertCell();
    amount.textContent = num(r.amount);
    amount.className = 'num';
  }
  // المجموع للي ظاهر بس
  const sum = num(list.reduce((n, r) => n + r.amount, 0)) + ' ج';
  document.getElementById('sum').textContent = sum;
  document.getElementById('lcd').textContent = list.length ? 'البنود ' + num(list.length) + ' = ' + sum : 'مفيش بند كده';

  for (const h of heads) {
    if (h.dataset.key === s.sort) h.setAttribute('aria-sort', s.dir === 'asc' ? 'ascending' : 'descending');
    else h.removeAttribute('aria-sort');
  }
}

for (const h of heads) {
  h.querySelector('button').addEventListener('click', () => {
    const s = state();
    const dir = s.sort === h.dataset.key && s.dir === 'asc' ? 'desc' : 'asc';
    history.pushState(null, '', url({ ...s, sort: h.dataset.key, dir }));
    render();
  });
}
q.addEventListener('input', () => {
  history.replaceState(null, '', url({ ...state(), q: q.value.trim() }));
  render();
});
document.getElementById('print').addEventListener('click', () => print());

// أول فتح، و Back، و Forward: خانة البحث والجدول من الـ URL
function fromURL() { q.value = state().q; render(); }
window.addEventListener('popstate', fromURL);
fromURL();
~~~

~~~css css/print.css
/* الورقة بس: مفيش طابعة ولا بحث */
@page { size: A4; margin: 12mm; }
header img, .lcd, .tools, caption, footer { display: none; }
body { display: block; background: none; font-size: 11pt; }
header, main { width: auto; margin: 0; padding: 0; background: none; box-shadow: none; }
main::before { content: none; }
.panel { display: block; padding: 0 0 5mm; background: none; border: 0; }
h1 { font-size: 20pt; }
th, td { padding-block: 3px; }
thead button { display: contents; }
thead button::after { content: none; } /* سهم العمود المترتب بيفضل */
tbody tr { break-inside: avoid; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
~~~

**هتشوف إيه:** طابعة عليها «مصاريف نوفمبر»، وشاشة خضرا مكتوب فيها «البنود ٣٠ = ٥٬٢٧٠ ج»، وورقة بسطر أخضر وسطر أبيض. دوس «المبلغ» مرتين والأغلى بيطلع فوق. اكتب «مواصلات» والشاشة بتقول «البنود ٨ = ٤٣٥ ج».

**ليه كده:**

- **كل حاجة بتتغيّر بتتكتب في الـ URL:** البحث بـ [[replaceState]] والترتيب بـ [[pushState]]، والقراية من الـ URL بس ([[state()]]). فاللينك اللي تبعته لصاحبك بيفتح عنده بنفس البحث والترتيب.
- **[[?sort=zzz]]:** أي حد يقدر يكتب أي حاجة في اللينك، فـ [[state()]] بتقبل أسماء الأعمدة الموجودة بس، وغير كده بترجع لليوم.
- **المجموع للي ظاهر بس:** بيتحسب من [[list]] بعد الفلتر، مش من كل البيانات. ده اللي بيخلي الجدول يجاوب على سؤال حقيقي: «صرفت كام على المواصلات؟».
- **اليوم رقم بس:** اسم الشهر في العنوان، فمتكررش في ٣٠ صف. وده اللي خلّى الأربع أعمدة يدخلوا عرض الموبايل.
- **[[media="print"]] على لينك [[print.css]]:** الملف كله للورق، فمحتاجش [[@media print]] جواه.
- **الطباعة:** الأسطر الخضرا بتتطبع ([[print-color-adjust: exact]])، والصف ميتقسمش، والـ ٣٠ بند في ورقة واحدة.
- **ليه الشكل ده:** جدول واحد بيعمل حاجة واحدة كويس أحسن من dashboard كبير مش بتستخدمه. لو حسيت إنك محتاج رسم، ده الـ «خليه بتاعك».

## الغلطة اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| طبعت ٦٠ بند في ورقتين، وصف العناوين في الورقة التانية فاضي: الخطوط موجودة والأسامي لأ | الأسامي جوه [[<button>]]، و Chrome بيكرر الـ [[thead]] من غير الزراير اللي جواه. حصلت معايا | [[thead button { display: contents; }]] في [[print.css]]: الزرار بيختفي كصندوق ويفضل كلامه نص عادي جوه الـ [[th]] |

~~~text الناتج (Chrome 159)
أول فتح                   البنود ٣٠ = ٥٬٢٧٠ ج
«المبلغ» مرتين             ?sort=amount&dir=desc   أول صف: ١٥ · كورس أونلاين · تعليم · ٦٠٠
كتبت «مواصلات»            ?q=مواصلات&sort=amount&dir=desc   البنود ٨ = ٤٣٥ ج
Back                      ?sort=amount&dir=asc   ٣٠ بند، وخانة البحث فضيت
نفس اللينك في تاب جديد     البنود ٨ = ٤٣٥ ج، وأول صف: ٢٧ · تاكسي متأخر · مواصلات · ١٢٠
?sort=zzz                 متترتبة باليوم
?q=zzz                    مفيش بند كده
Save as PDF               ٣٠ بند: ورقة A4 واحدة.   ٦٠ بند: ورقتين، والعناوين فوق الاتنين
axe: 0 violations   الـ validator: مفيش رسايل   عرض 360: scrollWidth = 360
~~~

## للرجوع: ملف البيانات

~~~js js/data.js
// مصاريف شهر، ٣٠ بند (أرقام متخيلة). حط بياناتك انت هنا
const DATA = [
  { day: 1, what: 'مواصلات الشغل', kind: 'مواصلات', amount: 45 },
  { day: 1, what: 'فطار', kind: 'أكل', amount: 35 },
  { day: 2, what: 'شحن موبايل', kind: 'فواتير', amount: 100 },
  { day: 3, what: 'خضار وفاكهة', kind: 'بيت', amount: 180 },
  { day: 4, what: 'مواصلات الشغل', kind: 'مواصلات', amount: 45 },
  { day: 5, what: 'غدا مع أصحابي', kind: 'أكل', amount: 150 },
  { day: 6, what: 'كتاب برمجة', kind: 'تعليم', amount: 320 },
  { day: 7, what: 'مواصلات الشغل', kind: 'مواصلات', amount: 45 },
  { day: 8, what: 'فاتورة النت', kind: 'فواتير', amount: 350 },
  { day: 9, what: 'قهوة', kind: 'أكل', amount: 40 },
  { day: 10, what: 'جيم (شهر)', kind: 'صحة', amount: 500 },
  { day: 11, what: 'مواصلات الشغل', kind: 'مواصلات', amount: 45 },
  { day: 12, what: 'هدية عيد ميلاد', kind: 'هدايا', amount: 250 },
  { day: 13, what: 'فطار', kind: 'أكل', amount: 35 },
  { day: 14, what: 'سوبر ماركت', kind: 'بيت', amount: 420 },
  { day: 15, what: 'كورس أونلاين', kind: 'تعليم', amount: 600 },
  { day: 16, what: 'مواصلات الشغل', kind: 'مواصلات', amount: 45 },
  { day: 17, what: 'أدوية', kind: 'صحة', amount: 210 },
  { day: 18, what: 'عشا برّه', kind: 'أكل', amount: 260 },
  { day: 19, what: 'فاتورة الكهربا', kind: 'فواتير', amount: 280 },
  { day: 20, what: 'مواصلات الشغل', kind: 'مواصلات', amount: 45 },
  { day: 21, what: 'قهوة', kind: 'أكل', amount: 40 },
  { day: 22, what: 'تصليح جزمة', kind: 'بيت', amount: 60 },
  { day: 23, what: 'سينما', kind: 'خروج', amount: 180 },
  { day: 24, what: 'مواصلات الشغل', kind: 'مواصلات', amount: 45 },
  { day: 25, what: 'سوبر ماركت', kind: 'بيت', amount: 390 },
  { day: 26, what: 'فطار', kind: 'أكل', amount: 35 },
  { day: 27, what: 'تاكسي متأخر', kind: 'مواصلات', amount: 120 },
  { day: 28, what: 'شحن موبايل', kind: 'فواتير', amount: 100 },
  { day: 30, what: 'خروجة آخر الشهر', kind: 'خروج', amount: 300 }
];
~~~` },
      ],
      l: 1,
      n: "جدول بيانات حقيقي: عناوين مربوطة بالخلايا، وبيتعرض على الموبايل، وبيترتب ويتقسم صفحات",
      items: [
        {
          cmd: "table",
          ref: [
            { t: "WHATWG: the table element", url: "https://html.spec.whatwg.org/multipage/tables.html#the-table-element" },
            { t: "MDN: <table>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table" },
            { t: "WHATWG: the caption element", url: "https://html.spec.whatwg.org/multipage/tables.html#the-caption-element" },
            { t: "MDN: <caption>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/caption" },
            { t: "WHATWG: the tbody element", url: "https://html.spec.whatwg.org/multipage/tables.html#the-tbody-element" },
            { t: "MDN: <tbody>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tbody" },
            { t: "WHATWG: the tfoot element", url: "https://html.spec.whatwg.org/multipage/tables.html#the-tfoot-element" },
            { t: "MDN: <tfoot>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tfoot" },
            { t: "WHATWG: the thead element", url: "https://html.spec.whatwg.org/multipage/tables.html#the-thead-element" },
            { t: "MDN: <thead>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/thead" },
          ],
          practice: [
            { lvl: 'تطبيق', t: R`**ابني:** جدول حصص أسبوعي لـ «جيم الأبطال»: الأيام في الـ thead (th بـ [[scope="col"]])، والأوقات أول عمود (th بـ [[scope="row"]])، وحصة طولها ساعتين بـ [[rowspan="2"]]، و caption «جدول الحصص».`, done: R`الجدول مفيهوش خلية زيادة ولا ناقصة (كل صف عدد خلاياه صح بعد حساب الـ rowspan)، والخلية الطويلة ارتفاعها قد صفين ([[getBoundingClientRect]])، وتاب Accessibility بيقول columnheader للأيام و rowheader للأوقات.`, sol: R`~~~live 290 290
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>جدول الحصص</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  table { border-collapse: collapse; width: 100%; max-width: 640px; }
  caption { font-weight: 700; padding-block-end: 8px; }
  th, td { border: 1px solid #a1a1aa; padding: 8px; text-align: center; }
  thead th { background: #f4f4f5; }
</style>
</head>
<body>
<main>
<h1>جيم الأبطال</h1>
<table>
  <caption>جدول الحصص</caption>
  <thead>
    <tr>
      <th scope="col">الوقت</th>
      <th scope="col">السبت</th>
      <th scope="col">الأحد</th>
      <th scope="col">الاتنين</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">6 م</th>
      <td id="long" rowspan="2">كروس فت (ساعتين)</td>
      <td>يوجا</td>
      <td>ملاكمة</td>
    </tr>
    <tr>
      <th scope="row">7 م</th>
      <td>سباحة</td>
      <td>يوجا</td>
    </tr>
    <tr>
      <th scope="row">8 م</th>
      <td>ملاكمة</td>
      <td>—</td>
      <td>كارديو</td>
    </tr>
  </tbody>
</table>
</main>
</body>
</html>
~~~

**السطر اللي بيلخبط:** الخلية اللي عليها [[rowspan="2"]] واخدة مكان في الصف اللي تحتها. فالصف بتاع «7 م» فيه عنوان وخليتين بس، مش ٣. لو كتبت خلية زيادة الصف هيطلع عمود خامس.

- [[scope="col"]] يعني العنوان ده لكل العمود اللي تحته، و [[scope="row"]] لكل الصف اللي جنبه. قارئ الشاشة بيستخدمهم عشان يقول «الأحد، 6 م، يوجا» مش «يوجا» بس.
- [[caption]] لازم أول ابن في [[table]]، وهو اسم الجدول.
- [[border-collapse: collapse]] بيخلي الحدود خط واحد.

**الغلطة الشائعة:** تحسب عدد الخلايا في كل صف من غير ما تنقص الـ rowspan. جرّب [[table.rows[1].cells.length]] تلاقيها ٣ وباقي الصفوف ٤، وده صح مش غلط.

~~~text الناتج
عدد الخلايا في كل صف: 4 , 4 , 3 , 4  (التاني ٣ بسبب الـ rowspan)
ارتفاع الصف الواحد 38px، والخلية الطويلة 76px
أدوار Chrome: rowheader = 3 , columnheader = 4
validator: 0 error
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** حد كتب ملاحظة جوه الجدول نفسه: [[<table><tr><td>1</td></tr><p>ملاحظة</p></table>]]. الملاحظة هتظهر فين؟ تحت الجدول، ولا فوقه، ولا جوه خلية؟`, done: R`ظهرت **فوق** الجدول: [[document.body.innerHTML]] رجّع [[<p>ملاحظة</p><table>...]]. المتصفح بيطلّع أي حاجة مش خلية برّه الجدول وبيحطها قبله. ونفس الحاجة بتحصل لو نسيت [[</table>]]: الكلام اللي بعده بيطلع فوقه.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الملاحظة</title>
</head>
<body>
<table><tr><td>1</td></tr><p>ملاحظة</p></table>
</body>
</html>
~~~

**الإجابة:** فوق الجدول. جوه [[table]] المسموح صفوف وخلايا بس. ولما المتصفح يلاقي حاجة تانية زي [[p]]، بيطبّق قاعدة اسمها foster parenting: بيطلّعها برّه الجدول ويحطها **قبله**.

والمفاجأة إن المتصفح زوّد كمان [[tbody]] لوحده، رغم إنك مكتبتهوش.

**التصليح:** حط الملاحظة في المكان اللي ينفع. لو عايزها تتقري مع الجدول، خليها [[caption]] أو خلية. ولو برّه، حطها بعد [[</table>]]:

~~~html
<table>
  <caption>ملاحظة</caption>
  <tr><td>1</td></tr>
</table>
~~~

**الغلطة الشائعة:** تحط [[<div>]] أو [[<form>]] بين الصفوف عشان تلف صف. ده بيطلع برّه الجدول برضه، والصف بيفضل في مكانه. لو عايز صف قابل للإرسال، حط الفورم جوه خلية.

~~~text الناتج
document.body.innerHTML:
<p>ملاحظة</p><table><tbody><tr><td>1</td></tr></tbody></table>
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** جدول طلبات العناوين فيه مكتوبة [[<td><b>العميل</b></td>]]، فشكلها عنوان. افتح تاب Accessibility على خلية عادية وبص اسم العمود، وبعدين صلّحه.`, done: R`قبل: كل الخلايا دورها [[LayoutTableCell]] (Chrome اعتبره جدول تنسيق) ومفيش [[columnheader]] خالص، فقارئ الشاشة بيقرا الأرقام من غير أسامي أعمدتها. بعد [[<th scope="col">]]: العناوين بقت columnheader والخط التقيل جه لوحده من غير [[<b>]].`, sol: R`قبل:

~~~html
<table>
  <tr><td><b>العميل</b></td><td><b>الإجمالي</b></td></tr>
  <tr><td>منى علي</td><td>1250</td></tr>
</table>
~~~

بعد:

~~~live 160 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطلبات</title>
<style>th { text-align: start; }</style>
</head>
<body>
<main>
<h1>الطلبات</h1>
<table>
  <caption>آخر الطلبات</caption>
  <thead>
    <tr><th scope="col">العميل</th><th scope="col">الإجمالي</th></tr>
  </thead>
  <tbody>
    <tr><td>منى علي</td><td>1250</td></tr>
  </tbody>
</table>
</main>
</body>
</html>
~~~

**ليه التصليح ده مهم:** [[<b>]] تقيل في الشكل بس. Chrome شاف جدول مفيهوش أي عنوان فاعتبره جدول تنسيق، ودور خلاياه [[LayoutTableCell]]، يعني قارئ الشاشة ممكن يقراه كلام عادي من غير ما يقول إنه جدول. ولما المستخدم يوصل لـ 1250 يسمع الرقم من غير ما يعرف ده إيه. مع [[th]] بيسمع «الإجمالي، 1250».

و [[th]] تقيل وفي النص افتراضيًا، فالـ [[<b>]] مبقتش لازمة. و [[text-align: start]] بترجّعه لبداية الخلية لو عايز.

**الغلطة الشائعة:** تستخدم [[<td class="header">]] وتعمله تقيل بالـ CSS. نفس المشكلة: الشكل عنوان، والمعنى خلية.

~~~text الناتج
الأدوار في شجرة Chrome:
قبل: LayoutTableCell = 4
بعد: cell = 2 , columnheader = 2
وزن الخط في th من غير b: 700
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** حوّل الـ CSV ده لجدول: [[id,customer,total,status]] وتحته ٥ سطور زي [[1042,منى علي,1250,paid]] و [[1043,كريم,90,pending]]. الحالة تبقى كلمة عربي (مدفوع، مستني) مش الكلمة الإنجليزي.`, done: R`الجدول فيه caption و thead و ٥ صفوف، والإجمالي متنسّق [[1,250 ج]] (بـ [[toLocaleString]] أو بإيدك)، وعمود الأرقام محاذي للآخر، والـ id عنوان كل صف ([[scope="row"]]).`, sol: R`~~~live 360 360
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطلبات</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  table { border-collapse: collapse; width: 100%; max-width: 560px; }
  th, td { padding: 8px; border-block-end: 1px solid #d4d4d8; text-align: start; }
  .num { text-align: end; font-variant-numeric: tabular-nums; }
</style>
</head>
<body>
<main>
<h1>الطلبات</h1>
<table>
  <caption>طلبات الأسبوع</caption>
  <thead>
    <tr>
      <th scope="col">الرقم</th>
      <th scope="col">العميل</th>
      <th scope="col" class="num">الإجمالي</th>
      <th scope="col">الحالة</th>
    </tr>
  </thead>
  <tbody id="rows"></tbody>
</table>
</main>
<script>
  const CSV = $__btid,customer,total,status
1042,منى علي,1250,paid
1043,كريم,90,pending
1044,سلمى فؤاد,4300,paid
1045,عادل,760,cancelled
1046,هدى سامي,12500,pending$__bt;

  const STATUS = { paid: 'مدفوع', pending: 'مستني', cancelled: 'ملغي' };

  const [head, ...lines] = CSV.trim().split('\n');
  const keys = head.split(',');
  const orders = lines.map((line) => {
    const values = line.split(',');
    return Object.fromEntries(keys.map((k, i) => [k, values[i]]));
  });

  document.querySelector('#rows').innerHTML = orders.map((o) => $__bt
    <tr>
      <th scope="row">$__{o.id}</th>
      <td>$__{o.customer}</td>
      <td class="num">$__{Number(o.total).toLocaleString('en-US')} ج</td>
      <td>$__{STATUS[o.status] ?? o.status}</td>
    </tr>$__bt).join('');
$__lt/script>
</body>
</html>
~~~

**خطوات التحويل:**

- [[const [head, ...lines] = ...]]: أول سطر العناوين، والباقي بيانات.
- [[Object.fromEntries]]: بيحوّل أزواج [[[مفتاح, قيمة]]] لـ object، فنكتب [[o.total]] بدل [[values[2]]].
- [[STATUS[o.status] ?? o.status]]: لو حالة جديدة مش في القاموس، اعرضها زي ما هي بدل [[undefined]].
- [[toLocaleString('en-US')]] بيضيف الفصلة كل ٣ أرقام.
- [[text-align: end]]: الأرقام تتحاذى من آخرها، فالآحاد تحت الآحاد.
- [[tabular-nums]]: كل رقم بنفس العرض، فالأعمدة متتهزش.

**الغلطة الشائعة:** تسيب [[1250]] زي ما هي وتحاذيها للبداية، فالعين متقدرش تقارن الأرقام. وفي CSV حقيقي، لو القيمة فيها فصلة [[split(',')]] هيبوظها، ووقتها استخدم مكتبة زي Papa Parse.

و [[innerHTML]] هنا آمن لأن البيانات مكتوبة في الملف. لو جاية من مستخدم، [[textContent]] أو escape.

~~~text الناتج
1042  |  منى علي  |  1,250 ج  |  مدفوع
1043  |  كريم  |  90 ج  |  مستني
1044  |  سلمى فؤاد  |  4,300 ج  |  مدفوع
1045  |  عادل  |  760 ج  |  ملغي
1046  |  هدى سامي  |  12,500 ج  |  مستني

عدد الصفوف = 5   caption = طلبات الأسبوع
الحافة الشمال لكل رقم في عمود الإجمالي: 836 , 836 , 836 , 836 , 836  (كلهم نفس الخط، لأن end في rtl شمال)
السطر بتاع 1042 عنوان صف: row
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** شارات حالة (pills) لعمود الحالة: [[border-radius: 999px]] و [[padding: 2px 10px]] وخط صغير، وكل حالة ليها متغيرين: لون خلفية فاتح ([[--ok-soft]]) ولون كلام غامق من نفس اللون ([[--ok-text]]). ٤ حالات: مدفوع، ومستني، وملغي، ومرتجع.`, done: R`الأربع شارات بنفس الارتفاع ومدورين من الجنبين، وتباين كل واحدة 4.5:1 أو أكتر في الـ color picker بتاع DevTools، والحالة مكتوبة كلام مش لون بس (اللي مبيفرّقش الألوان يقدر يقراها).`, sol: R`~~~live 130 130
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الحالات</title>
<style>
  :root {
    --ok-soft: #dcfce7;     --ok-text: #166534;
    --wait-soft: #fef3c7;   --wait-text: #854d0e;
    --bad-soft: #fee2e2;    --bad-text: #991b1b;
    --back-soft: #e0e7ff;   --back-text: #3730a3;
  }
  body { font-family: system-ui; margin: 16px; }
  .pill {
    display: inline-block;
    padding: 2px 10px;
    border-radius: 999px;
    font-size: .8125rem;
    font-weight: 600;
    white-space: nowrap;
  }
  .pill--ok { background: var(--ok-soft); color: var(--ok-text); }
  .pill--wait { background: var(--wait-soft); color: var(--wait-text); }
  .pill--bad { background: var(--bad-soft); color: var(--bad-text); }
  .pill--back { background: var(--back-soft); color: var(--back-text); }
</style>
</head>
<body>
<main>
<h1>حالات الطلب</h1>
<span class="pill pill--ok">مدفوع</span>
<span class="pill pill--wait">مستني</span>
<span class="pill pill--bad">ملغي</span>
<span class="pill pill--back">مرتجع</span>
</main>
</body>
</html>
~~~

**اللي بيعمل الشكل:**

- [[border-radius: 999px]] رقم أكبر من نص الارتفاع، فالجنبين يبقوا نص دايرة مهما كان طول الكلمة.
- [[display: inline-block]]: عشان الـ [[padding]] يتحسب في ارتفاع السطر صح.
- كل حالة ليها متغيرين من نفس اللون: فاتح للخلفية وغامق للكلام، فالعين تربطهم، والتباين يفضل عالي.
- [[white-space: nowrap]]: الكلمة متتكسرش لو العمود ضاق.

**ليه الكلمة لازم تفضل مكتوبة:** واحد من كل ١٢ راجل تقريبًا عنده مشكلة في تمييز الأحمر والأخضر. لو الحالة نقطة ملونة بس، مش هيعرف الطلب اتدفع ولا اتلغى.

**الغلطة الشائعة:** تختار [[--ok-text]] أخضر متوسط عشان «يبان أخضر». على خلفية فاتحة بيطلع تباين أقل من 3. لازم غامق.

~~~text الناتج
الشارة     الارتفاع   الكلام            الخلفية            التباين
مدفوع     21.0   rgb(22, 101, 52)   rgb(220, 252, 231)   6.49:1
مستني     21.0   rgb(133, 77, 14)   rgb(254, 243, 199)   6.15:1
ملغي      21.0   rgb(153, 27, 27)   rgb(254, 226, 226)   6.8:1
مرتجع     21.0   rgb(55, 48, 163)   rgb(224, 231, 255)   8.06:1

أقل تباين مطلوب: 4.5:1
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** جدول بعناوين على مستويين (مثلًا «الربع الأول» فوق يناير وفبراير ومارس). من MDN اعرف [[scope="colgroup"]] و [[<colgroup>]] و attribute [[headers]]، واعمله.`, done: R`العنوان اللي فوق واخد ٣ أعمدة بـ [[colspan="3"]] و [[scope="colgroup"]]، وفهمت إمتى تحتاج [[headers="id1 id2"]] على الخلية (الجداول اللي العناوين فيها مش في صف وعمود واضحين).`, sol: R`~~~live 200 220
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>المبيعات</title>
<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #a1a1aa; padding: 6px 10px; text-align: center; }
  .q2 { background: #f4f4f5; }
</style>
</head>
<body>
<main>
<h1>المبيعات</h1>
<table>
  <caption>مبيعات النص الأول من السنة</caption>
  <colgroup>
    <col>
    <col span="3">
    <col span="3" class="q2">
  </colgroup>
  <thead>
    <tr>
      <td rowspan="2"></td>
      <th scope="colgroup" colspan="3" id="q1">الربع الأول</th>
      <th scope="colgroup" colspan="3" id="q2">الربع التاني</th>
    </tr>
    <tr>
      <th scope="col" id="jan">يناير</th>
      <th scope="col">فبراير</th>
      <th scope="col">مارس</th>
      <th scope="col">أبريل</th>
      <th scope="col">مايو</th>
      <th scope="col">يونيو</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row" id="north">الفرع الشمالي</th>
      <td headers="q1 jan north">120</td>
      <td>98</td>
      <td>143</td>
      <td>160</td>
      <td>171</td>
      <td>155</td>
    </tr>
  </tbody>
</table>
</main>
</body>
</html>
~~~

**الإجابات:**

- [[scope="colgroup"]]: العنوان ده لمجموعة أعمدة كاملة، مش عمود واحد. فـ «الربع الأول» بيتقال مع يناير وفبراير ومارس.
- [[colspan="3"]]: الخلية واخدة ٣ أعمدة في الرسم.
- [[<colgroup>]] و [[<col>]]: بيعرّفوا الأعمدة في مكان واحد، فتقدر تلوّن عمود كامل زي [[.q2]] من غير ما تحط class على كل خلية. لازم ييجوا بعد [[caption]] وقبل [[thead]].
- [[headers="q1 jan north"]]: ربط يدوي بين الخلية و id العناوين بتاعتها.

**إمتى تحتاج** [[headers]]**:** لما العناوين مش في صف وعمود واضحين. زي جدول فيه عناوين في نص الجدول، أو خلية تابعة لعنوان مش فوقها مباشرة. في الجداول العادية [[scope]] كفاية، و [[headers]] مكتوبة هنا على خلية واحدة للتوضيح.

**الغلطة الشائعة:** تحط [[colgroup]] قبل [[caption]]، فالـ validator يرفضه. أو تحاول تحط [[padding]] على [[col]]. [[col]] بيقبل خصايص قليلة جدًا زي [[background]] و [[width]].

~~~text الناتج
عرض «الربع الأول» 149.58px = عرض الأشهر التلاتة 149.58px
خلفية خلية في الربع التاني: لون col من الـ colgroup = rgb(244, 244, 245)
validator: 0 error
overflow على 1280: 0px   axe: 0 violations
~~~` },
          ],
          title: "جدول بيانات يفهمه قارئ الشاشة",
          desc: R`[[<table>]] للبيانات اللي ليها صفوف وأعمدة بس (طلبات، مستخدمين، أسعار)، مش لتقسيم الصفحة. و [[<caption>]] عنوان الجدول، و [[<thead>]] و [[<tbody>]] و [[<tfoot>]] بيقسموه، و [[<th>]] خلية عنوان.

و [[scope="col"]] بيقول إن الـ th ده عنوان العمود اللي تحته، و [[scope="row"]] عنوان الصف اللي جنبه. فقارئ الشاشة وهو ماشي في الخلايا بيقول «الإجمالي، 1,250 ج» مش «1,250 ج» وخلاص.`,
          example: R`<table>
  <caption>طلبات الأسبوع ده</caption>
  <thead>
    <tr>
      <th scope="col">رقم الطلب</th>
      <th scope="col">العميل</th>
      <th scope="col">الإجمالي</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1042</th>
      <td>منى علي</td>
      <td>1,250 ج</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row" colspan="2">المجموع</th>
      <td>1,250 ج</td>
    </tr>
  </tfoot>
</table>`,
          try: R`اعمل الجدول وزوّد 3 طلبات. افتح DevTools › Elements واختار خلية [[<td>]]، وافتح تاب Accessibility (جنب Styles) وبص على الـ role. وبعدين غيّر كل [[<th>]] لـ [[<td>]] وبص تاني. ولو معاك قارئ شاشة: في NVDA ادخل الجدول واتنقل بـ Ctrl+Alt+الأسهم، وفي VoiceOver بـ Ctrl+Option+الأسهم.`,
          flag: "script",
          deep: {
            why: R`لوحات الأدمن والداشبوردات أغلبها جداول. والجدول من غير عناوين مربوطة بالنسبة لقارئ الشاشة لستة أرقام ملهاش معنى: «1,250، 980، 3,400» من غير ما يعرف دي إيه. ولو عملته بـ divs و grid، بيضيع التنقل بالصف والعمود خالص.`,
            how: R`المتصفح بيبني من الجدول شجرة accessibility فيها [[table]] و [[row]] و [[columnheader]] و [[rowheader]] و [[cell]]. قارئ الشاشة بيستخدمها في وضع الجدول: لما تتحرك عمود يقول عنوان العمود الجديد، ولما تنزل صف يقول عنوان الصف.

[[<caption>]] هو الاسم (accessible name) بتاع الجدول، ولازم يبقى أول حاجة جوه [[<table>]]. ولو مش عايزه يبان، خبيه بـ [[sr-only]] بدل ما تشيله.

الجدول البسيط (صف عناوين واحد فوق) المتصفح غالبًا بيخمّن الـ scope صح لوحده، بس [[scope]] بيخليه أكيد، وضروري لو فيه عناوين صفوف. والجداول المعقدة (عنوانين متداخلين) محتاجة [[headers]] و [[id]]، بس الأحسن تقسمها لجداول أبسط.

و [[colspan]] و [[rowspan]] بيدمجوا خلايا. و [[tfoot]] للمجموع، وبيتقري في آخر الجدول.`,
            when: R`أي بيانات القارئ ممكن يقارن فيها بين صفوف أو أعمدة. لو كل عنصر ليه صورة ووصف وزرار (كروت منتجات)، ده مش جدول، ده list أو grid عادي.`,
            mistakes: R`جدول لتقسيم الصفحة (ده كان من 2005). [[<td><b>]] بدل [[<th>]]. من غير caption فالجدول ملوش اسم. جدول بـ divs و [[display: grid]] وبعدين محتاج [[role="table"]] و [[role="row"]] على كل حاجة. وتغيّر [[display]] بتاع [[<table>]] أو [[<tr>]] لـ block أو flex عشان الموبايل: في متصفحات (Safari بالذات، ولو في نسخ قديمة) ده كان بيشيل معنى الجدول من قارئ الشاشة، فلو عملت كده اختبر.`
          },
          teach: R`## الفكرة في سطرين

جدول فيه صف عناوين فوق، وصف بيانات، وصف مجموع تحت. كل خلية عنوان معمولة [[<th>]] ومكتوب عليها هي عنوان لعمود ولا لصف، فقارئ الشاشة يعرف كل رقم تبع إيه. فتحته في Chrome (headless) وطلّعت شجرة الـ accessibility بتاعة Chrome، وبعدين غيّرت حاجات وقارنت.

---

## ١. العناصر واحد واحد

| العنصر | اختصار إيه | دوره |
|---|---|---|
| [[<table>]] | | الجدول كله |
| [[<caption>]] | | عنوان الجدول. لازم أول حاجة جوه table |
| [[<thead>]] | table head | جزء العناوين |
| [[<tbody>]] | table body | جزء البيانات |
| [[<tfoot>]] | table foot | جزء المجموع تحت |
| [[<tr>]] | table row | صف |
| [[<th>]] | table header | خلية عنوان |
| [[<td>]] | table data | خلية بيانات |

والـ attributes:

- [[scope="col"]]: الـ th ده عنوان العمود اللي تحته. [[col]] من column.
- [[scope="row"]]: الـ th ده عنوان الصف اللي هو فيه.
- [[colspan="2"]]: الخلية دي واخدة عرض عمودين. اتقاس [[cell.colSpan]] = 2 لخلية «المجموع».

---

## ٢. الشكل الافتراضي

قست كل خلية:

| الخلية | [[font-weight]] | [[text-align]] |
|---|---|---|
| [[th]] | 700 (تقيل) | center |
| [[td]] | 400 (عادي) | start |

يعني المتصفح بيفرّق بينهم في الشكل كمان، بس الأهم الفرق في المعنى.

---

## ٣. اللي قارئ الشاشة شايفه

~~~text شجرة الـ accessibility
table "طلبات الأسبوع ده"
  caption
  rowgroup
    row
      columnheader "رقم الطلب"
      columnheader "العميل"
      columnheader "الإجمالي"
  row
    rowheader "1042"
    cell "منى علي"
    cell "1,250 ج"
  rowgroup
    row
      rowheader "المجموع"
      cell "1,250 ج"
~~~

اقراها كده:

- [[table "طلبات الأسبوع ده"]]: اسم الجدول جه من الـ caption.
- [[columnheader]]: الـ th اللي عليه [[scope="col"]].
- [[rowheader]]: الـ th اللي عليه [[scope="row"]]. فلما قارئ الشاشة يقف على «1,250 ج» يقدر يقول «الطلب 1042، الإجمالي».
- [[rowgroup]]: الـ thead والـ tfoot. (الـ tbody هنا Chrome مش بيعرضه كـ node لوحده، الصف بيبان تحت الجدول على طول.)

---

## ٤. لو كل الـ th بقوا td

~~~text شجرة الـ accessibility
table "طلبات الأسبوع ده"
  row
    cell "رقم الطلب"
    cell "العميل"
    cell "الإجمالي"
  row
    cell "1042"
    cell "منى علي"
    cell "1,250 ج"
~~~

مفيش ولا [[columnheader]] ولا [[rowheader]]: كله [[cell]]. الشكل كمان اتغيّر (كلهم 400 و start)، بس قارئ الشاشة خسر أكتر: مبقاش عارف «1,250 ج» تبع أنهي عمود.

---

## ٥. لو الـ caption برا الـ table

حطيت [[<caption>]] قبل [[<table>]] بدل جواه:

~~~text شجرة الـ accessibility
StaticText "طلبات الأسبوع ده"
table
  ...
~~~

الكلام بقى نص عادي برا، والجدول بقى [[table]] من غير اسم. ده لأن [[caption]] برا [[table]] ملوش معنى، فالمتصفح اتجاهله كعنصر وساب الكلام بس.

---

## الخلاصة

| عايز | استخدم |
|---|---|
| اسم للجدول | [[<caption>]] أول حاجة جوه [[<table>]] |
| عنوان عمود | [[<th scope="col">]] |
| عنوان صف | [[<th scope="row">]] |
| خلية تاخد عمودين | [[colspan="2"]] |
| تقسيم الأجزاء | [[thead]] و [[tbody]] و [[tfoot]] |

- [[<td><b>]] مش بديل لـ [[<th>]]: الشكل تقيل بس قارئ الشاشة شايفه [[cell]].`,
          lines: [
            R`بداية الجدول: كل اللي جواه صفوف وأعمدة. المتصفح بيدّيه role [[table]] فقارئ الشاشة بيقول عدد الصفوف والأعمدة أول ما يدخله.`,
            "عنوان الجدول، واسمه عند قارئ الشاشة.",
            R`[[<thead>]] جزء العناوين: الصفوف اللي جواه بتتكرر فوق كل صفحة لو الجدول اتطبع على كذا ورقة.`,
            R`[[<tr>]] من table row: صف واحد. كل الخلايا اللي جواه بتتحط جنب بعض في سطر.`,
            R`عنوان عمود: [[<th>]] بدل [[<td>]] عشان دي خلية عنوان، و [[scope="col"]] بيقول إنه عنوان الخلايا اللي تحته في نفس العمود.`,
            R`عنوان العمود التاني «العميل» بنفس الطريقة: [[scope="col"]] فأي td تحته بيتقري «العميل، منى علي».`,
            R`عنوان العمود التالت «الإجمالي». الخط بيبقى تقيل ومتوسّط لوحده لأن المتصفح بيدّي الـ th تنسيق جاهز.`,
            R`نهاية صف العناوين: التلات th دول هما كل أعمدة الجدول، وأي صف تحت لازم يبقى فيه ٣ خلايا (أو colspan بيكمّلها).`,
            R`نهاية الـ thead. من غيره الجدول بيشتغل، بس المتصفح مش هيعرف يكرر العناوين في الطباعة.`,
            R`[[<tbody>]] جسم الجدول: صفوف البيانات. لو مكتبتهوش المتصفح بيضيفه لوحده حوالين الصفوف (هتلاقيه في Elements).`,
            R`صف طلب واحد. كل طلب جديد يبقى [[<tr>]] جديد جوه نفس الـ tbody.`,
            R`رقم الطلب عنوان الصف ده: [[scope="row"]].`,
            R`خلية بيانات: [[<td>]] من table data. قارئ الشاشة بيقراها «العميل، منى علي» لأنها تحت th العميل.`,
            R`خلية الإجمالي: رقم عادي، بس هيتقري ومعاه اسم العمود والصف («1042، الإجمالي، 1,250 ج»).`,
            R`نهاية صف الطلب: فيه ٣ خلايا زي عدد الأعمدة بالظبط.`,
            R`نهاية الـ tbody: الطلبات خلصت، واللي بعده المجموع.`,
            R`[[<tfoot>]] جزء المجموع تحت. بيتكتب بعد الـ tbody، وبيتكرر تحت كل صفحة في الطباعة زي الـ thead فوق.`,
            R`صف المجموع: [[<tr>]] عادي بس جوه الـ tfoot.`,
            R`عنوان صف واخد عمودين بـ [[colspan="2"]].`,
            R`قيمة المجموع في عمود الإجمالي بالظبط، لأن الـ th اللي قبلها واخد العمودين الأولانيين.`,
            R`نهاية صف المجموع: عموديين (colspan) + خلية = ٣ زي باقي الصفوف.`,
            R`نهاية الـ tfoot: صف المجموع خلص، ومفيش صفوف بعده جوه الجدول.`,
            R`نهاية الجدول: أي كلام بعدها برّه الجدول. لو نسيتها الكلام اللي بعده ممكن يتحط فوق الجدول بدل تحته (المتصفح بيطلّع أي حاجة مش خلية برّه الجدول).`
          ],
          sol: R`مع [[<th scope="col">]]، تاب Accessibility بيعرض الـ role بتاع العناوين [[columnheader]]، والخلية [[cell]]، وعنوان الصف [[rowheader]]، والجدول اسمه «طلبات الأسبوع ده» من الـ caption.

لما تحوّل الـ th لـ td: العناوين بقت [[cell]] عادية، ولو قارئ الشاشة شغال هتلاحظ إنه بيقول الرقم لوحده من غير اسم العمود. ودا بالظبط الفرق اللي المستخدم الكفيف بيحس بيه.

لو الجدول ملوش اسم في تاب Accessibility، اتأكد إن الـ [[<caption>]] أول حاجة جوه [[<table>]] مش قبله.`
        },
        {
          cmd: "جدول responsive",
          ref: [
            { t: "MDN: border-collapse", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-collapse" },
            { t: "MDN: border-spacing", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border-spacing" },
            { t: "MDN: max-height", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/max-height" },
            { t: "MDN: width", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/width" },
          ],
          practice: [
            { lvl: 'تطبيق', t: R`**شخّص:** زبونة كتبت: «جدول المقاسات على موبايلي فيه عمود واحد بس، فين الأرقام؟». الصفحة مفيهاش scroll أفقي، والجدول جوه [[.scroll]] زي الدرس. افتح الصفحة دي على 390px، ولاقي السبب، وصلّح جدول المقاسات من غير ما تبوّظ جدول الطلبات.

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مقاسات الجاكتات</title>
<style>
  body { font: 16px/1.6 system-ui; margin: 16px; }
  .scroll { overflow-x: auto; margin-block-end: 24px; }
  table { border-collapse: collapse; width: 100%; min-width: 760px; }  /* written for the big orders table */
  th, td { padding: 8px; border-block-end: 1px solid #ccc; text-align: start; }
</style>
</head>
<body>
<h1>المقاسات</h1>
<div class="scroll" role="region" aria-label="المقاسات" tabindex="0">
<table id="small">
  <thead><tr><th scope="col">المقاس</th><th scope="col">طول الدراع</th></tr></thead>
  <tbody><tr><td>صغير</td><td>58 سم</td></tr><tr><td>وسط</td><td>61 سم</td></tr></tbody>
</table>
</div>
<div class="scroll" role="region" aria-label="الطلبات" tabindex="0">
<table id="big">
  <thead><tr><th scope="col">الرقم</th><th scope="col">العميل</th><th scope="col">التاريخ</th><th scope="col">الفرع</th><th scope="col">الإجمالي</th></tr></thead>
  <tbody><tr><td>1042</td><td>منى علي</td><td>2026-03-01</td><td>الشمالي</td><td>1,250 ج</td></tr></tbody>
</table>
</div>
</body>
</html>
~~~`, done: "على 390px عمودين المقاسات ظاهرين، وجدول الطلبات لسه 760px وبيتسحب.", sol: R`**القياس الأول.** كام عمود جوه الصندوق فعلًا؟ قست كل [[th]] قدام حدود [[.scroll]] في Chrome على 390px:

| الجدول | العرض | أعمدة ظاهرة | [[scrollWidth]] للصفحة |
|---|---|---|---|
| المقاسات | 760 | 1 من 2 | 390 |
| الطلبات | 760 | 2 من 5 | 390 |

جدول من عمودين عرضه 760! القاعدة [[table { min-width: 760px }]] اتكتبت لجدول الطلبات، بس الـ selector بيمسك **كل** جدول في الموقع. والـ wrapper خبّى المشكلة: مفيش حاجة طالعة برا الصفحة، فأي فحص بيقيس [[scrollWidth]] بيقول تمام. والقارئ مش عارف إن فيه حاجة يسحبها.

**الحل:** الحد الأدنى للجداول العريضة بس:

~~~css
  table { border-collapse: collapse; width: 100%; }
  table:has(tr > :nth-child(4)) { min-width: 760px; }                  /* four columns or more */
~~~

[[:has(tr > :nth-child(4))]] معناها: جدول جواه صف فيه خانة رابعة. بعد التعديل: المقاسات عرضه 358 و 2 من 2 ظاهرين، والطلبات زي ما هو.

**ليه مش كلاس [[.wide]]؟** ينفع، وأوضح لو الجداول بتكتبها بإيدك. [[:has]] أحسن لما الجداول طالعة من Markdown أو من محرر، ومحدش هيفتكر الكلاس.

**الغلطة الشائعة:** تكتفي بـ «مفيش scroll أفقي». القياس الصح: كام عمود القارئ **شايفه** أول ما يوصل.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس جدول الطلبات بـ ٣ طرق على الموبايل: (١) wrapper بـ scroll زي الدرس، (٢) كروت: كل [[tr]] بقى كارت و [[td::before { content: attr(data-label) }]] بيكتب اسم العمود، (٣) إخفاء الأعمدة المش مهمة تحت عرض معيّن.`, done: R`في التلاتة على 360px [[document.documentElement.scrollWidth]] بيساوي 360 (مفيش scroll أفقي للصفحة)، وكتبت لكل طريقة عيب: الأولى محتاجة scroll، والتانية طويلة، والتالتة بتخبّي بيانات.`, sol: R`~~~live 530 620
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>٣ طرق</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  table { border-collapse: collapse; width: 100%; }
  th, td { padding: 8px; border-block-end: 1px solid #ccc; text-align: start; white-space: nowrap; }

  /* ١: scroll جوه الصندوق */
  .scroll { overflow-x: auto; }
  .scroll table { min-width: 520px; }

  @media (max-width: 40rem) {
    /* ٢: كل صف كارت */
    .cards thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    .cards tr { display: block; border: 1px solid #ccc; border-radius: 8px; margin-block-end: 8px; padding: 8px; }
    .cards td { display: flex; justify-content: space-between; border: 0; padding: 4px 0; white-space: normal; }
    .cards td::before { content: attr(data-label); font-weight: 600; }

    /* ٣: إخفاء الأعمدة غير المهمة */
    .hide .opt { display: none; }
  }
</style>
</head>
<body>
<main>
<h1>نفس الجدول ٣ طرق</h1>

<h2>١: scroll</h2>
<div class="scroll" role="region" aria-label="الطلبات، scroll" tabindex="0">
<table>
  <thead><tr><th scope="col">الرقم</th><th scope="col">العميل</th><th scope="col">التاريخ</th><th scope="col">الفرع</th><th scope="col">الإجمالي</th></tr></thead>
  <tbody><tr><td>1042</td><td>منى علي</td><td>2026-03-01</td><td>الشمالي</td><td>1,250 ج</td></tr></tbody>
</table>
</div>

<h2>٢: كروت</h2>
<table class="cards">
  <thead><tr><th scope="col">الرقم</th><th scope="col">العميل</th><th scope="col">التاريخ</th><th scope="col">الفرع</th><th scope="col">الإجمالي</th></tr></thead>
  <tbody><tr>
    <td data-label="الرقم">1042</td><td data-label="العميل">منى علي</td>
    <td data-label="التاريخ">2026-03-01</td><td data-label="الفرع">الشمالي</td>
    <td data-label="الإجمالي">1,250 ج</td>
  </tr></tbody>
</table>

<h2>٣: إخفاء</h2>
<table class="hide">
  <thead><tr><th scope="col">الرقم</th><th scope="col">العميل</th><th scope="col" class="opt">التاريخ</th><th scope="col" class="opt">الفرع</th><th scope="col">الإجمالي</th></tr></thead>
  <tbody><tr><td>1042</td><td>منى علي</td><td class="opt">2026-03-01</td><td class="opt">الشمالي</td><td>1,250 ج</td></tr></tbody>
</table>
</main>
</body>
</html>
~~~

| الطريقة | العيب | تناسب |
|---|---|---|
| scroll | البيانات مخفية لحد ما تسحب، والمقارنة بين الأعمدة صعبة | جداول كبيرة بتتقارن |
| كروت | الصفحة بتطول، والمقارنة بين الصفوف صعبة | لستة طلبات بتتقري واحد واحد |
| إخفاء | بيانات مش متاحة خالص على الموبايل | عمود مش ضروري فعلًا |

**تفاصيل مهمة:**

- [[tabindex="0"]] و [[role="region"]] على صندوق الـ scroll: عشان اللي بالكيبورد يقدر يقف عليه ويحرّكه بالأسهم.
- [[content: attr(data-label)]]: الـ CSS بيقرا اسم العمود من الـ HTML. كده الاسم في الـ HTML مرة واحدة لكل خلية.
- [[thead]] مخفي بالشكل بس في الكروت، عشان قارئ الشاشة يفضل شايفه.

**الغلطة الشائعة:** تعالج overflow الجدول بـ [[body { overflow-x: hidden }]]. الجدول مقصوص، والبيانات راحت من غير ما حد يعرف.

~~~text الناتج
على 360:
scrollWidth للصفحة = 360   (= عرض الشاشة)
الطريقة ١: الجدول 520px جوه صندوق 328px
الطريقة ٢: ارتفاع الجدول 171px
الطريقة ٣: ظاهر 3 أعمدة من 5
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة فيها عنصر عريض عامل scroll أفقي، فحد حط [[html, body { overflow-x: hidden; }]]. الـ scroll راح، بس الهيدر اللي عليه [[position: sticky; top: 0]] مبقاش بيلزق.`, done: R`في Chrome بعد النزول الهيدر بقى برّه الشاشة (الـ top بالسالب) مع [[hidden]]، ورجع يلزق (top = 0) لما غيّرتها لـ [[overflow-x: clip]]، لأن hidden بيخلي الـ body منطقة scroll لوحده والـ sticky بيلزق فيها هي. والأحسن من الاتنين تلاقي العنصر العريض وتصلّحه.`, sol: R`الصفحة وفيها الغلط، على 360:

~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الهيدر</title>
<style>
  html, body { overflow-x: hidden; }
  body { margin: 0; }
  header { position: sticky; top: 0; background: #124; color: #fff; padding: 12px; }
  .wide { width: 600px; height: 40px; background: #fca5a5; }
  main { height: 2000px; }
</style>
</head>
<body>
<header>الهيدر</header>
<main>
  <h1>المحتوى</h1>
  <div class="wide">عنصر عريض</div>
</main>
</body>
</html>
~~~

**التصليح الأحسن:** تلاقي العنصر العريض وتصلّحه:

~~~css
.wide { width: 600px; max-width: 100%; }
~~~

ولو لازم تقص، [[clip]] مش [[hidden]]:

~~~css
html, body { overflow-x: clip; }
~~~

**ليه** [[hidden]] **كسر الـ sticky:** [[overflow: hidden]] بيخلي العنصر منطقة scroll لوحده، حتى لو مبيتحركش. والـ sticky بيلزق في أقرب منطقة scroll فوقه. فالهيدر بقى لازق في الـ body مش في الشاشة، والـ body نفسه مش بيتحرك، فالهيدر بيطلع مع الصفحة.

أما [[clip]] فبيقص بس، ومبيعملش منطقة scroll، فالـ sticky بيشتغل عادي.

**الغلطة الشائعة:** تشوف الـ scroll الأفقي راح وتعتبر المشكلة اتحلّت. العنصر العريض لسه طالع برّه ومقصوص، ومستخدم الموبايل مش هيشوف آخره.

~~~text الناتج
نزلنا 500px على عرض 360:
                         top الهيدر     scroll أفقي
overflow-x: hidden       -500          0px
overflow-x: clip         0          0px
max-width: 100%          0          0px
~~~` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** سطر تلزقه في الـ Console يطلّع كل عنصر طالع برّه عرض الشاشة: [[ [...document.querySelectorAll('body *')].filter((el) => { const r = el.getBoundingClientRect(); return r.right > innerWidth + 1 || r.left < -1; }) ]]. لاحظ إن في صفحة RTL العنصر العريض بيطلع من الشمال، فالـ left بيبقى بالسالب.`, done: R`على صفحة فيها جدول من غير wrapper على 360px بيطلّع الجدول وكل اللي جواه. وبعد الـ wrapper السطر لسه بيطلّعهم (هم فعلًا برّه الشاشة بس جوه صندوق scroll)، فزوّدت شرط يعدّي أي عنصر جوه أب [[overflow-x]] بتاعه مش [[visible]] فرجعت لستة فاضية، و [[document.documentElement.scrollWidth]] بقى 360. وجربته على صفحة عربي واتأكدت إن شرط [[r.left < -1]] هو اللي مسكه.`, sol: R`~~~js
[...document.querySelectorAll('body *')].filter((el) => {
  const r = el.getBoundingClientRect();
  return r.right > innerWidth + 1 || r.left < -1;
});
~~~

وصفحة تجرب عليها:

~~~live 130 130
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطلبات</title>
<style>td { padding: 8px 40px; white-space: nowrap; }</style>
</head>
<body>
<main id="box">
  <h1>الطلبات</h1>
  <table>
    <tr><td>1042</td><td>منى علي</td><td>2026-03-01</td><td>1,250 ج</td></tr>
  </table>
</main>
</body>
</html>
~~~

والتصليح:

~~~css
#box { overflow-x: auto; }
~~~

بعد التصليح السطر الأول لسه هيطلّع نفس العناصر، لأنها فعلًا برّه الشاشة بس جوه صندوق scroll. النسخة دي بتعدّي أي عنصر جوه صندوق بيتعامل مع الزيادة:

~~~js
[...document.querySelectorAll('body *')].filter((el) => {
  const r = el.getBoundingClientRect();
  if (r.right <= innerWidth + 1 && r.left >= -1) return false;
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    if (getComputedStyle(p).overflowX !== 'visible') return false;
  }
  return true;
});
~~~

**ليه الشرطين:** في صفحة [[ltr]] العنصر العريض بيطلع من اليمين، فـ [[r.right]] يبقى أكبر من [[innerWidth]]. في [[rtl]] بيبدأ من اليمين ويتمد ناحية الشمال، فبيطلع من الشمال، و [[r.left]] يبقى سالب. لو فحصت [[right]] بس، الأداة مش هتشوف حاجة في صفحة عربي.

- الـ [[+ 1]] و [[-1]]: سماح لكسور البكسل.
- [[getBoundingClientRect]]: موقع العنصر فعليًا على الشاشة.

**الفحص النهائي للصفحة كلها:** [[document.documentElement.scrollWidth]] لازم يساوي عرض الشاشة. السطر بيقولك مين طالع، والرقم ده بيقولك الصفحة نفسها فيها scroll ولا لأ.

**الغلطة الشائعة:** تستنى لما تلاقي الـ scroll بعينك. الأداة دي بتديك أسامي العناصر، فتعرف السبب بدل ما تخمّن.

~~~text الناتج
الصفحة على 360، قبل الـ wrapper:
عدد العناصر: 5   أول عناصر: table , tbody , tr , td , td
أول عنصر: left = -178   right = 352
الشرط اللي مسكه: r.left < -1

بعد overflow-x: auto على الأب:
السطر الأول لسه بيطلّع 5 عناصر (جوه الـ wrapper، ومش مشكلة)
النسخة اللي بتعدّي صناديق الـ scroll: 0 عنصر
scrollWidth للصفحة = 360  على عرض 360
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** جدول طلبات لوحة تحكم: wrapper بـ [[max-height: 70dvh]] وعناوين لازقة، وصفوف مخططة، وعمود «إجراءات» فيه زرارين أيقونة (تعديل وحذف) كل واحد [[aria-label]] فيه رقم الطلب ([[aria-label="احذف الطلب 1042"]]).`, done: R`العناوين فاضلة فوق وانت نازل جوه الجدول، و ARIA snapshot بيقول «احذف الطلب 1042» مش «زرار» بس، وكل زرار 44×44 على الأقل، والصفحة على 360px مفيهاش scroll أفقي.`, sol: R`~~~live 180 180
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطلبات</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  .wrap { max-height: 70dvh; overflow: auto; border: 1px solid #d4d4d8; border-radius: 8px; }
  table { border-collapse: separate; border-spacing: 0; width: 100%; min-width: 420px; }
  th, td { padding: 8px 12px; text-align: start; }
  thead th { position: sticky; top: 0; background: #f4f4f5; z-index: 1; }
  tbody tr:nth-child(even) { background: #fafafa; }
  .icon { width: 44px; height: 44px; padding: 0; font: inherit; cursor: pointer; }
</style>
</head>
<body>
<main>
<h1>الطلبات</h1>
<div class="wrap" role="region" aria-label="جدول الطلبات" tabindex="0">
  <table>
    <thead>
      <tr><th scope="col">الرقم</th><th scope="col">العميل</th><th scope="col">الإجمالي</th><th scope="col">إجراءات</th></tr>
    </thead>
    <tbody id="rows"></tbody>
  </table>
</div>
</main>
<script>
  const rows = [];
  for (let id = 1042; id < 1072; id++) {
    rows.push($__bt<tr>
      <td>$__{id}</td><td>عميل $__{id}</td><td>$__{id * 3} ج</td>
      <td>
        <button class="icon" type="button" aria-label="عدّل الطلب $__{id}">✎</button>
        <button class="icon" type="button" aria-label="احذف الطلب $__{id}">✕</button>
      </td></tr>$__bt);
  }
  document.querySelector('#rows').innerHTML = rows.join('');
$__lt/script>
</body>
</html>
~~~

**السطور المهمة:**

- [[max-height: 70dvh]] مع [[overflow: auto]]: الصندوق نفسه بيعمل scroll، مش الصفحة. وده اللي بيخلي العناوين تلزق جواه.
- [[position: sticky; top: 0]] على الـ [[th]] مش الـ [[thead]] ولا الـ [[tr]]: على الخلية بيشتغل في كل المتصفحات.
- [[background]] على الـ [[th]] لازم، وإلا الصفوف هتظهر من تحته.
- [[border-collapse: separate]]: مع [[collapse]] الحدود بتسيب العنوان وهو لازق، فبنستخدم separate و [[border-spacing: 0]].
- [[aria-label="احذف الطلب 1042"]]: لو كل الأزرار اسمها «احذف»، قارئ الشاشة بيقراهم زي بعض، ومش هتعرف بتحذف أنهي طلب.

**الغلطة الشائعة:** تحط [[overflow-x: auto]] من غير [[max-height]] وتستنى العناوين تلزق. الصندوق ارتفاعه قد المحتوى، فمفيش scroll جواه، والـ sticky ملوش حاجة يلزق فيها. وتجنّب [[overflow: hidden]] على أب فوقه لنفس السبب.

~~~text الناتج
الصفوف = 30
قبل النزول: top العنوان = 86.88، وبعد النزول 400px جوه الجدول: 86.88  (أعلى الصندوق = 85.88)
اسم أول زرارين: عدّل الطلب 1042 , احذف الطلب 1042
مقاس الزرار: 44×44
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**أشكال:** نسخة الكروت للموبايل: تحت 40rem كل صف بقى كارت بحدود و [[border-radius]]، وجوه الكارت كل خلية سطر فيه [[grid-template-columns: 8rem 1fr]]: اسم العمود من [[data-label]] على اليمين والقيمة جنبه، والـ thead مخفي بالشكل بس.`, done: R`على 360px كل طلب كارت لوحده واسم العمود قدام كل قيمة، وعلى 800px رجع جدول عادي، وتاب Accessibility لسه شايف [[table]] و [[columnheader]] في الحالتين (لأنك خبّيت الـ thead بالشكل مش بـ [[display: none]]).`, sol: R`~~~live 240 370
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطلبات</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  table { border-collapse: collapse; width: 100%; }
  th, td { padding: 8px; text-align: start; border-block-end: 1px solid #d4d4d8; }

  @media (max-width: 40rem) {
    table, tbody { display: block; }
    thead {
      position: absolute;
      width: 1px; height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
    tr {
      display: block;
      border: 1px solid #d4d4d8;
      border-radius: 12px;
      padding: 8px;
      margin-block-end: 12px;
    }
    td {
      display: grid;
      grid-template-columns: 8rem 1fr;
      border: 0;
      padding: 4px 0;
    }
    td::before {
      content: attr(data-label);
      font-weight: 600;
    }
  }
</style>
</head>
<body>
<main>
<h1>الطلبات</h1>
<table>
  <caption>طلبات اليوم</caption>
  <thead>
    <tr>
      <th scope="col">الرقم</th>
      <th scope="col">العميل</th>
      <th scope="col">الإجمالي</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td data-label="الرقم">1042</td>
      <td data-label="العميل">منى علي</td>
      <td data-label="الإجمالي">1,250 ج</td>
    </tr>
    <tr>
      <td data-label="الرقم">1043</td>
      <td data-label="العميل">كريم عادل</td>
      <td data-label="الإجمالي">90 ج</td>
    </tr>
  </tbody>
</table>
</main>
</body>
</html>
~~~

**سؤال الـ accessibility:** تغيير [[display]] على [[table]] و [[tr]] و [[td]] كان بيخلي بعض المتصفحات تعتبره مش جدول. في Chrome 156 قسناها: الأدوار فضلت كاملة من غير ولا [[role]] مكتوبة. لو لازم تدعم Safari القديم، زوّد [[role="table"]] و [[role="row"]] و [[role="cell"]] و [[role="columnheader"]]. الجزء ده عن Safari من مقالات الـ accessibility، مش من تجربة هنا.

**باقي الحل:**

- [[thead]] مخفي بالشكل بس، مش [[display: none]]، عشان العناوين تفضل في شجرة الـ accessibility.
- [[grid-template-columns: 8rem 1fr]]: عمود ثابت لاسم الحقل، والباقي للقيمة، فكل القيم تبدأ من نفس الخط.
- [[td::before]] هو أول عنصر في الشبكة، والقيمة التاني. ده لأن النص بيبقى grid item تلقائي.
- كل القواعد جوه [[@media]]: فوق 40rem الجدول عادي.

**الغلطة الشائعة:** تكتب الكروت برّه الـ media query أو تستخدم [[thead { display: none }]]. قارئ الشاشة هيخسر أسامي الأعمدة.

~~~text الناتج
                        360                  800
الـ display بتاع tr      block               table-row
أعمدة td                128px 182px          none
overflow                0px                 0px

الأدوار في شجرة Chrome:
على 360:  table=1 , row=3 , cell=6 , columnheader=3
على 800:  table=1 , row=3 , cell=6 , columnheader=3
axe: 0 violations
~~~` },
          ],
          title: "جدول عريض على موبايل عرضه 375",
          desc: R`الجدول مبيتكسرش زي الكلام، فعلى الموبايل بيوسّع الصفحة كلها ويعمل scroll أفقي. الحل: لفّه في [[<div>]] عليه [[overflow-x: auto]]، فالجدول هو اللي يعمل scroll جوه مكانه والصفحة تفضل ثابتة.

والـ div ده بياخد [[tabindex="0"]] عشان مستخدم الكيبورد يقدر يعمل scroll بالأسهم، و [[role="region"]] مع [[aria-labelledby]] للـ caption عشان قارئ الشاشة يعرف هو إيه.

وتحسينات: عناوين ثابتة فوق بـ [[position: sticky]]، وصفوف مخططة (zebra) بـ [[nth-child(even)]]، و hover على الصف، والأرقام [[tabular-nums]] ومحاذية للآخر. وفي Tailwind: [[overflow-x-auto]] و [[sticky top-0]] و [[even:bg-gray-50]] و [[hover:bg-gray-100]] و [[tabular-nums]].`,
          example: R`<div class="table-wrap" role="region" aria-labelledby="orders-cap" tabindex="0">
  <table>
    <caption id="orders-cap">الطلبات</caption>
    ...
  </table>
</div>
// styles.css
.table-wrap { overflow: auto; max-height: 70dvh; }
.table-wrap table { border-collapse: separate; border-spacing: 0; min-width: 40rem; width: 100%; }
.table-wrap th, .table-wrap td { padding: 0.5rem 0.75rem; text-align: start; white-space: nowrap; border-block-end: 1px solid var(--color-border); }
.table-wrap thead th { position: sticky; top: 0; z-index: 1; background: var(--color-bg); }
.table-wrap tbody tr:nth-child(even) { background: var(--color-muted); }
.table-wrap tbody tr:hover { background: var(--color-hover); }
.table-wrap .num { text-align: end; font-variant-numeric: tabular-nums; }
.table-wrap:focus-visible { outline: 2px solid var(--color-brand); outline-offset: 2px; }`,
          try: R`اعمل جدول 8 أعمدة و 30 صف، وافتحه في وضع الموبايل في DevTools من غير الـ wrapper: الصفحة كلها بتتحرك يمين وشمال. حط الـ wrapper: الجدول بس اللي بيتحرك. وبعدين دوس Tab لحد ما الـ wrapper ياخد focus وجرّب الأسهم، وانزل تحت وشوف العناوين فاضلة فوق ولا لأ. وأخيرًا غيّر [[separate]] لـ [[collapse]] وبص على خط العناوين وانت نازل.`,
          flag: "script",
          deep: {
            why: R`لوحات الأدمن بتتفتح من الموبايل أكتر مما تتخيل. والجدول اللي بيوسّع الصفحة بيبوّظ كل حاجة تانية: الـ header بيتحرك، والأزرار بتخرج برا الشاشة. والعناوين الثابتة مهمة لأن بعد 20 صف محدش فاكر العمود التالت كان إيه.`,
            how: R`[[overflow: auto]] بيخلي الـ div ده scroll container. و [[position: sticky]] بيلزق في أقرب scroll container فوقه، فالـ th هنا بيلزق في أول الـ wrapper مش في أول الشاشة. عشان كده الـ wrapper محتاج [[max-height]]: من غيرها مفيش scroll رأسي جواه، والعناوين مش هتلزق.

[[border-collapse: collapse]] بيخلي البوردرات تتشارك بين الخلايا، وده بيخلي بوردر الـ th الـ sticky ميتحركش معاه. عشان كده [[separate]] مع [[border-spacing: 0]] والبوردر على كل خلية. والـ [[background]] على الـ th ضروري، وإلا الصفوف هتبان من ورا العنوان وهي بتعدّي.

[[tabular-nums]] بيخلي كل الأرقام نفس العرض فالأعمدة تبقى على خط واحد. و [[text-align: start]] و [[end]] بدل left و right عشان يتقلبوا لوحدهم في العربي.

و [[tabindex="0"]] على div عادي محتاج role واسم، وإلا قارئ الشاشة هيقول «clickable» أو ولا حاجة. و Chrome الحديث بيدّي الـ scroll containers focus لوحده، بس مش كل المتصفحات، فخليه صريح.

البديل التاني على الموبايل: كل صف يتحول لكارت (label و value). بيبقى أحلى في الجداول الصغيرة، بس بيضيّع المقارنة بين الصفوف، ومحتاج CSS كتير. ابدأ بالـ scroll.`,
            when: R`أي جدول أكتر من 3 أو 4 أعمدة. الـ sticky header لما الجدول أطول من الشاشة. الـ zebra في الجداول العريضة عشان العين متتوهش في الصف.`,
            mistakes: R`[[overflow-x: auto]] على [[<table>]] نفسه (مش بيشتغل، الجدول مبيعملش overflow). sticky من غير max-height على الـ wrapper. th sticky من غير background. [[border-collapse: collapse]] فالبوردر يفضل مكانه. [[text-align: left]] في موقع عربي. وتقطع الأعمدة على الموبايل بـ [[display: none]] فالمستخدم ميعرفش إنها موجودة.`
          },
          teach: R`## الفكرة في سطرين

بنلف الجدول في [[div]] بيعمل scroll لوحده، فالجدول العريض يتحرك جوه مكانه والصفحة تفضل ثابتة، وصف العناوين يفضل لازق فوق وانت نازل. جرّبت جدول 8 أعمدة و 30 صف بالـ CSS ده بالظبط في Chrome (headless) على موبايل عرضه 375، وعرّفت الألوان كده عشان الـ [[var()]] تشتغل:

~~~text style.css
:root { --color-border: #ddd; --color-bg: #fff; --color-muted: #f5f5f5; --color-hover: #eef; --color-brand: #2563eb; }
~~~

[[--color-bg]] اسمه CSS variable (متغير بيبدأ بـ [[--]])، و [[var(--color-bg)]] بتجيب قيمته. و [[:root]] هو [[<html>]]. (المتغيرات ليها درس في «الوحدات والمتغيرات».)

---

## ١. الـ HTML

~~~text index.html
<div class="table-wrap" role="region" aria-labelledby="orders-cap" tabindex="0">
  <table>
    <caption id="orders-cap">الطلبات</caption>
~~~

| الحتة | ليه |
|---|---|
| [[class="table-wrap"]] | عشان الـ CSS يمسكه |
| [[role="region"]] | يقول لقارئ الشاشة «دي منطقة» |
| [[aria-labelledby="orders-cap"]] | اسم المنطقة = كلام العنصر اللي الـ id بتاعه [[orders-cap]] (الـ caption) |
| [[tabindex="0"]] | خلي الـ div ياخد focus بـ Tab. [[0]] = بالترتيب الطبيعي |

في شجرة الـ accessibility ظهر [[region "الطلبات" focusable=true]].

---

## ٢. الـ wrapper: [[overflow: auto; max-height: 70dvh;]]

- [[overflow: auto]]: لو المحتوى أكبر من الصندوق، اعمل scroll جواه (ولو مش أكبر، متعملش scrollbar).
- [[max-height: 70dvh]]: أقصى ارتفاع 70% من ارتفاع الشاشة. [[dvh]] = 1% من ارتفاع الشاشة الظاهرة فعلًا (dynamic viewport height).

القياس:

| | عرض الصفحة كلها ([[scrollWidth]]) | عرض الشاشة |
|---|---|---|
| الجدول من غير wrapper | 648 | 375 |
| جوه الـ wrapper | 375 | 375 |

من غير الـ wrapper الصفحة كلها بقت 648 عرض، يعني scroll أفقي للصفحة كلها. معاه: الصفحة 375، والـ wrapper عرضه 359 والجدول جواه 640، فالـ 281 الزيادة بيتحركوا جوه الـ wrapper بس. وارتفاع الـ wrapper اتقاس 467 (70% من 667).

---

## ٣. الجدول: [[border-collapse: separate; border-spacing: 0; min-width: 40rem; width: 100%;]]

- [[min-width: 40rem]]: [[rem]] = حجم خط الصفحة (16px افتراضيًا)، يعني 640px على الأقل. ده اللي بيخلي الأعمدة متتزنقش.
- [[width: 100%]]: ولو المساحة أكبر من 640، املاها.
- [[border-collapse]] و [[border-spacing]]: شرحهم تحت في السطر بتاع الـ sticky.

---

## ٤. الخلايا

~~~text style.css
.table-wrap th, .table-wrap td { padding: 0.5rem 0.75rem; text-align: start; white-space: nowrap; border-block-end: 1px solid var(--color-border); }
~~~

- الفاصلة بين الـ selectors: القاعدة على الاتنين.
- [[padding: 0.5rem 0.75rem]]: قيمتين = فوق وتحت 8px، والجنبين 12px.
- [[text-align: start]]: أول السطر حسب الاتجاه، يعني يمين في العربي.
- [[white-space: nowrap]]: متكسرش الكلام على سطرين.
- [[border-block-end]]: الخط اللي **تحت** الخلية. [[block]] هو الاتجاه الرأسي و [[end]] آخره.

---

## ٥. العناوين اللازقة

~~~text style.css
.table-wrap thead th { position: sticky; top: 0; z-index: 1; background: var(--color-bg); }
~~~

- [[position: sticky]] و [[top: 0]]: العنصر يمشي عادي، ولما يوصل لأول الـ scroll container يلزق فيه.
- [[z-index: 1]]: يبقى فوق الصفوف اللي بتعدّي تحته.
- [[background]]: من غيرها الصفوف تبان من ورا العنوان. اتقاست [[rgb(255, 255, 255)]].

نزلت في الـ wrapper بالأسهم وقست:

| | [[scrollTop]] بتاع الـ wrapper | أول الـ wrapper | أول الـ th |
|---|---|---|---|
| قبل | 0 | 8 | 26 (تحت الـ caption) |
| بعد سهمين لتحت | 120 | 8 | **8** |
| بعد PageDown | 528 | 8 | **8** |

الـ caption طلع لفوق واختفى، والـ th فضل لازق في أول الـ wrapper.

### ليه [[max-height]] ضرورية؟

شلتها ونزلت الصفحة 400 بيكسل: ارتفاع الـ wrapper بقى 1103 (الجدول كله)، و [[scrollTop]] جواه فضل 0، والـ th بقى عند -338 (طلع برا الشاشة). يعني مفيش scroll رأسي جوه الـ wrapper، فالـ sticky ملوش حاجة يلزق فيها.

### ليه [[separate]] مش [[collapse]]؟

خليت خط الخلايا أحمر وتخين ونزلت، وصوّرت الجزء اللي فوق:

- مع [[collapse]]: الـ th لازق فوق بس **من غير** الخط اللي تحته، والخط فضل مكانه الأصلي واتحرك مع الصفوف.
- مع [[separate]]: الخط لازق تحت العنوان.

في collapse البوردر بيبقى مشترك بين الخلية واللي تحتها، فمش ملك الـ th لوحده عشان يتحرك معاه. و [[border-spacing: 0]] بيشيل الفراغ اللي [[separate]] بيحطه بين الخلايا.

---

## ٦. باقي السطور

| السطر | اتقاس |
|---|---|
| [[tbody tr:nth-child(even)]] (الصفوف الزوجية) | الصف 1 شفاف، والصف 2 [[rgb(245, 245, 245)]] |
| [[tbody tr:hover]] | لون الصف اللي الماوس عليه |
| [[.num { text-align: end; font-variant-numeric: tabular-nums; }]] | محاذاة [[end]] (شمال في العربي)، وكل رقم نفس العرض |
| [[.table-wrap:focus-visible]] | بعد Tab: outline [[solid rgb(37, 99, 235)]] |

---

## ٧. بالكيبورد

دوست Tab لحد ما الـ wrapper اتعلّم، وبعدين الأسهم:

~~~text الناتج
سهم شمال مرة:    scrollLeft = -40
سهم شمال مرتين:  scrollLeft = -80
~~~

كل سهم 40 بيكسل. والرقم بالسالب لأن الصفحة RTL: الـ scroll بيبدأ من اليمين (0) ويمشي ناحية الشمال بالسالب.

---

## الخلاصة

| عايز | الحل |
|---|---|
| الصفحة متتوسعش | wrapper بـ [[overflow: auto]] |
| العناوين تلزق | [[position: sticky; top: 0]] + [[max-height]] على الـ wrapper + [[background]] |
| الخط يلزق مع العنوان | [[border-collapse: separate; border-spacing: 0]] |
| الكيبورد يعمل scroll | [[tabindex="0"]] و [[role="region"]] واسم |`,
          lines: [
            R`الـ wrapper: منطقة ليها اسم، وبتاخد focus عشان الكيبورد يعمل scroll.`,
            R`الجدول نفسه جوه الـ wrapper: هو اللي عرضه كبير، والـ wrapper عرضه عرض الشاشة، فالفرق بيبقى scroll جوه الـ wrapper بس.`,
            R`الـ caption ليه id عشان الـ wrapper ياخد اسمه منه.`,
            "الصفوف (زي الدرس اللي فات).",
            R`نهاية الجدول: لازم تبقى جوه الـ div، عشان لو الجدول برّه الـ wrapper الصفحة كلها هتعمل scroll أفقي تاني.`,
            R`نهاية الـ wrapper: الـ scroll والـ focus والاسم كلهم على العنصر ده، مش على الجدول.`,
            R`الـ scroll جوه الـ wrapper في الاتجاهين، وأقصى ارتفاع 70% من الشاشة عشان الـ sticky يشتغل.`,
            R`عرض أدنى للجدول (غير كده الأعمدة هتتزنق)، و [[separate]] عشان البوردر يتحرك مع العنوان الـ sticky.`,
            R`مسافات، ومحاذاة للبداية (يمين في العربي)، ومن غير كسر سطر، وخط تحت كل خلية.`,
            R`العناوين بتلزق فوق وهي جوه الـ wrapper، وخلفية عشان الصفوف متبانش من وراها.`,
            "الصفوف الزوجية بلون خفيف (zebra).",
            "الصف اللي الماوس عليه بيتلوّن.",
            "أعمدة الأرقام: للآخر وكل الأرقام نفس العرض.",
            "لما الـ wrapper ياخد focus من الكيبورد يبان."
          ],
          sol: R`من غير الـ wrapper: الصفحة كلها بيبقى فيها scroll أفقي، والـ header واللينكات بيتحركوا مع الجدول. مع الـ wrapper: الصفحة ثابتة، والجدول بس اللي بيتحرك جوه مكانه.

بالكيبورد: Tab بيوصل للـ wrapper وبيظهر عليه outline، والأسهم يمين وشمال وتحت وفوق بتعمل scroll. قارئ الشاشة بيقول «الطلبات، region».

وانت نازل: العناوين فاضلة فوق الـ wrapper. لو مش لازقة، يبقى الـ wrapper ملوش [[max-height]] (فالـ scroll بيحصل في الصفحة مش جواه). ومع [[collapse]] هتلاقي خط تحت العناوين فاضل مكانه والعناوين طالعة من غيره: ده السبب إننا استخدمنا [[separate]].`
        },
        {
          cmd: "ترتيب وصفحات في الـ URL",
          ref: [
            { t: "MDN: URLSearchParams", url: "https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams" },
            { t: "MDN: History.pushState()", url: "https://developer.mozilla.org/en-US/docs/Web/API/History/pushState" },
            { t: "MDN: History.replaceState()", url: "https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState" },
            { t: "MDN: popstate event", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/popstate_event" },
            { t: "MDN: aria-sort", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-sort" },
          ],
          practice: [
            { lvl: 'تحدي', t: R`**مسألة:** اكتب [[pageList(current, total)]] بترجّع أرقام أزرار الصفحات بالشكل ده: [[pageList(5, 20)]] → [[ [1, '…', 4, 5, 6, '…', 20] ]]. أول صفحة وآخر صفحة دايمًا ظاهرين، وجنب الحالية صفحة من كل ناحية.`, done: R`[[pageList(1, 1)]] → [[ [1] ]]، و [[pageList(1, 5)]] → [[ [1, 2, '…', 5] ]]، و [[pageList(2, 3)]] → [[ [1, 2, 3] ]] (من غير نقط لما مفيش فجوة)، و [[pageList(20, 20)]] → [[ [1, '…', 19, 20] ]]، و [[pageList(99, 20)]] بتتعامل مع 99 كأنها 20.`, sol: R`~~~js
function pageList(current, total) {
  const cur = Math.min(Math.max(current, 1), total);
  const wanted = [...new Set([1, cur - 1, cur, cur + 1, total])]
    .filter((n) => n >= 1 && n <= total);

  const out = [];
  wanted.forEach((n, i) => {
    if (i > 0 && n - wanted[i - 1] > 1) out.push('…');
    out.push(n);
  });
  return out;
}
~~~

**الفكرة في ٣ خطوات:**

1. اظبط الصفحة الحالية: [[Math.min]] و [[Math.max]] بيخلوا 99 تبقى 20 و 0 تبقى 1. ده اسمه clamp.
2. لستة الصفحات اللي عايزين نعرضها: الأولى، واللي قبل الحالية، والحالية، واللي بعدها، والأخيرة. [[Set]] بتشيل المكرر، زي صفحة 1 لما تبقى هي الحالية. و [[filter]] بتشيل 0 و 21.
3. لف عليهم، ولو الفرق بين رقمين أكبر من 1 يبقى فيه فجوة، فحط [[…]] بينهم.

**ليه مفيش sort:** الأرقام مكتوبة أصلًا من الصغير للكبير، و [[Set]] بتحافظ على ترتيب الإضافة.

**الغلطة الشائعة:** تكتب شروط [[if]] لكل حالة طرفية. مع الطريقة دي الحالات كلها بتتحل بنفس السطور.

~~~text الناتج
pageList(5, 20)    → [1,"…",4,5,6,"…",20]
pageList(1, 1)     → [1]
pageList(1, 5)     → [1,2,"…",5]
pageList(2, 3)     → [1,2,3]
pageList(20, 20)   → [1,"…",19,20]
pageList(99, 20)   → [1,"…",19,20]
pageList(0, 4)     → [1,2,"…",4]
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حقل بحث بيعمل [[history.pushState(null, '', '?q=' + input.value)]] مع كل حرف. المستخدم كتب «قهوة» وعايز يرجع للصفحة اللي قبل البحث.`, done: R`قبل: كتابة ٤ حروف زوّدت [[history.length]] بـ 4 (اتقاس في Chrome)، فكان محتاج يدوس Back ٤ مرات. بعد [[pushState]] مرة واحدة عند أول حرف و [[replaceState]] لباقي الحروف: بقت Back واحدة بترجّع الصفحة من غير بحث.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بحث</title>
</head>
<body>
<main>
<h1>المنتجات</h1>
<label for="q">دوّر</label>
<input id="q" type="search">
</main>
<script>
  const input = document.querySelector('#q');
  const urlFor = (q) => '?q=' + encodeURIComponent(q);

  let typing = false;

  input.addEventListener('input', () => {
    if (!typing) {
      // أول حرف: سطر جديد، فالسطر اللي قبله يفضل الصفحة من غير بحث
      history.pushState(null, '', urlFor(input.value));
      typing = true;
    } else {
      // باقي الحروف: عدّل نفس السطر
      history.replaceState(null, '', urlFor(input.value));
    }
  });

  // لما يخلص: البحث الجاي يبدأ سطر جديد
  input.addEventListener('change', () => {
    typing = false;
  });
$__lt/script>
</body>
</html>
~~~

**الفرق بين الاتنين:**

- [[pushState]] بيزوّد سطر جديد في تاريخ التاب، فكل حرف بقى «صفحة» لازم تدوس Back عشان تعدّيها.
- [[replaceState]] بيعدّل السطر الحالي، فالـ URL بيتغيّر والتاريخ مبيزيدش.

**ليه** [[pushState]] **عند أول حرف مش عند Enter:** لو سبت [[replaceState]] يشتغل من أول حرف، هيكتب فوق سطر الصفحة اللي من غير بحث، فالـ Back مش هيلاقي حاجة يرجعلها. و [[pushState]] مرة واحدة في الأول بتسيب السطر ده سليم.

و [[change]] بيتنادي لما المستخدم يدوس Enter أو يسيب الحقل، فده اللي بيعتبر «البحث خلص».

و [[encodeURIComponent]] عشان العربي والرموز زي [[&]] يتكتبوا صح في الـ URL.

**الغلطة الشائعة:** تعمل [[pushState]] عند Enter بعد ما [[replaceState]] كتبت نفس الـ URL. هيبقى عندك سطرين بنفس البحث، و Back مش هيغيّر حاجة في الشاشة.

~~~text الناتج
فتحنا الصفحة من غير بحث، وكتبنا «قهوة» ٤ حروف، ودسنا Enter.

قبل (pushState مع كل حرف):
history.length زاد 4
عدد مرات Back عشان ترجع للصفحة من غير بحث: 4

بعد (pushState لأول حرف، و replaceState للباقي):
history.length زاد 1
عدد مرات Back: 1
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[const u = new URLSearchParams('?q=قهوة+سادة&tag=a&tag=b')]]. إيه ناتج [[u.get('q')]] و [[u.get('tag')]] و [[u.getAll('tag')]] و [[u.toString()]]؟`, done: R`طلعوا [[قهوة سادة]] (الـ + بقت مسافة)، و [[a]] بس (أول واحدة)، و [[ ['a', 'b'] ]]، و [[toString()]] رجّع العربي متشفّر [[%D9%82...]] والمسافة [[+]]. فالفلاتر اللي ليها أكتر من قيمة تتقري بـ getAll.`, sol: R`~~~js
const u = new URLSearchParams('?q=قهوة+سادة&tag=a&tag=b');
console.log(u.get('q'));
console.log(u.get('tag'));
console.log(u.getAll('tag'));
console.log(u.toString());
~~~

**ليه كده:**

- الـ [[?]] في أول النص بيتشال لوحده.
- [[+]] في الـ query معناها مسافة، من أيام الفورمات القديمة. فـ [[get('q')]] رجّعت مسافة.
- [[get]] بترجّع أول قيمة بس، فـ [[tag]] طلعت [[a]]. لو القيم كتير استخدم [[getAll]].
- [[toString()]] بتكتب النص جاهز للـ URL: العربي متشفّر، والمسافة [[+]].

**الغلطة الشائعة:** تعمل [[location.search.split('&')]] بإيدك. هتتعب مع الـ + والتشفير والقيم المكررة، و [[URLSearchParams]] بتعمل ده كله.

وفيه فخ تاني: لو عايز [[+]] حقيقية في القيمة، زي [[c++]]، استخدم [[u.set('q', 'c++')]]، وهي هتشفّرها [[%2B]]. لو كتبتها في النص بإيدك هتتقري مسافات.

~~~text الناتج
u.get('q')     → قهوة سادة
u.get('tag')   → a
u.getAll('tag') → ["a","b"]
u.toString()   → q=%D9%82%D9%87%D9%88%D8%A9+%D8%B3%D8%A7%D8%AF%D8%A9&tag=a&tag=b

new URLSearchParams('q=c++').get('q') → "c  "
بعد u.set('q','c++'): q=c%2B%2B
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** بحث فوق جدول المنتجات بيكتب [[?q=]] في الـ URL، بيستنى 300ms بعد آخر حرف قبل ما يفلتر (debounce)، وتحت الحقل [[<p aria-live="polite">]] بيقول «لقينا ٣ منتجات».`, done: R`كتابة كلمة بسرعة بتفلتر مرة واحدة بعد ما تقف (حط [[console.count]] في الفلتر)، والـ refresh على [[?q=ماوس]] بيفتح والبحث متملي والجدول متفلتر، والعدد بيتقري لقارئ الشاشة من غير ما الـ focus يتحرك.`, sol: R`~~~html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>المنتجات</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  table { border-collapse: collapse; width: 100%; max-width: 480px; margin-block-start: 8px; }
  th, td { padding: 8px; border-block-end: 1px solid #d4d4d8; text-align: start; }
</style>
</head>
<body>
<main>
<h1>المنتجات</h1>
<label for="q">دوّر</label>
<input id="q" type="search">
<p id="status" aria-live="polite"></p>
<table>
  <thead><tr><th scope="col">المنتج</th><th scope="col">السعر</th></tr></thead>
  <tbody id="rows"></tbody>
</table>
</main>
<script>
  const PRODUCTS = [
    { name: 'ماوس لاسلكي', price: 350 },
    { name: 'ماوس ألعاب', price: 900 },
    { name: 'ماوس مكتب', price: 200 },
    { name: 'كيبورد ميكانيكال', price: 1500 },
    { name: 'سماعة', price: 600 },
  ];
  const input = document.querySelector('#q');
  const rows = document.querySelector('#rows');
  const status = document.querySelector('#status');

  function countText(n) {
    if (n === 0) return 'مفيش نتايج';
    if (n === 1) return 'لقينا منتج واحد';
    return 'لقينا ' + n.toLocaleString('ar-EG') + ' منتجات';
  }

  function apply() {
    console.count('filter');
    const q = input.value.trim();
    const found = PRODUCTS.filter((p) => p.name.includes(q));
    rows.innerHTML = '';
    for (const p of found) {
      const tr = rows.insertRow();
      tr.insertCell().textContent = p.name;
      tr.insertCell().textContent = p.price + ' ج';
    }
    status.textContent = countText(found.length);
    history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) : location.pathname);
  }

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 300);
  });

  input.value = new URLSearchParams(location.search).get('q') ?? '';
  apply();
$__lt/script>
</body>
</html>
~~~

**الـ debounce في ٣ سطور:** مع كل حرف بنلغي العداد القديم بـ [[clearTimeout]] ونبدأ واحد جديد. فالفلتر بيشتغل بس لما يعدّي 300ms من غير كتابة.

- آخر سطرين في السكربت: أول ما الصفحة تفتح بنقرا الـ URL ونحط القيمة في الحقل، وده اللي بيخلي الـ refresh فاكر البحث.
- [[textContent]] مش [[innerHTML]] للبيانات، عشان اسم منتج فيه [[<]] ميبقاش كود.
- [[aria-live="polite"]]: قارئ الشاشة بيقرا النتيجة لما يخلص كلامه، والـ focus فاضل في الحقل.
- [[replaceState]] عشان الكتابة متملاش الـ history.

**الغلطة الشائعة:** تعمل [[setTimeout]] من غير [[clearTimeout]]. ده تأخير بس مش debounce، والفلتر هيتنفّذ مرة لكل حرف، بس متأخر.

~~~text الناتج
كتابة «ماوس» بسرعة: الفلتر اشتغل 1 مرة
الـ URL: ?q=ماوس
الكلام اللي تحت الحقل: لقينا ٣ منتجات
الـ focus بعد الفلترة: #q

refresh على ?q=ماوس:
قيمة الحقل = ماوس   عدد الصفوف = 3
overflow على 360: 0px   axe: 0 violations
~~~

~~~view 410 410 الشكل في المتصفح (الحل نفسه، وسطور للـ preview بس)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<script>/* للـ preview بس: الصفحة جوه srcdoc مالهاش رابط، فـ replaceState بيرمي error. السطر ده بيخليه يتجاهل، والبحث يشتغل */
for (const k of ["replaceState", "pushState"]) { const f = history[k].bind(history); history[k] = (...a) => { try { f(...a); } catch {} }; }
</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>المنتجات</title>
<style>
  body { font-family: system-ui; margin: 16px; }
  table { border-collapse: collapse; width: 100%; max-width: 480px; margin-block-start: 8px; }
  th, td { padding: 8px; border-block-end: 1px solid #d4d4d8; text-align: start; }
</style>
</head>
<body>
<main>
<h1>المنتجات</h1>
<label for="q">دوّر</label>
<input id="q" type="search">
<p id="status" aria-live="polite"></p>
<table>
  <thead><tr><th scope="col">المنتج</th><th scope="col">السعر</th></tr></thead>
  <tbody id="rows"></tbody>
</table>
</main>
<script>
  const PRODUCTS = [
    { name: 'ماوس لاسلكي', price: 350 },
    { name: 'ماوس ألعاب', price: 900 },
    { name: 'ماوس مكتب', price: 200 },
    { name: 'كيبورد ميكانيكال', price: 1500 },
    { name: 'سماعة', price: 600 },
  ];
  const input = document.querySelector('#q');
  const rows = document.querySelector('#rows');
  const status = document.querySelector('#status');

  function countText(n) {
    if (n === 0) return 'مفيش نتايج';
    if (n === 1) return 'لقينا منتج واحد';
    return 'لقينا ' + n.toLocaleString('ar-EG') + ' منتجات';
  }

  function apply() {
    console.count('filter');
    const q = input.value.trim();
    const found = PRODUCTS.filter((p) => p.name.includes(q));
    rows.innerHTML = '';
    for (const p of found) {
      const tr = rows.insertRow();
      tr.insertCell().textContent = p.name;
      tr.insertCell().textContent = p.price + ' ج';
    }
    status.textContent = countText(found.length);
    history.replaceState(null, '', q ? '?q=' + encodeURIComponent(q) : location.pathname);
  }

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 300);
  });

  input.value = new URLSearchParams(location.search).get('q') ?? '';
  apply();
</script>
</body>
</html>
~~~` },
            { lvl: 'سريع', t: R`**اشرحها:** ليه [[readState]] بترفض أي [[sort]] مش في [[COLS]] بدل ما تاخد اللي في الـ URL زي ما هو؟ اكتب ٣ سطور لزميل بيقول «ده جدول في المتصفح، إيه الخطر؟».`, done: R`الشرح فيه: الـ URL أي حد بيكتبه (يعني input مش مضمون)، ولو نفس القيمة اتبعتت للسيرفر وحطها في [[ORDER BY]] من غير allowlist يبقى فيه SQL injection، وحتى في المتصفح [[?sort=hack]] من غير الفحص كان هيرتب بعمود مش موجود ويبوّظ الصفحة.`, sol: R`**الرد النموذجي على زميلك:**

~~~text الشرح
الـ URL أي حد بيكتبه أو بيغيّره، يعني ده input زيه زي أي فورم، ومينفعش تثق فيه.
في المتصفح: من غير الفحص ?sort=hack كان هيرتب بعمود مش موجود، فكل القيم undefined والجدول يطلع ملخبط أو يقع.
والأهم: نفس القيمة غالبًا هتتبعت للسيرفر، ولو اتحطت في ORDER BY من غير allowlist يبقى فيه SQL injection.
~~~

~~~js
const COLS = ['name', 'price', 'stock'];
const p = new URLSearchParams(location.search);
const sort = COLS.includes(p.get('sort')) ? p.get('sort') : 'name';
~~~

**ليه allowlist مش blocklist:** [[COLS.includes]] بتقول «اللي في اللستة دي بس هو المسموح». أما رفض كلمات معينة فدايمًا هتنسى كلمة.

**ليه الفلاتر الـ parameters العادية مش بتكفي هنا:** في SQL الـ prepared statement بيحمي **القيم**، زي [[WHERE id = $1]]. لكن اسم عمود في [[ORDER BY]] مش قيمة، ومينفعش يتبعت parameter. عشان كده الفحص باللستة هو الحل الوحيد. وده الجزء اللي ناس كتير مش بتعرفه.

**الغلطة الشائعة:** تفحص في المتصفح بس. أي حد يقدر يبعت الطلب للسيرفر مباشرة من غير صفحتك، فالفحص لازم يتكرر في السيرفر.

~~~text الناتج
?sort=price             → sort = price
?sort=hack              → sort = name
?sort=name;DROP TABLE x → sort = name
من غير sort             → sort = name
~~~` },
          ],
          title: "جدول بيترتب ويتقسم صفحات، والرابط فاكر مكانك",
          desc: R`حالة الجدول (مترتب بإيه، وأنهي صفحة، وبتدوّر على إيه) مكانها الـ URL: [[?sort=price&dir=desc&page=2]]. كده الـ refresh مبيرجّعكش للأول، وزرار Back بيشتغل، وتقدر تبعت اللينك لزميلك يشوف نفس اللي انت شايفه.

الترتيب: [[<button>]] جوه الـ [[<th>]] (عشان يتضغط بالكيبورد)، و [[aria-sort="ascending"]] أو [[descending]] على الـ th المترتب بيه بس.

ولو البيانات كبيرة (آلاف الصفوف)، الترتيب والتقسيم بيحصلوا في السيرفر (LIMIT و OFFSET أو cursor، في «تاب SQL و Prisma»)، والصفحة بتبعت الـ query بس. وفي React فيه TanStack Table: مكتبة headless بتدّيك منطق الترتيب والفلترة والصفحات، وانت اللي بترسم الـ HTML (راجع «تاب React» لـ TanStack Query من نفس العيلة).`,
          example: R`const COLS = ['name', 'price', 'stock'];
function readState(search = location.search) {
  const p = new URLSearchParams(search);
  const sort = COLS.includes(p.get('sort')) ? p.get('sort') : 'name';
  const dir = p.get('dir') === 'desc' ? 'desc' : 'asc';
  const page = Math.max(1, Number.parseInt(p.get('page'), 10) || 1);
  return { sort, dir, page };
}
document.querySelector('thead').addEventListener('click', (e) => {
  const col = e.target.closest('button')?.closest('th')?.dataset.col;
  if (!col) return;
  const s = readState();
  const p = new URLSearchParams(location.search);
  p.set('sort', col);
  p.set('dir', s.sort === col && s.dir === 'asc' ? 'desc' : 'asc');
  p.delete('page');
  history.pushState(null, '', '?' + p);
  render();
});
window.addEventListener('popstate', render);
function render() {
  const { sort, dir } = readState();
  for (const th of document.querySelectorAll('thead th[data-col]')) {
    if (th.dataset.col === sort) th.setAttribute('aria-sort', dir === 'asc' ? 'ascending' : 'descending');
    else th.removeAttribute('aria-sort');
  }
  // وارسم الصفوف: view(rows, readState()) وحط النتيجة في tbody
}`,
          try: R`اكتب الدالة [[view(rows, state, perPage)]] اللي بترتب الصفوف حسب [[sort]] و [[dir]] وترجع صفوف الصفحة المطلوبة وعدد الصفحات. جرّبها في node على 5 منتجات بـ [[readState('?sort=price&dir=desc&page=2')]] و [[perPage = 2]]، وكمان على [[?page=99]] و [[?sort=hack]].`,
          flag: "script",
          deep: {
            why: R`أشهر شكوى في لوحات الأدمن: «رتّبت وفلترت ودخلت على طلب ورجعت، لقيت كل حاجة راحت». لو الحالة في [[useState]] بس، أي refresh أو Back بيمسحها. الـ URL هو الـ state الوحيد اللي بيعيش مع الـ refresh والـ history والمشاركة.`,
            how: R`[[URLSearchParams]] بيقرا ويكتب الـ query بأمان (بيعمل encode للعربي والمسافات). [[history.pushState]] بيغيّر الـ URL من غير reload وبيضيف خطوة في الـ history، و [[replaceState]] بيغيّره من غير خطوة (مناسب للكتابة في البحث حرف حرف). و [[popstate]] بيحصل لما المستخدم يدوس Back أو Forward، فبترسم تاني من الـ URL.

كل حاجة جاية من الـ URL مدخلات من المستخدم: عشان كده [[COLS.includes]] (قايمة بالأعمدة المسموحة) و [[parseInt]] مع حد أدنى. ولو الـ sort بيتحط في SQL من غير تحقق، دي SQL injection.

لما الترتيب يتغير، الصفحة ترجع للأولى ([[p.delete('page')]])، وإلا هتفضل في صفحة 7 من ترتيب جديد ملوش علاقة.

[[aria-sort]] بيتحط على عمود واحد بس في المرة، وقارئ الشاشة بيقول «السعر، ascending». والزرار جوه الـ th مش الـ th نفسه اللي بيتضغط، عشان ياخد focus ويشتغل بـ Enter.

في Next.js الصفحة (server component) بتستلم [[searchParams]] وتجيب الصفحة المطلوبة بس من الداتابيز، واللينكات بين الصفحات [[<Link href="?page=3">]] (تفاصيل في «تاب Next.js»). وفي client component بتقرا بـ [[useSearchParams]] وتكتب بـ [[router.replace]].`,
            when: R`أي جدول فيه ترتيب أو فلترة أو صفحات. لو الصفوف أقل من كام مية، رتّب وقسّم في المتصفح. لو أكتر، في السيرفر. و TanStack Table لما يبقى عندك جداول كتير بمميزات كتير (إخفاء أعمدة، اختيار صفوف، فلترة لكل عمود)، مش لجدول واحد بسيط.`,
            mistakes: R`الحالة في state بس فتضيع مع الـ refresh. تثق في [[?sort=]] وتحطه في SQL. متصفّرش الصفحة لما الترتيب يتغير. [[pushState]] مع كل حرف في البحث فالـ Back يبقى 20 ضغطة. تعمل الـ th كله clickable من غير زرار. [[aria-sort]] على كل الأعمدة. وتجيب 10,000 صف للمتصفح عشان تعرض 20. وسؤال انترفيو: «offset ولا cursor pagination؟» offset سهل ويدّيك «صفحة 7 من 20» بس بيبطأ في الصفحات البعيدة وبيكرر أو يفوّت صفوف لو البيانات بتتغير، و cursor سريع وثابت بس مفيهوش «روح لصفحة 7».`
          },
          teach: R`## الفكرة في سطرين

حالة الجدول (مترتب بأنهي عمود، وتصاعدي ولا تنازلي، وفي أنهي صفحة) مكتوبة في الـ URL بعد الـ [[?]]. الكود فيه 3 أجزاء: دالة بتقرا الحالة من الـ URL، وضغطة على عنوان عمود بتكتب حالة جديدة في الـ URL، ودالة رسم بتحط [[aria-sort]]. جرّبت [[readState]] و [[view]] (من الحل) في Node، وجرّبت الضغطات والـ Back في Chrome (headless) على جدول عناوينه كده:

~~~text index.html
<th data-col="name"><button>الاسم</button></th>
<th data-col="price"><button>السعر</button></th>
<th data-col="stock"><button>المخزون</button></th>
~~~

[[data-col]] attribute من عندنا: أي attribute بيبدأ بـ [[data-]] مسموح تخترعه، وبتقراه من JavaScript بـ [[el.dataset.col]].

---

## ١. شكل الـ query

~~~text الـ URL
/orders?sort=price&dir=desc&page=2
~~~

بعد [[?]] أزواج [[key=value]] بينهم [[&]]. [[desc]] اختصار descending (تنازلي، من الكبير للصغير)، و [[asc]] ascending (تصاعدي).

---

## ٢. [[readState]]: اقرا الحالة بأمان

~~~text app.js
const COLS = ['name', 'price', 'stock'];
function readState(search = location.search) {
  const p = new URLSearchParams(search);
  const sort = COLS.includes(p.get('sort')) ? p.get('sort') : 'name';
  const dir = p.get('dir') === 'desc' ? 'desc' : 'asc';
  const page = Math.max(1, Number.parseInt(p.get('page'), 10) || 1);
  return { sort, dir, page };
}
~~~

- [[search = location.search]]: باراميتر ليه قيمة افتراضية. [[location.search]] هو الجزء من [[?]] لآخره. والقيمة الافتراضية دي هي اللي خلتني أجرّب الدالة في Node وأديها string بإيدي.
- [[new URLSearchParams(search)]]: بيفك الـ query، و [[p.get('sort')]] بيرجّع القيمة أو [[null]] لو مش موجودة.
- [[COLS.includes(...)]]: القيمة في قايمة المسموح؟ وإلا [[name]]. ده اسمه allowlist.
- [[dir]]: [[desc]] بالظبط وإلا [[asc]].
- [[Number.parseInt(x, 10)]]: حوّل لرقم صحيح بالنظام العشري (الـ [[10]]). لو مش رقم بيرجّع [[NaN]]، و [[|| 1]] بتاخد 1 بداله (لأن NaN بيتعامل كـ false). و [[Math.max(1, ...)]] بيرجّع الأكبر، فأي رقم أقل من 1 يبقى 1.
- [[return { sort, dir, page }]]: object، و [[{ sort }]] اختصار [[{ sort: sort }]].

اللي رجع في Node:

| الـ query | النتيجة |
|---|---|
| [[?sort=price&dir=desc&page=2]] | [[{ sort: 'price', dir: 'desc', page: 2 }]]: كله مسموح فاتقري زي ما هو |
| [[?sort=hack&page=-3]] | [[{ sort: 'name', dir: 'asc', page: 1 }]]: عمود مش في اللستة وصفحة سالبة، فرجعوا للافتراضي |
| [[?page=abc&dir=DESC]] | [[{ sort: 'name', dir: 'asc', page: 1 }]]: [[abc]] مش رقم، و [[DESC]] كابيتال مش [[desc]] |
| [[?page=2.7]] | [[page: 2]]: [[parseInt]] بيقطع الكسر |
| [[?page=99]] | [[page: 99]] (القص لآخر صفحة بيحصل في [[view]]) |

لاحظ [[DESC]] بحروف كبيرة اترفضت: المقارنة [[===]] حساسة لحالة الحروف.

---

## ٣. الضغطة على عنوان

~~~text app.js
document.querySelector('thead').addEventListener('click', (e) => {
  const col = e.target.closest('button')?.closest('th')?.dataset.col;
  if (!col) return;
~~~

listener واحد على الـ [[thead]] كله بدل واحد لكل زرار (اسمها event delegation). السطر الطويل من الشمال لليمين:

1. [[e.target]]: العنصر اللي اتضغط بالظبط.
2. [[.closest('button')]]: أقرب [[button]] من العنصر ده لفوق (أو هو نفسه). لو الضغطة مش على زرار بيرجّع [[null]].
3. [[?.]]: اسمها optional chaining: لو اللي قبلها [[null]] وقّف ورجّع [[undefined]] بدل ما الكود يقع.
4. [[.closest('th')]]: الـ th اللي فيه الزرار.
5. [[.dataset.col]]: قيمة [[data-col]].

و [[if (!col) return]]: لو مفيش عمود، اخرج.

~~~text app.js
  const s = readState();
  const p = new URLSearchParams(location.search);
  p.set('sort', col);
  p.set('dir', s.sort === col && s.dir === 'asc' ? 'desc' : 'asc');
  p.delete('page');
  history.pushState(null, '', '?' + p);
  render();
});
~~~

- [[p.set]] بيغيّر قيمة (أو يضيفها)، و [[p.delete]] بيشيلها.
- [[&&]] يعني «و»: نفس العمود **و** كان تصاعدي؟ يبقى تنازلي. أي حاجة تانية: تصاعدي.
- [[history.pushState(null, '', '?' + p)]]: غيّر الـ URL من غير reload، وضيف خطوة في الـ history. [[p]] لما يتلزق في string بيتحوّل لـ [[sort=...&dir=...]].

---

## ٤. [[render]] و [[popstate]]

~~~text app.js
window.addEventListener('popstate', render);
function render() {
  const { sort, dir } = readState();
  for (const th of document.querySelectorAll('thead th[data-col]')) {
    if (th.dataset.col === sort) th.setAttribute('aria-sort', dir === 'asc' ? 'ascending' : 'descending');
    else th.removeAttribute('aria-sort');
  }
}
~~~

- [[popstate]]: الحدث اللي بيحصل لما المستخدم يدوس Back أو Forward.
- [[const { sort, dir } = readState()]]: destructuring: خد الخانتين دول من الـ object في متغيرين بنفس الاسم.
- [[th[data-col]]]: كل th عليه الـ attribute ده.
- [[aria-sort]] على العمود المترتب بيه بس، وبيتشال من الباقي.

---

## ٥. اللي حصل في المتصفح

| الخطوة | الـ URL | [[aria-sort]] |
|---|---|---|
| فتحت الصفحة | (فاضي) | name: ascending |
| ضغطت «السعر» | [[?sort=price&dir=asc]] | price: ascending |
| ضغطت «السعر» تاني | [[?sort=price&dir=desc]] | price: descending |
| زوّدت [[&page=4&q=سماعة]] وضغطت «الاسم» | [[?sort=name&dir=asc&q=...]] | name: ascending |
| Back | [[?sort=price&dir=desc&page=4&q=...]] | price: descending |
| Back | [[?sort=price&dir=asc]] | price: ascending |
| Refresh | [[?sort=price&dir=asc]] | price: ascending |

- الـ [[page]] اتمسحت لما الترتيب اتغيّر، والـ [[q]] (البحث) فضلت لأننا بدأنا من نسخة الـ query الحالية.
- الـ [[q]] ظهرت [[%D8%B3...]]: ده الـ encoding بتاع «سماعة» عشان الـ URL ميبقاش فيه حروف غير ASCII.
- الـ Back رجّع كل حالة قديمة، والـ refresh مضيّعش حاجة.

---

## ٦. [[view]] من الحل

| الاستدعاء | الصفوف | page | pages |
|---|---|---|---|
| [[?sort=price&dir=desc&page=2]] و 2 في الصفحة | شاحن 250، ماوس 180 | 2 | 3 |
| [[?page=99]] و 2 في الصفحة | ماوس 180 | 3 | 3 |

- [[toSorted]]: ترتيب في نسخة جديدة (الأصل ميتغيّرش).
- [[a[sort] - b[sort]]] للأرقام: سالب يعني a قبل b.
- [[localeCompare(b, 'ar')]] للكلام: ترتيب القاموس العربي. الفرق بيبان مع الهمزات:

~~~text الناتج في Node
sort() عادي:     آمنة أحمد إبراهيم ابتسام بسمة ياسر
localeCompare:   آمنة ابتسام إبراهيم أحمد بسمة ياسر
~~~

الـ [[sort()]] العادي رتّب بأرقام الحروف في Unicode، فـ «أ» و «إ» جم قبل «ا».

- [[Math.ceil(5 / 2)]] = 3: [[ceil]] بيقرّب لفوق. و [[Math.min(page, pages)]] بيقص 99 لـ 3.
- [[slice((p - 1) * perPage, p * perPage)]]: صفحة 2 بـ 2 في الصفحة = من 2 لـ 4 (من غير 4)، يعني الصف التالت والرابع.

---

## الخلاصة

| الحتة | الدور |
|---|---|
| [[URLSearchParams]] | يقرا ويكتب الـ query |
| allowlist و [[Math.max]] | أي حاجة جاية من الـ URL مدخلات مش مضمونة |
| [[pushState]] | URL جديد من غير reload وبخطوة في الـ history |
| [[popstate]] | ارسم تاني لما Back أو Forward |
| [[p.delete('page')]] | ترتيب جديد = صفحة أولى |
| [[aria-sort]] | على عمود واحد بس |`,
          lines: [
            R`الأعمدة المسموح الترتيب بيها. أي حاجة تانية في الـ URL بتتجاهل.`,
            "بتقرا الحالة من الـ URL.",
            R`[[URLSearchParams]] بتفك الـ query لأجزاء: [[p.get('sort')]] بيرجّع القيمة أو [[null]] لو مش موجودة، وبيفك [[%20]] وأي ترميز لوحده.`,
            R`عمود الترتيب لو مسموح، غير كده [[name]].`,
            R`الاتجاه: لو القيمة [[desc]] بالظبط يبقى تنازلي، وأي حاجة تانية (حتى [[DESC]] أو فاضي) تبقى [[asc]]، فمفيش قيمة غريبة تعدّي.`,
            "رقم الصفحة، ولو مش رقم أو أقل من 1 يبقى 1.",
            R`ترجع object فيه التلاتة، وكل اللي بعد كده (الرسم والترتيب) بيقرا منه، مش من الـ URL على طول.`,
            "قفلة.",
            "ضغطة على أي حاجة في العناوين...",
            R`...لو كانت على زرار جوه th عليه [[data-col]]، خد اسم العمود.`,
            "مش زرار ترتيب؟ اخرج.",
            R`الحالة اللي قبل الضغطة، عشان نعرف العمود ده كان مترتب بيه قبل كده ولا لأ.`,
            "نسخة من الـ query عشان نعدّلها ونسيب الباقي (زي البحث).",
            R`حط العمود اللي اتضغط في [[sort]]، وأي مفتاح تاني في الـ query (زي [[q]] بتاع البحث) بيفضل زي ما هو.`,
            "نفس العمود وكان تصاعدي؟ يبقى تنازلي. غير كده تصاعدي.",
            "الترتيب اتغير، فارجع للصفحة الأولى.",
            "غيّر الـ URL من غير reload، وضيف خطوة في الـ history.",
            R`ارسم الجدول تاني من الـ URL الجديد: [[pushState]] مش بيعمل reload، فلازم نرسم بنفسنا.`,
            "قفلة.",
            "Back و Forward: ارسم من الـ URL تاني.",
            R`[[render]] بتحدّث الصفحة من الـ URL بس: مفيش state محفوظ في متغير، فالـ refresh والـ Back بيدّوا نفس النتيجة.`,
            "الحالة من الـ URL.",
            R`لف على كل th عليه [[data-col]] (العناوين اللي بتترتب)، عشان عمود زي «صورة» مالوش ترتيب يتساب.`,
            R`العمود المترتب بيه ياخد [[aria-sort]]...`,
            R`...والباقي نشيل منهم [[aria-sort]] خالص، عشان قارئ الشاشة يقول «مترتب» على عمود واحد بس.`,
            "قفلة الـ for.",
            "قفلة."
          ],
          sol: R`على 5 منتجات (سماعة 450، ماوس 180، كيبورد 900، شاحن 250، كابل 60) بـ [[?sort=price&dir=desc&page=2]] و 2 في الصفحة: الترتيب تنازلي 900، 450، 250، 180، 60، فصفحة 2 فيها الشاحن (250) والماوس (180)، و [[pages]] بـ 3.

[[?sort=hack&page=-3]] بيرجع [[{ sort: 'name', dir: 'asc', page: 1 }]]، و [[?page=99]] بيرجع آخر صفحة (3) مش صفحة فاضية.

الغلط الشائع: ترتيب الأسماء العربي بـ [[a < b]] أو [[sort()]] من غير دالة، فالترتيب يمشي بأكواد الحروف. [[localeCompare(b, 'ar')]] بترتب زي القاموس. والغلط التاني: [[rows.sort()]] بيغيّر المصفوفة الأصلية، و [[toSorted()]] بيرجّع نسخة.`,
          solCode: R`function view(rows, { sort, dir, page }, perPage = 20) {
  const sorted = rows.toSorted((a, b) => {
    const r = typeof a[sort] === 'number' ? a[sort] - b[sort] : a[sort].localeCompare(b[sort], 'ar');
    return dir === 'asc' ? r : -r;
  });
  const pages = Math.max(1, Math.ceil(sorted.length / perPage));
  const p = Math.min(page, pages);
  return { rows: sorted.slice((p - 1) * perPage, p * perPage), page: p, pages };
}
const rows = [
  { name: 'سماعة', price: 450, stock: 12 },
  { name: 'ماوس', price: 180, stock: 0 },
  { name: 'كيبورد', price: 900, stock: 5 },
  { name: 'شاحن', price: 250, stock: 30 },
  { name: 'كابل', price: 60, stock: 100 },
];
console.log(view(rows, readState('?sort=price&dir=desc&page=2'), 2));
// { rows: [ شاحن 250, ماوس 180 ], page: 2, pages: 3 }`
        },
        {
          cmd: "@media print",
          ref: [
            { t: "MDN: @media", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media" },
            { t: "MDN: @page", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page" },
            { t: "MDN: print-color-adjust", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/print-color-adjust" },
            { t: "MDN: pt", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types" },
          ],
          title: "فاتورة بتتطبع A4 صح: @media print و @page",
          desc: R`لما حد يدوس Ctrl+P، المتصفح بيرسم الصفحة تاني على ورق: [[@media print]] بيدّيك CSS بيشتغل في الطباعة بس، فتخبّي الـ navbar والأزرار، وتخلي الخلفية بيضا والكلام أسود، وتكبّر الخط بالـ [[pt]]. و [[@page]] بيحدد الورقة نفسها: [[size: A4]] والهوامش بـ [[margin]]، وفي Chrome الحديث كمان رقم الصفحة تحت بـ [[@bottom-center]] و [[counter(page)]].

والجدول الطويل بيتقسم على كذا ورقة: الـ [[thead]] بيتكرر فوق كل ورقة والـ [[tfoot]] تحت كل ورقة لوحدهم، و [[break-inside: avoid]] على الـ [[tr]] بيمنع إن صف يتقطع نصين بين ورقتين. والخلفيات الملوّنة مبتتطبعش من الأول (عشان الحبر)، إلا لو كتبت [[print-color-adjust: exact]] على العنصر ده.

الدرس ده بيكمّل دروس الجداول (الفاتورة جدول فيه thead و tbody و tfoot)، وبيستخدم [[@media]] اللي هتتشرح بالتفصيل في «media queries».`,
          example: R`<header class="site-header no-print">بُن الصباح</header>
<main class="invoice">
  <h1>فاتورة رقم <bdi>INV-1042</bdi></h1>
  <table class="items">
    <thead><tr><th scope="col">الصنف</th><th scope="col">الكمية</th><th scope="col">السعر</th></tr></thead>
    <tbody>...</tbody>
    <tfoot><tr><th scope="row" colspan="2">الإجمالي</th><td>1,250 ج</td></tr></tfoot>
  </table>
  <p class="note">الدفع خلال 14 يوم. <a href="https://example.com/pay">ادفع أونلاين</a></p>
</main>
<button type="button" class="no-print" onclick="print()">اطبع الفاتورة</button>
// print.css
@page { size: A4; margin: 12mm; }
@page { @bottom-center { content: "صفحة " counter(page) " من " counter(pages); } }
@media print {
  .no-print { display: none; }
  body { margin: 0; font-size: 11pt; color: black; background: white; }
  .items tr { break-inside: avoid; }
  .items thead th { background: #e8eef8; print-color-adjust: exact; }
  .note a::after { content: " (" attr(href) ")"; }
}`,
          try: R`اعمل الفاتورة دي وحط في الـ tbody ٦٠ صف (بـ JavaScript أو انسخ صف واحد كتير)، ودوس Ctrl+P وبص على الـ preview: كام ورقة؟ العناوين والإجمالي ظاهرين فين؟ وبعدين اقفل «Background graphics» من «More settings» وبص على لون العناوين. وأخيرًا امسح سطر [[print-color-adjust]] وبص تاني.`,
          flag: "script",
          deep: {
            why: R`الفواتير والإيصالات وتذاكر الحجز والشهادات وأي صفحة «اطبعها وامشي» بتتطبع فعلًا، أو بتتحفظ PDF من نفس نافذة الطباعة (Save as PDF). من غير CSS للطباعة الورقة بيطلع عليها الـ navbar والأزرار والخلفية الغامقة، والجدول بيتقطع في نص صف، ومحدش يعرف دي ورقة كام من كام. والحل مش مكتبة PDF: سطور CSS قليلة على نفس الصفحة.`,
            how: R`لما تطبع، المتصفح بيعمل layout جديد للصفحة بعرض الورقة (A4 = 210×297mm، يعني 595×842 نقطة في الـ PDF) ناقص الهوامش، وبيطبّق القواعد اللي جوه [[@media print]] فوق العادية (نفس الـ cascade، بس شرط الـ media بقى صح). وبعدين بيقسم المحتوى على صفحات (fragmentation): كل عنصر ممكن يتقطع إلا لو قلتله [[break-inside: avoid]]، وتقدر تجبر ورقة جديدة بـ [[break-before: page]].

الـ [[thead]] و [[tfoot]] ليهم [[display: table-header-group]] و [[table-footer-group]] من المتصفح نفسه، وده اللي بيخليهم يتكرروا في كل ورقة. لو غيّرتهم لـ [[display: block]] (زي ما بيحصل لما الجدول يتحول لكروت على الموبايل) التكرار بيقف.

وفي الـ PDF اللي Chrome عمله، لون [[#e8eef8]] اتلاقى مرسوم في الـ content stream لما [[print-color-adjust: exact]] موجود، ومش موجود خالص لما شلته والـ Background graphics مقفولة. يعني الخاصية دي بتقول للمتصفح «ده لون مهم مش زينة، اطبعه».`,
            when: R`أي صفحة الناس هتطبعها أو تحفظها PDF: فاتورة، وإيصال، وتذكرة، وشهادة، ومقال طويل، ووصفة أكل. ولو عايز PDF بيتعمل في السيرفر من غير ما حد يدوس Ctrl+P، نفس الـ CSS ده بيشتغل مع Playwright أو Puppeteer ([[page.pdf()]] و [[preferCSSPageSize: true]])، ودي الطريقة اللي اتعملت بيها كل الأرقام اللي في الدرس.`,
            mistakes: R`تحط [[display: none]] للطباعة على عنصر برّه [[@media print]] فيختفي من الشاشة كمان. أو تكتب الأحجام بـ [[px]] وتستغرب إن الورق بيطلع مختلف (استخدم [[pt]] أو [[mm]] في الطباعة). أو تخلي الخلفية غامقة والكلام أبيض فالطابعة تطبع أبيض على أبيض لأن الخلفية مبتتطبعش. أو تحول الجدول لكروت على الموبايل بـ [[thead { display: none }]] من غير ما ترجّعه في الطباعة. أو تحط [[print-color-adjust: exact]] على [[*]] فتطبع كل خلفية في الصفحة وتصرف حبر على الفاضي. أو تنسى إن [[min-width]] وقت الطباعة بيتحسب بعرض الورقة مش الشاشة: على A4 في Chrome 156 الصفحة طابقت [[min-width: 718px]] بهامش 12mm و [[790px]] من غير هامش، فأي layout مكتوب لـ [[min-width: 1024px]] مش هيشتغل على الورق.`
          },
          teach: R`## الفكرة في سطرين

نفس الصفحة بتترسم مرتين: مرة على الشاشة ومرة على الورق. [[@media print]] هو الـ CSS اللي بيشتغل في المرة التانية بس، و [[@page]] بيوصف الورقة نفسها. كل الأرقام هنا من Chrome 156: الفاتورة اتعملت PDF بـ Playwright ([[page.pdf]] مع [[preferCSSPageSize: true]] والخلفيات مقفولة زي الإعداد الافتراضي)، والصفحات اتقرت بـ pdf.js.

---

## ١. الـ HTML: فاتورة عادية

~~~html invoice.html
<header class="site-header no-print">بُن الصباح</header>
<main class="invoice">
  <h1>فاتورة رقم <bdi>INV-1042</bdi></h1>
  <table class="items">...</table>
  <p class="note">الدفع خلال 14 يوم. <a href="https://example.com/pay">ادفع أونلاين</a></p>
</main>
<button type="button" class="no-print" onclick="print()">اطبع الفاتورة</button>
~~~

- [[class="no-print"]]: اسم اخترناه بنفسنا، علامة على أي حاجة ملهاش لازمة على الورق (الهيدر وزرار الطباعة).
- [[<bdi>INV-1042</bdi>]]: رقم الفاتورة إنجليزي جوه جملة عربي، فبنعزله عشان يتطبع بنفس ترتيبه (درس «lang و dir»).
- [[onclick="print()"]]: [[print()]] هي [[window.print()]]، بتفتح نافذة الطباعة نفسها اللي Ctrl+P بيفتحها.
- الجدول نفس جدول درس «table»: thead للعناوين، و tbody للأصناف، و tfoot للإجمالي.

---

## ٢. [[@page]]: الورقة نفسها

~~~css الورقة
@page { size: A4; margin: 12mm; }
@page { @bottom-center { content: "صفحة " counter(page) " من " counter(pages); } }
~~~

- [[size: A4]]: الـ PDF طلع كل صفحة فيه 595×842 نقطة، وده مقاس A4 بالظبط. ولما جربت [[size: A5 landscape]] طلع 595×420. وفيه كمان [[letter]] و [[A3]]، أو مقاس بإيدك [[size: 80mm 200mm]] لإيصال طابعة كاشير.
- [[margin: 12mm]]: الهامش الأبيض حوالين كل ورقة. الطابعات مبتطبعش لحد الحرف أصلًا، فمتنزلش أقل من حوالي 10mm.
- [[@bottom-center]]: «صندوق» في الهامش اللي تحت في النص، و [[counter(page)]] رقم الصفحة دي و [[counter(pages)]] عدد الصفحات كله. في الـ PDF أول كلام في كل صفحة كان «1 من 3» و «2 من 3» و «3 من 3». ده جديد (Chrome 131 وطالع)؛ المتصفح اللي مش بيدعمه بيتجاهله والفاتورة بتتطبع عادي من غير رقم.

---

## ٣. [[@media print]]: سطر سطر

~~~css الطباعة
@media print {
  .no-print { display: none; }
  body { margin: 0; font-size: 11pt; color: black; background: white; }
  .items tr { break-inside: avoid; }
  .items thead th { background: #e8eef8; print-color-adjust: exact; }
  .note a::after { content: " (" attr(href) ")"; }
}
~~~

| السطر | بيعمل إيه في الورق |
|---|---|
| [[.no-print { display: none; }]] | الهيدر والزرار اختفوا: كلمة «بُن الصباح» مش موجودة في نص أي صفحة في الـ PDF |
| [[font-size: 11pt]] | [[pt]] وحدة الطباعة (1pt = 1/72 بوصة). 11pt حجم مريح على الورق |
| [[color: black; background: white]] | مفيش ثيم غامق على الورق: الحبر للكلام بس |
| [[break-inside: avoid]] على [[tr]] | الصف مبيتقطعش بين ورقتين (التجربة تحت) |
| [[print-color-adjust: exact]] | لون العناوين اتطبع رغم إن الخلفيات مقفولة |
| [[a::after]] و [[attr(href)]] | الورق ملوش لينكات بتتضغط، فالرابط نفسه اتكتب جنب الكلمة: [[example.com/pay]] ظهر في نص آخر صفحة |

---

## ٤. الجدول الطويل على كذا ورقة

حطيت في الـ tbody أصناف بأعداد مختلفة:

| عدد الأصناف | عدد الورق |
|---|---|
| 26 | 1 |
| 28 | 2 |
| 60 | 3 |

وفي الـ ٦٠: كلمة «الصنف» (عنوان أول عمود) موجودة في نص التلات صفحات، و «1,250 ج الإجمالي» هو آخر كلام في كل صفحة. يعني الـ thead اتكرر فوق والـ tfoot اتكرر تحت **من غير ولا سطر CSS** ليهم.

### الصف اللي بيتقطع

عملت ١٢ صف كل واحد فيه ٨ سطور ([[R5L0]] لحد [[R5L7]])، وعدّيت كل صف ظهر في كام صفحة:

| | صفوف اتقطعت بين ورقتين |
|---|---|
| من غير [[break-inside: avoid]] | الصف 5 والصف 11 |
| بيه | ولا صف |

Chrome بيقطع الصف العالي من نصه لو مكانش فيه مكان. مع [[avoid]] الصف كله بينزل الورقة اللي بعدها.

### لو غيّرت [[display]] بتاع الـ thead

لما خليت [[.items thead { display: block; }]] (اللي بيحصل في جدول الموبايل اللي بيتحول لكروت)، «الصنف» ظهرت في أول صفحة بس. فلو عندك CSS كده للموبايل، رجّعه في الطباعة: [[@media print { .items thead { display: table-header-group; } }]].

---

## ٥. الخلفيات: مقفولة من الأول

| | الخلفيات مقفولة (الافتراضي) |
|---|---|
| [[background: #e8eef8]] لوحده | اللون مش موجود في الـ PDF خالص |
| ومعاه [[print-color-adjust: exact]] | اللون موجود ([[.9098 .9333 .9725 rg]] في الـ content stream، ودي #e8eef8 بالأرقام من 0 لـ 1) |

المستخدم يقدر يفتح الخلفيات من «More settings › Background graphics» في نافذة الطباعة، بس متعتمدش على ده. حط [[exact]] على الحاجات اللي معناها في لونها بس (عنوان الجدول، وشارة «مدفوع» الخضرا)، مش على الصفحة كلها. والمواقع القديمة بتكتب معاه [[-webkit-print-color-adjust: exact]] للنسخ القديمة من المتصفحات.

---

## ٦. تجرّب من غير ما تطبع

- DevTools › Ctrl+Shift+P › اكتب «Rendering» › «Emulate CSS media type» › print: الصفحة بتتعرض بـ CSS الطباعة على الشاشة (من غير تقسيم صفحات).
- Ctrl+P › الوجهة «Save as PDF»: بيوريك التقسيم الحقيقي وعدد الورق.

---

## الخلاصة

- [[@media print { ... }]] للشكل على الورق، و [[@page { size; margin }]] للورقة نفسها.
- thead و tfoot بيتكرروا لوحدهم طول ما الـ [[display]] بتاعهم الافتراضي.
- [[break-inside: avoid]] على الصف أو الكارت عشان ميتقطعش.
- الخلفيات مبتتطبعش إلا بـ [[print-color-adjust: exact]].
- اطبع الروابط بـ [[attr(href)]]، وخبّي كل اللي ملوش لازمة على الورق.`,
          lines: [
            R`هيدر الموقع، وعليه class تاني [[no-print]] (اسم من عندنا) عشان يختفي من الورق بس ويفضل على الشاشة.`,
            R`الفاتورة نفسها جوه [[<main>]]: ده المحتوى اللي هيتطبع.`,
            R`عنوان الفاتورة، والرقم الإنجليزي جوه [[<bdi>]] عشان يتطبع بنفس ترتيب حروفه وسط الكلام العربي.`,
            R`جدول الأصناف بالـ class اللي الـ CSS هيستخدمه.`,
            R`صف العناوين جوه [[<thead>]]: ده اللي بيتكرر فوق كل ورقة لوحده.`,
            R`صفوف الأصناف (هنا [[...]] مكان الصفوف الحقيقية): كل صنف [[<tr>]].`,
            R`صف الإجمالي جوه [[<tfoot>]]: بيتكرر تحت كل ورقة، و [[colspan="2"]] بيخلي «الإجمالي» ياخد مكان عمودين.`,
            R`نهاية الجدول: الملاحظة اللي بعده برّه الجدول فبتتطبع مرة واحدة في آخر ورقة، مش مع كل ورقة زي الـ tfoot.`,
            R`ملاحظة الدفع وفيها لينك. على الورق اللينك مبيتضغطش، فالـ CSS هيكتب الرابط جنبه.`,
            R`نهاية الـ main: الفاتورة خلصت، والزرار اللي بعدها برّه المحتوى اللي بيتطبع.`,
            R`زرار بيفتح نافذة الطباعة: [[print()]] هي [[window.print()]]. وعليه [[no-print]] لأن الزرار ملوش معنى على الورق.`,
            R`الورقة: [[size: A4]] (في الـ PDF طلعت 595×842 نقطة) وهامش [[12mm]] من كل ناحية.`,
            R`رقم الصفحة في الهامش اللي تحت في النص: [[counter(page)]] الصفحة دي و [[counter(pages)]] العدد كله. اتجرّب في Chrome 156، والمتصفح اللي مش بيدعمه بيتجاهله.`,
            R`كل اللي جوه القوسين ده بيشتغل وقت الطباعة بس (أو Save as PDF أو محاكاة print في DevTools).`,
            R`أي عنصر عليه [[no-print]] بيختفي من الورق: الهيدر والزرار.`,
            R`من غير هامش زيادة (الـ [[@page]] عامل الهامش)، وخط [[11pt]] (وحدة الطباعة)، وكلام أسود على أبيض.`,
            R`الصف مبيتقطعش نصين بين ورقتين: لو مش هيكفي، بينزل كله في الورقة اللي بعدها.`,
            R`لون خلفية العناوين، و [[print-color-adjust: exact]] بيخليه يتطبع حتى لو «Background graphics» مقفولة (وهي مقفولة من الأول).`,
            R`بعد اللينك اكتب الرابط بين قوسين: [[attr(href)]] بيجيب قيمة الـ [[href]] نفسها.`,
            R`نهاية الـ [[@media print]].`
          ],
          sol: R`بـ ٦٠ صنف الـ preview بيقول ٣ ورقات A4 (في Chrome 156 بالخط ده؛ لو خطك أكبر ممكن تطلع ٤). كل ورقة فوقها صف العناوين (الصنف، الكمية، السعر) وتحتها صف «الإجمالي 1,250 ج»، وتحت خالص «صفحة 1 من 3» وهكذا. الهيدر «بُن الصباح» وزرار «اطبع الفاتورة» مش موجودين، والرابط [[https://example.com/pay]] مكتوب جنب «ادفع أونلاين» في آخر ورقة.

لما «Background graphics» مقفولة: خلفية العناوين اللبني لسه ظاهرة (بسبب [[print-color-adjust: exact]])، وخلفية الصفحة الرمادي اللي على الشاشة مش ظاهرة. ولما تمسح سطر [[print-color-adjust]]: العناوين بقت بيضا من غير لون. ولو فتحت Background graphics اللون بيرجع، بس ده قرار المستخدم مش قرارك.`,
          practice: [
            { lvl: 'تطبيق', t: R`**ابني:** إيصال حجز لـ «عيادة الشفاء» (اسم متخيل) بيتطبع على [[size: A5]]: اسم المريض، والميعاد، ورقم الحجز جوه [[<bdi>]]، وجدول صغير بالخدمات، وشارة «مدفوع» خضرا بـ [[print-color-adjust: exact]]، وزرار «اطبع» مبيظهرش على الورق.`, done: R`في Save as PDF الإيصال ورقة A5 واحدة، والشارة الخضرا ظاهرة والخلفيات مقفولة، والزرار مش موجود، والإيصال على الشاشة لسه شكله زي ما هو.`, sol: R`~~~live 420 420
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>إيصال حجز</title>
<style>
  body { font-family: system-ui; margin: 16px; color: #111; }
  .receipt { max-width: 420px; margin-inline: auto; }
  table { border-collapse: collapse; width: 100%; }
  th, td { padding: 6px; border-block-end: 1px solid #ccc; text-align: start; }
  .paid {
    display: inline-block;
    padding: 2px 12px;
    border-radius: 999px;
    background: #15803d;
    color: #fff;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  @page { size: A5; margin: 12mm; }
  @media print {
    .no-print { display: none; }
    body { margin: 0; }
  }
</style>
</head>
<body>
<main class="receipt">
  <h1>عيادة الشفاء</h1>
  <p>المريض: منى علي</p>
  <p>الميعاد: ١ مارس، ١٠:٣٠ صباحًا</p>
  <p>رقم الحجز: <bdi>BK-2026-17</bdi></p>
  <table>
    <caption>الخدمات</caption>
    <thead><tr><th scope="col">الخدمة</th><th scope="col">السعر</th></tr></thead>
    <tbody>
      <tr><td>كشف</td><td>300 ج</td></tr>
      <tr><td>أشعة</td><td>450 ج</td></tr>
    </tbody>
  </table>
  <p><span class="paid">مدفوع</span></p>
  <button type="button" class="no-print" onclick="window.print()">اطبع</button>
</main>
</body>
</html>
~~~

**السطور المهمة:**

- [[@page { size: A5; }]]: مقاس الورقة نفسها. وفي نافذة الطباعة Chrome بياخد المقاس ده، ومبيبقاش فيه اختيار تاني.
- المتصفحات مبتطبعش الخلفيات افتراضيًا عشان توفر الحبر. [[print-color-adjust: exact]] بتقول «اللون ده معلومة، اطبعه». والسطر اللي بـ [[-webkit-]] للمتصفحات الأقدم.
- [[.no-print]]: مش عايزين زرار على ورقة.
- [[bdi]]: عشان رقم الحجز الإنجليزي ميتلخبطش جوه السطر العربي.

**الغلطة الشائعة:** تعتقد إن الشارة الخضرا هتطلع لوحدها، فتطبع الكلام الأبيض على ورقة بيضا: كلمة «مدفوع» تختفي. جرّب Save as PDF والخلفيات مقفولة، زي أغلب الناس.

~~~text الناتج
Save as PDF والخلفيات مقفولة (printBackground: false):
عدد الورق = 1   المقاس = 420x595 نقطة (A5 = 420×595)
اللون الأخضر موجود في الـ PDF: true
من غير print-color-adjust: false

display بتاع الزرار في الطباعة: none   وعلى الشاشة: inline-block
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** مقالة في مدونة متخيلة بثيم غامق ([[background: #111; color: #eee]]) وفيها navbar و sidebar وزرار مشاركة. لما حد طبعها طلعت ٧ ورقات فيهم القايمة، والكلام باهت جدًا، واللينكات مش معروف رايحة فين.`, done: R`بعد [[@media print]]: الـ nav والـ aside والأزرار مخفيين، والكلام أسود على أبيض، وكل لينك جنبه الرابط بين قوسين، وعدد الورق قلّ (اكتب الرقم قبل وبعد).`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مقالة</title>
<style>
  body { background: #111; color: #eee; font-family: system-ui; margin: 0; }
  nav, aside { background: #222; padding: 16px; }
  main { padding: 16px; line-height: 1.8; font-size: 1.125rem; }
  a { color: #93c5fd; }

  @media print {
    nav, aside, .share { display: none; }
    body { background: #fff; color: #000; }
    main { padding: 0; font-size: 12pt; line-height: 1.5; }
    a { color: #000; }
    main a[href^="http"]::after { content: " (" attr(href) ")"; font-size: .85em; }
    h1, h2 { break-after: avoid; }
    p { orphans: 3; widows: 3; }
  }
</style>
</head>
<body>
<nav aria-label="الرئيسية"><a href="/">الرئيسية</a></nav>
<aside aria-label="مقالات تانية"><p>مقالات شبهها</p><p>الأكثر قراءة</p></aside>
<main id="m">
  <h1>إزاي تخزن القهوة</h1>
  <button class="share" type="button">شارك</button>
  <p>القهوة بتفقد ريحتها بسرعة، واقرا <a href="https://example.com/coffee">الدليل الكامل</a> لتفاصيل أكتر.</p>
</main>
<script>
  // بيكرر فقرة عشان المقالة تبقى طويلة زي مقالة حقيقية
  const main = document.querySelector('#m');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('p');
    p.textContent = 'خلي البن في علبة مقفولة بعيد عن الضوء والحرارة، واشتري كميات صغيرة، وماتطحنش غير اللي هتستخدمه. '.repeat(4);
    main.append(p);
  }
$__lt/script>
</body>
</html>
~~~

**القرارات:**

- [[display: none]] على القايمة والجانب والأزرار: لا ليهم معنى على ورق.
- أسود على أبيض: المتصفح بيشيل الخلفية الغامقة، بس لون الكلام [[#eee]] بيفضل، فبيطبع رمادي فاتح على ورقة بيضا. ده اللي كان «باهت».
- [[attr(href)]]: الورقة مفيهاش ضغط، فلازم الرابط نفسه يتكتب. و [[^="http"]] بيخليه للروابط الكاملة بس.
- [[break-after: avoid]]: العنوان ميفضلش لوحده في آخر ورقة.
- [[orphans]] و [[widows]]: أقل عدد سطور يفضل في أول أو آخر ورقة من الفقرة.

**الغلطة الشائعة:** تكتب ملف CSS منفصل للطباعة وتنساه لما التصميم يتغيّر. [[@media print]] في نفس الملف بيبقى قدامك.

~~~text الناتج
                 قبل           بعد
عدد الورق         6            4
لون الكلام        rgb(238, 238, 238)   rgb(0, 0, 0)
nav ظاهر          block            none

آخر اللينك في الطباعة: " (https://example.com/coffee)"
تباين الكلام على ورقة بيضا: قبل 1.16:1  بعد 21:1
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** جدول ١٢ صف كل صف فيه ملاحظة طويلة (٨ سطور). اعمله PDF مرة من غير [[tr { break-inside: avoid; }]] ومرة بيه، وفي كل مرة عدّ الصفوف اللي اتقطعت بين ورقتين.`, done: R`من غير avoid فيه صفوف اتقطعت (في Chrome 156 بالـ A4 وخط 14pt اتقطع صف واحد في صفحة الحل، والعدد بيتغيّر مع طول المحتوى)، وبيه صفر، وعدد الورق ممكن يزيد ورقة عشان الصف بينزل كله. وكتبت ليه ده أحسن في فاتورة.`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الملاحظات</title>
<style>
  @page { size: A4; margin: 15mm; }
  body { font: 14pt system-ui; margin: 0; }
  table { border-collapse: collapse; width: 100%; }
  th, td { border: 1px solid #999; padding: 6px; text-align: start; vertical-align: top; }
  tr { break-inside: avoid; }
</style>
</head>
<body>
<main>
<h1>تقرير الصيانة</h1>
<table>
  <thead><tr><th scope="col">رقم</th><th scope="col">الملاحظة</th></tr></thead>
  <tbody id="rows"></tbody>
</table>
</main>
<script>
  const rows = [];
  for (let i = 1; i <= 12; i++) {
    const lines = Array.from({ length: 8 }, (_, n) => 'R' + i + 'L' + (n + 1) + ' ملاحظة الزيارة');
    rows.push('<tr><td>' + i + '</td><td>' + lines.join('<br>') + '</td></tr>');
  }
  document.querySelector('#rows').innerHTML = rows.join('');
$__lt/script>
</body>
</html>
~~~

**السطر محل التجربة:** [[tr { break-inside: avoid; }]]. من غيره الصف بيتقسم عند أي سطر، فنص الملاحظة في ورقة ونصها في التانية. وبيه، لو الصف مش هيكفي في الورقة، بينزل كله للي بعدها.

**إزاي عدّينا:** كل سطر جواه علامة زي [[R3L1]] لأول سطر و [[R3L8]] لآخر سطر. قرينا نص كل ورقة في الـ PDF: الصف مقطوع لو علامته الأولى في ورقة والأخيرة في ورقة تانية. ولو عايز تعد بعينك، افتح الـ PDF ودوّر على الصف اللي نصه في آخر الورقة.

**ليه ده أحسن في فاتورة:** بند مقسوم بين ورقتين بيخلي الاسم في ورقة والسعر في ورقة، والقارئ يغلط في الجمع، وورقة زيادة أرخص من غلطة.

**الغلطة الشائعة:** تحط [[break-inside: avoid]] على [[table]] كلها. لو الجدول أطول من ورقة، المتصفح مش هيقدر، وممكن يبدأ الجدول في ورقة جديدة ويسيب اللي قبلها فاضية.

~~~text الناتج
Chrome، A4، خط 14pt، ١٢ صف كل صف ٨ سطور:

                   عدد الورق     صفوف مقطوعة
من غير avoid       3             1  (الصفوف 9)
بـ avoid           3             0
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** جدول الطلبات اتحوّل لكروت على الموبايل بـ [[.items thead { display: block; }]] (أو none) برّه أي media query. لما الجدول الطويل يتطبع، العناوين هتتكرر فوق كل ورقة؟`, done: R`لأ: في التجربة كلمة العنوان ظهرت في أول ورقة بس، لأن التكرار جاي من [[display: table-header-group]] الافتراضي. الحل [[@media print { .items thead { display: table-header-group; } }]] أو تحط CSS الكروت جوه media query للشاشات الصغيرة بس.`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الطلبات</title>
<style>
  /* الغلط: برّه أي media query */
  .items thead { display: block; }
  table { width: 100%; border-collapse: collapse; }
  td, th { border: 1px solid #999; padding: 40px 8px; }
</style>
</head>
<body>
<main>
<h1>الطلبات</h1>
<table class="items">
  <thead><tr><th scope="col">HEADWORD</th><th scope="col">الإجمالي</th></tr></thead>
  <tbody id="rows"></tbody>
</table>
</main>
<script>
  let html = '';
  for (let i = 1; i <= 40; i++) html += '<tr><td>' + i + '</td><td>100 ج</td></tr>';
  document.querySelector('#rows').innerHTML = html;
$__lt/script>
</body>
</html>
~~~

**التوقّع الصح:** لأ، هتظهر في أول ورقة بس.

**ليه:** [[thead]] افتراضيًا [[display: table-header-group]]، والقيمة دي هي اللي بتقول للمتصفح «كرر الصف ده فوق كل ورقة». أول ما كتبت [[display: block]] أو [[none]]، الميزة دي راحت. و [[display: none]] أسوأ: مفيش عنوان خالص.

**التصليح الأحسن:** خلي CSS الكروت للشاشات الصغيرة بس، فالطباعة متتأثرش:

~~~css
@media screen and (max-width: 40rem) {
  .items thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
}
~~~

ولو الكود مش في إيدك، رجّعها في الطباعة:

~~~css
@media print {
  .items thead { display: table-header-group; }
}
~~~

و [[@media screen]] مهمة: [[max-width]] لوحدها ممكن تتطبق على عرض ورقة A4 لو كان أقل من الرقم.

**الغلطة الشائعة:** تعالج الموبايل وتنسى الطباعة، والمشكلة مبتبانش غير لما عميل يطبع فاتورة طويلة.

~~~text الناتج
                                   عدد الورق     الورق اللي فيه العنوان
thead { display: block } (الغلط)    4             1
بعد @media print                    5             5
~~~` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من MDN اعرف [[@page :first]] و [[break-before: page]] و [[orphans]] و [[widows]]، واعمل تقرير بيتطبع: صفحة غلاف من غير رقم صفحة، وكل قسم يبدأ في ورقة جديدة، ومفيش سطر لوحده في آخر ورقة أو أولها.`, done: R`الغلاف ورقة لوحده ومفيش عليه «صفحة 1» (حطيت [[@page :first { @bottom-center { content: none; } }]])، وكل h2 بيبدأ ورقة جديدة، وفهمت إن orphans و widows بيشتغلوا على السطور جوه الفقرة الواحدة.`, sol: R`~~~live 480 480
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>تقرير المبيعات</title>
<style>
  @page {
    size: A4;
    margin: 20mm;
    @bottom-center { content: "Page " counter(page); }
  }
  @page :first {
    @bottom-center { content: none; }
  }
  body { font: 12pt/1.6 system-ui; margin: 0; }
  .cover { text-align: center; padding-block-start: 30vh; }
  h2 { break-before: page; }
  p { orphans: 3; widows: 3; }
</style>
</head>
<body>
<main>
  <section class="cover">
    <h1>تقرير المبيعات</h1>
    <p>الربع الأول</p>
  </section>
  <section><h2>الملخص</h2><p>Section-one المبيعات زادت في كل الفروع.</p></section>
  <section><h2>الفروع</h2><p>Section-two الفرع الشمالي الأعلى.</p></section>
  <section><h2>التوصيات</h2><p>Section-three زوّدوا المخزون.</p></section>
</main>
</body>
</html>
~~~

**اللي طلع من الوثائق:**

- [[@page :first]]: قواعد لأول ورقة بس. فالغلاف مفيهوش رقم، و [[content: none]] بتلغي اللي اتكتب في [[@page]] العام.
- [[@bottom-center]]: مكان في هامش الورقة (margin box)، و [[counter(page)]] رقم الورقة.
- [[break-before: page]]: ابدأ ورقة جديدة قبل العنصر ده.
- [[orphans]]: أقل عدد سطور يفضل في **آخر** الورقة لو الفقرة هتتقسم. و [[widows]]: أقل عدد ينزل في **أول** الورقة الجاية. الاتنين بيشتغلوا جوه الفقرة الواحدة، مش بين فقرتين.

استخدمنا كلمة [[Page]] بالإنجليزي عشان القراءة الآلية للـ PDF تعدّها بسهولة. في تقرير عربي اكتب [[content: "صفحة " counter(page)]].

**الغلطة الشائعة:** تحط [[break-before: page]] على [[section]] الأول كمان، فتبقى فيه ورقة فاضية بعد الغلاف. هنا العنوان بس هو اللي بيكسر، والغلاف مفيهوش h2.

~~~text الناتج
عدد الورق = 4

ورقة 1: الغلاف   رقم الصفحة: مفيش
ورقة 2: Section-one   رقم الصفحة: Page 2
ورقة 3: Section-two   رقم الصفحة: Page 3
ورقة 4: Section-three   رقم الصفحة: Page 4
axe: 0 violations
~~~` },
          ]
        }
      ]
    }
]);
