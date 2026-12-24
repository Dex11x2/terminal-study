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

TAB("react", {
  label: "React",
  prompt: "$ ",
  lab: R`npm create vite@latest react-lab -- --template react-ts --eslint
cd react-lab && npm i
npm run dev`,
  labText: "مشروع Vite + React + TypeScript هو أسرع مكان تجرّب فيه. و --eslint بتجيب معاه قواعد React الرسمية (درس «VS Code و ESLint و DevTools»). ركّب React DevTools في المتصفح عشان تشوف الـ components والـ state.",
  levels: {"1":["القلب","components و state و effects والفورمات والـ Actions والـ Suspense: كل اللي في مسار Learn الرسمي"],"2":["الشغل الاحترافي","TypeScript والصفحات وبيانات السيرفر والاختبارات والأداء والـ compiler والرسم على السيرفر والنشر"]},
  categories: [
    {
      t: "أول صفحة React، وتنشرها النهارده",
      l: 1,
      n: R`من فولدر فاضي للينك تبعته لحد: تعمل مشروع React، وتكتب الصفحة من components صغيرة كل واحد في ملفه، وتعرف الشاشة البيضا سببها إيه، وتنشر النسخة الأولى. الصفحة هي بداية «دورك»: تطبيق حجز مواعيد لعيادات وصالونات (اسم مخترع) هيكبر معاك وحدة ورا وحدة. الصفحة هنا ثابتة، والتفاعل أول الوحدة الجاية.`,
      pre: [{ to: "css", why: R`الصفحة بتتكتب بنفس عناصر HTML و CSS اللي خدتهم هناك. لو [[<label for>]] أو [[class]] غريبة عليك، ابدأ من هناك` }, { to: "js/import و export", why: R`كل component هنا في ملف، والملفات بتتوصّل بالكلمتين دول` }, { to: "js/object destructuring و spread", why: R`الـ props بتتقري بالطريقة دي في كل درس` }, { to: "js/textContent و classList", why: R`أول درس بيقارن React بتعديل الـ DOM بإيدك` }, { to: "git/GitHub Pages و custom domain", why: R`آخر درس بينشر على Pages` }],
      goal: [
        R`تعمل مشروع Vite فيه React و TypeScript و ESLint، وتقول كل ملف فيه لازمته إيه.`,
        R`تكتب components بـ JSX، وتبعت لها props، وتخلّي component يلف أي محتوى بـ [[children]].`,
        R`تقسّم الصفحة على ملفات، وتقرا شجرة الـ render وشجرة الملفات وتعرف الفرق بينهم.`,
        R`تشخّص الشاشة البيضا من رسالة الـ Console: نسيت [[render]]، ولا الـ [[id]] غلط، ولا بعتّ الدالة بدل الـ element.`,
        R`تنشر الصفحة على GitHub Pages تحت مسار فرعي، والصور والملفات شغالة.`
      ],
      items: [
        {
          cmd: "مقدمة React والـ Components",
          title: "React بتعمل إيه، والـ component والـ JSX شكلهم إيه من الصفر؟",
          learn: R`React بتشيل عنك إيه بالظبط، وإزاي تكتب component وتستخدمه كذا مرة، وليه اسمه بحرف كبير، وليه مينفعش يتعرّف جوه component تاني.`,
          out: R`صفحة فيها component مكتوب مرة ومعروض مرتين، وكارت بيتغيّر فيه الاسم في ٣ أماكن من غير ولا سطر DOM بإيدك.`,
          pre: [{ to: "js/textContent و classList", why: R`أول مثال بيعدّل الـ DOM بالطريقة دي، عشان نقارن` }],
          desc: R`[[React]] مكتبة JavaScript لبناء واجهات المستخدم. من غيرها، لما داتا تتغير في الصفحة انت اللي بتدوّر على العنصر ([[document.querySelector]]) وتعدّله بإيدك ([[textContent]] و [[classList]])، ومع كل feature الكود ده بيكبر ويتلخبط. في React انت بتوصف الشاشة شكلها إيه، ولما الداتا تتغير React هي اللي بتعدّل الـ DOM. (الفكرة دي بالتفصيل في درس «UI = f(state)».)

الـ component هو حجر البناء: دالة JavaScript عادية اسمها بيبدأ بحرف كبير، وبترجّع شكل حتة من الشاشة. بتعمل component للزرار، وواحد للـ navbar، وواحد لكارت العيادة، وتستخدم كل واحد كذا مرة.

والشكل اللي الـ component بيرجّعه مكتوب بـ [[JSX]]: كلام شبه HTML جوه JavaScript. الرموز الجديدة فيه:
• [[<h1>...</h1>]] جوه [[return]]: ده مش string، ده JSX. أدوات زي Vite بتحوّله لـ JavaScript عادي قبل ما يوصل للمتصفح.
• [[{userName}]]: الأقواس المعقوفة جوه JSX معناها «حط هنا قيمة JavaScript». من غيرها هيطبع كلمة userName نفسها.
• [[<WelcomeBanner />]]: كده بتستخدم component جوه component، كأنه tag. و [[/>]] معناها إن الـ tag قافل نفسه (ملوش محتوى). في JSX أي tag لازم يتقفل.
• [[return (...)]]: لو الـ JSX أكتر من سطر بتحطه بين قوسين.
• [[export default]]: بتطلّع الـ component من الملف عشان ملف تاني يستخدمه.

قواعد JSX كاملة ([[className]] بدل [[class]] وغيرها) في درس «JSX»، وإزاي تبعت داتا لـ component في درس «props».`,
          example: R`// component: دالة اسمها بحرف كبير بترجّع JSX
function WelcomeBanner() {
  const userName = "عبد الرحمن";
  return <h1>أهلًا يا {userName}!</h1>;
}

// App بيستخدم WelcomeBanner كأنه tag، ومرتين
export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <WelcomeBanner />
    </main>
  );
}`,
          try: R`مش محتاج تسطّب حاجة دلوقتي: في الشرح تحت صندوق فيه المثال ده شغال، ودوس «عدّل وجرّب». غيّر الاسم في [[userName]]، وبعدين امسح الأقواس من [[{userName}]] (خليها [[userName]] بس)، وآخر حاجة غيّر اسم الدالة لـ [[welcomeBanner]] بحرف صغير في الأماكن التلاتة. قبل كل تعديل قول هيحصل إيه.`,
          flag: "script",
          deep: {
            why: R`لما الشاشة تبقى components صغيرة، كل واحد ليه ملف ووظيفة واحدة، تقدر تعدّل كارت العيادة من غير ما تخاف تبوّظ الـ navbar، وتستخدم نفس الزرار في ١٠ صفحات. ودي نفس الطريقة اللي Next.js و React Native شغالين بيها، فاللي هتتعلمه هنا هينفعك هناك.`,
            how: R`المتصفح مبيفهمش JSX. Vite (أو أي أداة build) بيحوّل [[<h1>أهلًا يا {userName}!</h1>]] لنداء دالة عادي بيرجّع object بيوصف العنصر. React بتنادي الـ component، وتاخد الـ objects دي، وتعمل منها عناصر DOM حقيقية في الصفحة. ولما الداتا تتغير بتنادي الـ component تاني وتقارن الناتج الجديد بالقديم، وتعدّل في الـ DOM الحتت اللي اتغيرت بس.

الحرف الكبير مش ذوق: JSX بيعتبر [[<main>]] (حرف صغير) عنصر HTML، و [[<WelcomeBanner />]] (حرف كبير) component بيدوّر عليه في الكود.

و React بتعرف الـ component من **الدالة نفسها**. عشان كده لو الدالة بتتعمل من جديد مع كل رسم (متعرّفة جوه component تاني)، React بتشوفها component جديد كل مرة، وترمي القديم باللي فيه.`,
            when: R`أي واجهة فيها تفاعل وحالات كتير: لوحة تحكم، أو حجز مواعيد، أو تطبيق فيه فورم وفلاتر. لصفحة ثابتة فيها كلام وصور بس، HTML و CSS كفاية. ومش لازم الموقع كله: ينفع React تمسك حتة واحدة في صفحة موجودة (درس «createRoot»).`,
            mistakes: R`تسمّي الـ component بحرف صغير ([[welcomeBanner]])، فـ JSX يعتبره tag HTML مش موجود ومش بيظهر حاجة. تنسى الأقواس حوالين المتغير فيتطبع اسمه. تنسى تقفل الـ tag ([[<WelcomeBanner>]] من غير [[/>]]) فيطلعلك error. تكتب [[return]] في سطر والـ JSX في السطر اللي بعده من غير قوسين: JavaScript بيعتبر الـ return خلصت ويرجّع [[undefined]]. وتعرّف component جوه component، فاللي المستخدم كتبه في الخانات يضيع مع كل رسم.`
          },
          teach: R`## المشكلة: اسم واحد مكتوب في ٣ أماكن

كارت دكتور في تطبيق حجز. اسم الدكتور ظاهر في العنوان وفي الزرار وفي سطر تحتهم. موظف الاستقبال غيّر الدكتور، فلازم التلاتة يتغيروا. بـ JavaScript العادي انت اللي بتوصل لكل مكان وتعدّله:

~~~live 210 بـ JavaScript عادي: دوس «غيّر الدكتور»
<style>
  .card { border: 1px solid #0b7a6f; border-radius: 12px; padding: 14px; max-width: 320px; }
  .card h2 { margin: 0 0 6px; font-size: 20px; }
</style>
<div class="card">
  <h2 id="title">د. سلمى</h2>
  <p id="line">أقرب ميعاد مع د. سلمى بكرة ٥ مساءً</p>
  <button id="book">احجز مع د. سلمى</button>
</div>
<p><button id="change">غيّر الدكتور</button></p>
<script>
  function show(name) {
    document.querySelector('#title').textContent = name;
    document.querySelector('#line').textContent = 'أقرب ميعاد مع ' + name + ' بكرة ٥ مساءً';
    document.querySelector('#book').textContent = 'احجز مع ' + name;
  }
  document.querySelector('#change').onclick = () => show('د. كريم');
</script>
~~~

٣ أماكن، يعني **٣ سطور تعديل** في [[show]]. افتح «عدّل وجرّب» وامسح السطر الأخير منهم، ودوس الزرار: العنوان بقى د. كريم والزرار لسه «احجز مع د. سلمى». مفيش error، والشاشة بتكذب. وكل مكان جديد بيظهر فيه الاسم معناه سطر جديد لازم تفتكره.

نفس الكارت بـ React. ركّز في [[DoctorCard]] بس: الاسم متغير، ومحطوط في مكانه في التلات أماكن.

~~~react 230 بـ React: دوس «غيّر الدكتور» main.tsx
import { createRoot } from 'react-dom/client';
import './card.css';

let name = 'د. سلمى';

function DoctorCard() {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>أقرب ميعاد مع {name} بكرة ٥ مساءً</p>
      <button>احجز مع {name}</button>
      <p><button onClick={change}>غيّر الدكتور</button></p>
    </div>
  );
}

// التلات سطور دول «توصيلة» مؤقتة عشان التجربة، مش اللي هتكتبه في شغلك
const root = createRoot(document.getElementById('root')!);
function draw() { root.render(<DoctorCard />); }
function change() { name = 'د. كريم'; draw(); }

draw();
//// card.css
.card { border: 1px solid #0b7a6f; border-radius: 12px; padding: 14px; max-width: 320px; }
.card h2 { margin: 0 0 6px; font-size: 20px; }
~~~

| | JavaScript عادي | React |
|---|---|---|
| الاسم مكتوب كام مرة في وصف الشاشة؟ | ٣ | ٣ |
| سطور تعديل الـ DOM اللي كتبتها بإيدك | ٣ | ٠ |
| لو زوّدت مكان رابع فيه الاسم | تزوّد سطر في [[show]]، ولو نسيته الشاشة تكذب | تكتب [[{name}]] في مكانه وخلاص |

في الأول بتكتب **خطوات** («هات العنصر ده وغيّر نصه»). وفي React بتكتب **وصف** («العنوان فيه الاسم»)، ولما قلنا لها ترسم تاني هي اللي قارنت وعدّلت الأماكن اللي اتغيرت.

> [[createRoot]] و [[root.render]] هما اللي بيقولوا لـ React ترسم فين، وشرحهم في درس «createRoot». وفي الشغل مش هتنادي [[draw]] بإيدك: لما الداتا تبقى state، React بترسم لوحدها (درس «useState»).

---

## ١. الـ component: حتة من الشاشة ليها اسم

HTML بيديك عناصر جاهزة: [[<h1>]] و [[<button>]] و [[<article>]]. React بتخليك تعمل عناصرك انت: [[<DoctorCard />]] و [[<SearchBar />]] و [[<Footer />]]، وكل واحد جواه الـ HTML بتاعه وشكله وسلوكه. وبعدين تركّبهم في صفحة زي ما بتركّب عناصر HTML:

~~~jsx شكل صفحة كاملة (وصف، مش كود هنشغّله)
<PageLayout>
  <Header>
    <SearchBar />
  </Header>
  <DoctorList />
  <Footer />
</PageLayout>
~~~

كل component بتكتبه مرة، وتستخدمه في أي صفحة وأي عدد مرات. ومفيش سحر تحت: في الآخر كلهم بيطلّعوا نفس عناصر HTML اللي تعرفها.

---

## ٢. تعرّف component: [[WelcomeBanner]] سطر سطر

ده المثال اللي فوق شغال. عدّل فيه وانت بتقرا:

~~~react 170 App.tsx
// component: دالة اسمها بحرف كبير بترجّع JSX
function WelcomeBanner() {
  const userName = "عبد الرحمن";
  return <h1>أهلًا يا {userName}!</h1>;
}

// App بيستخدم WelcomeBanner كأنه tag، ومرتين
export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <WelcomeBanner />
    </main>
  );
}
~~~

### [[function WelcomeBanner()]]

دالة JavaScript عادية جدًا، مفيش فيها أي حاجة خاصة بـ React غير حاجتين:

- **اسمها بيبدأ بحرف كبير** ([[W]]). ده مش ذوق، ده اللي بيخلي React تعرف إنها component مش عنصر HTML (هنجرّب ده تحت).
- **بترجّع JSX**: وصف لحتة من الشاشة.

القوسين [[()]] فاضيين لأن الـ component ده مش بياخد مدخلات. لما يبقى ليه مدخلات اسمها props (درس «props»).

### [[const userName = "عبد الرحمن";]]

متغير عادي جوه الدالة. أي JavaScript ينفع يتكتب هنا قبل الـ [[return]]: حسابات، أو شروط، أو نداء دوال.

### [[return <h1>أهلًا يا {userName}!</h1>;]]

ده أهم سطر. اللي بعد [[return]] **مش string** (مفيش علامات تنصيص)، ده JSX: كلام شكله HTML جوه ملف JavaScript.

| الحتة | معناها |
|---|---|
| [[<h1>]] ... [[</h1>]] | عنصر HTML عادي: عنوان كبير |
| [[أهلًا يا ]] | نص ثابت بيتكتب زي ما هو |
| [[{userName}]] | الأقواس المعقوفة معناها «هنا قيمة JavaScript»، فبيتحط مكانها «عبد الرحمن» |
| [[!]] | نص ثابت تاني |

---

## ٣. تستخدم component: [[App]]

~~~jsx src/App.tsx
export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <WelcomeBanner />
    </main>
  );
}
~~~

- [[export default]]: كلام JavaScript مش React. [[export]] يعني «طلّع الدالة دي برا الملف»، و [[default]] يعني «دي الحاجة الأساسية فيه»، فاللي بيستوردها يكتب [[import App from './App']]. (التفاصيل والنوع التاني في درس «ملفات الـ components».)
- [[return (]]: الـ JSX هنا كذا سطر، فبيتحط بين قوسين. من غيرهم، لو كتبت [[return]] لوحدها في سطر، JavaScript بيحط [[;]] لوحده بعدها، والسطور اللي تحت بتتساب والدالة ترجّع [[undefined]].
- [[<main>]]: حرف صغير، يعني عنصر HTML حقيقي. شغلته يلم اللي جواه، لأن الـ [[return]] بيرجّع حاجة واحدة.
- [[<WelcomeBanner />]]: حرف كبير، يعني «نادي الـ component اللي اسمه كده وحط اللي بيرجّعه هنا». و [[/>]] معناها إن الـ tag قافل نفسه، لأن ملوش محتوى بين فتحة وقفلة.
- السطر المكرر: كل [[<WelcomeBanner />]] نسخة مستقلة. React بتنادي الدالة مرة لكل واحدة.

[[App]] هنا اسمه **الأب** (parent)، وكل [[WelcomeBanner]] **ابن** (child). هتشوف الكلمتين دول في كل الكورس.

### المتصفح شايف إيه؟

ده الـ HTML اللي React حطته في الصفحة (من Chrome 159):

~~~text الناتج
<main><h1>أهلًا يا عبد الرحمن!</h1><h1>أهلًا يا عبد الرحمن!</h1></main>
~~~

[[WelcomeBanner]] نفسه مش موجود. الـ component اختفى وفضل اللي رجّعه بس. المتصفح عمره ما سمع عن [[WelcomeBanner]].

---

## ٤. JSX بيتحوّل لإيه؟

المتصفح مبيفهمش JSX. أداة الـ build بتحوّله لـ JavaScript عادي قبل ما تبعته. ده نفس المثال بعد التحويل (طلّعناه بـ TypeScript بإعداد [[jsx: "react-jsx"]]، نفس إعداد قالب Vite، ورجّعنا أكواد الحروف العربي عربي عشان تتقري):

~~~text الناتج بعد التحويل
import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
function WelcomeBanner() {
    const userName = "عبد الرحمن";
    return _jsxs("h1", { children: ["أهلًا يا ", userName, "!"] });
}
export default function App() {
    return (_jsxs("main", { children: [_jsx(WelcomeBanner, {}), _jsx(WelcomeBanner, {})] }));
}
~~~

- [[<h1>]] بقت [[_jsxs("h1", ...)]]: **string** فيه اسم العنصر.
- [[<WelcomeBanner />]] بقت [[_jsx(WelcomeBanner, {})]]: **الدالة نفسها** من غير علامات تنصيص.

ده بالظبط سبب الحرف الكبير: الصغير بيتحوّل لاسم عنصر HTML، والكبير بيتحوّل لمتغير بيتدوّر عليه في الكود. والدوال [[jsx]] و [[jsxs]] بيرجّعوا objects بتوصف الشاشة، و React بتعمل منها عناصر DOM.

---

## ٥. اكتب الاسم بحرف صغير وشوف

**توقّع الأول:** الصندوق ده فيه نفس الـ component مرتين، مرة باسم صحيح ومرة بحرف صغير. كام كارت هيظهر؟

~~~react 130 App.jsx
function WelcomeBanner() {
  return <h2>أهلًا يا عبد الرحمن!</h2>;
}

export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <welcomeBanner />
    </main>
  );
}
~~~

واحد بس، والـ Console تحته بيقول ليه. ده اللي في الصفحة وده الكلام:

~~~text الـ DOM (Chrome 159)
<main><h2>أهلًا يا عبد الرحمن!</h2><welcomebanner></welcomebanner></main>
~~~

~~~text الـ Console
<welcomeBanner /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.
The tag <welcomeBanner> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.
~~~

React اعتبرته عنصر HTML اسمه [[welcomebanner]]، والمتصفح عمله عنصر فاضي مبيظهرش حاجة. و [[PascalCase]] يعني كل كلمة في الاسم أولها حرف كبير. وفي مشروع TypeScript، المحرر و [[npm run build]] بيرفضوه قبل ما تفتح الصفحة:

~~~text tsc
error TS2339: Property 'welcomeBanner' does not exist on type 'JSX.IntrinsicElements'.
~~~

[[IntrinsicElements]] هي لستة عناصر HTML اللي TypeScript يعرفها، والاسم ده مش فيها.

---

## ٦. كذا component في ملف واحد، بس مش جوه بعض

ينفع تحط كذا component في نفس الملف، زي [[WelcomeBanner]] و [[App]] فوق. ده مريح لما يبقوا صغيرين أو تبع بعض، ولما الملف يزحم بتنقل الواحد لملفه (درس «ملفات الـ components»). اللي **ممنوع** إنك تكتب تعريف component **جوه** component تاني.

جرّب بنفسك: الصندوق بيرسم [[App]] من جديد كل ٣ ثواني. اكتب كلمتين في الخانة الأولى واستنى، وبعدين اكتب في التانية واستنى.

~~~react 230 اكتب في الخانتين واستنى main.tsx
import { createRoot } from 'react-dom/client';

// صح: متعرّف برّه
function NoteOutside() {
  return <p>متعرّف برّه: <input /></p>;
}

let seconds = 0;

function App() {
  // غلط: متعرّف جوه App
  function NoteInside() {
    return <p>متعرّف جوه: <input /></p>;
  }

  return (
    <main>
      <p>فات {seconds} ثانية</p>
      <NoteOutside />
      <NoteInside />
    </main>
  );
}

const root = createRoot(document.getElementById('root')!);
function draw() { root.render(<App />); }
draw();
setInterval(() => { seconds += 3; draw(); }, 3000);   // كل ٣ ثواني ارسم App تاني
~~~

الخانة الأولى كلامها فاضل. التانية بتفضى كل ٣ ثواني، ولو كنت بتكتب فيها المؤشر بيخرج منها.

**ليه؟** كل مرة [[App]] بتتنادى، سطر [[function NoteInside()]] بيعمل **دالة جديدة**. و React بتعرف الـ component من الدالة نفسها، فبتقول «ده component غير اللي كان هنا»، وترمي القديم بالـ [[<input>]] اللي فيه، وتعمل واحد جديد فاضي. أما [[NoteOutside]] فدالة واحدة اتعملت مرة، فـ React عارفة إنه هو هو.

ومن غير state ولا خانات الغلطة مبتبانش، فمتستناش تشوفها: الـ linter بيمسكها لوحده (درس «VS Code و ESLint و DevTools»). ولو الابن محتاج داتا من الأب، ابعتها له props بدل ما تعرّفه جواه.

---

## ٧. components من أول الصفحة لآخرها

- **الـ root component:** أي تطبيق React بيبدأ من component واحد في الأول، غالبًا [[App]]، وكل الباقي جواه. أدوات زي Vite بتعمله لك مع المشروع.
- **مش للحاجات المتكررة بس.** الزرار component، والـ sidebar component، والصفحة كلها component، حتى لو بتتستخدم مرة واحدة. الفايدة تنظيم الكود مش إعادة الاستخدام بس.
- **الـ frameworks بتزوّد خطوة.** في المشروع اللي هتعمله الدرس الجاي، الـ HTML اللي بيوصل فاضي و React بتملاه بعد ما الـ JavaScript يتحمّل. framework زي Next.js بيعمل الـ HTML من الـ components قبل كده، فالكلام بيبان قبل ما الـ JavaScript يوصل (درس «SSR و hydration»).
- **ومش لازم الموقع كله.** مواقع كتير بتستخدم React في حتت من صفحة HTML موجودة، وساعتها فيه كذا root component بدل واحد (درس «createRoot»).

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| component | دالة اسمها بحرف كبير بترجّع JSX |
| [[<h1>...</h1>]] في [[return]] | JSX، مش string. بيتحوّل لنداء [[jsx("h1", ...)]] |
| [[{userName}]] | حط قيمة JavaScript هنا |
| [[<WelcomeBanner />]] | استخدم component، و [[/>]] قفلة الـ tag |
| حرف صغير | عنصر HTML. حرف كبير: component |
| تعريف component | برّه أي component تاني، على أول السطر في الملف |`,
          lines: [
            R`بيعرّف component اسمه [[WelcomeBanner]]: دالة JavaScript عادية بترجّع شكل حتة من الشاشة. اسمه لازم يبدأ بحرف كبير، لأن React بتعتبر أي tag بحرف صغير عنصر HTML، فـ [[<welcomeBanner />]] هيترسم tag غريب فاضي بدل ما الدالة تتنادى.`,
            R`متغير عادي جوه الدالة، بيتعمل من جديد كل مرة React تنادي الـ component. أي JavaScript ينفع يتكتب هنا قبل الـ [[return]]: حسابات، شروط، تجهيز بيانات.`,
            R`الـ component بيرجّع JSX: شكل شبه HTML مكتوب جوه JavaScript. الأقواس [[{userName}]] معناها «حط قيمة المتغير هنا»، فيظهر «أهلًا يا عبد الرحمن!». من غير الأقواس هتظهر كلمة userName نفسها كنص.`,
            R`قفلة دالة [[WelcomeBanner]].`,
            R`[[App]] هو الـ component الأساسي (الجذر) اللي ملف [[main.tsx]] بيرسمه في الصفحة، وكل الباقي بيتحط جواه. [[export default]] بتخلي ملف تاني يعمله import من غير أقواس: [[import App from './App']].`,
            R`القوس بعد [[return]] عشان الـ JSX أكتر من سطر. من غيره، لو الـ JSX بدأ في السطر اللي بعد [[return]]، JavaScript هتحط [[;]] لوحدها بعد [[return]] والدالة هترجّع [[undefined]] ومش هيظهر حاجة.`,
            R`عنصر HTML عادي (حرف صغير، فـ React بترسمه [[<main>]] في الـ DOM زي ما هو). الـ component بيرجّع حاجة واحدة من بره، فـ [[main]] شايل الاتنين اللي جواه.`,
            R`هنا بنستخدم الـ component كأنه tag: React بتنادي دالة [[WelcomeBanner]] وتحط اللي رجّعته مكانه. الـ [[/>]] معناها إن الـ tag قافل نفسه لأن مفيش حاجة جواه، و JSX بتشترط إن كل tag يتقفل.`,
            R`نفس الـ component مرة تانية: React بتناديه تاني وتعمل نسخة مستقلة. ده معنى إعادة الاستخدام: تكتب مرة وتستخدم في أي مكان.`,
            R`قفلة الـ [[main]]: كل اللي بين الفتحة والقفلة بقى جواه.`,
            R`قفلة قوس الـ JSX اللي اتفتح بعد [[return]]، والـ [[;]] بتنهي جملة الـ return.`,
            R`قفلة دالة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** الصفحة دي فيها كام [[<li>]]، وكام مرة دالة [[Slot]] بتتنادى؟ اكتب الرقمين، وبعدين شغّلها. (من قسم ٣ في الشرح)

~~~jsx
function Slot() {
  return <li>ميعاد فاضي</li>;
}
function Day() {
  return <ul><Slot /><Slot /></ul>;
}
export default function App() {
  return <main><Day /><Day /><Slot /></main>;
}
~~~`,
              done: R`كتبت رقم لكل سؤال قبل ما تشوف، وعرفت تتبّع الشجرة من [[App]] لتحت.`,
              sol: R`**٥ [[<li>]]، و [[Slot]] اتنادت ٥ مرات.** كل [[<Day />]] جواها ٢ [[Slot]]، و [[Day]] مستخدمة مرتين (٤)، وفيه [[Slot]] خامسة لوحدها في [[App]].

~~~react 170 عدّ السطور في الـ Console App.jsx
function Slot() {
  console.log('Slot');
  return <li>ميعاد فاضي</li>;
}
function Day() {
  console.log('Day');
  return <ul><Slot /><Slot /></ul>;
}
export default function App() {
  return <main><Day /><Day /><Slot /></main>;
}
~~~

~~~text الـ Console
Day
Slot
Slot
Day
Slot
Slot
Slot
~~~

- الترتيب بيقولك React ماشية إزاي: بتنادي [[Day]] الأولى، وبعدها اللي جواها، وبعدين اللي بعدها.
- **الغلطة الشائعة:** تعدّ [[<Slot />]] المكتوبة في الكود (٣) بدل اللي بتترسم (٥).
- في مشروعك هتشوف كل سطر مرتين، لأن [[main.tsx]] في قالب Vite فيه [[<StrictMode>]]: فحص للتطوير بس بينادي كل component مرتين (درس «pure components»).` },
            { lvl: "سريع", t: R`**ابني:** اكتب component اسمه [[EmptyDay]] بيرجّع [[<p>]] فيها «مفيش مواعيد النهارده»، واستخدمه جوه [[App]] **تلات مرات**: يوم الحد والاتنين والتلات. (من قسم ٢ و ٣)`,
              done: R`الشروط كلها ✓، والجملة مكتوبة في الكود مرة واحدة بس.`,
              work: { react: true, h: 220, file: "App.tsx",
                start: R`export default function App() {
  return (
    <main>
      <h3>الحد</h3>
      <h3>الاتنين</h3>
      <h3>التلات</h3>
    </main>
  );
}`,
                checks: [
                  { say: R`فيه component اسمه [[EmptyDay]] واترسم ٣ مرات`, run: R`return renders('EmptyDay') === 3` },
                  { say: R`الجملة ظاهرة ٣ مرات`, run: R`return $$('main p').filter(p => p.textContent.includes('مفيش مواعيد')).length === 3` },
                  { say: R`وكل واحدة تحت عنوان اليوم بتاعها`, run: R`return $$('h3').length === 3 && $$('h3').every(h => h.nextElementSibling && h.nextElementSibling.tagName === 'P')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return logs('error').length === 0` }
                ] },
              sol: R`~~~react 220 App.tsx
function EmptyDay() {
  return <p>مفيش مواعيد النهارده</p>;
}

export default function App() {
  return (
    <main>
      <h3>الحد</h3>
      <EmptyDay />
      <h3>الاتنين</h3>
      <EmptyDay />
      <h3>التلات</h3>
      <EmptyDay />
    </main>
  );
}
~~~

- [[EmptyDay]] متعرّف **برّه** [[App]]، والجملة مكتوبة فيه مرة واحدة. عايز تغيّرها لـ «اليوم فاضي»؟ سطر واحد والتلات أيام يتغيروا.
- **الغلطة الشائعة:** تنسخ [[<p>]] تلات مرات. الشكل واحد، بس الشرط الأول بيقع لأن مفيش component. ولو كتبته [[<emptyDay />]] مش هيظهر حاجة (قسم ٥).` },
            { lvl: "تطبيق", t: R`**صلّح الكود البايظ:** زرار الحجز مش ظاهر، ومفيش غير العنوان. فيه غلطتين: واحدة هتلاقيها في الـ Console، والتانية JavaScript ساكت عليها. (من قسم ٣ و ٥)`,
              done: R`الزرار ظاهر في الصفحة، والـ Console فاضي.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`function bookButton() {
  return
    <button>احجز دورك</button>;
}

export default function App() {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <bookButton />
    </main>
  );
}`,
                checks: [
                  { say: R`زرار «احجز دورك» ظاهر`, run: R`return $$('main button').some(b => b.textContent.trim() === 'احجز دورك')` },
                  { say: R`الزرار جاي من component اسمه [[BookButton]]`, run: R`return renders('BookButton') === 1` },
                  { say: R`مفيش [[<bookbutton>]] في الصفحة`, run: R`return !$('bookbutton')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return logs('error').length === 0` }
                ] },
              sol: R`~~~react 160 App.jsx
function BookButton() {
  return <button>احجز دورك</button>;
}

export default function App() {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <BookButton />
    </main>
  );
}
~~~

- **الأولى: الحرف الصغير.** [[<bookButton />]] بقى عنصر HTML فاضي، والـ Console قالها: [[start its name with an uppercase letter]]. لازم تتغيّر في التعريف وفي الاستخدام.
- **التانية: [[return]] لوحدها في سطر.** JavaScript بيحط [[;]] بعدها، فالدالة بترجّع [[undefined]]، و React بترسم للـ [[undefined]] ولا حاجة ومن غير أي رسالة. دي كانت مستخبية ورا الأولى: لو صلّحت الحرف بس، الزرار برضه مش هيظهر. الحل إن الـ JSX يبدأ في نفس سطر [[return]]، أو [[return (]] وبعدها السطور.` },
            { lvl: "تطبيق", t: R`**صلّح:** خانة «ملاحظات للدكتور» بتفضى لوحدها كل ثانية وانت بتكتب، مع إن محدش لمسها. شغّلها واكتب، ولاقي السبب وصلّحه من غير ما تلمس آخر ٣ سطور. (من قسم ٦)`,
              done: R`تكتب في الخانة وتستنى، والكلام بيفضل والعدّاد بيكمّل.`,
              work: { react: true, h: 170, file: "main.jsx",
                start: R`import { createRoot } from 'react-dom/client';

let waiting = 0;

function App() {
  function NotesBox() {
    return <p>ملاحظات للدكتور: <input /></p>;
  }
  return (
    <main>
      <p id="wait">مستني من {waiting} ثانية</p>
      <NotesBox />
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { waiting += 1; root.render(<App />); }, 1000);`,
                checks: [
                  { say: R`الكلام اللي في الخانة فاضل بعد رسمة تانية`, run: R`await type('input', 'حساسية بنسلين'); await wait(1300); return !!$('input') && $('input').value === 'حساسية بنسلين'` },
                  { say: R`الخانة هي نفس العنصر، مش واحد جديد`, run: R`const a = $('input'); await wait(1300); return !!a && a === $('input')` },
                  { say: R`العدّاد لسه بيزيد`, run: R`const a = text('#wait'); await wait(1300); return text('#wait') !== a` },
                  { say: R`لسه فيه component اسمه [[NotesBox]]`, run: R`return renders('NotesBox') === 1` }
                ] },
              sol: R`~~~react 170 main.jsx
import { createRoot } from 'react-dom/client';

let waiting = 0;

function NotesBox() {
  return <p>ملاحظات للدكتور: <input /></p>;
}

function App() {
  return (
    <main>
      <p id="wait">مستني من {waiting} ثانية</p>
      <NotesBox />
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { waiting += 1; root.render(<App />); }, 1000);
~~~

- التعريف اتنقل برّه [[App]]. دلوقتي [[NotesBox]] دالة واحدة طول عمر الصفحة، فـ React بتلاقي نفس الـ component في نفس المكان وتسيب الـ [[<input>]] في حاله.
- الشرط التاني بيمسك الـ [[<input>]] قبل الرسمة وبعدها ويقارنهم: في الكود البايظ كانوا عنصرين مختلفين.
- **حل بيخبّي المشكلة:** تشيل [[NotesBox]] وتكتب الـ [[<p>]] جوه [[App]] على طول. الكلام هيفضل، بس خسرت الـ component. لو محتاجه في مكانين هترجع لنفس الغلطة، وعشان كده فيه شرط عليه.` },
            { lvl: "تطبيق", t: R`**refactor:** الصفحة شغالة بس كلها في دالة واحدة. قسّمها من غير ما الشكل يتغيّر: [[PageHeader]] فيه العنوان، و [[ClinicCard]] فيه الكارت (مستخدم مرتين)، و [[PageFooter]] فيه آخر سطر. (من قسم ٦ و ٧)`,
              done: R`[[App]] بقى ٤ سطور بتتقري زي فهرس، والصفحة زي ما هي بالظبط.`,
              work: { react: true, h: 260, file: "App.tsx",
                start: R`export default function App() {
  return (
    <main>
      <header><h2>دورك</h2><p>احجز وانت في البيت</p></header>
      <section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>
      <section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>
      <footer>مفتوح من السبت للخميس</footer>
    </main>
  );
}`,
                checks: [
                  { say: R`[[PageHeader]] و [[PageFooter]] اترسموا مرة، و [[ClinicCard]] مرتين`, run: R`return renders('PageHeader') === 1 && renders('PageFooter') === 1 && renders('ClinicCard') === 2` },
                  { say: R`الصفحة نفس العناصر بنفس الترتيب`, run: R`return [...$('main').children].map(e => e.tagName).join() === 'HEADER,SECTION,SECTION,FOOTER'` },
                  { say: R`ونفس الكلام`, run: R`return text('main').replace(/\s+/g, '') === 'دورك احجز وانت في البيت عيادة النخيل أقرب ميعاد: بكرة عيادة النخيل أقرب ميعاد: بكرة مفتوح من السبت للخميس'.replace(/\s+/g, '')` }
                ] },
              sol: R`~~~react 260 App.tsx
function PageHeader() {
  return <header><h2>دورك</h2><p>احجز وانت في البيت</p></header>;
}

function ClinicCard() {
  return <section><h3>عيادة النخيل</h3><p>أقرب ميعاد: بكرة</p></section>;
}

function PageFooter() {
  return <footer>مفتوح من السبت للخميس</footer>;
}

export default function App() {
  return (
    <main>
      <PageHeader />
      <ClinicCard />
      <ClinicCard />
      <PageFooter />
    </main>
  );
}
~~~

- [[PageHeader]] و [[PageFooter]] مستخدمين مرة واحدة، وبرضه يستاهلوا: [[App]] بقى بيقول الصفحة فيها إيه، والتفاصيل في مكانها.
- الـ HTML اللي طلع هو هو، لأن الـ components مبتسيبش أثر في الصفحة (قسم ٣).
- الكارتين لسه نفس الكلام بالظبط. عشان كل واحد ياخد عيادة مختلفة محتاج تبعتله داتا: ده درس «props».` },
            { lvl: "تحدي", t: R`**اشرحها:** زميلك بيقول «React بتعمل نفس اللي [[textContent]] بتعمله، يبقى ليه أتعلمها؟». رد عليه في ٣ أو ٤ جمل بمثال من شغلكم: رقم «عدد المستنيين» ظاهر في عنوان الصفحة وفي الجنب وفي زرار. (من قسم «المشكلة»)`,
              done: R`ردّك فيه الفرق بين «خطوات» و «وصف»، ومثال على الغلطة الصامتة، ومقلتش إن React أسرع.`,
              sol: R`إجابة نموذجية:

> الاتنين في الآخر بيعدّلوا نفس الـ DOM. الفرق مين بيفتكر. مع [[textContent]] كل مرة حد يدخل أو يخرج من الطابور لازم أكتب ٣ سطور تعديل، ولو بعد شهر زوّدنا الرقم في مكان رابع ونسينا سطره، الصفحة هتعرض رقمين مختلفين ومفيش error يقولنا. مع React بكتب الشاشة مرة واحدة كوصف: هنا الرقم، وهنا الرقم. لما الرقم يتغير React بتقارن وتعدّل الأماكن دي هي.

- **ليه من غير «أسرع»؟** React بتعمل شغل زيادة (تنادي الـ components وتقارن) قبل ما تعدّل. سطر [[textContent]] واحد مكتوب صح أسرع منها. الفايدة إن الكود مبيتلخبطش لما الشاشة تكبر.
- **وإمتى زميلك عنده حق؟** صفحة فيها رقم واحد بيتغيّر في مكان واحد: سطر JavaScript كفاية (درس «إمتى framework غلط» في كورس JavaScript).` }
          ],
          sol: R`على الصفحة هتلاقي سطرين بخط عنوان كبير، الاتنين: «أهلًا يا عبد الرحمن!».

لما تغيّر الاسم: السطرين بيتغيروا مع بعض، لأن الاسم مكتوب مرة واحدة.

لما تمسح الأقواس: السطرين بيبقوا «أهلًا يا userName!»، الكلمة نفسها مش قيمتها.

لما تغيّر الاسم لـ [[welcomeBanner]] بحرف صغير: السطرين بيختفوا، والـ Console تحت الصندوق فيه تحذير من React إن الـ tag ده مش معروف، ولو قصدك component يبدأ بحرف كبير. React اعتبره عنصر HTML مش component. رجّع الحرف الكبير.

لما تعمل نفس الكلام في مشروع على جهازك (الدرس الجاي) هتلاقي حاجتين زيادة: خط أحمر في VS Code تحت الـ tag لأن TypeScript مش لاقي عنصر HTML بالاسم ده، وممكن الخط يطلع متوسّط أو بلون غريب من ملفات CSS اللي جاية مع القالب.`,
          ref: [{ t: "React: Your First Component", url: "https://react.dev/learn/your-first-component" }, { t: "React: Preserving and Resetting State (components nested in components)", url: "https://react.dev/learn/preserving-and-resetting-state#different-components-at-the-same-position-reset-state" }, { t: "React: Components and Hooks must be pure", url: "https://react.dev/reference/rules/components-and-hooks-must-be-pure" }]
        },
        {
          cmd: "npm create vite",
          title: "ابدأ مشروع جديد وافهم ملفاته",
          learn: R`تعمل مشروع React بأمر واحد، وتعرف كل ملف لازمته إيه (لأنك هتبني مشروع تاني بإيدك من ملفين)، وإمتى تبدأ بـ framework زي Next.js بدل Vite، وليه [[dist]] بيطلع صفحة بيضا لما تفتحه بدبل كليك.`,
          out: R`مشروع شغال على [[localhost:5173]] بيتحدّث وانت بتكتب، ونسخة إنتاج في [[dist]] مفتوحة بـ [[npm run preview]].`,
          pre: [{ to: "react/مقدمة React والـ Components", why: R`هتكتب الـ component اللي عملته هناك جوه المشروع` }, { to: "js/import و export", why: R`الصفحة هنا بتتحمّل module ورا module` }],
          desc: R`[[npm create vite@latest]] بيعملك مشروع React جاهز في ثواني: dev server سريع بيحدّث الصفحة وانت بتكتب، و build للإنتاج، و TypeScript لو اخترت [[react-ts]]. و Create React App اتوقف رسميًا من ٢٠٢٥، فمتبدأش بيه.

الملفات المهمة: [[index.html]] فيه [[<div id="root">]] فاضي وبيحمّل [[src/main.tsx]]، و [[src/main.tsx]] بيرسم App جواه، و [[src/App.tsx]] أول component.

وفريق React نفسه بيقول: لو بتبني تطبيق جديد للشغل ابدأ بـ framework (زي Next.js)، ولو بتتعلم الأساس أو مشروعك ليه ظروف خاصة ابدأ من الصفر بأداة build زي Vite. احنا هنا بنتعلم الأساس، فـ Vite.`,
          example: R`npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
npm run build
npm run preview`,
          try: R`اعمل المشروع، وافتح [[src/App.tsx]] وغيّر كلمة وانت الصفحة مفتوحة. وبعدين دوس على زرار العدّاد ٣ مرات وغيّر كلمة تانية: توقّع قبلها، الرقم هيفضل ولا يرجع صفر؟ وآخر حاجة [[npm run build]]، وافتح [[dist/index.html]] بدبل كليك واقرا الـ Console.`,
          deep: {
            why: R`React لوحدها مبتعرفش تقرا JSX ولا TypeScript، والمتصفح كمان. محتاج أداة تحوّل الكود وتشغّله وانت بتطوّر، وتجمّعه في ملفات صغيرة للإنتاج. Vite بيعمل الاتنين بأقل إعدادات.`,
            how: R`في التطوير ([[npm run dev]]) Vite مبيجمّعش كودك. بيقدّم كل ملف للمتصفح كـ ES module، ويحوّل TSX لـ JavaScript وقت ما المتصفح يطلبه. ولما تحفظ ملف بيبعت التعديل ده بس (HMR)، و React Fast Refresh بيحافظ على اللي المستخدم عمله، فالعداد مبيرجعش صفر.

في الـ build ([[npm run build]]) بيجمّع كل حاجة في [[dist]]: ملفات JS و CSS متصغّرة وفي اسمها hash، عشان المتصفح يكاشها، ولما الكود يتغير الاسم يتغير. و [[npm run preview]] بيشغّل [[dist]] محليًا عشان تتأكد إن الـ build سليم، مش أكتر.

متغيرات البيئة: Vite بيعرض بس اللي اسمها بيبدأ بـ [[VITE_]] جوه [[import.meta.env]]، وبيحط قيمتها في ملفات JS نفسها. يعني أي حد يفتح الموقع يقدر يقراها.

ولما المشروع يكبر، تقسيم شائع لـ [[src]]: [[components]] للقطع اللي بتتكرر، و [[pages]] للصفحات، و [[lib]] للدوال المساعدة. وأكبر من كده: قسّم حسب الـ feature ([[features/booking]] جواه كل اللي يخص الحجز). وأوامر npm نفسها بالتفصيل في تاب Node.`,
            when: R`أي مشروع React بيشتغل في المتصفح بس (SPA): لوحة أدمن، أو dashboard، أو تطبيق جوه Electron أو Capacitor، وأي وقت بتتعلم فيه. لو محتاج SEO وصفحات بتترسم على السيرفر، Next.js أنسب (تاب Next.js). ولو تطبيق موبايل، Expo (تاب «React Native و Expo»).`,
            mistakes: R`تحط secret في [[VITE_API_SECRET]] وتفتكر إنه مستخبي: هو جوه الـ JS اللي أي حد بينزّله. الأسرار مكانها السيرفر بس. وتشغّل الإنتاج بـ [[vite preview --host 0.0.0.0]]، و Vite نفسه بيقول إن preview مش معمول لسيرفر إنتاج: اعمل build وقدّم [[dist]] بـ Nginx (تاب nginx) أو استضافة static (درس «أول نشر»). وتنسى إن SPA فيها صفحات محتاجة السيرفر يرجّع [[index.html]] لأي مسار، وإلا refresh على [[/doctors/5]] يطلع 404. وتشغّل [[npm run dev]] قبل [[npm install]]: بيطلع [['vite' is not recognized]] على ويندوز، لأن Vite نفسه جوه [[node_modules]].`
          },
          teach: R`## الفكرة: ٦ أوامر، ٣ منهم مرة واحدة في عمر المشروع

أول ٣ أوامر بيعملوا المشروع وبينزّلوا اللي محتاجه، وآخر ٣ هتستخدمهم كل يوم. وبعدهم هنبني نفس المشروع بإيدينا من ملفين، عشان تشوف كل ملف في القالب جه ليه. كله اتشغّل على ويندوز 11 بـ Node 24.22 و npm 11.19، و [[create-vite]] 9.4.2 و Vite 8.4.6 و React 19.3.1 و TypeScript 7.1.2. (Vite محتاج Node من 20.19 أو من 22.12 لفوق.)

---

## ١. [[npm create vite@latest my-app -- --template react-ts]]

### من جوه لبرة

| الحتة | معناها |
|---|---|
| [[npm create vite]] | [[npm create X]] اختصار لـ «نزّل باكدج اسمها [[create-X]] وشغّلها». يعني بيشغّل [[create-vite]] |
| [[@latest]] | آخر إصدار، مش نسخة قديمة متكيّشة عندك |
| [[my-app]] | اسم الفولدر اللي هيتعمل. و [[.]] معناها الفولدر اللي انت فيه |
| [[--]] | «اللي بعدي مش لـ npm، عدّيه للأداة نفسها» |
| [[--template react-ts]] | قالب React + TypeScript. و [[react]] من غير [[-ts]] يبقى JavaScript |

~~~text الناتج
> npx
> cva my-app --template react-ts --no-interactive

create-vite v9.4.2
│
◇  Scaffolding project in C:\Users\ali\...\my-app...
│
└  Done. Now run:

  cd my-app
  npm install
  npm run dev
~~~

[[Scaffolding]] يعني «ببني الهيكل»: نسخ ملفات القالب بس، من غير ما ينزّل حاجة. وفي الترمنال العادي هيسألك أسئلة (تسطّب وتشغّل دلوقتي ولا لأ): اختار No وكمّل بالأوامر. احنا زوّدنا [[--no-interactive]] عشان ميسألش، وعشان كده ظاهرة في الناتج.

> **[[Operation cancelled]] ومفيش مشروع؟** ده طلع لنا لما شغّلنا نفس الأمر تاني والفولدر [[my-app]] موجود وفيه ملفات. غيّر الاسم، أو امسح القديم لو مش محتاجه.

### القوالب، والخيارات اللي تهمك

[[npm create vite@latest -- --help]] بيعرضهم كلهم. لـ React فيه ٤ قوالب: [[react-ts]] و [[react]] و [[react-compiler-ts]] و [[react-compiler]]. وفيه لباقي المكتبات: [[vue]] و [[svelte]] و [[solid]] و [[preact]] و [[lit]] و [[qwik]] و [[vanilla]].

| الخيار | بيعمل إيه |
|---|---|
| [[--eslint]] | يجيب ESLint بقواعد React بدل Oxlint. هنستخدمه من درس «VS Code و ESLint و DevTools» |
| [[--no-interactive]] | متسألش أي سؤال |
| [[--immediate]] | سطّب وشغّل الـ dev server على طول |
| [[--overwrite]] | امسح اللي في الفولدر الأول. **خطر** لو كتبت اسم فولدر فيه شغلك |

> **و React Compiler؟** أداة بتحسّن سرعة الرسم لوحدها وقت الـ build، وفريق React بيشجّع الكل يستخدمها، وقالب [[react-compiler-ts]] بيجيبه جاهز. احنا هنفضل على [[react-ts]] عن قصد: الدروس الجاية بتعدّ الـ components بتترسم كام مرة، والـ compiler بيغيّر العدد. شرحه وتركيبه في درس «React Compiler».

---

## ٢. الملفات اللي اتعملت

~~~text my-app
index.html            الصفحة الوحيدة، فيها <div id="root"></div>
src/main.tsx          نقطة البداية: بيرسم App جوه root
src/App.tsx           أول component
src/App.css           شكل App
src/index.css         شكل الصفحة كلها
src/assets/           صور الكود بيعملها import
public/               ملفات بتتنسخ زي ما هي (favicon.svg)
package.json          اسم المشروع والـ scripts والمكتبات
vite.config.ts        إعدادات Vite (درس «vite.config»)
tsconfig.json         إعدادات TypeScript (ومعاه tsconfig.app.json و tsconfig.node.json)
.oxlintrc.json        إعدادات Oxlint، الـ linter اللي جاي مع القالب
.gitignore            node_modules و dist مش بيترفعوا على Git
README.md
~~~

وده [[src/main.tsx]] كله:

~~~tsx src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
~~~

- [[document.getElementById('root')]]: الـ div الفاضي اللي في [[index.html]]. و [[!]] في الآخر كلام لـ TypeScript بس: «أنا متأكد إنه مش [[null]]».
- [[createRoot(...)]]: «React، الـ div ده بتاعك». و [[.render(<App />)]]: ارسم App جواه. (الاتنين بالتفصيل في درس «createRoot».)
- [[<StrictMode>]]: فحص للتطوير بس، وأول أثر هتشوفه إن كل [[console.log]] جوه component بيتطبع **مرتين**. مش باج، ومش بيحصل في نسخة الإنتاج. ليه وبيمسك إيه: درس «pure components».

> **[[.tsx]] و TypeScript:** TypeScript هو JavaScript زائد **أنواع**: كلام زي [[name: string]] معناه «دي لازم تبقى نص». المحرر بيستخدمه يعلّم على الغلط وانت بتكتب، وبيتشال كله قبل ما الكود يوصل للمتصفح. مش محتاج كورسه دلوقتي: أي نوع هيظهر في الوحدات دي هيتشرح في سطر.

### نضّف القالب قبل ما تبدأ شغلك

القالب جاي بصفحة ترحيب وألوان بتاعته، وهتلخبط شكل صفحتك (كلام متوسّط، وخلفية غامقة لو جهازك على dark). أول حاجة في كل مشروع في الكورس:

1. [[src/App.tsx]]: امسح كل اللي فيه واكتب component بتاعك.
2. [[src/App.css]] و [[src/index.css]]: فضّيهم (سيب الملفات نفسها، لأن [[main.tsx]] بيستورد [[index.css]]).
3. [[index.html]]: [[<html lang="ar" dir="rtl">]]، وغيّر [[<title>]].

---

## ٣. [[npm install]] و [[npm run dev]]

[[npm install]] (أو [[npm i]]) بيقرا [[package.json]] وينزّل كل اللي فيه في [[node_modules]]:

~~~text الناتج
added 29 packages, and audited 30 packages in 7m

9 packages are looking for funding
  run $__btnpm fund$__bt for details

found 0 vulnerabilities
~~~

٢٩ باكدج: React و React DOM و Vite و TypeScript واللي محتاجينه. (الـ 7m من نت بطيء عندنا يومها، العادي ثواني.) وبيعمل كمان [[package-lock.json]]: الإصدارات بالظبط اللي اتنزلت، عشان أي حد ينزّل نفس النسخ.

و [[npm run X]] بيشغّل الـ script اللي اسمه X في [[package.json]]:

~~~json package.json (جزء)
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "oxlint",
  "preview": "vite preview"
}
~~~

يعني [[npm run dev]] = [[vite]]:

~~~text الناتج
  VITE v8.4.6  ready in 1874 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
~~~

افتح اللينك. [[use --host to expose]] يعني السيرفر شغال على جهازك بس، وموبايلك على نفس الشبكة مش هيشوفه إلا بـ [[npm run dev -- --host]]. والترمنال بيفضل مشغول، و Ctrl+C بيقفله. ولو 5173 مشغول، Vite بياخد اللي بعده ويكتبه لك، فاقرا الرقم.

---

## ٤. [[npm run build]] و [[npm run preview]]

[[tsc -b && vite build]]: الأول [[tsc -b]] (TypeScript يفحص الأنواع في كل المشروع)، و [[&&]] معناها «لو نجح كمّل»، وبعدين [[vite build]]:

~~~text الناتج
vite v8.4.6 building client environment for production...
✓ 20 modules transformed.
dist/index.html                   0.45 kB │ gzip:  0.29 kB
dist/assets/react-CHdo91hT.svg    4.12 kB │ gzip:  2.06 kB
dist/assets/vite-BF8QNONU.svg     8.70 kB │ gzip:  1.60 kB
dist/assets/hero-CLDdwZDr.png    13.05 kB
dist/assets/index-D64VDMd1.css    4.10 kB │ gzip:  1.47 kB
dist/assets/index-BJp7vQGc.js   221.01 kB │ gzip: 69.02 kB
✓ built in 194ms
~~~

| الحاجة | معناها |
|---|---|
| [[20 modules transformed]] | ٢٠ ملف (كودك و React نفسها) اتحوّلوا |
| [[index-BJp7vQGc.js]] | كل الـ JavaScript في ملف واحد. [[BJp7vQGc]] ده الـ hash: بصمة من محتوى الملف |
| [[221.01 kB]] | حجمه بعد التصغير، ومعظمه React DOM نفسها |
| [[gzip: 69.02 kB]] | حجمه وهو بيتبعت مضغوط في الشبكة، وده اللي الزائر بينزّله فعلًا |

لو [[tsc]] لقى غلطة أنواع، الـ build بيقف. ده الفرق المهم عن [[npm run dev]] اللي مش بيفحص الأنواع: صفحة شغالة قدامك ممكن الـ build بتاعها يقع.

### الصفحة البيضا اللي كل الناس بتقع فيها

[[dist/index.html]] قدامك، فبتدوس عليه دبل كليك. **توقّع:** هيفتح؟ لأ، صفحة بيضا. وده الـ Console:

~~~text الـ Console (Chrome 159)
Access to script at 'file:///D:/assets/index-BJp7vQGc.js' from origin 'null' has been blocked by CORS policy: Cross origin requests are only supported for protocol schemes: chrome, chrome-extension, chrome-untrusted, data, http, https, isolated-app.
~~~

(قصّرنا آخر القايمة.) الـ script مكتوب [[<script type="module" crossorigin src="/assets/...">]]، والمتصفح بيمنع أي module يتحمّل من [[file://]]. ده **CORS**: قواعد «مين يقدر يجيب ملف من مين»، وصفحة من [[file://]] ملهاش عنوان يتوثق فيه، فبيقول [[origin 'null']].

ناس كتير بتقول السبب إن المسار بيبدأ بـ [[/]]. جرّبنا: غيّرنا المسارات لـ [[./assets/...]] فبقت بتشاور على الملف الصح، والصفحة لسه بيضا بنفس الرسالة. المشكلة في [[file://]] نفسه. الحل سيرفر:

~~~bash
npm run preview
~~~

بيشغّل سيرفر صغير بيقدّم [[dist]] زي ما هي على [[http://localhost:4173]]، ونفس الملفات بتشتغل. وهو للتجربة على جهازك بس، مش سيرفر إنتاج.

---

## ٥. نفس المشروع بإيدك، عشان تعرف كل ملف جه ليه

القالب فيه ١٣ حاجة. أقل مشروع React بيشتغل فيه **ملفين**:

~~~bash
mkdir by-hand
cd by-hand
npm init -y
npm install react react-dom
npm install -D vite
mkdir src
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"><title>باليد</title></head>
<body>
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
</body>
</html>
~~~

~~~jsx src/main.jsx
import { createRoot } from 'react-dom/client';

function App() {
  return <h1>أهلًا بيك في دورك</h1>;
}

createRoot(document.getElementById('root')).render(<App />);
~~~

~~~bash
npx vite
~~~

واشتغلت: العنوان ظهر، من غير [[vite.config]] ولا أي plugin. حتى الـ JSX اتحوّل، لأن Vite 8 بيفهمه لوحده. يبقى باقي ملفات القالب بتزوّد إيه؟

| الملف | من غيره إيه اللي يحصل؟ |
|---|---|
| [[vite.config.ts]] فيه [[plugins: [react()] ]] | الصفحة بتشتغل، بس كل حفظ بيعمل reload كامل (التجربة تحت) |
| [[tsconfig*.json]] و TypeScript | تكتب [[.jsx]] ومفيش فحص أنواع |
| [[src/App.tsx]] في ملف لوحده | مفيش مشكلة: تنظيم، ولازم عشان التحديث اللحظي |
| [[index.css]] و [[App.css]] | صفحة من غير شكل |
| [[.oxlintrc.json]] | مفيش حد يقولك إنك كسرت قاعدة من قواعد React |

### الـ plugin بيعمل إيه؟ قسناها

عدّاد بيزيد بالضغط، ضغطنا عليه مرتين فبقى [[2]]، وغيّرنا كلمة في [[App.jsx]] وحفظنا:

~~~text الناتج
                      العدّاد بعد الحفظ    الصفحة عملت reload؟
من غير plugin-react          0                  مرة
مع plugin-react              2                  ولا مرة
~~~

الكلمة اتغيرت في الحالتين. بس مع الـ plugin الرقم فضل زي ما هو: ده **Fast Refresh**. تخيّل إنك بتظبط آخر خطوة في فورم من ٤ خطوات، ومن غيره هترجع للأول مع كل حفظ.

### [[index.html]] هو البداية، ومكانه root المشروع

لاحظ إن [[index.html]] في فولدر المشروع نفسه، مش جوه [[public]]. Vite بيعامله زي كود: هو نقطة الدخول، وبيقرا [[<script type="module" src="/src/main.jsx">]] ويمشي وراه لباقي الملفات. والـ [[/]] في أول المسار معناها **root المشروع**: الفولدر اللي شغّلت منه [[vite]]. عايز root تاني؟ [[npx vite some/folder]]، و Vite هيدوّر على [[vite.config]] هناك كمان. وينفع كذا ملف HTML في نفس المشروع (multi-page).

---

## ٦. ليه Vite سريع، وليه لسه فيه build

زمان الأدوات (bundlers) كانت بتجمّع التطبيق كله في ملف واحد **قبل** ما تشوف أي حاجة، وكل ما المشروع يكبر تستنى أكتر. Vite لما ظهر قسّم الشغل نصين:

| | إيه هو | بيتعامل معاه إزاي في التطوير |
|---|---|---|
| **المكتبات** | React وأخواتها، نادر ما تتغيّر | بتتجهّز مرة واحدة وتتخزّن في [[node_modules/.vite/deps]] (**pre-bundling**) |
| **كودك** | ملفاتك في [[src]]، بتتغيّر كل دقيقة | كل ملف بيتحوّل ويتبعت وقت ما المتصفح يطلبه (native ES modules) |

شفناها في تاب Network على مشروع القالب: في [[npm run dev]] الصفحة عملت **٢١ طلب**، منهم [[/src/main.tsx]] و [[/src/App.tsx]] لوحدهم، و [[/node_modules/.vite/deps/react-dom_client.js]] ملف واحد جاهز. ونفس الصفحة من [[dist]] عملت **٨ طلبات** بس.

وده جواب «ليه نعمل build أصلًا طالما التطوير شغال؟»: مئات الملفات الصغيرة على جهازك مش مشكلة، بس على موبايل بشبكة ضعيفة كل import جوه import رحلة زيادة للسيرفر. فالإنتاج لسه بيتجمّع.

- **الأدوات اللي جوه:** زمان Vite كان بيستخدم أداتين (esbuild في التطوير و Rollup في الإنتاج)، وده كان بيطلّع فروق بينهم. من Vite 8 بقى فيه bundler واحد للاتنين اسمه **Rolldown**، ومحوّل واحد اسمه **Oxc**، والاتنين مكتوبين بـ Rust.
- **مين بيبني فوقه:** Nuxt و SvelteKit و Astro و React Router، و Vitest و Storybook، وحتى Laravel. فاللي هتتعلمه هنا هتقابله في أماكن كتير.
- **رايح فين** (من وثائق Vite، تجارب لسه): وضع بيجمّع في التطوير كمان للمشاريع الضخمة (full bundle mode)، و Environment API عشان الـ frameworks تشغّل نفس الكود في المتصفح والسيرفر والـ edge.

---

## ٧. framework ولا من الصفر؟

كلام react.dev الرسمي: لتطبيق جديد ابدأ بـ framework. ولو ظروفك مش راكبة على اللي موجود، أو عايز تتعلم الأساس، ابدأ من الصفر.

### الـ full-stack frameworks اللي فريق React بيرشّحها

| الـ framework | الأمر | لإيه |
|---|---|---|
| Next.js (App Router) | [[npx create-next-app@latest]] | مواقع وتطبيقات full-stack. بيستخدم كل ميزات React |
| React Router | [[npx create-react-router@latest]] | مكتبة الـ routing المشهورة، ومع Vite بتبقى framework كامل |
| Expo | [[npx create-expo-app@latest]] | تطبيقات Android و iOS وويب من كود واحد |

وكلمة full-stack متخوّفكش: التلاتة بيعرفوا يطلّعوا ملفات static ترفعها من غير سيرفر، ولو احتجت سيرفر بعدين تشغّله لصفحة صفحة من غير ما تعيد الكتابة.

### frameworks تانية لسه طالعة

**TanStack Start** (لسه Beta في وثائق React) مبني على TanStack Router، و **RedwoodSDK** جاي بحاجات كتير متسطّبة. الاتنين ماشيين في نفس الاتجاه، بس قبل ما تبني عليهم شغل اتأكد من حالة الإصدار.

### فريق React شايف الـ full-stack إزاي؟

ميزتين في React نفسها محتاجين framework عشان يشتغلوا صح:

- **Server Components:** component بيشتغل على السيرفر بس (أو وقت الـ build)، فيقرا من قاعدة البيانات على طول، وكوده ميوصلش للمتصفح أصلًا.
- **Suspense للبيانات:** تقول «لحد ما الجزء ده يجهز اعرض ده بداله»، جوه نفس شجرة الـ components.

حسب وثائق React، App Router بتاع Next.js هو أكمل تنفيذ للاتنين دلوقتي. الاتنين ليهم دروس: «Server Components» و «lazy و Suspense».

### أدوات الـ build لو هتبدأ من الصفر

| الأداة | البداية | بتتميز بإيه |
|---|---|---|
| **Vite** | [[npm create vite@latest my-app -- --template react-ts]] | إعدادات جاهزة معقولة و plugins كتير. اللي هنكمّل بيه |
| **Parcel** | [[npm install --save-dev parcel]] | من غير ملف إعدادات تقريبًا |
| **Rsbuild** | [[npx create-rsbuild --template react]] | مبني على Rspack |

(لـ React Native الأداة اسمها **Metro**، وبتيجي جاهزة مع Expo. والأمرين بتوع Parcel و Rsbuild من وثائق React، مشغّلناهمش.)

### وهتحل بنفسك إيه؟

أداة الـ build بتديك صفحة واحدة شغالة في المتصفح، والباقي عليك. دي القايمة اللي أي تطبيق بيوصلها، وفين هتتعلم كل واحدة هنا:

| المشكلة | يعني إيه | فين في الكورس |
|---|---|---|
| Routing | كل عنوان URL يفتح شاشته | درس «React Router» |
| Data fetching | تجيب بيانات من سيرفر، بحالات التحميل والخطأ والكاش | درس «useQuery» (TanStack Query). وفيه SWR و RTK Query، ولـ GraphQL: Apollo و Relay |
| Code splitting | الزائر ينزّل كود الشاشة اللي فاتحها بس | درس «lazy و Suspense» |
| طريقة الرسم | **SPA**: كله في المتصفح (اللي عندنا). **SSR**: السيرفر بيبعت HTML جاهز. **SSG**: الـ HTML بيتعمل وقت الـ build. **RSC**: Server Components | درس «SSR و hydration» |

### فكّر في framework قبل ما تبني واحد من غير ما تقصد

الفخ اللي وثائق React بتحذّر منه: تبدأ بـ Vite، وبعد شهر تزوّد router، وبعده data fetching، وبعده SSR… وفي الآخر معاك framework بتاعك انت، محدش غيرك فاهمه، ومفيش حد تسأله. لو عارف من أول يوم إنك محتاج SSR أو SSG أو Server Components، ابدأ بـ framework. ولو متأكد إنك مش هتحتاجهم (لوحة أدمن ورا login مثلًا)، Vite أبسط وأخف.

---

## ٨. حاجات تنفعك من وثائق Vite

| الحاجة | التفاصيل |
|---|---|
| المتصفحات المدعومة | في التطوير: متصفح حديث. في الإنتاج: المتصفحات اللي طلعت من حوالي نص ٢٠٢٣. وللأقدم فيه plugin رسمي: [[@vitejs/plugin-legacy]] |
| تجرّب من غير تسطيب | افتح [[vite.new/react-ts]]: نفس المشروع شغال جوه المتصفح على StackBlitz |
| قوالب المجتمع | لستة Awesome Vite على GitHub، وتنزّل قالب منها بـ [[npx tiged user/project my-project]] |
| سطر الأوامر | [[npx vite --help]] فيه كل الخيارات. أهم اتنين: [[--port 3000]] و [[--open]] (يفتح المتصفح لوحده) |
| نسخة لسه منزلتش | [[npm install -D https://pkg.pr.new/vite@SHA]] بيسطّب commit معيّن من آخر شهر. لتجربة إصلاح باج، مش لشغلك |
| تسأل فين | Discord بتاع Vite ([[chat.vite.dev]]) و GitHub Discussions |

---

## الخلاصة

| الأمر | إمتى | بيعمل إيه |
|---|---|---|
| [[npm create vite@latest my-app -- --template react-ts]] | مرة | ينسخ قالب المشروع |
| [[npm install]] | مرة (وبعد أي تغيير في المكتبات) | ينزّل [[node_modules]] |
| [[npm run dev]] | كل يوم | سيرفر تطوير بتحديث لحظي، من غير فحص أنواع |
| [[npm run build]] | قبل النشر | فحص أنواع ثم [[dist]] متصغّرة بأسامي فيها hash |
| [[npm run preview]] | بعد الـ build | يجرّب [[dist]] محليًا، مش سيرفر إنتاج |
| دبل كليك على [[dist/index.html]] | ولا مرة | صفحة بيضا بسبب CORS على [[file://]] |`,
          lines: [
            R`بيعمل مشروع جديد في فولدر [[my-app]] من قالب React + TypeScript. [[npm create vite]] بيشغّل باكدج [[create-vite]]، و [[@latest]] بيضمن آخر نسخة. الـ [[--]] معناها «اللي بعدي مش لـ npm»، فـ [[--template react-ts]] بيوصل لـ Vite؛ من غيرها npm ممكن ياخده لنفسه والقالب ميتطبقش.`,
            R`ادخل فولدر المشروع اللي اتعمل. كل أوامر [[npm]] الجاية لازم تتشغّل من الفولدر اللي فيه [[package.json]]، وإلا npm هيقولك إنه مش لاقيه.`,
            R`بينزّل كل المكتبات المكتوبة في [[package.json]] (React و Vite و TypeScript) في فولدر [[node_modules]]. القالب بيجي من غيرها، فمن غير الأمر ده [[npm run dev]] هيفشل لأن [[vite]] مش موجود.`,
            R`بيشغّل سيرفر التطوير، عادةً على [[http://localhost:5173]]. أي حفظ في ملف بيظهر في المتصفح على طول من غير refresh (HMR). ده للتطوير بس، ومبيفحصش أنواع TypeScript.`,
            R`بيجهّز نسخة الإنتاج في فولدر [[dist]]: بيفحص الأنواع بـ [[tsc]] الأول، وبعدين بيصغّر الكود ويحط hash في أسامي الملفات عشان المتصفح يكيّشها بأمان. لو فيه غلطة أنواع الـ build بيقف.`,
            R`بيشغّل سيرفر صغير بيقدّم [[dist]] اللي اتعملت (عادةً على [[localhost:4173]])، عشان تتأكد إن نسخة الإنتاج شغالة قبل ما ترفعها. مش سيرفر إنتاج حقيقي، ولازم [[npm run build]] يكون اتعمل قبله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**مراجعة:** وصّل كل ملف بشغلته من غير ما ترجع للشرح: [[index.html]] و [[src/main.tsx]] و [[src/App.tsx]] و [[public/favicon.svg]] و [[vite.config.ts]] و [[package-lock.json]]. وقول أنهي اتنين بس لازمين عشان React تشتغل. (من قسم ٢ و ٥)`,
              done: R`٦ شغلات صح، وقلت إن الأساس صفحة HTML فيها مكان، وملف بينادي [[createRoot]].`,
              sol: R`| الملف | شغلته |
|---|---|
| [[index.html]] | نقطة الدخول: فيها [[<div id="root">]] والـ [[<script>]] اللي بيحمّل [[main.tsx]] |
| [[src/main.tsx]] | بيمسك الـ div ويرسم [[App]] جواه |
| [[src/App.tsx]] | أول component، والباقي بيتفرّع منه |
| [[public/favicon.svg]] | بيتنسخ لـ [[dist]] زي ما هو وبنفس اسمه |
| [[vite.config.ts]] | إعدادات Vite: هنا plugin React اللي بيدّيك Fast Refresh |
| [[package-lock.json]] | الإصدارات بالظبط اللي اتسطّبت |

الاتنين اللازمين: [[index.html]] وملف واحد فيه الـ component و [[createRoot]] (في «بإيدك» كان [[main.jsx]]).

**الغلطة الشائعة:** تفتكر إن [[App.tsx]] اسم مقدس. ده مجرد component، و [[main.tsx]] هو اللي بيستورده بالاسم ده.` },
            { lvl: "تطبيق", t: R`**ابني:** اعمل المشروع بالقالب، ونضّفه بالتلات خطوات، وحط component [[WelcomeBanner]] من الدرس اللي فات في [[src/App.tsx]]. وبعدين اعمل build و preview. (من قسم ١ لـ ٤)`,
              done: R`الصفحة على [[localhost:4173]] فيها العنوان مرتين، من اليمين للشمال، على خلفية بيضا، وعنوان التاب اسمك.`,
              sol: R`~~~bash
npm create vite@latest welcome -- --template react-ts
cd welcome
npm install
npm run dev
~~~

~~~tsx src/App.tsx
function WelcomeBanner() {
  const userName = 'عبد الرحمن'
  return <h1>أهلًا يا {userName}!</h1>
}

export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <WelcomeBanner />
    </main>
  )
}
~~~

~~~html index.html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>أهلًا</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
~~~

و [[src/index.css]] فاضي. (و [[App.css]] ممكن تمسحه خالص، لأن محدش بقى بيستورده.)

~~~bash
npm run build
npm run preview
~~~

- لو الـ build قال [['App' is declared but its value is never read]] يبقى نسيت [[export default]].
- لو الخلفية غامقة يبقى [[index.css]] لسه فيه ستايل القالب ([[color-scheme: light dark]]).` },
            { lvl: "تطبيق", t: R`**قارن وقيس:** شغّل [[npm run dev]] على مشروع القالب وافتح تاب Network واعمل Refresh وعدّ الطلبات. وبعدين [[npm run build]] و [[npm run preview]] واعمل نفس الحاجة. اكتب جدول بالرقمين، واشرح الفرق في سطرين. (من قسم ٦)`,
              done: R`عندك رقمين، والتطوير أكبر بكتير، وعرفت تلاقي [[App.tsx]] لوحده في الأول ومتلاقيهوش في التاني.`,
              sol: R`اللي طلع عندنا على مشروع القالب من غير تعديل (Chrome 159، كاش فاضي):

~~~text الناتج
npm run dev       21 طلب    منهم /src/main.tsx و /src/App.tsx و /src/App.css
npm run preview    8 طلبات  منهم /assets/index-BJp7vQGc.js واحد فيه كل الكود
~~~

- في التطوير كل ملف طلب لوحده: كودك، و React من [[/node_modules/.vite/deps/]]، وحاجات Vite نفسه ([[/@vite/client]] اللي بيسمع التعديلات).
- في الإنتاج كل الـ JavaScript في ملف، وكل الـ CSS في ملف، والباقي صور.
- **رقمك ممكن يفرق بواحد أو اتنين** (الـ favicon، أو إضافة في المتصفح)، والمهم النسبة. وعلّم على «Disable cache» وإلا هتلاقي [[304]] ومقاسات صفر.` },
            { lvl: "تطبيق", t: R`**صلّح:** زميل بعتلك فولدر [[dist]] على فلاشة وقالك «الموقع مش شغال، صفحة بيضا». فتحته بدبل كليك وطلع أبيض فعلًا. اكتب أول ٣ حاجات تعملها بالترتيب، وجملة ترد بيها عليه. (من قسم ٤)`,
              done: R`أول خطوة عندك الـ Console مش التخمين، وعرفت تشغّله من غير ما تلمس ملف.`,
              sol: R`1. **افتح الـ Console** (F12) قبل أي حاجة. لو لقيت [[blocked by CORS policy]] و [[origin 'null']]، يبقى السبب إنه مفتوح من [[file://]]، والموقع غالبًا سليم.
2. **شغّله من سيرفر.** من جوه مشروعه [[npm run preview]]. ولو معاك [[dist]] بس من غير المشروع: [[npx --yes serve dist]] وافتح اللينك اللي بيطبعه.
3. **لو لسه أبيض من السيرفر**، ساعتها فيه مشكلة بجد: اقرا الرسالة الجديدة في الـ Console (درس «createRoot» فيه أشهرهم).

الرد: «الموقع مش بيتفتح بدبل كليك لأن المتصفح بيمنع ملفات الـ module من [[file://]]. شغّله بـ [[npm run preview]] أو ارفعه على استضافة وهيفتح».

**الغلطة الشائعة:** تروح تحط [[base: './']] في الإعدادات. جرّبناها: المسارات بتتصلّح والصفحة بتفضل بيضا بنفس رسالة CORS.` },
            { lvl: "تحدي", t: R`**اختار وبرّر:** لكل مشروع، Vite ولا Next.js ولا Expo؟ وجملة ليه. (١) لوحة استقبال لعيادة، بـ login ومحدش برّه يشوفها. (٢) موقع للصالون لازم يطلع في Google وكل خدمة ليها صفحة. (٣) تطبيق موبايل للمرضى على Android و iPhone. (٤) انت بتتعلم React. (من قسم ٧)`,
              done: R`٤ اختيارات، وكل سبب مربوط بحاجة في المشروع نفسه مش «ده الأشهر».`,
              sol: R`| المشروع | الاختيار | ليه |
|---|---|---|
| لوحة استقبال ورا login | **Vite** | محركات البحث مش هتشوفها، والموظف بيفتحها مرة ويسيبها. مش محتاج HTML من السيرفر، والنشر ملفات static |
| موقع الصالون | **Next.js** | كل صفحة خدمة محتاجة HTML جاهز فيه الكلام لمحركات البحث ولأول زيارة سريعة، وممكن كله يطلع static |
| تطبيق المرضى | **Expo** | Vite بيطلّع صفحات ويب. Expo بيطلّع تطبيقات Android و iOS بـ React |
| بتتعلم | **Vite** | أقل حاجات بينك وبين React: مفيش routing ولا سيرفر تفهمهم الأول |

**لو اخترت Vite للصالون** الموقع هيشتغل، بس انت اللي هتركّب router وطريقة تطلّع HTML لكل صفحة. ده «framework من غير ما تقصد».` }
          ],
          sol: R`أول ما تحفظ [[App.tsx]] الكلمة بتتغير في المتصفح من غير reload. والعدّاد **فضل ٣**: ده Fast Refresh، بيبدّل كود الـ component ويحافظ على اللي المستخدم عمله.

بعد [[npm run build]] هتلاقي [[dist/index.html]]، وجوه [[dist/assets]] ملفات زي [[index-BJp7vQGc.js]] (حوالي 220kB، و 69kB بعد gzip في القالب الفاضي) و [[index-D64VDMd1.css]]، وجنبهم الصور اللي عملتلها import. الـ hash بيتغير بس لما محتوى الملف يتغير، فالمتصفح يقدر يكيّش الملف. والملفات اللي في [[public]] (زي [[favicon.svg]]) بتتنسخ زي ما هي من غير hash.

ودبل كليك على [[dist/index.html]] طلّع صفحة بيضا، والـ Console قال [[blocked by CORS policy]]: المتصفح بيمنع ملفات الـ module من [[file://]]. افتحها بـ [[npm run preview]] (على 4173) وهي نفسها هتشتغل.`,
          ref: [{ t: "React: Creating a React App", url: "https://react.dev/learn/creating-a-react-app" }, { t: "React: Build a React app from Scratch", url: "https://react.dev/learn/build-a-react-app-from-scratch" }, { t: "Vite: Getting Started", url: "https://vite.dev/guide/" }, { t: "Vite: Why Vite", url: "https://vite.dev/guide/why" }, { t: "Vite: Troubleshooting (CORS error on file://)", url: "https://vite.dev/guide/troubleshooting#built-file-does-not-work-because-of-cors-error" }, { t: "React blog: Sunsetting Create React App", url: "https://react.dev/blog/2025/02/14/sunsetting-create-react-app" }],
          ci: [
            { os: ['ubuntu'], sh: 'bash', timeout: 240, run: R`cd "$(mktemp -d)" && npm create vite@latest my-app -- --template react-ts --no-interactive >/dev/null && cd my-app && npm install >/dev/null 2>&1 && npm run build && ls dist && grep -o 'type="module" crossorigin' dist/index.html`, expect: ['modules transformed', 'index.html', 'type="module" crossorigin'] }
          ]
        },
        {
          cmd: "VS Code و ESLint و DevTools",
          title: "جهّز شغلك: المحرر، و ESLint بقواعد React، و React DevTools",
          learn: R`تخلّي المحرر يمسك أغلاط React وانت بتكتب، وتقرا رسالة ESLint سطر سطر، وتظبط شكل الكود لوحده عند الحفظ، وتسطّب React DevTools وتعرف بتوريك إيه.`,
          out: R`[[npm run lint]] بيقع على component متعرّف جوه component، وبيقولك السطر واسم القاعدة، وبعد التصليح بيعدّي.`,
          pre: [{ to: "react/npm create vite", why: R`هتشتغل على المشروع اللي عملته هناك` }, { to: "react/مقدمة React والـ Components", why: R`الغلطة اللي ESLint هيمسكها هنا جرّبتها هناك بإيدك` }, { to: "js/ESLint و Prettier", why: R`الأداتين نفسهم من الأول: ملف الإعدادات، و [[--fix]]، وليه مبيتخانقوش` }],
          desc: R`تلات أدوات هتشتغل معاك كل يوم:
• **ESLint** ومعاه [[eslint-plugin-react-hooks]]: الباكدج الرسمية من فريق React اللي بتفحص «قواعد React» في كودك من غير ما تشغّله. القواعد دي بتمسك أغلاط الشاشة نفسها مبتقولش عليها.
• **Prettier**: بيظبط شكل الكود (مسافات وفواصل) عند الحفظ، فمحدش بيفكّر فيه.
• **React DevTools**: إضافة للمتصفح بتزوّد تاب Components. تاب Elements بيوريك الـ HTML، ودي بتوريك الـ components اللي عملته والـ props بتاعتها.

والمحرر أي واحد تحبه. الكورس بيستخدم VS Code.`,
          example: R`npm create vite@latest dork -- --template react-ts --eslint
cd dork
npm install
npm run lint
npx eslint src/App.tsx
npx prettier --check .
npx prettier --write .`,
          try: R`اعمل المشروع بـ [[--eslint]]، واكتب في [[src/App.tsx]] component متعرّف جوه [[App]] (زي اللي في الشرح)، وافتح الصفحة: شغالة عادي. قبل ما تشغّل [[npm run lint]] قول: هيطلع كام مشكلة، وعلى أنهي سطر؟ وبعدها صلّحها لحد ما يعدّي.`,
          deep: {
            why: R`أغلاط React الصعبة مبتطلّعش رسالة. component متعرّف جوه component بيشتغل ٩ أيام من ١٠، وفي العاشر المستخدم يقولك «الكلام اللي كتبته راح». الـ linter بيقرا الكود نفسه ويلاقي الشكل الغلط قبل ما يوصل لحد. و DevTools للنص التاني: الكود شكله صح، بس الـ component واصله قيمة غير اللي في دماغك.`,
            how: R`ESLint بيحوّل الملف لشجرة (كل كلمة وقوس عقدة)، وكل قاعدة بتدوّر في الشجرة على شكل معيّن. وعشان الملفات TypeScript، [[typescript-eslint]] هي اللي بتقرا الـ syntax بتاعها، وبعدها قواعد React بتشتغل. ومن النسخة ٦ لفوق، [[eslint-plugin-react-hooks]] جواها كمان تحليل React Compiler: بيفهم إن [[BranchCard]] دي component بيتعمل وقت الرسم، مش بيدوّر على نص.

كل قاعدة ليها درجة: [[error]] بيخلي الأمر يخرج بكود 1 (فالـ CI يقف)، و [[warn]] بيطبع بس ويخرج بـ 0.

و React DevTools بتتصل بنسخة React اللي في الصفحة وتقرا منها الشجرة، عشان كده بتشتغل على أي موقع مبني بـ React مش مشروعك بس.`,
            when: R`ESLint في كل مشروع من أول يوم، وفي الـ CI قبل الـ merge. Prettier لو فيه أكتر من واحد بيكتب (أو انت بعد شهرين). React DevTools أول ما تسأل «الـ component ده واصله إيه؟» أو «الحتة دي في الصفحة جاية من أنهي component؟».`,
            mistakes: R`تسكّت القاعدة بـ [[// eslint-disable-next-line]] بدل ما تفهمها: دي أغلاط بتبان عند المستخدم بعدين. وتفتكر إن [[npm run dev]] شغال يعني مفيش مشكلة: لا بيشغّل ESLint ولا بيفحص الأنواع. وتنسخ إعدادات قديمة [[.eslintrc.json]] من الإنترنت في مشروع جديد: ESLint 10 مبيقراهاش. وتزوّد [[--force]] لـ npm لما يقولك [[ERESOLVE]]: الرسالة بتقولك مين مش راكب على مين، اقراها الأول.`
          },
          teach: R`## المشكلة: غلطة والصفحة شغالة

في درس «مقدمة React» شفت إن component متعرّف جوه component بيمسح كلام المستخدم. بس بص على ده:

~~~tsx src/App.tsx
export default function App() {
  function BranchCard() {
    return <h2>عيادة النخيل</h2>
  }

  return (
    <main>
      <BranchCard />
    </main>
  )
}
~~~

الصفحة سليمة، والـ Console فاضي، و [[npm run build]] بيعدّي. الغلطة مش هتبان غير لما حد يحط [[<input>]] جوه الكارت بعد شهر. محتاج حد يقرا الكود نفسه. الحد ده هو ESLint، وعلى نفس الملف قال:

~~~text npm run lint
src/App.tsx
  8:8  error  Error: Cannot create components during render

Components created during render will reset their state each time they are created. Declare components outside of render.

   6 |   return (
   7 |     <main>
>  8 |       <BranchCard />
     |        ^^^^^^^^^^ This component is created during render
   9 |     </main>

> 2 |   function BranchCard() {
    |   ^^^^^^^^^^^^^^^^^^^^^^^
> 3 |     return <h2>عيادة النخيل</h2>
> 4 |   }
    | ^^^^ The component is created during render here

  react-hooks/static-components

✖ 1 problem (1 error, 0 warnings)
~~~

(قصّرنا سطور المسار المكررة.) هنركّبه، ونقرا الرسالة دي حتة حتة.

---

## ١. المحرر

**VS Code** من أشهر المحررات، وعليه إضافات لكل اللي تحت. غيره مستخدم كتير في مجتمع React: **WebStorm** (معمول لـ JavaScript، وجاي بأغلب الحاجات دي جواه)، و **Sublime Text** (بيفهم JSX و TypeScript)، و **Vim**. لو واخد على واحد منهم كمّل بيه.

اللي يهم مش الاسم، يهم إن المحرر يعمل حاجتين:

| الميزة | بتعمل إيه | في VS Code |
|---|---|---|
| **Linting** | خط أحمر تحت الغلطة وانت بتكتب | إضافة ESLint الرسمية ([[dbaeumer.vscode-eslint]]) |
| **Formatting** | يظبط شكل الكود عند الحفظ | إضافة Prettier ([[esbenp.prettier-vscode]]) |

---

## ٢. ESLint بقواعد React

### مشروع جديد: كلمة واحدة زيادة

~~~bash
npm create vite@latest dork -- --template react-ts --eslint
cd dork
npm install
npm run lint
~~~

[[--eslint]] بيجيب نفس القالب، بس بـ ESLint و [[eslint-plugin-react-hooks]] متظبطين، و [[npm run lint]] بيشغّل [[eslint .]]. على القالب الفاضي مبيطبعش حاجة ويخرج بكود 0: يعني مفيش مشاكل. **ده الأمر اللي هنبدأ بيه «دورك».**

### مشروع موجود من غير ESLint

لو مشروعك معمول من غير الكلمة دي (زي [[my-app]] من الدرس اللي فات)، هتسطّبه بإيدك. أول محاولة عندنا وقعت، والرسالة دي هتقابلها كتير فتعالى نقراها:

~~~bash
npm install -D eslint typescript-eslint eslint-plugin-react-hooks
~~~

~~~text الناتج (الجزء المهم)
npm error code ERESOLVE
npm error Found: typescript@7.1.2
npm error Could not resolve dependency:
npm error peer typescript@">=4.8.4 <6.1.0" from typescript-eslint@8.77.0
~~~

بالعربي: «[[typescript-eslint]] محتاجة TypeScript أقل من 6.1، وانت عندك 7.1». المحلل اللي ESLint بيقرا بيه TypeScript لسه مدعمش TypeScript 7 (ديسمبر ٢٠٢٦). ولو بصيت في [[package.json]] بتاع قالب [[--eslint]] هتلاقي Vite نفسه مثبّت [[typescript: ~6.0.3]] للسبب ده. فنعمل زيه:

~~~bash
npm install -D typescript@~6.0.3 eslint typescript-eslint eslint-plugin-react-hooks
~~~

ركّبت و [[found 0 vulnerabilities]]، والـ build لسه شغال بعدها. [[-D]] يعني «أدوات تطوير، مش هتوصل للزائر». وبعدين ملف الإعدادات:

~~~js eslint.config.js
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommended, reactHooks.configs.flat.recommended],
  },
])
~~~

- [[globalIgnores(['dist'])]]: متفحصش ناتج الـ build، ده مش كود كتبته.
- [[files]]: القواعد دي على ملفات [[.ts]] و [[.tsx]] في أي فولدر.
- [[tseslint.configs.recommended]]: بيخلي ESLint يفهم TypeScript، ومعاه قواعد عامة (زي متغير متعرّف ومش مستخدم).
- [[reactHooks.configs.flat.recommended]]: القواعد الرسمية بتاعة React.

وفي [[package.json]] غيّر سطر الـ script لـ [["lint": "eslint ."]].

> صفحة «Editor Setup» في react.dev لسه بتذكر [[eslint-config-react-app]]. دي باكدج تبع Create React App اللي اتوقف. المهم في كلامهم هو الجزء التاني: «شغّل كل قواعد [[eslint-plugin-react-hooks]]»، وده اللي عملناه.

### اقرا الرسالة

ارجع للناتج اللي في الأول:

| الحتة | معناها |
|---|---|
| [[8:8]] | سطر ٨، حرف ٨. وفي الترمنال اللي جوه VS Code اضغط Ctrl وانت بتدوس على المسار يفتحلك المكان |
| [[error]] | الأمر هيخرج بكود 1، فأي CI هيقف |
| [[Cannot create components during render]] | إيه الغلط |
| [[Components created during render will reset their state…]] | ليه غلط. والـ state هي اللي الـ component فاكره (زي كلام الخانة) |
| [[> 8]] و [[> 2]] | المكانين: فين اتستخدم، وفين اتعرّف |
| [[react-hooks/static-components]] | اسم القاعدة. انسخه وابحث بيه: كل قاعدة ليها صفحة على react.dev |

التصليح إن [[BranchCard]] تطلع برّه [[App]]:

~~~tsx src/App.tsx
function BranchCard() {
  return <h2>عيادة النخيل</h2>
}

export default function App() {
  return (
    <main>
      <BranchCard />
    </main>
  )
}
~~~

~~~text الناتج
npx eslint .   قبل: 1 problem، كود الخروج 1
npx eslint .   بعد: مفيش ناتج، كود الخروج 0
~~~

### القواعد كلها، والـ preset اللي بيجمعها

[[eslint-plugin-react-hooks]] بتفحص **Rules of React**: القواعد اللي React بتعتمد عليها عشان ترسم صح. الـ preset اللي اسمه [[recommended]] بيشغّل ١٦ قاعدة في النسخة 7.1.1 اللي عندنا. متحفظهمش، كل واحدة هتقابلها في درسها:

| القاعدة | بتمسك إيه |
|---|---|
| [[rules-of-hooks]] | [[useState]] وأخواتها جوه [[if]] أو loop |
| [[exhaustive-deps]] | قيمة ناقصة من قايمة الـ dependencies (دي [[warn]]) |
| [[static-components]] | component بيتعمل وقت الرسم |
| [[immutability]] | تعديل props أو state في مكانها |
| [[purity]] | [[Math.random()]] أو [[Date.now()]] وقت الرسم |
| [[globals]] | تعديل متغير برّه الـ component وقت الرسم |
| [[refs]] | قراية أو كتابة ref وقت الرسم |
| [[set-state-in-render]] و [[set-state-in-effect]] | تغيير state في مكان يعمل رسم ورا رسم |
| [[error-boundaries]] | [[try/catch]] حوالين JSX بدل Error Boundary |
| [[use-memo]] و [[preserve-manual-memoization]] | استخدام غلط لـ [[useMemo]] |
| [[incompatible-library]] و [[unsupported-syntax]] | حاجات React Compiler بيعدّيها من غير ما يحسّنها (الاتنين [[warn]]) |
| [[config]] و [[gating]] | إعدادات React Compiler نفسه |

> فيه قواعد منهم جاية من تحليل React Compiler، وبتشتغل حتى لو مش مركّبه. ولما واحدة منهم تطلع في مشروع قديم مش لازم توقف كل حاجة: معناها إن الـ compiler هيعدّي الـ component ده ويحسّن الباقي، فصلّحهم على مهلك.

قايمة react.dev فيها قاعدة زيادة اسمها [[component-hook-factories]]. هي موجودة جوه الباكدج، بس الـ preset في 7.1.1 مش بيشغّلها.

### flat config ولا legacy؟

[[eslint.config.js]] اسمه **flat config**، وهو الوحيد اللي ESLint 10 بيقراه. مشاريع قديمة لسه فيها [[.eslintrc.json]] (اسمه legacy). الباكدج فيها النوعين، والأسامي بتلخبط:

| المشروع | تكتب إيه (7.1.1) |
|---|---|
| [[eslint.config.js]] | [[reactHooks.configs.flat.recommended]] |
| [[.eslintrc.json]] على ESLint قديم | [["extends": ["plugin:react-hooks/recommended"] ]] |

في مقال React 19.2 (والباكدج وقتها نسخة 6) مكتوب إن المشاريع القديمة تغيّر لـ [[recommended-legacy]]. فتّشنا في 7.1.1 والاسم ده **مش موجود**: [[configs]] فيها [[recommended]] و [[recommended-latest]] و [[flat]] بس، و [[recommended]] من غير [[flat]] هو اللي بالشكل القديم. لو لقيت مقال بيقول غير كده، شوف كاتبه على أنهي نسخة.

### و Oxlint اللي جاي مع القالب العادي؟

من غير [[--eslint]]، القالب بيجيب **Oxlint**: linter أسرع مكتوب بـ Rust، وواخد نفس قواعد React. شغّلناه على نفس الملف الغلط:

~~~text npx oxlint (نسخة 1.99.0)
src/App.tsx:8:8: warning react(static-components): Cannot create components during render
~~~

لقاها، بس **[[warning]]**، والأمر خرج بكود 0، يعني الـ CI كان هيعدّيها. مش عيب فيه، دي درجته الافتراضية، وتقدر ترفعها في [[.oxlintrc.json]]:

~~~json .oxlintrc.json (جزء)
"rules": {
  "react/rules-of-hooks": "error",
  "react/static-components": "error"
}
~~~

احنا اخترنا ESLint لأن وثائق React بتشرح القواعد دي بيه، ولأنك هتلاقيه في أغلب المشاريع الموجودة. وفي مشروع كبير الـ lint فيه بطيء، Oxlint اختيار محترم.

---

## ٣. Prettier: الشكل يتظبط لوحده

الملف ده صح ومفيهوش باج، بس شكله يتعب:

~~~tsx قبل
export default function App() {
    const name = "عيادة النخيل"
  return <main><h1   className="title">{ name }</h1><p>كشف ومتابعة</p></main>;
}
~~~

~~~bash
npm install -D prettier
npx prettier --check src/App.tsx
npx prettier --write src/App.tsx
~~~

[[--check]] قال [[Code style issues found in the above file. Run Prettier with --write to fix.]] وخرج بكود 1، و [[--write]] عدّل الملف:

~~~tsx بعد
export default function App() {
  const name = "عيادة النخيل";
  return (
    <main>
      <h1 className="title">{name}</h1>
      <p>كشف ومتابعة</p>
    </main>
  );
}
~~~

### يشتغل عند الحفظ في VS Code

1. افتح Quick Open بـ [[Ctrl+P]] (على الماك [[Cmd+P]])، والصق [[ext install esbenp.prettier-vscode]]، ودوس Enter.
2. افتح الأوامر بـ [[Ctrl+Shift+P]] واكتب [[settings]] ودوس Enter.
3. في خانة البحث اكتب [[format on save]] وعلّم عليها.

دي خطوات وثائق React بالظبط. ولو سألك عن الـ default formatter اختار Prettier. ولو ESLint عندك فيه قواعد شكل وبتتخانق مع Prettier، [[eslint-config-prettier]] بتقفلها (درس «ESLint و Prettier» في كورس JavaScript). وفي الـ CI بتشغّل [[prettier --check .]]: يرفض الـ PR من غير ما يعدّل.

---

## ٤. React DevTools

### التسطيب

- **Chrome و Edge و Firefox:** إضافة رسمية اسمها «React Developer Tools» من متجر المتصفح (اللينكات التلاتة في صفحة المرجع تحت). بعدها افتح أي صفحة مبنية بـ React و [[F12]]، هتلاقي تابين جداد: **Components** و **Profiler** (التاني لقياس السرعة، درس «Profiler»).
- **Safari وأي متصفح تاني:** نسخة لوحدها من npm. [[npm install -g react-devtools]]، وبعدين شغّل [[react-devtools]]، وحط [[<script src="http://localhost:8097"></script>]] أول حاجة في [[<head>]] واعمل Refresh. وامسح السطر ده قبل النشر.
- **React Native:** أداة مدمجة اسمها React Native DevTools بنفس الميزات (لنسخ أقدم من 0.76 استخدم النسخة اللي فوق).

لو مش مسطّبها، React نفسها بتفكّرك. السطر ده بيطلع في Console أي مشروع في التطوير:

~~~text الـ Console
Download the React DevTools for a better development experience: https://react.dev/link/react-devtools
~~~

### بتوريك إيه

Elements بيوريك [[<section>]] و [[<h2>]]. تاب Components بيوريك [[App]] وتحته [[BranchCard]] و [[BranchCard]]، ولما تختار واحد بتشوف الـ **props** بتاعته (القيم اللي الأب بعتها له) والـ **state** (اللي هو فاكره)، وتقدر **تعدّلهم** من هناك. وفي أول التاب فوق زرار تدوس عليه وبعدين تدوس على أي حتة في الصفحة، فيوديك للـ component بتاعها.

> الجزء ده من وثائق React، والإضافة نفسها مش متسطّبة في معملنا. والتجربة اللي تحت انت اللي هتعملها عندك.

**تجربة: غيّر الشاشة من غير ما تلمس الكود.** حط الملف ده في [[src/App.tsx]]:

~~~tsx src/App.tsx
function BranchCard({ name }: { name: string }) {
  return <h2>فرع {name}</h2>
}

export default function App() {
  return (
    <main>
      <BranchCard name="عيادة النخيل" />
      <BranchCard name="صالون ورد" />
    </main>
  )
}
~~~

[[({ name }: { name: string })]] معناها «الـ component بياخد قيمة اسمها name، ونوعها نص» (شرحها في درس «props»). افتح تاب Components، واختار [[BranchCard]] الأول، وغيّر قيمة [[name]]. **قبلها توقّع:** الكارت التاني هيتغير؟ والملف على الديسك؟

الكارت الأول بس يتغير، والملف زي ما هو، ولما تعمل Refresh يرجع الاسم القديم: انت غيّرت القيمة اللي في ذاكرة الصفحة، مش الكود. ومتجرّبهاش من تاب Elements وتقول «نفس الحاجة»: هناك بتعدّل نص في الـ DOM من ورا React، وهنا بتقول لـ React «القيمة بقت كده» وهي بترسم.

الصندوق ده فيه نفس الفكرة من غير الإضافة: الخانة بره React خالص، وبتغيّر الـ prop، والـ component بيترسم بالقيمة الجديدة:

~~~react 210 غيّر الـ prop من الخانة main.tsx
import { createRoot } from 'react-dom/client';

function BranchCard({ name }: { name: string }) {
  console.log('BranchCard اترسم والاسم:', name);
  return <h2>فرع {name}</h2>;
}

const root = createRoot(document.getElementById('root')!);
function draw(name: string) { root.render(<BranchCard name={name} />); }
draw('عيادة النخيل');

// الخانة دي بتلعب دور DevTools: عنصر عادي بره React
const knob = document.createElement('input');
knob.value = 'عيادة النخيل';
knob.addEventListener('input', () => draw(knob.value));
document.body.append(knob);
~~~

---

## الخلاصة

| الأداة | بتجاوب على | الأمر أو المكان |
|---|---|---|
| ESLint و [[eslint-plugin-react-hooks]] | «كودي كاسر قاعدة من قواعد React؟» | [[npm run lint]] |
| Prettier | «شكل الكود موحّد؟» | [[npx prettier --check .]] و [[--write]] |
| TypeScript | «ببعت النوع الصح؟» | [[npm run build]]، وخطوط VS Code الحمرا |
| React DevTools | «الـ component ده واصله إيه؟» | تاب Components |`,
          lines: [
            R`مشروع جديد من قالب React + TypeScript، و [[--eslint]] بيبدّل Oxlint بـ ESLint ومعاه [[eslint-plugin-react-hooks]] متظبطة، ويثبّت TypeScript على 6.0 عشان المحلل بتاع ESLint يفهمه.`,
            R`ادخل فولدر المشروع. كل اللي جاي بيتشغّل من هنا.`,
            R`بينزّل كل حاجة مكتوبة في [[package.json]]، ومنها ESLint والـ plugins.`,
            R`بيشغّل [[eslint .]] على المشروع كله. من غير ناتج = مفيش مشاكل، ولو فيه [[error]] الأمر بيخرج بكود 1.`,
            R`نفس الفحص على ملف واحد بس، أسرع وانت شغال عليه.`,
            R`بيقول أنهي ملفات شكلها مش متظبط، من غير ما يعدّل حاجة. مناسب للـ CI. ([[npx]] هينزّل Prettier أول مرة لو مش متسطّب في المشروع.)`,
            R`بيعدّل شكل كل الملفات. اعمل commit قبلها أول مرة، عشان تشوف هو غيّر إيه بـ [[git diff]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** من غير ما تشغّل، كام مشكلة ESLint هيلاقيها في الملف ده، وكل واحدة على أنهي سطر وبأنهي قاعدة من الجدول؟ (من «القواعد كلها»)

~~~tsx src/App.tsx
const branch = 'عيادة النخيل'
let visits = 0

function Header() {
  return <h1>دورك</h1>
}

export default function App() {
  visits = visits + 1
  return <main><Header /><p>زيارة رقم {visits}</p></main>
}
~~~`,
              done: R`قلت رقم وسطر لكل مشكلة، وعرفت إن واحدة منهم مش من قواعد React أصلًا.`,
              sol: R`مشكلتين:

~~~text npx eslint . (المهم منه)
1:7  error  'branch' is assigned a value but never used          @typescript-eslint/no-unused-vars
9:3  error  Error: Cannot reassign variables declared outside of the component/hook
            react-hooks/globals
✖ 2 problems (2 errors, 0 warnings)
~~~

- **سطر ١:** [[branch]] متعرّف ومحدش بيستخدمه. دي قاعدة TypeScript عامة، ملهاش علاقة بـ React.
- **سطر ٩:** [[visits]] متغير برّه الـ component، والـ component بيزوّده وهو بيترسم. React ممكن تنادي [[App]] أي عدد مرات، فالرقم مش هيبقى عدد الزيارات. (في التطوير مع StrictMode بيزيد باتنين.) رقم زي ده مكانه السيرفر.
- [[Header]] سليم: متعرّف برّه [[App]]. لو عدّيته مشكلة، ارجع لدرس «مقدمة React».` },
            { lvl: "تطبيق", t: R`**صلّح بعد ما تقرا الرسالة:** ده كود «تذكرة الدور»، و ESLint قال عليه:

~~~text npx eslint .
2:29  error  Error: Cannot call impure function during render
      $__btMath.random$__bt is an impure function. Calling an impure function can produce unstable results
      that update unpredictably when the component happens to re-render.
      react-hooks/purity
~~~

[[impure]] يعني كل مرة تناديها بترجّع حاجة مختلفة. شغّل الصندوق وبص على الرقم كام ثانية، وصلّحه عشان الرقم يثبت من أول ما الصفحة تفتح. (من قسم ٢)`,
              done: R`رقم التذكرة ثابت مهما الصفحة اترسمت، والعدّاد اللي تحته لسه بيزيد.`,
              work: { react: true, h: 170, file: "main.jsx",
                start: R`import { createRoot } from 'react-dom/client';

let seconds = 0;

function Ticket() {
  const ticket = Math.floor(Math.random() * 900) + 100;
  return <h2 id="ticket">دورك رقم {ticket}</h2>;
}

function App() {
  return (
    <main>
      <Ticket />
      <p id="wait">مستني من {seconds} ثانية</p>
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { seconds += 1; root.render(<App />); }, 1000);`,
                checks: [
                  { say: R`فيه رقم من ٣ خانات في التذكرة`, run: R`return /\d{3}/.test(text('#ticket'))` },
                  { say: R`الرقم مبيتغيرش بعد رسمتين`, run: R`const a = text('#ticket'); await wait(2300); return text('#ticket') === a` },
                  { say: R`العدّاد لسه بيزيد`, run: R`const a = text('#wait'); await wait(1300); return text('#wait') !== a` },
                  { say: R`الرقم لسه عشوائي، مش مكتوب بإيدك`, run: R`return /Math\.random/.test(src)` }
                ] },
              sol: R`~~~react 170 main.jsx
import { createRoot } from 'react-dom/client';

let seconds = 0;
const ticket = Math.floor(Math.random() * 900) + 100;

function Ticket() {
  return <h2 id="ticket">دورك رقم {ticket}</h2>;
}

function App() {
  return (
    <main>
      <Ticket />
      <p id="wait">مستني من {seconds} ثانية</p>
    </main>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);
setInterval(() => { seconds += 1; root.render(<App />); }, 1000);
~~~

- السحبة العشوائية بقت **برّه** الـ component، فبتحصل مرة واحدة لما الملف يتحمّل. و [[Ticket]] بيقرا الرقم بس، فكل رسمة بتطلّع نفس الكلام.
- **الغلطة الشائعة:** تحط السطر جوه [[App]] بدل [[Ticket]]. اتنقل، بس لسه بيشتغل مع كل رسمة.
- لو كل تذكرة في الصفحة محتاجة رقم لوحدها، الرقم يبقى state (الوحدة الجاية) أو ييجي من السيرفر. هنا تذكرة واحدة، فالحل ده كفاية.` },
            { lvl: "تطبيق", t: R`**ابني:** في مشروعك زوّد script اسمه [[check]] بيشغّل بالترتيب: ESLint، وبعده Prettier من غير تعديل، وبعده الـ build، ويقف عند أول حاجة تقع. جرّبه والمشروع سليم، وبعدين كسّر قاعدة وجرّبه تاني. (من قسم ٢ و ٣)`,
              done: R`[[npm run check]] بيخرج 0 والمشروع سليم، ومع component متعرّف جوه component بيقف قبل الـ build وبيخرج 1.`,
              sol: R`~~~json package.json (جزء)
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "format": "prettier --write .",
  "check": "npm run lint && prettier --check . && npm run build",
  "preview": "vite preview"
}
~~~

~~~text الناتج والمشروع سليم
> eslint .
Checking formatting...
All matched files use Prettier code style!
> tsc -b && vite build
✓ 16 modules transformed.
✓ built in 240ms
~~~

- [[&&]] هي اللي بتوقّف: الأمر التاني مبيشتغلش غير لو الأول خرج بـ 0. لو كتبت [[;]] في bash كلهم هيشتغلوا، وكود الخروج هيبقى بتاع الأخير بس، فالغلطة تعدّي.
- **أول تشغيل عندنا وقع عند Prettier** على ٧ ملفات من القالب نفسه (القالب مكتوب من غير [[;]]). شغّلنا [[npm run format]] مرة، وعملنا له commit لوحده، وبعدها عدّى.
- ليه الترتيب ده؟ الأسرع الأول: لو فيه غلطة هتعرفها في ثانية بدل ما تستنى الـ build.` },
            { lvl: "تحدي", t: R`**دوّر بنفسك:** افتح صفحة القاعدة [[static-components]] على react.dev، ولاقي الشكل الغلط **التاني** اللي بتمسكه (غير component متعرّف جوه component)، واكتب بكلامك ليه نفس المشكلة وإيه حلّه. (من «اقرا الرسالة»)`,
              done: R`لاقيت المثال، وشرحته في جملتين، وحلّك بيختار بين components موجودة مش بيعمل واحد جديد.`,
              sol: R`الشكل التاني: تختار الـ component وقت الرسم بس **تعمله** هناك:

~~~tsx غلط
function BranchBadge({ type }: { type: string }) {
  const Badge = type === 'clinic'
    ? () => <span>عيادة</span>
    : () => <span>صالون</span>
  return <Badge />
}
~~~

كل [[() => ...]] دي دالة جديدة مع كل رسمة، فـ React بتشوف component جديد كل مرة، زي بالظبط لو كتبته [[function]] جوه. الحل إن الاتنين يتعرّفوا برّه، وجوه تختار بينهم بس:

~~~tsx صح
function ClinicBadge() { return <span>عيادة</span> }
function SalonBadge() { return <span>صالون</span> }

function BranchBadge({ type }: { type: string }) {
  const Badge = type === 'clinic' ? ClinicBadge : SalonBadge
  return <Badge />
}
~~~

الاختيار وقت الرسم مسموح. العمل وقت الرسم هو الممنوع. والصفحة هنا: [[https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components]].` }
          ],
          sol: R`مشكلة **واحدة**، على سطر [[<BranchCard />]] (مكان الاستخدام)، وتحتها في نفس الرسالة سطر التعريف. القاعدة [[react-hooks/static-components]]، والأمر خرج بكود 1:

~~~text الناتج (آخر سطرين)
react-hooks/static-components
✖ 1 problem (1 error, 0 warnings)
~~~

بعد ما تطلّع [[BranchCard]] برّه [[App]]، [[npm run lint]] مبيطبعش غير اسم الأمر، وده معناه مفيش مشاكل. والصفحة شكلها متغيّرش لا قبل ولا بعد، وده المقصود: الـ linter مسك حاجة الشاشة مكانتش هتقولها.`,
          ref: [{ t: "React: Editor Setup", url: "https://react.dev/learn/editor-setup" }, { t: "React: React Developer Tools", url: "https://react.dev/learn/react-developer-tools" }, { t: "React: eslint-plugin-react-hooks", url: "https://react.dev/reference/eslint-plugin-react-hooks" }, { t: "React: static-components", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components" }, { t: "React 19.2: eslint-plugin-react-hooks v6", url: "https://react.dev/blog/2025/10/01/react-19-2#eslint-plugin-react-hooks" }, { t: "React tutorial: React Developer Tools", url: "https://react.dev/learn/tutorial-tic-tac-toe#react-developer-tools" }],
          ci: [
            { os: ['ubuntu'], sh: 'bash', timeout: 300, run: R`cd "$(mktemp -d)" && npm create vite@latest dork -- --template react-ts --eslint --no-interactive >/dev/null && cd dork && npm install >/dev/null 2>&1 && npm run lint >/dev/null && echo "template ok"
printf 'export default function App() {\n  function BranchCard() {\n    return <h2>x</h2>\n  }\n  return <BranchCard />\n}\n' > src/App.tsx
npm run lint; echo "exit $?"`, expect: ['template ok', 'react-hooks/static-components', 'exit 1'] }
          ]
        },
        {
          cmd: "JSX",
          title: "قواعد كتابة الـ HTML جوه JavaScript",
          learn: R`تاخد HTML جاهز وتحوّله لـ JSX من غير ولا رسالة حمرا، وتعرف الأقواس [[{ }]] بتشتغل فين، وتكتب CSS بـ [[className]] و [[style]] وتعرف كل واحدة إمتى.`,
          out: R`كارت فرع كامل من HTML حقيقي (label و input و أيقونة SVG) شغال في React والـ Console فاضي.`,
          pre: [{ to: "react/مقدمة React والـ Components", why: R`هناك اتقال JSX بيتحوّل لإيه، وليه الحرف الكبير` }],
          desc: R`JSX شكله HTML بس هو JavaScript: كل tag بيتحول لنداء دالة بيرجع object. عشان كده ليه ٣ قواعد: عنصر واحد من برا، وكل tag لازم يتقفل حتى [[<img />]]، وأغلب الأسامي camelCase زي [[onClick]] و [[className]] بدل [[class]].

أي JavaScript بتحطه بين [[{ }]]: متغير، أو حساب، أو نداء دالة. بس لازم يبقى expression (حاجة ليها قيمة)، فـ [[if]] و [[for]] مينفعوش جوه.

والشكل بييجي من مكانين: [[className]] مع ملف CSS للشكل الثابت، و [[style={{ ... }}]] للقيمة اللي بتتحسب من الداتا بس.`,
          example: R`type User = { name: string; avatar: string; isAdmin: boolean }
function Profile({ user }: { user: User }) {
  const initials = user.name.slice(0, 2).toUpperCase()
  return (
    <>
      <img src={user.avatar} alt={user.name} className="avatar" />
      <label htmlFor="bio">Bio</label>
      <textarea id="bio" defaultValue="" />
      <p style={{ color: 'gray', fontSize: 14 }}>{initials}</p>
      {user.isAdmin ? <span>Admin</span> : null}
    </>
  )
}`,
          try: R`في الصندوق اللي في قسم «المثال كله سطر سطر»: غيّر [[className]] لـ [[class]] وشوف الـ Console. وبعدين اكتب [[{user}]] بدل [[{initials}]] جوه الـ [[<p>]]، واقرا الـ error. قبل كل واحدة قول: الصفحة هتفضل شغالة ولا لأ؟`,
          flag: "script",
          deep: {
            why: R`بدل ما تكتب الـ HTML في ملف والمنطق في ملف تاني وتربطهم بـ ids، JSX بيخلي شكل الـ component ومنطقه في مكان واحد، و TypeScript بيفحص الاتنين مع بعض: prop غلط أو متغير مش موجود بيطلع error وانت بتكتب.`,
            how: R`Vite بيحوّل كل tag لنداء دالة: [[<img src={a} />]] بتبقى [[jsx('img', { src: a })]] من [[react/jsx-runtime]]، عشان كده مش محتاج [[import React]] في كل ملف. النتيجة object عادي فيه [[type]] و [[props]]. و JSX حاجة و React حاجة: JSX طريقة كتابة، وفيه مكتبات تانية بتستخدمها من غير React.

ليه [[className]]؟ لأن الـ attributes بتبقى أسامي خانات في object، و [[class]] كلمة محجوزة في JavaScript، واسم الخاصية في الـ DOM نفسه [[className]]. ونفس الكلام لـ [[htmlFor]]. و [[style]] بياخد object مش string، والأسماء camelCase، والرقم بيتزوّد عليه [[px]] إلا في الخصائص اللي ملهاش وحدة زي [[opacity]] و [[lineHeight]] و [[zIndex]].

وجوه [[{ }]]: النصوص والأرقام بتظهر، و [[null]] و [[undefined]] و [[false]] و [[true]] مبيظهروش، والـ array بتتعرض عناصرها ورا بعض. وأي نص بيتعمله escape لوحده، فلو المستخدم كتب [[<script>]] هيظهر كنص ومش هيشتغل. الاستثناء [[dangerouslySetInnerHTML]] (درس «dangerouslySetInnerHTML»).`,
            when: R`في كل component. والتعليق جوه JSX بيتكتب [[{/* كده */}]] لأن [[//]] هيظهر كنص. ولو معاك HTML كبير جاهز (تصميم أو أيقونات)، محوّل زي [[transform.tools/html-to-jsx]] بيعمل التبديلات المملة، وانت بتراجع.`,
            mistakes: R`ترجّع عنصرين جنب بعض من غير Fragment ([[Adjacent JSX elements must be wrapped]]). وتعرض object مباشرة [[{user}]] بدل خاصية منه. وتنسى تقفل [[<input>]] أو [[<br>]]. وتكتب [[if]] جوه [[{ }]]، والصح ternary أو تحسب القيمة قبل الـ return في متغير. وتكتب [[src="{user.avatar}"]] بعلامات تنصيص حوالين الأقواس: كده بعتّ النص نفسه. وتحط كل الشكل في [[style]]: مفيهاش [[:hover]] ولا media queries.`
          },
          teach: R`## ليه الشكل والمنطق في مكان واحد؟

اتعلمت تفصل: HTML في ملف، و CSS في ملف، و JavaScript في ملف. وده كان منطقي لما الصفحة كلام ثابت والـ JavaScript بتزوّد حركة. لكن في تطبيق زي الحجز، **المنطق هو اللي بيقرر الـ HTML**: الزرار «احجز» ولا «محجوز»؟ الكارت فيه علامة «مفتوح» ولا لأ؟ فلو الاتنين في ملفين، كل تعديل بتعمله مرتين وبتنسى واحدة.

React بتقسم بطريقة تانية: مش HTML لوحده و JS لوحده، لأ: **زرار الحجز لوحده** (شكله ومنطقه)، و**القايمة الجانبية لوحدها**. اللي ليه علاقة ببعض بيتغيّر مع بعض، واللي ملوش علاقة مبيتلمسش.

JSX هو اللي بيخليك تكتب الشكل جوه الـ JavaScript. وأحسن طريقة تتعلم قواعده إنك تاخد HTML سليم وتلزقه وتشوف إيه اللي هيزعل.

---

## ١. حوّل HTML حقيقي لـ JSX

ده HTML سليم ١٠٠٪، شغال في أي صفحة:

~~~html كارت الفرع: HTML
<h2 class="name">فرع المعادي</h2>
<label for="phone">الموبايل</label>
<input id="phone" type="tel" maxlength="11">
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="teal" stroke-width="2" stroke-linecap="round"><path d="M4 12l5 5L20 6"/></svg>
~~~

لزقناه جوه [[return (...)]] زي ما هو في مشروع Vite 8.4، وصلّحنا رسالة رسالة.

### القاعدة ١: عنصر واحد من برا

أول رسالة، والصفحة كلها مغطّيها شاشة خطأ:

~~~text Vite
[PARSE_ERROR] Adjacent JSX elements must be wrapped in an enclosing tag.
 4 │     <label for="phone">الموبايل</label>
   │     ┬
   │ Help: Did you want a JSX fragment $__bt<>...</>$__bt?
~~~

[[Adjacent]] يعني جنب بعض. كل tag بيتحوّل لنداء دالة بيرجّع object، و [[return]] بترجّع **قيمة واحدة**، زي ما مينفعش تكتب [[return a b]]. الحل تلفّهم في عنصر: [[<section>]] لو ليه معنى، أو [[<>...</>]] (اسمه **Fragment**) لو مش عايز عنصر زيادة في الصفحة. احنا هنلفّ بـ [[<section class="branch" style="border: 1px solid teal; padding: 12px">]].

### القاعدة ٢: كل tag لازم يتقفل

~~~text Vite
[PARSE_ERROR] Expected corresponding JSX closing tag for 'input'.
 6 │       <input id="phone" type="tel" maxlength="11">
   │        ──┬──
   │          ╰──── Opened here
 8 │     </section>
   │       ───┬───
   │          ╰───── Expected $__bt</input>$__bt
~~~

HTML بيسامح: [[<input>]] و [[<img>]] و [[<br>]] ملهمش قفلة، و [[<li>]] ممكن تسيبها مفتوحة. JSX لأ. اللي ملوش محتوى بيتقفل في نفسه: [[<input ... />]].

### القاعدة ٣: أغلب الأسامي camelCase

دلوقتي الكود بيتحوّل، والـ Console فيه ٥ رسايل بنفس الشكل:

~~~text الـ Console
Invalid DOM property $__btclass$__bt. Did you mean $__btclassName$__bt?
Invalid DOM property $__btfor$__bt. Did you mean $__bthtmlFor$__bt?
Invalid DOM property $__btmaxlength$__bt. Did you mean $__btmaxLength$__bt?
Invalid DOM property $__btstroke-width$__bt. Did you mean $__btstrokeWidth$__bt?
Invalid DOM property $__btstroke-linecap$__bt. Did you mean $__btstrokeLinecap$__bt?
~~~

الـ attributes بتبقى **أسامي خانات في object**، وبتتقري كمتغيرات. اسم المتغير مينفعش فيه شرطة، ولا يبقى كلمة محجوزة زي [[class]] و [[for]]. فاتكتبوا camelCase بأسامي الـ DOM نفسها. والرسالة بتقولك الاسم الصح، فانسخه.

والغريب إن الصفحة طلعت صح برضه: React 19 حطت [[class="name"]] في الـ HTML. بس متسيبهاش: [[npm run build]] بيقع عليها ([[Property 'class' does not exist on type ... Did you mean 'className'?]]).

### والـ [[style]] مش نص

الرسالة السادسة وقّعت الصفحة خالص:

~~~text الـ Console
The $__btstyle$__bt prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX.
~~~

[[style]] بتاخد object. وده الكارت بعد ما بقى صفر رسايل:

~~~react 190 كارت الفرع: JSX App.tsx
export default function App() {
  return (
    <section className="branch" style={{ border: '1px solid teal', padding: 12 }}>
      <h2 className="name">فرع المعادي</h2>
      <label htmlFor="phone">الموبايل</label>{' '}
      <input id="phone" type="tel" maxLength={11} />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="teal" strokeWidth="2" strokeLinecap="round">
        <path d="M4 12l5 5L20 6" />
      </svg>
    </section>
  );
}
~~~

ارجّع أي سطر لشكله القديم في «عدّل وجرّب» وشوف رسالته. و [[{' '}]] مسافة مكتوبة بإيدك: JSX بيرمي السطر الجديد والمسافات اللي بين عنصرين على سطرين، فلو عايز مسافة بينهم قولها.

> **HTML كبير؟** فيه محوّلات بتعمل التبديلات دي ([[transform.tools/html-to-jsx]] اللي وثائق React بترشّحه). استخدمها، بس لازم تفهم الناتج عشان تصلّحه.

---

## ٢. [[{ }]]: شباك على JavaScript

### نص ثابت بعلامات تنصيص، وقيمة بأقواس

| الكتابة | بتبعت إيه |
|---|---|
| [[className="avatar"]] | النص [[avatar]] حرفيًا |
| [[src={photo}]] | قيمة المتغير [[photo]] |
| [[maxLength={11}]] | الرقم 11 |

### مكانين بس

الأقواس بتشتغل في مكانين: **جوه الـ tag كنص** ([[<h1>{name}</h1>]])، و**بعد [[=]] على طول** ([[src={photo}]]). الاتنين دول غلط:

~~~react 150 اقرا الـ Console والصفحة App.tsx
const photo = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"%3E%3Ccircle cx="20" cy="20" r="20" fill="teal"/%3E%3C/svg%3E';

export default function App() {
  return (
    <main>
      <img src={photo} alt="صح" width={40} />
      <img src="{photo}" alt="غلط: الأقواس جوه علامات تنصيص" width={40} />
    </main>
  );
}
~~~

الصورة التانية بتدوّر على ملف اسمه حرفيًا [[{photo}]]، ومش هيلاقيه، ومفيش أي رسالة من React لأن ده نص سليم. والغلطة التانية [[<{tag}>]]: اسم الـ tag نفسه مينفعش يبقى جوه أقواس، ودي بتطلع خطأ كتابة. لو محتاج tag متغيّر حطه في متغير أول حرف فيه كبير: [[const Tag = 'h2']] وبعدها [[<Tag>...</Tag>]].

### نادي دالة جوه الأقواس

أي expression ينفع: حساب، أو دالة جاهزة، أو دالة انت كاتبها:

~~~react 150 App.tsx
const visit = new Date('2027-01-14T17:30:00');

function formatVisit(date: Date) {
  return date.toLocaleString('ar-EG', { weekday: 'long', hour: 'numeric', minute: '2-digit' });
}

export default function App() {
  const price = 300;
  return (
    <main>
      <h3>ميعادك: {formatVisit(visit)}</h3>
      <p>الكشف {price} جنيه، ومع التحليل {price + 150}</p>
    </main>
  );
}
~~~

ركّز في [[{formatVisit(visit)}]]: قوسين الدالة موجودين، فاللي بيتحط هو **ناتجها**. لو كتبت [[{formatVisit}]] تبقى بعتّ الدالة نفسها، و React هتقول [[Functions are not valid as a React child]] ومش هتعرض حاجة.

### [[{{ }}]] مش رمز جديد

القوس اللي برّه معناه «هنا JavaScript»، واللي جوه object عادي. أوضح لما تكتبهم على سطور:

~~~react 170 object فيه الكلام والشكل App.tsx
const branch = {
  name: 'صالون ورد',
  theme: { backgroundColor: '#fde8ef', color: '#8a1c4a' },
};

export default function App() {
  return (
    <div style={branch.theme}>
      <h3>{branch.name}</h3>
      <p style={
        {
          fontWeight: 'bold',
          margin: 0
        }
      }>أول ميعاد فاضي: ٤ العصر</p>
    </div>
  );
}
~~~

[[style={branch.theme}]] قوس واحد لأن الـ object موجود في متغير. و [[style={{ ... }}]] قوسين لأنك كتبت الـ object في مكانه. وده اللي بيخلي JSX بسيط: كل الترتيب والتجميع بتعمله بـ JavaScript العادي.

### إيه بيظهر وإيه لأ

| القيمة | بتظهر؟ |
|---|---|
| [[{'نص'}]] و [[{5}]] | آه |
| [[{0}]] | آه، بيظهر [[0]] |
| [[{true}]] و [[{false}]] و [[{null}]] و [[{undefined}]] | لأ، ومفيش error |
| [[{[1, 2, 3]}]] | العناصر ورا بعض: [[123]] |
| [[{user}]] وهو object | لأ، والصفحة بتقع (قسم ٦) |

---

## ٣. الشكل: [[className]] ولا [[style]]؟

### ملف CSS و [[className]]

[[className]] زي [[class]] في HTML بالظبط، والقواعد في ملف CSS عادي. React مبتفرضش طريقة للـ CSS. في Vite بتعمل import للملف من الـ component وخلاص:

~~~react 190 App.tsx
import './App.css';

export default function App() {
  return (
    <article className="branch">
      <h3>عيادة النخيل</h3>
      <span className="badge">مفتوح دلوقتي</span>
    </article>
  );
}
//// App.css
.branch { border: 1px solid #cdd9d6; border-radius: 14px; padding: 16px; max-width: 300px; }
.branch:hover { border-color: #0b7a6f; }
.branch h3 { margin: 0 0 8px; }
.badge { background: #dff3ee; color: #0b5c53; padding: 2px 10px; border-radius: 99px; font-size: 14px; }
~~~

[[import './App.css']] من غير [[from]]: «حمّل الملف ده»، مش «هات منه حاجة». وخد بالك: القواعد دي بتتطبق على **الصفحة كلها** مش على الـ component ده بس، فاسم زي [[.title]] ممكن يتخانق مع component تاني. (في مشروع من غير أداة build، بتحط [[<link rel="stylesheet">]] في [[index.html]] عادي.)

### [[style]]: للقيمة اللي جاية من الداتا

~~~react 200 نسبة الحجز من الداتا، والباقي CSS App.tsx
import './App.css';

const booked = 14;
const total = 20;

export default function App() {
  return (
    <main>
      <p>اتحجز {booked} من {total}</p>
      <div className="track">
        <div className="fill" style={{ width: (booked / total) * 100 + '%' }} />
      </div>
    </main>
  );
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; max-width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; }
~~~

عرض الشريط محدش يعرفه وهو بيكتب الـ CSS، فمكانه [[style]]. اللون والاستدارة معروفين من الأول، فمكانهم [[className]]. ده كلام وثائق React: [[style]] للقيم اللي مش معروفة مقدمًا بس، والباقي classes أكفأ. وكمان [[style]] مفيهاش [[:hover]] ولا media queries.

### الرقم بيبقى [[px]]… إلا لما ميبقاش

**توقّع:** الـ object ده فيه ٤ أرقام. كام واحد هياخد [[px]]؟

~~~react 150 بص على الـ Console App.tsx
export default function App() {
  return (
    <div id="box" style={{ width: 200, opacity: 0.5, lineHeight: 2, zIndex: 3 }}>
      كارت باهت
    </div>
  );
}

// بنقرا الـ HTML بعد ما React ترسمه
setTimeout(() => console.log(document.querySelector('#box')!.getAttribute('style')), 100);
~~~

~~~text الـ Console
width: 200px; opacity: 0.5; line-height: 2; z-index: 3;
~~~

واحد بس. React بتزوّد [[px]] على الأرقام، **إلا** في الخصائص اللي مالهاش وحدة أصلًا: [[opacity]] و [[lineHeight]] و [[zIndex]] و [[fontWeight]] و [[flexGrow]] وأخواتهم. ولو عايز وحدة تانية اكتبها نص: [[padding: '1rem']].

### class بشرط، وكذا class

[[className]] نص، فلو عايز class يتزوّد بشرط ابني النص بـ JavaScript:

~~~react 190 App.tsx
import './App.css';

const slots = { four: 'محجوز', five: 'فاضي' };

export default function App() {
  const isBooked = slots.four === 'محجوز';
  const isLast = true;
  return (
    <main>
      <p className={'slot ' + (isBooked ? 'booked' : '')}>٤:٠٠</p>
      <p className={['slot', !isBooked && 'booked', isLast && 'last'].filter(Boolean).join(' ')}>٥:٠٠</p>
    </main>
  );
}
//// App.css
.slot { border: 1px solid #0b7a6f; border-radius: 8px; padding: 8px 14px; max-width: 160px; margin: 0 0 8px; }
.booked { background: #eceff0; border-color: #b9c4c2; color: #6a7775; text-decoration: line-through; }
.last { border-style: dashed; }
~~~

- الأول شرط واحد: [[slot booked]] أو [[slot ]].
- التاني لما الشروط تكتر: array فيها الأسامي، و [[filter(Boolean)]] بيشيل اللي طلع [[false]]، و [[join(' ')]] بيلزق الباقي. طلعوا [[slot booked]] و [[slot last]].

ولو ده بيتكرر في كل حتة، فيه مكتبة صغيرة اسمها [[classnames]] وثائق React بتذكرها: [[cn('slot', { booked: isBooked, last: isLast })]].

---

## ٤. خصائص هتقابلها

### [[hidden]]

[[<p hidden>]] العنصر موجود في الـ DOM ومش ظاهر، لا للعين ولا لقارئ الشاشة. وبتقبل قيمة: [[<p hidden={!isOpen}>]]. الفرق بينها وبين إنك متعرضش العنصر أصلًا في درس «conditional rendering».

### [[data-*]] و [[aria-*]]: الشرطة بتفضل

دول الاستثناء من camelCase، بيتكتبوا زي HTML: [[data-branch="maadi"]] و [[aria-label="إغلاق"]].

~~~react 130 App.tsx
export default function App() {
  return <button data-branch="maadi" aria-label="احجز في فرع المعادي">احجز</button>;
}

setTimeout(() => console.log(document.querySelector('button')!.dataset.branch), 100);
~~~

[[data-*]] بيعلّق نص على العنصر، والكود اللي بره React (اختبار، أو أداة إحصائيات) يقراه بـ [[dataset]]. جوه React نادر ما تحتاجه: الـ component عارف الداتا بتاعته من الـ props والـ state، فميخزنهاش في الـ DOM ويرجع يقراها.

### SVG جوه JSX

كل عناصر SVG شغالة: [[<svg>]] و [[<path>]] و [[<circle>]] و [[<linearGradient>]] وغيرهم، بنفس القاعدة: [[stroke-width]] بقت [[strokeWidth]]، و [[text-anchor]] بقت [[textAnchor]]. واللي فيها [[:]] كمان: [[xlink:href]] بقت [[xlinkHref]] (قديمة، و [[href]] لوحدها بتكفي في المتصفحات الحديثة). ولأن الأيقونة بقت JSX، تاخد لونها من الداتا:

~~~react 150 App.tsx
function Tick({ color }: { color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      <path d="M4 12l5 5L20 6" />
    </svg>
  );
}

export default function App() {
  return <p><Tick color="teal" /> اتأكد الحجز <Tick color="crimson" /></p>;
}
~~~

### «React does not recognize the ... prop»

~~~text الـ Console
React does not recognize the $__btisOpen$__bt prop on a DOM element. If you intentionally want it to appear in the DOM as a custom attribute, spell it as lowercase $__btisopen$__bt instead. If you accidentally passed it from a parent component, remove it from the DOM element.
~~~

معناها: حطيت على عنصر HTML خاصية ملهاش معنى عند المتصفح. أسبابها الأربعة:

| السبب | الحل |
|---|---|
| عدّيت كل الـ props لعنصر بـ [[<div {...props}>]]، ومنهم واحدة بتاعتك | خد اللي يخصك الأول: [[const { isOpen, ...rest } = props]]، وبعدها [[<div {...rest}>]] (درس «props») |
| عايز تعلّق داتا على العنصر | [[data-open="true"]] |
| خاصية جديدة في المتصفح و React لسه متعرفهاش | اكتبها بحروف صغيرة كلها |
| كتبت الـ component بحرف صغير | [[<MyButton />]] مش [[<myButton />]] |

---

## ٥. المثال كله سطر سطر

~~~react 230 App.tsx
type User = { name: string; avatar: string; isAdmin: boolean };

function Profile({ user }: { user: User }) {
  const initials = user.name.slice(0, 2).toUpperCase();
  return (
    <>
      <img src={user.avatar} alt={user.name} className="avatar" />
      <label htmlFor="bio">Bio</label>
      <textarea id="bio" defaultValue="" />
      <p style={{ color: 'gray', fontSize: 14 }}>{initials}</p>
      {user.isAdmin ? <span>Admin</span> : null}
    </>
  );
}

const circle = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40"%3E%3Ccircle cx="20" cy="20" r="20" fill="teal"/%3E%3C/svg%3E';

export default function App() {
  return <Profile user={{ name: 'sara', avatar: circle, isAdmin: true }} />;
}
~~~

- [[type User = {...}]]: TypeScript بس. بيوصف شكل الـ object: [[name]] نص، و [[avatar]] نص (لينك الصورة)، و [[isAdmin]] صح أو غلط.
- [[({ user }: { user: User })]]: الـ component بياخد object واحد (الـ props) و [[{ user }]] بتطلّع منه خانة [[user]]، واللي بعد [[:]] نوعها. التفاصيل في درس «props».
- [[slice(0, 2)]] بتاخد أول حرفين: [[sa]]، و [[toUpperCase()]] بتكبّرهم: [[SA]]. أي حساب مكانه هنا قبل الـ [[return]]، مش جوه الـ JSX.
- [[<>]]: عايزين نرجّع ٥ حاجات من غير [[<div>]] زيادة.
- [[htmlFor="bio"]]: بتربط الـ label بالعنصر اللي [[id]] بتاعه [[bio]]، فلو ضغطت على كلمة Bio المؤشر يروح للخانة.
- [[defaultValue]]: قيمة أولى والمتصفح يمسك الباقي (الفرق بينها وبين [[value]] في درس «controlled input»).
- [[{user.isAdmin ? <span>Admin</span> : null}]]: مفيش [[if]] جوه [[{ }]]، لأن [[{ }]] بتاخد **expression** (حاجة ليها قيمة) و [[if]] جملة. فبنستخدم الـ ternary: [[شرط ? لو صح : لو غلط]]. و [[null]] معناها «متعرضش حاجة».

وده اللي وصل للمتصفح (قسمناه سطور، ومن غير لينك الصورة):

~~~text الناتج (Chrome)
<img alt="sara" class="avatar" src="...">
<label for="bio">Bio</label>
<textarea id="bio"></textarea>
<p style="color: gray; font-size: 14px;">SA</p>
<span>Admin</span>
~~~

React رجّعت [[className]] لـ [[class]]، و [[htmlFor]] لـ [[for]]، و [[fontSize: 14]] لـ [[font-size: 14px]]. ومفيش أي عنصر حوالين الكل: الـ Fragment مبيظهرش.

---

## ٦. الـ error اللي هتشوفه كتير: Objects are not valid

اكتب [[{user}]] بدل [[{initials}]] في الصندوق اللي فوق. الصفحة كلها بتختفي، والرسالة:

~~~text الـ Console
Objects are not valid as a React child (found: object with keys {name, avatar, isAdmin}). If you meant to render a collection of children, use an array instead.
~~~

React بتعرف ترسم نص ورقم وعناصر و arrays منهم، لكن object عادي مش عارفة تحوّله لإيه. والرسالة بتقولك الـ object فيه إيه ([[keys {name, avatar, isAdmin}]])، فتعرف هو مين. الحل تختار الخانة: [[{user.name}]]. ونفس الرسالة مع [[Date]]: حوّله لنص الأول، زي [[formatVisit]].

---

## الخلاصة

| HTML | JSX | ليه |
|---|---|---|
| [[class]] و [[for]] | [[className]] و [[htmlFor]] | كلمتين محجوزين |
| [[maxlength]] و [[stroke-width]] | [[maxLength]] و [[strokeWidth]] | أسامي خانات في object |
| [[data-x]] و [[aria-x]] | زي ما هما | استثناء قديم |
| [[style="font-size: 14px"]] | [[style={{ fontSize: 14 }}]] | object، camelCase، والرقم px إلا في اللي من غير وحدة |
| [[<img>]] | [[<img />]] | أي tag لازم يتقفل |
| أكتر من عنصر | [[<>...</>]] | الـ return قيمة واحدة |
| [[if]] | [[? :]] أو متغير قبل الـ return | [[{ }]] بتاخد expression بس |`,
          lines: [
            R`بيوصف شكل بيانات المستخدم لـ TypeScript: الاسم والصورة نصوص، و [[isAdmin]] صح أو غلط. لو حد بعت user ناقصه حاجة، المحرر هيعلّم عليه قبل ما تشغّل.`,
            R`component بياخد prop اسمها [[user]]. الـ [[{ user }]] destructuring: بنطلّع [[user]] من object الـ props على طول بدل ما نكتب [[props.user]] كل مرة.`,
            R`حساب JavaScript عادي قبل الـ [[return]]: أول حرفين من الاسم بحروف كبيرة. بيتحسب من جديد في كل render، فلو الاسم اتغير الحروف تتغير معاه.`,
            R`القوس عشان الـ JSX على كذا سطر؛ من غيره JavaScript هتحط [[;]] بعد [[return]] وترجّع [[undefined]].`,
            R`Fragment: الـ component بيرجّع حاجة واحدة من بره، و [[<>]] بيلم الصورة والـ label والباقي من غير ما يضيف [[div]] زيادة في الـ DOM (اللي ممكن يبوّظ تنسيق flex أو grid).`,
            R`الأقواس [[{user.avatar}]] بتحط قيمة JavaScript في الـ attribute بدل نص ثابت. [[className]] بدل [[class]] لأن [[class]] كلمة محجوزة في JavaScript، والـ [[/>]] لازم لأن JSX مبتقبلش [[<img>]] من غير قفلة زي HTML.`,
            R`[[htmlFor]] بدل [[for]] (برضه كلمة محجوزة)، وبتطلع في الـ DOM [[for="bio"]]: بتربط الـ label بالعنصر اللي [[id]] بتاعه [[bio]]، فالضغط على الكلمة يحط الـ focus في الخانة وقارئ الشاشة يقرا اسمها.`,
            R`[[defaultValue]] قيمة أولى بس، وبعدها المتصفح هو اللي ماسك النص اللي بيتكتب (uncontrolled). لو كتبت [[value=""]] من غير [[onChange]] الخانة هتتقفل ومحدش يقدر يكتب فيها، و React هتطلع warning.`,
            R`[[style]] في JSX بياخد object مش نص: القوس الأول معناه «JavaScript جاي»، والتاني هو الـ object نفسه. أسامي الخصائص camelCase ([[fontSize]] مش [[font-size]])، و [[14]] هنا بتطلع [[14px]]. (مش كل رقم: [[opacity]] و [[lineHeight]] بيفضلوا من غير وحدة.)`,
            R`مفيش [[if]] جوه JSX لأن المكان ده مستني قيمة مش جملة، فبنستخدم [[? :]]: لو أدمن اعرض الـ span، غير كده [[null]] اللي React مبترسمش منها حاجة.`,
            R`قفلة الـ Fragment: كل اللي جواه اترسم من غير عنصر زيادة.`,
            R`قفلة قوس الـ JSX اللي بعد [[return]].`,
            R`قفلة الـ component [[Profile]].`
          ],
          practice: [
            { lvl: "تطبيق", t: R`**صلّح الكود البايظ:** ده HTML متلزّق جوه component. شغّله واقرا، وصلّح لحد ما الكارت يظهر والـ Console يبقى فاضي. (من قسم ١)`,
              done: R`الكارت ظاهر بخانة التاريخ والخط، والـ Console مفيهوش أحمر، والضغط على «اليوم» بيودّي للخانة.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`export default function App() {
  return (
    <h3 class="title">احجز ميعاد</h3>
    <label for="day">اليوم</label>
    <input id="day" type="date" readonly>
    <hr>
    <p style="color: teal; font-weight: bold">الكشف ٣٠٠ جنيه</p>
  );
}`,
                checks: [
                  { say: R`العنوان والخانة والسعر ظاهرين`, run: R`return !!$('h3.title') && !!$('#day') && text().includes('٣٠٠ جنيه')` },
                  { say: R`الـ label مربوط بالخانة`, run: R`return !!$('label') && $('label').htmlFor === 'day'` },
                  { say: R`السعر لونه teal وخطه تقيل`, run: R`const p = $$('p').find(x => x.textContent.includes('٣٠٠')); return !!p && getComputedStyle(p).color === 'rgb(0, 128, 128)' && getComputedStyle(p).fontWeight === '700'` },
                  { say: R`الخانة للقراية بس، وفيه خط فاصل`, run: R`return !!$('#day') && $('#day').readOnly === true && !!$('hr')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('h3') && logs('error').length === 0` }
                ] },
              sol: R`~~~react 220 App.jsx
export default function App() {
  return (
    <>
      <h3 className="title">احجز ميعاد</h3>
      <label htmlFor="day">اليوم</label>
      <input id="day" type="date" readOnly />
      <hr />
      <p style={{ color: 'teal', fontWeight: 'bold' }}>الكشف ٣٠٠ جنيه</p>
    </>
  );
}
~~~

- بالترتيب اللي الرسايل بتطلع بيه: [[<>]] حوالين الكل، ثم قفل [[<input />]] و [[<hr />]]، ثم [[className]] و [[htmlFor]] و [[readOnly]]، ثم [[style]] كـ object.
- [[readonly]] بحروف صغيرة الصفحة كانت شغالة بيها، بس فيه رسالة في الـ Console. متكتفيش بإن «شكلها صح».
- **الغلطة الشائعة:** [[style={ color: 'teal' }]] بقوس واحد: خطأ كتابة، لأن القوس الواحد مستني expression.` },
            { lvl: "تطبيق", t: R`**ابني:** كارت خدمة من الـ object ده، من غير ما تكتب أي كلمة أو رقم منه بإيدك في الـ JSX: الاسم في [[h3]]، والمدة، والسعر بعد الخصم محسوب بدالة [[finalPrice]] بتناديها جوه الأقواس. (من قسم ٢)`,
              done: R`الشروط ✓، ولما تغيّر أي رقم في [[service]] الكارت بيتغير لوحده.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

function finalPrice(price, discount) {
  // رجّع السعر بعد ما تشيل منه discount في المية
}

export default function App() {
  return (
    <article>
      <h3>الاسم هنا</h3>
      <p id="time"></p>
      <p id="price"></p>
    </article>
  );
}`,
                checks: [
                  { say: R`الاسم من الـ object`, run: R`return text('h3').trim() === 'تنضيف أسنان'` },
                  { say: R`المدة ظاهرة ومعاها كلمة «دقيقة»`, run: R`return /40/.test(text('#time')) && /دقيقة/.test(text('#time'))` },
                  { say: R`السعر بعد الخصم [[400]]`, run: R`return /(^|\D)400(\D|$)/.test(text('#price'))` },
                  { say: R`الرقم [[400]] مش مكتوب في الكود، والدالة بتتنادى جوه الأقواس`, run: R`return !/400/.test(src) && /\{\s*finalPrice\(/.test(src)` }
                ] },
              sol: R`~~~react 190 App.jsx
const service = { name: 'تنضيف أسنان', minutes: 40, price: 500, discount: 20 };

function finalPrice(price, discount) {
  return price - (price * discount) / 100;
}

export default function App() {
  return (
    <article>
      <h3>{service.name}</h3>
      <p id="time">{service.minutes} دقيقة</p>
      <p id="price">{finalPrice(service.price, service.discount)} جنيه بدل {service.price}</p>
    </article>
  );
}
~~~

- [[{finalPrice(...)}]] بتتنادى وقت الرسم، والناتج رقم فبيظهر.
- **الغلطة الشائعة:** تنسى [[return]] جوه [[finalPrice]]، فترجّع [[undefined]] والمكان يفضى من غير رسالة.
- لو كتبت [[<h3>service.name</h3>]] من غير أقواس هتشوف الكلمة نفسها.` },
            { lvl: "تطبيق", t: R`**class بشرط و style من الداتا:** شريط «نسبة الإشغال» لعيادة: عرض [[.fill]] = المحجوز من الكل، ولو النسبة ٨٠٪ أو أكتر الشريط ياخد class زيادة اسمها [[busy]]. (من قسم ٣)`,
              done: R`العرض ٨٥٪ والشريط أحمر، ولو غيّرت [[booked]] لـ 5 يبقى ٢٥٪ ومن غير [[busy]].`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import './App.css';

const booked = 17;
const total = 20;

export default function App() {
  return (
    <main>
      <p>محجوز {booked} من {total}</p>
      <div className="track">
        <div className="fill" />
      </div>
    </main>
  );
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }`,
                checks: [
                  { say: R`عرض الشريط ٨٥٪ من ٣٠٠`, run: R`const w = $('.fill').getBoundingClientRect().width; return Math.abs(w - 255) < 1` },
                  { say: R`الشريط واخد [[busy]] ولونه أحمر`, run: R`return $('.fill').classList.contains('busy') && getComputedStyle($('.fill')).backgroundColor === 'rgb(192, 57, 43)'` },
                  { say: R`لسه واخد [[fill]]`, run: R`return !!$('.track > .fill')` },
                  { say: R`الـ class والعرض محسوبين من [[booked]] و [[total]]، مش مكتوبين`, run: R`return !/85|255/.test(src) && /booked\s*\/\s*total/.test(src) && !/className="[^"]*busy/.test(src)` }
                ] },
              sol: R`~~~react 170 App.jsx
import './App.css';

const booked = 17;
const total = 20;

export default function App() {
  const percent = (booked / total) * 100;
  return (
    <main>
      <p>محجوز {booked} من {total}</p>
      <div className="track">
        <div className={'fill ' + (percent >= 80 ? 'busy' : '')} style={{ width: percent + '%' }} />
      </div>
    </main>
  );
}
//// App.css
.track { background: #e3eae8; border-radius: 99px; height: 14px; width: 300px; }
.fill { background: #0b7a6f; border-radius: 99px; height: 100%; width: 0; }
.busy { background: #c0392b; }
~~~

- [[percent]] محسوب مرة قبل الـ return ومستخدم مرتين، بدل ما الحساب يتكرر جوه الـ JSX.
- [[width: percent + '%']] نص، عشان لو سبته رقم React هتكتب [[85px]].
- المسافة في [['fill ']] مهمة: من غيرها هتطلع class واحدة اسمها [[fillbusy]].
- اللون مكانه الـ class مش [[style]]: عندك حالتين معروفين، مش قيمة من الداتا.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** اكتب اللي هيظهر في الصفحة بالظبط لكل سطر، وبعدين شغّل الحل. (من «إيه بيظهر وإيه لأ» و «مكانين بس»)

~~~jsx
const n = 0;
<p>أ: {n}</p>
<p>ب: {n > 0}</p>
<p>ج: {null}{undefined}</p>
<p>د: {[1, 2, 3]}</p>
<p>هـ: {'{n}'}</p>
<p>و: {n + 1} {'+'} 1</p>
~~~`,
              done: R`٦ إجابات مكتوبة قبل التشغيل، وعرفت سطر «أ» ليه مش فاضي.`,
              sol: R`~~~react 230 App.jsx
const n = 0;

export default function App() {
  return (
    <main>
      <p>أ: {n}</p>
      <p>ب: {n > 0}</p>
      <p>ج: {null}{undefined}</p>
      <p>د: {[1, 2, 3]}</p>
      <p>هـ: {'{n}'}</p>
      <p>و: {n + 1} {'+'} 1</p>
    </main>
  );
}
~~~

~~~text الناتج
أ: 0
ب:
ج:
د: 123
هـ: {n}
و: 1 + 1
~~~

- **أ:** الصفر رقم، فبيظهر. دي أصل باج مشهور هتقابله في درس «conditional rendering».
- **ب:** [[n > 0]] قيمتها [[false]]، ومبتظهرش.
- **هـ:** النص [[{n}]] نفسه، لأنه جوه علامات تنصيص. كده بتكتب أقواس حقيقية في الصفحة.` },
            { lvl: "تحدي", t: R`**أيقونة من HTML لـ JSX:** المصمم بعتلك SVG ده. حوّله لـ component اسمه [[ClockIcon]] بياخد لونه من prop اسمها [[color]]، واعرضه مرتين بلونين. (من «SVG جوه JSX»)`,
              done: R`ساعتين بلونين مختلفين، والـ Console فاضي، والرسمة مكتوبة مرة واحدة.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`/* ملف المصمم:
<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="12" cy="12" r="9">
  <path d="M12 7v5l3 3">
</svg>
*/

export default function App() {
  return (
    <p>
      مواعيد العمل
    </p>
  );
}`,
                checks: [
                  { say: R`[[ClockIcon]] اترسم مرتين`, run: R`return renders('ClockIcon') === 2` },
                  { say: R`كل ساعة فيها الدايرة والعقارب`, run: R`return $$('svg').length === 2 && $$('svg').every(s => s.querySelector('circle') && s.querySelector('path'))` },
                  { say: R`اللونين مختلفين`, run: R`const c = $$('svg').map(s => getComputedStyle(s).stroke); return c.length === 2 && c[0] !== c[1] && !c.includes('none')` },
                  { say: R`سُمك الخط وصل للمتصفح`, run: R`return $$('svg').length === 2 && $$('svg').every(s => s.getAttribute('stroke-width') === '2')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return $$('svg').length === 2 && logs('error').length === 0` }
                ] },
              sol: R`~~~react 170 App.jsx
function ClockIcon({ color }) {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </svg>
  );
}

export default function App() {
  return (
    <p>
      <ClockIcon color="teal" /> مواعيد العمل <ClockIcon color="orange" />
    </p>
  );
}
~~~

- ٣ أسامي اتغيرت لـ camelCase، و [[<circle>]] و [[<path>]] اتقفلوا في نفسهم. [[viewBox]] كانت camelCase من الأول في SVG نفسه.
- [[aria-hidden="true"]]: الأيقونة زينة جنب كلام، فقارئ الشاشة يعدّيها. وبالشرطة، لأن [[aria-*]] مستثناة.
- في مشروعك بـ TypeScript الـ parameter هيبقى [[({ color }: { color: string })]].` }
          ],
          sol: R`**[[class]]:** الصفحة بتفضل شغالة، والـ Console فيه [[Invalid DOM property $__btclass$__bt. Did you mean $__btclassName$__bt?]]. في مشروعك المحرر كمان هيعلّم عليها، و [[npm run dev]] شغال بالصدفة، والـ build ([[tsc -b]]) هيقع.

**[[{user}]]:** الصفحة كلها بتختفي، والرسالة [[Objects are not valid as a React child (found: object with keys {name, avatar, isAdmin})]]. React بترسم نصوص وأرقام و elements و arrays منهم، لكن object عادي متعرفش ترسمه إزاي. الحل إنك تختار الحقل اللي عايزه: [[{user.name}]]. ولو شفت نفس الـ error مع [[Date]]، نفس السبب: حوّله لنص الأول.`,
          ref: [{ t: "React: Writing Markup with JSX", url: "https://react.dev/learn/writing-markup-with-jsx" }, { t: "React: JavaScript in JSX with Curly Braces", url: "https://react.dev/learn/javascript-in-jsx-with-curly-braces" }, { t: "React: Quick Start, Adding styles", url: "https://react.dev/learn#adding-styles" }, { t: "React DOM: Common components (style, hidden, data-*)", url: "https://react.dev/reference/react-dom/components/common" }, { t: "React DOM: Applying CSS styles", url: "https://react.dev/reference/react-dom/components/common#applying-css-styles" }, { t: "React DOM: All SVG components", url: "https://react.dev/reference/react-dom/components#all-svg-components" }, { t: "React: Unknown Prop Warning", url: "https://react.dev/warnings/unknown-prop" }]
        }
      ]
    }
  ]
});
