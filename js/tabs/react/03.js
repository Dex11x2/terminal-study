// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "إزاي React بترسم: render و batching والـ state بتفضل فين",
      l: 1,
      n: "القارئ يعدّ الـ renders ويعرف سبب كل واحد، ويكتب component نقي، ويقرر الـ state تفضل ولا تتصفّر.",
      items: [
        {
          cmd: "إمتى بيعيد الرسم",
          title: "الكومبوننت بيعمل render إمتى بالظبط؟",
          desc: R`تلات أسباب بس: الـ state بتاعته اتغيرت ([[setState]] بقيمة مختلفة)، أو الأب بتاعه عمل render (فكل الأولاد بيعملوا render، حتى لو الـ props زي ما هي)، أو context بيقراه قيمته اتغيرت. تغيير الـ props لوحده مش سبب: الـ props بتتغير لأن الأب عمل render.

و render مش معناه إن الـ DOM اتغير. React بتنادي الدالة وتقارن الناتج، ولو مفيش فرق مبتلمسش الـ DOM. عشان كده أغلب الـ renders الزيادة رخيصة ومش محتاجة تصليح، والمشكلة بتبقى لما component تقيل (list كبيرة أو chart) بيعيد الرسم مع كل حرف.`,
          example: R`function Box({ children }: { children: ReactNode }) {
  const [n, setN] = useState(0)
  return <div><button onClick={() => setN(n + 1)}>box {n}</button>{children}</div>
}
export function Parent() {
  const [count, setCount] = useState(0)
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>count {count}</button>
      <Plain label="same" />
      <Memoized label="same" />
      <Box><ExpensiveChild /></Box>
    </>
  )
}
// دوسة على count: Plain بيترسم تاني، و Memoized لأ، و ExpensiveChild بيترسم تاني
// دوسة على box: Box بس اللي بيترسم، و ExpensiveChild لأ`,
          try: R`اعمل [[Plain]] و [[Memoized]] (ملفوف في [[memo]]) و [[ExpensiveChild]]، وكل واحد فيه [[console.log('render X')]]. افتح React DevTools > ⚙ > «Highlight updates when components render»، ودوس الزرارين وشوف مين بينوّر. بعدين خلي Box ياخد [[<ExpensiveChild />]] وهو جوه نفسه (مش children) وقارن.`,
          flag: "script",
          deep: {
            why: R`أغلب نصايح الأداء اللي بتسمعها (حط useMemo، لف في memo) من غير فهم «ليه الكومبوننت بيعيد الرسم» بتعمل كود أعقد ومش أسرع. لما تعرف الأسباب التلاتة، تقدر تصلّح المشكلة من جذرها: تنقل الـ state لتحت، أو تستخدم children، أو تقسّم context، قبل ما تفكر في memo.`,
            how: R`لما [[setCount]] بيتنادى، React بتعلّم Parent إنه محتاج render، وبترسم Parent وكل حاجة تحته في الشجرة بالترتيب. [[<Plain label="same" />]] بيتعمل object جديد في كل render للأب، و React مبتقارنش الـ props افتراضيًا، فبترسمه. [[memo]] بيضيف مقارنة: لو كل prop زي القديمة بـ [[Object.is]] يتخطى.

الـ children trick: [[<ExpensiveChild />]] اللي جوه [[<Box>]] اتعمل في render بتاع Parent، مش Box. فلما Box يغيّر الـ state بتاعته ويعيد الرسم، الـ children prop هو هو نفس الـ object القديم، و React بتشوف إنه نفس العنصر بالظبط فمبترسموش. ده اللي بيخلي «ارفع المحتوى لفوق وابعته children» أسهل تحسين أداء من غير أي memo. ولما Parent نفسه يعيد الرسم، العنصر اتعمل جديد فبيترسم.

الـ batching: كل الـ setState في نفس الـ event (وفي React 18 وبعده حتى جوه setTimeout و promises) بيتجمعوا في render واحد. و setState بنفس القيمة ([[Object.is]]) React بتتخطى الـ render غالبًا.

و [[<StrictMode>]] في التطوير بيرسم كل component مرتين عن قصد (وبيعمل الـ effects mount ثم unmount ثم mount) عشان يكشف الكود اللي مش pure، فلو بتعد الـ renders بـ console.log هتلاقيها ضعف. في الإنتاج مرة واحدة.

وكمان: تغيير مكان الـ component في الشجرة أو نوعه أو الـ key بتاعه مش re-render، ده unmount و mount جديد، والـ state بتروح.`,
            when: R`قبل أي تحسين أداء: اعرف مين بيعيد الرسم وليه (Highlight updates و Profiler). ولما تصمم الـ components: الـ state بتنزل لأقرب مكان محتاجها (state colocation)، والحاجات التقيلة تتبعت children من برا الـ component اللي state بتاعته بتتغير كتير.`,
            mistakes: R`تفتكر إن الـ component بيعيد الرسم «لما الـ props تتغير» بس، فتستغرب إنه بيترسم والـ props زي ما هي. وتعد الـ renders في Strict Mode وتفتكر فيه مشكلة. وتحط state بتتغير كل حرف (نص بحث) في App فالتطبيق كله يعيد الرسم. وتلف كل حاجة في memo بدل ما تنزّل الـ state. وسؤال انترفيو مشهور: «لو الأب عمل render، الأولاد بيعملوا render؟» أيوة، إلا لو memo والـ props زي ما هي، أو العنصر نفسه جاي من برا (children).`
          },
          teach: R`## الفكرة: ٣ أسباب بس للـ render

الكود ده تجربة بتوريك مين بيعيد الرسم ومين لأ لما تدوس زرار. فيه أب ([[Parent]]) جواه ٤ أولاد: [[Plain]] عادي، و [[Memoized]] ملفوف في [[memo]]، و [[Box]] عنده state خاصة بيه، و [[ExpensiveChild]] متبعت لـ Box كـ [[children]]. كل component فيه [[console.log('render X')]] أول سطر، فكل سطر في الـ console = render.

اتشغّل في Vite 8.3 + React 19.3 (وضع التطوير، من غير Strict Mode الأول) في Chrome headless، والضغط بـ Playwright. الكود الكامل اللي اتشغّل: المثال + الـ solCode.

---

## ١. Box: component عنده state وبيرسم children

~~~text Box
function Box({ children }: { children: ReactNode }) {
  const [n, setN] = useState(0)
  return <div><button onClick={() => setN(n + 1)}>box {n}</button>{children}</div>
}
~~~

- [[{ children }]]: الـ component بياخد object الـ props، وإحنا بنفكّه (destructuring) وناخد [[children]] بس. و [[children]] هو أي حاجة اتكتبت بين [[<Box>]] و [[</Box>]].
- [[: { children: ReactNode }]]: نوع TypeScript للـ props. [[ReactNode]] يعني «أي حاجة React تعرف ترسمها»: عنصر JSX، أو نص، أو رقم، أو [[null]].
- [[useState(0)]]: state رقم بيبدأ من صفر. [[n]] القيمة، و [[setN]] اللي بيغيّرها ويطلب render.
- [[onClick={() => setN(n + 1)}]]: الدوسة بتزوّد [[n]] واحد. ده بيخلي **Box بس** يعيد الرسم، مش الأب.
- [[{children}]] في الآخر: ارسم اللي اتبعتلي هنا.

## ٢. Parent

~~~text Parent
export function Parent() {
  const [count, setCount] = useState(0)
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>count {count}</button>
      <Plain label="same" />
      <Memoized label="same" />
      <Box><ExpensiveChild /></Box>
    </>
  )
}
~~~

- [[export]]: الدالة بتطلع من الملف عشان ملف تاني يستخدمها.
- [[<>]] و [[</>]]: Fragment، بيلم كذا عنصر من غير ما يضيف [[<div>]] زيادة في الـ DOM.
- [[setCount(c => c + 1)]]: شكل الـ updater: بتدّي React دالة بتاخد القيمة الحالية [[c]] وترجّع الجديدة.
- [[<Plain label="same" />]] و [[<Memoized label="same" />]]: نفس الـ prop بالظبط ([[label]] نصها [["same"]] دايمًا). الفرق الوحيد إن Memoized ملفوف في [[memo]].
- [[<Box><ExpensiveChild /></Box>]]: هنا الحيلة. عنصر [[<ExpensiveChild />]] **اتعمل جوه Parent**، واتبعت لـ Box كـ [[children]].

الـ components التلاتة التانيين من الـ solCode:

~~~text solCode
function Plain({ label }: { label: string }) { console.log('render Plain'); return <p>{label}</p> }
const Memoized = memo(function Memoized({ label }: { label: string }) { console.log('render Memoized'); return <p>{label}</p> })
function ExpensiveChild() { console.log('render ExpensiveChild'); return <p>slot</p> }
~~~

- [[memo(function Memoized ...)]]: [[memo]] بياخد component ويرجّع component جديد بيقارن الـ props الجديدة بالقديمة قبل ما يرسم. لو كلها زي ما هي يتخطى (الدرس الجاي بالتفصيل).
- الـ [[;]] بتفصل جملتين في نفس السطر: اطبع، وبعدين رجّع JSX.

---

## ٣. اللي حصل

~~~text الـ Console (فتح الصفحة)
render Parent
render Plain
render Memoized
render Box
render ExpensiveChild
~~~

أول مرة (mount) كله بيترسم، طبيعي.

### دوسة على count

~~~text الـ Console
render Parent
render Plain
render Box
render ExpensiveChild
~~~

- [[Parent]]: الـ state بتاعته اتغيرت (السبب الأول).
- [[Plain]] و [[Box]]: الأب عمل render، فهم كمان (السبب التاني)، مع إن الـ props بتاعتهم زي ما هي.
- [[ExpensiveChild]]: العنصر بتاعه بيتعمل في render بتاع Parent، فلما Parent اترسم، اتعمل object جديد واترسم.
- [[Memoized]] **مش موجود**: [[memo]] قارن [["same"]] بـ [["same"]] ولقاهم زي بعض، فاتخطى.

### دوسة على box

~~~text الـ Console
render Box
~~~

سطر واحد بس. Box غيّر الـ state بتاعته فاترسم، بس [[ExpensiveChild]] لأ: الـ [[children]] اللي معاه هو نفس الـ object اللي اتعمل في آخر render للأب، و React لما بتلاقي نفس العنصر بالظبط بتتخطاه من غير أي memo.

---

## ٤. نفس الـ child جوه Box (الـ solCode)

~~~text solCode
function BoxInside() {
  const [n, setN] = useState(0)
  return <div><button onClick={() => setN(n + 1)}>box {n}</button><ExpensiveChild /></div>
}
~~~

نفس Box بالظبط، بس [[<ExpensiveChild />]] مكتوب جواه بدل ما يجيله من برا. رسمناه (وسمّينا الزرار [[inside]] عشان نميّزه) ودوسنا:

~~~text الـ Console (دوسة على زرار BoxInside)
render BoxInside
render ExpensiveChild
~~~

دلوقتي كل دوسة بترسم ExpensiveChild، لأن العنصر بقى بيتعمل من جديد في كل render للـ Box. ده كل الفرق بين «children من برا» و «عنصر جوه الـ component».

---

## ٥. Strict Mode بيضاعف العدد

فتحنا نفس الصفحة ملفوفة في [[<StrictMode>]] ودوسنا count:

~~~text الـ Console (StrictMode)
render Parent
render Parent
render Plain
render Plain
render Box
render Box
render ExpensiveChild
render ExpensiveChild
~~~

كل component بيترسم مرتين في التطوير عن قصد عشان يكشف الكود اللي مش pure. نفس النتيجة (Memoized برضه مش موجود)، بس كل سطر متكرر. في الـ build بتاع الإنتاج مرة واحدة.

## ٦. ونفس الكود بـ React Compiler

شغّلنا نفس الملف بـ React Compiler (درس «React Compiler») ودوسنا count:

~~~text الـ Console (بالـ compiler)
render Parent
~~~

الـ compiler حفظ عناصر JSX اللي مبتعتمدش على [[count]]، فـ React لقت نفس العناصر واتخطتهم كلهم.

---

## الخلاصة

| الدوسة | مين اترسم | ليه |
|---|---|---|
| count | Parent و Plain و Box و ExpensiveChild | state الأب، والأولاد بيترسموا مع الأب |
| count | مش Memoized | [[memo]] والـ prop زي ما هي |
| box | Box بس | state بتاعة Box، و children جاي جاهز من الأب |
| inside (BoxInside) | BoxInside و ExpensiveChild | العنصر بيتعمل جوه الـ component نفسه |

- أسباب الـ render: state بتاعته، أو الأب اترسم، أو context بيقراه اتغير.
- render مش معناه تغيير في الـ DOM: React بتقارن الناتج وتلمس اللي اتغير بس.
- قبل [[memo]]: نزّل الـ state لتحت، أو ابعت الحاجة التقيلة [[children]].`,
          lines: [
            R`[[Box]] component عنده state خاصة بيه، وبياخد [[children]]: الـ JSX اللي الأب حطه بين [[<Box>]] و [[</Box>]]. المهم إن العناصر دي الأب هو اللي عملها، مش [[Box]].`,
            R`state خاصة بـ [[Box]] بس. لما [[setN]] تتنادى، React بتعيد تشغيل دالة [[Box]] هي واللي هي عاملاه في الـ JSX بتاعها، والأب مش بيتأثر.`,
            R`زرار بيزوّد [[n]]، وبعده [[{children}]]. لما [[Box]] يعيد الرسم، [[children]] لسه نفس الـ element اللي الأب بعته المرة اللي فاتت (الأب مترسمش)، فـ React تلاقيه هو هو وتتخطى [[ExpensiveChild]]. و [[onClick={() => setN(n + 1)}]] arrow عشان النداء يحصل وقت الضغط مش وقت الرسم.`,
            R`قفلة [[Box]].`,
            R`الأب اللي هنغيّر الـ state بتاعته ونشوف مين تحته بيعيد الرسم ومين لأ.`,
            R`state الأب. أي [[setCount]] بتخلي React تعيد تشغيل [[Parent]] كلها، ومعاها كل component في الـ JSX بتاعها، حتى لو الـ props بتاعته متغيرتش.`,
            R`بداية الـ JSX اللي [[Parent]] بيرجّعه؛ كل الـ elements اللي جواه بتتعمل من جديد مع كل render للأب.`,
            R`Fragment بيلم العناصر الأربعة تحت أب واحد من غير [[div]] زيادة في الـ DOM.`,
            R`[[c => c + 1]] (updater) بيحسب من آخر قيمة فعلية بدل [[count]] اللي ممكن يكون قديم لو اتنادت كذا مرة ورا بعض. والضغطة دي بتعيد رسم [[Parent]] وكل اللي تحته ما عدا اللي ملفوف في [[memo]] والـ props بتاعته متغيرتش.`,
            R`component عادي من غير [[memo]]: بيترسم تاني مع كل render للأب، مع إن [[label]] نفس القيمة. ده سلوك React الافتراضي ومش bug؛ الـ render غالبًا رخيص، والـ DOM مش بيتلمس لو الناتج متغيرش.`,
            R`نفس الـ component بس ملفوف في [[memo]]: React بتقارن كل prop بالقديم بـ [[Object.is]]، ولقت [[label]] نفس الـ string، فبتتخطاه خالص.`,
            R`[[<ExpensiveChild />]] اتعمل هنا في [[Parent]] واتبعت لـ [[Box]] كـ [[children]]. فلما الأب يعيد الرسم بيتعمل element جديد ويترسم تاني، بس لما [[Box]] لوحده يعيد الرسم مبيترسمش. ده بيخليك تعزل state بتتغير كتير في component صغير من غير [[memo]].`,
            R`قفلة الـ Fragment اللي لامم العناصر.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[Parent]].`,
          ],
          sol: R`دوسة count: بيطبع [[render Plain]] و [[render ExpensiveChild]]، ومش بيطبع [[render Memoized]]. في Highlight updates هتشوف Parent و Plain و Box و ExpensiveChild بينوّروا. دوسة box: Box بس بينوّر، ومفيش [[render ExpensiveChild]]، لأن العنصر جاي من Parent اللي معملش render.

لما تحط [[<ExpensiveChild />]] جوه Box نفسه بدل children، كل دوسة box هتطبع [[render ExpensiveChild]]، لأن العنصر بقى بيتعمل من جديد في كل render للـ Box.

لو كل رسالة ظاهرة مرتين، ده Strict Mode، مش bug. (ده متجرّب في اختبار بيعد الـ renders: count بيرسم Plain و ExpensiveChild مرتين و Memoized مرة، و box مبيرسمش ExpensiveChild.)`,
          solCode: R`import { memo, useState, type ReactNode } from 'react'

function Plain({ label }: { label: string }) { console.log('render Plain'); return <p>{label}</p> }
const Memoized = memo(function Memoized({ label }: { label: string }) { console.log('render Memoized'); return <p>{label}</p> })
function ExpensiveChild() { console.log('render ExpensiveChild'); return <p>slot</p> }

// النسخة اللي بتعيد الرسم مع كل دوسة box:
function BoxInside() {
  const [n, setN] = useState(0)
  return <div><button onClick={() => setN(n + 1)}>box {n}</button><ExpensiveChild /></div>
}`
        },
        {
          cmd: "batching",
          title: "لو ناديت setState تلات مرات، كام render هيحصل؟ (state batching)",
          desc: R`Render واحد. React بتجمع كل الـ setState اللي بتحصل في نفس الـ event (أو نفس الـ tick) وتعمل render واحد في الآخر، ودي الـ batching. من React 18 ده بيحصل في كل مكان (automatic batching): جوه [[setTimeout]] و promises و native events كمان، مش في handlers بتوع React بس زي زمان. وعشان كده [[setState]] مبتغيّرش القيمة فورًا: [[console.log(count)]] بعدها على طول بيطبع القديمة. ولو محتاج تحسب من القيمة الجديدة استخدم الـ updater، ولو محتاج الـ DOM يتحدث فورًا (نادرًا) فيه [[flushSync]].`,
          example: R`function handleClick() {
  setCount(count + 1)
  setCount(count + 1)
  setCount(c => c + 1)
  console.log(count)
}
setTimeout(() => { setA(1); setB(2) }, 0)`,
          try: R`حط [[console.log('render')]] في component ودوس زرار بالـ handler ده: كام render؟ وكام القيمة النهائية لو count كانت 0؟ جاوب قبل ما تجرّب.`,
          flag: "script",
          deep: {
            why: "بيختبر إنك فاهم إن setState بيطلب render مش بيعمله، والفرق بين القيمة والـ updater، وده أساس bugs كتير.",
            how: R`React بتحط التحديثات في طابور للـ component، وفي الآخر تحسبها بالترتيب: [[count + 1]] (قيمة ثابتة 1)، و [[count + 1]] (1 تاني)، و [[c => c + 1]] (بياخد 1 ويطلّع 2). فالنتيجة 2 مش 3، و render واحد. قبل React 18، التحديثات جوه [[setTimeout]] أو [[fetch().then]] كانت بتعمل render لكل setState. [[flushSync(() => setX(1))]] بيجبر render فوري (مثلًا عشان تعمل scroll لعنصر لسه متضاف).`,
            when: R`«ليه console.log بعد setState بيطبع القديم؟»، و «إيه اللي اتغير في React 18؟»، و «setState sync ولا async؟» (مش async بمعنى promise، هو بيتأجل لحد ما الـ event يخلص).`,
            mistakes: R`«setState async فلازم await»: مبترجعش promise. و «كل setState بتعمل render». ونسيان إن [[count]] ثابتة جوه الـ render ده.`
          },
          teach: R`## الفكرة: [[setState]] بيطلب render، مش بيعمله

المثال handler فيه ٣ [[setCount]] و [[console.log]]، وسطر تاني فيه تحديثين جوه [[setTimeout]]. جربناه في Vite + React 19.3 في Chrome headless، مع [[console.log('render', count, a, b)]] في أول الـ component عشان نعدّ الـ renders.

---

## ١. الـ handler سطر سطر (و [[count]] = 0)

~~~text المثال
function handleClick() {
  setCount(count + 1)
  setCount(count + 1)
  setCount(c => c + 1)
  console.log(count)
}
~~~

React مبتعملش render بعد كل سطر. بتحط كل تحديث في **طابور** للـ component، وبعد ما الـ handler يخلص بتحسب الطابور بالترتيب وتعمل render واحد. ده اسمه **batching**.

| السطر | اللي اتحط في الطابور | القيمة بعد ما الطابور يتحسب |
|---|---|---|
| [[setCount(count + 1)]] | «خليها 1» ([[count]] هنا 0 والـ render ده) | 1 |
| [[setCount(count + 1)]] | «خليها 1» تاني (لسه [[0 + 1]]) | 1 |
| [[setCount(c => c + 1)]] | «خد اللي قبلك وزوّد 1» | 2 |
| [[console.log(count)]] | مش تحديث: بيطبع [[count]] بتاعة الـ render ده | يطبع 0 |

ليه [[console.log]] طبع 0؟ [[count]] مش متغير بيتحدث، هو ثابت جوه الـ render ده. القيمة الجديدة هتبقى في **الـ render الجاي**، يعني نداء جديد للـ component.

~~~text الناتج (Chrome) بعد دوسة واحدة
0
render 2 0 0
~~~

[[0]] من الـ [[console.log]]، وبعده **render واحد** بـ [[count]] = 2.

---

## ٢. جوه [[setTimeout]]

~~~text المثال
setTimeout(() => { setA(1); setB(2) }, 0)
~~~

[[setTimeout(fn, 0)]]: نفّذ [[fn]] بعد ما الكود الحالي يخلص (مش جوه الـ event). قبل React 18 كان كل [[setState]] هنا بيعمل render لوحده (اتنين). من React 18 الـ batching بقى في كل مكان (automatic batching):

~~~text الناتج (Chrome)
render 2 1 2
~~~

render واحد فيه [[a = 1]] و [[b = 2]] مع بعض.

---

## ٣. وفي [[StrictMode]]

مشروع Vite بيلف التطبيق في [[<StrictMode>]]، فجربنا تاني:

~~~text الناتج (Chrome + StrictMode)
0
render 2 0 0
render 2 0 0
~~~

السطر مكرر مش لأن فيه render زيادة اتحسب، لكن React في وضع التطوير بتنادي الـ component مرتين عشان تكشف الكود اللي مش pure. نفس القيم، و render واحد للـ DOM. في الـ production مش بيحصل.

---

## ٤. اللي بيتسأل بعدها

| السؤال | الإجابة |
|---|---|
| [[setState]] async؟ | مش promise ومبيترجعش حاجة تعملها [[await]]. هو بيتأجل لحد ما الـ event يخلص |
| عايز أحسب من الجديد | الـ updater [[x => ...]] |
| عايز الـ DOM يتحدث حالًا (scroll لعنصر لسه متضاف) | [[flushSync(() => setX(1))]] من [[react-dom]]، نادرًا |

---

## الخلاصة

- كل [[setState]] في نفس الـ event (أو نفس الـ tick) = render واحد.
- القيمة متتغيرش جوه الـ render الحالي، فـ [[console.log]] بعدها بيطبع القديمة.
- [[count + 1]] مرتين = 1، والـ updater بس هو اللي بيبني على اللي قبله، فالنتيجة 2.
- من React 18 ده في كل مكان، حتى [[setTimeout]] و promises.`,
          lines: [
            R`event handler واحد (زي [[onClick]]) فيه كذا تحديث state، عشان نشوف React بيتعامل معاهم إزاي: كلهم بيتجمّعوا في render واحد بعد ما الـ handler يخلص، مش render مع كل [[setCount]].`,
            R`بيقول لـ React «خلي count تبقى count + 1». و [[count]] هنا قيمة الـ render الحالي (لو 0 يبقى «خليها 1»)، ومش بيتغير جوه الـ handler مهما ناديت [[setCount]].`,
            R`نفس الطلب بالظبط: لسه [[count]] بـ 0، فده «خليها 1» تاني مش 2. ده سبب إن تكرار [[setCount(count + 1)]] مبيزوّدش مرتين.`,
            R`updater function: React بيحطها في الطابور ويناديها بنتيجة اللي قبلها، فبتاخد 1 وترجّع 2. النتيجة النهائية بعد الـ render الواحد 2، مش 3 ولا 1.`,
            R`بيطبع القيمة القديمة (0)، لأن [[setCount]] مبيغيّرش المتغير فورًا: بيطلب render جديد، والقيمة الجديدة هتبان في الـ render الجاي بس.`,
            R`قفلة الـ handler. هنا بس React بيعمل render واحد بكل التحديثات اللي اتجمعت.`,
            R`من React 18 (مع [[createRoot]]) الـ batching شغال في أي حتة: جوه [[setTimeout]] و promises و native events كمان، فـ [[setA]] و [[setB]] بيعملوا render واحد. قبل كده كان بيتجمّع جوه React event handlers بس. ولو محتاج الـ DOM يتحدّث فورًا بين تحديثين في حالة نادرة، فيه [[flushSync]].`,
          ],
          sol: R`Render واحد، والقيمة النهائية 2 (مش 3)، والـ console بيطبع 0. (ده نفس مثال درس useState في المستوى الأول.) في Strict Mode هتشوف «render» مرتين، بس ده نفس الـ render متنادي مرتين للكشف، مش تلاتة.`
        },
        {
          cmd: "reconciliation",
          title: "يعني إيه reconciliation، وليه الـ key بالـ index مشكلة؟",
          desc: R`لما الـ state تتغير، React بتنادي الـ components وتطلع شجرة عناصر جديدة، وتقارنها بالقديمة (reconciliation) عشان تعرف أقل تغييرات تعملها في الـ DOM. المقارنة الكاملة بين شجرتين بطيئة جدًا، فـ React بتفترض فرضيتين: لو نوع العنصر اتغير ([[div]] بقى [[span]]، أو [[<Login>]] بقى [[<Dashboard>]]) ترمي الشجرة القديمة كلها وتعمل جديدة، ولو في list فالـ [[key]] بيقول مين هو مين. بالـ key بتطابق العناصر حتى لو اتحركت، فتحافظ على الـ DOM والـ state بتاعتهم. بالـ index، مسح أو ترتيب بيخلي key 0 يبقى عنصر تاني، فـ React تحط state العنصر القديم (نص input، أو focus، أو animation) على العنصر الجديد.`,
          example: R`{todos.map((t, i) => <TodoRow key={i} todo={t} />)}
{todos.map(t => <TodoRow key={t.id} todo={t} />)}
<Profile key={userId} userId={userId} />`,
          try: R`افتح درس key في المستوى الأول وجرّب المثال (اكتب في أول خانة وامسح أول عنصر)، وبعدين اشرح اللي حصل بصوتك في ٣٠ ثانية باستخدام كلمة «reconciliation».`,
          flag: "script",
          deep: {
            why: "بيختبر إنك فاهم React بتشتغل إزاي من جوه مش بس بتستخدمها، وإن الـ bugs اللي شكلها غريب (نص بيتنقل لصف تاني) ليها سبب منطقي.",
            how: R`نقط لو اتسألت أكتر: الـ virtual DOM مجرد objects بتوصف الشاشة، والـ reconciliation هي خوارزمية المقارنة (O(n) بالفرضيتين بدل O(n³))، والـ commit هو تطبيق الفرق على الـ DOM. Fiber هو الـ data structure اللي بيخلي الشغل ده يتقسم ويتوقف ويكمّل (عشان الـ transitions). والـ key مش بس للـ lists: تغيير الـ key على component بيجبر React تعمله من جديد (reset للـ state). والـ index مقبول لو الـ list ثابتة ومفيش state جوه عناصرها.`,
            when: R`«ليه React محتاجة key؟»، و «إيه اللي بيحصل لو key اتكرر؟» (warning، وعناصر ممكن تتدمج أو تختفي)، و «Math.random() كـ key؟» (كل render عنصر جديد: state بتروح و focus بيضيع وأبطأ)، و «إزاي تعمل reset لفورم لما المستخدم يتغير؟» (key).`,
            mistakes: R`«الـ virtual DOM أسرع من الـ DOM» من غير شرح (هو مش أسرع، هو بيقلل التعديلات على الـ DOM ويخليك تكتب declarative). و «الـ key عشان الأداء بس» (هو عشان الصحة أولًا). و «الـ key لازم يبقى فريد في الصفحة كلها» (بين الإخوات بس).`
          },
          teach: R`## الفكرة: React بتطابق القديم بالجديد، والـ key هو الاسم

المثال ٣ سطور: الأول غلط، والتاني صح، والتالت استخدام تاني للـ key. جربناهم في Vite + React 19.3 في Chrome headless: list فيها [[Milk]] و [[Bread]]، وكل صف فيه خانة ليها state خاصة بيها، وكتبنا [[hello]] جنب Milk وبعدين مسحنا أول عنصر.

---

## ١. يعني إيه reconciliation؟

كل ما state تتغير، React بتنادي الـ component تاني فيرجّع JSX جديد (شجرة objects بتوصف الشاشة، اسمها virtual DOM). React بتقارنها بالشجرة اللي فاتت عشان تعدّل في الـ DOM الحقيقي اللي اتغير بس. المقارنة دي اسمها **reconciliation**، وبعدها **commit** (تطبيق الفرق).

المقارنة الكاملة بين أي شجرتين بطيئة جدًا (O(n³)، يعني لو فيه ١٠٠٠ عنصر يبقى مليار عملية). فـ React بتعمل فرضيتين تخليها O(n) (عملية لكل عنصر تقريبًا):

| الفرضية | معناها |
|---|---|
| نوع العنصر اتغير | [[<div>]] بقى [[<span>]]، أو [[<Login>]] بقى [[<Dashboard>]]: ارمي القديم كله بالـ state بتاعته واعمل جديد |
| الـ [[key]] | في الـ list، العنصر اللي ليه نفس الـ key هو نفس العنصر، حتى لو مكانه اتغير |

---

## ٢. السطر الأول: [[key={i}]]

~~~text المثال
{todos.map((t, i) => <TodoRow key={i} todo={t} />)}
~~~

[[map]] بتدّي الدالة العنصر [[t]] ورقمه [[i]] (index، من 0). الـ key هنا **المكان**.

~~~text الناتج (Chrome)
قبل:               ['Milk = "hello"', 'Bread = ""']
بعد مسح Milk:      ['Bread = "hello"']
~~~

[[hello]] اتنقلت لـ Bread! اللي React شافته:

| key | قبل | بعد | React فهمت |
|---|---|---|---|
| [[0]] | Milk، state = hello | Bread | «نفس الصف، الـ prop بس اتغير»، فسابت الـ state |
| [[1]] | Bread، state فاضية | مش موجود | «الصف ده اتشال» |

## ٣. السطر التاني: [[key={t.id}]]

~~~text المثال
{todos.map(t => <TodoRow key={t.id} todo={t} />)}
~~~

~~~text الناتج (Chrome)
قبل:               ['Milk = "hello"', 'Bread = ""']
بعد مسح Milk:      ['Bread = ""']
~~~

key [[1]] (Milk) اختفى، فـ React شالت صفه بالـ [[hello]]. و key [[2]] (Bread) لسه موجود بنفس الـ state. الـ id ماشي مع البيانات مش مع المكان.

## ٤. السطر التالت: key على component مش list

~~~text المثال
<Profile key={userId} userId={userId} />
~~~

الـ key بيشتغل في أي مكان: لو اتغير، React بتعتبره component تاني خالص، فترمي القديم بالـ state بتاعته وتعمل جديد. كتبنا في خانة جوه [[Profile]] وبعدين غيرنا المستخدم:

~~~text الناتج (Chrome)
قبل:          u1  "draft for u1"
بعد u2:       u2  ""
~~~

الخانة فضيت لوحدها من غير أي [[useEffect]] يعمل reset. ده الحل المعروف لـ «إزاي أفضّي فورم لما المستخدم يتغير».

---

## ٥. الأسئلة اللي بتيجي بعدها

| السؤال | الإجابة المختصرة |
|---|---|
| key اتكرر؟ | warning في الـ Console، وعناصر ممكن تتدمج أو تختفي |
| [[Math.random()]] كـ key؟ | key جديد كل render: كل صف بيتشال ويتعمل من الأول، فالـ state والـ focus بيضيعوا والأداء أوحش |
| الـ index مقبول إمتى؟ | لو الـ list ثابتة ومفيش state جوه عناصرها |
| الـ key لازم يبقى فريد في الصفحة؟ | لأ، بين الإخوات بس |
| الـ virtual DOM أسرع؟ | مش أسرع من الـ DOM، هو بيقلل التعديلات وبيخليك تكتب declarative |

---

## الخلاصة

- reconciliation = مقارنة الشجرة الجديدة بالقديمة، و commit = تطبيق الفرق.
- الـ key بيقول لـ React «ده نفس العنصر»، فلازم ييجي من البيانات ([[t.id]]).
- بالـ index، الـ state بتتبع المكان، فبتتنقل لعنصر تاني مع المسح أو الترتيب.
- تغيير الـ key على component = reset كامل للـ state.`,
          lines: [
            "غلط لو الـ list بتتمسح أو تترتب: key 0 بيبقى عنصر تاني والـ state بتتنقل له.",
            "صح: الـ id بيمشي مع العنصر أينما راح.",
            "key على component عادي: userId جديد يعني component جديد بـ state فاضية."
          ],
          sol: R`إجابة كويسة في دقيقة: «React بتقارن شجرة العناصر الجديدة بالقديمة وتطبّق الفرق، ودي الـ reconciliation. في الـ lists بتطابق العناصر بالـ key. لو الـ key هو الـ index ومسحت أول عنصر، التاني بياخد key 0، فـ React بتفتكره نفس العنصر وتحتفظ بالـ state والـ DOM بتوعه، فالنص اللي كان في الصف الأول يظهر جنب العنصر التاني. الحل key ثابت من البيانات.» ولو ختمت بمثال حقيقي حصل معاك، أحسن.`
        }
      ]
    }
]);
