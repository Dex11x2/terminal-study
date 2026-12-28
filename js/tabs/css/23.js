// تكملة تاب css: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/css/01.js (شرح حقول الدرس في أوله)
MORE("css", [
    {
      t: "الثيم والعربي والخطوط والأيقونات",
      pre: [
        { to: "css/CSS variables", why: R`الثيم كله متغيرات` },
        { to: "css/lang و dir", why: R`الاتجاه اللي الـ logical properties بتمشي وراه` },
      ],
      l: 2,
      n: "dark mode من غير وميض، ومكونات بتتقلب لوحدها في العربي، وخط بيتحمّل صح، وأيقونات ليها اسم",
      projects: [
        { lvl: "صغير",
          dir: "theme-switch",
          t: R`زرار ثيم بتلات اختيارات`,
          site: 1,
          pic: "theme-switch",
          what: R`«يوميات الفنار»: مدونة حارس فنار. الصبح السما فاتحة والشمس طالعة، وبالليل الفنار بينوّر والقمر بيطلع: نفس الرسمة، والألوان اللي بتتغيّر. الصفحة والرسمة جاهزين، وكل لون فيهم متطلوب باسمه. وعليك:
• [[css/theme.css]]: قيم الأسماء دي للنهار ولليل، وشكل زرار فيه فاتح وغامق و«زي الجهاز». معمول من ٣ [[<input type="radio">]] متنسّقين (مش div)، و [[color-scheme]] بيتغيّر مع الألوان.
• سكربت صغير inline في الـ [[<head>]] بيحط الاختيار المحفوظ في [[data-theme]] على html قبل الرسم.
• [[js/theme.js]]: بيطبّق الاختيار الجديد ويحفظه في localStorage جوه [[try/catch]].
من درس dark mode.`,
          tree: R`theme-switch/ | فولدر المشروع
  index.html | الصفحة والرسمة. جاهزة، وهتزوّد فيها سكربت الـ head | الرسمة مكتوبة جوه الصفحة مش في ملف لوحدها: كده بس بتشوف متغيرات CSS
  css/ | الشكل
    theme.css | الألوان بأسمائها، وزرار الثيم. انت اللي بتعمله | لوحده، فاللي عايز يغيّر لون يفتح ملف واحد
    page.css | الأماكن والمقاسات. جاهز | مفيهوش ولا لون: بيطلبهم بالاسم
  js/ | الكود
    theme.js | الاختيار الجديد وحفظه. انت اللي بتعمله`,
          ready: R`الصفحة مستنية منك ملفين وسكربت. قبلهم هتبان سودا في أبيض، وده طبيعي: الأسماء لسه ملهاش قيم.

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>يوميات الفنار</title>
  <meta name="description" content="حارس فنار بيكتب عن البحر والريح والمراكب، يوم بيوم.">
  <!-- your inline script goes here, before the stylesheets -->
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/page.css">
  <script src="js/theme.js" defer></script>
</head>
<body>
  <header class="top">
    <!-- the picture takes its colours from css/theme.css: same drawing, day and night -->
    <svg class="scene" viewBox="0 0 1200 520" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <path class="sky" d="M0 0h1200v520H0z"/>
      <path class="sky-low" d="M0 250h1200v120H0z"/>
      <g class="stars"><path d="M70 60h4v4h-4zM180 30h3v3h-3zM330 90h4v4h-4zM420 40h3v3h-3zM560 70h4v4h-4zM640 150h3v3h-3zM760 50h3v3h-3zM850 180h4v4h-4zM930 40h3v3h-3zM1040 120h4v4h-4zM1130 60h3v3h-3zM30 170h3v3h-3zM480 190h3v3h-3zM1100 220h3v3h-3z"/></g>
      <g class="orb"><circle cx="560" cy="210" r="46"/><circle class="orb-cut" cx="582" cy="196" r="40"/></g>
      <path class="beam" d="M236 176L1200 60v230L236 192zM204 176L0 150v62l204-20z"/>
      <path class="sea" d="M0 366h1200v154H0z"/>
      <path class="wave" d="M0 392q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0M0 430q40-12 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0"/>
      <g class="boat"><path d="M842 372h96l-16 26h-66z"/><path class="sail" d="M888 366V290l42 70zM882 366v-58l-32 52z"/></g>
      <path class="rock" d="M0 520V436l58-34 52 10 34-34 118 4 46 32 66 14 60 92z"/>
      <path class="rock-lit" d="M144 378l118 4 46 32-90-8-60 14-48-8z"/>
      <path class="wall" d="M192 214h56l18 170h-92z"/>
      <path class="band" d="M188.6 246h62.800l4.100 38h-71zM181.200 316h77.600l4 38h-85.600z"/>
      <path class="dark-part" d="M212 384v-30a10 10 0 0 1 20 0v30zM216 292h9v14h-9zM182 206h76v8h-76zM196 164h48v-6h-48zM218 134h4v14h-4zM196 158q24-22 48 0z"/>
      <path class="lamp" d="M200 164h40v42h-40z"/>
      <path class="rail" d="M200 164v42M213 164v42M227 164v42M240 164v42M184 194h72M184 194v14M256 194v14"/>
    </svg>
    <div class="wrap">
      <fieldset class="seg">
        <legend>الثيم</legend>
        <label><input type="radio" name="theme" value="light"> فاتح</label>
        <label><input type="radio" name="theme" value="dark"> غامق</label>
        <label><input type="radio" name="theme" value="system"> زي الجهاز</label>
      </fieldset>
      <h1>يوميات الفنار</h1>
      <p class="lead">٢٦ سنة بولّع نفس اللمبة كل مغرب.</p>
    </div>
  </header>
  <main class="wrap">
    <h2>آخر ما اتكتب</h2>
    <ol class="log" reversed>
      <li>
        <p class="when"><b>الجمعة</b> ريح شمالي، موج عالي</p>
        <h3><a href="#friday">الليلة اللي النور فيها قطع</a></h3>
        <p>المولّد وقف الساعة تلاتة. شغّلت اللمبة بالبطارية ولفّيت العدسة بإيدي لحد الفجر.</p>
      </li>
      <li>
        <p class="when"><b>الأربع</b> ريح هادية، بحر حصيرة</p>
        <h3><a href="#wednesday">مركب صغيرة سألت على الطريق</a></h3>
        <p>اتنين صيادين تاهوا في الشبورة. عدّوا ومضات الفنار وعرفوا مكانهم.</p>
      </li>
      <li>
        <p class="when"><b>الاتنين</b> ريح غربي، مطر</p>
        <h3><a href="#monday">بننضّف العدسة إزاي</a></h3>
        <p>خل ومية وقماشة قطن، ومن فوق لتحت. الملح بيخلّي النور يوصل أقرب بكتير.</p>
      </li>
    </ol>
  </main>
  <footer class="wrap foot">لو شفت النور من البحر، لوّح.</footer>
</body>
</html>
~~~

~~~css css/page.css
/* ready, leave it as it is: the places and sizes. No colours here, only names from theme.css */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--fg); font: 1.0625rem/1.75 "Segoe UI", Tahoma, system-ui, sans-serif; }
.wrap { max-width: 70rem; margin-inline: auto; padding-inline: 1.5rem; }
h1, h2, h3, p { margin: 0; }
a { color: var(--link); text-underline-offset: 0.2em; }
a:focus-visible { outline: 3px solid var(--ring); outline-offset: 3px; }

.top { position: relative; isolation: isolate; min-height: 38rem; background: var(--sky); }
.scene { position: absolute; inset: auto 0 0; z-index: -1; width: 100%; height: 25rem; }
.top .wrap { padding-block: 1.25rem; }
.top h1 { margin-block-start: 2.5rem; font-size: clamp(2.6rem, 1.4rem + 5vw, 5.5rem); font-weight: 800; line-height: 1.1; }
.lead { max-width: 24ch; margin-block-start: 0.75rem; font-size: 1.25rem; }

.sky { fill: var(--sky); } .sky-low { fill: var(--sky-low); } .sea { fill: var(--sea); }
.wave { fill: none; stroke: var(--wave); stroke-width: 3; }
.rock { fill: var(--rock); } .rock-lit { fill: var(--rock-lit); }
.wall, .sail { fill: var(--wall); } .band { fill: var(--band); } .dark-part, .boat { fill: var(--part); } .lamp { fill: var(--lamp); }
.rail { fill: none; stroke: var(--part); stroke-width: 3; }
.orb { fill: var(--orb); }
/* --night is 0 or 1: the stars, the beam and the bite in the moon show at night only */
.stars, .orb-cut { fill: var(--orb); opacity: var(--night); }
.orb-cut { fill: var(--sky); }
.beam { fill: var(--lamp); opacity: calc(var(--night) * 0.28); }

main { padding-block: 2.5rem; }
h2 { font-size: 1.75rem; }
.log { display: grid; gap: 2rem; margin: 1.25rem 0 0; padding: 0; list-style: none; }
.log li { border-block-start: 3px solid var(--fg); padding-block-start: 0.75rem; }
.when { color: var(--muted); font-size: 0.95rem; }
.when b { color: var(--fg); }
.log h3 { margin-block: 0.25rem 0.5rem; font-size: 1.35rem; line-height: 1.4; }
.foot { padding-block: 1.25rem 2rem; border-block-start: 1px solid var(--line); color: var(--muted); }
/* wide enough: the picture fills the whole top, and the title sits in its sky */
@media (min-width: 52rem) {
  .top { min-height: 32rem; }
  .scene { height: 100%; }
  .log { grid-template-columns: repeat(3, 1fr); }
}
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[theme-switch.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[theme-switch]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd theme-switch
mkdir js
ni css/theme.css, js/theme.js
code .
~~~

~~~bash
cd theme-switch
mkdir js
touch css/theme.css js/theme.js
code .
~~~

**٣. اجمع الأسماء.** افتح [[css/page.css]] ودوّر على [[var(--]]. اكتب كل اسم في [[:root]] في [[css/theme.css]] بقيمة النهار. الرسمة هتتلوّن قدامك واحدة واحدة. و [[--night]] رقم مش لون: صفر بالنهار وواحد بالليل.

**٤. الليل.** نفس الأسماء بقيم تانية جوه [[@media (prefers-color-scheme: dark)]]. عشان تجرّب من غير ما تغيّر جهازك: DevTools، وبعدها [[Ctrl+Shift+P]]، واكتب [[dark]] واختار [[Emulate CSS prefers-color-scheme: dark]].

**٥. الزرار،** وبعده [[js/theme.js]]، والسكربت اللي في الـ [[<head>]] في الآخر: مش هتفهم لازمته غير لما تشوف الوميض من غيره.`,
          done: R`refresh على كل اختيار من التلاتة من غير ولا frame غلط (Performance › Screenshots)، و«زي الجهاز» بيتقلب لوحده لو غيّرت ثيم الجهاز والصفحة مفتوحة، والأسهم بتتنقل بين الاختيارات (ده شغل الـ radio ببلاش)، و axe صفر مشاكل.`,
          sol: R`~~~css css/theme.css
/* the names, with the day values. Everything on the page, the drawing too, asks for a colour by its name */
:root {
  color-scheme: light;
  --bg: #f3f6f2; --fg: #14303b; --muted: #48626b; --line: #b9cbc9; --link: #b3261e;
  --pill: #ffffff; --on: #14303b; --on-text: #ffffff; --ring: #14303b;
  --sky: #a9dbe6; --sky-low: #d8eef0; --sea: #1d7488; --wave: #6fb6c1; --rock: #54635f; --rock-lit: #82928b;
  --wall: #ffffff; --band: #d0342c; --part: #14303b; --lamp: #dcebe9; --orb: #ffd45c; --night: 0;
}
/* no choice saved: follow the device, live */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
    --bg: #0b1a22; --fg: #e6eee9; --muted: #a3b9bb; --line: #2b4550; --link: #ffc94d;
    --pill: #122833; --on: #ffc94d; --on-text: #0b1a22; --ring: #ffe7a8;
    --sky: #0d2230; --sky-low: #15394a; --sea: #082430; --wave: #1f5262; --rock: #1c2b31; --rock-lit: #2d4148;
    --wall: #a9b8b8; --band: #8c2a26; --part: #06121a; --lamp: #ffe08a; --orb: #f3ead0; --night: 1;
  }
}
/* the reader chose dark: it wins, whatever the device says */
:root[data-theme="dark"] {
  color-scheme: dark;
  --bg: #0b1a22; --fg: #e6eee9; --muted: #a3b9bb; --line: #2b4550; --link: #ffc94d;
  --pill: #122833; --on: #ffc94d; --on-text: #0b1a22; --ring: #ffe7a8;
  --sky: #0d2230; --sky-low: #15394a; --sea: #082430; --wave: #1f5262; --rock: #1c2b31; --rock-lit: #2d4148;
  --wall: #a9b8b8; --band: #8c2a26; --part: #06121a; --lamp: #ffe08a; --orb: #f3ead0; --night: 1;
}

/* the switch: three real radios. The eye sees the labels, the keyboard and the screen reader see the radios */
.seg { position: relative; display: inline-flex; margin: 0; padding: 0; border: 2px solid var(--on); background: var(--pill); }
.seg legend { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.seg label { position: relative; padding: 0.4rem 1rem; color: var(--fg); font-weight: 600; cursor: pointer; }
.seg input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.seg label:has(input:checked) { background: var(--on); color: var(--on-text); }
.seg label:has(input:focus-visible) { outline: 3px solid var(--ring); outline-offset: 4px; }
~~~

~~~js js/theme.js
// the radios: show the saved choice, then apply and save every new one
const root = document.documentElement;
const radios = document.querySelectorAll('input[name="theme"]');

let saved = "system";
try { saved = localStorage.getItem("theme") || "system"; } catch (e) {}
for (const r of radios) r.checked = r.value === saved;

function apply(value) {
  if (value === "system") delete root.dataset.theme;      // nothing on <html>: the device decides
  else root.dataset.theme = value;
  try { localStorage.setItem("theme", value); } catch (e) {}
}
for (const r of radios) r.addEventListener("change", () => apply(r.value));
~~~

ودي الصفحة بعد ما اتزوّد فيها السكربت، فوق في الـ [[<head>]]:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>يوميات الفنار</title>
  <meta name="description" content="حارس فنار بيكتب عن البحر والريح والمراكب، يوم بيوم.">
  <!-- inline and BEFORE the stylesheets: it runs before the first paint, so the wrong theme never shows -->
  <script>
    (function () {
      var t = null;
      try { t = localStorage.getItem("theme"); } catch (e) {}
      if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
    })();
  </script>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/page.css">
  <script src="js/theme.js" defer></script>
</head>
<body>
  <header class="top">
    <!-- the picture takes its colours from css/theme.css: same drawing, day and night -->
    <svg class="scene" viewBox="0 0 1200 520" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <path class="sky" d="M0 0h1200v520H0z"/>
      <path class="sky-low" d="M0 250h1200v120H0z"/>
      <g class="stars"><path d="M70 60h4v4h-4zM180 30h3v3h-3zM330 90h4v4h-4zM420 40h3v3h-3zM560 70h4v4h-4zM640 150h3v3h-3zM760 50h3v3h-3zM850 180h4v4h-4zM930 40h3v3h-3zM1040 120h4v4h-4zM1130 60h3v3h-3zM30 170h3v3h-3zM480 190h3v3h-3zM1100 220h3v3h-3z"/></g>
      <g class="orb"><circle cx="560" cy="210" r="46"/><circle class="orb-cut" cx="582" cy="196" r="40"/></g>
      <path class="beam" d="M236 176L1200 60v230L236 192zM204 176L0 150v62l204-20z"/>
      <path class="sea" d="M0 366h1200v154H0z"/>
      <path class="wave" d="M0 392q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0M0 430q40-12 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0"/>
      <g class="boat"><path d="M842 372h96l-16 26h-66z"/><path class="sail" d="M888 366V290l42 70zM882 366v-58l-32 52z"/></g>
      <path class="rock" d="M0 520V436l58-34 52 10 34-34 118 4 46 32 66 14 60 92z"/>
      <path class="rock-lit" d="M144 378l118 4 46 32-90-8-60 14-48-8z"/>
      <path class="wall" d="M192 214h56l18 170h-92z"/>
      <path class="band" d="M188.6 246h62.800l4.100 38h-71zM181.200 316h77.600l4 38h-85.600z"/>
      <path class="dark-part" d="M212 384v-30a10 10 0 0 1 20 0v30zM216 292h9v14h-9zM182 206h76v8h-76zM196 164h48v-6h-48zM218 134h4v14h-4zM196 158q24-22 48 0z"/>
      <path class="lamp" d="M200 164h40v42h-40z"/>
      <path class="rail" d="M200 164v42M213 164v42M227 164v42M240 164v42M184 194h72M184 194v14M256 194v14"/>
    </svg>
    <div class="wrap">
      <fieldset class="seg">
        <legend>الثيم</legend>
        <label><input type="radio" name="theme" value="light"> فاتح</label>
        <label><input type="radio" name="theme" value="dark"> غامق</label>
        <label><input type="radio" name="theme" value="system"> زي الجهاز</label>
      </fieldset>
      <h1>يوميات الفنار</h1>
      <p class="lead">٢٦ سنة بولّع نفس اللمبة كل مغرب.</p>
    </div>
  </header>
  <main class="wrap">
    <h2>آخر ما اتكتب</h2>
    <ol class="log" reversed>
      <li>
        <p class="when"><b>الجمعة</b> ريح شمالي، موج عالي</p>
        <h3><a href="#friday">الليلة اللي النور فيها قطع</a></h3>
        <p>المولّد وقف الساعة تلاتة. شغّلت اللمبة بالبطارية ولفّيت العدسة بإيدي لحد الفجر.</p>
      </li>
      <li>
        <p class="when"><b>الأربع</b> ريح هادية، بحر حصيرة</p>
        <h3><a href="#wednesday">مركب صغيرة سألت على الطريق</a></h3>
        <p>اتنين صيادين تاهوا في الشبورة. عدّوا ومضات الفنار وعرفوا مكانهم.</p>
      </li>
      <li>
        <p class="when"><b>الاتنين</b> ريح غربي، مطر</p>
        <h3><a href="#monday">بننضّف العدسة إزاي</a></h3>
        <p>خل ومية وقماشة قطن، ومن فوق لتحت. الملح بيخلّي النور يوصل أقرب بكتير.</p>
      </li>
    </ol>
  </main>
  <footer class="wrap foot">لو شفت النور من البحر، لوّح.</footer>
</body>
</html>
~~~

~~~view 740 900 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>يوميات الفنار</title>
  <meta name="description" content="حارس فنار بيكتب عن البحر والريح والمراكب، يوم بيوم.">
  <!-- inline and BEFORE the stylesheets: it runs before the first paint, so the wrong theme never shows -->
  <script>
    (function () {
      var t = null;
      try { t = localStorage.getItem("theme"); } catch (e) {}
      if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
    })();
  </script>
  <link rel="stylesheet" href="css/theme.css">
  <link rel="stylesheet" href="css/page.css">
  <script src="js/theme.js" defer></script>
</head>
<body>
  <header class="top">
    <!-- the picture takes its colours from css/theme.css: same drawing, day and night -->
    <svg class="scene" viewBox="0 0 1200 520" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <path class="sky" d="M0 0h1200v520H0z"/>
      <path class="sky-low" d="M0 250h1200v120H0z"/>
      <g class="stars"><path d="M70 60h4v4h-4zM180 30h3v3h-3zM330 90h4v4h-4zM420 40h3v3h-3zM560 70h4v4h-4zM640 150h3v3h-3zM760 50h3v3h-3zM850 180h4v4h-4zM930 40h3v3h-3zM1040 120h4v4h-4zM1130 60h3v3h-3zM30 170h3v3h-3zM480 190h3v3h-3zM1100 220h3v3h-3z"/></g>
      <g class="orb"><circle cx="560" cy="210" r="46"/><circle class="orb-cut" cx="582" cy="196" r="40"/></g>
      <path class="beam" d="M236 176L1200 60v230L236 192zM204 176L0 150v62l204-20z"/>
      <path class="sea" d="M0 366h1200v154H0z"/>
      <path class="wave" d="M0 392q30-10 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0M0 430q40-12 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0 80 0"/>
      <g class="boat"><path d="M842 372h96l-16 26h-66z"/><path class="sail" d="M888 366V290l42 70zM882 366v-58l-32 52z"/></g>
      <path class="rock" d="M0 520V436l58-34 52 10 34-34 118 4 46 32 66 14 60 92z"/>
      <path class="rock-lit" d="M144 378l118 4 46 32-90-8-60 14-48-8z"/>
      <path class="wall" d="M192 214h56l18 170h-92z"/>
      <path class="band" d="M188.6 246h62.800l4.100 38h-71zM181.200 316h77.600l4 38h-85.600z"/>
      <path class="dark-part" d="M212 384v-30a10 10 0 0 1 20 0v30zM216 292h9v14h-9zM182 206h76v8h-76zM196 164h48v-6h-48zM218 134h4v14h-4zM196 158q24-22 48 0z"/>
      <path class="lamp" d="M200 164h40v42h-40z"/>
      <path class="rail" d="M200 164v42M213 164v42M227 164v42M240 164v42M184 194h72M184 194v14M256 194v14"/>
    </svg>
    <div class="wrap">
      <fieldset class="seg">
        <legend>الثيم</legend>
        <label><input type="radio" name="theme" value="light"> فاتح</label>
        <label><input type="radio" name="theme" value="dark"> غامق</label>
        <label><input type="radio" name="theme" value="system"> زي الجهاز</label>
      </fieldset>
      <h1>يوميات الفنار</h1>
      <p class="lead">٢٦ سنة بولّع نفس اللمبة كل مغرب.</p>
    </div>
  </header>
  <main class="wrap">
    <h2>آخر ما اتكتب</h2>
    <ol class="log" reversed>
      <li>
        <p class="when"><b>الجمعة</b> ريح شمالي، موج عالي</p>
        <h3><a href="#friday">الليلة اللي النور فيها قطع</a></h3>
        <p>المولّد وقف الساعة تلاتة. شغّلت اللمبة بالبطارية ولفّيت العدسة بإيدي لحد الفجر.</p>
      </li>
      <li>
        <p class="when"><b>الأربع</b> ريح هادية، بحر حصيرة</p>
        <h3><a href="#wednesday">مركب صغيرة سألت على الطريق</a></h3>
        <p>اتنين صيادين تاهوا في الشبورة. عدّوا ومضات الفنار وعرفوا مكانهم.</p>
      </li>
      <li>
        <p class="when"><b>الاتنين</b> ريح غربي، مطر</p>
        <h3><a href="#monday">بننضّف العدسة إزاي</a></h3>
        <p>خل ومية وقماشة قطن، ومن فوق لتحت. الملح بيخلّي النور يوصل أقرب بكتير.</p>
      </li>
    </ol>
  </main>
  <footer class="wrap foot">لو شفت النور من البحر، لوّح.</footer>
</body>
</html>
~~~

الاختيار شغال هنا في المعاينة. الحفظ جرّبه عندك أو من الزرار اللي بيفتح الموقع.

**هتشوف إيه:** بحر وفنار مخطط أحمر وأبيض، وفوق العنوان ٣ اختيارات لازقين في بعض. «غامق» بيقلب السما، والشمس بتبقى هلال، والفنار بينوّر.

**ليه radio مش div:** ٣ اختيارات وواحد بس منهم شغال، ده تعريف الـ radio. وبتاخد معاه ببلاش: الأسهم بتنقل بينهم، و Tab بيدخل المجموعة مرة واحدة ويخرج، وقارئ الشاشة بيقول الاسم ومكانه من التلاتة. الـ input نفسه مفرود فوق الـ label بـ [[opacity: 0]]. لو كان [[display: none]] كان هيختفي من الكيبورد كمان. والشكل على الـ label بـ [[:has(input:checked)]].

**ألوان الليل مكتوبة مرتين، وده مقصود:** مرة جوه [[@media]] للي مختارش حاجة، ومرة على [[[data-theme="dark"]]] للي اختار غامق وجهازه فاتح. قاعدة CSS متقدرش تقول «ده أو الـ media query ده» في سطر واحد. والأولى مكتوبة [[:root:not([data-theme="light"])]]، عشان اللي اختار فاتح على جهاز غامق ميتأثرش.

**«زي الجهاز» مفيهوش كود:** لما تختاره، [[data-theme]] بيتشال خالص، والـ [[@media]] هي اللي بتقرر. غيّرت ثيم الجهاز والصفحة مفتوحة: الصفحة اتقلبت لوحدها.

**الوميض:** المتصفح بيرسم أول ما يخلّص الـ CSS. لو الاختيار المحفوظ اتقرا بعد كده، هتشوف الثيم الغلط لحظة وبعدين يتقلب. فالسكربت ده مكتوب جوه الصفحة نفسها، قبل ملفات الـ CSS. لو حطيته في ملف بـ [[defer]] هيتأخر عن الرسم.

**ليه [[color-scheme]] كمان:** المتصفح عنده حاجات بيلوّنها هو، زي الـ scrollbar. السطر ده بيقوله يلوّنهم على أنهي وضع.

**[[localStorage]] جوه [[try/catch]]:** لو التخزين مقفول في المتصفح، القراية نفسها بترمي error. من غير [[try]] السكربت هيقف في نصه.

**الرسمة بتتغيّر من غير صورة تانية:** كل شكل واخد كلاس، والكلاس لونه [[var(--sky)]] أو [[var(--sea)]]. والنجوم وشعاع الفنار شفافيتهم من [[--night]]. لو كانت [[<img src="scene.svg">]] مكنتش هتعرف متغيرات الصفحة.

جرّبت الوميض على جهاز غامق والمحفوظ «فاتح»، و [[theme.js]] متأخر نص ثانية كأن النت بطيء:

| السكربت فين | أول لون اترسم | حصل إيه بعده |
|---|---|---|
| inline في الـ head | نهار | فضل نهار |
| الاختيار بيتقرا في [[theme.js]] بس | ليل، غلط | اتقلب نهار بعد حوالي نص ثانية |

| اللي اتقاس في Chrome 159 | الناتج |
|---|---|
| «زي الجهاز» والجهاز فاتح | [[rgb(243, 246, 242)]] |
| الجهاز بقى غامق والصفحة مفتوحة | [[rgb(11, 26, 34)]] |
| سهم الشمال وانت على «فاتح» | «غامق» |
| refresh بعدها | لسه «غامق» |
| الـ JavaScript مقفول والجهاز غامق | ألوان الليل شغالة |

و axe صفر مشاكل في الوضعين على 320 و 360 و 390 و 1200، وكل الكلام تباينه 4.5 أو أكتر، حتى اللي فوق شعاع الفنار.

**شوف الوميض بنفسك:** في DevTools، من Network، اختار Slow 4G. شيل السكربت من الـ [[<head>]]، وزوّد [[apply(saved)]] في آخر [[theme.js]]، واعمل refresh وانت محفوظ عندك عكس ثيم جهازك.` },
        { lvl: "صغير",
          dir: "comment-card",
          t: R`كارت تعليق بلغتين`,
          site: 1,
          pic: "comment-card",
          what: R`«نادي الهدهد»: ناس بتصوّر طيور، وكل صورة تحتها كلام. الصفحة عربي، وزرار فوق بيقلبها إنجليزي. الصورة والكلام باللغتين جاهزين، وعليك الكروت والزرار:
• [[css/comments.css]]: كارت فيه صورة ودايرة حالة واسم ووقت وزرار «رد» بسهم، و badge «جديد» في الركن، مكتوب بـ logical properties بس.
• [[js/dir.js]]: الزرار بيقلب [[dir]] و [[lang]] على html، وبيبدّل الكلام.
• [[index.html]]: فيه اسم إنجليزي طالع ملخبط في سطر «ردًّا على». صلّحه.
من درس logical properties و lucide-react.`,
          tree: R`comment-card/ | فولدر المشروع
  index.html | الصفحة والكلام باللغتين في [[data-ar]] و [[data-en]]. جاهزة، وهتصلّح فيها الأسامي
  css/ | الشكل
    page.css | الألوان والشريط اللي فوق والصورة. جاهز
    comments.css | الكروت. انت اللي بتعمله | لوحده، عشان الكروت تتنقل لأي صفحة تانية
  js/ | الكود
    dir.js | زرار اللغة. انت اللي بتعمله
  images/ | الرسومات، جاهزة
    hoopoe.svg | الهدهد
    kingfisher.svg | صورة ليلى
    owl.svg | صورة هاني
    flamingo.svg | صورة منى`,
          ready: R`كل حاجة هنا ما عدا ملفينك:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>نادي الهدهد: هدهد على فرع توت</title>
  <meta name="description" content="صور الطيور اللي أعضاء النادي شافوها، وكلامهم عليها.">
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/comments.css">
  <script src="js/dir.js" defer></script>
</head>
<body>
  <header class="bar">
    <p class="club" data-ar="نادي الهدهد" data-en="The Hoopoe Club">نادي الهدهد</p>
    <button type="button" class="switch" id="switch" lang="en">English</button>
  </header>
  <main class="post">
    <figure class="shot">
      <img src="images/hoopoe.svg" alt="" width="600" height="720">
      <figcaption>
        <h1 data-ar="هدهد على فرع توت" data-en="A hoopoe on a mulberry branch">هدهد على فرع توت</h1>
        <p data-ar="٦ الصبح، على بعد عشر خطوات" data-en="6 am, ten steps away">٦ الصبح، على بعد عشر خطوات</p>
      </figcaption>
    </figure>
    <section class="talk" aria-labelledby="talk-title">
      <h2 id="talk-title" data-ar="التعليقات" data-en="Comments">التعليقات</h2>

      <article class="comment">
        <p class="new" data-ar="جديد" data-en="New">جديد</p>
        <div class="who">
          <span class="avatar"><img src="images/kingfisher.svg" alt="" width="52" height="52"><span class="online"><span class="sr" data-ar="متصل" data-en="Online">متصل</span></span></span>
          <h3 class="name"><span>Laila (Fayoum)!</span></h3>
          <time class="when" datetime="2026-11-20T09:30" data-ar="من ٥ دقايق" data-en="5 minutes ago">من ٥ دقايق</time>
        </div>
        <p class="text" data-ar="التاج مفرود، يعني لسه واقف حالًا. بيقفله بعد ثانيتين." data-en="The crest is open, so it has just landed. It closes two seconds later.">التاج مفرود، يعني لسه واقف حالًا. بيقفله بعد ثانيتين.</p>
        <button type="button" class="reply"><svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/></svg><span data-ar="رد" data-en="Reply">رد</span></button>
      </article>

      <article class="comment">
        <div class="who">
          <span class="avatar"><img src="images/owl.svg" alt="" width="52" height="52"></span>
          <h3 class="name"><span>هاني</span></h3>
          <time class="when" datetime="2026-11-20T08:20" data-ar="من ساعة" data-en="an hour ago">من ساعة</time>
        </div>
        <p class="to"><span data-ar="ردًّا على" data-en="Replying to">ردًّا على</span> <span>Laila (Fayoum)!</span></p>
        <p class="text" data-ar="عندنا واحد زيه بيلفّ في الجنينة كل يوم الصبح، وبيدوّر على الديدان في النجيلة." data-en="One like it walks around our garden every morning, looking for worms in the grass.">عندنا واحد زيه بيلفّ في الجنينة كل يوم الصبح، وبيدوّر على الديدان في النجيلة.</p>
        <button type="button" class="reply"><svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/></svg><span data-ar="رد" data-en="Reply">رد</span></button>
      </article>

      <article class="comment">
        <div class="who">
          <span class="avatar"><img src="images/flamingo.svg" alt="" width="52" height="52"><span class="online"><span class="sr" data-ar="متصل" data-en="Online">متصل</span></span></span>
          <h3 class="name"><span>منى</span></h3>
          <time class="when" datetime="2026-11-19T19:00" data-ar="امبارح" data-en="yesterday">امبارح</time>
        </div>
        <p class="text" data-ar="العدسة اللي معاك كام مللي؟ الريش باين شعرة شعرة." data-en="Which lens is that? I can count the feathers.">العدسة اللي معاك كام مللي؟ الريش باين شعرة شعرة.</p>
        <button type="button" class="reply"><svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/></svg><span data-ar="رد" data-en="Reply">رد</span></button>
      </article>
    </section>
  </main>
</body>
</html>
~~~

~~~css css/page.css
/* ready, leave it as it is: the colours, the bar on top and the picture. Logical properties here too */
:root {
  color-scheme: light dark;
  --bg: #e6ecd9; --card: #fbfcf6; --fg: #1f2d22; --muted: #52604c; --line: #b9c6a6; --brand: #a34a17; --on-brand: #ffffff; --soft: #f7dfc9; --ok: #2e8b45; --ring: #17405c;
}
@media (prefers-color-scheme: dark) {
  :root { --bg: #131b16; --card: #1d2822; --fg: #eaf0e2; --muted: #a9b8a4; --line: #36463b; --brand: #f0a468; --on-brand: #1f1207; --soft: #4a2f1b; --ok: #5cc978; --ring: #ffd58f; }
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--fg); font: 1.0625rem/1.75 "Segoe UI", Tahoma, system-ui, sans-serif; }
h1, h2, h3, p, figure { margin: 0; }
img { display: block; }
button { font: inherit; cursor: pointer; }
button:focus-visible { outline: 3px solid var(--ring); outline-offset: 3px; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-block: 0.75rem; padding-inline: 1.5rem; background: #16382f; color: #f6f2e2; }
.club { font-size: 1.4rem; font-weight: 800; }
.switch { padding-block: 0.3rem; padding-inline: 1rem; border: 2px solid #f3c65b; background: transparent; color: #f3c65b; font-weight: 700; }
.bar .switch:focus-visible { outline-color: #ffffff; }

.shot { background: #16382f; color: #f6f2e2; }
.shot img { inline-size: 100%; block-size: 20rem; object-fit: cover; object-position: 50% 22%; }
.shot figcaption { padding-block: 1rem 1.25rem; padding-inline: 1.5rem; }
.shot h1 { font-size: clamp(1.6rem, 1.2rem + 1.6vw, 2.4rem); line-height: 1.35; }
.talk { display: grid; align-content: start; gap: 1rem; padding-block: 1.5rem 2.5rem; padding-inline: 1.5rem; }
.talk h2 { font-size: 1.5rem; }
@media (min-width: 56rem) {
  .post { display: grid; grid-template-columns: 5fr 6fr; }
  .shot { position: sticky; inset-block-start: 0; block-size: calc(100dvh - 4.25rem); display: grid; grid-template-rows: 1fr auto; }
  .shot img { block-size: 100%; min-block-size: 0; }
  .talk { padding-inline: 2.5rem; }
}
~~~

~~~svg images/hoopoe.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
  <path d="M0 0h600v720H0z" fill="#245a4c"/><path d="M0 0h600v720H420C300 560 340 250 600 90z" fill="#2f6d5c"/>
  <circle cx="452" cy="150" r="74" fill="#f3c65b"/>
  <path transform="translate(470 470) rotate(-62) scale(1.2)" d="M0 0C30-34 96-34 132 0C96 34 30 34 0 0zM0 0h126" fill="#5d8f4a" stroke="#16382f" stroke-width="2"/><path transform="translate(545 560) rotate(-100) scale(1.1)" d="M0 0C30-34 96-34 132 0C96 34 30 34 0 0zM0 0h126" fill="#7aa957" stroke="#16382f" stroke-width="2"/><path transform="translate(90 640) rotate(-150) scale(1)" d="M0 0C30-34 96-34 132 0C96 34 30 34 0 0zM0 0h126" fill="#5d8f4a" stroke="#16382f" stroke-width="2"/><path transform="translate(60 600) rotate(-70) scale(0.9)" d="M0 0C30-34 96-34 132 0C96 34 30 34 0 0zM0 0h126" fill="#7aa957" stroke="#16382f" stroke-width="2"/>
  <path d="M0 622c150-34 300-22 600-74v44C330 636 170 636 0 668z" fill="#6b4a32"/><path d="M0 622c150-34 300-22 600-74v14C330 612 170 606 0 640z" fill="#83603f"/>
  <path d="M388 470l94 196-46 18-92-180z" fill="#1d1b19"/><path d="M430 562l22 46-46 19-22-46z" fill="#fbf6ea"/>
  <path d="M292 520l-6 74m0 0l-26 10m26-10l22 10M340 526l4 60m0 0l-24 12m24-12l26 6" stroke="#1d1b19" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g transform="translate(262 196) rotate(-86)"><path d="M0 0C-15-31.2-11-66.3 0-78C11-66.3 15-31.2 0 0z" fill="#e6a066"/><path d="M-9.5-56.2C-9-70.2-3-75 0-78C3-75 9-70.2 9.5-56.2C4-51.5-4-51.5-9.5-56.2z" fill="#1d1b19"/></g><g transform="translate(262 196) rotate(-62)"><path d="M0 0C-15-39.2-11-83.3 0-98C11-83.3 15-39.2 0 0z" fill="#d98a4e"/><path d="M-9.5-70.6C-9-88.2-3-95 0-98C3-95 9-88.2 9.5-70.6C4-64.7-4-64.7-9.5-70.6z" fill="#1d1b19"/></g><g transform="translate(262 196) rotate(-40)"><path d="M0 0C-15-44.8-11-95.2 0-112C11-95.2 15-44.8 0 0z" fill="#e6a066"/><path d="M-9.5-80.6C-9-100.8-3-109 0-112C3-109 9-100.8 9.5-80.6C4-73.9-4-73.9-9.5-80.6z" fill="#1d1b19"/></g><g transform="translate(262 196) rotate(-20)"><path d="M0 0C-15-48-11-102 0-120C11-102 15-48 0 0z" fill="#d98a4e"/><path d="M-9.5-86.4C-9-108-3-117 0-120C3-117 9-108 9.5-86.4C4-79.2-4-79.2-9.5-86.4z" fill="#1d1b19"/></g><g transform="translate(262 196) rotate(0)"><path d="M0 0C-15-47.2-11-100.3 0-118C11-100.3 15-47.2 0 0z" fill="#e6a066"/><path d="M-9.5-85C-9-106.2-3-115 0-118C3-115 9-106.2 9.5-85C4-77.9-4-77.9-9.5-85z" fill="#1d1b19"/></g><g transform="translate(262 196) rotate(20)"><path d="M0 0C-15-43.2-11-91.8 0-108C11-91.8 15-43.2 0 0z" fill="#d98a4e"/><path d="M-9.5-77.8C-9-97.2-3-105 0-108C3-105 9-97.2 9.5-77.8C4-71.3-4-71.3-9.5-77.8z" fill="#1d1b19"/></g><g transform="translate(262 196) rotate(42)"><path d="M0 0C-15-36-11-76.5 0-90C11-76.5 15-36 0 0z" fill="#e6a066"/><path d="M-9.5-64.8C-9-81-3-87 0-90C3-87 9-81 9.5-64.8C4-59.4-4-59.4-9.5-64.8z" fill="#1d1b19"/></g>
  <path d="M214 246C168 330 184 440 262 508C322 556 408 546 432 494C446 420 392 330 330 262C300 222 240 200 214 246z" fill="#d98a4e"/>
  <path d="M214 246C168 330 184 440 262 508C292 532 326 542 358 540C280 500 226 400 250 260z" fill="#e6a066"/>
  <clipPath id="w"><path d="M296 330C370 326 446 420 458 530C402 552 318 516 284 444C266 400 268 346 296 330z"/></clipPath>
  <g clip-path="url(#w)"><path d="M250 300h230v260H250z" fill="#1d1b19"/><path d="M250 402l210-66v24L250 428zM250 452l210-66v24L250 478zM250 502l220-68v24L250 528zM250 552l230-70v24L250 578z" fill="#fbf6ea"/></g>
  <circle cx="240" cy="230" r="54" fill="#d98a4e"/><path d="M194 258a54 54 0 0 0 74 18l-30-46z" fill="#c4713a" opacity=".35"/>
  <path d="M196 212C140 208 88 232 46 282C96 250 146 246 194 246z" fill="#1d1b19"/>
  <circle cx="226" cy="216" r="10" fill="#1d1b19"/><circle cx="223" cy="213" r="3" fill="#fbf6ea"/>
</svg>
~~~

~~~svg images/kingfisher.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96"><path d="M0 0h96v96H0z" fill="#f0a63c"/><path d="M18 96c0-34 14-52 34-52s30 20 30 52z" fill="#1c6f94"/><path d="M30 96c0-20 6-32 18-32s16 14 16 32z" fill="#e0702e"/><circle cx="50" cy="38" r="22" fill="#1c6f94"/><path d="M34 40c10-6 24-6 30 2-6 8-22 10-30 6z" fill="#e0702e"/><path d="M32 34L0 42l32 8z" fill="#1d1b19"/><circle cx="42" cy="34" r="4.5" fill="#1d1b19"/><path d="M64 44c6 0 8 6 4 12l-8-4z" fill="#fbf6ea"/></svg>
~~~

~~~svg images/owl.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96"><path d="M0 0h96v96H0z" fill="#33415c"/><path d="M16 96c0-40 10-66 32-66s32 26 32 66z" fill="#a98056"/><path d="M20 20l16 14h24l16-14-6 34H26z" fill="#a98056"/><circle cx="36" cy="46" r="13" fill="#fbf6ea"/><circle cx="60" cy="46" r="13" fill="#fbf6ea"/><circle cx="37" cy="46" r="6.5" fill="#1d1b19"/><circle cx="59" cy="46" r="6.5" fill="#1d1b19"/><path d="M48 52l-6 8 6 8 6-8z" fill="#f0a63c"/><path d="M36 78l4 6 4-6m8 0l4 6 4-6m-16 10l4 6 4-6" fill="none" stroke="#6f4f30" stroke-width="3"/></svg>
~~~

~~~svg images/flamingo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96"><path d="M0 0h96v96H0z" fill="#9fd0cf"/><path d="M60 96C84 70 78 52 56 50 40 48 36 40 40 28" fill="none" stroke="#e8798a" stroke-width="13" stroke-linecap="round"/><circle cx="42" cy="26" r="13" fill="#e8798a"/><path d="M32 22c-14 2-20 12-14 24 4-6 8-10 18-12z" fill="#fbf6ea"/><path d="M19 38c-3 3-3 6-1 8 4-5 6-7 9-9z" fill="#1d1b19"/><circle cx="42" cy="23" r="3" fill="#1d1b19"/></svg>
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[comment-card.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[comment-card]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd comment-card
mkdir js
ni css/comments.css, js/dir.js
code .
~~~

~~~bash
cd comment-card
mkdir js
touch css/comments.css js/dir.js
code .
~~~

**٣. ابدأ بـ [[js/dir.js]].** كده تقدر تقلب الاتجاه وانت بتكتب الشكل، بدل ما تكتشف في الآخر إن نصه غلط.

**٤. الكارت،** وكل ما إيدك تروح لـ [[left]] أو [[right]] اسأل: ده أول السطر ولا آخره؟ واكتب [[inline-start]] أو [[inline-end]].

**٥. بص على سطر «ردًّا على» في كارت هاني.** علامة التعجب فين؟ والمفروض تبقى فين؟`,
          done: R`ملف الـ CSS مفيهوش ولا [[left]] ولا [[right]] ولا [[[dir=rtl]]]، والسهم بس عليه [[rtl:-scale-x-100]]، ولقطة RTL مراية للقطة LTR، واسم إنجليزي فيه رموز في آخره بيظهر صح جوه الجملة العربي.`,
          sol: R`~~~css css/comments.css
/* start and end, block and inline: every side is named by the reading direction, so one file fits Arabic and English */
.comment { position: relative; padding: 1.25rem; border: 1px solid var(--line); border-block-start: 5px solid var(--brand); background: var(--card); }
.new { position: absolute; inset-block-start: -5px; inset-inline-end: 1.25rem; padding-inline: 0.8rem; background: var(--brand); color: var(--on-brand); font-size: 0.9rem; font-weight: 700; }

.who { display: flex; align-items: center; gap: 0.75rem; }
.avatar { position: relative; flex: none; }
.avatar img { border-radius: 50%; }
.online { position: absolute; inset-block-end: 0; inset-inline-end: 0; inline-size: 0.95rem; block-size: 0.95rem; border: 2px solid var(--card); border-radius: 50%; background: var(--ok); }
.name { font-size: 1.1rem; }
.when { margin-inline-start: auto; padding-block-start: 0.35rem; color: var(--muted); font-size: 0.95rem; }

.to { margin-block-start: 0.5rem; padding-inline-start: 0.75rem; border-inline-start: 3px solid var(--line); color: var(--muted); font-size: 0.95rem; }
.text { margin-block: 0.6rem 0.9rem; }
.reply { display: inline-flex; align-items: center; gap: 0.4rem; padding-block: 0.3rem; padding-inline: 0.9rem; border: 0; background: var(--soft); color: var(--fg); font-weight: 700; }
.icon { inline-size: 1.2rem; block-size: 1.2rem; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }

/* the one thing logical properties can't do: a drawing that points one way */
.icon-flip:dir(rtl) { scale: -1 1; }
~~~

~~~js js/dir.js
// turns the page to the other language: lang, dir and the words. The CSS doesn't know
const html = document.documentElement;
const button = document.getElementById("switch");

button.addEventListener("click", () => {
  const next = html.lang === "ar" ? "en" : "ar";
  html.lang = next;
  html.dir = next === "ar" ? "rtl" : "ltr";
  for (const el of document.querySelectorAll("[data-ar]")) el.textContent = el.dataset[next];
  // the button's word is in the OTHER language
  button.textContent = next === "ar" ? "English" : "عربي";
  button.lang = next === "ar" ? "en" : "ar";
});
~~~

والصفحة بعد ما كل اسم بقى جوه [[<bdi>]]:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>نادي الهدهد: هدهد على فرع توت</title>
  <meta name="description" content="صور الطيور اللي أعضاء النادي شافوها، وكلامهم عليها.">
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/comments.css">
  <script src="js/dir.js" defer></script>
</head>
<body>
  <header class="bar">
    <p class="club" data-ar="نادي الهدهد" data-en="The Hoopoe Club">نادي الهدهد</p>
    <button type="button" class="switch" id="switch" lang="en">English</button>
  </header>
  <main class="post">
    <figure class="shot">
      <img src="images/hoopoe.svg" alt="" width="600" height="720">
      <figcaption>
        <h1 data-ar="هدهد على فرع توت" data-en="A hoopoe on a mulberry branch">هدهد على فرع توت</h1>
        <p data-ar="٦ الصبح، على بعد عشر خطوات" data-en="6 am, ten steps away">٦ الصبح، على بعد عشر خطوات</p>
      </figcaption>
    </figure>
    <section class="talk" aria-labelledby="talk-title">
      <h2 id="talk-title" data-ar="التعليقات" data-en="Comments">التعليقات</h2>

      <article class="comment">
        <p class="new" data-ar="جديد" data-en="New">جديد</p>
        <div class="who">
          <span class="avatar"><img src="images/kingfisher.svg" alt="" width="52" height="52"><span class="online"><span class="sr" data-ar="متصل" data-en="Online">متصل</span></span></span>
          <h3 class="name"><bdi>Laila (Fayoum)!</bdi></h3>
          <time class="when" datetime="2026-11-20T09:30" data-ar="من ٥ دقايق" data-en="5 minutes ago">من ٥ دقايق</time>
        </div>
        <p class="text" data-ar="التاج مفرود، يعني لسه واقف حالًا. بيقفله بعد ثانيتين." data-en="The crest is open, so it has just landed. It closes two seconds later.">التاج مفرود، يعني لسه واقف حالًا. بيقفله بعد ثانيتين.</p>
        <button type="button" class="reply"><svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/></svg><span data-ar="رد" data-en="Reply">رد</span></button>
      </article>

      <article class="comment">
        <div class="who">
          <span class="avatar"><img src="images/owl.svg" alt="" width="52" height="52"></span>
          <h3 class="name"><bdi>هاني</bdi></h3>
          <time class="when" datetime="2026-11-20T08:20" data-ar="من ساعة" data-en="an hour ago">من ساعة</time>
        </div>
        <p class="to"><span data-ar="ردًّا على" data-en="Replying to">ردًّا على</span> <bdi>Laila (Fayoum)!</bdi></p>
        <p class="text" data-ar="عندنا واحد زيه بيلفّ في الجنينة كل يوم الصبح، وبيدوّر على الديدان في النجيلة." data-en="One like it walks around our garden every morning, looking for worms in the grass.">عندنا واحد زيه بيلفّ في الجنينة كل يوم الصبح، وبيدوّر على الديدان في النجيلة.</p>
        <button type="button" class="reply"><svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/></svg><span data-ar="رد" data-en="Reply">رد</span></button>
      </article>

      <article class="comment">
        <div class="who">
          <span class="avatar"><img src="images/flamingo.svg" alt="" width="52" height="52"><span class="online"><span class="sr" data-ar="متصل" data-en="Online">متصل</span></span></span>
          <h3 class="name"><bdi>منى</bdi></h3>
          <time class="when" datetime="2026-11-19T19:00" data-ar="امبارح" data-en="yesterday">امبارح</time>
        </div>
        <p class="text" data-ar="العدسة اللي معاك كام مللي؟ الريش باين شعرة شعرة." data-en="Which lens is that? I can count the feathers.">العدسة اللي معاك كام مللي؟ الريش باين شعرة شعرة.</p>
        <button type="button" class="reply"><svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/></svg><span data-ar="رد" data-en="Reply">رد</span></button>
      </article>
    </section>
  </main>
</body>
</html>
~~~

~~~view 740 1100 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>نادي الهدهد: هدهد على فرع توت</title>
  <meta name="description" content="صور الطيور اللي أعضاء النادي شافوها، وكلامهم عليها.">
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/comments.css">
  <script src="js/dir.js" defer></script>
</head>
<body>
  <header class="bar">
    <p class="club" data-ar="نادي الهدهد" data-en="The Hoopoe Club">نادي الهدهد</p>
    <button type="button" class="switch" id="switch" lang="en">English</button>
  </header>
  <main class="post">
    <figure class="shot">
      <img src="images/hoopoe.svg" alt="" width="600" height="720">
      <figcaption>
        <h1 data-ar="هدهد على فرع توت" data-en="A hoopoe on a mulberry branch">هدهد على فرع توت</h1>
        <p data-ar="٦ الصبح، على بعد عشر خطوات" data-en="6 am, ten steps away">٦ الصبح، على بعد عشر خطوات</p>
      </figcaption>
    </figure>
    <section class="talk" aria-labelledby="talk-title">
      <h2 id="talk-title" data-ar="التعليقات" data-en="Comments">التعليقات</h2>

      <article class="comment">
        <p class="new" data-ar="جديد" data-en="New">جديد</p>
        <div class="who">
          <span class="avatar"><img src="images/kingfisher.svg" alt="" width="52" height="52"><span class="online"><span class="sr" data-ar="متصل" data-en="Online">متصل</span></span></span>
          <h3 class="name"><bdi>Laila (Fayoum)!</bdi></h3>
          <time class="when" datetime="2026-11-20T09:30" data-ar="من ٥ دقايق" data-en="5 minutes ago">من ٥ دقايق</time>
        </div>
        <p class="text" data-ar="التاج مفرود، يعني لسه واقف حالًا. بيقفله بعد ثانيتين." data-en="The crest is open, so it has just landed. It closes two seconds later.">التاج مفرود، يعني لسه واقف حالًا. بيقفله بعد ثانيتين.</p>
        <button type="button" class="reply"><svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/></svg><span data-ar="رد" data-en="Reply">رد</span></button>
      </article>

      <article class="comment">
        <div class="who">
          <span class="avatar"><img src="images/owl.svg" alt="" width="52" height="52"></span>
          <h3 class="name"><bdi>هاني</bdi></h3>
          <time class="when" datetime="2026-11-20T08:20" data-ar="من ساعة" data-en="an hour ago">من ساعة</time>
        </div>
        <p class="to"><span data-ar="ردًّا على" data-en="Replying to">ردًّا على</span> <bdi>Laila (Fayoum)!</bdi></p>
        <p class="text" data-ar="عندنا واحد زيه بيلفّ في الجنينة كل يوم الصبح، وبيدوّر على الديدان في النجيلة." data-en="One like it walks around our garden every morning, looking for worms in the grass.">عندنا واحد زيه بيلفّ في الجنينة كل يوم الصبح، وبيدوّر على الديدان في النجيلة.</p>
        <button type="button" class="reply"><svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/></svg><span data-ar="رد" data-en="Reply">رد</span></button>
      </article>

      <article class="comment">
        <div class="who">
          <span class="avatar"><img src="images/flamingo.svg" alt="" width="52" height="52"><span class="online"><span class="sr" data-ar="متصل" data-en="Online">متصل</span></span></span>
          <h3 class="name"><bdi>منى</bdi></h3>
          <time class="when" datetime="2026-11-19T19:00" data-ar="امبارح" data-en="yesterday">امبارح</time>
        </div>
        <p class="text" data-ar="العدسة اللي معاك كام مللي؟ الريش باين شعرة شعرة." data-en="Which lens is that? I can count the feathers.">العدسة اللي معاك كام مللي؟ الريش باين شعرة شعرة.</p>
        <button type="button" class="reply"><svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 18v-2a4 4 0 0 0-4-4H4"/><path d="m9 17-5-5 5-5"/></svg><span data-ar="رد" data-en="Reply">رد</span></button>
      </article>
    </section>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** هدهد تاجه مفرود على فرع، وجنبه ٣ تعليقات. كل واحد فيه صورة العضو، ونقطة خضرا لو متصل، والاسم، والوقت على الناحية التانية، وزرار «رد». دوس «English»: الصورة بتنقل ناحية تانية، وكل كارت بيتقلب معاها.

**أول السطر وآخره بدل يمين وشمال:** ‏[[inset-inline-end]] لشارة «جديد»، و [[margin-inline-start: auto]] للوقت (بيزقّه لآخر السطر)، و [[border-inline-start]] لخط الرد. المتصفح هو اللي بيحوّلهم ليمين أو شمال حسب [[dir]]. الزرار غيّر [[dir]] بس، ومفيش سطر CSS اتكتب للإنجليزي.

**السهم هو الاستثناء الوحيد:** ‏logical properties بتقلب الأماكن مش الرسومات. السهم مرسوم رايح ناحية واحدة، فبيتقلب بـ [[scale: -1 1]] على [[.icon-flip:dir(rtl)]]. و [[:dir(rtl)]] بيقرا الاتجاه الفعلي للعنصر، حتى لو [[dir]] مكتوب على الـ html بس. لو بتكتب Tailwind فهي [[rtl:-scale-x-100]].

**الاسم اللي علامته طارت:** ‏«Laila (Fayoum)!» إنجليزي جوه سطر عربي. علامة التعجب ملهاش اتجاه، فبتاخد اتجاه السطر، وتروح الناحية التانية من الاسم. القوس نجا لأن المتصفح بيعامل القوسين كحتة واحدة مع اللي جواهم. [[<bdi>]] معناه «اللي هنا اتجاهه لوحده». حطه حوالين أي اسم كاتبه مستخدم، لأنك مش عارف هيكتب إيه.

| أول حرف | علامة التعجب | الحالة |
|---|---|---|
| 431 | 427 | من غير [[<bdi>]]: قبل الاسم |
| 427 | 523 | بـ [[<bdi>]]: بعد القوس، في مكانها |

**الكلام في الـ HTML باللغتين:** كل عنصر عليه [[data-ar]] و [[data-en]]، والـ loop في [[dir.js]] بياخد واحدة منهم حسب اللغة الجاية. كفاية لصفحة صغيرة. لما الكلام يكتر بيتنقل لملف لوحده، زي مشروع المنيو الجاي.

**كلمة الزرار بلغة تانية:** ‏«English» جوه صفحة عربي عليها [[lang="en"]]، عشان قارئ الشاشة ينطقها إنجليزي. ولما الصفحة تتقلب، الكلمة والـ [[lang]] بيتبدّلوا.

**السهم من lucide:** نفس أيقونة [[reply]] اللي في lucide-react (نسخة 0.577.0)، رسمتها منقولة جوه الصفحة. وعليها [[aria-hidden]] لأن كلمة «رد» جنبها.

ودي المسافات على شاشة 1200، من حرف الكارت، والمراية باينة فيها:

| الحتة | عربي: من الشمال | إنجليزي: من اليمين |
|---|---|---|
| شارة «جديد» | 21 | 21 |
| الوقت | 21 | 21 |
| صورة العضو | 502 | 502 |
| نقطة الحالة | 502 | 502 |

و axe صفر مشاكل باللغتين، في الوضعين، على 320 و 360 و 390 و 1200، وكل الكلام تباينه 4.5 أو أكتر.` },
        { lvl: "متوسط",
          dir: "menu-i18n",
          t: R`منيو مطعم «الركن الأخضر» بلغتين`,
          site: 1,
          pic: "menu-i18n",
          what: R`منيو «الركن الأخضر»، مطعم متخيل: يافطة مينا خضرا على حيطة سيراميك، وتحتها لوحتين أطباق ومشروبات بأسعارهم. الصفحة والرسمة جاهزين بالعربي، وعليك تخليها بلغتين:
• [[js/i18n.js]]: النصوص في dictionary بـ [[data-i18n="key"]]، وزرار اللغة بيغيّر [[lang]] و [[dir]] والنصوص من غير reload ويفتكر الاختيار. والأسعار بـ [[Intl.NumberFormat]] (‏[[ar-EG]] و [[en-US]] بعملة [[EGP]]).
• [[css/fonts.css]]: خط عربي وخط إنجليزي، woff2 من الموقع نفسه بـ [[unicode-range]].
• [[css/menu.css]]: خط لكل لغة بـ [[:lang(ar)]] و [[:lang(en)]]، وسطر الطبق بنقطه، وعمود الأسعار بـ [[font-variant-numeric: tabular-nums]].
بيجمع الدروس التلاتة الأولى.`,
          tree: R`menu-i18n/ | فولدر المشروع
  index.html | المنيو بالعربي، وكل كلمة عليها مفتاحها. جاهزة
  css/ | الشكل
    fonts.css | تعريف ملفات الخطوط. انت اللي بتعمله | لوحده: لو غيّرت خط، ده الملف الوحيد اللي هتفتحه
    page.css | الحيطة واليافطة واللوحتين. جاهز
    menu.css | الخطوط لكل لغة، والأطباق والأسعار. انت اللي بتعمله
  js/ | الكود
    i18n.js | الكلام باللغتين وتبديله. انت اللي بتعمله | الاسم اختصار internationalization: ‏18 حرف بين الـ i والـ n
  images/ | الرسومات
    table.svg | الكشري والشاي. جاهزة
  fonts/ | ملفات الخطوط ورخصها. بيتعمل لوحده بأمر [[npm run fonts]] | ده اللي بيترفع مع الموقع
  package.json | أسماء الخطين ونسخهم. جاهز
  tools/ | سكربتات بتساعدك ومش جزء من الموقع
    copy-fonts.mjs | بياخد ٤ ملفات خطوط من [[node_modules]] ويحطهم في [[fonts/]]. جاهز
  .gitignore | بيقول لـ Git يسيب [[node_modules]]. جاهز`,
          ready: R`كل حاجة هنا ما عدا تلات ملفات بتوعك وفولدر [[fonts]]:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>منيو الركن الأخضر</title>
  <meta name="description" content="أطباق ومشروبات مطعم الركن الأخضر بأسعارها.">
  <script>
    // the saved language before the first paint: the page never shows in the other direction first
    (function () {
      var l = null;
      try { l = localStorage.getItem("lang"); } catch (e) {}
      if (l === "en") { document.documentElement.lang = "en"; document.documentElement.dir = "ltr"; }
    })();
  </script>
  <link rel="stylesheet" href="css/fonts.css">
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/menu.css">
  <script src="js/i18n.js" defer></script>
</head>
<body>
  <div class="wall">
    <header class="sign">
      <div class="name">
        <h1 data-i18n="title">الركن الأخضر</h1>
        <p data-i18n="hours">أكل بيتي، من ١٢ الضهر لـ ١٢ بالليل</p>
        <button type="button" id="lang" class="lang" lang="en">English</button>
      </div>
      <img src="images/table.svg" alt="" width="520" height="340">
    </header>
    <main class="boards">
      <section class="board" aria-labelledby="s-main">
        <h2 id="s-main" data-i18n="mains">الأطباق</h2>
        <ul class="dishes">
          <li><span data-i18n="koshari">كشري بالدقة</span> <span class="price" data-price="65">٦٥ ج</span></li>
          <li><span data-i18n="molokhia">ملوخية بالفراخ</span> <span class="price" data-price="180">١٨٠ ج</span></li>
          <li><span data-i18n="fatta">فتة بالخل والتوم</span> <span class="price" data-price="140">١٤٠ ج</span></li>
          <li><span data-i18n="grill">مشويات لفردين</span> <span class="price" data-price="1250">١٢٥٠ ج</span></li>
        </ul>
      </section>
      <section class="board" aria-labelledby="s-drinks">
        <h2 id="s-drinks" data-i18n="drinks">المشروبات</h2>
        <ul class="dishes">
          <li><span data-i18n="tea">شاي بالنعناع</span> <span class="price" data-price="25">٢٥ ج</span></li>
          <li><span data-i18n="karkade">كركديه ساقع</span> <span class="price" data-price="30">٣٠ ج</span></li>
          <li><span data-i18n="sobia">سوبيا</span> <span class="price" data-price="40.5">٤٠٫٥ ج</span></li>
          <li><span data-i18n="mango">عصير مانجا</span> <span class="price" data-price="55">٥٥ ج</span></li>
        </ul>
      </section>
    </main>
  </div>
</body>
</html>
~~~

~~~css css/page.css
/* ready, leave it as it is: the tiled wall, the enamel sign and the two boards */
:root {
  color-scheme: light dark;
  --tile: #f4f1e6; --grout: #d6d2c0; --enamel: #0b5a3f; --edge: #073827; --cream: #fff8e4; --mustard: #f7c04a;
  --board: #fffaeb; --fg: #12382a; --muted: #4b6558; --dots: #7f9a8a; --ring: #b3300f;
}
@media (prefers-color-scheme: dark) {
  :root { --tile: #14211b; --grout: #0c1511; --board: #1b2c24; --fg: #f3efdd; --muted: #a9bfb1; --dots: #5b7768; --ring: #f7c04a; }
}
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; color: var(--fg); }
h1, h2, p, ul { margin: 0; }
.wall {
  min-height: 100dvh; padding: clamp(1rem, 3vw, 2.5rem);
  background: repeating-linear-gradient(var(--grout) 0 2px, transparent 2px 72px), repeating-linear-gradient(90deg, var(--grout) 0 2px, var(--tile) 2px 72px);
}
.sign, .boards { max-width: 68rem; margin-inline: auto; }

/* enamel: a dark edge, and the thin cream line every street sign has */
.sign { position: relative; display: grid; align-items: center; gap: 1rem; padding: 2.25rem; border-radius: 1.25rem; background: var(--enamel); color: var(--cream); box-shadow: inset 0 0 0 6px var(--edge), inset 0 0 0 10px var(--enamel), inset 0 0 0 13px var(--cream), 0 10px 18px rgb(0 0 0 / 0.3); }
.sign h1 { font-size: clamp(2.6rem, 1.6rem + 4vw, 4.25rem); font-weight: 700; line-height: 1.3; }
.sign p { color: var(--mustard); font-size: 1.2rem; }
.sign img { display: block; inline-size: min(100%, 28rem); block-size: auto; margin-inline: auto; }
.lang { margin-block-start: 1.25rem; padding: 0.45rem 1.5rem; border: 2px solid var(--mustard); border-radius: 0.4rem; background: transparent; color: var(--mustard); font-size: 1.05rem; font-weight: 700; cursor: pointer; }
.lang:hover { background: var(--mustard); color: var(--edge); }
.lang:focus-visible { outline: 3px solid var(--cream); outline-offset: 3px; }

.boards { display: grid; gap: 1.5rem; margin-block-start: 1.5rem; }
.board { padding-block: 1.25rem; padding-inline: clamp(0.75rem, 4vw, 1.75rem); border: 6px solid var(--enamel); border-radius: 1rem; background: var(--board); }
.board h2 { font-size: 1.7rem; line-height: 1.4; }
@media (min-width: 52rem) {
  .sign { grid-template-columns: 1fr auto; padding: 2rem 3rem; }
  .boards { grid-template-columns: 1fr 1fr; }
}
~~~

~~~svg images/table.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 340" width="520" height="340">
  <ellipse cx="262" cy="304" rx="236" ry="26" fill="#073827"/>
  <path d="M402 96h84l-12 200h-60z" fill="#fff8e4" opacity=".35"/><path d="M407 150h74l-9 146h-56z" fill="#b5481b"/><path d="M407 150h74l-2 20h-70z" fill="#d9692c"/>
  <path d="M430 150c-6-34-30-44-44-42 4 20 20 34 44 42zm6 2c-2-38 14-60 34-66 6 26-6 52-34 66z" fill="#7fb850"/><path d="M432 152c-12-16-26-28-44-42m46 40c4-24 16-46 34-62" stroke="#3f7a35" stroke-width="3" fill="none"/>
  <path d="M396 296h96v12h-96z" fill="#fff8e4"/>
  <path d="M36 150h316c0 84-44 146-104 150v10H140v-10C80 296 36 234 36 150z" fill="#fff8e4"/><path d="M52 206h284c-5 14-11 27-19 38H71c-8-11-14-24-19-38z" fill="#c8402b"/><path d="M60 224l14-12 14 12 14-12 14 12 14-12 14 12 14-12 14 12 14-12 14 12 14-12 14 12 14-12 14 12 14-12 14 12 14-12 14 12 14-12" fill="none" stroke="#fff8e4" stroke-width="4"/>
  <path d="M44 150c10-46 72-86 150-86s140 40 150 86z" fill="#e7c47c"/>
  <path d="M80 132l26-16M118 104l30-10M170 84l32 2M96 146l34-4M150 124l34-14M200 112l34 8M250 96l28 16M288 126l30 12M220 140l36-6M160 144l30 0M270 146l26-2" stroke="#fff3cf" stroke-width="9" stroke-linecap="round"/>
  <path d="M112 126a7 7 0 1 1 0 .1zM190 100a7 7 0 1 1 0 .1zM240 128a7 7 0 1 1 0 .1zM142 108a6 6 0 1 1 0 .1zM296 140a7 7 0 1 1 0 .1z" fill="#7b4a22"/>
  <path d="M132 86c18-26 98-30 124 0-10 14-22 8-32 16-12 10-24-2-36 4-14 6-20-6-32-4-12 0-18-6-24-16z" fill="#c8402b"/>
  <path d="M160 70c10-14 24-10 22 0s-16 10-22 0zm44-6c12-12 26-6 22 4s-18 8-22-4zm-22 16c10-10 24-4 20 4s-16 6-20-4z" fill="none" stroke="#7b3f12" stroke-width="7"/>
  <path d="M8 262c20-26 60-28 78-8-8 28-22 44-44 44-20 0-32-14-34-36z" fill="#f2b632"/><path d="M18 262c18-16 44-18 60-6-8 20-20 32-36 32-14 0-22-10-24-26z" fill="#fbe08c"/><path d="M42 286l2-32m-2 32l-18-22m18 22l24-24" stroke="#f2b632" stroke-width="3"/>
</svg>
~~~

~~~json package.json
{
  "name": "green-corner-menu",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "fonts": "node tools/copy-fonts.mjs"
  },
  "devDependencies": {
    "@fontsource/inter": "6.0.1",
    "@fontsource/vazirmatn": "6.0.1"
  }
}
~~~

~~~text .gitignore
node_modules/
~~~

~~~js tools/copy-fonts.mjs
// npm run fonts: takes the four files the site needs out of node_modules, with their licences
import { copyFileSync, mkdirSync, statSync } from "node:fs";

mkdirSync("fonts", { recursive: true });
const files = {
  "vazirmatn-arabic-400-normal.woff2": "vazirmatn/files", "vazirmatn-arabic-700-normal.woff2": "vazirmatn/files",
  "inter-latin-400-normal.woff2": "inter/files", "inter-latin-700-normal.woff2": "inter/files",
};
for (const [name, from] of Object.entries(files)) {
  copyFileSync("node_modules/@fontsource/" + from + "/" + name, "fonts/" + name);
  console.log(name, (statSync("fonts/" + name).size / 1024).toFixed(1) + " KB");
}
copyFileSync("node_modules/@fontsource/vazirmatn/LICENSE", "fonts/Vazirmatn-LICENSE.txt");
copyFileSync("node_modules/@fontsource/inter/LICENSE", "fonts/Inter-LICENSE.txt");
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[menu-i18n.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. محتاج Node ([[node -v]]).

**٢. هات الخطوط، واعمل ملفاتك.** الخطوط متنشورة على npm باسم Fontsource. ‏[[npm install]] بينزّلهم في [[node_modules]]، و [[npm run fonts]] بياخد منهم ٤ ملفات بس ويحطهم في [[fonts]] مع الرخصة:

~~~powershell
cd menu-i18n
npm install
npm run fonts
mkdir js
ni css/fonts.css, css/menu.css, js/i18n.js
code .
~~~

~~~bash
cd menu-i18n
npm install
npm run fonts
mkdir js
touch css/fonts.css css/menu.css js/i18n.js
code .
~~~

لازم يطلعلك:

~~~text npm run fonts
vazirmatn-arabic-400-normal.woff2 19.0 KB
vazirmatn-arabic-700-normal.woff2 19.6 KB
inter-latin-400-normal.woff2 22.6 KB
inter-latin-700-normal.woff2 23.5 KB
~~~

**٣. الكلام الأول.** في [[js/i18n.js]] اكتب [[words]] بالعربي والإنجليزي، وبعدها [[render(lang)]] بتعمل كل حاجة، وفي الآخر الزرار. جرّبه قبل ما تلمس الخطوط.

**٤. الأسعار:** الرقم في [[data-price]]، وشكله من [[Intl.NumberFormat]].

**٥. [[css/fonts.css]] وبعده [[css/menu.css]].** افتح Network واختار Font، واعمل refresh: لازم تلاقي ملفين بس.`,
          done: R`تبديل اللغة بيغيّر الاتجاه والنصوص وشكل الأسعار في نفس اللحظة، وأرقام عمود الأسعار متصفّة تحت بعض، والاختيار فاضل بعد refresh، وصفحة عربي بس بتنزّل ملف الخط العربي بس (Network › Font)، ومفيش ولا [[[dir=rtl]]] في الـ CSS.`,
          sol: R`~~~js js/i18n.js
// every word that changes is here, by a key. The HTML says which one: data-i18n="koshari"
const words = {
  ar: {
    page: "منيو الركن الأخضر", title: "الركن الأخضر", hours: "أكل بيتي، من ١٢ الضهر لـ ١٢ بالليل", button: "English",
    mains: "الأطباق", koshari: "كشري بالدقة", molokhia: "ملوخية بالفراخ", fatta: "فتة بالخل والتوم", grill: "مشويات لفردين",
    drinks: "المشروبات", tea: "شاي بالنعناع", karkade: "كركديه ساقع", sobia: "سوبيا", mango: "عصير مانجا",
  },
  en: {
    page: "Green Corner menu", title: "Green Corner", hours: "Home cooking, noon to midnight", button: "عربي",
    mains: "Dishes", koshari: "Koshari with garlic sauce", molokhia: "Molokhia with chicken", fatta: "Fatta, vinegar and garlic", grill: "Mixed grill for two",
    drinks: "Drinks", tea: "Mint tea", karkade: "Iced hibiscus", sobia: "Sobia", mango: "Mango juice",
  },
};
const locale = { ar: "ar-EG", en: "en-US" };
const html = document.documentElement;
const button = document.getElementById("lang");

function render(lang) {
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = words[lang].page;
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = words[lang][el.dataset.i18n];
  // the same number, written the way each language writes money
  const money = new Intl.NumberFormat(locale[lang], { style: "currency", currency: "EGP" });
  for (const el of document.querySelectorAll("[data-price]")) el.textContent = money.format(Number(el.dataset.price));
  button.textContent = words[lang].button;
  button.lang = lang === "ar" ? "en" : "ar";      // the button's word is in the OTHER language
}

button.addEventListener("click", () => {
  const next = html.lang === "ar" ? "en" : "ar";
  try { localStorage.setItem("lang", next); } catch (e) {}
  render(next);
});
render(html.lang);
~~~

~~~css css/fonts.css
/* the fonts come from our own site. unicode-range: the browser downloads a file only when the page writes one of its letters with it */
@font-face {
  font-family: "Vazirmatn";
  src: url("../fonts/vazirmatn-arabic-400-normal.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
  unicode-range: U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF;
}
@font-face {
  font-family: "Vazirmatn";
  src: url("../fonts/vazirmatn-arabic-700-normal.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
  unicode-range: U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF;
}
@font-face {
  font-family: "Inter";
  src: url("../fonts/inter-latin-400-normal.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
  unicode-range: U+0000-00FF, U+2000-206F, U+20AC, U+2122;
}
@font-face {
  font-family: "Inter";
  src: url("../fonts/inter-latin-700-normal.woff2") format("woff2");
  font-weight: 700;
  font-display: swap;
  unicode-range: U+0000-00FF, U+2000-206F, U+20AC, U+2122;
}
~~~

~~~css css/menu.css
/* a font and a line height for each language. On <html>, so everything inherits them and a heading can still set its own */
:root:lang(ar) { font-family: "Vazirmatn", Tahoma, sans-serif; line-height: 1.85; }
:root:lang(en) { font-family: "Inter", "Segoe UI", sans-serif; line-height: 1.6; }
/* one word in the other language: the system font is enough, no font file for it */
.lang { font-family: system-ui, sans-serif; }

.dishes { padding: 0; list-style: none; }
.dishes li { display: flex; align-items: baseline; gap: 0.6rem; padding-block: 0.45rem; font-size: 1.15rem; }
/* the dots between the dish and its price */
.dishes li::before { content: ""; order: 1; flex: 1; min-width: 1rem; border-block-end: 3px dotted var(--dots); }
/* a column of prices: every digit has the same width, every box has the same width, and the text sits at the right.
   "right" on purpose: digits are written from left to right in both languages, so the units are always at the right */
.price { order: 2; min-inline-size: 7em; text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
~~~

~~~view 740 1000 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>منيو الركن الأخضر</title>
  <meta name="description" content="أطباق ومشروبات مطعم الركن الأخضر بأسعارها.">
  <script>
    // the saved language before the first paint: the page never shows in the other direction first
    (function () {
      var l = null;
      try { l = localStorage.getItem("lang"); } catch (e) {}
      if (l === "en") { document.documentElement.lang = "en"; document.documentElement.dir = "ltr"; }
    })();
  </script>
  <style>
@font-face{font-family:"Vazirmatn";font-weight:400;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF}
@font-face{font-family:"Vazirmatn";font-weight:700;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF}
@font-face{font-family:"Inter";font-weight:400;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0000-00FF, U+2000-206F, U+20AC, U+2122}
@font-face{font-family:"Inter";font-weight:700;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0000-00FF, U+2000-206F, U+20AC, U+2122}
</style>
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/menu.css">
  <script src="js/i18n.js" defer></script>
</head>
<body>
  <div class="wall">
    <header class="sign">
      <div class="name">
        <h1 data-i18n="title">الركن الأخضر</h1>
        <p data-i18n="hours">أكل بيتي، من ١٢ الضهر لـ ١٢ بالليل</p>
        <button type="button" id="lang" class="lang" lang="en">English</button>
      </div>
      <img src="images/table.svg" alt="" width="520" height="340">
    </header>
    <main class="boards">
      <section class="board" aria-labelledby="s-main">
        <h2 id="s-main" data-i18n="mains">الأطباق</h2>
        <ul class="dishes">
          <li><span data-i18n="koshari">كشري بالدقة</span> <span class="price" data-price="65">٦٥ ج</span></li>
          <li><span data-i18n="molokhia">ملوخية بالفراخ</span> <span class="price" data-price="180">١٨٠ ج</span></li>
          <li><span data-i18n="fatta">فتة بالخل والتوم</span> <span class="price" data-price="140">١٤٠ ج</span></li>
          <li><span data-i18n="grill">مشويات لفردين</span> <span class="price" data-price="1250">١٢٥٠ ج</span></li>
        </ul>
      </section>
      <section class="board" aria-labelledby="s-drinks">
        <h2 id="s-drinks" data-i18n="drinks">المشروبات</h2>
        <ul class="dishes">
          <li><span data-i18n="tea">شاي بالنعناع</span> <span class="price" data-price="25">٢٥ ج</span></li>
          <li><span data-i18n="karkade">كركديه ساقع</span> <span class="price" data-price="30">٣٠ ج</span></li>
          <li><span data-i18n="sobia">سوبيا</span> <span class="price" data-price="40.5">٤٠٫٥ ج</span></li>
          <li><span data-i18n="mango">عصير مانجا</span> <span class="price" data-price="55">٥٥ ج</span></li>
        </ul>
      </section>
    </main>
  </div>
</body>
</html>
~~~

الخطين اللي شايفهم هنا نسخة صغيرة فيها حروف المنيو بس، عشان المعاينة تبقى خفيفة. عندك الملفات كاملة.

**هتشوف إيه:** يافطة خضرا بحد كريمي، عليها اسم المطعم وطبق كشري وكباية شاي. وتحتها لوحتين، كل طبق ونقط وسعره. دوس «English»: الرسمة تنقل ناحية تانية، والأسعار تبقى [[EGP 65.00]].

**الكلام له مفتاح:** ‏[[data-i18n="koshari"]] في الـ HTML، ونفس المفتاح في [[words.ar]] و [[words.en]]. ‏[[render(lang)]] بتبدّل كل حاجة مرة واحدة: [[lang]] و [[dir]] وعنوان التاب والكلام والأسعار. عشان تزوّد لغة تالتة هتزوّد object تالت، والـ HTML زي ما هو.

**السعر رقم مش كلام:** ‏[[data-price="65"]]، و [[Intl.NumberFormat]] بيكتبه بعادة كل لغة: الأرقام، والفاصلة، ومكان العملة. مفيش سعر مكتوب مرتين فيتنسي واحد منهم.

**ملف الخط بينزل لما يتحتاج:** كل [[@font-face]] عليه [[unicode-range]]، والمتصفح بينزّل الملف لو فيه حرف من المدى ده مكتوب بالخط ده. اتقاس: الصفحة العربي طلبت ملفين Vazirmatn بس، والإنجليزي ملفين Inter بس. وزرار اللغة بخط الجهاز ([[system-ui]])، عشان كلمة «English» لوحدها متنزّلش ملف كامل.

**ليه الخط ده مش Cairo؟** أول نسخة كانت بـ Cairo، وأرقام الأسعار كانت معوّجة مع إن [[tabular-nums]] مكتوبة. الخاصية دي بتطلب من الخط شكل تاني للأرقام، ولو الخط مفيهوش الشكل ده، مبتعملش حاجة ومبتقولش. قست عرض كل رقم بخط 100px:

| الخط والأرقام | من غير [[tabular-nums]] | بيها |
|---|---|---|
| Inter، ‏0 لـ 9 | من 43 لـ 68 | كلهم 65 |
| Cairo، ٠ لـ ٩ | من 30 لـ 75 | زي ما هما |
| Vazirmatn، ٠ لـ ٩ | من 31 لـ 68 | كلهم 68 |

فلو عندك جدول بأرقام عربي، قيس الخط قبل ما تختاره.

**عرض الرقم لوحده مش كفاية:** الرقم بيتكتب من الشمال لليمين حتى جوه العربي، فالآحاد دايمًا على اليمين. عشان ٦٥ تقف تحت ١٨٠ صح، كل سعر في صندوق نفس العرض ([[min-inline-size: 7em]]) وكلامه على اليمين. دي من المرات القليلة اللي [[text-align: right]] صح فيها باللغتين. اتقاس: العلامة العشرية في كل لوحة على نفس الخط بالظبط، في العربي وفي الإنجليزي.

**النقط:** ‏[[::before]] على السطر، و [[flex: 1]] بيملا اللي فاضل، و [[order]] بيحطه بين الاسم والسعر.

**إعدادات اللغة على [[:root]]:** ‏[[:root:lang(ar)]] بيحط الخط وارتفاع السطر على الـ html، والباقي بيورثهم. لو كتبت [[:lang(ar)]] لوحدها هتمسك كل عنصر في الصفحة، ووزنها أكبر من [[h1]]، فالعنوان مش هيعرف يصغّر ارتفاع سطره.

**[[font-display: swap]]:** الكلام بيظهر فورًا بخط الجهاز، ويتبدّل لما الخط يوصل.

**سكربت اللغة اللي في الـ [[<head>]]** نفس فكرة زرار الثيم: اللي اختار إنجليزي ميشوفش الصفحة عربي لحظة الأول.

و axe صفر مشاكل باللغتين والوضعين على 320 و 360 و 390 و 1200، وكل الكلام تباينه 4.5 أو أكتر، ومفيش حاجة خارجة برّه الشاشة.` },
        { lvl: "متوسط",
          dir: "color-studio",
          t: R`استوديو الألوان`,
          site: 1,
          pic: "color-studio",
          what: R`أداة لاختيار لون براند: slider لدرجة اللون، وتحته محل كامل بيتدهن قدامك، اليافطة والتندة والشنطة والكارت. وتحتهم نفس اللون على شاشة: زرار و badge ولينك وحقل ورسالتين. الصفحة والرسمة جاهزين، وعليك:
• [[css/tokens.css]]: من رقم واحد ([[--hue]] من 0 لـ 360) كل ألوان البراند: [[--brand]] بـ [[oklch()]]، و [[--brand-soft]] و [[--ring]] بـ [[color-mix(in oklab, var(--brand) 20%, transparent)]]، ونسخة للغامق أفتح شوية. والألوان الوظيفية (نجاح وخطر) ثابتة مش بتتغيّر مع البراند.
• [[css/samples.css]]: العينات من الأسماء دي بس.
• [[js/studio.js]]: الـ slider، وزرار الوضع الغامق، وجدول الدرجات اللي قستها.
من dark mode، ومتغيرات CSS في الوحدة اللي فاتت.`,
          tree: R`color-studio/ | فولدر المشروع
  index.html | الصفحة ورسمة المحل. جاهزة | الرسمة مكتوبة جوه الصفحة عشان تشوف متغيرات الألوان
  css/ | الشكل
    tokens.css | كل الألوان. انت اللي بتعمله | ده الملف اللي بيتنقل لموقع البراند بعد ما تختار الدرجة
    page.css | الشريط اللي فوق والرسمة والأماكن. جاهز
    samples.css | الزرار والشارة والحقل والرسايل. انت اللي بتعمله
  js/ | الكود
    studio.js | الـ slider والوضع والجدول. انت اللي بتعمله`,
          ready: R`كل حاجة هنا ما عدا تلات ملفات بتوعك. قبلهم الرسمة هتبان سودا كلها: الأسماء لسه ملهاش قيم.

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>استوديو الألوان</title>
  <meta name="description" content="حرّك درجة اللون، وشوف محل كامل بيتدهن بيها.">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/samples.css">
  <script src="js/studio.js" defer></script>
</head>
<body>
  <header class="bar">
    <h1>استوديو الألوان</h1>
    <div class="pick">
      <label for="hue">درجة اللون</label>
      <input id="hue" type="range" min="0" max="360" value="30">
      <output id="hue-out" for="hue">30</output>
    </div>
    <button type="button" id="mode" class="mode" aria-pressed="false">الوضع الغامق</button>
  </header>
  <main>
    <!-- drawn inside the page, so it can read the page's variables -->
    <svg class="scene" viewBox="0 0 1200 430" preserveAspectRatio="xMidYMax slice" role="img" aria-label="واجهة محل وشنطة وكارت، بلون البراند">
      <path class="soft" d="M0 0h1200v372H0z"/>
      <path class="far" d="M0 120h130v252H0zM960 90h120v282H960zM1080 150h120v222h-120z"/><path class="glass" d="M24 150h34v44H24zM76 150h34v44H76zM24 218h34v44H24zM76 218h34v44H76zM984 122h30v40h-30zM1030 122h30v40h-30zM984 188h30v40h-30zM1030 188h30v40h-30zM1104 182h32v42h-32zM1152 182h32v42h-32z"/>
      <path class="ground" d="M0 372h1200v58H0z"/>
      <path class="wall" d="M230 40h490v332H230z"/><path class="trim" d="M218 28h514v16H218z"/>
      <path class="brand" d="M250 62h450v76H250z"/><text class="sign" x="475" y="116" text-anchor="middle">محل نقطة</text>
      <path class="glass" d="M262 232h250v110H262z"/><path class="trim" d="M250 342h274v12H250z"/><path class="deep" d="M548 200h124v172H548z"/><path class="glass" d="M562 214h96v96h-96z"/><circle class="paper" cx="650" cy="330" r="5"/>
      <path class="brand" d="M290 296h52v46h-52zM296 262h40v34h-40z"/><path class="paper" d="M313 262h7v80h-7z"/><path class="deep" d="M372 306h60v36h-60z"/><path class="brand" d="M398 306h8v36h-8zM372 320h60v8h-60z"/><path class="paper" d="M456 278h36v64h-36z"/><path class="brand" d="M456 300h36v12h-36z"/>
      <path class="trim" d="M250 142h450v10H250z"/><path class="brand" d="M250 150h50v62a25 25 0 0 1-50 0z"/><path class="paper" d="M300 150h50v62a25 25 0 0 1-50 0z"/><path class="brand" d="M350 150h50v62a25 25 0 0 1-50 0z"/><path class="paper" d="M400 150h50v62a25 25 0 0 1-50 0z"/><path class="brand" d="M450 150h50v62a25 25 0 0 1-50 0z"/><path class="paper" d="M500 150h50v62a25 25 0 0 1-50 0z"/><path class="brand" d="M550 150h50v62a25 25 0 0 1-50 0z"/><path class="paper" d="M600 150h50v62a25 25 0 0 1-50 0z"/><path class="brand" d="M650 150h50v62a25 25 0 0 1-50 0z"/>
      <path class="handle" d="M806 218c0-52 72-52 72 0"/><path class="brand" d="M766 214h152l14 182H752z"/><path class="shade" d="M890 214h28l14 182h-42z"/><circle class="paper" cx="828" cy="300" r="34"/>
      <g transform="rotate(-7 100 350)"><path class="shade" d="M36 306h178v104H36z"/><path class="paper" d="M30 300h178v104H30z"/><path class="brand" d="M30 300h44v104H30z"/><circle class="paper" cx="52" cy="352" r="11"/><path class="deep" d="M92 326h92v9H92zM92 350h62v6H92zM92 366h74v6H92z"/></g>
    </svg>
    <div class="under">
      <section class="samples" aria-labelledby="s-title">
        <h2 id="s-title">على شاشة المحل</h2>
        <p class="line"><a class="btn" href="#order">اطلب دلوقتي</a> <span class="badge">وصل النهارده</span> <a href="#sizes">جدول المقاسات</a></p>
        <label class="field">اكتب على الكارت <input value="كل سنة وانت طيب"></label>
        <p class="alert alert--ok">الطلب اتسجّل.</p>
        <p class="alert alert--danger">رقم الموبايل ناقص.</p>
      </section>
      <section class="tested" aria-labelledby="t-title">
        <h2 id="t-title">درجات اتقاس تباينها</h2>
        <table>
          <thead>
            <tr><td></td><th scope="colgroup" colspan="2">فاتح</th><th scope="colgroup" colspan="2">غامق</th></tr>
            <tr><th scope="col">الدرجة</th><th scope="col">الزرار</th><th scope="col">اللينك</th><th scope="col">الزرار</th><th scope="col">اللينك</th></tr>
          </thead>
          <tbody id="tested"></tbody>
        </table>
        <p class="note">المطلوب 4.5 أو أكتر. دوس على درجة تجرّبها.</p>
      </section>
    </div>
  </main>
</body>
</html>
~~~

~~~css css/page.css
/* ready, leave it as it is: the tool bar, the painted shop and the places. Every colour is a name from tokens.css */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--fg); font: 1.0625rem/1.7 "Segoe UI", Tahoma, system-ui, sans-serif; }
h1, h2, p { margin: 0; }
h2 { font-size: 1.4rem; }
:focus-visible { outline: 3px solid var(--fg); outline-offset: 3px; }

.bar { position: sticky; inset-block-start: 0; z-index: 1; display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 2rem; padding: 0.75rem 1.5rem; border-block-end: 1px solid var(--line); background: var(--surface); }
.bar h1 { font-size: 1.3rem; }
.pick { display: flex; flex: 1 1 20rem; align-items: center; gap: 1rem; font-weight: 600; }
.pick output { min-inline-size: 3ch; font-size: 1.3rem; font-weight: 800; font-variant-numeric: tabular-nums; }
/* the track shows every hue; it starts from the side the slider starts from (the right in Arabic) */
.pick input { flex: 1; min-inline-size: 6rem; block-size: 1.25rem; margin: 0; appearance: none; background: linear-gradient(to left in oklch longer hue, oklch(0.65 0.17 0), oklch(0.65 0.17 360)); cursor: pointer; }
.pick input::-webkit-slider-thumb { appearance: none; inline-size: 1.1rem; block-size: 2.1rem; border: 3px solid var(--surface); background: var(--fg); box-shadow: 0 0 0 2px var(--fg); }
.pick input::-moz-range-thumb { inline-size: 1.1rem; block-size: 2.1rem; border: 3px solid var(--surface); border-radius: 0; background: var(--fg); box-shadow: 0 0 0 2px var(--fg); }
.mode { padding: 0.35rem 1rem; border: 2px solid var(--fg); background: transparent; color: var(--fg); font: inherit; font-weight: 600; cursor: pointer; }
.mode[aria-pressed="true"] { background: var(--fg); color: var(--bg); }

.scene { display: block; inline-size: 100%; block-size: clamp(15rem, 36vw, 34rem); }
.brand { fill: var(--brand); } .deep { fill: var(--shop-deep); } .soft { fill: var(--brand-soft); } .paper { fill: #ffffff; } .shade { fill: rgb(0 0 0 / 0.18); }
.wall { fill: var(--shop-wall); } .trim { fill: var(--shop-trim); } .glass { fill: var(--shop-glass); } .far { fill: var(--shop-far); } .ground { fill: var(--shop-ground); }
.handle { fill: none; stroke: var(--shop-deep); stroke-width: 7; }
.sign { fill: var(--on-brand); font: 800 50px "Segoe UI", Tahoma, sans-serif; }

.under { display: grid; gap: 2.5rem; max-width: 72rem; margin-inline: auto; padding: 1.75rem 1.5rem 3rem; }
@media (min-width: 56rem) { .under { grid-template-columns: 1fr 1fr; gap: 4rem; } }
.tested table { inline-size: 100%; margin-block: 0.5rem; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.tested th, .tested td { padding: 0.35rem clamp(0.15rem, 1vw, 0.5rem); border-block-end: 1px solid var(--line); text-align: start; }
.tested button { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.2rem 0.6rem; border: 1px solid var(--line); background: transparent; color: inherit; font: inherit; font-weight: 700; cursor: pointer; }
.tested button::before { content: ""; inline-size: 1.1rem; block-size: 1.1rem; background: oklch(0.6 0.17 var(--h)); }
.note { color: var(--muted); }
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[color-studio.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. لازم يطلعلك فولدر [[color-studio]] جواه الملفات اللي في الشجرة.

**٢. اعمل ملفاتك.** من الترمنال:

~~~powershell
cd color-studio
mkdir js
ni css/tokens.css, css/samples.css, js/studio.js
code .
~~~

~~~bash
cd color-studio
mkdir js
touch css/tokens.css css/samples.css js/studio.js
code .
~~~

**٣. [[css/tokens.css]] الأول.** اكتب [[--hue: 30]] وألوان البراند، وبعدها ألوان الصفحة والمحل ([[--shop-wall]] وأخواتها، دوّر عليهم في [[css/page.css]]). غيّر الرقم بإيدك من 30 لـ 150: لو المحل كله اتدهن، يبقى تمام.

**٤. الـ slider في [[js/studio.js]]،** وبعده الوضع الغامق: نفس الـ [[--hue]] بإضاءة تانية.

**٥. قيس تلات درجات.** في DevTools اختار الزرار، ودوس على مربع اللون جنب [[color]]: هتلاقي Contrast ratio. اكتب الأرقام في [[tested]].`,
          done: R`تحريك الـ slider بيغيّر كل العينات في الثيمين من غير ما تلمس غير متغير واحد، و alerts النجاح والخطر لونها مبيتغيرش، وفيه ٣ درجات hue موثّقة في الصفحة إن كلامها 4.5:1 أو أكتر في الوضعين (من DevTools).`,
          sol: R`~~~css css/tokens.css
/* the ONE number. Everything that belongs to the brand is made from it */
:root {
  color-scheme: light;
  --hue: 30;
  --brand: oklch(0.48 0.17 var(--hue));                /* dark enough for white words on it */
  --on-brand: #ffffff;
  --brand-text: oklch(0.45 0.17 var(--hue));           /* the brand written as words on the page */
  --brand-soft: color-mix(in oklab, var(--brand) 20%, transparent);
  --ring: color-mix(in oklab, var(--brand) 20%, transparent);
  /* these have a meaning, so they never follow the brand */
  --ok-bg: #d9f2df; --ok-fg: #14532d;
  --danger-bg: #fbdedb; --danger-fg: #7f1d1d;

  --bg: #ffffff; --surface: #ffffff; --fg: #1a1d1f; --muted: #555b60; --line: #c9ced2;
  --shop-wall: #f1ece2; --shop-trim: #2b2f33; --shop-glass: #c9dde2; --shop-deep: #2b2f33; --shop-far: #dfe1e0; --shop-ground: #b9bbb8;
}
:root[data-mode="dark"] {
  color-scheme: dark;
  --brand: oklch(0.78 0.12 var(--hue));                /* the same hue, lighter and calmer */
  --on-brand: #15181a;
  --brand-text: oklch(0.80 0.12 var(--hue));
  --ok-bg: #123a22; --ok-fg: #bdf0cb;
  --danger-bg: #4d1613; --danger-fg: #fcd0cb;

  --bg: #15181a; --surface: #1d2124; --fg: #eceeee; --muted: #a9b0b4; --line: #3d4448;
  --shop-wall: #3a3d3e; --shop-trim: #101214; --shop-glass: #f3dd9c; --shop-deep: #101214; --shop-far: #23282b; --shop-ground: #0f1112;
}
~~~

~~~css css/samples.css
/* the pieces every site has, painted from the names only */
.samples { display: grid; align-content: start; justify-items: start; gap: 1rem; }
.samples a { color: var(--brand-text); }
.line { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem 1.25rem; }
.samples .btn { padding: 0.6rem 1.4rem; background: var(--brand); color: var(--on-brand); font-weight: 700; text-decoration: none; }
.badge { padding-inline: 0.75rem; background: var(--brand-soft); color: var(--brand-text); font-weight: 700; }
.field { display: grid; gap: 0.25rem; inline-size: min(100%, 22rem); font-weight: 600; }
.field input { padding: 0.55rem 0.75rem; border: 1px solid var(--muted); background: var(--bg); color: var(--fg); font: inherit; font-weight: 400; }
/* a solid line that anyone can see, and a soft glow of the same hue around it */
.field input:focus-visible { outline: 3px solid var(--brand); outline-offset: 0; box-shadow: 0 0 0 8px var(--ring); }
.alert { inline-size: min(100%, 22rem); padding: 0.5rem 1rem; border-inline-start: 5px solid; }
.alert--ok { background: var(--ok-bg); color: var(--ok-fg); }
.alert--danger { background: var(--danger-bg); color: var(--danger-fg); }
~~~

~~~js js/studio.js
const root = document.documentElement;
const hue = document.getElementById("hue");
const out = document.getElementById("hue-out");
const mode = document.getElementById("mode");

function paint(value) {
  root.style.setProperty("--hue", value);        // one variable changes, everything follows
  hue.value = value;
  out.value = value;
}
hue.addEventListener("input", () => paint(hue.value));

mode.addEventListener("click", () => {
  const dark = root.dataset.mode !== "dark";
  if (dark) root.dataset.mode = "dark"; else delete root.dataset.mode;
  mode.setAttribute("aria-pressed", dark);
});
if (matchMedia("(prefers-color-scheme: dark)").matches) mode.click();     // start the way the device is

// measured in DevTools: [hue, light button, light link, dark button, dark link]
const tested = [
  [30, 7.17, 8.13, 8.51, 9.07],
  [150, 5.82, 6.57, 9.33, 10.02],
  [230, 5.84, 6.6, 9.11, 9.8],
];
for (const [value, ...ratios] of tested) {
  const row = document.getElementById("tested").insertRow();
  const pick = document.createElement("button");
  pick.type = "button";
  pick.textContent = value;
  pick.style.setProperty("--h", value);
  pick.addEventListener("click", () => paint(value));
  const head = document.createElement("th");
  head.scope = "row";
  head.append(pick);
  row.append(head);
  for (const r of ratios) row.insertCell().textContent = r.toFixed(2);
}
~~~

~~~view 760 1500 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>استوديو الألوان</title>
  <meta name="description" content="حرّك درجة اللون، وشوف محل كامل بيتدهن بيها.">
  <link rel="stylesheet" href="css/tokens.css">
  <link rel="stylesheet" href="css/page.css">
  <link rel="stylesheet" href="css/samples.css">
  <script src="js/studio.js" defer></script>
</head>
<body>
  <header class="bar">
    <h1>استوديو الألوان</h1>
    <div class="pick">
      <label for="hue">درجة اللون</label>
      <input id="hue" type="range" min="0" max="360" value="30">
      <output id="hue-out" for="hue">30</output>
    </div>
    <button type="button" id="mode" class="mode" aria-pressed="false">الوضع الغامق</button>
  </header>
  <main>
    <!-- drawn inside the page, so it can read the page's variables -->
    <svg class="scene" viewBox="0 0 1200 430" preserveAspectRatio="xMidYMax slice" role="img" aria-label="واجهة محل وشنطة وكارت، بلون البراند">
      <path class="soft" d="M0 0h1200v372H0z"/>
      <path class="far" d="M0 120h130v252H0zM960 90h120v282H960zM1080 150h120v222h-120z"/><path class="glass" d="M24 150h34v44H24zM76 150h34v44H76zM24 218h34v44H24zM76 218h34v44H76zM984 122h30v40h-30zM1030 122h30v40h-30zM984 188h30v40h-30zM1030 188h30v40h-30zM1104 182h32v42h-32zM1152 182h32v42h-32z"/>
      <path class="ground" d="M0 372h1200v58H0z"/>
      <path class="wall" d="M230 40h490v332H230z"/><path class="trim" d="M218 28h514v16H218z"/>
      <path class="brand" d="M250 62h450v76H250z"/><text class="sign" x="475" y="116" text-anchor="middle">محل نقطة</text>
      <path class="glass" d="M262 232h250v110H262z"/><path class="trim" d="M250 342h274v12H250z"/><path class="deep" d="M548 200h124v172H548z"/><path class="glass" d="M562 214h96v96h-96z"/><circle class="paper" cx="650" cy="330" r="5"/>
      <path class="brand" d="M290 296h52v46h-52zM296 262h40v34h-40z"/><path class="paper" d="M313 262h7v80h-7z"/><path class="deep" d="M372 306h60v36h-60z"/><path class="brand" d="M398 306h8v36h-8zM372 320h60v8h-60z"/><path class="paper" d="M456 278h36v64h-36z"/><path class="brand" d="M456 300h36v12h-36z"/>
      <path class="trim" d="M250 142h450v10H250z"/><path class="brand" d="M250 150h50v62a25 25 0 0 1-50 0z"/><path class="paper" d="M300 150h50v62a25 25 0 0 1-50 0z"/><path class="brand" d="M350 150h50v62a25 25 0 0 1-50 0z"/><path class="paper" d="M400 150h50v62a25 25 0 0 1-50 0z"/><path class="brand" d="M450 150h50v62a25 25 0 0 1-50 0z"/><path class="paper" d="M500 150h50v62a25 25 0 0 1-50 0z"/><path class="brand" d="M550 150h50v62a25 25 0 0 1-50 0z"/><path class="paper" d="M600 150h50v62a25 25 0 0 1-50 0z"/><path class="brand" d="M650 150h50v62a25 25 0 0 1-50 0z"/>
      <path class="handle" d="M806 218c0-52 72-52 72 0"/><path class="brand" d="M766 214h152l14 182H752z"/><path class="shade" d="M890 214h28l14 182h-42z"/><circle class="paper" cx="828" cy="300" r="34"/>
      <g transform="rotate(-7 100 350)"><path class="shade" d="M36 306h178v104H36z"/><path class="paper" d="M30 300h178v104H30z"/><path class="brand" d="M30 300h44v104H30z"/><circle class="paper" cx="52" cy="352" r="11"/><path class="deep" d="M92 326h92v9H92zM92 350h62v6H92zM92 366h74v6H92z"/></g>
    </svg>
    <div class="under">
      <section class="samples" aria-labelledby="s-title">
        <h2 id="s-title">على شاشة المحل</h2>
        <p class="line"><a class="btn" href="#order">اطلب دلوقتي</a> <span class="badge">وصل النهارده</span> <a href="#sizes">جدول المقاسات</a></p>
        <label class="field">اكتب على الكارت <input value="كل سنة وانت طيب"></label>
        <p class="alert alert--ok">الطلب اتسجّل.</p>
        <p class="alert alert--danger">رقم الموبايل ناقص.</p>
      </section>
      <section class="tested" aria-labelledby="t-title">
        <h2 id="t-title">درجات اتقاس تباينها</h2>
        <table>
          <thead>
            <tr><td></td><th scope="colgroup" colspan="2">فاتح</th><th scope="colgroup" colspan="2">غامق</th></tr>
            <tr><th scope="col">الدرجة</th><th scope="col">الزرار</th><th scope="col">اللينك</th><th scope="col">الزرار</th><th scope="col">اللينك</th></tr>
          </thead>
          <tbody id="tested"></tbody>
        </table>
        <p class="note">المطلوب 4.5 أو أكتر. دوس على درجة تجرّبها.</p>
      </section>
    </div>
  </main>
</body>
</html>
~~~

**هتشوف إيه:** شريط فيه كل الألوان، وتحته محل بتندة مخططة وشنطة وكارت. حرّك الـ slider: الحيطان والشباك زي ما هما، وكل حاجة تبع البراند بتتدهن مع بعض. والرسالتين الخضرا والحمرا مبيتغيّروش.

**رقم واحد بيولّد كله:** ‏[[oklch]] بياخد إضاءة وتشبّع ودرجة. الإضاءة والتشبّع مكتوبين ثابتين، والدرجة من [[--hue]]. فأي درجة بتطلع غامقة بنفس المقدار تقريبًا، والكلام الأبيض عليها بيفضل مقروء. في [[hsl]] الأصفر والأزرق بنفس الأرقام واحد منهم فاتح جدًا والتاني غامق جدًا.

**لون للخلفية ولون للكلام:** ‏[[--brand]] للزرار، و [[--brand-text]] أغمق سِنّة للينك والشارة، لأن الشارة كلامها على خلفية ملوّنة مش بيضا.

**المشتق من البراند:** ‏[[--brand-soft]] و [[--ring]] هما البراند 20% والباقي شفاف. اتولّدوا منه، فبيتحركوا معاه لوحدهم. والحقل لما تقف عليه بيبقى عليه خط بلون البراند نفسه، والهالة الخفيفة حواليه زينة بس: 20% لوحدها ضعيفة ومش هتبان لكل الناس.

**النجاح والخطر برّه اللعبة:** لو البراند بقى أحمر، «غلط» لازم يفضل ليه لون معروف. قيمهم مكتوبة بإيدك، ومفيهاش [[--hue]].

**الوضع الغامق:** نفس الدرجة بإضاءة أعلى وتشبّع أهدى، والكلام على الزرار بقى غامق بدل الأبيض. زرار «الوضع الغامق» بيحط [[data-mode]] على الـ html، والباقي CSS.

**ليه الـ slider شغال في الاتجاهين:** الصفحة عربي فالصفر على اليمين، وشريط الألوان مرسوم من اليمين كمان ([[to left]]). و [[longer hue]] بتقول للمتصفح يلف الدايرة كلها: من غيرها من 0 لـ 360 نفس النقطة، والشريط هيطلع لون واحد.

**[[<output>]] برّه الـ [[<label>]]:** الرقم نتيجة مش جزء من اسم الخانة. لو حطيته جوه الـ label، قارئ الشاشة هيقرا الاسم «درجة اللون 30»، والـ validator بيعترض.

**قيس كل الدرجات مرة واحدة.** الصق ده في الـ Console والصفحة مفتوحة:

~~~js
(() => {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  // any CSS colour becomes red, green and blue by painting one pixel with it
  const rgb = css => { ctx.fillStyle = css; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contrast = (a, b) => { const [x, y] = [light(rgb(a)), light(rgb(b))].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const btn = getComputedStyle(document.querySelector(".btn")), link = getComputedStyle(document.querySelector('a[href="#sizes"]')), page = getComputedStyle(document.body);
  const rows = [];
  for (let h = 0; h <= 360; h++) {
    document.documentElement.style.setProperty("--hue", h);
    rows.push({ h, button: +contrast(btn.color, btn.backgroundColor).toFixed(2), link: +contrast(link.color, page.backgroundColor).toFixed(2) });
  }
  const least = k => rows.reduce((a, b) => (b[k] < a[k] ? b : a));
  return { leastButton: least("button"), leastLink: least("link"), at30: rows[30], at150: rows[150], at230: rows[230] };
})()
~~~

بيلف على الـ ٣٦١ درجة، وعند كل واحدة بيحسب تباين الزرار واللينك. المتصفح بيرجّع اللون مكتوب [[oklch(...)]]، فالكود بيدهن بيه بكسل واحد على [[canvas]] ويقرا منه الأحمر والأخضر والأزرق. وده اللي طلع:

| الوضع | أقل تباين للزرار | أقل تباين للينك |
|---|---|---|
| فاتح | 5.31 عند 186 | 6.01 عند 185 |
| غامق | 8.41 عند 345 | 8.98 عند 19 |

يعني مفيش درجة على الـ slider كله تنزل تحت 4.5. وخلفية الرسالتين فضلت نفس القيمة في كل الدرجات.

و axe صفر مشاكل في الوضعين على 320 و 360 و 390 و 1200.` },
        { lvl: "كبير",
          dir: "adasa",
          t: R`landing ثنائية اللغة لاستوديو تصوير متخيل «عدسة»`,
          site: 1,
          pic: "adasa",
          what: R`موقع استوديو تصوير بالعربي على [[/ar]] وبالإنجليزي على [[/en]]: عدسة بشفرات، وخدمات على شريط فيلم، وصور متعلقة على حبل بمشابك، وأسعار، وأسئلة. في النهار ورق استوديو فاتح، وفي الغامق أوضة تحميض بنور أحمر. الـ HTML والرسومات جاهزين، وعليك الشكل كله:
• [[assets/tokens.css]]: توكنز طبقتين (خام، وبعدها أسامي بالمعنى) لـ ٣ ثيمات: فاتح، وغامق، وزي الجهاز.
• [[assets/fonts.css]]: خطين woff2 من الموقع بـ [[unicode-range]] و [[swap]].
• [[assets/style.css]]: RTL و LTR بالـ logical properties، وضبط العربي ([[line-height: 1.85]] للفقرات، و [[letter-spacing: 0]]، وعناوين بـ [[clamp()]]). وهيدر زجاجي sticky ([[backdrop-filter]] ومعاه [[@supports not]])، وهيرو بـ ٣ [[radial-gradient]] وحبيبات فيلم من SVG [[feTurbulence]].
• [[assets/theme.js]]: زرار الثيم. و [[README.md]]: كل توكن واستخدامه.
بيجمع الوحدة دي مع الوحدات والمتغيرات.`,
          tree: R`adasa/ | فولدر المشروع
  ar/ | الصفحة العربي
    index.html | جاهزة | الاسم index.html جوه فولدر [[ar]] هو اللي بيخلّي الرابط [[/ar/]] من غير اسم ملف
  en/ | الصفحة الإنجليزي
    index.html | نفس الـ HTML والكلام مترجم. جاهزة
  assets/ | كل اللي الصفحتين بيشتركوا فيه | نسخة واحدة من الشكل: تعديل هنا بيظهر في اللغتين
    tokens.css | الألوان والمسافات والظلال بأسامي. انت اللي بتعمله | عايز تغيّر الهوية؟ ده الملف الوحيد
    fonts.css | تعريف ملفات الخطوط. انت اللي بتعمله
    style.css | شكل الصفحة، من التوكنز بس. انت اللي بتعمله
    theme.js | زرار الثيم. انت اللي بتعمله
    img/ | الرسومات. جاهزة
      aperture.svg | العدسة
      table.svg | صورة: سفرة
      family.svg | صورة: عيلة
      pottery.svg | صورة: فخار
      garden.svg | صورة: جنينة
    fonts/ | ملفات الخطوط ورخصها. بيتعمل لوحده بأمر [[npm run fonts]]
  README.md | جدول كل توكن واستخدامه. انت اللي بتعمله | أول ملف بيفتحه أي حد يستلم المشروع
  package.json | أسماء الخطين ونسخهم. جاهز
  tools/ | سكربتات بتساعدك ومش جزء من الموقع
    copy-fonts.mjs | بياخد ٤ ملفات خطوط من [[node_modules]]. جاهز
  .gitignore | بيقول لـ Git يسيب [[node_modules]]. جاهز`,
          ready: R`كل حاجة هنا ما عدا الأربع ملفات بتوعك في [[assets]] والـ [[README.md]]. في الـ [[<head>]] حاجتين مكتوبين جاهز: سكربت صغير بيحط الثيم المحفوظ قبل أول رسمة، و [[preload]] لخط العناوين بس، لأنه اللي بيبان في أول شاشة.

~~~html ar/index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عدسة: استوديو تصوير</title>
  <meta name="description" content="تصوير منتجات وبورتريه ومناسبات صغيرة، في الاستوديو أو عندك.">
  <link rel="alternate" hreflang="en" href="../en/">
  <link rel="icon" href="../assets/img/aperture.svg">
  <!-- the saved theme, before the first paint -->
  <script>
    (function () {
      var t = null;
      try { t = localStorage.getItem("theme"); } catch (e) {}
      if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
    })();
  </script>
  <link rel="preload" href="../assets/fonts/cairo-arabic-700-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../assets/fonts.css">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/style.css">
  <script src="../assets/theme.js" defer></script>
</head>
<body>
  <header class="header">
    <div class="wrap">
      <a class="logo" href="./"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/></svg>عدسة</a>
      <nav class="nav" aria-label="أقسام الصفحة">
        <a href="#services">الخدمات</a>
        <a href="#work">أعمالنا</a>
        <a href="#prices">الأسعار</a>
        <a href="#faq">أسئلة</a>
      </nav>
      <fieldset class="seg">
        <legend>الثيم</legend>
        <label title="فاتح"><input type="radio" name="theme" value="light" aria-label="فاتح"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></label>
        <label title="غامق"><input type="radio" name="theme" value="dark" aria-label="غامق"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg></label>
        <label title="زي الجهاز"><input type="radio" name="theme" value="system" aria-label="زي الجهاز" checked><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg></label>
      </fieldset>
      <a class="lang" href="../en/" lang="en" hreflang="en">English</a>
    </div>
  </header>
  <main>
    <section class="hero">
      <div class="wrap">
        <div>
          <h1>صور بتحكي الحكاية زي ما حصلت</h1>
          <p class="lead">تصوير منتجات وبورتريه ومناسبات صغيرة، في الاستوديو أو عندك.</p>
          <a class="btn" href="#prices">احجز جلسة<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
        </div>
        <img src="../assets/img/aperture.svg" alt="" width="540" height="540">
      </div>
    </section>

    <section class="film" id="services" aria-labelledby="h-services">
      <div class="wrap">
        <h2 id="h-services">الخدمات</h2>
        <ul class="frames">
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/></svg><h3>منتجات</h3><p>خلفية بيضا أو مشهد كامل، و ٢٠ صورة متعدّلة.</p></li>
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg><h3>بورتريه</h3><p>ساعة في الاستوديو بإضاءة ناعمة، لحد أربع أفراد.</p></li>
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/></svg><h3>مناسبات صغيرة</h3><p>خطوبة أو عيد ميلاد، ومصوّر واحد مش هتحس بيه.</p></li>
        </ul>
      </div>
    </section>

    <section class="section" id="work" aria-labelledby="h-work">
      <div class="wrap">
        <h2 id="h-work">أعمالنا</h2>
        <ul class="rope">
          <li><figure><img src="../assets/img/table.svg" alt="" width="480" height="360"><figcaption>منيو مطعم</figcaption></figure></li>
          <li><figure><img src="../assets/img/family.svg" alt="" width="480" height="360"><figcaption>عيلة من تلاتة</figcaption></figure></li>
          <li><figure><img src="../assets/img/pottery.svg" alt="" width="480" height="360"><figcaption>فخار معمول بالإيد</figcaption></figure></li>
          <li><figure><img src="../assets/img/garden.svg" alt="" width="480" height="360"><figcaption>خطوبة في جنينة</figcaption></figure></li>
        </ul>
      </div>
    </section>

    <section class="section" id="prices" aria-labelledby="h-prices">
      <div class="wrap">
        <h2 id="h-prices">الأسعار</h2>
        <ul class="prices">
          <li><h3>جلسة قصيرة</h3><p class="amount">‏١٬٥٠٠ ج.م.‏</p><p>ساعة، و ١٠ صور</p></li>
          <li><h3>يوم منتجات</h3><p class="amount">‏٤٬٥٠٠ ج.م.‏</p><p>لحد ٣٠ قطعة</p></li>
          <li><h3>مناسبة</h3><p class="amount">‏٦٬٠٠٠ ج.م.‏</p><p>٤ ساعات، وكل الصور</p></li>
        </ul>
      </div>
    </section>

    <section class="section" id="faq" aria-labelledby="h-faq">
      <div class="wrap ask">
        <h2 id="h-faq">أسئلة</h2>
        <div>
          <details><summary>بتسلّموا الصور إمتى؟</summary><p>خلال ٥ أيام شغل، على لينك تنزّل منه.</p></details>
          <details><summary>ينفع تيجوا عندي؟</summary><p>أيوه. الإضاءة والخلفية بييجوا معانا في شنطتين.</p></details>
          <details><summary>لو الصور معجبتنيش؟</summary><p>بنعيد الجلسة مرة من غير فلوس.</p></details>
        </div>
      </div>
    </section>
  </main>
  <footer class="footer"><p class="wrap">عدسة، ١٢ شارع الفن، الدور التاني</p></footer>
</body>
</html>
~~~

~~~html en/index.html
<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Adasa: photo studio</title>
  <meta name="description" content="Products, portraits and small events, in the studio or at your place.">
  <link rel="alternate" hreflang="ar" href="../ar/">
  <link rel="icon" href="../assets/img/aperture.svg">
  <!-- the saved theme, before the first paint -->
  <script>
    (function () {
      var t = null;
      try { t = localStorage.getItem("theme"); } catch (e) {}
      if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
    })();
  </script>
  <link rel="preload" href="../assets/fonts/inter-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="../assets/fonts.css">
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/style.css">
  <script src="../assets/theme.js" defer></script>
</head>
<body>
  <header class="header">
    <div class="wrap">
      <a class="logo" href="./"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/></svg>Adasa</a>
      <nav class="nav" aria-label="Page sections">
        <a href="#services">Services</a>
        <a href="#work">Work</a>
        <a href="#prices">Prices</a>
        <a href="#faq">Questions</a>
      </nav>
      <fieldset class="seg">
        <legend>Theme</legend>
        <label title="Light"><input type="radio" name="theme" value="light" aria-label="Light"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></label>
        <label title="Dark"><input type="radio" name="theme" value="dark" aria-label="Dark"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg></label>
        <label title="Device"><input type="radio" name="theme" value="system" aria-label="Device" checked><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg></label>
      </fieldset>
      <a class="lang" href="../ar/" lang="ar" hreflang="ar">عربي</a>
    </div>
  </header>
  <main>
    <section class="hero">
      <div class="wrap">
        <div>
          <h1>Photos that tell the story the way it happened</h1>
          <p class="lead">Products, portraits and small events, in the studio or at your place.</p>
          <a class="btn" href="#prices">Book a session<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
        </div>
        <img src="../assets/img/aperture.svg" alt="" width="540" height="540">
      </div>
    </section>

    <section class="film" id="services" aria-labelledby="h-services">
      <div class="wrap">
        <h2 id="h-services">Services</h2>
        <ul class="frames">
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/></svg><h3>Products</h3><p>White background or a full scene, 20 edited photos.</p></li>
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg><h3>Portraits</h3><p>One hour in the studio with soft light, up to four people.</p></li>
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/></svg><h3>Small events</h3><p>An engagement or a birthday, and one photographer you will not notice.</p></li>
        </ul>
      </div>
    </section>

    <section class="section" id="work" aria-labelledby="h-work">
      <div class="wrap">
        <h2 id="h-work">Work</h2>
        <ul class="rope">
          <li><figure><img src="../assets/img/table.svg" alt="" width="480" height="360"><figcaption>Restaurant menu</figcaption></figure></li>
          <li><figure><img src="../assets/img/family.svg" alt="" width="480" height="360"><figcaption>A family of three</figcaption></figure></li>
          <li><figure><img src="../assets/img/pottery.svg" alt="" width="480" height="360"><figcaption>Handmade pottery</figcaption></figure></li>
          <li><figure><img src="../assets/img/garden.svg" alt="" width="480" height="360"><figcaption>Garden engagement</figcaption></figure></li>
        </ul>
      </div>
    </section>

    <section class="section" id="prices" aria-labelledby="h-prices">
      <div class="wrap">
        <h2 id="h-prices">Prices</h2>
        <ul class="prices">
          <li><h3>Short session</h3><p class="amount">EGP 1,500</p><p>One hour, 10 photos</p></li>
          <li><h3>Products day</h3><p class="amount">EGP 4,500</p><p>Up to 30 pieces</p></li>
          <li><h3>Event</h3><p class="amount">EGP 6,000</p><p>4 hours, every photo</p></li>
        </ul>
      </div>
    </section>

    <section class="section" id="faq" aria-labelledby="h-faq">
      <div class="wrap ask">
        <h2 id="h-faq">Questions</h2>
        <div>
          <details><summary>When do we get the photos?</summary><p>Within 5 working days, on a link you download from.</p></details>
          <details><summary>Can you come to us?</summary><p>Yes. The lights and the background come with us in two bags.</p></details>
          <details><summary>What if I don't like them?</summary><p>We shoot again once, for free.</p></details>
        </div>
      </div>
    </section>
  </main>
  <footer class="footer"><p class="wrap">Adasa, 12 Art Street, second floor</p></footer>
</body>
</html>
~~~

~~~svg assets/img/aperture.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-270 -270 540 540" width="540" height="540">
  <circle r="268" fill="#0e0f10"/><circle r="258" fill="#232427"/><circle r="204" fill="#0e0f10"/>
  <path d="M210 0L224 0M208.8 22L215.8 22.7M205.4 43.7L212.3 45.1M199.7 64.9L206.4 67.1M191.8 85.4L198.2 88.3M181.9 105L194 112M169.9 123.4L175.6 127.5M156.1 140.5L161.3 145.2M140.5 156.1L145.2 161.3M123.4 169.9L127.5 175.6M105 181.9L112 194M85.4 191.8L88.3 198.2M64.9 199.7L67.1 206.4M43.7 205.4L45.1 212.3M22 208.8L22.7 215.8M0 210L0 224M-22 208.8L-22.7 215.8M-43.7 205.4L-45.1 212.3M-64.9 199.7L-67.1 206.4M-85.4 191.8L-88.3 198.2M-105 181.9L-112 194M-123.4 169.9L-127.5 175.6M-140.5 156.1L-145.2 161.3M-156.1 140.5L-161.3 145.2M-169.9 123.4L-175.6 127.5M-181.9 105L-194 112M-191.8 85.4L-198.2 88.3M-199.7 64.9L-206.4 67.1M-205.4 43.7L-212.3 45.1M-208.8 22L-215.8 22.7M-210 0L-224 0M-208.8 -22L-215.8 -22.7M-205.4 -43.7L-212.3 -45.1M-199.7 -64.9L-206.4 -67.1M-191.8 -85.4L-198.2 -88.3M-181.9 -105L-194 -112M-169.9 -123.4L-175.6 -127.5M-156.1 -140.5L-161.3 -145.2M-140.5 -156.1L-145.2 -161.3M-123.4 -169.9L-127.5 -175.6M-105 -181.9L-112 -194M-85.4 -191.8L-88.3 -198.2M-64.9 -199.7L-67.1 -206.4M-43.7 -205.4L-45.1 -212.3M-22 -208.8L-22.7 -215.8M0 -210L0 -224M22 -208.8L22.7 -215.8M43.7 -205.4L45.1 -212.3M64.9 -199.7L67.1 -206.4M85.4 -191.8L88.3 -198.2M105 -181.9L112 -194M123.4 -169.9L127.5 -175.6M140.5 -156.1L145.2 -161.3M156.1 -140.5L161.3 -145.2M169.9 -123.4L175.6 -127.5M181.9 -105L194 -112M191.8 -85.4L198.2 -88.3M199.7 -64.9L206.4 -67.1M205.4 -43.7L212.3 -45.1M208.8 -22L215.8 -22.7" stroke="#d9dadc" stroke-width="2"/><g fill="#f4f4f4" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="700" text-anchor="middle"><text transform="rotate(0) translate(0 -233)" >1.4</text><text transform="rotate(36) translate(0 -233)" >2</text><text transform="rotate(72) translate(0 -233)" >2.8</text><text transform="rotate(108) translate(0 -233)" >4</text><text transform="rotate(144) translate(0 -233)" fill="#ff5a4a">5.6</text><text transform="rotate(180) translate(0 -233)" >8</text><text transform="rotate(216) translate(0 -233)" >11</text><text transform="rotate(252) translate(0 -233)" >16</text><text transform="rotate(288) translate(0 -233)" >22</text><text transform="rotate(324) translate(0 -233)" >32</text></g>
  <clipPath id="h"><path d="M80.4 16.3L45.3 68.3L-16.3 80.4L-68.3 45.3L-80.4 -16.3L-45.3 -68.3L16.3 -80.4L68.3 -45.3z"/></clipPath>
  <g clip-path="url(#h)"><path d="M-100-100h200v200h-200z" fill="#ffcf70"/><circle cx="-28" cy="26" r="22" fill="#fff3d0"/><path d="M-100-34q60 26 110 6t100 0v-90h-210z" fill="#2c6e5a"/><path d="M-100-56q80 22 210-2v-60h-210z" fill="#1d4d40"/><path d="M34-34v52" stroke="#4a2f20" stroke-width="7"/><path d="M34 10c26-6 34 14 24 26s-38 14-48 2-2-26 24-28z" fill="#1d4d40"/></g>
  <path d="M45.3 68.3L-38.1 192.3A196 196 0 0 1 -162.9 109z" fill="#3b3d42" stroke="#17181a" stroke-width="2"/><path d="M-16.3 80.4L-162.9 109A196 196 0 0 1 -192.3 -38.1z" fill="#4b4e54" stroke="#17181a" stroke-width="2"/><path d="M-68.3 45.3L-192.3 -38.1A196 196 0 0 1 -109 -162.9z" fill="#5d6067" stroke="#17181a" stroke-width="2"/><path d="M-80.4 -16.3L-109 -162.9A196 196 0 0 1 38.1 -192.3z" fill="#6d7077" stroke="#17181a" stroke-width="2"/><path d="M-45.3 -68.3L38.1 -192.3A196 196 0 0 1 162.9 -109z" fill="#5d6067" stroke="#17181a" stroke-width="2"/><path d="M16.3 -80.4L162.9 -109A196 196 0 0 1 192.3 38.1z" fill="#474a50" stroke="#17181a" stroke-width="2"/><path d="M68.3 -45.3L192.3 38.1A196 196 0 0 1 109 162.9z" fill="#36383d" stroke="#17181a" stroke-width="2"/><path d="M80.4 16.3L109 162.9A196 196 0 0 1 -38.1 192.3z" fill="#2c2e32" stroke="#17181a" stroke-width="2"/><circle r="196" fill="none" stroke="#0e0f10" stroke-width="6"/>
  <path d="M-168-138A218 218 0 0 1-60-210" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/>
</svg>
~~~

~~~svg assets/img/table.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360"><path d="M0 0h480v360H0z" fill="#2a2a2a"/><path d="M0 70h480M0 160h480M0 250h480M0 330h480" stroke="#1c1c1c" stroke-width="4"/><circle cx="236" cy="196" r="140" fill="#0f0f0f" opacity=".6"/><circle cx="228" cy="184" r="138" fill="#f3f3f3"/><circle cx="228" cy="184" r="104" fill="#dcdcdc"/><path d="M150 190c0-52 60-80 104-56s58 76 14 100-118 12-118-44z" fill="#6f6f6f"/><path d="M164 186c4-36 50-56 82-38s40 54 10 72-96 8-92-34z" fill="#9b9b9b"/><path d="M196 160q22-14 40 0m-44 22q30-14 58 2m-50 20q20 8 38-2" stroke="#ececec" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M262 236c20-6 44-26 48-48 14 26-10 62-48 48zM150 142c14-24 40-30 56-26-10 20-34 30-56 26z" fill="#3b3b3b"/><circle cx="286" cy="138" r="14" fill="#f3f3f3"/><circle cx="298" cy="164" r="10" fill="#f3f3f3"/><path d="M404 60v96m-14-96v40c0 22 28 22 28 0V60m-14 96v150" stroke="#cfcfcf" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M52 62c-20 30-20 70 0 86v158" stroke="#cfcfcf" stroke-width="9" fill="none" stroke-linecap="round"/></svg>
~~~

~~~svg assets/img/family.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360"><path d="M0 0h480v360H0z" fill="#b9b9b9"/><path d="M0 0h480v300q-240 60-480 0z" fill="#d2d2d2"/><g transform="translate(150 110) scale(1.32)"><path d="M-78 190c0-70 30-104 78-104s78 34 78 104z" fill="#3a3a3a"/><path d="M-16 62h32v34c-8 12-24 12-32 0z" fill="#e2e2e2"/><ellipse cy="28" rx="40" ry="48" fill="#e2e2e2"/><path d="M-44 34c-10-56 14-74 44-74s54 18 44 74c-6-20-12-36-22-44-20 10-44 8-54 2-6 12-10 26-12 42z" fill="#2a2a2a"/><path d="M-20 26q6-6 12 0M8 26q6-6 12 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 48q13 12 26 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/></g><g transform="translate(336 96) scale(1.36)"><path d="M-78 190c0-70 30-104 78-104s78 34 78 104z" fill="#f0f0f0"/><path d="M-16 62h32v34c-8 12-24 12-32 0z" fill="#d4d4d4"/><ellipse cy="28" rx="40" ry="48" fill="#d4d4d4"/><path d="M-52 96c-12-90 0-138 52-138s64 48 52 138c-16 8-26 0-24-20 14-34 12-60 2-76-20 8-44 8-60 0-10 16-12 42 2 76 2 20-8 28-24 20z" fill="#4a4a4a"/><path d="M-20 26q6-6 12 0M8 26q6-6 12 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 48q13 12 26 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/></g><g transform="translate(242 196) scale(1)"><path d="M-78 190c0-70 30-104 78-104s78 34 78 104z" fill="#777"/><path d="M-16 62h32v34c-8 12-24 12-32 0z" fill="#ebebeb"/><ellipse cy="28" rx="40" ry="48" fill="#ebebeb"/><path d="M-42 22c-6-48 16-60 42-60s48 12 42 60c-8-16-12-24-18-28-16 8-34 8-48 0-8 6-14 14-18 28z" fill="#161616"/><path d="M-20 26q6-6 12 0M8 26q6-6 12 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 48q13 12 26 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/></g></svg>
~~~

~~~svg assets/img/pottery.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360"><path d="M0 0h480v360H0z" fill="#8c8c8c"/><path d="M0 0h200L90 270H0z" fill="#a9a9a9"/><path d="M0 268h480v92H0z" fill="#3c3c3c"/><path d="M0 268h480v14H0z" fill="#5a5a5a"/><path d="M70 270c-34-50-26-104 14-122V96h52v52c40 18 48 72 14 122z" fill="#f0f0f0"/><path d="M76 96h68v14H76z" fill="#cfcfcf"/><path d="M50 196q60 22 120 0m-122 18q62 22 124 0" stroke="#2b2b2b" stroke-width="6" fill="none"/><path d="M220 270c-20-20-26-60-22-86h108c4 26-2 66-22 86z" fill="#1f1f1f"/><path d="M194 178h116v14H194z" fill="#383838"/><path d="M216 178c-8-40 6-70 20-92 6 24 2 60-6 92zm30 0c0-46 6-80 22-104 8 34-2 72-10 104zm26 0c8-34 18-54 38-66 0 28-14 48-26 66z" fill="#d9d9d9"/><path d="M360 270c-16-30-16-60 6-78v-22h40v22c22 18 22 48 6 78z" fill="#c4c4c4"/><path d="M414 204c36-10 36 48-4 42" stroke="#c4c4c4" stroke-width="11" fill="none"/><path d="M352 230h70" stroke="#f0f0f0" stroke-width="10"/></svg>
~~~

~~~svg assets/img/garden.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360"><path d="M0 0h480v360H0z" fill="#1d1d1d"/><path d="M0 250q240-50 480 0v110H0z" fill="#333"/><path d="M60 260c-6-70 0-120-10-170M420 256c8-70 0-110 14-166" stroke="#0d0d0d" stroke-width="18"/><path d="M-20 110c0-70 70-110 130-80 40 24 20 80-30 84S-10 150-20 110zM500 100c-6-70-80-96-130-60-34 30-10 76 34 80s90 20 96-20z" fill="#0d0d0d"/><path d="M70 74q170 96 350-6" stroke="#8a8a8a" stroke-width="3" fill="none"/><circle cx="104" cy="99" r="17" fill="#fff" opacity=".18"/><circle cx="104" cy="99" r="8" fill="#fff"/><circle cx="148" cy="116" r="17" fill="#fff" opacity=".18"/><circle cx="148" cy="116" r="8" fill="#fff"/><circle cx="194" cy="126" r="17" fill="#fff" opacity=".18"/><circle cx="194" cy="126" r="8" fill="#fff"/><circle cx="242" cy="129" r="17" fill="#fff" opacity=".18"/><circle cx="242" cy="129" r="8" fill="#fff"/><circle cx="290" cy="124" r="17" fill="#fff" opacity=".18"/><circle cx="290" cy="124" r="8" fill="#fff"/><circle cx="338" cy="111" r="17" fill="#fff" opacity=".18"/><circle cx="338" cy="111" r="8" fill="#fff"/><circle cx="380" cy="95" r="17" fill="#fff" opacity=".18"/><circle cx="380" cy="95" r="8" fill="#fff"/><path d="M182 330c-4-70 6-104 34-110 26 4 32 30 34 60l-6 50z" fill="#4d4d4d"/><circle cx="214" cy="190" r="25" fill="#d9d9d9"/><path d="M188 190c-4-34 50-44 52-6-14-10-36-10-44-2z" fill="#0d0d0d"/><path d="M236 330c10-50 16-100 46-110 36 8 60 60 78 110z" fill="#f2f2f2"/><circle cx="276" cy="192" r="24" fill="#e8e8e8"/><path d="M254 184c2-28 54-28 48 14 14 26 10 46 0 56-14-20-8-44-14-60-10 0-24-2-34-10z" fill="#2b2b2b"/><path d="M226 258q18 10 34-2" stroke="#d9d9d9" stroke-width="11" stroke-linecap="round" fill="none"/></svg>
~~~

~~~json package.json
{
  "name": "adasa",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "fonts": "node tools/copy-fonts.mjs"
  },
  "devDependencies": {
    "@fontsource/cairo": "6.0.0",
    "@fontsource/inter": "6.0.1"
  }
}
~~~

~~~text .gitignore
node_modules/
~~~

~~~js tools/copy-fonts.mjs
// npm run fonts: takes the four files the site needs out of node_modules, with their licences
import { copyFileSync, mkdirSync, statSync } from "node:fs";

mkdirSync("assets/fonts", { recursive: true });
const files = {
  "cairo-arabic-400-normal.woff2": "cairo/files", "cairo-arabic-700-normal.woff2": "cairo/files",
  "inter-latin-400-normal.woff2": "inter/files", "inter-latin-700-normal.woff2": "inter/files",
};
for (const [name, from] of Object.entries(files)) {
  copyFileSync("node_modules/@fontsource/" + from + "/" + name, "assets/fonts/" + name);
  console.log(name, (statSync("assets/fonts/" + name).size / 1024).toFixed(1) + " KB");
}
copyFileSync("node_modules/@fontsource/cairo/LICENSE", "assets/fonts/Cairo-LICENSE.txt");
copyFileSync("node_modules/@fontsource/inter/LICENSE", "assets/fonts/Inter-LICENSE.txt");
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[adasa.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. محتاج Node ([[node -v]]).

**٢. هات الخطوط، واعمل ملفاتك:**

~~~powershell
cd adasa
npm install
npm run fonts
ni assets/tokens.css, assets/fonts.css, assets/style.css, assets/theme.js, README.md
code .
~~~

~~~bash
cd adasa
npm install
npm run fonts
touch assets/tokens.css assets/fonts.css assets/style.css assets/theme.js README.md
code .
~~~

**٣. افتح الموقع بـ Live Server** على [[/ar/]]. لو فتحت الملف بدبل كليك، لينك «English» هيوديك لقايمة ملفات: فتح [[index.html]] لوحده لما الرابط يخلص بـ [[/]] شغل السيرفر.

**٤. رتّب شغلك:** ‏[[tokens.css]] الأول: القيم الخام، وبعدها الأسامي للفاتح، وبعدها نفس الأسامي للغامق. وبعده [[fonts.css]]. وبعده [[style.css]] من فوق لتحت، قسم قسم، على الصفحة العربي بس. حبيبات الفيلم اللي ورا الهيرو فلتر SVG اسمه [[feTurbulence]]، ومش محتاج تحفظه. ده سطرها جاهز، حطه في [[.hero::after]]:

~~~css
background-image: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='160'%20height='160'%3E%3Cfilter%20id='n'%3E%3CfeTurbulence%20type='fractalNoise'%20baseFrequency='0.9'%20numOctaves='2'%20stitchTiles='stitch'/%3E%3C/filter%3E%3Crect%20width='100%25'%20height='100%25'%20filter='url(%23n)'/%3E%3C/svg%3E");
~~~

**٥. افتح [[/en/]].** لو كل حاجة اتقلبت لوحدها، تمام. لو حاجة فضلت مكانها، دوّر على [[left]] أو [[right]] في اللي كتبته.

**٦. ‏[[theme.js]] وبعده الـ [[README.md]].** وفي الآخر DevTools › Lighthouse › Mobile على الصفحتين.`,
          done: R`Lighthouse (Mobile) في اللغتين والثيمين: Accessibility ‏100 و Performance ‏90 أو أكتر و CLS أقل من 0.05. صفر طلبات خطوط لدومين تاني. الصفحة شغالة والـ JavaScript مقفول (الثيم من [[prefers-color-scheme]] واللغة من الـ URL). لقطة RTL مراية LTR. وفيه README بجدول: كل توكن واستخدامه.`,
          ext: R`زوّد ثيم [[prefers-contrast: more]] و [[forced-colors]] (Windows High Contrast)، واعمل صفحة style guide بتعرض التوكنز كلها، وانشرها على GitHub Pages برابط.`,
          sol: R`~~~css assets/tokens.css
/* layer 1: raw values. Nothing on the page uses these names */
:root {
  --raw-white: oklch(1 0 0);
  --raw-paper-100: oklch(0.95 0.003 60);
  --raw-paper-200: oklch(0.91 0.005 60);
  --raw-paper-400: oklch(0.78 0.006 60);
  --raw-ink-600: oklch(0.42 0.01 30);
  --raw-ink-900: oklch(0.2 0.008 30);
  --raw-film: oklch(0.16 0.004 30);
  --raw-red-50: oklch(0.95 0.016 30);
  --raw-red-200: oklch(0.81 0.07 28);
  --raw-red-400: oklch(0.7 0.19 28);
  --raw-red-600: oklch(0.48 0.18 27);
  --raw-red-700: oklch(0.38 0.115 26);
  --raw-red-800: oklch(0.29 0.095 25);
  --raw-red-900: oklch(0.23 0.07 25);
  --raw-red-950: oklch(0.165 0.045 25);
}

/* layer 2: names by meaning. The page uses ONLY these. A theme is the same names pointing at other raw values.
   [data-theme] works on any element, not only <html>: one part of a page can show the other theme */
:root, [data-theme="light"] {
  --color-bg: var(--raw-paper-200);
  --color-surface: var(--raw-white);
  --color-fg: var(--raw-ink-900);
  --color-muted: var(--raw-ink-600);
  --color-line: var(--raw-paper-400);
  --color-accent: var(--raw-red-600);
  --color-on-accent: var(--raw-white);
  --color-light-1: var(--raw-white);
  --color-light-2: var(--raw-paper-100);
  --color-light-3: oklch(0.88 0.045 28);
  --color-glass: oklch(0.91 0.005 60 / 0.72);
  --color-glass-solid: oklch(0.91 0.005 60 / 0.96);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    --color-bg: var(--raw-red-950);
    --color-surface: var(--raw-red-900);
    --color-fg: var(--raw-red-50);
    --color-muted: var(--raw-red-200);
    --color-line: var(--raw-red-700);
    --color-accent: var(--raw-red-400);
    --color-on-accent: var(--raw-red-950);
    --color-light-1: var(--raw-red-700);
    --color-light-2: var(--raw-red-900);
    --color-light-3: var(--raw-red-800);
    --color-glass: oklch(0.165 0.045 25 / 0.72);
    --color-glass-solid: oklch(0.165 0.045 25 / 0.96);
  }
}
[data-theme="dark"] {
  --color-bg: var(--raw-red-950);
  --color-surface: var(--raw-red-900);
  --color-fg: var(--raw-red-50);
  --color-muted: var(--raw-red-200);
  --color-line: var(--raw-red-700);
  --color-accent: var(--raw-red-400);
  --color-on-accent: var(--raw-red-950);
  --color-light-1: var(--raw-red-700);
  --color-light-2: var(--raw-red-900);
  --color-light-3: var(--raw-red-800);
  --color-glass: oklch(0.165 0.045 25 / 0.72);
  --color-glass-solid: oklch(0.165 0.045 25 / 0.96);
}

/* the same in every theme: the film and the prints are real things, they don't change with the room */
:root {
  --color-film: var(--raw-film);
  --color-on-film: var(--raw-paper-100);
  --color-print: var(--raw-white);
  --color-on-print: var(--raw-ink-900);

  --space-1: 0.5rem; --space-2: 1rem; --space-3: 1.5rem; --space-4: 2.5rem; --space-5: 4.5rem;
  --radius: 0.25rem;
  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.3);
  --shadow-lg: 0 16px 28px -10px rgb(0 0 0 / 0.45);
  --z-header: 10;
  --z-modal: 20;
  --ease: 0.2s cubic-bezier(0.2, 0.7, 0.2, 1);
}
~~~

~~~css assets/fonts.css
/* fonts from this site only. unicode-range: a page downloads a file only when it writes one of its letters with it */
@font-face { font-family: "Cairo"; src: url("fonts/cairo-arabic-400-normal.woff2") format("woff2"); font-weight: 400; font-display: swap; unicode-range: U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Cairo"; src: url("fonts/cairo-arabic-700-normal.woff2") format("woff2"); font-weight: 700; font-display: swap; unicode-range: U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Inter"; src: url("fonts/inter-latin-400-normal.woff2") format("woff2"); font-weight: 400; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F, U+20AC, U+2122; }
@font-face { font-family: "Inter"; src: url("fonts/inter-latin-700-normal.woff2") format("woff2"); font-weight: 700; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F, U+20AC, U+2122; }
~~~

~~~css assets/style.css
*, *::before, *::after { box-sizing: border-box; }
:root { color-scheme: light dark; }
[data-theme="light"] { color-scheme: light; }
[data-theme="dark"] { color-scheme: dark; }
body { margin: 0; background: var(--color-bg); color: var(--color-fg); }

/* each language: its font and its line height. On <html>, so everything inherits them and a heading can still set its own */
:root:lang(ar), [lang="ar"] { font-family: "Cairo", Tahoma, sans-serif; line-height: 1.85; letter-spacing: 0; }
:root:lang(en), [lang="en"] { font-family: "Inter", "Segoe UI", sans-serif; line-height: 1.6; }

h1, h2, h3, p, figure { margin: 0; }
h2 { font-size: clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem); line-height: 1.35; }
h3 { font-size: 1.25rem; line-height: 1.5; }
ul { margin: 0; padding: 0; list-style: none; }
img { display: block; max-inline-size: 100%; block-size: auto; }
:focus-visible { outline: 3px solid var(--color-accent); outline-offset: 3px; }
.wrap { max-inline-size: 72rem; margin-inline: auto; padding-inline: var(--space-3); }
.section { padding-block: var(--space-5) 0; }
.section, .film { scroll-margin-block-start: 3.5rem; }
.icon { flex: none; inline-size: 1.5rem; block-size: 1.5rem; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.icon-flip:dir(rtl) { scale: -1 1; }        /* a drawing does not turn with the page: the arrow is turned by hand */

/* the header: blurred glass where the browser can, almost solid where it can't */
.header { position: sticky; inset-block-start: 0; z-index: var(--z-header); border-block-end: 1px solid var(--color-line); background: var(--color-glass); backdrop-filter: blur(12px); }
@supports not (backdrop-filter: blur(1px)) {
  .header { background: var(--color-glass-solid); }
}
.header .wrap { display: flex; align-items: center; gap: var(--space-2); padding-block: 0.6rem; }
.header a { color: var(--color-fg); text-decoration: none; }
.logo { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 1.4rem; font-weight: 700; }
.logo .icon { inline-size: 1.9rem; block-size: 1.9rem; color: var(--color-accent); }
.nav { display: none; gap: var(--space-3); }
.nav a { transition: color var(--ease); }
.nav a:hover { color: var(--color-accent); }
.seg { display: inline-flex; margin: 0; margin-inline-start: auto; padding: 0; border: 1px solid var(--color-line); }
.seg legend { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }
.seg label { position: relative; display: grid; place-items: center; inline-size: 2.25rem; block-size: 2.25rem; }
.seg input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.seg .icon { inline-size: 1.15rem; block-size: 1.15rem; }
.seg label:has(input:checked) { background: var(--color-accent); color: var(--color-on-accent); }
.seg label:has(input:focus-visible) { outline: 3px solid var(--color-accent); outline-offset: 2px; }
/* one word in the other language: the system font, so no font file is downloaded for it */
.lang { font-family: system-ui, sans-serif; font-weight: 700; }

/* the hero: three round lights on the studio wall, and film grain over them that the mouse goes through.
   A gradient's place has no start and end, only left to right, so each direction gives its own two numbers */
.hero { --near: 72%; --far: 24%; --low: 58%; position: relative; isolation: isolate; overflow: clip;
  background:
    radial-gradient(circle at var(--near) 46%, var(--color-light-1) 0 15rem, transparent calc(15rem + 1px)),
    radial-gradient(circle at var(--far) 50%, var(--color-light-2) 0 25rem, transparent calc(25rem + 1px)),
    radial-gradient(circle at var(--low) 108%, var(--color-light-3) 0 24rem, transparent calc(24rem + 1px)),
    var(--color-bg); }
.hero:dir(ltr) { --near: 28%; --far: 76%; --low: 42%; }
.hero::after { content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0.16; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='160'%20height='160'%3E%3Cfilter%20id='n'%3E%3CfeTurbulence%20type='fractalNoise'%20baseFrequency='0.9'%20numOctaves='2'%20stitchTiles='stitch'/%3E%3C/filter%3E%3Crect%20width='100%25'%20height='100%25'%20filter='url(%23n)'/%3E%3C/svg%3E"); }
.hero .wrap { display: grid; align-items: center; gap: var(--space-4); padding-block: var(--space-4); }
.hero h1 { max-inline-size: 14ch; font-size: clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem); line-height: 1.25; }
.lead { max-inline-size: 36ch; margin-block: var(--space-2) var(--space-3); font-size: 1.2rem; }
.hero img { inline-size: min(100%, 31rem); margin-inline: auto; }
.btn { display: inline-flex; align-items: center; gap: 0.6rem; padding: 0.7rem 1.6rem; border-radius: var(--radius); background: var(--color-accent); color: var(--color-on-accent); font-size: 1.1rem; font-weight: 700; text-decoration: none; box-shadow: var(--shadow-lg); transition: translate var(--ease); }
.btn:hover { translate: 0 -2px; }

/* the services: three frames of one film, with its row of holes above and below */
.film { position: relative; padding-block: var(--space-4); background: var(--color-film); color: var(--color-on-film); }
.film::before, .film::after { content: ""; position: absolute; inset-inline: 0; block-size: 0.9rem; background: repeating-linear-gradient(90deg, transparent 0 0.6rem, var(--color-on-film) 0.6rem 1.8rem, transparent 1.8rem 2.4rem); }
.film::before { inset-block-start: 0.6rem; }
.film::after { inset-block-end: 0.6rem; }
.film h2 { padding-block: var(--space-1) var(--space-2); }
.frames { display: grid; gap: var(--space-2); padding-block-end: var(--space-1); }
.frames li { padding: var(--space-3); border: 2px solid var(--color-on-film); border-radius: var(--radius); }
.frames .icon { inline-size: 2.5rem; block-size: 2.5rem; margin-block-end: var(--space-1); stroke-width: 1.5; }

/* the work: prints hung to dry on a rope */
.rope { display: grid; gap: var(--space-3); margin-block-start: var(--space-3); border-block-start: 3px solid var(--color-fg); }
.rope figure { position: relative; margin-block-start: -0.25rem; padding: 0.6rem 0.6rem 0; background: var(--color-print); color: var(--color-on-print); box-shadow: var(--shadow-lg); rotate: -1.2deg; transform-origin: 50% 0; }
.rope li:nth-child(even) figure { rotate: 1deg; }
.rope figure::before { content: ""; position: absolute; inset-block-start: -0.8rem; inset-inline-start: calc(50% - 0.4rem); inline-size: 0.8rem; block-size: 2.4rem; border-radius: var(--radius); background: var(--color-accent); box-shadow: var(--shadow-sm); }
.rope img { inline-size: 100%; }
.rope figcaption { padding-block: 0.4rem; font-weight: 700; text-align: center; }

.prices { display: grid; gap: var(--space-3); margin-block-start: var(--space-3); }
.prices li { padding: var(--space-3); border-block-start: 6px solid var(--color-accent); background: var(--color-surface); box-shadow: var(--shadow-sm); }
.amount { font-size: clamp(2rem, 1.5rem + 1.6vw, 2.75rem); font-weight: 700; line-height: 1.5; }
.prices p:last-child { color: var(--color-muted); }

.ask { display: grid; gap: var(--space-2); }
details { border-block-end: 1px solid var(--color-line); }
summary { padding-block: var(--space-2); font-size: 1.15rem; font-weight: 700; cursor: pointer; }
details p { padding-block-end: var(--space-2); color: var(--color-muted); }
.footer { margin-block-start: var(--space-5); padding-block: var(--space-3); border-block-start: 1px solid var(--color-line); color: var(--color-muted); }

@media (min-width: 48rem) {
  .nav { display: flex; margin-inline-start: var(--space-3); }
  .frames, .prices { grid-template-columns: repeat(3, 1fr); }
  .rope { grid-template-columns: repeat(4, 1fr); gap: var(--space-2); }
  .ask { grid-template-columns: 1fr 2fr; }
}
@media (min-width: 60rem) {
  .hero .wrap { grid-template-columns: 1fr 31rem; min-block-size: 34rem; }
}
@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; }
}
~~~

~~~js assets/theme.js
// the radios: show the saved choice, then apply and save every new one
const root = document.documentElement;
const radios = document.querySelectorAll('input[name="theme"]');

let saved = "system";
try { saved = localStorage.getItem("theme") || "system"; } catch (e) {}
for (const r of radios) r.checked = r.value === saved;

function apply(value) {
  if (value === "system") delete root.dataset.theme;      // nothing on <html>: the device decides
  else root.dataset.theme = value;
  try { localStorage.setItem("theme", value); } catch (e) {}
}
for (const r of radios) r.addEventListener("change", () => apply(r.value));
~~~

~~~text README.md
# عدسة: موقع الاستوديو

الصفحة بلغتين: $__btar/$__bt و $__bten/$__bt. نفس الـ HTML، والكلام مترجم. الشكل كله في $__btassets/$__bt، والصفحتين بيقروا منه.

أول مرة بس: $__btnpm install$__bt وبعدها $__btnpm run fonts$__bt.
كده ملفات الخطوط تبقى في $__btassets/fonts$__bt.

## الألوان

الطبقة الأولى في $__bttokens.css$__bt قيم خام ($__bt--raw-red-600$__bt). الصفحة بتستخدم الطبقة التانية بس:

| التوكن | فاتح | غامق | بيتستخدم في |
|---|---|---|---|
| $__bt--color-bg$__bt | $__bt--raw-paper-200$__bt | $__bt--raw-red-950$__bt | خلفية الصفحة |
| $__bt--color-surface$__bt | $__bt--raw-white$__bt | $__bt--raw-red-900$__bt | كروت الأسعار |
| $__bt--color-fg$__bt | $__bt--raw-ink-900$__bt | $__bt--raw-red-50$__bt | الكلام، والحبل |
| $__bt--color-muted$__bt | $__bt--raw-ink-600$__bt | $__bt--raw-red-200$__bt | الكلام الهادي |
| $__bt--color-line$__bt | $__bt--raw-paper-400$__bt | $__bt--raw-red-700$__bt | الحدود |
| $__bt--color-accent$__bt | $__bt--raw-red-600$__bt | $__bt--raw-red-400$__bt | الزرار، والمشابك، وحلقة الـ focus |
| $__bt--color-on-accent$__bt | $__bt--raw-white$__bt | $__bt--raw-red-950$__bt | الكلام على الزرار |
| $__bt--color-light-1$__bt لحد $__bt--color-light-3$__bt | أبيض، ورمادي فاتح، ووردي | تلات درجات أحمر | دواير النور في الهيرو |
| $__bt--color-glass$__bt | الخلفية 72% | الخلفية 72% | الهيدر الزجاجي |
| $__bt--color-glass-solid$__bt | الخلفية 96% | الخلفية 96% | الهيدر لو المتصفح مبيعملش blur |
| $__bt--color-film$__bt و $__bt--color-on-film$__bt | أسود، وأبيض | نفسهم | شريط الخدمات |
| $__bt--color-print$__bt و $__bt--color-on-print$__bt | أبيض، وأسود | نفسهم | الصور المطبوعة |

## باقي التوكنز

| التوكن | القيمة | بيتستخدم في |
|---|---|---|
| $__bt--space-1$__bt لحد $__bt--space-5$__bt | 0.5 و 1 و 1.5 و 2.5 و 4.5 rem | كل المسافات |
| $__bt--radius$__bt | 0.25rem | الزرار والمشابك وإطارات الفيلم |
| $__bt--shadow-sm$__bt و $__bt--shadow-lg$__bt | صغير حاد، وكبير ناعم | الكروت، والحاجات المرفوعة |
| $__bt--z-header$__bt و $__bt--z-modal$__bt | 10 و 20 | الهيدر، وأي نافذة تتزوّد بعدين |
| $__bt--ease$__bt | 0.2s ومنحنى | حركة الزرار واللينكات |

## القواعد

- مفيش $__bt--raw-$__bt في $__btstyle.css$__bt.
- مفيش $__btleft$__bt ولا $__btright$__bt ولا $__bt[dir=rtl]$__bt. بيتقلب بالإيد حاجتين: السهم، وأماكن دواير النور.
- مفيش خط من موقع تاني.
~~~

~~~view 760 1200 ar/index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عدسة: استوديو تصوير</title>
  <meta name="description" content="تصوير منتجات وبورتريه ومناسبات صغيرة، في الاستوديو أو عندك.">
  <link rel="alternate" hreflang="en" href="../en/">
  <link rel="icon" href="../assets/img/aperture.svg">
  <!-- the saved theme, before the first paint -->
  <script>
    (function () {
      var t = null;
      try { t = localStorage.getItem("theme"); } catch (e) {}
      if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
    })();
  </script>
  <style>
@font-face{font-family:"Cairo";font-weight:400;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF}
@font-face{font-family:"Cairo";font-weight:700;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF}
@font-face{font-family:"Inter";font-weight:400;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0000-00FF, U+2000-206F, U+20AC, U+2122}
@font-face{font-family:"Inter";font-weight:700;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0000-00FF, U+2000-206F, U+20AC, U+2122}
</style>
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/style.css">
  <script src="../assets/theme.js" defer></script>
</head>
<body>
  <header class="header">
    <div class="wrap">
      <a class="logo" href="./"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/></svg>عدسة</a>
      <nav class="nav" aria-label="أقسام الصفحة">
        <a href="#services">الخدمات</a>
        <a href="#work">أعمالنا</a>
        <a href="#prices">الأسعار</a>
        <a href="#faq">أسئلة</a>
      </nav>
      <fieldset class="seg">
        <legend>الثيم</legend>
        <label title="فاتح"><input type="radio" name="theme" value="light" aria-label="فاتح"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></label>
        <label title="غامق"><input type="radio" name="theme" value="dark" aria-label="غامق"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg></label>
        <label title="زي الجهاز"><input type="radio" name="theme" value="system" aria-label="زي الجهاز" checked><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg></label>
      </fieldset>
      <a class="lang" href="../en/" lang="en" hreflang="en">English</a>
    </div>
  </header>
  <main>
    <section class="hero">
      <div class="wrap">
        <div>
          <h1>صور بتحكي الحكاية زي ما حصلت</h1>
          <p class="lead">تصوير منتجات وبورتريه ومناسبات صغيرة، في الاستوديو أو عندك.</p>
          <a class="btn" href="#prices">احجز جلسة<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
        </div>
        <img src="../assets/img/aperture.svg" alt="" width="540" height="540">
      </div>
    </section>

    <section class="film" id="services" aria-labelledby="h-services">
      <div class="wrap">
        <h2 id="h-services">الخدمات</h2>
        <ul class="frames">
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/></svg><h3>منتجات</h3><p>خلفية بيضا أو مشهد كامل، و ٢٠ صورة متعدّلة.</p></li>
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg><h3>بورتريه</h3><p>ساعة في الاستوديو بإضاءة ناعمة، لحد أربع أفراد.</p></li>
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/></svg><h3>مناسبات صغيرة</h3><p>خطوبة أو عيد ميلاد، ومصوّر واحد مش هتحس بيه.</p></li>
        </ul>
      </div>
    </section>

    <section class="section" id="work" aria-labelledby="h-work">
      <div class="wrap">
        <h2 id="h-work">أعمالنا</h2>
        <ul class="rope">
          <li><figure><img src="../assets/img/table.svg" alt="" width="480" height="360"><figcaption>منيو مطعم</figcaption></figure></li>
          <li><figure><img src="../assets/img/family.svg" alt="" width="480" height="360"><figcaption>عيلة من تلاتة</figcaption></figure></li>
          <li><figure><img src="../assets/img/pottery.svg" alt="" width="480" height="360"><figcaption>فخار معمول بالإيد</figcaption></figure></li>
          <li><figure><img src="../assets/img/garden.svg" alt="" width="480" height="360"><figcaption>خطوبة في جنينة</figcaption></figure></li>
        </ul>
      </div>
    </section>

    <section class="section" id="prices" aria-labelledby="h-prices">
      <div class="wrap">
        <h2 id="h-prices">الأسعار</h2>
        <ul class="prices">
          <li><h3>جلسة قصيرة</h3><p class="amount">‏١٬٥٠٠ ج.م.‏</p><p>ساعة، و ١٠ صور</p></li>
          <li><h3>يوم منتجات</h3><p class="amount">‏٤٬٥٠٠ ج.م.‏</p><p>لحد ٣٠ قطعة</p></li>
          <li><h3>مناسبة</h3><p class="amount">‏٦٬٠٠٠ ج.م.‏</p><p>٤ ساعات، وكل الصور</p></li>
        </ul>
      </div>
    </section>

    <section class="section" id="faq" aria-labelledby="h-faq">
      <div class="wrap ask">
        <h2 id="h-faq">أسئلة</h2>
        <div>
          <details><summary>بتسلّموا الصور إمتى؟</summary><p>خلال ٥ أيام شغل، على لينك تنزّل منه.</p></details>
          <details><summary>ينفع تيجوا عندي؟</summary><p>أيوه. الإضاءة والخلفية بييجوا معانا في شنطتين.</p></details>
          <details><summary>لو الصور معجبتنيش؟</summary><p>بنعيد الجلسة مرة من غير فلوس.</p></details>
        </div>
      </div>
    </section>
  </main>
  <footer class="footer"><p class="wrap">عدسة، ١٢ شارع الفن، الدور التاني</p></footer>
</body>
</html>
~~~

~~~view 760 1200 en/index.html
<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Adasa: photo studio</title>
  <meta name="description" content="Products, portraits and small events, in the studio or at your place.">
  <link rel="alternate" hreflang="ar" href="../ar/">
  <link rel="icon" href="../assets/img/aperture.svg">
  <!-- the saved theme, before the first paint -->
  <script>
    (function () {
      var t = null;
      try { t = localStorage.getItem("theme"); } catch (e) {}
      if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
    })();
  </script>
  <style>
@font-face{font-family:"Cairo";font-weight:400;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF}
@font-face{font-family:"Cairo";font-weight:700;src:url("data:font/woff2;base64,d09GMgABAAAAAAuEABAAAAAAGmgAAAsmAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGlYbgQAcgXIGYD9TVEFUQAB0EQgKpHSeIgt0AAE2AiQDgWQEIAWEBAcgDAcbjhWjoo5yUmRk/0zIhgx9DXexIm06bGK1MDw0tIO381Gnk5sez68t/Ty/zT8XHjx8F0wwEos2QKwCYxNt0sZIjMFbtG6tW+uyGn9kLIogutef3ddEE/LSwGuhRCxKIc1vQJ9zsAEHhINaIgV+5P+4X2qT5pdREQ2F600oNGbCvcs/eoeUEaUdw78bEMqqgSVkYzpHbgrlhJ2xfvd7p+9GTchjGZWx5AKHNBAq+jWxBoAAqBm3iiDki2jaNFQYMUlflDXypmMCBhaSK8SDPySIECLaGMMnY0AAKNHSMAajQj34r+3WBnBFgHuNmZ0coOve3g0cAEg0JDBwIJAiECs5nkCQiWN2n7OGHjyFEotgTEdkFA5ouypWAybjT82/Welu4LfqrO98PsQ/QbygOMt8IPpTxGlAeLe1t4I/GDhQWg6gn45AazEKhUhTINGpIlUKLvYhiAQTg8OzwsJYKHef3EUIBBwFG2LtJWEevPgI0mzJx6BRJmMZBpcmqpw8hwUYzzQD0Mn9owVVKIB3Lwx4bcq5Pg8ugbC1NT5vrwOweoxUIXgKHID+8xwAIQI6FQKAX5KI23jcummEAMYf22gEgLhTBKDORWWpESwAYGZjugomJPMJ9b+SOyaCsJWwFWwlO5md2xa07a2tHCS3vpVCZ0TwRfENv/z4ydO7FyDgEQSIaHNjLJnau64GrPUAZDZ94uoDngAUhOF4z/XbBIIjqg5KyrAxmbG6+HvuR/SNigMBZboYkAeAju1L+GKCIjGBKZKcllOEmMDXS1B8zKc8CA/s61OAVRT2IahMIpM0vQiLqLQgjEmci4oEksDx5ycIgvQkPH18CG9PkqICCP5n4Q2MjKD+rVs3+hiGNm2CvsO3nZjHxAwPhMEV/zUwGhweXg19q4aGMMLAHVixYg3qX7sSA8J6HeUthl7HN7OjFxeFKUhjRKw+0Edx7A8+wBj1j1ADz3KMJ7dy0OkERj8MfU5oOSk2bDtmtphpRyuhyYFW2dwy1aTl56WZJ6u1+SwLNWksv1PDwA5v0/B2PHgVsTDR9+wZRhjqaxZr9OVqjtEJKU38Qb7h2LPKB3Xc+6BI/Y4TOO97pNaBgzI/Ub7PzocPrx5FyHAnFs8oU6Oeq0FwBARCZ10HOpOhbwC6WYa2HdvG33Zq3w607XsQUvV8oQRZ7Rl1shbrWiyHKd7N6xHvDPFbtnQVB/l4uBT1H7lDERGmVbShmwX6FTpvwE4f492/7AQY4KCPHDt1aGQNPU6rsNd+sdZk4x71FXILtIUT4DxYYGOtd2EdGLmeBn0QYti0wMuLUw1+gPoP3Mm7w4Mj+dyI06AfgRo4tgv6dp++Hnnd+dh5uJeDcvMh3EBM+00xDW/fjq81fqUeoBFDC8LQdvGt3B6TBY18GfqY7Y2e96TdxANLmOU812vW/JgGE9ZXIQyYhQnM4gHXRLQOjMhMw8fx4M6NewebGmxVSPPtztbr7hiDx49H6k/coAbuTYvuY7Md1NMN3kw0bDt2rBJhSBmY4UbwOZ19t3HwNSyg1v2AMlbPgPty8lgGLuIRuBbXGLG+DlfX4Rqq1kCZqql6MBn6CPoeP3rMV/KEGBN1CIOgmHfpL3RM57JEpyvoKvfV94317feNWTrOTzwzWIfj8Iw5/4ML3U6jRhgdk91awufxBMWt8AetWMz9kxcLeJ5Ji0iaPlmUdVWbNj7zGBnjIYKeSgPNUknE7pEZrTsN6W/DZv8P4OD6oz4A0F8s4u0zp/dW1VStW1E2IU7TkJOrsU5Ql9uG0nTppX7lpAi3nalxVZRPScpr13H+ys+KU6vFZ+XxGFayl+EAeld1TfX5XTFv7HqNj/Z+pqHbaWDTHXRv+jdz4NrptIL0Mp8S9vfc9t1mnrx8sqOro7vbNx6AsBgbfsfI57zHfxFj/rxMin9LYs1h5SS0W1PgR7qf1qCroeddWRPU/f5X6CtxP2+/XJbAs+NWKbWmPEbVmZ4qb9DlN4mSgrPxRyKbca5XlEYUoVVIhLm/wPUrnp1GdlGQZ54eV1uX/vPO248WntgfmpXZnmoLiFV2BqRmtmeFBOYqNdqEEqHsDr2xeK6yq7y4QVpMk7yzPqTOXSYTIH/ozuQ4eW1BWU22wPEpd0JoUkZXmEqjzvHNY6NbMU8D9DN5iVCTgEcDc0N20OfOAGWsLUDekwf0tsJ6d6lFWgEEUNCEivccwtXXOi67tZ51yzhHbMvLUmgH+tfTfxdmy/81QaZutmuzuDi1tytd5xaVVqC4fV5t250kKqbaKopaqXxWYVgkq2C+bFpY0UGOUankVPMKjKub3VOzq33vZ/CKFP8r6ixaN3ezzBgdwa1bBBV0Bz3F4+ovdJdV2xK6gz59Kd4gefVUwpRdamkxZS4vMlK5ZLEonK3z3GX6RY5JqXKp5n7qhGaPjMpxypSeuueX6MJ1dJW0+g8CzM+zuyPKsqLNaq8qqqhzpscGbOWLVhcK1QHZmVmaUP2kkiOW0FW3FZpkfaesIKzGpYhy7c4nq0hh5IMMP0GBI+OnnnJRf2CeclRmF51RFgyKvqLZIqPP1T+P1ntZdHWvBr4RfEZDZ77Vk//nXC3KOklfChr7ZOxewTVELMZzxWzae3fpZ6TLHHihZrsehCPHQO3zBN1l/c271dK/998cC9n/NhK/jugpY3Lv0ONzx9DInO91+Dn8LvbEX4QSzoyFM6B7aPbQ89tfRdvMRd3wQqGyhD20Fv/h6iPYuDV04+yNmQqLPvq+fPmc5ZHyqIqg3ZUVn34i4G88it878D1zOmLTLenpaZYOpcbr2E01Zdtm4MfopLJKJWOJpkamVaalpU+fbY5DWSWV6mL4hq2UTX3jmFuQI88BDcyk5rDS3OiWHAW/VdGqNVarU1Oq4yRsBwraFDkY4O+yJSzBEZMTET4qQelfLy/u9g+oUxT71ynjw0fnRIDfhDZTE903BP9/sHzeLqM5YUlh0n7zvM+Xw3/L15SWeQxUyxIE0Oc/D4qbirXTc7+JU8cm8K83B/duz+IElHakqhtStFnW8fFlx4fAK9c+xw4cpb3fHi+uF/zs4e+X5b/HEAECABIS0Og33ym6DIWZDgZdVqIb26/rzgIqElH0G0gOpByFKIWANy912Y7wltkFGknEKcyL2kCJETY72S6CVOb8m2uaDUkA/SHfLwCSIq9c0P+SzEkpZYQtwx+ZOYuwm5B8VMxJrSnMM65RleOpUTXKwmE4KQFiRE34CVgq8eZl+JeF8AgWQgCY/VHPH89OnFvafxwm80cA8KX/+sny1uXrov/LR0XyCQoA2BgAABD4vMBD0pDd8d+DHyvZLyCo8kgqu2gQ5lJspkmkKxYjSeNlI0kuAezdogaMcpzQFqMdPJmK4wpwrNPh6i2eF3gaLMPQoDpBUu0wSrUd0uXOy24p9RUu/encltU/knC4Di/5uwf+EQWlYdWdEaLld21xjz6b3ORCcC6E6ZXA9zEAABMALm42lKXsxTXM4uRvY6pRbGA9W+0CAKt8PaxBKB/WMLi6U8MUa00NwV9fDUuKPGRjimIyBMAlhBoEFO8aEjhcMZh9bIAczVpYjWVD0+hh06SCjVU3mkmzdq3a0LSs2tn1iFKuWauDtLIzKtLOoR2/2W5CcaIpxYmVqlULWk9Q6VAlFjBZtFVRqwnXDWGs+6FV0tHLk9p+rKKlzK3Vo9dE9hykkEpsIZMJ6SukOTYFW6nEDszWSJTZxqIptp78hJAkABQNezmkiIEn2o5tFNkgWiPDLgTz1dZmcRqSAbF4TAvfSIoJAADerwMVPuGpeD/7ELEQAAA=") format("woff2");unicode-range:U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF}
@font-face{font-family:"Inter";font-weight:400;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0000-00FF, U+2000-206F, U+20AC, U+2122}
@font-face{font-family:"Inter";font-weight:700;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0000-00FF, U+2000-206F, U+20AC, U+2122}
</style>
  <link rel="stylesheet" href="../assets/tokens.css">
  <link rel="stylesheet" href="../assets/style.css">
  <script src="../assets/theme.js" defer></script>
</head>
<body>
  <header class="header">
    <div class="wrap">
      <a class="logo" href="./"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/></svg>Adasa</a>
      <nav class="nav" aria-label="Page sections">
        <a href="#services">Services</a>
        <a href="#work">Work</a>
        <a href="#prices">Prices</a>
        <a href="#faq">Questions</a>
      </nav>
      <fieldset class="seg">
        <legend>Theme</legend>
        <label title="Light"><input type="radio" name="theme" value="light" aria-label="Light"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg></label>
        <label title="Dark"><input type="radio" name="theme" value="dark" aria-label="Dark"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg></label>
        <label title="Device"><input type="radio" name="theme" value="system" aria-label="Device" checked><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg></label>
      </fieldset>
      <a class="lang" href="../ar/" lang="ar" hreflang="ar">عربي</a>
    </div>
  </header>
  <main>
    <section class="hero">
      <div class="wrap">
        <div>
          <h1>Photos that tell the story the way it happened</h1>
          <p class="lead">Products, portraits and small events, in the studio or at your place.</p>
          <a class="btn" href="#prices">Book a session<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
        </div>
        <img src="../assets/img/aperture.svg" alt="" width="540" height="540">
      </div>
    </section>

    <section class="film" id="services" aria-labelledby="h-services">
      <div class="wrap">
        <h2 id="h-services">Services</h2>
        <ul class="frames">
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/></svg><h3>Products</h3><p>White background or a full scene, 20 edited photos.</p></li>
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></svg><h3>Portraits</h3><p>One hour in the studio with soft light, up to four people.</p></li>
          <li><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M5.8 11.3 2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17"/><path d="m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7"/><path d="M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z"/></svg><h3>Small events</h3><p>An engagement or a birthday, and one photographer you will not notice.</p></li>
        </ul>
      </div>
    </section>

    <section class="section" id="work" aria-labelledby="h-work">
      <div class="wrap">
        <h2 id="h-work">Work</h2>
        <ul class="rope">
          <li><figure><img src="../assets/img/table.svg" alt="" width="480" height="360"><figcaption>Restaurant menu</figcaption></figure></li>
          <li><figure><img src="../assets/img/family.svg" alt="" width="480" height="360"><figcaption>A family of three</figcaption></figure></li>
          <li><figure><img src="../assets/img/pottery.svg" alt="" width="480" height="360"><figcaption>Handmade pottery</figcaption></figure></li>
          <li><figure><img src="../assets/img/garden.svg" alt="" width="480" height="360"><figcaption>Garden engagement</figcaption></figure></li>
        </ul>
      </div>
    </section>

    <section class="section" id="prices" aria-labelledby="h-prices">
      <div class="wrap">
        <h2 id="h-prices">Prices</h2>
        <ul class="prices">
          <li><h3>Short session</h3><p class="amount">EGP 1,500</p><p>One hour, 10 photos</p></li>
          <li><h3>Products day</h3><p class="amount">EGP 4,500</p><p>Up to 30 pieces</p></li>
          <li><h3>Event</h3><p class="amount">EGP 6,000</p><p>4 hours, every photo</p></li>
        </ul>
      </div>
    </section>

    <section class="section" id="faq" aria-labelledby="h-faq">
      <div class="wrap ask">
        <h2 id="h-faq">Questions</h2>
        <div>
          <details><summary>When do we get the photos?</summary><p>Within 5 working days, on a link you download from.</p></details>
          <details><summary>Can you come to us?</summary><p>Yes. The lights and the background come with us in two bags.</p></details>
          <details><summary>What if I don't like them?</summary><p>We shoot again once, for free.</p></details>
        </div>
      </div>
    </section>
  </main>
  <footer class="footer"><p class="wrap">Adasa, 12 Art Street, second floor</p></footer>
</body>
</html>
~~~

الخطين هنا نسخة صغيرة فيها حروف الصفحة بس، عشان المعاينة تبقى خفيفة. عندك الملفات كاملة.

**هتشوف إيه:** عدسة كبيرة شفراتها قافلة على جنينة، وعنوان وزرار. تحتهم شريط فيلم أسود بتلات كادرات، وأربع صور متعلقة على حبل بمشابك حمرا، وتلات أسعار، وتلات أسئلة بتتفتح. اختار القمر من فوق: الورق الفاتح بيبقى أوضة تحميض حمرا، وشريط الفيلم والصور زي ما هما.

**التوكنز طبقتين:** ‏[[--raw-red-600]] قيمة خام، ومحدش في الصفحة بيستخدمها. فوقها أسامي بالمعنى ([[--color-accent]])، وهي اللي في كل قاعدة. الثيم الغامق هو نفس الأسامي بتشاور على خام تاني. و [[[data-theme="dark"]]] شغال على أي عنصر مش الـ html بس، فقسم واحد يقدر ياخد الثيم التاني.

**حاجات مبتتغيرش مع الثيم:** ‏[[--color-film]] و [[--color-print]] ليهم قيمة واحدة. الفيلم أسود والصورة المطبوعة ورقها أبيض، في أي نور.

**من غير JavaScript:** لو مفيش اختيار محفوظ، [[prefers-color-scheme]] بيقرر الثيم. واللغة من الرابط نفسه، و «English» لينك عادي. والأسئلة [[<details>]] بتتفتح لوحدها. اتجرب والـ JS مقفول: الصفحتين شغالين في الثيمين. زرار الثيم بس هو اللي مبيعملش حاجة.

**الصفحة التانية مراية.** المسافة من الشمال ومن اليمين بالـ px، على عرض 1200:

| العنصر | ‏[[/ar]] شمال | ‏[[/ar]] يمين | ‏[[/en]] شمال | ‏[[/en]] يمين |
|---|---|---|---|---|
| العدسة | 48 | 656 | 656 | 48 |
| أول كادر في الفيلم | 795 | 48 | 48 | 795 |
| أول صورة على الحبل | 888 | 48 | 48 | 888 |

ده من غير ولا [[left]] ولا [[right]] ولا [[[dir=rtl]]]. حاجتين بس محتاجين إيدك: السهم، لأنه رسمة ([[scale: -1 1]] مع [[:dir(rtl)]])، ودواير النور، لأن مكان الـ gradient بيتقاس من الشمال دايمًا. فالأماكن في تلات متغيرات، و [[.hero:dir(ltr)]] بيدّيهم أرقام تانية.

**الهيرو:** تلات [[radial-gradient]]، كل واحد لونه بيخلص مرة واحدة عند حدّه، فبيطلع دايرة نور بحد واضح مش ضباب. والحبيبات [[::after]] فيه [[feTurbulence]]، فلتر SVG بيرسم نقط عشوائية. ‏[[pointer-events: none]] بيخلّي الضغط يعدّي للزرار، و [[z-index: -1]] جوه [[isolation: isolate]] بيحطها ورا الكلام وقدام خلفية الهيرو.

**الهيدر الزجاجي:** خلفية 72% و [[backdrop-filter: blur(12px)]]. من غير الـ blur الكلام اللي بيعدّي تحت الهيدر هيتلخبط مع اللينكات، فالمتصفح اللي مبيدعموش بياخد خلفية 96% من [[@supports not]].

**الخطوط:** الصفحة العربي بتنزّل ملفين Cairo بس، والإنجليزي ملفين Inter بس، ومفيش ولا طلب لدومين تاني (اتقاس). وكلمة «English» بخط الجهاز، عشان متنزّلش ملف كامل لوحدها.

**ارتفاع السطر على الـ html بس:** لو كتبت [[:lang(ar) { line-height: 1.85 }]]، هتمسك كل عنصر ووزنها أكبر من [[h1]]، فسطور العنوان الكبير هتبعد عن بعض. ‏[[:root:lang(ar)]] بيحطها على الـ html والباقي بيورثها. اتقاس: العنوان 68.8px وسطره 86px، يعني 1.25 زي ما طلبنا.

**‏[[letter-spacing: 0]] احتياطي:** شيلته والصفحة مطلعش فيها أي فرق، لأن مفيش قاعدة بتباعد الحروف. موجود عشان لو حد زوّد [[letter-spacing]] على الـ body بعدين، العربي ميتقطّعش: حروفه متوصلة.

**Lighthouse بيتغيّر من مرة لمرة.** ‏(Lighthouse 13.9.1، موبايل، Chrome 159، على جهازي):

| الصفحة | Accessibility | CLS | Performance |
|---|---|---|---|
| ‏[[/en]] | 100 | 0 | 100 كل مرة |
| ‏[[/ar]] | 100 | 0.001 | مرتين من كل تلاتة تقريبًا من 91 لـ 100، والباقي من 75 لـ 83 |

المرات الواطية كلها من رقم واحد: Total Blocking Time، يعني الوقت اللي المتصفح كان مشغول فيه. سجّلت trace للصفحة وهي بتفتح، وطلع الشغل الطويل ده من Chrome نفسه وهو بيقفل الصفحة الفاضية اللي قبلها، مش من كود الصفحة. وظهر مع الإنجليزي كمان، بس أقصر. وشيلت الخط والحبيبات واحد واحد، والرقم فضل يطلع وينزل. فلو طلعلك رقم واطي، شغّله خمس مرات وخد اللي في النص. ولو كل المرات واطية، يبقى فيه مشكلة بجد.

و axe صفر مشاكل في اللغتين والثيمين على 320 و 360 و 390 و 1200، وكل الكلام تباينه 4.5 أو أكتر.` },
        { lvl: "فكرة",
          dir: "adasa-identity",
          t: R`هوية بصرية لمشروعك انت`,
          site: 1,
          pic: "adasa-identity",
          what: R`اختار مشروع عايز تعمله (أو موقعك الشخصي)، وقرر هويته: palette بـ oklch بثيمين، وخطين (عربي ولاتيني) بأسباب الاختيار، ومقياس مسافات و radius وظلال (ظل صغير حاد + ظل كبير ناعم)، وطبقات [[z-index]] بأسامي ([[--z-header]] و [[--z-modal]])، ومدد وحركة ([[--ease]]). واعمل صفحة واحدة بتعرضهم كلهم في الثيمين والاتجاهين.
المثال هنا هوية «عدسة»، المشروع اللي فات: الصفحة مقسومة أوضتين، استوديو فاتح بالعربي وأوضة تحميض غامقة بالإنجليزي. ابني الصفحة عليها الأول، وبعدها غيّر [[tokens.css]] لهويتك، والصفحة هتعرضها لوحدها.`,
          tree: R`adasa-identity/ | فولدر المشروع
  styleguide.html | الدليل: قسم لكل نوع توكن. انت اللي بتعمله | صفحة للفريق مش للزباين، فمش اسمها index.html
  assets/ | الهوية نفسها | الفولدر ده هو اللي بيتنسخ لأي مشروع جديد
    tokens.css | كل قرارات الهوية بأسامي. جاهز بهوية «عدسة»، وفي الآخر بتكتب بتاعتك
    fonts.css | تعريف ملفات الخطين. جاهز
    style.css | شكل موقع «عدسة»، ومنه الزرار وشريط الفيلم. جاهز
    styleguide.css | شكل الدليل، من التوكنز بس. انت اللي بتعمله | لوحده عشان الموقع نفسه ميحمّلوش
    styleguide.js | حساب التباين والعد. انت اللي بتعمله
    img/ | الرسومات. جاهزة
      aperture.svg | العدسة
      table.svg | صورة: سفرة
      family.svg | صورة: عيلة
      pottery.svg | صورة: فخار
      garden.svg | صورة: جنينة
    fonts/ | ملفات الخطوط ورخصها. بيتعمل لوحده بأمر [[npm run fonts]]
  package.json | أسماء الخطين ونسخهم. جاهز
  tools/ | سكربتات بتساعدك ومش جزء من الموقع
    copy-fonts.mjs | بياخد ٤ ملفات خطوط من [[node_modules]]. جاهز
  .gitignore | بيقول لـ Git يسيب [[node_modules]]. جاهز`,
          ready: R`هوية «عدسة» كاملة، من غير صفحتها. لو عملت المشروع اللي فات، دي نفس ملفاته.

~~~css assets/tokens.css
/* layer 1: raw values. Nothing on the page uses these names */
:root {
  --raw-white: oklch(1 0 0);
  --raw-paper-100: oklch(0.95 0.003 60);
  --raw-paper-200: oklch(0.91 0.005 60);
  --raw-paper-400: oklch(0.78 0.006 60);
  --raw-ink-600: oklch(0.42 0.01 30);
  --raw-ink-900: oklch(0.2 0.008 30);
  --raw-film: oklch(0.16 0.004 30);
  --raw-red-50: oklch(0.95 0.016 30);
  --raw-red-200: oklch(0.81 0.07 28);
  --raw-red-400: oklch(0.7 0.19 28);
  --raw-red-600: oklch(0.48 0.18 27);
  --raw-red-700: oklch(0.38 0.115 26);
  --raw-red-800: oklch(0.29 0.095 25);
  --raw-red-900: oklch(0.23 0.07 25);
  --raw-red-950: oklch(0.165 0.045 25);
}

/* layer 2: names by meaning. The page uses ONLY these. A theme is the same names pointing at other raw values.
   [data-theme] works on any element, not only <html>: one part of a page can show the other theme */
:root, [data-theme="light"] {
  --color-bg: var(--raw-paper-200);
  --color-surface: var(--raw-white);
  --color-fg: var(--raw-ink-900);
  --color-muted: var(--raw-ink-600);
  --color-line: var(--raw-paper-400);
  --color-accent: var(--raw-red-600);
  --color-on-accent: var(--raw-white);
  --color-light-1: var(--raw-white);
  --color-light-2: var(--raw-paper-100);
  --color-light-3: oklch(0.88 0.045 28);
  --color-glass: oklch(0.91 0.005 60 / 0.72);
  --color-glass-solid: oklch(0.91 0.005 60 / 0.96);
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    --color-bg: var(--raw-red-950);
    --color-surface: var(--raw-red-900);
    --color-fg: var(--raw-red-50);
    --color-muted: var(--raw-red-200);
    --color-line: var(--raw-red-700);
    --color-accent: var(--raw-red-400);
    --color-on-accent: var(--raw-red-950);
    --color-light-1: var(--raw-red-700);
    --color-light-2: var(--raw-red-900);
    --color-light-3: var(--raw-red-800);
    --color-glass: oklch(0.165 0.045 25 / 0.72);
    --color-glass-solid: oklch(0.165 0.045 25 / 0.96);
  }
}
[data-theme="dark"] {
  --color-bg: var(--raw-red-950);
  --color-surface: var(--raw-red-900);
  --color-fg: var(--raw-red-50);
  --color-muted: var(--raw-red-200);
  --color-line: var(--raw-red-700);
  --color-accent: var(--raw-red-400);
  --color-on-accent: var(--raw-red-950);
  --color-light-1: var(--raw-red-700);
  --color-light-2: var(--raw-red-900);
  --color-light-3: var(--raw-red-800);
  --color-glass: oklch(0.165 0.045 25 / 0.72);
  --color-glass-solid: oklch(0.165 0.045 25 / 0.96);
}

/* the same in every theme: the film and the prints are real things, they don't change with the room */
:root {
  --color-film: var(--raw-film);
  --color-on-film: var(--raw-paper-100);
  --color-print: var(--raw-white);
  --color-on-print: var(--raw-ink-900);

  --space-1: 0.5rem; --space-2: 1rem; --space-3: 1.5rem; --space-4: 2.5rem; --space-5: 4.5rem;
  --radius: 0.25rem;
  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.3);
  --shadow-lg: 0 16px 28px -10px rgb(0 0 0 / 0.45);
  --z-header: 10;
  --z-modal: 20;
  --ease: 0.2s cubic-bezier(0.2, 0.7, 0.2, 1);
}
~~~

~~~css assets/fonts.css
/* fonts from this site only. unicode-range: a page downloads a file only when it writes one of its letters with it */
@font-face { font-family: "Cairo"; src: url("fonts/cairo-arabic-400-normal.woff2") format("woff2"); font-weight: 400; font-display: swap; unicode-range: U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Cairo"; src: url("fonts/cairo-arabic-700-normal.woff2") format("woff2"); font-weight: 700; font-display: swap; unicode-range: U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF; }
@font-face { font-family: "Inter"; src: url("fonts/inter-latin-400-normal.woff2") format("woff2"); font-weight: 400; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F, U+20AC, U+2122; }
@font-face { font-family: "Inter"; src: url("fonts/inter-latin-700-normal.woff2") format("woff2"); font-weight: 700; font-display: swap; unicode-range: U+0000-00FF, U+2000-206F, U+20AC, U+2122; }
~~~

~~~css assets/style.css
*, *::before, *::after { box-sizing: border-box; }
:root { color-scheme: light dark; }
[data-theme="light"] { color-scheme: light; }
[data-theme="dark"] { color-scheme: dark; }
body { margin: 0; background: var(--color-bg); color: var(--color-fg); }

/* each language: its font and its line height. On <html>, so everything inherits them and a heading can still set its own */
:root:lang(ar), [lang="ar"] { font-family: "Cairo", Tahoma, sans-serif; line-height: 1.85; letter-spacing: 0; }
:root:lang(en), [lang="en"] { font-family: "Inter", "Segoe UI", sans-serif; line-height: 1.6; }

h1, h2, h3, p, figure { margin: 0; }
h2 { font-size: clamp(1.75rem, 1.3rem + 1.8vw, 2.75rem); line-height: 1.35; }
h3 { font-size: 1.25rem; line-height: 1.5; }
ul { margin: 0; padding: 0; list-style: none; }
img { display: block; max-inline-size: 100%; block-size: auto; }
:focus-visible { outline: 3px solid var(--color-accent); outline-offset: 3px; }
.wrap { max-inline-size: 72rem; margin-inline: auto; padding-inline: var(--space-3); }
.section { padding-block: var(--space-5) 0; }
.section, .film { scroll-margin-block-start: 3.5rem; }
.icon { flex: none; inline-size: 1.5rem; block-size: 1.5rem; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.icon-flip:dir(rtl) { scale: -1 1; }        /* a drawing does not turn with the page: the arrow is turned by hand */

/* the header: blurred glass where the browser can, almost solid where it can't */
.header { position: sticky; inset-block-start: 0; z-index: var(--z-header); border-block-end: 1px solid var(--color-line); background: var(--color-glass); backdrop-filter: blur(12px); }
@supports not (backdrop-filter: blur(1px)) {
  .header { background: var(--color-glass-solid); }
}
.header .wrap { display: flex; align-items: center; gap: var(--space-2); padding-block: 0.6rem; }
.header a { color: var(--color-fg); text-decoration: none; }
.logo { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 1.4rem; font-weight: 700; }
.logo .icon { inline-size: 1.9rem; block-size: 1.9rem; color: var(--color-accent); }
.nav { display: none; gap: var(--space-3); }
.nav a { transition: color var(--ease); }
.nav a:hover { color: var(--color-accent); }
.seg { display: inline-flex; margin: 0; margin-inline-start: auto; padding: 0; border: 1px solid var(--color-line); }
.seg legend { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); }
.seg label { position: relative; display: grid; place-items: center; inline-size: 2.25rem; block-size: 2.25rem; }
.seg input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.seg .icon { inline-size: 1.15rem; block-size: 1.15rem; }
.seg label:has(input:checked) { background: var(--color-accent); color: var(--color-on-accent); }
.seg label:has(input:focus-visible) { outline: 3px solid var(--color-accent); outline-offset: 2px; }
/* one word in the other language: the system font, so no font file is downloaded for it */
.lang { font-family: system-ui, sans-serif; font-weight: 700; }

/* the hero: three round lights on the studio wall, and film grain over them that the mouse goes through.
   A gradient's place has no start and end, only left to right, so each direction gives its own two numbers */
.hero { --near: 72%; --far: 24%; --low: 58%; position: relative; isolation: isolate; overflow: clip;
  background:
    radial-gradient(circle at var(--near) 46%, var(--color-light-1) 0 15rem, transparent calc(15rem + 1px)),
    radial-gradient(circle at var(--far) 50%, var(--color-light-2) 0 25rem, transparent calc(25rem + 1px)),
    radial-gradient(circle at var(--low) 108%, var(--color-light-3) 0 24rem, transparent calc(24rem + 1px)),
    var(--color-bg); }
.hero:dir(ltr) { --near: 28%; --far: 76%; --low: 42%; }
.hero::after { content: ""; position: absolute; inset: 0; z-index: -1; opacity: 0.16; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20width='160'%20height='160'%3E%3Cfilter%20id='n'%3E%3CfeTurbulence%20type='fractalNoise'%20baseFrequency='0.9'%20numOctaves='2'%20stitchTiles='stitch'/%3E%3C/filter%3E%3Crect%20width='100%25'%20height='100%25'%20filter='url(%23n)'/%3E%3C/svg%3E"); }
.hero .wrap { display: grid; align-items: center; gap: var(--space-4); padding-block: var(--space-4); }
.hero h1 { max-inline-size: 14ch; font-size: clamp(2.5rem, 1.6rem + 3.6vw, 4.5rem); line-height: 1.25; }
.lead { max-inline-size: 36ch; margin-block: var(--space-2) var(--space-3); font-size: 1.2rem; }
.hero img { inline-size: min(100%, 31rem); margin-inline: auto; }
.btn { display: inline-flex; align-items: center; gap: 0.6rem; padding: 0.7rem 1.6rem; border-radius: var(--radius); background: var(--color-accent); color: var(--color-on-accent); font-size: 1.1rem; font-weight: 700; text-decoration: none; box-shadow: var(--shadow-lg); transition: translate var(--ease); }
.btn:hover { translate: 0 -2px; }

/* the services: three frames of one film, with its row of holes above and below */
.film { position: relative; padding-block: var(--space-4); background: var(--color-film); color: var(--color-on-film); }
.film::before, .film::after { content: ""; position: absolute; inset-inline: 0; block-size: 0.9rem; background: repeating-linear-gradient(90deg, transparent 0 0.6rem, var(--color-on-film) 0.6rem 1.8rem, transparent 1.8rem 2.4rem); }
.film::before { inset-block-start: 0.6rem; }
.film::after { inset-block-end: 0.6rem; }
.film h2 { padding-block: var(--space-1) var(--space-2); }
.frames { display: grid; gap: var(--space-2); padding-block-end: var(--space-1); }
.frames li { padding: var(--space-3); border: 2px solid var(--color-on-film); border-radius: var(--radius); }
.frames .icon { inline-size: 2.5rem; block-size: 2.5rem; margin-block-end: var(--space-1); stroke-width: 1.5; }

/* the work: prints hung to dry on a rope */
.rope { display: grid; gap: var(--space-3); margin-block-start: var(--space-3); border-block-start: 3px solid var(--color-fg); }
.rope figure { position: relative; margin-block-start: -0.25rem; padding: 0.6rem 0.6rem 0; background: var(--color-print); color: var(--color-on-print); box-shadow: var(--shadow-lg); rotate: -1.2deg; transform-origin: 50% 0; }
.rope li:nth-child(even) figure { rotate: 1deg; }
.rope figure::before { content: ""; position: absolute; inset-block-start: -0.8rem; inset-inline-start: calc(50% - 0.4rem); inline-size: 0.8rem; block-size: 2.4rem; border-radius: var(--radius); background: var(--color-accent); box-shadow: var(--shadow-sm); }
.rope img { inline-size: 100%; }
.rope figcaption { padding-block: 0.4rem; font-weight: 700; text-align: center; }

.prices { display: grid; gap: var(--space-3); margin-block-start: var(--space-3); }
.prices li { padding: var(--space-3); border-block-start: 6px solid var(--color-accent); background: var(--color-surface); box-shadow: var(--shadow-sm); }
.amount { font-size: clamp(2rem, 1.5rem + 1.6vw, 2.75rem); font-weight: 700; line-height: 1.5; }
.prices p:last-child { color: var(--color-muted); }

.ask { display: grid; gap: var(--space-2); }
details { border-block-end: 1px solid var(--color-line); }
summary { padding-block: var(--space-2); font-size: 1.15rem; font-weight: 700; cursor: pointer; }
details p { padding-block-end: var(--space-2); color: var(--color-muted); }
.footer { margin-block-start: var(--space-5); padding-block: var(--space-3); border-block-start: 1px solid var(--color-line); color: var(--color-muted); }

@media (min-width: 48rem) {
  .nav { display: flex; margin-inline-start: var(--space-3); }
  .frames, .prices { grid-template-columns: repeat(3, 1fr); }
  .rope { grid-template-columns: repeat(4, 1fr); gap: var(--space-2); }
  .ask { grid-template-columns: 1fr 2fr; }
}
@media (min-width: 60rem) {
  .hero .wrap { grid-template-columns: 1fr 31rem; min-block-size: 34rem; }
}
@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; }
}
~~~

~~~svg assets/img/aperture.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="-270 -270 540 540" width="540" height="540">
  <circle r="268" fill="#0e0f10"/><circle r="258" fill="#232427"/><circle r="204" fill="#0e0f10"/>
  <path d="M210 0L224 0M208.8 22L215.8 22.7M205.4 43.7L212.3 45.1M199.7 64.9L206.4 67.1M191.8 85.4L198.2 88.3M181.9 105L194 112M169.9 123.4L175.6 127.5M156.1 140.5L161.3 145.2M140.5 156.1L145.2 161.3M123.4 169.9L127.5 175.6M105 181.9L112 194M85.4 191.8L88.3 198.2M64.9 199.7L67.1 206.4M43.7 205.4L45.1 212.3M22 208.8L22.7 215.8M0 210L0 224M-22 208.8L-22.7 215.8M-43.7 205.4L-45.1 212.3M-64.9 199.7L-67.1 206.4M-85.4 191.8L-88.3 198.2M-105 181.9L-112 194M-123.4 169.9L-127.5 175.6M-140.5 156.1L-145.2 161.3M-156.1 140.5L-161.3 145.2M-169.9 123.4L-175.6 127.5M-181.9 105L-194 112M-191.8 85.4L-198.2 88.3M-199.7 64.9L-206.4 67.1M-205.4 43.7L-212.3 45.1M-208.8 22L-215.8 22.7M-210 0L-224 0M-208.8 -22L-215.8 -22.7M-205.4 -43.7L-212.3 -45.1M-199.7 -64.9L-206.4 -67.1M-191.8 -85.4L-198.2 -88.3M-181.9 -105L-194 -112M-169.9 -123.4L-175.6 -127.5M-156.1 -140.5L-161.3 -145.2M-140.5 -156.1L-145.2 -161.3M-123.4 -169.9L-127.5 -175.6M-105 -181.9L-112 -194M-85.4 -191.8L-88.3 -198.2M-64.9 -199.7L-67.1 -206.4M-43.7 -205.4L-45.1 -212.3M-22 -208.8L-22.7 -215.8M0 -210L0 -224M22 -208.8L22.7 -215.8M43.7 -205.4L45.1 -212.3M64.9 -199.7L67.1 -206.4M85.4 -191.8L88.3 -198.2M105 -181.9L112 -194M123.4 -169.9L127.5 -175.6M140.5 -156.1L145.2 -161.3M156.1 -140.5L161.3 -145.2M169.9 -123.4L175.6 -127.5M181.9 -105L194 -112M191.8 -85.4L198.2 -88.3M199.7 -64.9L206.4 -67.1M205.4 -43.7L212.3 -45.1M208.8 -22L215.8 -22.7" stroke="#d9dadc" stroke-width="2"/><g fill="#f4f4f4" font-family="Segoe UI, Arial, sans-serif" font-size="19" font-weight="700" text-anchor="middle"><text transform="rotate(0) translate(0 -233)" >1.4</text><text transform="rotate(36) translate(0 -233)" >2</text><text transform="rotate(72) translate(0 -233)" >2.8</text><text transform="rotate(108) translate(0 -233)" >4</text><text transform="rotate(144) translate(0 -233)" fill="#ff5a4a">5.6</text><text transform="rotate(180) translate(0 -233)" >8</text><text transform="rotate(216) translate(0 -233)" >11</text><text transform="rotate(252) translate(0 -233)" >16</text><text transform="rotate(288) translate(0 -233)" >22</text><text transform="rotate(324) translate(0 -233)" >32</text></g>
  <clipPath id="h"><path d="M80.4 16.3L45.3 68.3L-16.3 80.4L-68.3 45.3L-80.4 -16.3L-45.3 -68.3L16.3 -80.4L68.3 -45.3z"/></clipPath>
  <g clip-path="url(#h)"><path d="M-100-100h200v200h-200z" fill="#ffcf70"/><circle cx="-28" cy="26" r="22" fill="#fff3d0"/><path d="M-100-34q60 26 110 6t100 0v-90h-210z" fill="#2c6e5a"/><path d="M-100-56q80 22 210-2v-60h-210z" fill="#1d4d40"/><path d="M34-34v52" stroke="#4a2f20" stroke-width="7"/><path d="M34 10c26-6 34 14 24 26s-38 14-48 2-2-26 24-28z" fill="#1d4d40"/></g>
  <path d="M45.3 68.3L-38.1 192.3A196 196 0 0 1 -162.9 109z" fill="#3b3d42" stroke="#17181a" stroke-width="2"/><path d="M-16.3 80.4L-162.9 109A196 196 0 0 1 -192.3 -38.1z" fill="#4b4e54" stroke="#17181a" stroke-width="2"/><path d="M-68.3 45.3L-192.3 -38.1A196 196 0 0 1 -109 -162.9z" fill="#5d6067" stroke="#17181a" stroke-width="2"/><path d="M-80.4 -16.3L-109 -162.9A196 196 0 0 1 38.1 -192.3z" fill="#6d7077" stroke="#17181a" stroke-width="2"/><path d="M-45.3 -68.3L38.1 -192.3A196 196 0 0 1 162.9 -109z" fill="#5d6067" stroke="#17181a" stroke-width="2"/><path d="M16.3 -80.4L162.9 -109A196 196 0 0 1 192.3 38.1z" fill="#474a50" stroke="#17181a" stroke-width="2"/><path d="M68.3 -45.3L192.3 38.1A196 196 0 0 1 109 162.9z" fill="#36383d" stroke="#17181a" stroke-width="2"/><path d="M80.4 16.3L109 162.9A196 196 0 0 1 -38.1 192.3z" fill="#2c2e32" stroke="#17181a" stroke-width="2"/><circle r="196" fill="none" stroke="#0e0f10" stroke-width="6"/>
  <path d="M-168-138A218 218 0 0 1-60-210" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/>
</svg>
~~~

~~~svg assets/img/table.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360"><path d="M0 0h480v360H0z" fill="#2a2a2a"/><path d="M0 70h480M0 160h480M0 250h480M0 330h480" stroke="#1c1c1c" stroke-width="4"/><circle cx="236" cy="196" r="140" fill="#0f0f0f" opacity=".6"/><circle cx="228" cy="184" r="138" fill="#f3f3f3"/><circle cx="228" cy="184" r="104" fill="#dcdcdc"/><path d="M150 190c0-52 60-80 104-56s58 76 14 100-118 12-118-44z" fill="#6f6f6f"/><path d="M164 186c4-36 50-56 82-38s40 54 10 72-96 8-92-34z" fill="#9b9b9b"/><path d="M196 160q22-14 40 0m-44 22q30-14 58 2m-50 20q20 8 38-2" stroke="#ececec" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M262 236c20-6 44-26 48-48 14 26-10 62-48 48zM150 142c14-24 40-30 56-26-10 20-34 30-56 26z" fill="#3b3b3b"/><circle cx="286" cy="138" r="14" fill="#f3f3f3"/><circle cx="298" cy="164" r="10" fill="#f3f3f3"/><path d="M404 60v96m-14-96v40c0 22 28 22 28 0V60m-14 96v150" stroke="#cfcfcf" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M52 62c-20 30-20 70 0 86v158" stroke="#cfcfcf" stroke-width="9" fill="none" stroke-linecap="round"/></svg>
~~~

~~~svg assets/img/family.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360"><path d="M0 0h480v360H0z" fill="#b9b9b9"/><path d="M0 0h480v300q-240 60-480 0z" fill="#d2d2d2"/><g transform="translate(150 110) scale(1.32)"><path d="M-78 190c0-70 30-104 78-104s78 34 78 104z" fill="#3a3a3a"/><path d="M-16 62h32v34c-8 12-24 12-32 0z" fill="#e2e2e2"/><ellipse cy="28" rx="40" ry="48" fill="#e2e2e2"/><path d="M-44 34c-10-56 14-74 44-74s54 18 44 74c-6-20-12-36-22-44-20 10-44 8-54 2-6 12-10 26-12 42z" fill="#2a2a2a"/><path d="M-20 26q6-6 12 0M8 26q6-6 12 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 48q13 12 26 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/></g><g transform="translate(336 96) scale(1.36)"><path d="M-78 190c0-70 30-104 78-104s78 34 78 104z" fill="#f0f0f0"/><path d="M-16 62h32v34c-8 12-24 12-32 0z" fill="#d4d4d4"/><ellipse cy="28" rx="40" ry="48" fill="#d4d4d4"/><path d="M-52 96c-12-90 0-138 52-138s64 48 52 138c-16 8-26 0-24-20 14-34 12-60 2-76-20 8-44 8-60 0-10 16-12 42 2 76 2 20-8 28-24 20z" fill="#4a4a4a"/><path d="M-20 26q6-6 12 0M8 26q6-6 12 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 48q13 12 26 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/></g><g transform="translate(242 196) scale(1)"><path d="M-78 190c0-70 30-104 78-104s78 34 78 104z" fill="#777"/><path d="M-16 62h32v34c-8 12-24 12-32 0z" fill="#ebebeb"/><ellipse cy="28" rx="40" ry="48" fill="#ebebeb"/><path d="M-42 22c-6-48 16-60 42-60s48 12 42 60c-8-16-12-24-18-28-16 8-34 8-48 0-8 6-14 14-18 28z" fill="#161616"/><path d="M-20 26q6-6 12 0M8 26q6-6 12 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-13 48q13 12 26 0" stroke="#222" stroke-width="4" fill="none" stroke-linecap="round"/></g></svg>
~~~

~~~svg assets/img/pottery.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360"><path d="M0 0h480v360H0z" fill="#8c8c8c"/><path d="M0 0h200L90 270H0z" fill="#a9a9a9"/><path d="M0 268h480v92H0z" fill="#3c3c3c"/><path d="M0 268h480v14H0z" fill="#5a5a5a"/><path d="M70 270c-34-50-26-104 14-122V96h52v52c40 18 48 72 14 122z" fill="#f0f0f0"/><path d="M76 96h68v14H76z" fill="#cfcfcf"/><path d="M50 196q60 22 120 0m-122 18q62 22 124 0" stroke="#2b2b2b" stroke-width="6" fill="none"/><path d="M220 270c-20-20-26-60-22-86h108c4 26-2 66-22 86z" fill="#1f1f1f"/><path d="M194 178h116v14H194z" fill="#383838"/><path d="M216 178c-8-40 6-70 20-92 6 24 2 60-6 92zm30 0c0-46 6-80 22-104 8 34-2 72-10 104zm26 0c8-34 18-54 38-66 0 28-14 48-26 66z" fill="#d9d9d9"/><path d="M360 270c-16-30-16-60 6-78v-22h40v22c22 18 22 48 6 78z" fill="#c4c4c4"/><path d="M414 204c36-10 36 48-4 42" stroke="#c4c4c4" stroke-width="11" fill="none"/><path d="M352 230h70" stroke="#f0f0f0" stroke-width="10"/></svg>
~~~

~~~svg assets/img/garden.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 360" width="480" height="360"><path d="M0 0h480v360H0z" fill="#1d1d1d"/><path d="M0 250q240-50 480 0v110H0z" fill="#333"/><path d="M60 260c-6-70 0-120-10-170M420 256c8-70 0-110 14-166" stroke="#0d0d0d" stroke-width="18"/><path d="M-20 110c0-70 70-110 130-80 40 24 20 80-30 84S-10 150-20 110zM500 100c-6-70-80-96-130-60-34 30-10 76 34 80s90 20 96-20z" fill="#0d0d0d"/><path d="M70 74q170 96 350-6" stroke="#8a8a8a" stroke-width="3" fill="none"/><circle cx="104" cy="99" r="17" fill="#fff" opacity=".18"/><circle cx="104" cy="99" r="8" fill="#fff"/><circle cx="148" cy="116" r="17" fill="#fff" opacity=".18"/><circle cx="148" cy="116" r="8" fill="#fff"/><circle cx="194" cy="126" r="17" fill="#fff" opacity=".18"/><circle cx="194" cy="126" r="8" fill="#fff"/><circle cx="242" cy="129" r="17" fill="#fff" opacity=".18"/><circle cx="242" cy="129" r="8" fill="#fff"/><circle cx="290" cy="124" r="17" fill="#fff" opacity=".18"/><circle cx="290" cy="124" r="8" fill="#fff"/><circle cx="338" cy="111" r="17" fill="#fff" opacity=".18"/><circle cx="338" cy="111" r="8" fill="#fff"/><circle cx="380" cy="95" r="17" fill="#fff" opacity=".18"/><circle cx="380" cy="95" r="8" fill="#fff"/><path d="M182 330c-4-70 6-104 34-110 26 4 32 30 34 60l-6 50z" fill="#4d4d4d"/><circle cx="214" cy="190" r="25" fill="#d9d9d9"/><path d="M188 190c-4-34 50-44 52-6-14-10-36-10-44-2z" fill="#0d0d0d"/><path d="M236 330c10-50 16-100 46-110 36 8 60 60 78 110z" fill="#f2f2f2"/><circle cx="276" cy="192" r="24" fill="#e8e8e8"/><path d="M254 184c2-28 54-28 48 14 14 26 10 46 0 56-14-20-8-44-14-60-10 0-24-2-34-10z" fill="#2b2b2b"/><path d="M226 258q18 10 34-2" stroke="#d9d9d9" stroke-width="11" stroke-linecap="round" fill="none"/></svg>
~~~

~~~json package.json
{
  "name": "adasa-identity",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "fonts": "node tools/copy-fonts.mjs"
  },
  "devDependencies": {
    "@fontsource/cairo": "6.0.0",
    "@fontsource/inter": "6.0.1"
  }
}
~~~

~~~text .gitignore
node_modules/
~~~

~~~js tools/copy-fonts.mjs
// npm run fonts: takes the four files the site needs out of node_modules, with their licences
import { copyFileSync, mkdirSync, statSync } from "node:fs";

mkdirSync("assets/fonts", { recursive: true });
const files = {
  "cairo-arabic-400-normal.woff2": "cairo/files", "cairo-arabic-700-normal.woff2": "cairo/files",
  "inter-latin-400-normal.woff2": "inter/files", "inter-latin-700-normal.woff2": "inter/files",
};
for (const [name, from] of Object.entries(files)) {
  copyFileSync("node_modules/@fontsource/" + from + "/" + name, "assets/fonts/" + name);
  console.log(name, (statSync("assets/fonts/" + name).size / 1024).toFixed(1) + " KB");
}
copyFileSync("node_modules/@fontsource/cairo/LICENSE", "assets/fonts/Cairo-LICENSE.txt");
copyFileSync("node_modules/@fontsource/inter/LICENSE", "assets/fonts/Inter-LICENSE.txt");
~~~`,
          start: R`**١. نزّل الملفات الجاهزة وفكّها.** افتح «ملفات جاهزة» اللي فوق ونزّل [[adasa-identity.zip]]، وفكّه في المكان اللي بتحط فيه شغلك. محتاج Node ([[node -v]]).

**٢. هات الخطوط، واعمل ملفاتك:**

~~~powershell
cd adasa-identity
npm install
npm run fonts
ni styleguide.html, assets/styleguide.css, assets/styleguide.js
code .
~~~

~~~bash
cd adasa-identity
npm install
npm run fonts
touch styleguide.html assets/styleguide.css assets/styleguide.js
code .
~~~

**٣. نصّين.** في [[styleguide.html]] اعمل قسم فيه [[<div data-theme="light">]] وجنبه [[<div data-theme="dark" lang="en" dir="ltr">]]، ولوّن الاتنين من [[--color-bg]] و [[--color-fg]]. افتح الصفحة بـ Live Server: لازم تشوف نص فاتح ونص غامق.

**٤. الألوان من [[styleguide.js]]:** list فيها كل كلام وخلفيته، ولكل واحد سطر متلوّن بيهم وعليه تباينه.

**٥. المسافات والظلال والطبقات والحركة:** كل مثال عليه [[data-token]] باسم التوكن، والسكربت بيكتب القيمة جنبه.

**٦. دلوقتي هويتك انت.** افتح [[tokens.css]] وغيّر القيم الخام بس، سطر سطر، والدليل قدامك. أي ✗ يظهر، اللون ده محتاج يغمق أو يفتح. وعلى كل قسم اكتب سطر واحد: ليه اخترت ده؟`,
          done: R`أي مكوّن جديد في المشروع بيتبني من التوكنز من غير ولا قيمة hard-coded، والصفحة فيها كل توكن بمثال حي وبتباينه.`,
          ext: R`صدّر التوكنز كـ JSON، وولّد منه [[@theme]] بتاع Tailwind ومتغيرات CSS عادية بسكربت صغير، فالتعديل بيبقى في مكان واحد.`,
          sol: R`~~~html styleguide.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عدسة: دليل الهوية</title>
  <meta name="description" content="كل توكن في هوية عدسة، بمثال حي وبتباينه.">
  <link rel="icon" href="assets/img/aperture.svg">
  <link rel="stylesheet" href="assets/fonts.css">
  <link rel="stylesheet" href="assets/tokens.css">
  <link rel="stylesheet" href="assets/style.css">
  <link rel="stylesheet" href="assets/styleguide.css">
  <script src="assets/styleguide.js" defer></script>
</head>
<body>
  <header class="split cover">
    <div class="half" data-theme="light">
      <h1><span class="word">عدسة</span> دليل الهوية</h1>
    </div>
    <div class="half" data-theme="dark" lang="en" dir="ltr">
      <p><span class="word">Adasa</span> Identity guide</p>
    </div>
    <img class="lens" src="assets/img/aperture.svg" alt="" width="540" height="540">
    <button class="btn swap" type="button">بدّل النور</button>
  </header>

  <main>
    <section class="split" aria-label="الألوان">
      <div class="half" data-theme="light">
        <h2>الألوان</h2>
        <p class="why">الاستوديو رمادي، عشان الصور هي اللي تلفت. وأحمر واحد، لون لمبة التحميض.</p>
        <ul class="pairs"></ul>
      </div>
      <div class="half" data-theme="dark" lang="en" dir="ltr">
        <h2>Colours</h2>
        <p class="why">The dark theme is the darkroom: the same red, now it lights the whole room.</p>
        <ul class="pairs"></ul>
      </div>
    </section>

    <section class="split" aria-label="الخطوط">
      <div class="half" data-theme="light">
        <h2>Cairo للعربي</h2>
        <p class="why">حروفه مفتوحة، فبتتقري وهي صغيرة. وسطره واسع عشان النقط والتشكيل.</p>
        <p class="letters">ضحكة</p>
        <p class="bold">عريض 700 للعناوين والأسعار</p>
        <p>عادي 400 للكلام: الإضاءة والخلفية بييجوا معانا في شنطتين.</p>
      </div>
      <div class="half" data-theme="dark" lang="en" dir="ltr">
        <h2>Inter for English</h2>
        <p class="why">Drawn for screens, and as heavy as Cairo when they stand side by side.</p>
        <p class="letters">Smile</p>
        <p class="bold">Bold 700 for headings and prices</p>
        <p>Regular 400 for text: we bring the lights and the backdrop in two bags.</p>
      </div>
    </section>

    <section class="film" aria-labelledby="h-measures">
      <div class="wrap">
        <h2 id="h-measures">المقاسات والحركة</h2>
        <ul class="frames measures">
          <li class="wide">
            <h3>المسافات: خمسة بس</h3>
            <ul class="spaces">
              <li data-token="--space-1"><i></i></li>
              <li data-token="--space-2"><i></i></li>
              <li data-token="--space-3"><i></i></li>
              <li data-token="--space-4"><i></i></li>
              <li data-token="--space-5"><i></i></li>
            </ul>
          </li>
          <li>
            <h3>الحواف: شبه حادة</h3>
            <div class="corner" data-token="--radius"></div>
          </li>
          <li>
            <h3>الطبقات</h3>
            <div class="layers">
              <div class="layer modal" data-token="--z-modal"></div>
              <div class="layer head" data-token="--z-header"></div>
              <div class="layer page">الصفحة</div>
            </div>
          </li>
          <li class="wide">
            <h3>الظل: نايمة، ومرفوعة</h3>
            <div class="table">
              <div class="flat" data-token="--shadow-sm"></div>
              <div class="lifted" data-token="--shadow-lg"></div>
            </div>
          </li>
          <li class="wide">
            <h3>الحركة: سريعة وبتهدى في الآخر</h3>
            <button class="track" type="button" aria-label="حرّك العدسة"><img src="assets/img/aperture.svg" alt="" width="540" height="540"></button>
            <div data-token="--ease"></div>
          </li>
        </ul>
      </div>
    </section>

    <section id="cards" aria-labelledby="h-cards">
      <h2 class="wrap cards-title" id="h-cards">مكوّن جديد، من التوكنز بس</h2>
      <div class="stages">
    <div class="stage" data-theme="light">
      <article class="session">
        <img src="assets/img/family.svg" alt="" width="480" height="360">
        <h3>بورتريه عيلة</h3>
        <p class="session-note">ساعة في الاستوديو، لحد أربع أفراد.</p>
        <p class="amount">‏١٬٥٠٠ ج.م.‏</p>
        <a class="btn" href="#cards">احجز<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
      </article>
    </div>
    <div class="stage" data-theme="dark">
      <article class="session">
        <img src="assets/img/table.svg" alt="" width="480" height="360">
        <h3>صور منيو</h3>
        <p class="session-note">لحد ٣٠ طبق في يوم واحد.</p>
        <p class="amount">‏٤٬٥٠٠ ج.م.‏</p>
        <a class="btn" href="#cards">احجز<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
      </article>
    </div>
    <div class="stage" data-theme="light" lang="en" dir="ltr">
      <article class="session">
        <img src="assets/img/pottery.svg" alt="" width="480" height="360">
        <h3>Product day</h3>
        <p class="session-note">Up to 30 pieces, on white.</p>
        <p class="amount">EGP 4,500</p>
        <a class="btn" href="#cards">Book<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
      </article>
    </div>
    <div class="stage" data-theme="dark" lang="en" dir="ltr">
      <article class="session">
        <img src="assets/img/garden.svg" alt="" width="480" height="360">
        <h3>Small event</h3>
        <p class="session-note">Four hours, and every photo.</p>
        <p class="amount">EGP 6,000</p>
        <a class="btn" href="#cards">Book<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
      </article>
    </div>
      </div>
    </section>
  </main>
  <footer class="footer"><p class="wrap count" role="status"></p></footer>
</body>
</html>
~~~

~~~css assets/styleguide.css
/* the guide itself is built from the tokens too: there is no colour written in this file */
.split { position: relative; display: grid; }
.half { padding: var(--space-4) var(--space-3); background: var(--color-bg); color: var(--color-fg); }
.why { max-inline-size: 44ch; margin-block-end: var(--space-3); color: var(--color-muted); }

/* the cover: two rooms, and the lens stands on the line between them */
.cover .half { display: grid; align-content: end; min-block-size: 24rem; font-size: 1.25rem; }
.cover .half:first-child { align-content: start; }
.cover h1 { font-size: inherit; font-weight: 400; line-height: inherit; }
.word { display: block; font-size: 4.5rem; font-weight: 700; line-height: 1.3; }
.lens { position: absolute; inset: 0; inline-size: min(62vw, 17rem); margin: auto; }
.swap { position: absolute; inset-block-start: var(--space-4); inset-inline-end: var(--space-3); border: 0; font-family: inherit; cursor: pointer; }

/* a row for each pair: painted with the background token, written with the text token */
.pairs li { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0 var(--space-2); padding: var(--space-1) var(--space-2); }
.pairs .use { font-weight: 700; }
.pairs code { grid-row: 2; justify-self: start; font-size: 0.85rem; }
.pairs .ratio { grid-column: 2; grid-row: 1 / span 2; font-size: 1.5rem; font-weight: 700; }

.letters { font-size: clamp(5rem, 3rem + 8vw, 10rem); font-weight: 700; line-height: 1.5; color: var(--color-accent); }
.bold { font-size: 1.5rem; font-weight: 700; }

.measures code { display: block; font-size: 0.85rem; direction: ltr; text-align: start; }
.spaces { display: flex; flex-wrap: wrap; align-items: end; gap: var(--space-2); margin-block-start: var(--space-2); }
.frames .spaces li { padding: 0; border: 0; }
.spaces i { display: block; background: var(--color-print); }
.spaces li:nth-child(1) i { inline-size: var(--space-1); block-size: var(--space-1); }
.spaces li:nth-child(2) i { inline-size: var(--space-2); block-size: var(--space-2); }
.spaces li:nth-child(3) i { inline-size: var(--space-3); block-size: var(--space-3); }
.spaces li:nth-child(4) i { inline-size: var(--space-4); block-size: var(--space-4); }
.spaces li:nth-child(5) i { inline-size: var(--space-5); block-size: var(--space-5); }
.corner { display: grid; place-items: center; block-size: var(--space-5); margin-block-start: var(--space-2); border-radius: var(--radius); background: var(--color-print); color: var(--color-on-print); }
.table { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-3); margin-block-start: var(--space-2); padding: var(--space-3); background: var(--color-bg); }
.flat, .lifted { padding: var(--space-3) var(--space-1); background: var(--color-print); color: var(--color-on-print); }
.flat { box-shadow: var(--shadow-sm); }
.lifted { box-shadow: var(--shadow-lg); }

/* in the HTML the modal comes first and the page last: only the z-index puts them in the right order */
.layers { position: relative; isolation: isolate; block-size: 11rem; margin-block-start: var(--space-2); }
.layer { position: absolute; padding: var(--space-1); box-shadow: var(--shadow-lg); }
.page { inset: 0; display: grid; align-content: end; background: var(--color-print); color: var(--color-on-print); }
.head { z-index: var(--z-header); inset: 0 0 auto; background: var(--color-accent); color: var(--color-on-accent); }
.modal { z-index: var(--z-modal); inset: 3.75rem 15% auto; background: var(--color-film); color: var(--color-on-film); }

.track { position: relative; display: block; inline-size: 100%; block-size: 5rem; margin-block: var(--space-2); padding: 0; border: 0; border-block-end: 3px solid var(--color-on-film); background: none; cursor: pointer; }
.track img { position: absolute; inset-block-end: 0; inset-inline-start: 0; inline-size: 4.5rem; transition: inset-inline-start var(--ease); }
.track.end img { inset-inline-start: calc(100% - 4.5rem); }

/* the new component */
.cards-title { padding-block: var(--space-4) var(--space-3); }
.stages { display: grid; }
.stage { padding: var(--space-4) var(--space-3); background: var(--color-bg); color: var(--color-fg); }
.session { display: grid; gap: 0 var(--space-3); max-inline-size: 32rem; margin-inline: auto; padding: var(--space-2); border-block-start: 6px solid var(--color-accent); background: var(--color-surface); box-shadow: var(--shadow-sm); }
.session img { inline-size: 100%; margin-block-end: var(--space-2); }
.session-note { color: var(--color-muted); }
.session .btn { justify-self: start; margin-block-start: var(--space-1); }
.count { font-weight: 700; }

@media (min-width: 48rem) {
  .split, .stages { grid-template-columns: 1fr 1fr; }
  .half { padding: var(--space-5) var(--space-4); }
  .cover .half, .cover .half:first-child { align-content: center; min-block-size: 42rem; }
  .word { font-size: min(8.8vw, 10rem); }
  .lens { inline-size: min(34vw, 27rem); }
  .swap { inset-block: auto var(--space-4); inset-inline: 0; justify-self: center; }
  .measures { grid-template-columns: 1fr 1fr; }
  .measures .wide { grid-column: span 2; }
}
@media (min-width: 60rem) {
  .measures { grid-template-columns: repeat(4, 1fr); }
  .session { grid-template-columns: 12rem 1fr; }
  .session img { grid-row: 1 / span 5; margin: 0; }
}
~~~

~~~js assets/styleguide.js
// [text, background, what it is for in Arabic, in English]. A colour that is never text sits on its own as the background
const pairs = [
  ["--color-fg", "--color-bg", "الكلام على الصفحة", "Text on the page"],
  ["--color-muted", "--color-bg", "الكلام الهادي", "Quiet text"],
  ["--color-accent", "--color-bg", "اللينك تحت الماوس", "A link under the mouse"],
  ["--color-on-accent", "--color-accent", "الزرار", "The button"],
  ["--color-fg", "--color-surface", "الكارت", "A card"],
  ["--color-muted", "--color-surface", "كلام هادي في الكارت", "Quiet text on a card"],
  ["--color-fg", "--color-light-1", "دايرة النور الأولى", "The first light"],
  ["--color-fg", "--color-light-2", "دايرة النور التانية", "The second light"],
  ["--color-fg", "--color-light-3", "دايرة النور التالتة", "The third light"],
  ["--color-fg", "--color-glass", "الهيدر الزجاجي", "The glass header"],
  ["--color-fg", "--color-glass-solid", "الهيدر من غير blur", "The header with no blur"],
  ["--color-on-film", "--color-film", "شريط الفيلم", "The film"],
  ["--color-on-print", "--color-print", "الصورة المطبوعة", "A print"],
  ["--color-fg", "--color-line", "الحدود", "Lines"],
];
const shown = new Set();

// paint the colours over each other on one pixel, then read its red, green and blue
const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
function pixel(...colours) {
  for (const c of colours) { ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); }
  return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
}
function light(rgb) {
  const [r, g, b] = rgb.map(v => v / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function el(tag, className, text) {
  const e = document.createElement(tag);
  e.className = className;
  e.textContent = text;
  return e;
}

function drawPairs() {
  for (const list of document.querySelectorAll(".pairs")) {
    const style = getComputedStyle(list), value = name => style.getPropertyValue(name).trim();
    const english = list.closest("[lang]").lang === "en";
    list.replaceChildren(...pairs.map(([text, back, ar, en]) => {
      const n = contrast(pixel(value("--color-bg"), value(back), value(text)), pixel(value("--color-bg"), value(back)));
      const li = document.createElement("li");
      li.style.cssText = $__btbackground: var($__{back}); color: var($__{text})$__bt;
      const code = el("code", "", text + " / " + back);
      code.dir = "ltr";
      li.append(el("span", "use", english ? en : ar), code, el("span", "ratio", n.toFixed(1) + (n >= 4.5 ? " ✓" : " ✗")));
      shown.add(text).add(back);
      return li;
    }));
  }
}

// every example that isn't a pair: write the token's name and its value next to it
for (const box of document.querySelectorAll("[data-token]")) {
  const name = box.dataset.token;
  box.append(el("code", "", name), el("code", "", getComputedStyle(box).getPropertyValue(name)));
  shown.add(name);
}
drawPairs();

// is there a token in tokens.css with no example here?
const all = new Set();
for (const sheet of document.styleSheets) {
  let rules = [];
  try { rules = sheet.cssRules; } catch (e) {}          // opened by a double click: the browser doesn't let a script read the files
  for (const rule of rules) for (const name of rule.style || []) if (/^--(?!raw-|near|far|low)/.test(name)) all.add(name);
}
const missing = [...all].filter(name => !shown.has(name));
document.querySelector(".count").textContent = !all.size
  ? "افتح الصفحة بـ Live Server عشان التوكنز تتعد."
  : missing.length ? "توكنز من غير مثال: " + missing.join(" ، ")
  : $__bt$__{all.size} توكن، وكل واحد له مثال هنا.$__bt;

// the two rooms exchange their light
document.querySelector(".swap").addEventListener("click", () => {
  for (const half of document.querySelectorAll(".half, .stage")) half.dataset.theme = half.dataset.theme === "dark" ? "light" : "dark";
  drawPairs();
});
document.querySelector(".track").addEventListener("click", e => e.currentTarget.classList.toggle("end"));
~~~

~~~view 760 1200 styleguide.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>عدسة: دليل الهوية</title>
  <meta name="description" content="كل توكن في هوية عدسة، بمثال حي وبتباينه.">
  <link rel="icon" href="assets/img/aperture.svg">
  <style>
@font-face{font-family:"Cairo";font-weight:400;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF}
@font-face{font-family:"Cairo";font-weight:700;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0020, U+0600-06FF, U+0750-077F, U+08A0-08FF, U+200C-200F, U+FB50-FDFF, U+FE70-FEFF}
@font-face{font-family:"Inter";font-weight:400;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0000-00FF, U+2000-206F, U+20AC, U+2122}
@font-face{font-family:"Inter";font-weight:700;src:url("data:font/woff2;base64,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") format("woff2");unicode-range:U+0000-00FF, U+2000-206F, U+20AC, U+2122}
</style>
  <link rel="stylesheet" href="assets/tokens.css">
  <link rel="stylesheet" href="assets/style.css">
  <link rel="stylesheet" href="assets/styleguide.css">
  <script src="assets/styleguide.js" defer></script>
</head>
<body>
  <header class="split cover">
    <div class="half" data-theme="light">
      <h1><span class="word">عدسة</span> دليل الهوية</h1>
    </div>
    <div class="half" data-theme="dark" lang="en" dir="ltr">
      <p><span class="word">Adasa</span> Identity guide</p>
    </div>
    <img class="lens" src="assets/img/aperture.svg" alt="" width="540" height="540">
    <button class="btn swap" type="button">بدّل النور</button>
  </header>

  <main>
    <section class="split" aria-label="الألوان">
      <div class="half" data-theme="light">
        <h2>الألوان</h2>
        <p class="why">الاستوديو رمادي، عشان الصور هي اللي تلفت. وأحمر واحد، لون لمبة التحميض.</p>
        <ul class="pairs"></ul>
      </div>
      <div class="half" data-theme="dark" lang="en" dir="ltr">
        <h2>Colours</h2>
        <p class="why">The dark theme is the darkroom: the same red, now it lights the whole room.</p>
        <ul class="pairs"></ul>
      </div>
    </section>

    <section class="split" aria-label="الخطوط">
      <div class="half" data-theme="light">
        <h2>Cairo للعربي</h2>
        <p class="why">حروفه مفتوحة، فبتتقري وهي صغيرة. وسطره واسع عشان النقط والتشكيل.</p>
        <p class="letters">ضحكة</p>
        <p class="bold">عريض 700 للعناوين والأسعار</p>
        <p>عادي 400 للكلام: الإضاءة والخلفية بييجوا معانا في شنطتين.</p>
      </div>
      <div class="half" data-theme="dark" lang="en" dir="ltr">
        <h2>Inter for English</h2>
        <p class="why">Drawn for screens, and as heavy as Cairo when they stand side by side.</p>
        <p class="letters">Smile</p>
        <p class="bold">Bold 700 for headings and prices</p>
        <p>Regular 400 for text: we bring the lights and the backdrop in two bags.</p>
      </div>
    </section>

    <section class="film" aria-labelledby="h-measures">
      <div class="wrap">
        <h2 id="h-measures">المقاسات والحركة</h2>
        <ul class="frames measures">
          <li class="wide">
            <h3>المسافات: خمسة بس</h3>
            <ul class="spaces">
              <li data-token="--space-1"><i></i></li>
              <li data-token="--space-2"><i></i></li>
              <li data-token="--space-3"><i></i></li>
              <li data-token="--space-4"><i></i></li>
              <li data-token="--space-5"><i></i></li>
            </ul>
          </li>
          <li>
            <h3>الحواف: شبه حادة</h3>
            <div class="corner" data-token="--radius"></div>
          </li>
          <li>
            <h3>الطبقات</h3>
            <div class="layers">
              <div class="layer modal" data-token="--z-modal"></div>
              <div class="layer head" data-token="--z-header"></div>
              <div class="layer page">الصفحة</div>
            </div>
          </li>
          <li class="wide">
            <h3>الظل: نايمة، ومرفوعة</h3>
            <div class="table">
              <div class="flat" data-token="--shadow-sm"></div>
              <div class="lifted" data-token="--shadow-lg"></div>
            </div>
          </li>
          <li class="wide">
            <h3>الحركة: سريعة وبتهدى في الآخر</h3>
            <button class="track" type="button" aria-label="حرّك العدسة"><img src="assets/img/aperture.svg" alt="" width="540" height="540"></button>
            <div data-token="--ease"></div>
          </li>
        </ul>
      </div>
    </section>

    <section id="cards" aria-labelledby="h-cards">
      <h2 class="wrap cards-title" id="h-cards">مكوّن جديد، من التوكنز بس</h2>
      <div class="stages">
    <div class="stage" data-theme="light">
      <article class="session">
        <img src="assets/img/family.svg" alt="" width="480" height="360">
        <h3>بورتريه عيلة</h3>
        <p class="session-note">ساعة في الاستوديو، لحد أربع أفراد.</p>
        <p class="amount">‏١٬٥٠٠ ج.م.‏</p>
        <a class="btn" href="#cards">احجز<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
      </article>
    </div>
    <div class="stage" data-theme="dark">
      <article class="session">
        <img src="assets/img/table.svg" alt="" width="480" height="360">
        <h3>صور منيو</h3>
        <p class="session-note">لحد ٣٠ طبق في يوم واحد.</p>
        <p class="amount">‏٤٬٥٠٠ ج.م.‏</p>
        <a class="btn" href="#cards">احجز<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
      </article>
    </div>
    <div class="stage" data-theme="light" lang="en" dir="ltr">
      <article class="session">
        <img src="assets/img/pottery.svg" alt="" width="480" height="360">
        <h3>Product day</h3>
        <p class="session-note">Up to 30 pieces, on white.</p>
        <p class="amount">EGP 4,500</p>
        <a class="btn" href="#cards">Book<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
      </article>
    </div>
    <div class="stage" data-theme="dark" lang="en" dir="ltr">
      <article class="session">
        <img src="assets/img/garden.svg" alt="" width="480" height="360">
        <h3>Small event</h3>
        <p class="session-note">Four hours, and every photo.</p>
        <p class="amount">EGP 6,000</p>
        <a class="btn" href="#cards">Book<svg class="icon icon-flip" aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
      </article>
    </div>
      </div>
    </section>
  </main>
  <footer class="footer"><p class="wrap count" role="status"></p></footer>
</body>
</html>
~~~

الخطين هنا نسخة صغيرة فيها حروف الصفحة بس، عشان المعاينة تبقى خفيفة. عندك الملفات كاملة.

**هتشوف إيه:** عدسة كبيرة واقفة على الخط بين أوضتين: استوديو فاتح مكتوب بالعربي، وأوضة تحميض حمرا بالإنجليزي. تحتها كل لون متلوّن بيه سطر وعليه رقم تباينه، وبعده الخطين، وبعده شريط فيلم فيه المسافات والحواف والطبقات والظل والحركة. وفي الآخر كارت حجز في ٤ نسخ. دوس «بدّل النور»: الأوضتين بيبدّلوا الثيم، والأرقام بتتحسب من جديد.

**قرارات هوية «عدسة»، وسبب كل واحد:**

| القرار | السبب |
|---|---|
| رمادي استوديو، وأحمر واحد | الصور هي اللي تلفت. والأحمر لون لمبة أوضة التحميض |
| الغامق أحمر مش أسود | نفس المكان والنور مطفي، مش موقع تاني |
| ‏Cairo للعربي | حروفه مفتوحة وبتتقري وهي صغيرة |
| ‏Inter للإنجليزي | مرسوم للشاشات، وتُقله قريب من Cairo |
| خمس مسافات بس | قرار أقل، والصفحة كلها على نفس الإيقاع |
| ظل صغير حاد، وظل كبير ناعم | واحد لحاجة نايمة على الورق، وواحد لحاجة مرفوعة |
| ‏[[--z-header: 10]] و [[--z-modal: 20]] | بينهم مكان لو احتجت طبقة، ومحدش هيكتب 9999 |

**الثيمين في نفس الصفحة:** ده شغال لأن [[tokens.css]] كاتب [[[data-theme="dark"]]] من غير [[:root]] قبلها، فأي [[div]] يقدر ياخدها. وخد بالك: لازم الـ [[div]] نفسه ياخد [[background]] و [[color]]. الـ [[color]] بيتورث من فوق كقيمة محسوبة، فلو سبته هيفضل لون الثيم التاني.

**كل سطر هو المثال:** سطر «الزرار» خلفيته [[--color-accent]] وكلامه [[--color-on-accent]]. لو الاتنين مش مقريين مع بعض هتشوفها بعينك قبل ما تقرا الرقم.

**التباين محسوب من الألوان الحقيقية:** [[getComputedStyle]] بيقرا قيمة التوكن جوه النص ده بالذات. القيمة مكتوبة [[oklch(...)]]، فالسكربت بيدهن بيها بكسل واحد على [[canvas]] ويقرا منه الأحمر والأخضر والأزرق، وبعدها المعادلة. واللون الشفاف (الزجاج) بيتدهن فوق خلفية الصفحة الأول.

| الكلام والخلفية | فاتح | غامق |
|---|---|---|
| ‏[[--color-fg]] على [[--color-bg]] | 13.8 | 16.8 |
| ‏[[--color-muted]] على [[--color-bg]] | 6.5 | 10.5 |
| ‏[[--color-accent]] على [[--color-bg]] | 5.5 | 6.7 |
| ‏[[--color-on-accent]] على [[--color-accent]] | 7.2 | 6.7 |

أقل رقم في الدليل كله 5.5، والمطلوب 4.5.

**الدليل بيمسك الغلط:** جرّبت حاجتين في [[tokens.css]]. فتّحت [[--raw-ink-600]] من 0.42 لـ 0.62: الكلام الهادي بقى ‎2.8 ✗ على الصفحة و ‎3.7 ✗ على الكارت. وزوّدت [[--space-6]] من غير مثال: آخر سطر في الصفحة قال «توكنز من غير مثال: ‎--space-6». السكربت بيلف على كل قاعدة في ملفات الـ CSS ويلم أسامي التوكنز، ويقارنها باللي اتعرض. ده محتاج Live Server: لو فتحت الملف بدبل كليك، المتصفح مبيسيبش السكربت يقرا ملفات الـ CSS.

**الطبقات مكتوبة بالعكس قصدًا:** في الـ HTML النافذة الأول وبعدها الهيدر وبعدهم الصفحة. من غير [[z-index]] الصفحة كانت هتغطي الاتنين. و [[isolation: isolate]] على الصندوق بيخلّي الأرقام دي تتقارن جواه بس.

**المكوّن الجديد:** كارت الحجز ([[.session]]) مكنش في موقع «عدسة». اتبنى من التوكنز، فاشتغل في الثيمين والاتجاهين من أول مرة. ومفيش ولا لون مكتوب في [[styleguide.css]]. دوّر فيه على [[#]] أو [[oklch]] أو [[rgb]]: صفر.

و axe صفر مشاكل قبل ما تبدّل النور وبعده، على 320 و 360 و 390 و 1200، ومفيش حاجة خارجة برّه الشاشة لحد 1536.` }
      ],
      items: [
        {
          cmd: "dark mode",
          ref: [
            { t: "next-themes (GitHub)", url: "https://github.com/pacocoursey/next-themes" },
            { t: "Tailwind CSS: Dark mode", url: "https://tailwindcss.com/docs/dark-mode" },
            { t: "MDN: color-scheme", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/color-scheme" },
            { t: "MDN: prefers-color-scheme", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme" },
          ],
          title: "وضع غامق بزرار ومن غير وميض",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** الجهاز على dark، و [[localStorage.theme]] فيه [[light]]، والـ CSS فيه [[@custom-variant dark (&:where(.dark, .dark *));]]. خلفية [[<body className="bg-white dark:bg-gray-950">]] هتبقى إيه؟ وهتبقى إيه لو مسحت سطر [[@custom-variant]]؟ اكتب الإجابتين، وبعدين جرّب من DevTools › Rendering › Emulate CSS media feature [[prefers-color-scheme]].`, done: R`كتبت أبيض في الأولى (الكلاس [[light]] اللي على html هو اللي بيحكم مش الجهاز)، وغامق في التانية (من غير السطر [[dark:]] بيرجع يسمع للجهاز ويتجاهل الزرار)، والتجربة طابقت الاتنين.`, sol: R`~~~css in.css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl" class="light">
<head><meta charset="utf-8"><title>مين بيحكم؟</title><link rel="stylesheet" href="out.css"></head>
<body class="bg-white dark:bg-gray-950">الخلفية</body>
</html>
~~~

**الحالة الأولى (السطر موجود):** [[@custom-variant dark]] بيغيّر معنى [[dark:]] من «إعداد الجهاز» لـ «فيه كلاس [[.dark]] على العنصر أو على أب ليه». الـ html عليه [[light]] مش [[dark]]، فالقاعدة مبتتطبقش، والخلفية بيضا رغم إن الجهاز غامق.

**الحالة التانية (السطر ممسوح):** [[dark:]] بترجع للافتراضي: [[@media (prefers-color-scheme: dark)]]. الجهاز غامق، فالخلفية غامقة، والكلاس [[light]] ملوش أي تأثير. يعني زرار الثيم بقى ملوش لازمة.

**الغلطة الشائعة:** تعمل زرار ثيم، وتجرّب على جهاز فاتح فيبان شغال، لأنك بتقلب ناحية واحدة بس. جرّب والجهاز غامق والاختيار فاتح.

~~~text الناتج
الجهاز dark ، و html عليه class="light"

بـ @custom-variant:   rgb(255, 255, 255)           أبيض
من غيره:              oklch(0.13 0.028 261.692)    غامق
~~~

~~~view 120 120 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl" class="light">
<head><meta charset="utf-8"><title>مين بيحكم؟</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-gray-950:oklch(13% .028 261.692);--color-white:#fff;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.bg-white{background-color:var(--color-white)}.dark\:bg-gray-950:where(.dark,.dark *){background-color:var(--color-gray-950)}}
</style></head>
<body class="bg-white dark:bg-gray-950">الخلفية</body>
</html>
~~~` },
            { lvl: 'تطبيق', t: R`**ابني:** صفحة HTML عادية من غير Tailwind ولا React: كل الألوان توكنز في [[:root]] ([[--bg]] و [[--surface]] و [[--fg]] و [[--muted]] و [[--brand]] و [[--line]])، و [[:root[data-theme="dark"]]] بيعيد تعريفهم هما بس، ومعاهم [[color-scheme]] في الاتنين. زرار [[role="switch"]] بـ [[aria-checked]] بيبدّل ويحفظ في localStorage جوه [[try/catch]].`, done: R`مفيش ولا لون (hex أو [[rgb(]] أو [[oklch(]]) برا بلوكات التوكنز، والزرار بيقلب الصفحة كلها ومعاها الـ scrollbar وحقل input، وقارئ الشاشة (أو Accessibility pane في DevTools) بيقول switch و on/off. ولو فتحتها في نافذة Incognito والكوكيز متقفلة (localStorage بيرمي error) الصفحة لسه بتشتغل والزرار بيقلب، بس مش بيفتكر.`, sol: R`~~~live 600 620 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>توكنز الثيم</title>
<style>
  :root {
    color-scheme: light;
    --bg: #f8fafc;
    --surface: #ffffff;
    --fg: #0f172a;
    --muted: #475569;
    --brand: #0f766e;
    --line: #cbd5e1;
  }
  :root[data-theme="dark"] {
    color-scheme: dark;
    --bg: #0b1120;
    --surface: #1e293b;
    --fg: #f1f5f9;
    --muted: #94a3b8;
    --brand: #2dd4bf;
    --line: #475569;
  }
  body { margin: 0; padding: 1.5rem; font-family: system-ui, sans-serif; background: var(--bg); color: var(--fg); }
  .card { max-width: 28rem; margin-block-start: 1rem; padding: 1.5rem; border: 1px solid var(--line); border-radius: .75rem; background: var(--surface); }
  .card p { color: var(--muted); }
  .card a { color: var(--brand); }
  input { display: block; width: 100%; box-sizing: border-box; padding: .5rem; }
  #theme { min-block-size: 2.75rem; padding-inline: 1rem; border: 1px solid var(--line); border-radius: .5rem; background: var(--surface); color: var(--fg); font: inherit; }
</style>
</head>
<body>
<main>
  <h1>الإعدادات</h1>
  <button id="theme" type="button" role="switch" aria-checked="false">الوضع الغامق</button>
  <section class="card">
    <h2>حسابك</h2>
    <p>غيّر بياناتك من هنا.</p>
    <label for="name">الاسم</label>
    <input id="name" value="سارة">
    <p><a href="#help">محتاج مساعدة؟</a></p>
  </section>
  <div style="height: 150vh"></div>
</main>
<script>
  const root = document.documentElement;
  const btn = document.getElementById("theme");

  function read() {
    try { return localStorage.getItem("theme"); } catch { return null; }
  }
  function save(value) {
    try { localStorage.setItem("theme", value); } catch { /* مفيش تخزين: الزرار يشتغل برضه */ }
  }
  function apply(dark) {
    root.dataset.theme = dark ? "dark" : "light";
    btn.setAttribute("aria-checked", String(dark));
  }

  apply(read() === "dark");
  btn.addEventListener("click", () => {
    const dark = btn.getAttribute("aria-checked") !== "true";
    apply(dark);
    save(dark ? "dark" : "light");
  });
$__lt/script>
</body>
</html>
~~~

**ليه شغال:**

- كل لون متعرّف مرتين بس: في [[:root]] و [[:root[data-theme="dark"]]]. باقي الـ CSS بيقول [[var(--bg)]] ومبيعرفش فيه كام ثيم.
- [[color-scheme]] بيقول للمتصفح يرسم حاجاته هو بالثيم ده: الـ scrollbar وحقول الـ input والـ checkbox. من غيره تبقى صفحة غامقة وفيها input أبيض.
- [[role="switch"]] مع [[aria-checked]]: القارئ بيقول «switch، on». والزرار الحقيقي بيجيب Tab و Enter و Space ببلاش.
- [[try/catch]] حوالين كل وصول لـ localStorage: في بعض إعدادات الخصوصية مجرد قراية [[localStorage]] بترمي [[SecurityError]]، ومن غيره السكربت كله يقف والزرار يموت.

**الغلطة الشائعة:** تقرا [[localStorage]] من غير [[try]]، لأنه مبيقعش عندك أبدًا. جرّبها بإنك تعرّف [[localStorage]] يرمي error قبل سكربت الصفحة.

~~~text الناتج
فاتح:  data-theme=light ، background rgb(248, 250, 252) ، color-scheme light
       input rgb(255, 255, 255) ، aria-checked false

بعد الضغط:
غامق:  data-theme=dark ، background rgb(11, 17, 32) ، color-scheme dark
       input rgb(59, 59, 59) (اتغيّر من color-scheme لوحده)

بعد reload: لسه dark
ariaSnapshot:  - switch "الوضع الغامق" [checked]
grep على ألوان برا بلوكات التوكنز: صفر
axe: صفر في الوضعين ، وعلى 360 مفيش scroll أفقي

localStorage بيرمي SecurityError:
الزرار قلب لـ dark ، وبعد reload رجع light (بيشتغل بس مش بيفتكر)
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الثيم بيتحط في [[useEffect]] بعد ما الصفحة تترسم: [[document.documentElement.classList.toggle("dark", localStorage.theme === "dark")]]. اختار dark واعمل refresh: الصفحة بتفتح بيضا لحظة وبعدين تغمق. صلّحه من غير next-themes: سكربت inline صغير في أول الـ [[<head>]] بيعمل نفس السطر قبل الرسم، وبيرجع لـ [[matchMedia("(prefers-color-scheme: dark)")]] لو مفيش اختيار.`, done: R`في DevTools › Performance مع CPU 4x slowdown و Screenshots شغالة، أول frame فيه محتوى غامق ومفيش ولا frame أبيض. وفي View Source السكربت قبل أي [[<link rel="stylesheet">]].`, sol: R`~~~live 150 150 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<script>
  (function () {
    let stored = null;
    try { stored = localStorage.getItem("theme"); } catch {}
    const dark = stored ? stored === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  })();
$__lt/script>
<title>بعد</title>
<style>
  body { margin: 0; min-height: 100vh; background: #fff; color: #111; font: 2rem system-ui; }
  .dark body { background: #0b1120; color: #f1f5f9; }
</style>
</head>
<body>
<main><h1>الصفحة</h1></main>
</body>
</html>
~~~

**ليه الوميض بيحصل:** [[useEffect]] بيشتغل بعد أول رسم. المتصفح بيرسم الصفحة بيضا، وبعدين الكود يحط [[.dark]]. وأي صفحة جاية من السيرفر هتعمل كده، لأن السيرفر مش عارف اختيار المستخدم.

**التصليح:** سكربت inline في أول [[<head>]]. السكربتات اللي من غير [[defer]] بتوقّف قراية الـ HTML، فالمتصفح مبيرسمش حاجة لحد ما يخلص. السكربت لازم يبقى inline: لو ملف خارجي، هتستنى الشبكة قبل أول رسم.

**المنطق:** لو فيه اختيار محفوظ خده، ولو مفيش اسأل [[matchMedia]].

**في React:** ضيف [[suppressHydrationWarning]] على [[<html>]]، لأن الكلاس اتغيّر قبل hydration.

**الغلطة الشائعة:** تحط السكربت في آخر [[<body>]] أو تعمله [[defer]]، فيرجع الوميض. وتنسى [[try/catch]]، فخطأ في localStorage يوقّف الصفحة.

~~~text الناتج
ألوان الـ frames بعد الفتح (localStorage.theme = dark ، CPU 4x):

قبل:  أحمر (الصفحة القديمة) ← 255,255,255 (أبيض) ← 11,17,32 (غامق)
بعد:  أحمر (الصفحة القديمة) ← 11,17,32 (غامق)

من غير اختيار محفوظ والجهاز dark: html عليه class="dark"
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** لون البراند [[#0d9488]] كلام على الأبيض تباينه 3.74:1، والكلام الأبيض على زرار بنفس اللون برضه 3.74:1، والاتنين ساقطين. اعمل توكنين [[--brand]] و [[--on-brand]] (لون الكلام اللي فوق البراند) بقيمة للفاتح وقيمة للغامق [[#0b1120]]، من نفس عيلة اللون، بحيث الأربع حالات (براند على الخلفية، وكلام على الزرار، في الوضعين) كلها 4.5:1 أو أكتر.`, done: R`الأربع أرقام من مربع اللون في DevTools فوق 4.5. حل واحد اتقاس: [[#0f766e]] للفاتح (5.47 على الأبيض، و 5.47 للأبيض عليه)، و [[#2dd4bf]] للغامق بكلام [[#0b1120]] على الزرار (10.12 في الاتجاهين). والغامق مش «نفس اللون مقلوب»: البراند فيه أفتح.`, sol: R`~~~css tokens.css
:root {
  --bg: #ffffff;
  --brand: #0f766e;
  --on-brand: #ffffff;
}
:root.dark {
  --bg: #0b1120;
  --brand: #2dd4bf;
  --on-brand: #0b1120;
}
.link { color: var(--brand); }
.btn  { background: var(--brand); color: var(--on-brand); }
~~~

~~~view 150 150 الشكل في المتصفح (صفحة تجربة للـ CSS ده)
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
/* صفحة التجربة بس */
body { font-family: system-ui, sans-serif; margin: 1rem; background: var(--bg); color: #888; } :root.dark body { color: #cbd5e1; } :root:not(.dark) body { color: #0f172a; }
.btn { border: 0; padding: 0.6rem 1.2rem; border-radius: 8px; font: inherit; font-weight: 700; }
</style>
<style>
/* من الحل */
:root {
  --bg: #ffffff;
  --brand: #0f766e;
  --on-brand: #ffffff;
}
:root.dark {
  --bg: #0b1120;
  --brand: #2dd4bf;
  --on-brand: #0b1120;
}
.link { color: var(--brand); }
.btn  { background: var(--brand); color: var(--on-brand); }
</style>
</head>
<body>
<p><button type="button" onclick="document.documentElement.classList.toggle('dark')">بدّل الوضع الغامق</button></p>
<p>كلام عادي فيه <a class="link" href="#">لينك بلون البراند</a> جوه الجملة.</p>
<p><button class="btn" type="button">زرار بلون البراند</button></p>
</body>
</html>
~~~

**طريقة الحل:** الحساب بيقول إن اللون الواحد مش هينفع. [[#0d9488]] في المنطقة الوسط، فبيقع مع الأبيض من الناحيتين. فبنعمل حاجتين:

- الفاتح: نغمّق البراند درجة ([[#0f766e]]). الكلام عليه أبيض.
- الغامق: البراند لازم يبقى **أفتح** عشان يتشاف على خلفية غامقة ([[#2dd4bf]]). وبما إنه بقى فاتح، الكلام عليه لازم يبقى غامق. وعشان كده [[--on-brand]] توكن لوحده، مش أبيض ثابت.

ونفس العيلة (teal)، فالهوية مش بتتغيّر.

**الغلطة الشائعة:** تثبّت [[color: white]] على الزرار في الوضعين، فالزرار في الغامق يبقى أبيض على فاتح. أو تقلب اللون رياضيًا بدل ما تقيسه.

~~~text الناتج
الأصلي #0d9488 مع الأبيض:   3.74:1 ساقط

                         التباين
فاتح: براند على أبيض     5.47:1
فاتح: أبيض على البراند   5.47:1
غامق: براند على #0b1120  10.12:1
غامق: #0b1120 على البراند 10.12:1
~~~` },
            { lvl: 'تطبيق', t: R`**refactor:** كارت فيه [[bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 border-gray-200 dark:border-gray-800]] ومتكرر في ١٢ مكوّن. حوّله لطبقتين: متغيرات خام في [[:root]] و [[.dark]]، وبعدين [[@theme inline]] فيه [[--color-bg: var(--bg)]] وأخواتها، فالكلاس يبقى [[bg-bg text-fg border-line]] من غير ولا [[dark:]].`, done: R`[[grep -rc "dark:" src/components]] بيطلع صفر (أو بس للحاجات اللي فعلًا مختلفة، زي صورة ليها نسخة غامقة)، ولقطة الشاشة قبل وبعد في الوضعين متطابقة، وإضافة لون جديد بقت سطرين في ملف واحد.`, sol: R`~~~css in.css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --bg: var(--color-white);
  --fg: var(--color-gray-900);
  --line: var(--color-gray-200);
}
.dark {
  --bg: var(--color-gray-950);
  --fg: var(--color-gray-100);
  --line: var(--color-gray-800);
}

@theme inline {
  --color-bg: var(--bg);
  --color-fg: var(--fg);
  --color-line: var(--line);
}
~~~

~~~html بعد
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>كارت</title><link rel="stylesheet" href="out.css"></head>
<body class="p-6">
<main>
  <article class="rounded-xl border bg-bg p-6 text-fg border-line">
    <h1 class="text-xl font-bold">كارت</h1>
  </article>
</main>
</body>
</html>
~~~

**الطبقتين:**

1. **المتغيرات الخام** في [[:root]] و [[.dark]]: هي اللي بتتغيّر مع الثيم.
2. **[[@theme inline]]**: بتعرّف Tailwind عليها. [[inline]] مهمة: من غيرها القيمة بتتحسب مرة على [[:root]] والكلاس [[.dark]] تحت مش بيأثر، زي ما شفنا في درس [[@theme]].

الكلاس [[bg-bg text-fg border-line]] بقى بيقول معنى، والـ [[dark:]] اختفت. إضافة لون: سطر في [[:root]] وسطر في [[.dark]] وسطر في [[@theme inline]].

**امتى تسيب [[dark:]]:** لما الحاجة مختلفة فعلًا، زي صورة ليها نسخة غامقة.

**الغلطة الشائعة:** تعمل [[@theme]] من غير [[inline]]، فالوضع الفاتح يبان سليم والغامق مبيتغيرش.

~~~text الناتج
لقطة قبل وبعد في الوضع الفاتح: متطابقة byte بـ byte
لقطة قبل وبعد في الوضع الغامق: متطابقة byte بـ byte
grep -c "dark:" في الـ HTML بعد التحويل: 0
~~~

~~~view 130 130 الشكل في المتصفح (build حقيقي بـ Tailwind 4.3.4)
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>كارت</title><style>
/*! tailwindcss v4.3.4 | MIT License | https://tailwindcss.com */
@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:block))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-border-style:solid;--tw-font-weight:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;--color-gray-100:oklch(96.7% .003 264.542);--color-gray-200:oklch(92.8% .006 264.531);--color-gray-800:oklch(27.8% .033 256.848);--color-gray-900:oklch(21% .034 264.665);--color-gray-950:oklch(13% .028 261.692);--color-white:#fff;--spacing:.25rem;--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-bold:700;--radius-xl:.75rem;--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-line{border-color:var(--line)}.bg-bg{background-color:var(--bg)}.p-6{padding:calc(var(--spacing) * 6)}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.text-fg{color:var(--fg)}}:root{--bg:var(--color-white);--fg:var(--color-gray-900);--line:var(--color-gray-200)}.dark{--bg:var(--color-gray-950);--fg:var(--color-gray-100);--line:var(--color-gray-800)}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-font-weight{syntax:"*";inherits:false}
</style></head>
<body class="p-6">
<main>
  <article class="rounded-xl border bg-bg p-6 text-fg border-line">
    <h1 class="text-xl font-bold">كارت</h1>
  </article>
</main>
</body>
</html>
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** حط [[* { transition: background-color .4s, color .4s }]] ودوس زرار الثيم: كل عنصر بيتلوّن لوحده والصفحة «بتسيح». اعمل نسخة تانية فيها كلاس [[theme-switching]] على html بيقفل الـ transitions ([[.theme-switching * { transition: none !important }]])، يتحط قبل التبديل ويتشال بعد [[requestAnimationFrame]] مرتين. وقيس الفرق بـ [[document.getAnimations().length]] في الكونسول على طول بعد الضغطة.`, done: R`النسخة الأولى بتطلّع رقم أكبر من صفر (في صفحة فيها body و ٤ عناصر اتقاس 5 transitions شغالين مع بعض)، والتانية صفر والتبديل بيبان في frame واحد. وفهمت إن ده نفس اللي [[disableTransitionOnChange]] بيعمله في next-themes.`, sol: R`~~~live 230 230 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>تبديل نضيف</title>
<style>
  :root { --bg: #fff; --fg: #111; }
  :root.dark { --bg: #0b1120; --fg: #f1f5f9; }
  * { transition: background-color .4s, color .4s; }
  .theme-switching * { transition: none !important; }
  body { background: var(--bg); color: var(--fg); font-family: system-ui, sans-serif; }
  .card { padding: 1rem; background: var(--bg); }
</style>
</head>
<body>
<main>
  <h1>الثيم</h1>
  <div class="card">واحد</div>
  <div class="card">اتنين</div>
  <button id="plain" type="button">تبديل عادي</button>
  <button id="clean" type="button">تبديل نضيف</button>
</main>
<script>
  const root = document.documentElement;
  document.getElementById("plain").onclick = () => root.classList.toggle("dark");
  document.getElementById("clean").onclick = () => {
    root.classList.add("theme-switching");
    root.classList.toggle("dark");
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
  };
$__lt/script>
</body>
</html>
~~~

في الكونسول:

~~~js console
document.getElementById("plain").click(); document.getAnimations().length;
document.getElementById("clean").click(); document.getAnimations().length;
~~~

**ليه «بتسيح»:** [[* { transition }]] معناها كل عنصر بيبدأ حركته لوحده. والعناصر اللي بتورث لونها بتتحرك كمان، فالنص ممكن يوصل بعد الخلفية بلحظة.

**التصليح:** كلاس [[theme-switching]] بيقفل الـ transitions لحظة التبديل بس. بنشيله بعد [[requestAnimationFrame]] مرتين: الأولى قبل الرسم، والتانية بعد ما الرسم الجديد خلص. لو شيلته على طول، المتصفح هيدمج التغييرين ويبدأ الـ transition عادي.

ده نفس اللي [[disableTransitionOnChange]] بيعمله في next-themes.

**الغلطة الشائعة:** تستخدم [[setTimeout(…, 0)]] بدل الـ frames، أو تنسى تشيل الكلاس، فكل hover في الموقع يتجمد.

~~~text الناتج
تبديل عادي:  document.getAnimations().length = 8
تبديل نضيف:  document.getAnimations().length = 0
بعد الضغطة الكلاس اتشال: html class=""

(صفحتك رقمها حسب عدد عناصرها.)
~~~` },
          ],
          desc: R`في Tailwind v4 الـ [[dark:]] افتراضيًا بيتبع نظام التشغيل. عشان تخليه بزرار، غيّر الـ variant يبقى على كلاس: [[@custom-variant dark (&:where(.dark, .dark *));]]، وبعدين [[<html class="dark">]] يقلب كل حاجة.

و [[next-themes]] في Next.js بيعمل الباقي: بيحط الكلاس، ويحفظ الاختيار في localStorage، ويتبع النظام لو المستخدم مختارش، ويشغّل script صغير قبل الرسم فمفيش وميض أبيض.`,
          example: R`// globals.css
@custom-variant dark (&:where(.dark, .dark *));
// app/layout.tsx
import { ThemeProvider } from "next-themes";
<html lang="ar" dir="rtl" suppressHydrationWarning>
  <body className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  </body>
</html>
// theme-toggle.tsx ("use client")
const { resolvedTheme, setTheme } = useTheme();
<button onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>غيّر الثيم</button>`,
          try: R`طبّق ده في مشروع Next، واختار dark واعمل refresh: مفيش وميض أبيض. وفي DevTools › Application › Local Storage شوف مفتاح [[theme]]. وبعدين امسح [[suppressHydrationWarning]] وشوف التحذير في الكونسول.`,
          flag: "script",
          deep: {
            why: "المستخدمين متوقعين dark mode، وأي موقع بيفتح أبيض ثانية وبعدين يغمق بيبان مكسور. المشكلة إن السيرفر مش عارف اختيار المستخدم (محفوظ في المتصفح)، فلازم حاجة تحط الكلاس قبل ما الصفحة تترسم.",
            how: R`[[@custom-variant dark (&:where(.dark, .dark *))]] بيغيّر معنى [[dark:bg-x]] لـ «لو العنصر نفسه أو جد ليه عليه [[.dark]]». و [[:where]] عشان الـ variant ميزودش specificity، فـ [[dark:bg-x]] يفضل بنفس وزن أي utility (كلاس واحد). ولو بتستخدم attribute: [[&:where([data-theme=dark], [data-theme=dark] *)]].

next-themes بيحقن [[<script>]] صغير في أول الصفحة بيتنفذ قبل الرسم: بيقرا localStorage (أو [[prefers-color-scheme]] لو system) ويحط الكلاس على html، وكمان [[color-scheme]] عشان الـ scrollbars وحقول الفورم تغمق هي كمان. بس السيرفر رسم html من غير الكلاس، فـ React هيلاقي فرق وقت الـ hydration، و [[suppressHydrationWarning]] بيسكّت التحذير ده على العنصر ده بس.

أي حاجة شكلها بيعتمد على الثيم في JavaScript (أيقونة شمس أو قمر) مش معروفة على السيرفر. فالمكون لازم يستنى لحد ما يتعمل mount: [[useEffect(() => setMounted(true), [])]]، وقبلها يعرض placeholder بنفس المقاس.

الطريقة الأنضف من [[dark:]] على كل عنصر: متغيرات. [[:root { --bg: white }]] و [[.dark { --bg: black }]] وتوكن [[--color-bg]] في [[@theme inline]]، فتكتب [[bg-bg]] بس وهو يتغير لوحده، ودا اللي shadcn بيعمله.

وفيه حل من غير script خالص: cookie فيها الثيم، والسيرفر يحط الكلاس في الـ HTML نفسه. في مشروع حقيقي كان كده: الـ layout بيقرا الـ cookie ويحط [[data-theme]] على html، فمفيش وميض ولا فرق hydration.`,
            when: R`أي موقع أو داشبورد. ولو الموقع landing بسيط، [[dark:]] الافتراضي اللي بيتبع النظام ممكن يكفي من غير زرار.`,
            mistakes: R`تنسى [[suppressHydrationWarning]]. تعرض أيقونة الثيم من غير mounted فتظهر غلط وبعدين تتقلب. تكتب [[darkMode: "class"]] في tailwind.config.js في مشروع v4 ومفيش حاجة بتحصل: v4 مش بيقرا الملف ده غير بـ [[@config]]. و [[dark:]] على كل عنصر في المشروع بدل متغيرات، فأي لون جديد يتنسي في وضع من الاتنين.`
          },
          teach: R`## كلاس على [[<html>]] بيقلب الصفحة كلها

الفكرة كلها: [[dark:]] يشتغل لما يبقى فيه كلاس [[dark]] فوق، و next-themes هو اللي بيحط الكلاس ده ويشيله ويفتكره. حطينا المثال في مشروع Next.js 16.4 (Tailwind 4.3.3، و next-themes 0.4.6)، وعملنا build وفتحناه في Chrome مرة والجهاز light ومرة dark (Playwright بيحاكي إعداد النظام).

---

## ١. [[globals.css]]: [[@custom-variant dark (&:where(.dark, .dark *));]]

- [[@custom-variant]]: أمر Tailwind v4 بيعرّف variant جديد (أو يغيّر واحد موجود). اسمه هنا [[dark]].
- [[&]]: العنصر اللي عليه الكلاس نفسه.
- [[:where(.dark, .dark *)]]: «العنصر لو عليه [[.dark]]، أو لو جوه حد عليه [[.dark]]». والمسافة قبل [[*]] = «جوه، في أي عمق».
- [[:where()]] specificity بتاعها صفر، فالكلاس يفضل بوزن كلاس واحد زي أي utility.

القاعدة اللي طلعت في الـ CSS:

~~~text من الـ CSS الناتج
.dark\:bg-gray-950:where(.dark,.dark *){background-color:var(--color-gray-950)}
~~~

ومن غير السطر ده، [[dark:]] في v4 بيتبع [[prefers-color-scheme]] بتاع الجهاز، والزرار مش هيأثر.

## ٢. [[app/layout.tsx]]

### [[import { ThemeProvider } from "next-themes";]]

package بيدير الثيم: يحط الكلاس، ويحفظ الاختيار، ويقرا إعداد الجهاز.

### [[<html lang="ar" dir="rtl" suppressHydrationWarning>]]

[[lang]] و [[dir]] للعربي. و [[suppressHydrationWarning]] هنتكلم عنه في الخطوة ٥.

### [[<body className="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">]]

لونين لكل حاجة: [[bg-white]] و [[text-gray-900]] في العادي، و [[dark:bg-gray-950]] و [[dark:text-gray-100]] لما [[.dark]] تبقى على html.

### [[<ThemeProvider ...>]]

| الـ prop | يعني |
|---|---|
| [[attribute="class"]] | حط الثيم ككلاس على html ([[class="dark"]]). البديل [[data-theme]] |
| [[defaultTheme="system"]] | لو المستخدم لسه مختارش، امشي على الجهاز |
| [[enableSystem]] | اسمح بـ [[system]] كاختيار |
| [[disableTransitionOnChange]] | وقف كل الـ transitions لحظة التبديل، عشان كل لون ميتحركش لوحده |

و [[{children}]] = الصفحة نفسها.

## ٣. [[theme-toggle.tsx]]

الملف لازم يبدأ بـ [["use client"]] لأن الزرار فيه [[onClick]] و hook، ودول بيشتغلوا في المتصفح بس.

- [[const { resolvedTheme, setTheme } = useTheme();]]: [[useTheme]] hook بيرجّع object، والـ [[{ }]] بتطلّع منه اتنين بأساميهم.
- [[resolvedTheme]]: الثيم الفعلي، [[light]] أو [[dark]]. حتى لو الاختيار [[system]]، ده بيقولك النتيجة.
- [[setTheme("dark")]]: يغيّر الثيم ويحفظه.
- [[resolvedTheme === "dark" ? "light" : "dark"]]: الـ [[? :]] اسمه ternary: «لو dark خليه light، وإلا خليه dark».

---

## ٤. اللي حصل في المتصفح

### الجهاز light، أول مرة

~~~text الناتج
html class   = "...variable light"
html style   = "color-scheme: light;"
localStorage theme = null
body background    = rgb(255, 255, 255)
~~~

([[...variable]] ده كلاس الخط من درس next/font، ملوش علاقة.) ومفيش [[theme]] في localStorage لأن المستخدم لسه مختارش، فالثيم جاي من الجهاز.

### ضغطنا الزرار

~~~text الناتج
html class   = "...variable dark"
html style   = "color-scheme: dark;"
localStorage theme = "dark"
body background    = lab(1.90334 0.278696 -5.48866)    ← gray-950
~~~

[[color-scheme: dark]] بيقول للمتصفح يغمّق حاجاته هو كمان: الـ scrollbar وحقول الفورم.

### refresh

الكلاس كان [[dark]] و [[color-scheme: dark]] **قبل** ما الصفحة تخلص تحميل (قسناه لحظة [[readyState = "interactive"]]، قبل ما React يشتغل). يعني مفيش لحظة بيضا.

### الجهاز dark، أول مرة

فتح [[dark]] لوحده من غير ما نضغط حاجة. ضغطنا الزرار: بقى [[light]] واتحفظ، ومع إن الجهاز لسه dark الخلفية بيضا. ده بالظبط شغل [[@custom-variant]]: [[dark:]] بقى بيسمع للكلاس مش للجهاز.

### إزاي مفيش وميض؟

الـ HTML اللي جاي من السيرفر:

~~~text الناتج
<html lang="ar" dir="rtl" class="pW5XIG_variable">
<body class="..."><div hidden=""></div><script>(...)("class","theme","system",null,["light","dark"],null,true,true)</script>
~~~

السيرفر مش عارف اختيارك، فبعت html **من غير** dark. بس أول حاجة في الـ body [[<script>]] صغير بيتنفّذ قبل ما أي حاجة تترسم: بيقرا [[localStorage.getItem("theme")]]، ولو مفيش أو [[system]] بيسأل [[matchMedia("(prefers-color-scheme: dark)")]]، ويحط الكلاس والـ [[color-scheme]] على html.

## ٥. [[suppressHydrationWarning]]

React لما بيشتغل في المتصفح (hydration) بيقارن الـ HTML اللي جه من السيرفر باللي هو كان هيرسمه. والـ script غيّر html قبله. شلنا الـ prop وشغّلنا [[next dev]] والجهاز dark:

~~~text الـ Console
A tree hydrated but some attributes of the server rendered HTML didn't match the client properties.
  <html
    lang="ar"
    dir="rtl"
+   className="cairo_..._variable"
-   className="cairo_..._variable dark"
-   style={{color-scheme:"dark"}}
  >
~~~

[[+]] = اللي React متوقعه، و [[-]] = اللي لقاه فعلًا. الفرق في [[className]] و [[style]] بتوع html بس، ودول متوقعين. رجّعنا الـ prop: الخطأ اختفى. وهو بيسكّت html نفسه بس، مش اللي جواه.

## الخلاصة

| الحتة | شغلتها |
|---|---|
| [[@custom-variant dark (...)]] | [[dark:]] يسمع للكلاس مش للجهاز |
| [[attribute="class"]] | next-themes يحط [[class="dark"]] على html |
| [[defaultTheme="system"]] + [[enableSystem]] | من غير اختيار: زي الجهاز |
| الـ script في أول الـ body | يحط الكلاس قبل الرسم، فمفيش وميض |
| [[localStorage.theme]] | الاختيار المحفوظ |
| [[suppressHydrationWarning]] | يسكّت فرق html المتوقع |
| [[resolvedTheme]] | الثيم الفعلي للزرار |`,
          lines: [
            R`[[dark:]] يشتغل لما [[.dark]] تبقى على العنصر أو أي جد ليه، بدل ما يتبع النظام.`,
            R`بنستورد [[ThemeProvider]] من next-themes: المكوّن اللي بيحط الكلاس على html ويحفظ الاختيار ويقرا إعداد الجهاز.`,
            R`[[suppressHydrationWarning]] لأن next-themes هيحط كلاس على html قبل React، فالسيرفر والمتصفح هيختلفوا في الحتة دي بس.`,
            R`لونين لكل حاجة: أبيض وكلام غامق في العادي، و [[dark:bg-gray-950]] و [[dark:text-gray-100]] لما [[.dark]] تبقى فوق.`,
            R`[[attribute="class"]] يحط [[.dark]]، والافتراضي النظام، و [[disableTransitionOnChange]] يمنع كل الـ transitions تشتغل مع بعض وقت التبديل.`,
            R`الصفحة كلها جوه الـ provider، فأي مكوّن تحت يقدر ينادي [[useTheme()]] ويعرف الثيم.`,
            R`قفلة الـ provider: أي حاجة برّاه متقدرش تستخدم [[useTheme]] وهترجع قيم فاضية.`,
            R`قفلة الـ body اللي عليه ألوان الوضعين.`,
            R`قفلة الـ html اللي عليه الكلاس اللي بيتغيّر.`,
            R`[[resolvedTheme]] = الثيم الفعلي (لو system بيقولك light ولا dark).`,
            R`الزرار بيبص على الثيم الفعلي ويحط عكسه بـ [[setTheme]]، و next-themes بيحفظه في localStorage.`
          ],
          sol: R`بعد ما تختار dark وتعمل refresh: الصفحة بتفتح غامقة من أول frame، من غير ولا لمحة بيضا. لو فتحت Elements هتلاقي على [[<html>]] ‏[[class="dark"]] ومعاها [[style="color-scheme: dark;"]]، ودول اتحطوا بـ script صغير next-themes بيحطه قبل ما الصفحة تترسم. وفي Application › Local Storage هتلاقي مفتاح [[theme]] وقيمته [[dark]] (أو [[light]]، ولو لسه مختارتش هتلاقيه مش موجود أو [[system]]).

لما تمسح [[suppressHydrationWarning]] وتعمل refresh وانت على dark: في الـ Console خطأ hydration من React بيقول إن attributes الـ HTML اللي جاي من السيرفر مش زي اللي على العميل، وهتلاقي فيه [[class]] و [[style]] بتوع الـ html. ده لأن السيرفر بعت html من غير class، والـ script غيّرها قبل React. الـ prop ده بيسكّت التحذير للعنصر ده بس، مش لأولاده.

لو لسه فيه وميض أبيض: اتأكد إن [[@custom-variant dark]] مكتوب (من غيره [[dark:]] بيشتغل على ثيم الجهاز مش على الكلاس)، وإن [[attribute="class"]] على الـ provider. ولو الزرار مش بيعمل حاجة أول مرة، غالبًا بتقرا [[theme]] (اللي ممكن يبقى [[system]]) بدل [[resolvedTheme]].`
        },
        {
          cmd: "logical properties",
          ref: [
            { t: "MDN: Basic concepts of logical properties and values", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Logical_properties_and_values/Basic_concepts" },
            { t: "Tailwind CSS: Logical properties and RTL", url: "https://tailwindcss.com/docs/hover-focus-and-other-states#rtl-support" },
            { t: "MDN: dir attribute", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/dir" },
            { t: "MDN: padding-left", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-left" },
            { t: "MDN: padding-right", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/padding-right" },
          ],
          title: "مكون واحد يشتغل عربي وإنجليزي من غير rtl: في كل حتة",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في صفحة [[dir="rtl"]]: [[.a { margin-inline-start: 2rem }]] و [[.b { translate: 20px 0 }]] و [[.c { background: linear-gradient(to right, red, blue) }]] و [[.d { border-start-start-radius: 1rem }]]. كل واحدة هتأثر على أنهي ناحية؟ اكتب، وبعدين اتأكد من Computed في DevTools.`, done: R`[[.a]] يمين، و [[.b]] يمين برضه (translate مش logical)، و [[.c]] الأحمر لسه شمال (الـ gradient مش بيتقلب)، و [[.d]] الركن اللي فوق على اليمين: Computed بيقول [[border-top-right-radius: 16px]] و [[border-top-left-radius: 0px]].`, sol: R`~~~live 120 120 test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>logical</title>
<style>
  body { margin: 0; width: 400px; }
  .a { margin-inline-start: 2rem; }
  .b { translate: 20px 0; }
  .c { background: linear-gradient(to right, red, blue); height: 2rem; }
  .d { border-start-start-radius: 1rem; }
</style>
</head>
<body>
<div class="a">a</div>
<div class="b">b</div>
<div class="c">c</div>
<div class="d">d</div>
</body>
</html>
~~~

**القاعدة:** الـ logical بتتقلب مع [[dir]]، والفيزيائية لأ.

- [[.a]]: [[margin-inline-start]] هو بداية السطر. في rtl البداية يمين.
- [[.b]]: [[translate]] إحداثيات شاشة، فالموجب يمين في أي لغة. يعني في rtl مش بيتقلب.
- [[.c]]: [[to right]] اتجاه فيزيائي، فالأحمر شمال في أي لغة.
- [[.d]]: [[border-start-start-radius]] يعني بداية البلوك مع بداية السطر، وده الركن اللي فوق على اليمين في rtl.

**الغلطة الشائعة:** تفتكر إن rtl بيقلب كل حاجة. هو بيقلب ترتيب المحتوى والخصائص الـ logical. الـ transform والـ gradient والأيقونات لأ.

~~~text الناتج
.a   margin-right: 32px ، margin-left: 0px
.b   اتحرك يمين 20px (زي ltr بالظبط)
.c   linear-gradient(to right, rgb(255, 0, 0), rgb(0, 0, 255))
.d   border-top-right-radius: 16px ، border-top-left-radius: 0px
~~~` },
            { lvl: 'تطبيق', t: R`**refactor:** كارت تعليق مكتوب بـ [[padding-left]] و [[border-left]] و [[text-align: left]] و [[float: right]] لزرار الرد، و badge بـ [[position: absolute; right: 8px]]. حوّل كل خاصية لـ logical (أو Tailwind: [[ps-*]] و [[border-s]] و [[text-start]] و [[inset-e-*]]) واقلب [[dir]] على html.`, done: R`مفيش ولا [[left]] ولا [[right]] في الـ CSS، ولقطة الشاشة في RTL مراية للقطة LTR بالظبط (البادج في الركن التاني، والخط على الناحية التانية)، من غير ولا سطر [[[dir=rtl]]].`, sol: R`~~~live 200 200 comment.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>تعليق</title>
<style>
  body { margin: 0; padding: 1rem; font-family: system-ui, sans-serif; }
  .comment { position: relative; max-width: 24rem; padding-inline-start: 1rem; border-inline-start: 4px solid #0f766e; text-align: start; }
  .comment h2 { margin: 0; font-size: 1rem; }
  .reply { float: inline-end; }
  .badge { position: absolute; inset-block-start: 0; inset-inline-end: 8px; padding-inline: .5rem; background: #0f766e; color: #fff; border-radius: 1rem; font-size: .75rem; }
</style>
</head>
<body>
<main>
  <h1>التعليقات</h1>
  <article class="comment">
    <span class="badge">جديد</span>
    <h2>سارة</h2>
    <p>الدرس ده حلو جدًا.</p>
    <button class="reply" type="button">رد</button>
  </article>
</main>
</body>
</html>
~~~

| قبل | بعد |
|---|---|
| [[padding-left]] | [[padding-inline-start]] |
| [[border-left]] | [[border-inline-start]] |
| [[text-align: left]] | [[text-align: start]] |
| [[float: right]] | [[float: inline-end]] |
| [[right: 8px]] | [[inset-inline-end: 8px]] |
| [[top: 0]] | [[inset-block-start: 0]] |

وفي Tailwind: [[ps-4]] و [[border-s-4]] و [[text-start]] و [[float-end]] و [[inset-e-2]].

**ليه:** كل خاصية بقت بتوصف علاقتها بالنص مش بالشاشة، فمفيش حاجة تتكتب مرتين.

**الغلطة الشائعة:** تحوّل [[left]] لـ [[inset-inline-end]] بالغلط. [[left]] في ltr بداية، فبيبقى [[start]]. فكّر في الاتجاه الأصلي للكود.

~~~text الناتج
عدد كلمة left أو right في الصفحة: 0

         الحد               البادج عن الكارت      زرار الرد
rtl      يمين 4px           8px من الشمال         على الشمال
ltr      شمال 4px           8px من اليمين         على اليمين

المسافات متطابقة مراية: 280.95 و 8 ، و 300.98 و 0.
axe صفر في الاتجاهين.
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** موقع فيه [[[dir=rtl] .space-x-4 > :not(:last-child) { margin-right: 0; margin-left: 1rem }]] و [[html[dir=rtl] .text-left { text-align: right !important }]] عشان يعكس Tailwind بإيده. امسح الـ overrides دي كلها واستخدم اللي بيتقلب لوحده.`, done: R`[[grep -c "dir=rtl"]] على ملف الـ CSS بيطلع صفر، وعدد [[!important]] نقص، و [[space-x-4]] بقت [[gap-4]] و [[text-left]] بقت [[text-start]]، والصفحة في اللغتين زي ما كانت.`, sol: R`امسح الـ overrides كلها، وخلي الـ CSS كده:

~~~css style.css
.row { display: flex; gap: 1rem; }
.title { text-align: start; }
~~~

~~~html قبل وبعد
<!-- قبل -->
<div class="flex space-x-4">…</div>
<h1 class="text-left">…</h1>

<!-- بعد -->
<div class="flex gap-4">…</div>
<h1 class="text-start">…</h1>
~~~

~~~view 210 210 الشكل في المتصفح (من ملفات الحل)
<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body>
<style>
.row { display: flex; gap: 1rem; }
.title { text-align: start; }
</style>
<!-- قبل -->
<div class="flex space-x-4">…</div>
<h1 class="text-left">…</h1>

<!-- بعد -->
<div class="flex gap-4">…</div>
<h1 class="text-start">…</h1>
</body></html>
~~~

~~~bash
grep -c "dir=rtl" style.css
grep -c "!important" style.css
~~~

**ليه:** [[gap]] مسافة بين العناصر، مش margin على ناحية، فملوش اتجاه أصلًا. و [[text-start]] بيتبع [[dir]].

كل override من دول كان بيصلّح نتيجة، والـ logical بيشيل السبب. و [[!important]] كان لازم بس عشان يكسب الكلاس الأصلي.

**الغلطة الشائعة:** تسيب [[space-x-4]] وتضيف [[rtl:space-x-reverse]]. دي كانت حلول قديمة، و [[gap]] أبسط في flex و grid.

~~~text الناتج
grep -c "dir=rtl" style.css     0
grep -c "!important" style.css  0

(CSS الملف ده سطرين، والشكل في اللغتين بيطلع نفس اللي اتقاس في التمرين اللي قبله.)
~~~` },
            { lvl: 'تطبيق', t: R`**مسألة:** في صفحة عربي اكتب الجملتين دول: «المستخدم Sara_99! كسب» و «كلمني على +20 100 000 0000». شوف الـ ! بتظهر فين والرقم بيتقري إزاي، وصلّحهم بـ [[<bdi>]] للاسم و [[dir="ltr"]] للرقم.`, done: R`قبل التصليح الـ ! ظهرت شمال الاسم «!Sara_99» والرقم اتلخبط («100» بقت شمال «+20»)، وبعده الاسم بقى «Sara_99!» والرقم بالترتيب. اتأكدنا بمكان كل حرف من [[Range.getBoundingClientRect()]] في Chrome 156: الـ ! كانت شمال الـ S وبقت يمين الـ 9.`, sol: R`~~~live 300 300 bidi.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>اتجاه مختلط</title>
<style>body { font: 1.25rem system-ui; }</style>
</head>
<body>
<main>
  <h1>اتجاه مختلط</h1>
  <p id="a">المستخدم Sara_99! كسب</p>
  <p id="b">المستخدم <bdi>Sara_99!</bdi> كسب</p>
  <p id="c">كلمني على +20 100 000 0000</p>
  <p id="d">كلمني على <span dir="ltr">+20 100 000 0000</span></p>
</main>
</body>
</html>
~~~

**بيحصل إيه:** خوارزمية الـ bidi بتقسم السطر لحتت حسب اتجاه كل حرف. الحروف اللاتيني اتجاهها قوي (LTR)، والعربي قوي (RTL)، بس الـ [[!]] والمسافة والـ [[+]] محايدين، فبياخدوا اتجاه اللي حواليهم.

- [[Sara_99!]]: الـ [[!]] جت بين لاتيني وعربي، فاتحسبت على العربي واتنقلت لشمال الاسم.
- [[<bdi>]] بيعزل الاسم، فالـ [[!]] تفضل جزء منه. استخدمه مع أي كلام جاي من المستخدم، لأنك مش عارف لغته.
- التليفون: الأرقام «ضعيفة»، والمسافات بينها محايدة، فالمجموعات اتعكس ترتيبها. [[dir="ltr"]] بيثبّت الاتجاه.

**الغلطة الشائعة:** تصلّحها بـ [[text-align]]. ده بيحرّك السطر، مش ترتيب الحروف جواه.

~~~text الناتج
مكان الحروف (left بالـ px من Range.getBoundingClientRect):

                  !          S          آخر 9
قبل               1112.9     1118.6     1175.6    (الـ ! شمال الـ S)
بعد bdi           1180.7     1112.9     1169.9    (الـ ! يمين الـ 9)

                  +          أول 1      آخر 0
قبل               1160.5     1101.1     1047      (+20 يمين و 100 شماله)
بعد dir="ltr"     1014.7     1055.4     1163.4    (بالترتيب من الشمال)
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** drawer بيطلع من ناحية النهاية: [[inset-inline-end: 0]]، ومقفول بـ [[translate]] برا الشاشة. الـ translate مش logical، فاستخدم متغير [[--dir]] (‏1 في LTR و -1 في RTL بـ [[:dir(rtl)]]) و [[translate: calc(100% * var(--dir)) 0]].`, done: R`في الإنجليزي بيطلع من اليمين وفي العربي من الشمال، والصفحة وهو مقفول مفيهاش scroll أفقي ([[document.documentElement.scrollWidth === document.documentElement.clientWidth]] بيرجّع [[true]] في الاتجاهين)، و Escape بيقفله.`, sol: R`~~~live 120 120 drawer.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>درج</title>
<style>
  :root { --dir: 1; }
  :root:dir(rtl) { --dir: -1; }
  body { margin: 0; font-family: system-ui, sans-serif; }
  .drawer { position: fixed; inset-block: 0; inset-inline-end: 0; inline-size: min(20rem, 85vw); padding: 1rem; box-sizing: border-box;
            background: #fff; box-shadow: 0 0 1rem #0005; transition: translate .25s, visibility 0s .25s;
            translate: calc(100% * var(--dir)) 0; visibility: hidden; }
  .drawer.open { translate: 0 0; visibility: visible; transition: translate .25s, visibility 0s; }
  @media (prefers-reduced-motion: reduce) { .drawer { transition: none; } }
</style>
</head>
<body>
<main>
  <h1>الرئيسية</h1>
  <button id="open" type="button" aria-expanded="false" aria-controls="drawer">القايمة</button>
</main>
<aside id="drawer" class="drawer" aria-label="القايمة">
  <button id="close" type="button">قفل</button>
  <p><a href="#a">المنتجات</a></p>
</aside>
<script>
  const drawer = document.getElementById("drawer");
  const open = document.getElementById("open");
  const close = document.getElementById("close");
  function set(isOpen) {
    drawer.classList.toggle("open", isOpen);
    open.setAttribute("aria-expanded", String(isOpen));
    (isOpen ? close : open).focus();
  }
  open.addEventListener("click", () => set(true));
  close.addEventListener("click", () => set(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) set(false);
  });
$__lt/script>
</body>
</html>
~~~

**ليه [[--dir]]:** [[inset-inline-end]] بيحط الدرج صح في اللغتين، بس [[translate]] إحداثيات شاشة. فمحتاجين نضرب في إشارة: 1 في ltr، و -1 في rtl. [[:root:dir(rtl)]] بيقرا الاتجاه الفعلي، حتى لو اتغيّر بـ [[dir]] من JavaScript.

**[[visibility: hidden]]:** مقفول بس لسه في الصفحة، فمن غيرها Tab هيدخل جواه. والـ transition بتاعها مختلف في الاتجاهين:

- الفتح [[visibility 0s]]: يبان فورًا، عشان [[close.focus()]] يشتغل. أول تجربة كتبت [[visibility .25s]] في الاتجاهين، والـ focus مرحش للزرار.
- القفل [[visibility 0s .25s]]: يستخبى بعد ما الحركة تخلص.

**ليه مفيش scroll أفقي:** الدرج [[position: fixed]]، والعناصر الـ fixed برا الشاشة مبتزوّدش [[scrollWidth]] هنا.

**الغلطة الشائعة:** تستخدم [[transform: translateX(100%)]] ثابتة، فالدرج في العربي يطلع يمين الشاشة فوق المحتوى.

~~~text الناتج
          مفتوح (left - right)   مقفول left     الـ focus مفتوح/مقفول
rtl       0 - 306                -306           close / open
ltr       54 - 360               360            close / open

scrollWidth === clientWidth: true في الاتجاهين ، مفتوح ومقفول
Escape بيقفل ، axe صفر
~~~` },
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من MDN صفحة «CSS logical properties and values» هات الاسم الـ logical لـ [[width]] و [[height]] و [[border-top-left-radius]] و [[top]] و [[float: left]] و [[text-align: right]]، وشوف في وثائق Tailwind v4 فيه كلاس لكل واحد ولا لأ.`, done: R`جدول ٦ صفوف: [[inline-size]] و [[block-size]] و [[border-start-start-radius]] و [[inset-block-start]] و [[float: inline-start]] و [[text-align: end]]، وجنب كل واحد كلاس Tailwind أو «مفيش، استخدم arbitrary value».`, sol: R`**الإجابة من MDN، والكلاسات اتبنت بـ Tailwind 4.3.4 واتأكدت من [[out.css]]:**

| الفيزيائي | الـ logical | Tailwind |
|---|---|---|
| [[width]] | [[inline-size]] | [[inline-1]] |
| [[height]] | [[block-size]] | [[block-1]] |
| [[border-top-left-radius]] | [[border-start-start-radius]] | [[rounded-ss-lg]] |
| [[top]] | [[inset-block-start]] | [[inset-bs-0]] |
| [[float: left]] | [[float: inline-start]] | [[float-start]] |
| [[text-align: right]] | [[text-align: end]] | [[text-end]] |

الأتنين الأخيرين بنفترض صفحة ltr: [[left]] بداية و [[right]] نهاية.

**ليه ده مهم مش بس للعربي:** [[inline-size]] هو «عرض» في الكتابة الأفقية، و«ارتفاع» في الكتابة الرأسية. الاسم بيوصف اتجاه النص.

**الغلطة الشائعة:** تفتكر إن [[start-0]] و [[inset-s-0]] واحد في كل حاجة. الاتنين [[inset-inline-start]]، بس القيمة الأولى من [[--spacing]] والتانية [[0px]] مباشرة. والشكل واحد لما تبقى صفر.

~~~text الناتج
.inline-1      inline-size: var(--spacing)
.block-1       block-size: var(--spacing)
.rounded-ss-lg border-start-start-radius: var(--radius-lg)
.inset-bs-0    inset-block-start: 0px
.float-start   float: inline-start
.text-end      text-align: end
~~~` },
          ],
          desc: R`بدل [[left]] و [[right]] استخدم start و end: [[ms-4]] (margin-inline-start) بدل [[ml-4]]، و [[pe-2]] بدل [[pr-2]]، و [[text-start]] بدل [[text-left]]، و [[inset-s-0]] بدل [[left-0]]، و [[rounded-s-lg]] و [[border-e]]. دول بيتقلبوا لوحدهم مع [[dir]].

والحاجات اللي ليها اتجاه (سهم «التالي»، أيقونة رجوع) اقلبها بـ [[rtl:-scale-x-100]]. أما أيقونة زي البحث أو الساعة فسيبها.`,
          example: R`<div className="flex items-center gap-3 ps-4 pe-2">
  <img className="size-10 rounded-full" src="/u.jpg" alt="" />
  <p className="text-start">محمد</p>
  <span className="ms-auto">من 5 دقايق</span>
</div>
<button className="inline-flex items-center gap-2">
  التالي <ArrowRight className="size-4 rtl:-scale-x-100" />
</button>
<aside className="border-e ps-6">...</aside>
<span className="absolute top-2 inset-e-2">جديد</span>
<span dir="ltr">+20 100 000 0000</span>`,
          try: R`اعمل المكون ده وقلّب [[dir]] على html بين rtl و ltr: كل حاجة هتتقلب صح. بعدين غيّر [[ms-auto]] لـ [[ml-auto]] وشوف الوقت لزق في الناحية الغلط في العربي.`,
          flag: "script",
          deep: {
            why: R`موقع عربي وإنجليزي بـ left و right معناه نسختين من كل مكون، أو [[rtl:]] على كل عنصر. الـ logical properties بتخلي الكود يوصف «البداية والنهاية» مش «الشمال واليمين»، والمتصفح يحوّلهم حسب اتجاه الصفحة.`,
            how: R`في CSS: [[margin-inline-start]] و [[padding-inline-end]] و [[inset-inline-start]] و [[border-inline-end]] و [[text-align: start]]. الـ inline = اتجاه الكتابة (أفقي في العربي والإنجليزي)، والـ block = الاتجاه العمودي عليه (فوق وتحت). فـ [[margin-block]] = فوق وتحت، و [[padding-inline]] = الجنبين.

في Tailwind: [[ms-*]] و [[me-*]] و [[ps-*]] و [[pe-*]] و [[inset-s-*]] و [[inset-e-*]] و [[rounded-s-*]] و [[rounded-e-*]] و [[border-s]] و [[border-e]] و [[text-start]] و [[text-end]]. و [[mx-*]] و [[px-*]] أصلًا متماثلين فمش فارقين. ([[start-*]] و [[end-*]] للـ position بقوا deprecated من v4.2 لصالح [[inset-s-*]] و [[inset-e-*]].)

اللي مش بيتقلب لوحده: [[translate-x]] (الرقم الموجب دايمًا يمين)، و [[rotate]]، والـ gradients ([[bg-linear-to-r]])، والظل اللي ليه إزاحة أفقية، و [[background-position]]. دول محتاجين [[rtl:]]: [[rtl:-translate-x-1]] أو [[rtl:bg-linear-to-l]].

الأيقونات: اللي معناها اتجاه (أسهم التالي والسابق، ورجوع، وإرسال، والـ chevrons في الـ breadcrumb) بتتقلب. واللي بتمثل حاجة حقيقية (ساعة، وبحث، و play في مشغل فيديو، وعلامة صح) متتقلبش. في مشروع حقيقي أيقونات الأسهم كلها كانت [[rtl:-scale-x-100]]، والحركة عند الـ hover [[rtl:group-hover:-translate-x-1]]، والأرقام والأوقات عليها [[dir="ltr"]]. و shadcn فيه [[--rtl]] بيحوّل مكوناته لـ logical لوحده.`,
            when: "أي مشروع ممكن يبقى فيه عربي، حتى لو دلوقتي إنجليزي بس. عوّد إيدك على ms و pe من الأول، مفيش أي تكلفة.",
            mistakes: R`[[ml-2]] للمسافة بين أيقونة وكلام، وفي العربي الأيقونة تلزق في الكلام والمسافة تروح الناحية التانية (أحسن [[gap-2]] على الأب). تقلب كل الأيقونات فالساعة تلف بالعكس. و [[translate-x]] في animation أو toggle من غير [[rtl:]]. وساعات الحل المقبول [[dir="ltr"]] على العنصر ده بس، لو شكله مش مرتبط باللغة.`
          },
          teach: R`## «البداية» و «النهاية» بدل «شمال» و «يمين»

كل كلاس في المثال بيقول «من ناحية البداية» أو «من ناحية النهاية»، والمتصفح بيعرف البداية فين من [[dir]]: في [[rtl]] البداية يمين، وفي [[ltr]] شمال. حطينا المثال في صفحة Vite (Tailwind 4.3.3) جوه صندوق عرضه 600 و [[relative]]، و [[ArrowRight]] من lucide-react، وقسنا كل حاجة في Chrome مرة بـ [[dir="rtl"]] على html ومرة [[ltr]]. الأرقام تحت مكان العنصر من الطرف الشمال للصندوق (من - لـ).

---

## ١. الكلاسات بتطلّع إيه في CSS

~~~text من الـ CSS الناتج
.ps-4{padding-inline-start:calc(var(--spacing) * 4)}
.pe-2{padding-inline-end:calc(var(--spacing) * 2)}
.ms-auto{margin-inline-start:auto}
.ml-auto{margin-left:auto}
.text-start{text-align:start}
.border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}
.inset-e-2{inset-inline-end:calc(var(--spacing) * 2)}
~~~

- **inline** = اتجاه السطر (الجنبين). و **block** = فوق وتحت.
- [[s]] = start (البداية)، و [[e]] = end (النهاية).
- [[ml-auto]] الوحيد اللي فيه [[left]] صريحة، فمش بيتقلب.

## ٢. الصف: [[<div className="flex items-center gap-3 ps-4 pe-2">]]

- [[flex items-center]]: العناصر جنب بعض ومتوسّطين رأسيًا. والـ flex نفسه بيمشي مع [[dir]]: أول عنصر عند البداية.
- [[gap-3]]: 12px بين كل عنصرين، من غير ما تحدد ناحية.
- [[ps-4]] و [[pe-2]]: 16px من البداية و 8px من النهاية.

| | [[rtl]] | [[ltr]] |
|---|---|---|
| [[padding-right]] | 16px | 8px |
| [[padding-left]] | 8px | 16px |

## ٣. الصورة والاسم والوقت

~~~text App.tsx
<img className="size-10 rounded-full" src="/u.jpg" alt="" />
<p className="text-start">محمد</p>
<span className="ms-auto">من 5 دقايق</span>
~~~

- [[size-10]]: 40×40px. و [[rounded-full]]: دايرة. و [[alt=""]]: صورة للزينة، قارئ الشاشة يتجاهلها.
- [[text-start]]: الكلام على ناحية البداية. القيمة المحسوبة فضلت [[start]] في الحالتين، والمتصفح بيترجمها.
- [[ms-auto]]: margin من ناحية البداية بـ [[auto]]. في الـ flex الـ [[auto]] بياكل كل المساحة الفاضية، فبيزق العنصر لآخر الصف.

| العنصر | [[rtl]] | [[ltr]] |
|---|---|---|
| الصورة | 543 - 583 (يمين) | 17 - 57 (شمال) |
| «محمد» | 495 - 531 | 69 - 105 |
| الوقت بـ [[ms-auto]] | **9 - 84** (أقصى الشمال) | 516 - 591 (أقصى اليمين) |
| الوقت بـ [[ml-auto]] | **460 - 535** (لازق في الاسم) | 516 - 591 |

السطر الأخير هو الغلطة: [[ml-auto]] في [[ltr]] بيدّي نفس النتيجة بالظبط، فاللي بيجرّب بالإنجليزي بس مش هيشوف المشكلة. في [[rtl]] الـ margin الشمال زق الوقت يمين ناحية الاسم.

## ٤. زرار التالي: [[rtl:-scale-x-100]]

~~~text App.tsx
<button className="inline-flex items-center gap-2">
  التالي <ArrowRight className="size-4 rtl:-scale-x-100" />
</button>
~~~

- [[ArrowRight]]: سهم بيشاور يمين، يعني «لقدام» في الإنجليزي.
- [[-scale-x-100]]: [[scale-x]] = تكبير على المحور الأفقي، و [[100]] = 100٪، والسالب = اعكسه مراية.
- [[rtl:]]: بس لما الصفحة RTL.

| | [[rtl]] | [[ltr]] |
|---|---|---|
| [[scale]] المحسوب | [[-1 1]] (معكوس، بيشاور شمال) | [[none]] |

والـ selector اللي طلع في Tailwind 4.3.3:

~~~text من الـ CSS الناتج
.rtl\:-scale-x-100:where(:is(:lang(ar),:lang(he),:lang(fa),...),[dir=rtl],[dir=rtl] *){...}
~~~

يعني [[rtl:]] بيشتغل لو العنصر جوه [[dir="rtl"]] **أو** جوه [[lang]] لغة بتتكتب من اليمين (عربي، عبري، فارسي...). عشان كده خلي [[lang]] و [[dir]] على html متفقين.

## ٥. [[<aside className="border-e ps-6">]]

خط فاصل على ناحية النهاية، و 24px padding من البداية:

| | [[rtl]] | [[ltr]] |
|---|---|---|
| border شمال / يمين | 1px / 0 | 0 / 1px |
| padding شمال / يمين | 0 / 24px | 24px / 0 |

## ٦. الشارة: [[absolute top-2 inset-e-2]]

- [[absolute]]: مكانها محسوب من أقرب أب [[relative]] (الصندوق).
- [[top-2]]: 8px من فوق.
- [[inset-e-2]]: 8px من ناحية النهاية ([[inset-inline-end]]).

| | [[rtl]] | [[ltr]] |
|---|---|---|
| مكانها | 9 - 40 (الركن الشمال) | 560 - 591 (الركن اليمين) |
| [[left]] المحسوب | 8px | 559.266px |
| [[right]] المحسوب | 559.266px | 8px |

## ٧. [[<span dir="ltr">+20 100 000 0000</span>]]

جربنا نفس الرقم جوه سطر عربي مرتين، وقرينا ترتيب الحروف على الشاشة من الشمال لليمين:

~~~text الناتج
من غير dir:    0000 000 100 20+
dir="ltr":     +20 100 000 0000
~~~

من غير [[dir]]، المتصفح اعتبر كل مجموعة أرقام حتة لوحدها في سطر RTL، فرتّبهم من اليمين للشمال والـ [[+]] راحت للآخر. [[dir="ltr"]] على العنصر ده بس بيخليه يتكتب شمال ليمين صح.

## الخلاصة

| بدل | استخدم | CSS |
|---|---|---|
| [[ml-*]] / [[mr-*]] | [[ms-*]] / [[me-*]] | [[margin-inline-start/end]] |
| [[pl-*]] / [[pr-*]] | [[ps-*]] / [[pe-*]] | [[padding-inline-start/end]] |
| [[left-*]] / [[right-*]] | [[inset-s-*]] / [[inset-e-*]] | [[inset-inline-start/end]] |
| [[border-l]] / [[border-r]] | [[border-s]] / [[border-e]] | [[border-inline-start/end]] |
| [[text-left]] / [[text-right]] | [[text-start]] / [[text-end]] | [[text-align: start/end]] |

- الأيقونات اللي معناها اتجاه: [[rtl:-scale-x-100]].
- جرّب دايمًا في الاتجاهين، لأن الغلط مش بيبان في [[ltr]].`,
          lines: [
            "padding من البداية 16 ومن النهاية 8. في العربي البداية يمين.",
            R`صورة البروفايل: مقاس ثابت ودايرة، ومالهاش أي اتجاه فمش محتاجة logical.`,
            "الكلام محاذي للبداية مهما كانت اللغة.",
            R`[[ms-auto]] يزق الوقت لآخر الصف: شمال في العربي، يمين في الإنجليزي.`,
            R`قفلة الصف؛ الـ [[gap-3]] اللي عليه أصلًا مالوش اتجاه فبيشتغل في اللغتين.`,
            R`زرار «التالي»: [[inline-flex]] و [[gap-2]] بين الكلمة والسهم، من غير margin على ناحية معينة.`,
            R`السهم لليمين في الإنجليزي، و [[rtl:-scale-x-100]] يقلبه مراية في العربي.`,
            R`قفلة الزرار؛ ترتيب الكلمة والسهم بيتقلب لوحده مع [[dir]] لأنه flex.`,
            "خط فاصل على ناحية النهاية، و padding من البداية.",
            R`شارة في ركن النهاية فوق. [[inset-e-2]] من v4.2 بدل [[end-2]].`,
            "رقم التليفون LTR جوه صفحة عربي."
          ],
          sol: R`مع [[dir="rtl"]]: الصورة على اليمين وجنبها «محمد»، و «من 5 دقايق» لازقة في أقصى الشمال، والـ padding الأكبر (16px) ناحية اليمين، وسهم «التالي» معكوس بيشاور شمال، والـ border بتاع الـ aside على الشمال، والشارة «جديد» في الركن الشمال فوق. قلّب لـ [[ltr]]: كل ده اتعكس (الصورة شمال، والوقت أقصى اليمين، والسهم يمين)، من غير ولا [[rtl:]] ولا سطر زيادة. رقم التليفون بيفضل [[+20 100 000 0000]] في الحالتين.

بعد ما تغيّر [[ms-auto]] لـ [[ml-auto]] في العربي: «من 5 دقايق» بقت لازقة في «محمد» والفراغ كله راح على الطرف الشمال. قست ده في صفحة عرضها 600: مع [[ms-auto]] الوقت كان من 8 لـ 82px (أقصى الشمال)، ومع [[ml-auto]] بقى من 409 لـ 483 جنب الاسم. لأن [[ml-auto]] = [[margin-left]] دايمًا، والوقت في rtl آخر عنصر وعلى الشمال أصلًا، فالـ margin زقّه لليمين ناحية الاسم. في الـ ltr التغيير مش هيبان لأن start = left، وده بالظبط ليه الغلط ده بيعدّي على اللي بيجرّب بالإنجليزي بس.`
        },
        {
          cmd: "next/font",
          ref: [
            { t: "Next.js: Font optimization", url: "https://nextjs.org/docs/app/getting-started/fonts" },
            { t: "Next.js: Font module API", url: "https://nextjs.org/docs/app/api-reference/components/font" },
            { t: "MDN: font-display", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display" },
            { t: "MDN: size-adjust", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/size-adjust" },
          ],
          title: "خط عربي بيتحمّل بسرعة ومن غير ما الصفحة تتنط",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** خط بيوصل بعد ٤ ثواني على نت بطيء. المستخدم هيشوف إيه في أول ٣ ثواني مع كل قيمة من [[font-display]]: [[block]] و [[swap]] و [[fallback]] و [[optional]]؟ وأنهي واحدة الخط ممكن ميظهرش خالص في أول زيارة؟ اكتب جدول، وبعدين جرّب بـ DevTools › Network › Slow 3G و Disable cache.`, done: R`الجدول: [[block]] كلام مخفي لحد ٣ ثواني تقريبًا وبعدين الاحتياطي، و [[swap]] الاحتياطي على طول، و [[fallback]] لحظة صغيرة مخفي وبعدين الاحتياطي ومبيبدّلش لو الخط اتأخر كتير، و [[optional]] الاحتياطي وغالبًا مبيبدّلش في أول زيارة. وفي التجربة شفت [[optional]] بيظهر الخط بس بعد refresh (من الـ cache).`, sol: R`~~~css fonts.css
/* غيّر font-display بين block و swap و fallback و optional */
@font-face {
  font-family: Cairo;
  src: url(/cairo-ar.woff2) format("woff2");
  font-display: swap;
}
body { font-family: Cairo, Arial, sans-serif; }
~~~

**الجدول:**

| القيمة | أول ٣ ثواني | لو الخط جه بعد ٤ ثواني |
|---|---|---|
| [[block]] | كلام مخفي | بيبدّل للخط |
| [[swap]] | الاحتياطي على طول | بيبدّل للخط |
| [[fallback]] | لحظة صغيرة مخفي، وبعدين الاحتياطي | مبيبدّلش |
| [[optional]] | لحظة صغيرة مخفي، وبعدين الاحتياطي | مبيبدّلش، والخط بيتخزن للزيارة الجاية |

**الفكرة:** كل قيمة عبارة عن فترتين: فترة block (مخفي)، وفترة swap (مسموح يبدّل). [[optional]] مفيهاش swap تقريبًا، فلو الخط مجاش في أول لحظة خلاص. الخط الأساسي في موقع عربي بياخد [[swap]]، و [[optional]] لو الثبات أهم من شكل الخط.

**الغلطة الشائعة:** تستخدم [[block]] لخط النص، فالموبايل البطيء يشوف صفحة فاضية ٣ ثواني. وفي تجربة [[optional]] لازم تعمل reload من غير ما تقفل الكاش.

~~~text الناتج
الخط اتأخر 4 ثواني (Chrome 156). نص = عدد بكسلات غامقة في اللقطة:

           500ms     2000ms    3700ms     5500ms     7500ms
block      مخفي      مخفي      692        1041       1041
swap       692       692       692        1041       1041
fallback   692       692       692        692        692
optional   692       692       692        692        692

692 = الاحتياطي ، 1041 = الخط الحقيقي.
في الزيارة التانية بكاش مع optional: عرض الجملة 201.2 ← 241.8 (الخط ظهر)
~~~` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس صفحة مقال عربي ٣ مرات: (أ) [[@import url(...)]] لخط من Google جوه ملف الـ CSS، و (ب) [[<link>]] في الـ head ومعاه [[preconnect]]، و (ج) ملف woff2 من موقعك و [[<link rel="preload" as="font" type="font/woff2" crossorigin>]] و [[font-display: swap]]. قيس بـ Lighthouse (Mobile) و Network.`, done: R`جدول ٣ صفوف فيه FCP و LCP وعدد الطلبات لدومين تاني. في (أ) الـ waterfall فيه سلسلة ٣ خطوات (CSS بتاعك ← CSS جوجل ← الخط)، وفي (ج) صفر طلبات برا الموقع والخط بيبدأ يتحمّل مع الـ HTML.`, sol: R`~~~css a.css
@import url("https://fonts.googleapis.com/css2?family=Cairo&display=swap");
body { font-family: Cairo, sans-serif; }
~~~

~~~html (ب) في الـ head
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo&display=swap">
~~~

~~~html (ج) في الـ head
<link rel="preload" href="/cairo-ar.woff2" as="font" type="font/woff2" crossorigin>
<style>
  @font-face {
    font-family: Cairo;
    src: url(/cairo-ar.woff2) format("woff2");
    font-display: swap;
    unicode-range: U+0600-06FF;
  }
  body { font-family: Cairo, sans-serif; }
</style>
~~~

~~~bash
npx lighthouse http://localhost:4000/c --quiet --only-categories=performance --throttling-method=devtools --output=json --output-path=c.json
~~~

**ليه (ج) الأسرع:**

- (أ): المتصفح لازم يحمّل [[a.css]]، يلاقي [[@import]]، يطلب CSS جوجل، يلاقي الخط، يطلبه. ٣ خطوات متسلسلة ودومينين جداد.
- (ب): بنشيل خطوة، و [[preconnect]] بيفتح الاتصال بدري، بس لسه فيه دومينين.
- (ج): كله من نفس الدومين والاتصال مفتوح، و [[preload]] بيبدأ الخط مع الـ HTML.

و [[crossorigin]] لازم على preload الخط حتى لو من نفس الموقع: الخطوط بتتطلب بوضع CORS، ومن غيره المتصفح بيحمّله مرتين.

**الغلطة الشائعة:** تحط [[@import]] في أول CSS عشان أسهل. وده اللي next/font بيحله: بيحمّل الخط وقت الـ build ويقدّمه من موقعك.

~~~text الناتج
Lighthouse 13.6 ، مرتين لكل طريقة:

                    FCP و LCP          طلبات برا الموقع
(أ) @import         2.2 s ، 3.1 s      3 (googleapis و gstatic)
(ب) link            2.5 s ، 2.3 s      3 (googleapis و gstatic)
(ج) من موقعك        1.2 s ، 1.0 s      0

الصفحة خفيفة، فالـ LCP = الـ FCP في كل تشغيلة. والفرق بين (أ) و (ب) هنا
جوه تذبذب الشبكة، أما (ج) فأسرع بوضوح.
~~~` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** عرّفنا خطين بنفس الاسم: ملف عربي بـ [[unicode-range: U+0600-06FF]] وملف لاتيني بـ [[unicode-range: U+0000-00FF]]. صفحة فيها كلام عربي بس: المتصفح هينزّل كام ملف؟ اكتب، وبعدين افتح Network › Font.`, done: R`نزّل الاتنين، مش العربي بس! السبب المسافة: [[U+0020]] جوه الـ range اللاتيني، وأي صفحة فيها مسافة. ولما غيّرنا اللاتيني لـ [[U+0041-005A, U+0061-007A]] (حروف بس) نزل العربي لوحده. اتقاس في Chrome 156 بعدّ طلبات الخطوط.`, sol: R`~~~live 120 120 test.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>unicode-range</title>
<style>
  @font-face { font-family: C; src: url(/ar.woff2) format("woff2"); unicode-range: U+0600-06FF; }
  @font-face { font-family: C; src: url(/lat.woff2) format("woff2"); unicode-range: U+0000-00FF; }
  body { font-family: C, sans-serif; }
</style>
</head>
<body><p>كلام عربي بس</p></body>
</html>
~~~

**الإجابة:** ملفين، مش واحد.

**ليه:** المتصفح بينزّل الملف لو الصفحة فيها حرف جوه الـ range بتاعه. [[U+0000-00FF]] فيها [[U+0020]]، وده المسافة. وأي صفحة عربي فيها مسافات.

**التصليح:** ضيّق الـ range للحروف بس: [[U+0041-005A, U+0061-007A]]. وهتحتاج تفكر في الأرقام و [[@]] لو عايزهم من الخط اللاتيني.

**الغلطة الشائعة:** تفتكر إن [[unicode-range]] زي [[lang]]، فالصفحة العربي تجيب العربي. هو بيقارن بالحروف الموجودة فعليًا.

~~~text الناتج
U+0000-00FF:                 /ar.woff2 و /lat.woff2
U+0041-005A, U+0061-007A:    /ar.woff2 بس
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** الموقع فيه [[html[dir=rtl] * { font-family: "Cairo" !important }]]، فبلوكات الكود في صفحة الشرح طلعت بخط Cairo مش mono. وفيه label بـ [[text-transform: uppercase; letter-spacing: .18em]] متطبّق على العربي والإنجليزي. صلّح الاتنين: الخط متغير على [[body]] بيتورّث، والـ label بقاعدة [[:lang(ar)]] بتصفّر الـ letter-spacing.`, done: R`Computed font-family بتاع [[<code>]] بيبدأ بخط mono، و [[!important]] اتمسحت، والـ label العربي letter-spacing بتاعه [[normal]]. ملاحظة اتقاست: Chrome 156 أصلًا مش بيطبّق letter-spacing على العربي (عرض «مبرمجين» فضل 114.3px بيه ومن غيره، و «Coders» زاد من 96.9 لـ 135.3)، بس متصفحات تانية أو نسخ قديمة ممكن تقطّع الحروف، فالتصفير لسه صح.`, sol: R`~~~live 160 160 index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>خطوط</title>
<style>
  :root { --font-sans: "Cairo", system-ui, sans-serif; --font-mono: ui-monospace, Consolas, monospace; }
  body { font-family: var(--font-sans); }
  code, pre { font-family: var(--font-mono); }
  .label { text-transform: uppercase; letter-spacing: .18em; }
  .label:lang(ar) { letter-spacing: normal; }
</style>
</head>
<body>
<main>
  <h1>الشرح</h1>
  <p>استخدم <code>npm install</code> وبعدين شغّل.</p>
  <span id="ar" class="label">مبرمجين</span>
  <span id="en" class="label" lang="en">Coders</span>
</main>
</body>
</html>
~~~

**التصليح الأول:** [[html[dir=rtl] * { font-family: "Cairo" !important }]] بيضرب كل عنصر مباشرة، فبيغلب الوراثة وأي قاعدة تانية. لما المتغير يتحط على [[body]]، العناصر بتورثه، و [[code]] يقدر يكتب خطه عادي.

**التصليح التاني:** [[.label:lang(ar)]] بيطابق أي عنصر لغته عربي، حتى لو اللغة جاية من [[<html lang="ar">]]. و [[lang="en"]] على الـ span بيخرجه منها. فالإنجليزي بياخد 0.18em، والعربي [[normal]].

**ليه:** الحروف العربي موصولة، والمسافات بينها بتقطّع الوصلة في المتصفحات اللي بتطبّقها. وزي ما اتقاس في Chrome 156 المتصفح نفسه بيتجاهلها، بس مش كل المتصفحات كده.

**الغلطة الشائعة:** تكتب [[:lang(ar) .label]]. ده معناه «label جوه أي عنصر عربي»، و [[<html>]] عربي، فالإنجليزي كمان يتصفّر. جرّبتها في الأول وطلعت كده: [[letter-spacing]] بتاع الإنجليزي بقى [[normal]].

~~~text الناتج
font-family بتاع code: ui-monospace, Consolas, monospace
letter-spacing للعربي: normal
letter-spacing للإنجليزي: 2.88px (0.18em من 16px)
axe صفر
~~~` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** من غير Next، اعمل خط احتياطي مظبوط بإيدك: [[@font-face { font-family: "Cairo Fallback"; src: local("Arial"); size-adjust: ...; ascent-override: ... }]] وحطه تاني واحد في الـ stack. جرّب قيم لحد ما الفقرة بالخطين ليها نفس الارتفاع تقريبًا.`, done: R`ارتفاع الفقرة بالاحتياطي وبالخط الحقيقي ([[offsetHeight]]) الفرق بينهم أقل من 2%، وفي Performance › Layout Shifts مفيش shift وقت ما الخط يوصل، ومن غير الاحتياطي المظبوط فيه shift. وعرفت إن ده بالظبط اللي next/font بيعمله لوحده.`, sol: R`~~~css fallback.css
@font-face {
  font-family: Cairo;
  src: url(/cairo-ar.woff2) format("woff2");
  font-display: swap;
}
@font-face {
  font-family: "Cairo Fallback";
  src: local("Arial");
  size-adjust: 118%;
  ascent-override: 110.4%;
  descent-override: 48.4%;
  line-gap-override: 0%;
}
body { font-family: Cairo, "Cairo Fallback", sans-serif; }
~~~

**الحساب:** ارتفاع سطر Cairo كبير: ascent 1.303 و descent 0.571 من حجم الخط. Arial أقل بكتير، فالفقرة بتطول لما الخط يوصل.

1. [[ascent-override]] و [[descent-override]] بيدّوا Arial نفس ارتفاع السطر.
2. [[size-adjust]] بيغيّر عرض الحروف، فالسطر يتكسر في نفس المكان تقريبًا. وبما إنه بيضرب كل المقاييس، قسمنا: 130.3 ÷ 1.18 = 110.4.
3. جرّبت من 84٪ لـ 136٪. من 112 لـ 124 عدد السطور مطابق، فاخترت النص.

**الغلطة الشائعة:** تظبط على فقرة واحدة وعرض واحد وتفتكر إنها متطابقة دايمًا. عدد السطور بيتغيّر مع النص والعرض، بس الفرق بيبقى صغير. وده بالظبط اللي next/font بيحسبه لوحده.

~~~text الناتج
ارتفاع الفقرة (عرض 600 ، خط 18px):
Cairo                297
Arial عادي           168
Cairo Fallback       297    الفرق 0٪

الخط اتأخر 800ms:
                  الارتفاع قبل ← بعد     CLS
Arial عادي        168 ← 297              0.0739
Cairo Fallback    297 ← 297              0
~~~` },
          ],
          desc: R`[[next/font/google]] بينزّل الخط وقت الـ build ويخدمه من موقعك (مفيش request لجوجل)، وبيعمل خط احتياطي مقاساته مظبوطة فالكلام ميتنطش لما الخط الحقيقي يوصل. و [[variable]] بيطلّعه كمتغير CSS تربطه بـ Tailwind.

برا Next بتكتب [[@font-face]] بنفسك: ملف [[woff2]] من موقعك، و [[font-display: swap]] عشان الكلام يظهر بخط النظام لحد ما خطك يتحمّل.`,
          example: R`// app/layout.tsx
import { Cairo } from "next/font/google";
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });
<html lang="ar" dir="rtl" className={cairo.variable}>
// globals.css
@theme inline {
  --font-sans: var(--font-cairo), system-ui, sans-serif;
}
// من غير Next
@font-face {
  font-family: "Cairo";
  src: url("/fonts/cairo-var.woff2") format("woff2");
  font-weight: 200 1000;
  font-display: swap;
}`,
          try: R`حط Cairo بـ next/font، وافتح Network وفلتر على Font: هتلاقي ملف woff2 جاي من [[/_next/static/media]] مش من جوجل. وبعدين بطّأ النت (Slow 4G) واعمل refresh وشوف الكلام بيظهر بخط النظام وبعدين يتبدّل.`,
          flag: "script",
          deep: {
            why: "الخط تقل خفي: ملف أو اتنين، وكل واحد عشرات الـ KB، ولو جاي من سيرفر تاني بعد ما الـ CSS يتحمّل بيتأخر أكتر. والصفحة يا إما تفضل من غير كلام، يا إما الكلام يظهر بخط وبعدين يتبدّل ويتنط لأن المقاسات مختلفة (CLS).",
            how: R`[[font-display]] بيحدد المتصفح يعمل إيه لحد ما الخط يوصل: [[block]] يخفي الكلام شوية، و [[swap]] يعرضه بالخط الاحتياطي على طول ويبدّل أول ما يوصل، و [[optional]] يستنى لحظة، ولو الخط موصلش يكمّل بالاحتياطي في الصفحة دي (مفيش تبديل خالص). next/font الافتراضي swap.

مشكلة swap: الخط الاحتياطي (Arial مثلًا) عرض حروفه وارتفاع سطوره مختلف، فلما يتبدّل الفقرات بتطول أو تقصر والصفحة تتنط. next/font بيحل ده بـ [[adjustFontFallback]] (شغال افتراضيًا): بيعمل [[@font-face]] للخط الاحتياطي بـ [[size-adjust]] وقيم محسوبة، بحيث يبقى قد خطك تقريبًا.

[[subsets]] بيحدد أنهي subsets يتعملها preload. الباقي بيتخدم من موقعك برضه، والمتصفح بيحمّله بس لو الصفحة فيها حروف منه (unicode-range). والـ variable fonts ملف واحد لكل الأوزان بدل ملف لكل وزن. و [[--font-sans]] في Tailwind هو الخط الافتراضي للصفحة كلها (الـ Preflight بيحطه على html)، فتغييره بيغيّر الموقع كله.

و [[@import url(...)]] لخط من سيرفر خارجي جوه ملف الـ CSS أسوأ حالة: المتصفح لازم يحمّل الـ CSS بتاعك، ويلاقي الـ import، ويحمّل CSS الخط، ويلاقي ملف الخط، ويحمّله. سلسلة requests واحد ورا التاني.`,
            when: R`في Next دايمًا next/font. في Vite أو PHP: [[@font-face]] بملفات woff2 عندك، و [[<link rel="preload" as="font" type="font/woff2" crossorigin>]] للخط الأساسي بس.`,
            mistakes: R`في مشروع حقيقي كان globals.css بيبدأ بـ [[@import url("https://fonts.example.com/...")]] لخط لاتيني جنب خطوط next/font: request خارجي بيوقف الرسم، وكان ممكن يتنقل لـ [[next/font/local]]. وتحمّل 6 أوزان وانت بتستخدم 2. وتنسى subset الـ [[arabic]] فملف العربي ميتعملوش preload: الكلام يظهر بخط النظام الأول ويتبدّل متأخر (الملف بيتحمّل من موقعك برضه، بس بعد ما المتصفح يكتشف إنه محتاجه).`
          },
          teach: R`## الخط بقى ملف من موقعك

[[next/font]] بينزّل الخط من Google **وقت الـ build**، ويحطه جوه مشروعك، ويكتب الـ [[@font-face]] لوحده. والمستخدم بياخد الخط من سيرفرك انت. حطينا الجزء الأول في مشروع Next.js 16.4 (Tailwind 4.3.3) وعملنا build وفتحناه في Chrome، والجزء التاني ([[@font-face]] بإيدك) في صفحة Vite.

---

## ١. [[import { Cairo } from "next/font/google";]]

كل خط في Google Fonts ليه function بنفس اسمه. ولو الاسم فيه مسافة بتبقى [[_]]: [[Noto_Kufi_Arabic]].

## ٢. [[const cairo = Cairo({ ... });]]

| الخيار | يعني |
|---|---|
| [[subsets: ["arabic", "latin"]]] | أنهي أجزاء من الخط يتعملها preload (تحت) |
| [[variable: "--font-cairo"]] | اعمل متغير CSS بالاسم ده فيه اسم الخط |
| [[display: "swap"]] | [[font-display: swap]]: اعرض الكلام فورًا بخط احتياطي وبدّل لما الخط يوصل |

Cairo خط **variable**: ملف واحد فيه كل الأوزان، فمش محتاج [[weight]]. وده باين في الـ CSS اللي اتولّد: [[font-weight:200 1000]].

## ٣. [[<html lang="ar" dir="rtl" className={cairo.variable}>]]

[[cairo.variable]] اسم كلاس اتولّد وقت الـ build. في الـ HTML طلع [[class="pW5XIG_variable"]]، والـ CSS بتاعه:

~~~text من الـ CSS الناتج
.pW5XIG_variable{--font-cairo:"Cairo", "Cairo Fallback"}
~~~

يعني الكلاس ده بس بيعرّف المتغير على html، ومش بيغيّر أي خط لوحده.

## ٤. [[globals.css]]: [[@theme inline]]

~~~text globals.css
@theme inline {
  --font-sans: var(--font-cairo), system-ui, sans-serif;
}
~~~

- [[--font-sans]] هو الخط الافتراضي في Tailwind، والـ Preflight بيحطه على [[html]]، فالموقع كله بياخده.
- [[var(--font-cairo)]]: هات قيمة المتغير اللي next/font عمله.
- [[system-ui, sans-serif]]: لو مفيش، خط النظام.
- [[inline]]: Tailwind يحط القيمة نفسها مكان ما بتتستخدم بدل [[var(--font-sans)]]. في الـ CSS الناتج لقينا [[--default-font-family:var(--font-cairo), system-ui, sans-serif]]، ومفيش [[--font-sans]] خالص. ده المطلوب لما قيمة في الـ theme بتشاور على متغير تاني: المتغير يتقري في مكان الاستخدام.

والنتيجة المحسوبة على الفقرة:

~~~text getComputedStyle
font-family: Cairo, "Cairo Fallback", system-ui, sans-serif
~~~

## ٥. اللي حصل وقت الـ build

next/font كتب 4 [[@font-face]]. ٣ لـ Cairo، كل واحد لجزء من الحروف، وواحد للخط الاحتياطي:

| الملف | الحروف ([[unicode-range]]) | preload |
|---|---|---|
| [[9ff27b8a0a8f3dc0-s.p....woff2]] | العربي ([[U+6??]]...) | أيوه |
| [[d41831e24743a3c1-s.p....woff2]] | اللاتيني الأساسي ([[U+??]]...) | أيوه |
| [[a5b03b231ce290a0-s....woff2]] | latin-ext (حروف أوروبية زيادة) | لأ |

- [[unicode-range]]: المتصفح بيحمّل الملف بس لو الصفحة فيها حروف من المدى ده.
- الـ [[.p.]] في الاسم = عليه [[<link rel="preload">]] في الـ head. اللي في [[subsets]] بس هما اللي اتعملهم preload.

والخط الاحتياطي:

~~~text من الـ CSS الناتج
@font-face{font-family:Cairo Fallback;src:local(Arial);ascent-override:137.65%;descent-override:60.32%;line-gap-override:0.0%;size-adjust:94.66%}
~~~

ده Arial اللي على الجهاز ([[local(Arial)]])، بس متعدّل: [[size-adjust:94.66%]] بيصغّر حروفه، و [[ascent-override]] و [[descent-override]] بيظبطوا ارتفاع السطر، عشان مقاساته تبقى قريبة من Cairo. فلما Cairo يوصل ويتبدّل، الكلام ميتنطش.

## ٦. في Chrome

~~~text الـ Network (نوع font)
/_next/static/media/9ff27b8a0a8f3dc0-s.p.40_3w74kn95bo.woff2
/_next/static/media/d41831e24743a3c1-s.p.08tn9snzkmifr.woff2
~~~

- ملفين بس اتحمّلوا: العربي واللاتيني، لأن الصفحة فيها عربي وكلمة Hello. الـ latin-ext متحمّلش.
- الاتنين من [[localhost]]، ومفيش ولا request لـ [[fonts.googleapis.com]] أو [[fonts.gstatic.com]].
- في الـ head لقينا [[<link rel="preload" as="font" type="font/woff2" crossorigin>]] للملفين دول.
- Chrome قال إن الكلام اترسم فعلًا بخط [[Cairo]] (custom).

---

## ٧. من غير Next: [[@font-face]] بإيدك

~~~text globals.css
@font-face {
  font-family: "Cairo";
  src: url("/fonts/cairo-var.woff2") format("woff2");
  font-weight: 200 1000;
  font-display: swap;
}
~~~

- [[font-family: "Cairo"]]: الاسم اللي هتكتبه بعدين في [[font-family]]. انت اللي بتختاره.
- [[src: url(...) format("woff2")]]: الملف من موقعك، و [[woff2]] أصغر صيغة خطوط.
- [[font-weight: 200 1000]]: الملف ده بيغطي كل الأوزان من 200 لـ 1000 (variable).
- [[font-display: swap]]: نفس الكلام اللي فوق.

جربناه في صفحة Vite، وأخّرنا ملف الخط ثانيتين عمدًا:

| الوقت | الخط اللي اترسم بيه الكلام | حالة الخط |
|---|---|---|
| 208ms | Segoe UI (خط ويندوز) | [[loading]] |
| 2340ms | Cairo | [[loaded]] |

يعني الكلام ظهر على طول بخط النظام، واتبدّل لما Cairo وصل. ده [[swap]]. بس هنا مفيش [[Cairo Fallback]] متظبط، فلو المقاسات مختلفة الكلام ممكن يتنط وقت التبديل، وده اللي next/font بيحله لوحده.

## الخلاصة

| | next/font | [[@font-face]] بإيدك |
|---|---|---|
| الملف | بينزل وقت الـ build ويتخدم من موقعك | انت بتحطه في [[public/fonts]] |
| preload | لوحده للـ [[subsets]] | [[<link rel="preload">]] بإيدك |
| خط احتياطي متظبط | لوحده ([[size-adjust]]) | مش موجود إلا لو كتبته |
| الربط بـ Tailwind | [[variable]] + [[--font-sans]] | [[--font-sans: "Cairo", ...]] |

- متنساش [[arabic]] في [[subsets]]، وإلا ملف العربي ميتعملوش preload.
- مفيش [[<link>]] لـ Google Fonts ولا [[@import url(...)]].`,
          lines: [
            R`أي خط من Google Fonts كـ function (المسافة في الاسم بتبقى [[_]]).`,
            R`الـ subsets اللي هيتعملها preload (العربي واللاتيني)، والباقي بيتخدم من موقعك برضه بس مش بيتحمّل غير لو اتستخدم. ومتغير CSS اسمه [[--font-cairo]]. Cairo خط variable فمش محتاج weights.`,
            "الكلاس بيعرّف المتغير على html.",
            R`بلوك Tailwind بيعرّف توكنز، والسطر اللي جواه بيخلّي [[font-sans]] (الخط الافتراضي للصفحة) يبقى Cairo.`,
            "Cairo الأول، ولو محمّلش خط النظام.",
            R`قفلة. [[inline]] لأنه بيشاور على متغير.`,
            "برا Next: تعريف الخط بإيدك.",
            R`الاسم اللي هتستخدمه في [[font-family]].`,
            "ملف woff2 من موقعك (أصغر صيغة).",
            "ملف variable واحد فيه كل الأوزان من 200 لـ 1000.",
            "اعرض الكلام فورًا بخط احتياطي وبدّل لما الخط يوصل.",
            "قفلة."
          ],
          sol: R`في Network بفلتر Font: هتلاقي ملف أو اتنين [[.woff2]] بأسماء فيها hash زي [[/_next/static/media/xxxxxxxx-s.p.woff2]]، والدومين هو دومين موقعك (localhost:3000)، ومفيش ولا request لـ [[fonts.googleapis.com]] ولا [[fonts.gstatic.com]]. Next نزّل الخط وقت الـ build وبيقدّمه من عندك. والـ [[.p.]] في الاسم معناها إن عليه preload في الـ head.

مع Slow 4G وrefresh: الكلام بيظهر الأول بخط النظام وبعد ثانية أو اتنين بيتبدّل لـ Cairo (ده الـ [[swap]]). والنطّة وقت التبديل صغيرة جدًا، لأن next/font بيعمل خط fallback اسمه زي [[Cairo Fallback]] معدّل بـ [[size-adjust]] عشان مقاساته تبقى قريبة من Cairo. هتلاقيه في Computed › font-family.

لو لقيت request لجوجل، يبقى فيه [[<link>]] لـ Google Fonts لسه في الـ layout أو [[@import url(...)]] في الـ CSS، امسحهم. ولو الخط متطبقش خالص، غالبًا [[--font-sans]] مش بيقرا [[var(--font-cairo)]] أو الـ [[className={cairo.variable}]] مش على [[<html>]].`
        },
        {
          cmd: "lucide-react",
          ref: [
            { t: "Lucide: lucide-react", url: "https://lucide.dev/guide/react" },
            { t: "Lucide: Accessibility", url: "https://lucide.dev/how-to/accessibility" },
            { t: "Simple Icons", url: "https://simpleicons.org/" },
          ],
          title: "أيقونات SVG كمكونات React",
          desc: R`في [[lucide-react]] كل أيقونة مكون: [[<Search />]] و [[<Menu />]] و [[<ChevronLeft />]]. بتستورد اللي محتاجه بس، والباقي مش بيدخل الـ bundle. الحجم بـ [[size-4]]، واللون بياخد [[currentColor]] فبيمشي مع [[text-*]].

ومن v1 الأيقونات عليها [[aria-hidden]] افتراضيًا، فلو الزرار أيقونة بس، لازم تدّي الزرار نفسه اسم بـ [[aria-label]].`,
          example: R`import { Search, Menu, ChevronLeft, LoaderCircle } from "lucide-react";
<button className="inline-flex items-center gap-2 text-brand">
  <Search className="size-4" /> بحث
</button>
<button aria-label="افتح القايمة" className="md:hidden">
  <Menu className="size-6" strokeWidth={1.5} />
</button>
<ChevronLeft className="size-4 shrink-0 ltr:rotate-180" />
<LoaderCircle className="size-4 animate-spin motion-reduce:hidden" />`,
          try: R`اعمل زرار أيقونة بس من غير [[aria-label]] وافتح DevTools › Elements › Accessibility: اسمه فاضي. ضيف الـ label وشوف الاسم ظهر. وبعدين غيّر [[text-brand]] لـ [[text-red-600]] وشوف الأيقونة اتغيرت معاه.`,
          flag: "script",
          deep: {
            why: "الأيقونات كصور PNG بتتشوّه لما تكبر ومش بتاخد لون الكلام. وكـ font icons بتحمّل الخط كله عشان 10 أيقونات، وقارئ الشاشة ساعات يقرا حروف غريبة. SVG inline كمكون بيحل الاتنين: حاد في أي حجم، ولونه [[currentColor]]، وبتحمّل اللي بتستخدمه بس.",
            how: R`كل مكون بيرسم [[<svg>]] بـ [[viewBox="0 0 24 24"]] و [[stroke="currentColor"]] و [[fill="none"]]. [[currentColor]] معناها «لون الكلام بتاع العنصر»، فـ [[text-*]] على الأيقونة أو أي أب ليها بيلوّنها. والحجم الافتراضي 24، و [[size-4]] بيغلبه من الـ CSS.

[[strokeWidth]] بيغيّر سُمك الخط، وبيكبر مع الأيقونة. و [[absoluteStrokeWidth]] بيخليه ثابت بالبكسل مهما الأيقونة كبرت.

Tree-shaking: [[import { Search } from "lucide-react"]] مع bundler حديث بيدخّل Search بس. بس لو عملت [[import * as Icons]] واخترت بالاسم وقت التشغيل، الـ bundler مش هيعرف ويدخّل الكل (آلاف الأيقونات).

lucide v1 (2026): شال أيقونات البراندات (GitHub وفيسبوك وغيرهم)، وشال أسماء قديمة كانت متسابة كـ aliases (فلو import مش لاقي أيقونة دوّر على اسمها الجديد)، وبقى بيحط [[aria-hidden="true"]] على الأيقونات لوحده. ولو محتاج شعارات: Simple Icons أو SVG من البراند نفسه.`,
            when: "أي أيقونة UI في React. و shadcn بيستخدمه افتراضيًا.",
            mistakes: R`زرار أيقونة من غير اسم: قارئ الشاشة يقول «button» وخلاص. [[<Menu />]] من غير حجم جنب كلام صغير فيبان ضخم. وفي مشروع حقيقي زرار المنيو على الموبايل كان عليه [[aria-label="Toggle menu"]] كويس، بس ناقصه [[aria-expanded]] فقارئ الشاشة مش عارف القايمة مفتوحة ولا مقفولة (درس aria). و [[npm i lucide-react@latest]] من غير ما تقرا الـ changelog: من 0.x لـ 1.x أيقونات البراندات اتشالت والصفحة بقت 500 بـ [[Export Github doesn't exist in target module]].`
          },
          teach: R`## كل أيقونة component بيرسم [[<svg>]]

[[<Search />]] مش صورة بتتحمّل: ده component بيرسم [[<svg>]] جوه الصفحة نفسها. حطينا المثال في صفحة Vite ([[lucide-react]] 1.52، و Tailwind 4.3.3، و [[--color-brand]] متعرّف) وقسنا في Chrome، وزودنا زرار تالت فيه [[<Menu />]] من غير [[aria-label]] للمقارنة.

---

## ١. [[import { Search, Menu, ChevronLeft, LoaderCircle } from "lucide-react";]]

بتستورد كل أيقونة باسمها. والأسامي PascalCase (كل كلمة أولها كابيتال) لأنها components.

وده بيفرق في الحجم. عملنا build لـ ٣ صفحات صغيرة بـ Vite وقارنّا ملف الـ JavaScript:

| الصفحة | حجم الـ JS |
|---|---|
| React بس، من غير أيقونات | 219.53 kB |
| [[import { Search, Menu }]] | 222.99 kB: زيادة 3.5 kB بس |
| [[import * as Icons]] واختيار الأيقونة بالاسم وقت التشغيل | **984.15 kB**: كل الأيقونات دخلت |

الاستيراد بالاسم زوّد 3.5 kB بس. لكن [[import * as Icons]] مع [[Icons[name]]] دخّل كل الأيقونات، لأن الـ bundler مش عارف وقت الـ build انت هتختار أنهي واحدة. ده اسمه tree-shaking: الـ bundler بيشيل الكود اللي محدش استخدمه، بس لازم يقدر يشوف ده من الكود.

## ٢. الـ SVG اللي بيطلع

ده اللي [[<Search className="size-4" />]] رسمه:

~~~text الناتج
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
     class="lucide lucide-search size-4" aria-hidden="true">
  <path d="m21 21-4.34-4.34"></path>
  <circle cx="11" cy="11" r="8"></circle>
</svg>
~~~

| الـ attribute | يعني |
|---|---|
| [[width="24" height="24"]] | الحجم الافتراضي 24px |
| [[viewBox="0 0 24 24"]] | الرسمة مرسومة على شبكة 24×24، وبتكبر وتصغر من غير ما تبوظ |
| [[fill="none"]] | مفيش تلوين جوه الأشكال، خطوط بس |
| [[stroke="currentColor"]] | لون الخط = لون الكلام ([[color]]) بتاع العنصر |
| [[stroke-width="2"]] | تخانة الخط 2 من 24 |
| [[aria-hidden="true"]] | قارئ الشاشة يتجاهلها. lucide v1 بيحطه لوحده |

و [[className]] بتاعك اتضاف جنب [[lucide lucide-search]].

## ٣. الزرار الأول: أيقونة وكلام

~~~text App.tsx
<button className="inline-flex items-center gap-2 text-brand">
  <Search className="size-4" /> بحث
</button>
~~~

- [[inline-flex items-center gap-2]]: الأيقونة والكلمة جنب بعض، في النص رأسيًا، و 8px بينهم.
- [[text-brand]] على الزرار: لون الكلام. والأيقونة جوه الزرار، فـ [[currentColor]] بتاعها بياخد نفس اللون.
- [[size-4]]: 16×16. الـ CSS بيغلب [[width="24"]] اللي على الـ svg.

القياس: الأيقونة 16px و [[stroke]] بتاعها [[oklch(0.55 0.2 265)]]، نفس لون الـ brand. غيّرنا [[text-brand]] لـ [[text-red-600]]: الكلام والأيقونة الاتنين بقوا [[oklch(0.577 0.245 27.325)]].

## ٤. الزرار التاني: أيقونة بس

~~~text App.tsx
<button aria-label="افتح القايمة" className="md:hidden">
  <Menu className="size-6" strokeWidth={1.5} />
</button>
~~~

- [[aria-label]]: اسم الزرار لقارئ الشاشة، لأن مفيش كلام جواه والأيقونة [[aria-hidden]].
- [[md:hidden]]: مستخبي من 768px وطالع. على عرض 800 الزرار كان [[display: none]]، وعلى 375 ظهر 24×24.
- [[size-6]] = 24px. و [[strokeWidth={1.5}]] = خط أرفع من الافتراضي، وطلع على الـ svg [[stroke-width="1.5"]].

الـ Accessibility tree على عرض 375:

~~~text الناتج
- button "بحث"
- button "افتح القايمة"
- button
~~~

التالت هو اللي زودناه من غير [[aria-label]]: [[button]] من غير اسم. قارئ الشاشة هيقول «button» وخلاص.

## ٥. [[<ChevronLeft className="size-4 shrink-0 ltr:rotate-180" />]]

- [[ChevronLeft]]: سهم صغير بيشاور شمال، يعني «التالي» في صفحة عربي.
- [[shrink-0]]: في flex ميتصغرش لو الكلام اللي جنبه طويل.
- [[ltr:rotate-180]]: في صفحة إنجليزي لفّه نص لفة فيشاور يمين.

| [[lang]] و [[dir]] على html | [[rotate]] المحسوب |
|---|---|
| [[ar]] و [[rtl]] | [[none]]: السهم زي ما هو بيشاور شمال |
| [[en]] و [[ltr]] | [[180deg]]: اتلف نص لفة فبيشاور يمين |

## ٦. [[<LoaderCircle className="size-4 animate-spin motion-reduce:hidden" />]]

- [[animate-spin]]: animation اسمها [[spin]] مدتها 1s، بتلف على طول.
- [[motion-reduce:hidden]]: لو المستخدم مفعّل «حركة أقل» في نظامه ([[prefers-reduced-motion: reduce]])، اخفيها.

حاكينا الإعداد ده في Chrome: الأيقونة بقت [[display: none]] ومقاسها 0×0.

## الخلاصة

| عايز | اكتب |
|---|---|
| الحجم | [[size-4]] أو [[size-6]] |
| اللون | [[text-*]] على الأيقونة أو أي أب |
| تخانة الخط | [[strokeWidth={1.5}]] |
| زرار أيقونة بس | [[aria-label]] على الزرار |
| حجم bundle صغير | [[import { Name }]] مش [[import *]] |

- الأيقونة [[aria-hidden]] لوحدها، فالاسم لازم ييجي من الزرار.
- متلوّنهاش بـ [[fill-*]]: دي خطوط، لونها [[stroke]].

---

## فخ: ترقية major شالت أيقونة GitHub والصفحة بقت 500

### العَرَض

مشروع Next 16.4.4 فيه footer بأيقونة GitHub من [[lucide-react@0.577.0]] (آخر نسخة 0.x). حد عمل [[npm i lucide-react@latest]] (عشان أيقونة جديدة)، وفجأة **كل** الصفحات اللي فيها الـ footer:

~~~text curl -s -o /dev/null -w "HTTP: %{http_code}\n" http://localhost:4311/ar
HTTP: 500
~~~

~~~text sed 's/\x1b\[[0-9;]*m//g' dev.log | tail -20
⨯ ./app/components/Footer.tsx:1:1
Error: Export Github doesn't exist in target module
> 1 | import { Github, Mail } from "lucide-react";
    | ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

The export Github was not found in module [project]/node_modules/lucide-react/dist/esm/lucide-react.mjs [app-rsc] (ecmascript).
Did you mean to import Gift?
All exports of the module are statically known (It doesn't have dynamic exports). So it's known statically that the requested export doesn't exist.

Import trace:
  Server Component:
    ./app/components/Footer.tsx
    ./app/[lang]/page.tsx

 GET /ar 500 in 1345ms (next.js: 1187ms, application-code: 158ms)
~~~

- [[Export Github doesn't exist]]: الاسم مش موجود في الباكدج.
- [[Did you mean to import Gift?]]: Turbopack بيقترح أقرب اسم بالحروف. **متصدّقوش**: Gift أيقونة هدية، ملهاش علاقة.
- [[Import trace]]: مين استورد الملف ده، لحد الصفحة.

و TypeScript بيقول نفس الكلام من غير ما تشغّل حاجة:

~~~text npx tsc --noEmit
app/components/Footer.tsx(1,10): error TS2305: Module '"lucide-react"' has no exported member 'Github'.
~~~

ورقم الخروج [[2]]. يعني لو [[tsc --noEmit]] أو [[next build]] في الـ CI، كان اتمسك قبل ما يوصل لحد.

### التشخيص بالترتيب

١. **إيه اللي اتغيّر في [[package.json]]؟**

~~~text grep lucide package.json   (قبل ← بعد)
    "lucide-react": "^0.577.0",
    "lucide-react": "^1.67.0",
~~~

نسخة **major** جديدة (0 ← 1). والـ major معناها «فيه حاجات اتشالت أو اتغيّرت».

٢. **النسخ المتاحة، والمتسطبة فعلًا:**

~~~text npm view lucide-react versions --json | tail -5
  "1.64.0",
  "1.65.0",
  "1.66.0",
  "1.67.0"
]
~~~

~~~text head -5 node_modules/lucide-react/package.json
{
  "name": "lucide-react",
  "description": "A Lucide icon library package for React applications.",
  "version": "1.67.0",
~~~

٣. **الأيقونة موجودة في الباكدج الجديد؟**

~~~text grep -ciE "github" node_modules/lucide-react/dist/lucide-react.d.ts
0
~~~

ولا مرة. وعدد الأيقونات:

~~~text ls node_modules/lucide-react/dist/esm/icons | grep -c '\.mjs$'
2296
~~~

يعني الأيقونات **زادت** (في 0.577.0 كانوا 1951 ملف)، بس GitHub مش منهم.

٤. **إيه اللي اتشال بالظبط؟** من غير ما تسطّب القديمة، نزّل الباكدج كملف واقرا منه:

~~~bash
npm pack lucide-react@0.577.0
tar -xzf lucide-react-0.577.0.tgz package/dist/lucide-react.d.ts
grep -oE "declare const (Github|Gitlab|Facebook|Instagram|Linkedin|Twitter|Youtube|Figma|Slack)\b" package/dist/lucide-react.d.ts | sort -u
~~~

[[npm pack]] بينزّل الـ [[.tgz]] بتاع النسخة دي بس (مش بيسطّب)، و [[tar -xzf ... مسار]] بيطلّع الملف ده بس. وقارنّا قايمة أكبر بين النسختين: اتشالوا [[Codepen]] و [[Codesandbox]] و [[Dribbble]] و [[Facebook]] و [[Figma]] و [[Framer]] و [[Github]] و [[Gitlab]] و [[Instagram]] و [[Linkedin]] و [[Pocket]] و [[Slack]] و [[Trello]] و [[Twitch]] و [[Twitter]] و [[Youtube]]، وفضل [[Rss]]. يعني v1 شال **أيقونات البراندات** كلها.

### ازاي حصل القفز ده؟ [[^]] على 0.x

[[^0.577.0]] معناها «أي 0.577.x»: في نسخ 0.x الـ caret بيقفل الرقم التاني كمان. اتأكدنا:

~~~text npm outdated lucide-react
Package       Current   Wanted  Latest  Location                   Depended by
lucide-react  0.577.0  0.577.0  1.67.0  node_modules/lucide-react  shop2
~~~

~~~text npm update lucide-react
up to date in 764ms
~~~

[[Wanted]] (أعلى نسخة الـ range بيسمح بيها) = 0.577.0، و [[npm update]] مغيّرش حاجة. القفز لـ 1.x محتاج حد يطلبه صريح: [[npm i lucide-react@latest]] أو [[npm i lucide-react]] من غير رقم (اللي بيكتب [[^1.67.0]])، أو أداة بتعمل كده.

### الحل (اختار واحد)

**(أ) ارجع واقفل النسخة بالظبط:**

~~~text npm i --save-exact lucide-react@0.577.0 && grep lucide package.json
    "lucide-react": "0.577.0",
~~~

[[--save-exact]] بيكتب الرقم من غير [[^]]، فمحدش هيرقّي غير لما يغيّر الرقم بإيده. سريع، بس انت كده فضلت على نسخة مش هتاخد أيقونات وتصليحات جديدة.

**(ب) خليك على 1.x، والبراند SVG من مصدر للبراندات:** [[simple-icons]] (16.36.0) فيه path البراندات الرسمية:

~~~tsx app/components/BrandIcon.tsx
import type { SimpleIcon } from "simple-icons";

export function BrandIcon({ icon, className }: { icon: SimpleIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={icon.path} />
    </svg>
  );
}
~~~

~~~tsx app/components/Footer.tsx
import { Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { BrandIcon } from "./BrandIcon";
...
<a href="https://github.com/acme" aria-label="GitHub"><BrandIcon icon={siGithub} className="size-5" /></a>
~~~

- [[fill="currentColor"]] مش [[stroke]]: أيقونات البراندات **مليانة**، عكس lucide (خطوط).
- [[siGithub.path]]: الـ [[d]] بتاع الشعار، و [[siGithub.hex]] لونه الرسمي ([[181717]]) لو احتجته.
- [[aria-hidden]] على الـ SVG و [[aria-label]] على اللينك (نفس قاعدة lucide).

بعدها: [[HTTP: 200]]، و [[npx tsc --noEmit]] خرج [[0]]. والـ footer server component، فالـ SVG بيتبعت HTML ومفيش JavaScript زيادة للمتصفح.

**ليه مش البدايل دي؟**

| البديل | ليه لأ |
|---|---|
| تصدّق [[Did you mean Gift?]] | أيقونة تانية خالص |
| تنسخ ملف الأيقونة من 0.577.0 جوه مشروعك | شغّال، بس انت كده بتصون نسخة من مكتبة. لو هتنسخ SVG، انسخه من مصدر للبراندات |
| تفضل على 0.x للأبد | مفيش أيقونات جديدة ولا تصليحات. اختار (أ) وانت عارف إنه مؤقت |
| تشيل الأيقونة وتحط كلمة «GitHub» | بيحل الـ 500، بس الديزاين اتغيّر من غير ما حد يقرر |

### إزاي متتكررش

- قبل أي ترقية major: اقرا الـ changelog أو صفحة الـ releases بتاعة المكتبة، ودوّر على «removed» أو «breaking».
- [[npm outdated]] بيوريك [[Latest]] أكبر من [[Wanted]] بـ major = محتاجة قرار، مش [[npm update]].
- [[npm i --save-exact]]، أو مرة واحدة للمشروع [[.npmrc]] فيه [[save-exact=true]] (جربنا: [[npm config get save-exact]] طلّع [[true]] جوه الفولدر).
- [[npx tsc --noEmit]] أو [[next build]] في الـ CI: كان هيقف بـ [[TS2305]] قبل الـ merge.`,
          lines: [
            "استورد الأيقونات بالاسم. اللي مش مستورد مش بيدخل الـ bundle.",
            R`زرار فيه أيقونة وكلام: اللون من [[text-brand]] بيوصل للأيقونة.`,
            "16px، والكلام اللي جنبها هو اسم الزرار.",
            R`قفلة الزرار الأول: الأيقونة والكلمة جواه، فالكلمة هي اسمه.`,
            R`زرار أيقونة بس: [[aria-label]] هو اسمه لقارئ الشاشة.`,
            "الأيقونة نفسها مخفية عن قارئ الشاشة، وخطها أرفع من الافتراضي (2).",
            R`قفلة الزرار التاني: مفيهوش كلام، فاسمه جاي من [[aria-label]] بس.`,
            R`سهم «التالي» في صفحة عربي بيشاور شمال، وفي الإنجليزي بيلف لليمين. و [[shrink-0]] عشان ميتزنقش جنب كلام طويل.`,
            "loader بيلف، ويختفي عند اللي طالبين حركة أقل."
          ],
          sol: R`زرار الأيقونة من غير [[aria-label]]: في Accessibility pane هتلاقي Role [[button]] و Name فاضي، وقارئ الشاشة بيقول «button» بس، و Lighthouse بيطلّعه في «Buttons do not have an accessible name». بعد [[aria-label="افتح القايمة"]] الـ Name بقى «افتح القايمة» وجنبه إنه جاي من [[aria-label]].

لما تغيّر [[text-brand]] لـ [[text-red-600]] على الزرار: الأيقونة والكلمة الاتنين بقوا أحمر مع بعض، لأن الـ SVG بتاع lucide مرسوم بـ [[stroke="currentColor"]]، يعني بياخد لون الـ [[color]] من الأب. لو فتحت الـ SVG في Elements هتلاقي [[stroke="currentColor"]] و [[fill="none"]].

الغلط الشائع: تحاول تلوّن الأيقونة بـ [[fill-red-600]] فتطلع مليانة ومشوّهة، لأن lucide أيقونات خطوط. اللون بالـ [[text-*]] والتخانة بـ [[strokeWidth]].

ولو الصفحة بقت 500 بعد ترقية lucide واللوج فيه [[Export Github doesn't exist in target module]]: v1 شال أيقونات البراندات. [[grep lucide package.json]] هتلاقي [[^1.x]]. ارجع بـ [[npm i --save-exact lucide-react@0.577.0]]، أو خليك على 1.x وحط الشعار من [[simple-icons]] بـ [[fill="currentColor"]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[package.json]] فيه [[lucide-react: "^0.577.0"]] و [[react: "^19.2.0"]]. لو آخر نسخ متاحة 0.577.3 و 1.67.0 لـ lucide، و 19.3.1 و 20.0.0 لـ react، [[npm update]] هيسطّب إيه لكل واحدة؟ اكتب، وبعدين اعرف من [[npm outdated]] على مشروع حقيقي إن عمود [[Wanted]] بيقول نفس الكلام.`, done: R`كتبت 0.577.3 لـ lucide (الـ caret على 0.x بيقفل الرقم التاني) و 19.3.1 لـ react (مش 20)، وتقدر تشاور على عمود [[Wanted]] في [[npm outdated]] وتشرحه.`, sol: R`~~~bash
npx semver -r "^0.577.0" 0.577.0 0.577.3 1.67.0
npx semver -r "^19.2.0" 19.2.0 19.3.1 20.0.0
npm outdated
~~~

**الإجابة:** lucide هتبقى 0.577.3، و react هتبقى 19.3.1.

**ليه:** الـ caret [[^]] بيسمح بأي تحديث مش كاسر، والتعريف معتمد على أول رقم مش صفر:

- [[^19.2.0]]: أول رقم مش صفر هو 19، فبيسمح بأي 19.x.x، ومش 20.
- [[^0.577.0]]: الرقم الأول صفر، فأول رقم مش صفر هو 577، فبيسمح بـ 0.577.x بس.

و semver بتعتبر كل [[0.x]] غير ثابتة، فأي زيادة في الرقم التاني ممكن تكسر. عشان كده 1.67.0 مش هتوصل.

في [[npm outdated]]: [[Wanted]] أعلى نسخة بتطابق الـ range، و [[Latest]] أحدث نسخة منشورة. لو الاتنين مختلفين، [[npm update]] مش هيوصلك لـ Latest.

**الغلطة الشائعة:** تفتكر إن [[npm update]] بيجيب آخر نسخة. لازم [[npm install pkg@latest]].

~~~text الناتج
^0.577.0 بيطابق: 0.577.0 ، 0.577.3
^19.2.0 بيطابق: 19.2.0 ، 19.3.1

npm outdated (lab بنسخة 0.577.0 ، و latest وقت التجربة 1.68.0):
Package       Current  Wanted   Latest
lucide-react  0.577.0  0.577.0  1.68.0
~~~` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صلّح المكوّن البايظ ده بعد الترقية لـ lucide 1.x من غير ما ترجع النسخة: [[import { Github, Youtube, Mail } from "lucide-react"]]. استخدم [[simple-icons]] للبراندين و [[BrandIcon]] زي الدرس، وأثبت بـ [[npx tsc --noEmit]] و [[curl -w "%{http_code}"]].`, done: R`[[tsc]] خرج 0، والصفحة [[200]]، و [[curl | grep -o "<svg" | wc -l]] بيعدّ ٣ أيقونات، واللينكات عليها [[aria-label]].`, sol: R`~~~tsx BrandIcon.tsx
import type { SimpleIcon } from "simple-icons";

export function BrandIcon({ icon, className }: { icon: SimpleIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={icon.path} />
    </svg>
  );
}
~~~

~~~tsx Footer.tsx
import { Mail } from "lucide-react";
import { siGithub, siYoutube } from "simple-icons";
import { BrandIcon } from "./BrandIcon";

export function Footer() {
  return (
    <footer className="flex gap-4 p-4">
      <a href="https://github.com/acme" aria-label="GitHub"><BrandIcon icon={siGithub} className="size-5" /></a>
      <a href="https://www.youtube.com/@acme" aria-label="YouTube"><BrandIcon icon={siYoutube} className="size-5" /></a>
      <a href="mailto:hello@example.com" aria-label="الإيميل"><Mail className="size-5" aria-hidden="true" /></a>
    </footer>
  );
}
~~~

~~~bash
npx tsc --noEmit
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/
curl -s http://localhost:3000/ | grep -o "<svg" | wc -l
~~~

**ليه:** lucide 1.x شالت أيقونات البراندات، و [[Mail]] لسه موجودة لأنها أيقونة عامة. فبنسيب [[Mail]] من lucide، ونجيب البراند من [[simple-icons]].

[[BrandIcon]] بيرسم [[icon.path]] بـ [[fill="currentColor"]]، فاللون جاي من اللينك. و simple-icons أشكال ملية، عكس lucide اللي خطوط. عشان كده [[fill]] مش [[stroke]].

و [[aria-label]] على اللينك هو الاسم، والأيقونة [[aria-hidden]].

**انتبه لحاجتين:** [[siLinkedin]] مش موجودة في simple-icons 16.36.0 ([[tsc]] بيقول [[has no exported member]])، فـ LinkedIn محتاج SVG من ملفات الشركة الرسمية. و [[grep -c]] بيعدّ سطور مش تطابقات، و React بيطلّع الصفحة في سطر واحد، فلازم [[grep -o]] مع [[wc -l]].

**الغلطة الشائعة:** ترجّع lucide لـ 0.x عشان ترتاح. كده انت قفلت على نسخة قديمة.

~~~text الناتج
npx tsc --noEmit        exit 0
curl                    200
grep -o "<svg" | wc -l  3
aria-label:             GitHub ، YouTube ، الإيميل

(اتقاس بـ renderToString من React 19.3.1 وسيرفر Node صغير.)
~~~` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من غير ما تسطّب، بـ [[npm pack]] و [[tar]] طلّع [[dist/lucide-react.d.ts]] من 0.577.0 ومن آخر نسخة، وطلّع قايمة الأسامي اللي في القديمة ومش في الجديدة ([[comm -23]] على لستتين مترتبين، أو سكربت Node).`, done: R`عندك لستة فيها [[Github]] و [[Facebook]] و [[Youtube]] على الأقل، وعارف تشرح [[npm pack]] بيعمل إيه في سطر.`, sol: R`~~~bash
npm pack lucide-react@0.577.0 --silent
npm pack lucide-react@latest --silent
mkdir old new
tar -xzf lucide-react-0.577.0.tgz -C old package/dist/lucide-react.d.ts
tar -xzf lucide-react-1.68.0.tgz -C new package/dist/lucide-react.d.ts
node gone.mjs old/package/dist/lucide-react.d.ts new/package/dist/lucide-react.d.ts
~~~

~~~js gone.mjs
import { readFileSync } from "node:fs";

function exportsOf(file) {
  const text = readFileSync(file, "utf8");
  const start = text.lastIndexOf("export {");
  const body = text.slice(start + "export {".length, text.indexOf("}", start));
  return new Set(body.split(",").map((s) => s.trim().split(" as ").pop()).filter(Boolean));
}

const [oldFile, newFile] = process.argv.slice(2);
const before = exportsOf(oldFile);
const after = exportsOf(newFile);
const gone = [...before].filter((name) => !after.has(name)).sort();
console.log(before.size, after.size, gone.length);
console.log(gone.join(" "));
~~~

**[[npm pack]] بيعمل إيه:** بينزّل الملف المضغوط اللي npm هيسطّبه، ويحطه في الفولدر، من غير ما يلمس [[node_modules]] أو [[package.json]].

**ليه السكربت بيقرا [[export { ... }]]:** شكل الملف اتغيّر بين النسختين: القديمة [[declare const Github: react.Forward…]]، والجديدة [[declare const Mail: LucideIcon]]. وأول محاولة بـ [[comm -23]] على أسماء [[declare]] طلّعت 61 اسم، منهم أسماء لسه موجودة زي [[Trash2]] كـ alias. سطر [[export]] هو الحقيقة، لأنه اللي بتعمل منه import.

**الغلطة الشائعة:** تعمل [[comm]] من غير [[sort]] بنفس الـ locale. [[comm]] لازم ملفين مترتبين، فاكتب [[LC_ALL=C]] قبل الاتنين.

~~~text الناتج
5844 6932 57

(5844 اسم قديم ، 6932 جديد ، 57 راحوا: كل أيقونة باسم و Icon و Lucide)

الأيقونات الـ 19:
Chrome Chromium Codepen Codesandbox Dribbble Facebook Figma Framer Github
Gitlab Instagram Linkedin Pocket RailSymbol Slack Trello Twitch Twitter Youtube
~~~` },
            { lvl: 'تحدي', t: R`**ابني:** اكتب [[majors.mjs]]: بيقرا [[package.json]] وملف JSON فيه آخر نسخة لكل باكدج (اعمله بإيدك أو من [[npm view <pkg> version]])، ويطبع كل باكدج الـ range بتاعه مش هيوصل لآخر نسخة لأن الفرق major، ويخرج بـ 1 لو فيه. (شكل فحص الـ ci في الدرس.)`, done: R`على [[{"lucide-react":"^0.577.0","react":"^19.2.0"}]] وآخر نسخ [[1.67.0]] و [[19.3.1]] بيطبع [[lucide-react: ^0.577.0 -> 1.67.0 (major)]] بس ويخرج 1.`, sol: R`~~~js majors.mjs
import { readFileSync } from "node:fs";

const [pkgFile = "package.json", latestFile = "latest.json"] = process.argv.slice(2);
const { dependencies = {}, devDependencies = {} } = JSON.parse(readFileSync(pkgFile, "utf8"));
const latest = JSON.parse(readFileSync(latestFile, "utf8"));
const all = { ...dependencies, ...devDependencies };

// نفس منطق الـ caret: أول رقم مش صفر هو الـ major الفعلي
function lockedPart(version) {
  const [major, minor, patch] = version.replace(/^[\^~]/, "").split(".").map(Number);
  if (major > 0) return $__bt$__{major}$__bt;
  if (minor > 0) return $__bt0.$__{minor}$__bt;
  return $__bt0.0.$__{patch}$__bt;
}

let found = 0;
for (const [name, range] of Object.entries(all)) {
  const newest = latest[name];
  if (!newest) continue;
  if (!range.startsWith("^")) continue;
  if (lockedPart(range) !== lockedPart(newest)) {
    console.log($__bt$__{name}: $__{range} -> $__{newest} (major)$__bt);
    found++;
  }
}
process.exit(found ? 1 : 0);
~~~

~~~json package.json
{"dependencies":{"lucide-react":"^0.577.0","react":"^19.2.0"}}
~~~

~~~json latest.json
{"lucide-react":"1.67.0","react":"19.3.1"}
~~~

~~~bash
node majors.mjs package.json latest.json
echo "exit: $?"
~~~

**ليه [[lockedPart]]:** مقارنة الرقم الأول لوحدها غلط مع [[0.x]]. الدالة بترجع الجزء اللي الـ caret قافل عليه: [[19]] لـ [[^19.2.0]]، و [[0.577]] لـ [[^0.577.0]]. لو الجزء ده اختلف عن آخر نسخة، الـ range مش هيوصلها.

وآخر نسخة فيها [[lockedPart]] بتتحسب بنفس الطريقة: [[1.67.0]] بتدّي [[1]]، و [[19.3.1]] بتدّي [[19]].

**السكربت بيتجاهل** أي range مش بيبدأ بـ [[^]]، و [[process.exit(found ? 1 : 0)]] بيخليه يشتغل في CI.

**الغلطة الشائعة:** تعمل [[parseInt]] على الـ range بالكامل. أو تعتبر 0.577 و 0.578 نفس الـ major.

~~~text الناتج
lucide-react: ^0.577.0 -> 1.67.0 (major)
exit: 1
~~~` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`node`, run: R`const deps = { "lucide-react": "^0.577.0", "react": "^19.2.0", "simple-icons": "16.36.0" };
const latest = { "lucide-react": "1.67.0", "react": "19.3.1", "simple-icons": "16.36.0" };
const parse = v => v.replace(/^[\^~]/, "").split(".").map(Number);
function caretAllows(range, v) {
  if (!range.startsWith("^")) return range === v;
  const [a, b, c] = parse(range), [x, y, z] = parse(v);
  if (a > 0) return x === a && (y > b || (y === b && z >= c));
  return x === 0 && y === b && z >= c;
}
let bad = 0;
for (const [name, range] of Object.entries(deps)) {
  const ok = caretAllows(range, latest[name]);
  console.log(name + ": " + range + " -> " + latest[name] + (ok ? " ok" : " (major)"));
  if (!ok) bad++;
}
console.log("needs decision: " + bad);`, expect: [R`lucide-react: ^0.577.0 -> 1.67.0 (major)`, R`react: ^19.2.0 -> 19.3.1 ok`, R`simple-icons: 16.36.0 -> 16.36.0 ok`, R`needs decision: 1`] },
          ],
        },
        {
          cmd: "غيّرت لون البراند والشكل باظ",
          title: R`غيّرت لون البراند لبرتقالي: التوهج بقى بني، واللوجو اختفى في الفاتح، والزرار مبيتقريش`,
          pre: ["css/dark mode", "css/contrast ratio", "css/rgb و hsl و oklch"],
          learn: R`تعرف أنهي حاجات في الثيم مينفعش تتشد من [[--brand]] لوحدها (التوهج، والكلام فوق البراند، واللوجو)، وتقيس كل زرار بسكربت، وتفحص لوجو «شفاف» قبل ما يبان وسخه.`,
          out: R`الكلام على الزرار: ٣٫٥٦ قبل و ٥٫٢٦ بعد. واللوجو: صفر بكسل غلط على الأبيض و ٣٠٣١ من ١٠ آلاف على الكحلي.`,
          desc: R`فرن الحارة كان بنفسجي على كحلي. طلب واحد: «خليه برتقالي». الموقع معمول بـ توكنز، فغيّرت سطر: [[--brand: #ea580c]].

تلات شكاوي في نفس اليوم: «فيه بقعة بنّي جنب العنوان»، و «اللوجو ناقص حتة في الوضع الفاتح»، و «كلمة اطلب مش باينة».

التوكنز عملت شغلها. المشكلة إن تلات قرارات مختلفة كانوا متعلقين في سطر واحد.`,
          example: R`[data-theme="dark"] {
  --glow: rgb(59 130 246 / 0.35);
  --logo-mark: url("logo-dark.svg");
}
.logo { background: var(--logo-mark) center / contain no-repeat; }`,
          try: R`في الصفحة الأولى تحت غيّر [[--brand]] للأصفر [[#facc15]]، و [[--glow]] لنفس الأصفر شفاف: [[rgb(250 204 21 / 0.35)]]. التوهج بقى لونه إيه على الكحلي؟ والكلام الأبيض على الزرار؟`,
          deep: {
            why: R`لون البراند بيتغيّر مرة كل كام سنة، فمحدش بيجرّب. وكل اللي معتمد عليه من غير ما يقول، بيبان كله في نفس اليوم.`,
            how: R`لون شفاف فوق خلفية **بيتخلط** معاها: كل قناة = اللون × الشفافية + الخلفية × الباقي. بنفسجي فوق كحلي الاتنين فيهم أزرق، فالناتج كحلي منوّر. البرتقالي مفيهوش أزرق تقريبًا، فالناتج أحمر غامق وأخضر قليل: **بني**.

ونفس الفكرة في التباين: الأبيض على البنفسجي كان ٤٫٤٧ وماشي بالعافية، وعلى البرتقالي ٣٫٥٦.`,
            when: R`قبل أي تغيير براند، أو ثيم جديد، أو لوجو جاي من مصمم أو من أداة «شيل الخلفية».`,
            mistakes: R`تصلّح التوهج بـ [[opacity]] أقل: بني أخف. تحط مربع أبيض ورا اللوجو في الفاتح: اللوجو أبيض، هيختفي أكتر. تستبدل [[text-white]] في كل الملفات مرة واحدة. وتجرّب الوضع اللي إنت فاتحه بس.`
          },
          teach: R`## المعمل: سطر واحد اتغيّر

~~~live 240 غامق بعد تغيير البراند
<!doctype html>
<html lang="ar" dir="rtl" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فرن الحارة</title>
<style>
  :root { --brand: #ea580c; --on-brand: #ffffff; --glow: rgb(234 88 12 / 0.35); --logo-mark: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Cpath d='M6 32q16-30 32 0z' fill='%23ea580c'/%3E%3Cpath d='M12 38h20' stroke='%23fff' stroke-width='5'/%3E%3C/svg%3E"); }
  [data-theme="dark"]  { --bg: #0b1220; --text: #f1f5f9; }
  [data-theme="light"] { --bg: #ffffff; --text: #0f172a; }
  body { margin: 0; background: var(--bg); color: var(--text); font-family: system-ui, sans-serif; }
  .hero { padding: 20px; background: radial-gradient(circle at 20% 0, var(--glow), transparent 60%); }
  .logo { width: 56px; height: 56px; background: var(--logo-mark) center / contain no-repeat; }
  .btn { padding: 10px 18px; border: 0; border-radius: 10px; background: var(--brand); color: var(--on-brand); font: inherit; }
</style>
</head>
<body>
<div class="hero">
  <div class="logo" role="img" aria-label="فرن الحارة"></div>
  <h1>عيش بلدي سخن</h1>
  <button class="btn">اطلب</button>
</div>
</body>
</html>
~~~

~~~view 240 نفس الصفحة في الفاتح
<!doctype html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فرن الحارة</title>
<style>
  :root { --brand: #ea580c; --on-brand: #ffffff; --glow: rgb(234 88 12 / 0.35); --logo-mark: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Cpath d='M6 32q16-30 32 0z' fill='%23ea580c'/%3E%3Cpath d='M12 38h20' stroke='%23fff' stroke-width='5'/%3E%3C/svg%3E"); }
  [data-theme="dark"]  { --bg: #0b1220; --text: #f1f5f9; }
  [data-theme="light"] { --bg: #ffffff; --text: #0f172a; }
  body { margin: 0; background: var(--bg); color: var(--text); font-family: system-ui, sans-serif; }
  .hero { padding: 20px; background: radial-gradient(circle at 20% 0, var(--glow), transparent 60%); }
  .logo { width: 56px; height: 56px; background: var(--logo-mark) center / contain no-repeat; }
  .btn { padding: 10px 18px; border: 0; border-radius: 10px; background: var(--brand); color: var(--on-brand); font: inherit; }
</style>
</head>
<body>
<div class="hero">
  <div class="logo" role="img" aria-label="فرن الحارة"></div>
  <h1>عيش بلدي سخن</h1>
  <button class="btn">اطلب</button>
</div>
</body>
</html>
~~~

في الأولى، بص على الشمال فوق: بقعة بنّي. وفي التانية، الخط الأبيض اللي تحت الرغيف اختفى: أبيض على أبيض.

---

## ١. التوهج البني: احسبه

~~~js mix.mjs
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const over = (top, alpha, bottom) => top.map((c, i) => Math.round(c * alpha + bottom[i] * (1 - alpha)));
const show = (rgb) => "#" + rgb.map((c) => c.toString(16).padStart(2, "0")).join("");

const lum = (rgb) => {
  const [r, g, b] = rgb.map((c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
};

const navy = hex("#0b1220");
for (const [name, color] of [["بنفسجي", "#6366f1"], ["برتقالي", "#ea580c"], ["توكن التوهج", "#3b82f6"]]) {
  for (const a of [0.2, 0.35]) console.log(name, a, show(over(hex(color), a, navy)));
}
console.log("أبيض على #6366f1:", contrast(hex("#ffffff"), hex("#6366f1")));
for (const c of ["#ea580c", "#c2410c"]) console.log("أبيض على " + c + ":", contrast(hex("#ffffff"), hex(c)), " كحلي على " + c + ":", contrast(hex("#0b1220"), hex(c)));
~~~

~~~text node mix.mjs
بنفسجي 0.2 #1d234a
بنفسجي 0.35 #2a2f69
برتقالي 0.2 #38201c
برتقالي 0.35 #592b19
توكن التوهج 0.2 #15284b
توكن التوهج 0.35 #1c396b
أبيض على #6366f1: 4.47
أبيض على #ea580c: 3.56  كحلي على #ea580c: 5.26
أبيض على #c2410c: 5.18  كحلي على #c2410c: 3.62
~~~

- **[[over]]** هي معادلة الخلط لكل قناة. الأحمر في [[#38201c]]: ‏٢٣٤ × ٠٫٢ + ١١ × ٠٫٨ = ٥٦، وهو [[38]] في الـ hex.
- [[#592b19]] ده بني، مش برتقالي منوّر.

**الحل:** التوهج توكن لوحده [[--glow]]، بيتاخد من **الخلفية** مش من البراند: على كحلي أزرق منوّر، وعلى أبيض برتقالي خفيف جدًا.

---

## ٢. اللوجو: نسخة لكل وضع

[[--logo-mark]] متغير فيه [[url()]]، وكل ثيم بيديه ملفه. ومن غير أي JavaScript، الزرار اللي بيقلب [[data-theme]] بيقلب اللوجو معاه.

والمتصفح بينزّل نسخة الوضع الشغال بس. اتأكدت من طلبات الشبكة:

~~~text
فتحت الصفحة (غامق):   theme.html logo-dark.svg
قلبت للفاتح:           theme.html logo-dark.svg logo-light.svg
~~~

و [[role="img"]] و [[aria-label]] على الـ [[div]]: الخلفية مش صورة عند قارئ الشاشة.

---

## ٣. الكلام فوق البراند: قيس الكل

[[--on-brand]] يعني «لون الكلام اللي بيتكتب فوق البراند». البرتقالي ده فاتح، فالكحلي عليه ٥٫٢٦ والأبيض ٣٫٥٦. والحد الأدنى في WCAG ‏٤٫٥ للكلام العادي.

ومش هتلفّ على الزراير بعينك. الصق ده في الـ Console:

~~~js audit.js
// الصق في الـ Console: كل عنصر خلفيته لون البراند، وتباين كلامه معاها
function auditBrand(brand) {
  const probe = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgb = (color) => {
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = color;
    probe.fillRect(0, 0, 1, 1);
    return [...probe.getImageData(0, 0, 1, 1).data];
  };
  const lum = (color) => {
    const [r, g, b] = rgb(color).map((c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const target = String(rgb(brand));
  const rows = [];
  for (const el of document.querySelectorAll("body *")) {
    const css = getComputedStyle(el);
    if (String(rgb(css.backgroundColor)) !== target) continue;
    const [hi, lo] = [lum(css.color), lum(css.backgroundColor)].sort((a, b) => b - a);
    const ratio = (hi + 0.05) / (lo + 0.05);
    rows.push({ el: el.tagName + "." + el.className, text: el.textContent.trim().slice(0, 20), ratio: +ratio.toFixed(2), ok: ratio >= 4.5 });
  }
  return rows;
}
~~~

~~~text console.table(auditBrand("#ea580c"))
قبل:  BUTTON.btn   اطلب   3.56   ok: false
بعد:  BUTTON.btn   اطلب   5.26   ok: true
~~~

- **الـ [[canvas]] الصغير** بيحوّل أي شكل لون ([[#ea580c]] أو [[rgb()]] أو [[oklch()]]) لأرقام، فالمقارنة بالأرقام مش بالكتابة.
- شغّله في الوضعين، وعلى كل صفحة فيها حالات: فورم فيه خطأ، ونافذة تأكيد.

**الفخ في التصليح الجماعي:** عندك كود زي [[cancel ? "bg-red-600 text-white" : "bg-brand text-white"]]. لو استبدلت [[text-white]] في الملف كله، زرار الإلغاء الأحمر هيبقى كلامه كحلي. دوّر بـ [[grep -rn "bg-brand" src]] وعدّل كل واحد بإيدك.

---

## الشكل النهائي

~~~live 240 غامق
<!doctype html>
<html lang="ar" dir="rtl" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فرن الحارة</title>
<style>
  :root { --brand: #ea580c; --on-brand: #0b1220; }
  [data-theme="dark"] {
    --bg: #0b1220; --text: #f1f5f9; --glow: rgb(59 130 246 / 0.35);
    --logo-mark: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Cpath d='M6 32q16-30 32 0z' fill='%23ea580c'/%3E%3Cpath d='M12 38h20' stroke='%23fff' stroke-width='5'/%3E%3C/svg%3E");
  }
  [data-theme="light"] {
    --bg: #ffffff; --text: #0f172a; --glow: rgb(234 88 12 / 0.12);
    --logo-mark: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Cpath d='M6 32q16-30 32 0z' fill='%23ea580c'/%3E%3Cpath d='M12 38h20' stroke='%230f172a' stroke-width='5'/%3E%3C/svg%3E");
  }
  body { margin: 0; background: var(--bg); color: var(--text); font-family: system-ui, sans-serif; }
  .hero { padding: 20px; background: radial-gradient(circle at 20% 0, var(--glow), transparent 60%); }
  .logo { width: 56px; height: 56px; background: var(--logo-mark) center / contain no-repeat; }
  .btn { padding: 10px 18px; border: 0; border-radius: 10px; background: var(--brand); color: var(--on-brand); font: inherit; }
</style>
</head>
<body>
<div class="hero">
  <div class="logo" role="img" aria-label="فرن الحارة"></div>
  <h1>عيش بلدي سخن</h1>
  <button class="btn">اطلب</button>
</div>
</body>
</html>
~~~

~~~view 240 فاتح
<!doctype html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>فرن الحارة</title>
<style>
  :root { --brand: #ea580c; --on-brand: #0b1220; }
  [data-theme="dark"] {
    --bg: #0b1220; --text: #f1f5f9; --glow: rgb(59 130 246 / 0.35);
    --logo-mark: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Cpath d='M6 32q16-30 32 0z' fill='%23ea580c'/%3E%3Cpath d='M12 38h20' stroke='%23fff' stroke-width='5'/%3E%3C/svg%3E");
  }
  [data-theme="light"] {
    --bg: #ffffff; --text: #0f172a; --glow: rgb(234 88 12 / 0.12);
    --logo-mark: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 44 44'%3E%3Cpath d='M6 32q16-30 32 0z' fill='%23ea580c'/%3E%3Cpath d='M12 38h20' stroke='%230f172a' stroke-width='5'/%3E%3C/svg%3E");
  }
  body { margin: 0; background: var(--bg); color: var(--text); font-family: system-ui, sans-serif; }
  .hero { padding: 20px; background: radial-gradient(circle at 20% 0, var(--glow), transparent 60%); }
  .logo { width: 56px; height: 56px; background: var(--logo-mark) center / contain no-repeat; }
  .btn { padding: 10px 18px; border: 0; border-radius: 10px; background: var(--brand); color: var(--on-brand); font: inherit; }
</style>
</head>
<body>
<div class="hero">
  <div class="logo" role="img" aria-label="فرن الحارة"></div>
  <h1>عيش بلدي سخن</h1>
  <button class="btn">اطلب</button>
</div>
</body>
</html>
~~~

**المنع:** التوكنز على مستويين: لون خام ([[--brand]])، ووظيفة ([[--on-brand]] و [[--glow]] و [[--logo-mark]]). والوظيفة هي اللي بتتقاس في الوضعين.`,
          lines: [
            R`كل اللي جوه ده للوضع الغامق بس.`,
            R`لون التوهج: وظيفة مستقلة عن لون البراند.`,
            R`متغير فيه ملف. الصورة مبتنزلش غير لما الوضع ده يشتغل.`,
            R`قفلة.`,
            R`مكان اللوجو واحد، والمتغير بيقول أنهي ملف. [[center / contain]] = في النص وعلى قد المكان.`,
          ],
          sol: R`الأصفر الشفاف على الكحلي بيدّي [[#5f531c]]: زيتوني معتّم. نفس المشكلة: أي لون دافي شفاف على أزرق غامق بيتوسّخ.

والأبيض على [[#facc15]] تباينه ١٫٥٣: مش باين تقريبًا. الأصفر دايمًا كلامه غامق.

الأرقام من Node 24 و Chrome، واللوجو من Pillow 13 في كونتينر.`,
          practice: [
            { lvl: 'سريع', t: R`**قرّر بالأرقام:** المصمم مصمم على كلام **أبيض** فوق البرتقالي. من ناتج [[mix.mjs]]، تقترح عليه إيه من غير ما تضحّي بالقراية؟`, done: R`اقتراح برقم، والرقم فوق ٤٫٥.`, sol: R`درجة أغمق من نفس اللون: [[#c2410c]]. الأبيض عليها **٥٫١٨**.

~~~css
:root { --brand: #c2410c; --on-brand: #ffffff; }
~~~

الاختيارين صح، والاختيار شكل مش صح وغلط:

| | تباين |
|---|---|
| [[#ea580c]] وكلام كحلي | ٥٫٢٦ |
| [[#c2410c]] وكلام أبيض | ٥٫١٨ |

الغلط الشائع: «نخلي الخط أتخن». التخانة بتنزّل الحد لـ ٣ لو الكلام كبير فعلًا (18.66px وتقيل)، مش لزرار 16px.` },
            { lvl: 'تطبيق', t: R`**ابني:** نفس فكرة [[--logo-mark]] للي **ماختارش** حاجة: لو مفيش [[data-theme]]، الصفحة تمشي ورا الجهاز. اكتب الـ CSS، وجرّب بـ DevTools › Rendering › [[prefers-color-scheme]].`, done: R`من غير [[data-theme]] اللوجو بيتبع الجهاز، ومع [[data-theme]] الاختيار بيكسب.`, sol: R`~~~css
:root,
[data-theme="light"] { --bg: #ffffff; --logo-mark: url("logo-light.svg"); }
[data-theme="dark"]  { --bg: #0b1220; --logo-mark: url("logo-dark.svg"); }

@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) { --bg: #0b1220; --logo-mark: url("logo-dark.svg"); }
}

.logo { background: var(--logo-mark) center / contain no-repeat; }
~~~

~~~text خلفية .logo حسب الجهاز والاختيار (Chrome)
الجهاز light  data-theme -      logo-light.svg
الجهاز light  data-theme light  logo-light.svg
الجهاز light  data-theme dark   logo-dark.svg
الجهاز dark   data-theme -      logo-dark.svg
الجهاز dark   data-theme light  logo-light.svg
الجهاز dark   data-theme dark   logo-dark.svg
~~~

- [[:root:not([data-theme])]]: «مفيش اختيار». من غيرها، قاعدة الجهاز ممكن تغلب اختيار اليوزر.
- **الغلط الشائع:** تكتب الغامق مرتين بقيم مختلفة، وتعدّل واحدة وتنسى التانية. لو القيم كتير، [[light-dark()]] بتكتب الاتنين في سطر واحد. بتقبل لونين، ومن قريب صورتين بـ [[url()]] كمان (شغالة في Chrome 159، وشوف جدول الدعم في MDN قبل ما تعتمد عليها). وبتمشي ورا [[color-scheme]] مش ورا [[data-theme]]، فلازم كل ثيم يحدد الـ [[color-scheme]] بتاعه.` },
            { lvl: 'تحدي', t: R`**لوجو «شفاف» عليه نقط:** المصمم بعت PNG خلفيته متشالة بأداة. على الأبيض نضيف، وعلى الكحلي حواليه غبار. أثبت المشكلة بالأرقام، ونضّفه لأيقونة ٤٤ بكسل. (Python و Pillow في كونتينر)`, done: R`قبل: ٢٤٪ من الصورة ألفا بين ١ و ٢٣. بعد: أقل من ١٪، والقص على اللوجو نفسه.`, sol: R`**١. لوجو معمل** فيه نفس العيب:

~~~python make.py
# بيعمل لوجو معمل: علامة نضيفة، وحواليها شوائب زي اللي أدوات «شيل الخلفية» بتسيبها
import random
from PIL import Image, ImageDraw

random.seed(7)
SIZE = 512
im = Image.new("RGBA", (SIZE, SIZE), (255, 255, 255, 0))
px = im.load()
for y in range(SIZE):
    for x in range(SIZE):
        if random.random() < 0.3:
            px[x, y] = (255, 255, 255, random.randint(1, 20))
mark = Image.new("RGBA", (SIZE, SIZE), (255, 255, 255, 0))
d = ImageDraw.Draw(mark)
d.ellipse((130, 130, 382, 382), fill=(234, 88, 12, 255))
d.rectangle((236, 60, 276, 150), fill=(234, 88, 12, 255))
im.alpha_composite(mark)
im.save("logo.png")
~~~

**٢. الأرقام:**

~~~python look.py
import sys
from PIL import Image

im = Image.open(sys.argv[1])
print("mode:", im.mode, im.size)
hist = im.convert("RGBA").getchannel("A").histogram()
total = sum(hist)
for name, lo, hi in [("0 شفاف", 0, 0), ("1-23 شوائب", 1, 23), ("24-254 حواف", 24, 254), ("255 مليان", 255, 255)]:
    n = sum(hist[lo:hi + 1])
    print(f"{name:12} {n:7} {n / total:6.1%}")
print("bbox:", im.getchannel("A").getbbox())
~~~

~~~text python look.py logo.png
mode: RGBA (512, 512)
0 شفاف        146195  55.8%
1-23 شوائب     62838  24.0%
24-254 حواف        0   0.0%
255 مليان      53111  20.3%
bbox: (0, 0, 512, 512)
~~~

ربع الصورة «شفاف تقريبًا». و [[bbox]] (أصغر مستطيل فيه حاجة) طلع الصورة كلها، يعني أي قص تلقائي مش هيقص حاجة.

**٣. ليه مابانش؟** ركّبها على الخلفيتين، وعدّ بكسلات الركن اللي مش لون الخلفية:

~~~python both.py
from PIL import Image

im = Image.open("logo.png")
for name, bg in [("أبيض", (255, 255, 255, 255)), ("كحلي", (11, 18, 32, 255))]:
    page = Image.new("RGBA", im.size, bg)
    page.alpha_composite(im)
    corner = page.crop((0, 0, 100, 100))
    dirty = sum(n for n, color in corner.getcolors(maxcolors=10000) if color != bg)
    print(name, "بكسلات مش لون الخلفية في الركن:", dirty, "من 10000")
~~~

~~~text python both.py
أبيض بكسلات مش لون الخلفية في الركن: 0 من 10000
كحلي بكسلات مش لون الخلفية في الركن: 3031 من 10000
~~~

[[alpha_composite]] بتحط اللوجو فوق الخلفية زي ما المتصفح بيعمل، و [[getcolors]] بترجّع كل لون وعدد بكسلاته. وأبيض شفاف على أبيض = أبيض، فالعيب مستخبي هناك.

**٤. التنضيف:**

~~~python clean.py
import sys
from PIL import Image

src, dst, size = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert("RGBA")
alpha = im.getchannel("A").point(lambda a: 0 if a < 24 else a)
im.putalpha(alpha)
im = im.crop(alpha.getbbox())
im.thumbnail((size, size))
canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
canvas.paste(im, ((size - im.width) // 2, (size - im.height) // 2))
canvas.save(dst)
~~~

~~~text python clean.py logo.png small.png 44 && python look.py small.png
mode: RGBA (44, 44)
0 شفاف           903  46.6%
1-23 شوائب        11   0.6%
24-254 حواف      136   7.0%
255 مليان        886  45.8%
bbox: (5, 0, 39, 44)
~~~

- [[point(lambda …)]]: أي ألفا أقل من ٢٤ بقت صفر. و [[putalpha]] بيركّب القناع الجديد.
- **القص من القناع** ([[alpha.getbbox()]]) بعد التنضيف، مش قبله.
- الـ ٧٪ «حواف» دي مطلوبة: نعومة الدواير بعد التصغير. والـ ٠٫٦٪ منها.
- **المرفوض:** [[mix-blend-mode]] أو مربع لون ورا اللوجو. بيخبّوا المشكلة في وضع واحد.
- اتأكد **بالمقاس الحقيقي** ٤٤ بكسل على الخلفيتين، مش بالصورة الكبيرة.

~~~text تشغيل الأدوات من غير تسطيب على جهازك (PowerShell)
docker run --rm -it -v "$__{PWD}:/w" -w /w python:3-alpine sh
pip install pillow
~~~` },
          ],
          ref: [
            { t: "WCAG 2.2: Contrast (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" },
            { t: "MDN: Using CSS custom properties", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascading_variables/Using_custom_properties" },
            { t: "MDN: light-dark()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark" },
            { t: "Pillow: Image module", url: "https://pillow.readthedocs.io/en/stable/reference/Image.html" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: R`const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const over = (top, alpha, bottom) => top.map((c, i) => Math.round(c * alpha + bottom[i] * (1 - alpha)));
const show = (rgb) => "#" + rgb.map((c) => c.toString(16).padStart(2, "0")).join("");

const lum = (rgb) => {
  const [r, g, b] = rgb.map((c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
};

const navy = hex("#0b1220");
for (const [name, color] of [["بنفسجي", "#6366f1"], ["برتقالي", "#ea580c"], ["توكن التوهج", "#3b82f6"]]) {
  for (const a of [0.2, 0.35]) console.log(name, a, show(over(hex(color), a, navy)));
}
console.log("أبيض على #6366f1:", contrast(hex("#ffffff"), hex("#6366f1")));
for (const c of ["#ea580c", "#c2410c"]) console.log("أبيض على " + c + ":", contrast(hex("#ffffff"), hex(c)), " كحلي على " + c + ":", contrast(hex("#0b1220"), hex(c)));`, expect: ["برتقالي 0.35 #592b19", "أبيض على #ea580c: 3.56  كحلي على #ea580c: 5.26"] },
          ],
        },
      ]
    }
]);
