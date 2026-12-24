// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الصفحة بتتفاعل: state و events و lists",
      l: 1,
      n: "القارئ يغيّر الشاشة بتغيير الـ state بس: يستقبل events، ويرسم list من بيانات، ويعدّل objects و arrays من غير mutation.",
      items: [
        {
          cmd: "UI = f(state)",
          title: "React بتحل مشكلة إيه أصلًا",
          desc: R`React مكتبة بتخليك توصف الشاشة كدالة في البيانات: تقول «لو الـ state كده، الشاشة شكلها كده»، وهي اللي تعدّل الـ DOM لما البيانات تتغير.

من غيرها بتكتب كود بيدوّر على العناصر ويعدّلها بإيدك: [[querySelector]] و [[textContent]] و [[classList.add]]. ومع كل feature جديدة الحالات بتكتر، لحد ما الشاشة تبقى مش متطابقة مع البيانات. في React انت بتغيّر البيانات بس، والشاشة بتتحسب من جديد.`,
          example: R`// من غير React: انت اللي بتعدّل الـ DOM
button.addEventListener('click', () => {
  count++
  label.textContent = String(count)
})
// بـ React: بتوصف الشاشة، وهي بتعدّل الـ DOM
function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}`,
          try: R`في مشروع الـ lab امسح اللي في [[src/App.tsx]] وحط الـ Counter ده ([[import { useState } from 'react']] فوق، و [[export default]] قبل function). اضغط الزرار، وافتح React DevTools وشوف الـ state بتتغير مع كل ضغطة.`,
          flag: "script",
          deep: {
            why: "الشاشة في أي تطبيق حقيقي بتعتمد على بيانات كتير: المستخدم داخل ولا لأ، والسلة فيها كام حاجة، والطلب لسه بيحمّل ولا خلص. لو بتعدّل الـ DOM بإيدك، لازم تفتكر كل مكان بيتأثر بكل تغيير، وأي نسيان يبقى bug. React بتقلب المعادلة: انت بتقول الشاشة شكلها إيه في كل حالة، وهي اللي تتكفّل بالتعديل.",
            how: R`الـ component دالة JavaScript عادية بترجع وصف للشاشة (JSX). لما الـ state تتغير، React بتنادي الدالة تاني، ودي اسمها render، فترجع وصف جديد.

الوصف ده مش DOM. هو objects عادية شكلها [[{ type: 'button', props: {...} }]]، واللي الناس بتسميه virtual DOM. React بتقارن الوصف الجديد بالقديم، وتطبّق الفرق بس على الـ DOM الحقيقي. لو الرقم بس اللي اتغير، هي بتغيّر النص ده بس، مش الزرار كله.

عشان كده جملة «UI = f(state)» حقيقية: نفس الـ props ونفس الـ state لازم يطلعوا نفس الشاشة. والـ component لازم يبقى pure: وهو بيترسم ميعدّلش حاجة برا نفسه (ميبعتش request، ميغيّرش متغير global). الحاجات دي مكانها الـ events والـ effects، وده هتشوفه في المستوى التاني.

والملف اللي بيشغّل كل ده [[src/main.tsx]]: [[createRoot(document.getElementById('root')).render(<App />)]]، يعني «امسك الـ div اللي في index.html وارسم App جواه».`,
            when: "أي واجهة فيها تفاعل وبيانات بتتغير: dashboards، ومتاجر، وفورمات كتير، ولوحات أدمن. لصفحة ثابتة (landing فيها نص وصور) React ممكن تبقى زيادة، و HTML و CSS كفاية، أو Next.js بيطلّعها static.",
            mistakes: R`تفتكر إن React framework كامل: هي مكتبة للواجهة بس. الراوتنج، وجلب البيانات، والـ state العام مكتبات تانية (React Router و TanStack Query و Zustand) أو framework زي Next.js. وتعدّل الـ DOM بإيدك جوه component ([[document.getElementById('x').style.color = 'red']]): React مش هتعرف، وأول render ممكن يمسح تعديلك. ولو محتاج تلمس الـ DOM فعلًا، فيه [[useRef]] في المستوى التاني.`
          },
          teach: R`## الفكرة: نفس العداد بطريقتين

المثال بيعمل نفس الحاجة مرتين: زرار عليه رقم، وكل ضغطة تزوّده واحد. المرة الأولى JavaScript عادي بيلمس الـ DOM بإيده، والتانية React. الفرق بينهم هو الدرس كله. جزء JavaScript العادي اتشغّل في Node 24 بـ jsdom (مكتبة بتعمل DOM وهمي)، وجزء React في مشروع Vite 8.3 + React 19.2 في Chrome headless.

---

## ١. من غير React

~~~text vanilla.js
button.addEventListener('click', () => {
  count++
  label.textContent = String(count)
})
~~~

المثال مفترض إن [[button]] و [[label]] عناصر جبتهم قبل كده بـ [[document.querySelector]]، و [[count]] متغير [[let]] بيبدأ بصفر.

- [[addEventListener('click', ...)]]: «لما حد يضغط على الزرار، نفّذ الدالة دي».
- [[() => { ... }]]: arrow function، دالة من غير اسم بتتبعت كـ قيمة.
- [[count++]]: زوّد المتغير واحد. ده بيغيّر **البيانات** بس، الشاشة لسه زي ما هي.
- [[label.textContent = String(count)]]: انت بنفسك بتروح للعنصر وتكتب فيه الرقم الجديد. [[textContent]] هو النص اللي جوه العنصر، و [[String()]] بيحوّل الرقم لنص.

بعد ضغطتين:

~~~text الناتج (jsdom)
<button id="b">+</button><span id="label">2</span>
~~~

شغال. بس لاحظ إن فيه **خطوتين**: تغيّر البيانات، وتفتكر تغيّر الشاشة. لو الرقم ده ظاهر في ٣ أماكن (العنوان، والسلة، والـ badge)، لازم تفتكر الـ ٣. ولو نسيت واحد، الشاشة بتعرض رقم غلط.

---

## ٢. بـ React

~~~text Counter.tsx
function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}
~~~

### [[const [count, setCount] = useState(0)]]

[[useState]] دالة من React (لازم [[import { useState } from 'react']] فوق) بترجّع array فيها حاجتين، و [[const [a, b] = ...]] ده array destructuring: بياخد أول عنصر في [[count]] والتاني في [[setCount]].

| الاسم | هو إيه |
|---|---|
| [[count]] | القيمة الحالية. أول مرة [[0]] لأننا بعتنا [[0]] |
| [[setCount]] | الدالة اللي بتغيّر القيمة وبتقول لـ React «ارسم تاني» |

(تفاصيل [[useState]] كلها في درسها في القسم الجاي.)

### [[return <button onClick={...}>{count}</button>]]

- [[onClick={() => setCount(count + 1)}]]: لما الزرار يتضغط، اطلب إن [[count]] تبقى القيمة + 1. مفيش ولا كلمة عن الـ DOM.
- [[{count}]]: اعرض القيمة جوه الزرار.

### الـ JSX ده بيبقى إيه؟

الـ component بيرجّع object بيوصف الشاشة، مش عنصر DOM. ده اللي طبعناه بـ [[console.log]] لنفس الزرار في Node:

~~~text الناتج (Node)
{
  '$$typeof': Symbol(react.transitional.element),
  type: 'button',
  key: null,
  ref: null,
  props: { onClick: [Function: onClick], children: 0 }
}
~~~

[[type]] اسم العنصر، و [[props]] فيها الـ [[onClick]] والمحتوى ([[children: 0]]). و [[$$typeof]] علامة React بتستخدمها عشان تتأكد إن الـ object ده عنصر React فعلًا. الـ objects دي هي اللي الناس بتسميها **virtual DOM**.

---

## ٣. اللي بيحصل مع كل ضغطة

1. الضغطة بتنادي [[setCount(1)]].
2. React بتحفظ القيمة الجديدة وتنادي [[Counter()]] **من الأول**. ده اسمه render.
3. المرة دي [[useState]] بترجّع [[1]]، فالـ JSX بقى [[<button>1</button>]].
4. React بتقارن الوصف الجديد بالقديم: نفس الزرار، النص بس اللي اتغير. فبتغيّر النص ده بس في الـ DOM.

والناتج الحقيقي في الصفحة بعد كل ضغطة:

~~~text الناتج (Chrome)
initial        <button>0</button>
after click 1  <button>1</button>
after click 2  <button>2</button>
after click 3  <button>3</button>
~~~

انت مكتبتش ولا سطر بيلمس الـ DOM. ولو الرقم ظاهر في ٣ أماكن، كلهم بيقروا من نفس [[count]]، فمستحيل يختلفوا. ده معنى [[UI = f(state)]]: الشاشة ([[UI]]) نتيجة دالة ([[f]]) في البيانات ([[state]]).

---

## الخلاصة

| | من غير React | بـ React |
|---|---|---|
| لما البيانات تتغير | بتغيّرها، وتعدّل الـ DOM بإيدك | بتغيّرها بـ [[setCount]] بس |
| مين بيعدّل الـ DOM | انت | React، بعد ما تقارن القديم بالجديد |
| لو الرقم في كذا مكان | لازم تفتكرهم كلهم | كلهم بيتحسبوا من نفس الـ state |
| الـ component | | دالة بتتنادى من الأول مع كل تغيير |`,
          lines: [
            R`الطريقة القديمة (JavaScript من غير React): بتقول للمتصفح «لما الزرار ده يتداس، نادي الدالة دي». انت اللي ماسك الزرار، وانت المسؤول عن كل اللي يحصل بعدها.`,
            R`بتزوّد المتغير. بس ده رقم في الذاكرة: الشاشة مش عارفة إنه اتغير، وهتفضل تعرض الرقم القديم لحد ما تحدّثها بإيدك.`,
            R`وبعدين لازم تحدّث النص في الـ DOM بنفسك. لو الرقم ظاهر في 3 أماكن ونسيت واحد، الشاشة بقت بتعرض أرقام مختلفة، وده بالظبط اللي React جت تحله.`,
            R`قفلة الدالة وقفلة [[addEventListener]].`,
            R`نفس الفكرة بـ React: component، دالة اسمها بحرف كبير بترجّع شكل الشاشة. React بتناديها تاني لوحدها كل ما الـ state بتاعتها تتغير.`,
            R`[[useState(0)]] بتدّي الـ component ذاكرة بتفضل بين الرسمات: [[count]] القيمة الحالية (أول مرة 0)، و [[setCount]] الدالة اللي بتغيّرها. لما تناديها React بتعيد تنادي [[Counter]] بالقيمة الجديدة وترسم.`,
            R`الزرار بيعرض [[count]]، والضغطة بتنادي [[setCount(count + 1)]] بس، ومفيش ولا سطر بيلمس الـ DOM: React بتحسب الشكل الجديد وتغيّر الرقم لوحدها. والـ [[() =>]] لازمة: [[onClick={setCount(count + 1)}]] هتتنادى وقت الرسم نفسه مش وقت الضغط، فتعمل render ورا render لحد ما React توقفك بـ error.`,
            R`قفلة الـ component.`,
          ],
          sol: R`الزرار يبدأ بـ [[0]] وكل ضغطة يزيد واحد. في React DevTools افتح تاب Components واختار [[Counter]]: تحت hooks هتلاقي [[State: 3]] مثلًا، والرقم بيتغير مع كل ضغطة في نفس اللحظة اللي الزرار بيتغير فيها. انت مكتبتش ولا سطر بيلمس الـ DOM: غيّرت الـ state بس، و React حسبت الشاشة من جديد.

لو الصفحة بيضا والـ console فيه [[useState is not defined]]، نسيت الـ import. ولو فيه «does not provide an export named 'default'»، نسيت [[export default]]، لأن [[main.tsx]] بيعمل [[import App from './App']].`,
          solCode: R`import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(count + 1)}>{count}</button>
}`
        },
        {
          cmd: "useState",
          title: "خلي الـ component يفتكر قيمة ويعيد الرسم لما تتغير",
          desc: R`[[useState]] بيدّيك قيمة ودالة تغيّرها. لما تنادي الدالة، React بتحفظ القيمة الجديدة وتعيد رسم الـ component بيها.

متغير عادي ([[let count = 0]]) مش هينفع: بيرجع صفر مع كل render، وتغييره مش بيقول لـ React ترسم. والقيمة جوه الـ render الواحد ثابتة (snapshot)، فلو هتحسب من القيمة القديمة استخدم الـ updater: [[setCount(c => c + 1)]].`,
          example: R`import { useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  function addFour() {
    setCount(count + 1)
    setCount(count + 1)
    setCount(c => c + 1)
    setCount(c => c + 1)
  }
  console.log('render', count)
  return <button onClick={addFour}>{count}</button>
}
// أول ضغطة: 3 مش 4، والـ console بيطبع render مرة واحدة بس (في Strict Mode وقت التطوير هتشوفه مرتين بنفس الرقم: ده نفس الـ render بيتنادى مرتين، مش أربعة)`,
          try: R`خمّن الرقم قبل ما تضغط. بعدين حط [[alert(count)]] بعد الـ setCount وشوف إنه بيطبع القيمة القديمة.`,
          flag: "script",
          deep: {
            why: "الـ component دالة بتتنادي من الأول مع كل render، فأي متغير جواها بيتولد من جديد. محتاج مكان برا الدالة يفضل فيه الرقم بين الـ renders، وطريقة تقول بيها لـ React «حاجة اتغيرت، ارسم تاني». [[useState]] بيدّيك الاتنين.",
            how: R`الـ state مش محفوظة جوه الدالة. React بتحفظها في الـ component instance بتاعها (fiber)، في list بالترتيب. أول [[useState]] في الدالة ليه الخانة الأولى، والتاني التانية، وهكذا. عشان كده الـ hooks لازم تتنادى بنفس الترتيب كل مرة.

[[setCount(x)]] مش بتغيّر [[count]] حالًا. بتحط التحديث في طابور وتطلب render. وكل الـ setState اللي حصلت في نفس الـ event بتتجمع في render واحد (batching). عشان كده الـ console طبع render واحد بس (أو نفس السطر مرتين في Strict Mode وقت التطوير، مش أربعة).

في المثال: [[count]] جوه الدالة دي صفر طول الوقت. أول سطرين بيقولوا «خليها 0 + 1» مرتين، يعني 1. والـ updater [[c => c + 1]] بياخد آخر قيمة في الطابور، فبتبقى 2 وبعدين 3.

ولو القيمة الجديدة زي القديمة بالظبط ([[Object.is]])، React ممكن تتخطى الـ render. والقيمة الأولى لو حسابها تقيل ابعتها دالة: [[useState(() => loadInitial())]] عشان تتحسب مرة واحدة مش مع كل render.`,
            when: "أي قيمة بتتغير مع الوقت وبتأثر على اللي ظاهر، والـ component ده صاحبها: نص input، أو modal مفتوح ولا لأ، أو التاب المختار.",
            mistakes: R`تستنى [[count]] يتغير على السطر اللي بعد [[setCount]]. وتعدّل object أو array في مكانه ([[items.push]]) بدل ما تعمل نسخة جديدة (الدرس الجاي). وتكتب [[useState(expensive())]] فالحساب يحصل كل render ويترمي. وتخزّن في state حاجة تقدر تحسبها من state تانية (درس derived state).`
          },
          teach: R`## الفكرة: ٤ مرات «زوّد واحد»، والنتيجة ٣

المثال زرار، وكل ضغطة بتنادي [[setCount]] ٤ مرات. لو فاكر إن الرقم هيزيد ٤، الدرس ده هيوريك ليه لأ. اتشغّل في Vite 8.3 + React 19.2 في وضع التطوير (جوه [[<StrictMode>]] زي القالب) في Chrome headless.

---

## ١. [[import { useState } from 'react']]

[[useState]] دالة من React. والأقواس [[{ }]] في الـ import معناها «هات الحاجة اللي اسمها كده بالظبط» (named import)، عكس [[export default]] اللي بيتستورد من غير أقواس.

والدوال اللي بتبدأ بـ [[use]] اسمها **hooks**: دوال React بتديك قدرات جوه الـ component، وليها قاعدة: تتنادى في أول الـ component، مش جوه [[if]] ولا loop (ليه؟ تحت في رقم ٥).

---

## ٢. [[const [count, setCount] = useState(0)]]

| الحتة | معناها |
|---|---|
| [[useState(0)]] | «اعمل خانة ذاكرة، وأول قيمة فيها 0» |
| بيرجّع | array فيها عنصرين: القيمة الحالية، ودالة تغيّرها |
| [[[count, setCount]]] | array destructuring: الأول في [[count]] والتاني في [[setCount]]. الأسماء انت بتختارها، والعادة [[x]] و [[setX]] |
| [[const]] | المتغير مش هيتغير **في الـ render ده**. القيمة الجديدة بتيجي في render جديد |

---

## ٣. [[addFour]] سطر سطر

~~~text Counter.tsx
function addFour() {
  setCount(count + 1)
  setCount(count + 1)
  setCount(c => c + 1)
  setCount(c => c + 1)
}
~~~

أهم معلومة: [[setCount]] **مبتغيّرش** [[count]]. بتحط طلب في طابور، و React بتنفّذ الطابور بعد ما الـ handler يخلص. و [[count]] في الضغطة الأولى قيمته [[0]] طول ما الدالة شغالة.

فيه نوعين من الطلبات:

- **قيمة**: [[setCount(count + 1)]] هي [[setCount(1)]]، يعني «خليها 1»، مهما كان اللي قبلها.
- **دالة** (updater): [[setCount(c => c + 1)]] يعني «خد آخر قيمة في الطابور وزوّد عليها». و [[c => c + 1]] arrow function بتاخد [[c]] وترجّع [[c + 1]].

React بتمشي على الطابور بالترتيب:

| الطلب | قبله | بعده |
|---|---|---|
| [[setCount(0 + 1)]] | 0 | 1 |
| [[setCount(0 + 1)]] | 1 | 1 (تاني «خليها 1») |
| [[setCount(c => c + 1)]] | 1 | 2 |
| [[setCount(c => c + 1)]] | 2 | 3 |

---

## ٤. اللي حصل فعلًا

~~~text الناتج (Chrome، وضع التطوير)
initial         <button>0</button>
after click 1   <button>3</button>
after click 2   <button>6</button>
~~~

~~~text الـ Console
render 0
render 0
>> click 1
render 3
render 3
>> click 2
render 6
render 6
~~~

([[>> click]] علامة احنا حطيناها في الـ log عشان تعرف فين الضغطة.)

- **الرقم**: 3 مش 4، زي الجدول. والضغطة التانية بدأت من 3 فوصلت 6.
- **عدد الـ renders**: الـ ٤ طلبات عملوا render **واحد** بقيمة 3، مش ٤ renders. ده اسمه **batching**: React بتجمّع كل الـ setState اللي في نفس الـ event.
- **السطر المتكرر**: [[render 3]] ظهر مرتين لأن [[<StrictMode>]] في التطوير بينادي الـ component مرتين بنفس القيمة عشان يكشف الـ components اللي مش pure. ده render واحد اتنادى مرتين، مش اتنين. وفي الـ build العادي بيظهر مرة.

### تجربة [[alert(count)]]

حطينا [[alert(count)]] بعد آخر [[setCount]]:

~~~text الناتج
>> click 1   alert: 0
>> click 2   alert: 3
~~~

في الضغطة الأولى، بعد ٤ مرات set، [[count]] لسه 0. ده معنى «الـ state snapshot»: كل render ليه نسخته الثابتة من القيم.

---

## ٥. الـ state محفوظة فين؟

[[Counter]] دالة بتتنادى من الأول في كل render، فأي [[let]] جواها بيرجع لقيمته الأولى. [[useState]] مش بيحفظ جوه الدالة، React بتحفظ القيمة برا، في لستة خاصة بالـ component ده، بالترتيب: أول [[useState]] ليه الخانة الأولى، والتاني التانية. عشان كده لازم الـ hooks تتنادى بنفس الترتيب في كل render: لو واحد جوه [[if]] واتخطّى مرة، الخانات هتتلخبط.

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[useState(0)]] | خانة ذاكرة، أولها 0 |
| [[setCount(x)]] | طلب: «خليها x» في الـ render الجاي |
| [[setCount(c => c + 1)]] | طلب: «زوّد على آخر قيمة»، استخدمه لما الجديد معتمد على القديم |
| batching | كل الـ set في نفس الـ event = render واحد |
| [[count]] بعد [[setCount]] | لسه القديمة لحد الـ render الجاي |
| log مرتين في التطوير | [[StrictMode]]، مش bug |`,
          lines: [
            R`[[useState]] hook بيدّي الـ component ذاكرة بتفضل بين الرسمات. المتغير العادي بيرجع لقيمته الأولى كل مرة React تنادي الدالة، لكن الـ state React بتحفظها برّه الدالة.`,
            R`component عادي. React هتناديه أول مرة، وتاني كل ما الـ state بتاعته تتغير.`,
            R`[[useState]] بترجّع array فيه حاجتين بنفكّهم: [[count]] القيمة في الـ render ده، و [[setCount]] اللي بتطلب قيمة جديدة و render جديد. الـ [[0]] بتتستخدم في أول render بس، وبعد كده React بتتجاهلها وترجّع القيمة المحفوظة.`,
            R`الدالة اللي هتتنادى مع الضغطة. اسمها «زوّد 4»، بس هنشوف إنها بتزوّد 3 بس.`,
            R`[[count]] هنا رقم ثابت جاي من الـ render ده وقيمته 0، فده معناه «خلّي القيمة 1». ومبيغيّرش [[count]] على طول: React بتحط الطلب في طابور وترسم بعد ما الدالة تخلص.`,
            R`برضه «خلّيها 1»، لأن [[count]] لسه 0 جوه الـ render ده. فالسطرين دول مع بعض زوّدوا 1 بس، مش 2.`,
            R`updater function: بدل رقم بتبعت دالة، و React بتديها آخر قيمة في الطابور ([[1]]) فترجع [[2]]. استخدمها كل ما القيمة الجديدة معتمدة على القديمة.`,
            R`ونفس الكلام من [[2]] لـ [[3]]. فالنتيجة بعد ضغطة واحدة 3 مش 4.`,
            R`قفلة [[addFour]].`,
            R`بيطبع مع كل render. بعد الضغطة هتشوف سطر واحد بس [[render 3]]: React جمّعت الأربع طلبات في render واحد (batching) بدل أربعة.`,
            R`الزرار بيعرض القيمة الحالية. [[onClick={addFour}]] بيدّي الدالة نفسها عشان تتنادى وقت الضغط؛ لو كتبت [[onClick={addFour()}]] هتتنادى وقت الرسم وتعمل render ورا render لحد ما React توقف بـ error.`,
            R`قفلة الـ component.`,
          ],
          sol: R`التخمين الصح [[3]]، وأول ضغطة الزرار بيبقى 3 والـ console بيطبع [[render 3]] مرة واحدة (أو مرتين بنفس الرقم في Strict Mode). أول سطرين الاتنين بيقولوا «خليها [[0 + 1]]» لأن [[count]] في الـ render ده صفر، فالنتيجة 1. وبعدين الـ updater functions بتاخد آخر قيمة في الطابور: 2 ثم 3. والضغطة التانية توصّل لـ 6.

الـ [[alert(count)]] بيطلع [[0]] في أول ضغطة (والقيمة القديمة في أي ضغطة بعدها)، لأن setCount مبتغيرش المتغير اللي في إيدك، هي بتطلب render جديد فيه count جديد. اللي بيخمّن 4 فاكر إن [[setCount(count + 1)]] بيقرا آخر قيمة، واللي متوقع 4 renders فاكر إن كل set بيرسم لوحده، والحقيقة إن React بتجمعهم (batching) في render واحد.`
        },
        {
          cmd: "events",
          title: "اتعامل مع الضغط والكتابة وإرسال الفورم",
          desc: R`الـ events في React بتتكتب camelCase وبتاخد دالة: [[onClick={handleClick}]]. ابعت الدالة نفسها ومتنادهاش: [[onClick={handleClick()}]] بتتنفذ وقت الرسم مش وقت الضغط.

الـ handler بياخد event object، منه [[e.target.value]] في الـ input، و [[e.preventDefault()]] في الفورم عشان الصفحة متعملش reload. ولو محتاج تبعت argument، لفّها في arrow: [[onClick={() => remove(id)}]].`,
          example: R`import { useState, type FormEvent } from 'react'

function SearchBox({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState('')
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    onSearch(q.trim())
  }
  return (
    <form onSubmit={handleSubmit}>
      <input value={q} onChange={e => setQ(e.target.value)} />
      <button type="submit">Search</button>
      <button type="button" onClick={() => setQ('')}>Clear</button>
    </form>
  )
}`,
          try: R`امسح [[type="button"]] من زرار Clear واضغطه: هتلاقيه عمل submit للفورم. وبعدين امسح [[e.preventDefault()]] وشوف الصفحة بتعمل reload.`,
          flag: "script",
          deep: {
            why: "الواجهة لازم ترد على المستخدم: ضغطة، أو كتابة، أو إرسال. React بتدّيك طريقة واحدة تكتب بيها الـ events على كل العناصر، بنفس الشكل في كل المتصفحات.",
            how: R`React مش بتحط listener على كل زرار. بتحط listener واحد لكل نوع event على الـ root، ولما event يحصل بتدوّر مين الـ component اللي ليه handler وتناديه (event delegation). والـ [[e]] اللي بيوصلك SyntheticEvent: غلاف حوالين الـ event الأصلي بنفس الـ API ([[preventDefault]] و [[stopPropagation]] و [[target]])، والأصلي موجود في [[e.nativeEvent]].

[[onChange]] في React بيشتغل مع كل حرف، زي event الـ [[input]] في المتصفح، مش زي [[change]] الأصلي اللي بيستنى لما تسيب الخانة.

الزرار جوه form نوعه الافتراضي [[submit]]، فأي زرار مش للإرسال لازم [[type="button"]]. و [[onSubmit]] بيتنادي بالـ Enter كمان، مش بالزرار بس، عشان كده الأحسن تحط منطق الإرسال في onSubmit مش في onClick بتاع الزرار.

والـ handler بيقرا الـ props والـ state من الـ render اللي اتعمل فيه (closure)، فبيشوف القيم اللي كانت ظاهرة وقت ما المستخدم ضغط.`,
            when: "أي تفاعل. والعادة في التسمية: [[handleX]] للدالة جوه الـ component، و [[onX]] للـ prop اللي بيستلمها ([[onSearch]] و [[onClose]]).",
            mistakes: R`[[onClick={setOpen(true)}]] بتتنادى وقت الرسم، فتعمل setState، فـ render، فتتنادى تاني: «Too many re-renders». الصح [[onClick={() => setOpen(true)}]]. وزرار جوه فورم من غير [[type="button"]] بيبعت الفورم. و [[div]] بـ onClick بدل [[button]]: مبيشتغلش بالكيبورد ولا بيوصل لقارئ الشاشة (تفاصيل الـ accessibility في تاب «HTML و CSS»، درس aria).`
          },
          teach: R`## الفكرة: خانة بحث فيها ٣ events

[[SearchBox]] فورم فيه خانة وزرارين. فيه ٣ events: الكتابة ([[onChange]])، والإرسال ([[onSubmit]])، والتفضية ([[onClick]]). عشان نشوفه شغال، الأب بعتله [[onSearch={q => console.log('onSearch:', JSON.stringify(q))}]] ([[JSON.stringify]] عشان المسافات والنص الفاضي يبانوا). اتشغّل في Vite 8.3 + React 19.2 في Chrome headless، والكتابة والضغط اتعملوا بـ Playwright (أداة بتتحكم في المتصفح من كود).

---

## ١. الـ import

~~~text SearchBox.tsx
import { useState, type FormEvent } from 'react'
~~~

[[useState]] دالة، و [[FormEvent]] نوع TypeScript بس (لاحظ [[type]] قدامه)، بيوصف الـ event اللي بيوصل لـ handler الفورم.

## ٢. الـ props والـ state

~~~text SearchBox.tsx
function SearchBox({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState('')
~~~

- [[onSearch]]: دالة الأب. نوعها [[(q: string) => void]]: بتاخد نص ومبترجّعش حاجة. اسمها بيبدأ بـ [[on]] لأنها بتتنادى لما حاجة **تحصل**.
- [[q]]: النص اللي في الخانة، وبيبدأ فاضي [['']].

---

## ٣. [[handleSubmit]]

~~~text SearchBox.tsx
function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault()
  onSearch(q.trim())
}
~~~

- [[e]]: الـ event object، React بتبعته لأي handler لوحدها. و [[FormEvent<HTMLFormElement>]] معناها «event جاي من عنصر form». و [[< >]] هنا generic: نوع جوه نوع.
- [[e.preventDefault()]]: «امنع اللي المتصفح بيعمله عادةً». واللي بيعمله مع أي فورم: يبعته لسيرفر ويعمل reload للصفحة.
- [[q.trim()]]: [[trim]] بتشيل المسافات من أول النص وآخره.
- [[onSearch(...)]]: بلّغ الأب.

اسم [[handleSubmit]] بيبدأ بـ [[handle]]: العادة إن الدالة اللي جوه الـ component اسمها [[handleX]]، والـ prop اللي جاية من الأب [[onX]].

---

## ٤. الـ JSX

~~~text SearchBox.tsx
<form onSubmit={handleSubmit}>
  <input value={q} onChange={e => setQ(e.target.value)} />
  <button type="submit">Search</button>
  <button type="button" onClick={() => setQ('')}>Clear</button>
</form>
~~~

| السطر | الـ event | بيحصل إمتى |
|---|---|---|
| [[onSubmit={handleSubmit}]] | إرسال الفورم | ضغطة Search، **أو** Enter جوه الخانة |
| [[onChange={e => setQ(e.target.value)}]] | تغيير الخانة | مع كل حرف. [[e.target]] العنصر نفسه، و [[.value]] النص اللي فيه |
| [[onClick={() => setQ('')}]] | ضغطة | فضّي الخانة |

لاحظ إن الـ events بتتكتب camelCase ([[onSubmit]] مش [[onsubmit]])، وبتاخد **دالة**. [[onSubmit={handleSubmit}]] بتبعت الدالة نفسها من غير أقواس. لو كتبت [[handleSubmit()]] هتتنادى وقت الرسم.

و [[onClick={() => setQ('')}]]: هنا محتاجين نبعت argument ([['']])، فلفّيناها في arrow function. الـ arrow نفسها هي اللي بتتبعت، و [[setQ('')]] جواها بتتنادى وقت الضغط بس.

---

## ٥. اللي حصل

كتبنا [[  react  ]] (بمسافات) ودوسنا Enter، وبعدين ضغطنا Search، وبعدين Clear:

~~~text الـ Console
>> typed
onSearch: "react"
>> click Search
onSearch: "react"
>> click Clear
~~~

- Enter و Search الاتنين نادوا [[onSubmit]]، والمسافات اتشالت.
- Clear فضّى الخانة ومنادهاش، لأنه [[type="button"]].
- الـ URL فضل [[?l=L09]] زي ما هو: مفيش reload.

---

## ٦. التجارب اللي في «جرّب»

### من غير [[type="button"]] على Clear

~~~text الـ Console
>> click Clear
onSearch: ""
~~~

أي [[<button>]] جوه [[<form>]] نوعه الافتراضي [[submit]]. فالضغطة فضّت الخانة **وكمان** بعتت الفورم، و [[onSearch]] اتنادت بنص فاضي. (فاضي مش [[react]]، لأن React خلّصت تفضية الخانة ورسمت قبل ما event الـ submit ييجي.)

### من غير [[e.preventDefault()]]

كتبنا [[react]] ودوسنا Enter:

~~~text الناتج
onSearch: "react"
navigated: http://localhost:5791/?
~~~

[[onSearch]] اتنادت، وبعدها على طول المتصفح بعت الفورم بـ GET لنفس الصفحة: الـ URL بقى ينتهي بـ [[?]] (الخانة ملهاش [[name]] فمفيش حاجة بعد العلامة)، والصفحة عملت reload، فكل الـ state راحت والـ Console اتمسح. (في التجربة دي حتى الـ [[?l=L09c]] بتاعنا ضاع.)

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[onClick={fn}]] | ابعت الدالة، متنادهاش |
| [[onClick={() => fn(x)}]] | لو محتاج argument |
| [[e.target.value]] | النص اللي في الخانة |
| [[e.preventDefault()]] | امنع الـ reload في الفورم |
| [[onSubmit]] | بيشتغل بالزرار وبالـ Enter |
| [[type="button"]] | أي زرار جوه فورم مش للإرسال |`,
          lines: [
            R`[[useState]] عشان نص الخانة، و [[FormEvent]] نوع حدث إرسال الفورم في React. الـ [[type]] قدامه معناها إنه نوع بس وهيتشال من الـ JavaScript النهائي.`,
            R`component بياخد prop اسمها [[onSearch]]: دالة من الأب هيناديها بكلمة البحث. كده [[SearchBox]] مش عارف هيتعمل إيه بالكلمة، والأب هو اللي يقرر (يجيب نتايج، يغيّر الـ URL...).`,
            R`نص الخانة في state بيبدأ فاضي. React بتعيد رسم [[SearchBox]] مع كل حرف لأن الـ state بتتغير.`,
            R`الدالة اللي بتتنادى لما الفورم يتبعت. React بتبعتلها [[e]]: object الحدث، والنوع بيقول إنه جاي من [[form]] فالمحرر يعرف إيه اللي جواه.`,
            R`المتصفح لوحده لما فورم يتبعت بيروح لصفحة جديدة ويعمل reload، فتضيع كل الـ state. السطر ده بيمنع السلوك ده عشان React تكمّل هي.`,
            R`بيبعت الكلمة للأب بعد ما [[trim]] تشيل المسافات من الأول والآخر، فـ «  shoes » تبقى «shoes».`,
            R`قفلة [[handleSubmit]].`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان يبقى على كذا سطر.`,
            R`بنسمع لـ [[onSubmit]] على الفورم مش [[onClick]] على الزرار، لأن الإرسال بيحصل بالضغط على الزرار وبالـ Enter جوه الخانة، والاتنين يوصلوا لنفس الدالة.`,
            R`controlled input: [[value={q}]] بيخلي الخانة تعرض الـ state، و [[onChange]] بيتنادى مع كل حرف و [[e.target.value]] فيه النص الجديد فبيتحط في الـ state. من غير [[onChange]] الخانة هتفضل فاضية ومحدش يقدر يكتب فيها.`,
            R`زرار الإرسال: الضغط عليه بيشغّل [[onSubmit]] بتاع الفورم. وأي [[button]] جوه [[form]] من غير [[type]] بيبقى submit لوحده.`,
            R`[[type="button"]] بيقول «ده زرار عادي مش إرسال»، فالضغط عليه بينادي [[onClick]] بس ومش هيبعت بحث. والـ [[() =>]] لازمة عشان [[setQ('')]] تتنادى وقت الضغط مش وقت الرسم.`,
            R`قفلة الفورم: الخانة والزرارين جواه.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة الـ component [[SearchBox]].`,
          ],
          sol: R`من غير [[type="button"]]، أي زرار جوه form نوعه الافتراضي [[submit]]، فدوسة Clear بتمسح الخانة وكمان بتعمل submit وتنادي onSearch. عشان كده أي زرار جوه فورم مش المقصود بيه الإرسال لازم تكتبله [[type="button"]].

ومن غير [[e.preventDefault()]] المتصفح بيعمل اللي بيعمله مع أي فورم: يبعت GET لنفس الصفحة (هتلاقي [[?]] في آخر الـ URL) ويعمل reload، فكل الـ state بتضيع والـ console بيتمسح. لو لاحظت إن الـ log بتاعك «بيظهر ويختفي»، ده غالبًا السبب.`
        },
        {
          cmd: "conditional rendering",
          title: "اعرض حاجة أو خبّيها حسب الحالة",
          desc: R`مفيش [[if]] جوه JSX، فبتستخدم تلات أشكال: early return قبل الـ JSX لحالات زي loading و error، و ternary [[? :]] لما يبقى فيه اختيارين، و [[&&]] لما يبقى حاجة أو لا شيء.

واحذر من [[&&]] مع الأرقام: [[{count && <Badge />}]] لو count صفر هتطبع 0 على الشاشة. خليها [[{count > 0 && <Badge />}]].`,
          example: R`type Order = { id: string; total: number }
function Orders({ orders, isLoading, error }: { orders: Order[]; isLoading: boolean; error?: string }) {
  if (isLoading) return <p>Loading...</p>
  if (error) return <p role="alert">{error}</p>
  return (
    <section>
      {orders.length === 0 ? <p>No orders yet</p> : <OrderTable rows={orders} />}
      {orders.length > 0 && <p>{orders.length} orders</p>}
    </section>
  )
}`,
          try: R`غيّر السطر الأخير لـ [[{orders.length && <p>...</p>}]] وابعت array فاضية: هتلاقي 0 ظاهر على الشاشة.`,
          flag: "script",
          deep: {
            why: "نفس الـ component بيعرض حاجات مختلفة حسب الحالة: بيحمّل، أو فيه خطأ، أو فاضي، أو فيه بيانات. لو نسيت حالة منهم، المستخدم يشوف صفحة فاضية أو تقع.",
            how: R`جوه [[{ }]] بتحط expression. [[false]] و [[null]] و [[undefined]] و [[true]] مبيترسموش، بس الأرقام بتترسم حتى الصفر، والنص الفاضي مش بيبان.

[[a && b]] في JavaScript بترجع a لو كانت falsy. فـ [[0 && <Badge />]] بترجع 0، و React بترسمه. عشان كده خلي الشرط boolean صريح.

الـ early return ([[if (isLoading) return ...]]) بيخلي الـ JSX الرئيسي نضيف. بس لازم يكون بعد كل الـ hooks: لو فيه [[useState]] بعد الـ return، هيتنادى أحيانًا ومش هيتنادى أحيانًا، و React هتقع بـ «Rendered fewer hooks than expected».

والفرق بين تخبية وشيل: الشرط في JSX بيشيل الـ component من الشجرة، فالـ state اللي جواه بتروح. لو عايزه يفضل فاكر (زي تاب فيه فورم متكتب نصه)، خبّيه بـ CSS ([[hidden]])، أو استخدم [[<Activity mode="hidden">]] اللي نزل في React 19.2 وبيخبّي ويحافظ على الـ state.`,
            when: "Loading و error و empty states في كل صفحة بتجيب بيانات، وأجزاء بتظهر حسب صلاحيات المستخدم.",
            mistakes: R`الـ [[0 &&]]. و hooks بعد early return. و ternary جوه ternary جوه ternary: اطلع بيها لمتغير قبل الـ return أو component صغير. وتنسى الـ empty state، فالمستخدم يشوف جدول فاضي ومش عارف هل لسه بيحمّل ولا مفيش بيانات.`
          },
          teach: R`## الفكرة: ٤ حالات، و ٣ أدوات

[[Orders]] بيعرض طلبات، والطلبات ليها ٤ حالات: بتحمّل، أو فيه خطأ، أو مفيش طلبات، أو فيه. المثال بيستخدم early return لأول اتنين، و ternary و [[&&]] للباقي. [[OrderTable]] مش متعرّف في المثال، فعملنا واحد بسيط بيرسم جدول. وعرضنا [[Orders]] بالـ ٤ حالات جنب بعض في Vite 8.3 + React 19.2 في Chrome headless.

---

## ١. الـ props

~~~text Orders.tsx
function Orders({ orders, isLoading, error }: { orders: Order[]; isLoading: boolean; error?: string }) {
~~~

[[orders]] لستة الطلبات، و [[isLoading]] بتحمّل ولا لأ، و [[error?]] رسالة خطأ اختيارية (لو مفيش خطأ بتبقى [[undefined]]).

---

## ٢. الـ early return

~~~text Orders.tsx
if (isLoading) return <p>Loading...</p>
if (error) return <p role="alert">{error}</p>
~~~

[[if]] عادي، **قبل** الـ JSX الأساسي. لو الشرط صح، الـ component يرجّع حاجة صغيرة ويخلص، والباقي مبيتنفذش. ده بيخلي الـ JSX الأساسي نضيف ومش محتاج يفكر في الحالات دي.

- [[if (error)]]: نص فاضي و [[undefined]] الاتنين falsy، فالشرط صح بس لو فيه رسالة فعلًا.
- [[role="alert"]]: بيقول لقارئ الشاشة (برنامج المكفوفين) «اقرا ده على طول».

## ٣. الـ ternary

~~~text Orders.tsx
{orders.length === 0 ? <p>No orders yet</p> : <OrderTable rows={orders} />}
~~~

[[شرط ? أ : ب]]: لو الشرط صح [[أ]]، غير كده [[ب]]. مناسب لما يبقى فيه اختيارين، وده expression فينفع جوه [[{ }]].

## ٤. الـ [[&&]]

~~~text Orders.tsx
{orders.length > 0 && <p>{orders.length} orders</p>}
~~~

[[a && b]] في JavaScript: لو [[a]] falsy، النتيجة [[a]] نفسها. لو truthy، النتيجة [[b]]. يعني:

- [[orders.length > 0]] = [[false]]: النتيجة [[false]]، و React مبترسمش [[false]].
- = [[true]]: النتيجة الـ [[<p>]].

مناسب لـ «حاجة أو ولا حاجة».

---

## ٥. الناتج للـ ٤ حالات

~~~text الناتج (Chrome)
loading    <p>Loading...</p>
error      <p role="alert">Network error</p>
empty      <section><p>No orders yet</p></section>
data       <section><table><tbody><tr><td>A1</td><td>250</td></tr><tr><td>A2</td><td>90</td></tr></tbody></table><p>2 orders</p></section>
~~~

- [[loading]] و [[error]]: مفيش [[<section>]] أصلًا، الـ early return رجّع قبلها.
- [[empty]]: الـ ternary اختار [[No orders yet]]، والـ [[&&]] رجّع [[false]] فمفيش حاجة.
- [[data]]: الجدول، و [[2 orders]].

---

## ٦. تجربة «جرّب»: [[orders.length &&]]

شلنا [[> 0]] وبعتنا array فاضية:

~~~text الناتج
bad-empty  <section><p>No orders yet</p>0</section>
~~~

[[0]] ظهر على الشاشة! لأن [[orders.length]] = [[0]]، و [[0]] falsy، فـ [[0 && ...]] رجّعت [[0]] نفسه، و React بترسم الأرقام. اللي مبيترسمش: [[false]] و [[null]] و [[undefined]] و [[true]] بس. الحل شرط boolean صريح ([[> 0]]) زي المثال الأصلي.

---

## ٧. hooks بعد الـ early return

جرّبنا component فيه [[useState]] قبل الـ [[if]] و [[useState]] تاني بعده. أول render ([[isLoading]] = false) نادى الاتنين، ولما بقت true:

~~~text الـ Console
Rendered fewer hooks than expected. This may be caused by an accidental early return statement.
~~~

والصفحة كلها اختفت. React بتعدّ الـ hooks بالترتيب (درس useState)، والـ render ده نادى واحد بدل اتنين. القاعدة: كل الـ hooks فوق، والـ early returns بعدهم.

---

## الخلاصة

| الأداة | إمتى | مثال |
|---|---|---|
| early return | حالة بتغيّر الشاشة كلها | [[if (isLoading) return <Spinner />]] |
| ternary [[? :]] | اختيارين | فاضي ولا جدول |
| [[&&]] | حاجة أو ولا حاجة | [[count > 0 && <Badge />]] |

> [[&&]] مع رقم = خطر. خلي الشرط boolean.`,
          lines: [
            R`شكل الطلب: id نصي وإجمالي رقم.`,
            R`component بياخد 3 props: الطلبات، و [[isLoading]] لسه بيحمّل ولا لأ، و [[error]] اختياري ([[?]]) فيه رسالة الخطأ لو حصل. الأب هو اللي بيجيب البيانات ويبعتهم.`,
            R`early return: لو لسه بيحمّل، الـ component يرجّع الفقرة دي ويقف، فباقي الكود ميشتغلش على بيانات لسه موصلتش. والـ [[if]] مسموح هنا لأنه قبل الـ JSX، في JavaScript عادي.`,
            R`لو فيه خطأ اعرضه بدل البيانات. [[role="alert"]] بيخلي قارئ الشاشة يقرا الرسالة أول ما تظهر، من غير ما المستخدم يدوّر عليها.`,
            R`الحالة العادية: لا تحميل ولا خطأ، فنعرض البيانات.`,
            R`العنصر اللي بيلم محتوى الطلبات.`,
            R`[[? :]] لما عندك شكلين: لو مفيش طلبات اعرض رسالة، غير كده اعرض الجدول وابعتله الطلبات في [[rows]]. من غيرها المستخدم هيشوف جدول فاضي ومش هيفهم.`,
            R`[[&&]] لما عندك حاجة تظهر أو متظهرش. الشرط [[orders.length > 0]] true أو false صريح، لأن لو كتبت [[orders.length &&]] والقايمة فاضية، React هترسم الرقم [[0]] على الشاشة (الصفر رقم، و React بترسم الأرقام).`,
            R`قفلة الـ [[section]]: كده الرسالة والجدول جواه.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة الـ component [[Orders]].`,
          ],
          sol: R`بـ array فاضية الـ section بيبقى فيه «No orders yet» وجنبها [[0]]. [[0 && <p/>]] نتيجتها [[0]] مش false، و React بترسم الأرقام (بتتجاهل false و null و undefined بس). في React Native ده مش مجرد صفر على الشاشة، ده crash لأن النص لازم يبقى جوه [[<Text>]].

الحل: خلي الشرط boolean صريح، [[orders.length > 0 && ...]] زي المثال الأصلي، أو ternary. ولو شفت [[NaN]] على الشاشة فهو نفس المشكلة مع رقم تاني.`
        },
        {
          cmd: "قواعد الـ hooks",
          title: "ليه الـ hooks مينفعش تتنادى جوه if أو loop؟",
          desc: R`لأن React مبتعرفش الـ hook بالاسم، بتعرفه بترتيبه. أول [[useState]] في الـ component ليه الخانة الأولى في list محفوظة للـ component ده، والتاني التانية، وهكذا. لو hook اتنادى جوه [[if]] ومرة اتنادى ومرة لأ، الترتيب يتزحلق: التاني ياخد خانة الأول، والـ state تتلخبط أو تتمسح، و React ساعات بترمي «Rendered fewer hooks than expected» وساعات لأ (لو مفيش ولا hook قبل الشرط، الـ state بتتمسح من غير أي error). القاعدتين: hooks في أعلى مستوى من الـ component أو custom hook بس (مش جوه if أو loop أو بعد early return أو في دالة عادية)، ومن components أو custom hooks بس. الاستثناء الوحيد [[use()]] في React 19، ينفع جوه if. والـ linter [[react-hooks/rules-of-hooks]] بيمسك ده.`,
          example: R`function Profile({ userId }: { userId?: string }) {
  if (!userId) return <p>Sign in</p>
  const [tab, setTab] = useState('info')
  return <Tabs value={tab} onChange={setTab} />
}
function ProfileFixed({ userId }: { userId?: string }) {
  const [tab, setTab] = useState('info')
  if (!userId) return <p>Sign in</p>
  return <Tabs value={tab} onChange={setTab} />
}`,
          try: R`ارسم [[Profile]] بـ userId ودوس الـ tab، وبعدين غيّر userId لـ undefined، وبعدين رجّعه (بزرار في الأب): الـ tab فضل زي ما هو؟ بعدين زوّد [[useState]] تاني فوق الـ [[if]] وكرر، واقرا الـ error. بعدين اكتب نفس المثال بـ [[useQuery]] جوه [[ids.map]] واعرف ليه [[useQueries]] موجودة.`,
          flag: "script",
          deep: {
            why: "بيختبر إنك فاهم إزاي الـ hooks شغالة من جوه، مش حافظ القاعدة وخلاص.",
            how: R`React بتحفظ لكل component (fiber) linked list من الـ hooks. في كل render بتمشي عليها بالترتيب مع كل نداء. عشان كده الاسم مش مهم والترتيب هو كل حاجة. الـ custom hooks مجرد دوال بتنادي hooks، فالنداءات جواها بتتحسب في ترتيب الـ component اللي ناداها. و [[use(promise)]] و [[use(Context)]] مختلفين لأنهم مش بيحفظوا state في الخانات دي. و React Compiler بيعتمد على القواعد دي عشان يعرف يحلل الكود.`,
            when: R`«ليه hooks ليها قواعد؟»، و «إزاي React بتعرف أنهي state لأنهي useState؟»، و «ينفع hook جوه loop لو عدد اللفات ثابت؟» (تقنيًا بيشتغل، بس القاعدة ممنوع والـ linter هيرفض، واستخدم useQueries أو component لكل عنصر)، و «اكتب useDebounce» (درس custom hook).`,
            mistakes: R`«عشان React قالت كده». و hook بعد early return. و [[use]] في أول اسم دالة مفيهاش hooks، أو العكس دالة فيها hooks من غير use فالـ linter ميفحصهاش.`
          },
          teach: R`## الفكرة: React بتعرف الـ hooks بترتيبهم

المثال component-ين بيعملوا نفس الحاجة: لو مفيش [[userId]] اكتب «Sign in»، وإلا اعرض tabs. الأول فيه [[useState]] **بعد** [[return]] بدري، والتاني قبله. جربناهم في Vite + React 19.3 في Chrome headless، بزرار في الأب بيقلب [[userId]] بين [[u1]] و [[undefined]]، والـ lint بـ oxlint 1.87.

---

## ١. React بتحفظ الـ state فين؟

كل component على الشاشة ليه list من الخانات (في الـ fiber بتاعه). أول hook يتنادى ياخد الخانة ١، التاني الخانة ٢، وهكذا. React **مبتعرفش الاسم** ([[tab]] ولا [[theme]])، بتعرف الترتيب بس. فلازم نفس الـ hooks تتنادى بنفس الترتيب في كل render.

---

## ٢. الأول: الغلط

~~~text المثال
function Profile({ userId }: { userId?: string }) {
  if (!userId) return <p>Sign in</p>
  const [tab, setTab] = useState('info')
  return <Tabs value={tab} onChange={setTab} />
}
~~~

- [[userId?: string]]: الـ [[?]] معناها اختياري، ممكن تبقى [[undefined]].
- [[if (!userId) return ...]]: early return. لو مفيش user الدالة بتخلص هنا، و [[useState]] **مبيتناداش**. يعني مرة hook واحد ومرة صفر.

الـ linter مسكها قبل التشغيل:

~~~text الناتج (oxlint)
error react-hooks(rules-of-hooks): React Hook "useState" is called conditionally. React Hooks must be called in the exact same order in every component render. help: Move the Hook call before the condition, or call it unconditionally and branch inside the Hook/effect instead.
~~~

وفي المتصفح: دوسنا الـ tab فبقى [[orders]]، وبعدين قلبنا [[userId]] لـ [[undefined]] ورجعناه:

~~~text الناتج (Chrome)
info  ->  orders  ->  Sign in  ->  info
~~~

مفيش error، بس الـ tab رجع [[info]]: الـ state اتمسحت من غير ما حد يقولك. ليه مفيش error هنا؟ لأن الـ render اللي فيه «Sign in» منادش ولا hook، فـ React اعتبرت إن الـ component ملوش state، ولما رجع عمل الـ [[useState]] كأنه أول مرة.

### ولو فيه hook قبل الـ return؟

زوّدنا [[const [theme] = useState('light')]] في أول الـ component (قبل الـ [[if]]):

~~~text الناتج (Chrome)
من u1 لـ undefined:   Rendered fewer hooks than expected. This may be caused by an accidental early return statement.
من undefined لـ u1:   Rendered more hooks than during the previous render.
~~~

هنا React لاحظت إن عدد الـ hooks اتغير ورمت error (الصفحة وقعت لولا الـ ErrorBoundary). يعني الكسر ساعات بيعمل crash وساعات بيمسح state بهدوء، والاتنين bug.

## ٣. التاني: الصح

~~~text المثال
function ProfileFixed({ userId }: { userId?: string }) {
  const [tab, setTab] = useState('info')
  if (!userId) return <p>Sign in</p>
  return <Tabs value={tab} onChange={setTab} />
}
~~~

الـ [[useState]] فوق قبل أي شرط، فبيتنادى كل render. الشرط بيأثر على اللي بيترسم بس.

~~~text الناتج (Chrome)
info  ->  orders  ->  Sign in  ->  orders
~~~

الـ tab فضل [[orders]] بعد ما الـ user راح ورجع، لأن الخانة ١ فضلت موجودة طول الوقت.

---

## ٤. القاعدتين

| القاعدة | يعني |
|---|---|
| الـ hooks في أعلى مستوى بس | مش جوه [[if]] أو loop أو بعد [[return]] أو جوه دالة عادية جوه الـ component |
| من components أو custom hooks بس | مش من دالة JavaScript عادية. والـ custom hook اسمه بيبدأ بـ [[use]] عشان الـ linter يفحصه |

والاستثناء الوحيد [[use()]] في React 19 (لـ promise أو Context)، ينفع جوه [[if]] لأنه مش بيحجز خانة state. وعدد متغير من الـ queries؟ [[ids.map(id => useQuery(...))]] بيكسر نفس القاعدة لما عدد الـ ids يتغير، و [[useQueries]] hook واحد بياخد array، فعدد الـ hooks ثابت.

---

## الخلاصة

- React بتربط كل hook بخانة حسب ترتيب النداء، مش الاسم.
- hook بعد early return = الترتيب بيتغير: يا إما error «Rendered fewer/more hooks»، يا إما الـ state بتتمسح من غير صوت.
- كل الـ hooks فوق، والشروط بعدها.
- [[react-hooks/rules-of-hooks]] بيمسكها قبل ما تشغّل.`,
          lines: [
            R`component فيه early return (بيرجع بدري قبل آخره)، وده مثال على الغلطة اللي بتكسر قواعد الـ hooks.`,
            R`لو مفيش [[userId]] الـ component بيرجّع رسالة ويخلص هنا، فأي سطر تحته مش بيتنفّذ في الـ render ده.`,
            R`الـ [[useState]] ده بيتنادى في الـ renders اللي فيها [[userId]] بس. React بيفتكر الـ hooks بترتيب ندائها (أول hook، تاني hook...) مش بأسمائها، فلو العدد اتغير بين render والتاني بيلخبط الـ state أو يرمي «Rendered more hooks than during the previous render». والـ linter ([[react-hooks/rules-of-hooks]]) بيمسكها.`,
            R`بيرسم التابات بالـ state. السطر نفسه سليم؛ المشكلة إنه بيعتمد على [[useState]] اللي مش بيتنادى كل مرة.`,
            R`قفلة [[Profile]].`,
            R`النسخة الصح: نفس الـ component بنفس السلوك للمستخدم، بس الـ hooks بتتنادى كل مرة.`,
            R`الـ [[useState]] في أول الـ component قبل أي [[return]] أو [[if]]، فبيتنادى في كل render بنفس الترتيب. حتى في الـ render اللي هيرجع فيه بدري، الـ hook اتنادى ومحدش اتضرر.`,
            R`الشرط بييجي بعد كل الـ hooks: الـ early return هنا آمن لأن مفيش hooks بعده.`,
            R`بيرسم التابات بالـ state زي الأول؛ [[value]] التاب الحالي و [[onChange={setTab}]] بنبعت الدالة نفسها (من غير ما ننادي عليها) فالتابات تغيّر الـ state لما المستخدم يدوس.`,
            R`قفلة [[ProfileFixed]].`,
          ],
          sol: R`في المثال زي ما هو: غيّر الـ tab لـ orders، وخلّي userId undefined (يظهر «Sign in»)، ورجّعه: مفيش error، بس الـ tab رجع info. الـ render اللي فيه «Sign in» منادش ولا hook، فـ React اعتبرت الـ component ملوش state وعملت الـ useState من الأول. ولو فيه hook تاني قبل الـ if (زي [[const [theme] = useState('light')]])، React بترمي «Rendered fewer hooks than expected. This may be caused by an accidental early return statement.» وهو بيختفي، و «Rendered more hooks than during the previous render.» وهو بيرجع (متجرّب في Chrome بـ React 19.3). و ProfileFixed بيحتفظ بـ orders. و [[ids.map(id => useQuery(...))]] بيكسر نفس القاعدة لما عدد الـ ids يتغير، و [[useQueries]] hook واحد بياخد array، فالعدد بتاع الـ hooks ثابت مهما كان عدد الـ queries.`
        },
        {
          cmd: "key",
          title: "ليه كل عنصر في list محتاج مفتاح ثابت",
          desc: R`لما ترسم list بـ [[map]]، كل عنصر لازم ياخد [[key]] فريد وثابت، غالبًا الـ id اللي جاي من البيانات. React بتستخدمه عشان تعرف مين هو مين بين render والتاني.

الـ index كـ key بيبوّظ الدنيا لما الـ list يتغير ترتيبها أو يتمسح منها عنصر: الـ state والكلام المكتوب في input جوه عنصر بيروح لعنصر تاني. جرّب المثال: اكتب في أول خانة وامسح أول عنصر.`,
          example: R`function Row({ name }: { name: string }) {
  const [note, setNote] = useState('')
  return <li>{name} <input value={note} onChange={e => setNote(e.target.value)} /></li>
}
export default function People() {
  const [people, setPeople] = useState([{ id: 1, name: 'Ali' }, { id: 2, name: 'Mona' }])
  return (
    <>
      <button onClick={() => setPeople(p => p.slice(1))}>Remove first</button>
      <ul>{people.map((p, i) => <Row key={i} name={p.name} />)}</ul>
    </>
  )
}`,
          try: R`اكتب «hello» جنب Ali واضغط Remove first: هتلاقي «hello» بقت جنب Mona. غيّر [[key={i}]] لـ [[key={p.id}]] وجرّب تاني.`,
          flag: "script",
          deep: {
            why: "بين render والتاني React لازم تقرر: العنصر ده هو نفسه اللي كان قبل كده (فتحافظ على الـ state والـ DOM بتاعه) ولا جديد؟ من غير key مفيش غير الترتيب، والترتيب بيتغير.",
            how: R`React بتطابق الأولاد القدام بالجداد عن طريق الـ key. في المثال بـ [[key={i}]]: قبل المسح كان key 0 هو Ali و key 1 هو Mona. بعد المسح Mona بقت في index 0، يعني key 0. React تقول «key 0 لسه موجود، يبقى هو نفس الـ Row»، فتحتفظ بالـ state بتاعه (note = hello) وتغيّر الـ prop بس لـ Mona. و key 1 اختفى، فتشيل الـ Row التاني اللي كان فاضي. النتيجة: hello جنب Mona.

بـ [[key={p.id}]]: key 1 (Ali) اختفى فيتشال بالـ state بتاعه، و key 2 (Mona) لسه موجود بـ state بتاعه. مظبوط.

الـ key لازم يكون فريد بين الإخوات بس، مش في التطبيق كله. ومبيوصلش كـ prop للـ component. ولو بترجع أكتر من عنصر لكل item، استخدم [[<Fragment key={id}>]] بدل [[<>]].

والـ key بيتعمل وقت ما البيانات تتعمل (id من الداتابيز، أو [[crypto.randomUUID()]] لما المستخدم يضيف عنصر)، مش وقت الرسم.

والـ index مقبول في حالة واحدة: list ثابتة عمرها ما هتتغير ترتيبها ولا هيتمسح منها، ومفيش state جوه عناصرها.`,
            when: "أي [[map]] بيطلّع JSX. و React بتطلّع warning في الـ console لو نسيته.",
            mistakes: R`[[key={Math.random()}]] أو [[crypto.randomUUID()]] جوه الـ map: key جديد كل render، فكل عنصر بيتشال ويتعمل من الأول، والـ input بيفقد الـ focus مع كل حرف. وفي مشروع حقيقي كان فيه عشرات [[key={index}]]، منها list صور فيها زرار مسح لكل صورة: طول ما مفيش state جوه العنصر الغلط مش باين، وأول ما تضيف loading للصورة أو animation هيظهر على الصورة الغلط.`
          },
          teach: R`## الفكرة: المثال فيه bug مقصود

[[People]] بيعرض شخصين، وكل صف فيه خانة ملاحظة ليها state خاصة بيها. والـ [[key]] متحط غلط ([[key={i}]]) عشان تشوف المشكلة بعينك. اتشغّل في Vite 8.3 + React 19.2 في Chrome headless، والكتابة والضغط بـ Playwright.

---

## ١. [[Row]]: صف ليه ذاكرة

~~~text People.tsx
function Row({ name }: { name: string }) {
  const [note, setNote] = useState('')
  return <li>{name} <input value={note} onChange={e => setNote(e.target.value)} /></li>
}
~~~

[[name]] جاي من الأب. [[note]] state خاصة بكل نسخة من [[Row]]: لو فيه صفين، فيه [[note]] اتنين منفصلين. والخانة controlled: قيمتها من [[note]] وكل حرف بيرجع لها (درس controlled input).

## ٢. [[People]]: الـ list

~~~text People.tsx
const [people, setPeople] = useState([{ id: 1, name: 'Ali' }, { id: 2, name: 'Mona' }])
~~~

array فيها شخصين، كل واحد ليه [[id]] ثابت.

~~~text People.tsx
<button onClick={() => setPeople(p => p.slice(1))}>Remove first</button>
~~~

[[p.slice(1)]] بترجّع array **جديدة** من العنصر رقم 1 لآخرها، يعني من غير الأول. (الترقيم بيبدأ من 0.)

~~~text People.tsx
<ul>{people.map((p, i) => <Row key={i} name={p.name} />)}</ul>
~~~

- [[people.map((p, i) => ...)]]: [[map]] بتدّي الدالة العنصر ([[p]]) ورقمه في الـ array ([[i]]، اختصار index)، وبترجّع array من JSX، و React بترسمها ورا بعض.
- [[key={i}]]: الغلط. المفتاح هو **المكان** مش **الشخص**.
- [[key]] مش prop عادية: React بتاخدها لنفسها ومبتوصلش لـ [[Row]].

---

## ٣. اللي حصل بـ [[key={i}]]

كتبنا [[hello]] جنب Ali وضغطنا Remove first:

~~~text الناتج (Chrome)
typed hello     ["Ali = \"hello\"","Mona = \"\""]
remove first    ["Mona = \"hello\""]
~~~

Ali اتمسح، بس [[hello]] بقت جنب Mona! React بتطابق القديم بالجديد بالـ key:

| key | قبل المسح | بعد المسح | React فهمت إيه |
|---|---|---|---|
| [[0]] | Ali، note = hello | Mona | «key 0 لسه موجود، يبقى نفس الصف». خلّت الـ state (hello) وغيّرت [[name]] بس |
| [[1]] | Mona، note فاضية | (مش موجود) | «key 1 اختفى». شالت الصف التاني بالـ state بتاعته |

يعني React مسحت الصف **الغلط**، لأن الـ key قالها إن اللي اختفى هو التاني.

## ٤. بـ [[key={p.id}]]

~~~text الناتج (Chrome)
typed hello     ["Ali = \"hello\"","Mona = \"\""]
remove first    ["Mona = \"\""]
~~~

| key | قبل | بعد | React فهمت إيه |
|---|---|---|---|
| [[1]] | Ali، hello | (مش موجود) | Ali اتشال، فشالت صفه بالـ hello |
| [[2]] | Mona، فاضية | Mona | نفس الصف، بنفس الـ state |

مظبوط، لأن الـ key ماشي مع **البيانات** مش مع المكان.

## ٥. من غير [[key]] خالص

~~~text الـ Console
Each child in a list should have a unique "key" prop.

Check the render method of $__btPeople$__bt.
~~~

ومن غير key React بتستخدم الترتيب، يعني نفس مشكلة [[key={i}]] بالظبط، بس على الأقل بتحذّرك. [[key={i}]] بيسكّت التحذير ويسيب الـ bug.

---

## الخلاصة

| الـ key | النتيجة |
|---|---|
| [[p.id]] (من البيانات) | صح دايمًا |
| [[i]] (الترتيب) | الـ state بتتنقل لعنصر تاني لو حصل مسح أو ترتيب أو إضافة في النص |
| [[Math.random()]] جوه الـ map | key جديد كل render: كل صف بيتشال ويتعمل من الأول ويفقد الـ state والـ focus |
| مفيش | تحذير، ونفس سلوك الترتيب |`,
          lines: [
            R`صف في القايمة: بيعرض اسم وخانة ملاحظة. React هتعمل نسخة من [[Row]] لكل شخص.`,
            R`كل نسخة من [[Row]] ليها state خاصة بيها: الملاحظة اللي اتكتبت فيها. React بتربط الـ state دي بالـ [[key]] بتاع الصف ومكانه، مش بالاسم اللي جواه.`,
            R`الصف بيعرض الاسم، وجنبه خانة controlled قيمتها من [[note]]. هنا هيبان الـ bug: الاسم جاي من الـ props، بس الملاحظة جاية من الـ state.`,
            R`قفلة [[Row]].`,
            R`القايمة الأب اللي ماسكة الناس.`,
            R`شخصين، كل واحد ليه [[id]] ثابت جاي مع البيانات، وده اللي المفروض يبقى الـ key.`,
            R`بداية الـ JSX اللي الـ component بيرجّعه، والقوس عشان يبقى على كذا سطر.`,
            R`Fragment عشان نرجّع الزرار والـ [[ul]] جنب بعض من غير عنصر زيادة.`,
            R`الزرار بيشيل أول شخص: [[slice(1)]] بترجع array جديدة من التاني لآخرها من غير ما تغيّر القديمة، فـ React تعيد الرسم.`,
            R`الغلطة: الـ key هو رقم الترتيب. بعد مسح Ali، بقت Mona في المكان 0، فـ React شايفة [[key=0]] لسه موجود وبتدّيه state الصف القديم: اسم Mona بيظهر جنب الملاحظة اللي اتكتبت لـ Ali. الحل [[key={p.id}]].`,
            R`قفلة الـ Fragment: كل اللي جواه اترسم من غير عنصر زيادة.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة الـ component [[People]].`,
          ],
          sol: R`بـ [[key={i}]]: بعد Remove first هتلاقي «Mona» ومعاها «hello». React شافت إن اللي اتشال هو key [[1]] (آخر واحد)، و key [[0]] لسه موجود، فخلّت الـ state بتاع أول Row (اللي فيه hello) وغيّرت الـ name بس لـ Mona.

بـ [[key={p.id}]]: «Mona» والخانة فاضية، لأن React عرفت إن Row بتاع id 1 هو اللي اتمسح بالـ state بتاعته. القاعدة: الـ key لازم يتبع البيانات مش المكان. الـ index مقبول بس لو الـ list عمرها ما هتترتب أو يتشال منها أو يتضاف في نصها.`
        },
        {
          cmd: "immutable updates",
          title: "عدّل object أو array في الـ state من غير ما تبوّظها",
          desc: R`React بتعرف إن الـ state اتغيرت لما المرجع (reference) يتغير. لو عدّلت نفس الـ array بـ [[push]] أو نفس الـ object بـ [[user.name = 'x']]، المرجع هو هو، فالشاشة ممكن متتحدثش.

القاعدة: اعمل نسخة جديدة. spread [[...]] للـ objects، و [[map]] للتعديل، و [[filter]] للمسح، و array جديدة فيها القديم والجديد للإضافة. ولو الـ state متداخلة أوي، بسّط شكلها أو استخدم immer.`,
          example: R`// جوه component
type Todo = { id: number; text: string; done: boolean }
const [todos, setTodos] = useState<Todo[]>([])
const add = (text: string) =>
  setTodos(prev => [...prev, { id: Date.now(), text, done: false }])
const toggle = (id: number) =>
  setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
const remove = (id: number) =>
  setTodos(prev => prev.filter(t => t.id !== id))
const [user, setUser] = useState({ name: 'Sara', address: { city: 'Cairo' } })
const moveTo = (city: string) =>
  setUser(prev => ({ ...prev, address: { ...prev.address, city } }))`,
          try: R`اكتب [[toggle]] غلط: [[prev.find(t => t.id === id)!.done = true; return prev]]، وشوف الـ checkbox مش بيتحدث. رجّعها بـ map وقارن.`,
          flag: "script",
          deep: {
            why: "React مش بتفتش جوه الـ objects تشوف إيه اتغير، ده هيبقى بطيء جدًا. بتقارن المرجع بس: قديم ولا جديد. فلو غيّرت جوه نفس الـ object، بالنسبة لها مفيش حاجة حصلت.",
            how: R`[[setTodos(x)]] بتقارن x بالقيمة الحالية بـ [[Object.is]]. نفس المرجع يبقى ممكن تتخطى الـ render. ونفس المقارنة بتستخدمها dependencies الـ effects و [[useMemo]] و [[memo]]، فالتعديل في المكان بيبوّظهم كلهم.

الـ spread بينسخ مستوى واحد بس (shallow copy). في [[user]]، [[{ ...prev }]] بيعمل object جديد بس [[address]] جواه لسه نفس الـ object القديم. عشان كده لما تغيّر city لازم تنسخ address كمان. القاعدة: انسخ كل مستوى في الطريق للحاجة اللي بتغيّرها، وسيب الباقي مشترك.

خد بالك من الدوال اللي بتعدّل في المكان: [[push]] و [[splice]] و [[sort]] و [[reverse]]. بدائلها اللي بترجع نسخة: spread، و [[filter]]، و [[toSorted]] و [[toReversed]] (ES2023)، أو [[slice().sort()]].

ولما الـ state تبقى متداخلة جامد، immer بيخليك تكتب كأنك بتعدّل ([[draft.address.city = city]]) وهو بيطلّع نسخة جديدة صح، و Zustand بيدعمه كـ middleware.`,
            when: "أي state فيها object أو array. والـ updater [[prev => ...]] أأمن لأنه بيشتغل على آخر قيمة حتى لو فيه تحديثات تانية في الطابور.",
            mistakes: R`[[todos.push(x); setTodos(todos)]]: نفس المرجع، فمفيش render. و [[setTodos(todos.sort())]]: [[sort]] عدّلت الـ state الأصلية قبل ما React تشوفها. و [[structuredClone]] للـ state كلها مع كل تعديل: شغال بس بيعمل نسخ ملهوش لازمة ويبوّظ memo لأن كل حاجة بقت جديدة.`
          },
          teach: R`## الفكرة: ٤ عمليات، وكلها بترجّع نسخة جديدة

المثال حتة من component (مش ملف كامل) فيها list مهام ([[todos]]) وبيانات مستخدم ([[user]])، و ٤ دوال: إضافة، وتعديل، ومسح، وتغيير حاجة جوه object جوه object. ولا دالة فيهم بتعدّل القديم: كلهم بيعملوا نسخة. عشان نجرّب، حطيناهم في component فيه زراير و checkboxes، واتشغّل في Vite 8.3 + React 19.2 في Chrome headless.

---

## ١. النوع والـ state

~~~text Todos.tsx
type Todo = { id: number; text: string; done: boolean }
const [todos, setTodos] = useState<Todo[]>([])
~~~

[[useState<Todo[]>([])]]: [[< >]] بتقول لـ TypeScript نوع الـ state: [[Todo[]]] يعني array من [[Todo]]. لازمة هنا لأن [[[]]] الفاضية لوحدها مش بتقول هتشيل إيه.

---

## ٢. الإضافة: spread

~~~text Todos.tsx
const add = (text: string) =>
  setTodos(prev => [...prev, { id: Date.now(), text, done: false }])
~~~

- [[prev => ...]]: الـ updater (من درس useState): [[prev]] هي آخر قيمة للـ state.
- [[[...prev, x]]]: array **جديدة**. [[...]] (spread) بيفرد عناصر [[prev]] جواها، وبعدهم العنصر الجديد.
- [[{ id: Date.now(), text, done: false }]]: [[Date.now()]] الوقت بالميلي ثانية، رقم مختلف كل مرة فينفع id في مثال. و [[text]] لوحدها اختصار لـ [[text: text]].

ليه مش [[prev.push(x)]]؟ [[push]] بتعدّل نفس الـ array وترجّع طولها، فالمرجع (reference) هو هو، و React مش هتشوف تغيير.

## ٣. التعديل: [[map]]

~~~text Todos.tsx
const toggle = (id: number) =>
  setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
~~~

[[map]] بتعدّي على كل عنصر وترجّع **array جديدة** باللي الدالة رجّعته:

- لو ده العنصر المقصود ([[t.id === id]]): object جديد [[{ ...t, done: !t.done }]]، يعني انسخ كل خانات [[t]]، وبعدين اكتب [[done]] فوقها بالعكس ([[!]] بتقلب true و false).
- غير كده: رجّع [[t]] نفسه. العناصر اللي متغيرتش بتفضل نفس الـ objects.

## ٤. المسح: [[filter]]

~~~text Todos.tsx
const remove = (id: number) =>
  setTodos(prev => prev.filter(t => t.id !== id))
~~~

[[filter]] بترجّع array جديدة فيها العناصر اللي الشرط بتاعها [[true]] بس. و [[!==]] «مش بيساوي»، فكله بيفضل ما عدا اللي [[id]] بتاعه ده.

## ٥. object جوه object

~~~text Todos.tsx
const [user, setUser] = useState({ name: 'Sara', address: { city: 'Cairo' } })
const moveTo = (city: string) =>
  setUser(prev => ({ ...prev, address: { ...prev.address, city } }))
~~~

من جوه لبرة:

1. [[{ ...prev.address, city }]]: نسخة من [[address]] و [[city]] الجديدة فوقها.
2. [[{ ...prev, address: ... }]]: نسخة من [[user]]، و [[address]] الجديدة فوق القديمة.
3. [[({ ... })]]: القوسين حوالين الـ object لازمين في arrow function، وإلا JavaScript هيفتكر [[{]] بداية جسم دالة.

ليه نسخنا [[address]] كمان؟ لأن الـ spread بينسخ **مستوى واحد**. جرّبناها في Node:

~~~text الناتج (Node)
> const shallow = { ...prev }
> shallow === prev, shallow.address === prev.address
false true
> const next = { ...prev, address: { ...prev.address, city: 'Alex' } }
> next.address === prev.address, prev.address.city, next.address.city
false Cairo Alex
~~~

[[shallow]] object جديد، بس [[address]] جواه **نفس** الـ object القديم. لو عدّلت فيه هتعدّل في القديم. بالنسخ في المستويين، القديم فضل [[Cairo]] والجديد [[Alex]].

---

## ٦. اللي حصل في المتصفح

بعد كل خطوة طبعنا حالة الـ checkboxes ونص المستخدم:

~~~text الناتج (النسخة الصح)
after add x2         [false,false] Sara - Cairo
toggle first         [true,false]  Sara - Cairo
other state change   [true,false]  Sara - Cairo
moveTo Alex          [true,false]  Sara - Alex
remove last          [true]        Sara - Alex
~~~

([[other state change]] زرار بيغيّر state تانية خالص، ملهاش علاقة بالـ todos.)

### تجربة «جرّب»: [[toggleBad]]

~~~text Todos.tsx
setTodos(prev => { prev.find(t => t.id === id)!.done = true; return prev })
~~~

[[find]] بترجّع أول عنصر الشرط بتاعه صح، و [[!]] بعدها لـ TypeScript: «متأكد إنه مش [[undefined]]». وبعدين عدّلنا [[done]] في **نفس** الـ object ورجّعنا **نفس** الـ array:

~~~text الناتج (toggleBad)
after add x2         [false,false]
toggle first         [false,false]   ← الضغطة ملهاش أثر
other state change   [true,false]    ← اتعلّم فجأة!
~~~

React قارنت [[prev]] باللي رجع بـ [[Object.is]]: نفس المرجع، فمعملتش render. بس البيانات اتغيرت فعلًا، فأول ما state تانية عملت render، الـ checkbox اتعلّم في لحظة ملهاش علاقة بالضغطة.

---

## الدوال اللي بتعدّل في المكان وبدايلها

| بتعدّل القديم (متستخدمهاش على state) | بترجّع نسخة |
|---|---|
| [[push]] | [[[...prev, x]]]: array جديدة فيها القديم و [[x]] في آخرها |
| [[splice]] | [[filter]] عشان تشيل عنصر، أو [[slice]] عشان تاخد جزء، والاتنين بيرجّعوا array جديدة |
| [[sort]] | [[toSorted]] (ES2023): نفس الترتيب بس في نسخة جديدة |
| [[reverse]] | [[toReversed]] (ES2023): نسخة جديدة مقلوبة والأصل زي ما هو |
| [[obj.x = 1]] | [[{ ...obj, x: 1 }]]: object جديد فيه كل خصايص [[obj]] و [[x]] متغيرة |

جرّبنا [[[3, 1, 2].toSorted()]] في Node 24: رجّعت [[[1, 2, 3]]] والأصلية فضلت [[[3, 1, 2]]].

---

## الخلاصة

React مش بتفتش جوه الـ object، بتسأل سؤال واحد: «ده نفس المرجع ولا جديد؟». فأي تغيير لازم يطلّع object أو array جديدة، في كل مستوى في الطريق للحاجة اللي اتغيرت، والباقي يفضل زي ما هو.`,
          lines: [
            R`شكل كل مهمة: [[id]] رقم مميز، والنص، و [[done]] اتعملت ولا لأ.`,
            R`قايمة المهام في state بتبدأ فاضية. الـ [[<Todo[]>]] لازم هنا لأن TypeScript ميعرفش من الـ array الفاضية لوحدها إيه اللي هيتحط جواها.`,
            R`دالة الإضافة: بتاخد نص المهمة الجديدة، والسطر اللي تحت هو جسمها.`,
            R`بنعمل array جديدة: [[...prev]] بيفرد كل المهام القديمة جواها، وبعدهم المهمة الجديدة. لو عملت [[todos.push]] على نفس الـ array، React هتقارن القديم بالجديد وتلاقيهم نفس الـ array فمش هترسم. و [[Date.now()]] id سريع للمثال بس، وممكن يتكرر لو اتضاف عنصرين في نفس الـ millisecond.`,
            R`دالة قلب حالة مهمة واحدة برقمها.`,
            R`[[map]] بترجع array جديدة بنفس الطول: المهمة اللي الـ id بتاعها هو المطلوب بتتعمل منها نسخة [[{ ...t, done: !t.done }]] بـ done مقلوبة، والباقي يرجع زي ما هو. كده العنصر اللي اتغير بس هو اللي اتعمل object جديد.`,
            R`دالة المسح برقم المهمة.`,
            R`[[filter]] بترجع array جديدة فيها كل المهام ما عدا اللي الـ id بتاعها هو ده. بدل [[splice]] اللي بتشيل من نفس الـ array الأصلية فـ React متحسش بالتغيير.`,
            R`state فيها object جواه object. هنا الغلطة الشائعة: النسخ لازم يوصل لحد المستوى اللي بتغيّره.`,
            R`دالة تغيير المدينة: بتاخد اسم المدينة الجديدة.`,
            R`بننسخ [[user]]، وجواه بننسخ [[address]] ونغيّر [[city]] بس. لو كتبت [[{ ...prev, city }]] بس، [[city]] هتتحط جنب [[address]] مش جواه، والمدينة القديمة هتفضل. والقوسين حوالين الـ object عشان الـ arrow function ترجّعه بدل ما تعتبره block.`,
          ],
          sol: R`بالنسخة الغلط الـ checkbox مش بيتعلّم. انت عدّلت الـ object القديم ورجّعت نفس الـ array، فـ React قارنت بـ [[Object.is]] ولقت نفس المرجع، فمعملتش render خالص. والأسوأ إن البيانات نفسها اتغيرت فعلًا، فأول ما أي state تانية تعمل render الـ checkbox يتعلّم فجأة، وده bug صعب تتبعه.

بالـ map كل ضغطة بترجع array جديدة فيها object جديد للعنصر اللي اتغير بس، فالـ render بيحصل والباقي زي ما هو بنفس المرجع (وده اللي بيخلي [[memo]] يشتغل صح بعدين).`,
          solCode: R`// غلط: نفس المرجع، React مش هتعيد الرسم
const toggleBad = (id: number) =>
  setTodos(prev => { prev.find(t => t.id === id)!.done = true; return prev })
// صح: array جديدة و object جديد للعنصر اللي اتغير بس
const toggle = (id: number) =>
  setTodos(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)))`
        }
      ]
    }
]);
