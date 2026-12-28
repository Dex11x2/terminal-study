// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "CSS الحديث و SEO",
      pre: [
        { to: "css/media queries", why: R`container queries نفس الفكرة بس على الحاوية` },
        { to: "css/transition و @keyframes", why: R`@property و animation-timeline بيكمّلوا عليهم` },
      ],
      l: 3,
      n: "مكونات بتتأقلم مع مكانها، و selectors بتبص لتحت، ومتغيرات بتتحرك، وحركة ماشية مع الـ scroll، و HTML جوجل وواتساب فاهمينه",
      projects: [
        { lvl: "صغير",
          dir: "plan-picker",
          t: R`اختيار باقة بـ :has()`,
          site: 1,
          pic: "plan-picker",
          what: R`«خليّة» منحل (متخيل) بتشترك في خلية نحل وعسلها يوصلك. الباقات مش كروت: كل دور في الخلية باقة، وكل دور [[<label>]] جواه [[<input type="radio">]]. الموقع جاهز، والاختيار شغال بس شكله radio عادي. اعمل شكله في [[css/plans.css]]، من غير ولا سطر JavaScript:
• الـ radio مخفي بصريًا بس (مش [[display: none]])، ومكانه دايرة على كل دور.
• [[.plan:has(input:checked)]] بيعلّم الدور المختار بحد وعلامة صح، و [[.plan:has(input:focus-visible)]] بيدّيه حلقة focus.
• «نص خلية» هي المميزة: حدها عسل بيلف، بـ [[@property --angle]] و [[conic-gradient]].
من درس :has() و @property.`,
          tree: R`plan-picker/ | فولدر الموقع
  index.html | الخلية والبرطمان وباقي الصفحة. جاهزة
  thanks.html | الصفحة اللي الفورم بيبعت لها. جاهزة | الفورم من غير صفحة يروح لها بيبان بايظ، حتى في مثال
  css/ | ملفات الشكل، في ملفين
    page.css | الموقع كله والخلية قبل الاختيار. جاهز ومتلمسهوش
    plans.css | شكل الاختيار بس. انت اللي بتعمله | لوحده عشان تاخده لأي صفحة فيها باقات، من غير ما تاخد معاه المنحل
  images/ | الرسومات، جاهزة
    roof.svg | سقف الخلية
    stand.svg | رجليها
    clover.svg | شريط البرسيم، بيتكرر بالعرض
    bees.svg | النحلتين
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه الموقع كله ما عدا [[css/plans.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اتبنّى خلية نحل | خليّة</title>
<meta name="description" content="اختار نصيبك من خلية نحل، وعسلها يوصلك ٣ مرات في السنة.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/plans.css">
</head>
<body>
<a class="skip" href="#plans">روح للباقات</a>
<header class="top">
  <a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">خليّة</a>
  <nav aria-label="الموقع">
    <a href="#harvest">القطفات</a>
    <a href="#how">بعد الاشتراك</a>
    <a href="#ask">أسئلة</a>
  </nav>
</header>

<main>
  <form class="meadow" action="thanks.html">
    <div class="intro">
      <img class="bees" src="images/bees.svg" alt="" width="330" height="150">
      <h1>اتبنّى خلية، وعسلها يوصلك</h1>
      <p>كل دور في الخلية نصيب. اختار نصيبك، والنحّال ياخد باله من الباقي طول السنة.</p>
    </div>

    <fieldset class="hive" id="plans">
      <legend>نصيبك من الخلية</legend>
      <label class="plan">
        <input type="radio" name="plan" value="frame" checked>
        <span class="name">برواز واحد</span>
        <span class="desc">نص كيلو من كل قطفة.</span>
        <span class="price">٤٨٠ ج <small>في السنة</small></span>
      </label>
      <label class="plan plan--featured">
        <input type="radio" name="plan" value="half">
        <span class="name">نص خلية <span class="badge">الأكتر طلبًا</span></span>
        <span class="desc">كيلو من كل قطفة، واسمك مكتوب عليها.</span>
        <span class="price">٩٠٠ ج <small>في السنة</small></span>
      </label>
      <label class="plan">
        <input type="radio" name="plan" value="full">
        <span class="name">خلية كاملة</span>
        <span class="desc">٢ كيلو من كل قطفة، ويوم في المنحل.</span>
        <span class="price">١٬٦٥٠ ج <small>في السنة</small></span>
      </label>
    </fieldset>

    <div class="order">
      <svg class="jar" viewBox="0 0 120 150" width="120" height="150" aria-hidden="true">
        <defs><clipPath id="glass"><path d="M20 38C10 46 10 54 10 62V128C10 138 16 144 26 144H94C104 144 110 138 110 128V62C110 54 110 46 100 38z"/></clipPath></defs>
        <path d="M20 38C10 46 10 54 10 62V128C10 138 16 144 26 144H94C104 144 110 138 110 128V62C110 54 110 46 100 38z" fill="#fffdf4"/>
        <g clip-path="url(#glass)"><g class="honey"><path d="M-10 48Q20 40 50 48T130 48V170H-10z" fill="#f2a516"/><path d="M-10 48Q20 40 50 48T130 48V56Q100 48 70 56T-10 56z" fill="#ffcf5a"/></g></g>
        <path d="M20 38C10 46 10 54 10 62V128C10 138 16 144 26 144H94C104 144 110 138 110 128V62C110 54 110 46 100 38z" fill="none" stroke="#2b2114" stroke-width="4"/>
        <path d="M22 66V118" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/>
        <rect x="16" y="10" width="88" height="26" rx="5" fill="#1d4a2c" stroke="#2b2114" stroke-width="4"/>
      </svg>
      <div>
        <h2>هيوصلك كل قطفة</h2>
        <p class="gets gets--frame">برطمان نص كيلو</p>
        <p class="gets gets--half">برطمانين نص كيلو</p>
        <p class="gets gets--full">٤ برطمانات نص كيلو</p>
        <p class="when">أبريل، ويونيو، ونوفمبر.</p>
        <button type="submit" class="go">كمّل بالنصيب ده</button>
      </div>
    </div>
  </form>

  <section class="harvest" id="harvest" aria-labelledby="harvest-t">
    <h2 id="harvest-t">تلات قطفات، وكل واحدة بلونها</h2>
    <p>لون العسل وطعمه من الزهر اللي النحل زاره، مش من إضافات.</p>
    <ol class="combs">
      <li class="comb comb--citrus"><h3>موالح</h3><p>أبريل</p><p>فاتح وخفيف، وفيه ريحة زهر البرتقان.</p></li>
      <li class="comb comb--clover"><h3>برسيم</h3><p>يونيو</p><p>دهبي وهادي، وبيتبلور بسرعة في الشتا.</p></li>
      <li class="comb comb--sidr"><h3>سدر</h3><p>نوفمبر</p><p>غامق وتقيل، وطعمه بيفضل شوية بعد المعلقة.</p></li>
    </ol>
  </section>

  <section class="how" id="how" aria-labelledby="how-t">
    <h2 id="how-t">بعد ما تشترك</h2>
    <ol>
      <li><b>الأسبوع الأول</b> بتاخد رقم خليتك وصورتها، واسم النحّال المسؤول عنها.</li>
      <li><b>كل شهر</b> رسالة قصيرة: الخلية قوية؟ والملكة بتبيض؟ والزهر اللي حواليها إيه؟</li>
      <li><b>يوم القطفة</b> العسل بيتصفّى ويتعبّى، ويوصلك في أسبوع.</li>
    </ol>
  </section>

  <section class="ask" id="ask" aria-labelledby="ask-t">
    <h2 id="ask-t">أسئلة بتتكرر</h2>
    <dl>
      <dt>لو القطفة طلعت قليلة؟</dt><dd>نصيبك بيكمّل من خلية جنبها في نفس المنحل، وبنقولك.</dd>
      <dt>أقدر أغيّر نصيبي؟</dt><dd>قبل أي قطفة بأسبوعين، والفرق بيتحسب على الباقي من السنة.</dd>
      <dt>العسل اتبلور، فسد؟</dt><dd>لأ. حطه في مية دافية وهيرجع سايل.</dd>
    </dl>
  </section>
</main>

<footer class="foot"><p>خليّة، منحل متخيل في مثال. <a href="mailto:hello@khaliyya.example">hello@khaliyya.example</a></p></footer>
</body>
</html>
~~~

~~~html thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>النصيب اتحجز | خليّة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
</head>
<body>
<header class="top">
  <a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">خليّة</a>
</header>
<main class="meadow meadow--thanks">
  <div class="intro">
    <h1>نصيبك اتحجز</h1>
    <p>في الموقع الحقيقي هنا بتيجي صفحة الدفع. النحل مستنيك في أبريل.</p>
    <p><a class="go" href="index.html">غيّر النصيب</a></p>
  </div>
</main>
</body>
</html>
~~~

~~~css css/page.css
/* ready, leave it as it is: the site around the hive, and the wooden boxes before anyone chooses */
:root { --ink: #2b2114; --green: #1d4a2c; --honey: #f2a516; --sky: #cfe7ea; --cream: #fff6dd; --muted: #54452f; }
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.6; color: var(--ink); background: var(--cream); }
h1, h2, h3, p, dl, dd, ol { margin: 0; padding: 0; }
ol { list-style: none; }
h1, h2 { line-height: 1.25; text-wrap: balance; }
h2 { font-size: clamp(1.5rem, 1.2rem + 1.4vw, 2.2rem); }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
.skip { position: absolute; inset-block-start: 0.5rem; inset-inline-start: 1rem; z-index: 5; padding: 0.5rem 1rem; background: var(--ink); color: #fff; translate: 0 -5rem; }
.skip:focus { translate: 0; }

.top { position: absolute; inset-inline: 0; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.25rem 1.5rem; max-width: 76rem; margin-inline: auto; padding: 1rem clamp(1rem, 4vw, 2rem); }
.logo { display: inline-flex; align-items: center; gap: 0.6rem; font-size: 1.45rem; font-weight: 800; text-decoration: none; }
.top nav { display: flex; gap: 1.25rem; font-weight: 600; }
.top nav a { padding-block: 0.4rem; text-decoration: none; }
.top nav a:hover { text-decoration: underline; text-underline-offset: 0.4em; text-decoration-thickness: 2px; }

/* the meadow: words and the jar on one side, the hive standing in the clover on the other */
.meadow {
  display: grid; grid-template: "intro hive" auto "order hive" 1fr / minmax(0, 1fr) minmax(0, 34rem); gap: 1.5rem clamp(2rem, 6vw, 5rem);
  padding: 5.5rem max(clamp(1rem, 4vw, 2rem), 50vw - 36rem) 0;
  background: url("../images/clover.svg") bottom center / 1200px 150px repeat-x, var(--sky);
}
.intro { grid-area: intro; position: relative; padding-block-start: clamp(0.5rem, 5vw, 3.5rem); }
.intro h1 { margin-block-end: 0.9rem; font-size: clamp(2.1rem, 1.4rem + 3.2vw, 3.7rem); font-weight: 800; }
.bees { position: absolute; inset-block-end: calc(100% - 5rem); inset-inline-end: 1.5rem; width: 15rem; height: auto; }
.intro p { max-width: 32ch; font-size: 1.2rem; }

.hive { grid-area: hive; position: relative; min-width: 0; margin: 0; padding: 0; border: 0; }
.hive legend { float: inline-start; width: 100%; padding: 0 0 0.6rem; font-weight: 700; text-align: center; }
.hive::before, .hive::after { content: ""; display: block; clear: both; background: url("../images/roof.svg") center / 100% 100%; aspect-ratio: 600 / 96; margin-inline: -0.5rem; }
.hive::after { background-image: url("../images/stand.svg"); aspect-ratio: 600 / 92; margin-block-end: 1.75rem; }

/* one box of the hive: painted wood, with a dark slot to lift it by */
.plan {
  position: relative; display: grid; grid-template-columns: 1fr auto; gap: 0 1rem; align-content: center;
  min-height: 8rem; padding-block: 0.9rem 1.6rem; padding-inline: 1.25rem 4.25rem;
  border: 4px solid #8a6a40; background: #fff3c4; cursor: pointer;
}
.plan:last-of-type { background: #cfe0ef; }
.plan--featured { background: #fff; }
.plan::before { content: ""; position: absolute; inset-block-end: 0.45rem; inset-inline-start: calc(50% - 2.25rem); width: 4.5rem; height: 0.65rem; border-radius: 1rem; background: var(--ink); }
.name { font-size: 1.35rem; font-weight: 800; }
.price { grid-area: 1 / 2 / span 2; align-self: center; font-size: 1.35rem; font-weight: 800; text-align: end; white-space: nowrap; }
.price small { display: block; font-size: 0.85rem; font-weight: 600; }
.desc { color: var(--muted); }
.badge { display: inline-block; margin-inline-start: 0.3rem; padding: 0.1rem 0.6rem; background: var(--green); color: #fff; font-size: 0.85rem; font-weight: 700; vertical-align: 0.2em; }

/* what the choice brings: the same :has() trick, on the whole form */
.order { grid-area: order; align-self: start; display: flex; align-items: center; gap: 1.25rem; margin-block-end: 11rem; padding: 1.1rem 1.35rem; background: var(--cream); border: 3px solid var(--ink); }
.jar { flex: none; width: 6rem; height: auto; }
.honey { transition: translate 0.45s ease-out; translate: 0 68px; }
.meadow:has([value="half"]:checked) .honey { translate: 0 38px; }
.meadow:has([value="full"]:checked) .honey { translate: 0 2px; }
.gets { display: none; font-size: 1.3rem; font-weight: 800; }
.meadow:has([value="frame"]:checked) .gets--frame,
.meadow:has([value="half"]:checked) .gets--half,
.meadow:has([value="full"]:checked) .gets--full { display: block; }
.order h2 { font-size: 1rem; font-weight: 600; }
.when { color: var(--muted); }
.go { display: inline-block; margin-block-start: 0.75rem; padding: 0.65rem 1.4rem; border: 0; background: var(--green); color: #fff; font: inherit; font-weight: 800; text-decoration: none; cursor: pointer; }
.go:hover { background: #12331d; }
.meadow--thanks { grid-template: "intro" 1fr / 1fr; min-height: 100vh; }

.harvest, .how, .ask { max-width: 76rem; margin-inline: auto; padding: clamp(2.5rem, 6vw, 4.5rem) clamp(1rem, 4vw, 2rem) 0; }
.harvest > p { margin-block: 0.5rem 1.75rem; color: var(--muted); }
.combs { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem; }
.comb { display: grid; align-content: center; justify-items: center; width: 19rem; aspect-ratio: 1 / 1.12; padding: 1rem 2.6rem; text-align: center; clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
.comb h3 { font-size: 1.8rem; line-height: 1.3; }
.comb h3 + p { margin-block-end: 0.35rem; font-weight: 800; }
.comb--citrus { background: #ffe08a; }
.comb--clover { background: var(--honey); }
.comb--sidr { background: #a85410; color: #fff; }

.how ol { display: grid; gap: 0; margin-block-start: 1.25rem; border-block-start: 3px solid var(--ink); }
.how li { display: grid; grid-template-columns: minmax(0, 13rem) 1fr; gap: 0 1.5rem; padding-block: 0.9rem; border-block-end: 1px solid #cdb98a; font-size: 1.1rem; }
.ask { padding-block-end: clamp(2.5rem, 6vw, 4.5rem); }
.ask dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr)); gap: 1.25rem 2.5rem; margin-block-start: 1.25rem; }
.ask dt { font-size: 1.15rem; font-weight: 800; }
.ask dl { grid-template-rows: auto auto; grid-auto-flow: column; }
.foot { padding: 1.5rem 1rem; background: var(--green); color: #fff; text-align: center; }

@media (max-width: 56rem) {
  .meadow { grid-template: "intro" auto "hive" auto "order" auto / minmax(0, 1fr); padding-block-end: 9.5rem; }
  .meadow--thanks { grid-template: "intro" 1fr / 1fr; }
  .intro { padding-block-start: 1rem; }
  .bees { inset-block: auto -1.5rem; inset-inline-end: 0; width: 9rem; }
  .hive, .order { width: 100%; max-width: 34rem; margin-inline: auto; }
  .hive::after { margin-block-end: 0; }
  .order { margin-block-end: 0; }
  .ask dl { display: block; }
  .ask dd { margin-block-end: 1.1rem; }
}
@media (max-width: 30rem) {
  .top nav { gap: 1rem; font-size: 0.95rem; }
  .bees { display: none; }
  .plan { padding-inline: 1rem 3.4rem; }
  .plan .price { grid-area: auto; text-align: start; }
  .plan .price small { display: inline; }
  .plan { grid-template-columns: 1fr; }
  .how li { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } .honey { transition: none; } }
~~~

~~~svg images/roof.svg
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="96" viewBox="0 0 600 96">
<path d="M36 44L70 14H530L564 44z" fill="#c9d3d2"/><path d="M70 14H530L540 23H60z" fill="#e6eceb"/><rect x="18" y="44" width="564" height="42" rx="4" fill="#9fb0ae"/><rect x="18" y="44" width="564" height="12" rx="4" fill="#b7c5c3"/><path d="M18 86H582V94H18z" fill="#6d5130"/><path d="M262 14L268 2H332L338 14z" fill="#8a6a40"/><path d="M262 14L268 2H296V14z" fill="#a37f4f"/>
</svg>
~~~

~~~svg images/stand.svg
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="92" viewBox="0 0 600 92">
<path d="M0 0H600V16H0z" fill="#8a6a40"/><path d="M0 0H600V6H0z" fill="#a37f4f"/><rect x="210" y="16" width="180" height="12" fill="#2b2114"/><path d="M196 28H404L420 40H180z" fill="#a37f4f"/><path d="M60 16H96L84 92H52zM504 16H540L548 92H516z" fill="#6d5130"/><path d="M60 16H72L62 92H52zM504 16H516L526 92H516z" fill="#8a6a40"/>
</svg>
~~~

~~~svg images/clover.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="150" viewBox="0 0 1200 150">
<defs><g id="l"><path d="M0 0C-9 -7 -9 -20 0 -17C9 -20 9 -7 0 0z" transform="rotate(-62)"/><path d="M0 0C-9 -7 -9 -20 0 -17C9 -20 9 -7 0 0z" transform="rotate(0)"/><path d="M0 0C-9 -7 -9 -20 0 -17C9 -20 9 -7 0 0z" transform="rotate(62)"/></g><g id="w"><g fill="#fff8ea"><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(-92)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(-69)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(-46)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(-23)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(0)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(23)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(46)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(69)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(92)"/><circle cy="-3" r="7"/></g><circle cy="-2" r="4" fill="#f3e2b8"/></g><g id="p"><g fill="#f3b3c4"><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(-92)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(-69)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(-46)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(-23)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(0)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(23)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(46)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(69)"/><ellipse cy="-9" rx="3.5" ry="8.5" transform="rotate(92)"/><circle cy="-3" r="7"/></g><circle cy="-2" r="4" fill="#e58ba3"/></g></defs>
<path d="M0 96Q150 84 300 95T600 94T900 95T1200 96V150H0z" fill="#3f7d3b"/><path d="M0 150l0 -36l8 36M15 150l2 -49l6 49M30 150l1 -60l7 60M45 150l2 -66l6 66M60 150l-4 -47l12 47M75 150l-6 -77l14 77M90 150l-2 -74l10 74M105 150l-1 -62l9 62M120 150l2 -59l6 59M135 150l-1 -78l9 78M150 150l5 -76l3 76M165 150l-3 -48l11 48M180 150l-8 -55l16 55M195 150l-7 -67l15 67M210 150l2 -74l6 74M225 150l7 -40l1 40M240 150l2 -70l6 70M255 150l5 -56l3 56M270 150l7 -38l1 38M285 150l-5 -64l13 64M300 150l-3 -78l11 78M315 150l-7 -43l15 43M330 150l0 -78l8 78M345 150l4 -59l4 59M360 150l-7 -46l15 46M375 150l8 -57l0 57M390 150l1 -58l7 58M405 150l-5 -78l13 78M420 150l4 -72l4 72M435 150l-1 -81l9 81M450 150l2 -55l6 55M465 150l5 -72l3 72M480 150l6 -40l2 40M495 150l-1 -78l9 78M510 150l6 -36l2 36M525 150l8 -73l0 73M540 150l7 -62l1 62M555 150l-6 -44l14 44M570 150l-8 -41l16 41M585 150l4 -68l4 68M600 150l-3 -73l11 73M615 150l-8 -70l16 70M630 150l5 -78l3 78M645 150l-4 -48l12 48M660 150l2 -64l6 64M675 150l2 -59l6 59M690 150l7 -37l1 37M705 150l5 -47l3 47M720 150l-2 -59l10 59M735 150l3 -77l5 77M750 150l2 -65l6 65M765 150l-7 -74l15 74M780 150l-3 -64l11 64M795 150l1 -52l7 52M810 150l6 -50l2 50M825 150l-6 -61l14 61M840 150l-8 -76l16 76M855 150l0 -75l8 75M870 150l4 -40l4 40M885 150l-5 -72l13 72M900 150l-2 -44l10 44M915 150l6 -43l2 43M930 150l0 -49l8 49M945 150l8 -53l0 53M960 150l1 -51l7 51M975 150l-8 -72l16 72M990 150l-2 -40l10 40M1005 150l-8 -39l16 39M1020 150l-4 -51l12 51M1035 150l-5 -51l13 51M1050 150l4 -38l4 38M1065 150l-4 -71l12 71M1080 150l4 -64l4 64M1095 150l-6 -50l14 50M1110 150l5 -46l3 46M1125 150l6 -44l2 44M1140 150l2 -40l6 40M1155 150l-4 -77l12 77M1170 150l0 -41l8 41M1185 150l-2 -48l10 48" fill="#2f6a35"/><path d="M27 46V150" stroke="#2f6a35" stroke-width="3"/><use href="#p" transform="translate(27 46)scale(1.02)"/><path d="M107 61V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(107 61)scale(1.31)"/><path d="M210 64V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(210 64)scale(1.33)"/><path d="M288 55V150" stroke="#2f6a35" stroke-width="3"/><use href="#p" transform="translate(288 55)scale(1.00)"/><path d="M346 56V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(346 56)scale(1.05)"/><path d="M446 76V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(446 76)scale(1.19)"/><path d="M503 73V150" stroke="#2f6a35" stroke-width="3"/><use href="#p" transform="translate(503 73)scale(1.06)"/><path d="M591 75V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(591 75)scale(1.12)"/><path d="M665 72V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(665 72)scale(1.14)"/><path d="M764 77V150" stroke="#2f6a35" stroke-width="3"/><use href="#p" transform="translate(764 77)scale(1.30)"/><path d="M852 46V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(852 46)scale(1.11)"/><path d="M918 49V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(918 49)scale(1.07)"/><path d="M987 63V150" stroke="#2f6a35" stroke-width="3"/><use href="#p" transform="translate(987 63)scale(1.33)"/><path d="M1089 63V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(1089 63)scale(1.32)"/><path d="M1169 47V150" stroke="#2f6a35" stroke-width="3"/><use href="#w" transform="translate(1169 47)scale(1.25)"/><g fill="#5c9c4a"><use href="#l" transform="translate(40 110)scale(1.0)"/><use href="#l" transform="translate(96 103)scale(1.4)"/><use href="#l" transform="translate(141 94)scale(1.4)"/><use href="#l" transform="translate(199 105)scale(0.9)"/><use href="#l" transform="translate(245 114)scale(1.4)"/><use href="#l" transform="translate(300 110)scale(1.1)"/><use href="#l" transform="translate(369 107)scale(1.2)"/><use href="#l" transform="translate(411 102)scale(1.3)"/><use href="#l" transform="translate(477 107)scale(1.3)"/><use href="#l" transform="translate(530 99)scale(1.0)"/><use href="#l" transform="translate(579 101)scale(1.1)"/><use href="#l" transform="translate(631 114)scale(1.1)"/><use href="#l" transform="translate(689 108)scale(1.4)"/><use href="#l" transform="translate(735 109)scale(1.3)"/><use href="#l" transform="translate(798 116)scale(1.2)"/><use href="#l" transform="translate(848 110)scale(1.4)"/><use href="#l" transform="translate(908 94)scale(1.3)"/><use href="#l" transform="translate(957 114)scale(1.2)"/><use href="#l" transform="translate(1012 102)scale(1.2)"/><use href="#l" transform="translate(1059 113)scale(1.1)"/><use href="#l" transform="translate(1115 98)scale(1.5)"/><use href="#l" transform="translate(1164 117)scale(1.4)"/></g>
</svg>
~~~

~~~svg images/bees.svg
<svg xmlns="http://www.w3.org/2000/svg" width="330" height="150" viewBox="0 0 330 150">
<path d="M326 116C250 150 170 140 176 96S250 60 236 100S130 128 84 66" fill="none" stroke="#2b2114" stroke-width="2.6" stroke-dasharray="2 10" stroke-linecap="round"/><g transform="translate(12 14) rotate(8)"><g stroke="#2b2114" stroke-width="2.4" stroke-linejoin="round"><path d="M34 24C26 6 40 -2 46 6S44 20 40 25z" fill="#eef7f8"/><path d="M44 24C44 6 60 2 62 11S54 22 47 26z" fill="#eef7f8"/><path d="M16 34C16 24 30 20 44 22S68 30 70 37S58 50 42 50S16 46 16 34z" fill="#f2a516"/><path d="M32 22.500Q27 36 33 49.400L42 50Q36 36 41 21.800z" fill="#2b2114"/><path d="M50 23Q46 36 51 49.400L59 47.500Q55 36 58 25.300z" fill="#2b2114"/><path d="M70 37l7 1.500l-7 2z" fill="#2b2114"/></g><circle cx="22" cy="32" r="2.600" fill="#2b2114"/><path d="M18 26q-6 -8 -12 -6M23 24q-3 -9 -9 -11" fill="none" stroke="#2b2114" stroke-width="2.200" stroke-linecap="round"/></g><g transform="translate(226 8) scale(.6) rotate(-12)"><g stroke="#2b2114" stroke-width="2.4" stroke-linejoin="round"><path d="M34 24C26 6 40 -2 46 6S44 20 40 25z" fill="#eef7f8"/><path d="M44 24C44 6 60 2 62 11S54 22 47 26z" fill="#eef7f8"/><path d="M16 34C16 24 30 20 44 22S68 30 70 37S58 50 42 50S16 46 16 34z" fill="#f2a516"/><path d="M32 22.500Q27 36 33 49.400L42 50Q36 36 41 21.800z" fill="#2b2114"/><path d="M50 23Q46 36 51 49.400L59 47.500Q55 36 58 25.300z" fill="#2b2114"/><path d="M70 37l7 1.500l-7 2z" fill="#2b2114"/></g><circle cx="22" cy="32" r="2.600" fill="#2b2114"/><path d="M18 26q-6 -8 -12 -6M23 24q-3 -9 -9 -11" fill="none" stroke="#2b2114" stroke-width="2.200" stroke-linecap="round"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<path d="M24 2L43 13V35L24 46L5 35V13z" fill="#1d4a2c"/><path d="M24 10L36 17V31L24 38L12 31V17z" fill="#f2a516"/><path d="M13 21H35M12 27H36M17 33.500H31" stroke="#1d4a2c" stroke-width="3.600"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[plan-picker.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd plan-picker
ni css/plans.css
code .
~~~

~~~bash
cd plan-picker
touch css/plans.css
code .
~~~

**٣. افتح [[index.html]] قبل ما تكتب حاجة.** اختار دور غير اللي مختار: البرطمان بيتملي والكلام جنبه بيتغيّر. ده [[:has()]] شغال في [[page.css]] على الفورم كله، وانت هتستعمل نفس الفكرة على الدور الواحد.

**٤. اكتب بالترتيب ده:** اخفي الـ radio، وبعدها الدايرة الفاضية، وبعدها المختار، وبعدها حلقة الـ focus، وآخر حاجة الحد اللي بيلف. بعد كل خطوة امشي بالأسهم.

**٥. اختبر إن الكيبورد لسه شغال:** Tab لحد الخلية وبعدها الأسهم. لو الـ Tab عدّى الخلية وراح للزرار، يبقى أخفيت الـ radio غلط.`,
          done: R`الأسهم بتنقل الاختيار بين الأدوار، والمختار باين بحاجة غير اللون (علامة)، والحلقة بتظهر بالكيبورد بس، ومع reduce الحد واقف بس لسه باين (بفضل [[var(--angle, 0deg)]])، ومفيش ولا سطر JavaScript.`,
          sol: R`~~~css css/plans.css
/* the radio stays in the page for the keyboard and screen readers; only its look is hidden */
.plan input { position: absolute; opacity: 0; width: 1px; height: 1px; }

/* the empty circle on every box */
.plan::after { content: ""; position: absolute; inset-block-start: calc(50% - 1rem); inset-inline-end: 1.1rem; width: 2rem; height: 2rem; border: 3px solid #6d5130; border-radius: 50%; background: #fff; }

/* the chosen box: a thick dark border AND a check mark (not color alone) */
.plan:has(input:checked) { border-color: #1d4a2c; box-shadow: 0 0 0 4px #1d4a2c; z-index: 1; }
/* "✓" / "": the mark is for the eyes; the text after / is what a screen reader gets (nothing: "checked" already says it) */
.plan:has(input:checked)::after { content: "✓" / ""; display: grid; place-items: center; border-color: #1d4a2c; background: #1d4a2c; color: #fff; font-weight: 800; }

/* the focus ring: only when the radio got focus from the keyboard */
.plan:has(input:focus-visible) { outline: 4px solid #c2255c; outline-offset: 6px; z-index: 2; }

/* the featured box: honey running round its edge. @property makes --angle a real angle, so it can animate */
@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
.plan--featured {
  border-color: transparent;
  background: linear-gradient(#fff, #fff) padding-box,
              conic-gradient(from var(--angle, 0deg), #a85410, #f2a516, #ffe08a, #f2a516, #a85410) border-box;
  animation: spin 4s linear infinite;
}
.plan--featured:has(input:checked) { border-color: transparent; }
@keyframes spin { to { --angle: 1turn; } }
@media (prefers-reduced-motion: reduce) { .plan--featured { animation: none; } }   /* still there, just still */
~~~

~~~view 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>اتبنّى خلية نحل | خليّة</title>
<meta name="description" content="اختار نصيبك من خلية نحل، وعسلها يوصلك ٣ مرات في السنة.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/plans.css">
</head>
<body>
<a class="skip" href="#plans">روح للباقات</a>
<header class="top">
  <a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">خليّة</a>
  <nav aria-label="الموقع">
    <a href="#harvest">القطفات</a>
    <a href="#how">بعد الاشتراك</a>
    <a href="#ask">أسئلة</a>
  </nav>
</header>

<main>
  <form class="meadow" action="thanks.html">
    <div class="intro">
      <img class="bees" src="images/bees.svg" alt="" width="330" height="150">
      <h1>اتبنّى خلية، وعسلها يوصلك</h1>
      <p>كل دور في الخلية نصيب. اختار نصيبك، والنحّال ياخد باله من الباقي طول السنة.</p>
    </div>

    <fieldset class="hive" id="plans">
      <legend>نصيبك من الخلية</legend>
      <label class="plan">
        <input type="radio" name="plan" value="frame" checked>
        <span class="name">برواز واحد</span>
        <span class="desc">نص كيلو من كل قطفة.</span>
        <span class="price">٤٨٠ ج <small>في السنة</small></span>
      </label>
      <label class="plan plan--featured">
        <input type="radio" name="plan" value="half">
        <span class="name">نص خلية <span class="badge">الأكتر طلبًا</span></span>
        <span class="desc">كيلو من كل قطفة، واسمك مكتوب عليها.</span>
        <span class="price">٩٠٠ ج <small>في السنة</small></span>
      </label>
      <label class="plan">
        <input type="radio" name="plan" value="full">
        <span class="name">خلية كاملة</span>
        <span class="desc">٢ كيلو من كل قطفة، ويوم في المنحل.</span>
        <span class="price">١٬٦٥٠ ج <small>في السنة</small></span>
      </label>
    </fieldset>

    <div class="order">
      <svg class="jar" viewBox="0 0 120 150" width="120" height="150" aria-hidden="true">
        <defs><clipPath id="glass"><path d="M20 38C10 46 10 54 10 62V128C10 138 16 144 26 144H94C104 144 110 138 110 128V62C110 54 110 46 100 38z"/></clipPath></defs>
        <path d="M20 38C10 46 10 54 10 62V128C10 138 16 144 26 144H94C104 144 110 138 110 128V62C110 54 110 46 100 38z" fill="#fffdf4"/>
        <g clip-path="url(#glass)"><g class="honey"><path d="M-10 48Q20 40 50 48T130 48V170H-10z" fill="#f2a516"/><path d="M-10 48Q20 40 50 48T130 48V56Q100 48 70 56T-10 56z" fill="#ffcf5a"/></g></g>
        <path d="M20 38C10 46 10 54 10 62V128C10 138 16 144 26 144H94C104 144 110 138 110 128V62C110 54 110 46 100 38z" fill="none" stroke="#2b2114" stroke-width="4"/>
        <path d="M22 66V118" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/>
        <rect x="16" y="10" width="88" height="26" rx="5" fill="#1d4a2c" stroke="#2b2114" stroke-width="4"/>
      </svg>
      <div>
        <h2>هيوصلك كل قطفة</h2>
        <p class="gets gets--frame">برطمان نص كيلو</p>
        <p class="gets gets--half">برطمانين نص كيلو</p>
        <p class="gets gets--full">٤ برطمانات نص كيلو</p>
        <p class="when">أبريل، ويونيو، ونوفمبر.</p>
        <button type="submit" class="go">كمّل بالنصيب ده</button>
      </div>
    </div>
  </form>

  <section class="harvest" id="harvest" aria-labelledby="harvest-t">
    <h2 id="harvest-t">تلات قطفات، وكل واحدة بلونها</h2>
    <p>لون العسل وطعمه من الزهر اللي النحل زاره، مش من إضافات.</p>
    <ol class="combs">
      <li class="comb comb--citrus"><h3>موالح</h3><p>أبريل</p><p>فاتح وخفيف، وفيه ريحة زهر البرتقان.</p></li>
      <li class="comb comb--clover"><h3>برسيم</h3><p>يونيو</p><p>دهبي وهادي، وبيتبلور بسرعة في الشتا.</p></li>
      <li class="comb comb--sidr"><h3>سدر</h3><p>نوفمبر</p><p>غامق وتقيل، وطعمه بيفضل شوية بعد المعلقة.</p></li>
    </ol>
  </section>

  <section class="how" id="how" aria-labelledby="how-t">
    <h2 id="how-t">بعد ما تشترك</h2>
    <ol>
      <li><b>الأسبوع الأول</b> بتاخد رقم خليتك وصورتها، واسم النحّال المسؤول عنها.</li>
      <li><b>كل شهر</b> رسالة قصيرة: الخلية قوية؟ والملكة بتبيض؟ والزهر اللي حواليها إيه؟</li>
      <li><b>يوم القطفة</b> العسل بيتصفّى ويتعبّى، ويوصلك في أسبوع.</li>
    </ol>
  </section>

  <section class="ask" id="ask" aria-labelledby="ask-t">
    <h2 id="ask-t">أسئلة بتتكرر</h2>
    <dl>
      <dt>لو القطفة طلعت قليلة؟</dt><dd>نصيبك بيكمّل من خلية جنبها في نفس المنحل، وبنقولك.</dd>
      <dt>أقدر أغيّر نصيبي؟</dt><dd>قبل أي قطفة بأسبوعين، والفرق بيتحسب على الباقي من السنة.</dd>
      <dt>العسل اتبلور، فسد؟</dt><dd>لأ. حطه في مية دافية وهيرجع سايل.</dd>
    </dl>
  </section>
</main>

<footer class="foot"><p>خليّة، منحل متخيل في مثال. <a href="mailto:hello@khaliyya.example">hello@khaliyya.example</a></p></footer>
</body>
</html>
~~~

~~~view 420 520 thanks.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>النصيب اتحجز | خليّة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
</head>
<body>
<header class="top">
  <a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="40" height="40">خليّة</a>
</header>
<main class="meadow meadow--thanks">
  <div class="intro">
    <h1>نصيبك اتحجز</h1>
    <p>في الموقع الحقيقي هنا بتيجي صفحة الدفع. النحل مستنيك في أبريل.</p>
    <p><a class="go" href="index.html">غيّر النصيب</a></p>
  </div>
</main>
</body>
</html>
~~~

**هتشوف إيه:** خلية بتلات أدوار واقفة في برسيم. الدور المختار حده أخضر تقيل وعليه دايرة خضرا فيها ✓، والباقي دايرته فاضية. والدور الأبيض «نص خلية» حواليه حد بلون العسل بيلف. ولما تغيّر الاختيار، العسل بيعلى في البرطمان.

**الـ radio لسه موجود:** مستخبي بـ [[opacity: 0]] وحجم 1px، مش [[display: none]]. جرّبت الاتنين: مع [[display: none]] الـ Tab عدّى من «أسئلة» لزرار «كمّل» على طول، والخلية كلها اتشالت من الكيبورد. وبالطريقة اللي في الحل، Tab بيدخل المجموعة مرة، والأسهم بتغيّر الاختيار، وقارئ الشاشة بيلاقي مجموعة اسمها «نصيبك من الخلية».

**[[:has()]] بيخلّي الأب يعرف حالة ابنه:** [[.plan:has(input:checked)]] = «الدور اللي جواه radio مختار». قبل [[:has()]] كان لازم JavaScript يحط كلاس على الـ label. وفي [[page.css]] نفس الفكرة على مستوى أعلى: [[.meadow:has([value="half"]:checked) .honey]] بيرفع العسل في برطمان **برّه** الخلية خالص.

**مش باللون بس (WCAG 1.4.1):** المختار عليه ✓ كمان. والـ ✓ مكتوبة [[content: "✓" / ""]]: اللي بعد [[/]] هو النص البديل لقارئ الشاشة، وهنا فاضي لأن «checked» بيتقري أصلًا. لو كتبتها [[content: "✓"]] بس، اسم الـ radio بيبقى «برواز واحد… في السنة ✓»، لأن قارئ الشاشة بيقرا محتوى الـ pseudo-element.

**الحلقة بالكيبورد بس:** [[.plan:has(input:focus-visible)]]. الماوس مبيطلّعهاش. ولونها أحمر توتي عشان متتلخبطش مع الأخضر بتاع «مختار»: دول معلومتين مختلفتين.

**[[z-index]] على المختار:** الأدوار لازقة في بعض، فالـ [[box-shadow]] والـ outline كانوا هيستخبوا تحت الدور اللي بعده.

**الحد اللي بيلف:** [[@property --angle]] بيسجّل [[--angle]] على إنها زاوية ([[<angle>]]). من غيره المتغير نص بالنسبة للمتصفح، فبينط من قيمة للتانية بدل ما يتحرك. والحد نفسه خلفيتين: أبيض على الـ padding، و [[conic-gradient]] على الـ border، والـ border شفاف فالـ gradient باين منه. عشان كده الدور المميز وهو مختار حده بيفضل شفاف، والأخضر بييجي من الـ [[box-shadow]] حواليه.

**مع reduce:** [[animation: none]]، فـ [[--angle]] بيفضل على 0deg، والحد لسه ملوّن بس واقف.

**اللي حصل بالماوس والكيبورد (Chrome 159):**

| الحركة | المختار | الحلقة |
|---|---|---|
| أول ما الصفحة تفتح | برواز واحد | مفيش |
| ضغطة ماوس على «نص خلية» | نص خلية | مفيش |
| سهم ↓ | خلية كاملة | ظاهرة على «خلية كاملة» |
| سهم ↓ تاني | برواز واحد (لف ورجع للأول) | ظاهرة |
| سهم ← في صفحة عربي | اللي بعده: نص خلية | ظاهرة |
| Enter | بيبعت [[thanks.html?plan=half]] |  |

~~~text أرقام الحد
--angle:  313.488deg، وبعد 500ms: 0.585deg (كمّل اللفة وبدأ من الأول)
reduce:   animations = 0، و --angle = 0deg، والـ gradient باين وواقف
scripts:  0
axe:      0
HTML validator: مفيش رسايل
~~~

**الـ CSS validator بيقول «Unrecognized at-rule @property»:** لسه ميعرفهاش. المتصفحات بتدعمها من يوليو ٢٠٢٤ (Chrome 85، و Firefox 128، و Safari 16.4).` },
        { lvl: "صغير",
          dir: "reading-bar",
          t: R`شريط قراية لمقال عربي`,
          site: 1,
          pic: "reading-bar",
          what: R`«مسافر» مجلة (متخيلة)، والمقال عن اللقلق اللي بيقطع عشرة آلاف كيلو. المقال جاهز بالعربي وبالإنجليزي، وواقف خالص. حرّكه في [[css/reading.css]]، من غير JavaScript:
• شريط فوق بيتملي من اليمين للشمال مع الـ scroll، بـ [[animation-timeline: scroll(root block)]] و [[transform: scaleX()]]، جوه [[@supports]]. وفي [[en.html]] بيتملي من الشمال.
• كل قسم في المقال بيظهر وهو داخل الشاشة، بـ [[view()]] و [[animation-range]].
من درس animation-timeline.`,
          tree: R`reading-bar/ | فولدر المقال
  index.html | المقال بالعربي. جاهز
  en.html | نفس المقال بالإنجليزي. جاهز | صفحة لوحدها مش زرار بيبدّل الكلام: كل لغة ليها لينك تتبعت بيه
  css/ | ملفات الشكل، في ملفين
    page.css | شكل المجلة في الاتجاهين. جاهز ومتلمسهوش
    reading.css | الشريط وظهور الأقسام. انت اللي بتعمله | الحركة لوحدها: لو الملف ده وقع، المقال لسه بيتقري كله
  images/ | الرسومات، جاهزة | اللغتين بيستعملوا نفس الصور، فهي برّه أي فولدر لغة
    route.svg | خريطة الرحلة
    thermal.svg | التيار الحراري
    arrow.svg | لقلق السهم
    nest.svg | العش
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه المقال باللغتين، وناقص [[css/reading.css]] بس. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عشرة آلاف كيلو من غير رفّة جناح | مسافر</title>
<meta name="description" content="رحلة اللقلق الأبيض من عشّه في الشمال لآخر أفريقيا، وإزاي بيقطعها من غير ما يتعب.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/reading.css">
</head>
<body>
<div class="progress" aria-hidden="true"></div>
<a class="skip" href="#article">روح للمقال</a>
<header class="mast">
  <a class="mag" href="index.html" aria-label="مسافر، مجلة الطرق الطويلة"><img src="images/logo.svg" alt="" width="44" height="44">مسافر</a>
  <p>العدد ٣١ · طيور</p>
  <a class="lang" href="en.html" lang="en" hreflang="en">English</a>
</header>
<main id="article">
<article>
  <div class="cover">
    <img src="images/route.svg" alt="" width="1600" height="760">
    <div class="cover__words">
      <h1>عشرة آلاف كيلو من غير رفّة جناح</h1>
      <p class="lead">كل خريف اللقلق الأبيض بيسيب عشّه في أوروبا وينزل لحد جنوب أفريقيا. بيشيل حوالي ٣ كيلو ونص، وجناحينه مفرودين مترين، ومعاه سر صغير بيخلّيه يوصل.</p>
      <p class="by">كتابة سارة منير · قراية ٦ دقايق</p>
    </div>
  </div>
  <div class="story">
    <section aria-labelledby="s1">
      <p class="km"><span>الكيلو</span> صفر</p>
      <h2 id="s1">ليه بيسيب البيت</h2>
      <p>مش البرد هو اللي بيطرده. ريش اللقلق يدفّيه في شتا أصعب من شتا أوروبا. المشكلة في الأكل: لما الأرض تتجمد، الضفادع والحشرات والديدان بتختفي، والطائر اللي بياكل نص كيلو في اليوم مش هيستنى الربيع.</p>
      <p>فبيبدأ يتجمع في آخر أغسطس. عيلتين على سطح، وبعدهم عشرين في الغيط، وفي أسبوع بيبقوا سرب من مئات. الصغيرين اللي لسه عندهم أربع شهور بيمشوا مع الكبار أو قبلهم بأيام، وهما عمرهم ما شافوا الطريق.</p>
    </section>
    <section aria-labelledby="s2">
      <p class="km"><span>الكيلو</span> ١٬٥٠٠</p>
      <h2 id="s2">المصعد اللي ببلاش</h2>
      <figure><img src="images/thermal.svg" alt="لقالق بتلف في حلقات فوق أرض سخنة، وكل حلقة أعلى من اللي قبلها" width="880" height="400"><figcaption>التيار الحراري: لف لفوق، وبعدها انزلاق لقدام.</figcaption></figure>
      <p>الشمس بتسخّن الأرض، والأرض بتسخّن الهوا اللي فوقها، والهوا السخن بيطلع. العمود ده اسمه تيار حراري، واللقلق بيدوّر عليه زي ما إحنا بندوّر على الأسانسير.</p>
      <p>بيدخل العمود، ويفرد جناحينه، ويلف. من غير ولا رفّة بيطلع كيلو أو أكتر. وبعدها بيسيب نفسه ينزل بالراحة ناحية الجنوب لحد العمود اللي بعده، ويطلع تاني.</p>
      <p>الطيران بالرفرفة بيستهلك أضعاف الطاقة دي. عشان كده رحلة كاملة بتبقى سلالم: طلوع لفوق، وانزلاق لقدام.</p>
    </section>
    <section aria-labelledby="s3">
      <p class="km"><span>الكيلو</span> ٣٬٠٠٠</p>
      <h2 id="s3">البحر حيطة</h2>
      <p>المية مبتسخنش زي الأرض، فمفيش فوقها أعمدة هوا. البحر المتوسط بالنسبة للقلق مش طريق مختصر، ده حيطة.</p>
      <p>عشان كده السرب بيتقسم نصين. جزء بيلف من الغرب ويعدّي من أضيق مكان بين أوروبا وأفريقيا، وجزء أكبر بيلف من الشرق حوالين البحر كله، ويدخل أفريقيا من سينا. الطريقين أطول بكتير من الخط المستقيم، والاتنين أرخص.</p>
      <p>في أيام معينة من سبتمبر ومن مارس، السما فوق خليج السويس بيبقى فيها آلاف منهم في ساعة واحدة.</p>
    </section>
    <section aria-labelledby="s4">
      <p class="km"><span>الكيلو</span> ٥٬٠٠٠</p>
      <h2 id="s4">السهم اللي حل اللغز</h2>
      <figure><img src="images/arrow.svg" alt="لقلق واقف على قاعدة في متحف، ورمح طويل داخل في رقبته" width="880" height="400"><figcaption>لقلق السهم: رجع من الشتا ومعاه عنوانه.</figcaption></figure>
      <p>زمان محدش كان عارف الطيور بتروح فين في الشتا. فيه اللي كتب إنها بتنام في قاع البحيرات، وفيه اللي قال إنها بتقلب فيران.</p>
      <p>سنة ١٨٢٢ رجع لقلق لقرية في شمال ألمانيا وفي رقبته رمح طوله حوالي ٧٥ سنتي. الرمح كان من وسط أفريقيا. الطائر عاش بيه الرحلة كلها، وكان أول دليل يتمسك باليد.</p>
      <p>اللي عنده الدليل ده النهارده متحف جامعة. ومن بعده اتلقى أكتر من عشرين لقلق بنفس الحكاية، وبقى ليهم اسم: لقالق السهم.</p>
    </section>
    <section aria-labelledby="s5">
      <p class="km"><span>الكيلو</span> ٧٬٥٠٠</p>
      <h2 id="s5">يوم في الطريق</h2>
      <p>مفيش طيران الفجر. السرب بيصحى ويستنى ساعتين أو تلاتة لحد ما الأرض تسخن. أول واحد يلاقي عمود هوا بيطلع، والباقي بيشوفوه ويدخلوا وراه.</p>
      <p>بيمشوا طول النهار، من ٢٠٠ لـ ٢٥٠ كيلو، وقبل الغروب بينزلوا كلهم مع بعض: غيط مروي، أو شط ترعة. الأكل لو فيه، والنوم على رجل واحدة.</p>
      <p>وتاني يوم نفس الحكاية. حوالي شهر على الحال ده لحد ما يوصلوا السافانا.</p>
    </section>
    <section aria-labelledby="s6">
      <p class="km"><span>الكيلو</span> ١٠٬٠٠٠</p>
      <h2 id="s6">والرجوع أطول</h2>
      <figure><img src="images/nest.svg" alt="زوج لقالق على عش كبير فوق عمود، وبينهم فرخين" width="880" height="400"><figcaption>العش بيكبر كل سنة، وأصحابه بيرجعوله.</figcaption></figure>
      <p>في فبراير الطريق بيتقلب. الرجوع بياخد وقت أطول من الروحة، والدكر بيوصل الأول عشان يحجز العش. نفس العش بتاع السنة اللي فاتت غالبًا، وبيزوّد عليه عيدان كل سنة، ففيه أعشاش وزنها عدّى نص طن.</p>
      <p>اللقلق ملوش صوت تقريبًا. لما شريكته توصل، بيرمي راسه لورا ويطقطق بمنقاره، صوت زي حد بيخبط خشبتين. القرية كلها بتسمعه، وبيعرفوا إن الربيع وصل.</p>
    </section>
  </div>
</article>
</main>
<footer class="foot">
  <h2>في العدد ٣١ كمان</h2>
  <ul><li>خط الجمال القديم</li><li>سكة حديد بتطلع الجبل</li><li>كابل نايم في قاع البحر</li></ul>
  <p>مسافر مجلة متخيلة في مثال. الأرقام عن اللقلق الأبيض تقريبية.</p>
</footer>
</body>
</html>
~~~

~~~html en.html
<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Six thousand miles without a wingbeat | Musafir</title>
<meta name="description" content="The white stork from its nest in the north to the far end of Africa, and how it gets there without tiring.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/reading.css">
</head>
<body>
<div class="progress" aria-hidden="true"></div>
<a class="skip" href="#article">Skip to the article</a>
<header class="mast">
  <a class="mag" href="en.html" aria-label="Musafir, the magazine of long roads"><img src="images/logo.svg" alt="" width="44" height="44">Musafir</a>
  <p>Issue 31 · Birds</p>
  <a class="lang" href="index.html" lang="ar" hreflang="ar">عربي</a>
</header>
<main id="article">
<article>
  <div class="cover">
    <img src="images/route.svg" alt="" width="1600" height="760">
    <div class="cover__words">
      <h1>Six thousand miles without a wingbeat</h1>
      <p class="lead">Every autumn the white stork leaves its nest in Europe and heads for southern Africa. It weighs about three and a half kilos, its wings open two metres wide, and it has one small secret that gets it there.</p>
      <p class="by">Words by Sara Mounir · 6 minute read</p>
    </div>
  </div>
  <div class="story">
    <section aria-labelledby="s1">
      <p class="km"><span>Kilometre</span> 0</p>
      <h2 id="s1">Why leave home</h2>
      <p>It is not the cold. A stork’s feathers would carry it through a harder winter than Europe’s. The trouble is food: once the ground freezes, the frogs, insects and worms are gone, and a bird that eats half a kilo a day cannot wait for spring.</p>
      <p>So in late August they gather. Two families on a roof, then twenty in a field, and within a week a flock of hundreds. The young ones, four months old, leave with the adults or days before them, on a road they have never seen.</p>
    </section>
    <section aria-labelledby="s2">
      <p class="km"><span>Kilometre</span> 1,500</p>
      <h2 id="s2">The free lift</h2>
      <figure><img src="images/thermal.svg" alt="Storks circling over hot ground, each ring higher than the last" width="880" height="400"><figcaption>A thermal: climb in circles, then glide.</figcaption></figure>
      <p>The sun warms the ground, the ground warms the air above it, and warm air climbs. That column is called a thermal, and a stork looks for one the way we look for a lift.</p>
      <p>It slides in, opens its wings and turns. Without a single beat it rises a kilometre or more. Then it lets go and glides south, slowly losing height, until the next column.</p>
      <p>Flapping would cost many times the energy. So the whole journey is a staircase: up in a circle, forward in a glide.</p>
    </section>
    <section aria-labelledby="s3">
      <p class="km"><span>Kilometre</span> 3,000</p>
      <h2 id="s3">The sea is a wall</h2>
      <p>Water does not warm like land, so there are no columns above it. To a stork the Mediterranean is not a shortcut. It is a wall.</p>
      <p>The flocks split. Some go round by the west and cross where Europe and Africa almost touch. More go round by the east, all the way along the shore, and enter Africa over Sinai. Both roads are far longer than the straight line, and both are cheaper.</p>
      <p>On certain days in September and in March, thousands pass over the Gulf of Suez in a single hour.</p>
    </section>
    <section aria-labelledby="s4">
      <p class="km"><span>Kilometre</span> 5,000</p>
      <h2 id="s4">The spear that solved it</h2>
      <figure><img src="images/arrow.svg" alt="A stork on a museum stand with a long spear through its neck" width="880" height="400"><figcaption>The arrow stork: it came back with its address.</figcaption></figure>
      <p>For a long time nobody knew where the birds went. Some wrote that they slept at the bottom of lakes. Others said they turned into mice.</p>
      <p>In 1822 a stork came back to a village in northern Germany with a spear through its neck, about 75 centimetres long. The spear was from central Africa. The bird had flown the whole way with it, the first proof anyone could hold.</p>
      <p>A university museum keeps it today. More than twenty others have been found since, and they have a name: arrow storks.</p>
    </section>
    <section aria-labelledby="s5">
      <p class="km"><span>Kilometre</span> 7,500</p>
      <h2 id="s5">A day on the road</h2>
      <p>Nobody flies at dawn. The flock wakes and waits two or three hours for the ground to warm. The first to find a column goes up, and the rest see it and follow.</p>
      <p>They travel all day, 200 to 250 kilometres, and come down together before sunset in a wet field or beside a canal. They eat if there is anything, and sleep on one leg.</p>
      <p>The next day is the same. About a month of this brings them to the savanna.</p>
    </section>
    <section aria-labelledby="s6">
      <p class="km"><span>Kilometre</span> 10,000</p>
      <h2 id="s6">The way back is longer</h2>
      <figure><img src="images/nest.svg" alt="A pair of storks on a large nest on a pole, with two chicks" width="880" height="400"><figcaption>The nest grows every year, and its owners return.</figcaption></figure>
      <p>In February the road turns round. Coming home takes longer than going, and the male arrives first to hold the nest. It is usually last year’s nest, with new sticks added every season; some weigh more than half a ton.</p>
      <p>A stork has almost no voice. When its partner lands, it throws back its head and clatters its bill, like two pieces of wood. The whole village hears it and knows that spring is here.</p>
    </section>
  </div>
</article>
</main>
<footer class="foot">
  <h2>Also in issue 31</h2>
  <ul><li>The old camel line</li><li>A railway that climbs a mountain</li><li>A cable asleep on the sea floor</li></ul>
  <p>Musafir is a made-up magazine in an example. Figures for the white stork are rounded.</p>
</footer>
</body>
</html>
~~~

~~~css css/page.css
/* ready, leave it as it is: the magazine page, in both directions. The movement is in reading.css */
:root { --ink: #201a1a; --red: #c22f16; --paper: #fffaf1; --sand: #f3cfa6; --quiet: #63524a; }
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.95; color: var(--ink); background: var(--paper); }
h1, h2, p, figure, ul { margin: 0; padding: 0; }
img { display: block; max-width: 100%; height: auto; }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
.skip { position: absolute; inset-block-start: 1rem; inset-inline-start: 1rem; z-index: 5; padding: 0.4rem 1rem; background: var(--ink); color: #fff; translate: 0 -6rem; }
.skip:focus { translate: 0; }

.mast { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 1rem; padding: 0.9rem clamp(1rem, 4vw, 2.5rem) 0.7rem; }
.mag { display: inline-flex; align-items: center; gap: 0.7rem; justify-self: start; font-size: 1.7rem; font-weight: 800; line-height: 1.2; text-decoration: none; }
.lang { justify-self: end; padding: 0.2rem 0.9rem; border: 2px solid var(--ink); font-weight: 700; text-decoration: none; }
.lang:hover { background: var(--ink); color: var(--paper); }

/* the cover: the map keeps the sand on the side where the words start */
.cover { position: relative; background: var(--sand); overflow: hidden; }
.cover img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: left center; }
:dir(ltr) > .cover img { scale: -1 1; }
.cover__words { position: relative; display: grid; align-content: center; width: min(33rem, 46%); min-height: min(41rem, 86vh); margin-inline-start: max(clamp(1rem, 4vw, 2.5rem), 50vw - 38rem); padding-block: 2rem; }
.cover h1 { font-size: clamp(2.3rem, 1.2rem + 3.6vw, 4.2rem); font-weight: 800; line-height: 1.18; text-wrap: balance; }
.lead { margin-block: 1.1rem 1rem; font-size: 1.18rem; line-height: 1.85; }
.by { font-weight: 700; }

/* the story: a narrow column, and the kilometres in the margin beside it */
.story { max-width: 62rem; margin-inline: auto; padding: 1rem clamp(1rem, 4vw, 2.5rem) 4rem; }
.story section { display: grid; grid-template-columns: 13rem minmax(0, 40rem); gap: 0 2.5rem; padding-block: 2.75rem; border-block-start: 2px solid var(--ink); }
.story section:first-child { border: 0; }
.story section > * { grid-column: 2; }
.story h2 { margin-block-end: 0.6rem; font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2.1rem); line-height: 1.35; }
.story section > p:not(.km) { margin-block-end: 1.1rem; font-size: 1.13rem; }
.story .km { grid-column: 1; grid-row: 1 / span 3; color: var(--red); font-size: 2.7rem; font-weight: 800; line-height: 1.15; }
.km span { display: block; color: var(--quiet); font-size: 1rem; font-weight: 600; line-height: 1.6; }
figure { margin-block: 0.4rem 1.4rem; }
figcaption { padding-block-start: 0.4rem; color: var(--quiet); font-size: 0.95rem; }

.foot { padding: 2.5rem max(clamp(1rem, 4vw, 2.5rem), 50vw - 31rem); background: var(--ink); color: #fff; }
.foot h2 { font-size: 1.3rem; }
.foot ul { display: flex; flex-wrap: wrap; gap: 0.25rem 2.5rem; margin-block: 0.5rem 1.5rem; list-style: none; color: var(--sand); font-size: 1.1rem; font-weight: 700; }

@media (max-width: 60rem) {
  .cover img { position: static; height: auto; aspect-ratio: 16 / 10; }
  .cover__words { width: auto; min-height: 0; margin: 0; padding: 1.5rem clamp(1rem, 4vw, 2.5rem) 2.25rem; }
  .story section { grid-template-columns: minmax(0, 40rem); justify-content: center; }
  .story section > *, .story .km { grid-area: auto; }
  .story .km { display: flex; align-items: baseline; gap: 0.5rem; font-size: 1.6rem; }
}
@media (max-width: 30rem) { .mast p { display: none; } .mast { grid-template-columns: 1fr auto; } }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
~~~

~~~svg images/route.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="760" viewBox="0 0 1600 760">
<defs><g id="s"><path d="M4 -6C24 -20 60 -26 96 -16L104 -9L98 -6L103 0L95 1L97 8L87 6L87 13L76 9L73 16L62 11C44 13 22 12 5 14z" fill="#201a1a"/><path d="M4 -6C24 -20 60 -26 92 -17C70 -13 40 -5 5 5z" fill="#fff"/><g transform="scale(-1 1)"><path d="M4 -6C24 -20 60 -26 96 -16L104 -9L98 -6L103 0L95 1L97 8L87 6L87 13L76 9L73 16L62 11C44 13 22 12 5 14z" fill="#201a1a"/><path d="M4 -6C24 -20 60 -26 92 -17C70 -13 40 -5 5 5z" fill="#fff"/></g><path d="M-3 26L-2.5 52M3 26L2.500 52" stroke="#d63a1f" stroke-width="2.600" stroke-linecap="round"/><path d="M-9 14L0 38L9 14z" fill="#201a1a"/><path d="M-8 -10C-9 6 -8 20 0 28C8 20 9 6 8 -10C6 -26 4 -34 3.500 -46H-3.500C-4 -34 -6 -26 -8 -10z" fill="#fff"/><path d="M-2.600 -52L0 -76L2.600 -52z" fill="#d63a1f"/><circle cy="-49" r="5.500" fill="#fff"/></g><g id="d"><path d="M-104 -9C-60 -28 -20 -20 0 -30C20 -20 60 -28 104 -9C70 14 30 12 9 14L0 50L-9 14C-30 12 -70 14 -104 -9zM-4 -20L0 -76L4 -20z"/></g></defs>
<rect width="1600" height="760" fill="#f3cfa6"/><g transform="translate(-200)"><path d="M960 370q66 -16 132 0M1508 579q36 -13 72 0M1583 368q66 -21 133 0M1657 158q44 -21 89 0M1713 594q72 -17 145 0M1104 357q78 -19 156 0M1730 324q71 -12 142 0M1104 59q51 -10 102 0M1477 99q41 -14 83 0M1163 246q45 -20 91 0M1751 540q61 -17 123 0M1110 514q81 -20 163 0M1094 736q54 -15 108 0M1187 556q47 -20 94 0M1754 661q44 -18 89 0M1487 538q65 -18 130 0M1509 109q45 -11 90 0M1050 401q66 -11 133 0M1551 479q75 -18 151 0M1072 726q75 -19 150 0M1200 468q66 -18 132 0M1369 436q39 -11 79 0M1109 348q71 -13 143 0M1570 121q36 -11 72 0M1160 691q61 -21 122 0M1062 165q65 -20 130 0M1092 557q60 -11 120 0M1653 81q46 -11 92 0M1322 330q69 -19 138 0M1740 465q30 -13 60 0M1516 106q84 -19 169 0M1062 611q35 -20 71 0M1277 78q83 -20 166 0M1757 55q84 -15 169 0M999 317q37 -16 74 0M1323 297q44 -20 89 0M1130 105q66 -21 132 0M1545 503q50 -18 100 0M1386 225q63 -16 127 0M1048 301q39 -15 78 0" fill="none" stroke="#e2b27f" stroke-width="5" stroke-linecap="round"/>
<path d="M200 0H640C610 60 700 96 672 150S560 214 590 268S720 330 690 400S540 452 470 520S500 640 420 690S300 720 290 760H200z" fill="none" stroke="#fff3dc" stroke-width="44"/><path d="M200 0H640C610 60 700 96 672 150S560 214 590 268S720 330 690 400S540 452 470 520S500 640 420 690S300 720 290 760H200z" fill="none" stroke="#8cc3c4" stroke-width="22"/><path d="M200 0H640C610 60 700 96 672 150S560 214 590 268S720 330 690 400S540 452 470 520S500 640 420 690S300 720 290 760H200z" fill="#1f6f84"/><path d="M441 208q12 -8 24 0t24 0M463 564q12 -8 24 0t24 0M279 78q12 -8 24 0t24 0M402 535q12 -8 24 0t24 0M451 201q12 -8 24 0t24 0M307 348q12 -8 24 0t24 0M235 34q12 -8 24 0t24 0M579 77q12 -8 24 0t24 0M338 105q12 -8 24 0t24 0M523 80q12 -8 24 0t24 0M364 37q12 -8 24 0t24 0M243 313q12 -8 24 0t24 0M538 110q12 -8 24 0t24 0M392 429q12 -8 24 0t24 0M333 600q12 -8 24 0t24 0M291 53q12 -8 24 0t24 0M270 50q12 -8 24 0t24 0M260 167q12 -8 24 0t24 0M320 129q12 -8 24 0t24 0" fill="none" stroke="#5da3b0" stroke-width="4" stroke-linecap="round"/>
<path d="M250 210Q300 170 362 196T400 270Q350 320 290 300T250 210z" fill="#f3cfa6" stroke="#8cc3c4" stroke-width="16"/><path d="M290 236q30 -18 56 0M306 268q24 -12 44 0" fill="none" stroke="#e2b27f" stroke-width="5" stroke-linecap="round"/>
<path d="M690 400C760 420 760 500 800 540S840 660 900 760" fill="none" stroke="#6f8f45" stroke-width="54"/><path d="M560 456C660 440 730 480 800 540" fill="none" stroke="#6f8f45" stroke-width="40"/><path d="M690 400C760 420 760 500 800 540S840 660 900 760M560 456C660 440 730 480 800 540" fill="none" stroke="#3f93a0" stroke-width="11"/>
<path d="M764 -10C700 60 800 120 752 190S690 270 770 340S880 420 900 520S960 660 1010 770" fill="none" stroke="#d63a1f" stroke-width="7" stroke-dasharray="1 19" stroke-linecap="round"/>
<use href="#d" transform="translate(668 256) rotate(190) scale(1.0488)" fill="#201a1a" opacity=".2"/><use href="#s" transform="translate(716 196) rotate(190) scale(1.14)"/><use href="#d" transform="translate(508 144) rotate(205) scale(0.6624)" fill="#201a1a" opacity=".2"/><use href="#s" transform="translate(540 104) rotate(205) scale(0.72)"/><use href="#d" transform="translate(782 450) rotate(160) scale(0.8096)" fill="#201a1a" opacity=".2"/><use href="#s" transform="translate(822 400) rotate(160) scale(0.88)"/><use href="#d" transform="translate(599.2 358) rotate(176) scale(0.552)" fill="#201a1a" opacity=".2"/><use href="#s" transform="translate(628 322) rotate(176) scale(0.6)"/><use href="#d" transform="translate(306 460) rotate(200) scale(0.46)" fill="#201a1a" opacity=".2"/><use href="#s" transform="translate(330 430) rotate(200) scale(0.5)"/><use href="#d" transform="translate(850.4 668) rotate(158) scale(0.6624)" fill="#201a1a" opacity=".2"/><use href="#s" transform="translate(884 626) rotate(158) scale(0.72)"/></g>
</svg>
~~~

~~~svg images/thermal.svg
<svg xmlns="http://www.w3.org/2000/svg" width="880" height="400" viewBox="0 0 880 400">
<rect width="880" height="400" fill="#bfe0e2"/><circle cx="742" cy="78" r="38" fill="#fff3dc"/><path d="M0 330Q200 306 440 326T880 318V400H0z" fill="#f3cfa6"/><path d="M60 360q40 -10 80 0M620 350q50 -12 96 0M330 372q36 -8 66 0" stroke="#e2b27f" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M330 326C340 210 350 120 300 0H580C530 120 540 210 550 326z" fill="#ffd9a0" opacity=".55"/>
<ellipse cx="440" cy="292" rx="96" ry="14" fill="none" stroke="#d63a1f" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/><ellipse cx="440" cy="226" rx="104" ry="18" fill="none" stroke="#d63a1f" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/><ellipse cx="440" cy="152" rx="112" ry="21" fill="none" stroke="#d63a1f" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/><ellipse cx="440" cy="72" rx="122" ry="24" fill="none" stroke="#d63a1f" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/>
<g transform="translate(346 288) scale(0.6 0.62)"><path d="M-46 -6Q-24 -26 0 -4Q26 -30 56 -14Q30 -10 6 8Q-20 -6 -46 -6z" fill="#201a1a"/><path d="M-20 -13Q-10 -14 0 -4Q12 -18 26 -22Q18 -8 6 8z" fill="#fff"/><path d="M-26 6Q0 -4 24 4L34 2L50 5L34 7Q14 16 -26 6z" fill="#fff"/><path d="M34 2L52 5L34 7z" fill="#d63a1f"/><path d="M-26 6L-44 11" stroke="#d63a1f" stroke-width="2.400"/></g><g transform="translate(520 230) scale(-0.7 0.72)"><path d="M-46 -6Q-24 -26 0 -4Q26 -30 56 -14Q30 -10 6 8Q-20 -6 -46 -6z" fill="#201a1a"/><path d="M-20 -13Q-10 -14 0 -4Q12 -18 26 -22Q18 -8 6 8z" fill="#fff"/><path d="M-26 6Q0 -4 24 4L34 2L50 5L34 7Q14 16 -26 6z" fill="#fff"/><path d="M34 2L52 5L34 7z" fill="#d63a1f"/><path d="M-26 6L-44 11" stroke="#d63a1f" stroke-width="2.400"/></g><g transform="translate(342 146) scale(0.8 0.85)"><path d="M-46 -6Q-24 -26 0 -4Q26 -30 56 -14Q30 -10 6 8Q-20 -6 -46 -6z" fill="#201a1a"/><path d="M-20 -13Q-10 -14 0 -4Q12 -18 26 -22Q18 -8 6 8z" fill="#fff"/><path d="M-26 6Q0 -4 24 4L34 2L50 5L34 7Q14 16 -26 6z" fill="#fff"/><path d="M34 2L52 5L34 7z" fill="#d63a1f"/><path d="M-26 6L-44 11" stroke="#d63a1f" stroke-width="2.400"/></g><g transform="translate(556 78) scale(-1 1)"><path d="M-46 -6Q-24 -26 0 -4Q26 -30 56 -14Q30 -10 6 8Q-20 -6 -46 -6z" fill="#201a1a"/><path d="M-20 -13Q-10 -14 0 -4Q12 -18 26 -22Q18 -8 6 8z" fill="#fff"/><path d="M-26 6Q0 -4 24 4L34 2L50 5L34 7Q14 16 -26 6z" fill="#fff"/><path d="M34 2L52 5L34 7z" fill="#d63a1f"/><path d="M-26 6L-44 11" stroke="#d63a1f" stroke-width="2.400"/></g><g transform="translate(440 46) scale(0.8 0.8)"><path d="M-46 -6Q-24 -26 0 -4Q26 -30 56 -14Q30 -10 6 8Q-20 -6 -46 -6z" fill="#201a1a"/><path d="M-20 -13Q-10 -14 0 -4Q12 -18 26 -22Q18 -8 6 8z" fill="#fff"/><path d="M-26 6Q0 -4 24 4L34 2L50 5L34 7Q14 16 -26 6z" fill="#fff"/><path d="M34 2L52 5L34 7z" fill="#d63a1f"/><path d="M-26 6L-44 11" stroke="#d63a1f" stroke-width="2.400"/></g><g transform="translate(660 150) scale(0.9 0.9)"><path d="M-46 -6Q-24 -26 0 -4Q26 -30 56 -14Q30 -10 6 8Q-20 -6 -46 -6z" fill="#201a1a"/><path d="M-20 -13Q-10 -14 0 -4Q12 -18 26 -22Q18 -8 6 8z" fill="#fff"/><path d="M-26 6Q0 -4 24 4L34 2L50 5L34 7Q14 16 -26 6z" fill="#fff"/><path d="M34 2L52 5L34 7z" fill="#d63a1f"/><path d="M-26 6L-44 11" stroke="#d63a1f" stroke-width="2.400"/></g><g transform="translate(770 196) scale(0.8 0.75)"><path d="M-46 -6Q-24 -26 0 -4Q26 -30 56 -14Q30 -10 6 8Q-20 -6 -46 -6z" fill="#201a1a"/><path d="M-20 -13Q-10 -14 0 -4Q12 -18 26 -22Q18 -8 6 8z" fill="#fff"/><path d="M-26 6Q0 -4 24 4L34 2L50 5L34 7Q14 16 -26 6z" fill="#fff"/><path d="M34 2L52 5L34 7z" fill="#d63a1f"/><path d="M-26 6L-44 11" stroke="#d63a1f" stroke-width="2.400"/></g><g transform="translate(150 120) scale(0.6 0.6)"><path d="M-46 -6Q-24 -26 0 -4Q26 -30 56 -14Q30 -10 6 8Q-20 -6 -46 -6z" fill="#201a1a"/><path d="M-20 -13Q-10 -14 0 -4Q12 -18 26 -22Q18 -8 6 8z" fill="#fff"/><path d="M-26 6Q0 -4 24 4L34 2L50 5L34 7Q14 16 -26 6z" fill="#fff"/><path d="M34 2L52 5L34 7z" fill="#d63a1f"/><path d="M-26 6L-44 11" stroke="#d63a1f" stroke-width="2.400"/></g>
</svg>
~~~

~~~svg images/arrow.svg
<svg xmlns="http://www.w3.org/2000/svg" width="880" height="400" viewBox="0 0 880 400">
<rect width="880" height="400" fill="#33262a"/><path d="M0 344H880V400H0z" fill="#5a4038"/><path d="M280 344H600V362H280z" fill="#8a6148"/><path d="M300 362H580V372H300z" fill="#6d4a37"/>
<g stroke-linecap="round" stroke-linejoin="round"><path d="M424 246L416 340M462 246L468 340M416 340L396 344M416 340L430 344M468 340L450 344M468 340L486 344" stroke="#d63a1f" stroke-width="7" fill="none"/>
<path d="M340 206C360 160 440 148 492 176C520 150 512 110 520 84C526 62 556 62 562 82C566 110 552 190 520 226C480 262 400 262 366 246L300 262z" fill="#fff"/><path d="M340 206C376 186 430 196 470 226C430 254 390 258 366 246L286 272C300 246 318 222 340 206z" fill="#201a1a"/><path d="M556 78L660 98L558 96z" fill="#d63a1f"/><circle cx="544" cy="82" r="4.500" fill="#201a1a"/>
<path d="M470 40L604 196" stroke="#c59a62" stroke-width="7"/><path d="M596 178L630 226L588 204z" fill="#c9d3d2"/><path d="M462 30l22 6l-14 14z" fill="#c59a62"/></g>
<g fill="none" stroke="#7d5b4e" stroke-width="4"><rect x="70" y="60" width="150" height="190" rx="4"/><rect x="680" y="60" width="130" height="190" rx="4"/></g><path d="M92 226q50 -130 106 -20M110 214q30 -80 70 -4" stroke="#7d5b4e" stroke-width="4" fill="none"/><path d="M745 90V226M745 130q-26 -6 -34 -28M745 130q26 -6 34 -28M745 176q-30 -6 -40 -30M745 176q30 -6 40 -30" stroke="#7d5b4e" stroke-width="4" fill="none"/>
</svg>
~~~

~~~svg images/nest.svg
<svg xmlns="http://www.w3.org/2000/svg" width="880" height="400" viewBox="0 0 880 400">
<rect width="880" height="400" fill="#f7b49a"/><circle cx="196" cy="150" r="74" fill="#ffe3b8"/><path d="M0 356Q220 336 440 352T880 346V400H0z" fill="#6f8f45"/><path d="M560 356V262L640 216L720 262V356z" fill="#fff3dc"/><path d="M544 270L640 210L736 270L724 280L640 228L556 280z" fill="#d63a1f"/><rect x="622" y="296" width="36" height="58" fill="#1f6f84"/><path d="M412 400V290H436V400z" fill="#6d4a37"/><g transform="translate(352 0) scale(1 1)"><path d="M-54 190C-40 152 6 150 26 172C44 156 38 104 44 76C48 56 72 56 76 74C78 104 72 176 44 204C16 230 -30 224 -50 214z" fill="#fff"/><path d="M-54 190C-28 172 8 180 26 204C-4 226 -34 222 -50 214L-86 224C-80 208 -68 198 -54 190z" fill="#201a1a"/><path d="M72 68L134 38L76 80z" fill="#d63a1f"/><circle cx="62" cy="73" r="4" fill="#201a1a"/></g><g transform="translate(500 0) scale(-1 1)"><path d="M-54 190C-40 152 6 150 26 172C44 156 38 120 44 92C48 72 72 72 76 90C78 120 72 176 44 204C16 230 -30 224 -50 214z" fill="#fff"/><path d="M-54 190C-28 172 8 180 26 204C-4 226 -34 222 -50 214L-86 224C-80 208 -68 198 -54 190z" fill="#201a1a"/><path d="M72 84L134 54L76 96z" fill="#d63a1f"/><circle cx="62" cy="89" r="4" fill="#201a1a"/></g><path d="M296 246Q420 218 556 246Q540 306 424 306T296 246z" fill="#8a6148"/><path d="M322 280l38 -8M461 277l45 1M393 276l50 -8M369 252l35 1M496 291l42 3M454 284l28 6M344 273l40 3M353 273l38 4M474 272l42 -7M361 288l35 6M417 287l37 1M406 291l45 4M324 237l48 2M429 248l45 5M508 277l31 7M359 263l34 -8M342 275l30 1M513 255l42 -5M363 239l51 1M418 265l47 0M444 289l26 6M439 239l41 -3M392 253l31 -2M335 261l49 -1M433 286l50 3M346 256l49 0M491 258l54 2M392 246l27 -8M489 244l27 -1M426 252l31 8M394 268l34 4M427 260l28 5M367 286l39 5M326 255l34 -6M434 248l27 -6M351 240l37 1M488 274l38 -8M444 267l32 5M349 284l43 3M517 238l41 4M372 265l29 -5M503 285l41 0M434 245l55 7M428 283l44 3M423 292l54 6M393 282l50 2" stroke="#c59a62" stroke-width="4" stroke-linecap="round"/><path d="M390 236l8 -20l8 20z" fill="#fff"/><circle cx="398" cy="222" r="9" fill="#fff"/><path d="M398 214l3 -12l4 13z" fill="#d63a1f"/><circle cx="452" cy="224" r="9" fill="#fff"/><path d="M451 216l1 -13l5 13z" fill="#d63a1f"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<rect width="48" height="48" fill="#d63a1f"/><g transform="translate(24 25) rotate(38) scale(.21)"><path d="M4 -6C24 -20 60 -26 96 -16L87 13L62 11C44 13 22 12 5 14zM-4 -6C-24 -20 -60 -26 -96 -16L-87 13L-62 11C-44 13 -22 12 -5 14zM-9 -10C-9 6 -8 20 0 34C8 20 9 6 9 -10L3 -78H-3z" fill="#fff"/></g>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[reading-bar.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd reading-bar
ni css/reading.css
code .
~~~

~~~bash
cd reading-bar
touch css/reading.css
code .
~~~

**٣. لاقي مكان الشريط.** أول سطر في الـ [[<body>]]: [[<div class="progress" aria-hidden="true"></div>]]. فاضي ومش باين دلوقتي. والأقسام كلها [[<section>]] جوه [[.story]].

**٤. ابدأ بالمتصفح اللي مبيعرفش الميزة.** أول سطر في ملفك: [[.progress { display: none; }]]. وبعده [[@supports (animation-timeline: scroll())]]، وكل اللي هتكتبه بعد كده جواه.

**٥. الشريط الأول، وبعده الأقسام.** لما الشريط يشتغل في العربي افتح [[en.html]] قبل ما تكمّل: الاتجاه غلطة بتبان في لغة واحدة بس.`,
          done: R`في Chrome الشريط عند نص الصفحة نصه مليان (قيس [[getComputedStyle(bar).transform]])، وفي متصفح من غير دعم مفيش شريط مليان غلط والأقسام ظاهرة، وفي الإنجليزي بيتملي من الشمال، ومع reduce الأقسام ظاهرة من غير حركة.`,
          sol: R`~~~css css/reading.css
/* without support: no bar at all (a bar that never fills would be a lie), and every section is just there */
.progress { display: none; }

@supports (animation-timeline: scroll()) {
  /* the bar: full width, squeezed to 0 at the top of the page and back to 1 at the bottom */
  .progress {
    display: block; position: fixed; inset-block-start: 0; inset-inline: 0; z-index: 10; height: 8px;
    background: #c22f16;
    transform-origin: left;                 /* English: it grows from the left */
    animation: fill linear both;
    animation-timeline: scroll(root block);
  }
  .progress:dir(rtl) { transform-origin: right; }   /* Arabic: from the right (transform-origin has no "start") */
  @keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }

  /* each section rises in while it enters the screen, then stays */
  @media (prefers-reduced-motion: no-preference) {
    .story section {
      animation: rise linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 60%;
    }
    @keyframes rise { from { opacity: 0; translate: 0 2rem; } }
  }
}
~~~

~~~view 760 640 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>عشرة آلاف كيلو من غير رفّة جناح | مسافر</title>
<meta name="description" content="رحلة اللقلق الأبيض من عشّه في الشمال لآخر أفريقيا، وإزاي بيقطعها من غير ما يتعب.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/reading.css">
</head>
<body>
<div class="progress" aria-hidden="true"></div>
<a class="skip" href="#article">روح للمقال</a>
<header class="mast">
  <a class="mag" href="index.html" aria-label="مسافر، مجلة الطرق الطويلة"><img src="images/logo.svg" alt="" width="44" height="44">مسافر</a>
  <p>العدد ٣١ · طيور</p>
  <a class="lang" href="en.html" lang="en" hreflang="en">English</a>
</header>
<main id="article">
<article>
  <div class="cover">
    <img src="images/route.svg" alt="" width="1600" height="760">
    <div class="cover__words">
      <h1>عشرة آلاف كيلو من غير رفّة جناح</h1>
      <p class="lead">كل خريف اللقلق الأبيض بيسيب عشّه في أوروبا وينزل لحد جنوب أفريقيا. بيشيل حوالي ٣ كيلو ونص، وجناحينه مفرودين مترين، ومعاه سر صغير بيخلّيه يوصل.</p>
      <p class="by">كتابة سارة منير · قراية ٦ دقايق</p>
    </div>
  </div>
  <div class="story">
    <section aria-labelledby="s1">
      <p class="km"><span>الكيلو</span> صفر</p>
      <h2 id="s1">ليه بيسيب البيت</h2>
      <p>مش البرد هو اللي بيطرده. ريش اللقلق يدفّيه في شتا أصعب من شتا أوروبا. المشكلة في الأكل: لما الأرض تتجمد، الضفادع والحشرات والديدان بتختفي، والطائر اللي بياكل نص كيلو في اليوم مش هيستنى الربيع.</p>
      <p>فبيبدأ يتجمع في آخر أغسطس. عيلتين على سطح، وبعدهم عشرين في الغيط، وفي أسبوع بيبقوا سرب من مئات. الصغيرين اللي لسه عندهم أربع شهور بيمشوا مع الكبار أو قبلهم بأيام، وهما عمرهم ما شافوا الطريق.</p>
    </section>
    <section aria-labelledby="s2">
      <p class="km"><span>الكيلو</span> ١٬٥٠٠</p>
      <h2 id="s2">المصعد اللي ببلاش</h2>
      <figure><img src="images/thermal.svg" alt="لقالق بتلف في حلقات فوق أرض سخنة، وكل حلقة أعلى من اللي قبلها" width="880" height="400"><figcaption>التيار الحراري: لف لفوق، وبعدها انزلاق لقدام.</figcaption></figure>
      <p>الشمس بتسخّن الأرض، والأرض بتسخّن الهوا اللي فوقها، والهوا السخن بيطلع. العمود ده اسمه تيار حراري، واللقلق بيدوّر عليه زي ما إحنا بندوّر على الأسانسير.</p>
      <p>بيدخل العمود، ويفرد جناحينه، ويلف. من غير ولا رفّة بيطلع كيلو أو أكتر. وبعدها بيسيب نفسه ينزل بالراحة ناحية الجنوب لحد العمود اللي بعده، ويطلع تاني.</p>
      <p>الطيران بالرفرفة بيستهلك أضعاف الطاقة دي. عشان كده رحلة كاملة بتبقى سلالم: طلوع لفوق، وانزلاق لقدام.</p>
    </section>
    <section aria-labelledby="s3">
      <p class="km"><span>الكيلو</span> ٣٬٠٠٠</p>
      <h2 id="s3">البحر حيطة</h2>
      <p>المية مبتسخنش زي الأرض، فمفيش فوقها أعمدة هوا. البحر المتوسط بالنسبة للقلق مش طريق مختصر، ده حيطة.</p>
      <p>عشان كده السرب بيتقسم نصين. جزء بيلف من الغرب ويعدّي من أضيق مكان بين أوروبا وأفريقيا، وجزء أكبر بيلف من الشرق حوالين البحر كله، ويدخل أفريقيا من سينا. الطريقين أطول بكتير من الخط المستقيم، والاتنين أرخص.</p>
      <p>في أيام معينة من سبتمبر ومن مارس، السما فوق خليج السويس بيبقى فيها آلاف منهم في ساعة واحدة.</p>
    </section>
    <section aria-labelledby="s4">
      <p class="km"><span>الكيلو</span> ٥٬٠٠٠</p>
      <h2 id="s4">السهم اللي حل اللغز</h2>
      <figure><img src="images/arrow.svg" alt="لقلق واقف على قاعدة في متحف، ورمح طويل داخل في رقبته" width="880" height="400"><figcaption>لقلق السهم: رجع من الشتا ومعاه عنوانه.</figcaption></figure>
      <p>زمان محدش كان عارف الطيور بتروح فين في الشتا. فيه اللي كتب إنها بتنام في قاع البحيرات، وفيه اللي قال إنها بتقلب فيران.</p>
      <p>سنة ١٨٢٢ رجع لقلق لقرية في شمال ألمانيا وفي رقبته رمح طوله حوالي ٧٥ سنتي. الرمح كان من وسط أفريقيا. الطائر عاش بيه الرحلة كلها، وكان أول دليل يتمسك باليد.</p>
      <p>اللي عنده الدليل ده النهارده متحف جامعة. ومن بعده اتلقى أكتر من عشرين لقلق بنفس الحكاية، وبقى ليهم اسم: لقالق السهم.</p>
    </section>
    <section aria-labelledby="s5">
      <p class="km"><span>الكيلو</span> ٧٬٥٠٠</p>
      <h2 id="s5">يوم في الطريق</h2>
      <p>مفيش طيران الفجر. السرب بيصحى ويستنى ساعتين أو تلاتة لحد ما الأرض تسخن. أول واحد يلاقي عمود هوا بيطلع، والباقي بيشوفوه ويدخلوا وراه.</p>
      <p>بيمشوا طول النهار، من ٢٠٠ لـ ٢٥٠ كيلو، وقبل الغروب بينزلوا كلهم مع بعض: غيط مروي، أو شط ترعة. الأكل لو فيه، والنوم على رجل واحدة.</p>
      <p>وتاني يوم نفس الحكاية. حوالي شهر على الحال ده لحد ما يوصلوا السافانا.</p>
    </section>
    <section aria-labelledby="s6">
      <p class="km"><span>الكيلو</span> ١٠٬٠٠٠</p>
      <h2 id="s6">والرجوع أطول</h2>
      <figure><img src="images/nest.svg" alt="زوج لقالق على عش كبير فوق عمود، وبينهم فرخين" width="880" height="400"><figcaption>العش بيكبر كل سنة، وأصحابه بيرجعوله.</figcaption></figure>
      <p>في فبراير الطريق بيتقلب. الرجوع بياخد وقت أطول من الروحة، والدكر بيوصل الأول عشان يحجز العش. نفس العش بتاع السنة اللي فاتت غالبًا، وبيزوّد عليه عيدان كل سنة، ففيه أعشاش وزنها عدّى نص طن.</p>
      <p>اللقلق ملوش صوت تقريبًا. لما شريكته توصل، بيرمي راسه لورا ويطقطق بمنقاره، صوت زي حد بيخبط خشبتين. القرية كلها بتسمعه، وبيعرفوا إن الربيع وصل.</p>
    </section>
  </div>
</article>
</main>
<footer class="foot">
  <h2>في العدد ٣١ كمان</h2>
  <ul><li>خط الجمال القديم</li><li>سكة حديد بتطلع الجبل</li><li>كابل نايم في قاع البحر</li></ul>
  <p>مسافر مجلة متخيلة في مثال. الأرقام عن اللقلق الأبيض تقريبية.</p>
</footer>
</body>
</html>
~~~

~~~view 600 560 en.html
<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Six thousand miles without a wingbeat | Musafir</title>
<meta name="description" content="The white stork from its nest in the north to the far end of Africa, and how it gets there without tiring.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
<link rel="stylesheet" href="css/reading.css">
</head>
<body>
<div class="progress" aria-hidden="true"></div>
<a class="skip" href="#article">Skip to the article</a>
<header class="mast">
  <a class="mag" href="en.html" aria-label="Musafir, the magazine of long roads"><img src="images/logo.svg" alt="" width="44" height="44">Musafir</a>
  <p>Issue 31 · Birds</p>
  <a class="lang" href="index.html" lang="ar" hreflang="ar">عربي</a>
</header>
<main id="article">
<article>
  <div class="cover">
    <img src="images/route.svg" alt="" width="1600" height="760">
    <div class="cover__words">
      <h1>Six thousand miles without a wingbeat</h1>
      <p class="lead">Every autumn the white stork leaves its nest in Europe and heads for southern Africa. It weighs about three and a half kilos, its wings open two metres wide, and it has one small secret that gets it there.</p>
      <p class="by">Words by Sara Mounir · 6 minute read</p>
    </div>
  </div>
  <div class="story">
    <section aria-labelledby="s1">
      <p class="km"><span>Kilometre</span> 0</p>
      <h2 id="s1">Why leave home</h2>
      <p>It is not the cold. A stork’s feathers would carry it through a harder winter than Europe’s. The trouble is food: once the ground freezes, the frogs, insects and worms are gone, and a bird that eats half a kilo a day cannot wait for spring.</p>
      <p>So in late August they gather. Two families on a roof, then twenty in a field, and within a week a flock of hundreds. The young ones, four months old, leave with the adults or days before them, on a road they have never seen.</p>
    </section>
    <section aria-labelledby="s2">
      <p class="km"><span>Kilometre</span> 1,500</p>
      <h2 id="s2">The free lift</h2>
      <figure><img src="images/thermal.svg" alt="Storks circling over hot ground, each ring higher than the last" width="880" height="400"><figcaption>A thermal: climb in circles, then glide.</figcaption></figure>
      <p>The sun warms the ground, the ground warms the air above it, and warm air climbs. That column is called a thermal, and a stork looks for one the way we look for a lift.</p>
      <p>It slides in, opens its wings and turns. Without a single beat it rises a kilometre or more. Then it lets go and glides south, slowly losing height, until the next column.</p>
      <p>Flapping would cost many times the energy. So the whole journey is a staircase: up in a circle, forward in a glide.</p>
    </section>
    <section aria-labelledby="s3">
      <p class="km"><span>Kilometre</span> 3,000</p>
      <h2 id="s3">The sea is a wall</h2>
      <p>Water does not warm like land, so there are no columns above it. To a stork the Mediterranean is not a shortcut. It is a wall.</p>
      <p>The flocks split. Some go round by the west and cross where Europe and Africa almost touch. More go round by the east, all the way along the shore, and enter Africa over Sinai. Both roads are far longer than the straight line, and both are cheaper.</p>
      <p>On certain days in September and in March, thousands pass over the Gulf of Suez in a single hour.</p>
    </section>
    <section aria-labelledby="s4">
      <p class="km"><span>Kilometre</span> 5,000</p>
      <h2 id="s4">The spear that solved it</h2>
      <figure><img src="images/arrow.svg" alt="A stork on a museum stand with a long spear through its neck" width="880" height="400"><figcaption>The arrow stork: it came back with its address.</figcaption></figure>
      <p>For a long time nobody knew where the birds went. Some wrote that they slept at the bottom of lakes. Others said they turned into mice.</p>
      <p>In 1822 a stork came back to a village in northern Germany with a spear through its neck, about 75 centimetres long. The spear was from central Africa. The bird had flown the whole way with it, the first proof anyone could hold.</p>
      <p>A university museum keeps it today. More than twenty others have been found since, and they have a name: arrow storks.</p>
    </section>
    <section aria-labelledby="s5">
      <p class="km"><span>Kilometre</span> 7,500</p>
      <h2 id="s5">A day on the road</h2>
      <p>Nobody flies at dawn. The flock wakes and waits two or three hours for the ground to warm. The first to find a column goes up, and the rest see it and follow.</p>
      <p>They travel all day, 200 to 250 kilometres, and come down together before sunset in a wet field or beside a canal. They eat if there is anything, and sleep on one leg.</p>
      <p>The next day is the same. About a month of this brings them to the savanna.</p>
    </section>
    <section aria-labelledby="s6">
      <p class="km"><span>Kilometre</span> 10,000</p>
      <h2 id="s6">The way back is longer</h2>
      <figure><img src="images/nest.svg" alt="A pair of storks on a large nest on a pole, with two chicks" width="880" height="400"><figcaption>The nest grows every year, and its owners return.</figcaption></figure>
      <p>In February the road turns round. Coming home takes longer than going, and the male arrives first to hold the nest. It is usually last year’s nest, with new sticks added every season; some weigh more than half a ton.</p>
      <p>A stork has almost no voice. When its partner lands, it throws back its head and clatters its bill, like two pieces of wood. The whole village hears it and knows that spring is here.</p>
    </section>
  </div>
</article>
</main>
<footer class="foot">
  <h2>Also in issue 31</h2>
  <ul><li>The old camel line</li><li>A railway that climbs a mountain</li><li>A cable asleep on the sea floor</li></ul>
  <p>Musafir is a made-up magazine in an example. Figures for the white stork are rounded.</p>
</footer>
</body>
</html>
~~~

**هتشوف إيه:** خريطة من فوق، فيها بحر ونهر ولقالق ماشية على خط أحمر منقّط، وتحتها المقال بست أقسام وجنب كل قسم رقم الكيلو. انزل، وهتلاقي شريط أحمر فوق بيتملي من اليمين، وكل قسم بيطلع سنة لفوق وبيوضح وهو داخل. افتح English: نفس الشريط بيبدأ من الشمال.

**الشريط من غير JavaScript:** [[animation-timeline: scroll(root block)]] بيربط الحركة بالـ scroll بتاع الصفحة بدل الوقت. أول الصفحة = 0٪ من الحركة، وآخرها = 100٪. والحركة [[scaleX(0)]] لـ [[scaleX(1)]]، يعني transform: مفيش layout وانت بتنزل.

**الاتجاه:** [[transform-origin]] مفيهوش [[start]] و [[end]] زي [[inset-inline]]. فالإنجليزي [[left]]، و [[:dir(rtl)]] بيقلبه [[right]]. اتقاس على شاشة عرضها 1200 عند نص الصفحة: في العربي الشريط من 600 لـ 1200، وفي الإنجليزي من 0 لـ 600.

**الأقسام:** [[animation-timeline: view()]] = تايملاين لكل عنصر على حسب مكانه في الشاشة. و [[animation-range: entry 0% entry 60%]] = الحركة بتحصل بس وهو بيدخل من تحت، ولما ٦٠٪ منه يبقى جوه بتكون خلصت.

**ليه ٦٠٪ مش ١٠٠٪:** اللي بيقرا عينه في نص الشاشة تقريبًا، ولازم يلاقي الكلام واضح لما يوصله. القياس تحت على قسم ارتفاعه 444px: لما أوله يوصل لـ 420 من 760، بيكون واضح كله.

**من غير دعم:** الشريط [[display: none]] برّه الـ [[@supports]]. المتصفح اللي مبيعرفش [[animation-timeline]] مش هيوري شريط مليان وواقف (كدبة)، والأقسام ظاهرة عادي. اتجرّب بإني غيّرت شرط الـ [[@supports]] لحاجة مش موجودة.

**reduce:** ظهور الأقسام جوه [[@media (prefers-reduced-motion: no-preference)]]، فمع reduce ظاهرة على طول. والشريط فاضل لأنه مؤشر بيمشي بإيدك مش حركة للزينة.

**القياس على Chrome 159، شاشة 1200×760، والـ scroll عند نص الصفحة:**

| الحالة | الشريط | الأقسام |
|---|---|---|
| عربي | [[matrix(0.500135, …)]]، من 600 لـ 1200 | الأربعة الأولى دخلوا، والباقي opacity 0 |
| إنجليزي | [[matrix(0.5, …)]]، من 0 لـ 600 | زيهم |
| الـ [[@supports]] واقع | [[display: none]] | كلهم opacity 1 |
| reduce | شغال ([[fill]] بس) | كلهم opacity 1 |

**قسم واحد وهو داخل (ارتفاعه 444px):**

| أول القسم عند | opacity |
|---|---|
| 700px | 0.23 |
| 560px | 0.75 |
| 420px | 1 |
| 300px | 1 |

**axe والـ validator:** مع reduce axe صفر في اللغتين. ومن غير reduce هيقولك إن أول قسم تباينه ضعيف في الإنجليزي: بيقيس وهو لسه داخل ونص شفاف. ده وقت الحركة نفسه مش لون غلط. ومبيقولش كده على العربي لأنه بيعدّي الحروف المتشبكة. والـ validator على الـ HTML مفيش رسايل، وعلى الـ CSS بيقول إن [[animation-timeline]] و [[animation-range]] مش موجودين: لسه ميعرفهمش.` },
        { lvl: "متوسط",
          dir: "widgets",
          t: R`widgets لداشبورد بتتأقلم`,
          site: 1,
          pic: "widgets",
          what: R`«الشبكة» لوحة شغل لتاجر سمك جملة (متخيل). اللوحة جاهزة، والـ widgets جواها كلام مرصوص من غير شكل. اعمل شكلهم في [[css/widgets.css]]، كله nesting:
• ٤ widgets: رقم وإحصائية [[.stat]]، ولستة آخر الطلبات [[.orders]]، وكارت زبون [[.customer]]، ورسم بأعمدة CSS [[.chart]]. كل واحد container بيغيّر شكله على حسب عرضه هو، بـ [[@container]]، والرقم الكبير بـ [[cqi]].
• widget لستته فاضية بيتخفي بـ [[:not(:has(li))]].
العمود الأول بيتسحب من ركنه ([[resize: horizontal]]، جاهز)، وفوقه ٤ اختيارات بتغيّر عرضه بالكيبورد. بيجمع container queries و nesting و :has().`,
          tree: R`widgets/ | فولدر اللوحة
  index.html | اللوحة والـ widgets. جاهزة | [[.stat]] مكتوب فيها مرتين: مرة في العمود ومرة في الشريط الجانبي، بنفس الـ HTML بالظبط
  css/ | ملفات الشكل، في ملفين
    board.css | الشريط الجانبي والأعمدة وعلبة الـ widget. جاهز ومتلمسهوش | الملف الوحيد اللي بيعرف مقاس الشاشة
    widgets.css | اللي جوه كل widget. انت اللي بتعمله | مبيعرفش الشاشة ولا مكانه: لو نقلت الـ widget لصفحة تانية، الملف ده ييجي معاه زي ما هو
  images/ | الرسومات، جاهزة
    catch.svg | السمك على التلج اللي فوق
    net.svg | الشبكة ورا الشريط الجانبي، بلاطة بتتكرر
    mullet.svg | البوري
    bream.svg | الدنيس
    bolti.svg | البلطي
    shrimp.svg | الجمبري
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه اللوحة كلها ما عدا [[css/widgets.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سوق النهارده | الشبكة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/board.css">
<link rel="stylesheet" href="css/widgets.css">
</head>
<body>
<div class="app">
  <aside class="side">
    <a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">الشبكة</a>
    <nav aria-label="اللوحة">
      <a href="#w1">المبيعات</a>
      <a href="#w2">الطلبات</a>
      <a href="#w3">الزباين</a>
      <a href="#w4">الأسبوع</a>
      <a href="#prices">أسعار النهارده</a>
    </nav>
    <section class="widget stat" aria-labelledby="w0">
      <h2 id="w0">باقي في التلاجة</h2>
      <div class="stat__body">
        <p class="stat__num">٣١٥ كيلو</p>
        <p class="stat__delta">يكفّوا لحد الخميس</p>
      </div>
    </section>
  </aside>

  <main class="board">
    <header class="head">
      <h1>سوق النهارده</h1>
      <p>المزاد قفل الساعة ٦ الصبح. ده اللي اتباع من ساعتها.</p>
      <img src="images/catch.svg" alt="" width="1200" height="130">
    </header>

    <fieldset class="sizes">
      <legend>عرض العمود الأول</legend>
      <label><input type="radio" name="w" value="s"> ضيق</label>
      <label><input type="radio" name="w" value="m"> وسط</label>
      <label><input type="radio" name="w" value="l"> واسع</label>
      <label><input type="radio" name="w" value="free" checked> اسحبه من الركن</label>
    </fieldset>

    <div class="cols">
      <div class="col col--resizable">
        <section class="widget stat" aria-labelledby="w1">
          <h2 id="w1">مبيعات النهارده</h2>
          <div class="stat__body">
            <p class="stat__num">٤٨٬٢٠٠ ج</p>
            <p class="stat__delta">↑ ٨٪ عن امبارح</p>
          </div>
        </section>
        <section class="widget orders" aria-labelledby="w2">
          <h2 id="w2">آخر الطلبات</h2>
          <ul>
            <li><b>#٤١٢٠</b><span>مطعم المينا</span><span>٣٬٤٠٠ ج</span><span class="tag">في الطريق</span></li>
            <li><b>#٤١١٩</b><span>كشك أم رحمة</span><span>١٬٢٠٠ ج</span><span class="tag">بيتوزن</span></li>
            <li><b>#٤١١٨</b><span>فندق الشط</span><span>٨٬٩٠٠ ج</span><span class="tag">اتسلّم</span></li>
          </ul>
        </section>
        <p class="pull" aria-hidden="true">الركن بيتسحب</p>
      </div>
      <div class="col">
        <section class="widget customer" aria-labelledby="w3">
          <h2 id="w3">زبون الشهر</h2>
          <div class="customer__body">
            <span class="avatar" aria-hidden="true">ف</span>
            <div><p class="customer__name">فندق الشط</p><p class="customer__meta">٢٣ طلب · زبون من ٢٠٢٤</p></div>
          </div>
        </section>
        <section class="widget chart" aria-labelledby="w4">
          <h2 id="w4">كام كيلو في الأسبوع</h2>
          <ol class="bars">
            <li style="--v: 40"><span>السبت</span><b>٤٠٠</b></li>
            <li style="--v: 65"><span>الحد</span><b>٦٥٠</b></li>
            <li style="--v: 52"><span>الاتنين</span><b>٥٢٠</b></li>
            <li style="--v: 80"><span>التلات</span><b>٨٠٠</b></li>
            <li style="--v: 33"><span>الأربع</span><b>٣٣٠</b></li>
          </ol>
        </section>
        <section class="widget orders" aria-labelledby="w5">
          <h2 id="w5">طلبات مرتجعة</h2>
          <ul></ul>
        </section>
      </div>
    </div>

    <section class="prices" id="prices" aria-labelledby="prices-t">
      <h2 id="prices-t">سعر الكيلو النهارده</h2>
      <ul>
        <li><img src="images/mullet.svg" alt="" width="256" height="120"><b>بوري</b><span>٢٢٠ ج</span></li>
        <li><img src="images/bream.svg" alt="" width="256" height="120"><b>دنيس</b><span>٣٩٠ ج</span></li>
        <li><img src="images/bolti.svg" alt="" width="256" height="120"><b>بلطي</b><span>٩٥ ج</span></li>
        <li><img src="images/shrimp.svg" alt="" width="256" height="120"><b>جمبري</b><span>٥٤٠ ج</span></li>
      </ul>
    </section>
  </main>
</div>
</body>
</html>
~~~

~~~css css/board.css
/* ready, leave it as it is: the app around the widgets. The only file that knows the screen */
:root { --ink: #14202e; --ice: #e3f0f5; --lemon: #ffd84a; --salmon: #f0785f; --quiet: #47596b; }
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.5; color: var(--ink); background: var(--ice); }
h1, h2, p, ul, ol { margin: 0; padding: 0; }
ul, ol { list-style: none; }
img { display: block; max-width: 100%; height: auto; }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }

.app { display: grid; grid-template-columns: 15.5rem minmax(0, 1fr); min-height: 100vh; }
.side { position: sticky; inset-block-start: 0; display: flex; flex-direction: column; gap: 1.5rem; height: 100vh; overflow-y: auto; padding: 1.25rem 1rem; background: url("../images/net.svg"), #1b2b3d; color: #fff;
  & :focus-visible { outline-color: var(--lemon); }
  & .widget { margin-block-start: auto; color: var(--ink); }
}
.logo { display: flex; align-items: center; gap: 0.7rem; color: #fff; font-size: 1.5rem; font-weight: 800; text-decoration: none; }
.side nav { display: grid; gap: 0.15rem;
  & a { padding: 0.45rem 0.75rem; background: #1b2b3d; color: #fff; font-weight: 600; text-decoration: none; }
  & a:hover { background: var(--lemon); color: var(--ink); }
}

.board { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 1.25rem; min-width: 0; padding-block-end: 2rem;
  & > :not(.head) { margin-inline: clamp(1rem, 2.5vw, 2rem); }
}
.head { padding-block-start: 1.25rem; background: #fff;
  & h1 { padding-inline: clamp(1rem, 2.5vw, 2rem); font-size: clamp(1.8rem, 1.4rem + 1.4vw, 2.5rem); font-weight: 800; line-height: 1.3; }
  & p { padding-inline: clamp(1rem, 2.5vw, 2rem); color: var(--quiet); }
  & img { width: 100%; height: 6.5rem; margin-block-start: 0.5rem; object-fit: cover; object-position: right bottom; }
}
.sizes { display: flex; flex-wrap: wrap; gap: 0.35rem 1.25rem; margin-block: 0; padding: 0; border: 0;
  & legend { float: inline-start; padding: 0; margin-inline-end: 1.25rem; font-weight: 800; }
  & input { width: 1.1rem; height: 1.1rem; margin: 0; accent-color: var(--ink); vertical-align: -0.15em; }
}

.cols { display: flex; flex-wrap: wrap; gap: 1.25rem; align-items: start; }
.col { display: grid; gap: 1.25rem; flex: 1 1 18rem; min-width: 0; }
.col--resizable { flex: 0 0 auto; width: 26rem; max-width: 100%; min-width: 12rem; resize: horizontal; overflow: hidden; padding: 0.6rem 0.6rem 0; border: 2px dashed #6f8ea1; }
.pull { padding-block-end: 0.3rem; padding-inline-end: 1rem; color: var(--quiet); font-size: 0.9rem; text-align: end; }
/* the same three widths without a mouse: dragging writes a width on the element, so these have to win over it */
.board:has([value="s"]:checked) .col--resizable { width: 15rem !important; }
.board:has([value="m"]:checked) .col--resizable { width: 26rem !important; }
.board:has([value="l"]:checked) .col--resizable { width: 42rem !important; }

/* a widget's box: its title is a price flag stuck in the ice. What is inside it is in widgets.css */
.widget { padding: 0 1.1rem 1.1rem; background: #fff; border-block-end: 4px solid #bcd7e2; }
.widget h2 { width: fit-content; margin-block-end: 0.7rem; margin-inline-start: -1.1rem; padding: 0.25rem 1.1rem 0.25rem 1.9rem; background: var(--lemon); font-size: 1rem; font-weight: 800; clip-path: polygon(100% 0, 0 0, 0.8rem 50%, 0 100%, 100% 100%); }
.widget li { display: flex; gap: 0.75rem; }

.prices { padding-block-start: 0.5rem;
  & h2 { font-size: 1.35rem; }
  & ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(11rem, 100%), 1fr)); margin-block-start: 0.5rem; border-block-start: 3px solid var(--ink); }
  & li { display: grid; grid-template-columns: 1fr auto; gap: 0.25rem 1rem; padding: 1rem 0.75rem; font-size: 1.15rem; }
  & img { grid-column: 1 / -1; width: 9rem; }
  & span { font-weight: 800; }
}

@media (max-width: 56rem) {
  .app { display: block; }
  .side { position: static; height: auto; gap: 0.75rem; padding-block: 0.75rem;
    & .widget { margin: 0; }
    & nav { display: flex; flex-wrap: wrap; }
    & nav a { padding: 0.35rem 0.6rem; }
  }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
~~~

~~~svg images/catch.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="130" viewBox="0 0 1200 130">
<path d="M0 84H1200V130H0z" fill="#dcecf2"/><path d="M67.3 87.7L57 92.1L43.4 85.3L48.9 75.3L65.2 76.5zM905.7 90.8L876.8 101L856.2 86.1L866.7 68.1L897.6 68.3zM46.3 130.7L24.1 144.2L-4.9 129L7.2 110.4L35 110.5zM136.9 111.4L116.2 121.6L84.1 105.3L89.8 89.7L131 87.3zM393.9 107.2L383.2 114L365.3 104.5L370.5 96.2L390.5 96.8zM581.4 126.9L562.9 135.1L547.3 128L553.2 111.2L572.1 110.2zM541.3 136.6L526.3 144.2L497.8 131.4L503.3 117L529.9 112.6zM1160.2 131.3L1146.5 142.1L1121.6 129.6L1134 116.3L1150.4 117.1zM1099.3 130.4L1089.7 137.5L1076.1 133.2L1079.7 122L1095.5 122.7zM319.2 110.6L304 122.8L280.6 115L283.4 99.8L315 100.2zM451.9 108.2L423.5 121L405.8 111.5L409.1 93L447.4 93.4zM417.1 127.5L395.6 144L368.4 135.2L376.4 110.8L404.8 110.4zM1012.6 93.4L992.8 106L970.8 99L974.4 78.1L1006.8 78.9zM30.4 106.5L10.3 118.1L-4 108.6L6.7 94.6L20.5 95zM877.1 103.2L842.8 117L822.9 103.4L836 80.9L870.6 84.6zM32.8 111.3L17.2 121.4L-2.8 114.7L3.9 96.5L21.2 95.4zM501.5 88.4L485.8 97.3L459.2 89.2L460.8 71L488.4 65.3zM533.8 80.3L522.3 88.3L504.5 80.9L508.8 70.2L524.1 68zM306 135.3L271.9 148.3L253 137.1L264.1 112L294.1 112.1zM110.5 102.6L80.1 119.2L54.2 104.6L64.9 82.6L101.3 83.9zM1055.3 117.4L1037.8 125.1L1027.6 119.2L1035.5 105.5L1049.1 106.4zM155.3 87.8L128.9 105.4L103.1 90.3L114.8 71.5L145.3 72.5zM749 85.1L738.5 89.7L726 83.4L730.2 74.2L746.4 74.6zM819.7 89.1L800.8 98.1L771.1 82.5L777.7 67.6L810.2 64.2zM1125 121.4L1103.8 137.3L1069.4 122.7L1079 102.6L1110.1 100.4zM1134.3 121.7L1106.6 137.1L1088.5 125.3L1102.7 105.7L1126.4 108.7zM1026 100.2L1001.8 108.8L989.2 102L991 86.1L1022.4 85.6zM457.9 114.6L447.6 119L433.7 114.2L434.5 103L454.8 101.1zM253.3 130.7L241.6 135.9L221.9 124.5L231.9 113.1L250.1 114.8zM846.8 132.7L814 143.4L793.7 130L811.4 105.1L831.9 105.5zM306.8 129.6L282.3 139.7L256.4 123L264.5 107.5L296 104.6zM698.3 124.6L678 131.4L659.8 122.2L664 105.3L694.3 104.3zM324.8 117.1L306 131.7L275.4 122L280.1 101.3L309 97zM102.8 85.7L90.1 95L71.2 85.7L75.9 76L96.5 75zM1211.8 111.4L1195.8 124.6L1172.2 112.3L1176.3 102.5L1203.4 99.6z" fill="#eef7fa"/><g transform="translate(24 14) rotate(-6) scale(0.86)"><path d="M196 60L246 24Q236 60 246 98z" fill="#8ba0b0"/><path d="M96 26Q130 0 168 26L160 42H104zM112 96Q132 116 154 98L148 86H116z" fill="#8ba0b0"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q180 104 112 104Q40 106 8 62z" fill="#c4d2dc"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q150 44 104 46Q50 48 8 62z" fill="#6b8397"/><path d="M66 32Q86 62 66 92" fill="none" stroke="#14202e" stroke-width="3.500" stroke-linecap="round"/><path d="M84 70Q110 66 116 82Q100 92 84 82z" fill="#8ba0b0"/><circle cx="40" cy="52" r="7.500" fill="#fff"/><circle cx="39" cy="52" r="4" fill="#14202e"/><path d="M10 68q12 4 20 0" stroke="#14202e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 56q8 6 0 12M100 69q8 6 0 12M100 82q8 6 0 12M120 50q8 6 0 12M120 63q8 6 0 12M120 76q8 6 0 12M140 56q8 6 0 12M140 69q8 6 0 12M140 82q8 6 0 12M160 50q8 6 0 12M160 63q8 6 0 12M160 76q8 6 0 12" fill="none" stroke="#6b8397" stroke-width="2.500" stroke-linecap="round"/></g><g transform="translate(232 16) rotate(4) scale(0.9)"><path d="M196 60L246 24Q236 60 246 98z" fill="#d9543c"/><path d="M96 26Q130 0 168 26L160 42H104zM112 96Q132 116 154 98L148 86H116z" fill="#d9543c"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q180 104 112 104Q40 106 8 62z" fill="#f7b9a6"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q150 44 104 46Q50 48 8 62z" fill="#f0785f"/><path d="M66 32Q86 62 66 92" fill="none" stroke="#14202e" stroke-width="3.500" stroke-linecap="round"/><path d="M84 70Q110 66 116 82Q100 92 84 82z" fill="#d9543c"/><circle cx="40" cy="52" r="7.500" fill="#fff"/><circle cx="39" cy="52" r="4" fill="#14202e"/><path d="M10 68q12 4 20 0" stroke="#14202e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 56q8 6 0 12M100 69q8 6 0 12M100 82q8 6 0 12M120 50q8 6 0 12M120 63q8 6 0 12M120 76q8 6 0 12M140 56q8 6 0 12M140 69q8 6 0 12M140 82q8 6 0 12M160 50q8 6 0 12M160 63q8 6 0 12M160 76q8 6 0 12" fill="none" stroke="#d9543c" stroke-width="2.500" stroke-linecap="round"/></g><g transform="translate(448 10) rotate(-3) scale(0.9)"><path d="M196 60L246 24Q236 60 246 98z" fill="#8ba0b0"/><path d="M96 26Q130 0 168 26L160 42H104zM112 96Q132 116 154 98L148 86H116z" fill="#8ba0b0"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q180 104 112 104Q40 106 8 62z" fill="#c4d2dc"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q150 44 104 46Q50 48 8 62z" fill="#6b8397"/><path d="M66 32Q86 62 66 92" fill="none" stroke="#14202e" stroke-width="3.500" stroke-linecap="round"/><path d="M84 70Q110 66 116 82Q100 92 84 82z" fill="#8ba0b0"/><circle cx="40" cy="52" r="7.500" fill="#fff"/><circle cx="39" cy="52" r="4" fill="#14202e"/><path d="M10 68q12 4 20 0" stroke="#14202e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 56q8 6 0 12M100 69q8 6 0 12M100 82q8 6 0 12M120 50q8 6 0 12M120 63q8 6 0 12M120 76q8 6 0 12M140 56q8 6 0 12M140 69q8 6 0 12M140 82q8 6 0 12M160 50q8 6 0 12M160 63q8 6 0 12M160 76q8 6 0 12" fill="none" stroke="#6b8397" stroke-width="2.500" stroke-linecap="round"/></g><g transform="translate(664 14) rotate(5) scale(0.84)"><path d="M196 60L246 24Q236 60 246 98z" fill="#7c8f63"/><path d="M96 26Q130 0 168 26L160 42H104zM112 96Q132 116 154 98L148 86H116z" fill="#7c8f63"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q180 104 112 104Q40 106 8 62z" fill="#b9c4a0"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q150 44 104 46Q50 48 8 62z" fill="#5f7350"/><path d="M66 32Q86 62 66 92" fill="none" stroke="#14202e" stroke-width="3.500" stroke-linecap="round"/><path d="M84 70Q110 66 116 82Q100 92 84 82z" fill="#7c8f63"/><circle cx="40" cy="52" r="7.500" fill="#fff"/><circle cx="39" cy="52" r="4" fill="#14202e"/><path d="M10 68q12 4 20 0" stroke="#14202e" stroke-width="3" fill="none" stroke-linecap="round"/></g><g transform="translate(866 8) rotate(-5) scale(0.92)"><path d="M196 60L246 24Q236 60 246 98z" fill="#d9543c"/><path d="M96 26Q130 0 168 26L160 42H104zM112 96Q132 116 154 98L148 86H116z" fill="#d9543c"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q180 104 112 104Q40 106 8 62z" fill="#f7b9a6"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q150 44 104 46Q50 48 8 62z" fill="#f0785f"/><path d="M66 32Q86 62 66 92" fill="none" stroke="#14202e" stroke-width="3.500" stroke-linecap="round"/><path d="M84 70Q110 66 116 82Q100 92 84 82z" fill="#d9543c"/><circle cx="40" cy="52" r="7.500" fill="#fff"/><circle cx="39" cy="52" r="4" fill="#14202e"/><path d="M10 68q12 4 20 0" stroke="#14202e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 56q8 6 0 12M100 69q8 6 0 12M100 82q8 6 0 12M120 50q8 6 0 12M120 63q8 6 0 12M120 76q8 6 0 12M140 56q8 6 0 12M140 69q8 6 0 12M140 82q8 6 0 12M160 50q8 6 0 12M160 63q8 6 0 12M160 76q8 6 0 12" fill="none" stroke="#d9543c" stroke-width="2.500" stroke-linecap="round"/></g><g transform="translate(1060 18) rotate(3) scale(0.8)"><path d="M196 60L246 24Q236 60 246 98z" fill="#8ba0b0"/><path d="M96 26Q130 0 168 26L160 42H104zM112 96Q132 116 154 98L148 86H116z" fill="#8ba0b0"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q180 104 112 104Q40 106 8 62z" fill="#c4d2dc"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q150 44 104 46Q50 48 8 62z" fill="#6b8397"/><path d="M66 32Q86 62 66 92" fill="none" stroke="#14202e" stroke-width="3.500" stroke-linecap="round"/><path d="M84 70Q110 66 116 82Q100 92 84 82z" fill="#8ba0b0"/><circle cx="40" cy="52" r="7.500" fill="#fff"/><circle cx="39" cy="52" r="4" fill="#14202e"/><path d="M10 68q12 4 20 0" stroke="#14202e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 56q8 6 0 12M100 69q8 6 0 12M100 82q8 6 0 12M120 50q8 6 0 12M120 63q8 6 0 12M120 76q8 6 0 12M140 56q8 6 0 12M140 69q8 6 0 12M140 82q8 6 0 12M160 50q8 6 0 12M160 63q8 6 0 12M160 76q8 6 0 12" fill="none" stroke="#6b8397" stroke-width="2.500" stroke-linecap="round"/></g><circle cx="222" cy="78" r="26" fill="#ffd84a"/><circle cx="222" cy="78" r="20" fill="#fff6c9"/><path d="M222 60V96M204 78H240M209 65L235 91M235 65L209 91" stroke="#ffd84a" stroke-width="3.500"/><path d="M25.7 132.7L4.2 145.6L-24.7 134.5L-11.4 109.9L10.7 109.7zM219.4 126.4L190.4 141L170.6 126.6L182.5 109.1L202.9 107.6zM126.6 121.9L110.3 130.4L100 124L105.6 112.9L118.4 112.2zM199.6 129.1L176.8 146.7L144.9 135.5L147.8 115.1L183.5 108.9zM608.3 117.2L585.3 137L549.9 119.3L562.8 99.9L599.3 102.2zM78 119.2L57.9 135L33.3 124.5L37.4 108.6L68.5 105.9zM165.8 94.4L133 107.4L112.3 94.6L116.5 75.9L159.5 74.3zM910.2 93.5L884.5 101.1L870.5 94.3L877.2 71.1L901 70.4zM1127.8 96.3L1111.7 103.8L1103 98.5L1107 87.9L1120.7 86.8zM634.3 128.5L611.6 137.9L585 124.1L601.4 101.3L621.3 101.5zM140 96.6L126.7 106.2L101.9 96.4L105.9 84.1L129 80.4zM265 109.8L253.2 117.8L237.6 111.3L243.7 99.5L261.7 101.5zM718.1 117.5L700.8 129.1L671.9 120.7L682.4 96.2L706.6 96.6zM1094.3 92L1076.4 102.2L1045.6 94.2L1050.1 68.2L1078.3 64.3zM705 125.4L676.5 141.5L658.2 130.2L672.9 109.2L691.7 110zM1124.3 133.1L1093 142.9L1074.8 134.2L1088.5 104L1115.6 106.3zM394 128L370.8 140L356.3 129.5L365.2 115.5L387 116.6zM1054.1 95.6L1031.6 104.8L1017.3 93.3L1029.3 79.7L1045.1 80.5zM1124.1 116.7L1107.9 125.8L1080.1 112.5L1091.2 96.1L1117.7 97.5zM300.1 90.4L273.9 107.3L252 99L260.8 73.2L289.7 74.3zM545.5 98.4L523 107.4L511 101.8L516.3 82.6L538.8 83.1zM220.3 134L189.9 142.8L169.9 131.8L183.8 104.6L210 105.2zM79.5 85.4L65 93.2L37.8 79.2L51.8 63.5L66.9 63.2zM1133.6 134.3L1110.4 142.7L1097.5 136L1105.6 116.6L1123.1 116.1zM684.6 101.3L673.7 107.9L658.3 102.8L660.2 91.3L676.7 88.7zM699.3 125.4L684.7 134.1L671.5 127.6L679.2 114.7L693.3 115.7zM561.6 110.6L537.1 129.8L509.4 121.3L514.7 94.6L552.5 95.3zM462.4 98.7L437.7 110.2L423.8 99.9L430.7 86.3L451.1 84.5zM616 89.5L593.6 98.1L570.4 87.4L581.9 64L610.9 66.3zM341.6 104.1L325.3 110.7L303.5 99.6L308.7 85.8L333.7 82.9zM596.6 117.6L578.7 125.6L554.6 110.5L562.2 98.2L589.5 97zM393 113.3L365.5 120.8L347.8 107.9L352.1 93.6L380.4 87.6zM1089.1 122L1059.5 130.8L1036.5 113.9L1046.3 95.7L1083.8 95.8zM1222.8 90.1L1204.7 105.2L1178.8 97.9L1184 76L1217.5 78.5zM424.1 102.2L401.9 114.9L385.3 108.4L387.7 89.6L412.6 86.7z" fill="#bfdbe6" opacity=".75"/>
</svg>
~~~

~~~svg images/net.svg
<svg xmlns="http://www.w3.org/2000/svg" width="56" height="40" viewBox="0 0 56 40">
<path d="M0 0Q14 22 28 20T56 0M0 40Q14 18 28 20T56 40" fill="none" stroke="#2c4157" stroke-width="2"/><path d="M25 18h6v4h-6zM-3 -2h6v4h-6zM53 -2h6v4h-6zM-3 38h6v4h-6zM53 38h6v4h-6z" fill="#2c4157"/>
</svg>
~~~

~~~svg images/mullet.svg
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="120" viewBox="0 0 256 120">
<path d="M196 60L246 24Q236 60 246 98z" fill="#8ba0b0"/><path d="M96 26Q130 0 168 26L160 42H104zM112 96Q132 116 154 98L148 86H116z" fill="#8ba0b0"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q180 104 112 104Q40 106 8 62z" fill="#c4d2dc"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q150 44 104 46Q50 48 8 62z" fill="#6b8397"/><path d="M66 32Q86 62 66 92" fill="none" stroke="#14202e" stroke-width="3.500" stroke-linecap="round"/><path d="M84 70Q110 66 116 82Q100 92 84 82z" fill="#8ba0b0"/><circle cx="40" cy="52" r="7.500" fill="#fff"/><circle cx="39" cy="52" r="4" fill="#14202e"/><path d="M10 68q12 4 20 0" stroke="#14202e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 56q8 6 0 12M100 69q8 6 0 12M100 82q8 6 0 12M120 50q8 6 0 12M120 63q8 6 0 12M120 76q8 6 0 12M140 56q8 6 0 12M140 69q8 6 0 12M140 82q8 6 0 12M160 50q8 6 0 12M160 63q8 6 0 12M160 76q8 6 0 12" fill="none" stroke="#6b8397" stroke-width="2.500" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/bream.svg
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="120" viewBox="0 0 256 120">
<path d="M196 60L246 24Q236 60 246 98z" fill="#d9543c"/><path d="M96 26Q130 0 168 26L160 42H104zM112 96Q132 116 154 98L148 86H116z" fill="#d9543c"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q180 104 112 104Q40 106 8 62z" fill="#f7b9a6"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q150 44 104 46Q50 48 8 62z" fill="#f0785f"/><path d="M66 32Q86 62 66 92" fill="none" stroke="#14202e" stroke-width="3.500" stroke-linecap="round"/><path d="M84 70Q110 66 116 82Q100 92 84 82z" fill="#d9543c"/><circle cx="40" cy="52" r="7.500" fill="#fff"/><circle cx="39" cy="52" r="4" fill="#14202e"/><path d="M10 68q12 4 20 0" stroke="#14202e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M100 56q8 6 0 12M100 69q8 6 0 12M100 82q8 6 0 12M120 50q8 6 0 12M120 63q8 6 0 12M120 76q8 6 0 12M140 56q8 6 0 12M140 69q8 6 0 12M140 82q8 6 0 12M160 50q8 6 0 12M160 63q8 6 0 12M160 76q8 6 0 12" fill="none" stroke="#d9543c" stroke-width="2.500" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/bolti.svg
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="120" viewBox="0 0 256 120">
<path d="M196 60L246 24Q236 60 246 98z" fill="#7c8f63"/><path d="M96 26Q130 0 168 26L160 42H104zM112 96Q132 116 154 98L148 86H116z" fill="#7c8f63"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q180 104 112 104Q40 106 8 62z" fill="#b9c4a0"/><path d="M8 62Q40 16 112 18Q180 20 206 60Q150 44 104 46Q50 48 8 62z" fill="#5f7350"/><path d="M66 32Q86 62 66 92" fill="none" stroke="#14202e" stroke-width="3.500" stroke-linecap="round"/><path d="M84 70Q110 66 116 82Q100 92 84 82z" fill="#7c8f63"/><circle cx="40" cy="52" r="7.500" fill="#fff"/><circle cx="39" cy="52" r="4" fill="#14202e"/><path d="M10 68q12 4 20 0" stroke="#14202e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M96 24V98M122 20V102M148 22V98" stroke="#5f7350" stroke-width="7" opacity=".55"/>
</svg>
~~~

~~~svg images/shrimp.svg
<svg xmlns="http://www.w3.org/2000/svg" width="256" height="120" viewBox="0 0 256 120">
<g fill="none" stroke="#f0785f" stroke-linecap="round"><path d="M44 60Q20 30 60 22M44 58Q8 44 30 14" stroke-width="3"/><path d="M84 84l-10 18M108 88l-6 20M132 88l0 20M154 82l6 18" stroke-width="4"/></g><path d="M40 62Q60 30 120 32Q200 34 204 84Q204 100 190 104Q184 78 150 72Q110 92 72 82Q48 78 40 62z" fill="#f59a83"/><path d="M96 34Q92 60 104 84M124 32Q122 56 130 80M150 36Q148 54 156 72M176 46Q168 62 176 82" stroke="#d9543c" stroke-width="3.500" fill="none"/><path d="M186 100L212 92L206 108L222 116L190 116z" fill="#f0785f"/><circle cx="62" cy="54" r="5" fill="#14202e"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<rect width="48" height="48" rx="24" fill="#ffd84a"/><path d="M6 25Q16 12 28 14Q36 16 39 24L45 16V33L39 26Q34 36 24 36Q12 36 6 25z" fill="#14202e"/><circle cx="15" cy="23" r="2.500" fill="#ffd84a"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[widgets.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd widgets
ni css/widgets.css
code .
~~~

~~~bash
cd widgets
touch css/widgets.css
code .
~~~

**٣. جرّب العمود قبل ما تكتب.** افتح [[index.html]]، واسحب الركن اللي تحت على شمال العمود المنقّط، أو دوس «ضيق» و «واسع». العمود بيتغيّر، والـ widgets اللي جواه مبتحسّش بحاجة.

**٤. سطر واحد قبل أي حاجة:** [[.widget { container-type: inline-size; }]]. ده اللي بيخلّي [[@container]] يلاقي حد يسأله.

**٥. widget widget.** اكتب الشكل الضيق الأول من غير أي شرط، وبعده [[@container (inline-size > …)]] للشكل الواسع. وبعد كل واحد جرّب التلات عروض.`,
          done: R`وانت بتسحب عرض العمود كل widget بيتقلب شكله لوحده، ومفيش ولا media query جوه [[widgets.css]]، ومفيش [[resize]] listener في JavaScript، والـ widget الفاضي مختفي. و «باقي في التلاجة» في الشريط الجانبي رقمه أصغر من «مبيعات النهارده»، مع إن الاتنين نفس الكلاس.`,
          sol: R`~~~css css/widgets.css
/* the widgets: no media queries in this file. Each one is a container and changes with its own width */
.widget {
  container-type: inline-size;

  /* an empty widget (a list with no items) is not shown at all */
  &:has(ul):not(:has(li)) { display: none; }
}

/* 1. stat: the number follows the widget's width (cqi = 1% of the container) */
.stat {
  & .stat__num { font-size: clamp(1.6rem, 12cqi, 3.2rem); font-weight: 800; line-height: 1.2; font-variant-numeric: tabular-nums; }
  & .stat__delta { color: #0b6b4f; font-weight: 700; }
  /* the rule is for a CHILD: a container query never styles the container itself
     (it asks the nearest container ABOVE the element, and .stat has none) */
  @container (inline-size > 22rem) {
    & .stat__body { display: flex; justify-content: space-between; align-items: end; }
  }
}

/* 2. orders: a stacked list when narrow, a table-like row when wide */
.orders {
  & ul { display: grid; gap: 0.5rem; }
  & li { display: grid; grid-template-columns: auto 1fr; gap: 0 0.75rem; padding: 0.5rem 0.7rem; background: #eef6f9; }
  & .tag { grid-column: 1 / -1; justify-self: start; padding: 0 0.6rem; background: #1b2b3d; color: #fff; font-size: 0.85rem; line-height: 1.8; }
  @container (inline-size > 22rem) {
    & li { grid-template-columns: 4rem 1fr auto 5.5rem; align-items: center; }
    & .tag { grid-column: auto; justify-self: stretch; text-align: center; }
  }
}

/* 3. customer: stacked and centered when narrow, side by side when wider */
.customer {
  & .customer__body { display: grid; justify-items: center; gap: 0.5rem 1rem; text-align: center; }
  & .avatar { display: grid; place-items: center; width: 3.5rem; aspect-ratio: 1; border-radius: 50%; background: #f0785f; color: #14202e; font-size: 1.5rem; font-weight: 800; }
  & .customer__name { font-size: 1.2rem; font-weight: 800; }
  & .customer__meta { color: #47596b; }
  @container (inline-size > 18rem) {
    & .customer__body { grid-template-columns: auto 1fr; justify-items: start; align-items: center; text-align: start; }
  }
}

/* 4. chart: horizontal bars when narrow, vertical columns when there is room */
.chart {
  & .bars { display: grid; gap: 0.5rem; }
  & li { display: grid; grid-template-columns: 3.75rem 1fr 2.5rem; align-items: center; gap: 0.5rem; }
  & li::before { content: ""; grid-column: 2; grid-row: 1; height: 1rem; width: calc(var(--v) * 1%); background: #f0785f; }
  & span { grid-column: 1; grid-row: 1; color: #47596b; }
  & b { grid-column: 3; grid-row: 1; }
  @container (inline-size > 30rem) {
    & .bars { grid-template-columns: repeat(5, 1fr); align-items: end; height: 13rem; }
    & li { grid-template-columns: 1fr; grid-template-rows: 1fr auto auto; gap: 0.2rem; height: 100%; justify-items: center; }
    & li::before { grid-column: 1; grid-row: 1; align-self: end; width: 60%; height: calc(var(--v) * 1%); }
    & span { grid-row: 3; }
    & b { grid-column: 1; grid-row: 2; }
  }
}
~~~

~~~view 760 1500 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سوق النهارده | الشبكة</title>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/board.css">
<link rel="stylesheet" href="css/widgets.css">
</head>
<body>
<div class="app">
  <aside class="side">
    <a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">الشبكة</a>
    <nav aria-label="اللوحة">
      <a href="#w1">المبيعات</a>
      <a href="#w2">الطلبات</a>
      <a href="#w3">الزباين</a>
      <a href="#w4">الأسبوع</a>
      <a href="#prices">أسعار النهارده</a>
    </nav>
    <section class="widget stat" aria-labelledby="w0">
      <h2 id="w0">باقي في التلاجة</h2>
      <div class="stat__body">
        <p class="stat__num">٣١٥ كيلو</p>
        <p class="stat__delta">يكفّوا لحد الخميس</p>
      </div>
    </section>
  </aside>

  <main class="board">
    <header class="head">
      <h1>سوق النهارده</h1>
      <p>المزاد قفل الساعة ٦ الصبح. ده اللي اتباع من ساعتها.</p>
      <img src="images/catch.svg" alt="" width="1200" height="130">
    </header>

    <fieldset class="sizes">
      <legend>عرض العمود الأول</legend>
      <label><input type="radio" name="w" value="s"> ضيق</label>
      <label><input type="radio" name="w" value="m"> وسط</label>
      <label><input type="radio" name="w" value="l"> واسع</label>
      <label><input type="radio" name="w" value="free" checked> اسحبه من الركن</label>
    </fieldset>

    <div class="cols">
      <div class="col col--resizable">
        <section class="widget stat" aria-labelledby="w1">
          <h2 id="w1">مبيعات النهارده</h2>
          <div class="stat__body">
            <p class="stat__num">٤٨٬٢٠٠ ج</p>
            <p class="stat__delta">↑ ٨٪ عن امبارح</p>
          </div>
        </section>
        <section class="widget orders" aria-labelledby="w2">
          <h2 id="w2">آخر الطلبات</h2>
          <ul>
            <li><b>#٤١٢٠</b><span>مطعم المينا</span><span>٣٬٤٠٠ ج</span><span class="tag">في الطريق</span></li>
            <li><b>#٤١١٩</b><span>كشك أم رحمة</span><span>١٬٢٠٠ ج</span><span class="tag">بيتوزن</span></li>
            <li><b>#٤١١٨</b><span>فندق الشط</span><span>٨٬٩٠٠ ج</span><span class="tag">اتسلّم</span></li>
          </ul>
        </section>
        <p class="pull" aria-hidden="true">الركن بيتسحب</p>
      </div>
      <div class="col">
        <section class="widget customer" aria-labelledby="w3">
          <h2 id="w3">زبون الشهر</h2>
          <div class="customer__body">
            <span class="avatar" aria-hidden="true">ف</span>
            <div><p class="customer__name">فندق الشط</p><p class="customer__meta">٢٣ طلب · زبون من ٢٠٢٤</p></div>
          </div>
        </section>
        <section class="widget chart" aria-labelledby="w4">
          <h2 id="w4">كام كيلو في الأسبوع</h2>
          <ol class="bars">
            <li style="--v: 40"><span>السبت</span><b>٤٠٠</b></li>
            <li style="--v: 65"><span>الحد</span><b>٦٥٠</b></li>
            <li style="--v: 52"><span>الاتنين</span><b>٥٢٠</b></li>
            <li style="--v: 80"><span>التلات</span><b>٨٠٠</b></li>
            <li style="--v: 33"><span>الأربع</span><b>٣٣٠</b></li>
          </ol>
        </section>
        <section class="widget orders" aria-labelledby="w5">
          <h2 id="w5">طلبات مرتجعة</h2>
          <ul></ul>
        </section>
      </div>
    </div>

    <section class="prices" id="prices" aria-labelledby="prices-t">
      <h2 id="prices-t">سعر الكيلو النهارده</h2>
      <ul>
        <li><img src="images/mullet.svg" alt="" width="256" height="120"><b>بوري</b><span>٢٢٠ ج</span></li>
        <li><img src="images/bream.svg" alt="" width="256" height="120"><b>دنيس</b><span>٣٩٠ ج</span></li>
        <li><img src="images/bolti.svg" alt="" width="256" height="120"><b>بلطي</b><span>٩٥ ج</span></li>
        <li><img src="images/shrimp.svg" alt="" width="256" height="120"><b>جمبري</b><span>٥٤٠ ج</span></li>
      </ul>
    </section>
  </main>
</div>
</body>
</html>
~~~

**هتشوف إيه:** سمك على تلج، وتحته عمودين، وعنوان كل widget يافطة سعر صفرا. دوس «ضيق»: الرقم الكبير بيصغر والنسبة بتنزل تحته، وكل طلب بيبقى تلات سطور. وفي نفس اللحظة العمود التاني وسع، فالرسم بتاعه اتقلب من أعمدة نايمة لأعمدة واقفة. دوس «واسع» والعكس بيحصل.

**كل widget container:** [[container-type: inline-size]]، و [[@container (inline-size > 22rem)]] بيسأل عن عرض الـ widget نفسه مش الشاشة. نفس الـ widget في عمود ضيق أو في صفحة واسعة بيظبط نفسه، من غير ما يعرف هيتحط فين. والدليل قدامك: [[.stat]] في الشريط الجانبي رقمه 25.6px، ونفسها في العمود 42.9px، على نفس الشاشة وفي نفس اللحظة. الـ media query عمرها ما تعرف تعمل ده.

**غلطة كبيرة سهل تقع فيها:** [[.stat { @container (…) { display: grid } }]]. الـ [[@container]] **عمره ما بيغيّر الـ container نفسه**: بيسأل عن أقرب container **فوق** العنصر، و [[.stat]] مفيش فوقه container. التصليح إن فيه [[div.stat__body]] جواه، وهو اللي بيتغيّر.

**التجربة: نفس القاعدة على تلات عناصر:**

| العنصر | اتغيّر؟ |
|---|---|
| الـ container نفسه | لأ: لسه [[block]] وأحمر |
| ابنه | آه: بقى أزرق |
| نفس العنصر جوه container تاني | آه: [[grid]] وأزرق |

**العرض اللي بيتسأل عنه هو عرض المحتوى:** العمود الوسط 416px، بس [[.stat]] من جوه 358px بعد الـ padding والحدود. فـ [[22rem]] (352px) لسه متحققة بالعافية. لو كتبت الشرط على عرض العمود اللي بتشوفه في DevTools، هتستغرب ليه مش شغال.

**[[cqi]]:** ١٪ من عرض الـ container. [[clamp(1.6rem, 12cqi, 3.2rem)]] = الرقم بيكبر مع الـ widget، وعنده أقل وأكبر.

**[[&:has(ul):not(:has(li))]]:** «طلبات مرتجعة» لستتها فاضية، فالـ widget كله اختفى بيافطته. أول ما ينزل فيها [[<li>]] هترجع لوحدها.

**كله nesting:** [[&]] جوه الـ rule بدل ما تكرر [[.orders li]] و [[.orders .tag]].

**السحب مش لكل الناس:** [[resize]] مبيشتغلش بالكيبورد، وصعب على اللمس. عشان كده [[board.css]] فيه نفس العروض كاختيارات radio بـ [[:has()]]. وفيها [[!important]] لسبب واحد: السحب بيكتب [[style="width: 266px"]] على العنصر نفسه، والـ inline style بيكسب أي ملف. من غيرها الاختيارات كانت هتبطل تشتغل بعد أول سحبة.

**القياس على Chrome 159، شاشة 1200:**

| العمود الأول | [[.stat]] | صف الطلب | الزبون | الرسم (في العمود التاني) |
|---|---|---|---|---|
| ضيق 240px | 25.6px، والنسبة تحت الرقم | عمودين | الصورة جنب الاسم | أعمدة واقفة (597px) |
| وسط 416px | 42.9px، والنسبة جنبه | ٤ أعمدة | الصورة جنب الاسم | أعمدة نايمة (421px) |
| واسع 672px | 51.2px (الحد الأقصى) | ٤ أعمدة | الصورة جنب الاسم | نزل تحت، وأعمدة واقفة (857px) |
| مسحوب لـ 266px | 25.6px، والنسبة تحته | عمودين | الصورة جنب الاسم | أعمدة واقفة (571px) |

والزبون بيبقى صورته فوق اسمه لما الـ widget يبقى أضيق من 18rem: افتح الصفحة على عرض 768 وهتشوفه.

~~~text
display (empty widget):  none
@media in widgets.css:   0
scripts:                 0
axe:                     0
HTML validator:          مفيش رسايل
~~~

**الـ CSS validator** مبيعرفش لسه [[container-type]] و [[@container]] و [[cqi]]، فهيعلّم عليهم. المتصفحات كلها بتدعمهم من فبراير ٢٠٢٣.` },
        { lvl: "متوسط",
          dir: "seo-course",
          t: R`باكدج SEO لصفحة كورس`,
          site: 1,
          pic: "seo-course",
          what: R`«نقلة» مدرسة شطرنج (متخيلة)، وصفحة أول كورس عندها جاهزة، بس الـ [[<head>]] بتاعها فاضي: جوجل وواتساب مش هيعرفوا يقولوا عنها كلمة. بيانات الكورس في [[course.json]]، والصفحة في [[template.html]]. اكتب الباقي بـ Node:
• [[build.mjs]]: بيقرا الاتنين ويكتب [[index.html]]، وفيها title و description و canonical و hreflang للنسختين و Open Graph و Twitter card و JSON-LD من نوع Course. وجوه الـ JSON-LD كل [[<]] بيتحوّل لـ [[\u003c]] قبل ما يتحط في الـ script.
• [[og-card.html]] و [[make-og.mjs]]: صفحة مقاسها 1200×630، وسكربت بيصوّرها بـ Playwright ويطلّع [[og.png]].
• [[check-seo.mjs]]: بيقرا الـ HTML ويطبع أي tag ناقص أو أطول من اللازم.
من درس meta و Open Graph.`,
          tree: R`seo-course/ | فولدر المشروع
  course.json | بيانات الكورس: الاسم والوصف والسعر. جاهز | المصدر الوحيد. الاسم بيظهر في ٦ أماكن في الصفحة، ولو كتبته ٦ مرات بإيدك واحد منهم هيتنسي
  template.html | جسم الصفحة، ومكان الـ tags معلّم بـ [[<!-- seo -->]]. جاهز
  build.mjs | بيجمع الاتنين. انت اللي بتكتبه
  index.html | الصفحة النهائية. بيكتبها build.mjs، ومتعدّلهاش بإيدك
  check-seo.mjs | بيفتّش على الـ tags. انت اللي بتكتبه
  og-card.html | تصميم صورة المشاركة. انت اللي بتكتبه | HTML مش صورة: تغيّر العنوان في سطر وتصوّر من جديد
  make-og.mjs | بيصوّر الكارت. انت اللي بتكتبه
  og.png | الصورة، ناتج make-og.mjs | على الموقع الحقيقي مكانها [[/og/chess-from-zero.png]]
  attack.mjs | بيجرّب وصف فيه [[</script>]]. انت اللي بتكتبه
  css/ | شكل الصفحة
    page.css | جاهز ومتلمسهوش
  images/ | الرسومات، جاهزة | صورة المشاركة بتستعمل نفس الرقعة ونفس اللوجو
    board.svg | الرقعة
    move.svg | النقلة، بتظهر مع الحل
    coach.svg | المدرّبة
    pawn.svg | العسكري
    rook.svg | الطابية
    bishop.svg | الفيل
    knight.svg | الحصان
    queen.svg | الوزير
    king.svg | الملك
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه جسم الصفحة وبيانات الكورس والرسومات. ناقص السكربتات وكارت المشاركة. دي الملفات لو عايز تقراها:

~~~json course.json
{
  "site": "https://naqla.example",
  "slug": "chess-from-zero",
  "name": "شطرنج من الصفر لأول بطولة",
  "description": "كورس عملي بالعربي: من حركة كل قطعة لحد خطة كاملة للدور. ٢٤ درس، و ١٢٠ مسألة بحلولها، ومباراة كل أسبوع مع المدرّبة.",
  "provider": "نقلة",
  "language": "ar",
  "price": "600",
  "currency": "EGP",
  "hours": 12,
  "level": "Beginner"
}
~~~

~~~html template.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- seo -->
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
</head>
<body>
<a class="skip" href="#course">روح للكورس</a>
<header class="top">
  <a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">{{provider}}</a>
  <nav aria-label="الصفحة">
    <a href="#units">المنهج</a>
    <a href="#coach">المدرّبة</a>
    <a href="#ask">أسئلة</a>
    <a class="cta" href="#join">اشترك</a>
  </nav>
</header>

<main id="course">
  <section class="hero">
    <div class="hero__words">
      <h1>{{name}}</h1>
      <p class="lead">{{description}}</p>
      <p class="buy"><a class="btn" href="#join">اشترك بـ {{price}} جنيه</a> <span>{{hours}} ساعة، وبتاخدها على مهلك</span></p>
    </div>
    <figure class="hero__board">
      <div class="board"><img src="images/board.svg" alt="رقعة شطرنج: الأبيض عنده طابية على a1 وملكه على g1، والملك الأسود على g8 محبوس ورا تلات عساكر" width="840" height="840"><img class="move" src="images/move.svg" alt="" width="840" height="840"></div>
      <figcaption><b>الأبيض يلعب ويكش مات في نقلة. شايفها؟</b>
        <details><summary>وريني الحل</summary><p>الطابية من a1 لـ a8. الملك محبوس ورا عساكره، ومفيش قطعة تقدر تقف في السكة.</p></details>
      </figcaption>
    </figure>
  </section>

  <section class="can" aria-labelledby="can-t">
    <h2 id="can-t">بعد آخر درس هتقدر</h2>
    <ul>
      <li>تلعب دور كامل من غير ما تسأل «القطعة دي بتتحرك إزاي؟»</li>
      <li>تشوف التهديد قبل ما يحصل بنقلتين.</li>
      <li>تفتح أي دور بخطة، مش بنقلات عشوائية.</li>
      <li>تكسب بملك وطابية ضد ملك لوحده، كل مرة.</li>
    </ul>
  </section>

  <section class="units" id="units" aria-labelledby="units-t">
    <h2 id="units-t">المنهج: ست وحدات، وكل وحدة بقطعة</h2>
    <ol>
      <li><img src="images/pawn.svg" alt="" width="100" height="100"><details open><summary>العسكري والرقعة <span>٤ دروس · ساعة ونص</span></summary><p>أسامي المربعات، وحركة العسكري والأكل بالجنب، والترقية، وأول مباراة بالعساكر بس.</p></details></li>
      <li><img src="images/rook.svg" alt="" width="100" height="100"><details><summary>الطابية والخطوط المفتوحة <span>٤ دروس · ساعتين</span></summary><p>الخط المفتوح، والصف السابع، والكش مات على الصف الأخير، زي المسألة اللي فوق.</p></details></li>
      <li><img src="images/bishop.svg" alt="" width="100" height="100"><details><summary>الفيل والوتر <span>٤ دروس · ساعتين</span></summary><p>فيل على كل لون، والتسمير، والفيل المحبوس ورا عساكره.</p></details></li>
      <li><img src="images/knight.svg" alt="" width="100" height="100"><details><summary>الحصان والشوكة <span>٤ دروس · ساعتين</span></summary><p>القطعة الوحيدة اللي بتنط، وإزاي تهدد حاجتين بنقلة واحدة.</p></details></li>
      <li><img src="images/queen.svg" alt="" width="100" height="100"><details><summary>الوزير والهجوم <span>٤ دروس · ساعتين</span></summary><p>إمتى يخرج وإمتى يستنى، والكش مات بمساعدة قطعة تانية.</p></details></li>
      <li><img src="images/king.svg" alt="" width="100" height="100"><details><summary>الملك ونهاية الدور <span>٤ دروس · ساعتين ونص</span></summary><p>التبييت، والملك في الآخر قطعة هجوم، وإزاي توصّل عسكري للترقية.</p></details></li>
    </ol>
  </section>

  <section class="coach" id="coach" aria-labelledby="coach-t">
    <img src="images/coach.svg" alt="ريم وهي قاعدة ورا رقعة شطرنج" width="520" height="560">
    <div>
      <h2 id="coach-t">ريم الشافعي، المدرّبة</h2>
      <p>بتدرّب مبتدئين من ٢٠١٤، وأغلبهم كانوا فاكرين إن الشطرنج محتاج حد ذكي أوي. رأيها إنه محتاج حد بيراجع أدواره.</p>
      <blockquote><p>«بعد كل درس بنلعب دور ونقف عند أول غلطة. الغلطة دي هي الدرس اللي بعده.»</p></blockquote>
      <p>كل خميس بتلعب مع المجموعة في وقت واحد، وبتبعت لكل واحد نقلة كان ممكن يعملها أحسن.</p>
    </div>
  </section>

  <section class="ask" id="ask" aria-labelledby="ask-t">
    <h2 id="ask-t">قبل ما تشترك</h2>
    <dl>
      <div><dt>لازم أشتري رقعة؟</dt><dd>لأ، الرقعة جوه الدرس. بس اللعب على رقعة حقيقية بيثبّت أسرع.</dd></div>
      <div><dt>أنا بعرف الحركات، أبدأ منين؟</dt><dd>من وحدة الحصان. وفيه اختبار ٥ دقايق في الأول بيقولك.</dd></div>
      <div><dt>ولو ماعجبنيش؟</dt><dd>أول وحدة، ولو مش مناسبة فلوسك بترجع كلها.</dd></div>
    </dl>
  </section>

  <section class="join" id="join" aria-labelledby="join-t">
    <h2 id="join-t">دورك</h2>
    <form action="index.html#join">
      <label for="mail">الإيميل</label>
      <input id="mail" name="mail" type="email" autocomplete="email" required dir="ltr">
      <button class="btn">اشترك بـ {{price}} جنيه</button>
    </form>
    <p>هنبعتلك الدرس الأول قبل ما تدفع.</p>
  </section>
</main>
<footer class="foot"><p>{{provider}}، مدرسة شطرنج متخيلة في مثال.</p></footer>
</body>
</html>
~~~

~~~css css/page.css
/* ready, leave it as it is. This project is about the head of the page, and this file never touches the head */
:root { --ink: #10131f; --ivory: #f7efdc; --blue: #2647c8; --orange: #ff8a3c; --quiet: #4b4f5f; }
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.7; color: var(--ink); background: var(--ivory); }
h1, h2, p, ul, ol, dl, dd, figure, blockquote { margin: 0; padding: 0; }
ul, ol { list-style: none; }
img { display: block; max-width: 100%; height: auto; }
a { color: inherit; }
h1, h2 { line-height: 1.25; text-wrap: balance; }
h2 { font-size: clamp(1.6rem, 1.2rem + 1.7vw, 2.4rem); font-weight: 800; }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
summary { cursor: pointer; }
.skip { position: absolute; inset-block-start: 0.5rem; inset-inline-start: 1rem; z-index: 5; padding: 0.4rem 1rem; background: var(--ink); color: #fff; translate: 0 -5rem; }
.skip:focus { translate: 0; }

.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.25rem 1.5rem; padding: 0.75rem max(clamp(1rem, 4vw, 2rem), 50vw - 36rem); }
.logo { display: inline-flex; align-items: center; gap: 0.7rem; font-size: 1.6rem; font-weight: 800; text-decoration: none; }
.top nav { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 1.4rem; font-weight: 600; }
.top nav a { padding-block: 0.35rem; text-decoration: none; }
.top nav a:hover { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 0.4em; }
.top nav .cta { padding-inline: 1.2rem; background: var(--ink); color: #fff; }
.btn { display: inline-block; padding: 0.75rem 1.6rem; border: 0; background: var(--ink); color: #fff; font: inherit; font-size: 1.1rem; font-weight: 800; text-decoration: none; cursor: pointer; }
.btn:hover { background: var(--blue); }

.hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 33rem); align-items: center; gap: 2rem clamp(1.5rem, 5vw, 4.5rem); padding: 1.75rem max(clamp(1rem, 4vw, 2rem), 50vw - 36rem); background: var(--orange); }
.hero h1 { font-size: clamp(2.2rem, 1.3rem + 3.6vw, 4rem); font-weight: 800; }
.lead { margin-block: 1rem 1.5rem; font-size: 1.2rem; }
.buy { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.25rem; font-weight: 600; }
.hero__board { display: grid; justify-items: center; gap: 0.6rem; }
.board { position: relative; width: min(100%, 31rem); }
.move { position: absolute; inset: 0; visibility: hidden; }
.hero__board:has(details[open]) .move { visibility: visible; }
figcaption { width: min(100%, 31rem); }
figcaption b { font-size: 1.1rem; }
figcaption summary { width: fit-content; font-weight: 700; text-decoration: underline; text-underline-offset: 0.3em; }

.can, .units, .coach, .ask { max-width: 76rem; margin-inline: auto; padding: clamp(2.5rem, 6vw, 4.5rem) clamp(1rem, 4vw, 2rem) 0; }
.can ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(26rem, 100%), 1fr)); gap: 0 3rem; margin-block-start: 1rem; border-block-start: 4px solid var(--ink); }
.can li { padding-block: 0.9rem; border-block-end: 1px solid #c9bd9d; font-size: 1.15rem; }

.units ol { margin-block-start: 1.25rem; }
.units li { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: start; gap: 1.25rem; border-block-start: 2px solid var(--ink); }
.units li:last-child { border-block-end: 2px solid var(--ink); }
.units li > img { width: 5.5rem; }
.units details { padding-block: 1.45rem; }
.units summary { font-size: 1.35rem; font-weight: 800; }
.units summary span { margin-inline-start: 0.75rem; color: var(--quiet); font-size: 1rem; font-weight: 600; }
.units p { margin-block-start: 0.35rem; font-size: 1.08rem; }

.coach { display: grid; grid-template-columns: minmax(0, 26rem) minmax(0, 1fr); align-items: center; gap: 2rem clamp(1.5rem, 5vw, 4rem); }
.coach p { margin-block-start: 0.9rem; font-size: 1.12rem; }
.coach blockquote { margin-block-start: 1.2rem; padding-inline-start: 1.25rem; border-inline-start: 6px solid var(--orange); font-weight: 700; }
.coach blockquote p { font-size: 1.35rem; }

.ask { padding-block-end: clamp(2.5rem, 6vw, 4.5rem); }
.ask dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(18rem, 100%), 1fr)); gap: 1.25rem 3rem; margin-block-start: 1.1rem; }
.ask dt { font-size: 1.18rem; font-weight: 800; }

.join { padding: clamp(2.5rem, 6vw, 4rem) max(clamp(1rem, 4vw, 2rem), 50vw - 36rem); background: conic-gradient(#1f3bb0 25%, var(--blue) 0 50%, #1f3bb0 0 75%, var(--blue) 0) 0 0 / 9rem 9rem; color: #fff; }
.join form { display: flex; flex-wrap: wrap; align-items: end; gap: 0.75rem; margin-block: 1rem 0.75rem; }
.join label { flex-basis: 100%; font-weight: 700; }
.join input { flex: 0 1 24rem; min-width: 0; padding: 0.7rem 1rem; border: 3px solid #fff; background: #fff; color: var(--ink); font: inherit; font-size: 1.1rem; }
.join .btn { background: var(--orange); color: var(--ink); border: 3px solid var(--orange); }
.join .btn:hover { background: #fff; border-color: #fff; }
.join :focus-visible { outline-color: #fff; }
.foot { padding: 1.25rem 1rem; background: var(--ink); color: #fff; text-align: center; }

@media (max-width: 56rem) {
  .hero, .coach { grid-template-columns: minmax(0, 1fr); }
  .coach img { width: min(100%, 22rem); }
}
@media (max-width: 30rem) {
  .top nav { gap: 0.25rem 1rem; font-size: 0.95rem; }
  .units li { gap: 0.9rem; }
  .units li > img { width: 4rem; }
  .units summary span { display: block; margin: 0; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
~~~

~~~svg images/board.svg
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="840" viewBox="0 0 840 840">
<rect width="840" height="840" fill="#10131f"/><g transform="translate(20 20)"><rect width="800" height="800" fill="#f7efdc"/><path d="M100 0h100v100h-100zM300 0h100v100h-100zM500 0h100v100h-100zM700 0h100v100h-100zM0 100h100v100h-100zM200 100h100v100h-100zM400 100h100v100h-100zM600 100h100v100h-100zM100 200h100v100h-100zM300 200h100v100h-100zM500 200h100v100h-100zM700 200h100v100h-100zM0 300h100v100h-100zM200 300h100v100h-100zM400 300h100v100h-100zM600 300h100v100h-100zM100 400h100v100h-100zM300 400h100v100h-100zM500 400h100v100h-100zM700 400h100v100h-100zM0 500h100v100h-100zM200 500h100v100h-100zM400 500h100v100h-100zM600 500h100v100h-100zM100 600h100v100h-100zM300 600h100v100h-100zM500 600h100v100h-100zM700 600h100v100h-100zM0 700h100v100h-100zM200 700h100v100h-100zM400 700h100v100h-100zM600 700h100v100h-100z" fill="#2647c8"/>
<g transform="translate(600 0) scale(1)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M46 4H54V12H62V20H54V29H46V20H38V12H46z"/><path d="M50 30C62 30 66 24 78 30C92 38 82 58 70 66V74H30V66C18 58 8 38 22 30C34 24 38 30 50 30z"/><path d="M23 75H77V91H23z"/></g><g stroke="none" fill="#f7efdc"><path d="M30 60h40v5H30z"/></g></g>
<g transform="translate(500 100) scale(1)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#f7efdc"></g></g>
<g transform="translate(600 100) scale(1)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#f7efdc"></g></g>
<g transform="translate(700 100) scale(1)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#f7efdc"></g></g>
<g transform="translate(700 300) scale(1)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M14 26L33 48L36 16L50 44L64 16L67 48L86 26L74 74H26z"/><circle cx="14" cy="22" r="6"/><circle cx="36" cy="12" r="6"/><circle cx="64" cy="12" r="6"/><circle cx="86" cy="22" r="6"/><path d="M23 75H77V91H23z"/></g><g stroke="none" fill="#f7efdc"><path d="M27 62h46v5H27z"/></g></g>
<g transform="translate(100 300) scale(1)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#f7efdc"></g></g>
<g transform="translate(600 700) scale(1)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M46 4H54V12H62V20H54V29H46V20H38V12H46z"/><path d="M50 30C62 30 66 24 78 30C92 38 82 58 70 66V74H30V66C18 58 8 38 22 30C34 24 38 30 50 30z"/><path d="M23 75H77V91H23z"/></g><g stroke="none" fill="#10131f"><path d="M30 60h40v5H30z"/></g></g>
<g transform="translate(500 600) scale(1)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#10131f"></g></g>
<g transform="translate(600 600) scale(1)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#10131f"></g></g>
<g transform="translate(700 500) scale(1)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#10131f"></g></g>
<g transform="translate(0 700) scale(1)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M27 14H39V22H45V14H55V22H61V14H73V36L66 42L69 74H31L34 42L27 36z"/><path d="M22 75H78V91H22z"/></g><g stroke="none" fill="#10131f"><path d="M34 42h32v5H34z"/></g></g>
<g transform="translate(400 400) scale(1)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#10131f"></g></g></g>
</svg>
~~~

~~~svg images/move.svg
<svg xmlns="http://www.w3.org/2000/svg" width="840" height="840" viewBox="0 0 840 840">
<g transform="translate(20 20)"><path d="M0 0h100v100H0z" fill="#ff8a3c"/><path d="M50 700V190" stroke="#ff8a3c" stroke-width="16" stroke-dasharray="2 34" stroke-linecap="round"/><path d="M22 160L50 108L78 160z" fill="#ff8a3c"/><g transform="translate(0 0) scale(1)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M27 14H39V22H45V14H55V22H61V14H73V36L66 42L69 74H31L34 42L27 36z"/><path d="M22 75H78V91H22z"/></g><g stroke="none" fill="#10131f"><path d="M34 42h32v5H34z"/></g></g></g>
</svg>
~~~

~~~svg images/coach.svg
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="560" viewBox="0 0 520 560">
<rect width="520" height="560" fill="#2647c8"/><path d="M0 0h130v140H0zM260 0h130v140H260zM130 140h130v140H130zM390 140h130v140H390zM0 280h130v140H0zM260 280h130v140H260z" fill="#1b36a3"/>
<path d="M70 470C70 360 150 322 260 322S450 360 450 470z" fill="#ff8a3c"/><path d="M158 200C150 90 210 52 262 52S376 92 364 204C360 264 376 300 396 340C330 384 192 384 126 340C146 300 162 262 158 200z" fill="#10131f"/><path d="M196 196C190 122 224 100 262 100S334 122 328 196C324 252 296 284 262 284S200 252 196 196z" fill="#e2a87e"/><path d="M190 172C196 104 230 92 262 92S328 104 334 172C312 132 288 122 262 122S212 132 190 172z" fill="#2a3042"/><g fill="none" stroke="#10131f" stroke-linecap="round"><path d="M216 172q14 -8 28 -2M280 170q14 -6 28 2" stroke-width="5"/><path d="M242 236q20 14 40 0" stroke-width="5"/><path d="M262 190v22" stroke="#c78a60" stroke-width="5"/></g><circle cx="230" cy="190" r="5" fill="#10131f"/><circle cx="294" cy="190" r="5" fill="#10131f"/>
<path d="M0 456H520V560H0z" fill="#f7efdc"/><path d="M0 456H520V470H0z" fill="#10131f"/><path d="M0 470h65v45h-65zM65 515h65v45h-65zM130 470h65v45h-65zM195 515h65v45h-65zM260 470h65v45h-65zM325 515h65v45h-65zM390 470h65v45h-65zM455 515h65v45h-65z" fill="#2647c8"/>
<g transform="translate(66 374) scale(1.02)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M34 74C36 58 48 52 46 42C38 50 28 50 22 56C14 54 12 46 18 40C22 30 28 20 40 14L42 5L52 12C74 16 82 40 78 74z"/><path d="M26 75H82V91H26z"/></g><g stroke="none" fill="#10131f"><circle cx="40" cy="28" r="3.500"/></g></g><g transform="translate(190 384) scale(0.92)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M27 14H39V22H45V14H55V22H61V14H73V36L66 42L69 74H31L34 42L27 36z"/><path d="M22 75H78V91H22z"/></g><g stroke="none" fill="#f7efdc"><path d="M34 42h32v5H34z"/></g></g><g transform="translate(396 392) scale(0.86)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#10131f"></g></g>
</svg>
~~~

~~~svg images/pawn.svg
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#f7efdc"/><g transform="translate(12 9) scale(0.76)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="34" r="15"/><path d="M36 50H64L59 57Q60 70 71 78H29Q40 70 41 57z"/><path d="M24 78H76V91H24z"/></g><g stroke="none" fill="#f7efdc"></g></g>
</svg>
~~~

~~~svg images/rook.svg
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#2647c8"/><g transform="translate(12 9) scale(0.76)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M27 14H39V22H45V14H55V22H61V14H73V36L66 42L69 74H31L34 42L27 36z"/><path d="M22 75H78V91H22z"/></g><g stroke="none" fill="#10131f"><path d="M34 42h32v5H34z"/></g></g>
</svg>
~~~

~~~svg images/bishop.svg
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#f7efdc"/><g transform="translate(12 9) scale(0.76)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><circle cx="50" cy="10" r="6"/><path d="M50 15C70 30 74 46 62 58L66 74H34L38 58C26 46 30 30 50 15z"/><path d="M24 75H76V91H24z"/></g><g stroke="none" fill="#f7efdc"><path d="M48 26h4v24h-4zM42 36h16v4H42z"/></g></g>
</svg>
~~~

~~~svg images/knight.svg
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#2647c8"/><g transform="translate(12 9) scale(0.76)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M34 74C36 58 48 52 46 42C38 50 28 50 22 56C14 54 12 46 18 40C22 30 28 20 40 14L42 5L52 12C74 16 82 40 78 74z"/><path d="M26 75H82V91H26z"/></g><g stroke="none" fill="#10131f"><circle cx="40" cy="28" r="3.500"/></g></g>
</svg>
~~~

~~~svg images/queen.svg
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#f7efdc"/><g transform="translate(12 9) scale(0.76)" fill="#10131f" stroke="#f7efdc" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M14 26L33 48L36 16L50 44L64 16L67 48L86 26L74 74H26z"/><circle cx="14" cy="22" r="6"/><circle cx="36" cy="12" r="6"/><circle cx="64" cy="12" r="6"/><circle cx="86" cy="22" r="6"/><path d="M23 75H77V91H23z"/></g><g stroke="none" fill="#f7efdc"><path d="M27 62h46v5H27z"/></g></g>
</svg>
~~~

~~~svg images/king.svg
<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
<rect width="100" height="100" fill="#2647c8"/><g transform="translate(12 9) scale(0.76)" fill="#fff" stroke="#10131f" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"><g><path d="M46 4H54V12H62V20H54V29H46V20H38V12H46z"/><path d="M50 30C62 30 66 24 78 30C92 38 82 58 70 66V74H30V66C18 58 8 38 22 30C34 24 38 30 50 30z"/><path d="M23 75H77V91H23z"/></g><g stroke="none" fill="#10131f"><path d="M30 60h40v5H30z"/></g></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<rect width="48" height="48" fill="#2647c8"/><path d="M0 0h24v24H0zM24 24h24v24H24z" fill="#1b36a3"/><g transform="translate(3 3) scale(.42)" fill="#fff"><path d="M34 74C36 58 48 52 46 42C38 50 28 50 22 56C14 54 12 46 18 40C22 30 28 20 40 14L42 5L52 12C74 16 82 40 78 74z"/><path d="M26 75H82V91H26z"/></g>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[seo-course.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd seo-course
ni build.mjs, check-seo.mjs, og-card.html, make-og.mjs, attack.mjs
code .
~~~

~~~bash
cd seo-course
touch build.mjs check-seo.mjs og-card.html make-og.mjs attack.mjs
code .
~~~

**٣. نزّل Playwright جوه الفولدر.** بنستعمل [[playwright-core]] وهو بيشغّل Chrome اللي على جهازك، فمفيش متصفح تاني هينزل:

~~~bash
npm i --no-save playwright-core
~~~

**٤. ابدأ بـ [[build.mjs]] من غير أي tag.** يقرا [[template.html]]، ويبدّل [[{{name}}]] و [[{{price}}]] وأخواتهم من [[course.json]]، ويكتب [[index.html]]. افتحها: لازم تلاقي صفحة الكورس كاملة.

**٥. بعدها tag tag مكان [[<!-- seo -->]].** اللي ظاهر في الصفحة مش هيتغيّر خالص. عشان تشوف شغلك: [[Ctrl+U]].

**٦. الـ checker قبل الـ JSON-LD.** لما يقولك «ناقص» على حاجة وبعدها تختفي لما تكتبها، هتبقى واثق إنه شغال بجد.`,
          done: R`السكربت بيطلّع صفر مشاكل، و Schema Markup Validator بيقرا الـ Course من غير errors، ومعاينة الكارت في أداة زي Sharing Debugger بتعرض الصورة والعنوان، ولو حطيت [[</script>]] جوه وصف الكورس الصفحة مبتتكسرش.`,
          sol: R`الدومين [[naqla.example]] (الـ [[.example]] محجوز للأمثلة، مش موقع حقيقي).

~~~js build.mjs
// node build.mjs : course.json + template.html → index.html, with every SEO tag written from the course data
import fs from "node:fs";
import { fileURLToPath } from "node:url";

// text that goes inside HTML: & and " and < can't stay as they are
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// a number in the page is read by people: 600 becomes ٦٠٠. The tags and the JSON-LD keep 600, they are read by programs
const show = v => /^\d+$/.test(v) ? Number(v).toLocaleString("ar-EG") : esc(v);

export function render(c, template, { safe = true } = {}) {
  const url = $__bt$__{c.site}/ar/courses/$__{c.slug}/$__bt;
  const urlEn = $__bt$__{c.site}/en/courses/$__{c.slug}/$__bt;

  const jsonld = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.name,
    description: c.description,
    inLanguage: c.language,
    url,
    provider: { "@type": "Organization", name: c.provider, sameAs: c.site },
    offers: { "@type": "Offer", category: c.price === "0" ? "Free" : "Paid", price: c.price, priceCurrency: c.currency },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: $__btPT$__{c.hours}H$__bt },
    educationalLevel: c.level,
  };
  // inside <script> the browser only looks for "</script". Turning every < into \u003c means it can never appear,
  // and JSON reads \u003c back as <, so the data stays the same
  let ld = JSON.stringify(jsonld, null, 2);
  if (safe) ld = ld.replace(/</g, "\\u003c");

  const head = $__bt<title>$__{esc(c.name)} | $__{esc(c.provider)}</title>
<meta name="description" content="$__{esc(c.description)}">
<link rel="canonical" href="$__{url}">
<link rel="alternate" hreflang="ar" href="$__{url}">
<link rel="alternate" hreflang="en" href="$__{urlEn}">
<link rel="alternate" hreflang="x-default" href="$__{urlEn}">

<meta property="og:type" content="website">
<meta property="og:site_name" content="$__{esc(c.provider)}">
<meta property="og:locale" content="ar_EG">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="$__{esc(c.name)}">
<meta property="og:description" content="$__{esc(c.description)}">
<meta property="og:url" content="$__{url}">
<meta property="og:image" content="$__{c.site}/og/$__{c.slug}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="$__{esc(c.name)}">
<meta name="twitter:card" content="summary_large_image">

<script type="application/ld+json">
$__{ld}
</script>$__bt;

  // the function form of replace: a "$&" inside the data would mean something special to the string form
  return template
    .replace("<!-- seo -->", () => head)
    .replace(/\{\{(\w+)\}\}/g, (_, key) => show(c[key]));
}

// only when it is run by name, not when attack.mjs imports render()
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const course = JSON.parse(fs.readFileSync("course.json", "utf8"));
  const page = render(course, fs.readFileSync("template.html", "utf8"));
  fs.writeFileSync("index.html", page);
  console.log("index.html: " + Buffer.byteLength(page) + " bytes");
}
~~~

~~~js check-seo.mjs
// node check-seo.mjs [page.html] : prints every SEO tag that is missing, too long, or broken. Exit 1 if any
import fs from "node:fs";
import { chromium } from "playwright-core";

const file = process.argv[2] || "index.html";
const b = await chromium.launch({ channel: "chrome" });
const page = await b.newPage();
await page.route("**/*", r => r.abort());               // read the HTML only: no CSS, no images, no network
await page.setContent(fs.readFileSync(file, "utf8"));

const problems = await page.evaluate(() => {
  const out = [];
  const meta = (attr, v) => document.querySelector($__btmeta[$__{attr}="$__{v}"]$__bt)?.content;
  const abs = u => /^https:\/\//.test(u || "");
  const len = (label, s, min, max) => {
    if (!s) return out.push(label + ": ناقص");
    const n = [...s].length;
    if (n < min || n > max) out.push($__bt$__{label}: $__{n} حرف (المناسب $__{min} لـ $__{max})$__bt);
  };

  len("title", document.title, 15, 60);
  len("meta description", meta("name", "description"), 70, 160);

  const canonical = document.querySelector('link[rel="canonical"]')?.href;
  if (!abs(canonical)) out.push("canonical: ناقص أو مش لينك كامل بـ https");
  for (const lang of ["ar", "en", "x-default"]) {
    const h = document.querySelector($__btlink[rel="alternate"][hreflang="$__{lang}"]$__bt)?.href;
    if (!abs(h)) out.push($__bthreflang $__{lang}: ناقص$__bt);
  }
  const self = document.querySelector($__btlink[rel="alternate"][hreflang="$__{document.documentElement.lang}"]$__bt)?.href;
  if (self && self !== canonical) out.push("hreflang للغة الصفحة لازم يشاور على نفس الصفحة (canonical)");

  for (const p of ["og:type", "og:title", "og:description", "og:url", "og:image", "og:image:alt"]) if (!meta("property", p)) out.push(p + ": ناقص");
  if (meta("property", "og:url") && meta("property", "og:url") !== canonical) out.push("og:url مختلف عن canonical");
  if (!abs(meta("property", "og:image"))) out.push("og:image لازم لينك كامل (المواقع التانية مبتعرفش تكمّل لينك نسبي)");
  if (meta("property", "og:image:width") !== "1200" || meta("property", "og:image:height") !== "630") out.push("og:image مقاسها مش 1200×630");
  if (!meta("name", "twitter:card")) out.push("twitter:card: ناقص");

  // JSON-LD: it has to parse, and it has to be ONE script (a "</script" inside the data splits it in two)
  const lds = [...document.querySelectorAll('script[type="application/ld+json"]')];
  if (lds.length !== 1) out.push($__btJSON-LD: متوقع script واحد ولقيت $__{lds.length}$__bt);
  const scripts = document.querySelectorAll("script:not([type])").length;
  if (scripts) out.push($__btفيه $__{scripts} script عادي في الصفحة (اتفتح من جوه الـ JSON-LD؟)$__bt);
  for (const s of lds) {
    let data;
    try { data = JSON.parse(s.textContent); } catch (e) { out.push("JSON-LD مش JSON سليم: " + e.message.slice(0, 60)); continue; }
    if (data["@type"] === "Course") {
      for (const k of ["name", "description"]) if (!data[k]) out.push("Course: " + k + " ناقص");
      if (!data.provider?.name) out.push("Course: provider.name ناقص");
    }
  }
  return out;
});
await b.close();

if (problems.length) { console.log(file + ": " + problems.length + " مشكلة\n- " + problems.join("\n- ")); process.exitCode = 1; }
else console.log(file + ": مفيش مشاكل");
~~~

~~~html og-card.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>صورة المشاركة</title>
<style>
  /* exactly the size social sites show: 1200 × 630 */
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
  body { box-sizing: border-box; position: relative; padding: 64px 72px; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; color: #10131f; background: #ff8a3c; }
  .name { display: flex; align-items: center; gap: 20px; margin: 0; font-size: 44px; font-weight: 800; }
  h1 { width: 560px; margin: 56px 0 28px; font-size: 80px; line-height: 1.2; font-weight: 800; }
  .facts { margin: 0; font-size: 34px; font-weight: 700; }
  /* the corner of the board where the mate happens, cut by the edge of the picture */
  .board { position: absolute; left: -390px; top: -20px; width: 900px; }
</style>
</head>
<body>
  <img class="board" src="images/board.svg" alt="">
  <p class="name"><img src="images/logo.svg" alt="" width="72" height="72">نقلة</p>
  <h1>شطرنج من الصفر لأول بطولة</h1>
  <p class="facts">٢٤ درس · ١٢٠ مسألة</p>
</body>
</html>
~~~

~~~js make-og.mjs
// node make-og.mjs : og-card.html → og.png at exactly 1200 × 630
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";

const b = await chromium.launch({ channel: "chrome" });
const page = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL("og-card.html").href);
await page.screenshot({ path: "og.png" });
await b.close();

// a PNG keeps its size at bytes 16..23 (width, then height)
const png = fs.readFileSync("og.png");
console.log("og.png: " + png.readUInt32BE(16) + "×" + png.readUInt32BE(20) + "، " + Math.round(png.length / 1024) + "KB");
~~~

~~~js attack.mjs
// node attack.mjs : a course description that carries </script>, with the escape and without it, opened in Chrome
import fs from "node:fs";
import { chromium } from "playwright-core";
import { render } from "./build.mjs";

const template = fs.readFileSync("template.html", "utf8");
const course = JSON.parse(fs.readFileSync("course.json", "utf8"));
course.description = "كورس شطرنج </script><script>alert(1)</script> للمبتدئين، ومعاه مسائل وحلولها ومباراة كل أسبوع مع المدرّبة.";

const b = await chromium.launch({ channel: "chrome" });
for (const safe of [true, false]) {
  const page = await b.newPage();
  const seen = [];
  page.on("dialog", d => { seen.push("alert «" + d.message() + "»"); d.dismiss(); });
  await page.setContent(render(course, template, { safe }));
  const ld = await page.evaluate(() => {
    try { return "JSON-LD سليم، ووصفه: " + JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent).description.slice(0, 48); }
    catch (e) { return "JSON-LD اتكسر: " + e.message; }
  });
  console.log((safe ? "مع \\u003c" : "من غيره ") + " | " + (seen.join("، ") || "مفيش alert") + " | " + ld);
  if (!safe) fs.writeFileSync("attack.html", render(course, template, { safe }));   // for check-seo.mjs to look at. Delete it after
  await page.close();
}
await b.close();
~~~

~~~bash الترمنال
node build.mjs
node make-og.mjs
node check-seo.mjs
node attack.mjs
~~~

~~~view 760 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>شطرنج من الصفر لأول بطولة | نقلة</title>
<meta name="description" content="كورس عملي بالعربي: من حركة كل قطعة لحد خطة كاملة للدور. ٢٤ درس، و ١٢٠ مسألة بحلولها، ومباراة كل أسبوع مع المدرّبة.">
<link rel="canonical" href="https://naqla.example/ar/courses/chess-from-zero/">
<link rel="alternate" hreflang="ar" href="https://naqla.example/ar/courses/chess-from-zero/">
<link rel="alternate" hreflang="en" href="https://naqla.example/en/courses/chess-from-zero/">
<link rel="alternate" hreflang="x-default" href="https://naqla.example/en/courses/chess-from-zero/">

<meta property="og:type" content="website">
<meta property="og:site_name" content="نقلة">
<meta property="og:locale" content="ar_EG">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="شطرنج من الصفر لأول بطولة">
<meta property="og:description" content="كورس عملي بالعربي: من حركة كل قطعة لحد خطة كاملة للدور. ٢٤ درس، و ١٢٠ مسألة بحلولها، ومباراة كل أسبوع مع المدرّبة.">
<meta property="og:url" content="https://naqla.example/ar/courses/chess-from-zero/">
<meta property="og:image" content="https://naqla.example/og/chess-from-zero.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="شطرنج من الصفر لأول بطولة">
<meta name="twitter:card" content="summary_large_image">

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "شطرنج من الصفر لأول بطولة",
  "description": "كورس عملي بالعربي: من حركة كل قطعة لحد خطة كاملة للدور. ٢٤ درس، و ١٢٠ مسألة بحلولها، ومباراة كل أسبوع مع المدرّبة.",
  "inLanguage": "ar",
  "url": "https://naqla.example/ar/courses/chess-from-zero/",
  "provider": {
    "@type": "Organization",
    "name": "نقلة",
    "sameAs": "https://naqla.example"
  },
  "offers": {
    "@type": "Offer",
    "category": "Paid",
    "price": "600",
    "priceCurrency": "EGP"
  },
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": "Online",
    "courseWorkload": "PT12H"
  },
  "educationalLevel": "Beginner"
}
</script>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
</head>
<body>
<a class="skip" href="#course">روح للكورس</a>
<header class="top">
  <a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">نقلة</a>
  <nav aria-label="الصفحة">
    <a href="#units">المنهج</a>
    <a href="#coach">المدرّبة</a>
    <a href="#ask">أسئلة</a>
    <a class="cta" href="#join">اشترك</a>
  </nav>
</header>

<main id="course">
  <section class="hero">
    <div class="hero__words">
      <h1>شطرنج من الصفر لأول بطولة</h1>
      <p class="lead">كورس عملي بالعربي: من حركة كل قطعة لحد خطة كاملة للدور. ٢٤ درس، و ١٢٠ مسألة بحلولها، ومباراة كل أسبوع مع المدرّبة.</p>
      <p class="buy"><a class="btn" href="#join">اشترك بـ ٦٠٠ جنيه</a> <span>١٢ ساعة، وبتاخدها على مهلك</span></p>
    </div>
    <figure class="hero__board">
      <div class="board"><img src="images/board.svg" alt="رقعة شطرنج: الأبيض عنده طابية على a1 وملكه على g1، والملك الأسود على g8 محبوس ورا تلات عساكر" width="840" height="840"><img class="move" src="images/move.svg" alt="" width="840" height="840"></div>
      <figcaption><b>الأبيض يلعب ويكش مات في نقلة. شايفها؟</b>
        <details><summary>وريني الحل</summary><p>الطابية من a1 لـ a8. الملك محبوس ورا عساكره، ومفيش قطعة تقدر تقف في السكة.</p></details>
      </figcaption>
    </figure>
  </section>

  <section class="can" aria-labelledby="can-t">
    <h2 id="can-t">بعد آخر درس هتقدر</h2>
    <ul>
      <li>تلعب دور كامل من غير ما تسأل «القطعة دي بتتحرك إزاي؟»</li>
      <li>تشوف التهديد قبل ما يحصل بنقلتين.</li>
      <li>تفتح أي دور بخطة، مش بنقلات عشوائية.</li>
      <li>تكسب بملك وطابية ضد ملك لوحده، كل مرة.</li>
    </ul>
  </section>

  <section class="units" id="units" aria-labelledby="units-t">
    <h2 id="units-t">المنهج: ست وحدات، وكل وحدة بقطعة</h2>
    <ol>
      <li><img src="images/pawn.svg" alt="" width="100" height="100"><details open><summary>العسكري والرقعة <span>٤ دروس · ساعة ونص</span></summary><p>أسامي المربعات، وحركة العسكري والأكل بالجنب، والترقية، وأول مباراة بالعساكر بس.</p></details></li>
      <li><img src="images/rook.svg" alt="" width="100" height="100"><details><summary>الطابية والخطوط المفتوحة <span>٤ دروس · ساعتين</span></summary><p>الخط المفتوح، والصف السابع، والكش مات على الصف الأخير، زي المسألة اللي فوق.</p></details></li>
      <li><img src="images/bishop.svg" alt="" width="100" height="100"><details><summary>الفيل والوتر <span>٤ دروس · ساعتين</span></summary><p>فيل على كل لون، والتسمير، والفيل المحبوس ورا عساكره.</p></details></li>
      <li><img src="images/knight.svg" alt="" width="100" height="100"><details><summary>الحصان والشوكة <span>٤ دروس · ساعتين</span></summary><p>القطعة الوحيدة اللي بتنط، وإزاي تهدد حاجتين بنقلة واحدة.</p></details></li>
      <li><img src="images/queen.svg" alt="" width="100" height="100"><details><summary>الوزير والهجوم <span>٤ دروس · ساعتين</span></summary><p>إمتى يخرج وإمتى يستنى، والكش مات بمساعدة قطعة تانية.</p></details></li>
      <li><img src="images/king.svg" alt="" width="100" height="100"><details><summary>الملك ونهاية الدور <span>٤ دروس · ساعتين ونص</span></summary><p>التبييت، والملك في الآخر قطعة هجوم، وإزاي توصّل عسكري للترقية.</p></details></li>
    </ol>
  </section>

  <section class="coach" id="coach" aria-labelledby="coach-t">
    <img src="images/coach.svg" alt="ريم وهي قاعدة ورا رقعة شطرنج" width="520" height="560">
    <div>
      <h2 id="coach-t">ريم الشافعي، المدرّبة</h2>
      <p>بتدرّب مبتدئين من ٢٠١٤، وأغلبهم كانوا فاكرين إن الشطرنج محتاج حد ذكي أوي. رأيها إنه محتاج حد بيراجع أدواره.</p>
      <blockquote><p>«بعد كل درس بنلعب دور ونقف عند أول غلطة. الغلطة دي هي الدرس اللي بعده.»</p></blockquote>
      <p>كل خميس بتلعب مع المجموعة في وقت واحد، وبتبعت لكل واحد نقلة كان ممكن يعملها أحسن.</p>
    </div>
  </section>

  <section class="ask" id="ask" aria-labelledby="ask-t">
    <h2 id="ask-t">قبل ما تشترك</h2>
    <dl>
      <div><dt>لازم أشتري رقعة؟</dt><dd>لأ، الرقعة جوه الدرس. بس اللعب على رقعة حقيقية بيثبّت أسرع.</dd></div>
      <div><dt>أنا بعرف الحركات، أبدأ منين؟</dt><dd>من وحدة الحصان. وفيه اختبار ٥ دقايق في الأول بيقولك.</dd></div>
      <div><dt>ولو ماعجبنيش؟</dt><dd>أول وحدة، ولو مش مناسبة فلوسك بترجع كلها.</dd></div>
    </dl>
  </section>

  <section class="join" id="join" aria-labelledby="join-t">
    <h2 id="join-t">دورك</h2>
    <form action="index.html#join">
      <label for="mail">الإيميل</label>
      <input id="mail" name="mail" type="email" autocomplete="email" required dir="ltr">
      <button class="btn">اشترك بـ ٦٠٠ جنيه</button>
    </form>
    <p>هنبعتلك الدرس الأول قبل ما تدفع.</p>
  </section>
</main>
<footer class="foot"><p>نقلة، مدرسة شطرنج متخيلة في مثال.</p></footer>
</body>
</html>
~~~

**وصورة المشاركة:**

~~~view 330 200 og.png (‏1200×630، وهنا أصغر)
<!doctype html><html lang="ar"><head><meta charset="utf-8"><title>og</title><style>body{margin:0;display:grid;place-items:center;background:#d9d2c0}img{max-width:100%;height:auto;display:block}</style></head><body><img src="data:image/jpeg;base64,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" alt="صورة المشاركة: رقعة شطرنج، وجنبها «شطرنج من الصفر لأول بطولة»" width="600" height="315"></body></html>
~~~

**هتشوف إيه:** صفحة كورس شطرنج برتقاني في أزرق، وفيها مسألة «كش مات في نقلة» تتحل. وصورة مشاركة من نفس الرقعة. المهم مش ظاهر: الـ [[<head>]].

**كل tag بيعمل إيه:**
- **[[canonical]]:** «النسخة الأصلية من الصفحة دي هنا»، عشان لو اتفتحت بـ [[?utm=…]] متتعدّش صفحة تانية.
- **[[hreflang]]:** النسخة العربي والإنجليزي، و [[x-default]] للي لغته مش واحدة منهم. ونسخة لغة الصفحة لازم تشاور على نفسها (الـ checker بيتأكد).
- **Open Graph و [[twitter:card]]:** الكارت اللي بيظهر لما حد يشارك اللينك. [[og:image]] لينك كامل بـ https: المواقع التانية مبتعرفش تكمّل لينك نسبي. و 1200×630 هو المقاس اللي أغلبهم بيعرضه من غير قص.
- **JSON-LD من نوع Course:** بيقول للبرامج إن دي صفحة كورس، ومين بيقدّمه، وسعره، ومدته ([[PT12H]] = ١٢ ساعة بصيغة ISO 8601).

**أهم سطر في المشروع: [[ld.replace(/</g, "\\u003c")]].** المتصفح جوه [[<script>]] بيدوّر على [[</script]] بس، من غير ما يفهم JSON. لو وصف الكورس فيه [[</script><script>alert(1)</script>]]، الـ JSON-LD بيتقفل في النص، والسكربت التاني **بيشتغل**. [[\u003c]] هو [[<]] في JSON، فالبيانات نفسها مبتتغيرش، بس [[</script]] مبيظهرش أبدًا. و [[attack.mjs]] بيجرّب الاتنين في Chrome: من غير الـ escape، [[alert(1)]] اشتغل فعلًا.

**ليه [[replace("<!-- seo -->", () => head)]] بدالة:** في [[replace]] العادية [[$&]] و [[$1]] ليهم معنى خاص جوه النص الجديد. سعر مكتوب «$1» في الوصف كان هيختفي. الدالة بترجّع النص زي ما هو.

**رقم للناس ورقم للبرامج:** السعر في الصفحة «٦٠٠» من [[toLocaleString("ar-EG")]]، وفي الـ JSON-LD [[600]]. البرامج مش مطلوب منها تفهم الأرقام العربية.

**الـ [[<title>]] في مكان واحد:** [[template.html]] لوحده الـ validator بيشتكي إنه من غير [[<title>]]، وده مقصود: القالب مش صفحة، الصفحة هي [[index.html]].

~~~text node build.mjs && node make-og.mjs && node check-seo.mjs && node attack.mjs
index.html: 8861 bytes
og.png: 1200×630، 35KB
index.html: مفيش مشاكل
مع \u003c | مفيش alert | JSON-LD سليم، ووصفه: كورس شطرنج </script><script>alert(1)</script> لل
من غيره  | alert «1» | JSON-LD اتكسر: Unterminated string in JSON at position 128 (line 6 column 30)
~~~

والـ checker على ملف بايظ، عشان نتأكد إنه بيمسك:

~~~text
node check-seo.mjs attack.html      ← النسخة اللي من غير escape
attack.html: 2 مشكلة
- فيه 1 script عادي في الصفحة (اتفتح من جوه الـ JSON-LD؟)
- JSON-LD مش JSON سليم: Unterminated string in JSON at position 128 (line 6 column 3
exit code: 1

node check-seo.mjs                  ← بعد ما طوّلت الاسم وقصّرت الوصف في course.json
index.html: 2 مشكلة
- title: 77 حرف (المناسب 15 لـ 60)
- meta description: 11 حرف (المناسب 70 لـ 160)
exit code: 1
~~~

**جوجل مش هيعرض كارت مخصوص للصفحة دي، وده مش غلط عندك.** جوجل كان بيعرض معلومات الكورس الواحد (Course info)، ووقّفها في سبتمبر ٢٠٢٥. اللي فاضل هو قايمة كورسات: محتاجة ٣ كورسات على الأقل، وصفحة بتجمعهم بـ [[ItemList]]، ومتاحة بالإنجليزي بس. فـ Rich Results Test على الصفحة دي لوحدها مش المقياس. اختبر الـ JSON-LD على Schema Markup Validator (‏validator.schema.org): بيقولك البيانات سليمة ولا لأ، بغض النظر جوجل هيعرضها ولا لأ.

**اللي ماتعملش:** Schema Markup Validator و Sharing Debugger محتاجين إيدك: الأول بتلصق فيه الكود، والتاني محتاج الصفحة على لينك عام، وهي هنا محلية. اللي اتعمل: الـ checker بيتأكد إن الـ JSON سليم وفيه [[name]] و [[description]] و [[provider]]. وصفحة axe صفر، والـ validator على [[index.html]] مفيش رسايل.

**قبل ما ترفع:** الموقع محتاج [[index.html]] و [[css/]] و [[images/]] و [[og.png]] بس. الباقي أدوات بتفضل عندك.

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>شطرنج من الصفر لأول بطولة | نقلة</title>
<meta name="description" content="كورس عملي بالعربي: من حركة كل قطعة لحد خطة كاملة للدور. ٢٤ درس، و ١٢٠ مسألة بحلولها، ومباراة كل أسبوع مع المدرّبة.">
<link rel="canonical" href="https://naqla.example/ar/courses/chess-from-zero/">
<link rel="alternate" hreflang="ar" href="https://naqla.example/ar/courses/chess-from-zero/">
<link rel="alternate" hreflang="en" href="https://naqla.example/en/courses/chess-from-zero/">
<link rel="alternate" hreflang="x-default" href="https://naqla.example/en/courses/chess-from-zero/">

<meta property="og:type" content="website">
<meta property="og:site_name" content="نقلة">
<meta property="og:locale" content="ar_EG">
<meta property="og:locale:alternate" content="en_US">
<meta property="og:title" content="شطرنج من الصفر لأول بطولة">
<meta property="og:description" content="كورس عملي بالعربي: من حركة كل قطعة لحد خطة كاملة للدور. ٢٤ درس، و ١٢٠ مسألة بحلولها، ومباراة كل أسبوع مع المدرّبة.">
<meta property="og:url" content="https://naqla.example/ar/courses/chess-from-zero/">
<meta property="og:image" content="https://naqla.example/og/chess-from-zero.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="شطرنج من الصفر لأول بطولة">
<meta name="twitter:card" content="summary_large_image">

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "شطرنج من الصفر لأول بطولة",
  "description": "كورس عملي بالعربي: من حركة كل قطعة لحد خطة كاملة للدور. ٢٤ درس، و ١٢٠ مسألة بحلولها، ومباراة كل أسبوع مع المدرّبة.",
  "inLanguage": "ar",
  "url": "https://naqla.example/ar/courses/chess-from-zero/",
  "provider": {
    "@type": "Organization",
    "name": "نقلة",
    "sameAs": "https://naqla.example"
  },
  "offers": {
    "@type": "Offer",
    "category": "Paid",
    "price": "600",
    "priceCurrency": "EGP"
  },
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": "Online",
    "courseWorkload": "PT12H"
  },
  "educationalLevel": "Beginner"
}
</script>
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/page.css">
</head>
<body>
<a class="skip" href="#course">روح للكورس</a>
<header class="top">
  <a class="logo" href="index.html"><img src="images/logo.svg" alt="" width="44" height="44">نقلة</a>
  <nav aria-label="الصفحة">
    <a href="#units">المنهج</a>
    <a href="#coach">المدرّبة</a>
    <a href="#ask">أسئلة</a>
    <a class="cta" href="#join">اشترك</a>
  </nav>
</header>

<main id="course">
  <section class="hero">
    <div class="hero__words">
      <h1>شطرنج من الصفر لأول بطولة</h1>
      <p class="lead">كورس عملي بالعربي: من حركة كل قطعة لحد خطة كاملة للدور. ٢٤ درس، و ١٢٠ مسألة بحلولها، ومباراة كل أسبوع مع المدرّبة.</p>
      <p class="buy"><a class="btn" href="#join">اشترك بـ ٦٠٠ جنيه</a> <span>١٢ ساعة، وبتاخدها على مهلك</span></p>
    </div>
    <figure class="hero__board">
      <div class="board"><img src="images/board.svg" alt="رقعة شطرنج: الأبيض عنده طابية على a1 وملكه على g1، والملك الأسود على g8 محبوس ورا تلات عساكر" width="840" height="840"><img class="move" src="images/move.svg" alt="" width="840" height="840"></div>
      <figcaption><b>الأبيض يلعب ويكش مات في نقلة. شايفها؟</b>
        <details><summary>وريني الحل</summary><p>الطابية من a1 لـ a8. الملك محبوس ورا عساكره، ومفيش قطعة تقدر تقف في السكة.</p></details>
      </figcaption>
    </figure>
  </section>

  <section class="can" aria-labelledby="can-t">
    <h2 id="can-t">بعد آخر درس هتقدر</h2>
    <ul>
      <li>تلعب دور كامل من غير ما تسأل «القطعة دي بتتحرك إزاي؟»</li>
      <li>تشوف التهديد قبل ما يحصل بنقلتين.</li>
      <li>تفتح أي دور بخطة، مش بنقلات عشوائية.</li>
      <li>تكسب بملك وطابية ضد ملك لوحده، كل مرة.</li>
    </ul>
  </section>

  <section class="units" id="units" aria-labelledby="units-t">
    <h2 id="units-t">المنهج: ست وحدات، وكل وحدة بقطعة</h2>
    <ol>
      <li><img src="images/pawn.svg" alt="" width="100" height="100"><details open><summary>العسكري والرقعة <span>٤ دروس · ساعة ونص</span></summary><p>أسامي المربعات، وحركة العسكري والأكل بالجنب، والترقية، وأول مباراة بالعساكر بس.</p></details></li>
      <li><img src="images/rook.svg" alt="" width="100" height="100"><details><summary>الطابية والخطوط المفتوحة <span>٤ دروس · ساعتين</span></summary><p>الخط المفتوح، والصف السابع، والكش مات على الصف الأخير، زي المسألة اللي فوق.</p></details></li>
      <li><img src="images/bishop.svg" alt="" width="100" height="100"><details><summary>الفيل والوتر <span>٤ دروس · ساعتين</span></summary><p>فيل على كل لون، والتسمير، والفيل المحبوس ورا عساكره.</p></details></li>
      <li><img src="images/knight.svg" alt="" width="100" height="100"><details><summary>الحصان والشوكة <span>٤ دروس · ساعتين</span></summary><p>القطعة الوحيدة اللي بتنط، وإزاي تهدد حاجتين بنقلة واحدة.</p></details></li>
      <li><img src="images/queen.svg" alt="" width="100" height="100"><details><summary>الوزير والهجوم <span>٤ دروس · ساعتين</span></summary><p>إمتى يخرج وإمتى يستنى، والكش مات بمساعدة قطعة تانية.</p></details></li>
      <li><img src="images/king.svg" alt="" width="100" height="100"><details><summary>الملك ونهاية الدور <span>٤ دروس · ساعتين ونص</span></summary><p>التبييت، والملك في الآخر قطعة هجوم، وإزاي توصّل عسكري للترقية.</p></details></li>
    </ol>
  </section>

  <section class="coach" id="coach" aria-labelledby="coach-t">
    <img src="images/coach.svg" alt="ريم وهي قاعدة ورا رقعة شطرنج" width="520" height="560">
    <div>
      <h2 id="coach-t">ريم الشافعي، المدرّبة</h2>
      <p>بتدرّب مبتدئين من ٢٠١٤، وأغلبهم كانوا فاكرين إن الشطرنج محتاج حد ذكي أوي. رأيها إنه محتاج حد بيراجع أدواره.</p>
      <blockquote><p>«بعد كل درس بنلعب دور ونقف عند أول غلطة. الغلطة دي هي الدرس اللي بعده.»</p></blockquote>
      <p>كل خميس بتلعب مع المجموعة في وقت واحد، وبتبعت لكل واحد نقلة كان ممكن يعملها أحسن.</p>
    </div>
  </section>

  <section class="ask" id="ask" aria-labelledby="ask-t">
    <h2 id="ask-t">قبل ما تشترك</h2>
    <dl>
      <div><dt>لازم أشتري رقعة؟</dt><dd>لأ، الرقعة جوه الدرس. بس اللعب على رقعة حقيقية بيثبّت أسرع.</dd></div>
      <div><dt>أنا بعرف الحركات، أبدأ منين؟</dt><dd>من وحدة الحصان. وفيه اختبار ٥ دقايق في الأول بيقولك.</dd></div>
      <div><dt>ولو ماعجبنيش؟</dt><dd>أول وحدة، ولو مش مناسبة فلوسك بترجع كلها.</dd></div>
    </dl>
  </section>

  <section class="join" id="join" aria-labelledby="join-t">
    <h2 id="join-t">دورك</h2>
    <form action="index.html#join">
      <label for="mail">الإيميل</label>
      <input id="mail" name="mail" type="email" autocomplete="email" required dir="ltr">
      <button class="btn">اشترك بـ ٦٠٠ جنيه</button>
    </form>
    <p>هنبعتلك الدرس الأول قبل ما تدفع.</p>
  </section>
</main>
<footer class="foot"><p>نقلة، مدرسة شطرنج متخيلة في مثال.</p></footer>
</body>
</html>
~~~` },
        { lvl: "كبير",
          dir: "hero-lab",
          t: R`معمل الـ hero`,
          site: 1,
          pic: "hero-lab",
          what: R`«طيّارة» ورشة بتعمل طيّارات ورق (متخيلة)، ومحتارة تبدأ موقعها إزاي. المعمل فيه ٤ أشكال hero، كل واحد على مسرح، وتحته: بيتحرك بإيه، وبيكلّف كام، وشكله إيه لو الميزة مش موجودة. الأربعة جاهزين وواقفين. حرّكهم في [[css/heroes.css]]:
• زرار حده بيلف بـ [[@property --angle]]، وجنبه حلقة بتتملي لحد ٧٢٪.
• لوجو بيعدّي عليه نور: اللوجو [[mask]]، والـ gradient اللي وراه بيتحرك بـ [[@property --sweep]].
• سطوح وطيّارات وسحاب، كل طبقة بسرعة، بـ [[animation-timeline: view()]] ومن غير JavaScript.
• كروت بـ container queries، وفلتر بـ [[:has()]].
كل ميزة جديدة ليها بديل سليم، و reduced motion، وكله nesting وتوكنز. بيجمع الوحدة دي مع الحركة والأداء.`,
          tree: R`hero-lab/ | فولدر المعمل
  index.html | الأربع heroes وجدول المتصفحات. جاهزة | كل hero في section لوحده، عشان تقيس وتشيل واحد من غير ما التاني يحس
  css/ | ملفات الشكل، في ملفين
    lab.css | المعمل والتوكنز والأربعة وهما واقفين. جاهز ومتلمسهوش | ده الـ fallback نفسه: الصفحة سليمة بيه لوحده
    heroes.css | الحركة. انت اللي بتعمله | امسحه والصفحة لسه شغالة
  images/ | الرسومات، جاهزة
    kite.svg | الطيّارة الكبيرة
    logo.svg | اللوجو، بلون واحد وفتحات: الـ mask عايز الشكل بس
    layer-far.svg | الطبقة البعيدة: شمس وسحاب
    layer-mid.svg | الطبقة الوسط: الطيّارات
    layer-near.svg | الطبقة القريبة: السطوح
    k-hex.svg | كارت المسدّسة
    k-diamond.svg | كارت الماسة
    k-delta.svg | كارت الجناح
    k-box.svg | كارت الصندوق`,
          ready: R`الفولدر فيه المعمل كله ما عدا [[css/heroes.css]]. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>معمل الـ hero: «طيّارة»</title>
<meta name="description" content="أربع أشكال hero لنفس المنتج، وتحت كل واحد: بيتحرك بإيه، وبيكلّف كام، وشكله إيه لو الميزة مش موجودة.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/lab.css">
<link rel="stylesheet" href="css/heroes.css">
</head>
<body>
<div class="lab">
  <aside class="rail">
    <h1>معمل الـ hero</h1>
    <p>نفس المنتج، بأربع بدايات. انزل وشوف كل واحدة على مسرحها.</p>
    <nav aria-label="الأشكال">
      <a href="#cta"><b>١</b> زرار وحلقة</a>
      <a href="#logo"><b>٢</b> لوجو ونور</a>
      <a href="#layers"><b>٣</b> طبقات</a>
      <a href="#cards"><b>٤</b> كروت وفلتر</a>
      <a href="#support"><b>؟</b> شغالة فين</a>
    </nav>
    <fieldset class="ruler">
      <legend>عرض المسرح</legend>
      <label><input type="radio" name="w" value="full" checked> كامل</label>
      <label><input type="radio" name="w" value="768"> 768</label>
      <label><input type="radio" name="w" value="390"> 390</label>
    </fieldset>
  </aside>

  <main>
    <section class="bench" id="cta" aria-labelledby="t1">
      <h2 id="t1"><b>١</b> زرار وحلقة</h2>
      <div class="stage hero hero--cta">
        <div class="hero__words">
          <h3>طيّارة ورق تطير من أول مرة</h3>
          <p>ورق وتلات عيدان وديل. بنعملها بإيدينا، وبنجرّب كل واحدة على السطح قبل ما تتباع.</p>
          <div class="cta-row">
            <span class="cta"><a href="#cards">اختار طيّارتك</a></span>
            <div class="ring" role="img" aria-label="الهوا النهارده مناسب بنسبة ٧٢٪"><span aria-hidden="true">٧٢٪</span></div>
            <p class="ring-note" aria-hidden="true">الهوا النهارده<br>مناسب للطيران</p>
          </div>
        </div>
        <img src="images/kite.svg" alt="" width="520" height="560">
      </div>
      <dl class="notes">
        <div><dt>بيتحرك بـ</dt><dd><code>@property --angle</code> و <code>--p</code></dd></div>
        <div><dt>التكلفة</dt><dd>رسم كل frame، على حتتين صغيرين</dd></div>
        <div><dt>لو مش موجودة</dt><dd>حد ملوّن واقف، وحلقة على ٧٢٪</dd></div>
      </dl>
    </section>

    <section class="bench" id="logo" aria-labelledby="t2">
      <h2 id="t2"><b>٢</b> لوجو ونور</h2>
      <div class="stage hero hero--logo">
        <div class="logo-box">
          <img class="logo-img" src="images/logo.svg" alt="" width="120" height="150">
          <span class="logo-sweep" aria-hidden="true"></span>
        </div>
        <div>
          <h3>طيّارة</h3>
          <p>ورش صغيرة، وسما كبيرة.</p>
        </div>
      </div>
      <dl class="notes">
        <div><dt>بيتحرك بـ</dt><dd><code>@property --sweep</code> جوه <code>mask</code></dd></div>
        <div><dt>التكلفة</dt><dd>رسم كل frame، بمساحة اللوجو</dd></div>
        <div><dt>لو مش موجودة</dt><dd>صورة اللوجو العادية</dd></div>
      </dl>
    </section>

    <section class="bench" id="layers" aria-labelledby="t3">
      <h2 id="t3"><b>٣</b> طبقات</h2>
      <div class="stage hero hero--parallax">
        <div class="scene" aria-hidden="true">
          <img class="layer" style="--depth: 0.2" src="images/layer-far.svg" alt="" width="1200" height="500">
          <img class="layer" style="--depth: 0.55" src="images/layer-mid.svg" alt="" width="1200" height="500">
          <img class="layer" style="--depth: 1" src="images/layer-near.svg" alt="" width="1200" height="500">
        </div>
        <h3>كل سطح ليه طيّارته</h3>
      </div>
      <dl class="notes">
        <div><dt>بيتحرك بـ</dt><dd><code>animation-timeline: view()</code></dd></div>
        <div><dt>التكلفة</dt><dd>ولا رسمة: <code>translate</code> بس</dd></div>
        <div><dt>لو مش موجودة</dt><dd>المشهد كامل وواقف</dd></div>
      </dl>
    </section>

    <section class="bench" id="cards" aria-labelledby="t4">
      <h2 id="t4"><b>٤</b> كروت وفلتر</h2>
      <div class="stage hero hero--features">
        <fieldset class="chips">
          <legend>مين اللي هيطيّرها؟</legend>
          <label><input type="radio" name="f" value="all" checked> الكل</label>
          <label><input type="radio" name="f" value="new"> أول مرة</label>
          <label><input type="radio" name="f" value="pro"> بيطيّر من زمان</label>
        </fieldset>
        <ul class="features">
          <li class="feature" data-kind="new"><div class="feature__in"><img src="images/k-hex.svg" alt="" width="200" height="200"><div><h3>المسدّسة</h3><p>بتاعة الشارع. ديلها طويل وبيثبّتها في الهوا الخفيف.</p><b>٦٠ ج</b></div></div></li>
          <li class="feature" data-kind="new"><div class="feature__in"><img src="images/k-diamond.svg" alt="" width="200" height="200"><div><h3>الماسة</h3><p>عودين بس. أسهل واحدة تتصلّح لو اتقطعت.</p><b>٤٥ ج</b></div></div></li>
          <li class="feature" data-kind="pro"><div class="feature__in"><img src="images/k-delta.svg" alt="" width="200" height="200"><div><h3>الجناح</h3><p>قماش مش ورق. بتطلع بسرعة ومحتاجة إيد هادية.</p><b>٢٢٠ ج</b></div></div></li>
          <li class="feature" data-kind="pro"><div class="feature__in"><img src="images/k-box.svg" alt="" width="200" height="200"><div><h3>الصندوق</h3><p>من غير ديل، ومحتاجة هوا شديد. الأعلى فيهم.</p><b>٣١٠ ج</b></div></div></li>
        </ul>
      </div>
      <dl class="notes">
        <div><dt>بيتغيّر بـ</dt><dd><code>:has()</code> و <code>@container</code></dd></div>
        <div><dt>التكلفة</dt><dd>ولا حاجة لحد ما تدوس</dd></div>
        <div><dt>لو مش موجودة</dt><dd>كل الكروت ظاهرة، فوق بعض</dd></div>
      </dl>
    </section>

    <section class="support" id="support" aria-labelledby="t5">
      <h2 id="t5"><b>؟</b> شغالة فين</h2>
      <div class="table-wrap" role="region" aria-label="جدول الدعم" tabindex="0">
        <table>
          <thead><tr><th scope="col">الميزة</th><th scope="col">Baseline</th><th scope="col">أول نسخة</th><th scope="col">لو مش موجودة</th></tr></thead>
          <tbody>
            <tr><th scope="row"><code>@property</code></th><td>low (يوليو ٢٠٢٤)</td><td>Chrome 85، و Firefox 128، و Safari 16.4</td><td>الحد واقف (<code>var(--angle, 0deg)</code>)، والحلقة بتنط لـ ٧٢ مرة واحدة</td></tr>
            <tr><th scope="row"><code>mask</code></th><td>high (ديسمبر ٢٠٢٣)</td><td>Chrome 120، و Firefox 53، و Safari 15.4</td><td>صورة اللوجو العادية</td></tr>
            <tr><th scope="row"><code>animation-timeline</code></th><td>low (أكتوبر ٢٠٢٦)</td><td>Chrome 115، و Firefox 159، و Safari 26</td><td>الطبقات واقفة</td></tr>
            <tr><th scope="row"><code>@container</code></th><td>high (فبراير ٢٠٢٣)</td><td>Chrome 105، و Firefox 110، و Safari 16</td><td>الصورة فوق الكلام في كل كارت</td></tr>
            <tr><th scope="row"><code>:has()</code></th><td>high (ديسمبر ٢٠٢٣)</td><td>Chrome 105، و Firefox 121، و Safari 15.4</td><td>الفلتر مبيخبّيش حاجة</td></tr>
            <tr><th scope="row">CSS nesting</th><td>high (ديسمبر ٢٠٢٣)</td><td>Chrome 120، و Firefox 117، و Safari 17.2</td><td>محتاج build بيفك الـ nesting</td></tr>
          </tbody>
        </table>
      </div>
      <p class="src">المصدر: باكدج <code>web-features</code> 3.51.0، نفس بيانات Baseline اللي MDN بيعرضها.</p>
    </section>
  </main>
</div>
</body>
</html>
~~~

~~~css css/lab.css
/* ready, leave it as it is: the workbench, and the four heroes standing still */
/* tokens (from the theme unit): every color and duration comes from here */
:root {
  --bench: #17191d; --panel: #22252b; --line: #3b3f48; --fg: #f1ede2; --muted: #b9b5a8;
  --sky: #35b3c7; --ink: #0f1c24; --paper: #fff8e8; --red: #e8402a; --yellow: #ffcf33; --blue: #1c4aa8;
  --ease: cubic-bezier(0.22, 1, 0.36, 1); --slow: 5s;
}
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; line-height: 1.7; color: var(--fg); background: var(--bench); }
h1, h2, h3, p, ul, dl, dd { margin: 0; padding: 0; }
img { display: block; max-width: 100%; height: auto; }
code { direction: ltr; unicode-bidi: isolate; font-family: ui-monospace, Consolas, monospace; font-size: 0.92em; }
:focus-visible { outline: 3px solid var(--yellow); outline-offset: 3px; }

/* the bench: a rail of tools, and the stages beside it */
.lab { display: grid; grid-template-columns: 15rem minmax(0, 1fr); }
.rail {
  position: sticky; inset-block-start: 0; display: flex; flex-direction: column; gap: 1.25rem; height: 100vh; overflow-y: auto; padding: 1.5rem 1.1rem;
  background: var(--panel); border-inline-end: 1px solid var(--line);
  & h1 { font-size: 1.5rem; line-height: 1.3; }
  & p { color: var(--muted); }
  & nav { display: grid; gap: 2px; }
  & nav a { display: flex; gap: 0.75rem; padding: 0.45rem 0.6rem; color: inherit; font-weight: 600; text-decoration: none; }
  & nav a:hover { background: var(--line); }
  & nav b, & + main h2 b { color: var(--yellow); }
}
.ruler {
  margin: auto 0 0; padding: 1rem 0 0; border: 0; border-block-start: 1px solid var(--line);
  & legend { float: inline-start; width: 100%; padding: 0; font-weight: 700; }
  & label { display: block; clear: both; }
  & input { accent-color: var(--yellow); }
}
main { min-width: 0; padding: 0 clamp(1rem, 2.5vw, 2rem) 3rem; }
.bench, .support { padding-block-start: 1.25rem; }
main h2 { display: flex; gap: 0.6rem; margin-block-end: 0.6rem; font-size: 1.15rem; }
.notes {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(min(14rem, 100%), 1fr)); gap: 0.5rem 1.5rem; padding: 0.8rem 1rem; background: var(--panel);
  & dt { color: var(--muted); font-size: 0.9rem; }
}

/* a stage: always lit, whatever the bench looks like. The ruler makes it narrower.
   clip and not hidden: hidden would make the stage a scroller, and view() would follow it instead of the page */
.stage { margin-inline: auto; color: var(--ink); background: var(--sky); overflow: clip;
  & :focus-visible { outline-color: var(--ink); }
  & h3 { font-weight: 800; line-height: 1.2; text-wrap: balance; }
}
.lab:has(.ruler [value="768"]:checked) .stage { max-width: 768px; }
.lab:has(.ruler [value="390"]:checked) .stage { max-width: 390px; }

/* 1 */
.hero--cta { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center;
  & > img { width: 21rem; margin-block-end: -2rem; }
}
.hero__words { padding: 2rem clamp(1.25rem, 4vw, 3rem);
  & h3 { font-size: clamp(2.2rem, 1.2rem + 3vw, 3.7rem); }
  & > p { max-width: 34ch; margin-block: 0.75rem 1.5rem; font-size: 1.15rem; }
}
.cta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.25rem; }
.cta { display: inline-block; padding: 4px; background: var(--ink);
  & a { display: block; padding: 0.8rem 1.7rem; background: var(--ink); color: var(--paper); font-size: 1.1rem; font-weight: 800; text-decoration: none; }
}
.ring { display: grid; place-items: center; width: 5.5rem; aspect-ratio: 1; border-radius: 50%; background: var(--paper);
  & span { font-size: 1.2rem; font-weight: 800; }
}
.ring-note { font-weight: 600; line-height: 1.5; }

/* 2 */
.hero--logo { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 1rem 3rem; min-height: 24rem; padding: 2rem; background: var(--yellow);
  & h3 { font-size: clamp(3rem, 2rem + 4vw, 5.5rem); }
  & p { font-size: 1.3rem; font-weight: 600; }
}
.logo-box { position: relative; width: 240px; height: 300px; }
.logo-img { width: 240px; height: 300px; }

/* 3: the layers are taller than the stage by 4rem above and below, so they can move without showing an edge */
.hero--parallax { position: relative;
  & h3 { position: absolute; inset-block-start: 1.5rem; inset-inline: 1.5rem; font-size: clamp(1.7rem, 1.2rem + 2vw, 2.9rem); }
}
.scene { position: relative; height: 26rem; }
.layer { position: absolute; inset: -4rem 0; width: 100%; max-width: none; height: calc(100% + 8rem); object-fit: cover; object-position: center bottom; }

/* 4 */
.hero--features { padding: 1.5rem clamp(1rem, 3vw, 2rem) 2rem; background: var(--paper); }
.chips { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; margin: 0 0 1.25rem; padding: 0; border: 0;
  & legend { float: inline-start; padding: 0; margin-inline-end: 1rem; font-size: 1.3rem; font-weight: 800; }
  & label { padding: 0.35rem 1rem; border: 2px solid var(--ink); font-weight: 600; cursor: pointer; }
}
.features { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(17rem, 100%), 1fr)); list-style: none; }
.feature { border: 2px solid var(--ink); background: #fff;
  & img { width: 100%; }
  & .feature__in > div { padding: 0.75rem 1rem 1rem; }
  & h3 { font-size: 1.4rem; }
  & b { font-size: 1.15rem; }
}

.table-wrap { overflow-x: auto; }
table { width: 100%; min-width: 44rem; border-collapse: collapse; background: var(--panel); }
th, td { padding: 0.6rem 1rem; border-block-end: 1px solid var(--line); font-weight: 400; text-align: start; vertical-align: top; }
thead th { color: var(--muted); }
tbody th { white-space: nowrap; }
.src { margin-block-start: 0.6rem; color: var(--muted); }

@media (max-width: 60rem) {
  .lab { display: block; }
  .rail { position: static; height: auto; gap: 0.75rem;
    & nav { display: flex; flex-wrap: wrap; }
  }
  .ruler { display: none; }
}
@media (max-width: 44rem) {
  .hero--cta { grid-template-columns: minmax(0, 1fr); }
  .hero--cta > img { width: 15rem; justify-self: end; }
  .hero__words { padding-block-end: 0; }
}
.lab:has(.ruler [value="390"]:checked) .hero--cta { grid-template-columns: minmax(0, 1fr); }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
~~~

~~~svg images/kite.svg
<svg xmlns="http://www.w3.org/2000/svg" width="520" height="560" viewBox="0 0 520 560">
<path d="M262 236C300 360 420 420 520 540" fill="none" stroke="#0f1c24" stroke-width="2.4"/><g transform="translate(236 214) rotate(-12) scale(1)"><path d="M0 150L0 164" fill="none" stroke="#0f1c24" stroke-width="1.6"/><path d="M0 164l-9 -6v12zM0 164l9 -6v12z" fill="#e8402a"/><path d="M10.8 -143.8L12.2 -162.4M32.5 -131.3L36.7 -148.3M54.1 -118.8L61.2 -134.2M75.8 -106.3L85.6 -120.1M97.4 -93.8L110.1 -105.9M119.1 -81.3L134.6 -91.8M129.9 -62.5L146.8 -70.6M129.9 -37.5L146.8 -42.4M129.9 -12.5L146.8 -14.1M129.9 12.5L146.8 14.1M129.9 37.5L146.8 42.4M129.9 62.5L146.8 70.6M119.1 81.3L134.6 91.8M97.4 93.8L110.1 105.9M75.8 106.3L85.6 120.1M54.1 118.8L61.2 134.2M32.5 131.3L36.7 148.3M10.8 143.8L12.2 162.4M-10.8 143.8L-12.2 162.4M-32.5 131.3L-36.7 148.3M-54.1 118.8L-61.2 134.2M-75.8 106.3L-85.6 120.1M-97.4 93.8L-110.1 105.9M-119.1 81.3L-134.6 91.8M-129.9 62.5L-146.8 70.6M-129.9 37.5L-146.8 42.4M-129.9 12.5L-146.8 14.1M-129.9 -12.5L-146.8 -14.1M-129.9 -37.5L-146.8 -42.4M-129.9 -62.5L-146.8 -70.6M-119.1 -81.3L-134.6 -91.8M-97.4 -93.8L-110.1 -105.9M-75.8 -106.3L-85.6 -120.1M-54.1 -118.8L-61.2 -134.2M-32.5 -131.3L-36.7 -148.3M-10.8 -143.8L-12.2 -162.4" stroke="#ffcf33" stroke-width="5"/><path d="M0 0L0 -150L129.9 -75z" fill="#e8402a"/><path d="M0 0L129.9 -75L129.9 75z" fill="#ffcf33"/><path d="M0 0L129.9 75L0 150z" fill="#fff8e8"/><path d="M0 0L0 150L-129.9 75z" fill="#d92d78"/><path d="M0 0L-129.9 75L-129.9 -75z" fill="#ffcf33"/><path d="M0 0L-129.9 -75L0 -150z" fill="#1c4aa8"/><path d="M0 -150L0 150M129.9 -75L-129.9 75M129.9 75L-129.9 -75" stroke="#0f1c24" stroke-width="2.4"/><circle r="30" fill="#ffcf33"/></g><g transform="translate(267 361)"><path d="M0 0L0 14L12 27L10.9 40L-2.1 53L-12.8 66L-9.5 79L4.2 92L13.3 105L7.9 118L-6.2 131L-13.5 144L-6.1 157L8 170" fill="none" stroke="#0f1c24" stroke-width="1.6"/><path d="M0 14l-9 -6v12zM0 14l9 -6v12z" fill="#e8402a"/><path d="M12 27l-9 -6v12zM12 27l9 -6v12z" fill="#ffcf33"/><path d="M10.9 40l-9 -6v12zM10.9 40l9 -6v12z" fill="#d92d78"/><path d="M-2.1 53l-9 -6v12zM-2.1 53l9 -6v12z" fill="#fff8e8"/><path d="M-12.8 66l-9 -6v12zM-12.8 66l9 -6v12z" fill="#e8402a"/><path d="M-9.5 79l-9 -6v12zM-9.5 79l9 -6v12z" fill="#ffcf33"/><path d="M4.2 92l-9 -6v12zM4.2 92l9 -6v12z" fill="#d92d78"/><path d="M13.3 105l-9 -6v12zM13.3 105l9 -6v12z" fill="#fff8e8"/><path d="M7.9 118l-9 -6v12zM7.9 118l9 -6v12z" fill="#e8402a"/><path d="M-6.2 131l-9 -6v12zM-6.2 131l9 -6v12z" fill="#ffcf33"/><path d="M-13.5 144l-9 -6v12zM-13.5 144l9 -6v12z" fill="#d92d78"/><path d="M-6.1 157l-9 -6v12zM-6.1 157l9 -6v12z" fill="#fff8e8"/><path d="M8 170l-9 -6v12zM8 170l9 -6v12z" fill="#e8402a"/></g>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="120" height="150" viewBox="0 0 120 150">
<g transform="translate(60 58)" fill="#0f1c24"><path d="M2 -3.5L2 -47.6L40.2 -25.5zM4 0L42.2 -22.1L42.2 22.1zM2 3.5L40.2 25.5L2 47.6zM-2 3.5L-2 47.6L-40.2 25.5zM-4 0L-42.2 22.1L-42.2 -22.1zM-2 -3.5L-40.2 -25.5L-2 -47.6zM-12 60L0 54L12 60L0 66zM-6 74L10 70L14 82L-2 84z"/></g>
</svg>
~~~

~~~svg images/layer-far.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500" viewBox="0 0 1200 500">
<circle cx="664" cy="262" r="62" fill="#ffcf33"/><g fill="#fff"><path transform="translate(80 120) scale(1.3)" d="M0 40C-30 40 -34 6 -2 6C4 -22 50 -26 60 0C84 -14 112 6 104 26C120 28 118 40 104 40z"/><path transform="translate(330 112) scale(0.8)" d="M0 40C-30 40 -34 6 -2 6C4 -22 50 -26 60 0C84 -14 112 6 104 26C120 28 118 40 104 40z"/><path transform="translate(940 238) scale(0.9)" d="M0 40C-30 40 -34 6 -2 6C4 -22 50 -26 60 0C84 -14 112 6 104 26C120 28 118 40 104 40z"/><path transform="translate(1010 210) scale(1.25)" d="M0 40C-30 40 -34 6 -2 6C4 -22 50 -26 60 0C84 -14 112 6 104 26C120 28 118 40 104 40z"/><path transform="translate(250 250) scale(0.6)" d="M0 40C-30 40 -34 6 -2 6C4 -22 50 -26 60 0C84 -14 112 6 104 26C120 28 118 40 104 40z"/></g>
</svg>
~~~

~~~svg images/layer-mid.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500" viewBox="0 0 1200 500">
<g fill="none" stroke="#0f1c24" stroke-width="1.800"><path d="M210 210C240 330 300 420 356 500M520 200C530 320 600 420 652 500M800 215C800 330 850 420 900 500M1050 190C1040 300 1020 420 1000 500"/></g><g transform="translate(210 210) rotate(-10) scale(1)"><path d="M0 52L0 66L8 79L7.3 92L-1.4 105L-8.6 118L-6.3 131L2.8 144L8.9 157L5.3 170" fill="none" stroke="#0f1c24" stroke-width="1.6"/><path d="M0 66l-9 -6v12zM0 66l9 -6v12z" fill="#e8402a"/><path d="M8 79l-9 -6v12zM8 79l9 -6v12z" fill="#fff8e8"/><path d="M7.3 92l-9 -6v12zM7.3 92l9 -6v12z" fill="#ffcf33"/><path d="M-1.4 105l-9 -6v12zM-1.4 105l9 -6v12z" fill="#e8402a"/><path d="M-8.6 118l-9 -6v12zM-8.6 118l9 -6v12z" fill="#fff8e8"/><path d="M-6.3 131l-9 -6v12zM-6.3 131l9 -6v12z" fill="#ffcf33"/><path d="M2.8 144l-9 -6v12zM2.8 144l9 -6v12z" fill="#e8402a"/><path d="M8.9 157l-9 -6v12zM8.9 157l9 -6v12z" fill="#fff8e8"/><path d="M5.3 170l-9 -6v12zM5.3 170l9 -6v12z" fill="#ffcf33"/><path d="M3.8 -49.8L4.2 -56.3M11.3 -45.5L12.7 -51.4M18.8 -41.2L21.2 -46.5M26.3 -36.8L29.7 -41.6M33.8 -32.5L38.1 -36.7M41.3 -28.2L46.6 -31.8M45 -21.7L50.8 -24.5M45 -13L50.8 -14.7M45 -4.3L50.8 -4.9M45 4.3L50.8 4.9M45 13L50.8 14.7M45 21.7L50.8 24.5M41.3 28.2L46.6 31.8M33.8 32.5L38.1 36.7M26.3 36.8L29.7 41.6M18.8 41.2L21.2 46.5M11.3 45.5L12.7 51.4M3.8 49.8L4.2 56.3M-3.8 49.8L-4.2 56.3M-11.3 45.5L-12.7 51.4M-18.8 41.2L-21.2 46.5M-26.3 36.8L-29.7 41.6M-33.8 32.5L-38.1 36.7M-41.3 28.2L-46.6 31.8M-45 21.7L-50.8 24.5M-45 13L-50.8 14.7M-45 4.3L-50.8 4.9M-45 -4.3L-50.8 -4.9M-45 -13L-50.8 -14.7M-45 -21.7L-50.8 -24.5M-41.3 -28.2L-46.6 -31.8M-33.8 -32.5L-38.1 -36.7M-26.3 -36.8L-29.7 -41.6M-18.8 -41.2L-21.2 -46.5M-11.3 -45.5L-12.7 -51.4M-3.8 -49.8L-4.2 -56.3" stroke="#fff8e8" stroke-width="5"/><path d="M0 0L0 -52L45 -26z" fill="#e8402a"/><path d="M0 0L45 -26L45 26z" fill="#fff8e8"/><path d="M0 0L45 26L0 52z" fill="#ffcf33"/><path d="M0 0L0 52L-45 26z" fill="#e8402a"/><path d="M0 0L-45 26L-45 -26z" fill="#fff8e8"/><path d="M0 0L-45 -26L0 -52z" fill="#ffcf33"/><path d="M0 -52L0 52M45 -26L-45 26M45 26L-45 -26" stroke="#0f1c24" stroke-width="2.4"/><circle r="10.4" fill="#fff8e8"/></g><g transform="translate(520 195) rotate(8) scale(0.78)"><path d="M0 86L0 100L8 113L7.3 126L-1.4 139L-8.6 152L-6.3 165L2.8 178L8.9 191" fill="none" stroke="#0f1c24" stroke-width="1.6"/><path d="M0 100l-9 -6v12zM0 100l9 -6v12z" fill="#d92d78"/><path d="M8 113l-9 -6v12zM8 113l9 -6v12z" fill="#ffcf33"/><path d="M7.3 126l-9 -6v12zM7.3 126l9 -6v12z" fill="#fff8e8"/><path d="M-1.4 139l-9 -6v12zM-1.4 139l9 -6v12z" fill="#d92d78"/><path d="M-8.6 152l-9 -6v12zM-8.6 152l9 -6v12z" fill="#ffcf33"/><path d="M-6.3 165l-9 -6v12zM-6.3 165l9 -6v12z" fill="#fff8e8"/><path d="M2.8 178l-9 -6v12zM2.8 178l9 -6v12z" fill="#d92d78"/><path d="M8.9 191l-9 -6v12zM8.9 191l9 -6v12z" fill="#ffcf33"/><path d="M0 -70L52 -12L0 -12z" fill="#d92d78"/><path d="M0 -70L-52 -12L0 -12z" fill="#ffcf33"/><path d="M-52 -12L0 86V-12z" fill="#fff8e8"/><path d="M52 -12L0 86V-12z" fill="#ffcf33"/><path d="M0 -70V86M-52 -12H52" stroke="#0f1c24" stroke-width="2.400"/></g><g transform="translate(800 215) rotate(12) scale(1)"><path d="M0 44L0 58L8 71L7.3 84L-1.4 97L-8.6 110L-6.3 123L2.8 136L8.9 149L5.3 162" fill="none" stroke="#0f1c24" stroke-width="1.6"/><path d="M0 58l-9 -6v12zM0 58l9 -6v12z" fill="#1c4aa8"/><path d="M8 71l-9 -6v12zM8 71l9 -6v12z" fill="#ffcf33"/><path d="M7.3 84l-9 -6v12zM7.3 84l9 -6v12z" fill="#fff8e8"/><path d="M-1.4 97l-9 -6v12zM-1.4 97l9 -6v12z" fill="#e8402a"/><path d="M-8.6 110l-9 -6v12zM-8.6 110l9 -6v12z" fill="#1c4aa8"/><path d="M-6.3 123l-9 -6v12zM-6.3 123l9 -6v12z" fill="#ffcf33"/><path d="M2.8 136l-9 -6v12zM2.8 136l9 -6v12z" fill="#fff8e8"/><path d="M8.9 149l-9 -6v12zM8.9 149l9 -6v12z" fill="#e8402a"/><path d="M5.3 162l-9 -6v12zM5.3 162l9 -6v12z" fill="#1c4aa8"/><path d="M3.2 -42.2L3.6 -47.6M9.5 -38.5L10.8 -43.5M15.9 -34.8L17.9 -39.4M22.2 -31.2L25.1 -35.2M28.6 -27.5L32.3 -31.1M34.9 -23.8L39.5 -26.9M38.1 -18.3L43.1 -20.7M38.1 -11L43.1 -12.4M38.1 -3.7L43.1 -4.1M38.1 3.7L43.1 4.1M38.1 11L43.1 12.4M38.1 18.3L43.1 20.7M34.9 23.8L39.5 26.9M28.6 27.5L32.3 31.1M22.2 31.2L25.1 35.2M15.9 34.8L17.9 39.4M9.5 38.5L10.8 43.5M3.2 42.2L3.6 47.6M-3.2 42.2L-3.6 47.6M-9.5 38.5L-10.8 43.5M-15.9 34.8L-17.9 39.4M-22.2 31.2L-25.1 35.2M-28.6 27.5L-32.3 31.1M-34.9 23.8L-39.5 26.9M-38.1 18.3L-43.1 20.7M-38.1 11L-43.1 12.4M-38.1 3.7L-43.1 4.1M-38.1 -3.7L-43.1 -4.1M-38.1 -11L-43.1 -12.4M-38.1 -18.3L-43.1 -20.7M-34.9 -23.8L-39.5 -26.9M-28.6 -27.5L-32.3 -31.1M-22.2 -31.2L-25.1 -35.2M-15.9 -34.8L-17.9 -39.4M-9.5 -38.5L-10.8 -43.5M-3.2 -42.2L-3.6 -47.6" stroke="#ffcf33" stroke-width="5"/><path d="M0 0L0 -44L38.1 -22z" fill="#1c4aa8"/><path d="M0 0L38.1 -22L38.1 22z" fill="#ffcf33"/><path d="M0 0L38.1 22L0 44z" fill="#fff8e8"/><path d="M0 0L0 44L-38.1 22z" fill="#e8402a"/><path d="M0 0L-38.1 22L-38.1 -22z" fill="#1c4aa8"/><path d="M0 0L-38.1 -22L0 -44z" fill="#ffcf33"/><path d="M0 -44L0 44M38.1 -22L-38.1 22M38.1 22L-38.1 -22" stroke="#0f1c24" stroke-width="2.4"/><circle r="8.8" fill="#fff8e8"/></g><g transform="translate(1050 185) rotate(-6) scale(0.7)"><path d="M0 -56L96 34L30 26L0 60L-30 26L-96 34z" fill="#fff8e8"/><path d="M0 -56L96 34L60 30L0 -20L-60 30L-96 34z" fill="#e8402a"/><path d="M0 -20L30 26L0 60L-30 26z" fill="#ffcf33"/><path d="M0 -56V60M0 -56L96 34M0 -56L-96 34" stroke="#0f1c24" stroke-width="2.400" fill="none"/><path d="M30 26L36 96M-30 26L-36 96" stroke="#ffcf33" stroke-width="7"/></g>
</svg>
~~~

~~~svg images/layer-near.svg
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500" viewBox="0 0 1200 500">
<g transform="translate(0 44)"><g fill="#d89f70"><path d="M560 350h70v-90l-8 -14h-54l-8 14z"/></g><path d="M572 268h10v12h-10zM592 268h10v12h-10zM612 268h10v12h-10zM572 294h10v12h-10zM592 294h10v12h-10zM612 294h10v12h-10z" fill="#7b4a34"/><path d="M0 310h150V500H0z" fill="#e9b98a"/><path d="M0 310h150v10H0z" fill="#c98d5e"/><path d="M16 340h20v32h-20z" fill="#7b4a34"/><path d="M16 402h20v32h-20z" fill="#7b4a34"/><path d="M62 340h20v32h-20z" fill="#7b4a34"/><path d="M62 402h20v32h-20z" fill="#7b4a34"/><path d="M108 340h20v32h-20z" fill="#7b4a34"/><path d="M108 402h20v32h-20z" fill="#ffcf33"/><path d="M150 370h200V500H150z" fill="#f6d9b3"/><path d="M150 370h200v10H150z" fill="#e9b98a"/><path d="M166 400h20v32h-20z" fill="#ffcf33"/><path d="M212 400h20v32h-20z" fill="#7b4a34"/><path d="M258 400h20v32h-20z" fill="#7b4a34"/><path d="M304 400h20v32h-20z" fill="#7b4a34"/><path d="M350 270h140V500H350z" fill="#e9b98a"/><path d="M350 270h140v10H350z" fill="#c98d5e"/><path d="M366 300h20v32h-20z" fill="#ffcf33"/><path d="M366 362h20v32h-20z" fill="#7b4a34"/><path d="M366 424h20v32h-20z" fill="#7b4a34"/><path d="M412 300h20v32h-20z" fill="#7b4a34"/><path d="M412 362h20v32h-20z" fill="#7b4a34"/><path d="M412 424h20v32h-20z" fill="#ffcf33"/><path d="M458 300h20v32h-20z" fill="#7b4a34"/><path d="M458 362h20v32h-20z" fill="#ffcf33"/><path d="M458 424h20v32h-20z" fill="#7b4a34"/><path d="M490 350h230V500H490z" fill="#f6d9b3"/><path d="M490 350h230v10H490z" fill="#e9b98a"/><path d="M506 380h20v32h-20z" fill="#ffcf33"/><path d="M552 380h20v32h-20z" fill="#7b4a34"/><path d="M598 380h20v32h-20z" fill="#7b4a34"/><path d="M644 380h20v32h-20z" fill="#ffcf33"/><path d="M690 380h20v32h-20z" fill="#7b4a34"/><path d="M720 290h150V500H720z" fill="#e9b98a"/><path d="M720 290h150v10H720z" fill="#c98d5e"/><path d="M736 320h20v32h-20z" fill="#ffcf33"/><path d="M736 382h20v32h-20z" fill="#ffcf33"/><path d="M782 320h20v32h-20z" fill="#7b4a34"/><path d="M782 382h20v32h-20z" fill="#7b4a34"/><path d="M828 320h20v32h-20z" fill="#7b4a34"/><path d="M828 382h20v32h-20z" fill="#7b4a34"/><path d="M870 360h190V500H870z" fill="#f6d9b3"/><path d="M870 360h190v10H870z" fill="#e9b98a"/><path d="M886 390h20v32h-20z" fill="#7b4a34"/><path d="M932 390h20v32h-20z" fill="#ffcf33"/><path d="M978 390h20v32h-20z" fill="#7b4a34"/><path d="M1024 390h20v32h-20z" fill="#ffcf33"/><path d="M1060 260h140V500H1060z" fill="#e9b98a"/><path d="M1060 260h140v10H1060z" fill="#c98d5e"/><path d="M1076 290h20v32h-20z" fill="#7b4a34"/><path d="M1076 352h20v32h-20z" fill="#7b4a34"/><path d="M1076 414h20v32h-20z" fill="#7b4a34"/><path d="M1122 290h20v32h-20z" fill="#ffcf33"/><path d="M1122 352h20v32h-20z" fill="#7b4a34"/><path d="M1122 414h20v32h-20z" fill="#ffcf33"/><path d="M1168 290h20v32h-20z" fill="#ffcf33"/><path d="M1168 352h20v32h-20z" fill="#7b4a34"/><path d="M1168 414h20v32h-20z" fill="#7b4a34"/>
<path d="M168 370V330M330 370V330M168 334Q250 352 330 334" stroke="#0f1c24" stroke-width="3.500" fill="none"/><path d="M190 339h26v34h-26z" fill="#e8402a"/><path d="M226 342h30v26h-30z" fill="#fff8e8"/><path d="M266 342h24v36h-24z" fill="#1c4aa8"/><path d="M60 310l0 -18" stroke="#0f1c24" stroke-width="4"/><path d="M42 276a22 22 0 0 0 34 24z" fill="#fff8e8" stroke="#0f1c24" stroke-width="2.500"/><path d="M420 270l0 -18" stroke="#0f1c24" stroke-width="4"/><path d="M402 236a22 22 0 0 0 34 24z" fill="#fff8e8" stroke="#0f1c24" stroke-width="2.500"/><path d="M1130 260l0 -18" stroke="#0f1c24" stroke-width="4"/><path d="M1112 226a22 22 0 0 0 34 24z" fill="#fff8e8" stroke="#0f1c24" stroke-width="2.500"/><path d="M100 310v-16M134 310v-16" stroke="#0f1c24" stroke-width="5"/><rect x="95" y="256" width="44" height="40" rx="6" fill="#5aa9b4"/><path d="M95 268h44" stroke="#3b8490" stroke-width="4"/><path d="M760 290v-16M794 290v-16" stroke="#0f1c24" stroke-width="5"/><rect x="755" y="236" width="44" height="40" rx="6" fill="#5aa9b4"/><path d="M755 248h44" stroke="#3b8490" stroke-width="4"/><g transform="translate(330 370) scale(-1 1)"><path d="M-6 0L-3 -24H5L9 0" fill="none" stroke="#0f1c24" stroke-width="7" stroke-linecap="round"/><path d="M-9 -46H9L8 -20H-7z" fill="#d92d78"/><path d="M6 -42L24 -62" stroke="#9a5f3f" stroke-width="6" stroke-linecap="round"/><path d="M-6 -42L14 -58" stroke="#9a5f3f" stroke-width="6" stroke-linecap="round"/><circle cy="-57" r="10" fill="#9a5f3f"/><path d="M-10 -58a10 10 0 0 1 20 -2z" fill="#0f1c24"/></g><g transform="translate(652 350) scale(1 1)"><path d="M-6 0L-3 -24H5L9 0" fill="none" stroke="#0f1c24" stroke-width="7" stroke-linecap="round"/><path d="M-9 -46H9L8 -20H-7z" fill="#e8402a"/><path d="M6 -42L24 -62" stroke="#9a5f3f" stroke-width="6" stroke-linecap="round"/><path d="M-6 -42L14 -58" stroke="#9a5f3f" stroke-width="6" stroke-linecap="round"/><circle cy="-57" r="10" fill="#9a5f3f"/><path d="M-10 -58a10 10 0 0 1 20 -2z" fill="#0f1c24"/></g><g transform="translate(900 360) scale(-1 1)"><path d="M-6 0L-3 -24H5L9 0" fill="none" stroke="#0f1c24" stroke-width="7" stroke-linecap="round"/><path d="M-9 -46H9L8 -20H-7z" fill="#1c4aa8"/><path d="M6 -42L24 -62" stroke="#9a5f3f" stroke-width="6" stroke-linecap="round"/><path d="M-6 -42L14 -58" stroke="#9a5f3f" stroke-width="6" stroke-linecap="round"/><circle cy="-57" r="10" fill="#9a5f3f"/><path d="M-10 -58a10 10 0 0 1 20 -2z" fill="#0f1c24"/></g><g transform="translate(1000 360) scale(1 1)"><path d="M-6 0L-3 -24H5L9 0" fill="none" stroke="#0f1c24" stroke-width="7" stroke-linecap="round"/><path d="M-9 -46H9L8 -20H-7z" fill="#ffcf33"/><path d="M6 -42L24 -62" stroke="#9a5f3f" stroke-width="6" stroke-linecap="round"/><path d="M-6 -42L14 -58" stroke="#9a5f3f" stroke-width="6" stroke-linecap="round"/><circle cy="-57" r="10" fill="#9a5f3f"/><path d="M-10 -58a10 10 0 0 1 20 -2z" fill="#0f1c24"/></g></g>
</svg>
~~~

~~~svg images/k-hex.svg
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
<rect width="200" height="200" fill="#ffcf33"/><g transform="translate(100 76) rotate(-10) scale(1)"><path d="M0 50L0 64L8 77L7.3 90L-1.4 103L-8.6 116" fill="none" stroke="#0f1c24" stroke-width="1.6"/><path d="M0 64l-9 -6v12zM0 64l9 -6v12z" fill="#e8402a"/><path d="M8 77l-9 -6v12zM8 77l9 -6v12z" fill="#fff8e8"/><path d="M7.3 90l-9 -6v12zM7.3 90l9 -6v12z" fill="#1c4aa8"/><path d="M-1.4 103l-9 -6v12zM-1.4 103l9 -6v12z" fill="#e8402a"/><path d="M-8.6 116l-9 -6v12zM-8.6 116l9 -6v12z" fill="#fff8e8"/><path d="M3.6 -47.9L4.1 -54.1M10.8 -43.8L12.2 -49.4M18 -39.6L20.4 -44.7M25.3 -35.4L28.5 -40M32.5 -31.3L36.7 -35.3M39.7 -27.1L44.9 -30.6M43.3 -20.8L48.9 -23.5M43.3 -12.5L48.9 -14.1M43.3 -4.2L48.9 -4.7M43.3 4.2L48.9 4.7M43.3 12.5L48.9 14.1M43.3 20.8L48.9 23.5M39.7 27.1L44.9 30.6M32.5 31.3L36.7 35.3M25.3 35.4L28.5 40M18 39.6L20.4 44.7M10.8 43.8L12.2 49.4M3.6 47.9L4.1 54.1M-3.6 47.9L-4.1 54.1M-10.8 43.8L-12.2 49.4M-18 39.6L-20.4 44.7M-25.3 35.4L-28.5 40M-32.5 31.3L-36.7 35.3M-39.7 27.1L-44.9 30.6M-43.3 20.8L-48.9 23.5M-43.3 12.5L-48.9 14.1M-43.3 4.2L-48.9 4.7M-43.3 -4.2L-48.9 -4.7M-43.3 -12.5L-48.9 -14.1M-43.3 -20.8L-48.9 -23.5M-39.7 -27.1L-44.9 -30.6M-32.5 -31.3L-36.7 -35.3M-25.3 -35.4L-28.5 -40M-18 -39.6L-20.4 -44.7M-10.8 -43.8L-12.2 -49.4M-3.6 -47.9L-4.1 -54.1" stroke="#fff8e8" stroke-width="5"/><path d="M0 0L0 -50L43.3 -25z" fill="#e8402a"/><path d="M0 0L43.3 -25L43.3 25z" fill="#fff8e8"/><path d="M0 0L43.3 25L0 50z" fill="#1c4aa8"/><path d="M0 0L0 50L-43.3 25z" fill="#e8402a"/><path d="M0 0L-43.3 25L-43.3 -25z" fill="#fff8e8"/><path d="M0 0L-43.3 -25L0 -50z" fill="#1c4aa8"/><path d="M0 -50L0 50M43.3 -25L-43.3 25M43.3 25L-43.3 -25" stroke="#0f1c24" stroke-width="2.4"/><circle r="10" fill="#fff8e8"/></g>
</svg>
~~~

~~~svg images/k-diamond.svg
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
<rect width="200" height="200" fill="#f7a8c4"/><g transform="translate(100 78) rotate(8) scale(0.82)"><path d="M0 86L0 100L8 113L7.3 126L-1.4 139L-8.6 152L-6.3 165L2.8 178L8.9 191" fill="none" stroke="#0f1c24" stroke-width="1.6"/><path d="M0 100l-9 -6v12zM0 100l9 -6v12z" fill="#d92d78"/><path d="M8 113l-9 -6v12zM8 113l9 -6v12z" fill="#fff8e8"/><path d="M7.3 126l-9 -6v12zM7.3 126l9 -6v12z" fill="#ffcf33"/><path d="M-1.4 139l-9 -6v12zM-1.4 139l9 -6v12z" fill="#d92d78"/><path d="M-8.6 152l-9 -6v12zM-8.6 152l9 -6v12z" fill="#fff8e8"/><path d="M-6.3 165l-9 -6v12zM-6.3 165l9 -6v12z" fill="#ffcf33"/><path d="M2.8 178l-9 -6v12zM2.8 178l9 -6v12z" fill="#d92d78"/><path d="M8.9 191l-9 -6v12zM8.9 191l9 -6v12z" fill="#fff8e8"/><path d="M0 -70L52 -12L0 -12z" fill="#d92d78"/><path d="M0 -70L-52 -12L0 -12z" fill="#fff8e8"/><path d="M-52 -12L0 86V-12z" fill="#ffcf33"/><path d="M52 -12L0 86V-12z" fill="#fff8e8"/><path d="M0 -70V86M-52 -12H52" stroke="#0f1c24" stroke-width="2.400"/></g>
</svg>
~~~

~~~svg images/k-delta.svg
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
<rect width="200" height="200" fill="#bfe3c0"/><g transform="translate(100 92) rotate(-6) scale(0.92)"><path d="M0 -56L96 34L30 26L0 60L-30 26L-96 34z" fill="#e8402a"/><path d="M0 -56L96 34L60 30L0 -20L-60 30L-96 34z" fill="#fff8e8"/><path d="M0 -20L30 26L0 60L-30 26z" fill="#1c4aa8"/><path d="M0 -56V60M0 -56L96 34M0 -56L-96 34" stroke="#0f1c24" stroke-width="2.400" fill="none"/><path d="M30 26L36 96M-30 26L-36 96" stroke="#1c4aa8" stroke-width="7"/></g>
</svg>
~~~

~~~svg images/k-box.svg
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
<rect width="200" height="200" fill="#e8402a"/><g transform="translate(100 98) rotate(8) scale(0.95)"><g stroke="#0f1c24" stroke-width="2.200" stroke-linejoin="round"><path d="M-44 -60L10 -76L44 -56L-10 -38z" fill="#1c4aa8"/><path d="M-44 -60L-10 -38V-2L-44 -24z" fill="#ffcf33"/><path d="M-10 -38L44 -56V-20L-10 -2z" fill="#fff8e8"/><path d="M-44 30L-10 52V88L-44 66z" fill="#ffcf33"/><path d="M-10 52L44 34V70L-10 88z" fill="#fff8e8"/><path d="M-44 -24V30M-10 -2V52M44 -20V34" fill="none"/></g></g>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[hero-lab.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفك.** من الترمنال:

~~~powershell
cd hero-lab
ni css/heroes.css
code .
~~~

~~~bash
cd hero-lab
touch css/heroes.css
code .
~~~

**٣. افتح [[index.html]] الأول.** كل حاجة ظاهرة وواقفة: ده شكل الصفحة في متصفح قديم. أي حاجة هتكتبها زيادة عليه، ومفيش حاجة تكسره.

**٤. hero واحد في المرة.** ابدأ بالزرار: [[@property --angle]] في أول الملف، وبعده الـ gradient، وآخر حاجة الحركة.

**٥. بعد كل واحد جرّب من غيره.** غيّر [[view()]] اللي جوه [[@supports]] لـ [[nope()]] وشوف الصفحة، ورجّعها. وشغّل Rendering ثم Paint flashing في DevTools وشوف إيه اللي بينوّر.`,
          done: R`في Chrome الأربعة شغالين، وفي متصفح من غير scroll-driven animations (أو بـ [[nope()]] جوه [[@supports]]) الطبقات واقفة والمشهد كامل. Paint flashing بيوضّح الأجزاء اللي بتعمل repaint كل frame وانت عارف ليه مقبول. Lighthouse Performance ‏90 أو أكتر على Mobile. مع reduce مفيش حاجة بتتحرك لوحدها. وجدول المتصفحات في آخر الصفحة، وانت عارف بديل كل ميزة فيه.`,
          ext: R`زوّد View Transitions بين الأشكال الأربعة (من الوحدة الجاية)، وانشر الصفحة، واكتب تدوينة قصيرة بالقياسات.`,
          sol: R`~~~css css/heroes.css
/* heroes.css: yours. Each hero already stands still and complete; here it starts to move */

/* ---- 1. a border that turns + a ring that fills ---- */
@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
@property --p { syntax: "<number>"; inherits: false; initial-value: 0; }
.hero--cta {
  /* without @property the var falls back to 0deg: a still border in four colors, nothing breaks */
  & .cta {
    background: conic-gradient(from var(--angle, 0deg), var(--red), var(--yellow), var(--paper), var(--blue), var(--red));
    animation: turn var(--slow) linear infinite;
  }
  /* without @property --p can't grow: the ring is empty for a moment, then 72 at once */
  & .ring {
    --p: 72;
    background: radial-gradient(closest-side, var(--paper) 74%, transparent 76%), conic-gradient(var(--red) calc(var(--p) * 1%), var(--ink) 0);
    animation: fill-ring 1.6s var(--ease) both;
  }
}
@keyframes turn { to { --angle: 1turn; } }
@keyframes fill-ring { from { --p: 0; } }

/* ---- 2. a logo with light passing over it ---- */
@property --sweep { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
.logo-sweep { display: none; }
@supports (mask: url("x.svg") center / contain no-repeat) {
  .hero--logo {
    & .logo-img { visibility: hidden; }
    & .logo-sweep {
      display: block; position: absolute; inset: 0;
      /* logo.svg written inside the file: from file:// Chrome refuses a mask that is another file */
      mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='150' viewBox='0 0 120 150'%3E%3Cg transform='translate(60 58)' fill='%230f1c24'%3E%3Cpath d='M2 -3.5L2 -47.6L40.2 -25.5zM4 0L42.2 -22.1L42.2 22.1zM2 3.5L40.2 25.5L2 47.6zM-2 3.5L-2 47.6L-40.2 25.5zM-4 0L-42.2 22.1L-42.2 -22.1zM-2 -3.5L-40.2 -25.5L-2 -47.6zM-12 60L0 54L12 60L0 66zM-6 74L10 70L14 82L-2 84z'/%3E%3C/g%3E%3C/svg%3E") center / contain no-repeat;
      background: linear-gradient(110deg, var(--ink) calc(var(--sweep) - 18%), var(--red) calc(var(--sweep) - 6%), var(--paper) var(--sweep), var(--red) calc(var(--sweep) + 6%), var(--ink) calc(var(--sweep) + 18%));
      animation: sweep 3.5s ease-in-out infinite;
    }
  }
}
@keyframes sweep { from { --sweep: -20%; } to { --sweep: 120%; } }

/* ---- 3. layers: each one moves by its own depth while the scene crosses the screen ---- */
@supports (animation-timeline: view()) {
  .hero--parallax .layer { animation: depth linear both; animation-timeline: view(); }
}
@keyframes depth {
  from { translate: 0 calc(var(--depth) * 4rem); }
  to { translate: 0 calc(var(--depth) * -4rem); }
}

/* ---- 4. cards: :has() reads the chosen chip, and each card asks about its own width ---- */
.hero--features {
  & label:has(:checked) { background: var(--ink); color: var(--paper); }
  & label:has(:focus-visible) { outline: 3px solid var(--red); outline-offset: 3px; }
  & input { position: absolute; width: 1px; height: 1px; opacity: 0; }
  &:has([value="new"]:checked) .feature:not([data-kind="new"]),
  &:has([value="pro"]:checked) .feature:not([data-kind="pro"]) { display: none; }
  & .feature { container-type: inline-size; }
  & .feature__in {
    @container (inline-size > 20rem) {
      display: grid; grid-template-columns: 9rem minmax(0, 1fr);
      & img { height: 100%; object-fit: cover; }
    }
  }
}

/* reduce: nothing moves by itself, and everything keeps its final look */
@media (prefers-reduced-motion: reduce) {
  .hero--cta :is(.cta, .ring), .hero--logo .logo-sweep, .hero--parallax .layer { animation: none; }
  .hero--logo .logo-sweep { background: var(--ink); }
}
~~~

~~~view 760 1100 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>معمل الـ hero: «طيّارة»</title>
<meta name="description" content="أربع أشكال hero لنفس المنتج، وتحت كل واحد: بيتحرك بإيه، وبيكلّف كام، وشكله إيه لو الميزة مش موجودة.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/lab.css">
<link rel="stylesheet" href="css/heroes.css">
</head>
<body>
<div class="lab">
  <aside class="rail">
    <h1>معمل الـ hero</h1>
    <p>نفس المنتج، بأربع بدايات. انزل وشوف كل واحدة على مسرحها.</p>
    <nav aria-label="الأشكال">
      <a href="#cta"><b>١</b> زرار وحلقة</a>
      <a href="#logo"><b>٢</b> لوجو ونور</a>
      <a href="#layers"><b>٣</b> طبقات</a>
      <a href="#cards"><b>٤</b> كروت وفلتر</a>
      <a href="#support"><b>؟</b> شغالة فين</a>
    </nav>
    <fieldset class="ruler">
      <legend>عرض المسرح</legend>
      <label><input type="radio" name="w" value="full" checked> كامل</label>
      <label><input type="radio" name="w" value="768"> 768</label>
      <label><input type="radio" name="w" value="390"> 390</label>
    </fieldset>
  </aside>

  <main>
    <section class="bench" id="cta" aria-labelledby="t1">
      <h2 id="t1"><b>١</b> زرار وحلقة</h2>
      <div class="stage hero hero--cta">
        <div class="hero__words">
          <h3>طيّارة ورق تطير من أول مرة</h3>
          <p>ورق وتلات عيدان وديل. بنعملها بإيدينا، وبنجرّب كل واحدة على السطح قبل ما تتباع.</p>
          <div class="cta-row">
            <span class="cta"><a href="#cards">اختار طيّارتك</a></span>
            <div class="ring" role="img" aria-label="الهوا النهارده مناسب بنسبة ٧٢٪"><span aria-hidden="true">٧٢٪</span></div>
            <p class="ring-note" aria-hidden="true">الهوا النهارده<br>مناسب للطيران</p>
          </div>
        </div>
        <img src="images/kite.svg" alt="" width="520" height="560">
      </div>
      <dl class="notes">
        <div><dt>بيتحرك بـ</dt><dd><code>@property --angle</code> و <code>--p</code></dd></div>
        <div><dt>التكلفة</dt><dd>رسم كل frame، على حتتين صغيرين</dd></div>
        <div><dt>لو مش موجودة</dt><dd>حد ملوّن واقف، وحلقة على ٧٢٪</dd></div>
      </dl>
    </section>

    <section class="bench" id="logo" aria-labelledby="t2">
      <h2 id="t2"><b>٢</b> لوجو ونور</h2>
      <div class="stage hero hero--logo">
        <div class="logo-box">
          <img class="logo-img" src="images/logo.svg" alt="" width="120" height="150">
          <span class="logo-sweep" aria-hidden="true"></span>
        </div>
        <div>
          <h3>طيّارة</h3>
          <p>ورش صغيرة، وسما كبيرة.</p>
        </div>
      </div>
      <dl class="notes">
        <div><dt>بيتحرك بـ</dt><dd><code>@property --sweep</code> جوه <code>mask</code></dd></div>
        <div><dt>التكلفة</dt><dd>رسم كل frame، بمساحة اللوجو</dd></div>
        <div><dt>لو مش موجودة</dt><dd>صورة اللوجو العادية</dd></div>
      </dl>
    </section>

    <section class="bench" id="layers" aria-labelledby="t3">
      <h2 id="t3"><b>٣</b> طبقات</h2>
      <div class="stage hero hero--parallax">
        <div class="scene" aria-hidden="true">
          <img class="layer" style="--depth: 0.2" src="images/layer-far.svg" alt="" width="1200" height="500">
          <img class="layer" style="--depth: 0.55" src="images/layer-mid.svg" alt="" width="1200" height="500">
          <img class="layer" style="--depth: 1" src="images/layer-near.svg" alt="" width="1200" height="500">
        </div>
        <h3>كل سطح ليه طيّارته</h3>
      </div>
      <dl class="notes">
        <div><dt>بيتحرك بـ</dt><dd><code>animation-timeline: view()</code></dd></div>
        <div><dt>التكلفة</dt><dd>ولا رسمة: <code>translate</code> بس</dd></div>
        <div><dt>لو مش موجودة</dt><dd>المشهد كامل وواقف</dd></div>
      </dl>
    </section>

    <section class="bench" id="cards" aria-labelledby="t4">
      <h2 id="t4"><b>٤</b> كروت وفلتر</h2>
      <div class="stage hero hero--features">
        <fieldset class="chips">
          <legend>مين اللي هيطيّرها؟</legend>
          <label><input type="radio" name="f" value="all" checked> الكل</label>
          <label><input type="radio" name="f" value="new"> أول مرة</label>
          <label><input type="radio" name="f" value="pro"> بيطيّر من زمان</label>
        </fieldset>
        <ul class="features">
          <li class="feature" data-kind="new"><div class="feature__in"><img src="images/k-hex.svg" alt="" width="200" height="200"><div><h3>المسدّسة</h3><p>بتاعة الشارع. ديلها طويل وبيثبّتها في الهوا الخفيف.</p><b>٦٠ ج</b></div></div></li>
          <li class="feature" data-kind="new"><div class="feature__in"><img src="images/k-diamond.svg" alt="" width="200" height="200"><div><h3>الماسة</h3><p>عودين بس. أسهل واحدة تتصلّح لو اتقطعت.</p><b>٤٥ ج</b></div></div></li>
          <li class="feature" data-kind="pro"><div class="feature__in"><img src="images/k-delta.svg" alt="" width="200" height="200"><div><h3>الجناح</h3><p>قماش مش ورق. بتطلع بسرعة ومحتاجة إيد هادية.</p><b>٢٢٠ ج</b></div></div></li>
          <li class="feature" data-kind="pro"><div class="feature__in"><img src="images/k-box.svg" alt="" width="200" height="200"><div><h3>الصندوق</h3><p>من غير ديل، ومحتاجة هوا شديد. الأعلى فيهم.</p><b>٣١٠ ج</b></div></div></li>
        </ul>
      </div>
      <dl class="notes">
        <div><dt>بيتغيّر بـ</dt><dd><code>:has()</code> و <code>@container</code></dd></div>
        <div><dt>التكلفة</dt><dd>ولا حاجة لحد ما تدوس</dd></div>
        <div><dt>لو مش موجودة</dt><dd>كل الكروت ظاهرة، فوق بعض</dd></div>
      </dl>
    </section>

    <section class="support" id="support" aria-labelledby="t5">
      <h2 id="t5"><b>؟</b> شغالة فين</h2>
      <div class="table-wrap" role="region" aria-label="جدول الدعم" tabindex="0">
        <table>
          <thead><tr><th scope="col">الميزة</th><th scope="col">Baseline</th><th scope="col">أول نسخة</th><th scope="col">لو مش موجودة</th></tr></thead>
          <tbody>
            <tr><th scope="row"><code>@property</code></th><td>low (يوليو ٢٠٢٤)</td><td>Chrome 85، و Firefox 128، و Safari 16.4</td><td>الحد واقف (<code>var(--angle, 0deg)</code>)، والحلقة بتنط لـ ٧٢ مرة واحدة</td></tr>
            <tr><th scope="row"><code>mask</code></th><td>high (ديسمبر ٢٠٢٣)</td><td>Chrome 120، و Firefox 53، و Safari 15.4</td><td>صورة اللوجو العادية</td></tr>
            <tr><th scope="row"><code>animation-timeline</code></th><td>low (أكتوبر ٢٠٢٦)</td><td>Chrome 115، و Firefox 159، و Safari 26</td><td>الطبقات واقفة</td></tr>
            <tr><th scope="row"><code>@container</code></th><td>high (فبراير ٢٠٢٣)</td><td>Chrome 105، و Firefox 110، و Safari 16</td><td>الصورة فوق الكلام في كل كارت</td></tr>
            <tr><th scope="row"><code>:has()</code></th><td>high (ديسمبر ٢٠٢٣)</td><td>Chrome 105، و Firefox 121، و Safari 15.4</td><td>الفلتر مبيخبّيش حاجة</td></tr>
            <tr><th scope="row">CSS nesting</th><td>high (ديسمبر ٢٠٢٣)</td><td>Chrome 120، و Firefox 117، و Safari 17.2</td><td>محتاج build بيفك الـ nesting</td></tr>
          </tbody>
        </table>
      </div>
      <p class="src">المصدر: باكدج <code>web-features</code> 3.51.0، نفس بيانات Baseline اللي MDN بيعرضها.</p>
    </section>
  </main>
</div>
</body>
</html>
~~~

**هتشوف إيه:** حد الزرار بيلف بأربع ألوان، والحلقة بتتملي. تحتهم خط نور بيعدّي على اللوجو. انزل على مهلك عند السطوح: السطوح بتطلع أسرع من الطيّارات، والطيّارات أسرع من السحاب. ودوس «أول مرة» هيفضل كارتين. ومن الشريط الجانبي اختار 390 وشوف كل hero بعرض الموبايل.

**(١) ليه [[@property]]؟** المتصفح شايف [[--angle]] نص زي أي نص، والنص ملوش نص طريق. لما تقول إنه [[<angle>]] بيعرف يمشي من 0 لـ 1turn درجة درجة. و [[inherits: false]] عشان التغيير ميوصلش للعناصر اللي جواه.

**الـ gradient على [[span]] حوالين الرابط:** لما اتقاس على Chrome 157، الـ gradient اللي بيقرا [[@property]] متحرك كان بيفضل واقف لو على [[<a href>]] نفسه. اتقاس تاني على Chrome 159 وبقى بيلف عادي. الـ span لسه ليه لازمة: الحد هو الـ [[padding]] بتاعه، والرابط جواه لونه سادة.

**(٢) النور جوه اللوجو:** [[mask]] بتقول: ورّي الخلفية في الحتت اللي فيها رسمة بس. فالنور gradient عادي بيعدّي على مستطيل، وانت شايفه من جوه اللوجو. الصورة العادية بتستخبى بـ [[visibility: hidden]] جوه [[@supports]]، مش برّه: من غير mask هي اللي بتبان.

**ليه الـ SVG مكتوب جوه الـ CSS؟** جرّب [[url("../images/logo.svg")]] وافتح الصفحة بدبل كليك: اللوجو بيختفي خالص، وفي الـ Console [[blocked by CORS policy]]. من [[file://]] Chrome بيرفض mask من ملف تاني. من سيرفر شغالة. والتحويل: [[<]] تبقى [[%3C]]، و [[>]] تبقى [[%3E]]، و [[#]] تبقى [[%23]].

**وكله في سطر واحد.** لو نزلت سطر جوه [[url("…")]] الـ CSS بيعتبر النص مقفولش، وباقي الملف بيقع معاه. اتجرّبت: اللوجو اختفى، والطبقات وقفت، والفلتر رجع شكله الأول، ومفيش ولا رسالة في الـ Console.

**(٣) الطبقات:** نفس الـ animation لكل الطبقات، والفرق [[--depth]] المكتوب في الـ HTML. و [[view()]] بيربطها بمكان المشهد في الشاشة: داخل من تحت = الأول، وطالع من فوق = الآخر. والصور أطول من المشهد بـ [[4rem]] من فوق ومن تحت، عشان وهي بتتحرك طرفها ميبانش.

**غلطة بتوقّف الـ parallax كله، وشكله سليم:** المسرح لازم يقص اللي طالع منه. لو كتبت [[overflow: hidden]] الطبقات مبتتحركش: [[hidden]] بيخلّي العنصر scroller، و [[view()]] بيمشي مع **أقرب scroller فوقه**، فبقى ماشي مع المسرح اللي عمره ما بيتحرك. [[overflow: clip]] بيقص من غير ما يبقى scroller.

**القياس: translate للطبقات وانت نازل:**

| المشهد فين | البعيدة 0.2 | الوسط 0.55 | القريبة 1 | كلهم مع [[overflow: hidden]] |
|---|---|---|---|---|
| لسه داخل من تحت | 11.5px | 31.7px | 57.6px | 0 |
| في نص الشاشة | 0 | 0 | 0 | 0 |
| طالع من فوق | ‎-12.4px | ‎-34.1px | ‎-62px | 0 |

**(٤) الفلتر والكروت:** [[&:has([value="new"]:checked)]] بيسأل الـ hero: مين المتعلّم عليه؟ وبيخفي الباقي. والكارت بيسأل عن عرضه هو: أوسع من [[20rem]] الصورة بتبقى جنب الكلام. و [[container-type]] على [[.feature]] والتغيير على [[.feature__in]] اللي جواه، عشان الـ container مبيغيّرش نفسه.

**الـ radio مخفي بـ [[opacity]] مش بـ [[display: none]]:** كده الـ Tab بيوصله والأسهم بتنقّل، والإطار بيبان على الـ label بـ [[:has(:focus-visible)]].

**التكلفة على Chrome 159، والصفحة سايباها ثانية:**

| الـ hero | رسمات في كل frame | ليه |
|---|---|---|
| زرار وحلقة | 2 | الـ gradient بيتغيّر، فلازم يترسم من جديد |
| لوجو ونور | 2 | نفس السبب |
| طبقات، وانت بتعمل scroll | 0 | [[translate]] بس: الصورة مرسومة مرة، والـ compositor بيحركها |
| كروت وفلتر | 0 | مفيش حاجة بتتحرك |

مقبول ليه؟ عشان المساحة صغيرة: حد زرار ولوجو. متعملش كده على خلفية الشاشة كلها. وخد بالك: وانت نازل عند الجدول، والاتنين برّه الشاشة، الرسم لسه شغال كل frame.

**من غير الميزة (الـ CSS اتغيّر قبل ما يوصل):**

| شلنا | اللي حصل |
|---|---|
| [[@property]] | الحد واقف بألوانه، والحلقة فاضية ربع ثانية وبعدها 72 مرة واحدة |
| [[mask]] | صورة اللوجو العادية |
| [[animation-timeline]] | [[translate: none]]، والمشهد كامل |
| [[:has()]] | الأربع كروت ظاهرين مهما اخترت |
| [[@container]] | الصورة فوق الكلام |

**reduce:** مفيش animation شغالة، والحلقة 72، واللوجو بلونه. و Lighthouse على Mobile: ‏Performance ‏100، و Accessibility ‏100. و axe صفر.

**لو بتجرّب «متصفح قديم» بسكريبت:** متشيلش كلمة [[@property]] بـ replace وخلاص. الكلمة مكتوبة كمان جوه comment في الملف، والـ replace هيبلع الـ [[*/]] معاها وباقي الـ CSS يقع. امسك اللي في أول السطر بس: [[/^@property [^}]+\}/gm]].

**لو استخدمت شعار حقيقي في الشغل:** صاحبه بيبقى ليه قواعد لألوانه. النور والتدريج عليه محتاجين موافقته.

**الجدول منين؟** باكدج [[web-features]]، ونفس الكلام على MDN في مربع Baseline فوق كل صفحة. low معناها اشتغلت في كل المتصفحات الكبيرة قريب، و high معناها بقالها سنتين ونص. وأول حاجة بتبصلها مش «ينفع ولا لأ»، لكن: لو مش موجودة، الصفحة شكلها إيه؟` },
        { lvl: "فكرة",
          dir: "css-weekly",
          t: R`ميزة CSS جديدة كل أسبوع`,
          site: 1,
          pic: "css-weekly",
          what: R`كل أسبوع اختار ميزة CSS لسه جديدة (من «Interop» أو «New to the web» أو MDN)، واعمل لها demo صغير بيحل مشكلة حقيقية كنت بتحلها بـ JavaScript، ومعاه fallback و [[@supports]]. والـ demos بتتجمع على رف اسمه «كبريتة»: كل ميزة علبة كبريت برسمتها، وجنبها عود.`,
          tree: R`css-weekly/ | فولدر الرف
  index.html | الرف: العلب الأربعة وواحدة فاضية. جاهز | كل أسبوع [[<li>]] جديد فيه
  supports.js | بيولّع العود لو الميزة شغالة عندك. انت اللي بتعمله | من غيره الرف شغال، والعيدان مطفية
  make-readmes.mjs | بيكتب الـ README الأربعة. انت اللي بتعمله | بيشتغل عندك بـ node، والموقع مش محتاجه
  css/ | ملفات الشكل
    base.css | شكل الرف وصفحة الـ demo. جاهز ومتلمسهوش | الـ CSS بتاع الميزة نفسها جوه صفحتها، عشان تتقري لوحدها
  01-field-sizing/ | علبة الأسبوع الأول. كل ميزة في فولدر | فولدر لكل ميزة: صفحتها وكلامها مع بعض، ولينك ثابت تبعته لأي حد
    index.html | الـ demo. انت اللي بتعمله
    README.md | المشكلة والحل والمتصفحات. السكريبت بيكتبه
  02-user-invalid/ | الأسبوع التاني
    index.html | الـ demo. انت اللي بتعمله
    README.md | السكريبت بيكتبه
  03-popover/ | الأسبوع التالت
    index.html | الـ demo. انت اللي بتعمله
    README.md | السكريبت بيكتبه
  04-light-dark/ | الأسبوع الرابع
    index.html | الـ demo. انت اللي بتعمله
    README.md | السكريبت بيكتبه
  images/ | الرسومات، جاهزة
    giraffe.svg | الزرافة، رقم ١
    rooster.svg | الديك، رقم ٢
    rabbit.svg | الأرنب، رقم ٣
    sunmoon.svg | شمس وقمر، رقم ٤
    match.svg | عود مطفي
    match-lit.svg | عود مولّع
    logo.svg | اللوجو`,
          ready: R`الفولدر فيه الرف وشكله ورسوماته. لينكات العلب مبتفتحش حاجة لحد ما تعمل صفحاتها. دي الملفات لو عايز تقراها:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>كبريتة: ميزة CSS كل أسبوع</title>
<meta name="description" content="كل أسبوع علبة كبريت فيها ميزة CSS جديدة بتحل حاجة كانت محتاجة JavaScript. العود بيولّع لو الميزة شغالة في متصفحك.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/base.css">
<script src="supports.js" defer></script>
</head>
<body class="shelf">
<header class="top">
  <h1>كبريتة</h1>
  <p>كل أسبوع علبة، وجواها ميزة CSS جديدة بتشيل حتة JavaScript. افتحها وجرّب.</p>
  <p class="lit" id="lit">العود بيولّع لو الميزة شغالة في متصفحك.</p>
</header>
<main>
  <ul class="boxes">
    <li class="box box--new" data-test="color: light-dark(#000, #fff)">
      <img src="images/sunmoon.svg" alt="" width="320" height="240">
      <div class="box__side">
        <p class="no">علبة الأسبوع، رقم ٤</p>
        <h2><a href="04-light-dark/index.html">شمس وقمر</a></h2>
        <p>لون واحد للوضعين بـ <code>light-dark()</code>، بدل ما تكتب كل لون مرتين.</p>
      </div>
      <p class="state">لسه متجرّبتش</p>
    </li>
    <li class="box" data-test="js:popover">
      <img src="images/rabbit.svg" alt="" width="320" height="240">
      <div class="box__side">
        <p class="no">رقم ٣</p>
        <h2><a href="03-popover/index.html">الأرنب</a></h2>
        <p>منيو بتطلع وتستخبى بـ <code>popover</code>.</p>
      </div>
      <p class="state">لسه متجرّبتش</p>
    </li>
    <li class="box" data-test="selector(:user-invalid)">
      <img src="images/rooster.svg" alt="" width="320" height="240">
      <div class="box__side">
        <p class="no">رقم ٢</p>
        <h2><a href="02-user-invalid/index.html">الديك</a></h2>
        <p>الغلط بيتقال في وقته بـ <code>:user-invalid</code>.</p>
      </div>
      <p class="state">لسه متجرّبتش</p>
    </li>
    <li class="box" data-test="field-sizing: content">
      <img src="images/giraffe.svg" alt="" width="320" height="240">
      <div class="box__side">
        <p class="no">رقم ١</p>
        <h2><a href="01-field-sizing/index.html">الزرافة</a></h2>
        <p>خانة بتطول مع الكلام بـ <code>field-sizing</code>.</p>
      </div>
      <p class="state">لسه متجرّبتش</p>
    </li>
    <li class="box box--empty">
      <p class="no">رقم ٥</p>
      <p>العلبة الجاية فاضية. اختار ميزة وارسم لها صورة.</p>
    </li>
  </ul>
</main>
</body>
</html>
~~~

~~~css css/base.css
/* ready, leave it as it is: the shelf of boxes, and the page every demo sits on */
:root { --red: #c02b18; --cream: #fdf1d5; --ink: #1d1a16; --yellow: #f7b733; --teal: #0f6b66; --blue: #1f4e8c; }
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; font-family: system-ui, "Segoe UI", Tahoma, sans-serif; font-size: 1.0625rem; line-height: 1.7; color: var(--cream); background: var(--red); }
h1, h2, p, ul { margin: 0; padding: 0; }
h1, h2 { line-height: 1.2; font-weight: 900; }
img { display: block; max-width: 100%; height: auto; }
a { color: inherit; }
code { direction: ltr; unicode-bidi: isolate; font-family: ui-monospace, Consolas, monospace; font-size: 0.92em; }
input, textarea, button { font: inherit; color: inherit; }
:focus-visible { outline: 4px solid var(--yellow); outline-offset: 3px; }

/* ---- the shelf ---- */
.shelf { padding: clamp(1rem, 3vw, 2.25rem) clamp(1rem, 4vw, 3.5rem) 3rem; }
.top { display: grid; grid-template-columns: auto minmax(0, 30rem); justify-content: space-between; align-items: end; gap: 0 2rem; margin-block-end: 1.5rem;
  & h1 { grid-row: span 2; font-size: clamp(3.6rem, 2rem + 7vw, 7rem); line-height: 1.05; }
  & .lit { justify-self: start; width: fit-content; padding-inline: 0.7rem; background: var(--yellow); color: var(--ink); font-weight: 800; }
}
.boxes { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.5rem; list-style: none; }

/* a box: the printed label, then the striking side with its match */
.box { position: relative; display: grid; grid-template-rows: auto 1fr auto; border: 6px solid var(--cream); background: var(--cream); color: var(--ink); transition: translate 0.2s;
  & > img { width: 100%; }
  & h2 { font-size: 1.7rem; }
  & h2 a { text-decoration: none; }
  & h2 a::after { content: ""; position: absolute; inset: 0; }
  &:hover { translate: 0 -4px; }
  &:has(a:focus-visible) { outline: 4px solid var(--yellow); outline-offset: 4px; }
  & a:focus-visible { outline: 0; }
}
.box__side { padding: 0.8rem 0.9rem 1rem; }
.no { font-weight: 700; }
.state { display: flex; align-items: center; gap: 0.6rem; min-height: 3.4rem; padding: 0.3rem 0.9rem; color: var(--cream); font-weight: 700; line-height: 1.4;
  background: radial-gradient(circle, #5a4636 1.4px, transparent 1.8px) 0 0 / 9px 9px #2c2119;
  &::before { content: ""; flex: none; width: 7.5rem; aspect-ratio: 240 / 52; background: url("../images/match.svg") center / contain no-repeat; }
  [data-ok="true"] > &::before { background-image: url("../images/match-lit.svg"); }
}
.box--new { grid-column: 1 / -1; grid-template: 1fr auto / minmax(0, 1fr) minmax(0, 1.4fr);
  & > img { grid-row: 1 / -1; height: 100%; min-height: 20rem; object-fit: cover; }
  & .box__side { align-self: center; padding: 1.25rem clamp(1.25rem, 4vw, 3rem); font-size: 1.25rem; }
  & h2 { font-size: clamp(2.6rem, 1.6rem + 3vw, 4.4rem); }
  & .state { padding-inline: clamp(1.25rem, 4vw, 3rem); }
}
.box--empty { display: grid; grid-template-rows: none; align-content: center; gap: 0.25rem; padding: 1.5rem; border: 4px dashed var(--cream); background: none; color: var(--cream); }

/* ---- a demo page: the label on one side, the thing you try on the other. --page is the color of its box ---- */
.demo { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); background: var(--page, var(--red));
  & > img { width: 100%; height: 100vh; position: sticky; inset-block-start: 0; object-fit: cover; object-position: var(--at, 50%) 50%; }
  & > main { padding: clamp(1.25rem, 4vw, 3.5rem); max-width: 44rem; }
  & h1 { margin-block: 1.5rem 0.5rem; font-size: clamp(2rem, 1.4rem + 2.4vw, 3.2rem); text-wrap: balance; }
}
.home { font-size: 1.3rem; font-weight: 900; text-underline-offset: 0.25em; }
.try { margin-block: 1.5rem; padding: clamp(1rem, 3vw, 1.75rem); background: var(--cream); color: var(--ink);
  & :focus-visible { outline-color: var(--blue); }
  & label { display: block; margin-block-end: 0.35rem; font-weight: 800; }
  & :is(textarea, input:not([type="radio"])) { display: block; width: 100%; padding: 0.6rem 0.8rem; border: 2px solid var(--ink); background: #fff; }
  & button { padding: 0.6rem 1.6rem; border: 0; background: var(--ink); color: var(--cream); font-weight: 800; cursor: pointer; }
}
.next { font-weight: 800; text-underline-offset: 0.25em; }

@media (max-width: 62rem) {
  .boxes { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 45rem) {
  .top { display: block; }
  .boxes { grid-template-columns: minmax(0, 1fr); }
  .box--new { grid-template: auto auto auto / minmax(0, 1fr); & > img { grid-row: auto; min-height: 0; } }
  .demo { display: block; & > img { position: static; height: auto; } }
}
@media (prefers-reduced-motion: reduce) { .box { transition: none; } }
~~~

~~~svg images/giraffe.svg
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
<clipPath id="c"><path d="M0 0H320V240H0z"/></clipPath><rect width="320" height="240" fill="#f7b733"/><g clip-path="url(#c)"><path d="M170 250L590 250L583.6 322.9zM170 250L564.7 393.6L533.7 460zM170 250L491.7 520L440 571.7zM170 250L380 613.7L313.6 644.7zM170 250L242.9 663.6L170 670zM170 250L97.1 663.6L26.4 644.7zM170 250L-40 613.7L-100 571.7zM170 250L-151.7 520L-193.7 460zM170 250L-224.7 393.6L-243.6 322.9zM170 250L-250 250L-243.6 177.1zM170 250L-224.7 106.4L-193.7 40zM170 250L-151.7 -20L-100 -71.7zM170 250L-40 -113.7L26.4 -144.7zM170 250L97.1 -163.6L170 -170zM170 250L242.9 -163.6L313.6 -144.7zM170 250L380 -113.7L440 -71.7zM170 250L491.7 -20L533.7 40zM170 250L564.7 106.4L583.6 177.1z" fill="#fbcb63"/><path d="M128 240C136 200 150 130 160 76L190 84C196 130 206 200 226 240z" fill="#fdf1d5"/><g fill="#c02b18"><path d="M137 212l7.8 -10.4l13 2.6l5.2 11.7l-13 9.1z"/><path d="M165 194l6.6 -8.8l11 2.2l4.4 9.9l-11 7.7z"/><path d="M148 176l6 -8l10 2l4 9l-10 7z"/><path d="M171 162l5.4 -7.2l9 1.8l3.6 8.1l-9 6.3z"/><path d="M153 146l5.4 -7.2l9 1.8l3.6 8.1l-9 6.3z"/><path d="M172 130l4.8 -6.4l8 1.6l3.2 7.2l-8 5.6z"/><path d="M159 116l4.2 -5.6000000000000005l7 1.4l2.8 6.3l-7 4.9z"/><path d="M176 102l3.6 -4.800000000000001l6 1.2l2.4 5.4l-6 4.2z"/></g><path d="M226 240C214 200 204 130 198 82L190 78L189 90C194 140 204 200 214 240z" fill="#c02b18"/><path d="M158 84C152 60 160 44 178 42C204 40 236 60 250 74C258 84 250 96 238 94C222 92 206 92 196 96C180 100 164 98 158 84z" fill="#fdf1d5"/><path d="M232 62C246 68 256 78 252 88C248 97 236 95 228 93C224 82 226 70 232 62z" fill="#c02b18"/><path d="M168 46L164 22M182 43L184 19" stroke="#fdf1d5" stroke-width="7" stroke-linecap="round"/><g fill="#1d1a16"><circle cx="164" cy="20" r="6"/><circle cx="184" cy="17" r="6"/><circle cx="200" cy="62" r="5"/><circle cx="243" cy="78" r="2.500"/></g><path d="M160 56C140 44 126 46 118 54C128 66 146 70 158 66z" fill="#fdf1d5"/><path d="M152 58C142 52 134 52 128 55C136 61 146 63 154 62z" fill="#c02b18"/><g fill="#0f6b66"><path d="M320 40C286 44 264 62 256 84C280 84 306 70 320 58z"/><path d="M320 84C296 84 274 92 262 104C286 114 308 108 320 102z"/><path d="M0 240C10 206 30 190 52 186C50 214 40 230 30 240zM60 240C62 216 76 202 96 198C96 220 90 232 84 240z"/></g></g>
</svg>
~~~

~~~svg images/rooster.svg
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
<clipPath id="c"><path d="M0 0H320V240H0z"/></clipPath><rect width="320" height="240" fill="#0f6b66"/><g clip-path="url(#c)"><path d="M216 250L636 250L629.6 322.9zM216 250L610.7 393.6L579.7 460zM216 250L537.7 520L486 571.7zM216 250L426 613.7L359.6 644.7zM216 250L288.9 663.6L216 670zM216 250L143.1 663.6L72.4 644.7zM216 250L6 613.7L-54 571.7zM216 250L-105.7 520L-147.7 460zM216 250L-178.7 393.6L-197.6 322.9zM216 250L-204 250L-197.6 177.1zM216 250L-178.7 106.4L-147.7 40zM216 250L-105.7 -20L-54 -71.7zM216 250L6 -113.7L72.4 -144.7zM216 250L143.1 -163.6L216 -170zM216 250L288.9 -163.6L359.6 -144.7zM216 250L426 -113.7L486 -71.7zM216 250L537.7 -20L579.7 40zM216 250L610.7 106.4L629.6 177.1z" fill="#1a7c76"/><circle cx="236" cy="240" r="84" fill="#f7b733"/><path d="M120 150C70 150 34 118 30 66C64 74 100 92 128 126z" fill="#fdf1d5"/><path d="M124 142C84 124 62 84 74 38C102 58 126 88 138 122z" fill="#f7b733"/><path d="M130 136C108 104 104 66 124 30C146 58 154 92 150 124z" fill="#fdf1d5"/><path d="M116 158C74 168 42 156 22 128C56 118 92 126 122 142z" fill="#f7b733"/><path d="M112 142C140 118 170 128 184 104C192 90 192 78 196 66C208 50 236 52 240 74C242 96 238 112 234 134C230 174 200 196 166 194C132 192 108 174 112 142z" fill="#c02b18"/><path d="M190 88C200 96 222 98 240 88C240 104 238 118 234 134C216 144 192 138 182 118C188 106 188 98 190 88z" fill="#f7b733"/><path d="M128 154C146 146 172 150 190 160C176 180 142 184 128 154z" fill="#fdf1d5"/><path d="M140 160C152 158 166 160 176 164M146 170C154 170 162 171 168 172" stroke="#c02b18" stroke-width="3" fill="none"/><path d="M196 62C188 50 194 38 202 42C202 28 216 26 218 38C226 28 240 34 236 48C244 48 246 58 238 66z" fill="#fdf1d5"/><path d="M238 66L268 52L250 72L266 86L238 82z" fill="#f7b733"/><path d="M232 88C242 90 244 106 234 110C226 106 226 94 232 88z" fill="#fdf1d5"/><circle cx="222" cy="70" r="5" fill="#1d1a16"/><path d="M158 192L152 226M180 190L186 226M152 226l-14 8M152 226l4 10M152 226l14 6M186 226l-12 8M186 226l4 10M186 226l16 5" stroke="#1d1a16" stroke-width="6" stroke-linecap="round"/><path d="M284 40l22 -12M288 62h24M284 84l22 12" stroke="#fdf1d5" stroke-width="6" stroke-linecap="round"/></g>
</svg>
~~~

~~~svg images/rabbit.svg
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
<clipPath id="c"><path d="M0 0H320V240H0z"/></clipPath><rect width="320" height="240" fill="#1f4e8c"/><g clip-path="url(#c)"><path d="M160 130L490 130L485.9 181.6zM160 130L473.8 232L454 279.8zM160 130L427 324L393.3 363.3zM160 130L354 397L309.8 424zM160 130L262 443.8L211.6 455.9zM160 130L160 460L108.4 455.9zM160 130L58 443.8L10.2 424zM160 130L-34 397L-73.3 363.3zM160 130L-107 324L-134 279.8zM160 130L-153.8 232L-165.9 181.6zM160 130L-170 130L-165.9 78.4zM160 130L-153.8 28L-134 -19.8zM160 130L-107 -64L-73.3 -103.3zM160 130L-34 -137L10.2 -164zM160 130L58 -183.8L108.4 -195.9zM160 130L160 -200L211.6 -195.9zM160 130L262 -183.8L309.8 -164zM160 130L354 -137L393.3 -103.3zM160 130L427 -64L454 -19.8zM160 130L473.8 28L485.9 78.4z" fill="#2b5f9f"/><path d="M136 96C118 64 116 26 130 14C146 22 154 58 154 92zM184 96C202 64 204 26 190 14C174 22 166 58 166 92z" fill="#fdf1d5"/><path d="M137 82C128 60 126 38 131 28C140 38 145 62 146 84zM183 82C192 60 194 38 189 28C180 38 175 62 174 84z" fill="#c02b18"/><path d="M160 76C190 76 206 96 204 120C202 144 184 158 160 158C136 158 118 144 116 120C114 96 130 76 160 76z" fill="#fdf1d5"/><g fill="#1d1a16"><circle cx="142" cy="108" r="6"/><circle cx="178" cy="108" r="6"/></g><path d="M152 122H168L160 131z" fill="#c02b18"/><path d="M160 131V138M160 138C156 144 148 143 146 138M160 138C164 144 172 143 174 138" fill="none" stroke="#1d1a16" stroke-width="3" stroke-linecap="round"/><path d="M106 124l-26 -6M106 132l-26 4M214 124l26 -6M214 132l26 4" stroke="#fdf1d5" stroke-width="3" stroke-linecap="round"/><path d="M88 160H232L220 250H100z" fill="#1d1a16"/><path d="M94 196H226L222 220H98z" fill="#c02b18"/><path d="M60 160C60 146 104 142 160 142C216 142 260 146 260 160C260 174 216 180 160 180C104 180 60 174 60 160z" fill="#1d1a16"/><path d="M78 159C84 151 118 150 160 150C202 150 236 151 242 159C230 166 202 168 160 168C118 168 90 166 78 159z" fill="#3a342c"/><path d="M116 158C112 144 118 138 128 140C138 142 142 152 140 164zM204 158C208 144 202 138 192 140C182 142 178 152 180 164z" fill="#fdf1d5"/><g fill="#f7b733"><path d="M52 60l6 14 14 6-14 6-6 14-6-14-14-6 14-6zM272 52l5 12 12 5-12 5-5 12-5-12-12-5 12-5zM262 206l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/></g></g>
</svg>
~~~

~~~svg images/sunmoon.svg
<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
<clipPath id="a"><path d="M160 0H320V240H160z"/></clipPath><clipPath id="b"><path d="M0 0H160V240H0z"/></clipPath><rect width="320" height="240" fill="#fdf1d5"/><path d="M0 0H160V240H0z" fill="#1f4e8c"/><g clip-path="url(#a)"><g fill="#c02b18"><path transform="rotate(0 160 120)" d="M150 46L160 8L170 46z"/><path transform="rotate(22.5 160 120)" d="M150 46L160 22L170 46z"/><path transform="rotate(45 160 120)" d="M150 46L160 8L170 46z"/><path transform="rotate(67.5 160 120)" d="M150 46L160 22L170 46z"/><path transform="rotate(90 160 120)" d="M150 46L160 8L170 46z"/><path transform="rotate(112.5 160 120)" d="M150 46L160 22L170 46z"/><path transform="rotate(135 160 120)" d="M150 46L160 8L170 46z"/><path transform="rotate(157.5 160 120)" d="M150 46L160 22L170 46z"/><path transform="rotate(180 160 120)" d="M150 46L160 8L170 46z"/><path transform="rotate(202.5 160 120)" d="M150 46L160 22L170 46z"/><path transform="rotate(225 160 120)" d="M150 46L160 8L170 46z"/><path transform="rotate(247.5 160 120)" d="M150 46L160 22L170 46z"/><path transform="rotate(270 160 120)" d="M150 46L160 8L170 46z"/><path transform="rotate(292.5 160 120)" d="M150 46L160 22L170 46z"/><path transform="rotate(315 160 120)" d="M150 46L160 8L170 46z"/><path transform="rotate(337.5 160 120)" d="M150 46L160 22L170 46z"/></g><circle cx="160" cy="120" r="66" fill="#f7b733"/><circle cx="184" cy="108" r="6" fill="#1d1a16"/><path d="M160 142C174 150 190 146 198 134" fill="none" stroke="#1d1a16" stroke-width="5" stroke-linecap="round"/><circle cx="206" cy="128" r="9" fill="#c02b18"/></g><g clip-path="url(#b)"><circle cx="160" cy="120" r="66" fill="#fdf1d5"/><path d="M122 110C128 116 138 116 144 110M160 142C150 148 140 146 134 138" fill="none" stroke="#1d1a16" stroke-width="5" stroke-linecap="round"/><circle cx="118" cy="140" r="7" fill="#e3cfa0"/><circle cx="142" cy="78" r="9" fill="#e3cfa0"/><g fill="#f7b733"><path transform="translate(50 50) scale(1.4)" d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3z"/><path transform="translate(84 190) scale(1.2)" d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3z"/><path transform="translate(28 130) scale(0.8)" d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3z"/><path transform="translate(104 28) scale(0.8)" d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3z"/><path transform="translate(38 206) scale(0.7)" d="M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3z"/></g></g>
</svg>
~~~

~~~svg images/match.svg
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="52" viewBox="0 0 240 52">
<path d="M52 21H236V31H52z" fill="#e9c48a"/><path d="M52 27H236V31H52z" fill="#c99a58"/><path d="M58 15C44 13 30 18 30 26C30 34 44 39 58 37z" fill="#8d1f11"/><path d="M36 22C40 19 46 18 52 18" stroke="#c4553f" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>
~~~

~~~svg images/match-lit.svg
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="52" viewBox="0 0 240 52">
<path d="M52 21H236V31H52z" fill="#e9c48a"/><path d="M52 27H236V31H52z" fill="#c99a58"/><path d="M76 21H52V31H76z" fill="#5a3a22"/><path d="M66 40C44 54 14 48 2 27C16 32 20 26 18 12C30 14 34 8 38 0C54 6 74 18 66 40z" fill="#c02b18"/><path d="M62 37C46 46 26 42 16 30C28 32 30 24 30 17C38 19 42 14 44 9C56 14 68 24 62 37z" fill="#f7b733"/><path d="M58 33C50 38 38 36 32 29C40 30 42 25 43 20C52 21 62 25 58 33z" fill="#fdf1d5"/>
</svg>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
<rect width="48" height="48" rx="8" fill="#c02b18"/><path d="M8 20H40V42H8z" fill="#fdf1d5"/><path d="M8 36H40V42H8z" fill="#1d1a16"/><path d="M21 20V10H25V20z" fill="#e9c48a"/><path d="M23 1C30 6 29 13 23 13C17 13 16 8 23 1z" fill="#f7b733"/>
</svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[css-weekly.zip]]، وفكّه في المكان اللي بتحط فيه شغلك.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd css-weekly
mkdir 01-field-sizing
mkdir 02-user-invalid
mkdir 03-popover
mkdir 04-light-dark
ni 01-field-sizing/index.html, 02-user-invalid/index.html, 03-popover/index.html, 04-light-dark/index.html, supports.js, make-readmes.mjs
code .
~~~

~~~bash
cd css-weekly
mkdir 01-field-sizing
mkdir 02-user-invalid
mkdir 03-popover
mkdir 04-light-dark
touch 01-field-sizing/index.html 02-user-invalid/index.html 03-popover/index.html 04-light-dark/index.html supports.js make-readmes.mjs
code .
~~~

**٣. علبة واحدة في الأسبوع.** ابدأ بـ [[01-field-sizing/index.html]]: اربط [[../css/base.css]]، واكتب الـ demo، وجرّبه.

**٤. اكتب القديم قبل الجديد.** الأول شكل الصفحة من غير الميزة، وبعده [[@supports]] وجواها الجديد.

**٥. جرّب القديم.** غلّط اسم الميزة حرف (مثلًا [[field-sizin]]) واعمل refresh: ده اللي هيشوفه متصفح مش بيدعمها.`,
          done: R`٤ demos في repo واحد، كل واحد فيه README: المشكلة، والحل القديم، والحل الجديد، والمتصفحات اللي بتدعمه من MDN، وإيه اللي بيحصل في المتصفح اللي مش بيدعمه.`,
          ext: R`حوّلهم لصفحة واحدة بتقرا [[CSS.supports()]] وبتعرض لكل ميزة «شغالة عندك» ولا لأ. (الرف جاهز، و [[supports.js]] في الحل بيعمل كده.) وبعدها املا العلبة الخامسة بميزة من عندك.`,
          sol: R`~~~html 01-field-sizing/index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الزرافة: خانة بتطول مع الكلام | كبريتة</title>
<link rel="icon" href="../images/logo.svg">
<link rel="stylesheet" href="../css/base.css">
<style>
  body { --page: var(--teal); }
  /* old browsers: 3 lines, and the reader can drag it taller */
  textarea { min-height: calc(3lh + 1.2rem + 4px); max-height: calc(12lh + 1.2rem + 4px); resize: vertical; }
  @supports (field-sizing: content) {
    textarea { field-sizing: content; resize: none; }   /* new: it grows with what you type, up to 12 lines */
  }
</style>
</head>
<body class="demo">
<img src="../images/giraffe.svg" alt="" width="320" height="240">
<main>
  <a class="home" href="../index.html">كبريتة</a>
  <h1>خانة بتطول مع الكلام</h1>
  <p>اكتب أكتر من تلات سطور. الخانة بتطول لوحدها لحد ١٢ سطر، ومن غير ولا سطر JavaScript.</p>
  <div class="try">
    <label for="msg">اكتب رسالة على ضهر العلبة</label>
    <textarea id="msg"></textarea>
  </div>
  <a class="next" href="../02-user-invalid/index.html">العلبة اللي بعدها: الديك</a>
</main>
</body>
</html>
~~~

~~~html 02-user-invalid/index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الديك: الغلط بيتقال في وقته | كبريتة</title>
<link rel="icon" href="../images/logo.svg">
<link rel="stylesheet" href="../css/base.css">
<style>
  body { --at: 80%; }   /* a narrow screen crops the picture: keep the head */
  .err { display: none; margin-block-start: 0.35rem; color: var(--red); font-weight: 700; }
  /* :invalid would turn the empty field red the moment the page opens.
     :user-invalid waits until the reader has changed it and left it (or tried to submit) */
  .try input:user-invalid { border-color: var(--red); outline-color: var(--red); }
  input:user-invalid + .err { display: block; }
  button { margin-block-start: 1rem; }
</style>
</head>
<body class="demo">
<img src="../images/rooster.svg" alt="" width="320" height="240">
<main>
  <a class="home" href="../index.html">كبريتة</a>
  <h1>الغلط بيتقال في وقته</h1>
  <p>الخانة مش حمرا وانت لسه داخل. اكتب إيميل ناقص واخرج منها.</p>
  <form class="try">
    <label for="mail">إيميلك، ونبعتلك علبة كل أسبوع</label>
    <input id="mail" type="email" dir="ltr" required autocomplete="email" aria-describedby="mail-err">
    <p class="err" id="mail-err">الإيميل ناقص. المفروض يبقى زي sara@example.com</p>
    <button>اشترك</button>
  </form>
  <a class="next" href="../03-popover/index.html">العلبة اللي بعدها: الأرنب</a>
</main>
</body>
</html>
~~~

~~~html 03-popover/index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>الأرنب: منيو من غير JavaScript | كبريتة</title>
<link rel="icon" href="../images/logo.svg">
<link rel="stylesheet" href="../css/base.css">
<style>
  body { --page: var(--blue); }
  .try button { anchor-name: --boxes; }
  .menu { padding: 0.4rem; border: 3px solid var(--ink); background: var(--cream); color: var(--ink); }
  .menu ul { list-style: none; }
  .menu a { display: block; padding: 0.45rem 1rem; font-weight: 700; text-decoration: none; }
  .menu a:hover { background: var(--yellow); }
  /* with anchor positioning the menu hangs from the button; without it, it opens in the middle of the screen */
  @supports (position-area: bottom) {
    .menu { position-anchor: --boxes; position-area: bottom span-left; margin: 6px 0; }
  }
</style>
</head>
<body class="demo">
<img src="../images/rabbit.svg" alt="" width="320" height="240">
<main>
  <a class="home" href="../index.html">كبريتة</a>
  <h1>منيو بتطلع من الزرار</h1>
  <p>الزرار بيفتحها، و Escape أو دوسة برّه بتقفلها. المتصفح بيعمل ده كله.</p>
  <div class="try">
    <button popovertarget="boxes">كل العلب</button>
    <div class="menu" id="boxes" popover>
      <ul>
        <li><a href="../01-field-sizing/index.html">١. الزرافة</a></li>
        <li><a href="../02-user-invalid/index.html">٢. الديك</a></li>
        <li><a href="../04-light-dark/index.html">٤. شمس وقمر</a></li>
      </ul>
    </div>
  </div>
  <a class="next" href="../04-light-dark/index.html">العلبة اللي بعدها: شمس وقمر</a>
</main>
</body>
</html>
~~~

~~~html 04-light-dark/index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>شمس وقمر: لون واحد للوضعين | كبريتة</title>
<link rel="icon" href="../images/logo.svg">
<link rel="stylesheet" href="../css/base.css">
<style>
  /* old way: every color twice, once more inside @media (prefers-color-scheme: dark) */
  :root { color-scheme: light dark; --bg: #f7b733; --fg: #1d1a16; --card: #fdf1d5; }
  @media (prefers-color-scheme: dark) { :root { --bg: #14233b; --fg: #fdf1d5; --card: #22375a; } }
  /* new way: one line per color; color-scheme decides which one is used */
  @supports (color: light-dark(#000, #fff)) {
    :root { --bg: light-dark(#f7b733, #14233b); --fg: light-dark(#1d1a16, #fdf1d5); --card: light-dark(#fdf1d5, #22375a); }
  }
  /* the switch only changes color-scheme: every light-dark() on the page follows */
  :root:has(#light:checked) { color-scheme: light; }
  :root:has(#dark:checked) { color-scheme: dark; }
  body { --page: var(--bg); color: var(--fg); }
  .try { background: var(--card); color: var(--fg); }
  fieldset { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; margin: 0; border: 0; }
  legend { float: inline-start; width: 100%; padding: 0; font-weight: 800; }
  .try label { font-weight: 400; }
  :focus-visible { outline-color: var(--fg); }
</style>
</head>
<body class="demo">
<img src="../images/sunmoon.svg" alt="" width="320" height="240">
<main>
  <a class="home" href="../index.html">كبريتة</a>
  <h1>لون واحد للوضعين</h1>
  <p>كل لون هنا مكتوب مرة واحدة، وجواه الفاتح والغامق. اختار، والصفحة كلها بتتقلب.</p>
  <fieldset class="try">
    <legend>الوضع</legend>
    <label><input type="radio" name="theme" id="auto" checked> زي الجهاز</label>
    <label><input type="radio" name="theme" id="light"> فاتح</label>
    <label><input type="radio" name="theme" id="dark"> غامق</label>
  </fieldset>
  <a class="next" href="../index.html">ارجع للرف</a>
</main>
</body>
</html>
~~~

~~~js supports.js
// each box asks the browser itself: CSS.supports() for CSS, and the property on the element for popover
let lit = 0;
const boxes = document.querySelectorAll("[data-test]");
for (const box of boxes) {
  const test = box.dataset.test;
  const ok = test === "js:popover" ? "popover" in HTMLElement.prototype : CSS.supports(test);
  box.dataset.ok = ok;
  box.querySelector(".state").textContent = ok ? "شغالة عندك" : "مش شغالة عندك، والبديل هو اللي ظاهر";
  if (ok) lit++;
}
const ar = n => n.toLocaleString("ar-EG");
document.querySelector("#lit").textContent = ar(lit) + " من " + ar(boxes.length) + " مولّعين في متصفحك.";
~~~

~~~js make-readmes.mjs
// node make-readmes.mjs: one README per demo; the support line comes from the web-features package
import fs from "node:fs";
import { features } from "web-features";

const demos = [
  { dir: "01-field-sizing", id: "field-sizing", title: "الزرافة: خانة بتطول مع الكلام (field-sizing)",
    problem: "خانة الرسالة بتفضل ٣ سطور، والكلام الطويل بيعمل scroll جواها.",
    old: "JavaScript على $__btinput$__bt: $__btel.style.height = \"auto\"; el.style.height = el.scrollHeight + \"px\"$__bt.",
    now: "$__btfield-sizing: content$__bt، والحد الأقصى $__btmax-height$__bt بـ ١٢ سطر.",
    without: "الخانة ٣ سطور ثابتة، و $__btresize: vertical$__bt بتخلّي القارئ يكبّرها بإيده." },
  { dir: "02-user-invalid", id: "user-pseudos", title: "الديك: الغلط بيتقال في وقته (:user-invalid)",
    problem: "$__bt:invalid$__bt بيلوّن الخانة الفاضية أحمر أول ما الصفحة تفتح.",
    old: "JavaScript بيحط كلاس $__bttouched$__bt في $__btblur$__bt، والـ CSS $__bt.touched:invalid$__bt.",
    now: "$__btinput:user-invalid$__bt بيستنى لحد ما القارئ يغيّر الخانة ويخرج منها، أو يجرّب يبعت.",
    without: "مفيش لون أحمر خالص، والمتصفح لسه بيوقف الإرسال برسالته ($__btrequired$__bt و $__bttype=email$__bt)." },
  { dir: "03-popover", id: "popover", title: "الأرنب: منيو من غير JavaScript (popover)",
    problem: "منيو بيتفتح بزرار ويتقفل بـ Escape أو دوسة برّه، وبيظهر فوق كل حاجة.",
    old: "JavaScript للفتح والقفل، و listener على $__btdocument$__bt للدوسة برّه، و $__btz-index$__bt كبير.",
    now: "$__btpopover$__bt على المنيو و $__btpopovertarget$__bt على الزرار. المتصفح بيعمل الباقي، وبيحطها في الـ top layer.",
    without: "المتصفح مبيعرفش $__btpopover$__bt، فالمنيو بتبان على طول كلستة لينكات تحت الزرار: شغالة، بس من غير فتح وقفل." },
  { dir: "04-light-dark", id: "light-dark", title: "شمس وقمر: لون واحد للوضعين (light-dark)",
    problem: "كل لون مكتوب مرتين: مرة عادي، ومرة جوه $__bt@media (prefers-color-scheme: dark)$__bt.",
    old: "متغيرات بتتكتب تاني في الـ media query، وكلاس على $__bthtml$__bt للزرار.",
    now: "$__btlight-dark(فاتح, غامق)$__bt لكل لون، و $__btcolor-scheme$__bt بيختار. الزرار بيغيّر $__btcolor-scheme$__bt بس.",
    without: "الطريقة القديمة هي اللي شغالة: الصفحة بتمشي مع الجهاز، والزرار مبيغيّرش حاجة." },
];

for (const d of demos) {
  const s = features[d.id].status;
  const support = Object.entries(s.support).map(([k, v]) => $__bt$__{k} $__{v}$__bt).join("، ");
  fs.writeFileSync(new URL(d.dir + "/README.md", import.meta.url), $__bt# $__{d.title}

**المشكلة:** $__{d.problem}

**الحل القديم:** $__{d.old}

**الحل الجديد:** $__{d.now}

**المتصفحات (web-features، نفس بيانات Baseline في MDN):** Baseline $__{s.baseline || "limited"}$__{s.baseline_low_date ? " من " + s.baseline_low_date : ""}. أول نسخة: $__{support}.

**في متصفح مش بيدعمها:** $__{d.without}
$__bt);
  console.log(d.dir, "Baseline", s.baseline || "limited", s.baseline_low_date || "");
}
~~~

السكريبت بياخد أرقام المتصفحات من باكدج [[web-features]]:

~~~bash
npm init -y
npm i web-features
node make-readmes.mjs
~~~

~~~text
01-field-sizing Baseline low 2026-06-16
02-user-invalid Baseline high 2023-11-02
03-popover Baseline low 2025-01-27
04-light-dark Baseline high 2024-05-13
~~~

هيظهر عندك [[package.json]] و [[package-lock.json]]، دول يترفعوا مع الشغل. و [[node_modules]] لأ: حطها في [[.gitignore]]. والـ README اللي طلعت:

~~~md 01-field-sizing/README.md
# الزرافة: خانة بتطول مع الكلام (field-sizing)

**المشكلة:** خانة الرسالة بتفضل ٣ سطور، والكلام الطويل بيعمل scroll جواها.

**الحل القديم:** JavaScript على $__btinput$__bt: $__btel.style.height = "auto"; el.style.height = el.scrollHeight + "px"$__bt.

**الحل الجديد:** $__btfield-sizing: content$__bt، والحد الأقصى $__btmax-height$__bt بـ ١٢ سطر.

**المتصفحات (web-features، نفس بيانات Baseline في MDN):** Baseline low من 2026-06-16. أول نسخة: chrome 123، chrome_android 123، edge 123، firefox 152، firefox_android 152، safari 26.2، safari_ios 26.2.

**في متصفح مش بيدعمها:** الخانة ٣ سطور ثابتة، و $__btresize: vertical$__bt بتخلّي القارئ يكبّرها بإيده.
~~~

~~~md 02-user-invalid/README.md
# الديك: الغلط بيتقال في وقته (:user-invalid)

**المشكلة:** $__bt:invalid$__bt بيلوّن الخانة الفاضية أحمر أول ما الصفحة تفتح.

**الحل القديم:** JavaScript بيحط كلاس $__bttouched$__bt في $__btblur$__bt، والـ CSS $__bt.touched:invalid$__bt.

**الحل الجديد:** $__btinput:user-invalid$__bt بيستنى لحد ما القارئ يغيّر الخانة ويخرج منها، أو يجرّب يبعت.

**المتصفحات (web-features، نفس بيانات Baseline في MDN):** Baseline high من 2023-11-02. أول نسخة: chrome 119، chrome_android 119، edge 119، firefox 88، firefox_android 88، safari 16.5، safari_ios 16.5.

**في متصفح مش بيدعمها:** مفيش لون أحمر خالص، والمتصفح لسه بيوقف الإرسال برسالته ($__btrequired$__bt و $__bttype=email$__bt).
~~~

~~~md 03-popover/README.md
# الأرنب: منيو من غير JavaScript (popover)

**المشكلة:** منيو بيتفتح بزرار ويتقفل بـ Escape أو دوسة برّه، وبيظهر فوق كل حاجة.

**الحل القديم:** JavaScript للفتح والقفل، و listener على $__btdocument$__bt للدوسة برّه، و $__btz-index$__bt كبير.

**الحل الجديد:** $__btpopover$__bt على المنيو و $__btpopovertarget$__bt على الزرار. المتصفح بيعمل الباقي، وبيحطها في الـ top layer.

**المتصفحات (web-features، نفس بيانات Baseline في MDN):** Baseline low من 2025-01-27. أول نسخة: chrome 116، chrome_android 116، edge 116، firefox 125، firefox_android 125، safari 17، safari_ios 18.3.

**في متصفح مش بيدعمها:** المتصفح مبيعرفش $__btpopover$__bt، فالمنيو بتبان على طول كلستة لينكات تحت الزرار: شغالة، بس من غير فتح وقفل.
~~~

~~~md 04-light-dark/README.md
# شمس وقمر: لون واحد للوضعين (light-dark)

**المشكلة:** كل لون مكتوب مرتين: مرة عادي، ومرة جوه $__bt@media (prefers-color-scheme: dark)$__bt.

**الحل القديم:** متغيرات بتتكتب تاني في الـ media query، وكلاس على $__bthtml$__bt للزرار.

**الحل الجديد:** $__btlight-dark(فاتح, غامق)$__bt لكل لون، و $__btcolor-scheme$__bt بيختار. الزرار بيغيّر $__btcolor-scheme$__bt بس.

**المتصفحات (web-features، نفس بيانات Baseline في MDN):** Baseline high من 2024-05-13. أول نسخة: chrome 123، chrome_android 123، edge 123، firefox 120، firefox_android 120، safari 17.5، safari_ios 17.5.

**في متصفح مش بيدعمها:** الطريقة القديمة هي اللي شغالة: الصفحة بتمشي مع الجهاز، والزرار مبيغيّرش حاجة.
~~~

~~~view 760 1100 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>كبريتة: ميزة CSS كل أسبوع</title>
<meta name="description" content="كل أسبوع علبة كبريت فيها ميزة CSS جديدة بتحل حاجة كانت محتاجة JavaScript. العود بيولّع لو الميزة شغالة في متصفحك.">
<link rel="icon" href="images/logo.svg">
<link rel="stylesheet" href="css/base.css">
<script src="supports.js" defer></script>
</head>
<body class="shelf">
<header class="top">
  <h1>كبريتة</h1>
  <p>كل أسبوع علبة، وجواها ميزة CSS جديدة بتشيل حتة JavaScript. افتحها وجرّب.</p>
  <p class="lit" id="lit">العود بيولّع لو الميزة شغالة في متصفحك.</p>
</header>
<main>
  <ul class="boxes">
    <li class="box box--new" data-test="color: light-dark(#000, #fff)">
      <img src="images/sunmoon.svg" alt="" width="320" height="240">
      <div class="box__side">
        <p class="no">علبة الأسبوع، رقم ٤</p>
        <h2><a href="04-light-dark/index.html">شمس وقمر</a></h2>
        <p>لون واحد للوضعين بـ <code>light-dark()</code>، بدل ما تكتب كل لون مرتين.</p>
      </div>
      <p class="state">لسه متجرّبتش</p>
    </li>
    <li class="box" data-test="js:popover">
      <img src="images/rabbit.svg" alt="" width="320" height="240">
      <div class="box__side">
        <p class="no">رقم ٣</p>
        <h2><a href="03-popover/index.html">الأرنب</a></h2>
        <p>منيو بتطلع وتستخبى بـ <code>popover</code>.</p>
      </div>
      <p class="state">لسه متجرّبتش</p>
    </li>
    <li class="box" data-test="selector(:user-invalid)">
      <img src="images/rooster.svg" alt="" width="320" height="240">
      <div class="box__side">
        <p class="no">رقم ٢</p>
        <h2><a href="02-user-invalid/index.html">الديك</a></h2>
        <p>الغلط بيتقال في وقته بـ <code>:user-invalid</code>.</p>
      </div>
      <p class="state">لسه متجرّبتش</p>
    </li>
    <li class="box" data-test="field-sizing: content">
      <img src="images/giraffe.svg" alt="" width="320" height="240">
      <div class="box__side">
        <p class="no">رقم ١</p>
        <h2><a href="01-field-sizing/index.html">الزرافة</a></h2>
        <p>خانة بتطول مع الكلام بـ <code>field-sizing</code>.</p>
      </div>
      <p class="state">لسه متجرّبتش</p>
    </li>
    <li class="box box--empty">
      <p class="no">رقم ٥</p>
      <p>العلبة الجاية فاضية. اختار ميزة وارسم لها صورة.</p>
    </li>
  </ul>
</main>
</body>
</html>
~~~

**هتشوف إيه:** رف أحمر عليه أربع علب، وعلبة الأسبوع كبيرة فوق. على جنب كل علبة عود: مولّع لو الميزة شغالة في متصفحك. افتح الموقع ودوس على الأرنب، ومن زرار «كل العلب» هتلف على الباقي.

**الترتيب المهم في كل demo: ابدأ بالقديم اللي شغال، وحط الجديد جوه [[@supports]].** كده اللي متصفحه قديم بياخد حاجة شغالة، مش صفحة ناقصة.

**القياس على Chrome 159، وبعده نفس الصفحة والميزة متشالة:**

| الـ demo | مع الميزة | من غيرها |
|---|---|---|
| الزرافة | الخانة 110px، ومع ٨ سطور 254px، وواقفة عند 370px (١٢ سطر) وبعدها scroll | 110px على طول، وبتتشد باليد |
| الديك | لا وانت داخل ولا وانت بتكتب. بعد ما تخرج: حد أحمر ورسالة | مفيش أحمر، والمتصفح بيوقف الإرسال برسالته |
| الأرنب | المنيو تحت الزرار على طول، وطرفها على طرفه | لستة لينكات باينة على طول تحت الزرار |
| شمس وقمر | الأصفر بيبقى كحلي من أول دوسة | الصفحة ماشية مع الجهاز، والزرار مبيغيّرش |

**الزرافة:** [[lh]] = ارتفاع سطر. [[3lh]] لوحدها كانت هتطلّع أقل من ٣ سطور، لأن الـ padding والحدود محسوبين جوه الارتفاع (بسبب [[box-sizing: border-box]])، فزودناهم بـ [[calc()]]. و [[resize: none]] مع الجديد بس: لو سبتها للقديم، القارئ مش هيعرف يكبّر الخانة.

**الديك:** نفس الخانة فاضية وهي [[:invalid]] من أول ثانية، بس [[:user-invalid]] لأ. وبعد ما تكتب [[sara@]] وتخرج بقت الاتنين. ولو دوست «اشترك» على خانة فاضية بتبقى حمرا برضه.

**وفخ في نفس الـ demo:** [[input:user-invalid]] لوحدها كانت بتظهّر الرسالة ومبتلوّنش الحد. السبب إن [[base.css]] فيه [[.try input:not([type="radio"])]] بحد أسود، وده أقوى في الـ specificity. فالقاعدة بقت [[.try input:user-invalid]]: بقوا متساويين، واللي مكتوب بعده بيكسب. لما ميزة جديدة «متشتغلش»، بص على Styles في DevTools الأول: غالبًا شغالة وحد غالبها.

**الأرنب:** الكيبورد شغال من غير ما تكتب حاجة: Enter بيفتح، و Tab بيدخل على أول لينك، و Escape بيقفل والـ focus بيرجع للزرار. و [[position-area]] بيعلّق المنيو في الزرار، ومتصفح مش بيعرفها بيفتحها في نص الشاشة: لسه شغالة.

**شمس وقمر:** الزرار مبيغيّرش ولا لون. بيغيّر [[color-scheme]] بس، وكل [[light-dark()]] في الصفحة بيمشي وراه. والسطر القديم ([[@media]]) لسه موجود عشان اللي متصفحه مش بيعرف الجديد.

**[[CSS.supports()]]** بتاخد نفس اللي بيتكتب جوه [[@supports]]: [["field-sizing: content"]] أو [["selector(:user-invalid)"]]. و [[popover]] مش CSS، دي خاصية في الـ HTML، فالسؤال عنها: العنصر عنده خاصية اسمها [[popover]]؟

**اللينكات مكتوبة [[01-field-sizing/index.html]] كاملة** مش [[01-field-sizing/]]: لما تفتح الصفحة بدبل كليك من جهازك، لينك الفولدر بيفتح لك قايمة ملفات مش الصفحة. وعلى السيرفر الاتنين شغالين.

**ليه الأرقام من باكدج مش من الذاكرة؟** المتصفحات بتتغيّر كل شهر. شغّل [[npm i web-features@latest]] والسكريبت تاني، والـ README الأربعة بيتظبطوا. ونفس البيانات دي هي اللي MDN بيعرضها في مربع Baseline.

axe صفر على الخمس صفحات، في الفاتح والغامق.` }
      ],
      items: [
        {
          cmd: "container queries",
          ref: [
            { t: "MDN: CSS container queries", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries" },
            { t: "MDN: container", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container" },
            { t: "MDN: @container", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@container" },
            { t: "MDN: container-name", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-name" },
          ],
          title: "مكون يغيّر شكله حسب المكان اللي هو فيه",
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** [[.t { font-size: clamp(1rem, 4cqi, 1.5rem) }]] جوه containers عرضها 600 و 350 و 500px. الخط هيبقى كام في كل واحدة؟ وكام لو مفيش container خالص والشاشة 1280؟`, done: R`24 و 16 و 20px (‏4% من 600 = 24، ومن 350 = 14 فبيترفع لـ 16، ومن 500 = 20)، ومن غير container الـ [[cqi]] بيرجع لعرض الشاشة (4% من 1280 = 51) فبيتقص لـ 24. اتقاس كده في Chrome 156.`,
              sol: R`~~~live 270 240 container-math.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>حساب cqi</title>
<style>
  body { margin: 0; }
  .box { container-type: inline-size; }
  .t   { font-size: clamp(1rem, 4cqi, 1.5rem); }
</style></head>
<body>
  <div class="box" style="width: 600px"><p class="t" id="a">كبيرة</p></div>
  <div class="box" style="width: 350px"><p class="t" id="b">ضيقة</p></div>
  <div class="box" style="width: 500px"><p class="t" id="c">وسط</p></div>
  <p class="t" id="d">من غير container</p>
  <script>
    for (const id of "abcd") console.log(id, getComputedStyle(document.getElementById(id)).fontSize);
  $__lt/script>
</body></html>
~~~

[[1cqi]] = 1% من عرض أقرب container ليه [[container-type]]. فـ [[4cqi]] = 4% من عرضه، و [[clamp(min, value, max)]] بيرجّع الـ value لو بين الحدين، وإلا الحد اللي عدّته:

- ‏600px: ‏4% = 24px، و 24 هو الحد الأقصى بالظبط (1.5rem).
- ‏350px: ‏4% = 14px، أقل من 1rem، فبيطلع 16px.
- ‏500px: ‏4% = 20px، جوه الحدين فبيفضل زي ما هو.
- من غير container: مفيش أب مؤهل، فالمتصفح بيرجع لعرض الشاشة: ‏4% من 1280 = 51.2px، فبيتقص لـ 24px.

الغلطة الشائعة: ناس بتفتكر إن [[cqi]] من غير container بيبقى صفر أو الخاصية بتتجاهل. لأ، بيحسب من الشاشة، فممكن تبان شغالة وهي بتحسب من حاجة تانية خالص.

~~~text الناتج (Chrome 156، شاشة 1280)
600px   => 24px
350px   => 16px
500px   => 20px
من غير container => 24px
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** widget جوه [[display: flex]] عليه [[container-type: inline-size]] ومفيهوش عرض، فاختفى. صلّحه من غير ما تشيل الـ container.`, done: R`عرضه كان 0 (اتقاس)، وبعد [[flex: 1]] (أو [[inline-size: 100%]]) بقى عرض المساحة المتاحة (1264px في تجربتنا)، والـ [[@container]] اللي جواه بقى بيشتغل.`,
              sol: R`~~~live 120 120 widget-fixed.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>widget جوه flex</title>
<style>
  body { margin: 8px; }
  .row { display: flex; }
  .widget {
    container-type: inline-size;
    flex: 1;            /* السطر اللي كان ناقص */
    background: #eef2ff;
  }
  .inner { display: block; padding: 1rem; }
  @container (width > 40rem) {
    .inner { display: flex; gap: 1rem; justify-content: space-between; }
  }
</style></head>
<body>
  <div class="row">
    <section class="widget">
      <div class="inner"><span>المبيعات</span><strong>١٢٠٠ جنيه</strong></div>
    </section>
  </div>
</body></html>
~~~

[[container-type: inline-size]] بيعمل inline-size containment: عرض العنصر مبقاش بيتحسب من محتواه، عشان مفيش دايرة (المحتوى بيعتمد على العرض والعرض بيعتمد على المحتوى). جوه [[display: flex]] الابن من غير flex-grow بياخد عرض محتواه، ومع الـ containment المحتوى بيتحسب كأنه صفر، فالعرض بيبقى 0 والـ widget بيختفي.

[[flex: 1]] بيقوله «امتد في المساحة الفاضية»، فالعرض بقى جاي من الأب مش من المحتوى. ونفس الفكرة لو حطيت [[inline-size: 100%]]. ونفس المشكلة بتحصل مع [[position: absolute]] و [[float]] وأي حاجة عرضها بيتحدد من محتواها.

الغلطة الشائعة: تشيل [[container-type]] عشان العنصر يرجع يبان، فتكسر كل الـ [[@container]] اللي جواه.

~~~text الناتج (شاشة 1280، و body margin 8px)
من غير flex: 1  عرض الـ widget = 0px
بعد flex: 1     عرض الـ widget = 1264px
display بتاع .inner = flex (يعني الـ @container اشتغل)
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** كارت منتج واحد بيتحط في ٣ أماكن على نفس الشاشة: grid بـ ٤ أعمدة، و sidebar، و dialog عريض. ٣ أشكال بـ container queries بس: رأسي صغير، وأفقي من 28rem، و «مميز» من 48rem بصورة أكبر ووصف.`, done: R`لقطة واحدة فيها الـ ٣ أشكال في نفس الوقت، وملف الكارت مفيهوش ولا [[@media]]، ولو نقلت الكارت من مكان لمكان بيتغير لوحده.`,
              sol: R`~~~live 410 410 product-card.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>كارت في ٣ أماكن</title>
<style>
  body { margin: 1rem; font-family: system-ui, sans-serif; color: #1f2937; }
  .layout { display: grid; grid-template-columns: 1fr 18rem; gap: 1rem; }
  .grid4  { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
  dialog  { width: min(56rem, 90vw); padding: 1rem; border: 0; border-radius: 12px; }

  /* الكارت نفسه: مفيهوش ولا media query */
  .p-wrap { container-type: inline-size; }
  .p { display: grid; gap: .5rem; border: 1px solid #d1d5db; border-radius: 10px; padding: .75rem; }
  .p img { inline-size: 100%; height: auto; background: #c7d2fe; border-radius: 6px; }
  .p .desc { display: none; }
  .p h3 { margin: 0; font-size: 1rem; }

  @container (width >= 28rem) {
    .p { grid-template-columns: 8rem 1fr; align-items: center; }
  }
  @container (width >= 48rem) {
    .p { grid-template-columns: 22rem 1fr; }
    .p h3 { font-size: 1.75rem; }
    .p .desc { display: block; }
  }
</style></head>
<body>
  <template id="card">
    <div class="p-wrap"><article class="p">
      <img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="سماعة لاسلكية" width="400" height="300">
      <div><h3>سماعة لاسلكية</h3><p class="desc">بطارية ٣٠ ساعة وعزل ضوضاء.</p><p>٩٠٠ جنيه</p></div>
    </article></div>
  </template>
  <div class="layout">
    <main><h1>المنتجات</h1><div class="grid4" data-n="4"></div>
      <button id="open">عرض مميز</button></main>
    <aside aria-label="مقترحات" data-n="1"></aside>
  </div>
  <dialog aria-label="عرض مميز" data-n="1"></dialog>
  <script>
    const tpl = document.getElementById("card");
    document.querySelectorAll("[data-n]").forEach(box => {
      for (let i = 0; i < box.dataset.n; i++) box.append(tpl.content.cloneNode(true));
    });
    document.getElementById("open").onclick = () => document.querySelector("dialog").showModal();
  $__lt/script>
</body></html>
~~~

كل شكل مربوط بعرض الـ [[.p-wrap]] مش عرض الشاشة، فنفس الـ HTML بياخد شكل مختلف حسب الخانة اللي اتحط فيها:

- [[.p-wrap]] هو الـ container، والكارت نفسه ([[.p]]) هو اللي بيتغيّر. العنصر مبيقدرش يسأل عن نفسه، فلازم wrapper حواليه.
- [[@container (width >= 28rem)]] بيقلب الـ grid عمودين، فالصورة جنب الكلام.
- [[@container (width >= 48rem)]] بيكبّر الصورة والعنوان ويظهر الوصف.
- مفيش [[@media]] في الملف خالص، فلو نقلت الكارت من sidebar لـ dialog بيتغير لوحده.

الغلطة الشائعة: تحط [[container-type]] على [[.p]] نفسه وتغيّر [[.p]] جوه الـ query، فالـ query بيدوّر على أب ومبيلاقيش.

~~~text الناتج (شاشة 1280: عرض الـ wrapper وأعمدة الكارت)
جوه الـ grid:    224px  ← 198px (رأسي)
جوه الـ sidebar: 288px  ← 262px (رأسي)
لو الـ aside بقى 500px: 128px 338px (أفقي)
جوه الـ dialog:  896px   ← 352px 510px (مميز، والوصف display: block)
عدد @media في الملف: 0
~~~` },
            { lvl: 'تحدي', t: R`**refactor:** مكوّن React بيعمل [[const isMobile = window.innerWidth < 768]] وبيرسم layout مختلف، ومعاه [[resize]] listener. ده بيعمل وميض ومشكلة hydration، ومبيعرفش لو المكوّن في sidebar ضيق على شاشة كبيرة. حوّله لـ container queries.`, done: R`مفيش [[innerWidth]] ولا resize listener في المكوّن ([[getEventListeners(window)]] في كونسول DevTools مفيهوش resize)، ومفيش تحذير hydration، والمكوّن صح في الـ sidebar والعمود العريض.`,
              sol: R`~~~jsx Product.jsx (بعد الـ refactor)
export function Product({ name, price }) {
  return (
    <div className="product-box">
      <article className="product">
        <img src="/p.webp" alt={name} width="400" height="300" />
        <div>
          <h3>{name}</h3>
          <p>{price}</p>
        </div>
      </article>
    </div>
  );
}
~~~

~~~css product.css
.product-box { container-type: inline-size; }
.product { display: grid; gap: 0.5rem; }
.product img { inline-size: 100%; height: auto; }

@container (width >= 30rem) {
  .product { grid-template-columns: 10rem 1fr; }
}
~~~

الكود القديم كان بيقرر الشكل من JavaScript، وده ٣ مشاكل مع بعض: السيرفر مفيهوش [[window]] فبيرسم شكل والمتصفح يرسم شكل تاني (hydration mismatch)، والمستخدم بيشوف وميض لحد ما الـ effect يشتغل، والمكوّن بيسأل عن الشاشة مش عن مكانه فبيطلع شكل الكمبيوتر جوه sidebar ضيق.

في الحل React بقى بيرسم نفس الـ HTML دايمًا: مفيش state ولا effect ولا listener، فاستحالة يحصل mismatch. والشكل كله اتنقل للـ CSS، والمتصفح بيعرفه قبل أول رسمة. [[.product-box]] هو الـ container و [[.product]] هو اللي بيتغير.

الغلطة الشائعة: تسيب [[useEffect]] و [[isMobile]] «للاحتياط» جنب الـ CSS، فترجع نفس المشكلة. ولو الشكلين فيهم محتوى مختلف جدًا (مش بس ترتيب)، ارسم الاتنين وأخفي واحد بالـ CSS.

~~~text الناتج (React 19 و Chrome 156، renderToString وبعدين hydrateRoot)
main عرضه 900px    ← أعمدة الكارت: 160px 732px
sidebar عرضه 280px ← أعمدة الكارت: 280px
resize listeners على window: 0
تحذيرات hydration في الكونسول: 0
~~~` },
          ],
          desc: R`الـ media query بتسأل عن عرض الشاشة، والـ container query بتسأل عن عرض الأب. فكارت واحد يبقى أفقي لما يتحط في main عريض، ورأسي لما يتحط في sidebar ضيق، على نفس الشاشة.

بتعلّم الأب بـ [[container-type: inline-size]]، وبعدين [[@container (width > 28rem) { ... }]]. وفي Tailwind v4 جاهزة: [[@container]] على الأب و [[@md:flex-row]] على الابن.`,
          example: R`<div className="@container">
  <article className="flex flex-col gap-4 @md:flex-row">
    <img className="w-full @md:w-48" src="/p.webp" alt="" width="400" height="300" />
    <h3 className="text-lg @lg:text-2xl">اسم المنتج</h3>
  </article>
</div>
// نفس الفكرة بـ CSS عادي
.card-wrap { container-type: inline-size; container-name: card; }
@container card (width > 28rem) {
  .card { display: flex; flex-direction: row; }
}
.card h3 { font-size: clamp(1rem, 4cqi, 1.5rem); }`,
          try: R`حط نفس الكارت مرتين: مرة في عمود عريض ومرة في sidebar عرضه 280px. على نفس الشاشة هتلاقي شكلين. غيّر [[@md:]] لـ [[md:]] وشوفهم بقوا نفس الشكل.`,
          flag: "script",
          deep: {
            why: R`مع المكونات (React و shadcn)، نفس الكارت بيتحط في أماكن كتير: صفحة، ومودال، و sidebar، و grid بـ 4 أعمدة. الـ media query مش عارفة هو فين، فكنت بتعمل variants أو props زي [[compact]]. الـ container query بتخلي المكون يتأقلم لوحده.`,
            how: R`[[container-type: inline-size]] بيقول للمتصفح «أولادي ممكن يسألوا عن عرضي». وفي المقابل العنصر ده عرضه مينفعش يعتمد على أولاده (وإلا حلقة: الابن بيغيّر شكله حسب عرض الأب، والأب عرضه حسب الابن). عشان كده الـ container محتاج عرض جاي من برا (block عادي أو خانة grid)، ولو هو inline أو flex item ملوش عرض ممكن يقع لصفر.

[[@container (width > 28rem)]] بتدوّر على أقرب جد container. ولو فيه containers جوه بعض، [[container-name]] بيحدد مين. وفي Tailwind: [[@container/sidebar]] و [[@md/sidebar:]].

وحدات جديدة: [[cqi]] و [[cqw]] (1% من عرض الـ container)، و [[cqb]] و [[cqh]] للارتفاع (محتاجين [[container-type: size]]، وفي Tailwind v4.3 [[@container-size]]).

المتصفحات كلها بتدعمها من 2023. و Tailwind v4 فيه مقاسات جاهزة من [[@3xs]] لـ [[@7xl]]، و [[@max-md:]] للأصغر.`,
            when: "مكونات بتتحط في أماكن بعروض مختلفة: كروت، و widgets في داشبورد، و sidebar بيتفتح ويتقفل. والـ layout العام للصفحة لسه media queries.",
            mistakes: R`تنسى [[@container]] على الأب فمفيش حاجة بتحصل ومفيش error. تحط container-type على عنصر عرضه جاي من محتواه فيقع. وتستخدمها لكل حاجة حتى الـ layout الأساسي اللي فعلًا بيعتمد على الشاشة.`
          },
          teach: R`## الكارت بيسأل «أبويا عرضه كام؟» مش «الشاشة عرضها كام؟»

المثال نفس الكارت مرتين: مرة بكلاسات Tailwind v4 ([[@container]] و [[@md:]])، ومرة بـ CSS عادي. حطينا نسخة Tailwind (4.3.3، Vite + React) في صفحة فيها عمود رئيسي عريض و sidebar عرضه 280px، والكارت في الاتنين، وقسنا في Chrome على شاشة 1280 وشاشة 600. ونسخة الـ CSS العادي في صفحة تانية بـ 3 حاويات 900 و 400 و 300px.

---

## ١. الأب: [[<div className="@container">]]

[[@container]] كلاس بيطلّع القاعدة دي (من الـ CSS بعد الـ build):

~~~text CSS ناتج
.\@container{container-type:inline-size}
~~~

[[container-type: inline-size]]: «أولادي يقدروا يسألوا عن عرضي». inline = اتجاه السطر، يعني العرض. والـ [[\@]] في اسم الكلاس لأن [[@]] لازم يتعمله escape جوه selector.

## ٢. الكارت: [[flex flex-col gap-4 @md:flex-row]]

- [[flex]]: [[display: flex]]، الأولاد جنب بعض أو تحت بعض.
- [[flex-col]]: تحت بعض (عمود).
- [[gap-4]]: مسافة 1rem = 16px بينهم.
- [[@md:flex-row]]: لما الـ **container** يبقى 28rem أو أكتر، جنب بعض (صف). القاعدة الناتجة:

~~~text CSS ناتج
@container (width>=28rem){ .\@md\:flex-row{flex-direction:row} }
~~~

[[@container (width>=28rem)]] زي [[@media]] بالظبط، بس الشرط على أقرب جد عليه [[container-type]]. و 28rem = 448px.

## ٣. الصورة والعنوان

- [[w-full @md:w-48]]: عرض كامل، ولما الـ container يعدّي 28rem عرضها [[calc(var(--spacing) * 48)]] = 12rem = 192px.
- [[width="400" height="300"]]: نسبة الصورة عشان المكان يتحجز (درس CLS). و [[alt=""]] = صورة زينة، قارئ الشاشة يتجاهلها.
- [[text-lg @lg:text-2xl]]: 18px، ولما الـ container يعدّي [[@lg]] = 32rem = 512px يبقى 24px.

## ٤. القياس

~~~text اتقاس في Chrome، شاشة 1280
العمود العريض:  container=984  flex-direction=row     img=192  h3=24px
الـ sidebar:     container=280  flex-direction=column  img=280  h3=18px
~~~

نفس الكارت، نفس الشاشة، شكلين. وبعد ما غيّرنا [[@md:flex-row]] لـ [[md:flex-row]] (من غير [[@]]، يعني media query على الشاشة):

~~~text اتقاس في Chrome
شاشة 1280:  العريض row  |  الـ sidebar row (الصورة اتحشرت لـ 206px)
شاشة 600:   العريض column  |  الـ sidebar column
~~~

[[md:]] بيبص على الشاشة (48rem = 768px)، فالاتنين بقوا زي بعض في كل شاشة، والـ sidebar بقى محشور على الشاشة الكبيرة.

---

## ٥. نفس الفكرة بـ CSS عادي

~~~text CSS
.card-wrap { container-type: inline-size; container-name: card; }
@container card (width > 28rem) {
  .card { display: flex; flex-direction: row; }
}
.card h3 { font-size: clamp(1rem, 4cqi, 1.5rem); }
~~~

- [[container-name: card]]: اسم للـ container، و [[@container card (...)]] بيسأل الـ container اللي اسمه card بس، حتى لو فيه containers تانية أقرب.
- [[width > 28rem]]: صيغة المقارنة الجديدة (range syntax)، أكبر من 448px.
- [[clamp(1rem, 4cqi, 1.5rem)]]: [[clamp(أقل, المفضّل, أكبر)]]. و [[cqi]] = 1% من عرض الـ container (container query inline). يعني الخط = 4% من عرض الكارت، بس مش أقل من 16px ولا أكتر من 24px.

~~~text اتقاس في Chrome
container 900px:  display=flex   h3=24px   (4% = 36 → اتقص لـ 24)
container 400px:  display=block  h3=16px   (4% = 16)
container 300px:  display=block  h3=16px   (4% = 12 → اترفع لـ 16)
~~~

### الفخ

حطينا [[.card-wrap]] كـ flex item من غير عرض (جوه [[display: flex]]) وفيه كلام: عرضه طلع **0**. لأن [[container-type: inline-size]] بيمنع العنصر ياخد عرضه من أولاده، فلو مفيش عرض جاي من برا بيقع.

## الخلاصة

| | media query | container query |
|---|---|---|
| بتسأل عن | الشاشة | أقرب أب عليه [[container-type]] |
| Tailwind | [[md:]] = 48rem | [[@md:]] = 28rem، و [[@lg:]] = 32rem |
| الوحدة | [[vw]] | [[cqi]] |
| الاستخدام | layout الصفحة | مكون بيتحط في أماكن مختلفة |

ومن غير [[@container]] على الأب، [[@md:]] مبيعملش أي حاجة ومفيش error.`,
          lines: [
            "الأب بقى container: أولاده يقدروا يسألوا عن عرضه.",
            R`الكارت: عمود، ولما الأب يبقى عريض كفاية ([[@md]]) يبقى صف.`,
            "الصورة عرضها كامل، وفي الوضع الأفقي 192px.",
            "العنوان يكبر لما الـ container يبقى أعرض.",
            R`قفلة الكارت ([[article]])؛ كل اللي جواه بيسأل عن عرض الـ div اللي فوقه.`,
            R`قفلة الـ container؛ عرضه جاي من مكانه في الصفحة (عمود عريض أو sidebar).`,
            "CSS: الأب container اسمه card.",
            "لما عرض الـ container ده (مش الشاشة) يعدّي 28rem...",
            "...الكارت يبقى flex في صف.",
            "قفلة.",
            R`[[cqi]] = 1% من عرض الـ container، فالخط بيكبر مع الكارت مش مع الشاشة.`
          ],
          sol: R`على شاشة واحدة: الكارت اللي في العمود العريض بيطلع أفقي (الصورة على جنب بعرض [[w-48]] = 12rem، والعنوان جنبها وخطه أكبر)، والكارت اللي في الـ sidebar بـ 280px بيطلع رأسي (الصورة فوق بعرض الكارت والعنوان تحتها). ده لأن [[@md]] في الـ container queries معناها «الحاوية نفسها من 28rem (448px) وأكبر»، والـ sidebar أصغر من كده. و [[@lg]] (32rem = 512px) هو اللي بيكبّر العنوان.

بعد ما تغيّر [[@md:]] لـ [[md:]]: الاتنين بقوا أفقي على الشاشة الكبيرة (والـ sidebar بقى محشور وشكله وحش)، والاتنين رأسي على الموبايل، لأن [[md:]] بتبص على عرض الشاشة كلها (48rem) مش على المكان.

لو الكارتين طلعوا رأسي حتى في العمود العريض، غالبًا نسيت [[@container]] على الأب (من غيره [[@md:]] ملهاش حاوية تقيسها). وخلي بالك إن العنصر اللي عليه [[container-type: inline-size]] ميقدرش ياخد عرضه من محتواه، فلو هو flex item من غير عرض ممكن يتقفل لصفر.`
        },
        {
          cmd: ":has()",
          ref: [
            { t: "MDN: :has()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:has" },
            { t: "MDN: margin-bottom", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/margin-bottom" },
            { t: "MDN: padding-top", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-top" },
          ],
          title: "نسّق الأب حسب اللي جواه",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** كارت جواه [[<figure><img></figure>]]: [[.card:has(img)]] بيطابق؟ و [[.card:has(> img)]]؟ و [[h2:has(+ p)]] على h2 بعده div ثم p؟ و [[.list:not(:has(li))]] على [[<ul class="list">]] فيها تعليق HTML بس؟`, done: R`الأول آه (أي عمق)، والتاني لأ (ابن مباشر بس)، والتالت لأ (لازم p بعده على طول)، والرابع آه (التعليق مش عنصر). واتأكدت بـ [[element.matches()]] في الكونسول.`,
              sol: R`~~~live 170 170 has-predict.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>:has توقّع</title></head>
<body>
  <div class="card"><figure><img src="a.webp" alt=""></figure></div>
  <h2>عنوان</h2><div>فاصل</div><p>فقرة</p>
  <ul class="list"><!-- فاضية --></ul>
  <script>
    const q = s => document.querySelector(s);
    console.log(q(".card").matches(".card:has(img)"));
    console.log(q(".card").matches(".card:has(> img)"));
    console.log(q("h2").matches("h2:has(+ p)"));
    console.log(q(".list").matches(".list:not(:has(li))"));
  $__lt/script>
</body></html>
~~~

- [[.card:has(img)]] آه: من غير combinator يعني «ابن على أي عمق»، والصورة جوه [[figure]] جوه الكارت.
- [[.card:has(> img)]] لأ: [[>]] يعني ابن مباشر بس، والابن المباشر هنا [[figure]].
- [[h2:has(+ p)]] لأ: [[+]] يعني الأخ اللي بعده على طول، واللي بعده [[div]] مش [[p]]. لو عايز «أي أخ بعده» اكتب [[~ p]].
- [[.list:not(:has(li))]] آه: التعليق مش عنصر، فمفيش [[li]] جواها.

الفكرة: اللي جوه [[:has()]] مكتوب نسبة للعنصر نفسه، زي ما تكون بتكمّل الـ selector من عنده.

الغلطة الشائعة: تفتكر [[:has(img)]] معناها ابن مباشر. ودي عكس [[>]] تمامًا.

~~~text الناتج (element.matches في Chrome 156)
.card:has(img)        true
.card:has(> img)      false
h2:has(+ p)           false
.list:not(:has(li))   true
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** اختيار طريقة دفع بكروت: كل كارت [[<label>]] فيه radio مخفي بصريًا بس، و [[label:has(input:checked)]] للحد والخلفية، و [[label:has(input:focus-visible)]] لحلقة focus، و [[label:has(input:disabled)]] باهت.`, done: R`الأسهم بتنقل بين الكروت، والمختار باين بعلامة مش لون بس، والـ disabled مبيتختارش ومش بيتوصل بـ Tab، والـ input لسه موجود لقارئ الشاشة (بيقول radio و checked).`,
              sol: R`~~~live 340 340 pay.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>طريقة الدفع</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 1.5rem; color: #1f2937; }
  fieldset { border: 0; padding: 0; display: grid; gap: .75rem; max-width: 26rem; }
  legend { font-weight: 700; margin-block-end: .5rem; }
  label {
    position: relative; display: flex; justify-content: space-between;
    padding: 1rem; border: 2px solid #9ca3af; border-radius: 10px; cursor: pointer;
  }
  /* مخفي بصريًا بس: لسه بياخد focus وقارئ الشاشة بيقراه */
  label input { position: absolute; opacity: 0; inline-size: 1px; block-size: 1px; margin: 0; }
  label .tick { visibility: hidden; font-weight: 700; }

  label:has(input:checked) { border-color: #1d4ed8; background: #eff6ff; }
  label:has(input:checked) .tick { visibility: visible; }   /* علامة، مش لون بس */
  label:has(input:focus-visible) { outline: 3px solid #1d4ed8; outline-offset: 2px; }
  label:has(input:disabled) { opacity: .6; cursor: not-allowed; }
</style></head>
<body>
<main>
  <h1>إتمام الطلب</h1>
  <form>
    <fieldset>
      <legend>طريقة الدفع</legend>
      <label><span><input type="radio" name="pay" value="card" checked> بطاقة</span><span class="tick" aria-hidden="true">✓ مختار</span></label>
      <label><span><input type="radio" name="pay" value="wallet"> محفظة موبايل</span><span class="tick" aria-hidden="true">✓ مختار</span></label>
      <label><span><input type="radio" name="pay" value="cash" disabled> كاش (مش متاح)</span><span class="tick" aria-hidden="true">✓ مختار</span></label>
    </fieldset>
  </form>
</main>
</body></html>
~~~

الـ radio هو اللي شايل الحالة كلها، والـ CSS بس بيبص عليه من الأب:

- [[position: absolute; opacity: 0]] مش [[display: none]]: الـ [[display: none]] بيشيل الـ input من الـ Tab ومن شجرة الـ accessibility، فالكيبورد وقارئ الشاشة يضيعوا.
- [[label:has(input:checked)]] بيلوّن الكارت كله، و [[.tick]] علامة مكتوبة، عشان اللي مبيفرّقش الألوان يشوف الاختيار.
- [[label:has(input:focus-visible)]] هو اللي بيرسم الحلقة على الكارت، لأن الـ input نفسه مخفي.
- [[disabled]] على الـ radio بيطلّعه من الأسهم ومن Tab لوحده. الـ CSS بس بيبهّته.

الغلطة الشائعة: تبني الكروت بـ [[div]] و JavaScript، فتخسر الأسهم وقارئ الشاشة والفورم نفسه، وتكتبهم تاني بإيدك.

~~~text الناتج (Chrome 156)
Tab من أول الصفحة: وقف على card، و outline الكارت: solid 3px
سهم شمال: اتحدد wallet وحد الكارت rgb(29, 78, 216)
سهم شمال تاني: اتحدد card (الـ cash disabled فاتعدّى)
Tab بعدها: راح لـ BODY (مفيش وقفة تانية جوه المجموعة)
شجرة الـ accessibility: - group "طريقة الدفع": / - text: طريقة الدفع / - radio "بطاقة" [checked] / - text: بطاقة / - radio "محفظة موبايل" / - text: محفظة موبايل / - radio "كاش (مش متاح)" [disabled] / - text: كاش (مش متاح)
axe: 0 violations
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[body:has(dialog[open]) { overflow: hidden }]] بيمنع الـ scroll وراء المودال، بس على ويندوز الصفحة كلها بتتزق يمين وشمال لحظة الفتح لأن الـ scrollbar بيختفي. صلّحها بسطر واحد على html.`, done: R`استخدمت [[scrollbar-gutter: stable]] على html، و [[document.body.clientWidth]] قبل وبعد الفتح بقى نفس الرقم على ويندوز بـ scrollbar عادي (على الموبايل والماك الـ scrollbars طايرة فوق الصفحة فالمشكلة مبتبانش).`,
              sol: R`~~~css السطر اللي اتزوّد
html { scrollbar-gutter: stable; }

/* الموجود زي ما هو */
body:has(dialog[open]) { overflow: hidden; }
~~~

~~~live 320 320 صفحة التجربة
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>scrollbar-gutter</title>
<style>
  html { scrollbar-gutter: stable; }
  body:has(dialog[open]) { overflow: hidden; }
  main { height: 300vh; }
</style></head>
<body>
  <main><button id="o">افتح</button></main>
  <dialog id="d" aria-label="تأكيد"><button onclick="d.close()">قفل</button></dialog>
  <script>
    o.onclick = () => { console.log(document.body.clientWidth); d.showModal(); console.log(document.body.clientWidth); };
  $__lt/script>
</body></html>
~~~

الـ scrollbar الكلاسيك على ويندوز بياخد حوالي 15px من عرض الصفحة. أول ما [[overflow: hidden]] يشتغل بيختفي، فالصفحة تكبر 15px وكل حاجة تتزق. ولما المودال يتقفل ترجع تتزق تاني.

[[scrollbar-gutter: stable]] على [[html]] بيحجز مكان الـ scrollbar دايمًا، سواء ظاهر أو لأ، فالعرض مبيتغيرش. لازم يتحط على html لأن ده العنصر اللي الـ scrollbar بتاعه هو scrollbar الصفحة.

الغلطة الشائعة: تحسب عرض الـ scrollbar بـ JavaScript وتحطه [[padding-inline-end]] على body. ده كان الحل القديم، سطور كتير وبيبوظ مع أي عنصر [[position: fixed]]. وغلطة في القياس: [[document.documentElement.clientWidth]] بيتغيّر حتى بعد التصليح (1265 ثم 1280) لأنه بيقيس الـ viewport من غير الـ scrollbar، مش عرض المحتوى. قيس [[document.body.clientWidth]] أو مكان زرار. ولو الـ scrollbar طاير فوق الصفحة (ماك وموبايل) المشكلة مبتبانش أصلًا.

~~~text الناتج (Chrome 156 على ويندوز، scrollbar عادي مش مخفي)
document.body.clientWidth قبل الفتح ← بعد الفتح
من غير scrollbar-gutter: 1249 ← 1264 (الصفحة اتزقت 15px)
بعد التصليح:             1249 ← 1249 (مفيش حركة)
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** فلتر أعمال بـ chips من غير JavaScript: كل chip radio، و [[.grid:has(#f-design:checked) .card:not([data-cat~="design"]) { display: none }]]. واعمله تاني بـ JavaScript (event وفلترة). قارن.`, done: R`النسختين بيفلتروا نفس الكروت، ونسخة :has() شغالة والـ JavaScript مقفول، وكتبت عدد السطور في الاتنين وإمتى الـ JavaScript لازم (فلاتر كتير متداخلة، أو حفظ الفلتر في الـ URL).`,
              sol: R`~~~live 190 190 filter-css.html (من غير JavaScript)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>فلتر بـ :has</title>
<style>
  .chips { display: flex; gap: .5rem; border: 0; padding: 0; }
  .chips label { padding: .25rem .75rem; border: 1px solid #6b7280; border-radius: 99px; }
  .chips label:has(:checked) { background: #1d4ed8; color: #fff; }
  .chips label:has(:focus-visible) { outline: 3px solid #1d4ed8; outline-offset: 2px; }
  .chips input { position: absolute; opacity: 0; }
  .grid:has(#f-design:checked) .card:not([data-cat~="design"]) { display: none; }
  .grid:has(#f-code:checked)   .card:not([data-cat~="code"])   { display: none; }
</style></head>
<body>
  <main class="grid">
    <h1>الأعمال</h1>
    <fieldset class="chips"><legend>النوع</legend>
      <label><input type="radio" name="f" id="f-all" checked> الكل</label>
      <label><input type="radio" name="f" id="f-design"> تصميم</label>
      <label><input type="radio" name="f" id="f-code"> كود</label>
    </fieldset>
    <article class="card" data-cat="design">لوجو</article>
    <article class="card" data-cat="code">متجر</article>
    <article class="card" data-cat="design code">موقع شخصي</article>
  </main>
</body></html>
~~~

~~~js نسخة JavaScript (نفس الـ HTML، من غير قواعد الإخفاء)
const cards = document.querySelectorAll(".card");
document.querySelector(".chips").addEventListener("change", e => {
  const cat = e.target.id.replace("f-", "");
  cards.forEach(c => { c.hidden = cat !== "all" && !c.dataset.cat.split(" ").includes(cat); });
});
~~~

في نسخة CSS، [[.grid:has(#f-design:checked)]] معناها «لو جوه الـ grid الـ radio ده متحدد»، وبعدين [[.card:not([data-cat~="design"])]] بتمسك الكروت اللي مفيهاش الكلمة دي. [[~=]] بيدوّر على كلمة كاملة في لستة مفصولة بمسافات، فكارت [[design code]] بيطابق الاتنين. الحالة هنا في الـ DOM نفسه (الـ radio)، فمفيش state تتزامن.

نسخة JavaScript أقصر في عدد القواعد لما الفلاتر تزيد، لأن CSS محتاج قاعدة لكل فلتر. عشان كده الـ JavaScript لازم لما تبقى الفلاتر كتير أو جاية من بيانات، أو متداخلة (نوع + سنة)، أو لازم تتحفظ في الـ URL عشان الرابط يتبعت.

الغلطة الشائعة: تحط [[display: none]] على الـ radios، فالكيبورد يضيع. وفي النسخة دي ترتيب الكروت في الـ HTML لازم يكون جوه نفس الأب [[.grid]] اللي فيه الـ radios، وإلا الـ selector مش هيوصل.

~~~text الناتج (Chrome 156، ٣ كروت)
النسخة      سطور المنطق   «تصميم»     «كود»       «تصميم» والـ JavaScript مقفول
:has()      2 + سطر لكل فلتر   2 كروت   2 كروت   2 كروت (فلترت)
JavaScript  4 ثابتة        2 كروت   2 كروت   3 كروت (مفلترتش)
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** فورم تسجيل: [[.field:has(input:user-invalid)]] بيحمّر الـ label ويظهر رسالة، و [[form:has(:user-invalid) [type=submit]]] بيظهر جنبه «فيه حقول محتاجة تتصلّح»، والحقول المطلوبة ليها نجمة بـ [[:has(input:required)]].`, done: R`الألوان مبتظهرش قبل ما المستخدم يكتب ويخرج من الحقل ([[:user-invalid]] مش [[:invalid]])، والرسالة مربوطة بالحقل بـ [[aria-describedby]]، والنجمة [[aria-hidden]] والحقل عليه [[required]].`,
              sol: R`~~~live 290 290 signup-has.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>تسجيل</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 1.5rem; color: #1f2937; }
  form { display: grid; gap: 1rem; max-width: 22rem; }
  .field { display: grid; gap: .25rem; }
  .field input { padding: .5rem; border: 1px solid #6b7280; border-radius: 6px; }
  .field .msg { display: none; color: #b91c1c; font-size: .9rem; }
  .field .star { display: none; color: #b91c1c; }

  .field:has(input:required) .star { display: inline; }
  .field:has(input:user-invalid) label { color: #b91c1c; }
  .field:has(input:user-invalid) input { border-color: #b91c1c; }
  .field:has(input:user-invalid) .msg { display: block; }

  .hint { display: none; color: #b91c1c; }
  form:has(:user-invalid) .hint { display: inline; }
</style></head>
<body>
<main>
  <h1>حساب جديد</h1>
  <form>
    <div class="field">
      <label for="mail">الإيميل <span class="star" aria-hidden="true">*</span></label>
      <input id="mail" type="email" required aria-describedby="mail-msg">
      <p class="msg" id="mail-msg">اكتب إيميل صحيح، زي mona@example.com</p>
    </div>
    <div class="field">
      <label for="nick">اسم الشهرة <span class="star" aria-hidden="true">*</span></label>
      <input id="nick">
    </div>
    <div><button type="submit">سجّل</button> <span class="hint">فيه حقول محتاجة تتصلّح</span></div>
  </form>
</main>
</body></html>
~~~

الفرق كله بين [[:invalid]] و [[:user-invalid]]: حقل مطلوب وفاضي هو [[:invalid]] من أول ما الصفحة تفتح، فلو استخدمته الفورم هتطلع حمرا قبل ما المستخدم يكتب حرف. [[:user-invalid]] مبيطابقش غير بعد ما المستخدم يتعامل مع الحقل ويخرج منه، أو يحاول يبعت.

- [[.field:has(input:user-invalid)]] بيوصل من الحقل للأب، فيقدر يلوّن الـ label ويظهر الرسالة، وده اللي كان مستحيل من غير [[:has()]].
- [[form:has(:user-invalid) .hint]] بيظهر الجملة جنب الزرار طول ما فيه حقل غلط.
- [[aria-describedby]] بيربط الرسالة بالحقل، فقارئ الشاشة بيقراها وهو واقف عليه.
- النجمة [[aria-hidden]] عشان متتقراش «نجمة»، والمعنى الحقيقي في [[required]]. وهي مكتوبة في الحقلين، و [[:has(input:required)]] هو اللي بيظهرها في المطلوب بس.

الغلطة الشائعة: تكتب [[.field input:invalid + .msg]] فالأحمر يظهر مع فتح الصفحة، أو تلوّن الـ border بس من غير نص، فمحدش يعرف إيه الغلط.

~~~text الناتج (Chrome 156)
أول ما الصفحة تفتح: الرسالة none، والجملة none، والنجمة inline (على الإيميل) و none (على الاسم)
بعد كتابة "abc" وخروج بـ Tab: لون الـ label rgb(185, 28, 28)، والرسالة block، والجملة inline
بعد ما اتصلّح لـ mona@example.com: الرسالة none
axe وهي غلط: 0 violations
~~~` },
          ],
          desc: R`[[:has()]] أول selector في CSS بيبص لتحت: [[.card:has(img)]] = الكارت اللي جواه صورة، و [[form:has(:user-invalid)]] = الفورم اللي فيه حقل غلط، و [[label:has(input:checked)]] = الـ label اللي الـ checkbox بتاعه متعلّم.

حاجات كانت محتاجة JavaScript أو class تتحط بإيدك بقت CSS بس.`,
          example: R`.card:has(img) { padding-top: 0; }
.field:has(input:user-invalid) label { color: var(--color-red-600); }
label:has(input:checked) { border-color: var(--color-brand); background: var(--color-brand-soft); }
body:has(dialog[open]) { overflow: hidden; }
.list:not(:has(li)) { display: none; }
h2:has(+ p) { margin-bottom: 0.5rem; }
// في Tailwind
<label className="rounded-lg border p-4 has-checked:border-brand has-[input:focus-visible]:ring-2">...</label>`,
          try: R`اعمل 3 كروت اختيار بـ radio جواهم، ونسّقهم بـ [[label:has(input:checked)]] من غير ولا سطر JavaScript. وبعدين جرّب [[body:has(dialog[open])]] مع [[<dialog>]] بتفتحه بـ [[showModal()]].`,
          flag: "script",
          deep: {
            why: R`CSS طول عمره بيبص من الأب للابن بس. فأي تنسيق للأب حسب حالة ابن (كارت متعلّم، أو فورم فيه غلط، أو صفحة فيها مودال) كان محتاج JavaScript يحط class. [[:has()]] هو الـ «parent selector» اللي الناس كانت مستنياه سنين.`,
            how: R`[[A:has(B)]] = A اللي جواه B (أي عمق). و [[A:has(> B)]] = ابن مباشر. و [[A:has(+ B)]] = A اللي بعده على طول B، فهي كمان «previous sibling selector». وتقدر تحط جواها أي selector: حالات ([[:checked]] و [[:focus-visible]] و [[:user-invalid]])، و [[:not()]].

الـ specificity بتاعتها = أتقل selector جواها. ومينفعش [[:has()]] جوه [[:has()]]، ولا pseudo-elements جواها.

الأداء: المتصفح لازم يعيد التقييم لما أي حاجة جوه العنصر تتغير. المتصفحات فيها تحسينات كتير، بس selectors واسعة زي [[body:has(...)]] أو [[:has()]] من غير حاجة قبلها بتخلي تغييرات كتير تعيد حساب الـ style. خلي الـ anchor ضيق ([[.card:has()]]).

مدعومة في كل المتصفحات من ديسمبر 2023. وفي Tailwind: [[has-checked:]] و [[has-[img]:pt-0]] و [[group-has-[...]:]] و [[peer-has-[...]:]].`,
            when: R`حالات مبنية على المحتوى أو التفاعل من غير state: كروت اختيار، و validation الفورم، و layout يتغير لو فيه sidebar ولا لأ ([[.layout:has(aside)]]).`,
            mistakes: R`تستخدمها بدل state محتاجه أصلًا في المنطق (هتحتاجه في JavaScript على أي حال). [[:has()]] على selectors واسعة جدًا في صفحة ضخمة بتتغير كتير. وتنسى إن [[body:has(dialog[open])]] مش هيشتغل مع مودال div معمول بإيدك (لازم [[<dialog>]] أو attribute انت عارفه).`
          },
          teach: R`## [[A:has(B)]] = «A اللي جواه B»

كل سطر في المثال قاعدة بتنسّق عنصر حسب حاجة جواه أو بعده. حطينا القواعد كلها في صفحة HTML واحدة مع الـ solCode (3 كروت radio و [[<dialog>]])، وضفنا عناصر تختبر الباقي، وقسنا كل حاجة بـ [[getComputedStyle]] في Chrome. ونسخة Tailwind بنيناها بـ Tailwind 4.3.3 وقرينا الـ CSS الناتج.

---

## ١. [[.card:has(img) { padding-top: 0; }]]

[[.card:has(img)]] = عنصر عليه كلاس card **وجواه** img في أي عمق. الكارت اللي فيه صورة الصورة بتلزق في حافته اللي فوق.

~~~text اتقاس في Chrome (والكروت كلها padding-top: 1rem في الأصل)
كارت فيه img:   padding-top = 0px
كارت من غيرها:  padding-top = 16px
~~~

## ٢. [[.field:has(input:user-invalid) label { color: ... }]]

من جوه لبرة:

1. [[input:user-invalid]]: حقل قيمته غلط (زي [[type="email"]] وفيه «abc»)، **بعد** ما المستخدم اتعامل معاه. الفرق عن [[:invalid]] إن [[:invalid]] بيتحقق من أول ما الصفحة تفتح والحقل لسه فاضي.
2. [[.field:has(...)]]: الـ div اللي جواه حقل زي ده.
3. [[ label]] (بعد مسافة): الـ label اللي جوه الـ field ده.

يعني الـ label اللي **قبل** الحقل بيحمر، وده اللي مكانش ينفع بـ [[peer]] لأنه بيشوف اللي بعده بس.

~~~text اتقاس في Chrome
كتبنا abc ولسه في الحقل:   لون الـ label = rgb(0, 0, 0)
دسنا Tab (سبنا الحقل):     لون الـ label = rgb(255, 0, 0)
~~~

## ٣. [[label:has(input:checked) { ... }]]

[[:checked]] = radio أو checkbox متعلّم. الـ label اللي الـ input بتاعه جواه ومتعلّم بياخد حدود وخلفية البراند. من الـ solCode:

~~~text اتقاس في Chrome (لون الـ border)
البداية:          أساسي lightgray   احترافي lightgray   فريق lightgray
دسنا «احترافي»:   أساسي lightgray   احترافي oklch(0.55 0.2 265)   فريق lightgray
دسنا «فريق»:      أساسي lightgray   احترافي lightgray   فريق oklch(0.55 0.2 265)
~~~

([[lightgray]] = rgb(211, 211, 211).) ولأن الـ 3 radios ليهم نفس [[name="plan"]]، اختيار واحد بيلغي التاني، والستايل بيتنقل معاه من غير ولا سطر JavaScript.

## ٤. [[body:has(dialog[open]) { overflow: hidden; }]]

- [[dialog[open]]]: [[[open]]] = attribute selector، الـ dialog اللي عليه attribute اسمه open. و [[showModal()]] بيحطه.
- [[overflow: hidden]] على الـ body: الصفحة اللي ورا متعملش scroll.

~~~text اتقاس في Chrome
قبل:             overflow = visible
بعد showModal:   overflow = hidden   (d.open = true)
بعد Escape:      overflow = visible
~~~

و [[<form method="dialog">]] في الـ solCode: زرار جوه فورم كده بيقفل الـ dialog من غير JavaScript.

## ٥. [[.list:not(:has(li)) { display: none; }]]

[[:not(X)]] = عكس X. يعني القايمة اللي **مفيهاش** ولا [[li]] تختفي.

~~~text اتقاس في Chrome
ul فاضية:     display = none
ul فيها li:   display = block
~~~

## ٦. [[h2:has(+ p) { margin-bottom: 0.5rem; }]]

[[+]] = «اللي بعده على طول» (adjacent sibling). فـ [[h2:has(+ p)]] = h2 اللي بعده مباشرة p. ده بيخلّي [[:has()]] كمان «previous sibling selector»: بتنسّق العنصر حسب اللي بعده.

~~~text اتقاس في Chrome (والـ h2 أصلًا margin-bottom: 2rem)
h2 بعده p:    8px
h2 بعده div:  32px
~~~

## ٧. نفس الكلام في Tailwind

~~~text JSX
<label className="rounded-lg border p-4 has-checked:border-brand has-[input:focus-visible]:ring-2">...</label>
~~~

الـ CSS اللي طلع:

~~~text CSS ناتج
.has-checked\:border-brand:has(:checked){border-color:var(--color-brand)}
.has-\[input\:focus-visible\]\:ring-2:has(:is(input:focus-visible)){ ... box-shadow ... }
~~~

- [[has-checked:]] جاهز = [[:has(:checked)]].
- [[has-[...]:]] = أي selector تكتبه بين [[[ ]]]، وهنا الحقل اللي جواه عليه focus بالكيبورد، فالكارت كله ياخد ring (حلقة بـ [[box-shadow]] عرضها 2px).

## الخلاصة

| القاعدة | تنسّق | لما |
|---|---|---|
| [[.card:has(img)]] | الكارت | جواه صورة |
| [[.field:has(input:user-invalid) label]] | الـ label | الحقل غلط بعد ما المستخدم ساب |
| [[label:has(input:checked)]] | الكارت | الـ radio متعلّم |
| [[body:has(dialog[open])]] | الصفحة | فيه dialog مفتوح |
| [[.list:not(:has(li))]] | القايمة | فاضية |
| [[h2:has(+ p)]] | العنوان | بعده فقرة على طول |

وكله CSS بس: المتصفح بيعيد تقييمه لوحده أول ما اللي جوه يتغير.`,
          lines: [
            "كارت فيه صورة: شيل الـ padding اللي فوق عشان الصورة تلزق في الحافة.",
            "الحقل غلط بعد ما المستخدم كتب: الـ label اللي قبله يحمر (ودا peer مكانش يعرف يعمله).",
            "كارت اختيار متعلّم: حدود وخلفية بلون البراند.",
            "لو فيه dialog مفتوح في الصفحة: امنع الـ scroll.",
            "قايمة مفيهاش ولا عنصر: اخفيها.",
            "عنوان بعده فقرة على طول: مسافة أقل.",
            R`نفس الفكرة في Tailwind: [[has-checked:]] و [[has-[...]:]].`
          ],
          sol: R`لما تختار radio: الكارت بتاعه بس الـ border بتاعه بقى بلون الـ brand وخلفيته فاتحة، ولما تختار واحد تاني الأول بيرجع رمادي والتاني ياخد الستايل، من غير JavaScript خالص. ولأن الـ input جوه الـ label، الضغط في أي حتة في الكارت بيختار.

مع [[<dialog>]]: قبل الفتح [[getComputedStyle(document.body).overflow]] ‏[[visible]]. بعد [[dialog.showModal()]] المتصفح بيحط [[open]] على الـ dialog، فالـ [[body:has(dialog[open])]] اتحققت والـ overflow بقى [[hidden]] والصفحة اللي ورا مبتعملش scroll. Escape بيقفل المودال والـ overflow بيرجع [[visible]] لوحده.

لو الستايل مش بيتطبق على الكارت، اتأكد إن الـ input جوه الـ label فعلًا (لو بـ [[for]] بس وبرا، [[:has]] مش هتلاقيه جواه). ولو الـ radios كلهم بيتختاروا مع بعض، ناسي نفس الـ [[name]] عليهم.`,
          solCode: R`<style>
  label { display: block; border: 2px solid lightgray; border-radius: 0.75rem; padding: 1rem; margin-block: 0.5rem; }
  label:has(input:checked) { border-color: oklch(0.55 0.2 265); background: oklch(0.95 0.03 265); }
  body:has(dialog[open]) { overflow: hidden; }
</style>
<label><input type="radio" name="plan" value="basic"> أساسي</label>
<label><input type="radio" name="plan" value="pro"> احترافي</label>
<label><input type="radio" name="plan" value="team"> فريق</label>
<button onclick="d.showModal()">افتح</button>
<dialog id="d"><p>أهلًا</p><form method="dialog"><button>اقفل</button></form></dialog>
<div style="height: 200vh"></div>`
        },
        {
          cmd: "CSS nesting",
          ref: [
            { t: "MDN: Using CSS nesting", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Nesting/Using" },
            { t: "MDN: Nesting selector", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Nesting_selector" },
          ],
          title: "قواعد جوه قواعد من غير Sass",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** جوه [[.card { }]] كتبنا [[&-title { color: red }]] (زي Sass) و [[h3 { color: green }]] من غير [[&]]. أنهي واحد هيشتغل؟`, done: R`[[h3]] اشتغلت (أخضر، يعني [[.card h3]])، و [[&-title]] مشتغلتش و [[.card-title]] فضل أسود: الـ nesting بتاع المتصفح مش بيلزّق نص زي Sass. اتقاس في Chrome 156.`,
              sol: R`~~~live 130 130 nest.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>nesting توقّع</title>
<style>
  .card {
    &-title { color: red; }
    h3 { color: green; }
  }
</style></head>
<body>
  <main class="card">
    <h1 class="card-title">عنوان الكارت</h1>
    <h3>عنوان فرعي</h3>
  </main>
  <script>
    console.log(getComputedStyle(document.querySelector("h3")).color);
    console.log(getComputedStyle(document.querySelector(".card-title")).color);
  $__lt/script>
</body></html>
~~~

في الـ nesting بتاع المتصفح [[&]] بيمثّل الأب كـ selector كامل، مش كنص بيتلزق. فـ [[h3]] جوه [[.card]] معناها [[.card h3]] وبتشتغل (ومن غير [[&]] كمان). لكن [[&-title]] مش selector صحيح لأن المتصفح مبيكوّنش منها [[.card-title]]؛ القاعدة دي بتتجاهل كأنها مش موجودة.

في Sass الـ [[&]] نص بيتبدّل وقت الـ build، فـ [[&-title]] بتطلع [[.card-title]]. لو نقلت كود Sass زي ما هو هيبان إن «الـ nesting مش شغال» وهو فعلًا اللي مش شغال سطر الـ [[&-]] بس، ومفيش رسالة خطأ. الحل تكتب [[.card-title { }]] برا، على مستوى لوحدها.

الغلطة الشائعة: تستنى error في الكونسول. الـ CSS مبيطلّعش errors: اللي مبيفهمهوش بيعدّيه، ودوّر عليه في DevTools › Styles.

~~~text الناتج (Chrome 156)
h3           => rgb(0, 128, 0)  (أخضر: اشتغل)
.card-title  => rgb(0, 0, 0)  (لسه اللون الافتراضي: [[&-title]] اتجاهل)
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** [[.a, #b { & .c { color: red } }]] وبعدها [[.a .c.d { color: blue }]]. عنصر [[.c.d]] جوه [[.a]] لونه إيه؟ وليه؟`, done: R`أحمر، مع إن [[.a .c.d]] (0,3,0) شكله أقوى من [[.a .c]]. السبب إن الـ nesting بيتحوّل لـ [[:is(.a, #b) .c]]، و [[:is()]] بياخد specificity أقوى واحد في اللستة (الـ id)، فبقت (1,1,0). اتقاس في Chrome 156، والحل متحطش id جنب class في نفس القاعدة الأب.`,
              sol: R`~~~live 120 120 nest-spec.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>specificity الـ nesting</title>
<style>
  .a, #b {
    & .c { color: red; }
  }
  .a .c.d { color: blue; }
</style></head>
<body>
  <main class="a"><h1 class="c d">لوني إيه؟</h1></main>
  <script>console.log(getComputedStyle(document.querySelector("h1")).color);$__lt/script>
</body></html>
~~~

اللون **أحمر**، ودي النقطة كلها:

1. المتصفح بيفك القاعدة المتداخلة كأنها [[:is(.a, #b) .c]].
2. [[:is()]] بياخد specificity **أقوى** عنصر في اللستة، حتى لو اللي طابق فعلًا هو الأضعف. فبيحسبها زي [[#b]]: ‏(1,0,0).
3. مع [[.c]] المجموع (1,1,0)، وده أقوى من [[.a .c.d]] اللي هو (0,3,0)، لأن خانة الـ id بتغلب أي عدد classes.

الحل مش إنك تزوّد classes: متحطش id جنب class في نفس الأب، أو افصلهم في قاعدتين، أو استخدم [[:where(#b)]] اللي وزنه صفر.

الغلطة الشائعة: تعدّ specificity الـ nesting زي Sass (Sass بيطلّع [[.a .c, #b .c]] كقاعدتين منفصلتين، فالعنصر اللي جوه [[.a]] بياخد (0,2,0) بس). نفس الكود بيدّي نتيجة مختلفة بين Sass والمتصفح.

~~~text الناتج (Chrome 156)
لون العنصر: rgb(255, 0, 0) (أحمر)
لو شيلت #b من الأب: rgb(0, 0, 255) (أزرق)
~~~` },
            { lvl: 'تطبيق', t: R`**refactor:** خد ملف SCSS صغير (كارت ونافبار) فيه nesting و [[&:hover]] و media جوه القاعدة، وحوّله لـ CSS عادي بالـ nesting بتاع المتصفح، واشيل Sass من المشروع.`, done: R`الصفحة شكلها زي ما هو (لقطة قبل وبعد)، ومفيش [[&-]] باقية، و [[npm ls sass]] بيقول مش موجود، والـ build بقى أسرع (رقم قبل وبعد).`,
              sol: R`~~~scss قبل: card.scss
.card {
  padding: 1rem;
  &:hover { background: #eef2ff; }
  &__title { font-size: 1.25rem; }
  @media (width >= 48rem) { padding: 2rem; }
}
.nav {
  display: flex;
  a { color: #1d4ed8; }
}
~~~

~~~css بعد: card.css (من غير Sass)
.card {
  padding: 1rem;
  &:hover { background: #eef2ff; }
  @media (width >= 48rem) { padding: 2rem; }
}
.card__title { font-size: 1.25rem; }  /* كانت &__title: لازم تطلع برا */
.nav {
  display: flex;
  a { color: #1d4ed8; }
}
~~~

~~~view 190 210 الشكل في المتصفح (صفحة تجربة للـ CSS ده)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
/* صفحة التجربة بس */
body { font-family: system-ui, sans-serif; margin: 1rem; } .nav { gap: 1rem; margin-bottom: 1rem; } .card { border: 1px solid #cbd5e1; border-radius: 10px; } .card__title { margin: 0 0 0.5rem; }
</style>
<style>
/* من الحل */
.card {
  padding: 1rem;
  &:hover { background: #eef2ff; }
  @media (width >= 48rem) { padding: 2rem; }
}
.card__title { font-size: 1.25rem; }  /* كانت &__title: لازم تطلع برا */
.nav {
  display: flex;
  a { color: #1d4ed8; }
}
</style>
</head>
<body>
<nav class="nav"><a href="#">الرئيسية</a><a href="#">الكورسات</a><a href="#">تواصل</a></nav>
<article class="card"><h2 class="card__title">كارت بالـ nesting</h2><p>مرّر الماوس على الكارت: الخلفية بتتغيّر. وعلى الشاشة الكبيرة الـ padding بيبقى 2rem.</p></article>
</body>
</html>
~~~

~~~bash
npm uninstall sass
npm ls sass
~~~

معظم الملف بينتقل زي ما هو: [[&:hover]] شغالة، و [[@media]] جوه القاعدة شغالة، و [[a]] من غير [[&]] شغالة. الحاجة الوحيدة اللي لازم تتغيّر هي أي [[&-]] أو [[&__]] لأنها بتلزّق نص، فبتتكتب [[.card__title]] كاملة برا. دوّر عليها بـ [[grep -n "&[-_]" *.scss]].

بعد ما تخلص، امسح سطر Sass من الـ build وغيّر امتداد الملف. ومتاخدش كلام حد إن الشكل زي ما هو: قارن الـ computed styles قبل وبعد.

الغلطة الشائعة: تنسى إن Sass فيه حاجات تانية غير الـ nesting ([[$vars]] و [[@mixin]] و [[@use]]). دي لازم تتحول الأول لـ custom properties وكلاسات، قبل ما تشيل الباكدج.

~~~text الناتج (sass 1.x و Chrome 156، على نفس الـ HTML)
الفرق بين computed styles نسخة Sass ونسخة CSS: 0 خاصية من 3832 على العناصر الأربعة
وقت sass.compile قبل: 24.6ms  ← بعد: 0ms (مفيش خطوة build للـ CSS ده)
npm ls sass بعد الـ uninstall: $__bt-- (empty)
~~~` },
          ],
          desc: R`المتصفحات بقت بتفهم الـ nesting: بتكتب قواعد الأولاد والحالات جوه قاعدة الأب. و [[&]] = الأب نفسه: [[&:hover]] و [[&.active]] و [[.dark &]].

ومفيد مع Tailwind لما تكتب CSS مخصص في [[@utility]] أو [[@layer components]].`,
          example: R`.card {
  padding: 1rem;
  border-radius: var(--radius-card);
  & h3 { font-size: 1.25rem; }
  &:hover { box-shadow: var(--shadow-md); }
  &.is-featured { border: 2px solid var(--color-brand); }
  .dark & { background: var(--color-gray-900); }
  @media (width >= 48rem) {
    padding: 2rem;
  }
}`,
          try: R`انسخ الكود ده في ملف CSS عادي من غير أي أداة وافتحه في المتصفح: هيشتغل. وبعدين في DevTools › Styles شوف القاعدة المتداخلة ظاهرة إزاي.`,
          flag: "script",
          deep: {
            why: R`من غير nesting، كل حالة وكل ابن سطر منفصل بيكرر [[.card]]، والملف بيطول وبيبعد اللي مرتبط ببعض. Sass كان بيحل ده بس محتاج build. دلوقتي المتصفح نفسه بيفهمه.`,
            how: R`القاعدة المتداخلة بتتفهم كأنها [[:is(parent) child]]. [[& h3]] (أو [[h3]] لوحدها في المتصفحات الحديثة) = أي h3 جوه. و [[&:hover]] من غير مسافة = نفس العنصر. و [[.dark &]] = الـ & في الآخر، فالأب هو اللي جوه [[.dark]].

الفرق عن Sass: مينفعش تلزق كلام في [[&]] زي [[&__title]] (بتاعة BEM)، لأن المتصفح بيعامل & كـ selector كامل مش string. وبما إنها [[:is()]]، لو الأب فيه أكتر من selector ([[.a, #b { & p {} }]]) الـ specificity بتبقى بتاعة أتقلهم (الـ id هنا).

الـ media queries و [[@container]] و [[@supports]] ينفع يتحطوا جوه القاعدة ويتطبّقوا عليها. وتقدر تتداخل أكتر من مستوى، بس أكتر من 3 بيرجّعك لمشكلة الـ selectors الطويلة (درس specificity).

مدعومة في كل المتصفحات الحديثة من أواخر 2023. و Tailwind v4 بيدعمها في ملفات الـ CSS، وحتى جوه [[@utility]] (زي [[@media]] جوه [[container-app]] في مشروع حقيقي)، وبيفكّها وقت الـ build (بـ Lightning CSS) للمتصفحات الأقدم.`,
            when: R`CSS مخصص برا Tailwind: مكون معقد، أو [[@utility]] فيها حالات، أو CSS Modules. متعملش nesting عميق عشان «شكله منظم».`,
            mistakes: R`[[&-title]] أو [[&__title]] زي Sass ومش بيشتغل. تداخل 5 مستويات فالـ specificity تعلى من غير ما تاخد بالك. و [[.dark &]] وانت فاكرها [[&.dark]] (الأولى الكارت جوه dark، والتانية الكارت نفسه عليه dark).`
          },
          teach: R`## قاعدة واحدة للكارت، وجواها كل حالاته وأولاده

المثال قاعدة [[.card]] واحدة، وجواها قواعد أصغر: h3 اللي جوه، والـ hover، والكارت المميز، والكارت في الوضع الغامق، والشاشة الكبيرة. ده CSS عادي المتصفح بيفهمه من غير Sass ولا build. حطيناه في صفحة HTML (وعرّفنا المتغيرات اللي بيستخدمها: [[--radius-card]] ‏12px، و [[--shadow-md]]، و [[--color-brand]]، و [[--color-gray-900]])، وفيها 4 كروت: عادي فيه h3، و [[is-featured]]، وجوه [[.dark]]، وعليه [[.dark]] هو نفسه. وقسنا في Chrome على شاشة 800 وشاشة 600.

---

## ١. خصائص الكارت نفسه

~~~text CSS
.card {
  padding: 1rem;
  border-radius: var(--radius-card);
~~~

قبل أي قاعدة متداخلة: دي خصائص [[.card]] زي أي قاعدة عادية. قسناها: [[padding]] ‏16px على الشاشة الصغيرة، و [[border-radius]] ‏12px من المتغير.

## ٢. [[& h3 { font-size: 1.25rem; }]]

[[&]] = «الـ selector بتاع الأب»، هنا [[.card]]. والمسافة بعدها = «جوه». يعني [[.card h3]]. قسناه: الـ h3 بقى [[20px]] (1.25 × 16).

## ٣. [[&:hover { box-shadow: var(--shadow-md); }]]

[[&]] لازقة في [[:hover]] من غير مسافة = الكارت نفسه وقت الـ hover، يعني [[.card:hover]]. وقفنا بالماوس عليه:

~~~text اتقاس في Chrome
box-shadow = rgba(0, 0, 0, 0.1) 0px 4px 6px 0px
~~~

## ٤. [[&.is-featured { border: 2px solid var(--color-brand); }]]

برضه من غير مسافة = الكارت اللي عليه الكلاسين مع بعض: [[.card.is-featured]]. قسناه: [[2px solid oklch(0.55 0.2 265)]].

## ٥. [[.dark & { background: var(--color-gray-900); }]]

الـ [[&]] في **الآخر**: [[.dark .card]]، يعني كارت جوه عنصر عليه [[.dark]].

~~~text اتقاس في Chrome
كارت جوه <div class="dark">:   background = oklch(0.21 0.034 264.665)
كارت عليه class="card dark":   background = rgba(0, 0, 0, 0)   (شفاف، القاعدة متطبقتش)
~~~

ده الفرق بين [[.dark &]] (أبوه dark) و [[&.dark]] (هو نفسه dark).

## ٦. الـ media جوه القاعدة

~~~text CSS
  @media (width >= 48rem) {
    padding: 2rem;
  }
}
~~~

- [[@media]] جوه [[.card]] = القواعد اللي جواه للكارت نفسه، فبتكتب الخاصية على طول من غير selector.
- [[width >= 48rem]]: الصيغة الجديدة للـ media (range syntax) = [[min-width: 48rem]] = 768px.

~~~text اتقاس في Chrome
شاشة 800:  padding = 32px
شاشة 600:  padding = 16px
~~~

## ٧. المتصفح شايفها إزاي

قرينا القاعدة من [[document.styleSheets]] (الـ CSSOM، نفس اللي DevTools بيعرضه):

~~~text اتقاس في Chrome
.card
  & h3
  &:hover
  &.is-featured
  .dark &
  @media (width >= 48rem) { padding: 2rem }
~~~

يعني المتصفح محتفظ بيها متداخلة زي ما هي، مش بيفكها لقواعد منفصلة. وعشان كده DevTools › Styles بيوريك [[& h3]] وفوقها الأب [[.card]].

## الملخص

| المكتوب | يساوي | المسافة |
|---|---|---|
| [[& h3]] | [[.card h3]] | فيه: ابن جوه |
| [[&:hover]] | [[.card:hover]] | مفيش: نفس العنصر |
| [[&.is-featured]] | [[.card.is-featured]] | مفيش: نفس العنصر |
| [[.dark &]] | [[.dark .card]] | الأب هو اللي dark |
| [[@media (...) { padding }]] | [[@media (...) { .card { padding } }]] | |

## الخلاصة

- [[&]] = الأب كله كـ selector، مش كلام يتلزق ([[&__title]] بتاعة Sass مش بتشتغل).
- المسافة بعد [[&]] بتفرق: [[& .is-featured]] بمسافة = ابن جوه الكارت، ومش هتمسك الكارت نفسه.
- مستويين أو تلاتة بالكتير، وإلا الـ specificity بتعلى من غير ما تحس.`,
          lines: [
            R`القاعدة الأب [[.card]]، وكل اللي جواها بيتكتب بالنسبة ليها.`,
            R`خصائص الكارت نفسه بتتكتب عادي في الأول، قبل أي قاعدة جوّاها.`,
            R`تدوير الأركان من توكن [[--radius-card]] بدل رقم مكتوب بإيدك.`,
            R`أي h3 جوه الكارت = [[.card h3]].`,
            R`[[&]] لازقة = الكارت نفسه وقت الـ hover = [[.card:hover]].`,
            R`الكارت اللي عليه كمان [[is-featured]] = [[.card.is-featured]].`,
            R`[[&]] في الآخر: الكارت جوه [[.dark]] = [[.dark .card]].`,
            "media query جوه القاعدة: بتتطبق على الكارت نفسه.",
            "padding أكبر على الشاشات الكبيرة.",
            "قفلة الـ media.",
            "قفلة الكارت."
          ],
          sol: R`في Chrome أو Firefox أو Safari الحديثين الملف بيشتغل زي ما هو: الكارت padding بتاعه 16px، والـ h3 جواه 20px ([[1.25rem]])، والكارت اللي عليه [[is-featured]] ليه border 2px بلون الـ brand، ولو الكارت جوه عنصر عليه [[.dark]] خلفيته غامقة، ولما الشاشة تعدّي 768px الـ padding بيبقى 32px.

في Styles لما تختار الـ h3: هتلاقي القاعدة معروضة بـ [[& h3]] وفوقها سطر رمادي فيه [[.card]]، يعني DevTools بيوريك الأب اللي القاعدة متداخلة جواه. والـ [[@media]] بيظهر فوق الـ padding بتاعها كـ at-rule عادي.

لو مفيش حاجة اشتغلت، اتأكد إنك مش فاتح الملف بـ [[file://]] في متصفح قديم، وإن الـ [[var(--...)]] متعرّفة (المثال بيستخدم [[--radius-card]] و [[--shadow-md]] و [[--color-brand]]؛ لو مش متعرّفين القواعد دي بس هي اللي مش هتبان). وخلي بالك من المسافة: [[& h3]] معناها h3 جوه الكارت، و [[&.is-featured]] من غير مسافة معناها الكارت نفسه عليه الكلاس؛ لو كتبت [[& .is-featured]] بمسافة هتدوّر على ابن جواه وملهاش تأثير.`
        },
        {
          cmd: "@property",
          ref: [
            { t: "MDN: @property", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@property" },
            { t: "MDN: <angle>", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/angle" },
            { t: "MDN: animation", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation" },
            { t: "MDN: deg", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Values_and_units/Numeric_data_types" },
            { t: "MDN: animation-delay", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-delay" },
            { t: "MDN: animation-direction", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-direction" },
            { t: "MDN: animation-fill-mode", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-fill-mode" },
            { t: "MDN: animation-iteration-count", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-iteration-count" },
            { t: "MDN: animation-name", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-name" },
            { t: "MDN: animation-play-state", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-play-state" },
          ],
          title: "متغير CSS بيتحرك: حد بيلف، ودايرة تقدّم بتتملي",
          desc: R`[[@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }]] بيسجّل المتغير بنوع. من غيره المتصفح شايف [[--angle]] كلام، فمبيعرفش يحسب قيمة بين [[0deg]] و [[360deg]]: الحركة بتقفز مرة واحدة في نص المدة. مع التسجيل بقى زاوية، فـ [[transition]] و [[@keyframes]] بيحرّكوه بنعومة، وأي حاجة بتقرا [[var(--angle)]] (زي [[conic-gradient]]) بتتحرك معاه.

ده اللي بيعمل: حد ملوّن بيلف حوالين كارت «الباقة المميزة» من غير ما الكارت يلف، ودايرة تقدّم بـ [[conic-gradient]] بتتملي بـ transition، وشعاع ضوء بيعدّي على لوجو، وتدرّج لونه بيتحرك. كل ده كان محتاج JavaScript يغيّر المتغير كل frame.

التلات سطور لازم: [[syntax]] (النوع: [[<angle>]] أو [[<length>]] أو [[<percentage>]] أو [[<color>]] أو [[<number>]]...)، و [[inherits]] (الأولاد يورثوه ولا لأ)، و [[initial-value]] (لازمة لأي نوع غير [[*]]، ولو ناقصة القاعدة كلها بتتجاهل من غير ولا error). ومن JavaScript: [[CSS.registerProperty({ name, syntax, inherits, initialValue })]].

بيشتغل في Chrome و Edge من 85، و Safari من 16.4، و Firefox من 128 (Baseline من يوليو 2024، حسب MDN). كل اللي تحت اتجرّب في Chrome 156.`,
          example: R`@property --angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
.featured {
  border: 3px solid transparent;
  border-radius: 1rem;
  background:
    linear-gradient(var(--surface), var(--surface)) padding-box,
    conic-gradient(from var(--angle, 0deg), var(--brand), transparent 40%, var(--brand)) border-box;
  animation: spin 4s linear infinite;
}
@keyframes spin { to { --angle: 360deg; } }
@property --pct { syntax: "<percentage>"; inherits: true; initial-value: 0%; }
.ring {
  inline-size: 6rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background: conic-gradient(var(--brand) var(--pct), var(--line) 0);
  mask: radial-gradient(farthest-side, transparent 70%, #000 71%);
  transition: --pct 800ms ease-out;
}
.ring[data-done] { --pct: 72%; }
@media (prefers-reduced-motion: reduce) {
  .featured { animation: none; }
}`,
          try: R`حط كارت [[.featured]] ودايرة [[.ring]] في صفحة، وزرار بيعمل [[ring.toggleAttribute("data-done")]]. شوف الحد بيلف والدايرة بتتملي. وبعدين امسح بلوك [[@property --angle]]: الحد بقى بيعمل إيه؟ وامسح [[@property --pct]] ودوس الزرار.`,
          flag: "script",
          deep: {
            why: R`أشهر تأثيرين في صفحات الأسعار والداشبورد: حد ملوّن بيلف حوالين الكارت المميز، ودايرة تقدّم بتتملي لحد النسبة. قبل [[@property]] كان الحل يا إما عنصر [[::before]] مربع كبير بيلف ورا الكارت ومستخبي بـ [[overflow: hidden]]، يا إما JavaScript بيغيّر [[--pct]] في [[requestAnimationFrame]] كل frame. ودلوقتي سطرين CSS.`,
            how: R`المتغير العادي ([[--x]] من غير تسجيل) بيتخزن كنص (tokens)، والمتصفح مبيعرفش «نص المسافة» بين نصين، فالـ keyframes بتبدّل القيمة مرة واحدة عند 50% من المدة. قسناها: حركة من [[0deg]] لـ [[360deg]] في ٤ ثواني، المسجّل عند ثانية = [[90deg]] وعند ٣ = [[270deg]]، والمش مسجّل عند ثانية = [[0deg]] وعند ٣ = [[360deg]].

لما تسجّله بـ [[syntax: "<angle>"]] المتصفح بيعرف إن دي زاوية، فبيقدر يعمل interpolation. وكمان بيتحقق من القيمة: [[--angle: red]] على متغير مسجّل بيترفض والقيمة بتبقى الـ [[initial-value]] ([[0deg]])، ومع [[inherits: false]] الابن مبيورثش القيمة وبياخد الـ initial.

الحد اللي بيلف معمول بخلفيتين: [[linear-gradient]] بلون الكارت مقصوص على [[padding-box]] (جوه الحد)، و [[conic-gradient]] على [[border-box]] (لحد برا الحد). والحد نفسه شفاف، فاللي بيبان مكانه هو الـ conic. ولما [[--angle]] يتحرك، الـ conic بيلف والكارت والكلام ثابتين.

التكلفة: المتغير ده بيغيّر [[background]]، فالمتصفح بيعمل repaint للعنصر كل frame (Paint flashing بيبيّنه). على كارت أو اتنين مفيش مشكلة، على ٥٠ كارت في لستة على موبايل ضعيف تبقى مشكلة. حركة [[transform]] على [[::before]] بتتعمل في الـ compositor من غير paint، فلو هتكرر التأثير كتير قيس الاتنين.`,
            when: R`أي حاجة محتاجة تتحرك بين قيمتين ومش [[transform]] ولا [[opacity]]: زاوية gradient، ونسبة تقدّم، ولون بيتغير في [[color-mix()]]، وموضع شعاع ضوء. ولما تحب تبعت قيمة من JavaScript لـ CSS ([[el.style.setProperty("--pct", "72%")]]) والـ CSS هو اللي يعمل الحركة. ومش محتاجه لمتغير بيتغير فجأة ومش بيتحرك (توكنز الثيم مثلًا).`,
            mistakes: R`تنسى [[initial-value]]: القاعدة كلها بتتجاهل ومفيش error، والحركة ترجع تقفز (قسناها: من غير [[initial-value]] المتغير قبل [[red]] يعني مش متسجّل). تكتب [[syntax: <angle>]] من غير علامات تنصيص. تحرّك متغير [[inherits: true]] على عنصر فيه أولاد كتير فكلهم يتحسبوا تاني. وتنسى إن في متصفح من غير [[@property]] (أو مع [[animation: none]] في reduce) المتغير ممكن ميبقاش متعرّف، فـ [[conic-gradient]] كله بيبقى غلط والخلفية بتختفي: قسناها، [[background-image]] بقى [[none]] والحد اختفى. الحل [[var(--angle, 0deg)]] بقيمة احتياطية زي المثال.`
          },
          teach: R`## متغير ليه نوع، فالمتصفح يعرف يحرّكه

المثال فيه حاجتين: كارت «باقة مميزة» حده بيلف، ودايرة تقدّم بتتملي لحد 72%. حطيناهم في صفحة وشغّلناها في Chrome 156 من Playwright، ووقّفنا الحركة في لحظات معينة ([[animation.pause()]] و [[currentTime]]) وقرينا [[getComputedStyle(el).getPropertyValue("--angle")]].

---

## ١. من غير تسجيل: الحركة بتقفز

حركة من [[0deg]] لـ [[360deg]] في ٤ ثواني، على متغير مسجّل ومتغير مش مسجّل:

~~~text اتقاس في Chrome 156
مسجّل:      t=1s  --angle = 90deg     t=3s  --angle = 270deg
مش مسجّل:   t=1s  --b = 0deg          t=3s  --b = 360deg
~~~

المش مسجّل فضل [[0deg]] لحد نص المدة وبعدين قفز لـ [[360deg]]. المتصفح شايفه كلام، ومفيش «نص المسافة بين كلمتين»، فبيبدّل مرة واحدة عند 50%. والمسجّل ماشي بالظبط: ربع المدة = ربع اللفة.

## ٢. [[@property --angle { ... }]]

- [[syntax: "<angle>"]]: نوع القيمة، بين علامات تنصيص. أنواع تانية: [[<length>]] و [[<percentage>]] و [[<length-percentage>]] و [[<color>]] و [[<number>]] و [[<integer>]]، و [[*]] (أي حاجة، ودي مش بتتحرك).
- [[inherits: false]]: الأولاد مبيورثوش القيمة. قسناها: ابن جوه الكارت قرا [[--angle]] = [[0deg]] (الـ initial) والكارت نفسه [[90deg]].
- [[initial-value: 0deg]]: القيمة لو محدش حدد. ولو حد حط قيمة غلط ([[--angle: red]]) بترجع للـ initial: قسناها [[0deg]].

ومن غير [[initial-value]] (والنوع مش [[*]]) القاعدة كلها بتتجاهل. سجّلنا [[--nolen]] بـ [[<length>]] من غيرها، وحطينا فيه [[red]]: اتقبلت وطلعت [[red]]، يعني مفيش تسجيل أصلًا. ومن JavaScript المتصفح بيقولك على طول:

~~~text الـ Console
CSS.registerProperty({ name: "--z", syntax: "<length>", inherits: false })
SyntaxError: Failed to execute 'registerProperty' on 'CSS': An initial value must be provided if the syntax is not '*'

CSS.registerProperty(...)   ← نفس الاسم مرة تانية
InvalidModificationError: Failed to execute 'registerProperty' on 'CSS': The name provided has already been registered.
~~~

## ٣. الكارت المميز

### [[border: 3px solid transparent]] و [[border-radius: 1rem]]

حد شفاف عرضه 3px: مكانه محجوز بس مش باين، واللي هيبان فيه هو الخلفية اللي تحته.

### الخلفية: طبقتين

- [[linear-gradient(var(--surface), var(--surface)) padding-box]]: لون واحد (gradient من لون للونه) مقصوص على [[padding-box]]، يعني لحد جوه الحد بس. ده وش الكارت.
- [[conic-gradient(from var(--angle, 0deg), ...) border-box]]: تدرّج دايري بيبدأ من زاوية [[--angle]] وممدود لحد برا الحد. مش باين غير في الـ 3px بتوع الحد لأن الطبقة الأولى غطّت الباقي.
- [[var(--brand), transparent 40%, var(--brand)]]: لون البراند، وبعدين بيبهت لشفاف عند 40% من الدايرة، وبيرجع للبراند. فبيبان كأنه «ديل» نور بيلف.

### [[animation: spin 4s linear infinite]] و [[@keyframes spin { to { --angle: 360deg; } }]]

لفة كاملة كل ٤ ثواني بسرعة ثابتة. والـ keyframes بتحرّك المتغير نفسه، مش [[transform]]: الكارت والكلام ثابتين والـ gradient بس هو اللي بيلف.

### فخ: نفس الحد على لينك مبيلفّش

لو حطيت نفس الـ CSS على [[<a href>]] (زرار «ابدأ» مثلًا)، الحد بيفضل واقف. [[--angle]] نفسها بتتغير، بس الخلفية المحسوبة بتفضل على أول زاوية. اتقاس في Chrome 157، نفس الـ CSS على عناصر مختلفة:

~~~text getComputedStyle(…).backgroundImage بعد 1.5 ثانية
<a>  من غير href    conic-gradient(from 106.776deg, …)   بيلف
<button>            conic-gradient(from 106.776deg, …)   بيلف
<a href="#">        conic-gradient(rgb(255, 0, 0), …)    واقف (و --angle = 106.776deg)
<span> جوه <a href> conic-gradient(rgb(255, 0, 0), …)    واقف
~~~

الحل: حط الحد على عنصر **برّه** اللينك، [[<span class="cta"><a href="…">ابدأ</a></span>]]، والـ gradient على الـ [[span]]. ومتصدّقش إن الحاجة بتتحرك من الكونسول لوحده: قارن لقطتين ورا بعض، أو اقرا الخلفية المحسوبة نفسها.

## ٤. دايرة التقدّم

- [[@property --pct { syntax: "<percentage>"; inherits: true; initial-value: 0%; }]]: نسبة، و [[inherits: true]] عشان لو حطيتها على الأب الدايرة اللي جواه تقراها.
- [[inline-size: 6rem]] و [[aspect-ratio: 1]] و [[border-radius: 50%]]: مربع 96px بقى دايرة.
- [[conic-gradient(var(--brand) var(--pct), var(--line) 0)]]: لون البراند من 0 لحد [[--pct]]، وبعده على طول ([[0]] معناها «من نفس النقطة») لون الخط الرمادي.
- [[mask: radial-gradient(farthest-side, transparent 70%, #000 71%)]]: قناع دايري: الـ 70% اللي في النص شفاف (بيتشال)، والباقي باين. فبقت حلقة مش دايرة مليانة.
- [[transition: --pct 800ms ease-out]] و [[.ring[data-done] { --pct: 72%; }]]: لما الـ attribute يتحط، النسبة بتتحرك لـ 72%.

حطينا [[data-done]] ووقّفنا الـ transition في لحظات:

~~~text اتقاس في Chrome 156
t=0      --pct = 0%
t=200ms  --pct = 27.2259%
t=400ms  --pct = 49.2943%
t=800ms  --pct = 72%
~~~

في نص الوقت النسبة 49% مش 36%، لأن [[ease-out]] سريع في الأول وبيهدى. ونفس الكلام على متغير مش مسجّل: [[getAnimations().length]] = 0 والقيمة بقت [[72%]] على طول، يعني الدايرة اتملت مرة واحدة.

ودايرة التقدّم حاجة بتتقري: حط عليها [[role="progressbar"]] و [[aria-valuenow="72"]] و [[aria-valuemin="0"]] و [[aria-valuemax="100"]] واسم بـ [[aria-label]]، وغيّر [[aria-valuenow]] من JavaScript مع [[--pct]].

## ٥. reduced motion والمتصفحات القديمة

[[@media (prefers-reduced-motion: reduce) { .featured { animation: none; } }]]: الحد بيفضل باين وثابت. بس هنا فخ: لما الحركة تتلغي، أو في متصفح مش بيفهم [[@property]]، [[--angle]] ممكن ميبقاش ليه قيمة. جرّبنا [[conic-gradient(from var(--nope), ...)]] بمتغير مش متعرّف:

~~~text اتقاس في Chrome 156
background-image = none
~~~

الخلفية كلها اتلغت (مش الـ conic بس)، فالحد الشفاف بقى فاضي والكارت من غير لون. عشان كده المثال كاتب [[var(--angle, 0deg)]]: لو مفيش قيمة خد [[0deg]].

## الخلاصة

| الحتة | شغلتها |
|---|---|
| [[@property]] | بيدّي المتغير نوع، فيتحرك بنعومة ويترفض لو قيمته غلط |
| [[syntax]] و [[inherits]] و [[initial-value]] | التلاتة لازم، ومن غير الأخيرة القاعدة بتتجاهل |
| [[padding-box]] و [[border-box]] | خلفيتين: وش الكارت، والحد اللي بيلف |
| [[conic-gradient]] + [[mask]] | دايرة تقدّم حلقة |
| [[var(--x, قيمة)]] | احتياطي لو المتغير مش متعرّف |
| التكلفة | repaint كل frame، فقيس لو هتكرره كتير |`,
          lines: [
            R`بداية تسجيل متغير اسمه [[--angle]]؛ الاسم لازم يبدأ بشرطتين زي أي متغير CSS.`,
            R`نوعه زاوية، فالمتصفح يعرف يحسب أي قيمة بين [[0deg]] و [[360deg]].`,
            R`الأولاد مبيورثوش القيمة، فكل عنصر ليه زاويته لوحده.`,
            R`القيمة لو محدش حدد، أو لو حد حط قيمة غلط؛ ومن غيرها القاعدة كلها بتتجاهل.`,
            R`قفلة الـ [[@property]].`,
            R`الكارت المميز اللي حده هيلف.`,
            R`حد شفاف عرضه 3px: مكانه محجوز، واللي بيبان فيه الخلفية اللي تحته.`,
            R`أركان مدورة؛ الطبقتين بتوع الخلفية بيمشوا على نفس التدوير.`,
            R`الخلفية من طبقتين، الأولى هي اللي فوق.`,
            R`وش الكارت: لون واحد مقصوص على [[padding-box]]، يعني جوه الحد بس.`,
            R`تدرّج دايري بيبدأ من [[--angle]] (أو [[0deg]] لو مش متعرّف) وممدود لحد برا الحد، فبيبان في الـ 3px بس.`,
            R`لفة كاملة كل ٤ ثواني بسرعة ثابتة، على طول.`,
            R`قفلة الكارت.`,
            R`الحركة بتغيّر المتغير نفسه لحد [[360deg]]، مش [[transform]]، فالكارت والكلام ثابتين.`,
            R`متغير تاني نوعه نسبة، وبيتورث عشان ينفع يتحط على الأب.`,
            R`دايرة التقدّم: عنصر فاضي، والـ CSS هو اللي بيرسمها كلها.`,
            R`عرضها 6rem (96px)، وبالـ logical عشان العربي.`,
            R`[[aspect-ratio: 1]]: الارتفاع زي العرض، فبقت مربع.`,
            R`المربع بقى دايرة، لأن تدوير كل ركن نص العرض.`,
            R`لون البراند لحد النسبة، وبعدها على طول لون الخط الرمادي للباقي.`,
            R`قناع بيشيل الـ 70% اللي في النص، فالدايرة المليانة بقت حلقة.`,
            R`لما [[--pct]] يتغير، اتحرك له في 800ms بـ [[ease-out]].`,
            R`قفلة الدايرة.`,
            R`لما JavaScript يحط [[data-done]] النسبة بتبقى 72%، والـ transition بيحرّكها.`,
            R`لو المستخدم طالب حركة أقل من إعدادات النظام...`,
            R`...الحد يقف في مكانه، ويفضل باين بفضل الـ [[0deg]] الاحتياطي.`,
            R`قفلة الـ media.`
          ],
          sol: R`الحد بيلف حوالين الكارت بنعومة والكلام ثابت. ولما تدوس الزرار الدايرة بتتملي من 0 لـ 72% في 800ms، أسرع في الأول وبتهدى في الآخر. ولو دوست تاني بترجع لـ 0 بنفس الحركة.

لما تمسح [[@property --angle]]: الحد مبقاش بيلف، بيقف نص المدة على زاوية وبعدين يقفز للتانية (عند 50%)، لأن المتغير بقى نص والمتصفح مبيعرفش يحرّك نص. ولما تمسح [[@property --pct]]: الدايرة بتتملي مرة واحدة من غير حركة، و [[ring.getAnimations().length]] بيرجّع 0.

لو الحد مش باين خالص: اتأكد إن [[--surface]] و [[--brand]] متعرّفين (من غيرهم الخلفية بتتلغي كلها)، وإن الـ [[border]] شفاف مش [[none]]. ولو الحركة مش شغالة رغم التسجيل، دوّر على [[initial-value]]: من غيرها التسجيل بيتجاهل من غير error.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[@keyframes m { to { --x: 100px } }]] على عنصر [[--x: 0px]] في ٤ ثواني. قيمة [[--x]] كام عند ثانية وعند ٢.٥ ثانية لو المتغير مش مسجّل؟ وكام لو مسجّل بـ [[<length>]]؟ اكتب، وبعدين وقّف الحركة بـ [[el.getAnimations()[0].pause()]] و [[currentTime]] واقرا القيمة.`, done: R`مش مسجّل: [[0px]] ثم [[100px]] (قفزة عند ٢ ثانية). مسجّل: [[25px]] ثم [[62.5px]]. والقراية من [[getComputedStyle]] طابقت.`,
              sol: R`~~~live 130 130 prop-math.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>@property توقّع</title>
<style>
  @keyframes m { to { --x: 100px; } }
  @property --y { syntax: "<length>"; inherits: false; initial-value: 0px; }
  @keyframes n { to { --y: 100px; } }
  .box { --x: 0px; animation: m 4s linear both; }
  .reg { animation: n 4s linear both; }
</style></head>
<body>
  <main>
    <h1>قيمة المتغير</h1>
    <div class="box" id="a">مش مسجّل</div>
    <div class="reg" id="b">مسجّل</div>
  </main>
  <script>
    function at(el, name, ms) {
      const an = el.getAnimations()[0];
      an.pause();
      an.currentTime = ms;
      return getComputedStyle(el).getPropertyValue(name);
    }
    console.log(at(a, "--x", 1000), at(a, "--x", 2500));
    console.log(at(b, "--y", 1000), at(b, "--y", 2500));
  $__lt/script>
</body></html>
~~~

المتغير العادي نص بالنسبة للمتصفح، فمبيعرفش يحسب قيمة في النص بين [[0px]] و [[100px]]. اللي بيحصل هو discrete animation: بيفضل على القيمة الأولى لحد نص المدة (ثانيتين من ٤) وبعدين يقفز.

[[@property]] بيقوله «ده طول»، فبيعمل interpolation عادي: عند ثانية (25% من المدة) 25px، وعند ٢٫٥ ثانية (62.5%) 62.5px.

[[el.getAnimations()[0]]] بيرجّع الحركة نفسها كـ object، و [[pause()]] بيوقفها، و [[currentTime]] بيوديها لملي ثانية معينة، فتقدر تقرا القيمة في أي لحظة من غير ما تستنى.

الغلطة الشائعة: تستخدم [[ease]] وتتوقع 25px عند ثانية. الـ [[linear]] هنا هو اللي بيخلّي الحساب نسبة بسيطة.

~~~text الناتج (Chrome 156)
مش مسجّل:  عند 1s = 0px   عند 2.5s = 100px
مسجّل:     عند 1s = 25px  عند 2.5s = 62.5px
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[@property --glow { syntax: "<color>"; inherits: false; }]] و [[.btn { --glow: transparent; transition: --glow .3s } .btn:hover { --glow: var(--brand) }]]، والظل بيظهر فجأة من غير حركة ومفيش ولا error.`, done: R`عرفت إن [[initial-value]] ناقصة فالقاعدة اتجاهلت، وبعد ما زوّدت [[initial-value: transparent]] الـ hover بقى بيعمل transition ([[btn.getAnimations().length]] = 1 وقت الـ hover).`,
              sol: R`~~~live 130 130 glow.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>glow</title>
<style>
  :root { --brand: #1d4ed8; }
  @property --glow {
    syntax: "<color>";
    inherits: false;
    initial-value: transparent;   /* السطر الناقص */
  }
  .btn {
    --glow: transparent;
    transition: --glow .3s;
    box-shadow: 0 0 16px 4px var(--glow);
    padding: .75rem 1.5rem; border: 0; border-radius: 8px;
    background: var(--brand); color: #fff;
  }
  .btn:hover { --glow: var(--brand); }
</style></head>
<body>
  <main><h1>زرار بيلمع</h1><button class="btn">اشترك</button></main>
</body></html>
~~~

قاعدة [[@property]] لازم ٣ حاجات: [[syntax]] و [[inherits]] و [[initial-value]]. ناقص [[initial-value]] مع [[syntax]] غير [[*]]؟ القاعدة كلها بتتجاهل **من غير أي error**، فـ [[--glow]] بيرجع متغير نص عادي، والنص مبيتعملوش transition.

بعد ما زوّدت السطر، [[--glow]] بقى لون، فالمتصفح يقدر يحسب ألوان في النص، و [[box-shadow]] اللي بيقراه بيتغيّر كل frame. [[btn.getAnimations().length]] بيعد الـ transitions الشغالة دلوقتي.

الغلطة الشائعة: تغيّر [[transition]] لـ [[box-shadow .3s]] وتسيب الـ [[@property]] مكسور: هيشتغل هنا بس المتغير لسه مش متسجّل، وأي حاجة تانية بتعتمد عليه هتفضل بتقفز. ومتنساش إن [[initial-value]] لازم تكون قيمة ثابتة، فمينفعش [[var(--brand)]] فيها.

~~~text الناتج (Chrome 156، بعد 100ms من الـ hover)
من غير initial-value: getAnimations().length = 0
بعد التصليح:          getAnimations().length = 1، و box-shadow في النص: rgba(29, 78, 216, 0.682) 0px 0px 16px 4px
~~~` },
            { lvl: 'تطبيق', t: R`**أشكال:** لوجو بيعدّي عليه شعاع ضوء: اللوجو SVG كـ [[mask-image]] على عنصر، وخلفيته [[linear-gradient(105deg, var(--fg) 40%, white 50%, var(--fg) 60%)]] بـ [[background-size: 300% 100%]]، والـ [[background-position]] بيتحرك بمتغير مسجّل [[--sweep]] من نوع [[<percentage>]].`, done: R`الشعاع بيعدّي كل ٣ ثواني من غير ما بداية التكرار تبان (الحركة بتبدأ وتخلص والشعاع برا اللوجو)، وفي العربي بيعدّي من الناحية التانية، ومع reduce اللوجو ثابت بلون واحد.`,
              sol: R`~~~live 250 250 shine.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>لوجو بيلمع</title>
<style>
  @property --sweep { syntax: "<percentage>"; inherits: false; initial-value: 0%; }
  @keyframes sweep { to { --sweep: 100%; } }
  .logo {
    --fg: #1d4ed8;
    display: block; inline-size: 160px; block-size: 160px;
    background: linear-gradient(105deg, var(--fg) 40%, white 50%, var(--fg) 60%);
    background-size: 300% 100%;
    background-position: var(--sweep) 0;
    mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='48'/%3E%3C/svg%3E");
    mask-size: contain;
    animation: sweep 3s linear infinite;
  }
  .logo:dir(ltr) { animation-direction: reverse; }
  @media (prefers-reduced-motion: reduce) {
    .logo { animation: none; background: var(--fg); }
  }
</style></head>
<body>
  <main><h1>شركتنا</h1><div class="logo" role="img" aria-label="لوجو الشركة"></div></main>
</body></html>
~~~

الـ gradient حجمه 300% من العنصر، فالعنصر بيوري تلت الصورة بس في أي لحظة، والشعاع في نص الصورة (من 40% لـ 60%):

- عند [[--sweep: 0%]] الشباك على أول تلت (0–33%)، والشعاع مش جواه.
- عند [[50%]] الشباك على التلت الأوسط، والشعاع في النص.
- عند [[100%]] الشباك على آخر تلت، والشعاع خرج من الناحية التانية.

فالتكرار مبيبانش: أول frame وآخر frame نفس اللون. [[background-position]] مبيتحركش لوحده هنا، المتغير المسجّل [[--sweep]] هو اللي بيتحرك، وعشان كده لازم [[<percentage>]]. و [[mask-image]] بيقص الخلفية على شكل اللوجو.

الحركة من 0 لـ 100 بتمشي من اليمين للشمال، وده اتجاه القراية في العربي، و [[:dir(ltr)]] بيعكسها في الإنجليزي.

الغلطة الشائعة: [[background-size: 100%]]، فكل قيم [[background-position]] بالنسبة المئوية بتبقى نفس المكان ومفيش حركة خالص.

~~~text الناتج (Chrome 156)
إيقاف الحركة عند 0ms     background-position = 0% 0px  (الشعاع برا)
إيقاف الحركة عند 1500ms  background-position = 50% 0px  (الشعاع في النص)
إيقاف الحركة عند 2999ms  background-position = 99.9667% 0px  (الشعاع برا)
عدد الحركات مع reduce: 0، والخلفية: rgb(29, 78, 216)
في صفحة dir="ltr": animationDirection = reverse
axe: 0
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** gauge لقياس السرعة بـ [[conic-gradient]] على نص دايرة ([[from -90deg]] و 180deg بس)، والإبرة [[rotate: calc(var(--val) * 1.8deg - 90deg)]]، و [[--val]] مسجّل [[<number>]] وبيتغير من JavaScript بـ transition، و [[role="meter"]] بـ [[aria-valuenow]].`, done: R`من الكونسول [[g.style.setProperty("--val", 80)]] الإبرة والقوس بيتحركوا مع بعض بنعومة، و [[aria-valuenow]] بيتحدّث معاه، وقيمة 150 بتتقص لـ 100 بـ [[clamp()]] جوه الـ calc.`,
              sol: R`~~~live 210 210 gauge.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>gauge</title>
<style>
  @property --val { syntax: "<number>"; inherits: true; initial-value: 0; }
  .gauge {
    --val: 0;
    --safe: clamp(0, var(--val), 100);
    position: relative; inline-size: 240px; block-size: 120px; overflow: hidden;
    transition: --val .6s ease-out;
  }
  .arc {
    position: absolute; inset: 0 0 auto; block-size: 240px; border-radius: 50%;
    background: conic-gradient(from -90deg,
      #1d4ed8 calc(var(--safe) * 1.8deg),
      #d1d5db 0 180deg,
      transparent 0);
  }
  .needle {
    position: absolute; inset-block-end: 0; inset-inline-start: calc(50% - 2px);
    inline-size: 4px; block-size: 110px; background: #111827;
    transform-origin: bottom;
    rotate: calc(var(--safe) * 1.8deg - 90deg);
  }
</style></head>
<body>
  <main><h1>السرعة</h1>
    <div class="gauge" id="g" role="meter" aria-label="السرعة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <div class="arc"></div><div class="needle"></div>
    </div>
  </main>
  <script>
    const g = document.getElementById("g");
    new MutationObserver(() => {
      const v = Number(g.style.getPropertyValue("--val")) || 0;
      g.setAttribute("aria-valuenow", Math.min(100, Math.max(0, v)));
    }).observe(g, { attributes: true, attributeFilter: ["style"] });
  $__lt/script>
</body></html>
~~~

[[--val]] مسجّل [[<number>]] فالـ transition بيتحرك رقم رقم، وكل اللي بيقراه بيتحرك معاه من غير كود زيادة. و [[inherits: true]] لازم، عشان القوس والإبرة أولاد [[.gauge]] وبيورثوا القيمة اللي بتتغير.

- [[--safe: clamp(0, var(--val), 100)]] بيقص أي قيمة برا المدى، فـ 150 بتبقى 100، والحساب مكتوب في مكان واحد.
- النص دايرة 180 درجة، فالدرجة = القيمة × 1.8. [[from -90deg]] بيبدأ القوس من الشمال.
- الإبرة بتلف من [[-90deg]] (صفر) لـ [[90deg]] (100)، و [[transform-origin: bottom]] يخليها تلف حوالين قاعدتها.
- [[MutationObserver]] بيسمع لأي تغيير في [[style]]، فـ [[aria-valuenow]] بيتحدّث حتى لو حد غيّر القيمة من الكونسول.

الغلطة الشائعة: تكتب [[inherits: false]] (زي كل الأمثلة)، فالأولاد مبياخدوش القيمة خالص والعداد يفضل على الصفر. ولو الـ [[--val]] مش مسجّل، الإبرة هتقفز لأن الرقم هيبقى نص.

~~~text الناتج (Chrome 156)
setProperty("--val", 80):  بعد 150ms rotate = -28.0152deg (لسه بيتحرك)
                           في الآخر rotate = 54deg، و aria-valuenow = 80
setProperty("--val", 150): rotate = 90deg، و aria-valuenow = 100
axe: 0
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** نفس الحد اللي بيلف بطريقتين: [[@property]] زي المثال، و [[::before]] مربع أكبر من الكارت عليه [[conic-gradient]] ثابت وبيلف بـ [[transform: rotate()]] ومستخبي بـ [[overflow: hidden]]. حط ٣٠ كارت من كل نوع وشغّل Paint flashing و Performance.`, done: R`كتبت جدول: نسخة [[@property]] بتنوّر أخضر (repaint) كل frame، ونسخة الـ rotate مبتنوّرش لأنها transform، ووقت الـ Paint في Performance للنوعين. وقرار مكتوب: كارت أو اتنين [[@property]] أبسط، ولستة طويلة الـ rotate أرخص.`,
              sol: R`~~~live 600 720 border-a.html (نسخة @property، وكرر الكارت ٣٠ مرة)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>حد بيلف: @property</title>
<style>
  @property --a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
  @keyframes spin { to { --a: 360deg; } }
  .grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 1rem; }
  .card {
    block-size: 120px; border-radius: 12px; padding: 2px;
    background: conic-gradient(from var(--a), #1d4ed8, #f59e0b, #1d4ed8);
    animation: spin 3s linear infinite;
  }
  .card > div { block-size: 100%; border-radius: 10px; background: #fff; }
</style></head>
<body>
  <main><h1>30 كارت</h1><div class="grid" id="g"></div></main>
  <script>
    g.innerHTML = Array(30).fill('<div class="card"><div>كارت</div></div>').join("");
  $__lt/script>
</body></html>
~~~

~~~css border-b.css (نسخة الـ rotate: نفس الـ HTML)
.card { position: relative; overflow: hidden; block-size: 120px; border-radius: 12px; padding: 2px; }
.card::before {
  content: ""; position: absolute; inset: -60%; z-index: 0;
  background: conic-gradient(#1d4ed8, #f59e0b, #1d4ed8);
  animation: spin 3s linear infinite;
}
.card > div { position: relative; block-size: 100%; border-radius: 10px; background: #fff; }
@keyframes spin { to { transform: rotate(360deg); } }
~~~

في نسخة [[@property]] المتغير بيتغير، فالـ gradient لازم يترسم من الأول كل frame، على الـ main thread. في نسخة الـ rotate الـ gradient اترسم مرة واحدة في طبقة، والـ compositor بيلف الطبقة نفسها كل frame من غير ما يرسم حاجة.

جرّب بنفسك: DevTools › Rendering › Paint flashing: نسخة [[@property]] بتنوّر أخضر كل frame. والرقم من الـ trace تحت: عدد أحداث Paint قريب في النسختين، بس في نسخة الـ rotate كل حدث فاضي تقريبًا، فالوقت الكلي أقل بأكتر من 20 مرة.

القرار: كارت أو اتنين، [[@property]] أبسط وأقصر وقابل للتحريك مع متغيرات تانية. لستة طويلة، الـ rotate أرخص بكتير. [[overflow: hidden]] في النسخة التانية لازم عشان يقص المربع الكبير، و [[inset: -60%]] عشان الركن ميبانش فاضي وهو بيلف.

الغلطة الشائعة: تحكم بالعين على جهاز قوي وتقول «الاتنين ناعمين». الفرق بيظهر في وقت الـ Paint مش في شكل الحركة، وبيبان على موبايل ضعيف أو مع بطارية.

~~~text الناتج (Chrome 156، ٣٠ كارت، trace لمدة 3 ثواني)
النسخة      أحداث Paint   وقت Paint الكلي
@property   1804          492.6ms
rotate      2106          18.5ms
~~~` },
          ],
        },
        {
          cmd: "animation-timeline",
          ref: [
            { t: "MDN: Scroll-driven animations", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations" },
            { t: "MDN: animation-timeline", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline" },
            { t: "MDN: animation-range", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-range" },
            { t: "MDN: scroll()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/scroll" },
            { t: "MDN: view()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline/view" },
          ],
          title: "حركة ماشية مع الـ scroll: شريط القراية وكروت بتظهر، من غير JavaScript",
          desc: R`الحركة العادية ماشية بالوقت: 500ms وتخلص. [[animation-timeline]] بيربطها بالـ scroll بدل الوقت: [[scroll()]] = الصفحة (أو أي حاوية) نزلت قد إيه من 0% لـ 100%، و [[view()]] = العنصر ده فين في الشاشة: لسه داخل، ولا في النص، ولا خارج. فشريط «قريت قد إيه» فوق المقال، وكروت بتظهر وانت نازل، و parallax، كلهم CSS بس.

نفس [[@keyframes]] اللي تعرفها. الفرق: [[animation: grow linear both]] من غير مدة، وبعدها [[animation-timeline: scroll()]]. و [[animation-range: entry 0% cover 30%]] بيحدد الحركة تبدأ وتخلص إمتى: تبدأ أول ما العنصر يلمس تحت الشاشة، وتخلص لما يبقى عدّى 30% من رحلته فيها.

الترتيب مهم: الـ shorthand [[animation]] بيرجّع [[animation-timeline]] لـ [[auto]] (الوقت)، فلو كتبت الـ timeline الأول وبعده [[animation]]، الحركة بترجع وقت مدته صفر وبتقفز لآخرها.

بيشتغل في Chrome و Edge من 115، و Safari من 26، و Firefox لسه ورا flag (حسب MDN و caniuse وقت الكتابة)، يعني مش Baseline. فكل حاجة لازم تبقى سليمة من غيره: [[@supports]] للي ممكن يبوظ، والباقي بيبان في شكله النهائي. اتجرّب في Chrome 156.`,
          example: R`@keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@supports (animation-timeline: scroll()) {
  .read-progress {
    position: fixed;
    inset-block-start: 0;
    inset-inline: 0;
    block-size: 4px;
    background: var(--brand);
    transform-origin: 0 50%;
    animation: grow linear both;
    animation-timeline: scroll(root block);
  }
  .read-progress:dir(rtl) { transform-origin: 100% 50%; }
}
@keyframes reveal { from { opacity: 0; translate: 0 2rem; } to { opacity: 1; translate: 0 0; } }
.card {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 30%;
}
@media (prefers-reduced-motion: reduce) {
  .card { animation: none; }
}`,
          try: R`اعمل صفحة طويلة فيها [[<div class="read-progress"></div>]] فوق، وكروت تحت بعض بـ [[.card]]. انزل ببطء وشوف الشريط والكروت. وبعدين بدّل ترتيب السطرين [[animation]] و [[animation-timeline]] جوه [[.read-progress]] واعمل refresh.`,
          flag: "script",
          deep: {
            why: R`شريط القراية، والعناصر اللي بتظهر مع الـ scroll، و parallax: في المشاريع الحقيقية كلهم كانوا JavaScript (scroll listener أو IntersectionObserver أو GSAP ScrollTrigger)، وده كود زيادة، وكل frame الـ main thread لازم يحسب، وأي شغل تاني على الـ main thread بيخلّي الحركة تتقطّع. ودلوقتي سطرين CSS، والمتصفح بيشغّل حركات [[transform]] و [[opacity]] دي في الـ compositor بعيد عن الـ main thread (حسب وثائق Chrome).`,
            how: R`أي animation ليها timeline: الافتراضي [[auto]] = وقت الصفحة (DocumentTimeline). [[scroll()]] بيعمل ScrollTimeline: 0% لما الحاوية فوق خالص و 100% لما توصل لآخرها. قسناها على صفحة الـ scroll بتاعها 2000px: عند 0 [[scaleX(0)]]، وعند 500 [[0.25]]، وعند 1000 [[0.5]]، وعند 2000 [[1]]، و [[effect.getComputedTiming().duration]] بقت [[100%]] مش وقت.

[[scroll(root block)]]: [[root]] = الصفحة نفسها (الـ viewport)، و [[block]] = الاتجاه الرأسي. والافتراضي [[nearest]] = أقرب أب بيعمل scroll، و [[inline]] للأفقي (carousel). و [[view()]] بيعمل ViewTimeline: تقدّم العنصر وهو بيعدّي في الـ scrollport. ورحلته اسمها ranges: [[entry]] (داخل من تحت)، و [[contain]] (جوه كله)، و [[exit]] (خارج من فوق)، و [[cover]] (من أول ما يلمس لحد ما يخرج خالص).

لو المتصفح مش فاهم [[animation-timeline]] بيتجاهل السطر، فالحركة بقت وقت ومدتها صفر و [[both]]: العنصر بيقفز للـ [[to]] على طول. للكروت ده كويس (ظاهرة)، لكن للشريط ده معناه شريط مليان على طول، وعشان كده هو جوه [[@supports]].`,
            when: R`أي حاجة حركتها المفروض «ماشية مع إيد المستخدم» على الـ scroll: شريط قراية، و reveal، و parallax خفيف، وهيدر بيصغر، وصورة بتكبر وهي داخلة، وتقدّم carousel أفقي. ومش لحاجة لازم تحصل مرة واحدة وتفضل (عدّاد بيعد لما يظهر): دي IntersectionObserver، لأن الـ scroll-driven بترجع لو رجعت لفوق.`,
            mistakes: R`تكتب [[animation-timeline]] قبل [[animation]] فالـ shorthand يمسحه (قسناها: الشريط بقى [[scaleX(1)]] من أول الصفحة، والـ timeline بقى DocumentTimeline ومدته 0). تحط مدة زي [[1s]] في الـ animation وتستغرب إنها مش فارقة (في الـ scroll timeline المدة ملهاش معنى، بس في المتصفح اللي مش بيدعم بتشتغل كحركة وقت عادية). تنسى [[@supports]] للحاجات اللي شكلها النهائي غلط. وتعمل [[overflow: hidden]] على أب في النص فـ [[scroll()]] بيلاقيه هو الـ scroller الأقرب بدل الصفحة.`
          },
          teach: R`## الحركة ماشية بالـ scroll مش بالوقت

المثال حاجتين: شريط فوق الصفحة بيتملي وانت بتقرا، وكروت بتظهر وهي داخلة الشاشة. حطيناهم في صفحة عربي ([[dir="rtl"]]) طولها بيدّي 2000px scroll، و viewport ‏800×600، وكارت ارتفاعه 200px بيبدأ عند 1200px من فوق، وعملنا scroll من Playwright لأماكن معينة وقرينا الـ computed style في Chrome 156.

---

## ١. [[@keyframes grow]]

من [[scaleX(0)]] (عرضه صفر) لـ [[scaleX(1)]] (عرضه كامل). [[transform]] عشان مفيش layout ولا paint، الـ compositor بيمطّه بس.

## ٢. [[@supports (animation-timeline: scroll())]]

القواعد اللي جوه بتتطبق بس لو المتصفح فاهم [[animation-timeline]]. ليه؟ لأن في المتصفح اللي مش فاهم، الحركة بتبقى وقت مدته صفر، فالشريط بيبان مليان على طول من أول الصفحة. جوه [[@supports]]، المتصفح اللي مش فاهم مش بيشوف الشريط أصلًا (div فاضي ملوش ارتفاع).

## ٣. الشريط

- [[position: fixed]] و [[inset-block-start: 0]] و [[inset-inline: 0]]: لازق فوق، من الحافة للحافة، بالـ logical.
- [[block-size: 4px]] و [[background: var(--brand)]]: خط رفيع بلون البراند.
- [[transform-origin: 0 50%]]: بيكبر من الشمال، و [[.read-progress:dir(rtl) { transform-origin: 100% 50%; }]] بيخليه يكبر من اليمين في العربي. ([[transform]] مش logical، فلازم تقلبه بإيدك.)
- [[animation: grow linear both]]: من غير مدة. [[linear]] عشان الشريط يمشي بنفس سرعة الـ scroll، و [[both]] عشان يفضل على آخر قيمة.
- [[animation-timeline: scroll(root block)]]: الوقت بقى الـ scroll الرأسي للصفحة.

~~~text اتقاس في Chrome 156 (الـ scroll من 0 لـ 2000)
scrollY=0     transform = matrix(0, 0, 0, 1, 0, 0)
scrollY=500   transform = matrix(0.25, 0, 0, 1, 0, 0)
scrollY=1000  transform = matrix(0.5, 0, 0, 1, 0, 0)
scrollY=2000  transform = matrix(1, 0, 0, 1, 0, 0)
timeline = ScrollTimeline، و duration = 100%
~~~

أول رقم في [[matrix]] هو الـ scaleX: ربع الـ scroll = ربع الشريط. ومكانه بعد 25% من الـ scroll:

~~~text اتقاس في Chrome 156، عرض الشاشة 800
dir=rtl:  الشريط من 600 لـ 800   (من اليمين)
dir=ltr:  الشريط من 0 لـ 200     (من الشمال)
~~~

### الفخ: الترتيب

كتبنا [[animation-timeline: scroll(root block);]] الأول وبعده [[animation: grow linear both;]]:

~~~text اتقاس في Chrome 156
scrollY=0     transform = matrix(1, 0, 0, 1, 0, 0)
scrollY=1000  transform = matrix(1, 0, 0, 1, 0, 0)
timeline = DocumentTimeline، و duration = 0
~~~

الشريط مليان من أول الصفحة. الـ shorthand [[animation]] بيصفّر كل الخصائص اللي تحته ومنها [[animation-timeline]]، فرجعت حركة وقت مدتها صفر. القاعدة: [[animation-timeline]] دايمًا بعد [[animation]].

## ٤. الكروت: [[view()]] و [[animation-range]]

- [[@keyframes reveal]]: من شفاف وتحت بـ 2rem (32px) لظاهر وفي مكانه. [[translate]] خاصية لوحدها غير [[transform]] (individual transform).
- [[animation-timeline: view()]]: التقدّم = مكان الكارت في الشاشة.
- [[animation-range: entry 0% cover 30%]]: تبدأ لما أول الكارت يلمس تحت الشاشة، وتخلص لما الكارت يعدّي 30% من رحلة [[cover]] (من أول ما يلمس لحد ما يخرج من فوق).

الحساب: الكارت عند 1200px والشاشة 600، فبيلمس تحت الشاشة عند scrollY = 600. ورحلة cover طولها 600 + 200 = 800px، و 30% منها 240، فالحركة بتخلص عند 840.

~~~text اتقاس في Chrome 156 (opacity / translate)
scrollY=500   0.00 / 0px 32px      لسه برا الشاشة
scrollY=600   0.00 / 0px 32px      لمس تحت الشاشة: البداية
scrollY=650   0.21 / 0px 25.33px   50 من 240 = 21%
scrollY=700   0.42 / 0px 18.67px
scrollY=800   0.83 / 0px 5.33px
scrollY=840   1.00 / 0px           الآخر
scrollY=1000  1.00 / 0px           both: فاضل ظاهر
~~~

ولو رجعت لفوق، الكارت بيختفي تاني: الحركة ماشية مع الـ scroll في الاتجاهين. ده الفرق عن IntersectionObserver اللي بيظهر مرة وخلاص.

### من غير دعم

شيلنا [[animation-timeline]] من كارت (زي ما متصفح مش فاهمه هيعمل): [[opacity]] طلعت [[1]] على طول. الكارت ظاهر في شكله النهائي، فمحتاجش [[@supports]].

## ٥. reduced motion

[[.card { animation: none; }]]: الكروت ظاهرة من غير حركة. قسناها مع reduce: [[opacity]] عند scrollY=500 = [[1]]. والشريط سبناه شغال: قسناه [[matrix(0.25, ...)]] مع reduce. هو مش حركة لوحده، بيتحرك بإيد المستخدم نفسه بالظبط، فمش بيعمل دوخة زي الـ parallax. لو موقعك فيه parallax حطه جنب [[.card]] في الـ media.

## الخلاصة

| الحتة | شغلتها |
|---|---|
| [[scroll(root block)]] | التقدّم = scroll الصفحة الرأسي |
| [[view()]] | التقدّم = مكان العنصر في الشاشة |
| [[animation-range]] | إمتى تبدأ وتخلص ([[entry]] و [[contain]] و [[exit]] و [[cover]]) |
| [[animation-timeline]] بعد [[animation]] | وإلا الـ shorthand يمسحه |
| [[@supports]] | للحاجات اللي شكلها النهائي غلط (الشريط) |
| [[:dir(rtl)]] | [[transform-origin]] مش logical |
| الدعم | Chrome و Edge 115، و Safari 26، و Firefox ورا flag (MDN) |`,
          lines: [
            R`حركة من عرض صفر لعرض كامل بـ [[scaleX]]، والـ compositor هو اللي بيمطّها.`,
            R`اللي جوه بيتطبق بس في متصفح فاهم [[animation-timeline]]، عشان الشريط ميبانش مليان غلط.`,
            R`شريط القراية اللي فوق الصفحة.`,
            R`ثابت في الشاشة مهما عملت scroll.`,
            R`لازق في أول الصفحة من فوق، بالـ logical.`,
            R`من الحافة للحافة في اتجاه السطر.`,
            R`خط رفيع ارتفاعه 4px بس، وبالـ logical عشان يمشي مع أي اتجاه كتابة.`,
            R`لونه لون البراند من التوكنز.`,
            R`بيكبر من الشمال في الإنجليزي.`,
            R`الحركة من غير مدة: [[linear]] عشان يمشي بسرعة الـ scroll، و [[both]] عشان يفضل على آخر قيمة.`,
            R`الوقت بقى scroll الصفحة الرأسي؛ ولازم ييجي بعد [[animation]] وإلا يتمسح.`,
            R`قفلة الشريط.`,
            R`في العربي بيكبر من اليمين، لأن [[transform-origin]] مش بيتقلب لوحده.`,
            R`قفلة الـ [[@supports]].`,
            R`الكارت بيبدأ شفاف ونازل 2rem وبيوصل ظاهر وفي مكانه.`,
            R`الكروت اللي هتظهر مع الـ scroll.`,
            R`نفس الحركة من غير مدة؛ في متصفح من غير دعم بتقفز لآخرها فالكارت يبان عادي.`,
            R`التقدّم = مكان الكارت في الشاشة، مش scroll الصفحة كلها.`,
            R`تبدأ أول ما الكارت يلمس تحت الشاشة، وتخلص بعد 30% من رحلته فيها.`,
            R`قفلة الكارت.`,
            R`لو المستخدم طالب حركة أقل من إعدادات النظام...`,
            R`...الكروت تبان على طول من غير حركة، والشريط فاضل لأنه بيتحرك بإيد المستخدم.`,
            R`قفلة الـ media.`
          ],
          sol: R`وانت نازل الشريط بيتملي بنفس النسبة اللي نزلتها: في نص الصفحة نصه مليان، وفي آخرها مليان كله، وفي العربي بيتملي من اليمين. والكروت كل واحد بيبدأ يظهر ويطلع أول ما يدخل من تحت، وبيكمّل لما يعدّي حوالي تلت الشاشة. ولو رجعت لفوق الكروت بتختفي تاني وتنزل.

لما بدّلت الترتيب ([[animation-timeline]] الأول): الشريط بقى مليان من أول الصفحة ومبيتحركش. الـ shorthand [[animation]] رجّع الـ timeline للوقت، والمدة صفر، فالحركة قفزت لآخرها.

لو مفيش أي حاجة بتتحرك: افتح الصفحة في Chrome أو Edge 115+ أو Safari 26+، و [[CSS.supports("animation-timeline: view()")]] في الكونسول لازم يرجّع [[true]]. ولو الشريط ثابت والكروت شغالة، غالبًا الصفحة مش هي اللي بتعمل scroll: فيه أب عليه [[overflow: auto]] و [[height: 100vh]]، فاستخدم [[scroll(nearest)]] أو انقل الـ scroll للصفحة.`,
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** كارت ارتفاعه 300px بيبدأ عند 1500px من أول الصفحة، والشاشة ارتفاعها 700. بـ [[animation-range: entry 0% cover 50%]]، الحركة بتبدأ عند scrollY كام وبتخلص عند كام؟ احسب، وبعدين قيس بـ [[getComputedStyle(card).opacity]] عند الرقمين.`, done: R`البداية 800 (‏1500 − 700)، ورحلة cover ‏700 + 300 = 1000 ونصها 500، فالآخر عند 1300. والقياس: [[opacity]] صفر عند 800 وواحد عند 1300.`,
              sol: R`~~~live 600 720 range.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>animation-range</title>
<style>
  body { margin: 0; }
  @keyframes show { from { opacity: 0; } to { opacity: 1; } }
  .card {
    position: absolute; inset-block-start: 1500px; inset-inline: 0; block-size: 300px;
    background: #bfdbfe;
    animation: show linear both;
    animation-timeline: view();
    animation-range: entry 0% cover 50%;
  }
  .end { position: absolute; inset-block-start: 4000px; block-size: 1px; inline-size: 1px; }
</style></head>
<body>
  <main><h1>كارت</h1><div class="card" id="card">كارت</div><div class="end"></div></main>
</body></html>
~~~

الرحلة بتتحسب من مكان الكارت والشاشة:

- [[entry 0%]]: أول لحظة طرف الكارت العلوي يلمس أسفل الشاشة. الشاشة 700، والكارت عند 1500، فـ scrollY = ‏1500 − 700 = **800**.
- [[cover]]: من أول ما يدخل لحد ما يخرج خالص، يعني ارتفاع الشاشة + ارتفاع الكارت = ‏700 + 300 = 1000px.
- [[cover 50%]]: نص الرحلة، 500px بعد البداية: ‏800 + 500 = **1300**.

المهم إن كل [[%]] في الـ range من رحلته هو، مش من حجم الكارت.

الغلطة الشائعة: تفتكر [[entry 100%]] زي [[cover 50%]]. [[entry 100%]] معناها آخر الكارت دخل (800 + 300 = 1100)، و [[cover 50%]] معناها الكارت في نص الشاشة تقريبًا.

~~~text الناتج (Chrome 156، شاشة ارتفاعها 700)
scrollY = 800   opacity = 0.000
scrollY = 1050  opacity = 0.500
scrollY = 1300  opacity = 1.000
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[.hero-img { animation-timeline: view(); animation: zoom 1s ease-out both; }]] والصورة واقفة على آخر الحركة من غير ما تتحرك مع الـ scroll.`, done: R`بدّلت الترتيب فبقى [[animation]] الأول، والصورة بقت بتكبر مع الـ scroll، و [[img.getAnimations()[0].timeline]] بقى ViewTimeline مش DocumentTimeline. وعرفت إن الـ [[1s]] ملهاش لازمة هنا غير في المتصفح اللي مش بيدعم.`,
              sol: R`~~~css hero.css (بعد التصليح)
.hero-img {
  animation: zoom 1s ease-out both;  /* الـ shorthand الأول */
  animation-timeline: view();        /* وبعده الـ timeline */
}
@keyframes zoom { from { scale: 1; } to { scale: 1.3; } }
~~~

~~~live 580 580 صفحة التجربة
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>hero</title>
<style>
  body { margin: 0; }
  .sp { block-size: 100vh; }
  .hero-img { display: block; inline-size: 300px; block-size: 200px; background: #93c5fd; }
  .hero-img { animation: zoom 1s ease-out both; animation-timeline: view(); }
  @keyframes zoom { from { scale: 1; } to { scale: 1.3; } }
</style></head>
<body>
  <main><h1>هيرو</h1><div class="sp"></div>
    <div class="hero-img" id="i" role="img" aria-label="صورة"></div>
    <div class="sp"></div><div class="sp"></div></main>
</body></html>
~~~

[[animation]] عبارة عن shorthand، وأي shorthand بيرجّع كل الخواص اللي تحته لقيمتها الافتراضية، و [[animation-timeline]] منهم (قيمته [[auto]]، يعني الوقت العادي). فلما كتبت [[animation-timeline: view()]] الأول، سطر [[animation]] اللي بعده مسحها، والحركة اشتغلت ثانية عادية ووقفت على آخرها.

بعد ما بدّلت الترتيب، الـ timeline هو اللي بيكسب. و [[1s]] ملهاش معنى هنا: الحركة مربوطة بالـ scroll مش بالوقت، بس خلّيها موجودة عشان أي متصفح مش بيدعم [[animation-timeline]] يعرض حركة عادية بدل ما يتجاهل الكل.

الغلطة الشائعة: تتحقق بعينك والصفحة واقفة. الـ [[timeline]] بيقولك الحقيقة: [[img.getAnimations()[0].timeline.constructor.name]].

~~~text الناتج (Chrome 156)
الترتيب الغلط:  timeline = DocumentTimeline، و scale عند scrollY 0 و 900 = 1.300 و 1.300
الترتيب الصح:   timeline = ViewTimeline، و scale عند scrollY 0 و 900 = 1.000 و 1.285
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** carousel أفقي بـ [[scroll-snap]] وتحته شريط تقدّم مربوط بالـ scroll الأفقي بتاعه: الـ carousel عليه [[scroll-timeline: --gallery inline]]، والأب المشترك عليه [[timeline-scope: --gallery]] عشان الشريط (أخوه مش ابنه) يقدر يستخدم [[animation-timeline: --gallery]].`, done: R`الشريط بيتملي وانت بتسحب الـ carousel بالماوس أو اللمس أو الأسهم، ومبيتأثرش بـ scroll الصفحة، وفي العربي بيتملي من اليمين، ومن غير [[timeline-scope]] الشريط مبيتحركش (جرّبت وشفت).`,
              sol: R`~~~live 490 490 gallery.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>شريط تقدم</title>
<style>
  body { font-family: system-ui, sans-serif; margin: 1rem; }
  .gallery { timeline-scope: --gallery; max-inline-size: 30rem; }
  .track {
    display: flex; gap: 1rem; overflow-x: auto; padding-block-end: .5rem;
    scroll-snap-type: x mandatory;
    scroll-timeline: --gallery inline;
  }
  .track > * { flex: 0 0 80%; block-size: 160px; scroll-snap-align: start;
    background: #bfdbfe; display: grid; place-items: center; border-radius: 10px; }
  .bar { block-size: 6px; background: #e5e7eb; margin-block-start: .5rem; }
  .bar i {
    display: block; block-size: 100%; background: #1d4ed8;
    transform-origin: inline-start;
    animation: fill linear both;
    animation-timeline: --gallery;
  }
  .bar i:dir(rtl) { transform-origin: right; }
  @keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
</style></head>
<body>
  <main><h1>الصور</h1>
    <section class="gallery" aria-label="معرض">
      <div class="track" id="t" tabindex="0" role="group" aria-label="الشرايح">
        <article>١</article><article>٢</article><article>٣</article><article>٤</article>
      </div>
      <div class="bar"><i id="b"></i></div>
    </section>
    <div style="block-size: 200vh"></div>
  </main>
</body></html>
~~~

الشريط أخو الـ carousel مش ابنه، و [[scroll-timeline]] بيتشاف من الأولاد بس. [[timeline-scope: --gallery]] على الأب المشترك بيرفع الاسم لفوق، فأي حد جوه الأب يقدر يستخدمه. والترتيب:

1. [[.track]] بيعرّف الـ timeline بالاسم على المحور الأفقي ([[inline]]).
2. [[.gallery]] بيوسّع مدى الاسم.
3. [[.bar i]] بيربط حركته بيه بـ [[animation-timeline: --gallery]].

[[transform-origin: right]] في العربي عشان الشريط يتملي من اليمين، لأن [[transform-origin]] مبيقبلش قيم logical. و [[tabindex="0"]] عشان الأسهم تحرّك الـ carousel من الكيبورد.

الغلطة الشائعة: تكتب [[--gallery]] على الـ carousel والشريط وتتوقع إنهم يتقابلوا. من غير [[timeline-scope]] الاسم مش بيتلاقي ومفيش error: الحركة بتبقى من غير timeline فالـ keyframes مبتتطبقش خالص، والشريط بيفضل مليان 100% مهما عملت scroll. يعني لو شفت شريط مليان وثابت، دوّر على الاسم.

~~~text الناتج (Chrome 156، scale الشريط)
scrollLeft = 0            scale = 0.000
نص الـ carousel           scale = 0.500
آخر الـ carousel          scale = 1.000
scroll الصفحة 500px       scale لسه = 1.000
من غير timeline-scope: أول الـ carousel scale = 1.000، وآخره scale = 1.000 (مبيتحركش)
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** شريط القراية مرتين: مرة بـ [[animation-timeline]]، ومرة بـ JavaScript ([[scroll]] listener بيحسب النسبة ويكتبها في [[--p]] جوه [[requestAnimationFrame]]). شغّل Performance مع CPU 4x slowdown وانت بتعمل scroll، وفي الكونسول شغّل loop تقيل ثانيتين في النص.`, done: R`جدول: عدد سطور كل نسخة، ووقت الـ Scripting في كل frame، وإيه اللي حصل وقت الـ loop التقيل (نسخة JavaScript الشريط وقف لحد ما الـ loop خلص، ونسخة CSS كملت أو اتأثرت أقل، اكتب اللي شفته فعلًا عندك).`,
              sol: R`~~~live 600 620 progress-css.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>شريط القراية</title>
<style>
  body { margin: 0; }
  article { block-size: 500vh; padding: 1rem; }
  .bar {
    position: fixed; inset: 0 0 auto; block-size: 6px; background: #1d4ed8;
    transform-origin: right;
    animation: grow linear both;
    animation-timeline: scroll(root block);
  }
  @keyframes grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
</style></head>
<body>
  <div class="bar" id="b"></div>
  <main><h1>مقال</h1><article>نص طويل</article></main>
</body></html>
~~~

~~~js نسخة JavaScript (بدل الـ animation، و .bar عليه transform: scaleX(var(--p, 0)))
let queued = false;
addEventListener("scroll", () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    b.style.setProperty("--p", scrollY / max);
    queued = false;
  });
}, { passive: true });
~~~

نسخة CSS ٣ سطور وبتشتغل على الـ compositor: الـ scroll نفسه بيتعمل هناك، والحركة مربوطة بيه من غير ما الـ main thread يتدخل. نسخة JavaScript محتاجة listener و [[requestAnimationFrame]] وحساب، وكل ده على الـ main thread، فأي شغل تقيل بيوقّف الشريط.

[[{ passive: true }]] بيقول للمتصفح إنك مش هتعمل [[preventDefault]]، فالـ scroll ميستناش الكود. و [[queued]] بيمنع إنك تكتب أكتر من مرة في الـ frame الواحد.

الغلطة الشائعة: تحكم من رقم واحد. جزء Scripting اتقاس بالـ trace تحت. أما جزء الـ loop التقيل فشوفه بعينك: افتح الصفحة في Chrome عادي، وفي الكونسول شغّل [[setTimeout(() => { const t = performance.now(); while (performance.now() - t < 2000); }, 3000)]]، وأثناء الثلاث ثواني اعمل scroll بالعجلة. مقدرناش نقيسه أوتوماتيك: أي screenshot من أدوات الأتمتة بيستنى الـ main thread (استنى 2.2 ثانية)، فبيطلع نفس الرقم للنسختين، ده قيد في الأداة مش نتيجة.

~~~text الناتج (Chrome 156، CPU × 4، trace أثناء 40 خطوة scroll)
النسخة       سطور المنطق   وقت Scripting الكلي
CSS          3             0.0ms
JavaScript   9             16.9ms
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** parallax لهيرو بـ ٣ طبقات (سما، وجبال، وأرض) كل طبقة بتتحرك بـ [[translate]] بسرعة مختلفة مع [[view()]] على الهيرو نفسه و [[animation-range: exit]]، ومع reduce كلهم ثابتين، ومن غير دعم الهيرو شكله كامل وسليم.`, done: R`وانت نازل الطبقة البعيدة أبطأ من القريبة، ومفيش layout shift ولا فراغ بيبان على الأطراف، و reduce بيوقّفهم كلهم، و [[@supports not (animation-timeline: view())]] (أو تجربة في متصفح من غير دعم) الهيرو ثابت ومش ناقص حاجة.`,
              sol: R`~~~live 290 290 parallax.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>parallax</title>
<style>
  body { margin: 0; font-family: system-ui, sans-serif; }
  .hero { position: relative; block-size: 100vh; overflow: clip; background: #bae6fd; }
  .layer { position: absolute; inset-inline: 0; inset-block-end: -10vh; }
  .sky      { block-size: 120vh; background: linear-gradient(#7dd3fc, #e0f2fe); }
  .mountain { block-size: 70vh; background: #64748b; clip-path: polygon(0 100%, 30% 20%, 55% 70%, 80% 10%, 100% 100%); }
  .ground   { block-size: 35vh; background: #166534; }
  h1 { position: relative; text-align: center; padding-block-start: 20vh; margin: 0; }
  .after { block-size: 150vh; padding: 1rem; }

  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      .layer {
        animation: drift linear both;
        animation-timeline: --hero;
        animation-range: exit;
      }
      .hero { view-timeline-name: --hero; }
      .sky      { --d: 30vh; }
      .mountain { --d: 15vh; }
      .ground   { --d: 4vh; }
    }
  }
  @keyframes drift { to { translate: 0 var(--d); } }
</style></head>
<body>
  <main>
    <section class="hero">
      <div class="layer sky"></div><div class="layer mountain"></div><div class="layer ground"></div>
      <h1>رحلة للجبل</h1>
    </section>
    <section class="after"><h2>التفاصيل</h2><p>باقي الصفحة.</p></section>
  </main>
</body></html>
~~~

وانت نازل، الطبقة اللي بتتحرك **لتحت** أسرع هي اللي بتتحسب بعيدة، لأنها بتفضل قدامك وقت أطول: الصفحة طالعة لفوق، والطبقة نازلة عكسها، فسرعتها الظاهرة أقل. فالسما [[30vh]] (أبعد حاجة وأبطأ في الظاهر)، والأرض [[4vh]] (أقرب حاجة وماشية مع الصفحة تقريبًا).

- [[view-timeline-name: --hero]] هو [[view()]] بس باسم: نفس الـ view timeline على الهيرو، والاسم بيخلّي الطبقات اللي جواه تقراه، فالتلاتة بيتحركوا حسب مكان الهيرو نفسه، مش حسب مكان كل طبقة.
- [[animation-range: exit]] بيشغّل الحركة بس وهو خارج من الشاشة، فهو كامل وثابت أول ما تفتح.
- [[inset-block-end: -10vh]] بيطوّل الطبقات تحت، عشان لما تنزل ميبانش فراغ على الطرف.
- [[translate]] خاصية compositor فمفيش layout shift، و [[overflow: clip]] بيقص اللي طالع من غير ما يعمل scroll container.
- كل الحركة جوه [[@supports]] و [[prefers-reduced-motion: no-preference]]، فمن غير دعم أو مع reduce مفيش سطر واحد بيشتغل، والهيرو ثابت وكامل.

الغلطة الشائعة: [[animation-timeline: view()]] على كل طبقة: كل واحدة هتحسب رحلتها هي، فالطبقات الأطول تتحرك في وقت مختلف.

~~~text الناتج (Chrome 156، شاشة 800، ‏scrollY = 400)
translate في الوضع العادي: سما 0px 120px، جبال 0px 60px، أرض 0px 16px
نفس النقطة مع reduce: عدد الحركات 0
بعد إلغاء الدعم بـ CSS (@supports not): عدد الحركات 0، والـ h1 ظاهر true
layout shift أثناء الـ scroll: 0
scrollWidth − clientWidth: 0
axe: 0
~~~` },
          ],
        },
        {
          cmd: "meta و Open Graph",
          ref: [
            { t: "The Open Graph protocol", url: "https://ogp.me/" },
            { t: "Google Search: canonical URLs", url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls" },
            { t: "Google Search: robots meta tag", url: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag" },
            { t: "Google Search: localized versions (hreflang)", url: "https://developers.google.com/search/docs/specialty/international/localized-versions" },
            { t: "Next.js: generateMetadata", url: "https://nextjs.org/docs/app/api-reference/functions/generate-metadata" },
          ],
          title: "شكل صفحتك في جوجل وفي واتساب",
          practice: [
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** سكربت Node بياخد URL لصفحة من موقعك، ويجيب الـ HTML بـ [[fetch]]، ويطلّع title و description و canonical وكل [[og:*]]، ويطبع تحذير لو title أطول من 60 حرف أو description أطول من 160 أو [[og:image]] مش URL كامل.`, done: R`على صفحتك بيطبع جدول بالقيم والتحذيرات، وعلى صفحة من غير tags بيقول «ناقص» لكل واحد، و URL غلط بيطبع رسالة مفهومة.`,
              sol: R`~~~js meta-check.mjs
const url = process.argv[2];
if (!url) { console.error("اكتب الرابط: node meta-check.mjs http://..."); process.exit(1); }

let html;
try {
  const res = await fetch(url);
  if (!res.ok) throw new Error($__btHTTP $__{res.status}$__bt);
  html = await res.text();
} catch (e) {
  console.error($__btمقدرتش أجيب الصفحة: $__{e.message}$__bt);
  process.exit(1);
}

const attr = (tag, name) => tag.match(new RegExp($__bt$__{name}=["']([^"']*)["']$__bt, "i"))?.[1];
const tags = html.match(/<(meta|link)\b[^>]*>/gi) ?? [];
const metas = tags.map(t => ({ key: attr(t, "property") ?? attr(t, "name") ?? attr(t, "rel"), val: attr(t, "content") ?? attr(t, "href") }));
const get = k => metas.find(m => m.key === k)?.val;

const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
const row = { title, description: get("description"), canonical: get("canonical") };
for (const k of ["og:title", "og:description", "og:image", "og:url", "og:type"]) row[k] = get(k);

for (const [k, v] of Object.entries(row)) console.log(k.padEnd(14), v ?? "ناقص");

const warn = [];
if (title?.length > 60) warn.push($__bttitle طوله $__{title.length} (أطول من 60)$__bt);
if (row.description?.length > 160) warn.push($__btdescription طوله $__{row.description.length} (أطول من 160)$__bt);
if (row["og:image"] && !/^https?:\/\//.test(row["og:image"])) warn.push("og:image مش URL كامل");
warn.forEach(w => console.log("تحذير:", w));
~~~

[[fetch]] موجود في Node من غير مكتبات. الكود جوه [[try/catch]] عشان أي دومين غلط أو رد 404 يطبع جملة مفهومة بدل stack trace، و [[process.exit(1)]] عشان أي سكربت تاني يعرف إنه فشل.

[[attr]] بتطلّع قيمة attribute من نص الـ tag، بغض النظر عن ترتيب [[property]] و [[content]]. [[tags.map]] بيوحّد [[meta name]] و [[meta property]] و [[link rel]] في شكل واحد، فـ [[get("canonical")]] و [[get("og:image")]] بيشتغلوا بنفس الطريقة. و [[v ?? "ناقص"]] بيطبع الكلمة لو القيمة مش موجودة خالص.

الغلطة الشائعة: regex واحدة متوقعة [[property]] قبل [[content]]. مواقع كتير بتكتبهم بالعكس، فلازم تفصل الـ tag الأول وبعدين تطلّع كل attribute لوحده. ولو الصفحة بتتبني بـ JavaScript في المتصفح فالـ [[fetch]] مش هيشوف الـ tags، ولا فيسبوك هيشوفها.

~~~text الناتج (على صفحات تجربة بسيرفر محلي)
title          كورس كورس كورس كورس كورس كورس كورس كورس كورس كورس كورس كورس كورس كورس
description    كورس React من الصفر
canonical      https://shop.example/courses/react
og:title       كورس React
og:description ناقص
og:image       /og.png
og:url         ناقص
og:type        ناقص
تحذير: title طوله 69 (أطول من 60)
تحذير: og:image مش URL كامل
~~~

~~~text صفحة من غير tags
title          x
description    ناقص
canonical      ناقص
og:title       ناقص
og:description ناقص
og:image       ناقص
og:url         ناقص
og:type        ناقص
~~~

~~~text رابط غلط
مقدرتش أجيب الصفحة: HTTP 404
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** اللينك على واتساب طالع من غير صورة. الكود فيه [[<meta property="og:image" content="/og.png">]] والصورة PNG حجمها 3MB ومقاسها 4000×4000.`, done: R`الـ URL بقى كامل بـ https، والصورة 1200×630 وحجمها صغير، وأداة معاينة (Sharing Debugger أو opengraph.xyz) بتعرض الكارت بالصورة بعد «Scrape again».`,
              sol: R`~~~html الـ head بعد التصليح
<meta property="og:title" content="كورس React">
<meta property="og:description" content="من الصفر لأول مشروع حقيقي">
<meta property="og:image" content="https://shop.example/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="غلاف كورس React">
<meta property="og:url" content="https://shop.example/courses/react">
<meta property="og:type" content="website">
~~~

~~~js make-og.mjs (يحوّل الغلاف لـ 1200×630 بكروم)
import { chromium } from "playwright-core";
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent($__bt<body style="margin:0;display:grid;place-items:center;height:630px;
  background:#1d4ed8;color:#fff;font:700 72px system-ui" dir="rtl">كورس React</body>$__bt);
await p.screenshot({ path: "og.jpg", type: "jpeg", quality: 80 });
await b.close();
~~~

٣ مشاكل مع بعض، وأول واحدة هي اللي بتقتل الصورة:

1. [[/og.png]] مسار نسبي. الكراولر بتاع واتساب وفيسبوك بيقرا القيمة زي ما هي وعايزها URL كامل بـ [[https://]]، ومبيكمّلهاش من الدومين.
2. ‏3MB تقيلة: واتساب ممكن يتجاهل الصور الكبيرة (مفيش رقم رسمي ثابت، بس المتفق عليه أقل من 300KB–600KB).
3. ‏4000×4000 مربعة ومش النسبة المتوقعة. ‏1200×630 هو المقاس اللي Facebook بيوصي بيه ونسبته 1.91:1.

و [[og:image:width]] و [[height]] بيخلّوا المعاينة تترسم من أول مرة من غير ما الكراولر يحمّل الصورة الأول، و [[og:image:alt]] لقارئ الشاشة.

الغلطة الشائعة: تعدّل الصورة وتبعت اللينك تاني وتلاقيه لسه من غير صورة، فتفتكر إن التصليح مش شغال. الكراولرات بتعمل cache، فلازم «Scrape Again» في Sharing Debugger، أو جرّب برابط فيه [[?v=2]].

الـ Sharing Debugger محتاج صفحة منشورة على دومين حقيقي، فالخطوة دي من وثائق Meta ومتجربتش هنا. اللي اتجرّب هو توليد الصورة وقياسها.

~~~text الناتج (make-og.mjs، اتقرا من الملف)
المقاس: 1200×630
الحجم: 12.4KB (بدل 3MB)
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** JSON-LD لصفحة كورس في [[<script type="application/ld+json">]] من object في JavaScript، وقبل ما تحطه حوّل كل [[<]] لـ [[\u003c]]. جرّب وصف فيه [[</script><script>alert(1)</script>]].`, done: R`Rich Results Test بيقرا الـ Course من غير errors، ومع الوصف الخبيث الصفحة مبتتكسرش ومفيش alert، ومن غير التحويل الـ script بيتقفل بدري (جرّبتها وشفت المشكلة).`,
              sol: R`~~~live 120 120 course-ld.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>كورس React</title></head>
<body>
  <main><h1>كورس React</h1></main>
  <script type="module">
    const course = {
      "@context": "https://schema.org",
      "@type": "Course",
      name: "كورس React",
      // <\/ هنا عشان الملف نفسه HTML: لو كتبتها من غير \ الـ script ده نفسه هيتقفل
      description: "<\/script><script>alert(1)<\/script>",
      provider: { "@type": "Organization", name: "أكاديمية حبّة" },
    };
    // الخطوة المهمة: بعد JSON.stringify، كل < تبقى الـ ٦ حروف \u003c جوه الـ JSON
    const safe = JSON.stringify(course).replaceAll("<", "\\u003c");
    window.jsonLd = $__bt<script type="application/ld+json">$__{safe}<\/script>$__bt;
    console.log(window.jsonLd);
  $__lt/script>
</body></html>
~~~

المشكلة في السيرفر اللي بيكتب الـ JSON جوه الـ HTML: الـ HTML parser مبيعرفش JSON، وأول [[$__lt/script>]] يقابله بيقفل الـ tag، حتى لو جوه نص. فلو الوصف جاي من مستخدم، أي حد يقدر يكتب سكربت بتاعه في الصفحة (Stored XSS).

[[replaceAll("<", ...)]] بيبدّل [[<]] بـ escape مكتوب كـ [[\u003c]]: ده JSON صحيح، و [[JSON.parse]] بيرجّعه [[<]] لما يتقري، بس الـ HTML parser مش شايف [[<]] خالص فمفيش [[$__lt/script>]]. جوجل بيقرا القيمة السليمة، والصفحة مبتتكسرش.

**غلطتين وقعت فيهم في أول نسخة من الحل ده، والـ HTML validator مسك أولهم:**

- كتبت الوصف الخبيث في الكود زي ما هو: [[description: "$__lt/script>..."]]. بس الكود ده نفسه جوه [[<script>]] في ملف HTML، فالـ parser قفل الـ script عند أول [[$__lt/script>]] قبل ما JavaScript يشتغل خالص: الـ alert اشتغل، وباقي الكود ظهر كلام على الصفحة. نفس الثغرة اللي الدرس بيشرحها حصلت في ملف الحل. التصليح: [[<\/script>]] جوه نص JavaScript. الـ [[\/]] في JavaScript هي [[/]] عادي، فالنص هو هو، بس الـ parser مبقاش شايف [[$__lt/script>]].
- كتبت [[replaceAll("<", "<")]]. بس [[<]] جوه نص JavaScript هي نفسها [[<]]، فالسطر كان بيبدّل [[<]] بـ [[<]] ومبيعملش حاجة. اللي محتاجه في الناتج هو الـ ٦ حروف [[<]] مكتوبين، فلازم [[\\u003c]] (الـ [[\\]] بتطلع [[\]] واحدة).

اتأكد بنفسك: [[console.log(window.jsonLd)]] لازم تشوف فيه [[</script>]] مش [[$__lt/script>]].

الغلطة الشائعة: [[encodeURIComponent]] أو تحويل لـ [[&lt;]]. الاتنين بيغيّروا النص نفسه، فجوجل هيقرا [[&lt;]] حرفيًا لأن جوه [[script]] الـ HTML entities مبتتفكش.

Rich Results Test محتاج صفحة أو كود بيتلزق في موقع جوجل، فالخطوة دي من الوثائق ومتجربتش هنا.

~~~text الناتج (Chrome 157: course-ld.html، وبعدها الـ tag اللي طلع اتكتب في صفحة زي ما السيرفر بيعمل)
console.log(window.jsonLd):
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Course","name":"كورس React","description":"\u003c/script>\u003cscript>alert(1)\u003c/script>","provider":{"@type":"Organization","name":"أكاديمية حبّة"}}$__lt/script>

أول نسخة (الوصف من غير \/):  عدد الـ alert = 1، وباقي الكود ظهر كلام على الصفحة
من غير escape:  عدد الـ alert = 1، والـ JSON اتقص: JSON.parse فشل
بعد escape:     عدد الـ alert = 0، و JSON.parse نجح، والوصف رجع: $__lt/script><script>alert(1)$__lt/script>
~~~` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** صفحة [[/courses/react?utm_source=x]] فيها canonical لـ [[/courses/react]]، وصفحة تانية فيها [[<meta name="robots" content="noindex">]] و canonical لنفسها، ونسخة عربي فيها hreflang للإنجليزي والإنجليزي مفيهاش hreflang للعربي. إيه اللي هيحصل في جوجل لكل واحدة؟`, done: R`الأولى بتتحسب صفحة واحدة مع الأصل، والتانية مش هتظهر (noindex بيكسب ووجود الاتنين رسالة متلخبطة)، والتالتة hreflang ممكن يتجاهل لأنه لازم يبقى في الاتجاهين. واتأكدت من وثائق Google Search Central.`,
              sol: R`~~~text الإجابة
الصفحة ١  /courses/react?utm_source=x  عليها canonical لـ /courses/react
          جوجل بيجمّع الإشارات على الرابط النضيف، ويعتبرهم صفحة واحدة.
          (canonical «إشارة قوية» مش أمر، بس هنا كل حاجة متفقة.)

الصفحة ٢  noindex و canonical لنفسها
          مش هتظهر في النتايج: noindex بيكسب.
          الاتنين مع بعض رسالة متلخبطة: canonical بيقول «دي الأصل»، و noindex بيقول «متفهرسهاش».

الصفحة ٣  عربي عليها hreflang للإنجليزي، والإنجليزي مفيهاش رجوع
          جوجل ممكن يتجاهل الـ hreflang ده: لازم يكون في الاتجاهين.
~~~

القاعدة وراء التلاتة: الـ tags دي توجيهات مش أوامر، وجوجل بيثق فيها لما تتفق مع بعض:

- [[canonical]] بتقول «دي النسخة اللي تتحسب»، عشان رابط فيه [[utm_source]] ميتحسبش صفحة مكررة.
- [[noindex]] بتقول «متحطهاش في النتايج». ولو حاطط [[noindex]] في صفحة، متحطش canonical لصفحة تانية كمان: الجوجل بيحذر من الجمع بينهم.
- [[hreflang]] لازم تأكيد من الناحيتين: كل نسخة تشاور على التانية وعلى نفسها، عشان أي موقع مقدرش يدّعي إنه ترجمة لموقعك.

الغلطة الشائعة: تحط [[noindex]] في صفحة ممنوعة في [[robots.txt]]. جوجل مبيقدرش يقرا الصفحة أصلًا، فمش هيشوف الـ [[noindex]]، وممكن تفضل ظاهرة في النتايج بالرابط بس.

الإجابات دي من وثائق Google Search Central (Consolidate duplicate URLs، و Block search indexing with noindex، و Localized versions of your pages)، لأن سلوك فهرسة جوجل مبيتجرّبش على الجهاز.

~~~text الناتج
١: صفحة واحدة في الفهرس  ٢: مش ظاهرة  ٣: الـ hreflang ممكن يتجاهل
~~~` },
          ],
          desc: R`[[<title>]] و [[<meta name="description">]] هما اللي بيظهروا في نتيجة جوجل. و [[<link rel="canonical">]] بيقول مين النسخة الأصلية من الصفحة. و Open Graph ([[og:title]] و [[og:image]]...) هو شكل الكارت لما حد يبعت اللينك على واتساب أو فيسبوك أو لينكدإن.

ومع ده الـ HTML نفسه: [[h1]] واحد واضح، وعناوين بالترتيب، و [[alt]] للصور، ولينكات حقيقية ([[<a href>]]) عشان جوجل يمشي فيها.`,
          example: R`<title>كورس React من الصفر | myapp</title>
<meta name="description" content="اتعلم React بمشاريع حقيقية: hooks و state و Next.js. 40 درس بالعربي.">
<link rel="canonical" href="https://example.com/courses/react">
<link rel="alternate" hreflang="en" href="https://example.com/en/courses/react">
<meta property="og:title" content="كورس React من الصفر">
<meta property="og:description" content="40 درس بالعربي بمشاريع حقيقية.">
<meta property="og:image" content="https://example.com/og/react.png">
<meta property="og:url" content="https://example.com/courses/react">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">`,
          try: R`اعمل deploy لصفحة فيها الـ tags دي وابعت اللينك لنفسك على واتساب، أو جرّبها في أي أداة OG preview. وفي Next.js افتح View Source وشوف الـ tags اللي اتولدت من [[metadata]].`,
          flag: "script",
          deep: {
            why: "جوجل بيقرا الـ HTML، مش بيشوف التصميم. والعنوان والوصف هما إعلانك المجاني في نتايج البحث. ومواقع كتير أغلب زوارها جايين من لينكات بتتبعت في واتساب والجروبات: لينك من غير صورة وعنوان شكله spam ومحدش بيدوس عليه.",
            how: R`جوجل بيعمل crawl: بيجيب الـ HTML (وبيشغّل JavaScript بس متأخر وبموارد محدودة)، فأهم حاجة المحتوى والـ meta يبقوا في الـ HTML الجاي من السيرفر، ودي ميزة الـ SSR والـ SSG في Next. وبيفهم الصفحة من الـ title والعناوين والكلام واللينكات الداخلية. و [[<a href>]] هو الطريقة المضمونة إنه يلاقي صفحاتك، مش [[onClick={() => router.push(...)}]].

الـ canonical بيحل مشكلة المحتوى المكرر: نفس الصفحة على [[/products?sort=price]] و [[/products]]. و [[hreflang]] بيربط نسخ اللغات ببعض، فكل مستخدم يشوف لغته في النتايج.

Open Graph بروتوكول من فيسبوك بقى standard: أي تطبيق بيعمل preview للينك (واتساب، وتليجرام، وسلاك، ولينكدإن) بيجيب الصفحة ويقرا [[og:*]]. الصورة لازم URL كامل (https)، ومقاسها حوالي 1200×630، وحجمها صغير. والتطبيقات بتعمل cache، فلو غيّرت الصورة ممكن تستنى أو تعيد الـ scrape.

في Next.js App Router مش بتكتب الـ tags دي بإيدك: [[export const metadata]] فيه [[title]] و [[description]] و [[openGraph]] و [[alternates]] (للـ canonical والـ languages)، أو [[generateMetadata]] للصفحات الديناميكية، وملف [[opengraph-image.tsx]] بيولّد الصورة بالكود. التفاصيل في تاب Next.js.`,
            when: R`كل صفحة عامة: الرئيسية، والمنتجات، والمقالات. صفحات الداشبورد والحساب مش محتاجاها، وبتاخد [[noindex]].`,
            mistakes: R`نفس الـ title والـ description في كل الصفحات. [[og:image]] بمسار نسبي ([[/og.png]]) فمش بتظهر. محتوى مهم بيتحمّل بـ JavaScript بس بعد الـ render. و h1 للوجو في كل صفحة والعنوان الحقيقي h2. وفي مشروع حقيقي الموقع كان بلغتين والـ metadata بتتجاب من ملفات الترجمة لكل locale، ودا صح، بس كان ناقصه [[alternates.languages]] (الـ hreflang) و [[openGraph]]، فجوجل مش رابط النسختين واللينك على واتساب من غير صورة.`
          },
          teach: R`## 10 سطور في الـ head محدش بيشوفها في الصفحة

السطور دي مبتظهرش جوه الصفحة. قارئها جوجل وواتساب وفيسبوك وX: بيجيبوا الـ HTML ويطلّعوا منه العنوان والوصف والصورة. حطيناهم في صفحة وفتحناها في Chrome: [[document.title]] بقى «كورس React من الصفر | myapp» (وده اللي في التاب)، والمتصفح مطلبش أي حاجة غير الصفحة نفسها، لا الصورة ولا الـ canonical. يعني دول معلومات للي بيقرا الـ HTML، مش للمتصفح. أما شكل الكارت في واتساب وجوجل فمن الـ docs بتاعتهم (محتاج صفحة منشورة على الإنترنت).

---

## ١. البحث (جوجل)

### [[<title>كورس React من الصفر | myapp</title>]]

العنوان في تاب المتصفح، وهو العنوان الأزرق في نتيجة جوجل. الكلمة المهمة الأول واسم الموقع في الآخر، عشان لو اتقص يتقص اسم الموقع. طوله هنا 27 حرف (قسناه بـ [[document.title.length]])، وجوجل بيقص اللي أطول من حوالي 60 حرف (بالعرض فعليًا، مش بالعدد).

### [[<meta name="description" content="...">]]

- [[<meta>]]: tag معلومات، ملوش قفلة.
- [[name="description"]]: نوع المعلومة، و [[content]]: قيمتها.
- ده الكلام الرمادي تحت العنوان في جوجل (لو جوجل اختاره، ممكن ياخد جملة من الصفحة بدله). هنا 68 حرف، والمعتاد لحد حوالي 150.

### [[<link rel="canonical" href="https://example.com/courses/react">]]

[[canonical]] = «النسخة الأصلية». لو نفس الصفحة بتفتح من [[?utm_source=...]] أو [[?sort=...]]، جوجل يحسبهم كلهم الصفحة دي وميقسّمش الترتيب عليهم. والـ URL كامل بـ https.

### [[<link rel="alternate" hreflang="en" href="...">]]

- [[alternate]]: نسخة تانية من نفس الصفحة.
- [[hreflang="en"]]: لغتها إنجليزي. فجوجل يعرض النسخة الإنجليزي للي بيدوّر بالإنجليزي. وكل نسخة المفروض تشاور على التانية.

---

## ٢. المشاركة (Open Graph)

الـ tags اللي بتبدأ بـ [[og:]] بتتكتب بـ [[property]] مش [[name]] (ده اللي البروتوكول بيطلبه). قرأناهم من الصفحة:

~~~text اتقرا في Chrome
og:title=كورس React من الصفر
og:description=40 درس بالعربي بمشاريع حقيقية.
og:image=https://example.com/og/react.png
og:url=https://example.com/courses/react
og:type=website
~~~

| الـ tag | بيظهر فين في الكارت |
|---|---|
| [[og:title]] | العنوان التقيل (من غير اسم الموقع: الدومين بيظهر لوحده) |
| [[og:description]] | سطر تحت العنوان، أقصر من وصف جوجل |
| [[og:image]] | الصورة الكبيرة، حوالي 1200×630، و URL كامل |
| [[og:url]] | الرابط الأصلي، زي canonical |
| [[og:type]] | نوع المحتوى: [[website]] أو [[article]]... |

ليه [[og:image]] لازم URL كامل؟ لأن سيرفر واتساب هو اللي بيجيب الصورة، مش المتصفح بتاعك، ومسار زي [[/og/react.png]] ملوش معنى عنده.

## ٣. X (تويتر)

### [[<meta name="twitter:card" content="summary_large_image">]]

نوع الكارت في X: [[summary_large_image]] = صورة كبيرة بعرض البوست (البديل [[summary]] = صورة صغيرة على جنب). العنوان والوصف والصورة بياخدهم من [[og:*]] لو مفيش [[twitter:title]] وأخواتها (من الـ docs بتاعة X).

---

## الملخص

| السطر | للمين | اتقاس |
|---|---|---|
| [[<title>]] | التاب وجوجل | [[document.title]] = 27 حرف |
| [[description]] | جوجل | 68 حرف |
| [[canonical]] | جوجل | مش request |
| [[hreflang]] | جوجل | مش request |
| [[og:*]] | واتساب وفيسبوك ولينكدإن وتليجرام | 5 tags، والصورة مش بتتحمّل في المتصفح |
| [[twitter:card]] | X | |

## الخلاصة

- العنوان والوصف لكل صفحة مختلفين: ده إعلانك في جوجل.
- [[og:image]] URL كامل بـ https، حوالي 1200×630.
- الـ tags لازم تبقى في الـ HTML اللي جاي من السيرفر (SSR أو SSG)، لأن البوتات اللي بتعمل preview (واتساب وفيسبوك) بتقرا الـ HTML ومبتستناش JavaScript.
- في Next.js بتكتبها في [[metadata]] وهو بيطلّعها.`,
          lines: [
            "العنوان في التاب وفي جوجل: الكلمة المهمة الأول، وحوالي 60 حرف عشان ميتقصّش.",
            "الوصف تحت العنوان في جوجل: مش بيأثر على الترتيب مباشرة، بس بيأثر على الضغط. حوالي 150 حرف.",
            R`الـ URL الأصلي: لو الصفحة ليها أكتر من رابط ([[?utm=...]] مثلًا)، جوجل يحسبهم صفحة واحدة.`,
            "النسخة الإنجليزي من نفس الصفحة، لموقع بلغتين.",
            "عنوان الكارت في واتساب وفيسبوك.",
            R`وصف قصير تحت العنوان في الكارت، وممكن يبقى غير الـ description بتاع جوجل.`,
            "صورة الكارت: حوالي 1200×630، و URL كامل مش نسبي.",
            R`الرابط الأصلي للصفحة، فكل المشاركات تتحسب على رابط واحد مش على كل نسخة بـ utm.`,
            R`نوع المحتوى: [[website]] لأي صفحة عادية، و [[article]] لمقال (وساعتها فيه tags زي وقت النشر).`,
            "في X (تويتر): كارت بصورة كبيرة، والباقي بياخده من og لو مفيش tags خاصة بيه."
          ],
          sol: R`على واتساب: اللينك بيطلع تحته كارت فيه الصورة من [[og:image]] (كبيرة بعرض الرسالة)، والعنوان «كورس React من الصفر» من [[og:title]] (مش من الـ [[<title>]])، والوصف «40 درس بالعربي بمشاريع حقيقية»، واسم الدومين. أدوات الـ preview (زي opengraph.xyz أو Facebook Sharing Debugger) بتوريك نفس الكلام وبتقولك لو فيه tag ناقص.

في Next.js، [[View Source]] لصفحة عاملة [[export const metadata]] بـ [[title]] و [[description]] و [[openGraph]] و [[alternates.canonical]]: هتلاقي [[<title>]] و [[<meta name="description">]] و [[<meta property="og:title">]] وأخواتها و [[<link rel="canonical">]] متولدين في الـ HTML نفسه. (في Next 15.2 وأحدث، الصفحات الـ dynamic ممكن تبعت الـ metadata متأخرة في الـ stream للمتصفحات العادية، بس البوتات بتاخدها في الـ head، فمتقلقش لو لقيتها تحت.)

لو الصورة مظهرتش: [[og:image]] لازم تبقى URL كامل بـ https مش مسار زي [[/og.png]]، ومتاحة من غير login، ومش تقيلة. ولو عدّلت الـ tags والـ preview لسه قديم، واتساب وفيسبوك بيعملوا cache؛ جرّب اللينك بـ [[?v=2]] أو استخدم «Scrape Again» في Sharing Debugger.`
        }
      ]
    }
]);
