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
  lab: R`npm create vite@latest react-lab -- --template react-ts
cd react-lab && npm i
npm run dev`,
  labText: "مشروع Vite + React + TypeScript هو أسرع مكان تجرّب فيه. ركّب React DevTools في المتصفح عشان تشوف الـ components والـ state.",
  levels: {"1":["القلب","components و state و effects والفورمات والـ Actions والـ Suspense: كل اللي في مسار Learn الرسمي"],"2":["الشغل الاحترافي","TypeScript والصفحات وبيانات السيرفر والاختبارات والأداء والـ compiler والرسم على السيرفر والنشر"]},
  categories: [
    {
      t: "أول صفحة React، وتنشرها النهارده",
      l: 1,
      n: "القارئ يعمل مشروع، ويكتب صفحة ثابتة من components في ملفات منفصلة، وينشرها على لينك حقيقي، ويعرف يشخّص الشاشة البيضا.",
      items: [
        {
          cmd: "مقدمة React والـ Components",
          title: "React بتعمل إيه، والـ component والـ JSX شكلهم إيه من الصفر؟",
          desc: R`[[React]] مكتبة JavaScript من Meta لبناء واجهات المستخدم. من غيرها، لما داتا تتغير في الصفحة انت اللي بتدوّر على العنصر ([[document.querySelector]]) وتعدّله بإيدك ([[textContent]] و [[classList]])، ومع كل feature الكود ده بيكبر ويتلخبط. في React انت بتوصف الشاشة شكلها إيه لكل حالة من الداتا، ولما الداتا تتغير React هي اللي بتعدّل الـ DOM. الفكرة دي بالتفصيل في الدرس الجاي («UI = f(state)»).

الـ component هو حجر البناء: دالة JavaScript عادية اسمها بيبدأ بحرف كبير، وبترجّع شكل حتة من الشاشة. بتعمل component للزرار، وواحد للـ navbar، وواحد لكارت المنتج، وتستخدم كل واحد كذا مرة.

والشكل اللي الـ component بيرجّعه مكتوب بـ [[JSX]]: كلام شبه HTML جوه JavaScript. الرموز الجديدة فيه:
• [[<h1>...</h1>]] جوه [[return]]: ده مش string، ده JSX. أدوات زي Vite بتحوّله لـ JavaScript عادي قبل ما يوصل للمتصفح.
• [[{userName}]]: الأقواس المعقوفة جوه JSX معناها «حط هنا قيمة JavaScript». من غيرها هيطبع كلمة userName نفسها.
• [[<WelcomeBanner />]]: كده بتستخدم component جوه component، كأنه tag. و [[/>]] معناها إن الـ tag قافل نفسه (ملوش محتوى). في JSX أي tag لازم يتقفل.
• [[return (...)]]: لو الـ JSX أكتر من سطر بتحطه بين قوسين.
• [[export default]]: بتطلّع الـ component من الملف عشان ملف تاني يستخدمه. في Vite ملف [[main.tsx]] بيعمل import لـ App ويرسمه في الصفحة.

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
          try: R`شغّل الـ lab اللي فوق، وافتح [[src/App.tsx]] وامسح كل اللي فيه وحط المثال، واحفظ. المتصفح هيتحدّث لوحده. بعدين غيّر الاسم في [[userName]] واحفظ، وبعدين امسح الأقواس من [[{userName}]] (خليها [[userName]] بس) واحفظ. وآخر حاجة غيّر اسم الدالة لـ [[welcomeBanner]] بحرف صغير في المكانين.`,
          flag: "script",
          deep: {
            why: R`لما الشاشة تبقى components صغيرة، كل واحد ليه ملف ووظيفة واحدة، تقدر تعدّل كارت المنتج من غير ما تخاف تبوّظ الـ navbar، وتستخدم نفس الزرار في ١٠ صفحات. ودي نفس الطريقة اللي Next.js و React Native شغالين بيها، فاللي هتتعلمه هنا هينفعك هناك.`,
            how: R`المتصفح مبيفهمش JSX. Vite (أو أي أداة build) بيحوّل [[<h1>أهلًا يا {userName}!</h1>]] لنداء دالة عادي بيرجّع object بيوصف العنصر. React بتنادي الـ component، وتاخد الـ objects دي، وتعمل منها عناصر DOM حقيقية في الصفحة. ولما الداتا تتغير بتنادي الـ component تاني وتقارن الناتج الجديد بالقديم، وتعدّل في الـ DOM الحتت اللي اتغيرت بس.

الحرف الكبير مش ذوق: JSX بيعتبر [[<main>]] (حرف صغير) عنصر HTML، و [[<WelcomeBanner />]] (حرف كبير) component بيدوّر عليه في الكود.

لما بتحفظ الملف، Vite بيبعت التعديل للصفحة من غير reload كامل (اسمها Fast Refresh)، عشان كده التغيير بيبان على طول.`,
            when: "أي واجهة فيها تفاعل وحالات كتير: لوحة تحكم، متجر، تطبيق فيه فورم وفلاتر. لصفحة ثابتة فيها كلام وصور بس، HTML و CSS كفاية.",
            mistakes: R`تسمّي الـ component بحرف صغير ([[welcomeBanner]])، فـ JSX يعتبره tag HTML مش موجود ومش بيظهر حاجة. تنسى الأقواس حوالين المتغير فيتطبع اسمه. تنسى تقفل الـ tag ([[<WelcomeBanner>]] من غير [[/>]]) فيطلعلك error. وتكتب [[return]] في سطر والـ JSX في السطر اللي بعده من غير قوسين: JavaScript بيعتبر الـ return خلصت ويرجّع [[undefined]].`
          },
          teach: R`## الفكرة في سطرين

المثال فيه دالتين: [[WelcomeBanner]] بترجّع عنوان فيه اسم، و [[App]] بتستخدمها مرتين. هنفك كل سطر، وبعدين نشوف الـ JSX بيتحوّل لإيه فعلًا، وإيه اللي بيظهر في الصفحة. كله اتشغّل في مشروع Vite 8.3 + React 19.2 + TypeScript، والصفحة اتفتحت في Chrome headless.

---

## ١. الـ component الأول: [[WelcomeBanner]]

~~~text src/App.tsx
function WelcomeBanner() {
  const userName = "عبد الرحمن";
  return <h1>أهلًا يا {userName}!</h1>;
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

## ٢. الـ component التاني: [[App]]

~~~text src/App.tsx
export default function App() {
  return (
    <main>
      <WelcomeBanner />
      <WelcomeBanner />
    </main>
  );
}
~~~

- [[export default]]: [[export]] يعني «طلّع الدالة دي برا الملف عشان ملف تاني يقدر يستخدمها»، و [[default]] يعني «دي الحاجة الأساسية في الملف»، فاللي بيستوردها يكتب [[import App from './App']] من غير أقواس معقوفة. والملف اللي بيستورده هو [[src/main.tsx]].
- [[return (]]: الـ JSX هنا كذا سطر، فبيتحط بين قوسين. من غيرهم، لو كتبت [[return]] لوحدها في سطر، JavaScript بيحط [[;]] لوحده بعدها والدالة ترجّع [[undefined]].
- [[<main>]]: حرف صغير، يعني عنصر HTML حقيقي. شغلته يلم اللي جواه، لأن الـ component لازم يرجّع عنصر واحد من برا.
- [[<WelcomeBanner />]]: حرف كبير، يعني «نادي الـ component اللي اسمه كده وحط اللي بيرجّعه هنا». و [[/>]] معناها إن الـ tag قافل نفسه، لأن ملوش محتوى بين فتحة وقفلة. في JSX أي tag لازم يتقفل.
- السطر المكرر: كل [[<WelcomeBanner />]] نسخة مستقلة. React بتنادي الدالة مرة لكل واحدة.

---

## ٣. JSX بيتحوّل لإيه؟

المتصفح مبيفهمش JSX. Vite بيحوّله لـ JavaScript عادي قبل ما يبعته. ده نفس المثال بعد التحويل (طلّعناه بـ TypeScript بإعداد [[jsx: "react-jsx"]]، نفس إعداد قالب Vite). الناتج الحقيقي كاتب الحروف العربية كأكواد زي [[أه...]]، ورجّعناها عربي هنا عشان تتقري بس:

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

لاحظ الفرق:

- [[<h1>]] بقت [[_jsxs("h1", ...)]]: **string** فيه اسم العنصر.
- [[<WelcomeBanner />]] بقت [[_jsx(WelcomeBanner, {})]]: **الدالة نفسها** من غير علامات تنصيص.

ده بالظبط سبب الحرف الكبير: الحرف الصغير بيتحوّل لاسم عنصر HTML، والكبير بيتحوّل لمتغير بيتدوّر عليه في الكود. والدوال [[jsx]] و [[jsxs]] بيرجّعوا objects بتوصف الشاشة، و React بتعمل منها عناصر DOM حقيقية.

---

## ٤. اللي ظهر في الصفحة

ده الـ HTML اللي React حطته جوه [[<div id="root">]]:

~~~text الناتج (Chrome)
<main><h1>أهلًا يا عبد الرحمن!</h1><h1>أهلًا يا عبد الرحمن!</h1></main>
~~~

[[WelcomeBanner]] نفسه مش موجود في الـ HTML. الـ component اختفى وفضل اللي رجّعه بس.

---

## ٥. التجارب اللي في «جرّب»

### من غير الأقواس: [[أهلًا يا userName!]]

~~~text الناتج
<main><h1>أهلًا يا userName!</h1><h1>أهلًا يا userName!</h1></main>
~~~

من غير [[{ }]] الكلمة بقت نص عادي، زي «أهلًا» بالظبط.

### بحرف صغير: [[welcomeBanner]]

~~~text الناتج
<main><welcomebanner></welcomebanner><welcomebanner></welcomebanner></main>
~~~

~~~text الـ Console
<welcomeBanner /> is using incorrect casing. Use PascalCase for React components, or lowercase for HTML elements.
The tag <welcomeBanner> is unrecognized in this browser. If you meant to render a React component, start its name with an uppercase letter.
~~~

React اعتبرته عنصر HTML اسمه [[welcomebanner]]، والمتصفح عمله عنصر فاضي مبيظهرش حاجة. و [[PascalCase]] يعني كل كلمة في الاسم أولها حرف كبير. و TypeScript ([[tsc]]) كمان رفضه:

~~~text tsc
error TS2339: Property 'welcomeBanner' does not exist on type 'JSX.IntrinsicElements'.
~~~

[[IntrinsicElements]] هي لستة عناصر HTML اللي TypeScript يعرفها، والاسم ده مش فيها.

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| component | دالة اسمها بحرف كبير بترجّع JSX |
| [[<h1>...</h1>]] في [[return]] | JSX، مش string. بيتحوّل لنداء [[jsx("h1", ...)]] |
| [[{userName}]] | حط قيمة JavaScript هنا |
| [[<WelcomeBanner />]] | استخدم component، و [[/>]] قفلة الـ tag |
| حرف صغير | عنصر HTML، حرف كبير: component |
| [[export default]] | الـ component الأساسي في الملف، و [[main.tsx]] بيستورده |`,
          lines: [
            R`بيعرّف component اسمه [[WelcomeBanner]]: دالة JavaScript عادية بترجّع شكل حتة من الشاشة. اسمه لازم يبدأ بحرف كبير، لأن React بتعتبر أي tag بحرف صغير عنصر HTML، فـ [[<welcomeBanner />]] هيترسم tag غريب فاضي بدل ما الدالة تتنادى.`,
            R`متغير عادي جوه الدالة، بيتعمل من جديد كل مرة React تنادي الـ component. أي JavaScript ينفع يتكتب هنا قبل الـ [[return]]: حسابات، شروط، تجهيز بيانات.`,
            R`الـ component بيرجّع JSX: شكل شبه HTML مكتوب جوه JavaScript. الأقواس [[{userName}]] معناها «حط قيمة المتغير هنا»، فيظهر «أهلًا يا عبد الرحمن!». من غير الأقواس هتظهر كلمة userName نفسها كنص.`,
            R`قفلة دالة [[WelcomeBanner]].`,
            R`[[App]] هو الـ component الأساسي (الجذر) اللي ملف [[main.tsx]] بيرسمه في الصفحة، وكل الباقي بيتحط جواه. [[export default]] بتخلي ملف تاني يعمله import من غير أقواس: [[import App from './App']].`,
            R`القوس بعد [[return]] عشان الـ JSX أكتر من سطر. من غيره، لو الـ JSX بدأ في السطر اللي بعد [[return]]، JavaScript هتحط [[;]] لوحدها بعد [[return]] والدالة هترجّع [[undefined]] ومش هيظهر حاجة.`,
            R`عنصر HTML عادي (حرف صغير، فـ React بترسمه [[<main>]] في الـ DOM زي ما هو). الـ component لازم يرجّع عنصر واحد من بره، فـ [[main]] شايل الاتنين اللي جواه.`,
            R`هنا بنستخدم الـ component كأنه tag: React بتنادي دالة [[WelcomeBanner]] وتحط اللي رجّعته مكانه. الـ [[/>]] معناها إن الـ tag قافل نفسه لأن مفيش حاجة جواه، و JSX بتشترط إن كل tag يتقفل.`,
            R`نفس الـ component مرة تانية: React بتناديه تاني وتعمل نسخة مستقلة. ده معنى إعادة الاستخدام: تكتب مرة وتستخدم في أي مكان، ولو فيه state كل نسخة هيبقى ليها الـ state بتاعتها.`,
            R`قفلة الـ [[main]]: كل اللي بين الفتحة والقفلة بقى جواه.`,
            R`قفلة قوس الـ JSX اللي اتفتح بعد [[return]]، والـ [[;]] بتنهي جملة الـ return.`,
            R`قفلة دالة [[App]].`,
          ],
          sol: R`على الصفحة هتلاقي سطرين بخط عنوان كبير، الاتنين: «أهلًا يا عبد الرحمن!». ممكن تلاقي تنسيق غريب (توسيط أو ألوان) جاي من ملفات CSS بتاعة قالب Vite، ودا مش من الكود ده.

لما تغيّر الاسم وتحفظ: السطرين بيتغيروا على طول من غير ما الصفحة تعمل reload كامل.

لما تمسح الأقواس: السطرين بيبقوا «أهلًا يا userName!»، الكلمة نفسها مش قيمتها.

لما تغيّر الاسم لـ [[welcomeBanner]] بحرف صغير: السطرين بيختفوا. لو فتحت Elements هتلاقي [[<welcomebanner>]] فاضي، والـ Console فيه تحذير من React إن الـ tag ده مش معروف للمتصفح، ولو قصدك component يبدأ بحرف كبير. وفي VS Code خط أحمر تحت الـ tag لأن TypeScript مش لاقي عنصر HTML بالاسم ده. React اعتبره عنصر HTML مش component. رجّع الحرف الكبير.`
        },
        {
          cmd: "npm create vite",
          title: "ابدأ مشروع جديد وافهم ملفاته",
          desc: R`[[npm create vite@latest]] بيعملك مشروع React جاهز في ثواني: dev server سريع بيحدّث الصفحة وانت بتكتب، و build للإنتاج، و TypeScript لو اخترت [[react-ts]]. و Create React App اتوقف رسميًا من ٢٠٢٥، فمتبدأش بيه.

الملفات المهمة: [[index.html]] فيه [[<div id="root">]] فاضي، و [[src/main.tsx]] بيرسم App جواه، و [[src/App.tsx]] أول component. ولما المشروع يكبر قسّم [[src]] فولدرات حسب الدور.`,
          example: R`npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
npm run dev
npm run build
npm run preview`,
          try: R`اعمل المشروع، وغيّر كلمة في [[App.tsx]] وانت الصفحة مفتوحة: هتتحدث من غير reload. بعدين [[npm run build]] وبص على فولدر [[dist]]: ملف HTML وملفات JS و CSS أساميها فيها hash.`,
          deep: {
            why: "React لوحدها مبتعرفش تقرا JSX ولا TypeScript، والمتصفح كمان. محتاج أداة تحوّل الكود وتشغّله وانت بتطوّر، وتجمّعه في ملفات صغيرة للإنتاج. Vite بيعمل الاتنين بأقل إعدادات.",
            how: R`في التطوير ([[npm run dev]]) Vite مبيجمّعش المشروع. بيقدّم كل ملف للمتصفح كـ ES module، ويحوّل TSX لـ JavaScript وقت ما المتصفح يطلبه، فبيقوم في أقل من ثانية حتى في مشروع كبير. ولما تحفظ ملف بيبعت التعديل ده بس (HMR)، و React Fast Refresh بيحافظ على الـ state، فالعداد مبيرجعش صفر.

في الـ build ([[npm run build]]) بيجمّع كل حاجة في [[dist]]: ملفات JS و CSS متصغّرة وفي اسمها hash، عشان المتصفح يكاشها للأبد ولما الكود يتغير الاسم يتغير. و [[npm run preview]] بيشغّل [[dist]] محليًا عشان تتأكد إن الـ build سليم، مش أكتر.

متغيرات البيئة: Vite بيعرض بس اللي اسمها بيبدأ بـ [[VITE_]] جوه [[import.meta.env]]، وبيحط قيمتها في ملفات JS نفسها. يعني أي حد يفتح الموقع يقدر يقراها.

وتقسيم شائع لـ [[src]]: [[components]] للقطع اللي بتتكرر، و [[pages]] للصفحات، و [[hooks]] للـ custom hooks، و [[lib]] للـ API client والدوال المساعدة، و [[stores]] لـ Zustand. ولما المشروع يكبر أكتر، قسّم حسب الـ feature: [[features/cart]] جواه components و hooks و api بتوعه. وأوامر npm نفسها بالتفصيل في تاب Node.`,
            when: "أي مشروع React بيشتغل في المتصفح بس (SPA): لوحة أدمن، أو dashboard، أو تطبيق جوه Electron أو Capacitor. لو محتاج SEO وصفحات بتترسم على السيرفر، Next.js أنسب (تاب Next.js).",
            mistakes: R`تحط secret في [[VITE_API_SECRET]] وتفتكر إنه مستخبي: هو جوه الـ JS اللي أي حد بينزّله. الأسرار مكانها السيرفر بس. وفي مشروع حقيقي كان الإنتاج شغال بـ [[vite preview --host 0.0.0.0]]، و Vite نفسه بيقول إن preview مش معمول لسيرفر إنتاج: اعمل build وقدّم [[dist]] بـ Nginx (تاب nginx) أو من Docker. وتنسى إن SPA محتاجة السيرفر يرجّع [[index.html]] لأي مسار، وإلا refresh على [[/products/5]] يطلع 404.`
          },
          teach: R`## الفكرة: ٦ أوامر، ٣ منهم مرة واحدة في عمر المشروع

أول ٣ أوامر بيعملوا المشروع وبينزّلوا اللي محتاجه، وآخر ٣ هتستخدمهم كل يوم. كله اتشغّل على ويندوز 11 بـ Node 24.19 و npm 11.17 في PowerShell، يوم ما اتكتب الدرس [[create-vite]] كان 9.2.1، و Vite 8.3.3، و React 19.2.8، و TypeScript 6.0.

---

## ١. [[npm create vite@latest my-app -- --template react-ts]]

### من جوه لبرة

| الحتة | معناها |
|---|---|
| [[npm create vite]] | [[npm create X]] اختصار لـ «نزّل باكدج اسمها [[create-X]] وشغّلها». يعني بيشغّل [[create-vite]] |
| [[@latest]] | آخر إصدار، مش نسخة قديمة متكيّشة عندك |
| [[my-app]] | اسم الفولدر اللي هيتعمل |
| [[--]] | «اللي بعدي مش لـ npm، عدّيه للأداة نفسها» |
| [[--template react-ts]] | قالب React + TypeScript. و [[react]] من غير [[-ts]] يبقى JavaScript |

~~~text الناتج
> npx
> create-vite my-app --template react-ts --no-interactive

◇  Scaffolding project in C:\Users\ali\...\my-app...
└  Done. Now run:

  cd my-app
  npm install
  npm run dev
~~~

[[Scaffolding]] يعني «ببني الهيكل»: نسخ ملفات القالب بس، من غير ما ينزّل حاجة. و [[npm create]] شغّل [[npx create-vite]] زي ما قلنا.

> في الترمنال العادي، [[create-vite]] ممكن يسألك أسئلة (القالب، وتنزّل وتشغّل دلوقتي ولا لأ). [[--template]] بيشيل سؤال القالب. والخيار [[--no-interactive]] بيمنع كل الأسئلة، وده اللي ضفناه هنا (عشان كده ظاهر في الناتج). و [[--help]] بيعرض كل القوالب: [[vanilla]] و [[vue]] و [[react]] و [[react-compiler]] و [[svelte]] وغيرهم.

### الملفات اللي اتعملت

~~~text my-app
README.md
index.html            الصفحة الوحيدة، فيها <div id="root"></div>
package.json          اسم المشروع والـ scripts والمكتبات
public/               ملفات بتتنسخ زي ما هي (favicon.svg)
src/main.tsx          نقطة البداية: بيرسم App جوه root
src/App.tsx           أول component
src/index.css         الـ CSS العام
tsconfig.json         إعدادات TypeScript (و tsconfig.app.json و tsconfig.node.json)
vite.config.ts        إعدادات Vite (درس vite.config)
~~~

وده [[src/main.tsx]] كله:

~~~text src/main.tsx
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

- [[document.getElementById('root')]]: الـ div الفاضي اللي في [[index.html]]. و [[!]] في الآخر لـ TypeScript: «أنا متأكد إنه مش [[null]]».
- [[createRoot(...)]]: «React، الـ div ده بتاعك».
- [[.render(<App />)]]: ارسم App جواه.
- [[<StrictMode>]]: وضع بيعمل فحوصات زيادة وقت التطوير بس (هتشوف أثره في درس useEffect).

---

## ٢. [[cd my-app]] و [[npm install]]

[[cd]] بيدخلك الفولدر. و [[npm install]] (أو [[npm i]]) بيقرا [[package.json]] وينزّل كل اللي فيه في [[node_modules]]:

~~~text الناتج
added 27 packages, and audited 28 packages in 4s

9 packages are looking for funding
  run $__btnpm fund$__bt for details

found 0 vulnerabilities
~~~

٢٧ باكدج بس: React و React DOM و Vite و TypeScript واللي محتاجينه. و [[found 0 vulnerabilities]] يعني مفيش ثغرات معروفة. وبيعمل كمان [[package-lock.json]]: الإصدارات بالظبط اللي اتنزلت، عشان أي حد ينزّل نفس النسخ.

---

## ٣. [[npm run dev]]

[[npm run X]] بيشغّل الـ script اللي اسمه X في [[package.json]]. القالب فيه:

~~~text package.json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "oxlint",
  "preview": "vite preview"
}
~~~

يعني [[npm run dev]] = [[vite]]:

~~~text الناتج
  VITE v8.3.3  ready in 291 ms

  ➜  Local:   http://localhost:5791/
  ➜  Network: use --host to expose
~~~

إحنا شغّلناه بـ [[--port 5791]] عشان ميتخانقش مع برامج تانية على الجهاز، ومن غيره البورت الافتراضي [[5173]]. افتح اللينك. [[ready in 291 ms]] لأن Vite مش بيجمّع المشروع، بيحوّل كل ملف وقت ما المتصفح يطلبه. و [[use --host to expose]] يعني السيرفر شغال على جهازك بس، وموبايلك على نفس الشبكة مش هيشوفه إلا بـ [[--host]]. والترمنال بيفضل مشغول، و Ctrl+C بيقفله.

---

## ٤. [[npm run build]]

بيشغّل [[tsc -b && vite build]]: الأول [[tsc -b]] (TypeScript يفحص الأنواع، و [[-b]] اختصار build mode اللي بيقرا كل ملفات tsconfig)، و [[&&]] معناها «لو نجح كمّل»، وبعدين [[vite build]]:

~~~text الناتج
vite v8.3.3 building client environment for production...
✓ 20 modules transformed.
dist/index.html                   0.45 kB │ gzip:  0.29 kB
dist/assets/react-CHdo91hT.svg    4.12 kB │ gzip:  2.06 kB
dist/assets/vite-BF8QNONU.svg     8.70 kB │ gzip:  1.60 kB
dist/assets/hero-CLDdwZDr.png    13.05 kB
dist/assets/index-D64VDMd1.css    4.10 kB │ gzip:  1.47 kB
dist/assets/index-BRDr3nmD.js   222.52 kB │ gzip: 69.27 kB
✓ built in 282ms
~~~

| الحاجة | معناها |
|---|---|
| [[20 modules transformed]] | ٢٠ ملف (كودك و React نفسها) اتحوّلوا |
| [[index-BRDr3nmD.js]] | كل الـ JavaScript في ملف واحد. [[BRDr3nmD]] ده الـ hash: بصمة من محتوى الملف |
| [[222.52 kB]] | حجمه بعد التصغير، ومعظمه React DOM نفسها |
| [[gzip: 69.27 kB]] | حجمه وهو بيتبعت مضغوط في الشبكة، وده اللي المستخدم بينزّله فعلًا |

لو [[tsc]] لقى غلطة أنواع، الـ build بيقف ومفيش [[dist]]. ده الفرق المهم عن [[npm run dev]] اللي مش بيفحص الأنواع.

---

## ٥. [[npm run preview]]

بيشغّل سيرفر صغير بيقدّم [[dist]] زي ما هي (افتراضيًا على 4173). جبنا الصفحة منه:

~~~text الناتج
<script type="module" crossorigin src="/assets/index-BRDr3nmD.js"></script>
<link rel="stylesheet" crossorigin href="/assets/index-D64VDMd1.css">
...
<div id="root"></div>
~~~

لاحظ إن Vite كتب أسامي الملفات بالـ hash بنفسه جوه [[index.html]]، وإن المسارات بتبدأ بـ [[/]]. عشان كده فتح [[dist/index.html]] بدبل كليك بيطلع صفحة بيضا: [[/assets/...]] من [[file://]] بتدوّر في أول الديسك مش جنب الملف.

---

## الخلاصة

| الأمر | إمتى | بيعمل إيه |
|---|---|---|
| [[npm create vite@latest my-app -- --template react-ts]] | مرة | ينسخ قالب المشروع |
| [[cd my-app]] | مرة | يدخل الفولدر |
| [[npm install]] | مرة (وبعد أي تغيير في المكتبات) | ينزّل [[node_modules]] |
| [[npm run dev]] | كل يوم | سيرفر تطوير بتحديث لحظي، من غير فحص أنواع |
| [[npm run build]] | قبل النشر | فحص أنواع ثم [[dist]] متصغّرة بأسامي فيها hash |
| [[npm run preview]] | بعد الـ build | يجرّب [[dist]] محليًا، مش سيرفر إنتاج |`,
          lines: [
            R`بيعمل مشروع جديد في فولدر [[my-app]] من قالب React + TypeScript. [[npm create vite]] بيشغّل باكدج [[create-vite]]، و [[@latest]] بيضمن آخر نسخة. الـ [[--]] معناها «اللي بعدي مش لـ npm»، فـ [[--template react-ts]] بيوصل لـ Vite؛ من غيرها npm ممكن ياخده لنفسه والقالب ميتطبقش.`,
            R`ادخل فولدر المشروع اللي اتعمل. كل أوامر [[npm]] الجاية لازم تتشغّل من الفولدر اللي فيه [[package.json]]، وإلا npm هيقولك إنه مش لاقيه.`,
            R`بينزّل كل المكتبات المكتوبة في [[package.json]] (React و Vite و TypeScript) في فولدر [[node_modules]]. القالب بيجي من غيرها، فمن غير الأمر ده [[npm run dev]] هيفشل لأن [[vite]] مش موجود.`,
            R`بيشغّل سيرفر التطوير، عادةً على [[http://localhost:5173]]. أي حفظ في ملف بيظهر في المتصفح على طول من غير refresh (HMR). ده للتطوير بس، ومبيفحصش أنواع TypeScript.`,
            R`بيجهّز نسخة الإنتاج في فولدر [[dist]]: بيفحص الأنواع بـ [[tsc]] الأول، وبعدين بيصغّر الكود ويحط hash في أسامي الملفات عشان المتصفح يكيّشها بأمان. لو فيه غلطة أنواع الـ build بيقف ومش بيطلّع حاجة.`,
            R`بيشغّل سيرفر صغير بيقدّم [[dist]] اللي اتعملت (عادةً على [[localhost:4173]])، عشان تتأكد إن نسخة الإنتاج شغالة قبل ما ترفعها. مش سيرفر إنتاج حقيقي، ولازم [[npm run build]] يكون اتعمل قبله.`,
          ],
          sol: R`أول ما تحفظ [[App.tsx]] الكلمة بتتغير في المتصفح من غير reload، ولو كان فيه عداد ضغطت عليه هتلاقي رقمه لسه زي ما هو: ده Fast Refresh، بيبدّل كود الـ component ويحافظ على الـ state.

بعد [[npm run build]] هتلاقي [[dist/index.html]]، وجوه [[dist/assets]] ملفات زي [[index-BRDr3nmD.js]] (حوالي 220kB، و 70kB بعد gzip في القالب الفاضي) و [[index-D64VDMd1.css]]، وجنبهم الصور اللي عملتلها import. الـ hash بيتغير بس لما محتوى الملف يتغير، فالمتصفح يقدر يكيّش الملف للأبد. والملفات اللي في [[public]] (زي [[favicon.svg]]) بتتنسخ زي ما هي من غير hash.

الغلطة المشهورة: تفتح [[dist/index.html]] بدبل كليك فتلاقي صفحة بيضا، لأن المسارات [[/assets/...]] مطلقة ومش هتشتغل من [[file://]]. اتفرج على الـ build بـ [[npm run preview]] (على 4173).`
        },
        {
          cmd: "JSX",
          title: "قواعد كتابة الـ HTML جوه JavaScript",
          desc: R`JSX شكله HTML بس هو JavaScript: كل tag بيتحول لنداء دالة بيرجع object. عشان كده ليه قواعد: [[className]] بدل [[class]]، و [[htmlFor]] بدل [[for]]، والـ attributes بالـ camelCase زي [[onClick]]، وكل tag لازم يتقفل حتى [[<img />]].

أي JavaScript بتحطه بين [[{ }]]: متغير، أو حساب، أو نداء دالة. بس لازم يبقى expression، فـ [[if]] و [[for]] مينفعوش جوه، وبتستخدم ternary و [[map]] بدالهم. والـ component بيرجّع عنصر واحد من برا، ولو عايز أكتر لفّهم في Fragment [[<>...</>]].`,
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
          try: R`غيّر [[className]] لـ [[class]] وشوف الـ warning في الـ console. وبعدين اكتب [[{user}]] بدل [[{initials}]] جوه الـ [[<p>]] واقرا الـ error: «Objects are not valid as a React child».`,
          flag: "script",
          deep: {
            why: "بدل ما تكتب الـ HTML في ملف والمنطق في ملف تاني وتربطهم بـ ids، JSX بيخلي شكل الـ component ومنطقه في مكان واحد، و TypeScript بيفحص الاتنين مع بعض: prop غلط أو متغير مش موجود بيطلع error وانت بتكتب.",
            how: R`Vite بيحوّل كل tag لنداء دالة: [[<img src={a} />]] بتبقى [[jsx('img', { src: a })]] من [[react/jsx-runtime]]، عشان كده مش محتاج [[import React]] في كل ملف. النتيجة object عادي فيه [[type]] و [[props]].

ليه [[className]]؟ لأن [[class]] كلمة محجوزة في JavaScript، واسم الخاصية في الـ DOM نفسه [[className]]. ونفس الكلام لـ [[htmlFor]]. و [[style]] بياخد object مش string، والأسماء camelCase، والأرقام بتبقى px لوحدها.

الحرف الأول بيفرق: [[<button>]] عنصر HTML، و [[<Button>]] component بتاعك. عشان كده اسم الـ component لازم يبدأ بحرف كبير.

وجوه [[{ }]]: النصوص والأرقام بتظهر، و [[null]] و [[undefined]] و [[false]] و [[true]] مبيظهروش، والـ array بتتعرض عناصرها ورا بعض. وأي نص بيتعمله escape لوحده، فلو المستخدم كتب [[<script>]] هيظهر كنص ومش هيشتغل. الاستثناء الوحيد [[dangerouslySetInnerHTML]] (درس dangerouslySetInnerHTML في المستوى التالت).`,
            when: "في كل component. والتعليق جوه JSX بيتكتب [[{/* كده */}]] لأن [[//]] هيظهر كنص.",
            mistakes: R`ترجّع عنصرين جنب بعض من غير Fragment ("Adjacent JSX elements must be wrapped"). وتعرض object مباشرة [[{user}]] بدل خاصية منه. وتنسى تقفل [[<input>]] أو [[<br>]]. وتكتب [[if]] جوه [[{ }]]، والصح ternary أو تحسب القيمة قبل الـ return في متغير.`
          },
          teach: R`## الفكرة: كل سطر في المثال قاعدة من قواعد JSX

[[Profile]] component بياخد بيانات مستخدم ويعرض صورته وخانة Bio والحرفين الأولانيين من اسمه، وكلمة Admin لو هو أدمن. كل سطر فيه بيوريك قاعدة. عشان نشوف الناتج ضفنا [[App]] بيبعت [[{ name: 'sara', avatar: '/sara.png', isAdmin: true }]]، واتشغّل في Vite 8.3 + React 19.2 في Chrome headless.

---

## ١. نوع البيانات

~~~text Profile.tsx
type User = { name: string; avatar: string; isAdmin: boolean }
function Profile({ user }: { user: User }) {
~~~

- [[type User = {...}]]: TypeScript بس، بيوصف شكل الـ object: [[name]] نص، و [[avatar]] نص (لينك الصورة)، و [[isAdmin]] boolean ([[true]] أو [[false]]).
- [[({ user }: { user: User })]]: الـ component بياخد object واحد (الـ props)، و [[{ user }]] بتطلّع منه خانة [[user]]. والجزء بعد [[:]] نوع الـ props. التفاصيل في درس props.

## ٢. JavaScript عادي قبل الـ return

~~~text Profile.tsx
const initials = user.name.slice(0, 2).toUpperCase()
~~~

[[slice(0, 2)]] بتاخد الحروف من 0 لحد قبل 2، يعني أول حرفين: [[sa]]. و [[toUpperCase()]] بتكبّرهم: [[SA]]. أي حساب معقد مكانه هنا، مش جوه الـ JSX.

---

## ٣. الـ JSX سطر سطر

### [[<>]] و [[</>]]: الـ Fragment

الـ component لازم يرجّع **عنصر واحد** من برا، لأن الـ JSX بيتحوّل لنداء دالة واحد، والدالة مبترجّعش قيمتين. الـ Fragment بيلم العناصر من غير ما يضيف [[<div>]] زيادة للصفحة.

### [[<img src={user.avatar} alt={user.name} className="avatar" />]]

- [[src={user.avatar}]]: قيمة JavaScript بين [[{ }]]. من غير أقواس هيبقى النص [[user.avatar]] حرفيًا.
- [[className="avatar"]]: نص ثابت بين علامات تنصيص. و [[className]] بدل [[class]] لأن [[class]] كلمة محجوزة في JavaScript (بتعمل classes).
- [[/>]]: [[<img>]] في HTML مالهاش قفلة، لكن في JSX لازم أي tag يتقفل.

### [[<label htmlFor="bio">Bio</label>]]

نفس الحكاية: [[for]] محجوزة (الـ for loop)، فبقت [[htmlFor]]. بتربط الـ label بالعنصر اللي [[id]] بتاعه [[bio]]، فلو ضغطت على كلمة Bio المؤشر يروح للخانة.

### [[<textarea id="bio" defaultValue="" />]]

[[defaultValue]]: قيمة أولى والمتصفح يمسك الباقي. (الفرق بينه وبين [[value]] في درس controlled input.)

### [[<p style={{ color: 'gray', fontSize: 14 }}>{initials}</p>]]

الـ [[{{ }}]] مش رمز جديد، هما حاجتين:

- القوس الخارجي [[{ }]]: «هنا JavaScript».
- القوس الداخلي [[{ color: 'gray', fontSize: 14 }]]: object عادي.

والأسماء camelCase: [[fontSize]] بدل [[font-size]] (الشرطة مينفعش تبقى في اسم خاصية من غير علامات تنصيص). والرقم [[14]] React بتزوّد عليه [[px]] لوحدها.

### [[{user.isAdmin ? <span>Admin</span> : null}]]

مفيش [[if]] جوه [[{ }]]، لأن [[{ }]] بتاخد **expression** (حاجة ليها قيمة)، و [[if]] statement. فبنستخدم الـ ternary: [[شرط ? لو صح : لو غلط]]. و [[null]] معناها «متعرضش حاجة».

---

## ٤. الـ JSX ده بقى إيه؟

ده الـ [[return]] بعد التحويل (بـ TypeScript، نفس إعداد Vite):

~~~text الناتج بعد التحويل
_jsxs(_Fragment, { children: [
  _jsx("img", { src: user.avatar, alt: user.name, className: "avatar" }),
  _jsx("label", { htmlFor: "bio", children: "Bio" }),
  _jsx("textarea", { id: "bio", defaultValue: "" }),
  _jsx("p", { style: { color: 'gray', fontSize: 14 }, children: initials }),
  user.isAdmin ? _jsx("span", { children: "Admin" }) : null
] })
~~~

(الناتج الحقيقي سطر واحد، وقسمناه.) لاحظ:

- كل attribute بقى خانة في object. عشان كده اسمها لازم يبقى اسم خاصية JavaScript صالح.
- اللي بين الفتحة والقفلة بقى [[children]].
- الـ ternary فضل زي ما هو، لأنه أصلًا JavaScript. ولو حاولت تحط [[if]] مكانه هيبقى [[children: [if (...) ...]]] وده كود مش صالح.

---

## ٥. اللي ظهر في الصفحة

~~~text الناتج (Chrome)
<img alt="sara" class="avatar" src="/sara.png">
<label for="bio">Bio</label>
<textarea id="bio"></textarea>
<p style="color: gray; font-size: 14px;">SA</p>
<span>Admin</span>
~~~

(قسمناه سطور عشان يتقري.) React رجّعت [[className]] لـ [[class]]، و [[htmlFor]] لـ [[for]]، و [[fontSize: 14]] لـ [[font-size: 14px]]. ومفيش أي عنصر زيادة حوالين الكل: الـ Fragment مبيظهرش. ولما بعتنا [[isAdmin: false]] الـ [[<span>]] اختفى خالص، مفيش حتى عنصر فاضي.

---

## ٦. التجارب اللي في «جرّب»

### [[class]] بدل [[className]]

~~~text الـ Console
Invalid DOM property $__btclass$__bt. Did you mean $__btclassName$__bt?
~~~

الصفحة نفسها طلعت زي ما هي (React 19 حطت [[class="avatar"]] برضه)، بس [[tsc]] رفضه:

~~~text tsc
Property 'class' does not exist on type 'DetailedHTMLProps<ImgHTMLAttributes<HTMLImageElement>, HTMLImageElement>'. Did you mean 'className'?
~~~

يعني [[npm run dev]] شغال و [[npm run build]] هيقع.

### [[{user}]] بدل [[{initials}]]

الصفحة بقت فاضية خالص، والـ Console:

~~~text الـ Console
Objects are not valid as a React child (found: object with keys {name, avatar, isAdmin}). If you meant to render a collection of children, use an array instead.
~~~

React بتعرف ترسم نص ورقم وعناصر و arrays منهم، لكن object عادي مش عارفة تحوّله لإيه. والـ error ده وقّع الشجرة كلها، مش الـ [[<p>]] بس. و [[tsc]] كان مسكه: [[Type 'User' is not assignable to type 'ReactNode']]، و [[ReactNode]] هو نوع «أي حاجة React تعرف ترسمها».

---

## الخلاصة

| HTML | JSX | ليه |
|---|---|---|
| [[class]] | [[className]] | [[class]] كلمة محجوزة |
| [[for]] | [[htmlFor]] | [[for]] كلمة محجوزة |
| [[style="font-size: 14px"]] | [[style={{ fontSize: 14 }}]] | object، camelCase، والرقم px |
| [[<img>]] | [[<img />]] | أي tag لازم يتقفل |
| أكتر من عنصر | [[<>...</>]] | الـ return قيمة واحدة |
| [[if]] | [[? :]] أو متغير قبل الـ return | [[{ }]] بتاخد expression بس |`,
          lines: [
            R`بيوصف شكل بيانات المستخدم لـ TypeScript: الاسم والصورة نصوص، و [[isAdmin]] صح أو غلط. لو حد بعت user ناقصه حاجة، المحرر هيعلّم عليه قبل ما تشغّل.`,
            R`component بياخد prop اسمها [[user]]. الـ [[{ user }]] destructuring: بنطلّع [[user]] من object الـ props على طول بدل ما نكتب [[props.user]] كل مرة.`,
            R`حساب JavaScript عادي قبل الـ [[return]]: أول حرفين من الاسم بحروف كبيرة. بيتحسب من جديد في كل render، فلو الاسم اتغير الحروف تتغير معاه.`,
            R`القوس عشان الـ JSX على كذا سطر؛ من غيره JavaScript هتحط [[;]] بعد [[return]] وترجّع [[undefined]].`,
            R`Fragment: الـ component لازم يرجّع عنصر واحد من بره، و [[<>]] بيلم الصورة والـ label والباقي من غير ما يضيف [[div]] زيادة في الـ DOM (اللي ممكن يبوّظ تنسيق flex أو grid).`,
            R`الأقواس [[{user.avatar}]] بتحط قيمة JavaScript في الـ attribute بدل نص ثابت. [[className]] بدل [[class]] لأن [[class]] كلمة محجوزة في JavaScript، والـ [[/>]] لازم لأن JSX مبتقبلش [[<img>]] من غير قفلة زي HTML.`,
            R`[[htmlFor]] بدل [[for]] (برضه كلمة محجوزة)، وبتطلع في الـ DOM [[for="bio"]]: بتربط الـ label بالعنصر اللي [[id]] بتاعه [[bio]]، فالضغط على الكلمة يحط الـ focus في الخانة وقارئ الشاشة يقرا اسمها.`,
            R`[[defaultValue]] قيمة أولى بس، وبعدها المتصفح هو اللي ماسك النص اللي بيتكتب (uncontrolled). لو كتبت [[value=""]] من غير [[onChange]] الخانة هتتقفل ومحدش يقدر يكتب فيها، و React هتطلع warning.`,
            R`[[style]] في JSX بياخد object مش نص: القوس الأول معناه «JavaScript جاي»، والتاني هو الـ object نفسه. أسامي الخصائص camelCase ([[fontSize]] مش [[font-size]])، والرقم من غير وحدة بيبقى px، فـ [[14]] بتطلع [[font-size:14px]].`,
            R`مفيش [[if]] جوه JSX لأن المكان ده مستني قيمة مش جملة، فبنستخدم [[? :]]: لو أدمن اعرض الـ span، غير كده [[null]] اللي React مبترسمش منها حاجة.`,
            R`قفلة الـ Fragment: كل اللي جواه اترسم من غير عنصر زيادة.`,
            R`قفلة قوس الـ JSX اللي بعد [[return]].`,
            R`قفلة الـ component [[Profile]].`,
          ],
          sol: R`أول تجربة: المحرر هيعلّم على [[class]] بـ «Property 'class' does not exist... Did you mean 'className'?»، بس Vite مبيعملش type check فالصفحة بتشتغل، وفي الـ console هتلاقي warning من React: «Invalid DOM property $__btclass$__bt. Did you mean $__btclassName$__bt?». يعني شغالة بالصدفة، والـ build ([[tsc -b]]) هيقع.

تاني تجربة: الصفحة بتبقى بيضا وفي الـ console: «Objects are not valid as a React child (found: object with keys {name, avatar, isAdmin})». React بترسم نصوص وأرقام و elements و arrays منهم، لكن object عادي متعرفش ترسمه إزاي. الحل إنك تختار الحقل اللي عايزه: [[{user.name}]]. ولو شفت نفس الـ error مع [[Date]] أو Promise، نفس السبب: حوّلها لنص الأول.`
        },
        {
          cmd: "props",
          title: "ابعت بيانات من component لـ component",
          desc: R`الـ props هي مدخلات الـ component، زي arguments الدالة: الأب بيبعتها كـ attributes، والابن بيستلمها في object واحد وبيعمله destructuring.

الـ props للقراية بس، والابن ميعدّلش فيها أبدًا. لو محتاج قيمة تتغير، دي state (عند الابن أو عند الأب)، وده الفرق الأساسي بينهم. والقيم الافتراضية بتتكتب في الـ destructuring نفسه.`,
          example: R`type ButtonProps = {
  label: string
  variant?: 'primary' | 'ghost'
  onClick: () => void
}
function Button({ label, variant = 'primary', onClick }: ButtonProps) {
  return <button className={$__btbtn btn-$__{variant}$__bt} onClick={onClick}>{label}</button>
}
export default function App() {
  return <Button label="Save" onClick={() => alert('saved')} />
}`,
          try: R`استخدم Button تلات مرات بـ labels مختلفة وواحد منهم [[variant="ghost"]]. بعدين جرّب تكتب [[variant="red"]] وشوف TypeScript بيقولك إيه.`,
          flag: "script",
          deep: {
            why: "نفس الزرار بيظهر في عشرين مكان بكلام وتصرف مختلف. بدل ما تنسخه عشرين مرة، بتعمله مرة واحدة والفرق يجي من الـ props. والبيانات بتنزل في اتجاه واحد (من الأب للابن)، فلما قيمة تطلع غلط بتعرف تدوّر عليها فين.",
            how: R`[[<Button label="Save" onClick={fn} />]] بيتحوّل لـ object فيه [[props: { label: 'Save', onClick: fn }]]، و React بتنادي [[Button(props)]] وقت الرسم. النص بيتكتب بين علامات تنصيص، وأي حاجة تانية (رقم، أو دالة، أو object) بين [[{ }]]. و [[<Button disabled />]] من غير قيمة معناها [[disabled={true}]].

لما الأب يعمل render، كل أولاده بيعملوا render تاني ويستلموا props جديدة، حتى لو القيم نفسها. ده عادي ورخيص غالبًا، وفيه طرق تمنعه لو لزم (المستوى التالت: درس «إمتى بيعيد الرسم» ودرس React.memo).

في وضع التطوير React بتعمل freeze للـ props object، فلو حاولت [[props.label = 'x']] هيرمي error. ده مقصود: الـ component لازم يعامل الـ props كقيمة ثابتة.

و [[{...rest}]] بتعدّي كل الـ props الباقية لعنصر جوه، مفيد في component بيلف [[<input>]] وعايز يسيب الأب يبعت أي attribute.`,
            when: "أي بيانات الـ component محتاجها ومش هو صاحبها: النص، والبيانات اللي هيعرضها، والدوال اللي هينادي عليها لما حاجة تحصل (callbacks).",
            mistakes: R`تعدّل prop جوه الابن. وتنسخ prop في state ([[useState(props.value)]]) وتستغرب إن القيمة متحدثتش لما الأب غيّرها: [[useState]] بياخد القيمة الأولى بس، فاستخدم الـ prop مباشرة. وفي TypeScript تنسى [[?]] للـ prop الاختيارية، فكل اللي بيستخدم الـ component يضطر يبعتها.`
          },
          teach: R`## الفكرة: الأب بيكتب attributes، والابن بيستلمهم object

المثال فيه ٣ حتت: نوع الـ props ([[ButtonProps]])، والابن ([[Button]]) اللي بيستلمها، والأب ([[App]]) اللي بيبعتها. كله اتشغّل في Vite 8.3 + React 19.2 + TypeScript 6.0 في Chrome headless.

---

## ١. [[type ButtonProps]]: العقد بين الأب والابن

~~~text Button.tsx
type ButtonProps = {
  label: string
  variant?: 'primary' | 'ghost'
  onClick: () => void
}
~~~

| السطر | معناه |
|---|---|
| [[label: string]] | نص، و**إجباري**: لو الأب نسيه TypeScript يعترض |
| [[variant?:]] | [[?]] معناها اختياري: الأب يبعته أو لأ |
| [['primary']] والخط الرأسي و [['ghost']] | union: القيمة لازم تبقى واحدة من النصين دول بالظبط، مش أي string |
| [[onClick: () => void]] | دالة مبتاخدش حاجة ([[()]]) ومبترجّعش حاجة مهمة ([[void]]) |

ده TypeScript بس، بيتشال من الـ JavaScript النهائي. شغلته إن الغلط يتمسك وانت بتكتب.

---

## ٢. [[Button]]: الابن

~~~text Button.tsx
function Button({ label, variant = 'primary', onClick }: ButtonProps) {
  return <button className={$__btbtn btn-$__{variant}$__bt} onClick={onClick}>{label}</button>
}
~~~

### الـ parameter

React بتنادي [[Button(props)]] وبتبعتله object واحد فيه كل الـ attributes. والقوسين [[{ label, variant = 'primary', onClick }]] destructuring: بيطلّعوا كل خانة في متغير بنفس اسمها.

و [[variant = 'primary']] قيمة افتراضية: لو [[props.variant]] جت [[undefined]] (الأب مبعتهاش)، تبقى [[primary]].

### الـ [[className]]

[[$__btbtn btn-$__{variant}$__bt]] ده template literal: نص بين علامتين [[$__bt]]، و [[$__{variant}]] جواه بتتبدّل بقيمة المتغير. فلو [[variant]] = [[ghost]] النص يبقى [[btn btn-ghost]]. وهو بين [[{ }]] لأنه JavaScript مش نص ثابت.

### [[onClick={onClick}]]

الشمال: الـ event بتاع عنصر [[<button>]]. اليمين: الدالة اللي الأب بعتها. يعني «لما الزرار يتضغط، نادي دالة الأب». الابن مش عارف الدالة بتعمل إيه، ومش محتاج يعرف.

---

## ٣. [[App]]: الأب

~~~text App.tsx
export default function App() {
  return <Button label="Save" onClick={() => alert('saved')} />
}
~~~

- [[label="Save"]]: النص بيتبعت بين علامات تنصيص.
- [[onClick={() => alert('saved')}]]: أي حاجة مش نص (دالة، أو رقم، أو object) بتتبعت بين [[{ }]]. هنا arrow function لما تتنادى تعمل [[alert]].
- [[variant]] مش مبعوتة، فهتاخد الافتراضي.

### الـ props بتوصل شكلها إيه؟

ده الـ object اللي React بتبعته للابن، طبعناه في Node لـ [[<Button label="Save" onClick={fn} disabled />]]:

~~~text الناتج (Node)
{ label: 'Save', onClick: [Function: fn], disabled: true }
~~~

لاحظ [[disabled]] من غير قيمة وصلت [[true]].

---

## ٤. الناتج بالـ solCode (٣ زراير)

~~~text الناتج (Chrome)
<button class="btn btn-primary">Save</button>
<button class="btn btn-ghost">Cancel</button>
<button class="btn btn-primary">Delete</button>
~~~

Save و Delete أخدوا [[btn-primary]] من القيمة الافتراضية، و Cancel أخد [[btn-ghost]] لأن الأب بعتها. ولما ضغطنا Save ظهر [[alert]] فيه [[saved]]: الابن نادى دالة الأب.

---

## ٥. [[variant="red"]]

~~~text tsc
error TS2322: Type '"red"' is not assignable to type '"primary" | "ghost" | undefined'.
~~~

اقرا الرسالة: النوع المسموح [[primary]] أو [[ghost]] أو [[undefined]] (الأخيرة جت من [[?]]). وفي الصفحة نفسها الزرار طلع [[class="btn btn-red"]] عادي، لأن Vite في التطوير بيشيل الأنواع من غير ما يفحصها. [[npm run build]] هو اللي بيشغّل [[tsc]] ويقع.

---

## ٦. الابن ميعدّلش الـ props

جرّبنا [[props.label = 'x']] جوه component في وضع التطوير:

~~~text الـ Console
Cannot assign to read only property 'label' of object '#<Object>'
~~~

React عاملة freeze للـ object. ولو محتاج قيمة تتغير، دي state مش prop.

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[<Button label="Save" />]] | الأب بيبعت، والنص بين علامات تنصيص |
| [[onClick={fn}]] | أي حاجة غير النص بين [[{ }]] |
| [[function Button({ label })]] | الابن بيستلم object ويعمل destructuring |
| [[variant = 'primary']] | قيمة لو الأب مبعتش |
| [[variant?:]] | prop اختيارية في TypeScript |
| الـ props | قراية بس. التغيير يبقى state |`,
          lines: [
            R`بيعرّف شكل الـ props اللي [[Button]] بيقبلها. فايدته إن أي حد يستخدم الزرار غلط (ينسى label أو يبعت variant مش موجود) المحرر يعلّم عليه على طول.`,
            R`نص الزرار، وإجباري لأن مفيش [[?]] بعد اسمه، فـ [[<Button />]] من غير label هيبقى خطأ في TypeScript.`,
            R`شكل الزرار. الـ [[?]] معناها اختياري، والنوع بيحصر القيم في [['primary']] أو [['ghost']] بس، فلو حد كتب [['danger']] هيتعلّم عليه بدل ما يطلع زرار من غير تنسيق.`,
            R`prop من نوع دالة: الأب بيبعتها، والزرار بيناديها لما يتداس. ده الطريق اللي الابن يبلّغ بيه الأب بحاجة، لأن الـ props بتنزل من الأب للابن بس.`,
            R`قفلة الـ type.`,
            R`بيطلّع الـ props التلاتة بـ destructuring، و [[variant = 'primary']] قيمة افتراضية بتتستخدم لو الأب مبعتش variant. والـ [[: ButtonProps]] بتربط الـ props بالشكل اللي فوق.`,
            R`الكلاس بيتبني بـ template literal، فيطلع [[btn btn-primary]] أو [[btn btn-ghost]] حسب الـ prop. [[onClick={onClick}]] بيدّي الزرار الدالة نفسها من غير ما يناديها، و [[{label}]] بيحط النص جوه الزرار.`,
            R`قفلة الـ component [[Button]].`,
            R`الأب: الـ component اللي بيستخدم [[Button]] وبيقرر هيبعتله إيه.`,
            R`النص الثابت بيتبعت بين علامات تنصيص ([[label="Save"]])، وأي قيمة JavaScript زي الدالة بتتبعت بين [[{ }]]. مبعتناش variant، فهيبقى [[primary]]. ولو كتبت [[onClick={alert('saved')}]] من غير [[() =>]] الـ alert هيطلع وقت الرسم مش وقت الضغط.`,
            R`قفلة [[App]].`,
          ],
          sol: R`التلات زراير بيظهروا بالـ labels بتاعتهم. اللي بعتله [[variant="ghost"]] الـ class بتاعه [[btn btn-ghost]]، والباقيين [[btn btn-primary]] لأن الـ default في الـ destructuring اشتغل.

مع [[variant="red"]] المحرر بيقول: «Type '"red"' is not assignable to type '"primary" | "ghost" | undefined'». لاحظ إن الصفحة في [[npm run dev]] ممكن تفضل شغالة والزرار ياخد [[btn-red]]، لأن Vite مبيعملش type check، لكن [[npm run build]] هيقع بنفس الـ error. ده بالظبط فايدة الـ union: الغلطة تتمسك قبل ما توصل للمستخدم.`,
          solCode: R`export default function App() {
  return (
    <>
      <Button label="Save" onClick={() => alert('saved')} />
      <Button label="Cancel" variant="ghost" onClick={() => alert('cancel')} />
      <Button label="Delete" onClick={() => alert('deleted')} />
    </>
  )
}`
        },
        {
          cmd: "children",
          title: "component يلف حوالين أي محتوى (composition)",
          desc: R`[[children]] prop خاصة: أي حاجة تكتبها بين فتحة الـ component وقفلته بتوصله فيها. كده تعمل Card أو Modal أو Layout يلف أي محتوى من غير ما يعرف هو إيه.

ودي أساس الـ composition: بدل component واحد ضخم بياخد عشرين prop، بتركّب components صغيرة جوه بعض. ولو محتاج أكتر من «فتحة»، ابعت JSX في props عادية زي [[actions]] أو [[sidebar]].`,
          example: R`import type { ReactNode } from 'react'

function Card({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="card">
      <header>{title} {actions}</header>
      <div className="card-body">{children}</div>
    </section>
  )
}
export default function Orders() {
  return <Card title="Orders" actions={<button>Export</button>}><p>No orders yet.</p></Card>
}`,
          try: R`استخدم نفس Card مرتين: مرة جواه جدول، ومرة جواه فورم. وجرّب تبعت [[actions]] فيها زرارين جوه Fragment.`,
          flag: "script",
          deep: {
            why: R`من غير composition بتلاقي نفسك بتعدّي بيانات على components مبتستخدمهاش عشان توصل لحفيد تحت (prop drilling)، أو بتعمل component واحد بياخد [[showHeader]] و [[headerColor]] و [[showFooter]] و... لحد ما يبقى مستحيل يتفهم.`,
            how: R`الـ JSX اللي بين الفتحة والقفلة بيتحط في [[props.children]]: ممكن يبقى نص، أو عنصر واحد، أو array عناصر. والنوع المناسب في TypeScript هو [[ReactNode]]، وبيقبل أي حاجة React تعرف ترسمها.

الـ composition بيحل الـ prop drilling قبل ما تفكر في context: بدل ما [[Layout]] ياخد [[user]] ويعدّيه لـ [[Sidebar]] اللي يعدّيه لـ [[Avatar]]، الصفحة نفسها تكتب [[<Layout sidebar={<Avatar user={user} />}>]]. كده Layout عمره ما لمس user.

وفيه فايدة أداء كمان: العناصر اللي في [[children]] الأب هو اللي عملها. فلو Card عنده state وعمل render، الـ children مبيعملوش render تاني طول ما الأب اللي فوق مغيّرهاش، لأنها نفس الـ objects.

وخد بالك من الفرق بين [[icon={Star}]] (بتبعت الـ component نفسه، والابن يرسمه [[<Icon />]]) و [[icon={<Star />}]] (بتبعت عنصر جاهز). الاتنين صح بس لازم تعرف بتعمل أنهي.`,
            when: "Layouts، و Cards، و Modals، و Providers (زي [[<QueryClientProvider>]] اللي بيلف التطبيق كله)، وأي component شغلته «يلف» أو «يرتّب» محتوى.",
            mistakes: R`تستخدم [[React.Children.map]] و [[cloneElement]] عشان تعدّل الـ children من جوه: هش وبيبوظ لو حد لف الابن في div. وتلجأ لـ context أو store عام بدري، والمشكلة كانت محلولة بإنك تبعت JSX جاهز.`
          },
          teach: R`## الفكرة: Card إطار، واللي جواه بييجي من برا

[[Card]] بيرسم إطار ثابت (عنوان، ومكان للأزرار، وجسم)، ومش عارف إيه اللي هيتحط جواه. الأب هو اللي بيقرر. كله اتشغّل في Vite 8.3 + React 19.2 في Chrome headless.

---

## ١. [[import type { ReactNode } from 'react']]

[[ReactNode]] نوع TypeScript معناه «أي حاجة React تعرف ترسمها»: نص، أو رقم، أو عنصر JSX، أو array منهم، أو [[null]]. و [[import type]] معناها إننا بنستورد نوع بس، فالسطر ده بيتشال كله من الـ JavaScript النهائي.

---

## ٢. [[Card]]

~~~text Card.tsx
function Card({ title, actions, children }: { title: string; actions?: ReactNode; children: ReactNode }) {
  return (
    <section className="card">
      <header>{title} {actions}</header>
      <div className="card-body">{children}</div>
    </section>
  )
}
~~~

### الـ props التلاتة

| الاسم | النوع | جاي منين |
|---|---|---|
| [[title]] | [[string]] | attribute عادي: [[title="Orders"]] |
| [[actions]] | [[ReactNode]] اختياري ([[?]]) | attribute قيمته JSX: [[actions={<button>Export</button>}]] |
| [[children]] | [[ReactNode]] | **مش attribute**: أي حاجة بين [[<Card>]] و [[</Card>]] |

[[children]] اسمها محجوز: React بتاخد اللي بين الفتحة والقفلة وتحطه في الخانة دي لوحدها. و [[actions]] اسم احنا اخترناه، prop عادية بس قيمتها JSX. يعني عندك «فتحتين»: واحدة اسمها [[children]] والتانية [[actions]].

### الـ JSX

- [[<header>{title} {actions}</header>]]: العنوان، ومسافة، وأي أزرار اتبعتت. ولو [[actions]] مبعتتش، بتبقى [[undefined]] ومبيترسمش حاجة.
- [[<div className="card-body">{children}</div>]]: هنا بيتحط المحتوى اللي الأب كتبه.

---

## ٣. [[Orders]]: الأب

~~~text Orders.tsx
<Card title="Orders" actions={<button>Export</button>}><p>No orders yet.</p></Card>
~~~

- [[actions={<button>Export</button>}]]: JSX كـ قيمة. العنصر ده بيتعمل هنا في [[Orders]] ويتبعت جاهز.
- [[<p>No orders yet.</p>]] بين [[<Card>]] و [[</Card>]]: ده [[children]].

~~~text الناتج (Chrome)
<section class="card">
  <header>Orders <button>Export</button></header>
  <div class="card-body"><p>No orders yet.</p></div>
</section>
~~~

(مقسوم سطور عشان يتقري.) [[Card]] نفسه اختفى، والـ [[<button>]] اتحط في الـ header، والـ [[<p>]] في الجسم.

---

## ٤. الـ solCode: نفس Card بمحتوى مختلف

~~~text الناتج (Chrome)
<section class="card"><header>Orders <button>Export</button><button>Print</button></header>
  <div class="card-body"><table><tbody><tr><td>#1001</td><td>250 EGP</td></tr></tbody></table></div></section>
<section class="card"><header>New customer </header>
  <div class="card-body"><form><input placeholder="Name" name="name"><button>Save</button></form></div></section>
~~~

- [[actions={<><button>Export</button><button>Print</button></>}]]: زرارين في prop واحدة، ملفوفين في Fragment ([[<>...</>]]) لأن القيمة لازم تبقى حاجة واحدة. والـ Fragment مبيظهرش في الـ HTML.
- الكارت التاني من غير [[actions]]، فالـ header فيه العنوان ومسافة بس.
- [[Card]] متغيرش ولا حرف.

---

## ٥. لو بعت array بدل Fragment

[[actions={[<button>A</button>, <button>B</button>]}]] اترسم صح، بس الـ Console قال:

~~~text الـ Console
Each child in a list should have a unique "key" prop.
~~~

أي array من العناصر React بتعتبرها list ومحتاجة [[key]] لكل عنصر (درس key). الـ Fragment مش list، فمفيش تحذير.

## ٦. لو نسيت [[children]]

[[<Card title="Empty" />]]:

~~~text tsc
error TS2741: Property 'children' is missing in type '{ title: string; }' but required in type '{ title: string; actions?: ReactNode; children: ReactNode; }'.
~~~

لأن [[children]] في النوع من غير [[?]]، يعني إجبارية. ولو عايزها اختيارية: [[children?: ReactNode]].

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[<Card>...</Card>]] | اللي في النص بيوصل في [[children]] |
| [[actions={<button />}]] | فتحة تانية: prop عادية قيمتها JSX |
| [[ReactNode]] | النوع اللي يقبل أي حاجة تترسم |
| أكتر من عنصر في prop | لفّهم في [[<>...</>]]، مش array |
| [[Card]] | ميعرفش المحتوى، فينفع في أي صفحة |`,
          lines: [
            R`[[ReactNode]] نوع بيقبل أي حاجة React تعرف ترسمها: JSX، نص، رقم، [[null]]، أو array منهم. [[import type]] لأنه نوع بس، فبيتشال كله من الـ JavaScript النهائي.`,
            R`[[Card]] بياخد 3 props: [[title]] نص، و [[actions]] فتحة اختيارية لأي JSX (زي أزرار)، و [[children]]: الـ prop الخاص اللي React بتملاه لوحدها بأي حاجة تتكتب بين [[<Card>]] و [[</Card>]].`,
            R`بداية الـ JSX، والقوس عشان يبقى على كذا سطر.`,
            R`العنصر الخارجي اللي بيعمل شكل الكارت (الحدود والخلفية من كلاس [[card]] في الـ CSS). كل اللي جواه هيتلف بالشكل ده.`,
            R`العنوان، وجنبه أي JSX اتبعت في [[actions]]. لو الأب مبعتش actions القيمة [[undefined]] و React مبترسمش حاجة مكانها، فمش محتاج [[if]].`,
            R`هنا بيترسم المحتوى اللي الأب حطه بين [[<Card>]] و [[</Card>]]. [[Card]] مش عارف ولا محتاج يعرف ده جدول ولا فقرة: هو بيدّي الإطار بس، فنفس الكارت ينفع لأي محتوى.`,
            R`قفلة الـ [[section]]: كده كل المحتوى اتلف جوه الكارت.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[Card]].`,
            R`صفحة الطلبات: بتستخدم [[Card]] وبتقرر هتحط جواه إيه.`,
            R`[[actions]] بتاخد JSX كقيمة بين [[{ }]] (زرار Export)، واللي بين الفتحة والقفلة ([[<p>No orders yet.</p>]]) بيوصل لـ [[Card]] كـ [[children]]. كده الأب حط محتوى في مكانين مختلفين في الكارت.`,
            R`قفلة [[Orders]].`,
          ],
          sol: R`نفس الإطار (العنوان والزرار فوق) بيتكرر، والجسم هو اللي بيتغير: جدول في مرة وفورم في مرة. Card نفسه متغيرش ولا سطر، لأنه مش عارف ولا محتاج يعرف إيه اللي جواه.

الـ Fragment بيخليك تبعت أكتر من عنصر في prop واحدة من غير div زيادة. لو بعتهم كـ array ([[actions={[<button/>, <button/>]}]]) هيشتغل بس هتلاقي warning إن كل child في list محتاج key. ولو TypeScript اشتكى إن [[children]] ناقصة، يبقى استخدمت Card من غير ما تحط حاجة بين الـ tags.`,
          solCode: R`export function Pages() {
  return (
    <>
      <Card title="Orders" actions={<><button>Export</button><button>Print</button></>}>
        <table>
          <tbody><tr><td>#1001</td><td>250 EGP</td></tr></tbody>
        </table>
      </Card>
      <Card title="New customer">
        <form><input name="name" placeholder="Name" /><button>Save</button></form>
      </Card>
    </>
  )
}`
        }
      ]
    }
  ]
});
