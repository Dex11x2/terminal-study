// تكملة تاب projects: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/projects/01.js (شرح حقول الدرس في أوله)
// الوحدة دي متولّدة من ملفات حقيقية اتشغّلت: مشروع fix-desk واحد بيكبر من صفحة لحد واجهة و API في repo واحد
MORE("projects", [
    {
      t: R`بنية المشروع: كل فولدر فيه إيه وليه`,
      l: 1,
      n: "نفس المشروع بيكبر قدامك: صفحة واحدة، وبعدها موقع، وبعدها React، وبعدها API، وكل فولدر بيتولد لما تحتاجه",
      pre: [
        { to: "css/فولدر لكل مشروع", why: R`هناك عملت أول فولدر مشروع وفولدر [[images]]. هنا بنكمّل لحد مشروع كامل` },
        { to: "css/المسارات: مطلق ونسبي", why: R`نقل ملف من فولدر لفولدر بيغيّر المسارات، ولازم تعرف [[../]] بترجع لفين` },
        { to: "git/git init / clone", why: R`كل نقلة هنا بتتحفظ في commit، عشان لو حاجة اتكسرت ترجع` },
        { to: "js", why: R`من الدرس التالت الملفات فيها [[import]] و [[export]]. لو لسه في HTML و CSS، أول درسين يكفوك دلوقتي، وارجع للباقي بعدين` },
      ],
      goal: [
        R`تقول لكل فولدر في مشروع حديث ([[src]] و [[public]] و [[dist]] و [[node_modules]] و [[components]] و [[features]] و [[routes]] و [[services]] و [[db]] و [[packages]]) بيتحط فيه إيه، وميتحطش فيه إيه، ومين بيقراه.`,
        R`تفرّق بين اللي انت بتكتبه، واللي الأدوات بتعمله، واللي سر: وبالتالي إيه اللي Git يحفظه وإيه اللي لأ.`,
        R`تقرر إمتى فولدر جديد يتولد: لما فيه مشكلة هو بيحلها، مش عشان شفته في مشروع تاني.`,
        R`تبدأ مشروع كامل (واجهة و API وكود مشترك) من فولدر فاضي، بترتيب كل commit فيه المشروع شغال.`,
        R`تفتح مشروع غريب وتعرف في خمس دقايق بيشتغل إزاي وفين الكود اللي عايز تغيّره، وترتّب مشروع ملخبط من غير ما تكسره.`,
      ],
      use: {
        prog: R`البنية هي إجابة سؤال «الكود ده فين؟». لما الإجابة واضحة من الاسم، التعديل بيبدأ في ثواني.`,
        work: R`أول أسبوع في أي شغل بيبقى قراية مشروع مش بتاعك. والـ review بيرفض ملف في مكان غلط زي ما بيرفض كود غلط.`,
        cs: R`فصل المسؤوليات (separation of concerns) واتجاه الاعتماد (dependencies): مين مسموحله يعرف مين.`,
      },
      projects: [
        { lvl: 'صغير', dir: "ready-wall", site: 1, pic: "ready-wall", t: R`شاشة الأجهزة الجاهزة: ملف واحد يتقسّم`, start: R`**١. نزّل [[ready-wall.zip]]** من «ملفات جاهزة» وفكّه في المكان اللي بتحط فيه شغلك. يطلعلك فولدر [[ready-wall]] فيه ملفين.

**٢. افتحه وشوفه شغال قبل ما تلمسه:**

~~~powershell
cd ready-wall
start index.html
code .
~~~

~~~bash
cd ready-wall
open index.html       # الماك
xdg-open index.html   # لينكس
code .
~~~

**٣. انقل الشكل الأول.** اعمل [[css/wall.css]]، قص اللي جوه [[<style>]] وحطه فيه، واكتب سطر [[<link>]]. احفظ الملفين، وارجع للمتصفح ودوس [[Ctrl+R]].

**٤. الشكل زي ما هو؟** كمّل بالسلوك، وبعده الصورة، بنفس الطريقة. **الصفحة اتغيّرت؟** [[F12]] وبعدها Console: هيقولك الملف اللي المتصفح طلبه وملقاش.

> المشروع ده بيفتح بالدبل كليك من غير سيرفر، عشان [[wall.js]] سكربت عادي مفيهوش [[import]].`, what: R`ورشة المفك معلّقة شاشة فيها أرقام الأجهزة اللي جهزت. اللي عملها حط كل حاجة في [[index.html]] واحد من ٧٩ سطر: الشكل والسلوك والصفحة، والصورة جنبه. شغالة، ومحدش عايز يفتحها. خليها أربع ملفات، والشاشة تفضل زي ما هي بالظبط:
• [[css/wall.css]]: كل اللي جوه [[<style>]].
• [[js/wall.js]]: كل اللي جوه [[<script>]].
• [[images/logo.svg]].
• [[index.html]]: الصفحة بس، وسطر لكل ملف.
انقل حاجة واحدة، وافتح الصفحة، وبعدين التانية.`, tree: R`ready-wall/ | شاشة واحدة
  index.html | الصفحة: إيه اللي موجود | ٢١ سطر، وتقدر تقراها كلها في نظرة
  css/ | الشكل
    wall.css | كان جوه [[<style>]]
  js/ | السلوك
    wall.js | كان جوه [[<script>]] في آخر الصفحة
  images/ | الصور
    logo.svg | كان جنب الصفحة`, done: R`الشاشة بنفس الشكل، وزرار «اتسلّم» بيشيل الكارت، والعدد بينقص. و [[index.html]] مفيهوش [[<style>]] ولا كود جوه [[<script>]]. و Console فاضي.`, ready: R`دي الصفحة قبل التقسيم. حط الملفين في فولدر [[ready-wall]]، وافتح [[index.html]] واتأكد إنها شغالة قبل ما تلمسها.

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الأجهزة الجاهزة | ورشة المفك</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: flex; flex-direction: column; font: 18px/1.7 "Segoe UI", Tahoma, Arial, sans-serif; color: #22302f; background: radial-gradient(circle, #c3cdcb 2px, transparent 2.5px) 0 0 / 26px 26px #dfe5e4; }
    header { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px; padding: 18px 32px; background: #22302f; color: #fff; }
    h1 { margin: 0; font-size: clamp(24px, 4vw, 36px); line-height: 1.3; }
    header p { margin: 0; margin-inline-start: auto; font-size: 20px; color: #f4dfb4; }
    main { flex: 1; display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 28px; align-content: start; width: 100%; max-width: 1200px; margin-inline: auto; padding: 36px 28px; }
    .tag { position: relative; padding: 44px 18px 18px; text-align: center; background: #f4dfb4; clip-path: polygon(26px 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%, 0 26px); }
    .tag::before { content: ""; position: absolute; top: 12px; left: calc(50% - 9px); width: 18px; height: 18px; border-radius: 50%; border: 3px solid #b98f45; background: #dfe5e4; }
    .tag strong { display: block; font-size: 68px; line-height: 1.1; color: #a63a16; }
    .tag span { display: block; margin-block: 4px 14px; font-weight: 600; }
    button { width: 100%; padding: 9px; border: 0; border-radius: 6px; font: inherit; font-weight: 600; color: #fff; background: #22302f; cursor: pointer; }
    button:hover { background: #0f1a19; }
    button:focus-visible { outline: 3px solid #1c6fb0; outline-offset: 2px; }
    .empty { grid-column: 1 / -1; margin: 40px 0; text-align: center; font-size: 24px; }
    footer { padding: 14px 28px; text-align: center; background: #fbfcfb; border-block-start: 1px solid #b9c5c3; }
    footer p { margin: 0; }
  </style>
</head>
<body>
  <header>
    <img src="logo.svg" alt="" width="56" height="56">
    <h1>الأجهزة الجاهزة</h1>
    <p id="count" role="status"></p>
  </header>
  <main id="wall"></main>
  <footer>
    <p>رقمك مش هنا؟ جهازك لسه على الترابيزة. اسأل عند الشباك.</p>
  </footer>
  <script>
    let ready = [
      { id: 3, device: 'سماعة' },
      { id: 7, device: 'مروحة' },
      { id: 11, device: 'لابتوب' },
      { id: 12, device: 'مكنة قهوة' },
    ]

    const wall = document.querySelector('#wall')
    const count = document.querySelector('#count')

    function draw() {
      count.textContent = $__btجاهز للاستلام: $__{ready.length.toLocaleString('ar-EG')}$__bt
      wall.replaceChildren(...ready.map(drawTag))
      if (ready.length === 0) {
        const empty = document.createElement('p')
        empty.className = 'empty'
        empty.textContent = 'كل الأجهزة الجاهزة اتسلّمت'
        wall.append(empty)
      }
    }

    function drawTag({ id, device }) {
      const tag = document.createElement('article')
      tag.className = 'tag'
      const number = document.createElement('strong')
      number.textContent = id.toLocaleString('ar-EG')
      const name = document.createElement('span')
      name.textContent = device
      const button = document.createElement('button')
      button.textContent = 'اتسلّم'
      button.setAttribute('aria-label', $__btاتسلّم $__{device} رقم $__{id}$__bt)
      button.onclick = () => {
        ready = ready.filter(item => item.id !== id)
        draw()
      }
      tag.append(number, name, button)
      return tag
    }

    draw()
  </script>
</body>
</html>
~~~

~~~svg logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="12" fill="#f4dfb4"/>
  <path d="M42 12a12 12 0 0 0-11.4 15.8L13.6 44.8a4 4 0 0 0 5.6 5.6l17-17A12 12 0 0 0 51.4 19l-7 7-6.4-6.4 7-7A12 12 0 0 0 42 12Z" fill="#a63a16"/>
</svg>
~~~`, sol: R`~~~bash
mkdir css js images
touch css/wall.css js/wall.js
mv logo.svg images/
~~~

~~~powershell
mkdir css, js, images
ni css/wall.css, js/wall.js
mv logo.svg images/
~~~

**النقلة الأولى: الشكل.** قص اللي بين [[<style>]] و [[</style>]] وحطه في الملف، ومكان الاتنين سطر [[<link>]]:

~~~css css/wall.css
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; display: flex; flex-direction: column; font: 18px/1.7 "Segoe UI", Tahoma, Arial, sans-serif; color: #22302f; background: radial-gradient(circle, #c3cdcb 2px, transparent 2.5px) 0 0 / 26px 26px #dfe5e4; }
header { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px; padding: 18px 32px; background: #22302f; color: #fff; }
h1 { margin: 0; font-size: clamp(24px, 4vw, 36px); line-height: 1.3; }
header p { margin: 0; margin-inline-start: auto; font-size: 20px; color: #f4dfb4; }
main { flex: 1; display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 28px; align-content: start; width: 100%; max-width: 1200px; margin-inline: auto; padding: 36px 28px; }
.tag { position: relative; padding: 44px 18px 18px; text-align: center; background: #f4dfb4; clip-path: polygon(26px 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%, 0 26px); }
.tag::before { content: ""; position: absolute; top: 12px; left: calc(50% - 9px); width: 18px; height: 18px; border-radius: 50%; border: 3px solid #b98f45; background: #dfe5e4; }
.tag strong { display: block; font-size: 68px; line-height: 1.1; color: #a63a16; }
.tag span { display: block; margin-block: 4px 14px; font-weight: 600; }
button { width: 100%; padding: 9px; border: 0; border-radius: 6px; font: inherit; font-weight: 600; color: #fff; background: #22302f; cursor: pointer; }
button:hover { background: #0f1a19; }
button:focus-visible { outline: 3px solid #1c6fb0; outline-offset: 2px; }
.empty { grid-column: 1 / -1; margin: 40px 0; text-align: center; font-size: 24px; }
footer { padding: 14px 28px; text-align: center; background: #fbfcfb; border-block-start: 1px solid #b9c5c3; }
footer p { margin: 0; }
~~~

**النقلة التانية: السلوك.** نفس الحاجة، والسطر [[<script src="js/wall.js" defer>]] في الـ [[head]]:

~~~js js/wall.js
let ready = [
  { id: 3, device: 'سماعة' },
  { id: 7, device: 'مروحة' },
  { id: 11, device: 'لابتوب' },
  { id: 12, device: 'مكنة قهوة' },
]

const wall = document.querySelector('#wall')
const count = document.querySelector('#count')

function draw() {
  count.textContent = $__btجاهز للاستلام: $__{ready.length.toLocaleString('ar-EG')}$__bt
  wall.replaceChildren(...ready.map(drawTag))
  if (ready.length === 0) {
    const empty = document.createElement('p')
    empty.className = 'empty'
    empty.textContent = 'كل الأجهزة الجاهزة اتسلّمت'
    wall.append(empty)
  }
}

function drawTag({ id, device }) {
  const tag = document.createElement('article')
  tag.className = 'tag'
  const number = document.createElement('strong')
  number.textContent = id.toLocaleString('ar-EG')
  const name = document.createElement('span')
  name.textContent = device
  const button = document.createElement('button')
  button.textContent = 'اتسلّم'
  button.setAttribute('aria-label', $__btاتسلّم $__{device} رقم $__{id}$__bt)
  button.onclick = () => {
    ready = ready.filter(item => item.id !== id)
    draw()
  }
  tag.append(number, name, button)
  return tag
}

draw()
~~~

**التالتة: الصورة،** وده اللي فضل:

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>الأجهزة الجاهزة | ورشة المفك</title>
  <link rel="stylesheet" href="css/wall.css">
  <script src="js/wall.js" defer></script>
</head>
<body>
  <header>
    <img src="images/logo.svg" alt="" width="56" height="56">
    <h1>الأجهزة الجاهزة</h1>
    <p id="count" role="status"></p>
  </header>
  <main id="wall"></main>
  <footer>
    <p>رقمك مش هنا؟ جهازك لسه على الترابيزة. اسأل عند الشباك.</p>
  </footer>
</body>
</html>
~~~

~~~svg images/logo.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="12" fill="#f4dfb4"/>
  <path d="M42 12a12 12 0 0 0-11.4 15.8L13.6 44.8a4 4 0 0 0 5.6 5.6l17-17A12 12 0 0 0 51.4 19l-7 7-6.4-6.4 7-7A12 12 0 0 0 42 12Z" fill="#a63a16"/>
</svg>
~~~

**ليه [[defer]]؟** السكربت كان في آخر الصفحة، فكان بيشتغل بعد ما كل حاجة اتعملت. في الـ [[head]] من غير [[defer]] هيشتغل قبل ما [[#wall]] يبقى موجود، وهتلاقي في Console: [[Cannot read properties of null]]. [[defer]] بتقول «نزّله دلوقتي، وشغّله لما الصفحة تخلص».

**كسبت إيه؟** الملف الأصلي ٧٩ سطر فيهم تلات لغات. دلوقتي: ٢١ للصفحة، و ١٦ للشكل، و ٤٠ للسلوك. والمحرر بيفهم كل ملف بلغته، والمتصفح بيحتفظ بملف الشكل لو عملت صفحة تانية.

**الغلطة الشائعة:** تنقل كلمة [[<style>]] نفسها جوه ملف الـ CSS. الملف كله CSS أصلًا، فأول قاعدة بتضيع.

~~~text الناتج (Chrome 159 والـ validator)
قبل وبعد: ٤ كروت، و «جاهز للاستلام: ٤»، ونفس الشكل على 1200 و 390
الـ validator: مفيش أخطاء       Console: فاضي       عرض 390: مفيش scroll أفقي
~~~` },
        { lvl: 'صغير', dir: "root-rescue", t: R`إنقاذ الروت: repo فيه dist و سر`, start: R`**١.** افتح الترمنال في المكان اللي بتحط فيه شغلك، والصق أوامر «ملفات جاهزة». على ويندوز شغّلها من Git Bash.

**٢.** اتأكد إنك في المشكلة: [[git ls-files]] لازم يوريك [[.env]] و [[dist/assets/index-a1b2c3.js]].

**٣.** [[code .]] وابدأ بـ [[.gitignore]].

> كل حاجة بتحصل في فولدر تجربة والمفتاح وهمي. جرّب براحتك، ولو لخبطت امسح الفولدر وابدأ تاني.`, what: R`استلمت repo أول commit فيه اتعمل من غير [[.gitignore]]، فدخل فيه [[dist/]] و [[.env]] فيه مفتاح. اعمل الحالة دي في فولدر تجربة بالأوامر اللي في «ملفات جاهزة»، وبعدين:
• زوّد [[.gitignore]] و [[.env.example]].
• خلّي Git يبطّل يتابع اللي مش مكانه، من غير ما يتمسح من جهازك.
• أثبت إن السر لسه في التاريخ.
• اكتب في [[README.md]] سطر: اللي ينزّل المشروع يعمل إيه عشان [[.env]].
• وقول لصاحب المفتاح يعمل إيه.`, tree: R`root-rescue/
  .gitignore | الجديد: [[node_modules]] و [[dist]] و [[.env]] | كان لازم يبقى أول ملف
  .env.example | الجديد: نفس الأسامي بقيم مثال
  .env | لسه على جهازك، ومبقاش في Git
  README.md | اتزوّد فيه سطر الـ [[.env]]
  dist/ | لسه على جهازك، ومبقاش في Git
  src/ | الكود، متلمسش`, done: R`[[git ls-files]] مفيهوش [[.env]] ولا [[dist]]. و [[git ls-files -ci --exclude-standard]] فاضي. والملفين على الديسك. وعندك رسالة لصاحب المفتاح من سطرين.`, ready: R`شغّل دول في فولدر فاضي، وهتبقى واقف في نفس المشكلة:

~~~bash
mkdir root-rescue && cd root-rescue && git init -b main
mkdir -p src dist/assets
echo 'console.log("hi")' > src/main.js
echo 'console.log("hi")' > dist/assets/index-a1b2c3.js
printf 'PORT=8787\nAPI_KEY=sample-not-real-123\n' > .env
echo '# root-rescue' > README.md
git add . && git commit -m "first version"
~~~`, sol: R`~~~bash
printf 'node_modules/\ndist/\n.env\n' > .gitignore
printf 'PORT=8787\nAPI_KEY=put-your-key-here\n' > .env.example
git ls-files -ci --exclude-standard
git rm -r --cached dist .env
echo 'انسخ .env.example باسم .env وحط مفتاحك فيه.' >> README.md
git add . && git commit -m "chore: stop tracking dist and .env"
git ls-files
git show HEAD~1:.env
~~~

~~~text الناتج
$ git ls-files -ci --exclude-standard
.env
dist/assets/index-a1b2c3.js

$ git rm -r --cached dist .env
rm '.env'
rm 'dist/assets/index-a1b2c3.js'

$ git ls-files
.env.example
.gitignore
README.md
src/main.js

$ git show HEAD~1:.env
PORT=8787
API_KEY=sample-not-real-123
~~~

**ليه كده:**

- [[git ls-files -ci --exclude-standard]] قبل أي مسح: بيقولك القايمة كلها، فمتمسحش بالتخمين.
- [[--cached]] عشان [[.env]] يفضل على جهازك. المشروع محتاجه عشان يشتغل.
- [[.env.example]] فيه **أسامي** المتغيّرات، فاللي ينزّل المشروع يعرف محتاج إيه من غير ما يشوف قيمك.

**الرسالة لصاحب المفتاح:** «مفتاح [[API_KEY]] كان موجود في أول commit، وأي حد معاه نسخة من الـ repo يقدر يقراه. الغيه من لوحة الخدمة واعمل واحد جديد النهارده، وحطه في [[.env]] على السيرفر بس.»

**ليه مش كفاية تمسحه من التاريخ؟** لأنك متعرفش مين نزّل نسخة قبل كده. الإلغاء هو اللي بيخلي المفتاح القديم ملوش قيمة.

**الغلطة الشائعة:** تعمل commit جديد من غير [[.env]] وتقول «خلاص اتمسح». آخر أمر فوق بيثبت العكس.` },
        { lvl: 'متوسط', dir: "messy-desk", t: R`رتّب لوحة الورشة من غير ما تكسرها`, start: R`**١. نزّل [[messy-desk.zip]]** وفكّه، وادخل الفولدر.

**٢. احفظ الحالة اللي استلمتها** قبل أي تعديل، عشان تقدر ترجعلها:

~~~bash
cd messy-desk
git init -b main
git add .
git commit -m "chore: the project as it was"
~~~

**٣. شغّله.** فيه [[import]]، فمحتاج سيرفر محلي (و Node.js متسطّب):

~~~bash
npx --yes serve
~~~

افتح العنوان اللي بيطبعه، وضيف جهاز وانقله، عشان تعرف «شغال» شكلها إيه. سيب الترمنال ده مفتوح، وافتح واحد تاني للشغل.

**٤. شغّل الفاحص:** [[node check-links.mjs]]. لقى إيه قبل ما تلمس حاجة؟`, what: R`لوحة طلبات الورشة شغالة، والفولدر فيه ١١ ملف في الروت: [[Style.css]] و [[style2.css]] و [[script-new.js]] و [[script-old.js]] و [[Store.js]] و [[index-backup.html]] و [[logo final.svg]] وغيرهم. وصّلها للشكل اللي في الشجرة:
• branch اسمه [[tidy]].
• نقلة واحدة في كل commit، وبعد كل نقلة [[check-links.mjs]] يقول [[ok]].
• النسخ القديمة تتمسح، بعد ما تتأكد إن محدش بيطلبها.
• و [[Store.js]] يبقى [[store.js]] في Git كمان، مش على جهازك بس.`, tree: R`messy-desk/
  index.html | نفس الصفحة، والمسارات بس اتغيّرت
  check-links.mjs | الفاحص
  css/
    base.css | كان [[Style.css]]
    board.css | كان [[style2.css]]
  js/
    main.js | كان [[script-new.js]]
    board.js
    status.js
    store.js | كان [[Store.js]]
  images/
    logo.svg | كان [[logo final.svg]]`, done: R`٥ commits فوق الأول، والفاحص [[ok]] بعد كل واحد. و [[git log --follow js/store.js]] بيوصل لأول commit. واللوحة بتضيف وتنقل وتحفظ زي الأول.`, ready: R`الملفات زي ما استلمتها.

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ورشة المفك | طلبات التصليح</title>
  <link rel="icon" href="logo final.svg" type="image/svg+xml">
  <link rel="stylesheet" href="Style.css">
  <link rel="stylesheet" href="style2.css">
  <script type="module" src="script-new.js"></script>
</head>
<body>
  <header class="top">
    <img src="logo final.svg" alt="" width="44" height="44">
    <div>
      <h1>ورشة المفك</h1>
      <p>طلبات التصليح</p>
    </div>
  </header>
  <main>
    <form class="intake" id="intake">
      <label>الزبون <input name="customer" autocomplete="off"></label>
      <label>الجهاز <input name="device" autocomplete="off"></label>
      <label>العطل <input name="problem" autocomplete="off"></label>
      <button>استلم الجهاز</button>
      <p class="notice" id="notice" role="alert"></p>
    </form>
    <div class="board" id="board"></div>
  </main>
</body>
</html>
~~~

~~~css Style.css
:root { --wall: #dfe5e4; --dot: #c3cdcb; --ink: #22302f; --soft: #5b6a68; --tag: #f4dfb4; --tag-edge: #dcbf83; --go: #a63a16; --card: #fbfcfb; }
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; font: 16px/1.7 "Segoe UI", Tahoma, Arial, sans-serif; color: var(--ink); background: radial-gradient(circle, var(--dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--wall); }
.top { display: flex; gap: 14px; align-items: center; padding: 14px 24px; background: var(--ink); color: #fff; }
.top h1 { margin: 0; font-size: 22px; line-height: 1.3; }
.top p { margin: 0; color: #c5d3d0; }
main { max-width: 1240px; margin-inline: auto; padding: 24px 20px 48px; }
input { font: inherit; width: 100%; padding: 8px 12px; border: 1px solid #93a3a0; border-radius: 6px; background: #fff; color: inherit; }
button { font: inherit; font-weight: 600; padding: 8px 18px; border: 0; border-radius: 6px; background: var(--go); color: #fff; cursor: pointer; }
button:hover { background: #842c0f; }
:focus-visible { outline: 3px solid #1c6fb0; outline-offset: 2px; }
.notice { margin: 0; color: #8d1c12; font-weight: 600; }
.notice:empty { display: none; }
~~~

~~~css style2.css
.intake { display: grid; grid-template-columns: repeat(3, 1fr) auto; gap: 12px 14px; align-items: end; padding: 18px; background: var(--card); border: 1px solid #b9c5c3; border-radius: 10px; }
.intake label { display: grid; gap: 4px; font-weight: 600; }
.intake .notice { grid-column: 1 / -1; }
.board { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-block-start: 28px; }
.rail { border-block-start: 8px solid var(--ink); border-radius: 4px; }
.rail h2 { display: flex; justify-content: space-between; margin: 10px 4px 14px; font-size: 17px; }
.rail h2 span { color: var(--soft); font-weight: 400; }
.rail ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 18px; }
.tag { position: relative; padding: 34px 16px 14px; background: var(--tag); border: 1px solid var(--tag-edge); clip-path: polygon(22px 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%, 0 22px); }
.tag::before { content: ""; position: absolute; top: 10px; left: 50%; width: 16px; height: 16px; margin-inline-start: -8px; translate: -8px; border-radius: 50%; background: var(--wall); border: 3px solid #b98f45; }
.tag h3 { margin: 0; font-size: 17px; }
.tag p { margin: 2px 0; }
.tag .who { color: #66532b; font-size: 14px; }
.tag button { margin-block-start: 10px; width: 100%; background: var(--ink); }
.tag button:hover { background: #0f1a19; }
.empty { margin: 0 4px; color: var(--soft); }
@media (max-width: 900px) { .board { grid-template-columns: 1fr 1fr; } .intake { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .board, .intake { grid-template-columns: 1fr; } }
~~~

~~~js script-new.js
// the entry: joins the store, the rules and the board
import { drawBoard } from './board.js'
import { STEPS, nextStep, problemWith } from './status.js'
import { load, save } from './Store.js'

const board = document.querySelector('#board')
const form = document.querySelector('#intake')
const notice = document.querySelector('#notice')
let tickets = load()

function change(next) {
  tickets = next
  save(tickets)
  drawBoard(board, tickets, move)
}

function move(id) {
  change(tickets.map(t => (t.id === id ? { ...t, step: nextStep(t.step) } : t)))
}

form.addEventListener('submit', event => {
  event.preventDefault()
  const input = Object.fromEntries(new FormData(form))
  notice.textContent = problemWith(input)
  if (notice.textContent) return
  const id = Math.max(0, ...tickets.map(t => t.id)) + 1
  change([...tickets, { id, ...input, step: STEPS[0] }])
  form.reset()
})

drawBoard(board, tickets, move)
~~~

~~~js script-old.js
// the entry: joins the store, the rules and the board
import { drawBoard } from './board.js'
import { STEPS, nextStep, problemWith } from './status.js'
import { load, save } from './store.js'

const board = document.querySelector('#board')
const form = document.querySelector('#intake')
const notice = document.querySelector('#notice')
let tickets = load()

function change(next) {
  tickets = next
~~~

~~~js Store.js
// the only file that knows where the tickets live
const KEY = 'fix-desk'
const FIRST = [
  { id: 1, customer: 'منى', device: 'لابتوب', problem: 'الشاشة بتفصل', step: 'بيتصلّح' },
  { id: 2, customer: 'سامح', device: 'مكنة قهوة', problem: 'مبتسخنش', step: 'جديد' },
  { id: 3, customer: 'ليلى', device: 'سماعة', problem: 'ناحية واحدة شغالة', step: 'جاهز' },
]

export function load() {
  return JSON.parse(localStorage.getItem(KEY)) ?? FIRST
}

export function save(tickets) {
  localStorage.setItem(KEY, JSON.stringify(tickets))
}
~~~

~~~js board.js
// draws the board, and nothing else: no saving, no rules of its own
import { STEPS, nextStep } from './status.js'

const el = (tag, cls, text = '') => {
  const node = document.createElement(tag)
  if (cls) node.className = cls
  node.textContent = text
  return node
}

function drawTag(ticket, onMove) {
  const li = el('li', 'tag')
  li.append(el('h3', '', ticket.device), el('p', '', ticket.problem), el('p', 'who', $__bt$__{ticket.customer}، رقم $__{ticket.id.toLocaleString('ar-EG')}$__bt))
  const next = nextStep(ticket.step)
  if (next) {
    const button = el('button', '', $__btانقله: $__{next}$__bt)
    button.onclick = () => onMove(ticket.id)
    li.append(button)
  }
  return li
}

export function drawBoard(root, tickets, onMove) {
  root.replaceChildren(...STEPS.map(step => {
    const here = tickets.filter(t => t.step === step)
    const rail = el('section', 'rail')
    const title = el('h2', '', step)
    title.append(el('span', '', here.length.toLocaleString('ar-EG')))
    rail.append(title)
    if (here.length) {
      const list = el('ol')
      list.append(...here.map(t => drawTag(t, onMove)))
      rail.append(list)
    } else rail.append(el('p', 'empty', 'مفيش حاجة هنا'))
    return rail
  }))
}
~~~

~~~js status.js
// the steps a repair goes through, in order
export const STEPS = ['جديد', 'بيتصلّح', 'جاهز', 'اتسلّم']

export function nextStep(step) {
  return STEPS[STEPS.indexOf(step) + 1] ?? null
}

// what is missing in a new ticket, or '' when it is fine
export function problemWith({ customer, device, problem }) {
  if (!customer?.trim()) return 'اكتب اسم الزبون'
  if (!device?.trim()) return 'اكتب نوع الجهاز'
  if (!problem?.trim()) return 'اكتب العطل'
  return ''
}
~~~

~~~html index-backup.html
<!doctype html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ورشة | طلبات التصليح</title>
  <link rel="icon" href="logo final.svg" type="image/svg+xml">
  <link rel="stylesheet" href="Style.css">
  <link rel="stylesheet" href="style2.css">
  <script type="module" src="script-new.js"></script>
</head>
<body>
  <header class="top">
    <img src="logo final.svg" alt="" width="44" height="44">
    <div>
      <h1>ورشة</h1>
      <p>طلبات التصليح</p>
    </div>
  </header>
  <main>
    <form class="intake" id="intake">
      <label>الزبون <input name="customer" autocomplete="off"></label>
      <label>الجهاز <input name="device" autocomplete="off"></label>
      <label>العطل <input name="problem" autocomplete="off"></label>
      <button>استلم الجهاز</button>
      <p class="notice" id="notice" role="alert"></p>
    </form>
    <div class="board" id="board"></div>
  </main>
</body>
</html>
~~~

~~~svg "logo final.svg"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="12" fill="#f4dfb4"/>
  <path d="M42 12a12 12 0 0 0-11.4 15.8L13.6 44.8a4 4 0 0 0 5.6 5.6l17-17A12 12 0 0 0 51.4 19l-7 7-6.4-6.4 7-7A12 12 0 0 0 42 12Z" fill="#a63a16"/>
</svg>
~~~

~~~js check-links.mjs
// check-links.mjs: does every file that the pages, the css and the modules ask for exist, letter for letter?
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'

const files = readdirSync('.', { recursive: true, withFileTypes: true })
  .filter(f => f.isFile())
  .map(f => posix.normalize(join(f.parentPath, f.name).replaceAll('\\', '/')))
  .filter(f => !/^(node_modules|dist|\.git)\//.test(f))

const ASKS = {
  html: /(?:src|href)="([^"#:]+)"/g,
  css: /url\(["']?([^"')#:]+)["']?\)/g,
  js: /(?:from|import)\s+'(\.[^']+)'/g,
}
ASKS.jsx = ASKS.js

let bad = 0
for (const file of files) {
  const asks = ASKS[file.split('.').pop()]
  if (!asks) continue
  for (const [, path] of readFileSync(file, 'utf8').matchAll(asks)) {
    const target = path.startsWith('/') ? path.slice(1) : posix.join(dirname(file), decodeURI(path))
    if (files.includes(target) || files.includes($__btpublic/$__{target}$__bt)) continue
    bad++
    const close = files.find(f => f.toLowerCase() === target.toLowerCase())
    console.log($__bt✗ $__{file} asks for $__{target}$__{close ? $__bt (on disk: $__{close})$__bt : ''}$__bt)
  }
}
console.log(bad ? $__bt$__{bad} broken$__bt : $__btok, $__{files.length} files$__bt)
process.exitCode = bad ? 1 : 0
~~~`, sol: R`~~~view 560 1440 اللوحة، قبل الترتيب وبعده
<!DOCTYPE html>
<html lang="ar" dir="rtl"><head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ورشة المفك | طلبات التصليح</title>
<style>:root { --wall: #dfe5e4; --dot: #c3cdcb; --ink: #22302f; --soft: #5b6a68; --tag: #f4dfb4; --tag-edge: #dcbf83; --go: #a63a16; --card: #fbfcfb; }
* { box-sizing: border-box; }
body { margin: 0px; min-height: 100vh; font: 16px / 1.7 "Segoe UI", Tahoma, Arial, sans-serif; color: var(--ink); background: radial-gradient(circle, var(--dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--wall); }
.top { display: flex; gap: 14px; align-items: center; padding: 14px 24px; background: var(--ink); color: rgb(255, 255, 255); }
.top h1 { margin: 0px; font-size: 22px; line-height: 1.3; }
.top p { margin: 0px; color: rgb(197, 211, 208); }
main { max-width: 1240px; margin-inline: auto; padding: 24px 20px 48px; }
input { font: inherit; width: 100%; padding: 8px 12px; border: 1px solid rgb(147, 163, 160); border-radius: 6px; background: rgb(255, 255, 255); color: inherit; }
button { font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; font-weight: 600; padding: 8px 18px; border: 0px; border-radius: 6px; background: var(--go); color: rgb(255, 255, 255); cursor: pointer; }
button:hover { background: rgb(132, 44, 15); }
:focus-visible { outline: 3px solid rgb(28, 111, 176); outline-offset: 2px; }
.notice { margin: 0px; color: rgb(141, 28, 18); font-weight: 600; }
.notice:empty { display: none; }
.intake { display: grid; grid-template-columns: repeat(3, 1fr) auto; gap: 12px 14px; align-items: end; padding: 18px; background: var(--card); border: 1px solid rgb(185, 197, 195); border-radius: 10px; }
.intake label { display: grid; gap: 4px; font-weight: 600; }
.intake .notice { grid-column: 1 / -1; }
.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 20px; margin-block-start: 28px; }
.rail { border-block-start: 8px solid var(--ink); border-radius: 4px; }
.rail h2 { display: flex; justify-content: space-between; margin: 10px 4px 14px; font-size: 17px; }
.rail h2 span { color: var(--soft); font-weight: 400; }
.rail ol { list-style: none; margin: 0px; padding: 0px; display: grid; gap: 18px; }
.tag { position: relative; padding: 34px 16px 14px; background: var(--tag); border: 1px solid var(--tag-edge); clip-path: polygon(22px 0px, calc(100% - 22px) 0px, 100% 22px, 100% 100%, 0px 100%, 0px 22px); }
.tag::before { content: ""; position: absolute; top: 10px; left: 50%; width: 16px; height: 16px; margin-inline-start: -8px; translate: -8px; border-radius: 50%; background: var(--wall); border: 3px solid rgb(185, 143, 69); }
.tag h3 { margin: 0px; font-size: 17px; }
.tag p { margin: 2px 0px; }
.tag .who { color: rgb(102, 83, 43); font-size: 14px; }
.tag button { margin-block-start: 10px; width: 100%; background: var(--ink); }
.tag button:hover { background: rgb(15, 26, 25); }
.empty { margin: 0px 4px; color: var(--soft); }
@media (max-width: 900px) {
  .intake { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .intake { grid-template-columns: 1fr; }
}
</style></head>
<body>
  <header class="top">
    <img src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%20width%3D%2264%22%20height%3D%2264%22%3E%0A%20%20%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2212%22%20fill%3D%22%23f4dfb4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M42%2012a12%2012%200%200%200-11.4%2015.8L13.6%2044.8a4%204%200%200%200%205.6%205.6l17-17A12%2012%200%200%200%2051.4%2019l-7%207-6.4-6.4%207-7A12%2012%200%200%200%2042%2012Z%22%20fill%3D%22%23a63a16%22%2F%3E%0A%3C%2Fsvg%3E%0A" alt="" width="44" height="44">
    <div>
      <h1>ورشة المفك</h1>
      <p>طلبات التصليح</p>
    </div>
  </header>
  <main>
    <form class="intake" id="intake">
      <label>الزبون <input name="customer" autocomplete="off"></label>
      <label>الجهاز <input name="device" autocomplete="off"></label>
      <label>العطل <input name="problem" autocomplete="off"></label>
      <button>استلم الجهاز</button>
      <p class="notice" id="notice" role="alert"></p>
    </form>
    <div class="board" id="board"><section class="rail"><h2>جديد<span>١</span></h2><ol><li class="tag"><h3>مكنة قهوة</h3><p>مبتسخنش</p><p class="who">سامح، رقم ٢</p><button>انقله: بيتصلّح</button></li></ol></section><section class="rail"><h2>بيتصلّح<span>١</span></h2><ol><li class="tag"><h3>لابتوب</h3><p>الشاشة بتفصل</p><p class="who">منى، رقم ١</p><button>انقله: جاهز</button></li></ol></section><section class="rail"><h2>جاهز<span>١</span></h2><ol><li class="tag"><h3>سماعة</h3><p>ناحية واحدة شغالة</p><p class="who">ليلى، رقم ٣</p><button>انقله: اتسلّم</button></li></ol></section><section class="rail"><h2>اتسلّم<span>٠</span></h2><p class="empty">مفيش حاجة هنا</p></section></div>
  </main>
</body></html>
~~~

~~~bash
git switch -c tidy

# ١. النسخ القديمة
git rm index-backup.html script-old.js
node check-links.mjs
git commit -m "chore: drop old copies, git keeps them"

# ٢. اللوجو
mkdir images
git mv "logo final.svg" images/logo.svg
node check-links.mjs                       # 2 broken
sed -i 's#logo final.svg#images/logo.svg#' index.html
node check-links.mjs                       # ok
git commit -am "refactor: logo to images/"

# ٣. الشكل
mkdir css
git mv Style.css css/base.css
git mv style2.css css/board.css
sed -i 's#Style.css#css/base.css#; s#style2.css#css/board.css#' index.html
node check-links.mjs
git commit -am "refactor: styles to css/"

# ٤. السلوك
mkdir js
git mv script-new.js js/main.js
git mv board.js status.js Store.js js/
sed -i 's#script-new.js#js/main.js#' index.html
node check-links.mjs
git commit -am "refactor: scripts to js/"

# ٥. الحرف الكبير
git mv js/Store.js js/store.js
node check-links.mjs                       # js/main.js asks for js/Store.js
sed -i 's#./Store.js#./store.js#' js/main.js
node check-links.mjs
git commit -am "refactor: store.js in small letters"
~~~

[[sed -i 's#قديم#جديد#' ملف]] بيبدّل النص جوه الملف. لو على ويندوز من غير Git Bash، بدّلها من VS Code بـ [[Ctrl+H]]: سطر أو اتنين في كل مرة.

~~~text الناتج
$ node check-links.mjs        (قبل أي حاجة)
✗ script-old.js asks for store.js (on disk: Store.js)
1 broken

$ git log --oneline
a690234 refactor: store.js in small letters
fbfd5a5 refactor: scripts to js/
1dbff68 refactor: styles to css/
0c37979 refactor: logo to images/
8f6fa8f chore: drop old copies, git keeps them
240377c chore: the project as it was

$ git log --oneline --follow js/store.js
a690234 refactor: store.js in small letters
fbfd5a5 refactor: scripts to js/
240377c chore: the project as it was
~~~

**ليه الترتيب ده؟** المسح الأول، عشان متنقلش ملفات هتترمي. والصور قبل الكود، لأن اللي بيشاور عليها ملف واحد. والحرف الكبير في الآخر ولوحده، عشان لو Git على ويندوز لخبطك تعرف إنه هو.

**ليه مسح [[script-old.js]] آمن؟** الفاحص قال إنه هو اللي بيطلب، ومحدش بيطلبه: مفيش سطر فيه [[asks for script-old.js]] بعد المسح.

**لاحظ في خطوة ٤:** ملفات [[js/]] بتطلب بعضها بـ [[./]]، فلما اتنقلوا **مع بعض** المسارات بينهم فضلت سليمة. واللي اتغيّر سطر واحد في [[index.html]].

الشكل النهائي للـ [[head]] في [[index.html]]:

~~~html السطور اللي اتغيّرت
  <link rel="icon" href="images/logo.svg" type="image/svg+xml">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/board.css">
  <script type="module" src="js/main.js"></script>
~~~

**الغلطة الشائعة:** تعمل الخمسة مع بعض، والصفحة تطلع بيضا، وتقعد تدوّر في أنهي نقلة.` },
        { lvl: 'متوسط', dir: "desk-by-type", pic: "desk-by-type", t: R`رتّب تطبيق React: من النوع للميزة`, start: R`**١. نزّل [[desk-by-type.zip]]** وفكّه، وادخل الفولدر.

**٢. نزّل المكتبات وشغّله** (محتاج Node.js 22.12 أو أحدث، و [[node -v]] بيقولك اللي عندك):

~~~bash
cd desk-by-type
npm install
npm run dev
~~~

افتح العنوان اللي Vite بيطبعه، وجرّب اللوحة ورف القطع.

**٣. أول commit،** وبعده الفاحص والـ build، عشان تتأكد إن البداية سليمة:

~~~bash
git init -b main
git add .
git commit -m "chore: the app, by type"
node check-links.mjs
npm run build
~~~

**٤.** سيب [[npm run dev]] شغال في ترمنال وانت بتنقل: أول مسار يتكسر، الصفحة نفسها هتعرض الخطأ واسم الملف.`, what: R`نفس اللوحة بـ React، ومعاها رف قطع الغيار، ومترتبة بالنوع: [[components/]] و [[hooks/]] و [[api/]] و [[styles/]]. حوّلها لـ [[features/tickets]] و [[features/parts]] في commit لكل ميزة، ومن غير ما سطر واحد من السلوك يتغيّر. (الداتا هنا في الذاكرة، فمش محتاج سيرفر.)
• ابدأ بالأصغر: [[parts]].
• قرّر: مين يفضل في [[components/]] و [[lib/]]، وليه.
• بعد كل نقلة: الفاحص [[ok]]، و [[npm run build]] ينجح.`, tree: R`desk-by-type/
  index.html
  package.json
  vite.config.js
  check-links.mjs | الفاحص
  public/
    favicon.svg | اسمه ثابت: الـ HTML بيطلبه بـ [[/favicon.svg]]
  src/
    main.jsx
    App.jsx | الوحيد اللي بيعرف الميزتين
    features/
      parts/ | كانوا في تلات فولدرات
        PartsShelf.jsx
        parts.api.js
        parts.css
      tickets/ | كانوا في أربع فولدرات
        Tickets.jsx | باب الميزة
        Board.jsx
        IntakeForm.jsx
        TicketTag.jsx
        useTickets.js
        tickets.api.js
        tickets.css
    components/
      Notice.jsx | الميزتين بيستخدموها
    lib/
      http.js | كل النداءات بتعدّي منه
      status.js | [[http.js]] والطلبات بيستخدموه، فمينفعش يبقى جوه ميزة
    styles/
      base.css`, done: R`مفيش [[hooks/]] ولا [[api/]]. و [[git show --stat]] لكل commit: نقل، وسطور [[import]] بس. والأمر [[git grep -nE "import .*features/" -- src/features src/components src/lib]] فاضي. والتطبيق بيشتغل زي الأول.`, ext: R`زوّد ميزة تالتة صغيرة ([[features/customers]]: كام جهاز لكل زبون) واحسب: لمست كام ملف موجود؟`, ready: R`التطبيق قبل الترتيب.

~~~text .gitignore
node_modules/
dist/
~~~

~~~text check-links.mjs
// check-links.mjs: does every file that the pages, the css and the modules ask for exist, letter for letter?
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'

const files = readdirSync('.', { recursive: true, withFileTypes: true })
  .filter(f => f.isFile())
  .map(f => posix.normalize(join(f.parentPath, f.name).replaceAll('\\', '/')))
  .filter(f => !/^(node_modules|dist|\.git)\//.test(f))

const ASKS = {
  html: /(?:src|href)="([^"#:]+)"/g,
  css: /url\(["']?([^"')#:]+)["']?\)/g,
  js: /(?:from|import)\s+'(\.[^']+)'/g,
}
ASKS.jsx = ASKS.js

let bad = 0
for (const file of files) {
  const asks = ASKS[file.split('.').pop()]
  if (!asks) continue
  for (const [, path] of readFileSync(file, 'utf8').matchAll(asks)) {
    const target = path.startsWith('/') ? path.slice(1) : posix.join(dirname(file), decodeURI(path))
    if (files.includes(target) || files.includes($__btpublic/$__{target}$__bt)) continue
    bad++
    const close = files.find(f => f.toLowerCase() === target.toLowerCase())
    console.log($__bt✗ $__{file} asks for $__{target}$__{close ? $__bt (on disk: $__{close})$__bt : ''}$__bt)
  }
}
console.log(bad ? $__bt$__{bad} broken$__bt : $__btok, $__{files.length} files$__bt)
process.exitCode = bad ? 1 : 0
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ورشة المفك | طلبات التصليح</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
~~~

~~~json package.json
{
  "name": "desk-by-type",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^6.3.1",
    "vite": "^8.4.5"
  }
}
~~~

~~~svg public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="12" fill="#f4dfb4"/>
  <path d="M42 12a12 12 0 0 0-11.4 15.8L13.6 44.8a4 4 0 0 0 5.6 5.6l17-17A12 12 0 0 0 51.4 19l-7 7-6.4-6.4 7-7A12 12 0 0 0 42 12Z" fill="#a63a16"/>
</svg>
~~~

~~~jsx src/App.jsx
import { PartsShelf } from './components/PartsShelf.jsx'
import { Tickets } from './components/Tickets.jsx'

export default function App() {
  return (
    <>
      <header className="top">
        <img src="/favicon.svg" alt="" width="44" height="44" />
        <div>
          <h1>ورشة المفك</h1>
          <p>طلبات التصليح</p>
        </div>
      </header>
      <main>
        <Tickets />
        <PartsShelf />
      </main>
    </>
  )
}
~~~

~~~js src/api/parts.js
import { http } from '../lib/http.js'

export const listParts = () => http('/parts')
~~~

~~~js src/api/tickets.js
import { http } from '../lib/http.js'

export const listTickets = () => http('/tickets')
export const addTicket = ticket => http('/tickets', ticket)
export const moveTicket = id => http($__bt/tickets/$__{id}/next$__bt, {})
~~~

~~~jsx src/components/Board.jsx
import { STEPS } from '../lib/status.js'
import { TicketTag } from './TicketTag.jsx'

export function Board({ tickets, onMove }) {
  return (
    <div className="board">
      {STEPS.map(step => {
        const here = tickets.filter(t => t.step === step)
        return (
          <section className="rail" key={step}>
            <h2>{step}<span>{here.length.toLocaleString('ar-EG')}</span></h2>
            {here.length === 0 && <p className="empty">مفيش حاجة هنا</p>}
            <ol>{here.map(t => <TicketTag key={t.id} ticket={t} onMove={onMove} />)}</ol>
          </section>
        )
      })}
    </div>
  )
}
~~~

~~~jsx src/components/IntakeForm.jsx
import { problemWith } from '../lib/status.js'
import { useState } from 'react'
import { Notice } from './Notice.jsx'

const EMPTY = { customer: '', device: '', problem: '' }

export function IntakeForm({ onAdd, error }) {
  const [ticket, setTicket] = useState(EMPTY)
  const [missing, setMissing] = useState('')
  const field = name => ({
    value: ticket[name],
    onChange: event => setTicket({ ...ticket, [name]: event.target.value }),
  })

  async function submit(event) {
    event.preventDefault()
    const problem = problemWith(ticket)
    setMissing(problem)
    if (!problem && (await onAdd(ticket))) setTicket(EMPTY)
  }

  return (
    <form className="intake" onSubmit={submit}>
      <label>الزبون <input autoComplete="off" {...field('customer')} /></label>
      <label>الجهاز <input autoComplete="off" {...field('device')} /></label>
      <label>العطل <input autoComplete="off" {...field('problem')} /></label>
      <button>استلم الجهاز</button>
      <Notice>{missing || error}</Notice>
    </form>
  )
}
~~~

~~~jsx src/components/Notice.jsx
export function Notice({ children }) {
  return <p className="notice" role="alert">{children}</p>
}
~~~

~~~jsx src/components/PartsShelf.jsx
import { useEffect, useState } from 'react'
import { Notice } from './Notice.jsx'
import { listParts } from '../api/parts.js'
import '../styles/parts.css'

export function PartsShelf() {
  const [parts, setParts] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    listParts().then(setParts, e => setError(e.message))
  }, [])

  return (
    <section className="shelf">
      <h2>قطع الغيار</h2>
      <Notice>{error}</Notice>
      <ul>
        {parts.map(part => (
          <li key={part.id} data-out={part.left === 0 || undefined}>
            <span>{part.name}</span>
            <b>{part.left === 0 ? 'خلصت' : part.left.toLocaleString('ar-EG')}</b>
          </li>
        ))}
      </ul>
    </section>
  )
}
~~~

~~~jsx src/components/TicketTag.jsx
import { nextStep } from '../lib/status.js'

export function TicketTag({ ticket, onMove }) {
  const next = nextStep(ticket.step)
  return (
    <li className="tag">
      <h3>{ticket.device}</h3>
      <p>{ticket.problem}</p>
      <p className="who">{ticket.customer}، رقم {ticket.id.toLocaleString('ar-EG')}</p>
      {next && <button onClick={() => onMove(ticket.id)}>انقله: {next}</button>}
    </li>
  )
}
~~~

~~~jsx src/components/Tickets.jsx
import { Board } from './Board.jsx'
import { IntakeForm } from './IntakeForm.jsx'
import '../styles/tickets.css'
import { useTickets } from '../hooks/useTickets.js'

export function Tickets() {
  const { tickets, error, add, move } = useTickets()
  return (
    <>
      <IntakeForm onAdd={add} error={error} />
      <Board tickets={tickets} onMove={move} />
    </>
  )
}
~~~

~~~js src/hooks/useTickets.js
import { useEffect, useState } from 'react'
import { addTicket, listTickets, moveTicket } from '../api/tickets.js'

export function useTickets() {
  const [tickets, setTickets] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    listTickets().then(setTickets, e => setError(e.message))
  }, [])

  async function run(work) {
    try {
      const saved = await work()
      setTickets(all => [...all.filter(t => t.id !== saved.id), saved].sort((a, b) => a.id - b.id))
      setError('')
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }

  return { tickets, error, add: ticket => run(() => addTicket(ticket)), move: id => run(() => moveTicket(id)) }
}
~~~

~~~js src/lib/http.js
// stands in for the server: the same calls, answered from memory
import { STEPS, nextStep } from './status.js'

let tickets = [
  { id: 1, customer: 'منى', device: 'لابتوب', problem: 'الشاشة بتفصل', step: 'بيتصلّح' },
  { id: 2, customer: 'سامح', device: 'مكنة قهوة', problem: 'مبتسخنش', step: 'جديد' },
  { id: 3, customer: 'ليلى', device: 'سماعة', problem: 'ناحية واحدة شغالة', step: 'جاهز' },
]
const parts = [
  { id: 3, name: 'بطارية لابتوب', left: 0 },
  { id: 2, name: 'سخّان مكنة قهوة', left: 1 },
  { id: 1, name: 'كابل شاشة', left: 4 },
]

export async function http(path, body) {
  if (path === '/parts') return parts
  if (!body) return tickets
  const id = Number(path.split('/')[2])
  const old = tickets.find(t => t.id === id)
  const saved = old
    ? { ...old, step: nextStep(old.step) }
    : { id: tickets.length + 1, ...body, step: STEPS[0] }
  tickets = [...tickets.filter(t => t.id !== saved.id), saved]
  return saved
}
~~~

~~~js src/lib/status.js
// the steps a repair goes through, in order
export const STEPS = ['جديد', 'بيتصلّح', 'جاهز', 'اتسلّم']

export function nextStep(step) {
  return STEPS[STEPS.indexOf(step) + 1] ?? null
}

// what is missing in a new ticket, or '' when it is fine
export function problemWith({ customer, device, problem }) {
  if (!customer?.trim()) return 'اكتب اسم الزبون'
  if (!device?.trim()) return 'اكتب نوع الجهاز'
  if (!problem?.trim()) return 'اكتب العطل'
  return ''
}
~~~

~~~jsx src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/base.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
~~~

~~~css src/styles/base.css
:root { --wall: #dfe5e4; --dot: #c3cdcb; --ink: #22302f; --soft: #5b6a68; --tag: #f4dfb4; --tag-edge: #dcbf83; --go: #a63a16; --card: #fbfcfb; }
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; font: 16px/1.7 "Segoe UI", Tahoma, Arial, sans-serif; color: var(--ink); background: radial-gradient(circle, var(--dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--wall); }
.top { display: flex; gap: 14px; align-items: center; padding: 14px 24px; background: var(--ink); color: #fff; }
.top h1 { margin: 0; font-size: 22px; line-height: 1.3; }
.top p { margin: 0; color: #c5d3d0; }
main { max-width: 1240px; margin-inline: auto; padding: 24px 20px 48px; }
input { font: inherit; width: 100%; padding: 8px 12px; border: 1px solid #93a3a0; border-radius: 6px; background: #fff; color: inherit; }
button { font: inherit; font-weight: 600; padding: 8px 18px; border: 0; border-radius: 6px; background: var(--go); color: #fff; cursor: pointer; }
button:hover { background: #842c0f; }
:focus-visible { outline: 3px solid #1c6fb0; outline-offset: 2px; }
.notice { margin: 0; color: #8d1c12; font-weight: 600; }
.notice:empty { display: none; }
~~~

~~~css src/styles/parts.css
.shelf { margin-block-start: 40px; padding: 16px 20px 20px; background: var(--card); border: 1px solid #b9c5c3; border-block-end: 10px solid #8a6a3a; border-radius: 10px 10px 4px 4px; }
.shelf h2 { margin: 0 0 8px; font-size: 18px; }
.shelf ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0 32px; }
.shelf li { display: flex; justify-content: space-between; padding: 8px 0; border-block-end: 1px solid #d5dcdb; }
.shelf li[data-out] b { color: #8d1c12; }
~~~

~~~css src/styles/tickets.css
.intake { display: grid; grid-template-columns: repeat(3, 1fr) auto; gap: 12px 14px; align-items: end; padding: 18px; background: var(--card); border: 1px solid #b9c5c3; border-radius: 10px; }
.intake label { display: grid; gap: 4px; font-weight: 600; }
.intake .notice { grid-column: 1 / -1; }
.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 20px; margin-block-start: 28px; }
.rail { border-block-start: 8px solid var(--ink); border-radius: 4px; }
.rail h2 { display: flex; justify-content: space-between; margin: 10px 4px 14px; font-size: 17px; }
.rail h2 span { color: var(--soft); font-weight: 400; }
.rail ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 18px; }
.tag { position: relative; padding: 34px 16px 14px; background: var(--tag); border: 1px solid var(--tag-edge); clip-path: polygon(22px 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%, 0 22px); }
.tag::before { content: ""; position: absolute; top: 10px; left: 50%; width: 16px; height: 16px; margin-inline-start: -8px; translate: -8px; border-radius: 50%; background: var(--wall); border: 3px solid #b98f45; }
.tag h3 { margin: 0; font-size: 17px; }
.tag p { margin: 2px 0; }
.tag .who { color: #66532b; font-size: 14px; }
.tag button { margin-block-start: 10px; width: 100%; background: var(--ink); }
.tag button:hover { background: #0f1a19; }
.empty { margin: 0 4px; color: var(--soft); }
@media (max-width: 900px) { .intake { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .intake { grid-template-columns: 1fr; } }
~~~

~~~js vite.config.js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({ plugins: [react()] })
~~~`, sol: R`~~~view 730 1700 نفس الشكل قبل وبعد
<!DOCTYPE html>
<html lang="ar" dir="rtl"><head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ورشة المفك | طلبات التصليح</title>
  <style>.shelf { background: var(--card); border: 1px solid rgb(185, 197, 195); border-block-end: 10px solid rgb(138, 106, 58); border-radius: 10px 10px 4px 4px; margin-block-start: 40px; padding: 16px 20px 20px; }
.shelf h2 { margin: 0px 0px 8px; font-size: 18px; }
.shelf ul { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0px 32px; margin: 0px; padding: 0px; list-style: none; display: grid; }
.shelf li { border-block-end: 1px solid rgb(213, 220, 219); justify-content: space-between; padding: 8px 0px; display: flex; }
.shelf li[data-out] b { color: rgb(141, 28, 18); }
.intake { background: var(--card); border: 1px solid rgb(185, 197, 195); border-radius: 10px; grid-template-columns: repeat(3, 1fr) auto; align-items: end; gap: 12px 14px; padding: 18px; display: grid; }
.intake label { gap: 4px; font-weight: 600; display: grid; }
.intake .notice { grid-column: 1 / -1; }
.board { grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 20px; margin-block-start: 28px; display: grid; }
.rail { border-block-start: 8px solid var(--ink); border-radius: 4px; }
.rail h2 { justify-content: space-between; margin: 10px 4px 14px; font-size: 17px; display: flex; }
.rail h2 span { color: var(--soft); font-weight: 400; }
.rail ol { gap: 18px; margin: 0px; padding: 0px; list-style: none; display: grid; }
.tag { background: var(--tag); border: 1px solid var(--tag-edge); clip-path: polygon(22px 0px, calc(100% - 22px) 0px, 100% 22px, 100% 100%, 0px 100%, 0px 22px); padding: 34px 16px 14px; position: relative; }
.tag::before { content: ""; background: var(--wall); border: 3px solid rgb(185, 143, 69); border-radius: 50%; width: 16px; height: 16px; margin-inline-start: -8px; position: absolute; top: 10px; left: 50%; translate: -8px; }
.tag h3 { margin: 0px; font-size: 17px; }
.tag p { margin: 2px 0px; }
.tag .who { color: rgb(102, 83, 43); font-size: 14px; }
.tag button { background: var(--ink); width: 100%; margin-block-start: 10px; }
.tag button:hover { background: rgb(15, 26, 25); }
.empty { color: var(--soft); margin: 0px 4px; }
@media (width <= 900px) {
  .intake { grid-template-columns: 1fr 1fr; }
}
@media (width <= 560px) {
  .intake { grid-template-columns: 1fr; }
}
:root { --wall: #dfe5e4; --dot: #c3cdcb; --ink: #22302f; --soft: #5b6a68; --tag: #f4dfb4; --tag-edge: #dcbf83; --go: #a63a16; --card: #fbfcfb; }
* { box-sizing: border-box; }
body { min-height: 100vh; color: var(--ink); background: radial-gradient(circle, var(--dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--wall); margin: 0px; font: 16px / 1.7 "Segoe UI", Tahoma, Arial, sans-serif; }
.top { background: var(--ink); color: rgb(255, 255, 255); align-items: center; gap: 14px; padding: 14px 24px; display: flex; }
.top h1 { margin: 0px; font-size: 22px; line-height: 1.3; }
.top p { color: rgb(197, 211, 208); margin: 0px; }
main { max-width: 1240px; margin-inline: auto; padding: 24px 20px 48px; }
input { font: inherit; width: 100%; color: inherit; background: rgb(255, 255, 255); border: 1px solid rgb(147, 163, 160); border-radius: 6px; padding: 8px 12px; }
button { font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; background: var(--go); color: rgb(255, 255, 255); cursor: pointer; border: 0px; border-radius: 6px; padding: 8px 18px; font-weight: 600; }
button:hover { background: rgb(132, 44, 15); }
:focus-visible { outline-offset: 2px; outline: 3px solid rgb(28, 111, 176); }
.notice { color: rgb(141, 28, 18); margin: 0px; font-weight: 600; }
.notice:empty { display: none; }
</style></head>
  <body>
    <div id="root"><header class="top"><img alt="" width="44" height="44" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%20width%3D%2264%22%20height%3D%2264%22%3E%0A%20%20%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2212%22%20fill%3D%22%23f4dfb4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M42%2012a12%2012%200%200%200-11.4%2015.8L13.6%2044.8a4%204%200%200%200%205.6%205.6l17-17A12%2012%200%200%200%2051.4%2019l-7%207-6.4-6.4%207-7A12%2012%200%200%200%2042%2012Z%22%20fill%3D%22%23a63a16%22%2F%3E%0A%3C%2Fsvg%3E%0A"><div><h1>ورشة المفك</h1><p>طلبات التصليح</p></div></header><main><form class="intake"><label>الزبون <input autocomplete="off" value="" style=""></label><label>الجهاز <input autocomplete="off" value="" style=""></label><label>العطل <input autocomplete="off" value="" style=""></label><button>استلم الجهاز</button><p class="notice" role="alert"></p></form><div class="board"><section class="rail"><h2>جديد<span>١</span></h2><ol><li class="tag"><h3>مكنة قهوة</h3><p>مبتسخنش</p><p class="who">سامح، رقم ٢</p><button>انقله: بيتصلّح</button></li></ol></section><section class="rail"><h2>بيتصلّح<span>١</span></h2><ol><li class="tag"><h3>لابتوب</h3><p>الشاشة بتفصل</p><p class="who">منى، رقم ١</p><button>انقله: جاهز</button></li></ol></section><section class="rail"><h2>جاهز<span>١</span></h2><ol><li class="tag"><h3>سماعة</h3><p>ناحية واحدة شغالة</p><p class="who">ليلى، رقم ٣</p><button>انقله: اتسلّم</button></li></ol></section><section class="rail"><h2>اتسلّم<span>٠</span></h2><p class="empty">مفيش حاجة هنا</p><ol></ol></section></div><section class="shelf"><h2>قطع الغيار</h2><p class="notice" role="alert"></p><ul><li data-out="true"><span>بطارية لابتوب</span><b>خلصت</b></li><li><span>سخّان مكنة قهوة</span><b>١</b></li><li><span>كابل شاشة</span><b>٤</b></li></ul></section></main></div>
</body></html>
~~~

**الميزة الأولى: القطع.**

~~~bash
git switch -c by-feature
mkdir -p src/features/parts
git mv src/components/PartsShelf.jsx src/features/parts/
git mv src/api/parts.js src/features/parts/parts.api.js
git mv src/styles/parts.css src/features/parts/
node check-links.mjs
~~~

~~~text الناتج: الفاحص بيديك قايمة الشغل
✗ src/App.jsx asks for src/components/PartsShelf.jsx
✗ src/features/parts/parts.api.js asks for src/features/lib/http.js
✗ src/features/parts/PartsShelf.jsx asks for src/features/parts/Notice.jsx
✗ src/features/parts/PartsShelf.jsx asks for src/features/api/parts.js
✗ src/features/parts/PartsShelf.jsx asks for src/features/styles/parts.css
5 broken
~~~

خمس سطور، خمس تعديلات. (لو نقلت من الـ Explorer بتاع VS Code هيسألك يعدّل الـ [[import]] مكانك. برضه شغّل الفاحص.) الملفين بعد التعديل:

~~~jsx src/features/parts/PartsShelf.jsx
import { useEffect, useState } from 'react'
import { Notice } from '../../components/Notice.jsx'
import { listParts } from './parts.api.js'
import './parts.css'

export function PartsShelf() {
  const [parts, setParts] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    listParts().then(setParts, e => setError(e.message))
  }, [])

  return (
    <section className="shelf">
      <h2>قطع الغيار</h2>
      <Notice>{error}</Notice>
      <ul>
        {parts.map(part => (
          <li key={part.id} data-out={part.left === 0 || undefined}>
            <span>{part.name}</span>
            <b>{part.left === 0 ? 'خلصت' : part.left.toLocaleString('ar-EG')}</b>
          </li>
        ))}
      </ul>
    </section>
  )
}
~~~

~~~js src/features/parts/parts.api.js
import { http } from '../../lib/http.js'

export const listParts = () => http('/parts')
~~~

~~~bash
node check-links.mjs && npm run build
git add . && git commit -m "refactor: parts in one folder"
~~~

**الميزة التانية: الطلبات.**

~~~bash
mkdir -p src/features/tickets
git mv src/components/{Tickets,Board,IntakeForm,TicketTag}.jsx src/features/tickets/
git mv src/hooks/useTickets.js src/styles/tickets.css src/features/tickets/
git mv src/api/tickets.js src/features/tickets/tickets.api.js
node check-links.mjs
~~~

الفاحص طلّع ٩ سطور. وبعد تصليحهم، سطور الـ [[import]] بقت:

~~~jsx src/features/tickets (سطور import بس)
// Tickets.jsx
import { Board } from './Board.jsx'
import { IntakeForm } from './IntakeForm.jsx'
import './tickets.css'
import { useTickets } from './useTickets.js'

// IntakeForm.jsx
import { problemWith } from '../../lib/status.js'
import { useState } from 'react'
import { Notice } from '../../components/Notice.jsx'

// Board.jsx
import { STEPS } from '../../lib/status.js'
import { TicketTag } from './TicketTag.jsx'

// TicketTag.jsx
import { nextStep } from '../../lib/status.js'

// useTickets.js
import { useEffect, useState } from 'react'
import { addTicket, listTickets, moveTicket } from './tickets.api.js'

// tickets.api.js
import { http } from '../../lib/http.js'
~~~

~~~jsx src/App.jsx
import { PartsShelf } from './features/parts/PartsShelf.jsx'
import { Tickets } from './features/tickets/Tickets.jsx'

export default function App() {
  return (
    <>
      <header className="top">
        <img src="/favicon.svg" alt="" width="44" height="44" />
        <div>
          <h1>ورشة المفك</h1>
          <p>طلبات التصليح</p>
        </div>
      </header>
      <main>
        <Tickets />
        <PartsShelf />
      </main>
    </>
  )
}
~~~

~~~text git show --stat (الـ commit التاني)
 src/App.jsx                                             | 2 +-
 src/{components => features/tickets}/Board.jsx          | 2 +-
 src/{components => features/tickets}/IntakeForm.jsx     | 4 ++--
 src/{components => features/tickets}/TicketTag.jsx      | 2 +-
 src/{components => features/tickets}/Tickets.jsx        | 4 ++--
 src/{api/tickets.js => features/tickets/tickets.api.js} | 2 +-
 src/{styles => features/tickets}/tickets.css            | 0
 src/{hooks => features/tickets}/useTickets.js           | 2 +-
 8 files changed, 9 insertions(+), 9 deletions(-)
~~~

زي ما اللي بيراجع عايز يشوف: كل سطر فيه [[=>]]، والأرقام صغيرة، والمتزوّد قد الممسوح.

**القرارات:**

- [[Notice.jsx]] فضلت في [[components/]]: الميزتين بيستخدموها.
- [[status.js]] فضل في [[lib/]]: جربنا ننقله لـ [[features/tickets]]، فبقى [[lib/http.js]] بيعمل [[import]] من ميزة، يعني المشترك بقى يعرف ميزة. الاتجاه اتعكس، فرجّعناه.
- أسامي [[parts.api.js]] و [[tickets.api.js]] فيها اسم الميزة، عشان لما تفتح الاتنين في المحرر تعرف مين مين.

~~~text الناتج بعد الترتيب
ok, 23 files
✓ built in 241ms
الشاشة: جديد ١ ، بيتصلّح ١ ، جاهز ١ ، اتسلّم ٠      Console: فاضي
~~~

**الغلطة الشائعة:** تعمل [[index.js]] في كل ميزة بيعيد تصدير كل حاجة. مع ميزتين ده ملف زيادة تفتكره، وأي حد يقدر يوصل لأي حاجة جواها.` },
        { lvl: 'كبير', dir: "fix-desk", pic: "fix-desk", t: R`fix-desk كامل: واجهة و API وكود مشترك`, start: R`**١. اتأكد من Node.** [[node -v]] لازم يطبع 24 أو أحدث، عشان [[node:sqlite]] اللي الـ API بيستخدمه.

**٢. الفولدر الفاضي:**

~~~bash
mkdir fix-desk && cd fix-desk
git init -b main
code .
~~~

**٣. الترتيب.** امشي على درس «مشروع كامل من الصفر»: الروت، وبعده [[packages/shared]]، وبعده [[apps/api]]، وبعده [[apps/web]]. متعملش فولدر قبل ما يبقى عندك ملف هيتحط فيه.

**٤. بعد كل خطوة:** [[npm test]]، وبعدها commit. لو نجح، انسى الخطوة دي وكمّل.

**٥. وانت بتطوّر** محتاج ترمنالين: [[npm run dev:api]] في واحد، و [[npm run dev:web]] في التاني. والصفحة على العنوان اللي Vite بيطبعه.`, what: R`ابني لوحة الورشة من فولدر فاضي بترتيب درس «مشروع كامل من الصفر»، في ٧ commits:
• [[packages/shared]]: الخطوات والتحقق، باختبارين.
• [[apps/api]]: Express و SQLite، والطلبات بـ [[GET]] و [[POST]] ونقل خطوة، و ٣ اختبارات.
• [[apps/web]]: React، فورم الاستلام واللوحة، ورف القطع.
• CI بيثبّت ويختبر ويبني، و README حد غيرك يشغّل بيه.
كل ملف في مكانه، وبعد كل commit [[npm test]] بينجح.`, tree: R`fix-desk/
  package.json | الـ workspaces، والأوامر اللي بتتكتب من هنا
  package-lock.json | [[npm install]] بيعمله، ومكانه في Git
  .gitignore | [[node_modules]] و [[dist]] و [[.env]] وملف القاعدة
  .editorconfig
  .env.example
  README.md | إزاي يتشغّل، وإيه اللي فين
  apps/ | برامج بتتشغّل
    web/ | الواجهة: React و Vite
      package.json
      index.html
      vite.config.js | الـ proxy: [[/api]] بيروح للسيرفر وانت بتطوّر
      public/
        favicon.svg
      src/ | الكود اللي بتكتبه
        main.jsx
        App.jsx | بيجمع الميزتين في صفحة
        features/ | كل ميزة بكل اللي ليها
          tickets/ | لوحة الطلبات
            Tickets.jsx | باب الميزة
            IntakeForm.jsx
            Board.jsx
            TicketTag.jsx
            useTickets.js
            tickets.api.js
            tickets.css
          parts/ | رف قطع الغيار
            PartsShelf.jsx
            parts.api.js
            parts.css
        components/ | اللي ميزتين بيستخدموه
          Notice.jsx
        lib/ | كود من غير شكل
          http.js | كل النداءات بتعدّي منه، ورسالة الخطأ بتطلع من هنا
        styles/
          base.css
    api/ | السيرفر: Express و SQLite
      package.json
      src/
        server.js | بيفتح البورت، وبس
        app.js | بيجمع الـ routes | من غير بورت، فالاختبار بيستورده
        config.js | الوحيد اللي بيقرا [[process.env]]
        modules/ | نفس أسامي [[features]] في الواجهة
          tickets/
            tickets.routes.js | HTTP: ياخد الطلب ويرد
            tickets.service.js | القواعد والقاعدة
            tickets.test.js
          parts/
            parts.routes.js
            parts.service.js
        middleware/
          errors.js | أي خطأ بيتحوّل لرد مفهوم من مكان واحد
        db/
          db.js
          schema.sql | الجداول
          seed.sql | بيانات تجربة
  packages/ | كود بيتستورد، ومبيتشغّلش لوحده
    shared/
      package.json
      src/
        ticket.js | الخطوات والتحقق، للناحيتين
        ticket.test.js
  docs/
    decisions.md | القرار، وليه
  .github/
    workflows/
      ci.yml | بيثبّت ويختبر ويبني مع كل push`, done: R`[[git log --oneline]] فيه ٧ سطور، و [[npm test]] خمس علامات صح، و [[npm run build && npm start]] بيفتح اللوحة على بورت واحد. وتزويد خطوة «مستني قطعة» سطر واحد في ملف واحد. وواحد نزّل المشروع وشغّله من README.`, ext: R`زوّد «مين استلم الجهاز»: اسم الفني على الكارت، من القاعدة للشاشة. اعمل branch، واكتب الأول أسامي الملفات اللي هتلمسها، وقارنها بـ [[git diff --stat]] في الآخر. وبعدين ارفعه على استضافة Node (كورس الـ deploy).`, sol: R`~~~view 730 1700 الشكل النهائي
<!DOCTYPE html>
<html lang="ar" dir="rtl"><head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ورشة المفك | طلبات التصليح</title>
  <style>.shelf { background: var(--card); border: 1px solid rgb(185, 197, 195); border-block-end: 10px solid rgb(138, 106, 58); border-radius: 10px 10px 4px 4px; margin-block-start: 40px; padding: 16px 20px 20px; }
.shelf h2 { margin: 0px 0px 8px; font-size: 18px; }
.shelf ul { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0px 32px; margin: 0px; padding: 0px; list-style: none; display: grid; }
.shelf li { border-block-end: 1px solid rgb(213, 220, 219); justify-content: space-between; padding: 8px 0px; display: flex; }
.shelf li[data-out] b { color: rgb(141, 28, 18); }
.intake { background: var(--card); border: 1px solid rgb(185, 197, 195); border-radius: 10px; grid-template-columns: repeat(3, 1fr) auto; align-items: end; gap: 12px 14px; padding: 18px; display: grid; }
.intake label { gap: 4px; font-weight: 600; display: grid; }
.intake .notice { grid-column: 1 / -1; }
.board { grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 20px; margin-block-start: 28px; display: grid; }
.rail { border-block-start: 8px solid var(--ink); border-radius: 4px; }
.rail h2 { justify-content: space-between; margin: 10px 4px 14px; font-size: 17px; display: flex; }
.rail h2 span { color: var(--soft); font-weight: 400; }
.rail ol { gap: 18px; margin: 0px; padding: 0px; list-style: none; display: grid; }
.tag { background: var(--tag); border: 1px solid var(--tag-edge); clip-path: polygon(22px 0px, calc(100% - 22px) 0px, 100% 22px, 100% 100%, 0px 100%, 0px 22px); padding: 34px 16px 14px; position: relative; }
.tag::before { content: ""; background: var(--wall); border: 3px solid rgb(185, 143, 69); border-radius: 50%; width: 16px; height: 16px; margin-inline-start: -8px; position: absolute; top: 10px; left: 50%; translate: -8px; }
.tag h3 { margin: 0px; font-size: 17px; }
.tag p { margin: 2px 0px; }
.tag .who { color: rgb(102, 83, 43); font-size: 14px; }
.tag button { background: var(--ink); width: 100%; margin-block-start: 10px; }
.tag button:hover { background: rgb(15, 26, 25); }
.empty { color: var(--soft); margin: 0px 4px; }
@media (width <= 900px) {
  .intake { grid-template-columns: 1fr 1fr; }
}
@media (width <= 560px) {
  .intake { grid-template-columns: 1fr; }
}
:root { --wall: #dfe5e4; --dot: #c3cdcb; --ink: #22302f; --soft: #5b6a68; --tag: #f4dfb4; --tag-edge: #dcbf83; --go: #a63a16; --card: #fbfcfb; }
* { box-sizing: border-box; }
body { min-height: 100vh; color: var(--ink); background: radial-gradient(circle, var(--dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--wall); margin: 0px; font: 16px / 1.7 "Segoe UI", Tahoma, Arial, sans-serif; }
.top { background: var(--ink); color: rgb(255, 255, 255); align-items: center; gap: 14px; padding: 14px 24px; display: flex; }
.top h1 { margin: 0px; font-size: 22px; line-height: 1.3; }
.top p { color: rgb(197, 211, 208); margin: 0px; }
main { max-width: 1240px; margin-inline: auto; padding: 24px 20px 48px; }
input { font: inherit; width: 100%; color: inherit; background: rgb(255, 255, 255); border: 1px solid rgb(147, 163, 160); border-radius: 6px; padding: 8px 12px; }
button { font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; background: var(--go); color: rgb(255, 255, 255); cursor: pointer; border: 0px; border-radius: 6px; padding: 8px 18px; font-weight: 600; }
button:hover { background: rgb(132, 44, 15); }
:focus-visible { outline-offset: 2px; outline: 3px solid rgb(28, 111, 176); }
.notice { color: rgb(141, 28, 18); margin: 0px; font-weight: 600; }
.notice:empty { display: none; }
</style></head>
  <body>
    <div id="root"><header class="top"><img alt="" width="44" height="44" src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%20width%3D%2264%22%20height%3D%2264%22%3E%0A%20%20%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2212%22%20fill%3D%22%23f4dfb4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M42%2012a12%2012%200%200%200-11.4%2015.8L13.6%2044.8a4%204%200%200%200%205.6%205.6l17-17A12%2012%200%200%200%2051.4%2019l-7%207-6.4-6.4%207-7A12%2012%200%200%200%2042%2012Z%22%20fill%3D%22%23a63a16%22%2F%3E%0A%3C%2Fsvg%3E%0A"><div><h1>ورشة المفك</h1><p>طلبات التصليح</p></div></header><main><form class="intake"><label>الزبون <input autocomplete="off" value="" style=""></label><label>الجهاز <input autocomplete="off" value="" style=""></label><label>العطل <input autocomplete="off" value="" style=""></label><button>استلم الجهاز</button><p class="notice" role="alert"></p></form><div class="board"><section class="rail"><h2>جديد<span>١</span></h2><ol><li class="tag"><h3>مكنة قهوة</h3><p>مبتسخنش</p><p class="who">سامح، رقم ٢</p><button>انقله: بيتصلّح</button></li></ol></section><section class="rail"><h2>بيتصلّح<span>١</span></h2><ol><li class="tag"><h3>لابتوب</h3><p>الشاشة بتفصل</p><p class="who">منى، رقم ١</p><button>انقله: جاهز</button></li></ol></section><section class="rail"><h2>جاهز<span>١</span></h2><ol><li class="tag"><h3>سماعة</h3><p>ناحية واحدة شغالة</p><p class="who">ليلى، رقم ٣</p><button>انقله: اتسلّم</button></li></ol></section><section class="rail"><h2>اتسلّم<span>٠</span></h2><p class="empty">مفيش حاجة هنا</p><ol></ol></section></div><section class="shelf"><h2>قطع الغيار</h2><p class="notice" role="alert"></p><ul><li data-out="true"><span>بطارية لابتوب</span><b>خلصت</b></li><li><span>سخّان مكنة قهوة</span><b>١</b></li><li><span>كابل شاشة</span><b>٤</b></li></ul></section></main></div>
</body></html>
~~~

## ١. المشروع الفاضي

~~~bash
mkdir fix-desk && cd fix-desk
git init -b main
~~~

~~~text .gitignore
# بيتعمل من الكود، فمبيتحفظش
node_modules/
dist/
*.log

# أسرار وداتا الجهاز ده
.env
apps/api/data/

# ملفات النظام والمحرر
.DS_Store
.vscode/*
!.vscode/extensions.json
~~~

~~~text .editorconfig
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
~~~

~~~text README.md
# fix-desk

لوحة طلبات التصليح لورشة: الجهاز بيدخل «جديد»، ويمشي خطوة خطوة لحد ما يتسلّم.

## التشغيل

محتاج Node 24 أو أحدث.

$__bt$__bt$__btbash
npm install
cp .env.example .env
npm run dev:api     # الترمنال الأول:  http://localhost:8787
npm run dev:web     # الترمنال التاني: http://localhost:5173
$__bt$__bt$__bt

## الأوامر

| الأمر | بيعمل إيه |
|---|---|
| $__btnpm test$__bt | كل الاختبارات |
| $__btnpm run build$__bt | الواجهة في $__btapps/web/dist$__bt |
| $__btnpm start$__bt | الـ API ومعاه الواجهة المبنية، على بورت واحد |

## الفولدرات

- $__btapps/web$__bt: الواجهة (React و Vite)
- $__btapps/api$__bt: الـ API (Express و SQLite)
- $__btpackages/shared$__bt: قواعد التذكرة، بيستخدمها الاتنين
- $__btdocs/decisions.md$__bt: قرارات المشروع وليه
~~~

~~~bash
git add . && git commit -m "chore: empty project with README and .gitignore"
~~~

## ٢. القواعد المشتركة

~~~json package.json
{
  "name": "fix-desk",
  "private": true,
  "type": "module",
  "engines": { "node": ">=24" },
  "workspaces": ["packages/*", "apps/*"],
  "scripts": {
    "dev:api": "npm run dev -w @fix-desk/api",
    "dev:web": "npm run dev -w @fix-desk/web",
    "test": "npm test --workspaces --if-present",
    "build": "npm run build -w @fix-desk/web",
    "start": "npm start -w @fix-desk/api"
  }
}
~~~

~~~json packages/shared/package.json
{
  "name": "@fix-desk/shared",
  "private": true,
  "type": "module",
  "exports": "./src/ticket.js",
  "scripts": { "test": "node --test" }
}
~~~

~~~js packages/shared/src/ticket.js
// the steps a repair goes through, in order
export const STEPS = ['جديد', 'بيتصلّح', 'جاهز', 'اتسلّم']

export function nextStep(step) {
  return STEPS[STEPS.indexOf(step) + 1] ?? null
}

// what is missing in a new ticket, or '' when it is fine
export function problemWith({ customer, device, problem }) {
  if (!customer?.trim()) return 'اكتب اسم الزبون'
  if (!device?.trim()) return 'اكتب نوع الجهاز'
  if (!problem?.trim()) return 'اكتب العطل'
  return ''
}
~~~

~~~js packages/shared/src/ticket.test.js
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { nextStep, problemWith } from './ticket.js'

test('the steps go in order and stop at the end', () => {
  assert.equal(nextStep('جديد'), 'بيتصلّح')
  assert.equal(nextStep('اتسلّم'), null)
})

test('a ticket without a device is refused', () => {
  assert.equal(problemWith({ customer: 'منى', device: ' ', problem: 'x' }), 'اكتب نوع الجهاز')
})
~~~

[[exports]] في [[package.json]] بتقول: اللي يكتب [[import … from '@fix-desk/shared']] ياخد الملف ده بالظبط، وميقدرش يوصل لحاجة تانية جوه.

~~~bash
npm install && npm test
git add . && git commit -m "feat(shared): repair steps and ticket check"
~~~

## ٣. الـ API

من جوه لبرّه: إعدادات، ثم قاعدة، ثم قواعد، ثم HTTP.

~~~json apps/api/package.json
{
  "name": "@fix-desk/api",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "node --watch --env-file-if-exists=../../.env src/server.js",
    "start": "node --env-file-if-exists=../../.env src/server.js",
    "test": "node --test"
  },
  "dependencies": {
    "@fix-desk/shared": "*",
    "express": "^5.3.0"
  }
}
~~~

~~~text .env.example
# انسخه باسم .env وغيّر القيم
PORT=8787
DB_FILE=data/fix-desk.db
~~~

~~~js apps/api/src/config.js
// the only file that reads process.env
export const config = {
  port: Number(process.env.PORT ?? 8787),
  dbFile: process.env.DB_FILE ?? 'data/fix-desk.db',
}
~~~

~~~js apps/api/src/db/db.js
// the only file that opens the database
import { mkdirSync, readFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

const sql = name => readFileSync(new URL(name, import.meta.url), 'utf8')

export function openDb(file) {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true })
  const db = new DatabaseSync(file)
  db.exec(sql('./schema.sql'))
  if (db.prepare('SELECT count(*) AS n FROM tickets').get().n === 0) db.exec(sql('./seed.sql'))
  return db
}
~~~

~~~sql apps/api/src/db/schema.sql
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY,
  customer TEXT NOT NULL,
  device TEXT NOT NULL,
  problem TEXT NOT NULL,
  step TEXT NOT NULL
);
~~~

~~~sql apps/api/src/db/seed.sql
INSERT INTO tickets (customer, device, problem, step) VALUES
  ('منى', 'لابتوب', 'الشاشة بتفصل', 'بيتصلّح'),
  ('سامح', 'مكنة قهوة', 'مبتسخنش', 'جديد'),
  ('ليلى', 'سماعة', 'ناحية واحدة شغالة', 'جاهز');
~~~

~~~js apps/api/src/middleware/errors.js
// one place turns every error into an answer
export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export function onError(error, req, res, next) {
  const status = error.status ?? 500
  if (status === 500) console.error(error)
  res.status(status).json({ error: status === 500 ? 'حصلت مشكلة عندنا' : error.message })
}
~~~

~~~js apps/api/src/modules/tickets/tickets.service.js
// the rules: knows nothing about requests and answers
import { STEPS, nextStep, problemWith } from '@fix-desk/shared'
import { HttpError } from '../../middleware/errors.js'

export function ticketsService(db) {
  const find = id => db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)
  return {
    list: () => db.prepare('SELECT * FROM tickets ORDER BY id').all(),
    add(input) {
      const problem = problemWith(input)
      if (problem) throw new HttpError(400, problem)
      const { lastInsertRowid } = db
        .prepare('INSERT INTO tickets (customer, device, problem, step) VALUES (?, ?, ?, ?)')
        .run(input.customer.trim(), input.device.trim(), input.problem.trim(), STEPS[0])
      return find(lastInsertRowid)
    },
    move(id) {
      const ticket = find(id)
      if (!ticket) throw new HttpError(404, 'مفيش طلب بالرقم ده')
      const step = nextStep(ticket.step)
      if (!step) throw new HttpError(409, 'الجهاز اتسلّم خلاص')
      db.prepare('UPDATE tickets SET step = ? WHERE id = ?').run(step, id)
      return find(id)
    },
  }
}
~~~

~~~js apps/api/src/modules/tickets/tickets.routes.js
// HTTP only: read the request, call the service, send the answer
import { Router } from 'express'
import { ticketsService } from './tickets.service.js'

export function ticketsRoutes(db) {
  const service = ticketsService(db)
  const router = Router()
  router.get('/', (req, res) => res.json(service.list()))
  router.post('/', (req, res) => res.status(201).json(service.add(req.body ?? {})))
  router.post('/:id/next', (req, res) => res.json(service.move(Number(req.params.id))))
  return router
}
~~~

~~~js apps/api/src/modules/tickets/tickets.test.js
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createApp } from '../../app.js'
import { openDb } from '../../db/db.js'
import { ticketsService } from './tickets.service.js'

test('service: a full ticket is saved as new', () => {
  const service = ticketsService(openDb(':memory:'))
  const ticket = service.add({ customer: 'كريم', device: 'مروحة', problem: 'بتزيّق' })
  assert.equal(ticket.step, 'جديد')
  assert.equal(service.list().length, 4)
})

test('service: a delivered device does not move again', () => {
  const service = ticketsService(openDb(':memory:'))
  assert.equal(service.move(3).step, 'اتسلّم')
  assert.throws(() => service.move(3), { status: 409 })
})

test('api: a ticket without a customer answers 400', async t => {
  const server = createApp(openDb(':memory:')).listen(0)
  t.after(() => server.close())
  const answer = await fetch($__bthttp://localhost:$__{server.address().port}/api/tickets$__bt, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ device: 'مروحة', problem: 'بتزيّق' }),
  })
  assert.equal(answer.status, 400)
  assert.deepEqual(await answer.json(), { error: 'اكتب اسم الزبون' })
})
~~~

~~~js apps/api/src/app.js
// builds the app from its parts and opens no port, so tests can build one too
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { onError } from './middleware/errors.js'
import { ticketsRoutes } from './modules/tickets/tickets.routes.js'

const web = fileURLToPath(new URL('../../web/dist', import.meta.url))

export function createApp(db) {
  const app = express()
  app.use(express.json())
  app.use('/api/tickets', ticketsRoutes(db))
  if (existsSync(web)) app.use(express.static(web))
  app.use(onError)
  return app
}
~~~

~~~js apps/api/src/server.js
// starts the program: opens the database, then the port
import { createApp } from './app.js'
import { config } from './config.js'
import { openDb } from './db/db.js'

const app = createApp(openDb(config.dbFile))
app.listen(config.port, error => {
  if (error) throw error
  console.log($__btfix-desk on http://localhost:$__{config.port}$__bt)
})
~~~

وكل قيمة داخلة للقاعدة مكانها [[?]] ومبتتركّبش في النص: ده اللي بيمنع SQL injection.

~~~bash
npm install && npm test
npm run dev:api
~~~

السيرفر بيفضل شغال، فمن ترمنال تاني اسأله، وبعدها احفظ:

~~~bash
curl http://localhost:8787/api/tickets
git add . && git commit -m "feat(api): tickets, with SQLite and tests"
~~~

## ٤. الواجهة

~~~json apps/web/package.json
{
  "name": "@fix-desk/web",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "@fix-desk/shared": "*",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^6.3.1",
    "vite": "^8.4.5"
  }
}
~~~

~~~js apps/web/vite.config.js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // the page asks /api on its own address, and Vite passes it to the API
  server: { proxy: { '/api': 'http://localhost:8787' } },
})
~~~

~~~html apps/web/index.html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ورشة المفك | طلبات التصليح</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
~~~

~~~svg apps/web/public/favicon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="12" fill="#f4dfb4"/>
  <path d="M42 12a12 12 0 0 0-11.4 15.8L13.6 44.8a4 4 0 0 0 5.6 5.6l17-17A12 12 0 0 0 51.4 19l-7 7-6.4-6.4 7-7A12 12 0 0 0 42 12Z" fill="#a63a16"/>
</svg>
~~~

~~~jsx apps/web/src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/base.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
~~~

~~~jsx apps/web/src/App.jsx
import { Tickets } from './features/tickets/Tickets.jsx'

export default function App() {
  return (
    <>
      <header className="top">
        <img src="/favicon.svg" alt="" width="44" height="44" />
        <div>
          <h1>ورشة المفك</h1>
          <p>طلبات التصليح</p>
        </div>
      </header>
      <main>
        <Tickets />
      </main>
    </>
  )
}
~~~

~~~js apps/web/src/lib/http.js
// every request goes through here: one place for the address, JSON and errors
export async function http(path, body) {
  const answer = await fetch($__bt/api$__{path}$__bt, body === undefined ? undefined : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await answer.json().catch(() => null)
  if (!answer.ok) throw new Error(data?.error ?? 'السيرفر مش بيرد')
  return data
}
~~~

~~~jsx apps/web/src/components/Notice.jsx
export function Notice({ children }) {
  return <p className="notice" role="alert">{children}</p>
}
~~~

~~~js apps/web/src/features/tickets/tickets.api.js
import { http } from '../../lib/http.js'

export const listTickets = () => http('/tickets')
export const addTicket = ticket => http('/tickets', ticket)
export const moveTicket = id => http($__bt/tickets/$__{id}/next$__bt, {})
~~~

~~~js apps/web/src/features/tickets/useTickets.js
import { useEffect, useState } from 'react'
import { addTicket, listTickets, moveTicket } from './tickets.api.js'

export function useTickets() {
  const [tickets, setTickets] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    listTickets().then(setTickets, e => setError(e.message))
  }, [])

  async function run(work) {
    try {
      const saved = await work()
      setTickets(all => [...all.filter(t => t.id !== saved.id), saved].sort((a, b) => a.id - b.id))
      setError('')
      return true
    } catch (e) {
      setError(e.message)
      return false
    }
  }

  return { tickets, error, add: ticket => run(() => addTicket(ticket)), move: id => run(() => moveTicket(id)) }
}
~~~

~~~jsx apps/web/src/features/tickets/Tickets.jsx
import { Board } from './Board.jsx'
import { IntakeForm } from './IntakeForm.jsx'
import './tickets.css'
import { useTickets } from './useTickets.js'

export function Tickets() {
  const { tickets, error, add, move } = useTickets()
  return (
    <>
      <IntakeForm onAdd={add} error={error} />
      <Board tickets={tickets} onMove={move} />
    </>
  )
}
~~~

~~~jsx apps/web/src/features/tickets/IntakeForm.jsx
import { problemWith } from '@fix-desk/shared'
import { useState } from 'react'
import { Notice } from '../../components/Notice.jsx'

const EMPTY = { customer: '', device: '', problem: '' }

export function IntakeForm({ onAdd, error }) {
  const [ticket, setTicket] = useState(EMPTY)
  const [missing, setMissing] = useState('')
  const field = name => ({
    value: ticket[name],
    onChange: event => setTicket({ ...ticket, [name]: event.target.value }),
  })

  async function submit(event) {
    event.preventDefault()
    const problem = problemWith(ticket)
    setMissing(problem)
    if (!problem && (await onAdd(ticket))) setTicket(EMPTY)
  }

  return (
    <form className="intake" onSubmit={submit}>
      <label>الزبون <input autoComplete="off" {...field('customer')} /></label>
      <label>الجهاز <input autoComplete="off" {...field('device')} /></label>
      <label>العطل <input autoComplete="off" {...field('problem')} /></label>
      <button>استلم الجهاز</button>
      <Notice>{missing || error}</Notice>
    </form>
  )
}
~~~

~~~jsx apps/web/src/features/tickets/Board.jsx
import { STEPS } from '@fix-desk/shared'
import { TicketTag } from './TicketTag.jsx'

export function Board({ tickets, onMove }) {
  return (
    <div className="board">
      {STEPS.map(step => {
        const here = tickets.filter(t => t.step === step)
        return (
          <section className="rail" key={step}>
            <h2>{step}<span>{here.length.toLocaleString('ar-EG')}</span></h2>
            {here.length === 0 && <p className="empty">مفيش حاجة هنا</p>}
            <ol>{here.map(t => <TicketTag key={t.id} ticket={t} onMove={onMove} />)}</ol>
          </section>
        )
      })}
    </div>
  )
}
~~~

~~~jsx apps/web/src/features/tickets/TicketTag.jsx
import { nextStep } from '@fix-desk/shared'

export function TicketTag({ ticket, onMove }) {
  const next = nextStep(ticket.step)
  return (
    <li className="tag">
      <h3>{ticket.device}</h3>
      <p>{ticket.problem}</p>
      <p className="who">{ticket.customer}، رقم {ticket.id.toLocaleString('ar-EG')}</p>
      {next && <button onClick={() => onMove(ticket.id)}>انقله: {next}</button>}
    </li>
  )
}
~~~

~~~css apps/web/src/styles/base.css
:root { --wall: #dfe5e4; --dot: #c3cdcb; --ink: #22302f; --soft: #5b6a68; --tag: #f4dfb4; --tag-edge: #dcbf83; --go: #a63a16; --card: #fbfcfb; }
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; font: 16px/1.7 "Segoe UI", Tahoma, Arial, sans-serif; color: var(--ink); background: radial-gradient(circle, var(--dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--wall); }
.top { display: flex; gap: 14px; align-items: center; padding: 14px 24px; background: var(--ink); color: #fff; }
.top h1 { margin: 0; font-size: 22px; line-height: 1.3; }
.top p { margin: 0; color: #c5d3d0; }
main { max-width: 1240px; margin-inline: auto; padding: 24px 20px 48px; }
input { font: inherit; width: 100%; padding: 8px 12px; border: 1px solid #93a3a0; border-radius: 6px; background: #fff; color: inherit; }
button { font: inherit; font-weight: 600; padding: 8px 18px; border: 0; border-radius: 6px; background: var(--go); color: #fff; cursor: pointer; }
button:hover { background: #842c0f; }
:focus-visible { outline: 3px solid #1c6fb0; outline-offset: 2px; }
.notice { margin: 0; color: #8d1c12; font-weight: 600; }
.notice:empty { display: none; }
~~~

~~~css apps/web/src/features/tickets/tickets.css
.intake { display: grid; grid-template-columns: repeat(3, 1fr) auto; gap: 12px 14px; align-items: end; padding: 18px; background: var(--card); border: 1px solid #b9c5c3; border-radius: 10px; }
.intake label { display: grid; gap: 4px; font-weight: 600; }
.intake .notice { grid-column: 1 / -1; }
.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 20px; margin-block-start: 28px; }
.rail { border-block-start: 8px solid var(--ink); border-radius: 4px; }
.rail h2 { display: flex; justify-content: space-between; margin: 10px 4px 14px; font-size: 17px; }
.rail h2 span { color: var(--soft); font-weight: 400; }
.rail ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 18px; }
.tag { position: relative; padding: 34px 16px 14px; background: var(--tag); border: 1px solid var(--tag-edge); clip-path: polygon(22px 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%, 0 22px); }
.tag::before { content: ""; position: absolute; top: 10px; left: 50%; width: 16px; height: 16px; margin-inline-start: -8px; translate: -8px; border-radius: 50%; background: var(--wall); border: 3px solid #b98f45; }
.tag h3 { margin: 0; font-size: 17px; }
.tag p { margin: 2px 0; }
.tag .who { color: #66532b; font-size: 14px; }
.tag button { margin-block-start: 10px; width: 100%; background: var(--ink); }
.tag button:hover { background: #0f1a19; }
.empty { margin: 0 4px; color: var(--soft); }
@media (max-width: 900px) { .intake { grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px) { .intake { grid-template-columns: 1fr; } }
~~~

- [[useTickets]] فيها دالة واحدة [[run]] للإضافة والنقل: الاتنين بيبعتوا، وياخدوا الطلب بعد الحفظ، ويحطوه مكان القديم. والخطأ بيتعرض من مكان واحد.
- [[IntakeForm]] بيتحقق بـ [[problemWith]] قبل ما يبعت، ومبيفضّيش الخانات غير لما السيرفر يحفظ فعلًا.

~~~bash
npm install && npm test && npm run build
git add . && git commit -m "feat(web): the tickets board"
~~~

## ٥. قطع الغيار: ميزة تانية في الناحيتين

~~~js apps/api/src/modules/parts/parts.service.js
export function partsService(db) {
  return {
    list: () => db.prepare('SELECT id, name, left_count AS "left" FROM parts ORDER BY left_count').all(),
  }
}
~~~

~~~js apps/api/src/modules/parts/parts.routes.js
import { Router } from 'express'
import { partsService } from './parts.service.js'

export function partsRoutes(db) {
  const service = partsService(db)
  const router = Router()
  router.get('/', (req, res) => res.json(service.list()))
  return router
}
~~~

~~~js apps/web/src/features/parts/parts.api.js
import { http } from '../../lib/http.js'

export const listParts = () => http('/parts')
~~~

~~~jsx apps/web/src/features/parts/PartsShelf.jsx
import { useEffect, useState } from 'react'
import { Notice } from '../../components/Notice.jsx'
import { listParts } from './parts.api.js'
import './parts.css'

export function PartsShelf() {
  const [parts, setParts] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    listParts().then(setParts, e => setError(e.message))
  }, [])

  return (
    <section className="shelf">
      <h2>قطع الغيار</h2>
      <Notice>{error}</Notice>
      <ul>
        {parts.map(part => (
          <li key={part.id} data-out={part.left === 0 || undefined}>
            <span>{part.name}</span>
            <b>{part.left === 0 ? 'خلصت' : part.left.toLocaleString('ar-EG')}</b>
          </li>
        ))}
      </ul>
    </section>
  )
}
~~~

~~~css apps/web/src/features/parts/parts.css
.shelf { margin-block-start: 40px; padding: 16px 20px 20px; background: var(--card); border: 1px solid #b9c5c3; border-block-end: 10px solid #8a6a3a; border-radius: 10px 10px 4px 4px; }
.shelf h2 { margin: 0 0 8px; font-size: 18px; }
.shelf ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0 32px; }
.shelf li { display: flex; justify-content: space-between; padding: 8px 0; border-block-end: 1px solid #d5dcdb; }
.shelf li[data-out] b { color: #8d1c12; }
~~~

دول الملفات الجديدة. وأربعة موجودين اتزوّد فيهم سطور، ودي بعد التزويد:

~~~js apps/api/src/app.js
// builds the app from its parts and opens no port, so tests can build one too
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { onError } from './middleware/errors.js'
import { partsRoutes } from './modules/parts/parts.routes.js'
import { ticketsRoutes } from './modules/tickets/tickets.routes.js'

const web = fileURLToPath(new URL('../../web/dist', import.meta.url))

export function createApp(db) {
  const app = express()
  app.use(express.json())
  app.use('/api/tickets', ticketsRoutes(db))
  app.use('/api/parts', partsRoutes(db))
  if (existsSync(web)) app.use(express.static(web))
  app.use(onError)
  return app
}
~~~

~~~sql apps/api/src/db/schema.sql
CREATE TABLE IF NOT EXISTS tickets (
  id INTEGER PRIMARY KEY,
  customer TEXT NOT NULL,
  device TEXT NOT NULL,
  problem TEXT NOT NULL,
  step TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS parts (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  left_count INTEGER NOT NULL CHECK (left_count >= 0)
);
~~~

~~~sql apps/api/src/db/seed.sql
INSERT INTO tickets (customer, device, problem, step) VALUES
  ('منى', 'لابتوب', 'الشاشة بتفصل', 'بيتصلّح'),
  ('سامح', 'مكنة قهوة', 'مبتسخنش', 'جديد'),
  ('ليلى', 'سماعة', 'ناحية واحدة شغالة', 'جاهز');

INSERT INTO parts (name, left_count) VALUES
  ('كابل شاشة', 4),
  ('سخّان مكنة قهوة', 1),
  ('بطارية لابتوب', 0);
~~~

~~~jsx apps/web/src/App.jsx
import { PartsShelf } from './features/parts/PartsShelf.jsx'
import { Tickets } from './features/tickets/Tickets.jsx'

export default function App() {
  return (
    <>
      <header className="top">
        <img src="/favicon.svg" alt="" width="44" height="44" />
        <div>
          <h1>ورشة المفك</h1>
          <p>طلبات التصليح</p>
        </div>
      </header>
      <main>
        <Tickets />
        <PartsShelf />
      </main>
    </>
  )
}
~~~

القاعدة اللي عندك اتعملت في الخطوة التالتة من غير القطع، و [[seed.sql]] بيتقري مع قاعدة فاضية بس. فاقفل السيرفر، وامسح ملف التجربة، وهو هيتعمل من جديد:

~~~bash
rm -rf apps/api/data
npm test && npm run build
git add . && git commit -m "feat(parts): the shelf of spare parts"
~~~

## ٦. الـ CI

~~~text .github/workflows/ci.yml
name: ci
on: [push, pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
~~~

~~~bash
git add . && git commit -m "ci: install, test and build on every push"
~~~

## ٧. القرارات

~~~text docs/decisions.md
# قرارات المشروع

## ١. SQLite مش Postgres
ورشة واحدة وجهاز واحد. ملف واحد يكفي، ونسخته الاحتياطية نسخ ملف. لو بقى فيه فرعين، نراجع القرار.

## ٢. القواعد في $__btpackages/shared$__bt
الخطوات والتحقق كانوا مكتوبين مرتين، واختلفوا. دلوقتي مكان واحد والاتنين بيستوردوا منه.
~~~

~~~bash
git add . && git commit -m "docs: why SQLite, why a shared package"
~~~

## الناتج

~~~text npm test
✔ the steps go in order and stop at the end
✔ a ticket without a device is refused
✔ service: a full ticket is saved as new
✔ service: a delivered device does not move again
✔ api: a ticket without a customer answers 400
~~~

~~~text git log --oneline --reverse
69753d0 chore: empty project with README and .gitignore
e28ef63 feat(shared): repair steps and ticket check
a21f93a feat(api): tickets, with SQLite and tests
c854c7b feat(web): the tickets board
53fe543 feat(parts): the shelf of spare parts
2526056 ci: install, test and build on every push
c5bda32 docs: why SQLite, why a shared package
~~~

~~~text npm run build && npm start
dist/index.html                   0.50 kB │ gzip:  0.35 kB
dist/assets/index-….css           2.81 kB │ gzip:  1.14 kB
dist/assets/index-….js          221.70 kB │ gzip: 69.73 kB
fix-desk on http://localhost:8787
~~~

اتجرّب في Chrome على 1200 و 390: إضافة، ونقل، وتحديث الصفحة، ورسالة الخطأ، و Console فاضي. واتجرّب من نسخة نضيفة على Linux (حاوية [[node:24-slim]]): [[npm ci]] و [[npm test]] و [[npm run build]] نجحوا.

## الغلطات اللي حصلت وإحنا بنبنيه

- **السيرفر قال «شغّال» والبورت مشغول.** [[app.listen]] من غير ما تاخد [[error]]. القصة في درس الـ API.
- **كل الاختبارات نجحت والفورم مكسور.** كان ناقص اختبار «طلب سليم بيتحفظ». القصة في درس الواجهة والـ API.
- **اللوحة كانت [[repeat(4, 1fr)]]**، فأول ما زوّدنا خطوة خامسة نزلت في صف لوحدها. بقت [[auto-fit]]: عدد الأعمدة من الداتا مش من الـ CSS.

**الغلطة الشائعة:** تنسخ الملفات كلها مرة واحدة وتشغّل. لو حاجة وقعت مش هتعرف منين. امشي commit commit: كل واحد شغال لوحده.` },
        { lvl: 'فكرة', t: R`بنية مشروعك انت: قبل وبعد`, what: R`خد مشروع عملته قبل كده (من الكورس أو من عندك) وحاسس إنه ملخبط. اكتب شجرته دلوقتي، وجنب كل فولدر بيعمل إيه في كلمتين. لو فولدر معرفتش تقول بيعمل إيه، ده أول حاجة تتصلّح. اكتب الشجرة اللي عايزها، ورتّبه في branch، نقلة في كل commit، واكتب [[docs/decisions.md]] فيه تلات قرارات.`, done: R`شجرتين، و branch فيه نقل بس، والمشروع بيشتغل زي الأول، وواحد غيرك لقى ملف طلبته منه في أقل من دقيقة.`, ext: R`زوّد [[check-links.mjs]] في الـ CI، عشان أي مسار مكسور يوقف الـ PR.`, sol: R`مشروع مفتوح، فدي نسخة نموذجية لتطبيق طقس صغير، وليه كل قرار.

~~~text قبل
weather/
  index.html   app.js (420 سطر)   style.css   icons.js   test.html   app-backup.js   img1.png … img9.png
~~~

~~~tree بعد
weather/
  index.html
  css/
    base.css
    forecast.css
  js/
    main.js | يوصّل الباقي
    api.js | الوحيد اللي بيكلّم خدمة الطقس
    forecast.js | يرسم الأيام
    units.js | سيليزي وفهرنهايت | حسابات بس، فليها اختبار
    units.test.js
  images/ | [[img1.png]] بقت [[sunny.png]]، والتسعة زيها
  docs/
    decisions.md
~~~

~~~text docs/decisions.md
## ١. من غير build
صفحة واحدة و ٤ ملفات JavaScript. المتصفح بيفهم import لوحده. لو احتجنا مكتبة، نراجع.
## ٢. كل نداء للخدمة في api.js
الخدمة المجانية ممكن تقفل. التغيير يبقى في ملف واحد.
## ٣. الاختبار جنب الملف
الاختبارات قليلة، ومحدش هيفتكر فولدر بعيد.
~~~

**ليه كده:**

- [[app.js]] اتقسّم بالشغلانة: مين بيجيب، ومين بيرسم، ومين بيحسب. مش بعدد السطور.
- [[test.html]] و [[app-backup.js]] اتمسحوا في أول commit.
- أسامي الصور بقت بتقول هي إيه. [[img7.png]] محدش هيعرف يغيّرها.
- مفيش [[src/]] ولا [[components/]]: مفيش أداة ولا React. **البنية على قد المشروع.**

**الغلطة الشائعة:** تنسخ شجرة [[fix-desk]] على مشروع من أربع ملفات. اسأل كل فولدر: إيه اللي هيتحط فيك النهارده؟` },
      ],
      items: [
        {
          cmd: "بنية: موقع HTML و CSS و JS",
          title: "ليه فولدرات أصلًا؟ أول تقسيمة لموقع",
          desc: R`الفولدر مش ديكور. هو إجابة لسؤال واحد: «الحاجة دي فين؟». في الوحدة دي هنمسك مشروع واحد، لوحة طلبات لورشة تصليح اسمها «ورشة المفك»، ونكبّره درس بدرس. وكل فولدر هيظهر لما نحتاجه بس.

الشكل الأول موقع من غير أي أدوات: صفحة HTML، ومعاها [[css]] و [[js]] و [[images]].`,
          pre: [{ to: "js/import و export", why: R`ملفات الـ JavaScript هنا بتكلّم بعضها بـ [[import]]. لو لسه موصلتلهاش، اقرا الشجرة والجدول وسيب الكود` }],
          example: R`mkdir fix-desk && cd fix-desk
mkdir css js images
touch index.html css/base.css css/board.css js/main.js js/store.js js/board.js js/status.js
ls -R`,
          try: R`خد أي صفحة عملتها قبل كده فيها [[<style>]] و [[<script>]] جواها، واقسمها: الـ CSS في [[css/]] والـ JavaScript في [[js/]] والصور في [[images/]]. افتحها بعد كل نقلة، وبص على Console.`,
          sol: R`تعرف إنك صح لما الصفحة تفضل بنفس الشكل بالظبط، و Console فاضي.

ولو حاجة اختفت، المشكلة واحدة من تلاتة:

- نسيت [[<link>]] أو [[<script src>]] في الـ HTML.
- المسار غلط: الملف اتنقل والـ HTML لسه بيطلبه من مكانه القديم.
- صورة مطلوبة من جوه ملف CSS: المسار بيتحسب من مكان ملف الـ CSS مش من مكان الصفحة، فبقت محتاجة [[../images/]].

المشروع الأول في الوحدة («شاشة الأجهزة الجاهزة») نفس التمرين ده بحل كامل.`,
          deep: {
            why: R`في ملف واحد من ٧٩ سطر تعرف تلاقي أي حاجة. في ملف من ٢٠٠٠ سطر بتدوّر. التقسيم بيخلي اسم الملف يقولك تفتح إيه، وبيخلي اتنين يشتغلوا مع بعض من غير ما يكتبوا في نفس الملف.`,
            how: R`المتصفح مبيعرفش «فولدرات»: بيعرف عناوين. [[css/base.css]] في الـ HTML معناها «من مكان الصفحة، ادخل [[css]]، وهات [[base.css]]». فالتقسيم كله عايش على المسارات، وأي نقلة معناها تعديل كل مسار بيشاور على الملف. ومفيش أداة هتقولك: المتصفح بيعرض الصفحة من غير الملف الناقص، وبيكتب 404 في Console بس.`,
            when: R`صورة تانية؟ اعمل [[images/]]. أكتر من ملف CSS أو JavaScript؟ كل نوع في فولدره. صفحة واحدة وملف CSS واحد؟ سيبهم جنب بعض، مفيش مشكلة تتحل.`,
            mistakes: R`- تعمل عشر فولدرات فاضية من أول يوم «عشان المشروع يبقى محترم». الفولدر الفاضي بيقول إن فيه حاجة وهي مش موجودة.
- تقسّم الـ JavaScript بالحجم ([[script1.js]] و [[script2.js]]). الاسم لازم يقول الملف بيعمل إيه.
- مسافات أو حروف كبيرة أو عربي في اسم الملف. ويندوز بيعدّيها، والسيرفر ممكن لأ.`
          },
          teach: R`## المشروع في أول شكل

~~~view 560 1440 اللي هنبنيه
<!DOCTYPE html>
<html lang="ar" dir="rtl"><head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ورشة المفك | طلبات التصليح</title>
<style>:root { --wall: #dfe5e4; --dot: #c3cdcb; --ink: #22302f; --soft: #5b6a68; --tag: #f4dfb4; --tag-edge: #dcbf83; --go: #a63a16; --card: #fbfcfb; }
* { box-sizing: border-box; }
body { margin: 0px; min-height: 100vh; font: 16px / 1.7 "Segoe UI", Tahoma, Arial, sans-serif; color: var(--ink); background: radial-gradient(circle, var(--dot) 2px, transparent 2.5px) 0 0 / 26px 26px var(--wall); }
.top { display: flex; gap: 14px; align-items: center; padding: 14px 24px; background: var(--ink); color: rgb(255, 255, 255); }
.top h1 { margin: 0px; font-size: 22px; line-height: 1.3; }
.top p { margin: 0px; color: rgb(197, 211, 208); }
main { max-width: 1240px; margin-inline: auto; padding: 24px 20px 48px; }
input { font: inherit; width: 100%; padding: 8px 12px; border: 1px solid rgb(147, 163, 160); border-radius: 6px; background: rgb(255, 255, 255); color: inherit; }
button { font-style: inherit; font-variant: inherit; font-stretch: inherit; font-size: inherit; line-height: inherit; font-family: inherit; font-optical-sizing: inherit; font-size-adjust: inherit; font-kerning: inherit; font-feature-settings: inherit; font-variation-settings: inherit; font-language-override: inherit; font-weight: 600; padding: 8px 18px; border: 0px; border-radius: 6px; background: var(--go); color: rgb(255, 255, 255); cursor: pointer; }
button:hover { background: rgb(132, 44, 15); }
:focus-visible { outline: 3px solid rgb(28, 111, 176); outline-offset: 2px; }
.notice { margin: 0px; color: rgb(141, 28, 18); font-weight: 600; }
.notice:empty { display: none; }
.intake { display: grid; grid-template-columns: repeat(3, 1fr) auto; gap: 12px 14px; align-items: end; padding: 18px; background: var(--card); border: 1px solid rgb(185, 197, 195); border-radius: 10px; }
.intake label { display: grid; gap: 4px; font-weight: 600; }
.intake .notice { grid-column: 1 / -1; }
.board { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 20px; margin-block-start: 28px; }
.rail { border-block-start: 8px solid var(--ink); border-radius: 4px; }
.rail h2 { display: flex; justify-content: space-between; margin: 10px 4px 14px; font-size: 17px; }
.rail h2 span { color: var(--soft); font-weight: 400; }
.rail ol { list-style: none; margin: 0px; padding: 0px; display: grid; gap: 18px; }
.tag { position: relative; padding: 34px 16px 14px; background: var(--tag); border: 1px solid var(--tag-edge); clip-path: polygon(22px 0px, calc(100% - 22px) 0px, 100% 22px, 100% 100%, 0px 100%, 0px 22px); }
.tag::before { content: ""; position: absolute; top: 10px; left: 50%; width: 16px; height: 16px; margin-inline-start: -8px; translate: -8px; border-radius: 50%; background: var(--wall); border: 3px solid rgb(185, 143, 69); }
.tag h3 { margin: 0px; font-size: 17px; }
.tag p { margin: 2px 0px; }
.tag .who { color: rgb(102, 83, 43); font-size: 14px; }
.tag button { margin-block-start: 10px; width: 100%; background: var(--ink); }
.tag button:hover { background: rgb(15, 26, 25); }
.empty { margin: 0px 4px; color: var(--soft); }
@media (max-width: 900px) {
  .intake { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .intake { grid-template-columns: 1fr; }
}
</style></head>
<body>
  <header class="top">
    <img src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%20width%3D%2264%22%20height%3D%2264%22%3E%0A%20%20%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2212%22%20fill%3D%22%23f4dfb4%22%2F%3E%0A%20%20%3Cpath%20d%3D%22M42%2012a12%2012%200%200%200-11.4%2015.8L13.6%2044.8a4%204%200%200%200%205.6%205.6l17-17A12%2012%200%200%200%2051.4%2019l-7%207-6.4-6.4%207-7A12%2012%200%200%200%2042%2012Z%22%20fill%3D%22%23a63a16%22%2F%3E%0A%3C%2Fsvg%3E%0A" alt="" width="44" height="44">
    <div>
      <h1>ورشة المفك</h1>
      <p>طلبات التصليح</p>
    </div>
  </header>
  <main>
    <form class="intake" id="intake">
      <label>الزبون <input name="customer" autocomplete="off"></label>
      <label>الجهاز <input name="device" autocomplete="off"></label>
      <label>العطل <input name="problem" autocomplete="off"></label>
      <button>استلم الجهاز</button>
      <p class="notice" id="notice" role="alert"></p>
    </form>
    <div class="board" id="board"><section class="rail"><h2>جديد<span>١</span></h2><ol><li class="tag"><h3>مكنة قهوة</h3><p>مبتسخنش</p><p class="who">سامح، رقم ٢</p><button>انقله: بيتصلّح</button></li></ol></section><section class="rail"><h2>بيتصلّح<span>١</span></h2><ol><li class="tag"><h3>لابتوب</h3><p>الشاشة بتفصل</p><p class="who">منى، رقم ١</p><button>انقله: جاهز</button></li></ol></section><section class="rail"><h2>جاهز<span>١</span></h2><ol><li class="tag"><h3>سماعة</h3><p>ناحية واحدة شغالة</p><p class="who">ليلى، رقم ٣</p><button>انقله: اتسلّم</button></li></ol></section><section class="rail"><h2>اتسلّم<span>٠</span></h2><p class="empty">مفيش حاجة هنا</p></section></div>
  </main>
</body></html>
~~~

لوحة فيها أربع أعمدة: جديد، وبيتصلّح، وجاهز، واتسلّم. كل جهاز كارت، وزرار بينقله للخطوة اللي بعدها. (المعاينة دي للشكل بس. النسخة الشغالة بكل ملفاتها في المشروع الكبير آخر الوحدة.)

## الفولدرات

~~~tree
fix-desk/ | فولدر المشروع: كل اللي يخصه جواه، ومفيش حاجة تخصه برّاه
  index.html | الصفحة | لازم تبقى في الأول: السيرفر لما حد يفتح العنوان من غير اسم ملف بيدوّر عليها هنا
  css/ | الشكل
    base.css | الألوان والخط والزراير: اللي كل الصفحات بتستخدمه
    board.css | شكل اللوحة بس | لو عملنا صفحة تانية مش هتحتاجه
  js/ | السلوك
    main.js | البداية: بتوصّل الباقي ببعض | الـ HTML بيطلب الملف ده بس، والباقي بيتسحب منه
    store.js | بيحفظ ويقرا | الملف الوحيد اللي يعرف الداتا متخزنة فين
    board.js | بيرسم اللوحة | مبيحفظش ومبيقررش
    status.js | خطوات التصليح والتحقق | القواعد لوحدها، من غير رسم ولا تخزين
  images/ | الصور والأيقونات
    logo.svg | اللوجو
~~~

## ليه أربع ملفات JavaScript؟

مش عشان الحجم: كلهم مع بعض حوالي ١٠٠ سطر. عشان كل واحد بيتغيّر لسبب مختلف:

| لو اتطلب منك… | هتفتح |
|---|---|
| زوّد خطوة بين «بيتصلّح» و «جاهز» | [[status.js]] |
| الكارت يبقى فيه تليفون الزبون | [[board.js]] |
| الداتا تيجي من سيرفر بدل المتصفح | [[store.js]] |
| زرار جديد فوق اللوحة | [[main.js]] |

ده الاختبار الحقيقي لأي تقسيمة: **جهّز طلب، وشوف هتفتح كام ملف.** لو ملف واحد أو اتنين، التقسيمة شغالة.

[[store.js]] كله تلات حاجات: الداتا الأولى، و [[load]]، و [[save]]:

~~~js js/store.js
// the only file that knows where the tickets live
const KEY = 'fix-desk'
const FIRST = [
  { id: 1, customer: 'منى', device: 'لابتوب', problem: 'الشاشة بتفصل', step: 'بيتصلّح' },
  { id: 2, customer: 'سامح', device: 'مكنة قهوة', problem: 'مبتسخنش', step: 'جديد' },
  { id: 3, customer: 'ليلى', device: 'سماعة', problem: 'ناحية واحدة شغالة', step: 'جاهز' },
]

export function load() {
  return JSON.parse(localStorage.getItem(KEY)) ?? FIRST
}

export function save(tickets) {
  localStorage.setItem(KEY, JSON.stringify(tickets))
}
~~~

محدش غيره بيكتب كلمة [[localStorage]]. ولما نجيب API في الدرس السادس، ده الملف الوحيد اللي كان هيتغيّر.

و [[main.js]] بيقول القصة كلها من فوق: اقرا، وارسم، ولما الفورم يتبعت اتحقق واحفظ وارسم تاني:

~~~js js/main.js
// the entry: joins the store, the rules and the board
import { drawBoard } from './board.js'
import { STEPS, nextStep, problemWith } from './status.js'
import { load, save } from './store.js'

const board = document.querySelector('#board')
const form = document.querySelector('#intake')
const notice = document.querySelector('#notice')
let tickets = load()

function change(next) {
  tickets = next
  save(tickets)
  drawBoard(board, tickets, move)
}

function move(id) {
  change(tickets.map(t => (t.id === id ? { ...t, step: nextStep(t.step) } : t)))
}

form.addEventListener('submit', event => {
  event.preventDefault()
  const input = Object.fromEntries(new FormData(form))
  notice.textContent = problemWith(input)
  if (notice.textContent) return
  const id = Math.max(0, ...tickets.map(t => t.id)) + 1
  change([...tickets, { id, ...input, step: STEPS[0] }])
  form.reset()
})

drawBoard(board, tickets, move)
~~~

> **لازم سيرفر محلي.** الـ [[import]] مبيشتغلش من [[file:///]]. شغّل [[npx serve]] أو Live Server، وافتح عنوان [[http://]]. (ليه: درس «import و export» في كورس JavaScript.)

## الفخ الأول: المسار جوه CSS

[[url(…)]] في ملف CSS بيتحسب من مكان **ملف الـ CSS**. جرّبناها: [[css/base.css]] وفيه [[url(images/logo.svg)]]، والصورة في [[images/]] جنب [[css/]].

~~~text الناتج من سكربت بيفحص المسارات (هتكتبه في درس «رتّب مشروع ملخبط»)
✗ css/base.css asks for css/images/logo.svg
1 broken
~~~

المتصفح دوّر على [[images]] **جوه** [[css]]. الصح [[url(../images/logo.svg)]]: ارجع فولدر، وادخل [[images]].

## إمتى تزوّد فولدر؟

| حصل إيه | الفولدر |
|---|---|
| خط بتحمّله من عندك | [[fonts/]] |
| الموقع بقى فيه مدونة وعشر صفحات | [[blog/]] وجواه الصفحات |
| ملفات بتتنزّل زي PDF | [[files/]] أو [[docs/]] |
| لسه محصلش حاجة | ولا حاجة |

الأسامي دي عُرف، مش قانون: [[images]] أو [[img]] أو [[assets]]، كله شغال. المهم واحد بس في المشروع، ومتغيّرهوش في النص.

## الخلاصة

- الفولدر بيجاوب «فين؟»، واسم الملف بيقول «بيعمل إيه».
- قسّم بسبب التغيير مش بعدد السطور.
- [[index.html]] في الأول، وكل نوع في فولدره، وكل مسار بيتحسب من مكان الملف اللي مكتوب فيه.`,
          lines: [
            R`فولدر المشروع، وادخل جواه. من هنا كل حاجة تخص المشروع جواه.`,
            R`تلات فولدرات مرة واحدة: الشكل، والسلوك، والصور.`,
            R`ملفات فاضية بأساميها. [[touch]] في bash، وفي PowerShell [[ni]] وبينهم فاصلة.`,
            R`اعرض الشجرة: كل فولدر واللي جواه. في PowerShell [[tree /f]] شكلها أوضح.`
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** نفس المشروع، ووصلتك خمس طلبات. لكل طلب: هتفتح أنهي ملف؟ (١) لون الزرار يبقى أخضر. (٢) الكارت الفاضي يكتب «مفيش أجهزة» بدل «مفيش حاجة هنا». (٣) رسالة «اكتب العطل» تبقى «العطل إيه؟». (٤) اللوحة تفضل محفوظة لحد ما المتصفح يتقفل بس. (٥) أيقونة التاب.`, done: R`خمس إجابات، كل واحدة ملف واحد، وبتقول ليه.`, sol: R`| الطلب | الملف | ليه |
|---|---|---|
| (١) لون الزرار | [[css/base.css]] | الزراير شكل عام، مش بتاع اللوحة لوحدها. واللون متغيّر [[--go]] في أول الملف |
| (٢) نص العمود الفاضي | [[js/board.js]] | ده كلام بيترسم |
| (٣) رسالة الحقل | [[js/status.js]] | [[problemWith]] هي اللي بترجّع الرسالة |
| (٤) الحفظ لحد القفل | [[js/store.js]] | تبدّل [[localStorage]] بـ [[sessionStorage]] في سطرين، ومحدش غيره هيحس |
| (٥) أيقونة التاب | [[index.html]] و [[images/]] | السطر في الـ [[head]]، والملف في الصور |

**الغلطة الشائعة:** تفتح [[main.js]] في الخمسة لأنه «الملف الأساسي». [[main.js]] بيوصّل الأجزاء ببعض، ومفيهوش ولا كلمة من دول.` },
            { lvl: 'تطبيق', t: R`**صلّح:** نقلت [[logo.svg]] لـ [[images/]]، وفي [[css/base.css]] السطر [[.logo { background: url(images/logo.svg); }]]. الصورة مش ظاهرة، و [[index.html]] مفيهوش غلط. اعمل الحالة دي بإيدك (تلات ملفات)، وشوف المتصفح طلب إيه من Network، وصلّحها.`, done: R`قلت المتصفح طلب أنهي عنوان بالظبط، وليه، والصورة ظهرت بتعديل في ملف واحد.`, sol: R`~~~css css/base.css (قبل)
.logo { background: url(images/logo.svg); }
~~~

~~~css css/base.css (بعد)
.logo { background: url(../images/logo.svg); }
~~~

**ليه:** المسار جوه ملف CSS بيبدأ من فولدر ملف الـ CSS. الملف في [[css/]]، فـ [[images/logo.svg]] معناها [[css/images/logo.svg]]، والملف ده مش موجود. [[../]] بترجع لفولدر المشروع، وبعدها [[images/]].

~~~text الناتج قبل وبعد
✗ css/base.css asks for css/images/logo.svg
1 broken

ok, 4 files
~~~

**الغلطة الشائعة:** تصلّحها بـ [[/images/logo.svg]]. دي بتشتغل على السيرفر المحلي، وبتقع أول ما الموقع يترفع جوه فولدر فرعي زي [[example.com/desk/]]، لأن [[/]] معناها أول الموقع كله.` },
            { lvl: 'تحدي', t: R`**قارن:** زميلك مقسّم نفس المشروع كده: [[js/functions.js]] و [[js/variables.js]] و [[js/events.js]]. اختار تلات طلبات من جدول الدرس، واحسب كل طلب هيفتح كام ملف عنده وكام ملف عندك. وبعدين اكتب له في تلات سطور إيه المشكلة.`, done: R`جدول فيه رقمين لكل طلب، ورسالة قصيرة فيها سبب مش رأي.`, sol: R`| الطلب | [[functions / variables / events]] | تقسيمة الدرس |
|---|---|---|
| خطوة جديدة بين «بيتصلّح» و «جاهز» | [[variables.js]] (القايمة) و [[functions.js]] (اللي بعدها) | [[status.js]] |
| الداتا من سيرفر | [[variables.js]] و [[functions.js]] و [[events.js]] | [[store.js]] |
| تليفون على الكارت | [[functions.js]] | [[board.js]] |

**الرسالة:** «التقسيمة دي بتقسّم حسب نوع السطر في اللغة، مش حسب الشغلانة. فأي طلب بيلف على التلات ملفات، و [[functions.js]] هيفضل يكبر لأن كل حاجة function. لو سمّيناهم بالشغلانة (بيحفظ، بيرسم، بيقرر) كل طلب يبقى في مكان واحد.»

**ليه ده مهم:** نفس الغلطة هتقابلك أكبر في React في الدرس الرابع: فولدر [[components]] وفولدر [[hooks]] تقسيم بنوع السطر، و [[features]] تقسيم بالشغلانة.` },
          ],
          ref: [
            { t: "MDN: Dealing with files", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files" },
          ],
        },
        {
          cmd: "بنية: ملفات الروت",
          title: "الملفات اللي في أول المشروع: مين بيقراها، ومين منها يدخل Git؟",
          desc: R`أول ما تفتح أي مشروع حديث بتلاقي في أوله ملفات ملهاش دعوة بالكود: [[README.md]] و [[package.json]] و [[package-lock.json]] و [[.gitignore]] و [[.env]] وكام ملف config. كل واحد ليه قارئ محدد، ولو عرفت القارئ عرفت الملف.

والسؤال التاني لكل ملف: يدخل Git ولا لأ؟ الإجابة مش حفظ. اسأل: انت اللي كاتبه؟ ولا أداة عملته؟ ولا سر؟`,
          pre: [{ to: "git/.gitignore", why: R`هنا بنستخدم [[.gitignore]] في مشروع كامل. صيغته نفسها هناك` }],
          example: R`git ls-files -ci --exclude-standard
git rm -r --cached dist .env
git check-ignore -v .env
git clean -ndX`,
          try: R`افتح أي مشروع عندك فيه Git وشغّل [[git ls-files -ci --exclude-standard]]. لو طبع حاجة، يبقى فيه ملفات Git بيتابعها وهي مكتوبة في [[.gitignore]]: صلّحها بالسطر التاني. وبعدين شغّل [[git clean -ndX]] واقرا القايمة من غير ما تمسح.`,
          sol: R`لو أول أمر مطبعش حاجة: تمام، مفيش ملف متابَع ومتجاهَل في نفس الوقت.

لو طبع، القايمة دي هي اللي هتشيلها من Git وتسيبها على جهازك:

~~~bash
git rm -r --cached dist .env
git commit -m "chore: stop tracking dist and .env"
~~~

و [[git clean -ndX]] بيقولك إيه اللي ينفع يتبني تاني. بس اقراه كويس: [[.env]] هيبقى فيه، و [[.env]] **مبيتبنيش تاني**. (شوف الفخ في آخر الدرس.)`,
          deep: {
            why: R`مشروع من غير [[.gitignore]] بيحفظ حاجات مش بتاعته. في مشروع الوحدة دي: ٤٣ ملف انت كاتبهم، و ٩٨٢ ملف [[npm install]] و [[npm run build]] عملوهم. لو دخلوا كلهم، أي حد يبص على التغييرات مش هيلاقي شغلك وسطهم.`,
            how: R`[[.gitignore]] بيشتغل على الملفات اللي Git لسه ميعرفهاش. ملف اتعمله commit قبل كده بيفضل متابَع حتى لو اسمه في [[.gitignore]]، ولازم تقول لـ Git يبطّل يتابعه بـ [[git rm --cached]]. والـ commits القديمة بتفضل فيها النسخة القديمة زي ما هي، وأي حد معاه الـ repo يقدر يفتحها.`,
            when: R`[[.gitignore]] أول ملف في المشروع، قبل [[npm install]] وقبل أول commit. الباقي بيتولد مع أدواته.`,
            mistakes: R`- تمسح [[package-lock.json]] من Git «لأنه متولّد». ده الاستثناء: متولّد وبيتحفظ، لأنه بيثبّت النسخ.
- تعدّل في [[dist]] بإيدك. أول build بيمسحه.
- تكتب السر في [[.env.example]] بدل قيمة مثال.
- تفتكر إن مسح [[.env]] في commit جديد مسحه من التاريخ.`
          },
          teach: R`## كل ملف ومين بيقراه

~~~tree
fix-desk/
  README.md | المشروع بيعمل إيه، وبيتشغّل إزاي، والفولدرات | بيقراه الإنسان، و GitHub بيعرضه في أول الصفحة
  package.json | اسم المشروع، والأوامر ([[scripts]])، والمكتبات | بيقراه npm و Node وكل الأدوات
  package-lock.json | النسخة المظبوطة من كل مكتبة، وكل مكتبة جواها | بيقراه npm، عشان جهازك وجهاز زميلك والسيرفر ياخدوا نفس النسخ. متعدّلهوش بإيدك
  .gitignore | أسامي الحاجات اللي Git ميشوفهاش | بيقراه Git. لازم يبقى أول ملف
  .env | قيم الجهاز ده: بورت، ومسار الداتا، ومفاتيح | بيقراه البرنامج وهو بيقوم. **مبيدخلش Git**
  .env.example | نفس الأسامي بقيم مثال | عشان اللي ينزّل المشروع يعرف محتاج إيه. ده اللي بيدخل Git
  .editorconfig | المسافات ونهاية السطر | بيقراه المحرر، فكل الناس تكتب بنفس الشكل
  .github/ | إعدادات GitHub
    workflows/ | الأوامر اللي GitHub بيشغّلها لوحده
      ci.yml | ثبّت، واختبر، وابني، مع كل push
  vite.config.js | إعدادات Vite | كل أداة بتدوّر على ملفها باسمه في الأول، وده سبب زحمة الروت
  src/ | الكود
~~~

**ليه كلهم في الأول ومش في فولدر [[config/]]؟** لأن الأدوات بتدوّر عليهم هنا بالاسم. لو نقلت [[package.json]]، [[npm]] مش هيلاقيه.

## يدخل Git ولا لأ؟

| | مثال | يدخل؟ | ليه |
|---|---|---|---|
| انت اللي كاتبه | [[src/]] و [[README.md]] و configs | أيوه | ده المشروع |
| أداة بتعمله من الكود | [[node_modules/]] و [[dist/]] | لأ | أمر واحد بيرجّعه |
| أداة عملته وبيثبّت النسخ | [[package-lock.json]] | أيوه | من غيره كل جهاز ياخد نسخ مختلفة |
| سر أو إعداد جهاز | [[.env]] | لأ | أي حد يشوف الـ repo يشوفه |
| داتا التشغيل | ملف قاعدة البيانات | لأ | بيتغيّر كل ثانية، وفيه بيانات ناس |

و [[.gitignore]] بتاع المشروع:

~~~text .gitignore
# بيتعمل من الكود، فمبيتحفظش
node_modules/
dist/
*.log

# أسرار وداتا الجهاز ده
.env
apps/api/data/

# ملفات النظام والمحرر
.DS_Store
.vscode/*
!.vscode/extensions.json
~~~

الفرق بالأرقام في المشروع ده بعد [[npm install]] و [[npm run build]]:

~~~text الناتج (عدد الملفات اللي Git هيزوّدها)
من غير .gitignore:   982
بـ .gitignore:         0
~~~

## الحالة: [[dist]] و [[.env]] دخلوا خلاص

مشروع اتعمله أول commit من غير [[.gitignore]]. زوّدنا الملف بعدها، و [[git status]] مطبعش غيره:

~~~text git status --short
?? .gitignore
~~~

يعني كله تمام؟ لأ. اسأل السؤال الصح: مين **متابَع** وهو المفروض **متجاهَل**؟

~~~text git ls-files -ci --exclude-standard (مختصر)
.env
dist/assets/index-BUKvEFiA.js
dist/assets/index-DykytF2W.css
dist/favicon.svg
dist/index.html
~~~

- [[ls-files]] اعرض الملفات اللي Git متابعها، و [[-c]] من الـ cached يعني المتابَعة.
- [[-i]] ورّيني المتجاهَل منها بس، و [[--exclude-standard]] بقواعد [[.gitignore]].

الحل [[git rm -r --cached dist .env]]. كلمة [[--cached]] هي الفرق: شيلهم من Git **وسيبهم على الديسك**.

~~~text git status --short بعدها (مختصر)
D  .env
D  dist/assets/index-BUKvEFiA.js
D  dist/index.html
?? .gitignore
~~~

[[D]] هنا «اتمسح من Git». و [[ls -a]] بيوري إن [[.env]] و [[dist]] لسه مكانهم.

ولو مش فاهم ليه ملف متجاهَل، [[git check-ignore -v]] بيقولك السطر اللي مسكه:

~~~text الناتج
.gitignore:2:dist/	dist/index.html
.gitignore:3:.env	.env
~~~

## السر لسه في التاريخ

~~~text git show HEAD~1:.env
PORT=8787
API_KEY=sample-not-real-123
~~~

الـ commit القديم لسه فيه الملف. لو الـ repo اترفع ولو لدقيقة، اعتبر المفتاح اتعرف: **الغيه من الخدمة واعمل واحد جديد**، ده أول حاجة. تنضيف التاريخ بعد كده خطوة تانية، ومش بديل. (الفحص اللي بيمسكه قبل الـ commit: درس «فحص أسرار قبل الـ commit» في كورس Git. وخطوات GitHub الرسمية في المراجع.)

## فخ [[git clean -X]]

[[git clean]] بيمسح ملفات مش متابَعة. و [[-X]] «المتجاهَلة بس»، فالناس بتستخدمه كـ «رجّع المشروع نضيف». جرّبه الأول بـ [[-n]] (قول ومتعملش):

~~~text git clean -ndX
Would remove .env
Would remove dist/
Would remove node_modules/
~~~

[[dist]] و [[node_modules]] بيرجعوا في ثواني ([[npm ci]] خد ٣.٥ ثانية هنا، والـ build أقل من ثانية). لكن [[.env]] **مش هيرجع**: Git عمره ما شافه، ومش هيروح سلة المهملات. لو عايز تنضّف وتسيبه: [[git clean -fdX -e "!.env"]].

## الخلاصة

- لكل ملف في الروت قارئ: إنسان، أو npm، أو Git، أو البرنامج، أو المحرر.
- كتبته يدخل، واتعمل من الكود لأ، وسر لأ، والـ lock أيوه.
- [[.gitignore]] قبل أول commit. ولو فات الأوان: [[git rm --cached]]، ولو كان فيه سر غيّره.`,
          lines: [
            R`مين Git متابعه وهو مكتوب في [[.gitignore]]؟ لو مطبعش حاجة، تمام.`,
            R`بطّل تتابعهم، وسيبهم على الديسك. من غير [[--cached]] الملفات نفسها بتتمسح.`,
            R`مين السطر اللي بيتجاهل الملف ده؟ بيطبع اسم الملف ورقم السطر.`,
            R`إيه اللي هيتمسح لو نضّفت المتجاهَل؟ [[-n]] يعني قول بس، من غير مسح.`
          ],
          practice: [
            { lvl: 'سريع', t: R`**فرز:** لكل واحد: يدخل Git ولا لأ، وفي كلمتين ليه؟ [[package-lock.json]]، و [[node_modules/]]، و [[.env.example]]، و [[coverage/]] (تقرير الاختبارات)، و [[.vscode/extensions.json]] (الإضافات اللي المشروع بينصح بيها)، و [[backup-final-2.zip]].`, done: R`ست إجابات بسبب، وواحدة منهم «ميبقاش موجود أصلًا».`, sol: R`| الملف | يدخل؟ | ليه |
|---|---|---|
| [[package-lock.json]] | أيوه | متولّد، بس بيثبّت النسخ |
| [[node_modules/]] | لأ | [[npm ci]] بيرجّعه من الـ lock |
| [[.env.example]] | أيوه | أسامي من غير أسرار |
| [[coverage/]] | لأ | بيتعمل مع كل تشغيل للاختبارات |
| [[.vscode/extensions.json]] | أيوه | نصيحة للفريق. باقي [[.vscode/]] إعداداتك انت، فلأ |
| [[backup-final-2.zip]] | ميبقاش موجود | ده شغل Git نفسه: كل commit نسخة |

في [[.gitignore]] بتاعنا السطرين [[.vscode/*]] و [[!.vscode/extensions.json]]: تجاهل كله، **إلا** ده. علامة [[!]] بترجّع ملف كان متجاهَل.` },
            { lvl: 'تطبيق', t: R`**صلّح:** اعمل repo تجربة: [[git init]]، وملف [[.env]] فيه [[API_KEY=sample]]، وفولدر [[dist]] فيه ملف، و commit لكل حاجة. دلوقتي زوّد [[.gitignore]] الصح، وخلّي Git يبطّل يتابعهم من غير ما يتمسحوا من جهازك. وأثبت التلات حاجات: مش متابَعين، وموجودين على الديسك، والسر لسه في التاريخ.`, done: R`[[git ls-files -ci --exclude-standard]] فاضي، و [[ls -a]] فيه [[.env]] و [[dist]]، وقدرت تقرا السر من الـ commit القديم.`, sol: R`~~~bash
printf 'node_modules/\ndist/\n.env\n' > .gitignore
git ls-files -ci --exclude-standard
git rm -r --cached dist .env
git add .gitignore
git commit -m "chore: stop tracking dist and .env"
git ls-files -ci --exclude-standard
ls -a
git show HEAD~1:.env
~~~

- [[printf]] بيكتب تلات سطور في الملف. في PowerShell: افتحه في المحرر واكتبهم.
- [[HEAD~1:.env]]: ملف [[.env]] زي ما كان في الـ commit اللي قبل الأخير.

~~~text الناتج (آخر أمرين)
.  ..  .env  .git  .gitignore  dist  …
API_KEY=sample
~~~

**الغلطة الشائعة:** تكتب [[git rm .env]] من غير [[--cached]]. الملف بيتمسح من جهازك كمان.

**واللي بعدها:** لو ده كان مفتاح حقيقي واترفع، التعديل ده مش كفاية: المفتاح يتلغي ويتعمل غيره.` },
            { lvl: 'تحدي', t: R`**اكتب README يتجرّب:** اكتب [[README.md]] لأي مشروع عندك فيه تلات حاجات بس: بيعمل إيه في سطر، وبيتشغّل إزاي بأوامر تتنسخ، وكل فولدر فيه إيه في سطر. وبعدين اعمل [[git clone]] للمشروع في فولدر تاني، وامشي على الـ README **حرفيًا** من غير ما تستخدم أي حاجة في دماغك.`, done: R`المشروع اشتغل في الفولدر الجديد من الـ README لوحده. وكتبت كل حاجة كانت ناقصة وزوّدتها.`, sol: R`نموذج من مشروع الوحدة:

~~~text README.md
# fix-desk

لوحة طلبات التصليح لورشة: الجهاز بيدخل «جديد»، ويمشي خطوة خطوة لحد ما يتسلّم.

## التشغيل

محتاج Node 24 أو أحدث.

$__bt$__bt$__btbash
npm install
cp .env.example .env
npm run dev:api     # الترمنال الأول:  http://localhost:8787
npm run dev:web     # الترمنال التاني: http://localhost:5173
$__bt$__bt$__bt

## الأوامر

| الأمر | بيعمل إيه |
|---|---|
| $__btnpm test$__bt | كل الاختبارات |
| $__btnpm run build$__bt | الواجهة في $__btapps/web/dist$__bt |
| $__btnpm start$__bt | الـ API ومعاه الواجهة المبنية، على بورت واحد |

## الفولدرات

- $__btapps/web$__bt: الواجهة (React و Vite)
- $__btapps/api$__bt: الـ API (Express و SQLite)
- $__btpackages/shared$__bt: قواعد التذكرة، بيستخدمها الاتنين
- $__btdocs/decisions.md$__bt: قرارات المشروع وليه
~~~

**ليه الشكل ده:** اللي بيفتح مشروع غريب بيسأل بالترتيب: ده إيه؟ أشغّله إزاي؟ الكود فين؟ وكل سؤال ليه جزء.

**اللي بيطلع ناقص في العادة أول مرة تجرّب:**

- نسخ [[.env.example]] لـ [[.env]].
- نسخة Node المطلوبة.
- إن الواجهة محتاجة الـ API شغال في ترمنال تاني.

جرّبنا نفس الخطوات على نسخة نضيفة في Linux (حاوية [[node:24-slim]]): [[npm ci]] و [[npm test]] و [[npm run build]] نجحوا من غير أي خطوة مش مكتوبة.

**الغلطة الشائعة:** README فيه تلات صفحات عن التقنيات ومفيهوش أمر التشغيل.` },
          ],
          ref: [
            { t: "Git: gitignore", url: "https://git-scm.com/docs/gitignore" },
            { t: "Git: git-clean", url: "https://git-scm.com/docs/git-clean" },
            { t: "npm: package-lock.json", url: "https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/" },
            { t: "GitHub: About READMEs", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes" },
            { t: "GitHub: Removing sensitive data", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository" },
          ],
        },
        {
          cmd: "بنية: src و public و dist",
          title: "src و public و dist و node_modules: مين بيتكتب ومين بيتولد؟",
          desc: R`أول ما تعمل مشروع بـ Vite بيطلعلك أربع فولدرات غامضة. الفكرة كلها خط إنتاج: انت بتكتب في [[src]]، والمكتبات في [[node_modules]]، و Vite بيعجنهم ويطلّع [[dist]]، وده اللي بيترفع. و [[public]] بيتنقل زي ما هو من غير ما حد يلمسه.`,
          pre: [{ to: "react/npm create vite", why: R`هناك أول مرة بتعمل مشروع Vite. هنا بنفهم كل فولدر فيه` }],
          example: R`npm create vite@latest desk -- --template react --no-interactive
cd desk && npm install
npm run build
npm run preview`,
          try: R`اعمل مشروع Vite جديد وابنيه، واكتب أسامي الملفات اللي في [[dist/assets]]. غيّر لون واحد في [[src/App.css]] وابنيه تاني، وقارن الأسامي. وبعدين حط ملف [[robots.txt]] في [[public]] وملف [[src/lost.js]] محدش بيعمله [[import]]، وابنيه، وشوف مين فيهم وصل.`,
          sol: R`- أسامي ملفات الـ CSS والـ JavaScript اتغيّرت. الصور لأ، لأن محتواها متغيّرش.
- [[robots.txt]] موجود في [[dist]] باسمه: أي حاجة في [[public]] بتتنقل.
- [[lost.js]] مش موجود، لا هو ولا الكلام اللي جواه: Vite بيبدأ من [[index.html]] ويمشي ورا الـ [[import]]، واللي محدش طلبه مبيدخلش.

~~~text الناتج (Vite 8.4)
قبل:  index-BUKvEFiA.js   index-DykytF2W.css   hero-CLDdwZDr.png
بعد:  index-KoawEl4h.js   index-C8I2I7YS.css   hero-CLDdwZDr.png
~~~`,
          deep: {
            why: R`المتصفح مبيفهمش JSX، ومش عايز يطلب ٣٠٠ ملف واحد واحد. فلازم خطوة بين اللي بتكتبه واللي بيتنزّل. فصل الفولدرات بيخلي الخطوة دي تتعاد في أي وقت: امسح [[dist]] وابنيه، ومفيش حاجة ضاعت.`,
            how: R`الـ build بيبدأ من [[index.html]]، يلاقي [[/src/main.jsx]]، ويمشي ورا كل [[import]]. كل اللي اتلمس بيتجمع في ملفات في [[dist/assets]] باسم فيه بصمة من المحتوى. لو المحتوى اتغيّر الاسم بيتغيّر، فالمتصفح مينفعش يستخدم نسخة قديمة بالغلط. أما [[public/]] فبيتنسخ زي ما هو: لا بصمة ولا تجميع، والاسم ثابت.`,
            when: R`[[npm run dev]] وانت بتكتب: مبيعملش [[dist]] خالص. [[npm run build]] قبل الرفع. و [[npm run preview]] بيشغّل [[dist]] عندك عشان تتأكد منه.`,
            mistakes: R`- تفتح [[dist/index.html]] بالماوس: المسارات فيه بتبدأ بـ [[/]]، فالصفحة تطلع بيضا. استخدم [[npm run preview]].
- ترفع [[src]] على الاستضافة بدل [[dist]].
- تحط كل الصور في [[public]]، فتخسر البصمة ورسالة الخطأ لو الاسم غلط.
- تكتب مفتاح سري في متغيّر أوله [[VITE_]].`
          },
          teach: R`## خط الإنتاج

~~~text
src/  +  node_modules/   ──►  vite build  ──►  dist/assets/   (متجمّع، وباسم فيه بصمة)
public/                  ──────────────────►  dist/          (زي ما هو، بنفس الاسم)
~~~

~~~tree
desk/ | الناتج الحقيقي من [[npm create vite]] بقالب react، وبعده install و build
  index.html | نقطة البداية | في الروت مش في [[public]]: Vite بيقراه ويعدّل فيه
  vite.config.js | إعدادات الأداة
  package.json | الأوامر والمكتبات
  src/ | اللي انت بتكتبه
    main.jsx | أول ملف JavaScript بيتشغّل | [[index.html]] بيطلبه بالاسم
    App.jsx | أول component
    App.css | شكله
    index.css | الشكل العام
    assets/ | صور بتطلبها من الكود بـ [[import]]
      hero.png | بتدخل خط الإنتاج: بصمة في الاسم، وخطأ لو مش موجودة
  public/ | ملفات بتتنقل زي ما هي | لحاجة لازم يفضل اسمها ثابت
    favicon.svg | أيقونة التاب
  node_modules/ | المكتبات | متعدّلش فيه حاجة: أي [[npm install]] ممكن يرجّعها
  dist/ | الناتج اللي بيترفع | متعدّلش فيه حاجة: أول build بيمسحه
    index.html | نفس الصفحة، والمسارات بقت للملفات الجديدة
    assets/ | الكود والصور بأسامي فيها بصمة
~~~

الأحجام هنا بتقول كل حاجة عن مين بيتكتب ومين لأ:

~~~text الناتج
54K    src             ← شغلك
70M    node_modules    ← 438 ملف
286K   dist            ← اللي الزائر بينزّل منه
~~~

## البصمة في الاسم

~~~text npm run build (مختصر)
dist/index.html                   0.45 kB
dist/assets/react-CHdo91hT.svg    4.12 kB
dist/assets/hero-CLDdwZDr.png    13.05 kB
dist/assets/index-DykytF2W.css    4.10 kB
dist/assets/index-BUKvEFiA.js   221.01 kB
✓ built in 235ms
~~~

[[CHdo91hT]] محسوبة من محتوى الملف. نفس المحتوى، نفس الاسم، دايمًا. فالسيرفر يقدر يقول للمتصفح «احتفظ بالملف ده سنة»: لو اتغيّر، الاسم هيتغيّر والمتصفح هيطلب الجديد.

## [[src/assets]] ولا [[public]]؟

| السؤال | [[src/assets]] | [[public]] |
|---|---|---|
| بتستخدمه إزاي؟ | [[import logo from './assets/logo.svg']] | [[/logo.svg]] |
| الاسم في [[dist]] | فيه بصمة | زي ما هو |
| غلطت في الاسم | الـ build يقف ويقولك | الصفحة تطلع والصورة ناقصة |
| محدش طلبه | مبيدخلش | بيدخل برضه |
| صغير (أقل من ٤ كيلو) | بيتكتب جوه الـ JavaScript نفسه من غير ملف | ملف لوحده |

جرّبنا آخر سطر: [[dot.svg]] حجمه ٩٦ بايت، مظهرش في قايمة [[dist/assets]] خالص، وحجم الـ JavaScript زاد ١٤٠ بايت. و [[react.svg]] حجمه ٤١٢٦ بايت، فوق الحد (٤٠٩٦) بشوية، فطلع ملف.

**القاعدة:** كله في [[src/assets]]، إلا اللي لازم اسمه يفضل ثابت لأن حد برّه الكود بيطلبه: [[favicon.svg]] و [[robots.txt]] وصورة المشاركة.

## [[.env]] بيوصل للزائر لو…

حطينا في [[.env]] سطرين، وطبعنا الاتنين من [[App.jsx]]:

~~~text .env
VITE_API_URL=https://api.example.com
SECRET_KEY=sample-not-real-456
~~~

وده اللي طلع جوه ملف الـ JavaScript في [[dist]]:

~~~text الناتج
console.log($__bthttps://api.example.com$__bt,void 0)
~~~

اللي أوله [[VITE_]] اتكتب **بقيمته** في ملف أي زائر يقدر يفتحه. والتاني بقى [[undefined]] (مكتوبة [[void 0]]). فالقاعدة: [[VITE_]] معناها «عام». المفتاح السري مكانه الـ API (الدرس السادس)، مش الواجهة بأي شكل.

## الخلاصة

- [[src]] و [[public]] بتكتبهم. [[node_modules]] و [[dist]] بيتولدوا، وتقدر تمسحهم في أي وقت.
- [[dist]] هو الموقع. هو اللي بيترفع، ومبيدخلش Git.
- الصورة في [[src/assets]] إلا لو اسمها لازم يفضل ثابت.
- أي متغيّر أوله [[VITE_]] بيتقري من أي زائر.`,
          lines: [
            R`اعمل فولدر [[desk]] بقالب React جاهز. [[--]] بتفصل خيارات npm عن خيارات Vite، و [[--no-interactive]] من غير أسئلة.`,
            R`نزّل المكتبات في [[node_modules]] حسب [[package.json]].`,
            R`اعجن [[src]] و [[node_modules]] وطلّع [[dist]].`,
            R`شغّل [[dist]] نفسه على سيرفر محلي، عشان تشوف اللي هيترفع بالظبط.`
          ],
          practice: [
            { lvl: 'سريع', t: R`**توقّع:** مشروع Vite فيه: [[public/robots.txt]]، و [[public/old-banner.png]] محدش بيستخدمه، و [[src/assets/hero.png]] معموله [[import]]، و [[src/assets/draft.png]] محدش طلبه، و [[src/lost.js]] محدش طلبه، و [[README.md]]. بعد [[npm run build]]، مين موجود في [[dist]]؟ وبأنهي اسم؟`, done: R`توقّعت الستة قبل ما تبني، وقارنت بناتج الـ build.`, sol: R`| الملف | في [[dist]]؟ | ليه |
|---|---|---|
| [[public/robots.txt]] | أيوه، [[dist/robots.txt]] | [[public]] بيتنقل كله |
| [[public/old-banner.png]] | أيوه بنفس الاسم | برضه بيتنقل، حتى لو محدش بيستخدمه. ده عيب [[public]] |
| [[src/assets/hero.png]] | أيوه، [[assets/hero-CLDdwZDr.png]] | معموله [[import]] |
| [[src/assets/draft.png]] | لأ | محدش طلبه |
| [[src/lost.js]] | لأ | محدش طلبه |
| [[README.md]] | لأ | برّه [[src]] و [[public]] |

**الفايدة العملية:** قبل كل رفعة بص على [[public]]. أي ملف فيه بيوصل للناس، بما فيهم [[backup.sql]] اللي حطيته هناك «مؤقتًا».` },
            { lvl: 'تطبيق', t: R`**اثبتها بالأرقام:** في مشروع Vite عندك: اعمل SVG صغير جدًا (دايرة واحدة) في [[src/assets]] واستخدمه في [[App.jsx]]، وابني. فين الملف في [[dist]]؟ وبعدين انقله لـ [[public]] واستخدمه بـ [[/dot.svg]]، وابني تاني. إيه اللي اتغيّر؟`, done: R`لقيت الـ SVG جوه ملف الـ JavaScript في أول مرة، وملف لوحده في التانية، وقلت كل واحدة أحسن إمتى.`, sol: R`~~~html src/assets/dot.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>
~~~

~~~jsx في أول App.jsx
import dot from './assets/dot.svg'
// وجوه الـ component:
// <img src={dot} alt="" width="20" />
~~~

~~~text الناتج (قبل وبعد)
dist/assets/index-D9EV0iB_.js   221.06 kB
dist/assets/index-DtX5uLT3.js   221.20 kB      ← زاد، ومفيش dot.svg في القايمة
~~~

**ليه:** أي ملف أقل من ٤٠٩٦ بايت Vite بيكتبه جوه الكود كـ [[data:]] بدل ملف، عشان يوفّر طلب كامل. من [[public]] هيبقى ملف [[dist/dot.svg]] وطلب لوحده.

**إمتى إيه:** أيقونة صغيرة بتظهر مع الصفحة: [[src/assets]]. أيقونة لازم عنوانها يفضل ثابت لأن موقع تاني بيشاور عليها: [[public]].

الحد ده اسمه [[build.assetsInlineLimit]] في وثايق Vite، وتقدر تغيّره.` },
            { lvl: 'تحدي', t: R`**حقّق:** زميلك كتب في [[.env]] السطر [[VITE_PAYMENT_SECRET=…]] وقال «الملف في [[.gitignore]] فمحدش هيشوفه». اعمل مشروع تجربة بقيمة متخيلة، واثبتله إنه غلطان، واكتبله الحل الصح.`, done: R`لقيت القيمة نصًا جوه ملف في [[dist]]، ورسالة فيها الدليل والبديل.`, sol: R`~~~bash
echo 'VITE_PAYMENT_SECRET=sample-not-real-456' > .env
npm run build
grep -rl "sample-not-real-456" dist
~~~

الأمر الأخير بيطبع اسم ملف JavaScript في [[dist/assets]]: القيمة جواه. ([[grep -rl]]: دوّر في كل الملفات، واطبع أساميها بس.) لازم تستخدم المتغيّر في الكود، لأن Vite بيكتب مكان [[import.meta.env.VITE_…]] القيمة نفسها.

**الرسالة:** «[[.gitignore]] بيمنع الملف من Git، بس الـ build بيقرا القيمة ويكتبها في الـ JavaScript اللي بيتنزّل لكل زائر. أي حد يفتح DevTools يلاقيها. السر مكانه السيرفر: الواجهة تنادي [[/api/pay]]، والـ API هو اللي معاه المفتاح ويكلّم بوابة الدفع. والمفتاح الحالي يتلغي ويتعمل غيره.»

**القاعدة بكلمة:** [[VITE_]] معناها «انشر ده».` },
          ],
          ref: [
            { t: "Vite: Getting Started (index.html and Project Root)", url: "https://vite.dev/guide/" },
            { t: "Vite: Static Asset Handling", url: "https://vite.dev/guide/assets" },
            { t: "Vite: Env Variables and Modes", url: "https://vite.dev/guide/env-and-mode" },
            { t: "Vite: Building for Production", url: "https://vite.dev/guide/build" },
          ],
        },
        {
          cmd: "بنية: React بالنوع ولا بالميزة",
          title: "components و hooks ولا features؟ جرّبنا الاتنين وقسنا",
          desc: R`جوه [[src]] مفيش قانون، و React نفسه بيقول كده. بس فيه طريقتين كل الناس بتختار بينهم: تقسيم **بالنوع** (كل الـ components مع بعض، وكل الـ hooks مع بعض)، وتقسيم **بالميزة** (كل حاجة تخص «الطلبات» مع بعض).

بدل ما ناخد رأي، رتّبنا نفس التطبيق بالطريقتين، وعملنا نفس التعديلين في الاتنين، و Git قال لنا الفرق.`,
          pre: [
            { to: "react/ملفات الـ components", why: R`كل نقل ملف بيغيّر سطور [[import]]` },
            { to: "arch/feature folders", why: R`نفس الفكرة في الـ API على مشروع كبير. اقراه بعد الدرس ده` },
          ],
          example: R`git show --stat HEAD
git show --dirstat=files,0 HEAD
git grep -nE "import .*features/" -- src/features src/components src/lib`,
          try: R`افتح أي مشروع React عندك، وخد آخر commit عمل ميزة، وشغّل عليه [[git show --dirstat=files,0]]. كام فولدر اتلمس؟ لو أكتر من تلاتة لميزة واحدة، المشروع مترتب بالنوع.`,
          sol: R`مثال من مشروع الوحدة، commit «طلب مستعجل» في الترتيبين:

~~~text بالنوع
  66.6% src/components/
  33.3% src/styles/
~~~

~~~text بالميزة
 100.0% src/features/tickets/
~~~

[[--dirstat]] بيقول التغييرات متوزعة على أنهي فولدرات، و [[files]] يعني احسب بعدد الملفات، و [[0]] ورّيني كله حتى النسب الصغيرة.`,
          deep: {
            why: R`الكود اللي بيتغيّر مع بعض المفروض يعيش مع بعض. ده اسمه colocation. الترتيب بالنوع بيجمع ملفات متشابهة في الشكل ومبتتغيّرش مع بعض أبدًا.`,
            how: R`الترتيب مبيغيّرش عدد الملفات ولا السطور: التعديل نفسه كان ٣ ملفات و ٤ سطور في الاتنين. اللي بيتغيّر المسافة بين الملفات، يعني كام مكان بتلف عليه، وكام حاجة لازم تفتكرها لما تمسح. الـ build نفسه مبيفرقش معاه: بيمشي ورا الـ [[import]] أيًا كان المكان، فالترتيب معمول للي بيقرا مش للأداة.`,
            when: R`تطبيق صغير بميزة واحدة: [[components/]] تكفي. أول ما يبقى فيه ميزتين مستقلتين: [[features/]]. و React بيقول بالنص: لو لسه بادئ، متقضيش أكتر من خمس دقايق في الاختيار.`,
            mistakes: R`- كل component في فولدر لوحده فيه [[index.js]] و [[styles.js]] و [[types.js]] وهو ١٠ سطور.
- [[utils.js]] بيكبر لحد ما يبقى فيه كل حاجة ملهاش صاحب.
- ميزة بتعمل [[import]] من جوه ميزة تانية، فميبقاش ينفع تمسح واحدة.
- تنقل المشروع كله في يوم واحد وانت شغال في حاجة تانية.`
          },
          teach: R`## نفس التطبيق، مرتين

~~~tree بالنوع
src/
  components/ | كل الـ components، من أي ميزة
    Tickets.jsx
    Board.jsx
    IntakeForm.jsx
    TicketTag.jsx
    PartsShelf.jsx
    Notice.jsx
  hooks/ | كل الـ hooks
    useTickets.js
  api/ | كل نداءات السيرفر
    tickets.js
    parts.js
  styles/ | كل الـ CSS
    base.css
    tickets.css
    parts.css
  lib/ | أدوات عامة
    http.js
~~~

~~~tree بالميزة
src/
  App.jsx | بيجمّع الميزات في صفحة واحدة | الوحيد اللي مسموحله يعرف كل الميزات
  main.jsx | البداية
  features/ | كل ميزة فولدر فيه كل اللي يخصها
    tickets/ | لوحة الطلبات
      Tickets.jsx | باب الميزة: ده اللي [[App.jsx]] بيطلبه
      Board.jsx
      IntakeForm.jsx
      TicketTag.jsx
      useTickets.js | الـ state بتاع الميزة
      tickets.api.js | نداءات السيرفر بتاعتها
      tickets.css
    parts/ | رف قطع الغيار
      PartsShelf.jsx
      parts.api.js
      parts.css
  components/ | حاجات أكتر من ميزة بتستخدمها
    Notice.jsx | رسالة الخطأ: الطلبات والقطع بيستخدموها
  lib/ | كود من غير واجهة
    http.js | كل نداء للسيرفر بيعدّي من هنا
  styles/ | الشكل العام
    base.css
~~~

## التجربة الأولى: زوّد حاجة

المطلوب: علامة «مستعجل» على الطلب. checkbox في الفورم، وعلامة على الكارت، وسطر CSS.

~~~text git show --stat (بالنوع)
 src/components/IntakeForm.jsx | 3 ++-
 src/components/TicketTag.jsx  | 2 +-
 src/styles/tickets.css        | 1 +
 3 files changed, 4 insertions(+), 2 deletions(-)
~~~

~~~text git show --stat (بالميزة)
 src/features/tickets/IntakeForm.jsx | 3 ++-
 src/features/tickets/TicketTag.jsx  | 2 +-
 src/features/tickets/tickets.css    | 1 +
 3 files changed, 4 insertions(+), 2 deletions(-)
~~~

**نفس العدد بالظبط.** الترتيب مش بيوفّر كتابة. الفرق إن التلاتة في التانية قدامك في نفس الفولدر.

## التجربة التانية: امسح ميزة

الورشة قالت «مش عايزين رف القطع».

| | بالنوع | بالميزة |
|---|---|---|
| اللي بتعمله | تدوّر على كل ملف ليه علاقة، وتمسح واحد من [[components]] وواحد من [[api]] وواحد من [[styles]] | تمسح فولدر [[features/parts]] |
| بعدها | سطرين في [[App.jsx]] | سطرين في [[App.jsx]] |
| لو نسيت ملف | يفضل في المشروع ومحدش يعرف حد بيستخدمه ولا لأ | مش هيحصل: كله في فولدر واحد |

هنا الفرق حقيقي. المشاريع القديمة مليانة ملفات محدش يجرؤ يمسحها، وده بيبدأ من هنا.

## القاعدة اللي بتخلي الترتيب ينفع: اتجاه الـ [[import]]

~~~text
App.jsx  ──►  features/*  ──►  components/ و lib/
~~~

- [[App.jsx]] بيعرف الميزات.
- الميزة بتعرف المشترك.
- المشترك **مبيعرفش** أي ميزة.
- ميزة **مبتعرفش** ميزة تانية.

وتقدر تفحصها بسطر واحد، والمفروض ميطبعش حاجة:

~~~bash
git grep -nE "import .*features/" -- src/features src/components src/lib
~~~

لو ميزتين محتاجين نفس الحاجة، ارفعها لـ [[components]] أو [[lib]]. ولو ميزة محتاجة داتا من التانية، [[App.jsx]] يديهالها كـ prop.

## حاجة بتبدأ جوه الميزة، وبتطلع لما يبقى ليها اتنين

[[Notice.jsx]] كانت المفروض تبقى جوه [[tickets/]] لحد ما [[parts]] احتاجتها. القاعدة: **أول استخدام جوه الميزة، وتاني استخدام يطلع لـ [[components/]].** لو طلّعت كل حاجة من الأول، [[components/]] هيبقى المخزن القديم باسم جديد.

## الخلاصة

- الترتيب مبيقللش الكود. بيقلل المسافة بين الملفات اللي بتتغيّر مع بعض.
- ميزة واحدة: [[components]] تكفي. ميزتين: [[features]].
- الـ [[import]] ماشي في اتجاه واحد: التطبيق، ثم الميزة، ثم المشترك.
- قيس بمسح ميزة، مش بإضافة سطر.`,
          lines: [
            R`آخر commit لمس أنهي ملفات، وكام سطر في كل واحد.`,
            R`نفس الـ commit، بس موزّع على الفولدرات: كام في المية من الملفات في كل فولدر.`,
            R`مين بيعمل [[import]] من ميزة وهو مش [[App.jsx]]؟ لو مطبعش حاجة، الاتجاه سليم.`
          ],
          practice: [
            { lvl: 'سريع', t: R`**يروح فين؟** لكل ملف قول الفولدر في ترتيب الميزات: (١) [[SearchBox.jsx]] بيدوّر في الطلبات. (٢) [[Button.jsx]] كل الصفحات بتستخدمه. (٣) [[formatDate.js]] الطلبات والفواتير بيستخدموه. (٤) [[useInvoiceTotal.js]]. (٥) [[LoginPage.jsx]]. (٦) [[TicketsWithParts.jsx]] بيعرض الطلبات وجنبها قطعها.`, done: R`ستة أماكن، وواحد منهم محتاج نقاش وقلت ليه.`, sol: R`| الملف | المكان | ليه |
|---|---|---|
| [[SearchBox.jsx]] | [[features/tickets/]] | بيعرف شكل الطلب. لما الفواتير تحتاج بحث، ساعتها نشوف |
| [[Button.jsx]] | [[components/]] | أكتر من ميزة، وميعرفش عن أي واحدة |
| [[formatDate.js]] | [[lib/]] | من غير واجهة، وميزتين |
| [[useInvoiceTotal.js]] | [[features/invoices/]] | hook بتاع ميزة واحدة |
| [[LoginPage.jsx]] | [[features/auth/]] | الدخول ميزة زي أي ميزة |
| [[TicketsWithParts.jsx]] | جنب [[App.jsx]] | بيعرف ميزتين، والوحيد المسموحله كده هو اللي بيجمّع. في تطبيق فيه صفحات بيبقى [[pages/]] أو [[routes/]] |

**الغلطة الشائعة:** تحط السادس في [[features/tickets]] ويعمل [[import]] من [[features/parts]]. من اللحظة دي مبقاش ينفع تمسح القطع لوحدها.` },
            { lvl: 'تطبيق', t: R`**قيسها على مشروعك:** اختار ميزة واحدة في مشروع React عندك. اكتب قايمة كل الملفات اللي هتتمسح لو الميزة دي اتلغت، من غير ما تمسح. استخدم [[git grep]] على اسم الميزة. وبعدين احسب: كام ملف؟ في كام فولدر؟ وكام ملف الأمر فوّته وانت عارف إنه بتاعها؟`, done: R`تلات أرقام، والرقم التالت هو المهم.`, sol: R`~~~bash
git grep -il "part" -- src
~~~

[[-i]] من غير فرق بين الحروف الكبيرة والصغيرة، و [[-l]] أسامي الملفات بس.

في مشروع الوحدة، ترتيب «بالنوع»:

~~~text الناتج
src/App.jsx
src/api/parts.js
src/components/PartsShelf.jsx
~~~

تلاتة، والميزة فيها **أربعة**: [[src/styles/parts.css]] مظهرش، لأن الكلام اللي جواه [[.shelf]] ومفيهوش كلمة part. لو مسحت على أساس البحث، الملف ده هيفضل في المشروع للأبد.

في ترتيب «بالميزة» نفس الأمر برضه بيفوّته، بس مش مهم: الملف جوه [[features/parts/]]، والفولدر كله بيتمسح.

~~~text
                              بالنوع     بالميزة
ملفات الميزة                    3          3        (ومعاهم سطرين في App.jsx)
فولدرات                         3          1
ملفات البحث فوّتها، وهتفضل      1          0
~~~

الرقم التالت هو تكلفة الترتيب.` },
            { lvl: 'تحدي', t: R`**راجع:** في الـ review لقيت السطر ده في [[features/parts/PartsShelf.jsx]]:

~~~jsx
import { useTickets } from '../tickets/useTickets.js'
~~~

عايز يكتب جنب كل قطعة «كام طلب مستنيها». اكتب تعليق للـ review: إيه المشكلة، وإيه الحل بالكود.`, done: R`التعليق فيه سبب ملموس (إيه اللي هيحصل)، والحل مفيهوش [[import]] بين ميزتين.`, sol: R`**التعليق:** «السطر ده بيربط الرف بالطلبات من جوه. نتيجتين: (١) [[useTickets]] هيتنده مرتين، مرة هنا ومرة في اللوحة، فطلبين للسيرفر ونسختين من الـ state ممكن يختلفوا. (٢) مبقاش ينفع نمسح ميزة من غير التانية. خلّي اللي فوقهم يعرف الاتنين.»

**الحل:** الـ state يطلع لـ [[App.jsx]]، والرف ياخد اللي محتاجه بس:

~~~jsx App.jsx (الفكرة)
const { tickets, error, add, move } = useTickets()
const waiting = tickets.filter(t => t.step === 'بيتصلّح').length

return (
  <main>
    <Tickets tickets={tickets} error={error} onAdd={add} onMove={move} />
    <PartsShelf waiting={waiting} />
  </main>
)
~~~

الرف بياخد **رقم**، مش الطلبات كلها. فهو لسه ميعرفش إن فيه حاجة اسمها طلبات.

**الغلطة الشائعة:** تنقل [[useTickets]] لـ [[hooks/]] مشترك وتقول اتحلت. الـ [[import]] بقى شكله سليم، والمشكلتين زي ما هم. (الكود هنا فكرة للشكل، والنقل الكامل من غير تغيير سلوك في مشروع «رتّب تطبيق React».)` },
          ],
          ref: [
            { t: "React (legacy docs): File Structure", url: "https://legacy.reactjs.org/docs/faq-structure.html" },
            { t: "React: Importing and Exporting Components", url: "https://react.dev/learn/importing-and-exporting-components" },
            { t: "Git: git-grep", url: "https://git-scm.com/docs/git-grep" },
          ],
        },
        {
          cmd: "بنية: فولدرات الـ API",
          title: "routes و services و db: الطلب بيمشي على مين بالترتيب؟",
          desc: R`لوحة الورشة لحد دلوقتي بتحفظ في متصفح واحد. عشان الاستقبال والفني يشوفوا نفس الطلبات لازم سيرفر. والسيرفر ليه تقسيمة ثابتة هتلاقيها في كل اللغات تقريبًا: واحد يستقبل، وواحد يقرر، وواحد يحفظ.

لو فهمت رحلة طلب واحد من أول ما يدخل لحد ما يخرج، فهمت كل الفولدرات.`,
          pre: [
            { to: "js/اعرض داتا من fetch", why: R`الواجهة بتكلّم الـ API بـ fetch، وهنا بتشوف الناحية التانية` },
          ],
          example: R`curl http://localhost:8787/api/tickets
curl -X POST http://localhost:8787/api/tickets/3/next
git grep -ln "node:sqlite"
git grep -ln "process.env"`,
          try: R`في أي مشروع سيرفر عندك أو على GitHub: دوّر مين بيستورد مكتبة قاعدة البيانات، ومين بيقرا [[process.env]]. لو الرقم أكبر من ملف أو اتنين، اكتب إيه اللي هيحصل لو قاعدة البيانات اتغيّرت.`,
          sol: R`في مشروع الوحدة كل سؤال إجابته ملف واحد:

~~~text الناتج
$ git grep -ln "node:sqlite"
apps/api/src/db/db.js

$ git grep -ln "process.env"
apps/api/src/config.js
~~~

- قاعدة بيانات تانية؟ [[db.js]] هو اللي بيفتحها.
- متغيّر جديد في [[.env]]؟ [[config.js]] هو اللي بيقراه، وبيديله قيمة افتراضية.

لو لقيت [[process.env]] في عشر ملفات: محدش يعرف المشروع محتاج أنهي متغيّرات غير لما يقع.`,
          deep: {
            why: R`HTTP بيتغيّر لسبب (عنوان جديد، شكل رد)، والقواعد لسبب (الورشة زوّدت خطوة)، والتخزين لسبب (قاعدة تانية). لو التلاتة في دالة واحدة، كل تعديل بيخاطر بالاتنين التانيين، ومفيش طريقة تختبر قاعدة من غير ما تشغّل سيرفر.`,
            how: R`كل طبقة بتنادي اللي تحتها بس: [[routes]] بتنادي [[service]]، و [[service]] بتنادي [[db]]. ولما حاجة تغلط، الـ [[service]] بترمي خطأ فيه رقم الحالة، و middleware واحد في الآخر بيحوّله لرد. فمفيش [[try/catch]] في كل route. ولأن الـ [[service]] مبتعرفش [[req]] ولا [[res]]، الاختبار بيناديها كدالة عادية من غير ما يفتح بورت.`,
            when: R`سكربت فيه endpoint واحد: ملف واحد يكفي. من تالت endpoint أو أول قاعدة حقيقية: افصل. وفولدر [[repositories/]] بين الـ service والـ db: لما نفس الاستعلام يتكرر في كذا service.`,
            mistakes: R`- الـ service بتاخد [[req]]. كده متقدرش تناديها من اختبار أو سكربت.
- قاعدة مهمة في الـ route، فلما حاجة تانية تنفّذ نفس العملية القاعدة تتنسي.
- [[app.listen]] في نفس ملف الـ app: الاختبارات بتفتح بورت ومبتخلصش (تحت بالتجربة).
- ملف قاعدة البيانات جوه [[src/]] ومن غير [[.gitignore]].`
          },
          teach: R`## الفولدرات

~~~tree apps/api
api/
  package.json | أوامره ومكتباته لوحده
  data/ | ملف قاعدة البيانات | بيتولد أول تشغيل، ومش في Git
  src/
    server.js | بيفتح القاعدة والبورت | السطر الوحيد اللي «بيشغّل»
    app.js | بيجمّع الـ routes والـ middleware ويرجّع التطبيق | من غير بورت، عشان الاختبار يبني واحد لنفسه
    config.js | بيقرا [[.env]] | الوحيد اللي بيلمس [[process.env]]
    db/ | كل اللي يعرف SQL الجداول
      db.js | بيفتح القاعدة
      schema.sql | شكل الجداول
      seed.sql | داتا أول مرة
    middleware/ | كود كل الطلبات بتعدّي عليه
      errors.js | بيحوّل أي خطأ لرد
    modules/ | كل ميزة في فولدر، زي [[features]] في الواجهة
      tickets/
        tickets.routes.js | HTTP بس: يقرا الطلب، وينادي، ويرد
        tickets.service.js | القواعد: ميعرفش حاجة عن الطلب والرد
        tickets.test.js | اختبارها جنبها
      parts/
        parts.routes.js
        parts.service.js
~~~

## رحلة طلب واحد: «انقل الجهاز رقم ٣»

~~~text
POST /api/tickets/3/next
   │
   ▼
app.js               «أي حاجة تبدأ بـ /api/tickets تروح لفولدر tickets»
   ▼
tickets.routes.js    «الرقم من العنوان = 3»          ← يعرف HTTP، وميعرفش القواعد
   ▼
tickets.service.js   «هو فين دلوقتي؟ ينفع يتنقل؟»    ← يعرف القواعد، وميعرفش HTTP
   ▼
db                   «UPDATE tickets SET step …»
   ▼
الرد: 200 ومعاه الطلب بعد التعديل
~~~

الـ route تلات سطور، كل سطر عنوان:

~~~js tickets.routes.js
// HTTP only: read the request, call the service, send the answer
import { Router } from 'express'
import { ticketsService } from './tickets.service.js'

export function ticketsRoutes(db) {
  const service = ticketsService(db)
  const router = Router()
  router.get('/', (req, res) => res.json(service.list()))
  router.post('/', (req, res) => res.status(201).json(service.add(req.body ?? {})))
  router.post('/:id/next', (req, res) => res.json(service.move(Number(req.params.id))))
  return router
}
~~~

والـ service فيها الكلام المهم كله. دوّر فيها على [[req]] أو [[res]]: مش هتلاقي.

~~~js tickets.service.js
// the rules: knows nothing about requests and answers
import { STEPS, nextStep, problemWith } from '@fix-desk/shared'
import { HttpError } from '../../middleware/errors.js'

export function ticketsService(db) {
  const find = id => db.prepare('SELECT * FROM tickets WHERE id = ?').get(id)
  return {
    list: () => db.prepare('SELECT * FROM tickets ORDER BY id').all(),
    add(input) {
      const problem = problemWith(input)
      if (problem) throw new HttpError(400, problem)
      const { lastInsertRowid } = db
        .prepare('INSERT INTO tickets (customer, device, problem, step) VALUES (?, ?, ?, ?)')
        .run(input.customer.trim(), input.device.trim(), input.problem.trim(), STEPS[0])
      return find(lastInsertRowid)
    },
    move(id) {
      const ticket = find(id)
      if (!ticket) throw new HttpError(404, 'مفيش طلب بالرقم ده')
      const step = nextStep(ticket.step)
      if (!step) throw new HttpError(409, 'الجهاز اتسلّم خلاص')
      db.prepare('UPDATE tickets SET step = ? WHERE id = ?').run(step, id)
      return find(id)
    },
  }
}
~~~

والناتج لما نقلنا جهاز لآخر خطوة، وبعدين حاولنا تاني:

~~~text curl -i (مختصر)
HTTP/1.1 200 OK
{"id":3,"customer":"ليلى","device":"سماعة","problem":"ناحية واحدة شغالة","step":"اتسلّم"}

HTTP/1.1 409 Conflict
{"error":"الجهاز اتسلّم خلاص"}
~~~

مين كتب 409؟ الـ service قالت [[throw new HttpError(409, …)]]، و [[errors.js]] حوّلها لرد. الـ route معملش حاجة:

~~~js middleware/errors.js
// one place turns every error into an answer
export class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

export function onError(error, req, res, next) {
  const status = error.status ?? 500
  if (status === 500) console.error(error)
  res.status(status).json({ error: status === 500 ? 'حصلت مشكلة عندنا' : error.message })
}
~~~

لاحظ آخر سطر: خطأ إحنا قاصدينه بيوصل بنصه. وخطأ مش متوقع (500) بيتطبع عندنا بالتفصيل، والزائر بيشوف جملة عامة. تفاصيل القاعدة متطلعش برّه.

## ليه [[app.js]] و [[server.js]] ملفين؟

جرّبنا اختبار بيستورد [[server.js]]:

~~~text node --test bad.test.js (وقفناه بعد ٨ ثواني)
fix-desk on http://localhost:8799
✔ opens the real port (617.1422ms)
✖ bad.test.js (7813.7793ms)
  'test failed'
~~~

الاختبار نفسه نجح، والملف **مبيخلصش**: السيرفر لسه مفتوح، و Node مستني. لما [[app.js]] بترجّع التطبيق من غير بورت، الاختبار بيفتح بورت عشوائي ([[listen(0)]]) ويقفله:

~~~js tickets.test.js
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createApp } from '../../app.js'
import { openDb } from '../../db/db.js'
import { ticketsService } from './tickets.service.js'

test('service: a full ticket is saved as new', () => {
  const service = ticketsService(openDb(':memory:'))
  const ticket = service.add({ customer: 'كريم', device: 'مروحة', problem: 'بتزيّق' })
  assert.equal(ticket.step, 'جديد')
  assert.equal(service.list().length, 4)
})

test('service: a delivered device does not move again', () => {
  const service = ticketsService(openDb(':memory:'))
  assert.equal(service.move(3).step, 'اتسلّم')
  assert.throws(() => service.move(3), { status: 409 })
})

test('api: a ticket without a customer answers 400', async t => {
  const server = createApp(openDb(':memory:')).listen(0)
  t.after(() => server.close())
  const answer = await fetch($__bthttp://localhost:$__{server.address().port}/api/tickets$__bt, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ device: 'مروحة', problem: 'بتزيّق' }),
  })
  assert.equal(answer.status, 400)
  assert.deepEqual(await answer.json(), { error: 'اكتب اسم الزبون' })
})
~~~

أول اختبارين مش محتاجين سيرفر أصلًا: بينادوا الـ service على قاعدة في الذاكرة ([[:memory:]])، وبياخدوا كام مللي ثانية.

## حاجة لقيناها وإحنا بنجرّب: «شغّال» وهو مش شغّال

أول نسخة من [[server.js]] كانت كده:

~~~js قبل
app.listen(config.port, () => console.log('fix-desk on …'))
~~~

شغّلناه والبورت مشغول ببرنامج تاني، فطبع «fix-desk on http://localhost:8799» عادي، وهو مش شغّال! في Express 5 لو البورت مفتحش، الخطأ بيتبعت **للدالة دي نفسها** كأول قيمة. فلو مش بتاخده، بتطبع إنه تمام. الصح:

~~~js server.js
// starts the program: opens the database, then the port
import { createApp } from './app.js'
import { config } from './config.js'
import { openDb } from './db/db.js'

const app = createApp(openDb(config.dbFile))
app.listen(config.port, error => {
  if (error) throw error
  console.log($__btfix-desk on http://localhost:$__{config.port}$__bt)
})
~~~

~~~text الناتج والبورت مشغول
Error: listen EADDRINUSE: address already in use :::8799
~~~

ودرس عام: **سطر «اشتغلت» في اللوج مش دليل.** الدليل إنك تبعت طلب ويرد.

## الخلاصة

- [[routes]] للـ HTTP، و [[service]] للقواعد، و [[db]] للتخزين، وكل واحد بينادي اللي تحته بس.
- الأخطاء بتترمي من الـ service، ومكان واحد بيحوّلها لردود.
- [[app.js]] بيبني، و [[server.js]] بيشغّل.
- [[process.env]] في ملف واحد، وفتح القاعدة في ملف واحد.`,
          lines: [
            R`هات كل الطلبات. ده اللي الواجهة بتعمله أول ما تفتح.`,
            R`انقل الطلب رقم ٣ للخطوة اللي بعدها. [[-X POST]] عشان ده تعديل مش قراية.`,
            R`مين بيستورد مكتبة القاعدة؟ المفروض ملف واحد.`,
            R`مين بيقرا متغيّرات البيئة؟ المفروض ملف واحد.`
          ],
          practice: [
            { lvl: 'سريع', t: R`**أنهي ملف؟** (١) العنوان يبقى [[/api/repairs]] بدل [[/api/tickets]]. (٢) ممنوع زبون يبقى عنده أكتر من ٥ أجهزة. (٣) رسالة الخطأ العامة تتغيّر. (٤) عمود «تليفون» جديد في الجدول. (٥) البورت الافتراضي يبقى 9000. (٦) كل الردود يبقى فيها header معيّن.`, done: R`ست إجابات، وواحدة منهم أكتر من ملف وقلت ليه.`, sol: R`| الطلب | الملف |
|---|---|
| (١) العنوان | [[app.js]]: سطر [[app.use('/api/tickets', …)]]. والـ route نفسه ميعرفش اسمه، فمبيتغيّرش |
| (٢) حد الأجهزة | [[tickets.service.js]]: قاعدة |
| (٣) الرسالة العامة | [[middleware/errors.js]] |
| (٤) عمود جديد | [[db/schema.sql]] وجملة [[INSERT]] في الـ service، والتحقق لو الحقل إجباري. حقل جديد بيعدّي على كل الطبقات، وده طبيعي |
| (٥) البورت | [[config.js]] |
| (٦) header لكل الردود | middleware جديد في [[middleware/]]، وسطر في [[app.js]] |

**فخ في (٤):** [[CREATE TABLE IF NOT EXISTS]] مبيعدّلش جدول موجود. على جهازك امسح ملف [[data/]]، وفي الإنتاج لازم migration (كورس قواعد البيانات).` },
            { lvl: 'تطبيق', t: R`**زوّد endpoint:** [[GET /api/tickets/:id]] يرجّع طلب واحد، ولو مش موجود 404 برسالة. كل كود في الطبقة بتاعته. جرّبه برقم موجود، ورقم مش موجود، وبكلمة [[abc]] بدل الرقم.`, done: R`تلات ردود بالحالات الصح، والـ route سطر واحد، ومفيش [[try]].`, sol: R`~~~js tickets.routes.js (السطر الجديد)
router.get('/:id', (req, res) => res.json(service.one(Number(req.params.id))))
~~~

~~~js tickets.service.js (جوه الـ object اللي بيرجع)
one(id) {
  const ticket = find(id)
  if (!ticket) throw new HttpError(404, 'مفيش طلب بالرقم ده')
  return ticket
},
~~~

~~~text الناتج
/api/tickets/2     200  {"id":2,"customer":"سامح","device":"مكنة قهوة","problem":"مبتسخنش","step":"جديد"}
/api/tickets/99    404  {"error":"مفيش طلب بالرقم ده"}
/api/tickets/abc   404  {"error":"مفيش طلب بالرقم ده"}
/api/nothing       404  صفحة HTML فيها: Cannot GET /api/nothing
~~~

- [[Number('abc')]] بيطلّع [[NaN]]، والقاعدة مش هتلاقي صف بيه، فالرد 404 لوحده.
- آخر سطر مختلف: العنوان نفسه مش معروف، فـ Express رد بصفحته. لو عايز JSON هنا كمان، زوّد في آخر [[app.js]] قبل [[onError]] middleware بيرد 404.

**الغلطة الشائعة:** [[if (!ticket) return res.status(404)…]] جوه الـ route. شغالة، بس القاعدة «الطلب لازم يكون موجود» بقت مكتوبة في HTTP، وأي حد ينادي الـ service من مكان تاني هياخد [[undefined]].` },
            { lvl: 'تحدي', t: R`**شخّص:** زميلك بيقول «الاختبارات بتقف عندي ومبتخلصش، ولازم أدوس Ctrl+C». الكود عنده ملف واحد [[index.js]]: بيعمل الـ app، وبيفتح القاعدة، وفي آخره [[app.listen(8787)]]. والاختبار بيعمل [[import]] للملف. إيه السبب، وإيه الدليل، وإيه أقل تعديل؟`, done: R`سبب واحد بدليل، وتعديل ميلمسش الـ routes.`, sol: R`**السبب:** [[import]] للملف بيشغّله كله، فـ [[listen]] بيفتح بورت والاختبار بيخلص والبورت لسه مفتوح. Node مبيقفلش طول ما فيه سيرفر شغال.

**الدليل:** في الناتج، الاختبار نفسه [[✔]]، وبعده وقفة. لو كان الكود معلّق، الاختبار مكانش هياخد علامة صح.

**أقل تعديل:** سطر [[listen]] يخرج في ملف لوحده.

~~~js app.js
export function createApp(db) {
  const app = express()
  // … نفس الكود
  return app
}
~~~

~~~js server.js
import { createApp } from './app.js'
import { openDb } from './db.js'

createApp(openDb('data/app.db')).listen(8787, error => {
  if (error) throw error
})
~~~

والاختبار يستورد [[app.js]]، ويفتح [[listen(0)]] (أي بورت فاضي)، ويقفله في [[t.after]].

**حل وحش هتلاقيه على النت:** [[--test-force-exit]]. بيقفل بالعافية، وبيخبّي أي حاجة تانية نسيت تقفلها.` },
          ],
          ref: [
            { t: "Express: Routing", url: "https://expressjs.com/en/guide/routing/" },
            { t: "Express: Error handling", url: "https://expressjs.com/en/guide/error-handling/" },
            { t: "Node.js: Test runner", url: "https://nodejs.org/api/test.html" },
            { t: "Node.js: SQLite", url: "https://nodejs.org/api/sqlite.html" },
          ],
        },
        {
          cmd: "بنية: واجهة و API في repo واحد",
          title: "apps و packages: المشروع لما يبقى فيه برنامجين",
          desc: R`بقى عندنا برنامجين: واجهة بـ Vite، و API بـ Express. والاتنين محتاجين نفس الحاجة: خطوات التصليح، ورسايل التحقق. لو كل واحد كتبها عنده هيختلفوا في يوم.

الحل: repo واحد فيه [[apps/]] للبرامج اللي بتتشغّل، و [[packages/]] للكود اللي بيتشارك.`,
          pre: [
            { to: "arch/monorepo", why: R`نفس الفكرة بـ pnpm على مشروع أكبر، وبعد الدرس ده هتقراه بسهولة` },
          ],
          example: R`npm install
npm run dev:api
npm run dev:web
npm test
npm ls @fix-desk/shared`,
          try: R`نزّل ملفات المشروع الكبير في آخر الوحدة وشغّله. وبعدين زوّد خطوة «مستني قطعة» بين «بيتصلّح» و «جاهز». توقّع الأول: هتعدّل كام ملف؟`,
          sol: R`ملف واحد وسطر واحد:

~~~js packages/shared/src/ticket.js
export const STEPS = ['جديد', 'بيتصلّح', 'مستني قطعة', 'جاهز', 'اتسلّم']
~~~

~~~text الناتج
 packages/shared/src/ticket.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)

الأعمدة في الصفحة:  جديد ، بيتصلّح ، مستني قطعة ، جاهز ، اتسلّم
POST /api/tickets/1/next  →  "step":"مستني قطعة"
الاختبارات الخمسة: نجحوا
~~~

الصفحة رسمت عمود جديد، والـ API بقى بينقل الجهاز عليه، من غير ما نفتح ولا ملف فيهم.`,
          deep: {
            why: R`الواجهة بتتحقق عشان المستخدم ياخد رد سريع، والـ API بيتحقق عشان محدش يضمن إن الطلب جه من الواجهة. يعني نفس القاعدة لازم تشتغل في المكانين. يا تتكتب مرتين وتختلف، يا تتكتب مرة ويستوردها الاتنين.`,
            how: R`[[workspaces]] في [[package.json]] بتقول لـ npm إن كل فولدر في [[packages/]] و [[apps/]] مشروع صغير باسمه. وقت [[npm install]] بيعمل في [[node_modules/@fix-desk/]] لينك لكل واحد فيهم. فلما تكتب [[import … from '@fix-desk/shared']] بيوصل للفولدر عندك، مش لمكتبة على النت. يعني تعديل في [[packages/shared]] بيوصل للبرنامجين في ساعتها، من غير نشر ولا تسطيب تاني.`,
            when: R`برنامجين بينهم كود أو شكل داتا مشترك، ونفس الفريق: repo واحد. فريقين كل واحد بيرفع لوحده وبينهم API ثابت: اتنين. واجهة بس: ولا [[apps]] ولا [[packages]]، [[src]] تكفي.`,
            mistakes: R`- الواجهة تعمل [[import]] من جوه [[apps/api/src]]. اللي بيتشارك مكانه [[packages/]].
- تعمل [[npm install]] جوه [[apps/web]] فيطلعلك lock تاني. من الروت، وبـ [[-w]].
- تحط في [[shared]] كود بيستخدم [[document]] أو [[node:fs]]. لازم يشتغل في الناحيتين.
- تبدأ بيه من أول يوم لموقع من تلات صفحات.`
          },
          teach: R`## الشجرة كلها

~~~tree
fix-desk/
  package.json | بيعرّف الـ workspaces، والأوامر اللي بتتكتب من هنا | أمر واحد من الروت، ومحدش يحفظ يدخل فين
  package-lock.json | واحد للمشروع كله
  .env.example | إعدادات الـ API
  apps/ | برامج بتتشغّل، كل واحد ليه بداية وليه مكان بيترفع عليه
    web/ | الواجهة: React و Vite | بتطلع ملفات ثابتة في [[dist]]
      vite.config.js | فيه الـ proxy
      src/ | نفس ترتيب الدرس الرابع
    api/ | السيرفر: Express و SQLite | بيفضل شغال
      src/ | نفس ترتيب الدرس الخامس
  packages/ | كود بيتستورد، ومبيتشغّلش لوحده
    shared/ | القواعد المشتركة
      src/ticket.js | خطوات التصليح والتحقق | من غير متصفح ومن غير Node، فبيشتغل في الاتنين
  docs/ | كلام للناس
    decisions.md | القرار، وليه، وإمتى نراجعه
  .github/workflows/ci.yml | بيختبر ويبني مع كل push
~~~

والـ [[package.json]] اللي في الروت:

~~~json package.json
{
  "name": "fix-desk",
  "private": true,
  "type": "module",
  "engines": { "node": ">=24" },
  "workspaces": ["packages/*", "apps/*"],
  "scripts": {
    "dev:api": "npm run dev -w @fix-desk/api",
    "dev:web": "npm run dev -w @fix-desk/web",
    "test": "npm test --workspaces --if-present",
    "build": "npm run build -w @fix-desk/web",
    "start": "npm start -w @fix-desk/api"
  }
}
~~~

- [[workspaces]]: أي فولدر جوه الاتنين دول مشروع.
- [[-w @fix-desk/api]]: شغّل الأمر ده في المشروع اللي اسمه كده.
- [[--workspaces --if-present]]: في كلهم، واللي معندوش الأمر عدّيه.

و npm بيأكد إن الاتنين واخدين نفس النسخة:

~~~text npm ls @fix-desk/shared
fix-desk@ D:\projects\fix-desk
├─┬ @fix-desk/api@ -> .\apps\api
│ └── @fix-desk/shared@ deduped -> .\packages\shared
├── @fix-desk/shared@ -> .\packages\shared
└─┬ @fix-desk/web@ -> .\apps\web
  └── @fix-desk/shared@ deduped -> .\packages\shared
~~~

علامة [[->]] يعني لينك لفولدر عندك، و [[deduped]] يعني نفس النسخة اللي فوق، مش واحدة تانية.

## الواجهة بتكلّم الـ API إزاي؟

وانت بتطوّر، برنامجين على بورتين: الواجهة 5173 والـ API 8787. الواجهة بتطلب [[/api/tickets]] من عنوانها هي، و Vite بيمرّر الطلب:

~~~js apps/web/vite.config.js
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  // the page asks /api on its own address, and Vite passes it to the API
  server: { proxy: { '/api': 'http://localhost:8787' } },
})
~~~

فالكود في الواجهة مفيهوش [[http://localhost:8787]] في أي حتة، ومفيش مشاكل CORS. ولما المشروع يترفع، [[app.js]] بيخدم [[apps/web/dist]] من نفس البورت:

~~~text
وانت بتطوّر:    المتصفح ─► Vite :5173 ─► (/api) ─► Express :8787
بعد الرفع:      المتصفح ─► Express :8787 ─► (/api) الـ API ، وغيرها: ملفات dist
~~~

نفس الكود في الحالتين. جرّبنا الاتنين، والصفحة واحدة.

## الاختبار هو اللي بيمسك الغلط المشترك

الكود المشترك بيكسر الناحيتين مع بعض كمان. غيّرنا اسم الحقل [[problem]] لـ [[issue]] في [[shared]] ونسينا الباقي. أول مرة **كل الاختبارات نجحت**، مع إن الفورم بقى بيرفض أي طلب! مكانش فيه اختبار بيزوّد طلب سليم. زوّدناه، وبعدها:

~~~text npm test
✖ service: a full ticket is saved as new (5.3232ms)
  Error: اكتب العطل
~~~

اختبار «الغلط بيترفض» مش كفاية. لازم جنبه «الصح بيعدّي».

## الخلاصة

- [[apps]] بتتشغّل، و [[packages]] بتتستورد.
- القاعدة اللي الناحيتين محتاجينها مكانها [[packages/shared]].
- كل الأوامر من الروت بـ [[-w]]، و lock واحد.
- مش محتاجه غير لما يبقى عندك برنامجين بينهم كود.`,
          lines: [
            R`مرة واحدة من الروت: بينزّل مكتبات الكل، وبيربط الـ workspaces ببعض.`,
            R`الترمنال الأول: الـ API، وبيقوم تاني لوحده مع كل حفظ.`,
            R`الترمنال التاني: الواجهة على 5173.`,
            R`اختبارات كل الـ workspaces ورا بعض.`,
            R`مين بيستخدم [[shared]]، وهل كلهم واخدين نفس النسخة؟`
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا الخطأ:** كتبت [[npm run dev:api]] وطلع: [[npm error Missing script: "dev:api"]]، وقبلها [[npm error workspace @fix-desk/web]]. السكربت موجود في [[package.json]] قدامك. إيه اللي حصل؟`, done: R`قلت السبب من السطر التاني لوحده، وليه.`, sol: R`~~~text الخطأ كامل
npm error Lifecycle script $__btdev:api$__bt failed with error:
npm error workspace @fix-desk/web
npm error location D:\projects\fix-desk\apps\web
npm error Missing script: "dev:api"
~~~

انت واقف جوه [[apps/web]]. [[npm run]] بيقرا [[package.json]] بتاع أقرب مشروع ليك، والأمر ده في بتاع الروت.

الحل: [[cd ../..]] وشغّله من هناك. أو من أي مكان: [[npm run dev:api --prefix ../..]].

**العادة:** في الـ monorepo الترمنال بيفضل في الروت، و [[-w]] هي اللي بتختار.` },
            { lvl: 'تطبيق', t: R`**زوّد قاعدة مشتركة:** العطل لازم يبقى ٥ حروف على الأقل، والرسالة «اكتب العطل بالتفصيل». الواجهة والـ API الاتنين يرفضوا. اكتب الاختبار الأول، وشوفه بيقع، وبعدين القاعدة.`, done: R`ملف واحد اتغيّر غير الاختبار. والفورم بيرفض من غير ما يبعت طلب، و [[curl]] بياخد 400 بنفس الجملة.`, sol: R`~~~js packages/shared/src/ticket.test.js (الاختبار الجديد)
test('a problem of two letters is refused, five are fine', () => {
  const ticket = { customer: 'منى', device: 'لابتوب' }
  assert.equal(problemWith({ ...ticket, problem: 'لا' }), 'اكتب العطل بالتفصيل')
  assert.equal(problemWith({ ...ticket, problem: 'بيفصل' }), '')
})
~~~

~~~js packages/shared/src/ticket.js (سطر قبل return '')
if (problem.trim().length < 5) return 'اكتب العطل بالتفصيل'
~~~

~~~text الناتج
npm test قبل القاعدة:   ✖ a problem of two letters is refused, five are fine
npm test بعدها:         ✔ الستة

POST /api/tickets  {"problem":"لا", …}   →  400  {"error":"اكتب العطل بالتفصيل"}
~~~

**ليه الاختبار فيه حالتين:** لو كتبت الأولى بس، [[return 'اكتب العطل بالتفصيل']] من غير [[if]] هتعدّي.

**الغلطة الشائعة:** تكتب القاعدة في [[IntakeForm.jsx]]. الفورم هيرفض، و [[curl]] هيعدّي، والطلب الناقص هيدخل القاعدة.` },
            { lvl: 'تحدي', t: R`**قرّر:** تلات فرق سألوك «repo واحد ولا أكتر؟». (أ) اتنين، واحد بيعمل موبايل React Native والتاني API، ونفس شكل الداتا. (ب) شركة فيها فريق API بيخدم عشر عملاء برّه، وفريق موقع بيرفع كل يوم. (ج) واحد عامل بورتفوليو من خمس صفحات. جاوب كل واحد في تلات سطور: الرأي، والسبب، وإيه اللي يغيّر رأيك.`, done: R`تلات قرارات مختلفة، وكل واحد معاه شرط لو اتغيّر القرار يتغيّر.`, sol: R`**(أ) واحد.** نفس الداتا ونفس الناس: تغيير حقل يبقى commit واحد في الناحيتين. [[apps/mobile]] و [[apps/api]] و [[packages/shared]]. يتغيّر الرأي لو الـ API بقى ليه عملاء تانيين.

**(ب) اتنين.** العقد بينهم الـ API نفسه بإصدارات ووثايق، والعملاء مش هيشوفوا الـ repo أصلًا. وكل فريق بيرفع في وقته. يتغيّر الرأي لو كل تعديل بقى محتاج PR في الاتنين في نفس اليوم.

**(ج) واحد، ومن غير [[apps]] ولا [[packages]].** برنامج واحد: [[src]] و [[public]]. يتغيّر الرأي يوم ما يبقى فيه برنامج تاني فعلًا.

**اللي بيجمّع التلاتة:** السؤال مش «المشروع كبير قد إيه؟». السؤال «إيه اللي بيتغيّر مع بعض؟».` },
          ],
          ref: [
            { t: "npm: Workspaces", url: "https://docs.npmjs.com/cli/v11/using-npm/workspaces/" },
            { t: "Vite: server.proxy", url: "https://vite.dev/config/server-options" },
          ],
        },
        {
          cmd: "بنية: من فولدر فاضي",
          title: "مشروع كامل من الصفر: بتعمل إيه الأول؟",
          desc: R`الشجرة الكاملة بتخوّف لو فاكر إنها بتتعمل مرة واحدة. هي بتكبر. في الدرس ده بنبني [[fix-desk]] من فولدر فاضي في ٧ خطوات، وبعد كل خطوة المشروع شغال ومتحفظ في commit.

القاعدة اللي بترتّب الخطوات: **ابدأ باللي غيره بيعتمد عليه، وبعد كل خطوة لازم يكون فيه حاجة تتجرّب.**`,
          example: R`mkdir fix-desk && cd fix-desk && git init -b main
git status --short
git add . && git commit -m "chore: empty project with README and .gitignore"
npm test && git add . && git commit -m "feat(shared): repair steps and ticket check"
git log --oneline --reverse`,
          try: R`ابدأ مشروعك الجاي بأول تلات خطوات بس: (١) [[.gitignore]] و README من تلات سطور و commit. (٢) أصغر حاجة تشتغل وتتجرّب، و commit. (٣) الحاجة اللي بعدها. وبعد كل commit اسأل: لو وقفت هنا، المشروع شغال؟`,
          sol: R`لو رديت «لأ» بعد أي commit، الخطوة كانت أكبر من اللازم أو ترتيبها غلط.

أشهر حالة: تبدأ بشاشات كتير كلها ببيانات متكتبة بالإيد، وتسيب «هوصّلها بعدين». بعد أسبوع عندك عشر شاشات ومفيش حاجة بتحفظ. البديل: ميزة واحدة من الأول للآخر (قاعدة، و API، وشاشة)، وبعدها التانية.

~~~text git log --oneline --reverse (مشروع الدرس)
chore: empty project with README and .gitignore
feat(shared): repair steps and ticket check
feat(api): tickets, with SQLite and tests
feat(web): the tickets board
feat(parts): the shelf of spare parts
ci: install, test and build on every push
docs: why SQLite, why a shared package
~~~`,
          deep: {
            why: R`لو كل commit شغال، أي حاجة تتكسر تعرف اتكسرت في أنهي خطوة، وترجع خطوة واحدة. ولو حد سألك «وصلت لفين؟»، عندك حاجة تتفتح.`,
            how: R`الترتيب ماشي عكس اتجاه الاعتماد: القواعد المشتركة مبتعتمدش على حاجة، فالأول. الـ API بيعتمد عليها. الواجهة بتعتمد على الاتنين. وكل واحدة بتتجرّب من غير اللي بعدها: القواعد باختبار، والـ API بـ [[curl]]، والواجهة في المتصفح. فلو حاجة وقعت، السبب في آخر خطوة، مش في المشروع كله.`,
            when: R`الترتيب ده لما انت عارف القواعد. لو لسه بتستكشف الشكل مع صاحب الشغل، اعمل شاشة ببيانات وهمية الأول واتفقوا عليها، وبعدين ارجع للترتيب ده.`,
            mistakes: R`- [[npm install]] قبل [[.gitignore]]، وبعده [[git add .]].
- commit واحد في الآخر اسمه «project done».
- تعمل كل الفولدرات فاضية في أول خطوة. Git أصلًا مبيحفظش فولدر فاضي.
- تأجل الـ CI لحد ما المشروع يكبر، فأول تشغيلة تطلع عشرين خطأ.`
          },
          teach: R`## الخطوات السبعة

| # | الخطوة | الفولدرات اللي اتولدت | بتتجرّب إزاي |
|---|---|---|---|
| ١ | المشروع الفاضي | ولا واحد: ٣ ملفات في الروت | [[git status]] نضيف |
| ٢ | القواعد المشتركة | [[packages/shared]] | اختبارين |
| ٣ | API الطلبات | [[apps/api]] | ٣ اختبارات و [[curl]] |
| ٤ | لوحة الطلبات | [[apps/web]] | الصفحة والـ build |
| ٥ | قطع الغيار | [[modules/parts]] و [[features/parts]] | الرف بيظهر |
| ٦ | CI | [[.github/workflows]] | علامة خضرا على GitHub |
| ٧ | القرارات | [[docs]] | بتتقري |

لاحظ العمود التالت: **مفيش فولدر اتعمل قبل ما يبقى فيه حاجة تتحط فيه.**

## ١. قبل أي كود

~~~bash
mkdir fix-desk
cd fix-desk
git init -b main
~~~

وبعدها تلات ملفات بالترتيب ده: [[.gitignore]]، و [[.editorconfig]]، و [[README.md]]. وقبل أول commit بص:

~~~text git status --short
?? .editorconfig
?? .gitignore
?? README.md
~~~

لو شفت [[node_modules/]] هنا، وقّف وصلّح [[.gitignore]].

## ٢. القواعد الأول

[[package.json]] اللي في الروت، وبعده [[packages/shared]]: دالتين ([[nextStep]] و [[problemWith]]) واختبارهم. لسه مفيش سيرفر ولا شاشة، ومع كده فيه حاجة شغالة:

~~~text npm test
✔ the steps go in order and stop at the end (1.3748ms)
✔ a ticket without a device is refused (0.3063ms)
~~~

**ليه مبدأناش بالشاشة؟** لأن «إيه الخطوات؟ وإيه اللي إجباري؟» أسئلة لصاحب الورشة، وأرخص مكان تغيّر فيه الإجابة هو ١٤ سطر.

## ٣. الـ API

[[config.js]]، وبعده [[db/]]، وبعده [[tickets.service.js]] واختبارها، وبعده [[tickets.routes.js]]، وفي الآخر [[app.js]] و [[server.js]]. من جوه لبرّه: القاعدة، ثم القواعد، ثم HTTP.

~~~text npm test
✔ service: a full ticket is saved as new (6.0022ms)
✔ service: a delivered device does not move again (6.1285ms)
✔ api: a ticket without a customer answers 400 (148.3714ms)
~~~

## ٤. الواجهة

القالب من [[npm create vite]]، وبتشيل منه اللي مش محتاجه (الصور التجريبية و [[App.css]])، وبتزوّد سطر الـ proxy. وبعدين الميزة: [[tickets.api.js]] ثم [[useTickets.js]] ثم الـ components.

## ٥. ميزة تانية، ودي لحظة الاختبار

هنا بتعرف لو البنية صح. «رف قطع الغيار» من القاعدة للشاشة:

~~~text git show --stat
 apps/api/src/app.js                         |  2 ++
 apps/api/src/db/schema.sql                  |  6 ++++++
 apps/api/src/db/seed.sql                    |  5 +++++
 apps/api/src/modules/parts/parts.routes.js  |  9 +++++++++
 apps/api/src/modules/parts/parts.service.js |  5 +++++
 apps/web/src/App.jsx                        |  2 ++
 apps/web/src/features/parts/PartsShelf.jsx  | 28 ++++++++++++++++++++++++++++
 apps/web/src/features/parts/parts.api.js    |  3 +++
 apps/web/src/features/parts/parts.css       |  5 +++++
 9 files changed, 65 insertions(+)
~~~

كله [[+]]، ومفيش ولا سطر اتمسح أو اتغيّر في «الطلبات». الميزة الجديدة اتزوّدت جنب القديمة، ولمست الموجود في أربع ملفات بس: اللي بيجمّعوا، والجداول. **لو كل ميزة جديدة بتجبرك تعدّل في القديمة، البنية محتاجة نظرة.**

## ٦. الـ CI بدري

~~~text .github/workflows/ci.yml
name: ci
on: [push, pull_request]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
~~~

نفس الأوامر اللي بتشغّلها بإيدك، على جهاز نضيف. جرّبناها في حاوية Linux من نسخة مفيهاش [[node_modules]]، والتلاتة عدّوا. ده بيمسك «شغالة عندي»: ملف نسيت تعمله commit، أو حرف كبير في اسم.

## ٧. القرارات

~~~text docs/decisions.md
# قرارات المشروع

## ١. SQLite مش Postgres
ورشة واحدة وجهاز واحد. ملف واحد يكفي، ونسخته الاحتياطية نسخ ملف. لو بقى فيه فرعين، نراجع القرار.

## ٢. القواعد في $__btpackages/shared$__bt
الخطوات والتحقق كانوا مكتوبين مرتين، واختلفوا. دلوقتي مكان واحد والاتنين بيستوردوا منه.
~~~

الكود بيقول **إيه**. الملف ده بيقول **ليه**، وإمتى نغيّر رأينا. تلات سطور لكل قرار تكفي.

## الخلاصة

- [[.gitignore]] و README، ثم القواعد، ثم الـ API، ثم الشاشة، ثم ميزة تانية، ثم CI.
- الفولدر بيتولد مع أول ملف محتاجه.
- كل commit شغال ومتجرّب.
- الميزة التانية هي امتحان البنية.`,
          lines: [
            R`فولدر، وادخل، و repo اسم الـ branch الأول فيه [[main]].`,
            R`بص قبل ما تضيف: كل سطر [[??]] ملف هيدخل. هنا بتمسك [[node_modules]] قبل ما يدخل.`,
            R`أول commit: تلات ملفات، ومفيش كود.`,
            R`الاختبارات الأول، ولو عدّت احفظ. [[&&]] يعني كمّل بس لو اللي قبلها نجح.`,
            R`الحكاية بالترتيب من الأول. [[--reverse]] الأقدم فوق.`
          ],
          practice: [
            { lvl: 'سريع', t: R`**رتّب:** (أ) شاشة تسجيل الدخول. (ب) [[npm install express]]. (ج) [[.gitignore]]. (د) اختبار «طلب من غير اسم بيترفض». (هـ) [[git init]]. (و) جدول [[tickets]] في القاعدة. (ز) الشاشة اللي بتعرض الطلبات. رتّبهم لمشروع زي [[fix-desk]]، وفيه واحدة ملهاش مكان دلوقتي.`, done: R`ترتيب بسبب لكل نقلة، والواحدة الزيادة قلت ليه.`, sol: R`**هـ، ج، ب، و، د، ز.** و (أ) ملهاش مكان دلوقتي.

- (هـ) قبل (ج) أو العكس، الاتنين تمام. المهم الاتنين قبل (ب): [[npm install]] بيعمل مئات الملفات.
- (و) قبل (د): الاختبار بينادي الـ service، والـ service محتاجة جدول. ولو بتكتب الاختبار الأول (TDD)، (د) قبل (و) صح برضه: هيقع، وبعدين تعمل الجدول.
- (ز) بعدهم: دلوقتي عندها حاجة حقيقية تعرضها.
- (أ) الورشة فيها كمبيوتر واحد. لحد ما حد يطلب «مين استلم الجهاز ده؟»، الدخول شاشة زيادة قدام كل استخدام.

**الغلطة الشائعة:** تبدأ بشاشة الدخول لأنها أول شاشة بتظهر. ترتيب الظهور مش ترتيب البناء.` },
            { lvl: 'تطبيق', t: R`**اعمل الخطوة الأولى بالظبط، وجرّب الفخ:** في فولدر تجربة: [[git init]]، وبعدين [[npm init -y]] و [[npm install express]] **من غير** [[.gitignore]]. شغّل [[git add -n . | wc -l]] واكتب الرقم. زوّد [[.gitignore]] فيه [[node_modules/]] وشغّله تاني.`, done: R`رقمين، وفاهم إن [[-n]] ممنعتش حاجة من إنها تتزوّد لأنها متزودتش أصلًا.`, sol: R`~~~text الناتج
git add -n . | wc -l        566
~~~

وبعد [[.gitignore]]:

~~~text git add -n .
add '.gitignore'
add 'package-lock.json'
add 'package.json'
~~~

- [[git add -n]] (dry run): قول هتزوّد إيه، ومتزوّدش. فمحصلش ضرر.
- [[wc -l]] بيعدّ السطور. في PowerShell: [[(git add -n .).Count]].
- الباقي بعد [[.gitignore]]: هو نفسه، و [[package.json]]، و [[package-lock.json]].

**ليه الرقم مهم:** أول commit بمئات الملفات بيفضل في تاريخ المشروع للأبد، وكل [[git clone]] هينزّله حتى بعد ما تمسحه.` },
            { lvl: 'تحدي', t: R`**اعمل خطة:** اختار فكرة مشروع عايز تعمله. اكتب جدول زي جدول الدرس: ٦ خطوات، وكل خطوة معاها الفولدرات اللي هتتولد، و**أمر أو شاشة بتثبت إنها شغالة**. لو خطوة ملهاش إثبات، قسّمها أو غيّر مكانها.`, done: R`٦ صفوف، وكل صف فيه إثبات تقدر تشوفه في دقيقة، ومفيش فولدر اسمه موجود من غير سبب.`, sol: R`نموذج: «دفتر مواعيد لحلاق»، من غير API في الأول.

| # | الخطوة | اتولد | الإثبات |
|---|---|---|---|
| ١ | المشروع الفاضي | الروت | [[git status]] نضيف |
| ٢ | «ميعادين مينفعش يتداخلوا» | [[src/lib/slots.js]] | ٤ اختبارات |
| ٣ | عرض يوم واحد بمواعيد ثابتة | [[src/features/day]] | الصفحة على الموبايل |
| ٤ | حجز ميعاد وحفظه في المتصفح | نفس الفولدر | احجز، واعمل refresh، والميعاد موجود |
| ٥ | إلغاء ميعاد | نفس الفولدر | ألغي، والمكان يفضى |
| ٦ | CI ورفع | [[.github]] | لينك يتفتح من الموبايل |

**ليه (٢) قبل (٣):** التداخل هو المشكلة الحقيقية. لو طلع أصعب من المتوقع، تعرف في أول يوم مش في آخر أسبوع.

**ليه مفيش API:** حلاق واحد وموبايل واحد. الخطوة ٧ لو طلب حجز من الزباين، وساعتها [[src]] تتنقل لـ [[apps/web]].

**علامة إن الخطة محتاجة شغل:** خطوة اسمها «الـ backend» أو «الـ UI». ده نوع كود، مش حاجة تتجرّب.` },
          ],
          ref: [
            { t: "Vite: Scaffolding Your First Vite Project", url: "https://vite.dev/guide/" },
            { t: "npm: package.json", url: "https://docs.npmjs.com/cli/v11/configuring-npm/package-json/" },
            { t: "GitHub Actions: Building and testing Node.js", url: "https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs" },
          ],
        },
        {
          cmd: "بنية: اقرا مشروع غريب",
          title: "أول خمس دقايق في مشروع مش بتاعك",
          desc: R`في الشغل هتقرا كود غيرك أكتر ما هتكتب. والغلط إنك تفتح أول ملف وتقرا من فوق لتحت. المشروع مش كتاب: ليه خريطة، وانت بقيت تعرف الأسامي اللي عليها.

الطريقة: خمس أسئلة بالترتيب، وكل سؤال بأمر. وبعدهم خيط واحد تمشي وراه من الشاشة لحد القاعدة.`,
          pre: [{ to: "projects/بنية: واجهة و API في repo واحد", why: R`هنقرا المشروع ده كأنك أول مرة تشوفه` }],
          example: R`git ls-files | wc -l
git ls-files | cut -d/ -f1-2 | sort | uniq -c
npm run
git log --format= --name-only | sort | uniq -c | sort -rn | head
git grep -n "انقله"`,
          try: R`اختار مشروع مفتوح صغير على GitHub بلغة تعرفها، ونزّله بـ [[git clone --depth 1]]. حط تايمر خمس دقايق، وجاوب الخمس أسئلة كتابةً. وبعدين اختار كلمة ظاهرة على الشاشة، وامشي وراها لحد أعمق ملف.`,
          sol: R`الخمس إجابات لمشروع الوحدة، كنموذج للطول المطلوب:

1. **بيعمل إيه؟** لوحة طلبات تصليح لورشة. (من أول سطر في README)
2. **بيتشغّل إزاي؟** [[npm install]]، وبعدين [[dev:api]] و [[dev:web]] في ترمنالين. (من README و [[npm run]])
3. **فيه كام برنامج؟** اتنين: [[apps/web]] و [[apps/api]]، وكود مشترك. (من الفولدرات)
4. **بيبدأ منين؟** [[apps/api/src/server.js]] و [[apps/web/src/main.jsx]]. (من [[scripts]] ومن [[index.html]])
5. **الكود المهم فين؟** [[modules/tickets]] و [[features/tickets]] و [[shared]].

لو مشروع مقدرتش تجاوب عليه في خمس دقايق، اكتب أنهي سؤال وقفت عنده. غالبًا التاني، والسبب README ناقص.`,
          deep: {
            why: R`اللي بيقرا كل الملفات بينسى أولهم قبل ما يوصل لآخرهم. واللي معاه خريطة بيفتح ٤ ملفات من ٤٣، وهم الأربعة الصح.`,
            how: R`الأسامي بتقول الدور ([[routes]] و [[service]] و [[db]])، و [[package.json]] بيقول البداية، و Git بيقول اللي بيتغيّر كتير، و [[git grep]] بيوصل أي كلمة على الشاشة بمكانها في الكود. فبتبدأ من حاجة شايفها بعينك (زرار أو رسالة)، وتمشي منها لورا: الـ component، وبعده النداء، وبعده الـ route، لحد القاعدة.`,
            when: R`أول يوم في شغل، وقبل ما تساهم في مشروع مفتوح، وقبل ما تقرر تستخدم مكتبة، ولما ترجع لمشروعك انت بعد ست شهور.`,
            mistakes: R`- تبدأ بـ [[npm install]] و [[npm start]] على مشروع متعرفوش قبل ما تقرا [[scripts]]. السكربتات دي أوامر بتتنفّذ على جهازك.
- تقرا من أول ملف أبجديًا.
- تعدّل قبل ما تشغّل. لازم تشوفه شغال الأول، عشان تعرف لو كسرته.
- تسأل زميلك «فين الكود بتاع كذا؟» قبل ما تعمل [[git grep]].`
          },
          teach: R`## الخمس أسئلة

~~~text
١. بيعمل إيه؟           README، أول سطرين
٢. بيتشغّل إزاي؟         README، و npm run
٣. فيه كام برنامج؟       الفولدرات اللي في الأول
٤. بيبدأ منين؟           scripts، و index.html
٥. الشغل بيحصل فين؟      git log: الملفات اللي بتتغيّر كتير
~~~

## الحجم والتقسيمة

[[git ls-files]] أحسن من [[ls]]: بيعرض اللي ناس كتبته بس، من غير [[node_modules]] ولا [[dist]].

~~~text git ls-files | wc -l
43
~~~

~~~text git ls-files | cut -d/ -f1-2 | sort | uniq -c
      1 .editorconfig
      1 .env.example
      1 .github/workflows
      1 .gitignore
      1 README.md
     13 apps/api
     19 apps/web
      1 docs/decisions.md
      1 package-lock.json
      1 package.json
      3 packages/shared
~~~

- [[cut -d/ -f1-2]]: قسّم كل مسار عند [[/]] وخد أول جزئين.
- [[sort | uniq -c]]: جمّع المتشابه وعدّه.

من غير ما تفتح ملف: برنامجين، وبينهم كود مشترك صغير، وفيه CI، وحد كاتب قرارات.

في PowerShell نفس الفكرة: [[git ls-files | % { ($_ -split '/')[0..1] -join '/' } | group | select Count, Name]].

## إيه اللي بيتشغّل؟

~~~text npm run (مختصر)
  test
    npm test --workspaces --if-present
  start
    npm start -w @fix-desk/api
  dev:api
    npm run dev -w @fix-desk/api
  dev:web
    npm run dev -w @fix-desk/web
  build
    npm run build -w @fix-desk/web
~~~

[[npm run]] من غير اسم بيعرض كل الأوامر من غير ما يشغّل حاجة. وامشي وراهم: [[start]] رايح لـ [[apps/api]]، وهناك [[start]] هو [[node … src/server.js]]. **دي البداية.** والواجهة بدايتها في [[index.html]]: [[src/main.jsx]].

## الخيط: امشي ورا زرار

دي أهم حيلة في الدرس. على الشاشة زرار مكتوب عليه «انقله: جاهز». الكلمة اللي بتشوفها موجودة في الكود في مكان:

~~~text git grep -n "انقله"
apps/web/src/features/tickets/TicketTag.jsx:10:      {next && <button onClick={() => onMove(ticket.id)}>انقله: {next}</button>}
~~~

الزرار بينادي [[onMove]]. مين بيديهاله؟

~~~text git grep -n "onMove" -- apps/web (مختصر)
Board.jsx:13:     <TicketTag key={t.id} ticket={t} onMove={onMove} />
Tickets.jsx:11:   <Board tickets={tickets} onMove={move} />
~~~

[[move]] جاية من [[useTickets.js]]، وبتنادي [[moveTicket]]:

~~~text git grep -n "moveTicket"
apps/web/src/features/tickets/tickets.api.js:5:export const moveTicket = id => http($__bt/tickets/$__{id}/next$__bt, {})
~~~

العنوان فيه [[/next]]. مين بيستقبله في الـ API؟

~~~text git grep -n "/next"
apps/api/src/modules/tickets/tickets.routes.js:10:  router.post('/:id/next', (req, res) => res.json(service.move(Number(req.params.id))))
~~~

و [[service.move]] في [[tickets.service.js]]، وجواها [[UPDATE]]. وصلت:

~~~text
الزرار ► onMove ► useTickets.move ► POST /tickets/3/next ► route ► service.move ► UPDATE
~~~

من كلمة على الشاشة لسطر SQL بأربع أوامر. ودلوقتي تعرف تفتح إيه لو «الزرار مش بينقل».

## مين بيتغيّر كتير؟

~~~text git log --format= --name-only | sort | uniq -c | sort -rn | head -5
      3 package-lock.json
      2 apps/web/src/App.jsx
      2 apps/api/src/db/seed.sql
      2 apps/api/src/db/schema.sql
      2 apps/api/src/app.js
~~~

[[--format=]] من غير تفاصيل الـ commit، و [[--name-only]] أسامي الملفات بس. هنا المشروع صغير، والملفات اللي بتجمّع الميزات هي اللي اتكررت. في مشروع عمره سنة، أول عشر ملفات في القايمة دي هم أول عشر ملفات تقراهم.

## الخلاصة

- خمس أسئلة بالترتيب قبل ما تفتح أي ملف كود.
- [[git ls-files]] للي ناس كتبته، و [[npm run]] للي بيتشغّل.
- كلمة من الشاشة، و [[git grep]]، وامشي ورا الخيط.
- شغّله قبل ما تعدّل فيه.`,
          lines: [
            R`كام ملف كتبه ناس؟ من غير المكتبات والناتج.`,
            R`وهم متوزعين على إيه؟ عدد الملفات في كل فولدر، على مستويين.`,
            R`كل الأوامر المتاحة، من غير ما يشغّل ولا واحد.`,
            R`أكتر ملفات اتغيّرت في تاريخ المشروع، الأكتر فوق.`,
            R`كلمة شايفها على الشاشة، مكتوبة فين في الكود؟`
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا الشجرة بس:** قدامك مستوى واحد من مشروع: [[app/]] و [[alembic/]] و [[tests/]] و [[pyproject.toml]] و [[docker-compose.yml]] و [[.env.example]] و [[README.md]]. من غير ما تفتح حاجة: لغته إيه؟ فيه قاعدة بيانات ولا لأ؟ بيتشغّل إزاي غالبًا؟ وفين تدوّر على البداية؟`, done: R`أربع توقعات، وكل واحد معاه اسم الملف اللي خلاك تقول كده.`, sol: R`| السؤال | التوقع | الدليل |
|---|---|---|
| اللغة | Python | [[pyproject.toml]] هو [[package.json]] بتاع Python |
| قاعدة بيانات | أيوه، وفيها جداول بتتغيّر | [[alembic/]] أداة migrations |
| التشغيل | [[docker compose up]] بعد نسخ [[.env.example]] | الملفين موجودين |
| البداية | [[app/main.py]] غالبًا | عُرف، ويتأكد من README أو من [[docker-compose.yml]] |

**الفكرة:** الأسامي بتتغيّر من لغة للغة، والأدوار واحدة: ملف مكتبات، وفولدر كود، وفولدر اختبارات، وإعدادات بيئة، وطريقة تشغيل. اللي تعلمته هنا بينفع هناك.` },
            { lvl: 'تطبيق', t: R`**امشي ورا خيط تاني:** في مشروع الوحدة، الرسالة «اكتب اسم الزبون» بتظهر تحت الفورم لما تسيب الخانة فاضية. ابدأ من الكلمة، ووصّل: مكتوبة فين؟ ومين بينادي الدالة؟ وهل السيرفر بيتسأل؟`, done: R`المكان اللي مكتوبة فيه، ومكانين بينادوها، وإجابة عن السيرفر بسبب من الكود.`, sol: R`~~~bash
git grep -n "اكتب اسم الزبون"
git grep -n "problemWith("
~~~

~~~text الناتج (مختصر)
apps/api/src/modules/tickets/tickets.test.js:29:  … { error: 'اكتب اسم الزبون' })
packages/shared/src/ticket.js:10:  if (!customer?.trim()) return 'اكتب اسم الزبون'

apps/api/src/modules/tickets/tickets.service.js:10:      const problem = problemWith(input)
apps/web/src/features/tickets/IntakeForm.jsx:17:    const problem = problemWith(ticket)
~~~

- الجملة مكتوبة مرة في [[packages/shared]]، ومرة في الاختبار اللي بيتأكد منها.
- [[IntakeForm.jsx]] بينادي [[problemWith]] قبل ما يبعت، ولو رجّعت كلام بيعرضه و**مبيبعتش**. فالسيرفر مبيتسألش.
- [[tickets.service.js]] بينادي نفس الدالة، للي بيبعت من برّه الصفحة.

**ليه الخيط ده أقصر من بتاع الزرار؟** لأن التحقق بيخلص في الواجهة. لو عايز تشوف التاني شغال، ابعت بـ [[curl]].` },
            { lvl: 'تحدي', t: R`**اكتب خريطة:** خد مشروع مفتوح (أو مشروع زميلك)، واكتب ملف [[MAP.md]] لا يزيد عن ٢٥ سطر: الخمس إجابات، وشجرة لمستويين كل سطر فيها بيقول الفولدر بيعمل إيه، وخيط واحد من الشاشة للقاعدة. اديه لحد معرفش المشروع، وخليه يلاقي ملف معيّن بيه.`, done: R`الشخص لقى الملف في أقل من دقيقتين. ولو تاه، عرفت أنهي سطر توّهه.`, sol: R`نموذج لمشروع الوحدة:

~~~text MAP.md
# خريطة fix-desk
لوحة طلبات تصليح. واجهة React و API بـ Express و SQLite.
تشغيل: npm install ، ثم npm run dev:api و npm run dev:web

apps/web/src/
  features/<الميزة>/   كل ما يخص ميزة: شاشة، وstate، ونداءات، وشكل
  components/ و lib/   مشترك، وميعرفش أي ميزة
apps/api/src/
  modules/<الميزة>/    routes (HTTP) ثم service (القواعد)
  db/                  الجداول وفتح القاعدة
packages/shared/       القواعد اللي الناحيتين بيستخدموها

خيط: زرار «انقله»
TicketTag.jsx > useTickets.js > tickets.api.js > tickets.routes.js > tickets.service.js

عايز تزوّد ميزة؟ فولدر في features وفولدر في modules، وسطر في App.jsx وسطر في app.js
~~~

**ليه ٢٥ سطر:** أطول من كده محدش هيقراه، وهيبقى قديم بعد شهر.

**أهم سطر:** الأخير. اللي بيدخل مشروع غالبًا عايز يزوّد حاجة، مش يفهم كل حاجة.` },
          ],
          ref: [
            { t: "Git: git-grep", url: "https://git-scm.com/docs/git-grep" },
            { t: "Git: git-log", url: "https://git-scm.com/docs/git-log" },
          ],
        },
        {
          cmd: "بنية: رتّب مشروع ملخبط",
          title: "ترتّب مشروع قديم من غير ما تكسره",
          desc: R`فولدر فيه [[Style.css]] و [[style2.css]] و [[script-new.js]] و [[script-old.js]] و [[index-backup.html]]، والموقع شغال. عايز ترتّبه، وخايف تلمسه.

الطريقة إنك متعتمدش على الحظ: كل نقلة صغيرة، وبعدها فحص، وبعدها commit. وسكربت من ٣٠ سطر يقولك كل ملف حد بيطلبه ومش موجود.`,
          pre: [
            { to: "projects/بنية: موقع HTML و CSS و JS", why: R`الشكل اللي هنوصله هو اللي في أول درس` },
          ],
          example: R`git switch -c tidy
git mv "logo final.svg" images/logo.svg
node check-links.mjs
git commit -am "refactor: logo to images/"
git log --oneline --follow js/store.js`,
          try: R`اكتب [[check-links.mjs]] من الدرس وشغّله على أي موقع عندك فيه كام صفحة. وبعدين غيّر اسم صورة واحدة وشغّله تاني، واتأكد إنه مسكها.`,
          sol: R`قبل: [[ok]] وعدد الملفات. وبعد تغيير الاسم سطر لكل مكان بيطلب الاسم القديم:

~~~text الناتج
✗ index.html asks for logo final.svg
✗ index.html asks for logo final.svg
2 broken
~~~

سطرين لنفس الملف، لأن الصفحة بتطلبه مرتين: أيقونة التاب، واللوجو في الهيدر. ده بالظبط اللي بيتنسي لما تصلّح بالعين.

لو طلعلك أخطاء من أول تشغيل قبل ما تغيّر حاجة: دي ملفات مكسورة أصلًا ومحدش لاحظ. صلّحها في commit لوحده قبل الترتيب.`,
          deep: {
            why: R`الترتيب ميغيّرش أي حاجة الزائر بيشوفها. فلو حاجة اتكسرت محدش هيقولك «شكرًا»، هيقولك «كان شغال». عشان كده كل نقلة لازم تتثبت لوحدها.`,
            how: R`Git مبيسجّلش «نقل». بيسجّل إن ملف اختفى وملف ظهر، ولما تسأله بيقارن المحتوى: لو متشابهين كفاية بيقول rename. فلو نقلت الملف وغيّرت معظمه في نفس الـ commit، الخيط بينقطع. عشان كده النقل في commit، والتعديل في commit بعده: [[git log --follow]] يفضل يوصل لأول يوم، واللي بيراجع يشوف إن مفيش سطر اتغيّر.`,
            when: R`قبل ميزة هتلمس الحتة الملخبطة، مش «يوم ترتيب» لكل المشروع. ومش وزميلك فاتح branch على نفس الملفات.`,
            mistakes: R`- نقل وتعديل في نفس الـ commit.
- تنقل عشر ملفات وتجرّب في الآخر. لو اتكسر، أنهي واحد؟
- تمسح [[script-old.js]] من غير ما تتأكد إن محدش بيطلبه.
- تغيّر حرف كبير لصغير بالـ Explorer على ويندوز، و Git ميحسّش.`
          },
          teach: R`## قبل وبعد

~~~text قبل
Store.js        board.js            index.html       script-new.js   status.js
Style.css       index-backup.html   logo final.svg   script-old.js   style2.css
~~~

~~~tree بعد
fix-desk/
  index.html
  css/ | كان [[Style.css]] و [[style2.css]]
    base.css
    board.css | الاسم بقى يقول بتاع إيه، بدل «٢»
  js/ | كان خمس ملفات في الروت
    main.js | كان [[script-new.js]]
    board.js
    status.js
    store.js | كان [[Store.js]] بحرف كبير
  images/
    logo.svg | كان [[logo final.svg]] بمسافة
~~~

[[index-backup.html]] و [[script-old.js]] اتمسحوا: Git فيه كل نسخة قديمة، والملفات دي بتخلّي اللي بعدك يسأل «أنهي الصح؟».

## الأول: حاجة تقولك اتكسر ولا لأ

مشروع حقيقي عنده اختبارات. موقع زي ده لأ، فنعمل فاحص صغير: يعدّي على كل HTML و CSS و JavaScript، وياخد كل ملف مطلوب، ويتأكد إنه موجود **بنفس الحروف**.

~~~js check-links.mjs
// check-links.mjs: does every file that the pages, the css and the modules ask for exist, letter for letter?
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join, posix } from 'node:path'

const files = readdirSync('.', { recursive: true, withFileTypes: true })
  .filter(f => f.isFile())
  .map(f => posix.normalize(join(f.parentPath, f.name).replaceAll('\\', '/')))
  .filter(f => !/^(node_modules|dist|\.git)\//.test(f))

const ASKS = {
  html: /(?:src|href)="([^"#:]+)"/g,
  css: /url\(["']?([^"')#:]+)["']?\)/g,
  js: /(?:from|import)\s+'(\.[^']+)'/g,
}
ASKS.jsx = ASKS.js

let bad = 0
for (const file of files) {
  const asks = ASKS[file.split('.').pop()]
  if (!asks) continue
  for (const [, path] of readFileSync(file, 'utf8').matchAll(asks)) {
    const target = path.startsWith('/') ? path.slice(1) : posix.join(dirname(file), decodeURI(path))
    if (files.includes(target) || files.includes($__btpublic/$__{target}$__bt)) continue
    bad++
    const close = files.find(f => f.toLowerCase() === target.toLowerCase())
    console.log($__bt✗ $__{file} asks for $__{target}$__{close ? $__bt (on disk: $__{close})$__bt : ''}$__bt)
  }
}
console.log(bad ? $__bt$__{bad} broken$__bt : $__btok, $__{files.length} files$__bt)
process.exitCode = bad ? 1 : 0
~~~

- [[files]]: كل ملفات المشروع، من غير [[node_modules]] و [[dist]] و [[.git]].
- [[ASKS]]: لكل نوع ملف، شكل الطلب جواه. [[src]] و [[href]] في HTML، و [[url(…)]] في CSS، و [[import]] في JavaScript.
- [[posix.join(dirname(file), …)]]: احسب المسار من مكان الملف اللي طالب، زي المتصفح.
- [[files.includes(target)]]: مقارنة حرف بحرف. ويندوز نفسه بيعدّي [[Store.js]] و [[store.js]]، فلو سألنا الديسك كان هيقول «موجود».
- [[process.exitCode = 1]]: عشان يقف في CI أو قبل [[&&]].

مش مثالي: مبيفهمش مسار بيتركّب وقت التشغيل زي [[$__bt$__{name}.png$__bt]]. بس بيمسك أغلب اللي بيتكسر في النقل.

## النقلات، واحدة واحدة

~~~text
commit                                     الفحص بعد النقل        بعد تصليح المسارات
chore: the project as it was               1 broken (script-old)
chore: drop old copies, git keeps them     ok, 9 files
refactor: logo to images/                  2 broken               ok, 9 files
refactor: styles to css/                   2 broken               ok, 9 files
refactor: scripts to js/                   1 broken               ok, 9 files
refactor: store.js in small letters        1 broken               ok, 9 files
~~~

كل صف نفس اللفة: [[git mv]]، ثم الفاحص بيقولك مين بيطلب القديم، ثم تصلّح، ثم الفاحص [[ok]]، ثم تفتح الصفحة، ثم commit.

أول فحص لقى حاجة مثيرة قبل ما نلمس أي حاجة:

~~~text الناتج
✗ script-old.js asks for store.js (on disk: Store.js)
~~~

حرف كبير. على ويندوز شغال، وعلى السيرفر 404. وده بالظبط «شغالة عندي».

## الحرف الكبير على ويندوز

غيّرنا [[Store.js]] لـ [[store.js]] من الديسك (زي ما بتعمل من الـ Explorer):

~~~text الناتج
$ ls               store.js
$ git status --short
$ git ls-files     Store.js
~~~

الديسك بقى حرف صغير، و Git **مش شايف أي تغيير**، والاسم عنده لسه بالكبير. فاللي هينزّل المشروع على Linux هياخد [[Store.js]]، والكود بيطلب [[store.js]]، وهيقع. الحل [[git mv js/Store.js js/store.js]]: بيغيّر الاسم في الاتنين.

(السبب إعداد اسمه [[core.ignorecase]]، وقيمته على ويندوز والماك [[true]].)

## ليه النقل لوحده؟

جرّبنا نقل ملف وكتابته من جديد في نفس الـ commit:

~~~text git show --stat
 js/store.js |  2 ++
 store.js    | 15 ---------------
~~~

~~~text git log --oneline --follow js/store.js
54c74f2 move and rewrite
~~~

Git شافهم ملفين ملهمش علاقة، وتاريخ الملف بدأ من جديد. ولما النقل كان لوحده:

~~~text git show --stat ثم git log --follow
 js/{Store.js => store.js} | 0

a690234 refactor: store.js in small letters
fbfd5a5 refactor: scripts to js/
240377c chore: the project as it was
~~~

[[0]] يعني نقل من غير ولا سطر. و [[--follow]] مشي ورا الاسمين القدام. **من غير [[--follow]] هتشوف آخر commit بس**، فمتفتكرش إن التاريخ راح.

## الخلاصة

- branch، ثم فاحص، ثم نقلة واحدة، ثم صلّح، ثم افحص، ثم commit.
- النقل في commit، والتعديل في commit.
- [[git mv]] لتغيير الحروف الكبيرة، دايمًا.
- امسح النسخ القديمة: Git هو النسخة القديمة.`,
          lines: [
            R`اشتغل في branch، فـ [[main]] يفضل شغال لحد ما تخلص.`,
            R`انقل وغيّر الاسم في خطوة واحدة. الاسم القديم فيه مسافة فلازم علامات تنصيص. الفولدر لازم يكون موجود.`,
            R`مين لسه بيطلب الاسم القديم؟ صلّح لحد ما يقول [[ok]].`,
            R`احفظ النقلة دي لوحدها. [[-a]] بتضيف الملفات المتابَعة اللي اتغيّرت.`,
            R`تاريخ الملف حتى قبل ما يتنقل ويتغيّر اسمه.`
          ],
          practice: [
            { lvl: 'سريع', t: R`**توقّع:** نقلت [[store.js]] لـ [[js/]] بالماوس، ومن غير [[git mv]]. [[git status]] هيقول إيه؟ وبعد [[git add .]]؟ وهل [[git mv]] كانت هتفرق؟`, done: R`إجابة لكل سؤال، وجرّبتهم على repo تجربة.`, sol: R`~~~text الناتج
قبل git add:
 D store.js
?? js/

بعد git add .:
R  store.js -> js/store.js
~~~

بالماوس: ملف اتمسح وفولدر جديد. بعد [[git add .]]: [[R]] يعني rename. Git لوحده لاحظ إن المحتوى واحد.

[[git mv]] = نقل على الديسك + [[git add]] للاتنين. نفس النتيجة، بخطوة واحدة. **الاستثناء:** تغيير حرف كبير لصغير على ويندوز، هناك [[git mv]] ضرورية.

**الغلطة الشائعة:** تعمل [[git add js/]] بس، فالـ commit فيه الملف في المكانين.` },
            { lvl: 'تطبيق', t: R`**استخدم الفاحص صح:** موقع فيه [[index.html]]، و [[css/base.css]] فيه [[url(images/logo.svg)]]، و [[images/logo.svg]]. الموقع بيفتح و Console فيه 404 واحد. شغّل الفاحص، وصلّح، وبعدين كسّر حاجة جديدة بنفسك من نوع مختلف (حرف كبير) واتأكد إنه بيمسكها ويقول الاسم اللي على الديسك.`, done: R`شفت نوعين مختلفين من الرسايل، وفهمت الفرق بينهم.`, sol: R`~~~text الناتج
✗ css/base.css asks for css/images/logo.svg
1 broken
~~~

الملف مش موجود في المكان ده خالص: مسار غلط. الحل [[../images/logo.svg]].

~~~text الناتج (بعد ما كتبنا Logo.svg في الـ HTML)
✗ index.html asks for images/Logo.svg (on disk: images/logo.svg)
1 broken
~~~

[[on disk]] بتظهر لما الفرق في الحروف بس. الأولى بتقع عندك وعند الناس. التانية بتقع عند الناس **بس**، فهي الأخطر.

**ليه المتصفح مقالش على التانية؟** لأن ويندوز عدّاها. عشان كده الفاحص بيقارن الأسامي بنفسه بدل ما يسأل الديسك.` },
            { lvl: 'تحدي', t: R`**خطط لترتيب كبير:** تطبيق React فيه ٦٠ ملف في [[components/]]، و ٤ مطورين شغالين عليه كل يوم. عايزين يتحولوا لـ [[features/]]. اكتب خطة لأسبوعين: بتبدأ بإيه، وكل PR فيه إيه، وبتمنع إيه، وإزاي تعرف إنك مكسرتش حاجة.`, done: R`مفيش يوم المشروع واقف فيه، وكل PR يتراجع في عشر دقايق.`, sol: R`**قبل أي نقل:** اتفقوا على شكل واحد مكتوب في [[docs/]] (نص صفحة)، ومين بيعرف مين (اتجاه الـ [[import]]).

**كل PR ميزة واحدة:**

1. اختار ميزة صغيرة ومحدش فاتح عليها branch دلوقتي.
2. commit نقل بس: [[git mv]] وسطور [[import]]. ولا سطر تاني.
3. الـ build والاختبارات و [[check-links]] يعدّوا.
4. يتراجع ويتدمج في نفس اليوم.

**القاعدة للجديد:** من أول يوم، أي ميزة جديدة في [[features/]]. فحتى لو الخطة وقفت، الاتجاه صح.

**ممنوع:** «بالمرة صلّحت الاسم وحسّنت الدالة». النقل بيتراجع بنظرة لأن [[git show --stat]] كله [[0]]. لو اتخلط بتعديل، محدش هيعرف يراجعه.

**إزاي تعرف إنك مكسرتش:** نفس الاختبارات قبل وبعد، والـ bundle بنفس الحجم تقريبًا.

**وامتى تقف:** لما ينقل اللي بيتغيّر كتير. ٢٠ ملف محدش لمسهم من سنة ممكن يفضلوا مكانهم.

**الغلطة الشائعة:** PR واحد فيه ٦٠ ملف يوم الخميس. كل branch مفتوح هيبقى فيه conflict يوم الأحد.` },
          ],
          ref: [
            { t: "Git: git-mv", url: "https://git-scm.com/docs/git-mv" },
            { t: "Git: git-log (--follow)", url: "https://git-scm.com/docs/git-log" },
            { t: "VS Code: Refactoring (update imports on file move)", url: "https://code.visualstudio.com/docs/typescript/typescript-refactoring" },
          ],
        },
      ],
    },
]);
