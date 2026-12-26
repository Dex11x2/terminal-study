// كل درس هنا في مكان واحد:
//   cmd      اسم الأمر (ولازم يبقى فريد جوه التاب، لأن التقدم محفوظ بيه)
//   title    العنوان القصير، ودا اللي بيظهر كسؤال في «اختبرني»
//   desc     الشرح. الفقرات مفصولة بسطر فاضي، و [[كلام]] بيتعرض كـ code
//   example  المثال. كل سطر أمر، والسطور اللي بتبدأ بـ # تعليق
//   try      التجربة اللي تعملها بإيدك
//   flag     اختياري: "danger" أو "script" (من غير prompt) أو "keys" أو "term" أو "console"
//   mac      اختياري (bash بس): ["both"|"diff"|"linux", ملاحظة الماك]
//   deep     اختياري: why / how / when / mistakes
//   teach    اختياري: «الشرح خطوة بخطوة»: markdown صغير (## و ### و ~~~lang عنوان ... ~~~ و جداول | و - و 1. و > و ---). القواعد في README
//   lines    اختياري: شرح لكل سطر في المثال بالترتيب، من غير السطور الفاضية والتعليقات
//   sol      اختياري: حل التجربة والناتج المتوقع (بيظهر مقفول تحت «جرّب»)
//   solCode  اختياري: كود الحل، بيتعرض كـ مثال تحت الـ sol
//   check    اختياري: تمرين بيتصحح لوحده في الصفحة
//            JS:  { lang: "js", starter, tests: R`test("..", () => expect(x).toBe(y))`, solution }
//            SQL: { lang: "sql", setup: R`CREATE TABLE ...; INSERT ...`, starter, expect: [[...صفوف]] أو expectSql: R`استعلام مرجعي`, solution, ordered }
//            solution حل مرجعي مش بيظهر، و npm run check بيتأكد إنه بيعدّي الاختبارات. المتاح في tests: test و expect(x).toBe/toEqual/toThrow/toBeTruthy/toBeFalsy
// ولو محتاج تكتب ${ جوه R`...` اكتبها $__{ والصفحة بترجّعها.

TAB("css", {
  label: "HTML و CSS",
  prompt: "$ ",
  lab: R`npm create vite@latest ui-lab -- --template react
cd ui-lab && npm i
npm run dev`,
  labText: "اعمل مشروع Vite تجربة، وافتح DevTools (تاب المتصفح) جنبه عشان تشوف أي CSS بيتطبق فين.",
  levels: {"1":["الأساس","HTML سليم، و box model، و flex و grid، و responsive"],"2":["Tailwind والمكونات","Tailwind، و cn و cva، و shadcn و Radix، والـ dark mode، و RTL"],"3":["الاحتراف","accessibility، والحركة، والأداء، و SEO في الـ HTML، وأسئلة الانترفيو"]},
  categories: [
    {
      t: "HTML: هيكل الصفحة ومعناها",
      pre: [

      ],
      projects: [
        { lvl: 'صغير', dir: "zaytouna-menu", site: 1, pic: "zaytouna-menu", t: R`كارت منيو لمطعم متخيل`, what: R`«مطعم الزيتونة» (اسم متخيل) عايز المنيو بتاعه يتفتح من الموبايل. المصمم رسم منيو مطبوع مفتوح على صفحتين وسلّمك الـ CSS والرسومات، وانت هتكتب الـ HTML.
• الهيكل كامل: [[<!doctype html>]]، و [[lang="ar" dir="rtl"]]، و charset، و viewport، و title. وبعد الـ title سطر التصميم: [[<link rel="stylesheet" href="css/site.css">]].
• [[header]] هو غلاف المنيو: صورة [[branch.svg]] بـ [[alt]] بيوصفها، و [[h1]] باسم المطعم، وفقرة بالمواعيد، وفقرة فيها رقم الطلب في لينك [[tel:]].
• [[main]] هو اللي جوه: [[section]] للفطار، و section لطبق النهارده (صورة [[mahshi.svg]] الأول وبعدها العنوان)، و section للغدا. كل واحد فيه [[h2]]، وكل صنف فقرة والسعر جواها في [[span]].
• وفي آخر الـ main [[form]] فيه خانة واحدة وزرار «اطلب» بيودّي على [[ordered.html]]: صفحة صغيرة بنفس الغلاف بتقول إن الطلب وصل.
من دروس «مقدمة HTML» و «<!doctype html>» و «a و button» و «form و label».`, tree: R`zaytouna-menu/ | فولدر المشروع: كل حاجة تخصّ الموقع جواه | تنقله أو ترفعه كله مرة واحدة، والصفحات تفضل لاقية صورها
  index.html | المنيو | الاسم ده بالذات لأن السيرفر بيفتحه لوحده لما حد يكتب عنوان المطعم من غير اسم صفحة
  ordered.html | «طلبك وصل المطبخ» | جنب المنيو، فالفورم بينادي عليها باسمها بس
  css/ | ملفات الشكل | المصمم بيعدّل هنا، وانت بتعدّل في الصفحات. محدش بيلخبط شغل التاني
    site.css | التصميم، جاهز من المصمم
  images/ | الصور | الصفحات تفضل باينة قدامك أول ما تفتح الفولدر
    branch.svg | غصن الزيتون، على الغلاف
    mahshi.svg | طبق النهارده | لما الطبق يتغيّر بكرة هتبدّل الملف ده وسطره في المنيو بس
    tiles.svg | بلاط الأرضية | مش هتكتبه في الـ HTML: التصميم هو اللي بينادي عليه، لأنه زينة مش محتوى`, done: R`[[document.compatMode]] في الـ Console بيرجّع [[CSS1Compat]]، و [[document.characterSet]] بيرجّع [[UTF-8]]. والصفحتين شبه الشكل النهائي على الكمبيوتر وعلى عرض 360. والـ validator على validator.w3.org/nu مبيطلّعش ولا error. ولو كتبت اسم ملف الصورة غلط الـ [[alt]] بيظهر مكانها. وزرار «اطلب» والخانة فاضية بيوقّفك برسالة، ولما تملاها بيفتح [[ordered.html]].`, ready: R`الزرار بينزّل فولدر [[zaytouna-menu]] وفيه [[css]] و [[images]]. فكّه في مكان شغلك، واعمل جواه [[index.html]] و [[ordered.html]] بإيدك. مش محتاج تفهم الـ CSS دلوقتي: كل قاعدة فيه بتمسك tag، فلو الـ tag في مكانه الصح بيتلبس لوحده.

~~~css css/site.css
/* تصميم مطعم الزيتونة: منيو مطبوع مفتوح على بلاط المطعم. كل قاعدة بتمسك tag، مش class. */
:root { --olive: #39451c; --leaf: #5d7030; --paper: #fdfbf1; --ink: #2d2f22; --brick: #9c3f22; --line: #b9b48f }
* { box-sizing: border-box }
html { min-height: 100%; background: #e9e2cb url("../images/tiles.svg") }
body { display: grid; grid-template-columns: 5fr 7fr; max-width: 1080px; margin: 48px auto; background: var(--paper); color: var(--ink); font: 18px/1.7 "Segoe UI", Tahoma, sans-serif; box-shadow: 0 24px 50px #39451c55 }
img { display: block; max-width: 100%; height: auto }
h1, h2, p { margin: 0 }
a { color: var(--brick); font-weight: 700 }
a[href^="tel:"] { white-space: nowrap }
:focus-visible { outline: 3px solid var(--brick); outline-offset: 3px }

/* غلاف المنيو */
header { display: flex; flex-direction: column; justify-content: center; gap: 18px; padding: 56px 40px; background: var(--olive); color: #eef0d8; text-align: center }
header img { width: 100%; margin-bottom: 14px }
h1 { font: 700 clamp(46px, 5.4vw, 66px)/1.15 "Times New Roman", "Noto Naskh Arabic", serif; color: #fff }
header p { font-size: 19px }
header a { color: #dfe89b }
header p:last-child { align-self: center; margin-top: 10px; padding: 14px 26px; border: 1px solid #8a9a55; border-width: 1px 0 }

/* جوه المنيو */
main { display: grid; align-content: center; gap: 30px; margin: 14px; padding: 36px; border: 1px solid var(--line); outline: 3px double var(--line); outline-offset: -8px }
h2 { display: flex; align-items: center; gap: 14px; margin-bottom: 8px; color: var(--leaf); font: 700 31px/1.4 "Times New Roman", "Noto Naskh Arabic", serif }
h2::after { content: ""; flex: 1; height: 7px; border: solid var(--line); border-width: 1px 0 }

/* صنف: اسمه، ونقط، وسعره (الـ span) */
section p { display: flex; align-items: baseline; padding: 4px 0 }
section span { display: flex; flex: 1; align-items: baseline; font-weight: 700; color: var(--brick) }
section span::before { content: ""; flex: 1; margin: 0 10px; border-bottom: 2px dotted var(--line) }

/* section فيه صورة = طبق اليوم */
section:has(img) { display: grid; grid-template-columns: minmax(0, 200px) minmax(170px, 1fr); gap: 0 22px; align-items: center; padding: 16px; background: #f0f0da }
section:has(img) img { grid-row: 1 / span 2 }
section:has(img) h2 { align-self: end; margin: 0 }
section:has(img) p { align-self: start }
section:has(img) h2::after { content: none }

/* الطلب */
form { display: flex; flex-wrap: wrap; align-items: end; gap: 12px; padding-top: 24px; border-top: 1px solid var(--line) }
form p { flex: 1 1 260px }
label { display: block; margin-bottom: 4px; font-weight: 700 }
input { width: 100%; padding: 11px 14px; border: 1px solid #7e805f; border-radius: 0; background: #fff; color: inherit; font: inherit }
button { padding: 12px 34px; border: 0; background: var(--brick); color: #fff; font: inherit; font-weight: 700; cursor: pointer }
button:hover { background: #7f3019 }

@media (max-width: 760px) {
  body { grid-template-columns: 1fr; margin: 16px 12px }
  header { padding: 32px 22px }
  header img { width: 260px; margin: 0 auto }
  main { margin: 10px 6px; padding: 26px 18px }
  section:has(img) { grid-template-columns: 1fr; gap: 10px }
  section:has(img) img { grid-row: auto; width: 100% }
}
~~~

~~~svg images/branch.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 390" width="520" height="390">
  <g transform="translate(0 34)"><path d="M470 40C380 70 210 120 60 300" fill="none" stroke="#8a7a4a" stroke-width="8" stroke-linecap="round"/>
  <g transform="translate(440 50) rotate(-70) scale(1.05)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#b7c777"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(392 68) rotate(-96) scale(1.05)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#93a953"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(336 92) rotate(-88) scale(1.05)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#b7c777"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(282 120) rotate(-104) scale(1.05)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#93a953"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(230 152) rotate(-96) scale(1.05)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#b7c777"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(182 188) rotate(-112) scale(1.05)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#93a953"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(136 228) rotate(-104) scale(1.05)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#b7c777"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(420 58) rotate(78) scale(1)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#a7ba62"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(366 78) rotate(98) scale(1)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#7f9644"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(300 110) rotate(84) scale(1)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#a7ba62"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(246 142) rotate(104) scale(1)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#7f9644"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(150 214) rotate(92) scale(1)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#a7ba62"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(104 256) rotate(100) scale(1)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#7f9644"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <g transform="translate(60 300) rotate(142) scale(0.95)"><path d="M0 0C16-16 50-18 74 0C50 18 16 16 0 0Z" fill="#b7c777"/><path d="M4 0H66" stroke="#5d7030" stroke-width="2"/></g>
  <path d="M330 98v52M268 130l14 62M200 176l4 56" stroke="#8a7a4a" stroke-width="4"/>
  <g transform="translate(330 172) rotate(4)"><ellipse rx="19" ry="26" fill="#a9bb4f"/><ellipse cx="-6" cy="-9" rx="4" ry="8" fill="#dde6a0"/></g><g transform="translate(288 214) rotate(-8)"><ellipse rx="19" ry="26" fill="#8fa53c"/><ellipse cx="-6" cy="-9" rx="4" ry="8" fill="#dde6a0"/></g><g transform="translate(206 256) rotate(6)"><ellipse rx="19" ry="26" fill="#5a4a63"/><ellipse cx="-6" cy="-9" rx="4" ry="8" fill="#dde6a0"/></g></g>
</svg>
~~~

~~~svg images/mahshi.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 240" width="440" height="240">
  <rect width="440" height="240" fill="#dfe5c0"/>
  <ellipse cx="220" cy="140" rx="176" ry="78" fill="#fffdf5"/><ellipse cx="220" cy="140" rx="176" ry="78" fill="none" stroke="#5d7030" stroke-width="5"/><ellipse cx="220" cy="136" rx="138" ry="56" fill="#eef0d8"/>
  <g transform="translate(130 132) rotate(-8)"><rect x="-6" y="-12" width="64" height="25" rx="12" fill="#6f8538"/><path d="M8-11l8 23M28-12l8 24" stroke="#8fa53c" stroke-width="3"/></g>
  <g transform="translate(178 142) rotate(4)"><rect x="-6" y="-12" width="64" height="25" rx="12" fill="#5d7030"/><path d="M8-11l8 23M28-12l8 24" stroke="#8fa53c" stroke-width="3"/></g>
  <g transform="translate(228 144) rotate(-3)"><rect x="-6" y="-12" width="64" height="25" rx="12" fill="#6f8538"/><path d="M8-11l8 23M28-12l8 24" stroke="#8fa53c" stroke-width="3"/></g>
  <g transform="translate(278 138) rotate(6)"><rect x="-6" y="-12" width="64" height="25" rx="12" fill="#5d7030"/><path d="M8-11l8 23M28-12l8 24" stroke="#8fa53c" stroke-width="3"/></g>
  <g transform="translate(154 110) rotate(5)"><rect x="-6" y="-12" width="64" height="25" rx="12" fill="#6f8538"/><path d="M8-11l8 23M28-12l8 24" stroke="#8fa53c" stroke-width="3"/></g>
  <g transform="translate(204 114) rotate(-6)"><rect x="-6" y="-12" width="64" height="25" rx="12" fill="#5d7030"/><path d="M8-11l8 23M28-12l8 24" stroke="#8fa53c" stroke-width="3"/></g>
  <g transform="translate(254 112) rotate(4)"><rect x="-6" y="-12" width="64" height="25" rx="12" fill="#6f8538"/><path d="M8-11l8 23M28-12l8 24" stroke="#8fa53c" stroke-width="3"/></g>
  <g transform="translate(182 86) rotate(-3)"><rect x="-6" y="-12" width="64" height="25" rx="12" fill="#5d7030"/><path d="M8-11l8 23M28-12l8 24" stroke="#8fa53c" stroke-width="3"/></g>
  <g transform="translate(232 86) rotate(5)"><rect x="-6" y="-12" width="64" height="25" rx="12" fill="#6f8538"/><path d="M8-11l8 23M28-12l8 24" stroke="#8fa53c" stroke-width="3"/></g>
  <circle cx="330" cy="118" r="26" fill="#f1cf4f"/><circle cx="330" cy="118" r="20" fill="#fbe88f"/><path d="M330 99v38M311 118h38M317 105l26 26M343 105l-26 26" stroke="#f1cf4f" stroke-width="3"/>
  <path d="M112 162c-20-8-26-24-18-40 16 6 24 22 18 40z" fill="#93a953"/>
</svg>
~~~

~~~svg images/tiles.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <rect width="120" height="120" fill="#e9e2cb"/>
  <path d="M0 0h34A34 34 0 0 1 0 34zM120 0v34A34 34 0 0 1 86 0zM120 120H86a34 34 0 0 1 34-34zM0 120V86a34 34 0 0 1 34 34z" fill="#7d8f45"/>
  <path d="M0 0h20A20 20 0 0 1 0 20zM120 0v20A20 20 0 0 1 100 0zM120 120h-20a20 20 0 0 1 20-20zM0 120v-20a20 20 0 0 1 20 20z" fill="#e9e2cb"/>
  <path d="M60 18C72 40 80 48 102 60C80 72 72 80 60 102C48 80 40 72 18 60C40 48 48 40 60 18Z" fill="#c9bd93"/>
  <path d="M60 36C66 50 70 54 84 60C70 66 66 70 60 84C54 70 50 66 36 60C50 54 54 50 60 36Z" fill="#7d8f45"/>
  <circle cx="60" cy="60" r="6" fill="#e9e2cb"/>
</svg>
~~~`, sol: R`## المنيو

~~~live 720 760 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>المنيو | مطعم الزيتونة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <img src="images/branch.svg" alt="غصن زيتون عليه تلات زيتونات" width="520" height="390">
    <h1>مطعم الزيتونة</h1>
    <p>أكل بيتي كل يوم، من ٨ الصبح لـ ١٢ بالليل</p>
    <p>للطلب كلّمنا على <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
  </header>
  <main>
    <section>
      <h2>الفطار</h2>
      <p>فول بزيت الزيتون <span>٢٥ جنيه</span></p>
      <p>طعمية بالسمسم <span>٢٠ جنيه</span></p>
      <p>جبنة قديمة بالطماطم <span>٣٠ جنيه</span></p>
    </section>
    <section>
      <img src="images/mahshi.svg" alt="طبق ورق عنب محشي وجنبه نص ليمونة" width="440" height="240">
      <h2>طبق النهارده</h2>
      <p>ورق عنب بالليمون <span>٩٠ جنيه</span></p>
    </section>
    <section>
      <h2>الغدا</h2>
      <p>ملوخية بالفراخ <span>١٢٠ جنيه</span></p>
      <p>كوسة محشية <span>٧٥ جنيه</span></p>
      <p>صينية بطاطس بالفرن <span>٨٥ جنيه</span></p>
    </section>
    <form action="ordered.html">
      <p>
        <label for="dish">نفسك في إيه؟</label>
        <input id="dish" name="dish" required>
      </p>
      <button>اطلب</button>
    </form>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** منيو مفتوح على بلاط أخضر. الغلاف الغامق على اليمين فيه الغصن واسم المطعم، والصفحة التانية فيها الأصناف: كل صنف وبعده نقط لحد السعر. وعلى الموبايل الغلاف بيبقى فوق والأصناف تحته.

**ليه كل سطر:**

- [[<!doctype html>]] أول سطر: من غيره المتصفح بيشتغل في «quirks mode» (طريقة قديمة لصفحات التسعينات)، و [[document.compatMode]] بيبقى [[BackCompat]] بدل [[CSS1Compat]].
- [[lang="ar"]] بيقول لقارئ الشاشة يقرا بصوت عربي، و [[dir="rtl"]] بيقلب اتجاه الصفحة كلها.
- [[<meta charset="utf-8">]] في أول الـ head: من غيره ممكن العربي يطلع رموز غريبة.
- [[<meta name="viewport">]] عشان الموبايل يعرض الصفحة بعرضه الحقيقي بدل ما يصغّر صفحة عرضها 980px.
- [[<link rel="stylesheet" href="css/site.css">]]: سطر واحد بيوصّل الصفحة بملف التصميم. المسار من مكان الصفحة: ادخل [[css]] وخد [[site.css]].
- [[<header>]] و [[<main>]]: الغلاف مقدمة، والأصناف هي اللي الناس جاية لها. وقارئ الشاشة بينط على الـ main على طول.
- [[width="520" height="390"]] على الصورة: المتصفح بيحجز مكانها قبل ما تحمّل، فالكلام اللي تحتها مبيتنططش.
- [[<span>]] حوالين السعر: ملوش معنى لوحده، شغلته إنه يفصل السعر عن اسم الصنف، فالتصميم يعرف يزقّه لآخر السطر ويرسم النقط بينهم.
- [[href="tel:+200000000000"]]: على الموبايل بيفتح الاتصال. الرقم في الـ href بالصيغة الدولية من غير مسافات، والمكتوب للناس بمسافات عشان يتقري. و [[dir="ltr"]] عشان علامة الـ + تفضل في الأول.
- [[<button>]] جوه الـ [[<form>]] نوعه submit لوحده: بيفحص الخانة وبيودّي على الـ [[action]]. لو الزرار برّه أي فورم بنكتب [[type="button"]]، زي مشروع صفحة 404 اللي بعد ده.

## صفحة «وصل المطبخ»

~~~html ordered.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>طلبك وصل المطبخ | مطعم الزيتونة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <img src="images/branch.svg" alt="غصن زيتون عليه تلات زيتونات" width="520" height="390">
    <h1>مطعم الزيتونة</h1>
    <p>للطلب كلّمنا على <a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
  </header>
  <main>
    <h2>طلبك وصل المطبخ</h2>
    <p>بيجهز في حوالي نص ساعة. لو عايز تغيّر حاجة، كلّمنا قبل ما يخرج.</p>
    <p><a href="index.html">ارجع للمنيو</a></p>
  </main>
</body>
</html>
~~~

نفس الـ head والـ header، واللي اتغيّر الـ [[title]] واللي جوه الـ main. انسخ الملف الأول وامسح منه أسرع وأضمن من إنك تكتبه تاني.

## جرّب بإيدك

1. **الـ alt:** غيّر [[src="images/branch.svg"]] لـ [[src="images/branchh.svg"]] واعمل Refresh: مكان الغصن هيظهر الكلام اللي في الـ [[alt]]. وده نفس اللي قارئ الشاشة بيقوله للي مش شايف الصورة.
2. **الـ header:** بدّله بـ [[<div>]] واعمل Refresh: الغلاف الغامق بيضيع والاسم بيبقى أبيض على ورق فاتح. التصميم بيدوّر على [[header]]، والـ div مبيقولش أي حاجة عن نفسه.
3. **الـ span:** شيله من صنف واحد: السعر بيلزق في اسم الصنف والنقط بتختفي من السطر ده بس.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| صفحة بيضا من غير تصميم | الـ [[href]] بتاع الـ link غلط، أو الصفحة مش جنب فولدر [[css]] | Console بيقول الملف اللي مش لاقيه. قارنه بشجرة المشروع |
| الاسم والصورة نازلين فوق البلاط من غير غلاف | مكتوبين في الـ body برّه الـ [[header]] | حطهم جوه الـ header |
| صورة طبق النهارده لوحدها في صندوق، وكلامها تحتها من غير خلفية | الصورة في section والكلام في section تانية | الصورة، وبعدها [[h2]]، وبعدها الفقرة، في نفس الـ section |

~~~text الناتج (Chrome 159، Console و Accessibility)
document.compatMode       "CSS1Compat"
document.characterSet     "UTF-8"
عناوين index.html          h1 مطعم الزيتونة  ›  h2 الفطار ، h2 طبق النهارده ، h2 الغدا
landmarks                 banner (الـ header) و main ، في الصفحتين
branch.svg موجود           naturalWidth = 520
branchh.svg (اسم غلط)       naturalWidth = 0 ، ومكانها اتكتب: غصن زيتون عليه تلات زيتونات
الطلب بعد «اطلب»            ordered.html?dish=%D9%81%D9%88%D9%84
عرض 360                   scrollWidth = 360 في الصفحتين
الـ validator               مفيش رسايل        axe: 0 violations
~~~

الـ [[%D9%81%D9%88%D9%84]] دي كلمة «فول»: الحروف العربي بتتبعت في العنوان بالشكل ده، والمتصفح بيرجّعها عربي في شريط العنوان.` },
        { lvl: 'صغير', dir: "coffee-404", site: 1, pic: "coffee-404", t: R`صفحة 404 لمتجر قهوة`, what: R`«قهوة المحطة» (اسم متخيل) متجر على رصيف القطر، وموقعهم فيه رئيسية ومنيو شغالين. الناقص: الصفحة اللي بتظهر لما حد يفتح رابط مش موجود. المصمم رسمها لوحة مواعيد قطارات متعلّقة على الحيطة.
• الملف الجديد اسمه [[404.html]]، وفيه نفس الـ [[head]] ونفس الـ [[header]] بتوع الصفحتين اللي عندك.
• [[main]] وجواه [[section]] (دي اللوحة): [[h1]] «الصفحة دي مش موجودة»، وفقرة فيها كود الطلب بالإنجليزي جوه [[<bdi>]].
• وبعد اللوحة [[nav]] عليه [[aria-label]]، وفيه لينك للرئيسية، ولينك للمنيو، وزرار [[type="button"]] «ارجع لورا» بيعمل [[history.back()]].
• وآخر حاجة في الـ main صورة الرصيف [[platform.svg]] بوصفها.
من دروس «lang و dir» و «a و button».`, tree: R`coffee-404/ | فولدر الموقع
  index.html | الرئيسية، جاهزة
  menu.html | المنيو، جاهزة
  404.html | صفحتك: اللي بتظهر لما الرابط يبقى غلط | الاسم متفق عليه: استضافات زي GitHub Pages بتدوّر على الملف ده بالاسم وفي أول فولدر، وبتعرضه لوحدها لأي رابط مش موجود
  css/ | ملفات الشكل
    site.css | التصميم، والتلات صفحات بتشاور عليه
  images/ | الصور
    logo.svg | اللوجو، في هيدر كل صفحة
    platform.svg | رصيف المحطة، في آخر كل صفحة | صورة واحدة بتتكرر في تلات صفحات، والمتصفح بينزّلها مرة واحدة
    wall.svg | بلاط الحيطة، التصميم بينادي عليه`, done: R`بالكيبورد بس (Tab و Enter) توصل للّينكين والزرار وتشغّلهم. والكود الإنجليزي بيتعرض بنفس ترتيب الحروف اللي كتبتها. وتاب Accessibility بيقول إن الزرار role [[button]] واللينكات role [[link]]. ومن الرئيسية لو دست «تابع الطلب» توصل لصفحتك، و «ارجع لورا» بيرجّعك. وعلى عرض 360 مفيش scroll أفقي.`, ready: R`الزرار بينزّل فولدر [[coffee-404]] وفيه الموقع زي ما هو النهارده: صفحتين شغالين وتصميم ورسومات. الناقص [[404.html]] بس، فالأمر اللي هتكتبه [[ni 404.html]] (أو [[touch 404.html]]). ولو كتبت [[ni index.html]] هيرد إن الملف موجود، وده صح: متمسحوش. اقرا [[index.html]] الأول، لأن صفحتك نفس هيكلها.

~~~css css/site.css
/* تصميم «قهوة المحطة»: لوحة مواعيد القطارات معلّقة على حيطة الرصيف. القواعد بتمسك tags، مش classes. */
:root { --wine: #6d1f2a; --board: #171512; --amber: #ffbf3f; --chalk: #f4ecd9; --slot: #2b2722 }
* { box-sizing: border-box }
html { background: var(--wine) }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: #f1e8d3 url("../images/wall.svg"); color: var(--board); font: 18px/1.7 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, p { margin: 0 }
:focus-visible { outline: 3px solid var(--wine); outline-offset: 4px }

/* سقف الرصيف: اسم القهوة */
header { padding: 12px max(20px, calc(50% - 480px)); background: var(--wine); border-bottom: 8px solid #4d141d }
header a { display: inline-flex; align-items: center; gap: 14px; color: #fff; font-size: 22px; font-weight: 700; text-decoration: none }
header img { width: 44px }
header :focus-visible { outline-color: var(--amber) }

main { display: flex; flex: 1; flex-direction: column; align-items: center }

/* اللوحة: section معلّقة بعمودين من السقف */
section { position: relative; width: min(960px, 100% - 32px); margin-top: 56px; padding: 26px 34px 30px; background: var(--board); border: 10px solid #3a332b; border-radius: 6px; box-shadow: 0 18px 30px #3a332b66; color: var(--chalk) }
section::before { content: ""; position: absolute; inset: -66px 12% auto; height: 56px; border: solid #3a332b; border-width: 0 10px }
h1 { color: var(--amber); font: 700 clamp(34px, 6.4vw, 68px)/1.35 "Courier New", Tahoma, monospace; letter-spacing: 0 }
section p { font-size: 20px }

/* صف في اللوحة: كلام، والـ span في آخره */
section p:has(span) { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 10px 14px; background: var(--slot); border-top: 1px solid #000; border-bottom: 1px solid #4a433a }
section p:has(span):nth-child(odd) { background: #211e1a }
span { color: var(--amber); font-weight: 700; white-space: nowrap }
bdi { padding: 2px 8px; background: #000; border-radius: 4px; color: var(--amber); font-family: Consolas, "Courier New", monospace; white-space: nowrap }

/* التذاكر: اللينكات والزرار */
nav { display: flex; flex-wrap: wrap; justify-content: center; gap: 16px; margin: 38px 16px }
nav a, button { padding: 13px 34px; border: 0; background: radial-gradient(circle at 0 50%, #0000 9px, #fffdf6 10px) right / 51% 100% no-repeat, radial-gradient(circle at 100% 50%, #0000 9px, #fffdf6 10px) left / 51% 100% no-repeat; color: var(--wine); font: inherit; font-weight: 700; text-decoration: none; cursor: pointer; filter: drop-shadow(0 2px 3px #3a332b77) }
nav a { background: radial-gradient(circle at 100% 50%, #0000 9px, #fffdf6 10px) right / 51% 100% no-repeat, radial-gradient(circle at 0 50%, #0000 9px, #fffdf6 10px) left / 51% 100% no-repeat }
button { background: radial-gradient(circle at 100% 50%, #0000 9px, var(--wine) 10px) right / 51% 100% no-repeat, radial-gradient(circle at 0 50%, #0000 9px, var(--wine) 10px) left / 51% 100% no-repeat; color: #fff }
nav a:hover, button:hover { text-decoration: underline }

/* الرصيف في آخر الشاشة */
main > img { width: 100%; min-height: 200px; margin-top: auto; object-fit: cover; object-position: 70% 100% }

@media (max-width: 600px) {
  section { margin-top: 44px; padding: 18px; border-width: 8px }
  section::before { inset-block-start: -52px; height: 44px }
  section p { font-size: 18px }
  main > img { height: 210px; object-position: 94% 100% }
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>قهوة المحطة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> قهوة المحطة</a>
  </header>
  <main>
    <section>
      <h1>القهوة الجاية بعد ٣ دقايق</h1>
      <p>قهوة على رصيف ١. اطلب وانت في القطر، وتلاقيها جاهزة لما تنزل.</p>
    </section>
    <nav aria-label="صفحات القهوة">
      <a href="menu.html">المنيو</a>
      <a href="404.html">تابع الطلب <bdi>2048-B</bdi></a>
    </nav>
    <img src="images/platform.svg" alt="رصيف محطة: القطر ماشي، وعلى الكنبة كوباية قهوة سخنة وشنطة سفر" width="1200" height="330">
  </main>
</body>
</html>
~~~

~~~html menu.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>المنيو | قهوة المحطة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> قهوة المحطة</a>
  </header>
  <main>
    <section>
      <h1>المنيو</h1>
      <p>قهوة سادة <span>٣٠ جنيه</span></p>
      <p>إسبريسو دوبل <span>٤٥ جنيه</span></p>
      <p>قهوة فرنساوي بالبندق <span>٥٥ جنيه</span></p>
      <p>شاي بالنعناع <span>٢٥ جنيه</span></p>
      <p>كيكة القرفة <span>٤٠ جنيه</span></p>
    </section>
    <nav aria-label="صفحات القهوة">
      <a href="index.html">الرئيسية</a>
    </nav>
    <img src="images/platform.svg" alt="رصيف محطة: القطر ماشي، وعلى الكنبة كوباية قهوة سخنة وشنطة سفر" width="1200" height="330">
  </main>
</body>
</html>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="10" fill="#ffbf3f"/>
  <path d="M14 20h28v18q0 10-10 10h-8q-10 0-10-10z" fill="#171512"/><path d="M42 24q12-1 11 7t-13 7" fill="none" stroke="#171512" stroke-width="5"/><path d="M10 54h44" stroke="#171512" stroke-width="5" stroke-linecap="round" stroke-dasharray="8 7"/><path d="M22 14c-5-5 5-6 0-11M33 14c-5-5 5-6 0-11" transform="translate(0 1)" fill="none" stroke="#6d1f2a" stroke-width="3" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/platform.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 330" width="1200" height="330">
  <path d="M0 262h1200v68H0z" fill="#8f8371"/><path d="M0 262h1200v12H0z" fill="#ffbf3f"/><path d="M0 274h1200v6H0z" fill="#5e5548"/>
  <path d="M0 236h720v26H0z" fill="#3a332b"/><path d="M0 232h720" stroke="#6b6154" stroke-width="7"/>
  <g><rect x="-20" y="40" width="560" height="176" rx="14" fill="#6d1f2a"/><path d="M-20 58q0-18 18-18h526q16 0 16 18z" fill="#4d141d"/><path d="M-20 152h560v12H-20z" fill="#f1e8d3"/>
  <rect x="14" y="74" width="62" height="66" rx="8" fill="#f8d98a"/><path d="M14 108h62" stroke="#caa75a" stroke-width="4"/><rect x="98" y="74" width="62" height="66" rx="8" fill="#f8d98a"/><path d="M98 108h62" stroke="#caa75a" stroke-width="4"/><rect x="182" y="74" width="62" height="66" rx="8" fill="#f8d98a"/><path d="M182 108h62" stroke="#caa75a" stroke-width="4"/><rect x="266" y="74" width="62" height="66" rx="8" fill="#f8d98a"/><path d="M266 108h62" stroke="#caa75a" stroke-width="4"/>
  <rect x="356" y="70" width="74" height="146" rx="6" fill="#4d141d"/><rect x="368" y="82" width="50" height="60" rx="5" fill="#f8d98a"/><circle cx="420" cy="172" r="5" fill="#ffbf3f"/>
  <rect x="452" y="74" width="62" height="66" rx="8" fill="#f8d98a"/><circle cx="527" cy="186" r="8" fill="#ff7a4d"/>
  <g fill="#26211c"><circle cx="70" cy="218" r="20"/><circle cx="130" cy="218" r="20"/><circle cx="400" cy="218" r="20"/><circle cx="460" cy="218" r="20"/></g><g fill="#8f8371"><circle cx="70" cy="218" r="7"/><circle cx="130" cy="218" r="7"/><circle cx="400" cy="218" r="7"/><circle cx="460" cy="218" r="7"/></g></g>
  <path d="M580 96h70M596 126h92M574 156h54" stroke="#cbbb98" stroke-width="7" stroke-linecap="round"/>
  <g><path d="M760 262v-30M1010 262v-30" stroke="#3a332b" stroke-width="10"/><path d="M738 214h296v18H738z" fill="#7a5230"/><path d="M748 156h276v16H748zM748 182h276v16H748z" fill="#946640"/><path d="M768 150v66M1004 150v66" stroke="#3a332b" stroke-width="8"/></g>
  <g><path d="M812 168h66v34q0 14-14 14h-38q-14 0-14-14z" fill="#fffdf6"/><path d="M878 176q24-2 22 14t-26 14" fill="none" stroke="#fffdf6" stroke-width="8"/><path d="M812 168h66v9h-66z" fill="#6b3f22"/><path d="M830 154c-12-16 12-22 0-40M854 154c-12-16 12-22 0-40" fill="none" stroke="#a99c84" stroke-width="6" stroke-linecap="round"/></g>
  <g><rect x="926" y="150" width="78" height="64" rx="8" fill="#2f5d50"/><path d="M950 150v-14h30v14" fill="none" stroke="#1f4239" stroke-width="7"/><path d="M944 150v64M986 150v64" stroke="#ffbf3f" stroke-width="6"/></g>
  <g><path d="M1110 262V92" stroke="#3a332b" stroke-width="12"/><circle cx="1110" cy="72" r="44" fill="#3a332b"/><circle cx="1110" cy="72" r="35" fill="#fffdf6"/><path d="M1110 50v22l17 9" stroke="#6d1f2a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>
~~~

~~~svg images/wall.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 80" width="160" height="80">
  <rect width="160" height="80" fill="#e4d8bd"/>
  <g fill="#f1e8d3"><rect x="1" y="1" width="78" height="38"/><rect x="81" y="1" width="78" height="38"/><rect x="-39" y="41" width="78" height="38"/><rect x="41" y="41" width="78" height="38"/><rect x="121" y="41" width="78" height="38"/></g>
</svg>
~~~`, sol: R`~~~live 700 760 404.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الصفحة مش موجودة | قهوة المحطة</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> قهوة المحطة</a>
  </header>
  <main>
    <section>
      <h1>الصفحة دي مش موجودة</h1>
      <p>دوّرنا على الطلب رقم <bdi>2048-B</bdi> ومالقيناهوش. يمكن الرابط اتكتب غلط، أو الطلب خرج من بدري.</p>
    </section>
    <nav aria-label="تروح فين دلوقتي">
      <a href="index.html">الرئيسية</a>
      <a href="menu.html">المنيو</a>
      <button type="button" id="back">ارجع لورا</button>
    </nav>
    <img src="images/platform.svg" alt="رصيف محطة: القطر ماشي، وعلى الكنبة كوباية قهوة سخنة وشنطة سفر" width="1200" height="330">
  </main>
  <script>
    document.getElementById('back').addEventListener('click', () => history.back());
  </script>
</body>
</html>
~~~

**هتشوف إيه:** لوحة سودا متعلّقة من سقف الرصيف مكتوب عليها بالأصفر «الصفحة دي مش موجودة»، وتحتها رقم الطلب [[2048-B]] مكتوب صح من الشمال لليمين. وبعدها تلات تذاكر: لينكين وزرار. وفي الآخر القطر ماشي والقهوة لسه سخنة على الكنبة.

**ليه** [[<bdi>]] **هنا بالذات:** الكلام العربي اتجاهه يمين لشمال، والكود الإنجليزي جواه شمال ليمين. المتصفح بيرتّب الحروف بقواعد اسمها bidi، والأرقام والشَرطة ملهمش اتجاه لوحدهم، فبياخدوا اتجاه اللي حواليهم. قسته في Chrome: نفس الجملة من غير [[<bdi>]] الكود بيظهر [[B-2048]]، ومعاه [[2048-B]]. وجرّبت أكواد تانية:

| الكود | من غير bdi بيظهر | مع bdi |
|---|---|---|
| [[2048-B]] | [[B-2048]] | [[2048-B]] |
| [[#2048]] | [[2048#]] | [[#2048]] |
| [[ORD-2048!]] | [[!ORD-2048]] | [[ORD-2048!]] |
| [[B-2048]] | [[B-2048]] | [[B-2048]] |

يعني المشكلة بتظهر لما الكلام الإنجليزي يبدأ برقم أو يخلص بعلامة. ومش هتعرف الكود اللي جاي من قاعدة البيانات شكله إيه، فأي كلام جاي من برّه (اسم مستخدم، كود طلب، اسم ملف) حطه في [[<bdi>]].

**اللينك واللينك والزرار:** الرئيسية والمنيو بيودّوك لصفحة ليها عنوان، يبقوا [[<a>]]. و «ارجع لورا» ملهوش عنوان: بيعمل حاجة، يبقى [[<button type="button">]]. و [[history.back()]] بترجّعك للصفحة اللي كنت فيها، زي زرار الرجوع في المتصفح. والسكربت بيستخدم [[addEventListener]] مش [[onclick="..."]] جوه الـ HTML، عشان الكود يفضل في مكان واحد (ده هيتشرح في كورس JavaScript). وجرّب الزرار ده من الملفات على جهازك: في «افتح الموقع» هنا الصفحات بتتعرض جوه إطار واحد من غير تاريخ تصفّح، فمش هيرجّعك.

**ليه التلاتة جوه** [[<nav>]]**:** دي طرق الخروج من الصفحة، يعني تنقّل. والـ [[aria-label]] بيقول لقارئ الشاشة القايمة دي بتاعة إيه.

**ليه الصفحة فيها هيدر الموقع:** اللي وصل هنا تاه. اللوجو في مكانه بيقوله إنه لسه في نفس الموقع، والغلطة في الرابط بس.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| الزرار مبيعملش حاجة | الـ [[id]] في الزرار غير اللي في [[getElementById]]، وفي Console: [[Cannot read properties of null]] | خليهم زي بعض حرف بحرف |
| «ارجع لورا» معمول [[<a href="#">]] | لينك مبيودّيش لحتة: قارئ الشاشة بيقول «link»، والمسافة مبتشغّلوش | [[<button type="button">]] |
| بعد ما رفعت الموقع، الصفحة طلعت من غير تصميم لرابط زي [[/orders/2048-B]] | المسار [[css/site.css]] بيتحسب من عنوان الرابط الغلط، فالمتصفح دوّر على [[/orders/css/site.css]] | في [[404.html]] بالذات خلي المسارات تبدأ من أول الموقع: [[/css/site.css]] و [[/images/logo.svg]] |

آخر سطر ده مش هيبان على جهازك، لأنك بتفتح الملف من مكانه. بيبان بس لما السيرفر يعرض الصفحة لرابط جوه فولدر. الفرق بين المسارين في وحدة «اللينكات والعناوين».

~~~text الناتج (Chrome 159)
Tab 1   <a href="index.html">  (اللوجو)
Tab 2   <a href="index.html">الرئيسية</a>
Tab 3   <a href="menu.html">المنيو</a>
Tab 4   <button type="button" id="back">ارجع لورا</button>
Enter على الزرار بعد ما جيت من المنيو     رجّعني لـ menu.html

شجرة الـ accessibility:
  banner
    link "قهوة المحطة"
  main
    heading "الصفحة دي مش موجودة"
    navigation "تروح فين دلوقتي"
      link "الرئيسية"   link "المنيو"   button "ارجع لورا"
    image "رصيف محطة: القطر ماشي، وعلى الكنبة كوباية قهوة سخنة وشنطة سفر"
عرض 360:  scrollWidth = 360     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'متوسط', dir: "smile-clinic", site: 1, pic: "smile-clinic", t: R`صفحة هبوط لعيادة أسنان متخيلة`, what: R`«عيادة ابتسامة» (اسم متخيل) عايزة صفحة هبوط: صفحة واحدة طويلة فيها كل اللي المريض بيسأل عليه. دي أكتر صفحة بتتطلب من أي مطوّر، والهيكل ده هو هيكلها الحقيقي. التصميم والرسومات جاهزين.
• [[header]] فيه لينك باللوجو والاسم، و [[nav]] بست لينكات، كل واحد لجزء: [[href="#prices"]].
• سبع أجزاء، كل واحد [[section]] ليه [[id]]: [[top]] و [[services]] و [[steps]] و [[doctors]] و [[prices]] و [[faq]] و [[contact]]. التصميم بيعرف كل جزء من الـ id بتاعه، فاكتبهم زي ما هم.
• الأول (الهيرو) فيه [[div]] بالكلام وفيه [[h1]] ولينك «احجز كشف»، وبعده صورة [[hero.svg]]. والستة التانيين كل واحد أوله [[h2]].
• الخدمات والخطوات والأسئلة: كل بند [[div]] فيه [[h3]] وفقرة. والدكاترة: كل واحد [[article]] فيه صورة و [[h3]] وفقرة، وبعدهم رأي مريضة: [[figure]] جواه [[blockquote]] و [[figcaption]].
• الأسعار: كل بند فقرة والسعر جواها [[span]].
• كل الصور بـ [[width]] و [[height]]، واللي تحت (الأطبا والخريطة) عليها [[loading="lazy"]].
من دروس الوحدة كلها.`, tree: R`smile-clinic/ | فولدر المشروع
  index.html | الصفحة كلها: سبع أجزاء في ملف واحد | صفحة الهبوط بتتقري من فوق لتحت، فاللينكات بتنزل لأجزاء جواها مش لصفحات تانية
  css/ | ملفات الشكل
    site.css | التصميم، جاهز. كل جزء ماسكه من الـ id بتاعه
  images/ | الصور
    logo.svg | اللوجو
    hero.svg | السنة المبتسمة، أول صورة بتبان
    salma.svg | د. سلمى | الاسم بيقول مين اللي في الصورة، مش [[doctor1.svg]]: لما دكتور يتغيّر هتعرف تبدّل أنهي ملف
    karim.svg | د. كريم
    map.svg | خريطة المكان
    curve.svg | المنحنى اللي تحت الهيرو، التصميم بينادي عليه`, done: R`شجرة الـ accessibility فيها banner و navigation و main و contentinfo. و h1 واحد في الهيرو، و h2 لكل جزء من الستة التانيين من غير ما تنط مستوى. وكل لينك في الـ nav بيودّي للجزء بتاعه. و axe DevTools بيطلّع صفر violations. وفي Network (و Disable cache متعلّم) على شاشة كمبيوتر: [[hero.svg]] بتتحمّل على طول، و [[map.svg]] مش بتظهر في اللستة غير لما تنزل لآخر الصفحة. وعلى عرض 360 مفيش scroll أفقي.`, ready: R`الزرار بينزّل فولدر [[smile-clinic]] وفيه [[css]] و [[images]]. فكّه واعمل جواه [[index.html]] بإيدك: دي الصفحة الوحيدة في المشروع. وأول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]]: من غيره الصفحة بتطلع بيضا.

~~~css css/site.css
/* تصميم عيادة ابتسامة. كل جزء بيتمسك من الـ id بتاعه، والباقي من الـ tags. مفيش ولا class. */
:root { --mint: #dff0e8; --gum: #b8404b; --ink: #173b3f; --soft: #486366; --line: #c5dbd2; --sun: #f3b63f }
* { box-sizing: border-box }
html { scroll-behavior: smooth; scroll-padding-top: 84px }
body { margin: 0; background: #fff; color: var(--ink); font: 18px/1.8 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, h3, p, figure, blockquote { margin: 0 }
h2 { font-size: clamp(28px, 4vw, 42px); line-height: 1.3 }
h3 { font-size: 21px; line-height: 1.5 }
a { color: var(--gum) }
:focus-visible { outline: 3px solid var(--gum); outline-offset: 3px }

/* الهيدر لازق فوق */
header { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 24px; padding: 12px max(20px, calc(50% - 560px)); background: var(--mint) }
header > a { display: flex; align-items: center; gap: 10px; color: var(--ink); font-size: 21px; font-weight: 700; text-decoration: none }
nav { display: flex; flex-wrap: wrap; gap: 2px 20px }
nav a { padding: 6px 2px; color: var(--ink); text-decoration: none; border-bottom: 2px solid #0000 }
nav a:hover { border-color: var(--gum) }

section { padding: 72px max(20px, calc(50% - 560px)) }

/* ١. الهيرو: آخره منحني زي الابتسامة */
#top { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 20px; padding-block: 24px 0; background: var(--mint) }
#top img { width: 100% }
#top + section { padding-top: 110px; background: url("../images/curve.svg") top / 100% 60px no-repeat }
h1 { margin-bottom: 18px; font-size: clamp(42px, 6vw, 74px); line-height: 1.15 }
#top p { margin-bottom: 26px; color: var(--soft); font-size: 21px }
#top p a { display: inline-block; padding: 12px 32px; background: var(--gum); border-radius: 6px 6px 26px 26px; color: #fff; font-weight: 700; text-decoration: none }
#top p a:hover { background: #96303a }

/* ٢. الخدمات: العنوان على ناحية والقايمة على ناحية */
#services, #faq { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0 40px }
#services h2, #faq h2 { grid-row: 1 / span 4 }
#services div, #faq div { padding: 22px 0; border-top: 2px solid var(--line) }
#services p, #faq p { color: var(--soft) }

/* ٣. الخطوات: مرقّمة من التصميم */
#steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 34px 40px; background: var(--gum); color: #fff; counter-reset: step }
#steps h2 { grid-column: 1 / -1 }
#steps div { position: relative; padding-top: 74px; counter-increment: step }
#steps div::before { content: counter(step, arabic-indic); position: absolute; top: 0; width: 56px; height: 56px; background: #fff; border-radius: 10px 10px 28px 28px; color: var(--gum); font-size: 30px; font-weight: 700; line-height: 52px; text-align: center }
#steps div::after { content: ""; position: absolute; top: 27px; inset-inline: 70px -26px; border-top: 3px dotted #ffffff88 }
#steps div:last-child::after { content: none }

/* ٤. الأطبا */
#doctors { display: grid; grid-template-columns: 1fr 1fr 1.25fr; gap: 34px 40px }
#doctors h2 { grid-column: 1 / -1 }
article img { width: 100%; margin-bottom: 14px; border-radius: 12px 12px 50% 50% / 12px 12px 22% 22% }
article p { color: var(--soft) }
figure { align-self: center; padding: 8px 28px; border-inline-start: 6px solid var(--sun) }
blockquote { margin-bottom: 14px; font-size: 25px; font-weight: 600; line-height: 1.6 }
figcaption { color: var(--soft) }

/* ٥. الأسعار: فاتورة */
#prices { background: var(--mint) }
#prices h2, #prices p { max-width: 640px; margin-inline: auto; padding-inline: 34px; background: #fff }
#prices h2 { padding-block: 34px 14px }
#prices p { display: flex; justify-content: space-between; gap: 20px; padding-block: 12px; border-top: 2px dashed var(--line) }
#prices p:last-child { display: block; padding-block: 16px 46px; color: var(--soft); font-size: 16px; clip-path: polygon(0 0, 100% 0, 100% 100%, 95% calc(100% - 16px), 90% 100%, 85% calc(100% - 16px), 80% 100%, 75% calc(100% - 16px), 70% 100%, 65% calc(100% - 16px), 60% 100%, 55% calc(100% - 16px), 50% 100%, 45% calc(100% - 16px), 40% 100%, 35% calc(100% - 16px), 30% 100%, 25% calc(100% - 16px), 20% 100%, 15% calc(100% - 16px), 10% 100%, 5% calc(100% - 16px), 0 100%) }
#prices span { color: var(--gum); font-weight: 700; white-space: nowrap }

/* ٧. التواصل */
#contact { display: grid; grid-template-columns: 1fr 1.2fr; align-items: center; gap: 40px; padding-top: 0 }
#contact img { width: 100%; border-radius: 12px }
#contact p { margin-top: 12px; font-size: 20px }
#contact a { font-size: 27px; font-weight: 700; white-space: nowrap }

footer { padding: 26px 20px; background: var(--ink); color: #dff0e8; text-align: center }

@media (max-width: 820px) {
  html { scroll-padding-top: 10px }
  header { position: static }
  section { padding-block: 48px }
  #top, #contact { grid-template-columns: 1fr }
  #top img { max-width: 380px; margin: 0 auto }
  #top + section { padding-top: 70px; background-size: 100% 30px }
  #services, #faq { grid-template-columns: 1fr }
  #services h2, #faq h2 { grid-row: auto; margin-bottom: 14px }
  #doctors { grid-template-columns: 1fr 1fr; gap: 28px 20px }
  figure { grid-column: 1 / -1; padding-inline: 20px 0 }
}
@media (max-width: 620px) {
  #steps { grid-template-columns: 1fr }
  #steps div::after { content: none }
  #prices { padding-inline: 14px }
  #prices h2, #prices p { padding-inline: 20px }
}
~~~

~~~svg images/curve.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 60" width="1200" height="60">
  <path d="M0 0h1200C900 80 300 80 0 0z" fill="#dff0e8"/>
</svg>
~~~

~~~svg images/hero.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 560" width="640" height="560">
  <circle cx="330" cy="270" r="236" fill="#a9d8c8"/>
  <path d="M108 350a236 236 0 0 0 444 0z" fill="#e58079"/><path d="M108 350q222 60 444 0-40 26-222 34-182-8-222-34z" fill="#c8505a"/>
  <g transform="translate(330 300) scale(1.62)"><path d="M-92-60c0-50 34-76 70-66 14 4 30 4 44 0 36-10 70 16 70 66 0 60-22 80-30 138-5 36-34 36-40 0-5-28-8-44-22-44s-17 16-22 44c-6 36-35 36-40 0-8-58-30-78-30-138z" fill="#fff"/><path d="M66-98c18 12 26 34 24 62-4 44-20 66-27 110-3 22-14 32-24 28 10-40 34-90 38-140 2-24-2-46-11-60z" fill="#d5e9e4"/><path d="M-34-28q34 40 68 0" fill="#c8505a"/><path d="M-24-24q24 10 48 0l-4 6q-20 8-40 0z" fill="#fff"/><circle cx="-32" cy="-52" r="7" fill="#173b3f"/><circle cx="32" cy="-52" r="7" fill="#173b3f"/><circle cx="-52" cy="-32" r="10" fill="#f6b8ad"/><circle cx="52" cy="-32" r="10" fill="#f6b8ad"/></g>
  <g transform="rotate(24 540 200)"><rect x="530" y="180" width="20" height="260" rx="10" fill="#173b3f"/><circle cx="540" cy="140" r="50" fill="#173b3f"/><circle cx="540" cy="140" r="38" fill="#e8f6f1"/><path d="M516 152l38-38M534 162l28-28" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>
  <g transform="rotate(-28 112 200)"><rect x="100" y="150" width="24" height="270" rx="12" fill="#f3b63f"/><rect x="92" y="72" width="40" height="86" rx="8" fill="#fff"/><path d="M100 78v74M112 78v74M124 78v74" stroke="#a9d8c8" stroke-width="5"/></g>
  <g fill="#f3b63f"><path d="M452 60l7 17 18 7-18 7-7 17-7-17-18-7 18-7zM196 40l5 12 13 5-13 5-5 12-5-12-13-5 13-5z"/></g>
</svg>
~~~

~~~svg images/karim.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 360" width="320" height="360">
  <rect width="320" height="360" fill="#cfe8df"/><path d="M20 360c4-78 54-108 140-108s136 30 140 108z" fill="#fff"/><path d="M118 252l42 58 42-58-8-20h-68z" fill="#2f7f77"/><path d="M134 218h52v34q-26 26-52 0z" fill="#c98d63"/><path d="M118 256l-14 62 40-14zM202 256l14 62-40-14z" fill="#e4efec"/><ellipse cx="160" cy="160" rx="54" ry="66" fill="#c98d63"/><path d="M104 154c-6-60 20-82 56-82s64 20 56 82c-6-30-16-40-30-44-20 6-50 6-62-2-10 8-16 20-20 46z" fill="#2a2320"/><path d="M108 172c2 44 24 58 52 58s50-14 52-58c-8 20-18 24-30 22-14-6-30-6-44 0-12 2-22-2-30-22z" fill="#2a2320"/><circle cx="138" cy="160" r="5" fill="#173b3f"/><circle cx="182" cy="160" r="5" fill="#173b3f"/><path d="M144 200q16 12 32 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="none" stroke="#173b3f" stroke-width="4"><rect x="120" y="146" width="34" height="28" rx="10"/><rect x="166" y="146" width="34" height="28" rx="10"/><path d="M154 158h12"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <path d="M4 18c0 22 10 34 24 34s24-12 24-34c-14 8-34 8-48 0z" fill="#c8505a"/><path d="M10 22c10 5 26 5 36 0l-2 9c-9 5-23 5-32 0z" fill="#fff"/><path d="M19 25v8M28 26v9M37 25v8" stroke="#f0c9c4" stroke-width="2"/>
</svg>
~~~

~~~svg images/map.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" width="640" height="420">
  <rect width="640" height="420" fill="#e8f0e6"/>
  <path d="M0 270h640M230 0v420M470 0v420M0 90h230" stroke="#fff" stroke-width="44"/><path d="M0 270h640M230 0v420" stroke="#f3dfae" stroke-width="6" stroke-dasharray="26 20"/>
  <g fill="#cddcd0"><rect x="24" y="134" width="162" height="92" rx="8"/><rect x="24" y="312" width="162" height="84" rx="8"/><rect x="272" y="312" width="154" height="84" rx="8"/><rect x="512" y="24" width="104" height="202" rx="8"/><rect x="512" y="312" width="104" height="84" rx="8"/></g>
  <rect x="24" y="16" width="162" height="50" rx="8" fill="#b9d9a8"/><g fill="#6d9c62"><circle cx="54" cy="41" r="14"/><circle cx="90" cy="45" r="16"/><circle cx="130" cy="38" r="15"/><circle cx="160" cy="46" r="12"/></g>
  <rect x="272" y="24" width="154" height="202" rx="8" fill="#a9d8c8"/>
  <path d="M350 212c-46-56-64-80-64-108a64 64 0 0 1 128 0c0 28-18 52-64 108z" fill="#c8505a"/><circle cx="350" cy="102" r="42" fill="#fff"/><g transform="translate(350 108) scale(0.28)"><path d="M-92-60c0-50 34-76 70-66 14 4 30 4 44 0 36-10 70 16 70 66 0 60-22 80-30 138-5 36-34 36-40 0-5-28-8-44-22-44s-17 16-22 44c-6 36-35 36-40 0-8-58-30-78-30-138z" fill="#fff"/><path d="M66-98c18 12 26 34 24 62-4 44-20 66-27 110-3 22-14 32-24 28 10-40 34-90 38-140 2-24-2-46-11-60z" fill="#d5e9e4"/></g>
</svg>
~~~

~~~svg images/salma.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 360" width="320" height="360">
  <rect width="320" height="360" fill="#f7cfc4"/><path d="M84 262c-8-60-14-180 76-184 90 4 84 124 76 184z" fill="#b23f4a"/><path d="M20 360c4-78 54-108 140-108s136 30 140 108z" fill="#fff"/><path d="M118 252l42 58 42-58-8-20h-68z" fill="#c8505a"/><path d="M134 218h52v34q-26 26-52 0z" fill="#e0a57f"/><path d="M118 256l-14 62 40-14zM202 256l14 62-40-14z" fill="#e4efec"/><ellipse cx="160" cy="164" rx="52" ry="64" fill="#e0a57f"/><path d="M106 164c0-60 24-78 54-78s54 18 54 78c-10-36-30-48-54-48s-44 12-54 48z" fill="#8f2f3a"/><circle cx="138" cy="160" r="5" fill="#173b3f"/><circle cx="182" cy="160" r="5" fill="#173b3f"/><path d="M142 188q18 16 36 0" stroke="#173b3f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M108 210q52 60 104 0l6 38q-58 40-116 0z" fill="#b23f4a"/>
</svg>
~~~`, sol: R`## ترتيب الشغل

1. الـ head وسطر التصميم، وبعدين الـ header والـ nav بالست لينكات.
2. السبع [[section]] فاضيين، كل واحد بالـ id والـ [[h2]] بتاعه بس. دوس على كل لينك فوق: لو نزل للمكان الصح، الهيكل سليم.
3. املا جزء جزء، من فوق لتحت، واعمل Refresh بعد كل واحد.
4. الصور في الآخر، وبعدهم الـ validator و axe وعرض 360.

~~~live 760 800 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عيادة ابتسامة لطب الأسنان</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="#top"><img src="images/logo.svg" alt="" width="56" height="56"> عيادة ابتسامة</a>
    <nav aria-label="أجزاء الصفحة">
      <a href="#services">الخدمات</a>
      <a href="#steps">الخطوات</a>
      <a href="#doctors">الأطبا</a>
      <a href="#prices">الأسعار</a>
      <a href="#faq">الأسئلة</a>
      <a href="#contact">التواصل</a>
    </nav>
  </header>

  <main>
    <section id="top">
      <div>
        <h1>سنانك في إيد أمينة</h1>
        <p>كشف وتنضيف وتقويم في مكان واحد، ومن غير ما تستنى بالساعات.</p>
        <p><a href="#contact">احجز كشف</a></p>
      </div>
      <img src="images/hero.svg" alt="سنة بيضا مبتسمة، على يمينها مراية كشف وعلى شمالها فرشة" width="640" height="560">
    </section>

    <section id="services">
      <h2>الخدمات</h2>
      <div>
        <h3>كشف وأشعة</h3>
        <p>أشعة بانوراما في نفس الزيارة، وبتشوفها مع الدكتور على الشاشة.</p>
      </div>
      <div>
        <h3>تنضيف وتلميع</h3>
        <p>إزالة الجير، وتلميع، ونصايح للفرشة اللي تناسبك.</p>
      </div>
      <div>
        <h3>حشو وعلاج عصب</h3>
        <p>حشو بلون السنة، وعلاج العصب في جلسة أو اتنين.</p>
      </div>
      <div>
        <h3>تقويم شفاف</h3>
        <p>بيتفك وقت الأكل، ومتابعة كل شهر.</p>
      </div>
    </section>

    <section id="steps">
      <h2>الخطوات</h2>
      <div>
        <h3>كلّمنا</h3>
        <p>بنحجزلك أقرب ميعاد، ومش هتستنى في العيادة أكتر من ربع ساعة.</p>
      </div>
      <div>
        <h3>الكشف والأشعة</h3>
        <p>في نفس الزيارة، وبنشرحلك اللي شايفينه.</p>
      </div>
      <div>
        <h3>خطة بالسعر</h3>
        <p>بتاخدها مكتوبة قبل ما نبدأ أي علاج.</p>
      </div>
    </section>

    <section id="doctors">
      <h2>الأطبا</h2>
      <article>
        <img src="images/salma.svg" alt="د. سلمى فؤاد بحجاب أحمر وبالطو أبيض" width="320" height="360" loading="lazy">
        <h3>د. سلمى فؤاد</h3>
        <p>تقويم الأسنان، ١٢ سنة خبرة.</p>
      </article>
      <article>
        <img src="images/karim.svg" alt="د. كريم ناجي بنضارة وبالطو أبيض" width="320" height="360" loading="lazy">
        <h3>د. كريم ناجي</h3>
        <p>علاج العصب والحشو التجميلي.</p>
      </article>
      <figure>
        <blockquote>
          <p>أول مرة أروح لدكتور سنان ومخافش. شرحولي كل خطوة قبل ما يعملوها.</p>
        </blockquote>
        <figcaption>منى، من المرضى</figcaption>
      </figure>
    </section>

    <section id="prices">
      <h2>الأسعار</h2>
      <p>الكشف والأشعة <span>٣٠٠ جنيه</span></p>
      <p>التنضيف والتلميع <span>٥٠٠ جنيه</span></p>
      <p>الحشو <span>من ٦٠٠ جنيه</span></p>
      <p>علاج العصب <span>من ١٤٠٠ جنيه</span></p>
      <p>لو بدأت علاج خلال شهر، تمن الكشف بيتخصم من الحساب.</p>
    </section>

    <section id="faq">
      <h2>الأسئلة</h2>
      <div>
        <h3>الكشف بياخد قد إيه؟</h3>
        <p>حوالي نص ساعة، بالأشعة.</p>
      </div>
      <div>
        <h3>بتقبلوا التأمين؟</h3>
        <p>أيوه، مع أغلب شركات التأمين الطبي.</p>
      </div>
      <div>
        <h3>بتعالجوا أطفال؟</h3>
        <p>من سن ٤ سنين، ويوم السبت كله ليهم.</p>
      </div>
      <div>
        <h3>أغيّر ميعادي إزاي؟</h3>
        <p>كلّمنا قبلها بيوم، ومن غير أي رسوم.</p>
      </div>
    </section>

    <section id="contact">
      <div>
        <h2>التواصل</h2>
        <p>١٤ شارع النخيل، الدور التاني، قدام الجنينة.</p>
        <p>كل يوم من ١٠ الصبح لـ ٩ بالليل، والجمعة إجازة.</p>
        <p><a href="tel:+200000000000" dir="ltr">+20 000 000 0000</a></p>
      </div>
      <img src="images/map.svg" alt="خريطة: العيادة على ناصية شارع النخيل، قدام الجنينة" width="640" height="420" loading="lazy">
    </section>
  </main>

  <footer>
    <p>© ٢٠٢٦ عيادة ابتسامة (اسم متخيل)</p>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** هيدر أخضر فاتح لازق فوق، وتحته الهيرو بسنة مبتسمة وآخره منحني زي الابتسامة. وبعده الخدمات، والخطوات على لون اللثة مترقّمة ١ ٢ ٣، والأطبا، والأسعار على فاتورة مقطوعة من تحت، والأسئلة، والخريطة. دوس على «الأسعار» فوق والصفحة هتنزل للجزء ده.

**الهيكل:** [[<header>]] فيه الاسم والـ [[<nav>]]، وبعده [[<main>]] فيه ٧ [[<section>]] كل واحد ليه [[id]]، وفي الآخر [[<footer>]]. الهيرو فيه [[<h1>]] الوحيد، والستة التانيين كل واحد [[<h2>]]، واللي جواهم [[<h3>]]: المستويات ورا بعض من غير ما ننط. والـ nav عليه [[aria-label]] عشان لو الصفحة فيها أكتر من nav قارئ الشاشة يفرّق بينهم.

**اللينك للجزء:** [[href="#prices"]] بيدوّر على العنصر اللي [[id="prices"]] وينزل له. والـ [[id]] لازم يبقى فريد في الصفحة.

**ليه الدكتور** [[<article>]] **والخدمة** [[<div>]]**:** بطاقة د. سلمى تنفع تتاخد لوحدها لصفحة «فريقنا» وتفضل مفهومة. إنما «تنضيف وتلميع» وسطره جزء من كلام القسم، والـ [[div]] شغلته إنه يلمّ العنوان وفقرته في حتة واحدة عشان التصميم يرصّهم.

**ليه مفيش أرقام في الخطوات:** التصميم هو اللي كاتب ١ و ٢ و ٣. لو كتبتهم بإيدك وزوّدت خطوة في النص هتعدّل الباقي كله. وفي وحدة القوايم هتعرف العنصر اللي معناه «خطوات مرتبة» وبيرقّم لوحده.

**الصور:** [[hero.svg]] من غير [[loading="lazy"]] لأنها أول حاجة بتبان، ولو أجّلتها الصفحة هتظهر من غيرها.

**فخ قسته وانا بحل:** في Network هتلاقي صور الأطبا اتحمّلت على طول مع الصفحة، مع إن عليها lazy ومكانها تحت الشاشة بـ 815px. ده مش غلط: Chrome بيحمّل الصورة الـ lazy قبل ما توصلها بمسافة عشان تكون جاهزة (وثايق Chrome بتقول 1250px على النت السريع وأكتر على البطيء). الخريطة تحت الشاشة بـ 2262px، فدي اللي بتفضل مستنية لحد ما تنزل. ولو عايز تشوف صور الأطبا بتستنى، حط مؤقتًا [[<div style="height: 3000px"></div>]] قبل قسمهم.

**وفخ تاني:** لو فتحت الصفحة وبعدين عملت Refresh عادي، الصورة بتيجي من الذاكرة فهتبان «اتحمّلت». علّم على **Disable cache** في Network.

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| جزء كامل من غير شكل، كلام ورا بعضه | الـ [[id]] مكتوب غلط ([[service]] بدل [[services]]) | قارن الـ id بالأسامي اللي في المطلوب |
| لينك في الـ nav مبيعملش حاجة | مفيش عنصر بالـ id ده، أو الـ [[href]] من غير [[#]] | الاسم بعد الـ [[#]] هو نفسه الـ id حرف بحرف |
| عنوان الخدمة في عمود وفقرتها في العمود اللي جنبه | [[h3]] والفقرة مش جوه [[div]] واحد، فكل واحد خد خانة | لفّ كل بند في div |

~~~text الناتج (Chrome 159 على 1280×800)
h1: 1   h2: الخدمات، الخطوات، الأطبا، الأسعار، الأسئلة، التواصل (6)   h3: 13
sections: top services steps doctors prices faq contact
لينكات الـ nav اللي ليها id موجود: 6 من 6
landmarks: banner navigation main contentinfo   axe: 0 violations   الـ validator: مفيش رسايل
عرض 360: scrollWidth = 360

Network أول ما الصفحة تفتح:      logo hero curve salma karim
بعد النزول لآخر الصفحة:           map
مع div طوله 3000px قبل الأطبا:    الأول logo hero curve بس ، وبعد النزول للأطبا salma و karim
~~~` },
        { lvl: 'متوسط', dir: "abtal-gym", site: 1, pic: "abtal-gym", t: R`صفحة تسجيل في جيم متخيل`, what: R`«جيم الأبطال» (اسم متخيل) عايز الناس تشترك من الموبايل. المصمم رسمها بوستر بطولة على ناحية وكارت اشتراك على الناحية التانية، وسلّمك الـ CSS والرسومات. عليك تلات صفحات بنفس الـ [[header]] (لينك باللوجو والاسم، وفقرة بالمواعيد):
• [[index.html]]: [[section]] هو البوستر (عنوان [[h1]]، وفقرة، وصورة [[lifter.svg]])، وبعده [[form]] هو الكارت، بيروح [[welcome.html]].
• الفورم أوله [[h2]]، وبعده: الاسم، والموبايل ([[type="tel"]] و [[autocomplete="tel"]] و [[dir="ltr"]])، والإيميل، وكلمة السر ([[autocomplete="new-password"]] و [[minlength="8"]])، و checkbox الشروط، وزرار «اشترك». كل حقل جوه [[p]] ومعاه [[label]] مربوط بيه.
• وآخر سطر في الفورم «عندك حساب؟» ولينك لـ [[login.html]].
• [[login.html]]: نفس الهيكل، والفورم فيه إيميل وكلمة سر بس ([[autocomplete="current-password"]]).
• [[welcome.html]]: بوستر من غير فورم بيرحّب باللي اشترك، ولينك للرئيسية.
من دروس «form و label» و «a و button».`, tree: R`abtal-gym/ | فولدر المشروع
  index.html | الاشتراك: أول صفحة الناس بتوصلها
  login.html | الدخول | صفحة لوحدها لأن اللي عنده حساب بيحفظ عنوانها، ومتصفحه بيقترحله كلمة السر المحفوظة ليها
  welcome.html | «أهلًا بيك»، بتظهر بعد الإرسال | الـ action في الفورمين بيشاور عليها، فلازم تبقى موجودة قبل ما تجرّب الزرار
  css/ | ملفات الشكل
    site.css | التصميم، جاهز. شايف الـ form كارت، والـ section بوستر
  images/ | الصور
    logo.svg | اللوجو
    lifter.svg | البطل اللي على البوستر، في التلات صفحات
    stripes.svg | خطوط خلفية البوستر، التصميم بينادي عليها`, done: R`الضغط على أي label بيركّز في الحقل بتاعه. وإرسال الفورم فاضي بيوقف عند أول حقل برسالة المتصفح. ولما تملاه كله بتوصل [[welcome.html]] والـ URL فيه كل [[name]] بقيمته، ومفيش حقل من غير name. و Chrome بيعرض يملا الاسم والإيميل لوحده. والتلات صفحات صفر errors في الـ validator، وعلى عرض 360 مفيش scroll أفقي.`, ready: R`الزرار بينزّل فولدر [[abtal-gym]] وفيه [[css]] و [[images]]. فكّه واعمل جواه التلات صفحات بإيدك. وفي كل صفحة، أول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]]: الصفحة اللي ناقصها السطر ده بتطلع بيضا.

~~~css css/site.css
/* تصميم جيم الأبطال: بوستر بطولة على ناحية، وكارت اشتراك على الناحية التانية. من غير أي class. */
:root { --red: #d0340a; --coal: #141414; --bone: #f4efe6; --belt: #ffc400; --line: #8d857a }
* { box-sizing: border-box }
body { display: grid; grid-template: auto 1fr / 1fr 1fr; min-height: 100vh; margin: 0; background: var(--bone); color: var(--coal); font: 18px/1.7 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, p { margin: 0 }
:focus-visible { outline: 4px solid var(--belt); outline-offset: 2px }

/* الشريط اللي فوق */
header { display: flex; flex-wrap: wrap; grid-column: 1 / -1; align-items: center; justify-content: space-between; gap: 4px 20px; padding: 12px max(20px, 4vw); background: var(--coal); color: var(--bone) }
header a:first-child { display: flex; align-items: center; gap: 12px; color: #fff; font-size: 22px; font-weight: 900; text-decoration: none }
header img { width: 44px }
header p { font-size: 16px }

main { display: contents }

/* البوستر: أول section */
section { position: relative; display: flex; flex-direction: column; overflow: hidden; padding: 48px max(20px, 4vw) 0; background: var(--red) url("../images/stripes.svg"); color: #fff }
section::after { content: ""; position: absolute; inset: 0 auto 0 0; width: 14px; background: repeating-linear-gradient(var(--coal) 0 28px, var(--belt) 28px 56px) }
h1 { font-size: clamp(44px, 6.2vw, 86px); font-weight: 900; line-height: 1.12 }
section p { max-width: 30ch; margin-top: 14px; font-size: 21px; font-weight: 600 }
section img { width: min(100%, 560px); margin: auto auto 0; padding-top: 14px }
section a { color: #fff; font-weight: 700 }

/* كارت الاشتراك: الفورم */
form { align-self: center; justify-self: center; width: min(520px, 100% - 32px); margin: 40px 16px; padding: 0 30px 26px; background: #fff; border: 3px solid var(--coal); box-shadow: 10px 10px 0 var(--coal) }
form::before { content: ""; display: block; width: 96px; height: 14px; margin: 16px auto 14px; background: var(--bone); border: 3px solid var(--coal); border-radius: 9px }
h2 { margin: 0 -30px 20px; padding: 8px 30px; background: var(--coal); color: var(--belt); font-size: 24px; font-weight: 900 }
form p { margin-bottom: 16px }
label { display: block; font-weight: 700 }
input:not([type="checkbox"]) { width: 100%; margin-top: 4px; padding: 10px 12px; border: 2px solid var(--line); border-radius: 0; background: #fff; color: inherit; font: inherit }
input:not([type="checkbox"]):focus { border-color: var(--coal) }
input[dir="ltr"] { text-align: left }
p:has([type="checkbox"]) { display: flex; align-items: center; gap: 10px }
[type="checkbox"] { width: 24px; height: 24px; margin: 0; accent-color: var(--red) }
button { width: 100%; padding: 13px; border: 0; background: var(--red); color: #fff; font: inherit; font-size: 21px; font-weight: 900; cursor: pointer }
button:hover { background: var(--coal) }
form > p:last-child { margin: 16px 0 0; padding-top: 14px; border-top: 3px dashed var(--line); text-align: center }
a { color: #a92806; font-weight: 700 }
header p a { color: var(--belt) }

/* صفحة من غير فورم: البوستر بياخد العرض كله */
body:not(:has(form)) { grid-template-rows: auto 1fr }
body:not(:has(form)) section { grid-column: 1 / -1; align-items: center; text-align: center }
body:not(:has(form)) h1 { font-size: clamp(44px, 7vw, 92px) }
body:not(:has(form)) section img { width: min(100%, 460px) }

@media (max-width: 860px) {
  body { grid-template: auto auto 1fr / 1fr }
  section { padding-top: 28px }
  section img { width: 270px }
  form { margin-block: 28px; padding-inline: 20px; box-shadow: 6px 6px 0 var(--coal) }
  h2 { margin-inline: -20px; padding-inline: 20px }
}
~~~

~~~svg images/lifter.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 640" width="760" height="640">
  <path d="M380 60L720 610H40z" fill="#ffc400"/><path d="M380 150L630 560H130z" fill="none" stroke="#d0340a" stroke-width="10"/>
  <path d="M60 146h640" stroke="#6b645c" stroke-width="12"/>
  <g transform="translate(78 150)"><rect x="-13" y="-69.12" width="26" height="138.24" rx="8" fill="#141414"/><rect x="-7" y="-50.4" width="7" height="100.8" rx="3" fill="#4a4540"/></g><g transform="translate(110 150)"><rect x="-13" y="-88.32000000000001" width="26" height="176.64000000000001" rx="8" fill="#141414"/><rect x="-7" y="-64.4" width="7" height="128.8" rx="3" fill="#4a4540"/></g><g transform="translate(144 150)"><rect x="-13" y="-96" width="26" height="192" rx="8" fill="#141414"/><rect x="-7" y="-70" width="7" height="140" rx="3" fill="#4a4540"/></g><g transform="translate(682 150)"><rect x="-13" y="-69.12" width="26" height="138.24" rx="8" fill="#141414"/><rect x="-7" y="-50.4" width="7" height="100.8" rx="3" fill="#4a4540"/></g><g transform="translate(650 150)"><rect x="-13" y="-88.32000000000001" width="26" height="176.64000000000001" rx="8" fill="#141414"/><rect x="-7" y="-64.4" width="7" height="128.8" rx="3" fill="#4a4540"/></g><g transform="translate(616 150)"><rect x="-13" y="-96" width="26" height="192" rx="8" fill="#141414"/><rect x="-7" y="-70" width="7" height="140" rx="3" fill="#4a4540"/></g>
  <path d="M262 150l24 118 58 34M498 150l-24 118-58 34" fill="none" stroke="#b97852" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M244 134h36v34h-36zM480 134h36v34h-36z" fill="#f4efe6"/>
  <circle cx="380" cy="216" r="44" fill="#b97852"/><path d="M335 212c-4-44 18-60 45-60s49 16 45 60c-10-18-26-22-45-22s-35 4-45 22z" fill="#141414"/><path d="M336 196h88v13h-88z" fill="#d0340a"/>
  <path d="M362 230q18 9 36 0" stroke="#141414" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M360 216h8M392 216h8" stroke="#141414" stroke-width="6" stroke-linecap="round"/>
  <path d="M356 252h48v24h-48z" fill="#9c6242"/>
  <path d="M322 276q58-20 116 0l18 40-26 130h-100l-26-130z" fill="#141414"/><path d="M346 274l34 44 34-44" fill="none" stroke="#f4efe6" stroke-width="9"/>
  <path d="M326 414h108v32H326z" fill="#d0340a"/><rect x="362" y="410" width="36" height="40" rx="4" fill="#ffc400"/>
  <path d="M330 446h100l34 78-34 62h-40l14-60-24-34-24 34 14 60h-40l-34-62z" fill="#2c2926"/>
  <path d="M326 584h48v26h-68q0-22 20-26zM434 584h-48v26h68q0-22-20-26z" fill="#f4efe6"/>
  <path d="M30 610h700v16H30z" fill="#141414"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" fill="#d0340a"/><path d="M8 32h48" stroke="#fff" stroke-width="6"/><path d="M16 18v28M48 18v28" stroke="#fff" stroke-width="9"/><path d="M8 24v16M56 24v16" stroke="#ffc400" stroke-width="6"/>
</svg>
~~~

~~~svg images/stripes.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
  <rect width="56" height="56" fill="#d0340a"/><path d="M-14 42L42-14M14 70L70 14" stroke="#c22f08" stroke-width="14"/>
</svg>
~~~`, sol: R`## صفحة الاشتراك

~~~live 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اشترك | جيم الأبطال</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> جيم الأبطال</a>
    <p>كل يوم من ٦ الصبح لـ ١٢ بالليل</p>
  </header>
  <main>
    <section>
      <h1>ابدأ من بكرة</h1>
      <p>أول أسبوع ببلاش، ومدرب بيكتبلك جدولك من أول يوم.</p>
      <img src="images/lifter.svg" alt="بطل رافع بار حديد فوق راسه" width="760" height="640">
    </section>
    <form action="welcome.html">
      <h2>كارت اشتراك</h2>
      <p>
        <label for="name">الاسم بالكامل</label>
        <input id="name" name="name" autocomplete="name" required>
      </p>
      <p>
        <label for="phone">الموبايل</label>
        <input id="phone" name="phone" type="tel" autocomplete="tel" dir="ltr" required>
      </p>
      <p>
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" autocomplete="email" dir="ltr" required>
      </p>
      <p>
        <label for="password">كلمة السر (٨ حروف على الأقل)</label>
        <input id="password" name="password" type="password" autocomplete="new-password" minlength="8" dir="ltr" required>
      </p>
      <p>
        <input id="terms" name="terms" type="checkbox" value="yes" required>
        <label for="terms">موافق على شروط الاشتراك</label>
      </p>
      <button type="submit">اشترك</button>
      <p>عندك حساب؟ <a href="login.html">ادخل</a></p>
    </form>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** بوستر أحمر فيه بطل رافع الحديد، وجنبه كارت أبيض بخرم فوق زي كارت النادي. على الموبايل البوستر فوق والكارت تحته. وحقل الموبايل والإيميل الكلام فيهم بيبدأ من الشمال.

**ليه كده:**

- كل [[<label for="x">]] مربوط بـ [[<input id="x">]]: الضغط على الكلمة بيركّز في الحقل، وقارئ الشاشة بيقرا الكلمة لما الحقل ياخد focus.
- [[name]] على كل حقل: ده الاسم اللي بيتبعت. الحقل اللي ملوش name مبيتبعتش خالص، حتى لو مليان.
- [[type="tel"]] بيفتح كيبورد أرقام على الموبايل، و [[type="email"]] بيفتح كيبورد فيه [[@]] وكمان بيرفض الإيميل اللي من غير [[@]].
- [[autocomplete]] بيقول للمتصفح الحقل ده إيه، فيقدر يملاه لوحده. [[new-password]] بيخليه يقترح كلمة سر جديدة قوية، و [[current-password]] في صفحة الدخول بيخليه يملا المحفوظة.
- [[dir="ltr"]] على الموبايل والإيميل وكلمة السر لأنهم أرقام وحروف إنجليزي.
- [[required]] على الـ checkbox: مش هيبعت الفورم لو مش متعلّم. والـ [[label]] بعده مش قبله: العين متعوّدة المربع في الأول.
- [[action="welcome.html"]]: الصفحة اللي هتفتح بعد ما الفحص يعدّي. ولو عايز الفورم يرجع لنفس الصفحة امسح الـ attribute خالص. متكتبوش فاضي [[action=""]]، الـ validator بيرفضه: [[Bad value "" for attribute "action" on element "form": Must be non-empty.]]

**فخ قسته وانا بحل:** [[minlength="8"]] بيمسك اللي **المستخدم كتبه بإيده** بس. لما حطيت [[abc]] في الحقل من الـ Console بـ [[.value = 'abc']] الفورم كان شايفه سليم ورسالة الخطأ فاضية. ولما كتبت [[abc]] بالكيبورد ظهرت الرسالة. فجرّب [[minlength]] بالكتابة، مش من الكود.

**وخلي بالك:** الفورم من غير [[method]] بيبعت [[get]]، فكلمة السر بتظهر في شريط العنوان. احنا سايبينها كده هنا عشان تشوف الـ names بعينك بس. في موقع حقيقي الفورم ده بيتبعت بـ [[method="post"]] لسيرفر على [[https]].

## صفحة الدخول

~~~html login.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ادخل حسابك | جيم الأبطال</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> جيم الأبطال</a>
    <p>كل يوم من ٦ الصبح لـ ١٢ بالليل</p>
  </header>
  <main>
    <section>
      <h1>وحشتنا</h1>
      <p>جدولك مستنيك زي ما سبته.</p>
      <img src="images/lifter.svg" alt="بطل رافع بار حديد فوق راسه" width="760" height="640">
    </section>
    <form action="welcome.html">
      <h2>دخول</h2>
      <p>
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" autocomplete="email" dir="ltr" required>
      </p>
      <p>
        <label for="password">كلمة السر</label>
        <input id="password" name="password" type="password" autocomplete="current-password" dir="ltr" required>
      </p>
      <button type="submit">ادخل</button>
      <p>لسه معندكش حساب؟ <a href="index.html">اشترك</a></p>
    </form>
  </main>
</body>
</html>
~~~

حقلين بس، وكلمة السر من غير [[minlength]]: الفحص ده مكانه وقت الاختيار. هنا السيرفر هو اللي بيقول صح ولا غلط.

## صفحة الترحيب

~~~html welcome.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>أهلًا بيك | جيم الأبطال</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> جيم الأبطال</a>
    <p>كل يوم من ٦ الصبح لـ ١٢ بالليل</p>
  </header>
  <main>
    <section>
      <h1>أهلًا بيك يا بطل</h1>
      <p>أول تمرين بكرة. هات فوطة وإزازة مية، والباقي علينا.</p>
      <p><a href="index.html">ارجع للرئيسية</a></p>
      <img src="images/lifter.svg" alt="بطل رافع بار حديد فوق راسه" width="760" height="640">
    </section>
  </main>
</body>
</html>
~~~

مفيهاش [[form]]، فالتصميم خلّى البوستر ياخد العرض كله لوحده. متعملش صفحة فيها فورم مخفي أو فاضي عشان «الشكل يظبط».

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| الضغط على «الموبايل» مبيعملش حاجة | [[for]] غير الـ [[id]] | خليهم زي بعض، وكل id مرة واحدة في الصفحة |
| الزرار بيفتح صفحة مش موجودة | لسه معملتش [[welcome.html]]، أو اسمها مختلف | اعملها جنب [[index.html]] بنفس الاسم |
| حقل ناقص من الـ URL | مفيش عليه [[name]] | الـ id للـ label، والـ name للإرسال. الاتنين لازم |

~~~text الناتج (Chrome 159)
الضغط على كلمة «الموبايل»            focus راح لـ #phone
الإرسال والفورم فاضي                 وقف عند #name: "Please fill out this field."
إيميل من غير @                       "Please include an '@' in the email address. 'sara' is missing an '@'."
كتبت abc بالكيبورد في كلمة السر       "Please lengthen this text to 8 characters or more (you are currently using 3 characters)."
حطيت abc من الـ Console               validationMessage = ""   (minlength مبيشتغلش هنا)
الـ checkbox مش متعلّم                 "Please check this box if you want to proceed."
حقول من غير name: 0      كل input ليه label: 5 من 5

بعد الإرسال والفورم مليان:
welcome.html?name=سارة+علي&phone=01000000000&email=sara@example.com&password=abcd1234&terms=yes

عرض 360: scrollWidth = 360 في التلاتة     الـ validator: مفيش رسايل     axe: 0 violations
~~~` },
        { lvl: 'كبير', dir: "huroof-library", site: 1, pic: "huroof-library", t: R`موقع مكتبة متخيلة بـ HTML بس (٣ صفحات)`, what: R`«مكتبة الحروف» (اسم متخيل) مكتبة استعارة في الحي. المصمم رسم هويتها من مربعات ألوان وكروت فهرس زي بتوع درج المكتبة، وسلّمك التصميم والرسومات. عليك الموقع:
• الهيكل واحد في كل الصفحات: [[header]] فيه لينك باللوجو والاسم، و [[nav]] بتلات لينكات، وبعده [[main]]، وبعده [[footer]] بالمواعيد. ولينك الصفحة المفتوحة عليه [[aria-current="page"]].
• [[index.html]]: [[section]] الواجهة ([[div]] فيه [[h1]] وفقرة، وبعده صورة [[letters.svg]])، و section «اخترنالك الشهر ده» فيها تلات [[article]] (عنوان [[h3]] وغلاف وفقرة)، و section «القرّاء بيقولوا» فيها [[figure]] و [[blockquote]] و [[figcaption]].
• [[book.html]]: [[article]] واحد فيه الغلاف بنسختين ([[srcset]] و [[sizes]])، و [[h1]]، وفقرات، والاسم الإنجليزي جوه [[<bdi>]]، وفورم صغير بزرار «احجز نسخة».
• [[contact.html]]: عنوان وفقرة وفورم (الاسم، والإيميل، ورسالة في [[textarea]]).
• ومعاهم [[thanks.html]] صغيرة، الفورمين بيودّوا عليها.
يجمع الوحدة كلها.`, tree: R`huroof-library/ | فولدر الموقع كله
  index.html | الرئيسية
  book.html | كتاب الشهر
  contact.html | التواصل
  thanks.html | بتظهر بعد أي فورم من الاتنين | صفحة واحدة بتخدم فورمين، بدل صفحتين زي بعض
  css/ | ملفات الشكل
    site.css | التصميم، جاهز | الأربع صفحات بتشاور عليه. تغيّر الأصفر فيه مرة فيتغيّر في كلهم
  images/ | الصور
    logo.svg | حرف الـ ح، في هيدر كل صفحة
    letters.svg | الحروف والرف، في الرئيسية
    cover-300.svg | غلاف «ليالي البحر» بعرض 300 | الرقم في الاسم هو العرض: من غيره مش هتعرف أنهي نسخة من غير ما تفتحها
    cover-600.svg | نفس الغلاف بعرض 600، للشاشات الحادة
    kitchen.svg | غلاف «مطبخ ستي»
    stars.svg | غلاف «نجوم السطوح»`, done: R`كل الصفحات صفر errors في الـ validator، و axe صفر violations. وتقدر تتنقل في الموقع كله وتبعت الفورمين بالكيبورد بس. و [[aria-current]] على لينك الصفحة اللي انت فيها بس، وده اللي بيلوّن المربع الأصفر. وعلى عرض 360 مفيش scroll أفقي. وفي Network (Disable cache) غلاف [[book.html]] بيتحمّل [[cover-300.svg]] على كمبيوتر كثافته 1، و [[cover-600.svg]] على موبايل كثافته 3 من Device toolbar.`, ext: R`زوّد صفحة لكتاب تاني من اللي في الرئيسية بنفس هيكل [[book.html]]، ولينك ليها من الكارت بتاعه: كام ملف اتلمس؟ وزوّد لينك رابع في القايمة: كام ملف اتلمس المرة دي؟ وليه الفرق؟`, ready: R`الزرار بينزّل فولدر [[huroof-library]] وفيه [[css]] و [[images]]. فكّه واعمل جواه الأربع صفحات بإيدك. وفي كل صفحة، أول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]]: الصفحة اللي ناقصها السطر ده بتطلع بيضا.

~~~css css/site.css
/* تصميم مكتبة الحروف: مربعات ألوان، وكروت فهرس زي بتوع درج المكتبة. كل قاعدة بتمسك tag أو attribute. */
:root { --navy: #1c2340; --red: #c93a2b; --sun: #f5b82e; --sky: #dfe6ea; --soft: #4d5672; --rule: #b9c9d4 }
* { box-sizing: border-box }
body { display: flex; flex-direction: column; min-height: 100vh; margin: 0; background: var(--sky); color: var(--navy); font: 18px/1.75 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, h3, p, figure, blockquote { margin: 0 }
h1 { font-size: clamp(38px, 5.6vw, 68px); font-weight: 900; line-height: 1.2 }
h2 { font-size: 28px; font-weight: 900 }
h3 { font-size: 24px; line-height: 1.4 }
a { color: #a62a1d; font-weight: 700 }
:focus-visible { outline: 3px solid var(--red); outline-offset: 3px }

/* الهيدر: المربع الأصفر على الصفحة المفتوحة */
header { display: flex; flex-wrap: wrap; align-items: stretch; justify-content: space-between; padding-inline-end: max(0px, calc(50% - 560px)); background: #fff; border-bottom: 6px solid var(--navy) }
header > a { display: flex; align-items: center; gap: 14px; padding-inline-start: max(0px, calc(50vw - 560px)); color: var(--navy); font-size: 23px; font-weight: 900; text-decoration: none }
nav { display: flex; flex-wrap: wrap }
nav a { display: flex; align-items: center; padding: 14px 24px; color: var(--navy); font-weight: 600; text-decoration: none }
nav a:hover { background: var(--sky) }
nav a[aria-current="page"] { background: var(--sun); font-weight: 900 }

main { flex: 1; width: min(1120px, 100% - 40px); margin: 0 auto; padding-bottom: 64px }

/* الواجهة: كلام وصورة لازقين في بعض */
main > section:first-child { display: grid; grid-template-columns: 2fr 3fr; align-items: stretch; margin-bottom: 56px; background: #fff }
main > section:first-child div { align-self: center; padding: 34px 40px }
main > section:first-child p { margin-top: 16px; color: var(--soft); font-size: 20px }
main > section:first-child h1 { font-size: clamp(36px, 4.4vw, 52px) }
main > section:first-child img { width: 100%; height: 100%; object-fit: cover }

/* كروت الفهرس: سطور كراسة وخرم في النص */
section:has(> article) { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; margin-bottom: 60px }
section > h2 { grid-column: 1 / -1; padding-inline-start: 18px; border-inline-start: 14px solid var(--red); line-height: 1.3 }
section > article { display: grid; grid-template-columns: minmax(0, 1fr) 96px; gap: 0 18px; align-content: start; padding: 20px 20px 46px; background: radial-gradient(circle at 50% calc(100% - 22px), var(--sky) 8px, #0000 9px), linear-gradient(#e3837a, #e3837a) 0 64px / 100% 2px no-repeat, repeating-linear-gradient(#0000 0 31px, var(--rule) 31px 32px) 0 66px, #fff; background-repeat: no-repeat; box-shadow: 0 2px 0 #aebcc7, 5px 5px 0 #ccd6dd }
section > article img { grid-column: 2; grid-row: 1 / span 4; width: 96px; box-shadow: 4px 4px 0 #1c234033 }
section > article h3 { min-height: 46px; font-size: 22px }
section > article p { grid-column: 1; line-height: 32px; font-size: 17px }

/* رأي القارئ */
section:has(> figure) { display: grid; grid-template-columns: 1fr 2fr; gap: 20px 40px; align-items: start; padding: 40px; background: var(--navy); color: #fff }
section:has(> figure) h2 { grid-column: auto; border-color: var(--sun) }
blockquote { font-size: clamp(22px, 2.8vw, 30px); font-weight: 700; line-height: 1.55 }
figcaption { margin-top: 12px; color: var(--sun) }

/* صفحة الكتاب */
main > article { display: grid; grid-template-columns: 300px 1fr; gap: 0 60px; align-content: start; margin-top: 56px; padding: 44px; background: #fff }
main > article > img { grid-row: 1 / span 9; box-shadow: 14px 14px 0 var(--sun) }
main > article > * { grid-column: 2 }
main > article > img { grid-column: 1 }
main > article p { margin-top: 14px }
main > article h1 + p { color: #a62a1d; font-weight: 700 }
bdi { font-family: "Times New Roman", serif; font-style: italic; font-size: 1.12em }

/* الفورم */
main > h1 { margin-top: 56px }
main > h1 ~ p { max-width: 56ch; margin-top: 12px; font-size: 20px }
form { display: grid; gap: 16px; max-width: 600px; margin-top: 28px; padding: 28px; background: #fff; border-inline-start: 14px solid var(--sun) }
article form { padding: 20px 22px; background: var(--sky) }
article form p { margin: 0 }
label { display: block; font-weight: 700 }
input, textarea { width: 100%; padding: 10px 13px; border: 2px solid #6d7893; border-radius: 0; background: #fff; color: inherit; font: inherit }
input[dir="ltr"] { text-align: left }
button { justify-self: start; padding: 12px 34px; border: 0; background: var(--navy); color: #fff; font: inherit; font-weight: 700; cursor: pointer }
button:hover { background: var(--red) }

footer { padding: 24px max(20px, calc(50% - 560px)); background: var(--navy); color: #e6ebf2 }

@media (max-width: 1000px) {
  main > section:first-child { grid-template-columns: 1fr }
  section:has(> article) { grid-template-columns: 1fr 1fr }
  main > article { grid-template-columns: 220px 1fr; gap: 0 40px; padding: 30px }
}
@media (max-width: 680px) {
  header > a { padding-inline-end: 20px }
  nav { width: 100%; border-top: 2px solid var(--sky) }
  nav a { flex: 1; justify-content: center; padding: 10px 8px }
  main > section:first-child, section:has(> article), section:has(> figure), main > article { grid-template-columns: 1fr }
  main > section:first-child { margin: 0 -20px 40px }
  main > section:first-child div { padding: 28px 20px }
  section:has(> figure) { padding: 28px 22px }
  main > article { margin-top: 24px; padding: 24px 20px }
  main > article > *, main > article > img { grid-column: 1; grid-row: auto }
  main > article > img { width: 200px; margin-bottom: 34px }
  main > h1 { margin-top: 32px }
  form { padding: 20px 18px }
}
~~~

~~~svg images/cover-300.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" width="300" height="450">
  <rect width="300" height="450" fill="#1c2340"/><circle cx="206" cy="112" r="52" fill="#f5b82e"/>
  <g fill="#fbfaf5"><circle cx="50" cy="60" r="3"/><circle cx="110" cy="96" r="2"/><circle cx="70" cy="150" r="3"/><circle cx="262" cy="36" r="2"/><circle cx="140" cy="40" r="3"/></g>
  <path d="M132 232h12V150h6v82h20z" fill="#fbfaf5"/><path d="M156 156l54 66h-54z" fill="#c93a2b"/><path d="M144 164l-42 58h42z" fill="#fbfaf5"/><path d="M84 236h132l-20 32h-90z" fill="#fbfaf5"/>
  <path d="M0 258q25-16 50 0t50 0 50 0 50 0 50 0 50 0v192H0z" fill="#3c6d8f"/><path d="M0 300q25-16 50 0t50 0 50 0 50 0 50 0 50 0v150H0z" fill="#8fb3c9"/><path d="M0 344q25-16 50 0t50 0 50 0 50 0 50 0 50 0v106H0z" fill="#fbfaf5"/>
  <path d="M40 384h220v12H40zM90 410h120v7H90z" fill="#1c2340"/>
</svg>
~~~

~~~svg images/cover-600.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" width="600" height="900">
  <rect width="300" height="450" fill="#1c2340"/><circle cx="206" cy="112" r="52" fill="#f5b82e"/>
  <g fill="#fbfaf5"><circle cx="50" cy="60" r="3"/><circle cx="110" cy="96" r="2"/><circle cx="70" cy="150" r="3"/><circle cx="262" cy="36" r="2"/><circle cx="140" cy="40" r="3"/></g>
  <path d="M132 232h12V150h6v82h20z" fill="#fbfaf5"/><path d="M156 156l54 66h-54z" fill="#c93a2b"/><path d="M144 164l-42 58h42z" fill="#fbfaf5"/><path d="M84 236h132l-20 32h-90z" fill="#fbfaf5"/>
  <path d="M0 258q25-16 50 0t50 0 50 0 50 0 50 0 50 0v192H0z" fill="#3c6d8f"/><path d="M0 300q25-16 50 0t50 0 50 0 50 0 50 0 50 0v150H0z" fill="#8fb3c9"/><path d="M0 344q25-16 50 0t50 0 50 0 50 0 50 0 50 0v106H0z" fill="#fbfaf5"/>
  <path d="M40 384h220v12H40zM90 410h120v7H90z" fill="#1c2340"/>
</svg>
~~~

~~~svg images/kitchen.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" width="300" height="450">
  <rect width="300" height="450" fill="#c93a2b"/><path d="M0 330h300v120H0z" fill="#fbfaf5"/>
  <path d="M66 190h168v92q0 34-34 34H100q-34 0-34-34z" fill="#1c2340"/><path d="M52 176h196v18H52z" fill="#f5b82e"/><path d="M138 160h24v16h-24z" fill="#f5b82e"/><path d="M40 214h26v22H40zM234 214h26v22h-26z" fill="#1c2340"/><path d="M96 228h108M96 250h70" stroke="#8fb3c9" stroke-width="8" stroke-linecap="round"/>
  <path d="M110 144c-22-26 20-34 0-66M150 138c-22-26 20-34 0-66M190 144c-22-26 20-34 0-66" stroke="#fbfaf5" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M40 364h220v12H40zM90 392h120v7H90z" fill="#1c2340"/>
</svg>
~~~

~~~svg images/letters.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 440" width="800" height="440">
  <g transform="translate(600 0)"><rect width="200" height="200" fill="#c93a2b"/><path d="M52 62q60-26 102 6M154 68c-70 4-104 34-104 66 0 28 30 42 88 38" fill="none" stroke="#fbfaf5" stroke-width="24"/></g><g transform="translate(400 0)"><rect width="200" height="200" fill="#f5b82e"/><path d="M136 56c12 68-14 106-86 110" fill="none" stroke="#1c2340" stroke-width="24"/></g><g transform="translate(200 0)"><rect width="200" height="200" fill="#1c2340"/><circle cx="116" cy="82" r="30" fill="none" stroke="#f5b82e" stroke-width="24"/><path d="M146 82c4 56-34 88-98 86" fill="none" stroke="#f5b82e" stroke-width="24"/></g><g transform="translate(0 0)"><rect width="200" height="200" fill="#8fb3c9"/><circle cx="132" cy="100" r="25" fill="none" stroke="#1c2340" stroke-width="22"/><path d="M157 100v24c0 24-18 32-44 32H70c-24 0-32-14-30-38" fill="none" stroke="#1c2340" stroke-width="22"/><circle cx="132" cy="44" r="13" fill="#1c2340"/></g>
  <path d="M0 200h800v200H0z" fill="#dfe6ea"/><path d="M0 400h800v40H0z" fill="#1c2340"/>
  <g><path d="M40 362h230v38H40z" fill="#c93a2b"/><path d="M40 371h22v20H40zM240 362h12v38h-12z" fill="#fbfaf5"/><path d="M62 326h200v36H62z" fill="#1c2340"/><path d="M80 326h10v36H80z" fill="#f5b82e"/><path d="M52 292h190v34H52z" fill="#f5b82e"/><path d="M52 300h20v18H52z" fill="#fbfaf5"/></g>
  <g><path d="M318 400V244h44v156z" fill="#1c2340"/><path d="M318 270h44M318 374h44" stroke="#f5b82e" stroke-width="7"/><path d="M366 400V226h34v174z" fill="#c93a2b"/><path d="M404 400V258h50v142z" fill="#fbfaf5"/><path d="M418 282h22v50h-22z" fill="#c93a2b"/><path d="M462 400l36-150 38 9-34 141z" fill="#8fb3c9"/></g>
  <g><circle cx="646" cy="296" r="44" fill="#d99b73"/><path d="M600 292c-6-58 30-66 50-64 34 2 50 26 42 66-12-20-26-26-46-26s-36 8-46 24z" fill="#1c2340"/><path d="M566 400c0-42 30-60 80-60s80 18 80 60z" fill="#f5b82e"/><path d="M646 360l-66-18v52l66 14 66-14v-52z" fill="#fbfaf5"/><path d="M646 360v48M592 358l42 11M592 372l42 11M700 358l-42 11M700 372l-42 11" stroke="#8fb3c9" stroke-width="4"/><path d="M628 296q4 4 8 0M656 296q4 4 8 0M636 316q10 6 20 0" stroke="#1c2340" stroke-width="4" fill="none" stroke-linecap="round"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" fill="#c93a2b"/><g transform="translate(0 3) scale(.31)"><path d="M52 62q60-26 102 6M154 68c-70 4-104 34-104 66 0 28 30 42 88 38" fill="none" stroke="#fbfaf5" stroke-width="24"/></g>
</svg>
~~~

~~~svg images/stars.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 450" width="300" height="450">
  <rect width="300" height="450" fill="#f5b82e"/><circle cx="150" cy="170" r="112" fill="#1c2340"/><g stroke="#8fb3c9" stroke-width="3" fill="none"><path d="M84 132l42 26 40-34 48 30-18 54-58 4"/></g><g fill="#fbfaf5"><circle cx="84" cy="132" r="8"/><circle cx="126" cy="158" r="6"/><circle cx="166" cy="124" r="9"/><circle cx="214" cy="154" r="7"/><circle cx="196" cy="208" r="6"/><circle cx="138" cy="212" r="9"/></g>
  <path d="M0 330h64v-34h52v34h36v-20h60v20h88v120H0z" fill="#c93a2b"/><path d="M160 310l34-64" stroke="#fbfaf5" stroke-width="12" stroke-linecap="round"/><path d="M172 288l14 26M172 288l-22 20" stroke="#1c2340" stroke-width="6"/>
  <path d="M40 366h220v12H40zM90 392h120v7H90z" fill="#fbfaf5"/>
</svg>
~~~`, sol: R`## ترتيب الشغل

1. اكتب [[index.html]] بالـ header والـ nav والـ footer الأول، وافتحها: لو المربع الأصفر ظهر على «الرئيسية» يبقى الهيكل مظبوط.
2. انسخها لـ [[book.html]] و [[contact.html]] و [[thanks.html]]، وغيّر في كل واحدة تلات حاجات بس: الـ [[<title>]]، ومكان [[aria-current]]، واللي جوه [[<main>]]. كده الأجزاء المشتركة متطابقة.
3. املا الصفحات واحدة واحدة.
4. الغلاف بنسختين في الآخر، بعد ما الصفحة تشتغل بنسخة واحدة.

## الرئيسية

~~~live 760 820 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>مكتبة الحروف</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> مكتبة الحروف</a>
    <nav aria-label="صفحات الموقع">
      <a href="index.html" aria-current="page">الرئيسية</a>
      <a href="book.html">كتاب الشهر</a>
      <a href="contact.html">تواصل</a>
    </nav>
  </header>
  <main>
    <section>
      <div>
        <h1>كتب تتقري، مش تتحط على الرف</h1>
        <p>مكتبة صغيرة في الحي: ألفين كتاب، وركن للأطفال، والاستعارة ببلاش.</p>
      </div>
      <img src="images/letters.svg" alt="حروف ح و ر و و و ف على مربعات ملونة، وتحتها كتب وبنت بتقرا" width="800" height="440">
    </section>

    <section>
      <h2>اخترنالك الشهر ده</h2>
      <article>
        <h3>ليالي البحر</h3>
        <img src="images/cover-300.svg" alt="غلاف ليالي البحر: مركب شراع تحت قمر أصفر" width="300" height="450">
        <p>رواية عن صياد بيرجع لقريته بعد عشرين سنة.</p>
        <p><a href="book.html">تفاصيل الكتاب</a></p>
      </article>
      <article>
        <h3>مطبخ ستي</h3>
        <img src="images/kitchen.svg" alt="غلاف مطبخ ستي: حلة على النار طالع منها بخار" width="300" height="450">
        <p>٨٠ وصفة بيتي مكتوبة زي ما الجدات بيحكوها.</p>
      </article>
      <article>
        <h3>نجوم السطوح</h3>
        <img src="images/stars.svg" alt="غلاف نجوم السطوح: تليسكوب على سطح بيت وفوقه نجوم" width="300" height="450">
        <p>كتاب فلك للصغيرين، بالرسومات.</p>
      </article>
    </section>

    <section>
      <h2>القرّاء بيقولوا</h2>
      <figure>
        <blockquote>
          <p>بقيت أعدّي على المكتبة كل يوم بعد الشغل. الكتب نضيفة والمكان هادي.</p>
        </blockquote>
        <figcaption>حسن، عضو من سنة</figcaption>
      </figure>
    </section>
  </main>
  <footer>
    <p>مكتبة الحروف (اسم متخيل). مفتوحين كل يوم من ١٠ الصبح لـ ١٠ بالليل.</p>
  </footer>
</body>
</html>
~~~

- كل كتاب [[<article>]] لأنه حتة كاملة لوحدها: تتنقل لصفحة تانية وتفضل مفهومة. والتصميم بيلبّسها كارت فهرس بسطور وخرم.
- العنوان جوه الـ article قبل الصورة: قارئ الشاشة بيسمع اسم الكتاب وبعده وصف غلافه. والتصميم هو اللي حط الغلاف على الناحية التانية.
- الرأي [[<figure>]]: الكلام المنقول في [[<blockquote>]]، واسم اللي قاله في [[<figcaption>]].

## صفحة الكتاب

ابدأ بغلاف واحد:

~~~live 620 860 book.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ليالي البحر | مكتبة الحروف</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> مكتبة الحروف</a>
    <nav aria-label="صفحات الموقع">
      <a href="index.html">الرئيسية</a>
      <a href="book.html" aria-current="page">كتاب الشهر</a>
      <a href="contact.html">تواصل</a>
    </nav>
  </header>
  <main>
    <article>
      <img src="images/cover-300.svg" alt="غلاف ليالي البحر: مركب شراع تحت قمر أصفر" width="300" height="450">
      <h1>ليالي البحر</h1>
      <p>يوسف عادل، ٢٤٠ صفحة</p>
      <p>صياد بيرجع لقريته بعد عشرين سنة، ويلاقي البحر زي ما هو والناس اتغيرت. كل فصل ليلة، وكل ليلة حكاية من اللي سابهم.</p>
      <p>الرواية اتترجمت للإنجليزي باسم <bdi>Nights of the Sea</bdi> سنة ٢٠٢٤.</p>
      <form action="thanks.html">
        <p>
          <label for="member">اسمك</label>
          <input id="member" name="member" autocomplete="name" required>
        </p>
        <button>احجز نسخة</button>
      </form>
    </article>
  </main>
  <footer>
    <p>مكتبة الحروف (اسم متخيل). مفتوحين كل يوم من ١٠ الصبح لـ ١٠ بالليل.</p>
  </footer>
</body>
</html>
~~~

- [[<bdi>]] حوالين الاسم الإنجليزي، زي مشروع صفحة 404.
- «احجز نسخة» زرار جوه فورم: محتاجين اسم اللي بيحجز، والإرسال فعل. لو كانت بتودّي لصفحة وبس كانت تبقى لينك.

وبعدين خلّي المتصفح يختار الغلاف: بدّل الـ [[<img>]] بدي:

~~~html الغلاف بنسختين
<img src="images/cover-300.svg"
     srcset="images/cover-300.svg 300w, images/cover-600.svg 600w"
     sizes="(max-width: 680px) 200px, 300px"
     alt="غلاف ليالي البحر: مركب شراع تحت قمر أصفر" width="300" height="450">
~~~

- [[srcset]] بيقول للمتصفح عندي نسختين وعرض كل واحدة.
- [[sizes]] بيقول الصورة هتتعرض بعرض قد إيه: 200px على شاشة عرضها 680 أو أقل، و 300px على الأكبر. ودول المقاسين اللي المصمم حاططهم. المتصفح بيضرب المقاس في كثافة الشاشة ويختار أصغر ملف يكفي.

**فخ قسته وانا بحل:** كنت متوقع إن الموبايل هياخد الملف الأصغر دايمًا. اللي حصل في Chrome: موبايل عرضه 360 وكثافته 3 (زي أغلب الموبايلات) خد [[cover-600.svg]]، لأنه محتاج 200 × 3 = 600 بكسل حقيقي. وكمبيوتر كثافته 1 خد [[cover-300.svg]].

**وفخ تاني:** كنت كاتب الأول [[sizes="300px"]] من غير شرط الموبايل. موبايل كثافته 1.5 خد 600 وهو محتاج 300 بس، لأني كدبت عليه في المقاس. لما كتبت الـ 200px خد 300. خلّي [[sizes]] يقول العرض الحقيقي اللي في التصميم.

> الغلاف هنا SVG عشان الملف يبقى صغير وتشوف كوده، والـ SVG بيكبر من غير ما يغبّش فمش محتاج نسختين في الحقيقة. في موقع حقيقي النسختين دول بيبقوا JPG أو WebP، ونفس السطور بالظبط.

## التواصل، والشكر

~~~live 700 760 contact.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>تواصل | مكتبة الحروف</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> مكتبة الحروف</a>
    <nav aria-label="صفحات الموقع">
      <a href="index.html">الرئيسية</a>
      <a href="book.html">كتاب الشهر</a>
      <a href="contact.html" aria-current="page">تواصل</a>
    </nav>
  </header>
  <main>
    <h1>تواصل معانا</h1>
    <p>عايز كتاب مش عندنا، أو تتبرع بكتب قريتها؟ اكتبلنا.</p>
    <form action="thanks.html">
      <p>
        <label for="name">اسمك</label>
        <input id="name" name="name" autocomplete="name" required>
      </p>
      <p>
        <label for="email">الإيميل</label>
        <input id="email" name="email" type="email" autocomplete="email" dir="ltr" required>
      </p>
      <p>
        <label for="msg">رسالتك</label>
        <textarea id="msg" name="msg" rows="4" required></textarea>
      </p>
      <button>ابعت</button>
    </form>
  </main>
  <footer>
    <p>مكتبة الحروف (اسم متخيل). مفتوحين كل يوم من ١٠ الصبح لـ ١٠ بالليل.</p>
  </footer>
</body>
</html>
~~~

~~~html thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>وصلتنا رسالتك | مكتبة الحروف</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <a href="index.html"><img src="images/logo.svg" alt="" width="64" height="64"> مكتبة الحروف</a>
    <nav aria-label="صفحات الموقع">
      <a href="index.html">الرئيسية</a>
      <a href="book.html">كتاب الشهر</a>
      <a href="contact.html">تواصل</a>
    </nav>
  </header>
  <main>
    <h1>وصلتنا</h1>
    <p>هنرد عليك النهارده. لو حجزت كتاب، هنشيلهولك تلات أيام على مكتب الاستقبال.</p>
    <p><a href="index.html">ارجع للرئيسية</a></p>
  </main>
  <footer>
    <p>مكتبة الحروف (اسم متخيل). مفتوحين كل يوم من ١٠ الصبح لـ ١٠ بالليل.</p>
  </footer>
</body>
</html>
~~~

## الغلطات اللي بتقابلك هنا

| اللي ظهر | السبب | الحل |
|---|---|---|
| المربع الأصفر على «الرئيسية» في كل الصفحات | نسخت الهيدر ومنقلتش [[aria-current]] | في كل صفحة، على لينكها هي بس |
| الكتب نازلة تحت بعض بأغلفة كبيرة، ومن غير كروت | الـ [[article]] متلفوف في [[div]] جوه الـ section | خليهم أولاد الـ [[section]] على طول |
| الغلاف مش ظاهر، ومكانه الـ alt | مسار غلط في [[srcset]]: المتصفح بيستخدمه بدل الـ [[src]] ومش بيرجع له لو الملف مش موجود | نفس مسار الـ src بالظبط، وبعده مسافة والعرض [[300w]] |

~~~text الناتج (Chrome 159)
                 aria-current     عناوين                     scrollWidth على 360
index.html       الرئيسية          h1 ، 2×h2 ، 3×h3          360
book.html        كتاب الشهر        h1                        360
contact.html     تواصل             h1                        360
thanks.html      (مفيش)            h1                        360
الـ validator: مفيش رسايل في الأربعة      axe: 0 violations في الأربعة
landmarks في كلهم: banner navigation main contentinfo

غلاف book.html:
  1280 × كثافة 1     cover-300.svg   معروض 300px
  360 × كثافة 1.5    cover-300.svg   معروض 200px   (ومع sizes="300px" خد cover-600.svg)
  360 × كثافة 3      cover-600.svg   معروض 200px
~~~

**جرّب Network بنفسك:** في DevTools افتح Device toolbar واختار موبايل (DPR 3)، وعلّم Disable cache، واعمل Refresh: هتلاقي [[cover-600.svg]]. ارجع لعرض الكمبيوتر و Refresh: [[cover-300.svg]].` },
        { lvl: 'فكرة', dir: "my-portfolio", site: 1, pic: "my-portfolio", t: R`صفحتك انت: بورتفوليو HTML`, what: R`صفحة عنك: مين انت، وشغلك، والمهارات، وتواصل. الكلام كله منك، والتصميم المرة دي محايد: هياخد لونك وصورك. انت اللي بتختار الأجزاء وترتيبها.
• أول [[section]] في الـ [[main]]: [[div]] فيه [[h1]] باسمك وفقرة بتقول بتعمل إيه، وبعده صورتك.
• كل جزء بعد كده [[section]] بـ [[id]] و [[h2]]. وكل مشروع [[article]]: صورة للصفحة، و [[h3]]، وفقرة، ولينك.
• التواصل: لينك [[mailto:]]، وفورم صغير بيروح [[thanks.html]].
• في أول [[css/site.css]] سطر فيه لونين ([[--accent]] و [[--accent-dark]]). غيّرهم للونك، وسيب باقي الملف.
• بدّل [[images/me.svg]] وصور الشغل بصورك. لو الصورة JPG غيّر الاسم في الـ [[src]] كمان.`, tree: R`my-portfolio/ | فولدر صفحتك
  index.html | الصفحة كلها | ملف واحد كفاية: اللي بيدوّر عليك هيقرا دقيقة، مش هيتنقل بين صفحات
  thanks.html | بتظهر بعد ما حد يبعتلك
  css/ | ملفات الشكل
    site.css | تصميم محايد، ولونك في أول سطرين منه
  images/ | الصور، وكلها بتتبدّل بصورك
    me.svg | صورتك | طولية (360×420)، فاختار صورة واقفة
    work-menu.svg | صورة أول مشروع | صوّر الصفحة نفسها بعد ما تخلّصها، بنسبة 3 لـ 2
    work-clinic.svg | صورة تاني مشروع`, done: R`الـ validator و axe نضاف، وفيه h1 واحد، وكل لينك خارجي عليه [[rel="noopener noreferrer"]]، واللون لونك، ومفيش ولا كلمة باقية من النسخة النموذجية. وواحد صاحبك فتحها من الموبايل وعرف في عشر ثواني انت مين وعملت إيه.`, ext: R`زوّد نسخة إنجليزي بـ [[lang="en" dir="ltr"]] ولينك بين النسختين بـ [[hreflang]]، وارفعها على GitHub Pages برابط حقيقي.`, ready: R`الزرار بينزّل فولدر [[my-portfolio]] وفيه التصميم وتلات رسومات مؤقتة عشان تبدأ على طول. فكّه، واعمل [[index.html]] و [[thanks.html]] بإيدك، واكتب كلامك قبل ما تفتح الحل. وفي كل صفحة، أول سطر بعد الـ [[<title>]] هو [[<link rel="stylesheet" href="css/site.css">]]: الصفحة اللي ناقصها السطر ده بتطلع بيضا.

~~~css css/site.css
/* تصميم محايد لصفحتك: غيّر السطرين الجايين بس، والصفحة كلها تاخد لونك. القواعد بتمسك tags، مش classes. */
:root { --accent: #2456a6; --accent-dark: #173c78;
  --ink: #22262e; --soft: #585f6b; --line: #d9dee3; --bg: #fbfbfa }
* { box-sizing: border-box }
html { scroll-behavior: smooth }
body { max-width: 1040px; margin: 0 auto; padding: 0 24px; background: var(--bg); color: var(--ink); font: 18px/1.8 "Segoe UI", Tahoma, sans-serif }
img { display: block; max-width: 100%; height: auto }
h1, h2, h3, p { margin: 0 }
a { color: var(--accent-dark); font-weight: 600; text-underline-offset: 5px }
a:hover { color: var(--accent) }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 4px }

header { display: flex; justify-content: flex-end; padding: 22px 0 }
nav { display: flex; flex-wrap: wrap; gap: 4px 26px }
nav a { color: var(--ink); text-decoration: none; border-bottom: 2px solid var(--accent) }

/* أول section: الاسم بعرض الصفحة، والصورة عليها مربع اللون */
main > section:first-child { display: grid; grid-template-columns: 1fr 300px; align-items: end; gap: 0 56px; padding: 26px 0 72px }
h1 { font-size: clamp(56px, 11vw, 132px); font-weight: 900; line-height: 1.05; letter-spacing: 0 }
main > section:first-child p { max-width: 34ch; margin-top: 22px; color: var(--soft); font-size: 22px }
main > section:first-child img { width: 100%; border-bottom: 22px solid var(--accent) }

/* باقي الأجزاء: اسم الجزء في عمود، ومحتواه في عمود */
main > section:not(:first-child) { display: grid; grid-template-columns: 200px 1fr; gap: 30px 56px; padding: 46px 0; border-top: 2px solid var(--ink) }
main > section > h2 { grid-row: 1; font-size: 22px; line-height: 1.5 }
main > section:not(:first-child) > :not(h2) { grid-column: 2 }

/* مشروع */
article { display: grid; grid-template-columns: 1fr 260px; gap: 4px 34px; align-content: start }
article + article { padding-top: 30px; border-top: 1px solid var(--line) }
article img { grid-column: 2; grid-row: 1 / span 3; width: 100% }
article h3 { font-size: 27px; line-height: 1.4 }
article p { color: var(--soft) }

/* المهارات: سطور متتالية */
section:not(:has(article, form, img)) p { padding-bottom: 16px; border-bottom: 1px solid var(--line); font-size: 20px }
section:not(:has(article, form, img)) p:last-child { padding: 0; border: 0 }

form { display: grid; gap: 16px; max-width: 520px }
label { display: block; font-weight: 600 }
input, textarea { width: 100%; margin-top: 4px; padding: 10px 12px; border: 1px solid #7c8490; border-radius: 4px; background: #fff; color: inherit; font: inherit }
input[dir="ltr"] { text-align: left }
button { justify-self: start; padding: 11px 36px; border: 0; border-radius: 4px; background: var(--accent-dark); color: #fff; font: inherit; font-weight: 700; cursor: pointer }
button:hover { background: var(--accent) }

footer { padding: 26px 0 40px; border-top: 1px solid var(--line); color: var(--soft); font-size: 16px }

@media (max-width: 760px) {
  body { padding: 0 18px }
  main > section:first-child { grid-template-columns: 1fr; gap: 28px; padding-bottom: 44px }
  main > section:first-child img { width: 220px }
  main > section:not(:first-child) { grid-template-columns: 1fr; gap: 22px; padding: 32px 0 }
  main > section > h2 { grid-row: auto }
  main > section:not(:first-child) > :not(h2) { grid-column: 1 }
  article { grid-template-columns: 1fr }
  article img { grid-column: 1; grid-row: auto; margin-bottom: 10px }
}
~~~

~~~svg images/me.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 420" width="360" height="420">
  <rect width="360" height="420" fill="#d9dee3"/><path d="M0 300h360v120H0z" fill="#c3cbd3"/>
  <path d="M92 420c-24-130-18-298 88-302 106 4 112 172 88 302z" fill="#3a3f4b"/><path d="M40 420c4-78 62-112 140-112s136 34 140 112z" fill="#2456a6"/><path d="M146 262h68v52q-34 34-68 0z" fill="#c78f6c"/><ellipse cx="180" cy="206" rx="58" ry="72" fill="#dba987"/><path d="M118 208c-4-66 26-86 66-86 38 0 62 24 58 84-24-10-44-30-54-52-12 26-40 46-70 54z" fill="#3a3f4b"/>
  <circle cx="158" cy="208" r="5" fill="#22262e"/><circle cx="204" cy="208" r="5" fill="#22262e"/><path d="M160 238q20 16 40 0" fill="none" stroke="#22262e" stroke-width="5" stroke-linecap="round"/><path d="M144 304l36 36 36-36" fill="none" stroke="#fff" stroke-width="8"/>
</svg>
~~~

~~~svg images/work-clinic.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" width="480" height="320">
  <rect width="480" height="320" fill="#d9dee3"/><rect x="40" y="34" width="400" height="260" rx="8" fill="#fff"/><path d="M48 34h384a8 8 0 0 1 8 8v18H40V42a8 8 0 0 1 8-8z" fill="#3a3f4b"/><g fill="#d9dee3"><circle cx="58" cy="47" r="4"/><circle cx="72" cy="47" r="4"/><circle cx="86" cy="47" r="4"/></g><path d="M40 60h400v110q-200 50-400 0z" fill="#dff0e8"/><circle cx="130" cy="122" r="40" fill="#a9d8c8"/><path d="M108 112c0-20 14-24 22-20 8-4 22 0 22 20 0 18-8 22-9 36-2 8-8 6-9-2-1-8-7-8-8 0-1 8-7 10-9 2-1-14-9-18-9-36z" fill="#fff"/><path d="M270 96h130M310 114h90" stroke="#173b3f" stroke-width="10"/><rect x="346" y="130" width="54" height="16" rx="6" fill="#b8404b"/><path d="M40 218h400v68a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z" fill="#b8404b"/><g fill="#fff"><rect x="376" y="234" width="20" height="20" rx="6"/><rect x="252" y="234" width="20" height="20" rx="6"/><rect x="128" y="234" width="20" height="20" rx="6"/><path d="M330 264h66v6h-66zM206 264h66v6h-66zM82 264h66v6H82z"/></g>
</svg>
~~~

~~~svg images/work-menu.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" width="480" height="320">
  <rect width="480" height="320" fill="#d9dee3"/><rect x="40" y="34" width="400" height="260" rx="8" fill="#fff"/><path d="M48 34h384a8 8 0 0 1 8 8v18H40V42a8 8 0 0 1 8-8z" fill="#3a3f4b"/><g fill="#d9dee3"><circle cx="58" cy="47" r="4"/><circle cx="72" cy="47" r="4"/><circle cx="86" cy="47" r="4"/></g><path d="M40 60h400v226a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z" fill="#e9e2cb"/><rect x="256" y="84" width="150" height="186" fill="#39451c"/><rect x="74" y="84" width="182" height="186" fill="#fdfbf1"/><ellipse cx="331" cy="140" rx="17" ry="24" fill="#a9bb4f"/><path d="M292 190h78M306 206h50" stroke="#fff" stroke-width="8"/><g stroke="#5d7030" stroke-width="7"><path d="M190 108h46M196 186h40"/></g><g stroke="#b9b48f" stroke-width="5"><path d="M94 130h142M94 146h142M94 162h142M94 208h142M94 224h142M94 240h142"/></g>
</svg>
~~~`, sol: R`دي نسخة نموذجية لواحدة متخيلة اسمها «نور حسام»، عشان تشوف شكل الحل. صفحتك هتبقى بكلامك وشغلك ولونك.

~~~live 760 860 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>نور حسام: مطوّرة واجهات</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <nav aria-label="أجزاء الصفحة">
      <a href="#work">شغلي</a>
      <a href="#skills">المهارات</a>
      <a href="#contact">تواصل</a>
    </nav>
  </header>

  <main>
    <section>
      <div>
        <h1>نور حسام</h1>
        <p>بعمل صفحات ويب سريعة وسهلة لأي حد، حتى اللي بيستخدم قارئ شاشة. بتعلّم HTML و CSS من ٣ شهور.</p>
      </div>
      <img src="images/me.svg" alt="نور حسام" width="360" height="420">
    </section>

    <section id="work">
      <h2>شغلي</h2>
      <article>
        <img src="images/work-menu.svg" alt="صفحة منيو أخضر مفتوح على صفحتين" width="480" height="320">
        <h3>منيو مطعم الزيتونة</h3>
        <p>منيو يتفتح من الموبايل، والطلب بيوصل بفورم من خانة واحدة. صفر errors في الـ validator.</p>
        <p><a href="https://example.com/zaytouna" target="_blank" rel="noopener noreferrer">شوف الصفحة</a></p>
      </article>
      <article>
        <img src="images/work-clinic.svg" alt="صفحة عيادة أسنان فيها سنة مبتسمة" width="480" height="320">
        <h3>عيادة ابتسامة</h3>
        <p>صفحة هبوط من ٧ أجزاء، والـ nav بيودّي لكل جزء.</p>
        <p><a href="https://example.com/smile" target="_blank" rel="noopener noreferrer">شوف الصفحة</a></p>
      </article>
    </section>

    <section id="skills">
      <h2>المهارات</h2>
      <p>HTML بالمعنى الصح: landmarks وعناوين مترتبة</p>
      <p>فورم بـ labels، والمتصفح بيفحص اللي اتكتب</p>
      <p>الترمنال، و VS Code، والـ validator</p>
    </section>

    <section id="contact">
      <h2>تواصل</h2>
      <p>ابعتلي على <a href="mailto:nour@example.com">nour@example.com</a>، أو من هنا:</p>
      <form action="thanks.html">
        <p>
          <label for="from">إيميلك</label>
          <input id="from" name="from" type="email" autocomplete="email" dir="ltr" required>
        </p>
        <p>
          <label for="msg">الرسالة</label>
          <textarea id="msg" name="msg" rows="4" required></textarea>
        </p>
        <button>ابعت</button>
      </form>
    </section>
  </main>

  <footer>
    <p>© ٢٠٢٦ نور حسام (اسم متخيل)</p>
  </footer>
</body>
</html>
~~~

**هتشوف إيه:** الاسم بعرض الصفحة وجنبه الصورة على خط بلونها، وبعده «شغلي» فيه مشروعين كل واحد بصورة صفحته، والمهارات سطور، وفي الآخر إيميل وفورم.

**ليه الترتيب ده:** اللي بيفتح بورتفوليو (حد بيدوّر على مطوّر) عاوز يعرف ٣ حاجات بسرعة: انت مين، وعملت إيه، وإزاي يكلّمك. والمشاريع قبل المهارات، لأن الشغل اللي يتشاف بيقنع أكتر من لستة كلمات. و «شغلي» فيه المشاريع اللي عملتها في الوحدة دي فعلًا.

**التفاصيل:**

- كل مشروع [[<article>]] بـ [[<h3>]]، تحت [[<h2>]] «شغلي».
- وصف المشروع بيقول حاجة تتقاس («صفر errors في الـ validator») مش «صفحة احترافية». أي حد يقدر يكتب التانية.
- اللينكات اللي برّه الموقع عليها [[target="_blank"]] (تفتح في تاب جديد) و [[rel="noopener noreferrer"]]: [[noopener]] بيمنع الصفحة التانية تتحكم في التاب بتاعك، و [[noreferrer]] مبيقولهاش انت جاي منين. المتصفحات الجديدة بتعمل noopener لوحدها مع [[_blank]]، بس كتابتها بتضمن ده في أي متصفح.
- [[mailto:]] بيفتح برنامج الإيميل عند الزائر. والدومين [[example.com]] محجوز للأمثلة: في صفحتك حط بتوعك.
- الفورم بيوصل [[thanks.html]] بس، ومبيبعتلكش حاجة: الرسالة محتاجة سيرفر يستلمها. في وحدات الفورم هتشوف إزاي توصّله بخدمة. لحد ما ده يحصل خلي الـ [[mailto:]] موجود، عشان محدش يكتب رسالة وتضيع.

## صفحة الشكر

~~~html thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>وصلت، شكرًا | نور حسام</title>
  <link rel="stylesheet" href="css/site.css">
</head>
<body>
  <header>
    <nav aria-label="الموقع">
      <a href="index.html">ارجع للصفحة</a>
    </nav>
  </header>
  <main>
    <section>
      <div>
        <h1>وصلت</h1>
        <p>شكرًا إنك كتبت. هرد عليك خلال يومين.</p>
      </div>
      <img src="images/me.svg" alt="نور حسام" width="360" height="420">
    </section>
  </main>
  <footer>
    <p>© ٢٠٢٦ نور حسام (اسم متخيل)</p>
  </footer>
</body>
</html>
~~~

## خلّيها بتاعتك، بالترتيب

1. اكتب كلامك في [[index.html]] الأول وانت شايف الصور المؤقتة.
2. غيّر [[--accent]] و [[--accent-dark]]. التاني هو لون الزرار واللينكات، فلازم يبقى غامق: كلام أبيض عليه لازم يتقري. DevTools بيقولك نسبة التباين لما تدوس على مربع اللون، والمطلوب 4.5 أو أكتر.
3. بدّل الصور، وبعدها راجع كل [[alt]] و [[width]] و [[height]]: دول بيوصفوا الصورة القديمة.
4. امسح أي جزء مش عندك فيه كلام حقيقي. تلات أجزاء مليانين أحسن من ستة فاضيين.

~~~text الناتج (Chrome 159)
h1: 1   h2: 3   h3: 2   landmarks: banner navigation main contentinfo
لينكات خارجية: 2، الاتنين عليهم rel="noopener noreferrer"
لينكات الأجزاء: 3، وكلهم ليهم id موجود
تباين الأبيض على --accent-dark: 10.7
عرض 360: scrollWidth = 360     axe: 0 violations   الـ validator: مفيش رسايل
~~~` },
      ],
      pre: [{ to: "start", why: R`لو أول مرة تفتح ترمنال أو تعمل فولدر وملف`}],
      l: 1,
      n: "الصفحة شجرة عناصر، وكل عنصر بيقول للمتصفح ولقارئ الشاشة ولجوجل هو إيه",
      items: [
        {
          cmd: "مقدمة HTML والـ Tags",
          ref: [
            { t: "MDN: Basic HTML syntax", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax" },
            { t: "WHATWG: the p element", url: "https://html.spec.whatwg.org/multipage/grouping-content.html#the-p-element" },
            { t: "MDN: <p>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p" },
            { t: "WHATWG: alt attribute", url: "https://html.spec.whatwg.org/multipage/image-maps.html#attr-area-alt" },
            { t: "WHATWG: charset attribute", url: "https://html.spec.whatwg.org/multipage/semantics.html#attr-meta-charset" },
            { t: "WHATWG: href attribute", url: "https://html.spec.whatwg.org/multipage/links.html#attr-hyperlink-href" },
            { t: "WHATWG: placeholder attribute", url: "https://html.spec.whatwg.org/multipage/input.html#attr-input-placeholder" },
            { t: "WHATWG: src attribute", url: "https://html.spec.whatwg.org/multipage/media.html#attr-media-src" },
            { t: "MDN: <input type=\"button\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/button" },
            { t: "MDN: <input type=\"text\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/text" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** السطر ده القفلات فيه متلخبطة: [[<p>أهلًا <b>يا <i>صاحبي</b></i> وبس</p>]]. قبل ما تفتحه اكتب الشجرة اللي تتوقّع المتصفح يبنيها، وبعدين افتحه وقارن بناتج [[document.querySelector('p').innerHTML]] في الـ Console.`, done: R`Chrome رجّع [[أهلًا <b>يا <i>صاحبي</i></b> وبس]]: صلّحها لوحده وقفل الـ i جوه الـ b من غير أي error. وفهمت إن «شكلها سليم» مش معناه «الكود سليم».`, sol: R`احفظ السطر ده في [[predict.html]] وافتحه:

~~~live 90 اللي المتصفح رسمه
<p>أهلًا <b>يا <i>صاحبي</b></i> وبس</p>
~~~

والتوقّع المكتوب قبل الفتح: العنصر [[b]] جواه الكلمة «يا» والعنصر [[i]]، و [[i]] جواه «صاحبي»، وبعدين «وبس» برّه الاتنين.

~~~text الشجرة اللي المتصفح بيبنيها
p
├── "أهلًا "
├── b
│   ├── "يا "
│   └── i
│       └── "صاحبي"
└── " وبس"
~~~

**ليه كده:** الـ HTML مش بيقف عند الغلط زي JavaScript. المعيار نفسه كاتب خطوات لتصليح القفلات المتلخبطة: لما المتصفح يقابل [[</b>]] والـ [[i]] لسه مفتوحة، بيقفل الـ i الأول وبعدين الـ b. وبعدها لما يوصل لـ [[</i>]] يلاقي مفيش i مفتوحة، فبيتجاهلها.

**الغلطة الشائعة:** تعتبر إن الصفحة طالما ظهرت يبقى الكود سليم. المتصفح صلّح الغلطة في صمت، فالشجرة في Elements مش هي الملف اللي كتبته، و Console مفيهوش ولا سطر. الفحص الحقيقي هو الـ validator.

~~~text الناتج
document.querySelector('p').innerHTML
أهلًا <b>يا <i>صاحبي</i></b> وبس

أخطاء في الـ Console: 0
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** كارت تعريف لـ «مكتبة النور» (اسم متخيل) بـ ٦ عناصر بس: h1 بالاسم، وفقرة بالمواعيد، ولينك لصفحة الكتب، وصورة لوجو ليها alt، و input للبحث بـ placeholder، وزرار «دوّر». من غير CSS.`, done: R`في Elements الـ body فيه ٦ أولاد بنفس الترتيب، و h1 و p كل واحد في سطر لوحده، والأربعة التانيين جنب بعض في سطر واحد (inline)، ولو غيّرت اسم ملف اللوجو غلط الـ alt بيظهر مكانه.`, sol: R`~~~live 180 180
<h1>مكتبة النور</h1>
<p>مفتوحين كل يوم من ١٠ الصبح لـ ١٠ بالليل.</p>
<a href="books.html">شوف الكتب</a>
<img src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><circle cx='24' cy='24' r='24' fill='teal'/></svg>" alt="لوجو مكتبة النور" width="48" height="48">
<input type="search" placeholder="اسم الكتاب" aria-label="اسم الكتاب">
<button type="button">دوّر</button>
~~~

**كل سطر بيعمل إيه:**

- [[h1]] و [[p]] عناصر block: كل واحد بياخد سطر لوحده بعرض الصفحة كله.
- [[a]] و [[img]] و [[input]] و [[button]] عناصر inline: بيقفوا جنب بعض طالما فيه مكان.
- الـ [[alt]] هو الكلام اللي بيظهر لو الصورة ماتحمّلتش، واللي قارئ الشاشة بيقوله.
- الـ [[src]] هنا صورة مكتوبة جوه الملف نفسه (data URL) عشان الصفحة تشتغل من غير ما تجهّز ملف. في مشروعك هتكتب [[logo.png]].
- الـ [[aria-label]] على الحقل عشان مفيهوش label ظاهر، و placeholder لوحده مش اسم للحقل.

**الغلطة الشائعة:** تلف الأربعة في [[<div>]] أو تحط [[<br>]] بينهم عشان «ترتبهم»، والتمرين قايل ٦ عناصر بس. والترتيب هنا جاي من نوع العنصر نفسه من غير أي CSS.

~~~text الناتج
عدد أولاد الـ body: 6  الترتيب: h1 p a img input button
منتصف كل عنصر من فوق (بالـ px): 27 , 75 , 143 , 124 , 144 , 144
h1 و p في سطرين لوحدهم، والأربعة التانيين على نفس السطر (الصورة أطول فمنتصفها أعلى شوية)

بعد ما غيّرت الـ src لاسم ملف مش موجود:
عرض الصورة بقى 48px وارتفاعها 48px، والظاهر مكانها: لوجو مكتبة النور
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الكود ده «شغال» بس فيه غلطتين: [[<a href=/products?sort=new&page=2>المنتجات<a>]] وبعده [[<img src=logo.png alt=لوجو المكتبة>]]. افتحه واعرف الغلطتين من Elements قبل ما تصلّح.`, done: R`لقيت إن [[img.alt]] طلع [[لوجو]] بس، والكلمة التانية بقت attribute اسمه [[المكتبة]] (لأن القيمة اللي فيها مسافة لازم تبقى بين علامتين تنصيص)، وإن [[<a>]] التانية (بدل [[</a>]]) فتحت لينك فاضي لفّ كل اللي بعده في الصفحة. بعد التصليح [[alt]] بيرجّع الجملة كاملة، واللي بعد اللينك مبقاش جواه.`, sol: R`الكود بعد التصليح:

~~~live 120 120
<a href="/products?sort=new&amp;page=2">المنتجات</a>
<img src="logo.png" alt="لوجو المكتبة">
~~~

**الغلطة الأولى:** القيمة [[لوجو المكتبة]] فيها مسافة ومن غير علامات تنصيص، فالمتصفح بيوقف القيمة عند أول مسافة، والكلمة التانية بتتقري كـ attribute جديد اسمه «المكتبة». عشان كده دايمًا اكتب القيمة بين [[" "]] حتى لو هي كلمة واحدة.

**الغلطة التانية:** [[<a>]] التانية مش قفلة، دي لينك جديد. والمتصفح لما يلاقي a جوه a بيقفل الأولاني ويفتح التاني، وبعدين بيكمّل، فكل اللي بعده في الصفحة بيتلف جوه لينك فاضي.

و [[&amp;]] بدل [[&]] في الـ href مش ضرورية عشان الصفحة تشتغل هنا، بس هي الكتابة السليمة: الـ validator بيطلب كده لو بعد الـ & حروف تتفهم كـ entity.

**الغلطة الشائعة:** تقول «اللينك شغال خلاص» وتقفل. الغلطتين دول مبيبانوش في الشكل، بيبانوا في Elements بس.

~~~text الناتج
قبل التصليح:
img.alt                        = لوجو
الـ attributes بتاعة الصورة       = src , alt , المكتبة
عدد الـ a في الصفحة              = 2
الفقرة اللي بعد الكود جوه لينك؟   = true

بعد التصليح:
img.alt                        = لوجو المكتبة
عدد الـ a في الصفحة              = 1
الفقرة اللي بعد الكود جوه لينك؟   = false
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من صفحة «HTML elements reference» على MDN طلّع ٥ void elements غير [[meta]] و [[img]] و [[input]] (العناصر اللي ملهاش closing tag)، واكتب لكل واحد سطر بيستخدمه.`, done: R`عندك ٥ من [[br]] و [[hr]] و [[link]] و [[source]] و [[wbr]] و [[area]] و [[col]] و [[embed]] و [[track]]، ولما فتحت ملفك في Elements مفيش ولا واحد منهم ليه قفلة ولا جواه حاجة.`, sol: R`دي الخمسة اللي اخترتها، كل واحد في سطر حقيقي:

~~~live 290 290
<p>العنوان<br>شارع النصر، الدور التاني</p>
<hr>
<link rel="stylesheet" href="style.css">
<video controls width="320"><source src="intro.mp4" type="video/mp4"></video>
<p>supercalifragilistic<wbr>expialidocious</p>
~~~

| العنصر | بيعمل إيه |
|---|---|
| [[br]] | سطر جديد جوه نفس الفقرة، زي العنوان |
| [[hr]] | فاصل في المعنى بين جزئين |
| [[link]] | بيربط الصفحة بملف، زي ملف CSS |
| [[source]] | بيدّي [[video]] أو [[audio]] أو [[picture]] نسخة من الملف |
| [[wbr]] | مكان مسموح الكلمة الطويلة تتكسر عنده لو السطر ضاق |

**ليه ملهاش closing tag:** العناصر دي مش بتاخد محتوى أصلًا، فمفيش حاجة تتقفل عليها. والباقيين من اللستة: [[area]] و [[col]] و [[embed]] و [[track]].

**الغلطة الشائعة:** تكتب [[</br>]] أو [[<br></br>]]. المتصفح بيحوّل [[</br>]] لـ [[<br>]] تانية، فبيطلعلك سطرين بدل واحد. والـ [[/]] في [[<br/>]] مسموحة ومالهاش أي تأثير.

~~~text الناتج
br        أولاده: 0  outerHTML: <br>
hr        أولاده: 0  outerHTML: <hr>
link      أولاده: 0  outerHTML: <link rel="stylesheet" href="style.css">
source    أولاده: 0  outerHTML: <source src="intro.mp4" type="video/mp4">
wbr       أولاده: 0  outerHTML: <wbr>

والفخ: <p>a</br>b</p> طلّع br عددها 1
~~~` },
            { lvl: 'سريع', t: R`**اشرحها:** اكتب لزميل في ٣ سطور الفرق بين tag و element و attribute على المثال ده بالظبط: [[<a href="/menu">المنيو</a>]].`, done: R`الشرح بيقول إن [[<a href="/menu">]] opening tag و [[</a>]] closing tag، والسطر كله element واحد، و [[href="/menu"]] attribute اسمه href وقيمته /menu، وزميلك قدر يطلّع نفس التلاتة من [[<img src="x.png" alt="قطة">]] لوحده.`, sol: R`**إجابة نموذجية بتتبعت لزميلك:**

~~~live 120 120
<a href="/menu">المنيو</a>
~~~

~~~text الشرح في ٣ سطور
[<a href="/menu">] ده opening tag، و [</a>] ده closing tag: دول العلامات اللي كتبتها.
السطر كله من أول القفلة لآخرها element واحد: الـ tags والكلام اللي جواهم مع بعض.
[href="/menu"] ده attribute: اسمه href وقيمته /menu، وبيضيف معلومة للعنصر.
~~~

**ليه التفريقة دي مهمة:** الـ tag حاجة بتكتبها في الملف، والـ element حاجة بتعيش في الصفحة (في الـ DOM) وبتقدر تتعامل معاها من JavaScript. والـ attribute بيتكتب في الـ opening tag بس، مش في القفلة.

**تطبيق زميلك على** [[<img src="x.png" alt="قطة">]]: السطر كله opening tag وكمان element كامل، لأن [[img]] مفيهاش closing tag ولا محتوى، وفيها اتنين attributes: [[src]] قيمته [[x.png]] و [[alt]] قيمته [[قطة]].

**الغلطة الشائعة:** تقول «tag» و «element» على نفس الحاجة، فمتعرفش تشرح ليه [[img]] element من غير قفلة.

~~~text الناتج
a.tagName = A
a.getAttribute("href") = /menu
a.textContent = المنيو
img attributes = src=x.png , alt=قطة
img.childNodes.length = 0
~~~` },
          ],
          title: "HTML يعني إيه، وإيه الفرق بين الـ tag والـ element والـ attribute؟",
          desc: R`[[HTML]] اختصار HyperText Markup Language. هي مش لغة برمجة (مفيهاش حسابات ولا if ولا loops)، هي لغة «توصيف»: بتقول للمتصفح كل حتة في الصفحة هي إيه. ده عنوان، ودي فقرة، وده لينك، ودي صورة.

الوحدة الأساسية اسمها element، وأغلب العناصر ليها ٣ أجزاء:
• الـ opening tag: اسم العنصر بين علامتين [[<]] و [[>]]، زي [[<h1>]].
• المحتوى: الكلام (أو العناصر) اللي جواه.
• الـ closing tag: نفس الاسم بس قبله [[/]]، زي [[</h1>]]. الـ [[/]] معناها «هنا العنصر خلص».

يعني [[<h1>أهلًا</h1>]] كله element واحد، و [[<h1>]] لوحده tag. وفيه عناصر ملهاش محتوى ولا closing tag أصلًا (اسمها void elements)، زي [[<img>]] و [[<input>]] و [[<meta>]].

الـ attribute معلومة زيادة بتتكتب جوه الـ opening tag بالشكل ده: [[name="value"]]، الاسم وبعده [[=]] وبعده القيمة بين علامتين تنصيص. مثلًا [[href]] في اللينك هو العنوان اللي هيروحله، و [[src]] في الصورة مسار ملف الصورة، و [[alt]] وصف بيتقري لو الصورة محمّلتش أو لقارئ الشاشة.

الدرس ده الصورة العامة بس. الدرس الجاي ([[<!doctype html>]]) بيبني هيكل الصفحة الكامل، ودروس «a و button» و «img» و «form و label» بيدخلوا في تفاصيل كل عنصر.`,
          example: R`<meta charset="utf-8">
<h1>متجري</h1>
<p>أحسن المنتجات بأسعار كويسة.</p>
<a href="https://example.com/products">شوف المنتجات</a>
<img src="logo.png" alt="لوجو المتجر">
<input type="text" placeholder="دوّر على منتج...">
<button type="button">بحث</button>`,
          try: R`اعمل فولدر جديد وجواه ملف اسمه [[index.html]]، وحط فيه الكود ده واحفظه. افتح الملف في المتصفح (دبل كليك عليه، أو اسحبه جوه نافذة Chrome). بعدين كليك يمين على العنوان واختار Inspect، وشوف العناصر في تاب Elements. آخر حاجة: امسح [[</h1>]] من السطر التاني، واعمل refresh، وشوف إيه اللي حصل للفقرة.`,
          flag: "script",
          deep: {
            why: R`أي صفحة على النت، من مدونة صغيرة لحد فيسبوك، المتصفح بيستلمها HTML في الآخر. الـ CSS بيتطبّق على عناصر HTML، والـ JavaScript بيتعامل مع عناصر HTML. ولو العنصر غلط (div بدل button مثلًا) الصفحة ممكن تبان سليمة بس الكيبورد وقارئ الشاشة وجوجل مش هيفهموها.`,
            how: R`المتصفح بيقرا الملف من فوق لتحت، وكل ما يقابل tag بيعمل عنصر، ويبني منهم شجرة في الذاكرة اسمها DOM (Document Object Model). العنصر اللي جوه عنصر تاني بيبقى «ابنه»: لو حطيت [[<a>]] جوه [[<p>]] يبقى الـ a ابن الـ p. تاب Elements في DevTools بيعرضلك الشجرة دي، مش الملف اللي كتبته بالظبط.

لاحظ إن الملف هنا مفيهوش [[<html>]] ولا [[<head>]] ولا [[<body>]]، ومع ذلك هتلاقيهم في Elements: المتصفح بيضيفهم لوحده. ده تسامح منه، مش معناه إنك تسيبهم (الدرس الجاي). وفيه عناصر بتاخد سطر لوحدها (block) زي [[h1]] و [[p]]، وعناصر بتقف جنب بعض في نفس السطر (inline) زي [[a]] و [[img]] و [[input]] و [[button]]، ودي بتتشرح في درس display.`,
            when: "أول حاجة في أي واجهة. وحتى في React و Next.js انت بتكتب JSX، وده شكله HTML تقريبًا وبيطلع في الآخر نفس العناصر دي.",
            mistakes: R`تنسى الـ closing tag: [[<p>]] من غير [[</p>]] ممكن يعدّي، بس [[<h1>]] من غير قفلة بيخلي كل اللي بعده عنوان كبير. وتنسى علامات التنصيص حوالين قيمة الـ attribute لو فيها مسافة، فالمتصفح ياخد أول كلمة بس. وتنسى [[alt]] في الصور، فقارئ الشاشة ميعرفش الصورة دي إيه.`
          },
          teach: R`## الفكرة في سطرين

الملف ده ٧ سطور، وكل سطر عنصر واحد بيقول للمتصفح «الحتة دي إيه». هنمشي عليهم سطر سطر، وبعدين نشوف المتصفح عمل منهم إيه فعلًا. كل الأرقام اللي تحت جاية من فتح الملف ده في Chrome (headless، نافذة عرضها 800px) وقياس كل عنصر بـ JavaScript.

~~~text index.html
<meta charset="utf-8">
<h1>متجري</h1>
<p>أحسن المنتجات بأسعار كويسة.</p>
<a href="https://example.com/products">شوف المنتجات</a>
<img src="logo.png" alt="لوجو المتجر">
<input type="text" placeholder="دوّر على منتج...">
<button type="button">بحث</button>
~~~

---

## ١. شكل أي element

خد السطر التاني وفكّه:

~~~text تشريح element
<h1>     متجري     </h1>
 │        │          │
 │        │          └─ closing tag: نفس الاسم وقبله /
 │        └──────────── المحتوى
 └───────────────────── opening tag: الاسم بين < و >
~~~

- [[<]] و [[>]]: الحدود اللي بتقول «اللي جوايا اسم عنصر، مش كلام يتعرض».
- [[h1]]: اسم العنصر. h من heading (عنوان)، و 1 يعني أكبر مستوى.
- [[/]] في القفلة: «العنصر خلص هنا».

والـ attribute بيتكتب جوه الـ opening tag بس:

~~~text تشريح attribute
<a   href = "https://example.com/products" >
      │   │   │
      │   │   └─ القيمة بين علامتين تنصيص
      │   └───── = بتربط الاسم بالقيمة
      └───────── اسم الـ attribute
~~~

---

## ٢. السطور واحد واحد

### [[<meta charset="utf-8">]]

[[meta]] يعني معلومة عن الصفحة، مش حاجة بتظهر. و [[charset]] اختصار character set: الطريقة اللي الحروف متخزنة بيها في الملف. [[utf-8]] هي الطريقة اللي بتغطي العربي وكل لغات الدنيا. وده void element: ملوش محتوى ولا [[</meta>]].

### [[<h1>متجري</h1>]]

عنوان رئيسي. المتصفح بيدّيه تنسيق جاهز من عنده: اتقاس [[font-size: 32px]] و [[font-weight: 700]] (تقيل)، مع إن الفقرة [[16px]] و [[400]].

### [[<p>...</p>]]

[[p]] من paragraph، فقرة كلام عادي.

### [[<a href="...">شوف المنتجات</a>]]

[[a]] من anchor (مرساة). [[href]] اختصار hypertext reference: العنوان اللي هيروحله لما تضغط. المتصفح بيلوّنه [[rgb(0, 0, 238)]] (الأزرق الافتراضي للينكات) وبيحط تحته خط.

### [[<img src="logo.png" alt="لوجو المتجر">]]

[[img]] صورة، و [[src]] من source: مسار الملف. و [[alt]] من alternative: الكلام البديل. الملف [[logo.png]] مش موجود، والسيرفر رد بـ 404، فالمتصفح عرض أيقونة صورة مكسورة وجنبها «لوجو المتجر». وده void element برضه.

### [[<input type="text" placeholder="...">]]

[[input]] حقل يكتب فيه المستخدم. [[type="text"]] نوعه (سطر كلام)، و [[placeholder]] الكلام الباهت اللي بيختفي أول ما تكتب. void element.

### [[<button type="button">بحث</button>]]

زرار. [[type="button"]] يعني زرار عادي مش بيبعت فورم (التفاصيل في «a و button»).

---

## ٣. المتصفح عمل إيه بالملف؟

اللي في تاب Elements مش الملف اللي انت كتبته. ده اللي Chrome رجّعه من [[document.documentElement.outerHTML]]:

~~~text الشجرة اللي اتبنت
<html><head><meta charset="utf-8">
</head><body><h1>متجري</h1>
<p>أحسن المنتجات بأسعار كويسة.</p>
<a href="...">شوف المنتجات</a>
...
</body></html>
~~~

ضاف [[<html>]] و [[<head>]] و [[<body>]] لوحده، وحط الـ meta في الـ head والباقي في الـ body. ولأن مفيش [[<!doctype html>]]، [[document.compatMode]] رجع [[BackCompat]] يعني quirks mode (ده موضوع الدرس الجاي).

---

## ٤. مين في سطر لوحده ومين جنب التاني؟

قست كل عنصر بـ [[getBoundingClientRect()]] (بيرجّع مكان العنصر x و y وعرضه وطوله بالبيكسل) و [[getComputedStyle()]] (التنسيق النهائي):

| العنصر | display | x | y | العرض |
|---|---|---|---|---|
| h1 | block | 8 | 8 | 784 |
| p | block | 8 | 66 | 784 |
| a | inline | 8 | 101 | 76 |
| img | inline | 88 | 101 | 79 |
| input | inline-block | 171 | 100 | 177 |
| button | inline-block | 352 | 100 | 36 |

اقرا الجدول كده:

- الـ h1 والـ p **block**: كل واحد عرضه 784 (عرض الصفحة 800 ناقص 8 margin من كل ناحية بتاعة الـ body) وكل واحد تحت التاني.
- الأربعة اللي بعدهم **inline**: كلهم على نفس الـ y تقريبًا (100 أو 101) والـ x بيزيد، يعني واقفين جنب بعض في سطر واحد زي الكلام.

---

## ٥. لو نسيت [[</h1>]]

مسحت القفلة وفتحت الملف تاني. المتصفح مش بيرمي خطأ، بيكمّل: كل اللي بعد [[<h1>]] بقى جواه.

| العنصر | الأب | font-size |
|---|---|---|
| p | **H1** | 32px |
| a | **H1** | 32px |
| img | **H1** | 32px |

وارتفاع الـ h1 بقى 175 بدل 37، وشجرة الـ accessibility بقت عنوان واحد اسمه «متجري أحسن المنتجات بأسعار كويسة. شوف المنتجات لوجو المتجر بحث». يعني قارئ الشاشة بيقرا الصفحة كلها كأنها عنوان.

---

## الخلاصة

- element = opening tag + محتوى + closing tag. والـ void elements ([[meta]] و [[img]] و [[input]]) ملهمش قفلة.
- الـ attribute جوه الـ opening tag: [[name="value"]].
- المتصفح بيصلّح وبيكمّل لوحده (بيضيف html و head و body)، بس تصليحه ممكن يبقى غلط زي حالة الـ h1 اللي ملهاش قفلة.
- block بياخد سطر لوحده، و inline بيقف جنب اللي قبله.`,
          lines: [
            R`بيقول للمتصفح إن الملف مكتوب UTF-8 عشان العربي يظهر صح ومش رموز غريبة (شرحه في الدرس الجاي).`,
            R`عنوان رئيسي: [[h1]] أكبر عنوان، وبعده h2 لحد h6.`,
            R`فقرة عادية: [[p]] من paragraph.`,
            R`لينك: [[a]] من anchor، و [[href]] العنوان اللي هيفتحه لما تضغط.`,
            R`صورة: [[src]] مسار الملف و [[alt]] الوصف البديل. ملهاش closing tag.`,
            R`حقل كتابة: [[type="text"]] نوعه، و [[placeholder]] الكلام الباهت اللي بيختفي لما تكتب.`,
            R`زرار. [[type="button"]] معناها إنه زرار عادي مش زرار إرسال فورم، ولسه مش بيعمل حاجة لحد ما نربطه بـ JavaScript.`
          ],
          sol: R`لما تفتح الملف هتشوف من فوق لتحت: «متجري» بخط كبير وتقيل، وتحته الفقرة بخط عادي. وبعدين في سطر واحد جنب بعض: اللينك «شوف المنتجات» أزرق وتحته خط، وبعده أيقونة صورة مكسورة جنبها «لوجو المتجر» (لأن ملف [[logo.png]] مش موجود، فالمتصفح بيعرض الـ alt مكانه)، وبعده حقل الكتابة، وبعده زرار «بحث». الأربعة في سطر واحد لأنهم inline، أما h1 و p فكل واحد واخد سطر لوحده.

في Elements هتلاقي [[<html>]] و [[<head>]] و [[<body>]] ظاهرين رغم إنك مكتبتهمش، و [[<meta>]] جوه الـ head والباقي جوه الـ body.

ولما تمسح [[</h1>]]: الفقرة واللينك وكل اللي بعدهم بيتحطوا جوه الـ h1، فكله يبقى بخط كبير وتقيل، وفي Elements هتشوفهم أولاد للـ h1. رجّع القفلة.`
        },
        {
          cmd: "<!doctype html>",
          ref: [
            { t: "WHATWG: The DOCTYPE", url: "https://html.spec.whatwg.org/multipage/syntax.html#the-doctype" },
            { t: "MDN: Viewport meta tag", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport" },
            { t: "WHATWG: the html element", url: "https://html.spec.whatwg.org/multipage/semantics.html#the-html-element" },
            { t: "MDN: <html>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/html" },
            { t: "WHATWG: the body element", url: "https://html.spec.whatwg.org/multipage/sections.html#the-body-element" },
            { t: "MDN: <body>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/body" },
            { t: "WHATWG: the head element", url: "https://html.spec.whatwg.org/multipage/semantics.html#the-head-element" },
            { t: "MDN: <head>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/head" },
            { t: "WHATWG: the title element", url: "https://html.spec.whatwg.org/multipage/semantics.html#the-title-element" },
            { t: "MDN: <title>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/title" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صفحة فيها [[<div><img src="x.png" width="100" height="100"></div>]] بس. ارتفاع الـ div هيبقى كام لو الصفحة من غير [[<!doctype html>]]؟ وكام لو بيه؟ قيسه بـ [[getBoundingClientRect().height]].`, done: R`في Chrome من غير doctype ([[BackCompat]]) طلع 100 بالظبط، وبالـ doctype ([[CSS1Compat]]) طلع 104: في الوضع العادي الصورة inline فبتقف على خط الكلام وتحتها مسافة الحروف اللي بتنزل تحت الخط. نفس الكود بمقاس مختلف عشان سطر واحد.`, sol: R`ملفين فرقهم سطر واحد:

~~~html a.html
<div><img src="x.png" width="100" height="100"></div>
~~~

~~~live 120 120 b.html
<!doctype html>
<div><img src="x.png" width="100" height="100"></div>
~~~

وفي الـ Console لكل واحد:

~~~js
document.compatMode
document.querySelector('div').getBoundingClientRect().height
~~~

**ليه الرقم مختلف:** الصورة عنصر inline، يعني بتقف على خط الكلام (baseline) زي حرف. وتحت خط الكلام بتفضل مسافة لحروف زي ق و ي اللي بتنزل تحته. في الوضع العادي المسافة دي بتتحسب، فالـ div طوله 100 زائد المسافة.

من غير doctype المتصفح بيدخل quirks mode، يعني بيقلّد متصفحات التسعينات عشان المواقع القديمة متبوظش. وفي الوضع ده السطر اللي فيه صورة بس مبيحسبش مسافة الحروف.

**الغلطة الشائعة:** تعالج المسافة دي بـ [[margin-bottom: -4px]]. العلاج السليم [[display: block]] على الصورة، أو [[vertical-align: bottom]].

~~~text الناتج
من غير doctype: compatMode = BackCompat   ارتفاع الـ div = 100
بالـ doctype:   compatMode = CSS1Compat   ارتفاع الـ div = 104
بالـ doctype و display: block على الصورة: ارتفاع الـ div = 100
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة «جيم الأبطال» عنوانها في التاب طالع [[Ø¬ÙŠÙ… Ø§Ù„Ø£Ø¨Ø·Ø§Ù„]]، والـ head فيه [[<meta charset="iso-8859-1">]]. اعرف السبب من [[document.characterSet]] وصلّحه.`, done: R`قبل التصليح [[document.characterSet]] رجّع [[windows-1252]] (المتصفح بيعامل iso-8859-1 كده)، يعني كل حرف عربي (بايتين في UTF-8) اتقري حرفين لاتيني. بعد [[<meta charset="utf-8">]] في أول الـ head بيرجّع [[UTF-8]] والعنوان «جيم الأبطال».`, sol: R`الـ head بعد التصليح:

~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>جيم الأبطال</title>
</head>
<body><h1>جيم الأبطال</h1></body>
</html>
~~~

**اللي حصل:** الملف محفوظ UTF-8، يعني كل حرف عربي بايتين. والـ meta بيقول للمتصفح «اقراه iso-8859-1»، وفي الترميز ده كل بايت حرف لاتيني لوحده. فـ «ج» بقت [[Ø¬]] و «ي» بقت [[ÙŠ]]. البيانات سليمة في الملف، القراءة هي اللي غلط.

و [[document.characterSet]] رجّع [[windows-1252]] مش iso-8859-1: المعيار نفسه بيقول تعامل الاسمين كأنهم واحد.

**ليه** [[<meta charset>]] **لازم يبقى أول حاجة في الـ head:** المتصفح بيدوّر عليه في أول 1024 بايت من الملف. لو جه بعد [[title]] بالعربي، ممكن المتصفح يكون قرا الاسم بالترميز الغلط.

**الغلطة الشائعة:** تعيد كتابة النص بالعربي في الملف وتحفظه كذا مرة، وهو سليم أصلًا. دوّر على الترميز، مش على النص.

~~~text الناتج
قبل: characterSet = windows-1252
     العنوان في التاب = Ø¬ÙŠÙ… Ø§Ù„Ø£Ø¨Ø·Ø§Ù„

بعد: characterSet = UTF-8
     العنوان في التاب = جيم الأبطال
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** حط في الـ head سكربتين: واحد من غير defer وواحد بـ [[defer]]، والاتنين فيهم [[console.log(document.querySelector('h1'))]]، والـ h1 في الـ body.`, done: R`السكربت العادي طبع [[null]] (اتنفّذ قبل ما المتصفح يوصل للـ h1)، واللي بـ defer طبع العنصر ([[HTMLHeadingElement]]) لأنه استنى لحد ما الصفحة كلها اتقرت. وفهمت ليه السكربت في الدرس عليه defer.`, sol: R`٣ ملفات في نفس الفولدر. والملفين js لازم يبقوا منفصلين:

~~~html page.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>defer</title>
<script src="normal.js">$__lt/script>
<script src="later.js" defer>$__lt/script>
</head>
<body><h1>أهلًا</h1></body>
</html>
~~~

~~~js normal.js
console.log('من غير defer:', document.querySelector('h1'));
~~~

~~~js later.js
console.log('بـ defer:', document.querySelector('h1'));
~~~

~~~view 120 120 الشكل في المتصفح (من ملفات الحل)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>defer</title>
<script >
console.log('من غير defer:', document.querySelector('h1'));
</script>
<script  defer>
console.log('بـ defer:', document.querySelector('h1'));
</script>
</head>
<body><h1>أهلًا</h1></body>
</html>
~~~

**ليه:** المتصفح بيبني الصفحة من فوق لتحت. أول ما يقابل [[<script>]] عادي بيقف، ويحمّله ويشغّله، وبعدين يكمّل. وقت الوقفة دي الـ body لسه مش موجود، فـ [[querySelector]] بيرجّع [[null]]. أما [[defer]] فبيحمّل الملف في الخلفية وبيشغّله بعد ما الصفحة كلها تتقري.

**الغلطة الشائعة (والمهمة هنا):** تكتب [[defer]] على سكربت جوه الصفحة نفسها، زي [[<script defer>console.log(...)$__lt/script>]]. الـ defer شغال مع [[src]] بس، فالسكربت ده بيتنفّذ فورًا كأن الكلمة مش موجودة، وبيطبع [[null]] برضه.

~~~text الناتج
من غير defer: null
بـ defer: HTMLHeadingElement

والفخ: سكربت inline عليه defer طبع: null
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** قالب بداية تنسخه لأي مشروع جديد لموقع «جيم الأبطال»: doctype، و lang و dir، و charset أول حاجة، و viewport، و title فيه اسم الصفحة واسم الموقع، و [[<meta name="description">]]، و link لملف CSS، و script بـ defer.`, done: R`الـ validator على validator.w3.org/nu بيقول مفيش errors، و [[document.compatMode]] = [[CSS1Compat]]، وفي وضع الموبايل [[innerWidth]] بيساوي عرض الجهاز اللي اخترته (مثلًا 375)، وعنوان التاب صح.`, sol: R`القالب (الملفين [[style.css]] و [[app.js]] جنبه، ولو فاضيين):

~~~html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الرئيسية | جيم الأبطال</title>
<meta name="description" content="جيم الأبطال: اشتراكات شهرية وحصص تدريب لكل المستويات.">
<link rel="stylesheet" href="style.css">
<script src="app.js" defer>$__lt/script>
</head>
<body>
<h1>جيم الأبطال</h1>
</body>
</html>
~~~

**كل سطر ليه سبب:**

- [[<!doctype html>]]: يدخّل الصفحة الوضع العادي بدل quirks mode.
- [[lang="ar" dir="rtl"]]: اللغة لقارئ الشاشة، والاتجاه للصفحة كلها.
- [[charset]] أول حاجة: عشان الـ title بالعربي يتقري صح.
- [[viewport]]: من غيره الموبايل بيرسم الصفحة على عرض 980 ويصغّرها.
- [[title]]: اسم الصفحة قبل اسم الموقع، عشان لما التابات تضيق يفضل الجزء المهم ظاهر.
- [[description]]: الجملة اللي ممكن تظهر تحت اللينك في نتايج البحث.
- [[defer]]: السكربت يقدر يكون في الـ head من غير ما يعطّل بناء الصفحة.

**الغلطة الشائعة:** تنسخ قالب فيه [[user-scalable=no]] في الـ viewport. ده بيمنع التكبير، وبيضر اللي نظره ضعيف.

~~~text الناتج
validator.w3.org/nu: عدد الـ errors = 0
document.compatMode = CSS1Compat
عرض 375 في وضع الموبايل: innerWidth = 375
عنوان التاب = الرئيسية | جيم الأبطال
~~~` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** سكربت تلزقه في الـ Console على أي صفحة ويطبع ✓ أو ✗ لـ ٦ حاجات: [[document.doctype?.name === 'html']]، و [[compatMode]]، و [[characterSet]]، ووجود meta viewport، و title مش فاضي، و [[document.documentElement.lang]] مش فاضي.`, done: R`على قالبك طلعوا ٦ ✓، وعلى ملف درس «مقدمة HTML» (اللي من غير doctype ولا lang ولا title) طلع ✗ على الـ doctype والـ compatMode والـ viewport والـ title والـ lang، و ✓ على الـ charset بس.`, sol: R`~~~js
const checks = {
  'doctype': document.doctype?.name === 'html',
  'compatMode': document.compatMode === 'CSS1Compat',
  'characterSet': document.characterSet === 'UTF-8',
  'viewport': !!document.querySelector('meta[name="viewport"]'),
  'title': document.title.trim() !== '',
  'lang': document.documentElement.lang !== '',
};
for (const [name, ok] of Object.entries(checks)) {
  console.log((ok ? '✓ ' : '✗ ') + name);
}
~~~

**إزاي بيشتغل:** كل مفتاح في [[checks]] اسم الفحص، وقيمته [[true]] أو [[false]]. و [[Object.entries]] بيحوّل الـ object لأزواج فنلف عليهم ونطبع.

- [[document.doctype?.name]]: علامة [[?.]] مهمة، لأن [[document.doctype]] بيبقى [[null]] لو مفيش doctype، ومن غيرها السكربت يقع بـ TypeError.
- [[!!]] بتحوّل العنصر أو [[null]] لـ true أو false.
- [[.trim()]] عشان [[<title>   </title>]] ميتحسبش عنوان.

**ليه الـ charset عدّى على ملف الدرس:** ملف «مقدمة HTML» فيه [[<meta charset="utf-8">]] فعلًا، هو ناقصه الباقي بس.

**الغلطة الشائعة:** تفحص [[document.querySelector('html').lang]] من غير ما تقارن، فالسطر يرجّع نص فاضي وانت فاكره نتيجة. كل سطر لازم يرجّع [[true]] أو [[false]] صريح.

~~~text الناتج
على القالب:
✓ doctype
✓ compatMode
✓ characterSet
✓ viewport
✓ title
✓ lang

على ملف درس «مقدمة HTML»:
✗ doctype
✗ compatMode
✓ characterSet
✗ viewport
✗ title
✗ lang
~~~` },
          ],
          title: "أقل صفحة HTML سليمة",
          desc: R`كل صفحة بتبدأ بـ [[<!doctype html>]] وبعدها [[<html>]] فيه جزئين: [[<head>]] للمعلومات اللي مش بتظهر (الترميز، والعنوان، والـ viewport، والـ CSS)، و [[<body>]] للي بيظهر فعلًا.

أهم سطرين في الـ head: [[<meta charset="utf-8">]] عشان العربي ميطلعش رموز غريبة، و [[<meta name="viewport">]] عشان الموبايل يعرض الصفحة بعرضه الحقيقي، مش كأنها شاشة كمبيوتر متصغّرة.`,
          example: R`<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>متجري | الرئيسية</title>
    <link rel="stylesheet" href="/styles.css">
  </head>
  <body>
    <h1>أهلًا</h1>
    <script src="/app.js" defer></script>
  </body>
</html>`,
          try: R`اعمل ملف index.html بالهيكل ده وافتحه. وبعدين امسح سطر الـ viewport وافتحه من الموبايل (أو DevTools وضع الموبايل بـ Ctrl+Shift+M): هتلاقي الصفحة متصغّرة وصعب تتقري.`,
          flag: "script",
          deep: {
            why: R`المتصفح متسامح جدًا: هيعرض أي كلام حتى لو الهيكل غلط. بس «بيظهر» مش معناه «سليم». من غير doctype بيدخل quirks mode ويحسب المقاسات بطريقة المتصفحات القديمة. ومن غير charset العربي ممكن يطلع رموز. ومن غير viewport موقعك مش responsive مهما كتبت media queries.`,
            how: R`المتصفح بيقرا الـ HTML من فوق لتحت ويبني منه شجرة اسمها DOM. كل tag عنصر، والعناصر اللي جواه أولاده. الـ CSS بعد كده بيتطبّق على الشجرة دي، والـ JavaScript بيتعامل معاها.

الـ viewport: الموبايلات بتفترض إن أي موقع معمول لشاشة عرضها حوالي 980px، فبتعرضه بالعرض ده وتصغّره. [[width=device-width]] بيقوله «عرض الصفحة = عرض الشاشة الحقيقي بالـ CSS pixels»، وساعتها الـ media queries بتشتغل صح.

[[<link rel="stylesheet">]] في الـ head بيوقف الرسم لحد ما الـ CSS يتحمّل (render-blocking)، ودا مقصود عشان الصفحة متظهرش من غير تنسيق وبعدين تتقلب. أما [[<script>]] العادي فبيوقف قراية الـ HTML نفسها، عشان كده بنحط [[defer]] أو بنحطه في الآخر.

في Next.js انت مش بتكتب الـ head بإيدك: [[layout.tsx]] فيه [[<html>]] و [[<body>]]، والـ title والـ meta بتيجي من [[metadata]]، و Next بيحط الـ charset والـ viewport لوحده.`,
            when: "كل ملف HTML بتكتبه بإيدك: صفحة PHP، أو قالب إيميل، أو index.html بتاع Vite. وفي React و Next الفكرة نفسها بس الفريموورك بيكتب جزء منها.",
            mistakes: R`تكتب [[user-scalable=no]] أو [[maximum-scale=1]] في الـ viewport عشان تمنع الـ zoom: ده بيأذي اللي نظره ضعيف ومخالف للـ accessibility. وتحط الـ script في الـ head من غير defer فالصفحة تفضل بيضا لحد ما يتحمّل. وتنسى الـ title فالتاب يظهر فيه اسم الملف.`
          },
          teach: R`## الفكرة في سطرين

ده الهيكل اللي أي صفحة HTML بتبدأ بيه: سطر بيقول «أنا HTML حديث»، وجوه [[<html>]] جزء معلومات ([[head]]) وجزء محتوى ([[body]]). عشان أتأكد إن كل سطر بيعمل اللي بنقوله، فتحت الملف في Chrome (headless) من سيرفر محلي، ومسحت كل سطر مهم مرة وقست الفرق.

---

## ١. [[<!doctype html>]]

[[doctype]] اختصار document type. السطر ده مش عنصر، ده إشارة للمتصفح: «احسب كل حاجة بالقواعد الحديثة» (اسمها standards mode). من غيره المتصفح بيدخل **quirks mode**: بيقلّد أخطاء متصفحات التسعينات عشان المواقع القديمة متبوظش.

تقدر تسأل المتصفح هو في أنهي وضع:

~~~text Console
document.compatMode
~~~

| الملف | الناتج |
|---|---|
| فيه doctype | [[CSS1Compat]] (الوضع الحديث) |
| من غيره | [[BackCompat]] (quirks mode) |

والفرق مش نظري. نفس الـ div ده [[<div style="height:50%">]] جوه body فاضي، في نافذة ارتفاعها 600:

| الوضع | ارتفاع الـ div |
|---|---|
| standards | 18px (الـ 50% ملهاش أساس لأن الـ body ملوش ارتفاع، فبقى قد سطر الكلام) |
| quirks | 300px (الـ 50% اتحسبت من النافذة) |

يعني نفس الـ CSS بيطلع شكلين مختلفين. عشان كده الـ doctype أول سطر دايمًا.

---

## ٢. [[<html lang="ar" dir="rtl">]]

العنصر الجذر اللي كل حاجة جواه. [[lang]] لغة الصفحة، و [[dir]] من direction: الاتجاه. [[rtl]] يعني right-to-left. اتقاس: [[direction]] على الصفحة طلع [[rtl]]، والـ h1 حافته اليمين عند x = 792 (يعني لازق في اليمين، 800 ناقص 8 margin). تفاصيلهم في الدرس الجاي.

---

## ٣. جوه الـ [[<head>]]

كل اللي هنا مش بيظهر في الصفحة نفسها.

### [[<meta charset="utf-8">]]

بيقول الحروف متخزنة إزاي. جرّبت أشيله وفي نفس الوقت السيرفر ميقولش الترميز في الـ header بتاعه:

| الحالة | [[document.characterSet]] | العنوان في التاب |
|---|---|---|
| السطر موجود | [[UTF-8]] | «متجري» بالعربي سليم |
| السطر مش موجود | [[windows-1252]] | [[Ù…ØªØ¬Ø±ÙŠ...]] |

المتصفح خمّن ترميز غربي قديم، فكل حرف عربي (اللي بياخد 2 بايت في UTF-8) اتقرا كحرفين لاتيني غريبين. وخليه أول حاجة في الـ head، لأن المتصفح بيدوّر عليه في أول 1024 بايت من الملف بس.

### [[<meta name="viewport" content="...">]]

[[viewport]] هي المساحة اللي الصفحة بتترسم فيها. القيمة فيها جزئين مفصولين بفاصلة:

- [[width=device-width]]: خلي عرض الصفحة = عرض الجهاز.
- [[initial-scale=1]]: ابدأ من غير zoom (1 يعني 100%).

قست على موبايل متقلّد (عرض 375، و [[isMobile]]):

| | [[innerWidth]] | [[visualViewport.scale]] |
|---|---|---|
| السطر موجود | 375 | 1 |
| السطر مش موجود | 981 | 0.38 |

من غيره الموبايل افترض إن الصفحة معمولة لشاشة كمبيوتر عرضها حوالي 980، ورسمها بالعرض ده وصغّرها لـ 38% عشان تدخل في 375. فالكلام بيبان قد ثلثه.

### [[<title>متجري | الرئيسية</title>]]

الكلام اللي في التاب ونتيجة جوجل. [[document.title]] رجّع «متجري | الرئيسية». والـ [[|]] هنا مجرد حرف عادي للفصل، مش رمز خاص.

### [[<link rel="stylesheet" href="/styles.css">]]

[[link]] بيربط الصفحة بملف تاني. [[rel]] من relationship: الملف ده بالنسبة للصفحة إيه؟ [[stylesheet]] يعني ملف CSS. و [[href]] مكانه. الـ [[/]] في الأول معناها «من أول الموقع» مش من الفولدر الحالي. في سجل السيرفر ظهر [[GET /styles.css]] بعد الصفحة على طول.

---

## ٤. جوه الـ [[<body>]]

### [[<h1>أهلًا</h1>]]

المحتوى الظاهر. [[font-size]] اتقاس 32px.

### [[<script src="/app.js" defer></script>]]

[[script]] بيحمّل JavaScript من [[src]]. و [[defer]] يعني «أجّل التنفيذ لحد ما الـ HTML كله يتقري». حطيت في [[app.js]] سطر بيسجّل حالة الصفحة وقت ما اتنفّذ:

~~~text اللي سجّله app.js
interactive h1=true
~~~

[[interactive]] يعني الـ HTML اتقرا كله، و [[h1=true]] يعني الـ h1 كان موجود فعلًا لما الكود اشتغل. ولاحظ إن الـ script ليه قفلة [[</script>]] حتى لو فاضي، مش void element.

---

## ٥. القفلات

[[</body>]] و [[</html>]] بيقفلوا اللي اتفتح. والمسافات اللي في أول السطور (indentation) للقراية بس، المتصفح مش بيهتم بيها.

---

## الخلاصة

| السطر | لو نسيته |
|---|---|
| [[<!doctype html>]] | quirks mode والمقاسات بتتحسب غلط |
| [[charset]] | العربي ممكن يطلع رموز |
| [[viewport]] | الموبايل يعرض الصفحة 980 ومتصغّرة |
| [[title]] | التاب فيه اسم الملف |
| [[defer]] | الـ script يوقف قراية الصفحة لحد ما يتحمّل |`,
          lines: [
            "بيقول للمتصفح «دي صفحة HTML حديثة». من غيره بيشتغل في quirks mode.",
            R`العنصر الجذر. [[lang]] لغة الصفحة و [[dir]] اتجاهها (الدرس الجاي).`,
            "بداية الـ head: معلومات عن الصفحة، مش محتوى.",
            "الترميز UTF-8. خليه أول حاجة في الـ head عشان العربي يتقري صح.",
            "على الموبايل: اعرض الصفحة بعرض الشاشة الحقيقي ومن غير zoom.",
            "العنوان اللي في التاب وفي نتيجة جوجل.",
            "ربط ملف CSS خارجي.",
            R`نهاية الـ head: كل اللي فوق ده معلومات ومش بيترسم، واللي بعده هو اللي بيظهر. لو نسيتها المتصفح بيقفلها لوحده أول ما يقابل عنصر بيظهر زي [[<h1>]]، بس اكتبها عشان الكود يتقري.`,
            "بداية المحتوى اللي بيظهر.",
            "عنوان رئيسي. واحد بس في الصفحة غالبًا.",
            R`الـ JavaScript، و [[defer]] بيخليه يتحمّل من غير ما يوقف قراية الصفحة، ويتنفّذ بعد ما تخلص.`,
            R`نهاية الـ body: بعدها مفيش محتوى. أي عنصر تكتبه بعدها المتصفح بيرجّعه جوه الـ body لوحده (تقدر تشوف ده في Elements).`,
            R`نهاية العنصر الجذر [[<html>]]: آخر سطر في الملف، وبيقفل الشجرة كلها اللي بدأت في السطر التاني.`
          ],
          sol: R`بالهيكل الكامل: كلمة «أهلًا» بتظهر بخطها الطبيعي (الـ h1 حوالي 32px) والعربي مقروء مش رموز غريبة، وعنوان التاب «متجري | الرئيسية». لو فتحت الـ Console واكتبت [[innerWidth]] في وضع الموبايل (مثلًا 375) هيرجع [[375]].

بعد ما تمسح سطر الـ viewport: [[innerWidth]] بيرجع حوالي [[980]]، يعني الموبايل بيرسم الصفحة كأنها شاشة كمبيوتر عرضها 980 ويصغّرها عشان تدخل في الشاشة (scale حوالي 0.38)، فالكلام بيبان صغير جدًا ومحتاج تكبّر بصوابعك. ودا بيحصل حتى لو الـ CSS بتاعك responsive، لأن الـ media queries بتشوف 980 مش 375.

لو مشفتش فرق خالص وانت في DevTools: اتأكد إن وضع الموبايل متفعّل ومختار جهاز (مش Responsive بـ DPR 1 وعرض كبير)، واعمل refresh بعد ما تمسح السطر. ولو العربي طلع رموز زي [[Ø£Ù‡Ù„Ù‹Ø§]] يبقى سطر الـ charset ناقص أو الملف متحفظ بترميز غير UTF-8.`
        },
        {
          cmd: "lang و dir",
          ref: [
            { t: "WHATWG: the dir element", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dir" },
            { t: "WHATWG: lang attribute", url: "https://html.spec.whatwg.org/multipage/dom.html#attr-lang" },
            { t: "WHATWG: the bdi element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-bdi-element" },
            { t: "MDN: <bdi>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdi" },
            { t: "WHATWG: the span element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-span-element" },
            { t: "MDN: <span>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span" },
            { t: "MDN: <input type=\"email\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/email" },
            { t: "MDN Curriculum: Semantic HTML", url: "https://developer.mozilla.org/en-US/curriculum/core/semantic-html/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في صفحة [[dir="rtl"]] فيه فقرتين عرضهم 300px: واحدة [[text-align: start]] وواحدة [[text-align: left]]. لو غيّرت الصفحة لـ [[dir="ltr"]]، أنهي فقرة هتغيّر مكان الكلام؟`, done: R`اللي [[start]] بس: كانت يمين وبقت شمال لأن «البداية» بتمشي مع الاتجاه، واللي [[left]] فضلت شمال في الحالتين. وده سبب إن الكود اللي بيشتغل عربي وإنجليزي بيكتب start و end مش left و right.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اتجاه</title>
<style>p { width: 300px; background: #eee; }</style>
</head>
<body>
<p id="s" style="text-align: start">start</p>
<p id="l" style="text-align: left">left</p>
</body>
</html>
~~~

بعد ما تفتحها اكتب في الـ Console [[document.documentElement.dir = 'ltr']] وقارن.

**الإجابة:** اللي [[start]] بس هي اللي بتتحرك. [[start]] معناها «بداية السطر»، والبداية بتتحدد من الاتجاه: يمين في [[rtl]] وشمال في [[ltr]]. أما [[left]] فكلمة ثابتة: شمال دايمًا، مهما الاتجاه اتغيّر.

ولاحظ إن الفقرتين نفسهم اتحركوا كمان، لأن الصندوق نفسه بيبدأ من ناحية الاتجاه. عشان كده القياس هنا مكان الكلام **جوه** الصندوق، مش مكان الصندوق.

**الغلطة الشائعة:** تكتب [[text-align: left]] و [[margin-left]] في موقع هيتترجم، وبعدين تعمل ملف CSS كامل يعكس كل ده للعربي. لو كتبت [[start]] و [[margin-inline-start]] من الأول، نفس الملف هيشتغل للغتين.

~~~text الناتج
المسافة بين شمال الصندوق وأول الكلام، بالـ px:

            rtl      ltr
start       272    0     اتحركت
left        0      0       فضلت شمال
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** لستة تعليقات في صفحة عربي، والاسم جاي من الداتابيز: [[<li>Mona_7 5 تعليقات</li>]]. افتحها وبص الرقم 5 لازق في مين، وبعدين صلّحها.`, done: R`من غير عزل الرقم 5 اتعرض يمين الاسم ولازق فيه كأنه جزء منه ([[Mona_7 5]] وبعدهم [[تعليقات]] لوحدها)، لأن الرقم بياخد اتجاه الكلام الإنجليزي اللي جنبه. بـ [[<bdi>Mona_7</bdi> 5 تعليقات]] الرقم رجع جنب كلمة تعليقات. اتقاس بمكان كل حرف بـ Range في Chrome.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>تعليقات</title>
</head>
<body>
<ul>
  <li id="bad">Mona_7 5 تعليقات</li>
  <li id="good"><bdi>Mona_7</bdi> 5 تعليقات</li>
</ul>
</body>
</html>
~~~

**اللي بيحصل:** الأرقام مالهاش اتجاه قوي، فبتاخد اتجاه الكلام اللي قبلها. وقبل الـ 5 حروف إنجليزي، فالمتصفح بيعتبرها جزء من الجملة الإنجليزية، ويعرضها على يمين [[Mona_7]] ولازقة فيه. والقارئ بيشوفها كأن الاسم [[Mona_7 5]].

و [[<bdi>]] معناها «اعزل اللي جوايا». فالاسم بقى كتلة لوحده، والرقم مبقاش شايف الحروف الإنجليزي، فبياخد اتجاه الفقرة العربي ويرجع جنب كلمة «تعليقات».

**ليه** [[bdi]] **تحديدًا مش** [[span]]**:** الاسم جاي من الداتابيز، يعني ممكن يبقى عربي أو إنجليزي أو أي حاجة. و [[bdi]] بتشتغل مع الاتنين من غير ما تعرف اللغة مقدمًا.

**الغلطة الشائعة:** تصلّحها بإنك تقلب ترتيب الكلام في الـ HTML. ده بيبان سليم مع اسم إنجليزي، ويبوظ مع أول اسم عربي.

~~~text الناتج
مكان كل جزء من شمال السطر، بالـ px (في rtl الجملة بتتقري من اليمين):

قبل   Mona_7: 1167-1220   الرقم 5: 1224-1232   تعليقات: 1126-1163
بعد   Mona_7: 1179-1232   الرقم 5: 1167-1175   تعليقات: 1126-1163

قبل: الرقم على يمين الاسم مباشرة (لازق فيه)
بعد: الرقم بين الاسم وكلمة تعليقات، جنب كلمة تعليقات
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** كارت حجز لـ «عيادة الشفاء» (اسم متخيل) في صفحة عربي فيه: رقم تليفون بـ +، وإيميل، وكود حجز زي [[BK-2026-17]]، وميعاد [[10:30 AM]]، وحقل إيميل يكتب فيه المريض.`, done: R`كل قيمة إنجليزي بتظهر بنفس ترتيب حروفها اللي كتبتها (الـ + في الأول)، و [[getComputedStyle(el).direction]] على كل span منهم بيرجّع [[ltr]]، وحقل الإيميل المؤشر فيه بيبدأ من الشمال.`, sol: R`~~~live 400 400
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>حجز</title>
<style>
  .card { max-width: 340px; padding: 16px; border: 1px solid #ccc; border-radius: 12px; font-family: system-ui; }
  dt { font-weight: 700; margin-top: 8px; }
  dd { margin: 0; }
  label { display: block; margin-top: 12px; }
  input { width: 100%; box-sizing: border-box; padding: 8px; }
</style>
</head>
<body>
<main class="card">
  <h1>عيادة الشفاء</h1>
  <dl>
    <dt>التليفون</dt><dd><span dir="ltr">+20 100 000 0000</span></dd>
    <dt>الإيميل</dt><dd><span dir="ltr">hello@shifa-clinic.example</span></dd>
    <dt>كود الحجز</dt><dd><span dir="ltr">BK-2026-17</span></dd>
    <dt>الميعاد</dt><dd><span dir="ltr">10:30 AM</span></dd>
  </dl>
  <label for="mail">إيميلك</label>
  <input id="mail" type="email" dir="ltr" autocomplete="email">
</main>
</body>
</html>
~~~

**ليه كل قيمة في** [[span dir="ltr"]]**:** من غيرها الـ + بتتعامل كعلامة ملهاش اتجاه، فبتتنقل لآخر الرقم، و [[BK-2026-17]] بتتقسم وتتعرض قطع. و [[dir="ltr"]] بتعزل القيمة وبتمشّيها من الشمال لليمين، والجملة العربية حواليها زي ما هي.

**ليه** [[dir="ltr"]] **على الـ input مش في الـ CSS:** الإيميل والتليفون إنجليزي دايمًا مهما كانت لغة الصفحة، فالمؤشر لازم يبدأ من الشمال. وده معلومة عن البيانات نفسها، فمكانها الـ HTML.

**الغلطة الشائعة:** تكتب [[dir="ltr"]] على الـ dd كله أو تعمل [[text-align: left]]. القيمة هتتقري صح بس هتروح أقصى الشمال، بعيد عن العنوان بتاعها.

~~~text الناتج
القيم زي ما اتعرضت في الترتيب (من الشمال لليمين):
+20 100 000 0000 , hello@shifa-clinic.example , BK-2026-17 , 10:30 AM
أول حرف من شمال الرقم هو +: true

direction لكل span: ltr , ltr , ltr , ltr
direction الحقل: ltr   text-align المحسوبة: start
المؤشر بيبدأ من شمال الحقل: x الـ input = 25
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** حقل بحث بـ [[dir="auto"]]. اكتب فيه [[hello]] وبعدين امسحه واكتب [[أهلا]]، وفي كل مرة اسأل [[input.matches(':dir(rtl)')]] في الـ Console.`, done: R`مع الإنجليزي الحقل بقى ltr ([[:dir(ltr)]] رجّع [[true]])، ومع العربي بقى rtl، من غير JavaScript. وعرفت إن [[dir="auto"]] بيختار حسب أول حرف «قوي» في الكلام، فهو أنسب لحقل ممكن يتكتب فيه أي لغة.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بحث</title>
</head>
<body>
<label for="q">دوّر</label>
<input id="q" type="search" dir="auto">
</body>
</html>
~~~

وفي الـ Console بعد كل كتابة:

~~~js
const input = document.querySelector('#q');
input.matches(':dir(ltr)');
input.matches(':dir(rtl)');
~~~

**ليه بيشتغل:** [[dir="auto"]] بيخلي المتصفح يبص على أول حرف «قوي» في القيمة. الحرف القوي يعني حرف ليه اتجاه محدد، عربي أو لاتيني. أما الأرقام والعلامات فمش قوية، فبيعدّي عليها ويدوّر على اللي بعدها. فـ [[123 أهلا]] بتطلع rtl.

والتغيير بيحصل وانت بتكتب، من غير JavaScript ولا event.

**الغلطة الشائعة:** تعمل [[oninput]] يفحص الحروف ويغيّر [[dir]] بإيدك. ده سطور كتير لحاجة المتصفح بيعملها بكلمة واحدة، وغالبًا هتنسى حالة الرقم في الأول. وكمان [[dir="auto"]] ينفع على عنصر عرض، زي تعليق جاي من مستخدم.

~~~text الناتج
القيمة      :dir(ltr)   :dir(rtl)
فاضي        true       false     (بياخد اتجاه الصفحة)
hello       true        false
أهلا        false       true
123 أهلا    false       true
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** [[lang]] مش لقارئ الشاشة بس. دوّر في MDN على ٣ حاجات تانية بتتغيّر حسب قيمته (ابدأ بصفحة [[hyphens]] و [[:lang()]]).`, done: R`عندك ٣: تقسيم الكلمات في آخر السطر ([[hyphens: auto]] مش بيشتغل من غير lang)، و selector [[:lang(en)]]، واختيار الخط والترجمة التلقائية في المتصفح. ولكل واحد سطر كود جربته.`, sol: R`**الإجابة النموذجية: ٣ حاجات بتتغيّر بـ** [[lang]] **غير قارئ الشاشة:**

~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>lang</title>
<style>
  p { width: 90px; hyphens: auto; }
  :lang(en) { font-style: italic; }
  .up { text-transform: uppercase; }
</style>
</head>
<body>
<p lang="en">internationalization</p>
<span lang="tr" class="up">i</span>
<span lang="en" class="up">i</span>
</body>
</html>
~~~

| الحاجة | بتتغيّر إزاي |
|---|---|
| [[hyphens: auto]] | المتصفح بيقسم الكلمة بقواعد اللغة، ومن غير [[lang]] مبيقسمش خالص |
| [[:lang(en)]] | selector بيختار العناصر حسب لغتها، حتى لو اللغة جاية من عنصر أب |
| [[text-transform]] | حرف [[i]] الصغير في التركي كبيره [[İ]] بنقطة، مش [[I]] |

وكمان: المتصفح بيستخدم [[lang]] في اختيار الخط لو الحروف مشتركة بين لغات، وعشان يقرر يعرض الترجمة ولا لأ. دول من وثائق MDN، مش من تجربة هنا.

**اللي مانفعش في التجربة:** [[hyphens: auto]] محتاج قاموس تقسيم للغة، و Chrome بيحمّله لوحده بعد التثبيت. في المتصفح الآلي اللي اتجرب فيه مكانش موجود، فالفقرة ماتقسمتش لا بـ lang ولا من غيره. فالسطر بتاعه من وثائق MDN، وجرّبه انت في Chrome العادي. ونفس الكلام علامات [[<q>]]: كتير من المراجع بتقول إنها بتتغيّر بالـ lang، بس Chrome هنا عرض [[“ ”]] مع [[fr]] و [[en]] زي بعض.

**الغلطة الشائعة:** تسيب [[lang="en"]] جاية من قالب إنجليزي على صفحة عربي. الشكل مش هيتغيّر، بس قارئ الشاشة هيقرا العربي بنطق إنجليزي، و Chrome هيعرض ترجمة غلط.

~~~text الناتج
:lang(en) على الفقرة  →  font-style = italic
uppercase لحرف i:  tr = İ   en = I
hyphens: auto: ارتفاع الفقرة بـ lang = 18px ومن غيره 18px (مفيش قاموس في الجهاز ده، فمتساويين)
~~~` },
            { lvl: 'تطبيق', t: R`**حالتين في عنوان درس:** عندك [[شغّل السيرفر (Node Basics)]] في عمود عرضه 210px. (١) الاسم الإنجليزي بيتقسم على سطرين. (٢) ولما العنوان بقى [[display: flex]] عشان أيقونة جنبه، المسافات حوالين الاسم اختفت. صلّح الاتنين، وقيس [[getClientRects().length]] للـ [[<bdi>]] في الأولى.`, done: R`الاسم وأقواسه على سطر واحد، والمسافات رجعت مع الـ flex.`, sol: R`~~~live 330 نفس العنوان ٥ مرات
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>العناوين</title>
<style>
  body { font: 22px/1.5 system-ui; margin: .5rem; }
  p { margin: 0 0 .5rem; border: 1px solid #94a3b8; }
  .narrow { width: 210px; }
  .one { display: inline-block; }
  .flex { display: flex; align-items: center; }
</style>
</head>
<body>
<p class="narrow" id="a">شغّل السيرفر (<bdi>Node Basics</bdi>)</p>
<p class="narrow" id="b">شغّل السيرفر (<bdi class="one">Node Basics</bdi>)</p>
<p class="narrow" id="c">شغّل السيرفر <bdi class="one">(Node Basics)</bdi></p>
<p class="flex" id="d">شغّل السيرفر <bdi>Node</bdi> دلوقتي</p>
<p class="flex" id="e"><span>شغّل السيرفر <bdi>Node</bdi> دلوقتي</span></p>
</body>
</html>
~~~

~~~text عدد السطور اللي الـ bdi متوزّع عليها
a  bdi عادي                       2    Node في سطر و Basics في اللي بعده
b  inline-block                   1    بس القوس «(» لوحده في آخر السطر الأول
c  inline-block والأقواس جواه      1    كله على سطر
~~~

**الأولى:** [[<bdi>]] بيعزل الاتجاه بس، ومش بيمنع الكسر. [[display: inline-block]] بيخلي الاسم صندوق واحد بيتنقل كله. والقوسين يدخلوا جواه، وإلا القوس الأول يفضل لوحده فوق.

لو الاسم أطول من العمود نفسه، الـ inline-block بيكسر جواه عادي. وده فرق مهم عن [[white-space: nowrap]]، اللي هيخرج برا الموبايل.

**التانية:** أي أب [[display: flex]] بيعامل كل حتة كلام وكل عنصر كـ item لوحده. فالجملة بقت ٣ items، والمسافة اللي في آخر كل حتة بتتشال. اتقاس: عرض الجملة 238px بدل 250px.

**الحل:** لف العنوان كله في [[<span>]] واحد (السطر الأخير). الـ flex بيشوف item واحد، والجملة جواه كلام عادي. و [[gap]] مش حل: هيحط مسافة ثابتة حتى قبل النقطة أو الفاصلة.

**الغلطة الشائعة:** تزوّد [[&nbsp;]] حوالين الاسم. هيرجّع المسافة، بس هيلزق الكلمات في بعض ويمنع الكسر في مكان انت عايزه يكسر.` }
          ],
          title: "صفحة عربي بتتقري من اليمين صح",
          desc: R`[[lang="ar"]] بيقول لغة الصفحة، و [[dir="rtl"]] بيقلب اتجاهها كلها: النص يبدأ من اليمين، والـ flex بيرص من اليمين، والـ grid بيبدأ من اليمين. الاتنين على [[<html>]].

ولو جوه صفحة عربي فيه حاجة لازم تفضل LTR (رقم تليفون، أو كود، أو إيميل)، حط عليها [[dir="ltr"]] لوحدها.`,
          example: R`<html lang="ar" dir="rtl">
  <body>
    <p>كلمنا على <span dir="ltr">+20 100 000 0000</span></p>
    <p>كود الخصم: <bdi>SAVE-20</bdi></p>
    <p lang="en" dir="ltr">This paragraph is English.</p>
    <input type="email" dir="ltr" placeholder="you@example.com">
  </body>
</html>`,
          try: R`اعمل صفحة بـ [[dir="rtl"]] فيها [[display: flex]] على 3 مربعات، وغيّر لـ ltr وشوف الترتيب اتقلب لوحده. وبعدين اكتب رقم تليفون فيه + من غير [[dir="ltr"]] وشوف الـ + راحت فين.`,
          flag: "script",
          deep: {
            why: R`العربي بيتكتب من اليمين، بس الأرقام والإنجليزي جوه الكلام بيتكتبوا من الشمال. المتصفح عنده خوارزمية اسمها Unicode Bidi بتحاول تظبط ده لوحدها، وبتغلط في الحاجات اللي فيها رموز زي + و - والأقواس. و [[lang]] نفسها بتأثر على قارئ الشاشة (بينطق بأنهي لغة)، والخط اللي المتصفح يختاره، وجوجل.`,
            how: R`[[dir]] مش بيقلب النص بس. هو بيحدد الـ inline direction للعنصر وكل اللي جواه: [[text-align: start]] تبقى يمين، والـ flex row بيبدأ من اليمين، وأعمدة الـ grid بتتعد من اليمين، والـ scroll الأفقي بيبدأ من اليمين. عشان كده الـ CSS الحديث بيستخدم start و end بدل left و right (درس logical properties في المستوى التاني).

الـ Bidi algorithm بيقسّم النص لقطع: حروف عربي (اتجاهها RTL قوي)، وحروف إنجليزي (LTR قوي)، ورموز وأرقام (ضعيفة أو محايدة، بتاخد اتجاه اللي جنبها). علامة + في أول رقم تليفون محايدة، فبتاخد اتجاه الجملة العربي وتروح الناحية التانية. [[dir="ltr"]] أو [[<bdi>]] بيعزلوا القطعة دي.

في Next.js مع next-intl: الـ layout بياخد الـ locale ويحط [[lang={locale}]] و [[dir={locale === "ar" ? "rtl" : "ltr"}]] على [[<html>]]، ودا اللي بيخلي نفس المكونات تشتغل في اللغتين.`,
            when: R`أي موقع عربي أو بلغتين. [[dir]] على html مرة واحدة، و [[dir="ltr"]] على الأرقام والأكواد والإيميلات والأوقات.`,
            mistakes: R`تستخدم [[text-align: right]] بدل [[dir="rtl"]]: النص بيتحاذى يمين بس الترتيب والعلامات كلها غلط. وتحط [[dir="rtl"]] على body بس، فالـ scrollbar والحاجات اللي برا الـ body تفضل LTR. وفي مشروع حقيقي زرار تبديل الثيم كان حسابه بـ [[translate-x]] والـ thumb بيتحرك غلط في العربي، فاتحل بـ [[dir="ltr"]] على الزرار نفسه: حل مقبول لعنصر شكله مش مرتبط باللغة.`
          },
          teach: R`## الفكرة في سطرين

[[lang]] بيقول «الكلام ده بأنهي لغة»، و [[dir]] بيقول «بيتكتب من أنهي ناحية». بنحطهم مرة على [[<html>]] للصفحة كلها، وبعدين بنعزل الحتت اللي اتجاهها مختلف (أرقام، أكواد، إيميلات). كل النتايج تحت من Chrome (headless): قست مكان كل حرف على الشاشة بـ [[Range.getBoundingClientRect()]] ورتبتهم من الشمال لليمين، فعرفت المتصفح رسم الكلام بأنهي ترتيب.

---

## ١. [[<html lang="ar" dir="rtl">]]

- [[lang]] من language. القيمة كود اللغة: [[ar]] عربي، [[en]] إنجليزي. ده بيأثر على نطق قارئ الشاشة، والخط اللي المتصفح يختاره، وجوجل.
- [[dir]] من direction، وقيمه: [[rtl]] (right-to-left، من اليمين للشمال)، و [[ltr]] (left-to-right)، و [[auto]] (المتصفح يخمّن من أول حرف قوي).

[[dir]] مش بيأثر على الكلام بس، بيأثر على ترتيب العناصر كمان. حطيت 3 مربعات في [[display: flex]] وقست مكانهم (x) في نافذة عرضها 800:

| [[dir]] على html | المربع 1 | المربع 2 | المربع 3 |
|---|---|---|---|
| [[rtl]] | 784 (أقصى اليمين) | 776 | 768 |
| [[ltr]] | 8 (أقصى الشمال) | 16 | 24 |

نفس الـ CSS بالظبط، والترتيب اتقلب لوحده.

---

## ٢. ليه الأرقام بتتلخبط؟ (الـ Bidi)

المتصفح بيقسّم الحروف لـ 3 أنواع:

| النوع | أمثلة | اتجاهه |
|---|---|---|
| قوي RTL | حروف عربي | يمين لشمال |
| قوي LTR | حروف إنجليزي | شمال ليمين |
| ضعيف أو محايد | أرقام، [[+]]، [[-]]، مسافات، أقواس | بياخد اتجاه اللي حواليه |

الخوارزمية دي اسمها Unicode Bidirectional Algorithm (bidi = اتجاهين). والمشكلة دايمًا في الحروف المحايدة.

---

## ٣. [[<span dir="ltr">+20 100 000 0000</span>]]

[[<span>]] عنصر inline ملوش أي معنى ولا شكل، بنستخدمه عشان نحط attribute على حتة من الكلام. قست الرقم في الحالتين:

~~~text الترتيب على الشاشة من الشمال لليمين
من غير dir="ltr":   0000 000 100 20+  [الكلام العربي]
مع dir="ltr":       +20 100 000 0000  [الكلام العربي]
~~~

من غير العزل، المسافات بين المجموعات محايدة فاخدت اتجاه الفقرة (RTL)، فالمجموعات اترصّت من اليمين: [[20]] الأول على اليمين وبعده [[100]]... والـ [[+]] راحت على أقصى الشمال. مع [[dir="ltr"]] الحتة كلها بقت LTR وطلعت زي ما اتكتبت.

---

## ٤. [[<bdi>SAVE-20</bdi>]]

[[bdi]] اختصار bidirectional isolation: «اعزل الكلام ده عن اللي حواليه، واعرف اتجاهه من محتواه». بنستخدمه للكلام اللي مش عارفين لغته مقدمًا (اسم مستخدم، أو كود من الداتابيز).

في المثال بالظبط ([[كود الخصم: <bdi>SAVE-20</bdi>]]) الشكل طلع زي ما هو بـ span أو bdi، لأن مفيش بعده حاجة تتلخبط. الفرق بيبان لما ييجي بعده رقم:

~~~text اللي اترسم (الترتيب زي ما بتقراه من اليمين)
كتب <span>Ali</span> 3 تعليقات   →   كتب 3 Ali تعليقات   (غلط)
كتب <bdi>Ali</bdi> 3 تعليقات    →   كتب Ali 3 تعليقات   (صح)
~~~

من غير عزل، الرقم [[3]] اتلزق في الـ [[Ali]] كأنهم جملة إنجليزي واحدة واتقلب مكانه. [[<bdi>]] قفل على [[Ali]] لوحدها، فالرقم رجع مكانه في الجملة العربي.

---

## ٥. [[<p lang="en" dir="ltr">]]

فقرة إنجليزي كاملة: [[lang="en"]] عشان قارئ الشاشة ينطقها إنجليزي، و [[dir="ltr"]] عشان تبدأ من الشمال. اتقاس: الفقرة دي بتبدأ عند x = 8 (الشمال)، والفقرات العربي بتخلص عند 792 (اليمين).

---

## ٦. [[<input type="email" dir="ltr">]]

الإيميل دايمًا إنجليزي ورموز، فحقله LTR حتى في صفحة عربي. اتقاس: [[direction]] بتاع الحقل [[ltr]]، و [[text-align]] قيمته [[start]]، و [[start]] في LTR يعني الشمال. فالكتابة بتبدأ من الشمال لوحدها.

---

## الخلاصة

| الحالة | الحل |
|---|---|
| الصفحة كلها عربي | [[<html lang="ar" dir="rtl">]] |
| رقم تليفون أو كود جوه كلام عربي | [[dir="ltr"]] على span حواليه |
| كلام جاي من المستخدم ومش عارف لغته | [[<bdi>]] |
| فقرة بلغة تانية | [[lang]] و [[dir]] على الفقرة نفسها |
| حقول الإيميل والروابط | [[dir="ltr"]] على الـ input |

- [[dir]] بيقلب ترتيب الـ flex والـ grid كمان، مش الكلام بس.
- [[text-align: right]] مش بديل لـ [[dir="rtl"]].`,
          lines: [
            "الصفحة عربي واتجاهها من اليمين للشمال.",
            R`بداية المحتوى اللي بيظهر. الـ body بيورث [[dir="rtl"]] من الـ html، فكل اللي جواه بيبدأ من اليمين من غير ما تكتب dir تاني.`,
            R`رقم تليفون جوه جملة عربي: [[dir="ltr"]] عشان الـ + والمسافات متتلخبطش.`,
            R`[[<bdi>]] بيعزل اتجاه كلام جاي من المستخدم أو الداتابيز ومش عارف لغته.`,
            "فقرة إنجليزي كاملة جوه صفحة عربي: لغتها واتجاهها.",
            "حقل الإيميل دايمًا LTR حتى في صفحة عربي.",
            R`نهاية الـ body: الـ dir اللي على العناصر اللي جواه (الـ span والـ p والـ input) بيأثر عليهم هما بس، وباقي الصفحة لسه rtl.`,
            R`نهاية الـ html: الـ [[lang]] و [[dir]] اللي اتكتبوا عليه في أول سطر شغالين على الصفحة كلها لحد هنا.`
          ],
          sol: R`مع [[dir="rtl"]]: المربع 1 على أقصى اليمين، وبعده 2 على شماله، وبعده 3. غيّر لـ [[ltr]]: 1 بقى على أقصى الشمال والترتيب اتعكس، من غير ما تلمس أي CSS. ده لأن flex بيمشي على اتجاه الكتابة (main-start بيبقى اليمين في rtl).

رقم التليفون [[+20 100 000 0000]] من غير [[dir="ltr"]] جوه فقرة عربي بيتعرض كده: [[0000 000 100 20+]]. الـ + راحت آخر الرقم (على الشمال)، والأدهى إن المجموعات اتعكس ترتيبها لأن المسافات اللي بينها بتاخد اتجاه الفقرة (rtl). مع [[<span dir="ltr">]] بيرجع [[+20 100 000 0000]] زي ما كتبته.

الغلط الشائع إنك تفتكر المشكلة في الـ + بس فتحلها بإنك تشيلها؛ المجموعات برضه هتتعكس طول ما فيه مسافات. الحل دايمًا تعزل الرقم بـ [[dir="ltr"]] أو [[<bdi>]].`
        },
        {
          cmd: "semantic HTML",
          ref: [
            { t: "MDN: HTML, a good basis for accessibility", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML" },
            { t: "WHATWG: the section element", url: "https://html.spec.whatwg.org/multipage/sections.html#the-section-element" },
            { t: "MDN: <section>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section" },
            { t: "MDN Curriculum: Semantic HTML", url: "https://developer.mozilla.org/en-US/curriculum/core/semantic-html/" },
            { t: "MDN Curriculum: Accessibility", url: "https://developer.mozilla.org/en-US/curriculum/core/accessibility/" },
          ],
          practice: [
            { lvl: 'تطبيق', t: R`**ابني:** صفحة هبوط لـ «عيادة الابتسامة» (اسم متخيل) من ٧ أجزاء: الهيرو، والخدمات، والخطوات، والأطبا، والأسعار، والأسئلة، والتواصل. كل جزء [[<section id="...">]] وجواه h2، والـ header فيه nav بلينك لكل جزء، والفوتر برّه الـ main.`, done: R`تاب Accessibility (أو ARIA snapshot) بيورّي banner و navigation و main و contentinfo، وفيه h1 واحد وتحته ٧ h2، والضغط على أي لينك في الـ nav بينزل للجزء بتاعه والـ URL بيبقى فيه [[#الاسم]].`, sol: R`~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عيادة الابتسامة</title>
<style>section { min-height: 60vh; scroll-margin-top: 16px; }</style>
</head>
<body>
<header>
  <a href="#hero">عيادة الابتسامة</a>
  <nav aria-label="أجزاء الصفحة">
    <a href="#hero">البداية</a>
    <a href="#services">الخدمات</a>
    <a href="#steps">الخطوات</a>
    <a href="#doctors">الأطبا</a>
    <a href="#prices">الأسعار</a>
    <a href="#faq">الأسئلة</a>
    <a href="#contact">التواصل</a>
  </nav>
</header>
<main>
  <h1>ابتسامة تثق فيها</h1>
  <section id="hero"><h2>ليه عيادتنا؟</h2><p>كشف أول مرة مجانًا.</p></section>
  <section id="services"><h2>الخدمات</h2><p>تنظيف وتبييض وتقويم.</p></section>
  <section id="steps"><h2>الخطوات</h2><p>احجز، واكشف، وابدأ.</p></section>
  <section id="doctors"><h2>الأطبا</h2><p>٥ أطبا متخصصين.</p></section>
  <section id="prices"><h2>الأسعار</h2><p>الكشف من ٢٠٠ جنيه.</p></section>
  <section id="faq"><h2>الأسئلة</h2><p>بنستقبل الأطفال من سن ٣ سنين.</p></section>
  <section id="contact"><h2>التواصل</h2><p>اتصل على <a href="tel:+200000000000">الرقم ده</a>.</p></section>
</main>
<footer><p>عيادة الابتسامة، كل الحقوق محفوظة.</p></footer>
</body>
</html>
~~~

**اللي يفرق هنا:**

- [[header]] مباشرة تحت الـ body بيبقى landmark اسمه banner. و [[footer]] برّه الـ main بيبقى contentinfo. لو حطيت الفوتر جوه [[main]] هيفقد الـ role ده.
- الـ [[aria-label]] على [[nav]] بيسمّيها، فقارئ الشاشة يقول «أجزاء الصفحة navigation».
- [[href="#services"]] بيدوّر على [[id="services"]] وينزل له، والـ URL بيتغيّر ومن غير reload.
- [[scroll-margin-top]] بيسيب مسافة فوق الجزء لما ينزل له.

**الغلطة الشائعة:** تستخدم [[h3]] تحت [[h1]] عشان حجمها عجبك، أو [[h1]] في كل section. الحجم شغل CSS، والرقم معناه الترتيب.

~~~text الناتج
- banner:
  - navigation "أجزاء الصفحة":
- main:
  - heading "ابتسامة تثق فيها" [level=1]
  - heading "ليه عيادتنا؟" [level=2]
  - heading "الخدمات" [level=2]
  - heading "الخطوات" [level=2]
  - heading "الأطبا" [level=2]
  - heading "الأسعار" [level=2]
  - heading "الأسئلة" [level=2]
  - heading "التواصل" [level=2]
- contentinfo:

landmarks: banner , navigation , main , contentinfo
h1 = 1   h2 = 7
بعد الضغط على «الأسعار»: الـ URL فيه #prices   والجزء فوق الشاشة عند y = 16
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**refactor:** خد الصفحة دي: [[<div class="header">]] فيه اللوجو والقايمة، و [[<div class="content">]] للمحتوى، و [[<div class="footer">]]. حوّلها لعناصر semantic من غير ما الشكل يتغيّر ولا class واحد يتشال.`, done: R`قبل: axe طلّع [[region]] (محتوى برّه أي landmark). بعد: صفر violations، والصفحة شكلها نفس الشكل بالظبط (خد screenshot قبل وبعد وقارن)، والـ landmarks الأربعة ظاهرين في تاب Accessibility.`, sol: R`قبل:

~~~live 260 260 before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>متجر النور</title>
<style>
  .header { background: #124; color: #fff; padding: 12px; }
  .header a { color: #fff; margin-inline-start: 12px; }
  .content { padding: 12px; }
  .footer { background: #eee; padding: 12px; }
</style>
</head>
<body>
<div class="header">
  <span class="logo">متجر النور</span>
  <div class="menu"><a href="#a">الرئيسية</a><a href="#b">العروض</a></div>
</div>
<div class="content"><h1>أهلًا</h1><p>أحدث العروض هنا.</p></div>
<div class="footer">كل الحقوق محفوظة</div>
</body>
</html>
~~~

بعد (نفس الـ classes، والـ tags بس اللي اتغيّرت):

~~~live 260 260 after.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>متجر النور</title>
<style>
  .header { background: #124; color: #fff; padding: 12px; }
  .header a { color: #fff; margin-inline-start: 12px; }
  .content { padding: 12px; }
  .footer { background: #eee; padding: 12px; }
</style>
</head>
<body>
<header class="header">
  <span class="logo">متجر النور</span>
  <nav class="menu" aria-label="الرئيسية"><a href="#a">الرئيسية</a><a href="#b">العروض</a></nav>
</header>
<main class="content"><h1>أهلًا</h1><p>أحدث العروض هنا.</p></main>
<footer class="footer">كل الحقوق محفوظة</footer>
</body>
</html>
~~~

**ليه الشكل مبيتغيّرش:** [[div]] و [[header]] و [[main]] و [[footer]] و [[nav]] كلهم [[display: block]] افتراضيًا ومن غير مسافات. والـ CSS مربوط بالـ class مش بالـ tag. فالتغيير في المعنى بس.

**ليه الـ class فضل:** الـ CSS والـ JavaScript ممكن يكونوا معتمدين عليه. الـ refactor معناه إن الناتج ميتغيّرش.

**الغلطة الشائعة:** تكتب [[<section class="header">]]. [[section]] معناها جزء من المحتوى، مش رأس الصفحة، ومن غير اسم ملهاش أي role.

~~~text الناتج
axe قبل: landmark-one-main , region
axe بعد: 0 violations
الـ landmarks بعد: banner , navigation , main , contentinfo
الـ screenshot قبل وبعد متطابقين بايت ببايت على 1280: true
overflow على 360: 0px
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صفحة فيها header فوق خالص، و article جواه header و footer، و aside، و section ليه [[aria-labelledby]]، و section تاني من غيره. اكتب الـ role اللي تتوقّعه لكل واحد، وبعدين شوف تاب Accessibility.`, done: R`الـ header اللي فوق banner، بس الـ header والـ footer اللي جوه الـ article ملهمش landmark خالص (بقوا جزء من الـ article)، و aside بقى complementary، والـ section اللي ليه اسم بقى region، واللي من غير اسم ملوش role. اتشاف في ARIA snapshot من Chrome.`, sol: R`~~~live 290 290
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأدوار</title>
</head>
<body>
<header>رأس الموقع</header>
<main>
  <article>
    <header><h1>المقال</h1></header>
    <p>نص المقال.</p>
    <footer>كتبته سلمى</footer>
  </article>
  <aside>روابط جانبية</aside>
  <section aria-labelledby="t"><h2 id="t">التعليقات</h2></section>
  <section><h2>جزء من غير اسم</h2></section>
</main>
</body>
</html>
~~~

| العنصر | الـ role | ليه |
|---|---|---|
| [[header]] فوق خالص | banner | تحت الـ body مباشرة، فهو رأس الموقع كله |
| [[header]] جوه article | مفيش landmark | ده رأس المقال بس، مش الموقع |
| [[footer]] جوه article | مفيش landmark | نفس السبب |
| [[aside]] | complementary | محتوى مكمّل للصفحة |
| [[section]] ليه اسم | region | الاسم هو اللي بيخليه landmark |
| [[section]] من غير اسم | ملوش role | بيتعامل معاملة div |

**القاعدة:** [[header]] و [[footer]] بيتحسبوا landmarks بس لو مش جوه [[article]] أو [[aside]] أو [[main]] أو [[nav]] أو [[section]]. نفس الـ tag معناه بيتغيّر حسب مكانه.

**الغلطة الشائعة:** تحط [[section]] على كل حاجة وتفتكر إن الصفحة بقت semantic. من غير اسم هو مجرد div، والعلاج [[aria-labelledby]] على عنوانه.

~~~text الناتج
ARIA snapshot من Chrome:
- banner: رأس الموقع
- main:
  - article:
    - heading "المقال" [level=1]
    - paragraph: نص المقال.
    - text: كتبته سلمى
  - complementary: روابط جانبية
  - region "التعليقات":
    - heading "التعليقات" [level=2]
  - heading "جزء من غير اسم" [level=2]
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة فيها اتنين [[<main>]]، والعنوان اللي بعد h1 هو h4 «عشان الخط أصغر». شغّل axe (إضافة axe DevTools أو Lighthouse) وصلّح كل اللي يطلع.`, done: R`axe قبل التصليح طلّع [[landmark-no-duplicate-main]] و [[heading-order]] (ومعاهم [[landmark-unique]])، وبعد ما بقى main واحد والعنوان h2 (والخط صغّرته بـ CSS) بقوا صفر.`, sol: R`قبل:

~~~live 160 160 before.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عيادة</title>
</head>
<body>
<main><h1>عيادة النور</h1></main>
<main><h4>المواعيد</h4><p>كل يوم من ١٠ لـ ١٠.</p></main>
</body>
</html>
~~~

بعد:

~~~live 150 150 after.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عيادة</title>
<style>.small-title { font-size: 1rem; }</style>
</head>
<body>
<main>
  <h1>عيادة النور</h1>
  <h2 class="small-title">المواعيد</h2>
  <p>كل يوم من ١٠ لـ ١٠.</p>
</main>
</body>
</html>
~~~

**التلات مشاكل:**

- [[main]] المفروض يبقى واحد بس في الصفحة. هو الـ landmark اللي برنامج قراءة الشاشة بينط عليه مباشرة، واتنين بيخلوا الحركة ملخبطة.
- [[landmark-unique]] طلعت عشان الاتنين ليهم نفس الـ role ونفس الاسم الفاضي، فمفيش طريقة تفرّق بينهم.
- [[heading-order]]: من h1 لـ h4 نطّة، وقارئ الشاشة بيستخدم مستويات العناوين كفهرس، فبيبان إن فيه أجزاء ضايعة.

**التصليح الصح للحجم:** العنوان بيتصغّر بالـ CSS، والمستوى بيتحدد من ترتيب الكلام. القاعدة: h2 تحت h1، ولو عايزه أصغر، class.

**الغلطة الشائعة:** تستبدل h4 بـ [[<p><b>...</b></p>]] عشان axe يسكت. كده العنوان اختفى من فهرس قارئ الشاشة، والمشكلة بقت أسوأ.

~~~text الناتج
axe قبل: heading-order , landmark-no-duplicate-main , landmark-unique
axe بعد: 0 violations
عدد main بعد = 1   العناوين: H1 32px , H2 16px
~~~` },
            { lvl: 'تحدي', t: R`**أشكال:** ٣ كروت آراء عملا بـ [[<figure>]] و [[<blockquote>]] و [[<figcaption>]]، وكل كارت فيه دايرة بأول حرف من اسم العميل (من غير صور: [[width]] و [[height]] 48px و [[border-radius: 50%]] ولون خلفية)، وعلامة تنصيص كبيرة باهتة بـ [[::before]].`, done: R`الدواير مدورة بالظبط ([[getBoundingClientRect]] بيقول 48×48)، والحرف في نص الدايرة، والكلام نفسه جوه blockquote واسم العميل جوه figcaption في تاب Elements. وعلامة التنصيص زينة: لو تاب Accessibility بيقراها جزء من الرأي، خليها [[content: "”" / ""]] عشان متتقريش.`, sol: R`~~~live 360 500
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>آراء العملا</title>
<style>
  body { font-family: system-ui; margin: 16px; background: #f4f4f5; }
  h1 { text-align: center; }
  .reviews { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); max-width: 900px; margin-inline: auto; }
  figure { position: relative; margin: 0; padding: 20px; background: #fff; border-radius: 12px; }
  figure::before {
    content: "”" / "";
    position: absolute; inset-block-start: 0; inset-inline-end: 12px;
    font-size: 72px; line-height: 1; color: #d4d4d8;
  }
  blockquote { margin: 0 0 12px; }
  figcaption { display: flex; align-items: center; gap: 10px; font-weight: 600; }
  .avatar {
    width: 48px; height: 48px; flex: none;
    border-radius: 50%; background: #0f766e; color: #fff;
    display: grid; place-items: center;
  }
</style>
</head>
<body>
<main>
<h1>آراء العملا</h1>
<section class="reviews" aria-label="آراء العملا">
  <figure>
    <blockquote>الطلب وصل في نفس اليوم والخدمة ممتازة.</blockquote>
    <figcaption><span class="avatar" aria-hidden="true">م</span>منى سامي</figcaption>
  </figure>
  <figure>
    <blockquote>أول مرة أشتري أونلاين ومتعبش.</blockquote>
    <figcaption><span class="avatar" aria-hidden="true">ك</span>كريم عادل</figcaption>
  </figure>
  <figure>
    <blockquote>الأسعار كويسة والتواصل سريع.</blockquote>
    <figcaption><span class="avatar" aria-hidden="true">س</span>سلمى فؤاد</figcaption>
  </figure>
</section>
</main>
</body>
</html>
~~~

**كل جزء بيعمل إيه:**

- [[figure]] وحدة قايمة بذاتها، و [[figcaption]] وصفها. و [[blockquote]] معناها «كلام منقول من حد».
- [[.avatar]]: [[width]] و [[height]] متساويين و [[border-radius: 50%]] يطلعوا دايرة. و [[flex: none]] بتمنع الدايرة تنضغط لو الاسم طويل.
- [[display: grid; place-items: center]] أقصر طريقة لتوسيط حرف في النص.
- [[aria-hidden="true"]] على الدايرة، لأن الحرف زينة والاسم مكتوب جنبها.
- [[position: relative]] على الكارت عشان [[::before]] يتحدد مكانه بالنسبة له.
- [[content: "”" / ""]]: اللي بعد الـ [[/]] هو النص البديل لقارئ الشاشة، وفاضي يعني «متقراش».

**الغلطة الشائعة:** تكتب [[width: 48px]] و [[height: 48px]] جوه flex من غير [[flex: none]]. الدايرة تتحول بيضاوي أول ما الاسم يطول.

~~~text الناتج
مقاس الدايرة: 48×48  border-radius: 50%
مركز الدايرة (1046, 184)  ومركز الحرف (1046, 184)
الأعمدة: 1280 = 289.328px 289.328px 289.344px   360 = 328px
overflow على 360: 0px   axe: 0 violations
اللي بيتقري من أول كارت: - figure "منى سامي": - blockquote: الطلب وصل في نفس اليوم والخدمة ممتازة. - text: منى سامي
~~~` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** عندك JSON فيه ٤ مقالات لمدونة طبخ متخيلة: [[{"title":"عيش بلدي في البيت","date":"2026-03-01","author":"شيف سلمى"}]] وزيّه ٣. اكتب لكل مقال [[<article>]] فيه h2 و [[<time datetime="2026-03-01">١ مارس</time>]] واسم الكاتب.`, done: R`كل article ليه عنوان، وكل [[time]] الـ datetime بتاعه بصيغة [[YYYY-MM-DD]] والكلام اللي جواه مكتوب للقارئ، والـ validator مش بيشتكي من أي datetime، والمقالات الأربعة جوه section واحد عنوانه «أحدث الوصفات».`, sol: R`~~~live 420 420
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>مدونة طبخ</title>
</head>
<body>
<main>
  <section aria-labelledby="latest">
    <h1 id="latest">أحدث الوصفات</h1>
    <article>
      <h2>عيش بلدي في البيت</h2>
      <p><time datetime="2026-03-01">١ مارس</time>، كتبته شيف سلمى</p>
    </article>
    <article>
      <h2>كشري بالعدس الأصفر</h2>
      <p><time datetime="2026-03-08">٨ مارس</time>، كتبته شيف سلمى</p>
    </article>
    <article>
      <h2>مكرونة بشاميل خفيفة</h2>
      <p><time datetime="2026-03-15">١٥ مارس</time>، كتبه شيف عادل</p>
    </article>
    <article>
      <h2>كنافة بالمانجا</h2>
      <p><time datetime="2026-03-22">٢٢ مارس</time>، كتبته شيف هدى</p>
    </article>
  </section>
</main>
</body>
</html>
~~~

**ترتيب العناوين:** «أحدث الوصفات» هو عنوان الصفحة h1، والمقالات h2 تحته. ولو ضفت فوقه h1 تاني زي اسم المدونة، ينزل هو h2 والمقالات h3، عشان الترتيب ميتكسرش.

**الجزء المهم:** [[time]] فيه كلامين: اللي بيتقري للقارئ «١ مارس»، واللي الجهاز بيفهمه [[2026-03-01]]. فجوجل والتقويم يعرفوا التاريخ حتى لو الكلام جواه عربي. الصيغة لازم [[YYYY-MM-DD]] وبأرقام إنجليزي.

**ليه** [[article]]**:** كل وصفة ممكن تتقري لوحدها، حتى لو اتنقلت لصفحة تانية. ده الاختبار: لو الجزء مالوش معنى لوحده، يبقى مش article.

**الغلطة الشائعة:** تكتب [[datetime="١ مارس"]] أو [[datetime="2026-3-1"]]. التانية من غير صفر، والـ validator بيرفضها.

~~~text الناتج
validator: عدد الـ errors = 0
عدد article = 4، وكلهم ليهم عنوان: true
datetime: 2026-03-01 , 2026-03-08 , 2026-03-15 , 2026-03-22
والتجربة العكسية datetime="2026-3-1": الـ validator طلّع 1 error
overflow على 360: 0px   axe: 0 violations
~~~` },
          ],
          title: "استخدم العنصر اللي معناه صح مش div لكل حاجة",
          desc: R`بدل ما الصفحة كلها [[div]]، فيه عناصر ليها معنى: [[header]] لرأس الصفحة، و [[nav]] للروابط الرئيسية، و [[main]] للمحتوى الأساسي (واحد بس)، و [[section]] لجزء ليه عنوان، و [[article]] لحاجة كاملة لوحدها زي بوست أو كارت منتج، و [[aside]] لمحتوى جانبي، و [[footer]] لآخر الصفحة.

شكلهم على الشاشة زي الـ div بالظبط. الفرق إن قارئ الشاشة وجوجل والمتصفح نفسه فاهمين كل جزء إيه.`,
          example: R`<header>
  <a href="/">متجري</a>
  <nav aria-label="الرئيسية">
    <a href="/products">المنتجات</a>
  </nav>
</header>
<main>
  <h1>أحدث المنتجات</h1>
  <section>
    <h2>الأكثر مبيعًا</h2>
    <article>كارت منتج</article>
  </section>
</main>
<footer>© 2026 متجري</footer>`,
          try: R`افتح أي صفحة ليك، ومن DevTools › Elements افتح تاب Accessibility. حوّل الـ div الرئيسي لـ main والقايمة لـ nav، وشوف الـ landmarks ظهرت في شجرة الـ accessibility.`,
          flag: "script",
          deep: {
            why: R`الـ div ملوش معنى. لما الصفحة كلها div، قارئ الشاشة بيقراها كتلة واحدة ومحدش يعرف فين القايمة وفين المحتوى. جوجل كمان بيفهم الصفحة أحسن لما يعرف فين الـ main وفين العناوين. والكود نفسه بيتقري أسهل: [[</nav>]] أوضح من [[</div>]] رقم سبعة.`,
            how: R`المتصفح بيبني من الـ DOM شجرة تانية اسمها accessibility tree، وهي اللي قارئ الشاشة بيقراها. كل عنصر semantic ليه role جاهز: [[nav]] = navigation، و [[main]] = main، و [[header]] على مستوى الصفحة = banner، و [[footer]] = contentinfo. الـ roles دي اسمها landmarks، واللي بيستخدم قارئ شاشة بيقدر ينط بينها بزرار، زي ما انت بتبص على الصفحة وتروح للجزء اللي عايزه.

العناوين h1 لـ h6 بتعمل فهرس للصفحة. قارئ الشاشة بيعرض قايمة بالعناوين، وناس كتير بتتنقل بيها. عشان كده الترتيب يهم: متختارش h4 عشان الخط صغير، اختار الرقم الصح وغيّر الحجم بالـ CSS.

[[section]] من غير عنوان ملهاش لازمة كـ landmark، استخدم div. و [[article]] مش للمقالات بس: أي حاجة مستقلة (كارت منتج، تعليق، بوست).`,
            when: "كل صفحة. ابدأ بالعنصر الـ semantic، وارجع للـ div بس لما تكون محتاج غلاف للتنسيق ملوش معنى.",
            mistakes: R`أكتر من [[main]] ظاهر في الصفحة. عناوين بتتنط (h1 وبعدها h4). [[section]] حوالين كل حاجة كأنها div. وتفتكر إن [[header]] معناه «أول حاجة في الصفحة» بس: أي section أو article ممكن يبقى ليه header بتاعه.`
          },
          teach: R`## الفكرة في سطرين

كل عنصر في المثال شكله على الشاشة زي [[div]] بالظبط، بس كل واحد بيقول **معنى** الجزء ده. والمعنى ده بيروح لشجرة اسمها accessibility tree، وهي اللي قارئ الشاشة بيقراها. فتحت المثال في Chrome (headless) وطلّعت الشجرة دي من Chrome نفسه (عن طريق [[Accessibility.getFullAXTree]] في DevTools Protocol)، وبعدين حوّلت كل العناصر لـ div وقارنت.

---

## ١. الشكل: مفيش فرق

قست [[display]] لكل عنصر:

~~~text الناتج
HEADER:block  NAV:block  MAIN:block  SECTION:block  ARTICLE:block  FOOTER:block
~~~

كلهم [[block]] زي الـ div. يعني العناصر دي مش بتغيّر الشكل، بتغيّر المعنى بس.

---

## ٢. السطور واحد واحد

| العنصر | معناه | الـ role اللي Chrome اداه |
|---|---|---|
| [[<header>]] | رأس الصفحة (لوجو وقايمة) | [[banner]] |
| [[<a href="/">]] | لينك للرئيسية. [[/]] لوحدها = أول الموقع | [[link]] |
| [[<nav aria-label="الرئيسية">]] | nav من navigation: مجموعة روابط التنقل | [[navigation "الرئيسية"]] |
| [[<main>]] | المحتوى الأساسي، واحد بس في الصفحة | [[main]] |
| [[<h1>]] | عنوان الصفحة | [[heading level=1]] |
| [[<section>]] | جزء من الصفحة ليه عنوان | [[generic]] (شرحها تحت) |
| [[<h2>]] | عنوان الجزء، مستوى أقل من h1 | [[heading level=2]] |
| [[<article>]] | حاجة كاملة لوحدها (بوست، كارت منتج) | [[article]] |
| [[<footer>]] | آخر الصفحة | [[contentinfo]] |

الـ **role** هو «نوع» العنصر عند قارئ الشاشة. و [[banner]] و [[navigation]] و [[main]] و [[contentinfo]] اسمهم **landmarks** (علامات): قارئ الشاشة بيعرض قايمة بيهم، والمستخدم بينط لأي واحد بزرار.

### [[aria-label="الرئيسية"]]

[[aria]] اختصار Accessible Rich Internet Applications: attributes بتضيف معلومات لقارئ الشاشة بس. [[aria-label]] بيدّي العنصر اسم. في الشجرة ظهر [[navigation "الرئيسية"]]، فلو فيه nav تانية في الفوتر يتفرّقوا بالاسم.

---

## ٣. الشجرة كلها: semantic مقابل div

~~~text بالعناصر الـ semantic
banner
  link "متجري"
  navigation "الرئيسية"
    link "المنتجات"
main
  heading "أحدث المنتجات" level=1
  generic
    heading "الأكثر مبيعًا" level=2
    article
contentinfo
~~~

~~~text نفس الصفحة بـ div بس
link "متجري"
generic "الرئيسية"
  link "المنتجات"
heading "أحدث المنتجات" level=1
heading "الأكثر مبيعًا" level=2
generic
generic
~~~

في نسخة الـ div مفيش ولا landmark: الـ banner والـ main والـ contentinfo اختفوا، والـ article بقى [[generic]] (يعني «حاجة ملهاش معنى»). العناوين بس اللي فضلت، لأن h1 و h2 لسه موجودين.

---

## ٤. ليه الـ [[<section>]] طلع [[generic]]؟

الـ section بيبقى landmark (role اسمه [[region]]) بس لو ليه اسم. جرّبت أدّيله اسم من عنوانه:

~~~text index.html
<section aria-labelledby="s1">
  <h2 id="s1">الأكثر مبيعًا</h2>
~~~

[[aria-labelledby]] معناها «اسمي هو الكلام اللي جوه العنصر اللي الـ id بتاعه كذا». والنتيجة في الشجرة:

~~~text الناتج
region "الأكثر مبيعًا"
  heading "الأكثر مبيعًا" level=2
~~~

---

## ٥. ليه الـ [[header]] بقى banner؟

لأنه مباشرة جوه الـ body. لو حطيت header جوه article أو section، مش بيبقى banner (هو رأس الجزء ده بس، مش رأس الصفحة). ونفس الكلام للـ footer و [[contentinfo]].

---

## الخلاصة

- العناصر الـ semantic شكلها زي الـ div، والفرق في الـ role اللي قارئ الشاشة بيشوفه.
- [[header]] و [[nav]] و [[main]] و [[footer]] = landmarks يقدر ينط بينهم.
- [[section]] من غير اسم = div. ادّيله [[aria-labelledby]] لو عايزه landmark.
- العناوين بالترتيب (h1 ثم h2)، والحجم يتغيّر بالـ CSS مش برقم العنوان.`,
          lines: [
            "رأس الصفحة: اللوجو والقايمة.",
            R`اللوجو لينك للرئيسية: [[href="/"]] يعني أول الموقع. اللوجو اللي مش لينك بيضايق الناس اللي متعودين يدوسوا عليه عشان يرجعوا.`,
            R`الروابط الرئيسية. [[aria-label]] بيفرّقها لو فيه أكتر من nav (زي nav في الفوتر).`,
            R`لينك لصفحة المنتجات جوه الـ nav. لينكات القايمة بتبقى [[<a>]] مش [[<button>]] لأنها بتوديك صفحة تانية (درس «a و button»).`,
            R`نهاية الـ nav: الـ landmark اسمه «الرئيسية» بيغطّي اللينكات اللي فوق دي بس، وكل اللي بعدها مش جزء من القايمة دي في شجرة الـ accessibility.`,
            R`نهاية الـ header: عشان هو مش جوه main ولا article، المتصفح بيدّيله دور [[banner]] (رأس الصفحة كلها) في شجرة الـ accessibility.`,
            "المحتوى الأساسي، واحد بس في الصفحة. قارئ الشاشة بيقدر ينط له على طول.",
            "عنوان الصفحة. h1 واحد والعناوين نازلة بالترتيب.",
            "جزء من الصفحة ليه عنوان.",
            "عنوان الجزء: h2 تحت h1، ومتنطّش لـ h4 عشان الخط أصغر.",
            "حاجة كاملة لوحدها: لو اتنقلت لصفحة تانية تفضل مفهومة.",
            R`نهاية الـ section: الجزء ده خلص عند عنوانه h2 وكارته. الجزء الجاي يبقى section تاني بعنوان h2 تاني.`,
            R`نهاية الـ main: المحتوى الأساسي خلص هنا، والفوتر برّه عشان مش جزء من موضوع الصفحة.`,
            "آخر الصفحة: حقوق وروابط ثانوية."
          ],
          sol: R`قبل التغيير: شجرة الـ Accessibility فيها [[generic]] جوه [[generic]] ومفيش ولا landmark. بعد ما تحوّل: هتلاقي [[main]] و [[navigation]] (وبالاسم اللي في [[aria-label]]، زي «الرئيسية»)، ولو عندك header و footer مباشرة تحت الـ body هيظهروا [[banner]] و [[contentinfo]]. والـ [[<article>]] بيظهر [[article]]، والعناوين [[heading]] بمستواها.

ممكن تشوفها أسرع من الـ Accessibility tree الكامل (الأيقونة اللي فوق الـ Elements panel): هتلاقي banner › link «متجري» و navigation «الرئيسية» › link، و main › heading level 1 وهكذا. وقارئ الشاشة بيقدر ينط بينهم بمفتاح واحد (D في NVDA مثلًا).

لو الـ [[<section>]] مظهرش كـ [[region]] ده طبيعي: section من غير اسم (aria-label أو aria-labelledby) مش بيبقى landmark. ولو الـ header جوه article أو section مش هيبقى banner. ولو مفيش أي تغيير خالص، غالبًا عندك [[role="presentation"]] أو [[role]] تاني على العنصر بيغطي على معناه.`
        },
        {
          cmd: "a و button",
          ref: [
            { t: "WHATWG: the a element", url: "https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element" },
            { t: "MDN: <a>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a" },
            { t: "WHATWG: the button element", url: "https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element" },
            { t: "MDN: <button>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button" },
            { t: "MDN: <input type=\"submit\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/submit" },
            { t: "WHATWG: noopener", url: "https://html.spec.whatwg.org/multipage/links.html#linkTypes" },
            { t: "MDN Curriculum: Semantic HTML", url: "https://developer.mozilla.org/en-US/curriculum/core/semantic-html/" },
          ],
          practice: [
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** متجر فيه [[<a href="#" onclick="addToCart()">أضف للسلة</a>]] و [[<div class="btn" onclick="openMenu()">القايمة</div>]]. جرّبهم بالكيبورد بس وصلّحهم.`, done: R`الـ div مكانش بيتوصله بـ Tab، واللينك كان بيزوّد [[#]] في الـ URL ويطلع الصفحة لفوق. بعد ما الاتنين بقوا [[<button type="button">]]: الاتنين بيتوصلهم بـ Tab ويشتغلوا بـ Enter و Space، والـ URL مبيتغيّرش.`, sol: R`~~~live 160 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>متجر</title>
</head>
<body>
<main>
<h1>المتجر</h1>
<button type="button" onclick="addToCart()">أضف للسلة</button>
<button type="button" class="btn" onclick="openMenu()">القايمة</button>
<p id="log">جاهز</p>
</main>
<script>
  function addToCart() { document.querySelector('#log').textContent = 'اتضاف للسلة'; }
  function openMenu() { document.querySelector('#log').textContent = 'القايمة اتفتحت'; }
$__lt/script>
</body>
</html>
~~~

**ليه الاتنين كانوا غلط:**

- [[<a href="#">]] لينك معناه «روح لمكان». الـ [[#]] بيخلي المتصفح يطلع لأول الصفحة ويضيف علامة في الـ URL، وده مش اللي انت عايزه في إضافة للسلة.
- [[<div onclick>]] مبيتوصلش بـ Tab أصلًا، ومبيشتغلش بـ Enter ولا Space، وقارئ الشاشة مبيقولش إنه زرار. كل ده بييجي ببلاش مع [[button]].

**القاعدة:** لو بيودّيك لصفحة أو مكان، يبقى [[a]]. لو بيعمل حاجة في نفس الصفحة، يبقى [[button]].

**الغلطة الشائعة:** تزوّد الـ div بـ [[tabindex="0"]] و [[role="button"]] و [[onkeydown]]. ده تلات حاجات بتعيد بناء زرار موجود جاهز، وغالبًا هتنسى Space. وشكل الزرار بيتغيّر بالـ CSS عادي.

~~~text الناتج
قبل، بـ Tab مرتين: وصل لـ a «أضف للسلة» ثم الـ body (خرج من الصفحة)  (الـ div مش بيتوصله)
قبل، الضغط على اللينك: الـ URL بقى ينتهي بـ /p.html#

بعد:
Tab الأولى: button «أضف للسلة»  Tab التانية: button «القايمة»
Enter على الأول  →  اتضاف للسلة
Space على التاني →  القايمة اتفتحت
الـ URL اتغيّر: false
axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** فورم بحث [[method="get"]] فيه [[<input name="q">]] وزرار «مسح» من غير type، والـ onclick بتاعه بيفضّي الحقل. اكتب في الحقل «قهوة» ودوس «مسح». إيه اللي هيحصل للصفحة؟`, done: R`الصفحة اتبعتت واتحمّلت من الأول والـ URL بقى فيه [[?q=]] فاضي: الزرار من غير type جوه فورم بيبقى submit، فالـ onclick فضّى الحقل وبعدها الفورم اتبعت. الحل [[type="button"]].`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بحث</title>
</head>
<body>
<form method="get" action="search.html">
  <label for="q">دوّر</label>
  <input id="q" name="q">
  <button onclick="document.querySelector('#q').value = ''">مسح</button>
</form>
</body>
</html>
~~~

**التوقّع الصح:** الصفحة بتتبعت. أي [[button]] جوه [[form]] من غير [[type]] بيبقى [[submit]] افتراضيًا. فالترتيب كان: الـ onclick فضّى الحقل، وبعدها الزرار عمل شغله العادي وبعت الفورم بقيمة فاضية.

**الحل:** سطر واحد:

~~~html
<button type="button" onclick="document.querySelector('#q').value = ''">مسح</button>
~~~

ولو الفورم مش متغيّر من JavaScript، فيه [[type="reset"]] جاهز بيرجّع كل الحقول لقيمتها الأولى.

**الغلطة الشائعة:** تعالجها بـ [[event.preventDefault()]] في كل زرار. ده بيشتغل، بس [[type="button"]] أوضح وأقصر. وعوّد نفسك تكتب [[type]] على كل [[button]] دايمًا.

~~~text الناتج
قبل (من غير type):
الـ URL بعد الضغط: /search.html?q=
نوع الزرار: submit

بعد (type="button"):
الـ URL بعد الضغط: /p.html
قيمة الحقل: «»
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** شريط تواصل لـ «بُن الصباح» (متجر قهوة متخيل): لينك «المنيو» لصفحة تانية، وزرار «أضف للسلة»، ولينك «اتصل» بـ [[tel:]]، ولينك واتساب خارجي في تاب جديدة، ولينك «حمّل المنيو» لملف PDF بـ [[download]].`, done: R`بـ Tab بتعدّي على الخمسة بالترتيب، وتاب Accessibility بيقول ٤ link وواحد button، واللينك الخارجي عليه [[rel="noopener noreferrer"]]، ولينك الـ PDF بينزّل الملف بدل ما يفتحه.`, sol: R`~~~live 150 200
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بُن الصباح</title>
<style>
  .bar { display: flex; flex-wrap: wrap; gap: 8px; padding: 8px; }
  .bar a, .bar button { padding: 10px 14px; font: inherit; }
</style>
</head>
<body>
<main>
<h1>بُن الصباح</h1>
<nav class="bar" aria-label="التواصل">
  <a href="menu.html">المنيو</a>
  <button type="button">أضف للسلة</button>
  <a href="tel:+200000000000">اتصل</a>
  <a href="https://wa.me/200000000000" target="_blank" rel="noopener noreferrer">واتساب</a>
  <a href="menu.pdf" download>حمّل المنيو</a>
</nav>
</main>
</body>
</html>
~~~

**كل عنصر اخترناه ليه:**

- «المنيو» [[a]]: بيودّي لصفحة تانية، فيفتح في تاب جديدة بالكليك الوسط.
- «أضف للسلة» [[button]]: بيعمل حاجة في نفس الصفحة.
- [[tel:]]: على الموبايل بيفتح الاتصال بالرقم، والرقم بالصيغة الدولية من غير مسافات.
- [[target="_blank"]]: تاب جديدة، ومعاها [[rel="noopener noreferrer"]] عشان الموقع التاني ميوصلش لصفحتك.
- [[download]]: المتصفح بينزّل الملف بدل ما يفتحه. وده بيشتغل على ملف من نفس الموقع بس. لو الملف من دومين تاني بيتجاهله.

**الغلطة الشائعة:** تعمل زرار فيه [[onclick="location.href=..."]] بدل لينك. الكليك الوسط يبطل، و «افتح في تاب جديدة» تبطل، وقارئ الشاشة يقول زرار وهو بيودّي لصفحة.

~~~text الناتج
ترتيب Tab: المنيو ← أضف للسلة ← اتصل ← واتساب ← حمّل المنيو
الأدوار: 4 link و 1 button
rel الخارجي: noopener noreferrer
الضغط على «حمّل المنيو»: اتنزّل ملف اسمه menu.pdf، والصفحة فضلت على /p.html
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** لينك [[target="_blank"]] من غير [[rel]] خالص. في الصفحة اللي بتفتح اطبع [[window.opener]]. وبعدين اقرا ليه الدرس لسه بيقولك تكتب [[rel="noopener noreferrer"]].`, done: R`في Chrome الحديث طلع [[null]] حتى من غير rel، لأن المتصفحات بقت بتحط noopener لوحدها مع [[_blank]]. بس [[noreferrer]] لسه بيمنع إن الموقع التاني يعرف انت جاي منين، والمتصفحات القديمة مبتعملش noopener لوحدها، فكتابتها لسه صح.`, sol: R`الصفحة اللي فيها اللينكات:

~~~live 120 120 from.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>من هنا</title>
</head>
<body>
<a id="plain" href="to.html" target="_blank">من غير rel</a>
<a id="safe" href="to.html" target="_blank" rel="noopener noreferrer">بـ rel كامل</a>
<a id="old" href="to.html" target="_blank" rel="opener">rel="opener"</a>
</body>
</html>
~~~

والصفحة اللي بتفتح:

~~~html to.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>هنا</title>
</head>
<body>
<script>
  console.log('opener:', window.opener);
  console.log('referrer:', document.referrer);
$__lt/script>
</body>
</html>
~~~

شغّلهم من سيرفر محلي (مثلًا [[npx serve .]]) عشان الـ referrer يتبعت.

**الفرق بين التلاتة:**

- [[window.opener]] هو باب من الصفحة الجديدة لصفحتك. لو موجود، الموقع التاني يقدر يكتب [[window.opener.location = ...]] ويبدّل صفحتك بصفحة مزيفة وانت في التاب التانية.
- المتصفحات الحديثة بقت بتحط [[noopener]] لوحدها مع [[_blank]]. عشان كده [[window.opener]] طلع [[null]] حتى من غير rel. وعشان نرجّع السلوك القديم لازم نكتب [[rel="opener"]] صراحة.
- [[noreferrer]] موضوع تاني: بيمنع الموقع التاني يعرف انت جاي منين، و [[document.referrer]] بيبقى فاضي.

**الغلطة الشائعة:** تستنتج إن [[rel]] بقت ملهاش لازمة لأن الرقم طلع [[null]]. جرّب اللينك التاني: الـ referrer مختلف، وده اللي لسه محتاجه، زائد المتصفحات القديمة.

~~~text الناتج
                 window.opener     document.referrer
من غير rel       null            عنوان صفحتك: /from.html
noopener noreferrer  null        (فاضي)
rel="opener"     Window            عنوان صفحتك: /from.html
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** ٣ أزرار من غير أي مكتبة: زرار كبسولة ([[border-radius: 999px]])، وزرار دايرة فيه أيقونة × بس، وزرار شفاف بحدود (ghost). خلي ألوانهم من متغيرين [[--bg]] و [[--fg]] والـ ghost يغيّرهم بس.`, done: R`كل زرار مقاسه 44×44 على الأقل ([[getBoundingClientRect]])، وزرار الأيقونة ليه [[aria-label="اقفل"]] فاسمه في تاب Accessibility «اقفل» مش ×، والـ ghost الـ CSS بتاعه سطرين بس بيغيّروا المتغيرات.`, sol: R`~~~live 140 140
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>أزرار</title>
<style>
  .btn {
    --bg: #0f766e;
    --fg: #fff;
    background: var(--bg);
    color: var(--fg);
    border: 2px solid var(--bg);
    min-width: 44px;
    min-height: 44px;
    padding: 8px 20px;
    font: 600 1rem system-ui;
    cursor: pointer;
    border-radius: 999px;
  }
  .btn--ghost {
    --bg: transparent;
    --fg: #0f766e;
    border-color: currentColor;
  }
  .btn--round {
    width: 44px;
    height: 44px;
    padding: 0;
    border-radius: 50%;
  }
</style>
</head>
<body>
<main>
<h1>الأزرار</h1>
<button type="button" class="btn">اشترك</button>
<button type="button" class="btn btn--round" aria-label="اقفل">×</button>
<button type="button" class="btn btn--ghost">اعرف أكتر</button>
</main>
</body>
</html>
~~~

**ليه المتغيرات:** كل الشكل في [[.btn]] مكتوب مرة واحدة بـ [[var(--bg)]]. فالـ ghost مبيعيدش كتابة حاجة، بيغيّر قيمتين بس، والـ [[border-color: currentColor]] بتاخد لون الكلام.

و [[min-width]] و [[min-height]] 44px عشان الزرار يتداس بالصباع بسهولة، وده أقل من أي نص جواه هيقدر يكسره.

و [[aria-label="اقفل"]] مهم: من غيره قارئ الشاشة هيقول «multiplication sign». الـ aria-label بيبدّل اسم الزرار.

**الغلطة الشائعة:** تكتب [[border: none]] في الأساس وبعدين تضيف border للـ ghost. الـ ghost يطلع أكبر من الزرار العادي بـ 4px، فالصف يتهز. الـ border موجود في الاتنين، بس شفاف أو بنفس لون الخلفية.

~~~text الناتج
كبسولة  85.4×44.0
دايرة   44.0×44.0   border-radius = 50%
ghost   107.2×44.0   الخلفية = rgba(0, 0, 0, 0)
أسماء الأزرار: button "اشترك" ,   button "اقفل": × ,   button "اعرف أكتر"
axe: 0 violations
~~~` },
          ],
          title: "لينك ولا زرار؟ والـ div اللي بيتضغط",
          desc: R`القاعدة: لو الضغطة بتوديك مكان (صفحة، أو جزء في الصفحة، أو ملف) يبقى [[<a href>]]. لو بتعمل حاجة في نفس المكان (تفتح مودال، تبعت فورم، تضيف للسلة) يبقى [[<button>]].

و [[<div onclick>]] غلط في الحالتين: مش بيتوصله بالكيبورد، ومش بيشتغل بـ Enter، وقارئ الشاشة مش عارف إنه بيتضغط.`,
          example: R`<a href="/products/42">تفاصيل المنتج</a>
<a href="#pricing">الأسعار</a>
<a href="https://example.com" target="_blank" rel="noopener noreferrer">موقع خارجي</a>
<a href="tel:+201000000000">اتصل بينا</a>
<a href="mailto:you@example.com">ابعت إيميل</a>
<button type="button" onclick="openCart()">السلة</button>
<button type="submit">اشتري</button>
<div onclick="openCart()">السلة</div>`,
          try: R`اعمل [[<div onclick>]] و [[<button>]] جنب بعض، وسيب الماوس واتنقل بـ Tab بس: الزرار هيتوصله ويشتغل بـ Enter و Space، والـ div مش هيتلمس.`,
          flag: "script",
          deep: {
            why: R`ناس كتير بتستخدم الموقع من غير ماوس: كيبورد، أو قارئ شاشة، أو ريموت. العناصر الأصلية جاهزة ليهم من غير ولا سطر كود. لو عملت div وعايزه يشتغل زي الزرار، هتحتاج [[role]] و [[tabindex]] و keydown لـ Enter و Space، وغالبًا هتنسى حاجة.`,
            how: R`[[<button>]] بياخد focus بـ Tab لوحده، وبيطلّع click لما تدوس Enter أو Space، وليه role اسمه button، وبيدعم [[disabled]]. و [[<a href>]] بياخد focus، وبيشتغل بـ Enter، والمتصفح بيديله «افتح في تاب جديدة» ومعاينة الرابط في ركن الشاشة.

الزرار جوه [[<form>]] الافتراضي بتاعه [[type="submit"]]. عشان كده أي زرار جوه فورم ومش مفروض يبعتها (زي «إظهار الباسورد») لازم [[type="button"]]، وإلا هيبعت الفورم ويعمل reload.

[[<a>]] من غير [[href]] مش لينك ومبياخدش focus. ولو لقيت نفسك بتكتب [[<a href="#" onClick>]] يبقى انت محتاج زرار.

في React و Next: التنقل بين صفحات الموقع بـ [[<Link>]] بتاع Next (بيطلّع [[<a>]] في الآخر)، والأفعال بـ [[<button>]]. ومكون Button في shadcn بيدعم [[asChild]] عشان تلبس شكل الزرار على [[<Link>]] من غير ما يبقى زرار جوه لينك.`,
            when: "كل عنصر بيتضغط. اسأل نفسك: بيوديني مكان ولا بيعمل حاجة؟",
            mistakes: R`زرار جوه لينك أو لينك جوه زرار (HTML غلط وسلوكه مش متوقع). زرار في فورم نسيت له [[type="button"]] فبيعمل submit. و [[target="_blank"]] من غير rel (المتصفحات الحديثة بتحط noopener لوحدها، بس خليه صريح). وكروت منتجات معمولة [[<div onClick={() => router.push(...)}>]]: مبتتفتحش في تاب جديدة، ومش بتتوصل بالكيبورد، وجوجل مش شايف الروابط. الحل [[<Link>]] حوالين الكارت.`
          },
          teach: R`## الفكرة في سطرين

[[<a>]] بيوديك مكان، و [[<button>]] بيعمل حاجة مكانك. والاتنين جاهزين للكيبورد ولقارئ الشاشة من غير كود. عشان أثبت ده حطيت المثال في صفحة جوه Chrome (headless)، وعرّفت [[openCart()]] كدالة بتسجّل كل مرة اتنادت، ودوست Tab و Enter و Space بالكيبورد المتقلّد وقست النتيجة.

---

## ١. اللينكات: [[<a href="...">]]

[[href]] هو اللي بيخلي الـ [[<a>]] لينك. قريت [[a.href]] لكل واحد (المتصفح بيحوّل العنوان لعنوان كامل):

| اللي مكتوب | اتحوّل لـ | بيعمل إيه |
|---|---|---|
| [[/products/42]] | [[http://127.0.0.1:PORT/products/42]] | صفحة في نفس الموقع. [[/]] في الأول = من أول الموقع |
| [[#pricing]] | [[.../index.html#pricing]] | نفس الصفحة، وبينزل للعنصر اللي [[id="pricing"]] |
| [[https://example.com]] | [[https://example.com/]] | موقع تاني |
| [[tel:+201000000000]] | زي ما هو | [[tel:]] بيفتح الاتصال على الموبايل |
| [[mailto:you@example.com]] | زي ما هو | [[mailto:]] بيفتح برنامج الإيميل |

لما ضغطت على «الأسعار»: [[location.hash]] بقى [[#pricing]] والصفحة نزلت لوحدها (الـ [[scrollY]] بقى 1494) لحد العنوان، من غير JavaScript.

### [[target="_blank" rel="noopener noreferrer"]]

- [[target]] الصفحة تتفتح فين. [[_blank]] (بالـ underscore) معناها تاب جديدة.
- [[rel]] علاقة الصفحة دي بالصفحة اللي هتتفتح:
  - [[noopener]]: الصفحة الجديدة متقدرش توصل لصفحتك عن طريق [[window.opener]].
  - [[noreferrer]]: متبعتلهاش إنك جاي منين (الـ Referer header).

---

## ٢. الأزرار: [[<button>]]

### [[type="button"]] و [[type="submit"]]

[[type]] بيحدد الزرار هيعمل إيه في فورم. اتقاس [[button.type]]:

| المكتوب | [[button.type]] |
|---|---|
| [[type="button"]] | [[button]]: زرار عادي، الضغط عليه مش بيبعت الفورم |
| [[type="submit"]] | [[submit]]: بيبعت الفورم اللي هو جواها |
| زرار جوه [[<form>]] من غير type | [[submit]] برضه: ده الافتراضي، فأي زرار جوه فورم بيبعتها لو نسيت الـ type |

السطر التالت هو الفخ: زرار من غير type جوه فورم بيبعت الفورم.

### [[onclick="openCart()"]]

[[onclick]] attribute بيشغّل كود JavaScript لما العنصر يتضغط. والضغطة مش لازم تبقى ماوس: الزرار بيطلّع نفس الـ click من الكيبورد.

---

## ٣. التجربة بالكيبورد

دوست Tab 9 مرات وسجّلت مين واخد الـ focus كل مرة:

~~~text ترتيب الـ focus
1 تفاصيل المنتج   2 الأسعار   3 موقع خارجي   4 اتصل بينا   5 ابعت إيميل
6 السلة (button)   7 اشتري   8 body (خرج من الصفحة)   9 تفاصيل المنتج تاني
~~~

الـ [[<div onclick>]] مظهرش خالص. السبب في [[tabIndex]]:

| العنصر | [[tabIndex]] |
|---|---|
| [[<button>]] | 0 (بيدخل في ترتيب Tab) |
| [[<div>]] | -1 (مش بيدخل) |

وبعدين وقفت على زرار «السلة» ودوست:

| الضغطة | عدد مرات [[openCart()]] |
|---|---|
| Enter | 1 |
| Space وهي لسه مدوسة | 1 (لسه) |
| بعد ما سبت Space | 2 |

Enter بيشتغل أول ما تدوس، و Space بيشتغل لما تسيبها.

---

## ٤. قارئ الشاشة شايف إيه؟

من شجرة الـ accessibility بتاعة Chrome:

~~~text الناتج
link "تفاصيل المنتج" focusable=true
...
button "السلة" focusable=true
button "اشتري" focusable=true
generic
  StaticText "السلة"
~~~

الزرار [[button]]، والـ div [[generic]] فيه كلام. يعني قارئ الشاشة بيقول «السلة» بس، من غير ما يقول إنها بتتضغط.

وجرّبت [[<a>]] من غير href: طلع [[generic]] مش [[link]]، ومش [[focusable]]. فالـ [[href]] هو اللي بيعمل اللينك.

---

## الخلاصة

| السؤال | العنصر |
|---|---|
| الضغطة بتوديني صفحة أو جزء أو ملف؟ | [[<a href>]] |
| بتعمل حاجة في نفس المكان؟ | [[<button type="button">]] |
| بتبعت فورم؟ | [[<button type="submit">]] |
| [[<div onclick>]]؟ | لأ: مش بيتوصله بـ Tab ولا قارئ الشاشة عارف إنه بيتضغط |`,
          lines: [
            "لينك لصفحة تانية في الموقع.",
            R`لينك لجزء في نفس الصفحة: بيروح للعنصر اللي عليه [[id="pricing"]].`,
            R`يفتح في تاب جديدة. [[noopener]] بيمنع الصفحة التانية تتحكم في صفحتك عن طريق [[window.opener]].`,
            "على الموبايل بيفتح الاتصال على طول.",
            R`[[mailto:]] بيفتح برنامج الإيميل المربوط بالجهاز والعنوان مكتوب في خانة «إلى». لو مفيش برنامج إيميل متظبط الضغطة مش بتعمل حاجة، فاكتب الإيميل نفسه ظاهر جنبه.`,
            R`زرار بيعمل حاجة. [[type="button"]] عشان لو جوه فورم ميبعتهاش.`,
            "زرار بيبعت الفورم اللي هو جواها.",
            "غلط: شكله زرار بس مش بيتوصله بـ Tab ولا بيشتغل بـ Enter، وقارئ الشاشة بيقراه كلام عادي."
          ],
          sol: R`وانت بتدوس Tab: الـ focus بيروح للـ [[<button>]] على طول ويعدّي من فوق الـ [[<div>]] كأنه مش موجود، والـ Tab اللي بعده بيخرج من الصفحة (لشريط العنوان). وانت واقف على الزرار: Enter بيشغّل [[openCart()]]، و Space كمان بتشغّله (Space بتشتغل لما تسيب الزرار، مش لما تدوس).

الـ div مش هيتوصله بالكيبورد خالص، ومفيش طريقة يشتغل غير بالماوس. وفي شجرة الـ Accessibility الـ div بيبان كـ نص عادي «السلة» والزرار [[button "السلة"]]، فقارئ الشاشة مش هيقول إنه بيتضغط.

لو حد حاول يصلّح الـ div بـ [[tabindex="0"]] بس: هيتوصله بـ Tab، بس Enter و Space مش هيعملوا حاجة لحد ما تكتب keydown handler بنفسك وتضيف [[role="button"]]. ده بالظبط سبب إن الإجابة الصح في الانترفيو «استخدم button».`
        },
        {
          cmd: "form و label",
          ref: [
            { t: "WHATWG: the form element", url: "https://html.spec.whatwg.org/multipage/forms.html#the-form-element" },
            { t: "MDN: <form>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form" },
            { t: "WHATWG: the label element", url: "https://html.spec.whatwg.org/multipage/forms.html#the-label-element" },
            { t: "MDN: <label>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label" },
            { t: "WHATWG: action attribute", url: "https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#attr-fs-action" },
            { t: "WHATWG: for attribute", url: "https://html.spec.whatwg.org/multipage/forms.html#attr-label-for" },
            { t: "WHATWG: method attribute", url: "https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#attr-fs-method" },
            { t: "WHATWG: required attribute", url: "https://html.spec.whatwg.org/multipage/input.html#attr-input-required" },
            { t: "MDN: <input type=\"password\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/password" },
            { t: "MDN Curriculum: Semantic HTML", url: "https://developer.mozilla.org/en-US/curriculum/core/semantic-html/" },
          ],
          practice: [
            { lvl: 'تطبيق', t: R`**ابني:** فورم حجز حصة تجريبية في «جيم الأبطال»: الاسم، والموبايل بـ [[pattern="01[0125][0-9]{8}"]] و [[title]] بيشرح الشكل، والإيميل، والفرع ([[<select>]])، و checkbox الموافقة. كل حقل ليه label مربوط و autocomplete مناسب.`, done: R`إرسال فاضي بيقف عند الاسم، و [[0123]] في الموبايل بيطلّع رسالة فيها كلام الـ title، و [[01012345678]] بيعدّي، و [[form.checkValidity()]] بيرجّع [[true]] بس لما كله سليم.`, sol: R`~~~live 490 490
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>حجز حصة</title>
<style>
  form { display: grid; gap: 10px; max-width: 340px; font-family: system-ui; }
  label { font-weight: 600; }
  input, select { padding: 10px; font: inherit; width: 100%; box-sizing: border-box; }
  .check { display: flex; gap: 8px; align-items: center; }
  .check input { width: auto; }
</style>
</head>
<body>
<main>
<h1>احجز حصة تجريبية</h1>
<form>
  <label for="name">الاسم</label>
  <input id="name" name="name" autocomplete="name" required>

  <label for="phone">الموبايل</label>
  <input id="phone" name="phone" type="tel" dir="ltr" autocomplete="tel"
         pattern="01[0125][0-9]{8}" title="١١ رقم بيبدأ بـ 010 أو 011 أو 012 أو 015" required>

  <label for="email">الإيميل</label>
  <input id="email" name="email" type="email" dir="ltr" autocomplete="email" required>

  <label for="branch">الفرع</label>
  <select id="branch" name="branch" required>
    <option value="">اختار الفرع</option>
    <option value="north">الفرع الشمالي</option>
    <option value="south">الفرع الجنوبي</option>
  </select>

  <div class="check">
    <input id="ok" name="ok" type="checkbox" required>
    <label for="ok">موافق على الشروط</label>
  </div>

  <button>احجز</button>
</form>
</main>
</body>
</html>
~~~

**اللي بيعمل الشغل:**

- [[for]] و [[id]] متساويين: الضغط على الكلمة بيركّز في الحقل، وقارئ الشاشة بيقول اسم الحقل.
- [[pattern]] لازم القيمة **كلها** تطابقه. [[01]] ثابتين، و [[[0125]]] حرف واحد من الأربعة، و [[[0-9]{8}]] ٨ أرقام.
- [[title]]: بيظهر تحت رسالة المتصفح لما الـ pattern يفشل، فاكتب فيه الشكل المطلوب بالظبط.
- [[required]] على الـ select مع [[option value=""]]: الاختيار الأول قيمته فاضية، فالمتصفح بيعتبره مش مختار.
- [[autocomplete]]: اللي بيخلي الموبايل يملا الحقل من بيانات المستخدم.

**الغلطة الشائعة:** تكتب [[type="number"]] للموبايل. الصفر اللي في الأول هيضيع، والـ pattern مش بيشتغل على number أصلًا.

~~~text الناتج
إرسال فاضي: الفحص وقف عند name  (checkValidity = false)
الموبايل 0123: valid = false  patternMismatch = true
رسالة المتصفح: Please match the requested format.
والـ title اللي بيظهر تحتها: ١١ رقم بيبدأ بـ 010 أو 011 أو 012 أو 015
الموبايل 01012345678: valid = true
كله مظبوط: checkValidity = true
autocomplete: name , tel , email
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** فورم فيه [[<label for="mail">الإيميل</label><input id="email" type="email" placeholder="الإيميل">]] وحقل كلمة سر من غير [[name]]. الإيميل بيوصل للسيرفر وكلمة السر لأ، والضغط على الكلمة مش بيعمل حاجة.`, done: R`[[document.querySelector('#email').labels.length]] بقى 1 بعد ما خليت for = id، و [[new FormData(form)]] بقى فيه [[password]]، وشلت الـ placeholder اللي كان بيكرر الـ label (لأنه بيختفي أول ما تكتب).`, sol: R`~~~live 120 130
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>دخول</title>
</head>
<body>
<main>
<h1>تسجيل الدخول</h1>
<form id="f">
  <label for="email">الإيميل</label>
  <input id="email" name="email" type="email" autocomplete="email">

  <label for="pass">كلمة السر</label>
  <input id="pass" name="password" type="password" autocomplete="current-password">

  <button>ادخل</button>
</form>
</main>
</body>
</html>
~~~

**التلات مشاكل وحلولها:**

- [[for="mail"]] كان بيشاور على [[id]] مش موجود، والموجود [[email]]. الربط بيطابق حرف بحرف، فحرف واحد كفاية يكسره في صمت. والضغط على الكلمة مكانش بيعمل حاجة.
- حقل من غير [[name]] مش بيتبعت خالص. الـ [[name]] هو المفتاح اللي السيرفر بيقرا بيه القيمة. و [[id]] للصفحة، و [[name]] للسيرفر.
- الـ [[placeholder]] كان نفس كلام الـ label. بيختفي أول ما تكتب، ولونه باهت، ومش بديل للـ label. استخدمه لمثال على الشكل بس.

**الغلطة الشائعة:** تعتقد إن [[id]] بيتبعت. حقل [[id="password"]] من غير [[name]] عمره ما هيوصل للسيرفر.

~~~text الناتج
قبل:
labels.length للإيميل = 0
مفاتيح FormData = email

بعد:
labels.length للإيميل = 1
مفاتيح FormData = email , password
الضغط على «الإيميل» ركّز في: email
axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** فورم GET فيه: [[name="q"]] قيمته قهوة، و input من غير name، و [[name="code"]] عليه [[disabled]]، و checkbox [[news]] مش متعلّم، و checkbox [[terms]] متعلّم. إيه اللي هيظهر في الـ URL؟`, done: R`ظهر [[q=قهوة&terms=on]] بس (في Chrome): الحقل اللي من غير name مش بيتبعت، والـ disabled مش بيتبعت، والـ checkbox اللي مش متعلّم مش بيتبعت خالص (مش [[news=off]])، والمتعلّم من غير value بيتبعت [[on]].`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>بحث</title>
</head>
<body>
<form method="get" action="result.html">
  <input name="q" value="قهوة" aria-label="بحث">
  <input value="مش هيتبعت" aria-label="من غير name">
  <input name="code" value="X1" disabled aria-label="كود">
  <label><input type="checkbox" name="news"> الأخبار</label>
  <label><input type="checkbox" name="terms" checked> الشروط</label>
  <button>ابعت</button>
</form>
</body>
</html>
~~~

**الإجابة:** حقلين بس من الخمسة هيتبعتوا:

| الحقل | اتبعت؟ | ليه |
|---|---|---|
| [[name="q"]] | أيوه | ليه name وقيمة |
| من غير name | لأ | مفيش مفتاح يتبعت تحته |
| [[disabled]] | لأ | الـ disabled مش بيتبعت خالص |
| [[news]] مش متعلّم | لأ | الـ checkbox المش متعلّم بيختفي، مش بيبقى off |
| [[terms]] متعلّم | أيوه | من غير [[value]] قيمته [[on]] |

ولو عايز حقل المستخدم ميعدّلوش بس يتبعت، استخدم [[readonly]] مش [[disabled]].

**الغلطة الشائعة:** تكتب كود سيرفر يقرا [[news == 'off']]. القيمة دي عمرها ما هتيجي. اللي بييجي إن المفتاح مش موجود أصلًا.

والعربي في الـ URL بيتبعت متشفّر، و Chrome بيعرضه مقروء في شريط العنوان.

~~~text الناتج
location.search الخام:
?q=%D9%82%D9%87%D9%88%D8%A9&terms=on

بعد decodeURIComponent:
?q=قهوة&terms=on
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** حقلين فيهم نفس الرقم [[01001234567]]: واحد [[type="number"]] وواحد [[type="tel"]]. اضغط في كل واحد ودوس سهم لفوق.`, done: R`الـ number بقى [[1001234568]]: الصفر اللي في الأول راح والرقم زاد واحد، والـ tel فضل زي ما هو. فالموبايل ورقم البطاقة والكود البريدي [[tel]] أو [[text]] مع [[inputmode="numeric"]]، والـ number للكميات بس.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>قارن</title>
</head>
<body>
<label for="n">number</label>
<input id="n" type="number" value="01001234567">
<label for="t">tel</label>
<input id="t" type="tel" value="01001234567">
</body>
</html>
~~~

اضغط في كل حقل ودوس سهم لفوق.

**ليه:** [[type="number"]] معناه «ده مقدار» زي كمية أو سعر. والمقدار مفيهوش صفر في الأول، و 1 و 01 نفس الرقم. والسهم معناه زوّد واحد. فالـ [[number]] بيتعامل مع الموبايل كرقم مليار.

أما [[tel]] فنص عادي مكتوب فيه أرقام، والموبايل بيفتح فيه لوحة الأرقام.

| البيانات | الـ type |
|---|---|
| كمية، سعر، عمر | [[number]] |
| موبايل | [[tel]] |
| رقم بطاقة، كود بريدي، كود تفعيل | [[text]] مع [[inputmode="numeric"]] |

**القاعدة السهلة:** لو هتعمل عليه جمع أو طرح، يبقى number. ولو لأ، يبقى نص.

**الغلطة الشائعة:** تسيب [[number]] عشان الموبايل يفتح لوحة أرقام. [[inputmode="numeric"]] بيعمل نفس الحاجة من غير ما يكسر القيمة.

~~~text الناتج
           قبل السهم        بعد السهم
number     01001234567      1001234568
tel        01001234567      01001234567
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من صفحة [[autocomplete]] على MDN طلّع القيم اللي تخلي المتصفح يملا فورم عنوان شحن كامل: الاسم، والشارع، والمدينة، والكود البريدي، والبلد، والتليفون.`, done: R`فورمك فيه [[name]] و [[street-address]] (أو [[address-line1]]) و [[address-level2]] و [[postal-code]] و [[country]] و [[tel]]، و Chrome عرض يملاهم كلهم مرة واحدة من عنوان محفوظ.`, sol: R`~~~live 600 610
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الشحن</title>
<style>
  form { display: grid; gap: 8px; max-width: 340px; font-family: system-ui; }
  input { padding: 10px; font: inherit; }
</style>
</head>
<body>
<main>
<h1>عنوان الشحن</h1>
<form>
  <label for="n">الاسم</label>
  <input id="n" name="name" autocomplete="shipping name">

  <label for="s">الشارع</label>
  <input id="s" name="street" autocomplete="shipping address-line1">

  <label for="c">المدينة</label>
  <input id="c" name="city" autocomplete="shipping address-level2">

  <label for="z">الكود البريدي</label>
  <input id="z" name="zip" dir="ltr" autocomplete="shipping postal-code">

  <label for="co">البلد</label>
  <input id="co" name="country" autocomplete="shipping country-name">

  <label for="p">التليفون</label>
  <input id="p" name="phone" type="tel" dir="ltr" autocomplete="shipping tel">

  <button>أكمل</button>
</form>
</main>
</body>
</html>
~~~

| القيمة | معناها |
|---|---|
| [[name]] | الاسم بالكامل |
| [[address-line1]] | سطر العنوان في [[input]] عادي، وبعده [[address-line2]] لو عايز سطر تاني |
| [[street-address]] | العنوان كله في [[textarea]] بس |
| [[address-level2]] | المدينة |
| [[address-level1]] | المحافظة أو الولاية |
| [[postal-code]] | الكود البريدي |
| [[country]] أو [[country-name]] | البلد: الأولى كود زي EG، والتانية الاسم مكتوب |
| [[tel]] | التليفون |

وكلمة [[shipping]] قبل القيمة بتقول «ده عنوان الشحن»، فالمتصفح ميخلطوش بعنوان الفاتورة ([[billing]]) لو الاتنين في نفس الصفحة.

ملء Chrome من عنوان محفوظ مش ممكن يتجرب في متصفح آلي من غير بيانات حقيقية، فجزء «اتملى كله» من الوثائق. جرّبه انت على عنوان محفوظ عندك.

**الفخ اللي ظهر في التجربة:** [[street-address]] على [[input]] عادي الـ validator بيرفضها، لأن القيمة دي معناها عنوان من كذا سطر، فمكانها [[textarea]]. لو الحقل [[input]] استخدم [[address-line1]].

**الغلطة الشائعة:** تكتب [[autocomplete="off"]] على فورم الشحن عشان «الشكل ينضف». المستخدم على الموبايل هيكتب كل ده بإيده من غير داعي.

~~~text الناتج
autocomplete لكل حقل (زي ما المتصفح قراها):
name      shipping name
street    shipping address-line1
city      shipping address-level2
zip       shipping postal-code
country   shipping country-name
phone     shipping tel

validator: عدد الـ errors = 0
validator لو حطيت street-address على input: 1 error
axe: 0 violations
~~~` },
            { lvl: 'تحدي', t: R`**أشكال:** label عايم من غير JavaScript: الـ label فوق الحقل كأنه placeholder، ولما تركّز أو تكتب يطلع لفوق ويصغر. الحيلة: [[placeholder=" "]] على الحقل، والـ label بعده، و [[input:focus + label, input:not(:placeholder-shown) + label]] بتحرّكه بـ transform.`, done: R`الـ label بيطلع لفوق لما تدوس على الحقل، وبيفضل فوق لو فيه كلام، وبيرجع مكانه لو مسحت الكلام وطلعت، والربط [[for]] و [[id]] لسه موجود (تاب Accessibility بيقول اسم الحقل)، وفي RTL الـ label بيبدأ من اليمين.`, sol: R`~~~live 160 160
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>label عايم</title>
<style>
  .field { position: relative; max-width: 300px; margin: 24px 16px; font-family: system-ui; }
  .field input {
    width: 100%; box-sizing: border-box;
    padding: 20px 12px 6px;
    font: inherit;
    border: 1px solid #71717a; border-radius: 8px;
  }
  .field label {
    position: absolute;
    inset-inline-start: 12px;
    top: 14px;
    color: #52525b;
    pointer-events: none;
    transform-origin: top right;
    transition: transform .15s;
  }
  .field input:focus + label,
  .field input:not(:placeholder-shown) + label {
    transform: translateY(-10px) scale(.75);
  }
</style>
</head>
<body>
<main>
<h1>العنوان</h1>
<div class="field">
  <input id="city" type="text" placeholder=" ">
  <label for="city">المدينة</label>
</div>
</main>
</body>
</html>
~~~

**الحيلة خطوة بخطوة:**

- [[placeholder=" "]] مسافة واحدة، فمش بتظهر حاجة، بس الحقل بقى عنده placeholder.
- [[:placeholder-shown]] بيبقى صحيح طول ما الـ placeholder ظاهر، يعني الحقل فاضي. فـ [[:not(:placeholder-shown)]] معناها «فيه كلام».
- الـ [[+]] بيختار العنصر اللي بعده مباشرة، فالـ label لازم يبقى **بعد** الـ input في الـ HTML. ده السبب الوحيد لكده.
- [[pointer-events: none]]: الضغط يعدّي من الـ label للحقل اللي تحته.
- [[inset-inline-start]] و [[transform-origin: top right]]: عشان يبدأ من اليمين في RTL ويصغر ناحية اليمين. في موقع بلغتين خلي الـ origin في متغير.

**الغلطة الشائعة:** تستخدم [[input:valid + label]] بدل الحيلة دي. ده بيحتاج [[required]]، وبيرجّع الـ label مكانه مع أي قيمة غلط.

~~~text الناتج
                     transform                     color
ساكن فاضي            none
بعد الضغط            matrix(0.75, 0, 0, 0.75, 0, -10)
فيه كلام وطلعت       matrix(0.75, 0, 0, 0.75, 0, -10)
مسحت وطلعت           none

اسم الحقل في تاب Accessibility: textbox "المدينة":
الـ label بيبدأ من يمين الحقل: يمين الحقل 1256 ويمين الـ label 1244
axe: 0 violations
~~~` },
          ],
          title: "فورم بيتملي صح من الموبايل ومن قارئ الشاشة",
          desc: R`كل حقل لازم يبقى ليه [[<label>]] مربوط بيه ([[for]] = [[id]] الحقل). ده بيخلي الضغط على الكلمة يركّز في الحقل، وقارئ الشاشة يقول اسم الحقل.

و [[type]] الصح بيغيّر كيبورد الموبايل ([[email]] فيه @، و [[tel]] أرقام)، و [[autocomplete]] بيخلي المتصفح يملا البيانات لوحده، و [[required]] و [[minlength]] بيعملوا validation من غير JavaScript.`,
          example: R`<form action="/api/signup" method="post">
  <label for="name">الاسم</label>
  <input id="name" name="name" autocomplete="name" required>
  <label for="email">الإيميل</label>
  <input id="email" name="email" type="email" autocomplete="email" required>
  <label for="phone">الموبايل</label>
  <input id="phone" name="phone" type="tel" autocomplete="tel" dir="ltr">
  <label for="pass">كلمة السر</label>
  <input id="pass" name="password" type="password" autocomplete="new-password" minlength="8">
  <label><input type="checkbox" name="terms" required> موافق على الشروط</label>
  <button type="submit">سجّل</button>
</form>`,
          try: R`افتح الفورم من الموبايل (أو DevTools وضع الموبايل) واضغط على كل حقل وشوف الكيبورد بيتغير. وبعدين دوس سجّل والحقول فاضية، وشوف رسايل المتصفح من غير ولا سطر JavaScript.`,
          flag: "script",
          deep: {
            why: "الفورم هو المكان اللي الموقع بيكسب فيه أو بيخسر: تسجيل، وشراء، وتواصل. كل حقل صعب يتملي من الموبايل أو ملوش اسم مسموع هو عميل ممكن يمشي. والعناصر الأصلية بتعمل نص الشغل لوحدها.",
            how: R`لما تدوس submit، المتصفح بيعمل validation الأول: [[required]] و [[type]] و [[minlength]] و [[pattern]] و [[min]] و [[max]]. لو فيه حاجة غلط بيوقف ويعرض رسالة جنب الحقل. لو كله تمام بيجمّع كل حقل ليه [[name]] في key=value ويبعتهم. الحقل اللي ملوش [[name]] مش بيتبعت خالص.

في React غالبًا بتعمل [[onSubmit]] وتنادي [[e.preventDefault()]] وتبعت بـ fetch، أو في Next بتستخدم Server Actions مع [[<form action={fn}>]]. في الحالتين الـ label والـ type والـ name لسه مهمين بنفس الدرجة. و [[new FormData(form)]] بيجمّع القيم بالـ name، فمش لازم state لكل حقل.

الـ validation بتاع المتصفح للراحة بس. أي حد يقدر يبعت request للسيرفر من غير الفورم، فالسيرفر لازم يعمل validation تاني (Zod مثلًا، في تاب «Backend بـ Node»).

و [[placeholder]] مش بديل للـ label: بيختفي أول ما تكتب، ولونه فاتح، وقارئات شاشة كتير مش بتعتبره اسم.`,
            when: R`أي input. حتى حقل البحث الواحد محتاج label (ممكن تخفيه بصريًا بـ [[sr-only]] في Tailwind).`,
            mistakes: R`placeholder بدل label. [[type="number"]] لرقم تليفون أو كود (بيشيل الأصفار اللي على الشمال، وفيه أسهم، والسكرول بيغيّر القيمة): استخدم [[tel]] أو [[inputmode="numeric"]]. و [[id]] متكرر في نفس الصفحة فالـ label يتربط بحقل تاني. و [[autocomplete="off"]] على الباسورد: بيضايق المستخدم ومديري كلمات السر بيتجاهلوه أصلًا.`
          },
          teach: R`## الفكرة في سطرين

فورم تسجيل فيه 4 حقول و checkbox وزرار، وكل حقل مربوط بالـ label بتاعه. المتصفح لوحده هيمنع الإرسال لو فيه حاجة ناقصة، وهيجمّع القيم ويبعتها. كل اللي تحت اتجرّب في Chrome (headless، لغته إنجليزي فالرسايل طلعت إنجليزي): ضغطت بالماوس المتقلّد، وكتبت، ودوست سجّل، وقريت رسالة كل حقل والـ request اللي اتبعت.

---

## ١. [[<form action="/api/signup" method="post">]]

- [[form]]: الصندوق اللي بيجمّع الحقول.
- [[action]]: العنوان اللي البيانات هتتبعتله.
- [[method]]: طريقة الإرسال. [[post]] بيبعت البيانات في جسم الـ request، و [[get]] (الافتراضي) بيحطها في الـ URL بعد [[?]].

---

## ٢. الربط: [[<label for="name">]] و [[<input id="name">]]

[[for]] في الـ label لازم يساوي [[id]] الحقل بالحرف. اتنين حاجات اتقاسوا:

- ضغطت على كلمة «الإيميل»، فالـ focus راح للحقل: [[document.activeElement.id]] رجع [[email]].
- في شجرة الـ accessibility كل حقل اسمه جه من الـ label بتاعه:

~~~text الناتج
textbox "الاسم" required=true
textbox "الإيميل" required=true
textbox "الموبايل" required=false
textbox "كلمة السر" required=false
checkbox "موافق على الشروط"
button "سجّل"
~~~

### الـ label اللي حوالين الـ checkbox

~~~text index.html
<label><input type="checkbox" name="terms" required> موافق على الشروط</label>
~~~

هنا مفيش [[for]] ولا [[id]]: الحقل **جوه** الـ label، وده ربط كفاية. ضغطت على الكلام «موافق» فـ [[checked]] بقى [[true]].

---

## ٣. الـ attributes على كل input

| الـ attribute | معناه |
|---|---|
| [[name="email"]] | اسم القيمة لما تتبعت. من غيره الحقل مش بيتبعت خالص |
| [[type="email"]] | النوع: بيغيّر كيبورد الموبايل وبيعمل validation |
| [[autocomplete="email"]] | بيقول للمتصفح «ده إيميل» عشان يملاه من اللي محفوظ |
| [[required]] | مينفعش يفضل فاضي. attribute من غير قيمة: وجوده كفاية |
| [[dir="ltr"]] | الرقم يتكتب من الشمال |
| [[type="password"]] | الحروف تظهر نقط |
| [[autocomplete="new-password"]] | كلمة سر جديدة، فمدير كلمات السر يقترح واحدة |
| [[minlength="8"]] | أقل عدد حروف |

وقيم [[type]] في المثال: [[email]] (كيبورد فيه @)، و [[tel]] (من telephone، كيبورد أرقام)، و [[password]]، و [[checkbox]] (مربع بيتعلّم). ولو مكتبتش type يبقى [[text]]. والكيبورد نفسه بيبان على موبايل حقيقي بس، مش في Chrome الـ headless.

---

## ٤. دوست «سجّل»: المتصفح عمل إيه؟

كل حقل فيه [[validationMessage]]: الرسالة اللي المتصفح هيعرضها (فاضية لو الحقل سليم). دي اللي اتقرت بعد كل محاولة:

| اللي عملته | الـ focus راح فين | الرسالة |
|---|---|---|
| سجّل والكل فاضي | الاسم | Please fill out this field. |
| كتبت الاسم وسجّل | الإيميل | Please fill out this field. |
| كتبت [[ahmed]] في الإيميل | الإيميل | Please include an '@' in the email address. 'ahmed' is missing an '@'. |
| إيميل سليم وكلمة سر [[abc]] | كلمة السر | Please lengthen this text to 8 characters or more (you are currently using 3 characters). |
| مسحت كلمة السر | الـ checkbox | Please check this box if you want to proceed. |

لاحظ:

- المتصفح بيقف عند **أول** حقل غلط بس، وبيحط الـ focus عليه.
- كلمة السر الفاضية عدّت، لأنها مش [[required]]. الـ [[minlength]] بيتحسب بس لو فيه كلام.
- الصفحة مراحتش لأي مكان طول ما فيه غلط ([[page.url()]] فضل [[index.html]]).

---

## ٥. لما كله سليم: إيه اللي اتبعت؟

ملّيت الموبايل وعلّمت الـ checkbox ودوست سجّل، ومسكت الـ request:

~~~text جسم الـ POST
name=Ahmed&email=ahmed%40example.com&phone=01000000000&password=&terms=on
~~~

~~~text Content-Type
application/x-www-form-urlencoded
~~~

اقراه كده:

- كل حقل [[name=value]]، وبينهم [[&]].
- المفتاح هو الـ [[name]] مش الـ [[id]]: لاحظ [[password=]] مع إن الـ id بتاعه [[pass]].
- [[%40]] هي الـ [[@]] بعد الـ encoding (حروف خاصة بتتحوّل لـ [[%]] ورقم).
- [[password=]] اتبعت فاضي، و [[terms=on]]: الـ checkbox اللي ملوش [[value]] بيتبعت [[on]].
- [[urlencoded]] يعني نفس شكل الـ query في الـ URL، بس في الجسم.

---

## الخلاصة

| الحاجة | بتعمل إيه |
|---|---|
| [[label for]] = [[id]] | الضغط على الكلمة يركّز في الحقل، والحقل ياخد اسم |
| [[name]] | اسم القيمة في الـ request |
| [[type]] | الكيبورد والـ validation |
| [[required]] و [[minlength]] | المتصفح يمنع الإرسال ويقول السبب |
| [[autocomplete]] | المتصفح يملا لوحده |

والـ validation ده للراحة بس: السيرفر لازم يتأكد تاني.`,
          lines: [
            R`الفورم: بيتبعت لـ [[action]] بـ [[method]] POST لما تدوس submit.`,
            R`اسم الحقل. [[for]] لازم يساوي [[id]] الحقل.`,
            R`[[name]] اسم القيمة اللي بتتبعت للسيرفر، و [[autocomplete="name"]] المتصفح يملاه، و [[required]] مينفعش يفضل فاضي.`,
            R`اسم حقل الإيميل: [[for="email"]] بيربطه بالـ input اللي [[id="email"]]، فالضغط على كلمة «الإيميل» بيحط المؤشر في الحقل.`,
            R`[[type="email"]]: كيبورد فيه @، والمتصفح بيرفض أي حاجة مش شكل إيميل.`,
            R`اسم حقل الموبايل: [[for="phone"]] = [[id]] الحقل اللي بعده، وده نفس الاسم اللي بيظهر للحقل في تاب Accessibility (Name: الموبايل)، وهو اللي قارئ الشاشة بيقراه لما توصله.`,
            R`[[type="tel"]]: كيبورد أرقام. و [[dir="ltr"]] عشان الرقم ميتقلبش.`,
            R`اسم حقل كلمة السر بنفس الربط: [[for="pass"]] = [[id="pass"]]. لاحظ إن الـ id ([[pass]]) غير الـ name ([[password]]): الـ id للربط في الصفحة، والـ name للسيرفر.`,
            R`النص بيتخفي، و [[new-password]] بيخلي مدير كلمات السر يقترح واحدة قوية، و [[minlength]] أقل طول.`,
            "label حوالين الـ checkbox: ربط من غير for و id، والضغط على الكلام بيعلّم المربع.",
            R`زرار الإرسال: [[type="submit"]] بيشغّل الـ validation الأول، ولو كله سليم بيبعت الفورم لـ [[/api/signup]]. ودوس Enter في أي حقل بيعمل نفس الحاجة.`,
            R`نهاية الفورم: أي input بعدها مش هيتبعت مع البيانات، إلا لو عليه [[form="id-الفورم"]].`
          ],
          sol: R`الكيبورد: حقل الاسم كيبورد حروف عادي، والإيميل فيه [[@]] و [[.]] ظاهرين، والموبايل ([[type="tel"]]) كيبورد أرقام زي بتاع الاتصال، وكلمة السر بتظهر نقط والموبايل بيعرض يقترح كلمة سر قوية بسبب [[new-password]]. (في DevTools مش هتشوف الكيبورد نفسه؛ ده محتاج موبايل حقيقي أو محاكي Android/iOS.)

لما تدوس «سجّل» والكل فاضي: الفورم مش بيتبعت، والـ focus بيروح لحقل «الاسم» (أول حقل غلط) وفقاعة جنبه بتقول «Please fill out this field.» (أو «يُرجى ملء هذا الحقل» لو المتصفح عربي). المتصفح بيعرض رسالة واحدة بس، لأول حقل. املا الاسم ودوس تاني: الرسالة تنتقل للإيميل. اكتب [[ahmed]] في الإيميل: «Please include an '@' in the email address». ولو الكل تمام والـ checkbox مش متعلّم: «Please check this box if you want to proceed».

كلمة السر مش required، فلو سبتها فاضية مش هتعترض، بس لو كتبت 3 حروف هتقول لازم 8 على الأقل. ولو الفورم اتبعت عادي وهو فاضي، يبقى غالبًا عندك [[novalidate]] على الـ form أو الزرار [[type="button"]].`
        },
        {
          cmd: "img",
          ref: [
            { t: "MDN: Responsive images", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images" },
            { t: "WHATWG: the img element", url: "https://html.spec.whatwg.org/multipage/embedded-content.html#the-img-element" },
            { t: "MDN: <img>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img" },
            { t: "WHATWG: fetchpriority attribute", url: "https://html.spec.whatwg.org/multipage/embedded-content.html#attr-img-fetchpriority" },
            { t: "WHATWG: height attribute", url: "https://html.spec.whatwg.org/multipage/canvas.html#attr-canvas-height" },
            { t: "WHATWG: loading attribute", url: "https://html.spec.whatwg.org/multipage/iframe-embed-object.html#attr-iframe-loading" },
            { t: "WHATWG: sizes attribute", url: "https://html.spec.whatwg.org/multipage/semantics.html#attr-link-sizes" },
            { t: "WHATWG: srcset attribute", url: "https://html.spec.whatwg.org/multipage/embedded-content.html#attr-img-srcset" },
            { t: "WHATWG: width attribute", url: "https://html.spec.whatwg.org/multipage/canvas.html#attr-canvas-width" },
            { t: "MDN: px", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** صورة الهيرو اللي في المثال ([[400w]] و [[800w]] و [[1600w]] و [[sizes="(min-width: 768px) 50vw, 100vw"]]). احسب بإيدك أنهي ملف المتصفح هيختار على: موبايل عرضه 400 و DPR 2، وموبايل 360 و DPR 3، وكمبيوتر 1280 و DPR 1. وبعدين اتأكد من [[img.currentSrc]] في وضع الموبايل.`, done: R`الحساب: 400×2 = 800 → [[800w]]، و 360×3 = 1080 → [[1600w]] (أول ملف أكبر من المطلوب)، و 1280×0.5 = 640 → [[800w]]. و Chrome اختار نفس التلاتة.`, sol: R`~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الهيرو</title>
</head>
<body>
<img src="hero-800.jpg"
     srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1600.jpg 1600w"
     sizes="(min-width: 768px) 50vw, 100vw"
     width="1600" height="900" alt="سلة خضار طازة على ترابيزة خشب">
</body>
</html>
~~~

**الحساب خطوة بخطوة:** المتصفح بيعمل ٣ حاجات:

1. يقرا [[sizes]]: الصورة هتتعرض بعرض قد إيه على الشاشة دي؟
2. يضرب الرقم في DPR (كام بكسل حقيقي في كل px).
3. يختار أصغر ملف عرضه أكبر من الناتج أو يساويه.

| الجهاز | عرض العرض | × DPR | المطلوب | الملف |
|---|---|---|---|---|
| موبايل 400 و DPR 2 | 100vw = 400 | ×2 | 800 | [[800w]] |
| موبايل 360 و DPR 3 | 100vw = 360 | ×3 | 1080 | [[1600w]] |
| كمبيوتر 1280 و DPR 1 | 50vw = 640 | ×1 | 640 | [[800w]] |

ليه الحالة التانية ياخد [[1600w]]؟ عشان [[800w]] أقل من 1080 فهتطلع مطموسة، وأقرب ملف أكبر منها هو 1600.

**الغلطة الشائعة:** تنسى [[sizes]]. من غيرها المتصفح بيفترض إن الصورة 100vw، فعلى الكمبيوتر بياخد ملف كبير من غير داعي. والحساب بيبقى على عرض **العرض** مش عرض الشاشة.

~~~text الناتج
currentSrc من Chrome:
400 × DPR 2    →  hero-800.jpg
360 × DPR 3    →  hero-1600.jpg
1280 × DPR 1   →  hero-800.jpg
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** صفحة فيها ٢٠ صورة طول كل واحدة 300px. افتحها على عرض 360 وارتفاع 640 مرة من غير [[loading="lazy"]] ومرة بيه، وعدّ الصور اللي اتحمّلت من Network (فلتر Img) من غير ما تنزل.`, done: R`من غير lazy اتحمّلوا الـ ٢٠ كلهم، وبيه ٧ بس في Chrome على localhost: اللي في الشاشة وشوية تحتها (المتصفح بيحمّل قبل ما توصل بمسافة). الصور اللي فوق خالص متحطش عليها lazy.`, sol: R`نفس الصفحة مرتين، والفرق خاصية واحدة. حط أي صورة جنبها باسم [[photo.jpg]]، وافتح الصفحة من سيرفر محلي ([[npx serve .]]):

~~~live 600 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>lazy</title>
<style>img { display: block; width: 100%; height: 300px; object-fit: cover; }</style>
</head>
<body>
<main id="list"></main>
<script>
  const lazy = location.search.includes('lazy');
  for (let i = 1; i <= 20; i++) {
    const img = new Image(360, 300);
    img.alt = 'صورة ' + i;
    if (lazy) img.loading = 'lazy';
    img.src = 'photo.jpg?n=' + i;
    document.querySelector('#list').append(img);
  }
$__lt/script>
</body>
</html>
~~~

افتح الصفحة مرة عادي ومرة بـ [[?lazy]]، وفلتر Network على Img.

**ليه لسه فيه صور اتحمّلت تحت الشاشة:** المتصفح بيبدأ تحميل الصورة قبل ما توصلها بمسافة، عشان تلاقيها جاهزة وانت بتنزل. المسافة دي بتتغيّر حسب سرعة النت، فالرقم على نت بطيء ممكن يختلف عن الرقم هنا.

وبالـ [[?n=1]] كل صورة ليها URL مختلف، فالمتصفح بيعدّها طلب لوحدها، زي صفحة حقيقية.

**الغلطة الشائعة:** تحط [[loading="lazy"]] على كل صور الصفحة. الصورة اللي في أول الشاشة هتتأخر من غير سبب، لأن المتصفح بيستنى الـ layout عشان يعرف إنها ظاهرة. وده بيبوّظ LCP.

~~~text الناتج
شاشة 360×640، من غير ما تنزل:
من غير lazy: اتحمّلت 20 صورة
بـ loading="lazy": اتحمّلت 20 صورة
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صفحة منتج فيها [[alt="صورة"]] على صورة المنتج، و [[alt="IMG_2034.jpg"]] على صورة تانية، وأيقونة سلة جنب كلمة «السلة» عليها [[alt="سلة"]]، وصورة الهيرو عليها [[loading="lazy"]].`, done: R`كل alt بقى بيوصف اللي في الصورة ([[alt="سماعة لاسلكي سودا من الجنب"]])، والأيقونة اللي جنب الكلمة بقت [[alt=""]] عشان قارئ الشاشة ميقولش «السلة» مرتين، والهيرو من غير lazy وعليه [[fetchpriority="high"]]، و Lighthouse مبقاش بيقول إن صورة الـ LCP اتحمّلت lazy.`, sol: R`~~~live 140 140
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سماعة لاسلكي</title>
<style>
  img { max-width: 100%; height: auto; }
  .cart { display: inline-flex; align-items: center; gap: 6px; }
</style>
</head>
<body>
<main>
  <img src="hero.svg" width="1200" height="600" fetchpriority="high"
       alt="سماعة لاسلكي سودا على خلفية رمادي">
  <h1>سماعة لاسلكي</h1>
  <img src="side.svg" width="600" height="600" loading="lazy"
       alt="سماعة لاسلكي سودا من الجنب، وظاهر زرار التشغيل">
  <a class="cart" href="cart.html">
    <img src="cart.svg" width="20" height="20" alt="">
    السلة
  </a>
</main>
</body>
</html>
~~~

**لكل صورة قرار:**

- [[alt="صورة"]] مبيقولش حاجة، و [[IMG_2034.jpg]] أوحش. اسأل نفسك: لو الصورة اختفت، إيه الجملة اللي تحل محلها؟
- الأيقونة جنب كلمة «السلة»: [[alt=""]] فاضية عمدًا، يعني زينة. ولو كتبت «سلة» قارئ الشاشة هيقول «سلة السلة». والـ alt الفاضي غير الـ alt الناقص: الناقص قارئ الشاشة ممكن يقرا اسم الملف.
- الهيرو: أول حاجة بتتشاف، فالـ [[loading="lazy"]] بيأخرها. و [[fetchpriority="high"]] بيقول للمتصفح «دي أهم صورة، حمّلها الأول».
- الصورة التانية تحت الشاشة، فالـ lazy عليها صح.

**الغلطة الشائعة:** تكتب [[alt="صورة سماعة"]]. كلمة «صورة» زيادة، قارئ الشاشة بيقول إنها صورة لوحده.

~~~text الناتج
عنصر LCP = hero.svg
loading بتاعه = auto   fetchPriority = high
الـ alt لكل صورة:
hero.svg    «سماعة لاسلكي سودا على خلفية رمادي»
side.svg    «سماعة لاسلكي سودا من الجنب، وظاهر زرار التشغيل»
cart.svg    «»
axe: 0 violations

Lighthouse نفسه ما اتشغّلش هنا: القياس من PerformanceObserver في Chrome،
وهو نفس الرقم اللي Lighthouse بيبني عليه تحذير الـ LCP lazy.
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** ألبوم صور رحلة متخيلة بشكل «بولارويد»: كل صورة جوه [[<figure>]] بإطار أبيض ([[padding]] أكبر من تحت)، ومايلة شوية ([[rotate: -3deg]] للفردي و [[rotate: 2deg]] للزوجي بـ [[:nth-child]])، وظل خفيف، و figcaption تحتها.`, done: R`٦ صور، كل واحدة مايلة عكس اللي جنبها، والكلام تحت كل صورة جوه figcaption، وكل صورة ليها width و height فمفيش حاجة بتتنط وهي بتحمّل (Performance مبيطلّعش layout shift).`, sol: R`~~~live 560 720
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رحلة الصيف</title>
<style>
  body { background: #e7e5e4; margin: 16px; font-family: system-ui; }
  .album { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; max-width: 800px; margin-inline: auto; }
  figure {
    margin: 0;
    background: #fff;
    padding: 10px 10px 32px;
    box-shadow: 0 4px 12px rgb(0 0 0 / .2);
  }
  figure:nth-child(odd) { rotate: -3deg; }
  figure:nth-child(even) { rotate: 2deg; }
  img { display: block; width: 100%; height: auto; background: #a8a29e; }
  figcaption { margin-top: 8px; text-align: center; }
</style>
</head>
<body>
<main>
<h1>رحلة الصيف</h1>
<section class="album" aria-label="صور الرحلة">
  <figure><img src="1.jpg" width="300" height="300" alt="مركب صيد على شاطئ"><figcaption>أول يوم</figcaption></figure>
  <figure><img src="2.jpg" width="300" height="300" alt="جبل وقت الغروب"><figcaption>الغروب</figcaption></figure>
  <figure><img src="3.jpg" width="300" height="300" alt="سوق قديم فيه توابل"><figcaption>السوق</figcaption></figure>
  <figure><img src="4.jpg" width="300" height="300" alt="شاي على سطح بيت"><figcaption>القعدة</figcaption></figure>
  <figure><img src="5.jpg" width="300" height="300" alt="شارع ضيق بألوان"><figcaption>المشي</figcaption></figure>
  <figure><img src="6.jpg" width="300" height="300" alt="موج على صخور"><figcaption>آخر يوم</figcaption></figure>
</section>
</main>
</body>
</html>
~~~

**اللي بيعمل الشكل:**

- [[padding: 10px 10px 32px]]: فوق ويمين وشمال 10، وتحت 32، ومن هنا شكل البولارويد.
- [[:nth-child(odd)]] الفردي و [[:nth-child(even)]] الزوجي، فكل كارت عكس اللي جنبه.
- [[rotate]] خاصية مستقلة، أحسن من [[transform: rotate()]] لأنها مبتتصادمش مع transform تانية على hover.
- [[display: block]] على الصورة عشان مسافة خط الكلام تحتها تختفي.
- [[width]] و [[height]] في الـ HTML بيدّوا النسبة، و [[height: auto]] في الـ CSS بيخليها تتمط. الاتنين مع بعض بيحجزوا مكان الصورة قبل ما تتحمّل.

**الغلطة الشائعة:** تحط الدوران على [[img]] بدل [[figure]]. الصورة هتلف لوحدها وتطلع برّه الإطار.

~~~text الناتج
عدد الصور 6، وكل figure جواه figcaption: true
الدوران: -3deg , 2deg , -3deg , 2deg , -3deg , 2deg
عرض الكارت على 1280: 182px   على 360: 328px
Layout shift وصور بتتحمّل بتأخير 500ms: 0
overflow على 360: 0px   axe: 0 violations
~~~` },
            { lvl: 'سريع', t: R`**اشرحها:** زميلك كتب [[width="100%"]] على الـ img عشان تبقى responsive، وشال الـ height. اشرحله في ٣ سطور ليه [[width]] و [[height]] في الـ HTML أرقام المقاس الحقيقي، والـ responsive بيتعمل في الـ CSS.`, done: R`الشرح فيه: الرقمين بيدّوا المتصفح النسبة قبل ما الصورة تتحمّل فيحجز مكانها، و [[width: 100%; height: auto]] في الـ CSS هي اللي بتخليها تتمط، ومن غير الـ height الكلام اللي تحتها بيتنط لما تتحمّل.`, sol: R`**الرد النموذجي لزميلك في ٣ سطور:**

~~~text الشرح
width و height في الـ HTML هما مقاس الملف الحقيقي، والمتصفح بيحسب منهم النسبة قبل ما الصورة تتحمّل، فيحجز مكانها.
الـ responsive شغل CSS: width: 100%; height: auto بيخلي الصورة تتمط مع الصفحة وبنفس النسبة.
لو شلت الـ height المتصفح ميعرفش الطول، فبيبدأ بصفر، والكلام اللي تحت الصورة بيتنط لما تتحمّل.
~~~

والكود الصح:

~~~live 120 120
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>صورة</title>
<style>img { width: 100%; height: auto; }</style>
</head>
<body>
<img src="slow.svg" width="800" height="600" alt="ترابيزة أكل في مطعم">
<p id="after">الكلام اللي تحت الصورة</p>
</body>
</html>
~~~

**الفرق بالأرقام:** جرّبنا الكود ده على عرض 400، والصورة بتاخد ثانية عشان تتحمّل. قيسنا مكان الفقرة قبل التحميل وبعده.

**الغلطة الشائعة:** [[width="100%"]] مش قيمة سليمة في الـ HTML حاليًا: الـ validator بيرفضها، لأن الـ attribute ده بياخد عدد بكسل بس. والنسب مكانها الـ CSS.

~~~text الناتج
                             الفقرة قبل التحميل   بعد التحميل    النطّة
width و height في الـ HTML    316          316       0px
width="100%" من غير height    42          316       274px

validator على width="100%": 1 error
~~~` },
          ],
          title: "صورة بتتحمّل بسرعة ومتزقّش الصفحة",
          desc: R`[[alt]] وصف الصورة لقارئ الشاشة ولو الصورة محمّلتش، ولو الصورة زينة بس خليه فاضي [[alt=""]]. و [[width]] و [[height]] بيحجزوا مكانها قبل ما تتحمّل، فالكلام اللي تحتها ميتنطش. و [[loading="lazy"]] بيأجّل الصور اللي تحت لحد ما المستخدم يقرّب منها.

و [[srcset]] مع [[sizes]] بيدّوا المتصفح كذا مقاس من نفس الصورة، وهو يختار أصغر واحد يكفي الشاشة.`,
          example: R`<img
  src="/img/hero-800.webp"
  srcset="/img/hero-400.webp 400w, /img/hero-800.webp 800w, /img/hero-1600.webp 1600w"
  sizes="(min-width: 768px) 50vw, 100vw"
  width="1600" height="900"
  alt="فريق العمل في المكتب"
  fetchpriority="high"
>
<img src="/img/product.webp" width="400" height="400" alt="سماعة لاسلكي سودا" loading="lazy">
<img src="/img/divider.svg" alt="">`,
          try: R`افتح DevTools › Network وفلتر على Img، واعمل refresh وانت على عرض موبايل وبعدين عرض كبير: شوف أنهي ملف من الـ srcset اتحمّل. وبعدين امسح width و height من صورة، وبطّأ النت من Network › Slow 4G، وشوف الكلام بيتنط لما تتحمّل.`,
          flag: "script",
          deep: {
            why: R`الصور غالبًا أتقل حاجة في الصفحة. صورة 1600 بكسل على موبايل عرضه 400 تحميل زيادة على الفاضي. وصورة من غير مقاس بتخلي المحتوى يتنط لما تظهر، والمستخدم يدوس على الحاجة الغلط، ودي مشكلة جوجل بيقيسها اسمها CLS (درس في المستوى التالت).`,
            how: R`لما المتصفح يلاقي [[width]] و [[height]] على الصورة، بيحسب منهم [[aspect-ratio]] ويحجز المكان حتى لو الـ CSS مخلّي العرض [[100%]] والارتفاع [[auto]]. فالأرقام مش لازم تبقى الحجم اللي هتظهر بيه، لازم تبقى بنفس النسبة.

مع [[srcset]] بـ [[w]] المتصفح بيعمل حسبة: من [[sizes]] بيعرف الصورة هتاخد كام CSS pixel، ويضرب في كثافة الشاشة (موبايل غالبًا 2 أو 3)، ويختار أصغر ملف يكفي. [[sizes]] لازم تتكتب لأن المتصفح بيختار الملف قبل ما الـ CSS يتحمّل، فمش عارف الصورة هتبقى قد إيه.

[[loading="lazy"]] بيخلي المتصفح ميحمّلش الصورة غير لما تقرّب من الشاشة. بس لو حطيتها على صورة الهيرو اللي فوق، هتتأخر، ودا بيبوّظ LCP (وقت ظهور أكبر عنصر). وصورة الهيرو تاخد [[fetchpriority="high"]] عشان تتحمّل قبل غيرها.

في Next.js، [[<Image>]] من [[next/image]] بيعمل ده كله لوحده: بيطلّع مقاسات بصيغ حديثة، ويكتب srcset، و lazy افتراضيًا، ومحتاج width و height (أو [[fill]]). ولصورة الهيرو [[fetchPriority="high"]] أو [[loading="eager"]]، و [[priority]] القديمة بقت deprecated من Next 16.`,
            when: "أي صورة. الـ srcset للصور الكبيرة اللي حجمها بيتغير مع الشاشة (هيرو، وصور مقالات). الأيقونات الصغيرة والـ SVG مش محتاجينه.",
            mistakes: R`[[alt="image"]] أو اسم الملف: قارئ الشاشة هيقول «image» ومفيش فايدة. [[loading="lazy"]] على صورة الهيرو فتتأخر. صور كروت من غير width و height فالصفحة كلها تتنط. و [[srcset]] بـ [[w]] من غير [[sizes]]: المتصفح بيفترض [[100vw]] ويحمّل ملف أكبر من اللازم.`
          },
          teach: R`## الفكرة في سطرين

3 صور: صورة هيرو كبيرة فوق ليها 3 مقاسات والمتصفح يختار، وصورة منتج بتتأجّل لحد ما توصلها، وصورة زينة قارئ الشاشة يتجاهلها. جرّبتهم في Chrome (headless) من سيرفر محلي بيسجّل كل ملف بيتطلب، بمقاسات شاشة وكثافات مختلفة، ومع CSS عادي للصور:

~~~text style.css
img { max-width: 100%; height: auto; }
~~~

---

## ١. صورة الهيرو سطر سطر

### [[src="/img/hero-800.webp"]]

الملف الافتراضي، للمتصفح اللي مش فاهم [[srcset]]. و [[webp]] صيغة صور أصغر من JPEG و PNG بنفس الجودة تقريبًا.

### [[srcset="... 400w, ... 800w, ... 1600w"]]

قايمة ملفات مفصولة بفاصلة، كل ملف وجنبه عرضه الحقيقي بالبيكسل. الـ [[w]] من width: [[400w]] يعني «الملف ده عرضه 400 بيكسل».

### [[sizes="(min-width: 768px) 50vw, 100vw"]]

بتقول للمتصفح الصورة هتاخد قد إيه على الشاشة، لأنه بيختار الملف قبل ما يقرا الـ CSS:

- [[(min-width: 768px)]]: شرط، يعني «لو الشاشة 768 أو أعرض».
- [[50vw]]: [[vw]] من viewport width، و 1vw = 1% من عرض الشاشة. فـ 50vw = نص الشاشة.
- [[100vw]] الأخيرة من غير شرط: لأي حاجة تانية (الموبايل).

### المتصفح اختار إيه؟

الحسبة: (العرض من sizes) × (كثافة الشاشة DPR)، وبعدين أصغر ملف يكفي. [[DPR]] اختصار device pixel ratio: كام بيكسل حقيقي في كل CSS pixel (موبايلات كتير 2 أو 3). قريت [[currentSrc]] (الملف اللي اتختار) وسجل السيرفر:

| الشاشة | DPR | العرض المطلوب | اتحمّل |
|---|---|---|---|
| 375 | 1 | 375 × 1 = 375 | [[hero-400.webp]] |
| 375 | 2 | 375 × 2 = 750 | [[hero-800.webp]] |
| 375 | 3 | 375 × 3 = 1125 | [[hero-1600.webp]] |
| 1440 | 1 | 720 × 1 = 720 | [[hero-800.webp]] |
| 1920 | 1 | 960 × 1 = 960 | [[hero-1600.webp]] |
| 1440 | 2 | 720 × 2 = 1440 | [[hero-1600.webp]] |

وفي كل حالة السيرفر استلم طلب **واحد** بس للهيرو.

### [[width="1600" height="900"]]

مش لازم الصورة تظهر بالمقاس ده. المتصفح بياخد منهم **النسبة** بس. قست الصورة وهي لسه بتتحمّل (خليت السيرفر ميردّش عليها) على موبايل 375:

| | [[aspect-ratio]] المحسوب | مقاس الصورة | الكلام اللي تحتها عند y |
|---|---|---|---|
| مع width و height | [[auto 1600 / 900]] | 359 × 202 | 230 |
| من غيرهم | [[auto]] | 0 × 0 | 42 |

مع الأرقام، المتصفح حجز 202 بيكسل (359 × 900 ÷ 1600) قبل ما الصورة توصل. من غيرهم الكلام اتحط فوق عند 42، ولما الصورة توصل هيتزق 200 بيكسل لتحت مرة واحدة. النطة دي اسمها layout shift.

### [[alt="فريق العمل في المكتب"]]

وصف الصورة. في شجرة الـ accessibility ظهرت [[image "فريق العمل في المكتب"]].

### [[fetchpriority="high"]]

«حمّل الملف ده قبل غيره». مناسبة للصورة الكبيرة اللي فوق، لأنها أول حاجة المستخدم بيشوفها.

### [[>]] في سطر لوحده

الـ tag كان طويل فاتكسر على كذا سطر. ده عادي: الـ attributes ممكن تتفصل بسطور جديدة، والـ [[>]] بتقفل الـ opening tag.

---

## ٢. [[loading="lazy"]] على صورة المنتج

[[lazy]] يعني «متحمّلهاش لحد ما تقرّب من الشاشة». جرّبت في موبايل ارتفاعه 667:

| مكان الصورة | اتطلبت قبل الـ scroll؟ | بعد الـ scroll؟ |
|---|---|---|
| على طول (ظاهرة) | أيوه، مرة | مرة |
| تحت 3000 بيكسل فاضيين | لأ (0 طلبات) | أيوه، بعد ما نزلت |

يعني lazy مش «متأخرة دايمًا»: لو الصورة ظاهرة من الأول بتتحمّل على طول.

---

## ٣. [[alt=""]] على الفاصل

[[alt]] فاضي = «الصورة دي زينة، اتجاهلها». في شجرة الـ accessibility الصورة دي **مظهرتش خالص**، بينما الاتنين التانيين ظهروا [[image]] بأساميهم. ولو شلت [[alt]] كله (مش فاضي)، قارئ الشاشة ممكن يقرا اسم الملف.

---

## الخلاصة

| الـ attribute | بيعمل إيه |
|---|---|
| [[srcset]] + [[sizes]] | المتصفح يختار أصغر ملف يكفي الشاشة وكثافتها |
| [[width]] + [[height]] | يحجز مكان بنفس النسبة قبل التحميل |
| [[alt]] | الوصف، وفاضي للزينة |
| [[loading="lazy"]] | أجّل الصور اللي تحت. مش على صورة الهيرو |
| [[fetchpriority="high"]] | قدّم صورة الهيرو |`,
          lines: [
            "صورة الهيرو فوق في أول الشاشة.",
            "الصورة الافتراضية لو المتصفح مش فاهم srcset.",
            R`نفس الصورة بـ 3 مقاسات. [[400w]] معناها عرض الملف الحقيقي 400 بكسل.`,
            "حجم الصورة على الشاشة: نص العرض من 768 وطالع، والعرض كله على الموبايل. المتصفح بيحسب منه أنهي ملف يكفي.",
            "المقاس الأصلي. المتصفح بيحسب منه النسبة (16:9) ويحجز المكان قبل التحميل.",
            "وصف الصورة، مش «صورة» ولا اسم الملف.",
            "صورة مهمة في أول الشاشة: حمّلها قبل غيرها. ومتحطش lazy على دي.",
            R`آخر الـ img: [[>]] في سطر لوحده لأن الـ attributes كتير. الـ img void element فمفيش [[</img>]]، والـ [[>]] دي بتقفل الـ opening tag بس.`,
            R`صورة منتج تحت في الصفحة: [[lazy]] بيأجّلها لحد ما تقرّب منها.`,
            R`صورة زينة: [[alt=""]] فاضي عشان قارئ الشاشة يتجاهلها.`
          ],
          sol: R`في Network (فلتر Img)، الملف اللي بيتحمّل بيعتمد على العرض وعلى كثافة الشاشة (DPR)، لأن المتصفح بيحسب [[sizes × DPR]] وياخد أصغر صورة تكفي. قيس ده بنفسك: موبايل 375 بـ DPR 1 بياخد [[hero-400.webp]]، و DPR 2 (زي iPhone SE في DevTools) بياخد [[hero-800.webp]]، و DPR 3 بياخد [[hero-1600.webp]]. على شاشة كمبيوتر 1440 بـ DPR 1 الـ sizes بقى [[50vw]] يعني 720، فبياخد [[hero-800.webp]]؛ ولو 1920 (أو شاشة retina) بياخد [[hero-1600.webp]]. ملف واحد بس بيتحمّل كل مرة.

لو صغّرت الشاشة ولقيت المتصفح لسه مستخدم الصورة الكبيرة: ده مش غلط، Chrome لو عنده نسخة أكبر في الكاش بيستخدمها بدل ما يحمّل أصغر. اعمل refresh بـ Disable cache عشان تشوف الاختيار الحقيقي. ولو لقيت [[hero-800.webp]] دايمًا، اتأكد إن فيه [[srcset]] فعلًا وإن [[w]] مكتوبة مش [[x]].

بعد ما تمسح width و height وتعمل Slow 4G: الصفحة بتظهر والكلام اللي تحت الصورة فوق، ولما الصورة توصل الكلام بيتزق لتحت فجأة (layout shift). مع width و height المتصفح بيحجز مكان بنسبة 1600:900 من الأول والكلام مبيتحركش. والصورة التانية عليها [[loading="lazy"]]، فلو هي تحت أول شاشة مش هتلاقيها في Network لحد ما تقرب منها بالـ scroll (لو ظاهرة من الأول هتتحمّل على طول، وده طبيعي).`
        }
      ]
    }
  ]
});
