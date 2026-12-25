// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "إزاي React بترسم: render و batching والـ state بتفضل فين",
      l: 1,
      n: "هتعدّ الـ renders وتعرف سبب كل واحد، وتكتب component نقي، وتقرر الـ state تفضل ولا تتصفّر.",
      items: [
        {
          cmd: "pure components",
          title: "الـ component دالة نقية: Strict Mode بيكشف اللي مش نقي",
          learn: R`تعرف الـ component النقي من غيره، وتفرّق بين الكود اللي بيشتغل وقت الرسم واللي برّه، وتستخدم [[<StrictMode>]] كاشف مش إزعاج، وتتعامل مع الوقت والعشوائي.`,
          out: R`تذاكر أرقامها وأكوادها ثابتة مهما الشاشة اترسمت، وساعة شغالة من غير ما تكسر القاعدة.`,
          pre: [{ to: "react/setState", why: R`الـ initializer، وليه بيتنادى مرتين` }, { to: "react/immutable updates", why: R`نسخة جديدة بدل التعديل` }],
          desc: R`React بتنادي الـ component وقت ما هي عايزة، وكام مرة هي عايزة. ده آمن بشرط واحد: إن الدالة تحسب الشاشة وبس، ومتغيّرش أي حاجة برّاها. هنا هتشوف component كسر الشرط ده، وتتعلم تكتشفه وتصلّحه.`,
          example: R`import { useState } from 'react'

function Ticket({ number, name }) {
  const [code] = useState(() => Math.floor(Math.random() * 9000) + 1000)
  return <li>رقم {number}: {name}، كود {code}</li>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  const rows = []
  for (const name of ['سلمى', 'كريم']) {
    rows.push(<Ticket key={name} number={rows.length + 1} name={name} />)
  }
  return <main><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button><ul>{rows}</ul></main>
}`,
          try: R`انسخ صندوق المشكلة في [[react-lab]] وافتح الصفحة: الأرقام هتبدأ بكام؟ بعدين شيل [[<StrictMode>]] من [[main.tsx]] واعمل Refresh، ورجّعه.`,
          flag: "script",
          deep: {
            why: R`الـ component اللي مش نقي بيشتغل وانت بتجرّبه، وبيبوظ عند المستخدم في لحظة ملهاش علاقة بالغلطة: زرار في حتة تانية رسم الصفحة، فالأرقام اتغيرت. النقاء بيخلّي عدد الرسمات وترتيبها ميفرقوش.`,
            how: R`في التطوير، وجوه [[<StrictMode>]]، React بتنادي جسم الـ component والـ initializer والـ updater مرتين ورا بعض، وبتستخدم ناتج واحد. دالة الضغطة مش منهم، فبتتنادى مرة.`,
            when: R`كل component، وكل دالة بتبعتها لـ [[useState]] أو لدالة الـ set. الدوال العادية اللي بتناديها من الضغطة براحتها.`,
            mistakes: R`تشيل [[<StrictMode>]] عشان الرقم يتظبط (قسم ٣). وترتّب أو تزوّد في prop (قسم ٣). وتقرا الوقت في جسم الـ component (قسم ٤). وتعتمد على الـ lint لوحده (آخر قسم ٤).`
          },
          teach: R`## المشكلة: الأرقام سليمة، لحد ما حد يدوس زرار

الشاشة دي بترقّم التذاكر بمتغير فوق الـ component: كل تذكرة تزوّده واحد وتاخد الرقم. **توقّع:** الأرقام هتبقى كام بعد ضغطة على زرار ملوش علاقة بيها؟

~~~react 190 App.jsx
import { useState } from 'react'

let last = 0

function Ticket({ name }) {
  last = last + 1
  return <li>رقم {last}: {name}</li>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
      <ul>
        <Ticket name="سلمى" />
        <Ticket name="كريم" />
        <Ticket name="هبة" />
      </ul>
    </main>
  )
}
~~~

كانوا 1 و 2 و 3، وبقوا 4 و 5 و 6. سلمى في إيدها تذكرة رقم 1، والشاشة بتقول 4، ومحدش حجز حاجة. React نادت [[Ticket]] تاني عشان ترسم، وكل نداء بيزوّد. الدالة دي بتحسب، **وكمان بتعدّل** في حاجة برّاها.

---

## ١. دالة نقية: بتحسب وبس

فكّر في معادلة [[y = 2x]]. لو [[x]] بـ 3، [[y]] بـ 6، النهارده وبكرة. دالة بالشكل ده اسمها **نقية** (pure)، وليها شرطين:

1. **في حالها:** مبتغيّرش أي متغير أو object كان موجود قبل ما تتنادى.
2. **نفس المدخلات، نفس الناتج.**

React مفترضة إن كل component كده. المدخلات هي الـ props والـ state (وحاجة تالتة اسمها context، ليها درس)، وكلها **للقراية بس**. والناتج هو الـ JSX. يبقى التصليح إن الرقم ييجي كمدخل:

~~~jsx
function Ticket({ number, name }) {
  return <li>رقم {number}: {name}</li>
}

<Ticket number={1} name="سلمى" />
~~~

سلمى رقم 1 مهما [[Ticket]] اتنادت، ومين اترسم الأول مبقاش يفرق.

---

## ٢. الكود ده بيشتغل وقت الرسم، ولا برّه؟

السؤال ده بيحسم أي حالة. بص الكود مكتوب فين:

| المكان | بيشتغل إمتى | يغيّر حاجة برّه؟ |
|---|---|---|
| جسم الـ component، والـ JSX | كل رسمة | لأ |
| initializer أو updater | وقت الرسم برضه | لأ |
| جوه [[handleClick]] | لما المستخدم يدوس | آه، ده مكانه |
| جوه [[useEffect]] | بعد الرسم | آه، كآخر حل. درسها جاي |

أي تغيير برّه الحساب اسمه **side effect**: تعدّل متغير، أو تبعت للسيرفر، أو تغيّر [[document.title]]. مكانه الطبيعي دالة الضغطة: مكتوبة جوه الـ component، بس مبتشتغلش وقت الرسم، فمش لازم تبقى نقية.

### التعديل المسموح: حاجة لسه مولودة

~~~jsx
const rows = []
for (const b of bookings) rows.push(<Row key={b.id} booking={b} />)
~~~

[[rows]] اتعملت في نفس الرسمة ومحدش برّه شافها، فـ [[push]] سليمة. اسمها **local mutation**. لو نقلت [[const rows = [] ]] برّه الدالة، الصفوف هتتراكم مع كل رسمة.

---

## ٣. StrictMode بينادي مرتين عشان يكشفها

الغلطة فوق استنت رسمة تانية عشان تبان. [[<StrictMode>]] مبيستناش: في التطوير بينادي الـ component **مرتين في كل رسمة**. النقي مبيتأثرش، والتاني بيتكشف من أول لحظة. نفس الـ component هنا مرتين:

~~~react 260 App.jsx
import { StrictMode } from 'react'

const clinic = ['كشف', 'تنضيف']
const salon = ['قص', 'صبغة']

function Services({ list }) {
  list.push('خدمة تانية')          // غلط: بيعدّل prop
  return <ul>{list.map((name, i) => <li key={i}>{name}</li>)}</ul>
}

export default function App() {
  return (
    <main>
      <h3>العيادة</h3>
      <Services list={clinic} />
      <StrictMode>
        <h3>الصالون، جوه StrictMode</h3>
        <Services list={salon} />
      </StrictMode>
    </main>
  )
}
~~~

العيادة فيها «خدمة تانية» مرة، فشكلها سليم. الصالون فيه اتنين. الغلطة واحدة، بس التانية انت شفتها قبل المستخدم. صلّحها بنسخة: [[const all = [...list, 'خدمة تانية'] ]]، وهتبقى مرة واحدة في الاتنين.

ولنفس السبب تذاكر المشكلة بتبدأ في [[react-lab]] بـ 2 و 4 و 6.

### للتطبيق كله، أو لجزء منه

قالب Vite بيلف التطبيق كله في [[main.tsx]]، وده اللي الوثائق بتنصح بيه لأي مشروع جديد:

~~~tsx src/main.tsx
<StrictMode>
  <App />
</StrictMode>
~~~

في مشروع قديم ممكن تلف الجزء اللي بتنضّفه بس، زي الصالون. ونسخة الـ build بتنادي مرة واحدة في كل الأحوال.

---

## ٤. الوقت والعشوائي: ناتج جديد كل رسمة

الشرط التاني بيتكسر من غير ما تعدّل حاجة. دوس الزرار وبص على الكودين:

~~~react 150 App.jsx
import { useState } from 'react'

const makeCode = () => Math.floor(Math.random() * 9000) + 1000

export default function App() {
  const [clicks, setClicks] = useState(0)
  const [fixed] = useState(makeCode)
  return (
    <main>
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
      <p>كود الإلغاء وقت الرسم: {makeCode()}</p>
      <p>كود الإلغاء من initializer: {fixed}</p>
    </main>
  )
}
~~~

الأول اتغير تحت إيد المستخدم. التاني ثابت: الـ initializer بيتقري في أول رسمة بس، والناتج محفوظ في الـ state. زي [[Math.random()]]: [[Date.now()]] و [[new Date()]] و [[crypto.randomUUID()]] و [[performance.now()]].

### I need to show the current time

ساعة على الشاشة؟ الوقت يبقى state: بدايته initializer، وتغييره **برّه الرسم**. بضغطة: [[onClick={() => setTime(new Date())}]]. ولوحده كل ثانية، زي مثال الوثائق:

~~~react 100 App.jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [time, setTime] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return <h3>{time.toLocaleTimeString('en-GB')}</h3>
}
~~~

[[useEffect]] بتشغّل الدالة اللي جواها بعد الرسم. تفاصيلها في درسها، والمهم هنا إن [[new Date()]] خرجت من جسم الـ component.

### [[purity]] و [[globals]]: الـ lint بيمسك إيه

القاعدتين دول في [[eslint-plugin-react-hooks]]. جرّبنا أمثلة صفحاتهم على 7.1.1:

| مكتوب وقت الرسم | الـ lint قال |
|---|---|
| [[Math.random()]] و [[Date.now()]] و [[performance.now()]] | [[purity]]: Cannot call impure function during render |
| [[new Date()]] و [[crypto.randomUUID()]]، أو [[Date.now()]] جوه دالة مساعدة | **ولا حاجة** |
| [[last = last + 1]] | [[globals]]: Cannot reassign variables declared outside of the component |
| [[window.user = …]] و [[cache[id] = …]] و [[document.title = …]] | [[immutability]]: This value cannot be modified |
| [[list.push(…)]] على prop أو array برّه | **ولا حاجة** |

كلهم ممنوعين، والنسخة دي بتفوّت جزء. الباقي على StrictMode وعليك.

---

## الخلاصة

| شفت | اعمل |
|---|---|
| متغير برّه بيزيد وقت الرسم | خلّيه prop، أو انقله جوه الدالة |
| prop بتتعدّل | انسخ وعدّل النسخة |
| وقت أو رقم عشوائي | initializer، أو دالة الضغطة |
| حاجة بتتكرر مرتين في التطوير | دوّر على اللي مش نقي، ومتشيلش [[<StrictMode>]] |

---

## للرجوع: قواعد React اللي ورا الدرس

### ليه React مهتمة بالنقاء؟

عشان تقدر بأمان: تشغّل الـ component على السيرفر لناس كتير، وتتخطى رسمة مدخلاتها متغيرتش، وتوقف رسمة في نصها وتبدأ من جديد لو البيانات اتغيرت.

### Components and Hooks must be pure

- **نفس الناتج لنفس المدخلات** (قسم ٤).
- **الـ side effects برّه الرسم** (قسم ٢).
- **الـ props والـ state مبيتعدّلوش** (قسم ٣).
- **ولا اللي بتبعته لـ hook أو بيرجّعه،** زي الـ object اللي بدأت بيه [[useState]].
- **ولا حاجة دخلت JSX خلاص.** بعتنا [[look]] لعنصر، وبعدها كتبنا [[look.size = 'صغير']] وبعتناه لعنصر تاني: الاتنين طلعوا «صغير»، لأن الأول لسه مترسمش. اعمل object لكل واحد.

### React calls Components and Hooks

- **الـ component في JSX بس:** [[<Card />]]، مش [[Card()]]. لو ناديتها بإيدك، الـ [[useState]] اللي جواها بتبقى بتاعة الأب. جربناها جوه شرط: [[Rendered fewer hooks than expected]]، والـ lint ساكت.
- **الـ hook يتنادى باسمه في مكانه:** متبعتوش كـ prop زي [[<Row useData={useState} />]]، ومتلفّوش في دالة بترجّع hook جديد.

### StrictMode: كل اللي بيفحصه

مبياخدش props، ومفيش استثناء لـ component جواه. وبيعمل في التطوير بس: رسمة زيادة، وتشغيل زيادة للـ effects وللـ ref callbacks (وحدتهم جاية)، وتحذير من الـ APIs القديمة.`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`الرقم داخل كـ prop، فالدالة مبتعدّش حاجة بنفسها.`,
            R`كود عشوائي مرة واحدة: [[() =>]] بتخلّيه initializer.`,
            R`الناتج من المدخلات والـ state بس.`,
            R`قفلة [[Ticket]].`,
            R`الأب اللي هنرسمه كذا مرة.`,
            R`state ملهاش علاقة بالتذاكر.`,
            R`array مولودة في الرسمة دي.`,
            R`بنلف على الأسامي بالترتيب.`,
            R`[[push]] سليمة هنا: محدش برّه شايف [[rows]].`,
            R`قفلة الـ loop.`,
            R`الزرار بيرسم، والتذاكر زي ما هي.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**نقي ولا لأ؟** كل سطر مكتوب في جسم component بياخد [[list]] كـ prop. قول نقي ولا لأ، وليه. (من قسم ٢ و ٣)

~~~jsx
const a = [...list].sort()
const b = list.sort()
let total = 0; for (const x of list) total += x.price
document.title = list.length + ' حجز'
const handleAdd = () => { saved.push(list[0]) }     // saved متعرّفة برّه
console.log(list.length)
~~~`,
              done: R`٦ إجابات، وكل «لأ» معاها اللي اتغير.`,
              sol: R`~~~text الإجابة
1  نقي    بيرتّب نسخة لسه مولودة
2  لأ     sort بتغيّر الـ prop نفسها، واللي بعته بيتلخبط
3  نقي    total مولودة في الرسمة، والتعديل عليها محلي
4  لأ     بيغيّر الصفحة برّه الـ JSX
5  نقي    السطر بيعمل دالة ومبينادهاش. الـ push بتحصل مع الضغطة
6  عادي   بيكتب للمبرمج بس، والشاشة متعتمدش عليه
~~~

- الفرق بين ١ و ٢ تلات نقط. وبين ٤ و ٥ **إمتى** بيشتغل، مش بيعمل إيه.
- [[console.log]] بيتكرر مع StrictMode، وده طبيعي: احسب السطرين رسمة واحدة.` },
            { lvl: "تطبيق", t: R`**الخصم بيزيد لوحده:** السعر المفروض 300 ناقص 10٪، يعني 270. كل رسمة بتخصم تاني. دوس الزرار، وصلّح [[Offer]]. (من قسم ١ و ٣)`,
              done: R`270 من أول رسمة، وبعد ٣ ضغطات لسه 270.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

const check = { name: 'كشف', price: 300 }

function Offer({ service }) {
  service.price = service.price * 0.9
  return <h3>{service.name}: {service.price} جنيه</h3>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <Offer service={check} />
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}`,
                checks: [
                  { say: R`السعر [[270]]، وبعد ٣ رسمات لسه [[270]]`, run: R`const ok = () => /(^|\D)270(\D|$)/.test(text('h3')); if (!ok()) return false; for (let i = 0; i < 3; i++) await click('main button'); return ok()` },
                  { say: R`خدمة تانية بـ 200 بتطلع [[180]]، ولو سعرها اتغير لـ 400 تطلع [[360]]`, run: R`const o = await render('Offer', { service: { name: 'تنضيف', price: 200 } }); if (!/(^|\D)180(\D|$)/.test(o.textContent) || !o.textContent.includes('تنضيف')) return false; await o.set({ service: { name: 'تنضيف', price: 400 } }); return /(^|\D)360(\D|$)/.test(o.textContent)` },
                  { say: R`الـ object اللي اتبعت لـ [[Offer]] زي ما هو`, run: R`const mine = { name: 'متابعة', price: 100 }, before = JSON.stringify(mine); await render('Offer', { service: mine }); return JSON.stringify(mine) === before` }
                ],
                bad: [
                  { why: "Object.assign: نفس التعديل بشكل تاني", code: R`import { useState } from 'react'
const check = { name: 'كشف', price: 300 }
function Offer({ service }) {
  const after = Object.assign(service, { price: service.price * 0.9 })
  return <h3>{after.name}: {after.price} جنيه</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Offer service={check} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` },
                  { why: "علامة على الـ prop عشان الخصم يحصل مرة: الشاشة سليمة، والـ object لسه بيتعدّل", code: R`import { useState } from 'react'
const check = { name: 'كشف', price: 300 }
function Offer({ service }) {
  if (!service.isDone) {
    service.price = service.price * 0.9
    service.isDone = true
  }
  return <h3>{service.name}: {service.price} جنيه</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Offer service={check} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` },
                  { why: "الخصم اتحفظ في state: السعر الجديد مبيوصلش", code: R`import { useState } from 'react'
const check = { name: 'كشف', price: 300 }
function Offer({ service }) {
  const [price] = useState(() => service.price * 0.9)
  return <h3>{service.name}: {price} جنيه</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Offer service={check} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const check = { name: 'كشف', price: 300 }
const Offer = ({ service }) => {
  const shown = { ...service }
  shown.price = shown.price - shown.price / 10
  return <h3>{shown.name}: {shown.price} جنيه</h3>
}
const App = () => {
  const [clicks, setClicks] = useState(0)
  return <main><Offer service={check} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}
export default App`] },
              sol: R`~~~react 150 App.jsx
import { useState } from 'react'

const check = { name: 'كشف', price: 300 }

function Offer({ service }) {
  const price = service.price * 0.9
  return <h3>{service.name}: {price} جنيه</h3>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <Offer service={check} />
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}
~~~

- [[price]] متغير جديد كل رسمة، محسوب من الأصل. والأصل فضل 300.
- قبل التصليح: 270، وبعدها 243، وبعدها 218.70000000000002 (كسور JavaScript).
- **الغلطة اللي شكلها ذكي:** [[if (!service.isDone)]]. الشاشة بتتظبط، بس أي مكان تاني بيعرض نفس الخدمة سعره اتغير من تحته.` },
            { lvl: "تطبيق", t: R`**الحساب بيتراكم:** الإجمالي المفروض 750، وبيزيد مع كل رسمة. صلّح [[Bill]] وسيب الـ loop زي ما هي. (من «التعديل المسموح» في قسم ٢)`,
              done: R`الإجمالي 750 قبل الضغط وبعده.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'

const lines = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

let total = 0

function Bill({ lines }) {
  for (const line of lines) {
    total += line.price
  }
  return <h3>الإجمالي: {total}</h3>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <Bill lines={lines} />
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}`,
                checks: [
                  { say: R`[[750]]، وبعد ضغطتين لسه [[750]]`, run: R`const ok = () => /(^|\D)750(\D|$)/.test(text('h3')); if (!ok()) return false; await click('main button'); await click('main button'); return ok()` },
                  { say: R`فاتورتين بيتحسبوا مع بعض، وكل واحدة بحسابها هي: دي [[120]]`, run: R`const mine = [{ id: 'a', name: 'أ', price: 50 }, { id: 'b', name: 'ب', price: 70 }]; let busy = false; mine[Symbol.iterator] = function* () { for (let i = 0; i < this.length; i++) { yield this[i]; if (!busy) { busy = true; component('Bill')({ lines: [{ id: 'x', name: 'تانية', price: 1000 }] }); busy = false } } }; const b = await render('Bill', { lines: mine }); return /(^|\D)120(\D|$)/.test(b.textContent)` },
                  { say: R`ولو سطورها اتغيرت الإجمالي يتغير معاها: [[30]]، وفاضية [[0]]`, run: R`const b = await render('Bill', { lines: [{ id: 'a', name: 'أ', price: 50 }] }); await b.set({ lines: [{ id: 'a', name: 'أ', price: 30 }] }); if (!/(^|\D)30(\D|$)/.test(b.textContent)) return false; await b.set({ lines: [] }); return /(^|\D)0(\D|$)/.test(b.textContent)` }
                ],
                bad: [
                  { why: "الإجمالي اتحفظ في state من أول رسمة، فمبيتغيرش مع السطور", code: R`import { useState } from 'react'
const lines = [{ id: 'check', name: 'كشف', price: 300 }, { id: 'clean', name: 'تنضيف', price: 450 }]
function Bill({ lines }) {
  const [total] = useState(() => { let t = 0; for (const line of lines) t += line.price; return t })
  return <h3>الإجمالي: {total}</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Bill lines={lines} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` },
                  { why: "total لسه برّه وبيتصفّر أول الدالة: الشاشة سليمة، وفاتورتين مع بعض بيكتبوا على بعض", code: R`import { useState } from 'react'
const lines = [{ id: 'check', name: 'كشف', price: 300 }, { id: 'clean', name: 'تنضيف', price: 450 }]
let total = 0
function Bill({ lines }) {
  total = 0
  for (const line of lines) total += line.price
  return <h3>الإجمالي: {total}</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Bill lines={lines} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` },
                  { why: "الحساب اتنقل لمستوى الملف: بيحسب السطور الأصلية بس", code: R`import { useState } from 'react'
const lines = [{ id: 'check', name: 'كشف', price: 300 }, { id: 'clean', name: 'تنضيف', price: 450 }]
let total = 0
for (const line of lines) total += line.price
function Bill() { return <h3>الإجمالي: {total}</h3> }
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Bill lines={lines} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const lines = [{ id: 'check', name: 'كشف', price: 300 }, { id: 'clean', name: 'تنضيف', price: 450 }]
const Bill = ({ lines }) => <h3>الإجمالي: {lines.reduce((sum, line) => sum + line.price, 0)}</h3>
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Bill lines={lines} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}`] },
              sol: R`~~~react 170 App.jsx
import { useState } from 'react'

const lines = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Bill({ lines }) {
  let total = 0
  for (const line of lines) {
    total += line.price
  }
  return <h3>الإجمالي: {total}</h3>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <Bill lines={lines} />
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}
~~~

- سطر واحد اتنقل لجوه. [[+=]] زي ما هي، بس على متغير مولود في الرسمة دي.
- **حل شكله سليم ومش سليم:** تسيب [[total]] برّه وتكتب [[total = 0]] أول الدالة. الشاشة بتطلع صح، بس كل الفواتير بتكتب في نفس المتغير، والـ lint بيقول [[Cannot reassign variables declared outside]].` },
            { lvl: "تطبيق", t: R`**كود ثابت لكل تذكرة:** كود الإلغاء بيتغير للكل مع كل حجز جديد. خلّي كل تذكرة تاخد كودها مرة واحدة. (من قسم ٤)`,
              done: R`٣ حجوزات جديدة، وكود سلمى زي ما بدأ، ولكل واحد كود مختلف.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

function Ticket({ name }) {
  const code = Math.floor(Math.random() * 9000) + 1000
  return <li>{name}، كود الإلغاء <b>{code}</b></li>
}

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])
  return (
    <main>
      <button onClick={() => setNames([...names, 'زائر ' + (names.length + 1)])}>حجز جديد</button>
      <ul>
        {names.map(name => <Ticket key={name} name={name} />)}
      </ul>
    </main>
  )
}`,
                checks: [
                  { say: R`كود سلمى وكود كريم ثابتين بعد ٣ حجوزات`, run: R`const c = () => $$('li b').map(b => b.textContent), a = c(); for (let i = 0; i < 3; i++) await click('main button'); const z = c(); return a.length === 2 && z.length === 5 && a[0] === z[0] && a[1] === z[1]` },
                  { say: R`تذكرتين بنفس الاسم، وكل واحدة بكودها`, run: R`if (!component('Ticket')) return $$('li b').length === 2; const real = Math.random; let k = 0; Math.random = () => (k = (k + 0.137) % 1); try { const a = await render('Ticket', { name: 'منى' }), b = await render('Ticket', { name: 'منى' }), code = x => (x.textContent.match(/\d{4}/) || [])[0]; return !code(a) && !code(b) || code(a) !== code(b) } finally { Math.random = real }` },
                  { say: R`وكل حجز جديد كوده ٤ أرقام ومختلف`, run: R`const real = Math.random; let k = 0; Math.random = () => (k = (k + 0.137) % 1); try { for (let i = 0; i < 3; i++) await click('main button') } finally { Math.random = real } const z = $$('li b').map(b => b.textContent.trim()).slice(2); return z.length === 3 && z.every(c => /^\d{4}$/.test(c)) && new Set(z).size === 3` },
                  { say: R`الحجز الجديد بيحسب كود لنفسه بس، مش للقدام كمان`, run: R`const real = Math.random; let n = 0; Math.random = () => { n++; return real() }; const calls = []; try { for (let i = 0; i < 4; i++) { n = 0; await click('main button'); calls.push(n) } } finally { Math.random = real } return $$('li').length === 6 && calls[0] === calls[3]` }
                ],
                bad: [
                  { why: "الكود متغير برّه الـ component: كله واخد نفس الكود", code: R`import { useState } from 'react'
const code = Math.floor(Math.random() * 9000) + 1000
function Ticket({ name }) { return <li>{name}، كود الإلغاء <b>{code}</b></li> }
export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])
  return <main><button onClick={() => setNames([...names, 'زائر ' + (names.length + 1)])}>حجز جديد</button><ul>{names.map(name => <Ticket key={name} name={name} />)}</ul></main>
}` },
                  { why: "useState من غير () =>: ثابت على الشاشة، وبيتحسب للكل كل رسمة ويترمي", code: R`import { useState } from 'react'
function Ticket({ name }) {
  const [code] = useState(Math.floor(Math.random() * 9000) + 1000)
  return <li>{name}، كود الإلغاء <b>{code}</b></li>
}
export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])
  return <main><button onClick={() => setNames([...names, 'زائر ' + (names.length + 1)])}>حجز جديد</button><ul>{names.map(name => <Ticket key={name} name={name} />)}</ul></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const makeCode = () => Math.floor(Math.random() * 9000) + 1000
const make = name => ({ name, code: makeCode() })
export default function App() {
  const [tickets, setTickets] = useState(() => [make('سلمى'), make('كريم')])
  function handleAdd() { setTickets([...tickets, make('زائر ' + (tickets.length + 1))]) }
  return <main><button onClick={handleAdd}>حجز جديد</button><ul>{tickets.map(t => <li key={t.name}>{t.name}، كود الإلغاء <b>{t.code}</b></li>)}</ul></main>
}`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'

function Ticket({ name }) {
  const [code] = useState(() => Math.floor(Math.random() * 9000) + 1000)
  return <li>{name}، كود الإلغاء <b>{code}</b></li>
}

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])
  return (
    <main>
      <button onClick={() => setNames([...names, 'زائر ' + (names.length + 1)])}>حجز جديد</button>
      <ul>
        {names.map(name => <Ticket key={name} name={name} />)}
      </ul>
    </main>
  )
}
~~~

- كل نسخة من [[Ticket]] ليها ذاكرتها، فكل واحدة حسبت كودها أول ما ظهرت.
- **الغلطة اللي مبتبانش:** [[useState(Math.floor(…))]] من غير [[() =>]]. الشاشة ثابتة، والحساب بيتعاد كل رسمة ويترمي، والـ lint بيقول [[Cannot call impure function during render]].
- حل تاني أحسن لو الكود هيتبعت للسيرفر: اعمله في دالة الضغطة واحفظه مع الحجز.` },
            { lvl: "تطبيق", t: R`**الصالة بالليل:** من 6 لحد قبل 18 الخلفية فاتحة ([[day]])، وغير كده غامقة ([[night]]). الكود بيمسك العنصر ويغيّره وقت الرسم، فبيقع من أول رسمة. اقرا الرسالة، وخلّي [[Hall]] يحسب الـ class بدل ما يعدّل الصفحة. (من قسم ٢)`,
              done: R`الساعة 20 غامقة، ومع الضغط لحد 6 بتفتح.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'
import './App.css'

function Hall({ hour }) {
  const hall = document.getElementById('hall')
  if (hour >= 6 && hour < 18) {
    hall.className = 'day'
  } else {
    hall.className = 'night'
  }
  return <section id="hall"><h3>الساعة {hour}:00</h3></section>
}

export default function App() {
  const [hour, setHour] = useState(20)
  return (
    <main>
      <Hall hour={hour} />
      <button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button>
    </main>
  )
}
//// App.css
section { padding: 10px; border-radius: 10px; }
.day { background: #fff3c4; color: #222; }
.night { background: #1d2b3a; color: #fff; }`,
                checks: [
                  { say: R`الساعة 20 غامقة، وبعد ١٠ ضغطات (الساعة 6) فاتحة`, run: R`if (!$('.night') || $('.day')) return false; for (let i = 0; i < 10; i++) await click('main button'); return !!$('.day') && !$('.night') && text('h3').includes('6')` },
                  { say: R`الحدود مظبوطة: 5 و 18 و 0 غامقين، و 6 و 17 فاتحين`, run: R`const h = await render('Hall', { hour: 5 }), out = []; for (const x of [5, 6, 17, 18, 0]) { await h.set({ hour: x }); out.push(h.querySelector('.day') ? 'd' : h.querySelector('.night') ? 'n' : '?') } return out.join('') === 'nddnn'` },
                  { say: R`صالتين على نفس الصفحة، وكل واحدة بلونها`, run: R`const a = await render('Hall', { hour: 10 }); const b = await render('Hall', { hour: 23 }); return !!a.querySelector('.day') && !!b.querySelector('.night') && !!$('main .night')` }
                ],
                bad: [
                  { why: "?. بتسكّت الوقوع: اللون بيتأخر رسمة، وبيمسك أول عنصر في الصفحة", code: R`import { useState } from 'react'
import './App.css'
function Hall({ hour }) {
  const hall = document.getElementById('hall')
  if (hall) hall.className = hour >= 6 && hour < 18 ? 'day' : 'night'
  return <section id="hall"><h3>الساعة {hour}:00</h3></section>
}
export default function App() {
  const [hour, setHour] = useState(20)
  return <main><Hall hour={hour} /><button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button></main>
}
//// App.css
.day { background: #fff3c4; }
.night { background: #1d2b3a; color: #fff; }` },
                  { why: "الـ class اتحسب مرة في state، فمبيتغيرش مع الساعة", code: R`import { useState } from 'react'
import './App.css'
function Hall({ hour }) {
  const [look] = useState(() => (hour >= 6 && hour < 18 ? 'day' : 'night'))
  return <section className={look}><h3>الساعة {hour}:00</h3></section>
}
export default function App() {
  const [hour, setHour] = useState(20)
  return <main><Hall hour={hour} /><button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button></main>
}
//// App.css
.day { background: #fff3c4; }
.night { background: #1d2b3a; color: #fff; }` },
                  { why: "العصر اتنسى: 17 بقت غامقة", code: R`import { useState } from 'react'
import './App.css'
function Hall({ hour }) {
  return <section className={hour >= 6 && hour < 17 ? 'day' : 'night'}><h3>الساعة {hour}:00</h3></section>
}
export default function App() {
  const [hour, setHour] = useState(20)
  return <main><Hall hour={hour} /><button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button></main>
}
//// App.css
.day { background: #fff3c4; }
.night { background: #1d2b3a; color: #fff; }` }
                ],
                also: [R`import { useState } from 'react'
import './App.css'
const Hall = ({ hour }) => {
  let look = 'night'
  if (hour >= 6 && hour < 18) look = 'day'
  return <section><h3 className={look}>الساعة {hour}:00</h3></section>
}
export default function App() {
  const [hour, setHour] = useState(20)
  return <main><Hall hour={hour} /><button onClick={() => setHour(h => (h === 23 ? 0 : h + 1))}>بعد ساعة</button></main>
}
//// App.css
.day { background: #fff3c4; }
.night { background: #1d2b3a; color: #fff; }`] },
              sol: R`~~~react 170 App.jsx
import { useState } from 'react'
import './App.css'

function Hall({ hour }) {
  const look = hour >= 6 && hour < 18 ? 'day' : 'night'
  return <section className={look}><h3>الساعة {hour}:00</h3></section>
}

export default function App() {
  const [hour, setHour] = useState(20)
  return (
    <main>
      <Hall hour={hour} />
      <button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button>
    </main>
  )
}
//// App.css
section { padding: 10px; border-radius: 10px; }
.day { background: #fff3c4; color: #222; }
.night { background: #1d2b3a; color: #fff; }
~~~

- الرسالة كانت [[Cannot set properties of null (setting 'className')]]: وقت أول رسمة العنصر لسه مش في الصفحة. الدالة بتوصفه، مبتلاقيهوش.
- **الغلطة الأشهر:** [[if (hall)]] أو [[hall?.]]. الوقوع بيسكت، واللون بيتظبط بعد رسمة متأخر.
- والـ [[id]] اتشال: محدش محتاج يدوّر على العنصر.` },
            { lvl: "تحدي", t: R`**فتّش الشاشة:** ٤ حاجات في الكود ده بتكسر النقاء. اكتب كل واحدة بسطرها، والمستخدم هيشوف إيه، وهل الـ lint هيمسكها. متصلّحش دلوقتي: الشاشة دي مشروع في آخر الوحدة. (من الدرس كله)

~~~jsx App.jsx
import { useState } from 'react'

const opened = Date.now()
const bookings = [
  { id: 31, name: 'هبة', arrivedAt: opened - 180000 },
  { id: 32, name: 'سلمى', arrivedAt: opened - 600000 },
  { id: 33, name: 'كريم', arrivedAt: opened - 60000 },
]

let turn = 0

function Row({ booking }) {
  turn = turn + 1
  const waited = Math.round((Date.now() - booking.arrivedAt) / 1000)
  return <li><b>{turn}</b> {booking.name}، مستني من {waited} ثانية</li>
}

export default function App() {
  const [isBig, setIsBig] = useState(false)
  bookings.sort((a, b) => a.arrivedAt - b.arrivedAt)
  document.title = bookings.length + ' في الانتظار'
  return (
    <main style={{ fontSize: isBig ? 26 : 16 }}>
      <button onClick={() => setIsBig(!isBig)}>{isBig ? 'صغّر' : 'كبّر'} الخط</button>
      <ol>{bookings.map(b => <Row key={b.id} booking={b} />)}</ol>
    </main>
  )
}
~~~`,
              done: R`٤ سطور، ولكل واحد عرَض تقدر تشوفه لما تدوس «كبّر الخط».`,
              sol: R`~~~text اللي بيكسر النقاء
turn = turn + 1            الأدوار 1 2 3، وبعد «كبّر الخط» 4 5 6            lint: globals
Date.now() في Row          الثواني بتنط مع أي ضغطة، وواقفة من غيرها         lint: purity
bookings.sort(…)           بيرتّب الأصل: أي شاشة تانية بتقراه ترتيبها ضاع    lint: ساكت
document.title = …         بيغيّر المتصفح وقت الرسم                          lint: immutability
~~~

- [[const opened = Date.now()]] مش منهم: على مستوى الملف، فبيتقري مرة لما الملف يتحمّل.
- الترتيب أخبث واحدة: الشاشة دي شكلها صح دايمًا، والـ lint ساكت، والضرر عند حد تاني.
- في [[react-lab]] الأدوار بتبدأ 2 و 4 و 6 من أول فتح: StrictMode قالك على الأولى قبل أي ضغطة.` }
          ],
          sol: R`في [[react-lab]] الأرقام بتبدأ 2 و 4 و 6: [[Ticket]] اتنادت مرتين لكل واحد، وكل نداء زوّد. من غير [[<StrictMode>]] بترجع 1 و 2 و 3، والغلطة لسه موجودة: أول ضغطة بتخلّيهم 4 و 5 و 6.`,
          ref: [{ t: "React: Keeping Components Pure", url: "https://react.dev/learn/keeping-components-pure" }, { t: "React: StrictMode", url: "https://react.dev/reference/react/StrictMode" }, { t: "React: Components and Hooks must be pure", url: "https://react.dev/reference/rules/components-and-hooks-must-be-pure" }, { t: "React: React calls Components and Hooks", url: "https://react.dev/reference/rules/react-calls-components-and-hooks" }, { t: "ESLint: purity", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/purity" }, { t: "ESLint: globals", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/globals" }]
        },
        {
          cmd: "إمتى بيعيد الرسم",
          title: "الكومبوننت بيعمل render إمتى بالظبط؟",
          learn: R`تعدّ مين هيترسم قبل ما تدوس، وتعرف الخطوات من الضغطة لحد الشاشة، وتفرّق بين «اترسم» و«الصفحة اتغيرت»، وتقلّل الرسم الزيادة من غير مكتبات.`,
          out: R`شجرة من ٤ مستويات تقدر تقول على كل زرار فيها هيرسم كام component، والـ Console يأكد كلامك.`,
          pre: [{ to: "react/pure components", why: R`ليه الرسم الزيادة آمن` }, { to: "react/children", why: R`الأب بيكتب اللي هيظهر جوه الابن` }],
          desc: R`الـ component بيترسم لما الـ state بتاعته تتغير، أو لما أبوه يترسم. دي القاعدة كلها تقريبًا. هنا هتعدّ الرسمات بنفسك، وهتشوف إن رسمة زيادة مش معناها إن الصفحة اتغيرت، فأغلبها مش مشكلة.`,
          example: R`import { useState } from 'react'

function Row({ name }) {
  console.log('Row', name)
  return <li>{name}</li>
}

function Bell() {
  const [rings, setRings] = useState(0)
  console.log('Bell')
  return <button onClick={() => setRings(rings + 1)}>الجرس: {rings}</button>
}

export default function App() {
  const [day, setDay] = useState(1)
  console.log('App')
  return <main><button onClick={() => setDay(day + 1)}>اليوم: {day}</button><Bell /><Row name="سلمى" /></main>
}`,
          try: R`في صندوق المشكلة، انقل [[<Queue />]] من [[App]] لجوه [[Desk]] مكان [[{children}]]، ودوس «الشباك». كام سطر طلع دلوقتي؟`,
          flag: "script",
          deep: {
            why: R`أغلب محاولات «تسريع React» بتبدأ قبل ما حد يعدّ. لما تعرف مين بيترسم وليه، بتلاقي الحل غالبًا نقل سطر من مكان لمكان، مش أداة جديدة.`,
            how: R`دالة الـ set بتعلّم الـ component إنه محتاج رسمة. React بتناديه، وتقارن الـ elements اللي رجّعها باللي فاتت. لو لقت **نفس** الـ object بالظبط بتتخطاه، وده اللي بيحصل مع [[children]]. لو object جديد بتنزل فيه، حتى لو الـ props بنفس القيم.`,
            when: R`قبل أي كلام عن الأداء، ولما [[console.log]] يطلع أكتر من اللي متوقعه، ولما تقرر الـ state تعيش فين.`,
            mistakes: R`«اترسم لأن الـ props اتغيرت» (قسم ١). و«اترسم يبقى الصفحة اتبنت من جديد» (قسم ٣). وتحط نص البحث في [[App]] فالتطبيق كله يترسم مع كل حرف (قسم ٤). وتعدّ السطور في [[react-lab]] وتنسى إن StrictMode بيكررها.`
          },
          teach: R`## المشكلة: ضغطة واحدة، و ٦ components اشتغلوا

شاشة استقبال من ٤ مستويات. كل component بيكتب اسمه لما يتنادى، وفيه ٣ زراير، كل واحد في مستوى:

~~~text الشجرة
App            زرار «اليوم»
└── Desk       زرار «الشباك»
    ├── Bell   زرار «الجرس»
    └── Queue  (App كتبها، و Desk عرضها في children)
        ├── Row
        └── Row
~~~

**توقّع واكتب:** كل زرار هيطلّع كام سطر؟

~~~react 260 دوس زرار زرار App.jsx
import { useState } from 'react'

function Row({ name }) {
  console.log('Row', name)
  return <li>{name}</li>
}

function Queue() {
  console.log('Queue')
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function Bell() {
  const [rings, setRings] = useState(0)
  console.log('Bell')
  return <button onClick={() => setRings(rings + 1)}>الجرس: {rings}</button>
}

function Desk({ children }) {
  const [isOpen, setIsOpen] = useState(true)
  console.log('Desk')
  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>الشباك: {isOpen ? 'مفتوح' : 'مقفول'}</button> <Bell />
      {children}
    </section>
  )
}

export default function App() {
  const [day, setDay] = useState(1)
  console.log('App')
  return (
    <main>
      <button onClick={() => setDay(day + 1)}>اليوم: {day}</button>
      <Desk><Queue /></Desk>
    </main>
  )
}
~~~

| الزرار | مين اترسم | العدد |
|---|---|---|
| اليوم، في [[App]] | [[App]] و [[Desk]] و [[Bell]] و [[Queue]] و [[Row]] و [[Row]] | 6 |
| الشباك، في [[Desk]] | [[Desk]] و [[Bell]] | 2 |
| الجرس، في [[Bell]] | [[Bell]] | 1 |

---

## ١. صاحب الـ state، وكل اللي تحته

React بتبدأ من الـ component اللي الـ state بتاعته اتغيرت، وتناديه. لو رجّع components تانية بتناديهم، وتنزل كده لحد آخر الشجرة. اللي فوقه واللي جنبه محدش بيلمسهم.

لاحظ [[<Row name="سلمى" />]]: الـ props بتاعته متغيرتش، واترسم. **تغيير الـ props مش سبب للرسم.** السبب إن أبوه اترسم، والـ props بتتغير نتيجة لده.

### ليه Queue فلتت من «الشباك»؟

لأن [[<Queue />]] مكتوبة في [[App]]، مش في [[Desk]]. لما [[Desk]] اترسم، الـ [[children]] اللي معاه لسه **نفس الـ object** اللي [[App]] عمله، و React لما تلاقي نفس الـ element بالظبط بتتخطاه. ومع زرار «اليوم» [[App]] نفسه عمل [[<Queue />]] جديدة، فاترسمت.

---

## ٢. من الضغطة للشاشة: ٣ خطوات

| الخطوة | أول مرة | بعد كده |
|---|---|---|
| **طلب** (trigger) | [[root.render(<App />)]] في [[main.tsx]] | دالة set اتنادت |
| **رسم** (render) | React بتنادي [[App]] واللي تحته | بتنادي صاحب الـ state واللي تحته |
| **تسليم** (commit) | بتحط كل العناصر في الصفحة | بتغيّر الفرق بس |

زي مطعم: الزبون بيطلب، والمطبخ بيجهّز، والجرسون بيحط الطبق على الترابيزة. المطبخ ممكن يجهّز طبق زي اللي قدامك بالظبط، وساعتها الجرسون مش هيتحرك.

وبعد التسليم المتصفح يرسم البكسلات. الوثائق بتسمي دي **painting**، عشان متتلخبطش مع render بتاعة React.

---

## ٣. اترسم مش معناها الصفحة اتلمست

[[MutationObserver]] من المتصفح بيبلّغك بأي عنصر أو نص اتغير في الصفحة. حطيناه على [[#root]]. اكتب اسمك في الخانة، ودوس «رسمة» مرتين، وبعدها «دقيقة»:

~~~react 200 main.jsx
import { createRoot } from 'react-dom/client'
import App from './App'

const root = document.getElementById('root')
const names = { childList: 'عناصر اتضافت', characterData: 'نص اتغير' }

new MutationObserver(changes => {
  for (const change of changes) console.log('الصفحة:', names[change.type])
}).observe(root, { subtree: true, childList: true, characterData: true })

createRoot(root).render(<App />)
//// App.jsx
import { useState } from 'react'

export default function App() {
  const [minute, setMinute] = useState(0)
  const [, redraw] = useState(0)
  console.log('App اتنادت')
  return (
    <main>
      <h3>الدقيقة {minute}</h3>
      <input placeholder="اسمك" />
      <p>
        <button onClick={() => redraw(Math.random())}>رسمة</button>{' '}
        <button onClick={() => setMinute(minute + 1)}>دقيقة</button>
      </p>
    </main>
  )
}
~~~

~~~text الـ Console
App اتنادت
الصفحة: عناصر اتضافت
App اتنادت
App اتنادت
App اتنادت
الصفحة: نص اتغير
~~~

«رسمة» نادت الدالة مرتين، والصفحة متغير فيها ولا حرف: الناتج زي اللي فات، فمفيش حاجة تتسلّم. و«دقيقة» غيّرت نص واحد. واسمك فاضل في الخانة، لأنها في نفس مكانها في الـ JSX، فـ React سابت العنصر بكلامه.

(لو راقبت الـ attributes كمان هتلاقي React 19.3.1 بتمسح [[name]] بتاعة الـ [[<input>]] وترجّعها مع كل رسمة. العنصر والكلام والـ focus زي ما هم.)

---

## ٤. رسم زيادة: تتصرف إمتى؟

في الأغلب متعملش حاجة. نداء دالة رخيص، والصفحة مبتتلمسش من غير فرق. الوثائق بتقولها كده: متحسّنش قبل ما تقابل مشكلة. ولما component تقيل (تقرير، أو قايمة بألف صف) يترسم مع كل حرف وتحس بالتأخير، جرّب بالترتيب:

1. **نزّل الـ state** لأقرب component محتاجها. نص الخانة يعيش مع الخانة، مش في [[App]].
2. **ابعت التقيل [[children]]،** زي [[Queue]] فوق.
3. **[[memo]]:** بتقول لـ React «اتخطاه لو الـ props زي ما هي». درس «React.memo» جاي. و «React Compiler» بيعمل ده لوحده، بعد ما يتسطّب.

وفيه سبب تالت للرسم هتقابله في درس «useContext»: الـ component بيقرا قيمة مشتركة، والقيمة اتغيرت.

---

## الخلاصة

| السؤال | الجواب |
|---|---|
| مين هيترسم؟ | صاحب الـ state، وكل اللي مكتوب جواه |
| والـ [[children]] اللي جاية من فوق؟ | لأ، طول ما اللي كتبها متترسمش |
| الـ props متغيرتش، يتخطى؟ | لأ، إلا مع [[memo]] |
| الصفحة بتتغير مع كل رسمة؟ | لأ، الفرق بس |
| الخطوات | طلب، ورسم، وتسليم، وبعدهم المتصفح يدهن |`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`ابن من غير state.`,
            R`سطر لكل رسمة لصف.`,
            R`الناتج الاسم بس.`,
            R`قفلة [[Row]].`,
            R`ابن عنده state خاصة بيه.`,
            R`عدد الرنّات، ومحدش برّه [[Bell]] شايفه.`,
            R`سطر لكل رسمة للجرس.`,
            R`الضغطة دي بترسم [[Bell]] لوحده.`,
            R`قفلة [[Bell]].`,
            R`الأب.`,
            R`state الأب: تغييرها بيرسم التلاتة.`,
            R`سطر لكل رسمة للأب.`,
            R`[[Bell]] و [[Row]] مكتوبين هنا، فبيترسموا مع [[App]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** كل زرار من التلاتة هيطلّع كام سطر، وبأنهي أسامي؟ اكتبهم الأول، وبعدين افتح الحل وجرّب. (من «المشكلة» وقسم ١)

~~~jsx
function Price({ value }) { console.log('Price'); return <b>{value}</b> }
function Card({ name }) {
  const [count, setCount] = useState(0)
  console.log('Card', name)
  return <p><button onClick={() => setCount(count + 1)}>{name}</button> <Price value={300} /></p>
}
function Frame({ children }) {
  const [isBig, setIsBig] = useState(false)
  console.log('Frame')
  return <div><button onClick={() => setIsBig(!isBig)}>الإطار</button>{children}<Price value={0} /></div>
}
export default function App() {
  const [tab, setTab] = useState(1)
  console.log('App')
  return <main><button onClick={() => setTab(tab + 1)}>تاب {tab}</button><Frame><Card name="كشف" /><Card name="تنضيف" /></Frame></main>
}
~~~`,
              done: R`٣ أعداد، وكل اسم في القايمة ليه سبب.`,
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

function Price({ value }) {
  console.log('Price')
  return <b>{value}</b>
}

function Card({ name }) {
  const [count, setCount] = useState(0)
  console.log('Card', name)
  return <p><button onClick={() => setCount(count + 1)}>{name}</button> <Price value={300} /></p>
}

function Frame({ children }) {
  const [isBig, setIsBig] = useState(false)
  console.log('Frame')
  return <div><button onClick={() => setIsBig(!isBig)}>الإطار</button>{children}<Price value={0} /></div>
}

export default function App() {
  const [tab, setTab] = useState(1)
  console.log('App')
  return (
    <main>
      <button onClick={() => setTab(tab + 1)}>تاب {tab}</button>
      <Frame><Card name="كشف" /><Card name="تنضيف" /></Frame>
    </main>
  )
}
~~~

~~~text الـ Console
تاب       7    App، Frame، Card كشف، Price، Card تنضيف، Price، Price
الإطار    2    Frame، Price
كشف       2    Card كشف، Price
~~~

- «الإطار» رسم [[<Price value={0} />]] لأنها مكتوبة جواه، وساب الكارتين لأن [[App]] هو اللي كتبهم.
- **الغلطة الشائعة:** تعدّ كل اللي **باين** جوه الإطار. المهم مين كتبه، مش هو ظاهر فين.` },
            { lvl: "تطبيق", t: R`**نزّل الـ state:** كل حرف في الملحوظة بيرسم التقرير كله. خلّي الكتابة ترسم الخانة وعدّاد الحروف بس. (من قسم ٤)`,
              done: R`كتبت ٤ حروف، والعدّاد بيقول 4، و«التقرير اترسم» لسه سطر واحد.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useState } from 'react'

function Report() {
  console.log('التقرير اترسم')
  return (
    <ol id="report">
      <li>كشف: 14 حجز</li>
      <li>تنضيف: 6 حجوزات</li>
    </ol>
  )
}

export default function App() {
  const [note, setNote] = useState('')
  return (
    <main>
      <input placeholder="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p id="count">عدد الحروف: {note.length}</p>
      <Report />
    </main>
  )
}`,
                checks: [
                  { say: R`كتبت «أشعة»: العدّاد بيقول [[4]]، ومسحت حرف فبقى [[3]]`, run: R`if (!$('input') || !$('#count')) return false; await type('input', 'أشعة'); if (!/عدد الحروف:? ?4(\D|$)/.test(text('#count'))) return false; await type('input', 'أشع'); return /عدد الحروف:? ?3(\D|$)/.test(text('#count'))` },
                  { say: R`شاشة تانية زيها بتبدأ فاضية والعدّاد [[0]]`, run: R`await type('input', 'أشعة'); const b = await render('App'); return !!b.querySelector('input') && b.querySelector('input').value === '' && /(^|\D)0(\D|$)/.test(b.querySelector('#count').textContent)` },
                  { say: R`والتقرير ظاهر، ومترسمش ولا مرة زيادة`, run: R`if (!$('#report') || !$('input')) return false; const before = renders('Report'); await type('input', 'أشعة'); return before === 1 && renders('Report') === 1 && !!$('#report')` },
                  { say: R`الملحوظة والتقرير الاتنين جوه [[App]]`, run: R`return $$('main input, input').length === 1 && $$('#report').length === 1 && $$('#report li').length === 2` }
                ],
                bad: [
                  { why: "الخانة اتنقلت لـ component، والـ state فضلت في App", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> }
function NoteBox({ note, onNote }) {
  return <><input value={note} onChange={e => onNote(e.target.value)} /><p id="count">عدد الحروف: {note.length}</p></>
}
export default function App() {
  const [note, setNote] = useState('')
  return <main><NoteBox note={note} onNote={setNote} /><Report /></main>
}` },
                  { why: "التقرير اتنقل مع الخانة لنفس الـ component", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> }
function NoteBox() {
  const [note, setNote] = useState('')
  return <><input value={note} onChange={e => setNote(e.target.value)} /><p id="count">عدد الحروف: {note.length}</p><Report /></>
}
export default function App() { return <main><NoteBox /></main> }` },
                  { why: "الـ state اتشالت: مفيش رسم، والعدّاد واقف", code: R`function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> }
export default function App() {
  let note = ''
  return <main><input onChange={e => { note = e.target.value }} /><p id="count">عدد الحروف: {note.length}</p><Report /></main>
}` }
                ],
                also: [R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> }
function Notes({ children }) {
  const [note, setNote] = useState('')
  return <main><input value={note} onChange={e => setNote(e.target.value)} /><p id="count">عدد الحروف: {note.length}</p>{children}</main>
}
export default function App() { return <Notes><Report /></Notes> }`, R`import { memo, useState } from 'react'
const Report = memo(function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> })
export default function App() {
  const [note, setNote] = useState('')
  return <main><input value={note} onChange={e => setNote(e.target.value)} /><p id="count">عدد الحروف: {note.length}</p><Report /></main>
}`] },
              sol: R`~~~react 260 App.jsx
import { useState } from 'react'

function Report() {
  console.log('التقرير اترسم')
  return (
    <ol id="report">
      <li>كشف: 14 حجز</li>
      <li>تنضيف: 6 حجوزات</li>
    </ol>
  )
}

function NoteBox() {
  const [note, setNote] = useState('')
  return (
    <>
      <input placeholder="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p id="count">عدد الحروف: {note.length}</p>
    </>
  )
}

export default function App() {
  return (
    <main>
      <NoteBox />
      <Report />
    </main>
  )
}
~~~

- [[App]] مبقاش عنده state، فمبيترسمش تاني، والتقرير جنبه مرتاح.
- **نص الحل:** تعمل [[NoteBox]] وتسيب [[useState]] في [[App]]. الكود اتقسّم، والرسم زي ما هو: اللي بيفرق مكان الـ **state**، مش مكان الـ JSX.
- لو [[App]] محتاج نص الملحوظة فعلًا، الـ state لازم تفضل فوق، وساعتها الحل [[children]] أو [[memo]].` },
            { lvl: "تطبيق", t: R`**الإطار ميرسمش اللي جواه:** كل فتح وقفل بيرسم التقرير، و [[Panel]] مينفعش لأي حاجة غيره. خلّي [[Panel]] ياخد اللي جواه من برّه. (من «ليه Queue فلتت» في قسم ١)`,
              done: R`٤ ضغطات، و«التقرير اترسم» لسه سطر واحد، و [[Panel]] شغال مع أي محتوى.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

function Report() {
  console.log('التقرير اترسم')
  return <p id="report">14 حجز النهارده</p>
}

function Panel({ title }) {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button>
      <div hidden={!isOpen}>
        <Report />
      </div>
    </section>
  )
}

export default function App() {
  return <Panel title="تقرير اليوم" />
}`,
                checks: [
                  { say: R`الزرار لسه بيخبّي التقرير ويرجّعه`, run: R`const seen = () => !!$('#report') && $('#report').getClientRects().length > 0; if (!seen()) return false; await click('button'); if (seen()) return false; await click('button'); return seen()` },
                  { say: R`٤ ضغطات، والتقرير مترسمش زيادة`, run: R`const before = renders('Report'); for (let i = 0; i < 4; i++) await click('button'); return before === 1 && renders('Report') === 1 && !!$('#report')` },
                  { say: R`[[Panel]] بيلف أي محتوى: فقرة جواه بتظهر وتختفي`, run: R`const p = await render('Panel', { title: 'تعليمات' }, el('p', { className: 'mine' }, 'تعالى قبلها بعشر دقايق')); const seen = () => !!p.querySelector('.mine') && p.querySelector('.mine').getClientRects().length > 0; if (!seen() || p.querySelector('#report') || !p.textContent.includes('تعليمات')) return false; await click(p.querySelector('button')); return !seen()` }
                ],
                bad: [
                  { why: "التقرير اتحط جنب الإطار مش جواه: مبيتخبّاش", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <p id="report">14 حجز النهارده</p> }
function Panel({ title }) {
  const [isOpen, setIsOpen] = useState(true)
  return <section><button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button></section>
}
export default function App() { return <><Panel title="تقرير اليوم" /><Report /></> }` },
                  { why: "isOpen && children: القفل بيشيل التقرير، والفتح بيرسمه من الأول", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <p id="report">14 حجز النهارده</p> }
function Panel({ title, children }) {
  const [isOpen, setIsOpen] = useState(true)
  return <section><button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button>{isOpen && <div>{children}</div>}</section>
}
export default function App() { return <Panel title="تقرير اليوم"><Report /></Panel> }` },
                  { why: "الـ component نفسه اتبعت كـ prop: Panel هو اللي بيعمل الـ element، فبيترسم معاه", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <p id="report">14 حجز النهارده</p> }
function Panel({ title, content: Content = Report }) {
  const [isOpen, setIsOpen] = useState(true)
  return <section><button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button><div hidden={!isOpen}><Content /></div></section>
}
export default function App() { return <Panel title="تقرير اليوم" content={Report} /> }` }
                ],
                also: [R`import { useState } from 'react'
const Report = () => { console.log('التقرير اترسم'); return <p id="report">14 حجز النهارده</p> }
const Panel = (props) => {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <section>
      <button onClick={() => setIsOpen(open => !open)}>{props.title}: {isOpen ? 'اقفل' : 'افتح'}</button>
      <div style={{ display: isOpen ? 'block' : 'none' }}>{props.children}</div>
    </section>
  )
}
export default function App() { return <main><Panel title="تقرير اليوم"><Report /></Panel></main> }`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'

function Report() {
  console.log('التقرير اترسم')
  return <p id="report">14 حجز النهارده</p>
}

function Panel({ title, children }) {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button>
      <div hidden={!isOpen}>{children}</div>
    </section>
  )
}

export default function App() {
  return <Panel title="تقرير اليوم"><Report /></Panel>
}
~~~

- [[<Report />]] اتنقلت لـ [[App]]، و [[App]] مبيترسمش مع الضغطة، فالـ element هو هو.
- كسبت حاجتين: [[Panel]] بقى ينفع لأي قسم، والرسم الزيادة راح.
- **[[{isOpen && children}]]** بتخبّي برضه، بس بتشيل التقرير وترجّعه: رسمة جديدة، وأي كلام كان مكتوب جواه يضيع.` },
            { lvl: "سريع", t: R`**اشرحها لزميل:** كتبلك «عندي [[<Logo />]] من غير أي props، وبيترسم مع كل حرف بكتبه في البحث. React فيها bug؟». رد عليه في ٣ سطور: ليه، وهل دي مشكلة، ولو عايز يوقفها. (من قسم ١ و ٤)`,
              done: R`الرد فيه السبب، ورأيك هل يستاهل، وحل من غير مكتبة.`,
              sol: R`~~~text رد نموذجي
مش bug. نص البحث state في App، وكل حرف بيرسم App، و Logo مكتوبة جواه فبتترسم معاه.
React مبتبصش على الـ props قبل ما ترسم، فـ «من غير props» مش بتفرق.
سيبها: Logo رسمها رخيص، والصفحة مبتتلمسش. لو كان مكانها حاجة تقيلة، انقل الـ state لـ SearchBox لوحده.
~~~

- الرد الضعيف: «حطها في [[memo]]». صح تقنيًا، ومقالش السبب، ولا إنها مش مستاهلة.` },
            { lvl: "تحدي", t: R`**قارن وقيس:** حط صندوق المشكلة في [[react-lab]]. عدّ سطور الـ Console أول ما الصفحة تفتح، وبعد ضغطة على «اليوم»، مرة بـ [[npm run dev]]، ومرة بـ [[npm run build]] وبعدها [[npm run preview]]. الفرق جاي منين؟ (من قسم ١، ودرس «pure components»)`,
              done: R`٤ أرقام في جدول، وجملة بتفسّرهم.`,
              sol: R`~~~text الناتج (Vite 8.4.6، و React 19.3.1)
                  أول ما تفتح    بعد «اليوم»
npm run dev       12             12
npm run preview   6              6
~~~

- الضعف كله من [[<StrictMode>]] اللي في [[main.tsx]]: بينادي كل component مرتين في كل رسمة، في التطوير بس.
- عشان كده لما تعدّ في التطوير اقسم على ٢، أو قيس على الـ build.
- **الغلطة:** تشيل StrictMode عشان الأرقام «تتظبط». هو اللي كشفلك تذاكر الدرس اللي فات.` }
          ],
          sol: R`«الشباك» بقى بيطلّع ٥ سطور: [[Desk]] و [[Bell]] و [[Queue]] والصفين. [[<Queue />]] بقت بتتعمل من جديد جوه [[Desk]] في كل رسمة، فمبقاش فيه element قديم React تتخطاه.`,
          ref: [{ t: "React: Render and Commit", url: "https://react.dev/learn/render-and-commit" }, { t: "React: memo", url: "https://react.dev/reference/react/memo" }, { t: "MDN: MutationObserver", url: "https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver" }]
        },
        {
          cmd: "batching",
          title: "batching: كذا set في رسمة واحدة، وقيمة بتقدم بعد await",
          learn: R`تعرف أي مجموعة set هتطلع في رسمة واحدة وأيها لأ، وتحسب ناتج طابور فيه قيم ودوال متلخبطة، وتصلّح عدّاد بيبوظ لما السيرفر يتأخر.`,
          out: R`زرار «ابعت تذكير» تدوسه ٥ مرات ورا بعض، والعدّادات تفضل مظبوطة.`,
          pre: [{ to: "react/setState", why: R`الـ updater والطابور` }, { to: "react/إمتى بيعيد الرسم", why: R`طلب، ورسم، وتسليم` }, { to: "js/async و await", why: R`الدالة بتقف وتكمّل بعدين` }],
          desc: R`React بتستنى لحد ما كودك يخلص، وبعدها ترسم مرة واحدة بكل اللي طلبته. ده اسمه batching (تجميع). بس لو في النص [[await]]، كودك بيكمّل بعد ما الشاشة اترسمت، ومعاه القيم القديمة. من هنا بتيجي عدّادات بتقول «‎-1».`,
          example: R`import { useState } from 'react'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

export default function App() {
  const [pending, setPending] = useState(0)
  const [sent, setSent] = useState(0)

  async function handleSend() {
    setPending(n => n + 1)
    await wait(800)
    setPending(n => n - 1)
    setSent(n => n + 1)
  }

  return <button onClick={handleSend}>ابعت (في السكة {pending}، وصل {sent})</button>
}`,
          try: R`في المثال، حط [[console.log('رسمة', pending, sent)]] قبل الـ [[return]]، ودوس مرة. كام رسمة بعد الدوسة؟ وليه السطرين اللي بعد [[await]] طلعوا في رسمة واحدة؟`,
          flag: "script",
          deep: {
            why: R`أول ما التطبيق يكلّم سيرفر، كل دالة بيبقى فيها [[await]]. الأخطاء هنا مبتظهرش وانت بتجرّب لوحدك على جهاز سريع، وبتظهر مع مستخدم بيدوس مرتين على نت بطيء.`,
            how: R`كل رسمة بتعمل دوال جديدة شايفة قيم الرسمة دي. الدالة اللي بدأت من رسمة قديمة بتفضل شايفة القديم حتى لو كمّلت بعد ثانية. أما الـ updater فـ React هي اللي بتديله القيمة وقت الحساب، فمبيقدمش.`,
            when: R`أي دالة فيها [[await]] أو [[setTimeout]] وبعده set محسوبة من القديم. وأي شاشة «بترمش» بحالة غلط قبل ما البيانات تظهر.`,
            mistakes: R`[[await setCount(1)]]: مبترجعش promise، والمتغير زي ما هو. و[[setSent([...sent, x])]] بعد [[await]]: بتمسح اللي اتضاف في السكة. و[[setIsLoading(false)]] قبل [[await]] تاني: الشاشة بتقول «خلصت» والبيانات لسه.`
          },
          teach: R`## المشكلة: «في السكة: ‎-1»

الاستقبال بيبعت تذكير، والسيرفر بياخد ٨٠٠ مللي ثانية. **دوس مرة واحدة** واستنى:

~~~react 130 دوس مرة واستنى App.jsx
import { useState } from 'react'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

export default function App() {
  const [pending, setPending] = useState(0)
  const [sent, setSent] = useState(0)

  async function handleSend() {
    setPending(pending + 1)
    await wait(800)
    setPending(pending - 1)
    setSent(sent + 1)
  }

  return (
    <main>
      <button onClick={handleSend}>ابعت تذكير</button>
      <p>في السكة: <b dir="ltr">{pending}</b>، وصل: <b>{sent}</b></p>
    </main>
  )
}
~~~

الرقم طلع 1، وبعدها نزل لـ ‎-1. ولو دوست مرتين بسرعة، «وصل» هتقف عند 1 مع إن اتنين اتبعتوا. [[pending - 1]] المفروض ترجّعه صفر، فإيه اللي حصل؟

---

## ١. الدالة شايفة رسمتها هي، مهما اتأخرت

[[handleSend]] اللي اشتغلت اتعملت في الرسمة اللي فيها [[pending]] بصفر. وهي واقفة عند [[await]]، React رسمت الشاشة بـ 1، وعملت [[handleSend]] **جديدة**. بس القديمة لما كمّلت لسه شايفة صفر، فطلبت [[0 - 1]].

زي صورة اتاخدت للشاشة ساعة الدوسة: الدالة بتشتغل من الصورة. الوثائق بتسميها **snapshot**.

### I've updated the state, but logging gives me the old value

نفس السبب ورا أشهر سؤال. دوس مرتين ورا بعض، واستنى ثانيتين:

~~~react 100 دوس مرتين App.jsx
import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    const next = count + 1
    setCount(next)
    console.log('count:', count, '، next:', next)
    setTimeout(() => console.log('بعد ثانيتين، count:', count), 2000)
  }

  return <button onClick={handleClick}>اتنادى: {count}</button>
}
~~~

~~~text الـ Console
count: 0 ، next: 1
count: 1 ، next: 2
بعد ثانيتين، count: 0
بعد ثانيتين، count: 1
~~~

الشاشة عليها 2، وكل دالة طبعت رقم رسمتها. فالاستنى مش هو الحل: محتاج القيمة الجديدة دلوقتي؟ خدها من متغير زي [[next]].

---

## ٢. كام رسمة؟

~~~react 130 عدّ سطور «رسمة» App.jsx
import { useState } from 'react'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

export default function App() {
  const [called, setCalled] = useState(0)
  const [last, setLast] = useState('محدش')
  console.log('رسمة:', called, last)

  function callNow() {
    setCalled(n => n + 1)
    setLast('سلمى')
  }

  function callLater() {
    setTimeout(callNow, 300)
  }

  async function callAndWait() {
    setLast('بننادي...')
    await wait(300)
    callNow()
  }

  return (
    <main>
      <p>اتنادى {called}، آخرهم {last}</p>
      <button onClick={callNow}>حالًا</button>{' '}
      <button onClick={callLater}>بعد شوية</button>{' '}
      <button onClick={callAndWait}>ناديه واستنى</button>
    </main>
  )
}
~~~

| الزرار | الرسمات | ليه |
|---|---|---|
| حالًا | 1 | الاتنين set قبل ما الدالة تخلص |
| بعد شوية | 1 | دالة [[setTimeout]] ليها رسمتها، والاتنين جواها سوا |
| ناديه واستنى | 2 | واحدة للي قبل [[await]]، وواحدة للي بعده |

زي الجرسون: مبيجريش على المطبخ مع كل صنف، بيستنى لما تخلّص طلبك. و [[await]] معناها «روح انت، وهكمّل الطلب بعدين».

وده بيحميك من شاشة نص نص: محدش هيشوف [[called]] الجديدة مع [[last]] القديمة. والتجميع مبيعدّيش من ضغطة لضغطة: كل دوسة بتترسم قبل اللي بعدها، فزرار اتقفل من أول دوسة مش هيبعت مرتين.

---

## ٣. الطابور: قيمة بتستبدل، ودالة بتكمّل

درس «setState» عمل ٣ دوال ورا بعض. لو القيم والدوال متلخبطين، امشي بالترتيب: **القيمة بترمي اللي قبلها، والدالة بتاخد اللي قبلها.** لو [[n]] بصفر:

| الطلبات بالترتيب | الحساب | الناتج |
|---|---|---|
| [[setN(n + 5)]] وبعدها [[setN(x => x + 1)]] | 5، وبعدها 5 + 1 | 6 |
| [[setN(x => x + 1)]] وبعدها [[setN(n + 5)]] | 1، وبعدها «خلّيها 5» | 5 |
| [[setN(n + 5)]] و [[setN(x => x + 1)]] و [[setN(42)]] | 5، و 6، و «خلّيها 42» | 42 |

وده حل العدّاد: ابعت دوال، و React هتناديها بآخر قيمة، مش بقيمة الصورة:

~~~jsx
setPending(n => n + 1)
await wait(800)
setPending(n => n - 1)
setSent(n => n + 1)
~~~

---

## ٤. Is using an updater always preferred?

لأ، ومفيش ضرر لو عملتها عادة. الوثائق بتقول إن React بتضمن إن الـ state اتحدّثت قبل الدوسة اللي بعدها، فـ [[setOpen(!open)]] في ضغطة عادية سليمة.

| الحالة | اكتب |
|---|---|
| set واحدة في ضغطة | أي واحدة |
| كذا set لنفس الـ state في نفس الدالة | دالة |
| بعد [[await]] أو جوه [[setTimeout]] | دالة |
| القيمة جاية من المستخدم أو السيرفر | قيمة |
| محسوبة من state **تانية** | الاتنين في object واحد، أو درس «useReducer» |

---

## الخلاصة

| السؤال | الجواب |
|---|---|
| كذا set في نفس الدالة؟ | رسمة واحدة بعد ما تخلص |
| وفيها [[await]]؟ | رسمة للي قبله، ورسمة للي بعده |
| المتغير بعد set؟ | زي ما هو، حتى بعد ثانيتين |
| قيمة بعد دالة؟ | القيمة بتكسب |
| الصفحة تتحدّث حالًا في نص الدالة؟ | [[flushSync]] من [[react-dom]]، ونادرًا ما تحتاجها |`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`سيرفر مزيّف: promise بتخلص بعد [[ms]].`,
            R`الـ component.`,
            R`اللي اتبعت ولسه مرجعش.`,
            R`اللي وصل.`,
            R`[[async]] عشان نقدر نستنى جواها.`,
            R`زوّد واحد على آخر قيمة. دي الرسمة الأولى.`,
            R`الدالة وقفت، والشاشة اترسمت والمستخدم يقدر يدوس تاني.`,
            R`نقّص من آخر قيمة، مش من قيمة الدوسة.`,
            R`مع اللي قبله في نفس الرسمة، فالرقمين بيتغيروا سوا.`,
            R`قفلة [[handleSend]].`,
            R`زرار واحد بيعرض العدّادين.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** [[n]] بصفر قبل كل زرار. لكل زرار: القيمة في الآخر كام؟ وكام رسمة؟ (من قسم ٢ و ٣)

~~~jsx
function handleA() { setN(n + 1); setN(n + 1); setN(x => x + 1) }
function handleB() { setN(x => x + 10); setN(n + 3); setN(x => x * 2) }
async function handleC() { setN(n + 1); await wait(200); setN(x => x + 1); setDone(true) }
~~~`,
              done: R`٦ أرقام، وكل رقم معاه خطوات الحساب.`,
              sol: R`~~~react 130 App.jsx
import { useState } from 'react'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

export default function App() {
  const [n, setN] = useState(0)
  const [done, setDone] = useState(false)
  console.log('رسمة:', n)

  function handleA() { setN(n + 1); setN(n + 1); setN(x => x + 1) }
  function handleB() { setN(x => x + 10); setN(n + 3); setN(x => x * 2) }
  async function handleC() { setN(n + 1); await wait(200); setN(x => x + 1); setDone(true) }

  return (
    <main>
      <h3>{n} {done && 'خلصت'}</h3>
      <button onClick={handleA}>A</button> <button onClick={handleB}>B</button> <button onClick={handleC}>C</button>{' '}
      <button onClick={() => { setN(0); setDone(false) }}>صفّر</button>
    </main>
  )
}
~~~

| الزرار | الحساب | القيمة | الرسمات |
|---|---|---|---|
| A | خلّيها 1، خلّيها 1، زوّد 1 | 2 | 1 |
| B | 10، خلّيها 3، اضرب في 2 | 6 | 1 |
| C | 1، وبعد [[await]] زوّد 1 | 2 | 2 |

- في C، [[setN]] و [[setDone]] اللي بعد [[await]] رسمة واحدة مش اتنين.
- **الغلطة الشائعة:** تحسب B كده: 10 + 3 = 13. [[n + 3]] قيمة، و [[n]] في الصورة صفر.` },
            { lvl: "تطبيق", t: R`**السجل بينسى:** ابعت لسلمى وكريم وهبة ورا بعض بسرعة. ٣ رسايل اتبعتت، والسجل فيه اسم واحد. صلّحه، والاسم يتسجّل بعد ما الرسالة توصل، مش قبلها. (من قسم ١ و ٣)`,
              done: R`٣ دوسات سريعة، و ٣ أسامي بترتيب الدوس.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { useState } from 'react'

const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))

function SentList({ names }) {
  return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol>
}

export default function App() {
  const [sent, setSent] = useState([])

  async function handleSend(name) {
    await sendReminder(name)
    setSent([...sent, name])
  }

  return (
    <main>
      {people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}
      <h3>اتبعتلهم:</h3>
      <SentList names={sent} />
    </main>
  )
}`,
                checks: [
                  { say: R`٣ دوسات سريعة: السجل فيه الـ ٣ بالترتيب`, run: R`const b = $$('button'); if (b.length < 3) return false; for (const x of b.slice(0, 3)) await click(x); await until(() => $$('#sent li').length === 3, 2500); return $$('#sent li').map(x => x.textContent.trim()).join() === 'سلمى,كريم,هبة'` },
                  { say: R`الاسم مبيتسجّلش قبل ما الرسالة توصل`, run: R`if ($$('button').length < 3) return false; await click($$('button')[1]); await wait(60); if ($$('#sent li').length) return false; return await until(() => $$('#sent li').length === 1 && text('#sent').includes('كريم'), 2500)` },
                  { say: R`الـ array بتاعة الرسمة اللي فاتت محدش كتب فيها`, run: R`const list = () => made('App').find(x => x.name === 'SentList'); if ($$('button').length < 3 || !list() || !Array.isArray(list().props.names)) return false; await click($$('button')[0]); if (!await until(() => $$('#sent li').length === 1, 2500)) return false; const old = list().props.names, before = JSON.stringify(old); await click($$('button')[1]); if (!await until(() => $$('#sent li').length === 2, 2500)) return false; return JSON.stringify(old) === before && list().props.names !== old` }
                ],
                bad: [
                  { why: "سجّل قبل ما يبعت: الاسم بيظهر والرسالة لسه", code: R`import { useState } from 'react'
const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))
function SentList({ names }) { return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol> }
export default function App() {
  const [sent, setSent] = useState([])
  async function handleSend(name) {
    setSent([...sent, name])
    await sendReminder(name)
  }
  return <main>{people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}<SentList names={sent} /></main>
}` },
                  { why: "خد نسخة قبل await: برضه من الصورة القديمة", code: R`import { useState } from 'react'
const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))
function SentList({ names }) { return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol> }
export default function App() {
  const [sent, setSent] = useState([])
  async function handleSend(name) {
    const next = [...sent, name]
    await sendReminder(name)
    setSent(next)
  }
  return <main>{people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}<SentList names={sent} /></main>
}` },
                  { why: "كتب في القديمة وبعدها نسخها: الشاشة صح والرسمة اللي فاتت اتبوّظت", code: R`import { useState } from 'react'
const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))
function SentList({ names }) { return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol> }
export default function App() {
  const [sent, setSent] = useState([])
  async function handleSend(name) {
    await sendReminder(name)
    setSent(list => { list.push(name); return [...list] })
  }
  return <main>{people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}<SentList names={sent} /></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))
function SentList({ names }) { return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol> }
export default function App() {
  const [sent, setSent] = useState([])
  function handleSend(name) {
    sendReminder(name).then(() => setSent(old => old.concat(name)))
  }
  return <main>{people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}<h3>اتبعتلهم:</h3><SentList names={sent} /></main>
}`] },
              sol: R`~~~react 240 App.jsx
import { useState } from 'react'

const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))

function SentList({ names }) {
  return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol>
}

export default function App() {
  const [sent, setSent] = useState([])

  async function handleSend(name) {
    await sendReminder(name)
    setSent(list => [...list, name])
  }

  return (
    <main>
      {people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}
      <h3>اتبعتلهم:</h3>
      <SentList names={sent} />
    </main>
  )
}
~~~

- الـ ٣ دوال بدأوا و [[sent]] فاضية، فكل واحدة طلبت «خلّيها اسمي أنا بس»، وآخر واحدة كسبت.
- الـ updater بياخد [[list]] بعد ما اللي قبله ضاف.
- **[[list.push(name)]] جوه الـ updater** بيبان شغال، حتى مع StrictMode. بس بيكتب في array بتاعة رسمة فاتت، فأي حد محتفظ بيها (زرار «رجوع» مثلًا) هيلاقيها اتغيرت من تحته.` },
            { lvl: "تطبيق", t: R`**شاشة بترمش:** دوس «النخيل»: بين «بنحمّل» والأسامي بتظهر «مفيش حجوزات» لحظة، وده غلط. صلّح الترتيب، وسيب [[rememberBranch]] شغالة. (من قسم ٢)`,
              done: R`«بنحمّل» بتختفي والأسامي بتظهر في نفس اللحظة، و«ورد» لسه بتقول «مفيش حجوزات».`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

async function getNames(branch) {
  await wait(400)
  return data[branch]
}

async function rememberBranch(branch) {
  await wait(400)
  console.log('اتحفظ:', branch)
}

export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  async function handleOpen(next) {
    setBranch(next)
    setNames([])
    setIsLoading(true)
    const found = await getNames(next)
    setIsLoading(false)
    await rememberBranch(next)
    setNames(found)
  }

  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return (
    <main>
      <button onClick={() => handleOpen('النخيل')}>النخيل</button>{' '}
      <button onClick={() => handleOpen('ورد')}>ورد</button>
      {isLoading && <p>بنحمّل...</p>}
      {isEmpty && <p>مفيش حجوزات</p>}
      <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
    </main>
  )
}`,
                checks: [
                  { say: R`«النخيل»: «بنحمّل»، وبعدها الاسمين، من غير «مفيش حجوزات» في النص`, run: R`let flash = false; await click($$('button')[0]); const loading = text().includes('بنحمّل'); const ok = await until(() => { if (text().includes('مفيش حجوزات')) flash = true; return $$('li').length === 2 }, 3000); return loading && ok && !flash` },
                  { say: R`والأسامي مبتظهرش و«بنحمّل» لسه مكتوبة`, run: R`let both = false; await click($$('button')[0]); const ok = await until(() => { if ($$('li').length && text().includes('بنحمّل')) both = true; return $$('li').length === 2 && !text().includes('بنحمّل') }, 3000); return ok && !both` },
                  { say: R`«ورد»: «بنحمّل»، وبعدها «مفيش حجوزات»`, run: R`await click($$('button')[1]); if (!text().includes('بنحمّل') || text().includes('مفيش حجوزات')) return false; return await until(() => text().includes('مفيش حجوزات') && !text().includes('بنحمّل'), 3000)` },
                  { say: R`والفرع لسه بيتحفظ`, run: R`await click($$('button')[0]); return await until(() => logs().some(l => l.includes('اتحفظ') && l.includes('النخيل')), 3000)` }
                ],
                bad: [
                  { why: "الأسامي قبل await، و«بنحمّل» بعده: الاتنين مع بعض", code: R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setBranch(next); setNames([]); setIsLoading(true)
    const found = await getNames(next)
    setNames(found)
    await rememberBranch(next)
    setIsLoading(false)
  }
  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}{isEmpty && <p>مفيش حجوزات</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}` },
                  { why: "شال رسالة «مفيش حجوزات» بدل ما يصلّح الترتيب", code: R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setNames([]); setIsLoading(true)
    const found = await getNames(next)
    setIsLoading(false)
    await rememberBranch(next)
    setNames(found)
  }
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}` },
                  { why: "شال حفظ الفرع", code: R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setBranch(next); setNames([]); setIsLoading(true)
    const found = await getNames(next)
    setIsLoading(false); setNames(found)
  }
  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}{isEmpty && <p>مفيش حجوزات</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setBranch(next); setNames([]); setIsLoading(true)
    const [found] = await Promise.all([getNames(next), rememberBranch(next)])
    setNames(found)
    setIsLoading(false)
  }
  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}{isEmpty && <p>مفيش حجوزات</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}`, R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [view, setView] = useState({ status: 'idle', names: [] })
  async function handleOpen(next) {
    setView({ status: 'loading', names: [] })
    const names = await getNames(next)
    await rememberBranch(next)
    setView({ status: 'done', names })
  }
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{view.status === 'loading' && <p>بنحمّل...</p>}{view.status === 'done' && view.names.length === 0 && <p>مفيش حجوزات</p>}<ul>{view.names.map(name => <li key={name}>{name}</li>)}</ul></main>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

async function getNames(branch) {
  await wait(400)
  return data[branch]
}

async function rememberBranch(branch) {
  await wait(400)
  console.log('اتحفظ:', branch)
}

export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  async function handleOpen(next) {
    setBranch(next)
    setNames([])
    setIsLoading(true)
    const found = await getNames(next)
    setNames(found)
    setIsLoading(false)
    await rememberBranch(next)
  }

  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return (
    <main>
      <button onClick={() => handleOpen('النخيل')}>النخيل</button>{' '}
      <button onClick={() => handleOpen('ورد')}>ورد</button>
      {isLoading && <p>بنحمّل...</p>}
      {isEmpty && <p>مفيش حجوزات</p>}
      <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
    </main>
  )
}
~~~

- الاتنين set بقوا ورا بعض من غير [[await]] بينهم، فرسمة واحدة. ترتيبهم مع بعض مش بيفرق.
- الحفظ اتأخر لبعدهم: المستخدم مش محتاج يستناه.
- **القاعدة:** كل set بيوصفوا نفس اللحظة يتكتبوا جنب بعض.
- **الناقص:** لو دوست «النخيل» وبعدها «ورد» بسرعة، اللي يوصل آخر يكسب. ده سباق، وحله في وحدة الـ fetch.` },
            { lvl: "سريع", t: R`**راجع كود الـ AI:** طلبت «اطبع العدد بعد ما يزيد»، ورجّعلك ده وقال «[[setCount]] ‏async، فلازم await». هيطبع كام أول دوسة؟ وإيه الغلط في الجملة؟ واكتبها صح. (من قسم ١)

~~~jsx
async function handleClick() {
  await setCount(count + 1)
  console.log(count)
}
~~~`,
              done: R`قلت الرقم والسبب، ونسختك بتطبع 1 من أول دوسة.`,
              sol: R`هيطبع 0 والشاشة عليها 1.

~~~react 100 App.jsx
import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    const next = count + 1
    setCount(next)
    console.log(next)
  }

  return <button onClick={handleClick}>{count}</button>
}
~~~

- [[setCount]] بترجّع [[undefined]]، مش promise. [[await]] هنا بتأخر السطر اللي بعدها لحظة، بس.
- حتى لو React رسمت في اللحظة دي، [[count]] بتاعة الدالة دي ثابتة على رسمتها.
- **الغلطة:** تزوّد الـ timeout وتقول «لسه مخلصتش». جرّبناها فوق بثانيتين، ولسه القديم.` },
            { lvl: "تحدي", t: R`**اكتب الطابور بنفسك:** كمّل [[getFinalState]]: بتاخد القيمة الحالية و array طلبات، كل طلب قيمة أو دالة، وترجّع اللي React هترسمه. (تمرين من الوثائق، من قسم ٣)`,
              done: R`الـ ٣ حالات بتقول «صح».`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`export function getFinalState(base, queue) {
  let state = base
  // امشي على الطلبات بالترتيب
  return state
}

const plusOne = n => n + 1
const cases = [
  { base: 0, queue: [plusOne, plusOne, plusOne], want: 3 },
  { base: 0, queue: [5, plusOne], want: 6 },
  { base: 0, queue: [5, plusOne, 42], want: 42 },
]

export default function App() {
  return (
    <ul>
      {cases.map((c, i) => {
        const got = getFinalState(c.base, c.queue)
        return <li key={i}>طلعت {got}، والمطلوب {c.want}: {got === c.want ? 'صح' : 'لأ'}</li>
      })}
    </ul>
  )
}`,
                checks: [
                  { say: R`الـ ٣ حالات اللي في الصفحة صح`, run: R`return $$('li').length === 3 && $$('li').every(li => li.textContent.includes('صح'))` },
                  { say: R`قيمة بعد دالة بترمي اللي قبلها، وطابور فاضي بيرجّع القيمة زي ما هي`, run: R`const f = exports().getFinalState; return f(7, []) === 7 && f(1, [n => n * 10, 4, n => n - 1]) === 3 && f(2, [n => n + 1, n => n * 10]) === 30` },
                  { say: R`شغالة مع نص و [[false]] وصفر، مش أرقام بس`, run: R`const f = exports().getFinalState; return f('كشف', ['تنضيف', s => s + '!']) === 'تنضيف!' && f(true, [false]) === false && f(5, [0]) === 0 && f(true, [open => !open, open => !open, open => !open]) === false` },
                  { say: R`الطلبات اللي اتبعتت لسه زي ما هي (دالة نقية)`, run: R`const f = exports().getFinalState, up = n => n + 1, q = [5, up, 1]; const a = f(0, q), b = f(0, q); return a === 1 && b === 1 && q.length === 3 && q[0] === 5 && q[1] === up && q[2] === 1` }
                ],
                bad: [
                  { why: "آخر طلب بس", code: R`export function getFinalState(base, queue) {
  const last = queue[queue.length - 1]
  return typeof last === 'function' ? last(base) : last ?? base
}
const plusOne = n => n + 1
const cases = [{ base: 0, queue: [plusOne, plusOne, plusOne], want: 3 }, { base: 0, queue: [5, plusOne], want: 6 }, { base: 0, queue: [5, plusOne, 42], want: 42 }]
export default function App() {
  return <ul>{cases.map((c, i) => { const got = getFinalState(c.base, c.queue); return <li key={i}>طلعت {got}: {got === c.want ? 'صح' : 'لأ'}</li> })}</ul>
}` },
                  { why: "بيفرّغ الطابور بـ shift", code: R`export function getFinalState(base, queue) {
  let state = base
  while (queue.length) { const update = queue.shift(); state = typeof update === 'function' ? update(state) : update }
  return state
}
const plusOne = n => n + 1
const cases = [{ base: 0, queue: [plusOne, plusOne, plusOne], want: 3 }, { base: 0, queue: [5, plusOne], want: 6 }, { base: 0, queue: [5, plusOne, 42], want: 42 }]
export default function App() {
  return <ul>{cases.map((c, i) => { const got = getFinalState(c.base, c.queue); return <li key={i}>طلعت {got}: {got === c.want ? 'صح' : 'لأ'}</li> })}</ul>
}` },
                  { why: "if (typeof === 'number') بس: بيقع مع النص و false", code: R`export function getFinalState(base, queue) {
  let state = base
  for (const update of queue) { if (typeof update === 'number') state = update; else if (typeof update === 'function') state = update(state) }
  return state
}
const plusOne = n => n + 1
const cases = [{ base: 0, queue: [plusOne, plusOne, plusOne], want: 3 }, { base: 0, queue: [5, plusOne], want: 6 }, { base: 0, queue: [5, plusOne, 42], want: 42 }]
export default function App() {
  return <ul>{cases.map((c, i) => { const got = getFinalState(c.base, c.queue); return <li key={i}>طلعت {got}: {got === c.want ? 'صح' : 'لأ'}</li> })}</ul>
}` }
                ],
                also: [R`export const getFinalState = (base, queue) =>
  queue.reduce((state, update) => (update instanceof Function ? update(state) : update), base)
const plusOne = n => n + 1
const cases = [{ base: 0, queue: [plusOne, plusOne, plusOne], want: 3 }, { base: 0, queue: [5, plusOne], want: 6 }, { base: 0, queue: [5, plusOne, 42], want: 42 }]
export default function App() {
  return <ul>{cases.map((c, i) => { const got = getFinalState(c.base, c.queue); return <li key={i}>طلعت {got}: {got === c.want ? 'صح' : 'لأ'}</li> })}</ul>
}`] },
              sol: R`~~~react 200 App.jsx
export function getFinalState(base, queue) {
  let state = base
  for (const update of queue) {
    state = typeof update === 'function' ? update(state) : update
  }
  return state
}

const plusOne = n => n + 1
const cases = [
  { base: 0, queue: [plusOne, plusOne, plusOne], want: 3 },
  { base: 0, queue: [5, plusOne], want: 6 },
  { base: 0, queue: [5, plusOne, 42], want: 42 },
]

export default function App() {
  return (
    <ul>
      {cases.map((c, i) => {
        const got = getFinalState(c.base, c.queue)
        return <li key={i}>طلعت {got}، والمطلوب {c.want}: {got === c.want ? 'صح' : 'لأ'}</li>
      })}
    </ul>
  )
}
~~~

- سطر واحد فيه القاعدة كلها: دالة؟ ناديها بآخر [[state]]. قيمة؟ استبدل.
- **[[queue.shift()]]** بيفرّغ array مش بتاعتك: النداء التاني (StrictMode) هيلاقيها فاضية.
- عشان كده لو عايز تخزّن **دالة** في الـ state لازم تلفّها: React هتناديها وتفتكرها updater.` }
          ],
          sol: R`رسمتين: ‎[[1 0]]‎ وبعدها ‎[[0 1]]‎ (وفي [[react-lab]] كل سطر مرتين). السطرين بعد [[await]] مفيش بينهم انتظار، فـ React بتجمعهم: «في السكة» و«وصل» بيتغيروا سوا.`,
          ref: [{ t: "React: Queueing a Series of State Updates", url: "https://react.dev/learn/queueing-a-series-of-state-updates" }, { t: "React: State as a Snapshot", url: "https://react.dev/learn/state-as-a-snapshot" }, { t: "React: useState", url: "https://react.dev/reference/react/useState" }]
        },
        {
          cmd: "reconciliation",
          title: "reconciliation: الـ state بتفضل إمتى، وبتتصفّر إمتى؟",
          learn: R`تعرف قبل ما تجرّب: الكلام اللي في الخانة هيفضل ولا هيضيع لما الشاشة تتغير، وتتحكم فيه: تصفّره بـ [[key]]، أو تحافظ عليه حتى بعد ما الـ component يختفي.`,
          out: R`ملحوظة لكل فرع: تنقّل بينهم، وكل ملحوظة تفضل عند فرعها.`,
          pre: [{ to: "react/إمتى بيعيد الرسم", why: R`طلب، ورسم، وتسليم` }, { to: "react/key", why: R`المفتاح بيقول مين هو مين` }, { to: "react/useState", why: R`كل نسخة ليها ذاكرتها` }],
          desc: R`بعد كل رسمة React بتقارن الوصف الجديد باللي قبله، وتقرر لكل component: ده هو هو، ولا واحد جديد؟ المقارنة دي اسمها reconciliation. هو هو يبقى الـ state بتفضل، وجديد يبقى بتبدأ من الأول. والقرار بيتاخد من المكان والنوع والـ [[key]] بس.`,
          example: R`import { useState } from 'react'

function Note({ branch }) {
  const [text, setText] = useState('')
  return <label>{branch}: <input value={text} onChange={e => setText(e.target.value)} /></label>
}

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return (
    <main>
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>بدّل الفرع</button>
      <Note key={branch} branch={branch} />
    </main>
  )
}`,
          try: R`اكتب ملحوظة وبدّل الفرع: الخانة فضيت. شيل [[key={branch}]] وعيدها. بعدين رجّعه، واكتب للنخيل، وروح لورد وارجع: ملحوظة النخيل فين؟`,
          flag: "script",
          deep: {
            why: R`نص بيظهر عند العميل الغلط، أو خانة بتفضى وانت بتكتب، أو focus بيضيع. التلاتة نفس السؤال: React شايفة ده نفس الـ component ولا لأ؟`,
            how: R`React بتمشي على الشجرتين مع بعض، مكان مكان. مقارنة أي شجرتين بالكامل غالية، فبتفترض حاجتين: نوع مختلف يعني شجرة مختلفة، والـ [[key]] بيقول مين هو مين بين الإخوات. الوصف نفسه (الـ elements) ناس كتير بتسميه virtual DOM.`,
            when: R`شاشة تعديل بتتنقل بين كذا سجل، وتابات، و loading وبعده محتوى، وأي component حطيته جوه component تاني.`,
            mistakes: R`component متعرّف جوه component (قسم ٣). و[[key={Math.random()}]] عشان «يتصفّر»: بيتصفّر مع كل رسمة. وتعتمد على مكانين مختلفين بدل [[key]] صريح (قسم ٤). وتستغرب إن الـ state راحت بعد [[{open && ...}]] (قسم ٥).`
          },
          teach: R`## المشكلة: ملحوظة النخيل ظهرت عند ورد

اكتب ملحوظة لفرع النخيل، ودوس «بدّل الفرع»:

~~~react 150 اكتب، وبعدين بدّل App.jsx
import { useState } from 'react'

function Note({ branch }) {
  const [text, setText] = useState('')
  return <label>{branch}: <input value={text} onChange={e => setText(e.target.value)} /></label>
}

export default function App() {
  const [isWard, setIsWard] = useState(false)
  return (
    <main>
      <p><button onClick={() => setIsWard(!isWard)}>بدّل الفرع</button></p>
      {isWard ? <Note branch="ورد" /> : <Note branch="النخيل" />}
    </main>
  )
}
~~~

في الكود [[<Note>]] مرتين، والاسم اتغير فعلًا، والكلام فضل. ليه؟

---

## ١. الـ state مربوطة بمكان في الشجرة

الـ state مش عايشة جوه الدالة ولا جوه الـ JSX. React هي اللي ماسكاها، ومربوطة **بمكان**: «تاني ابن جوه [[main]]». بعد كل رسمة بتبص على نفس المكان وتسأل سؤالين: نفس **النوع**؟ ونفس الـ **[[key]]**؟

- الاتنين أه: ده هو هو. سيب الـ state، وحدّث الـ props.
- واحد لأ: شيل القديم باللي تحته، واعمل جديد.

في المشكلة المكان واحد والنوع [[Note]] في الحالتين. React مش بتشوف سطور كودك، بتشوف الناتج بس: عنوان شقة، والساكن اللي فيها لسه هو.

---

## ٢. نفس المكان، ولا لأ؟

٦ عدّادات. دوس كل واحد مرتين، وبعدها «بدّل». **توقّع** مين هيرجع صفر:

~~~react 330 دوس العدّادات، وبعدين بدّل App.jsx
import { useState } from 'react'

function Counter() {
  const [n, setN] = useState(0)
  return <button onClick={() => setN(n + 1)}>{n}</button>
}

export default function App() {
  const [on, setOn] = useState(false)
  return (
    <main>
      <button id="switch" onClick={() => setOn(!on)}>بدّل</button>
      <p>١. {on ? <Counter /> : <Counter />}</p>
      <p>٢. {on ? <b><Counter /></b> : <i><Counter /></i>}</p>
      <p>٣. {on && <small>جديد</small>} <Counter /></p>
      <p>٤. {on && <Counter />}{!on && <Counter />}</p>
      <p>٥. <Counter key={on ? 'ward' : 'nakheel'} /></p>
      <p>٦. <span hidden={on}><Counter /></span></p>
    </main>
  )
}
~~~

| | بعد «بدّل» | ليه |
|---|---|---|
| ١ | 2 | نفس المكان ونفس النوع |
| ٢ | 0 | [[i]] بقت [[b]]: نوع اتغير، فكل اللي تحته راح |
| ٣ | 2 | [[false]] بتحجز مكانها، فالعدّاد لسه الابن اللي بعدها |
| ٤ | 0 | كل واحد له مكان: واحد اتشال وواحد اتعمل |
| ٥ | 0 | الـ [[key]] اتغير |
| ٦ | 2 (متخبّي) | لسه في الشجرة، و CSS بس اللي مخبّيه |

---

## ٣. النوع بيتغير من غير ما تاخد بالك

[[NoteBox]] متعرّف **جوه** [[App]]. اكتب ملحوظة، وبعدها دوس الزرار:

~~~react 130 اكتب، وبعدين دوس App.jsx
import { useState } from 'react'

export default function App() {
  const [clicks, setClicks] = useState(0)

  function NoteBox() {
    const [text, setText] = useState('')
    return <input placeholder="ملحوظة" value={text} onChange={e => setText(e.target.value)} />
  }

  return (
    <main>
      <NoteBox />{' '}
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}
~~~

الكلام ضاع. النوع هنا هو **الدالة نفسها**، وكل رسمة لـ [[App]] بتعمل دالة [[NoteBox]] جديدة. نفس الاسم، بس مش نفس الدالة، فـ React بتشيل وتعمل من الأول. الـ lint بيمسكها بقاعدة [[static-components]]:

~~~text npm run lint
Error: Cannot create components during render
~~~

### I need to render different components conditionally

غالبًا اتكتب جوه عشان يشوف متغيرات [[App]]. طلّعه برّه، وابعتله اللي محتاجه props. ولو بتختار بين اتنين، الاختيار جوه عادي طول ما الاتنين متعرّفين برّه:

~~~jsx
const Box = isLong ? LongNote : ShortNote
return <Box branch={branch} />
~~~

### I need dynamic component behavior

نفس العيلة: دالة بترجّع component، زي [[const RedButton = makeButton('red')]]. مش محتاجها: [[<Button color="red">]] بيعمل نفس الحاجة بـ prop و [[children]]. الوثائق حاطة ليها قاعدة [[component-hook-factories]]، ومع 7.1.1 جربناها ومبلّغتش عن حاجة، فخليها عادة عندك.

---

## ٤. تصفّر الـ state بقصد

ملحوظة النخيل وملحوظة ورد حاجتين مختلفتين، والمكان واحد. قول لـ React:

~~~jsx
<Note key={branch} branch={branch} />
~~~

الـ [[key]] مش للقوايم بس. معناه هنا «ده مين»: اتغير يبقى حد تاني، فكل اللي جواه بيبدأ من الأول، الـ state والعناصر. وده أنضف من دالة بتفضّي الخانات واحدة واحدة، لأنك مش هتنسى خانة.

حالة رقم ٤ في الجدول بتصفّر برضه، بس من غير قصد باين. اللي يقرا كودك بعدك هيفهم [[key]] أسرع.

---

## ٥. الـ component اختفى، وعايز كلامه

بـ [[key]] الملحوظة مبتختلطش، بس لو رجعت للنخيل هتلاقيها فاضية: اللي بيتشال من الشجرة، ذاكرته بتروح معاه. ٣ حلول من الوثائق:

| الحل | يناسب | التمن |
|---|---|---|
| ارسم الكل، وخبّي بـ [[hidden]] | تابات قليلة وخفيفة | الكل في الصفحة وبيترسم |
| الـ state عند الأب، في object بمفتاح لكل فرع | أغلب الحالات | الأب بيترسم مع كل حرف |
| [[localStorage]] | مسوّدة تعيش بعد قفل الصفحة | تقرا وتحفظ بنفسك |

والـ [[key]] بيفضل موجود مع أي حل فيهم: فرعين يبقوا اتنين.

---

## الخلاصة

| اللي حصل بين رسمتين | الـ state |
|---|---|
| نفس المكان، ونفس النوع، ونفس الـ [[key]] | بتفضل، حتى لو الـ props كلها اتغيرت |
| النوع اتغير، ليه أو لأي أب فوقه | بتتصفّر |
| الـ [[key]] اتغير | بتتصفّر |
| اتشال ورجع | بتتصفّر |
| اتخبّى بـ CSS | بتفضل |
| component متعرّف جوه component | بتتصفّر مع كل رسمة للأب |

---

## للرجوع: الـ Fragment حالة لوحده

الوثائق بتقول إن [[<Note />]] و [[<><Note /></>]] في نفس المكان بيتحسبوا واحد. على 19.3.1 ده طلع صح لو الـ Fragment **لوحده** في مكانه. أول ما بقى جنبه أخ، الـ state اتصفّرت. متبنيش شاشة عليها: خلي الشكل ثابت، أو حط [[key]].`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`خانة ليها ذاكرتها هي.`,
            R`الكلام عايش هنا، مش في [[App]].`,
            R`اسم الفرع prop، والكلام state.`,
            R`قفلة [[Note]].`,
            R`الأب.`,
            R`الفرع المختار.`,
            R`وصف الشاشة.`,
            R`عنصر واحد بيلم الاتنين.`,
            R`بيبدّل بين فرعين.`,
            R`مفتاح جديد مع كل فرع، فالخانة بتبدأ فاضية.`,
            R`قفلة [[<main>]].`,
            R`قفلة القوس.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**فضلت ولا اتصفّرت؟** [[Note]] فيها كلام، و [[on]] اتغيرت. لكل سطر: الكلام فاضل؟ وليه؟ (من قسم ١ و ٢)

~~~jsx
<p>أ. {on ? <Note who="سلمى" /> : <Note who="كريم" />}</p>
<div>ب. {on ? <section><Note /></section> : <div><Note /></div>}</div>
<div>ج. {on ? <div><h4>جديد</h4><Note /></div> : <div><Note /></div>}</div>
<div>د. {on ? <h4>جديد</h4> : null}<Note /></div>
<p>هـ. <Note key="fixed" who={on ? 'سلمى' : 'كريم'} /></p>
~~~`,
              done: R`٥ إجابات، وكل واحدة بسبب من التلاتة: مكان، أو نوع، أو [[key]].`,
              sol: R`~~~react 420 App.jsx
import { useState } from 'react'

function Note({ who = 'ملحوظة' }) {
  const [text, setText] = useState('')
  return <label>{who}: <input value={text} onChange={e => setText(e.target.value)} /></label>
}

export default function App() {
  const [on, setOn] = useState(false)
  return (
    <main>
      <button onClick={() => setOn(!on)}>غيّر on</button>
      <p>أ. {on ? <Note who="سلمى" /> : <Note who="كريم" />}</p>
      <div>ب. {on ? <section><Note /></section> : <div><Note /></div>}</div>
      <div>ج. {on ? <div><h4>جديد</h4><Note /></div> : <div><Note /></div>}</div>
      <div>د. {on ? <h4>جديد</h4> : null}<Note /></div>
      <p>هـ. <Note key="fixed" who={on ? 'سلمى' : 'كريم'} /></p>
    </main>
  )
}
~~~

| | الكلام | السبب |
|---|---|---|
| أ | فضل | نفس المكان والنوع |
| ب | راح | نوع الأب اتغير |
| ج | راح | [[Note]] كانت أول ابن، وبقت التاني |
| د | فضل | [[null]] حاجزة المكان الأول في الحالتين |
| هـ | فضل | الـ [[key]] ثابت |

- **ج و د شكلهم واحد على الشاشة.** الفرق: في «ج» كتبت شجرتين، وفي «د» شجرة واحدة فيها مكان بيفضى ويتملي.` },
            { lvl: "تطبيق", t: R`**الخانة بتفضى مع الغلط:** اكتب اسم ودوس «احجز»: التنبيه بيظهر والاسم بيختفي. خلّي الاسم يفضل، والتنبيه فوقه. (من قسم ٢)`,
              done: R`الاسم فاضل بعد ما التنبيه يظهر، وبعد ما يختفي.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}

export default function App() {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <main>
        <p role="alert">اختار ميعاد الأول</p>
        <NameField />
        <button onClick={() => setHasError(false)}>تمام</button>
      </main>
    )
  }

  return (
    <main>
      <NameField />
      <button onClick={() => setHasError(true)}>احجز</button>
    </main>
  )
}`,
                checks: [
                  { say: R`كتبت اسم ودوست «احجز»: التنبيه ظهر، والاسم فاضل`, run: R`if ($('[role=alert]') || !$('input')) return false; await type('input', 'سلمى'); await click('button'); return !!$('[role=alert]') && $('[role=alert]').textContent.includes('ميعاد') && !!$('input') && $('input').value === 'سلمى'` },
                  { say: R`«تمام»: التنبيه اختفى، والاسم لسه فاضل`, run: R`await type('input', 'كريم'); await click('button'); if (!$('[role=alert]')) return false; await click('button'); return !$('[role=alert]') && $('input').value === 'كريم'` },
                  { say: R`التنبيه فوق الخانة، والزرار اسمه بيتغير`, run: R`const a = text('button'); await click('button'); if (!$('[role=alert]') || !$('input')) return false; return a === 'احجز' && text('button') === 'تمام' && $('[role=alert]').getBoundingClientRect().bottom <= $('input').getBoundingClientRect().top + 4` }
                ],
                bad: [
                  { why: "نفس الـ key في مكانين مختلفين النوع: الأب اتغير", code: R`import { useState } from 'react'
function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  return (
    <main>
      {hasError ? <div><p role="alert">اختار ميعاد الأول</p><NameField key="name" /></div> : <section><NameField key="name" /></section>}
      <button onClick={() => setHasError(!hasError)}>{hasError ? 'تمام' : 'احجز'}</button>
    </main>
  )
}` },
                  { why: "التنبيه اتحط تحت", code: R`import { useState } from 'react'
function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  return <main><NameField /><button onClick={() => setHasError(!hasError)}>{hasError ? 'تمام' : 'احجز'}</button>{hasError && <p role="alert">اختار ميعاد الأول</p>}</main>
}` },
                  { why: "الاسم اتحفظ في متغير برّه، والخانة بتبدأ منه مرة: بيرجع في أول رسمة بس مش بعد «تمام»", code: R`import { useState } from 'react'
function NameField({ start = '' }) {
  const [name, setName] = useState(start)
  return <label>الاسم: <input id="n" value={name} onChange={e => setName(e.target.value)} /></label>
}
export default function App() {
  const [error, setError] = useState(null)
  if (error !== null) return <main><p role="alert">اختار ميعاد الأول</p><NameField start={error} /><button onClick={() => setError(null)}>تمام</button></main>
  return <main><NameField /><button onClick={() => setError(document.querySelector('#n').value)}>احجز</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
function NameField({ name, onName }) {
  return <label>الاسم: <input value={name} onChange={e => onName(e.target.value)} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  const [name, setName] = useState('')
  if (hasError) return <main><p role="alert">اختار ميعاد الأول</p><NameField name={name} onName={setName} /><button onClick={() => setHasError(false)}>تمام</button></main>
  return <main><NameField name={name} onName={setName} /><button onClick={() => setHasError(true)}>احجز</button></main>
}`, R`import { useState } from 'react'
function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  if (hasError) return <main><p role="alert">اختار ميعاد الأول</p><NameField key="name" /><button key="b" onClick={() => setHasError(false)}>تمام</button></main>
  return <main><NameField key="name" /><button key="b" onClick={() => setHasError(true)}>احجز</button></main>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}

export default function App() {
  const [hasError, setHasError] = useState(false)
  return (
    <main>
      {hasError && <p role="alert">اختار ميعاد الأول</p>}
      <NameField />
      <button onClick={() => setHasError(!hasError)}>{hasError ? 'تمام' : 'احجز'}</button>
    </main>
  )
}
~~~

- الـ [[if]] كانت بترجّع شجرتين: [[NameField]] أول ابن في واحدة، والتاني في التانية.
- دلوقتي شجرة واحدة، والمكان الأول يا [[false]] يا التنبيه.
- **حل تاني:** تسيب الـ [[if]] وتحط نفس الـ [[key]] على [[NameField]] في الشجرتين، لأن أبوهم الاتنين [[main]].` },
            { lvl: "تطبيق", t: R`**الخانة بتنسى نفسها:** اكتب ملحوظة ودوس «رقم جديد»: الكلام راح. صلّحها، و [[NoteBox]] يفضل component بيترسم بـ [[<NoteBox>]]، والرقم يفضل ظاهر جواه. (من قسم ٣)`,
              done: R`٣ دوسات والكلام مكانه، والرقم بيزيد جنبه.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [number, setNumber] = useState(1)

  function NoteBox() {
    const [text, setText] = useState('')
    return (
      <label>
        ملحوظة رقم {number}: <input value={text} onChange={e => setText(e.target.value)} />
      </label>
    )
  }

  return (
    <main>
      <NoteBox />{' '}
      <button onClick={() => setNumber(number + 1)}>رقم جديد</button>
    </main>
  )
}`,
                checks: [
                  { say: R`كتبت، ودوست ٣ مرات: الكلام في مكانه`, run: R`if (!$('input')) return false; await type('input', 'أشعة'); for (let i = 0; i < 3; i++) await click('button'); return !!$('input') && $('input').value === 'أشعة'` },
                  { say: R`والرقم بيزيد: 4 بعد ٣ دوسات`, run: R`if (!/رقم 1(\D|$)/.test(text('label'))) return false; for (let i = 0; i < 3; i++) await click('button'); return /رقم 4(\D|$)/.test(text('label'))` },
                  { say: R`نفس الخانة مش واحدة شبهها: الـ focus ميضيعش`, run: R`const box = $('input'); await type('input', 'أ'); box.focus(); await click('button'); return $('input') === box` },
                  { say: R`[[NoteBox]] متعرّف برّه، و [[App]] بترسمه بـ [[<NoteBox>]]`, run: R`return !!component('NoteBox') && made('App').some(x => x.name === 'NoteBox')` }
                ],
                bad: [
                  { why: "NoteBox() كدالة: الكلام فضل، بس ده مش component", code: R`import { useState } from 'react'
export default function App() {
  const [number, setNumber] = useState(1)
  function NoteBox() {
    const [text, setText] = useState('')
    return <label>ملحوظة رقم {number}: <input value={text} onChange={e => setText(e.target.value)} /></label>
  }
  return <main>{NoteBox()} <button onClick={() => setNumber(number + 1)}>رقم جديد</button></main>
}` },
                  { why: "الكلام طلع لـ App والدالة لسه جوه: الخانة بتتعمل من جديد", code: R`import { useState } from 'react'
export default function App() {
  const [number, setNumber] = useState(1)
  const [text, setText] = useState('')
  function NoteBox() {
    return <label>ملحوظة رقم {number}: <input value={text} onChange={e => setText(e.target.value)} /></label>
  }
  return <main><NoteBox /> <button onClick={() => setNumber(number + 1)}>رقم جديد</button></main>
}` },
                  { why: "طلع برّه من غير ما الرقم يوصله", code: R`import { useState } from 'react'
function NoteBox() {
  const [text, setText] = useState('')
  return <label>ملحوظة رقم 1: <input value={text} onChange={e => setText(e.target.value)} /></label>
}
export default function App() {
  const [number, setNumber] = useState(1)
  return <main><NoteBox /> <button onClick={() => setNumber(number + 1)}>رقم جديد {number}</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const NoteBox = ({ children }) => {
  const [text, setText] = useState('')
  return <label>{children}: <input value={text} onChange={e => setText(e.target.value)} /></label>
}
export default function App() {
  const [number, setNumber] = useState(1)
  return <main><NoteBox>ملحوظة رقم {number}</NoteBox> <button onClick={() => setNumber(n => n + 1)}>رقم جديد</button></main>
}`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'

function NoteBox({ number }) {
  const [text, setText] = useState('')
  return (
    <label>
      ملحوظة رقم {number}: <input value={text} onChange={e => setText(e.target.value)} />
    </label>
  )
}

export default function App() {
  const [number, setNumber] = useState(1)
  return (
    <main>
      <NoteBox number={number} />{' '}
      <button onClick={() => setNumber(number + 1)}>رقم جديد</button>
    </main>
  )
}
~~~

- كان جوه عشان يشوف [[number]]. دلوقتي بياخده prop.
- **نص الحل:** تنقل [[text]] لـ [[App]] وتسيب الدالة جوه. الكلام هيبان، بس الـ [[<input>]] بيتعمل من جديد مع كل حرف، فالمؤشر بيخرج من الخانة بعد أول حرف.` },
            { lvl: "تطبيق", t: R`**بدّل الخانتين بكلامهم:** «اعكس الترتيب» بيبدّل العناوين، والكلام واقف مكانه. خلّي كل كلام يمشي مع عنوانه. (من قسم ١ و ٤)`,
              done: R`كتبت سلمى في «الاسم» و منصور في «العيلة»، وعكست، وكل كلمة جنب عنوانها.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}

export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  return (
    <main>
      <button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>
      {isFlipped ? (
        <><Field label="العيلة" /><Field label="الاسم" /></>
      ) : (
        <><Field label="الاسم" /><Field label="العيلة" /></>
      )}
    </main>
  )
}`,
                checks: [
                  { say: R`بعد العكس: كل كلام جنب عنوانه`, run: R`const box = name => $$('label').find(l => l.textContent.includes(name))?.querySelector('input'); if (!box('الاسم') || !box('العيلة')) return false; await type(box('الاسم'), 'سلمى'); await type(box('العيلة'), 'منصور'); await click('button'); return $$('label').length === 2 && box('الاسم').value === 'سلمى' && box('العيلة').value === 'منصور'` },
                  { say: R`والترتيب اتعكس فعلًا، وبيرجع`, run: R`const top = name => $$('label').find(l => l.textContent.includes(name)).getBoundingClientRect().top; if (!(top('الاسم') < top('العيلة'))) return false; await click('button'); if (!(top('العيلة') < top('الاسم'))) return false; await click('button'); return top('الاسم') < top('العيلة')` }
                ],
                bad: [
                  { why: "الـ key بالترتيب: زي ما هو", code: R`import { useState } from 'react'
function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  const labels = isFlipped ? ['العيلة', 'الاسم'] : ['الاسم', 'العيلة']
  return <main><button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>{labels.map((l, i) => <Field key={i} label={l} />)}</main>
}` },
                  { why: "key على الـ Fragment: كله بيتصفّر", code: R`import { Fragment, useState } from 'react'
function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  return <main><button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>{isFlipped ? <Fragment key="b"><Field label="العيلة" /><Field label="الاسم" /></Fragment> : <Fragment key="a"><Field label="الاسم" /><Field label="العيلة" /></Fragment>}</main>
}` }
                ],
                also: [R`import { useState } from 'react'
function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [labels, setLabels] = useState(['الاسم', 'العيلة'])
  return <main><button onClick={() => setLabels([...labels].reverse())}>اعكس الترتيب</button>{labels.map(l => <Field key={l} label={l} />)}</main>
}`, R`import { useState } from 'react'
function Field({ label, text, onText }) {
  return <p><label>{label}: <input value={text} onChange={e => onText(e.target.value)} /></label></p>
}
export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const a = <Field label="الاسم" text={first} onText={setFirst} />, b = <Field label="العيلة" text={last} onText={setLast} />
  return <main><button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>{isFlipped ? <>{b}{a}</> : <>{a}{b}</>}</main>
}`] },
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}

export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  return (
    <main>
      <button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>
      {isFlipped ? (
        <><Field key="last" label="العيلة" /><Field key="first" label="الاسم" /></>
      ) : (
        <><Field key="first" label="الاسم" /><Field key="last" label="العيلة" /></>
      )}
    </main>
  )
}
~~~

- من غير [[key]] المطابقة بالمكان: «أول Field هو أول Field»، فالعنوان بس اللي اتغير.
- بالـ [[key]] React عرفت إنهم اتنقلوا، ونقلت كل خانة بكلامها. مفيش [[map]] هنا، والـ [[key]] شغال.` },
            { lvl: "تحدي", t: R`**ملحوظة لكل فرع:** بـ [[key]] الملحوظة مبتختلطش، بس بتضيع لما تسيب الفرع. خلّيها تفضل: اكتب للنخيل، روح لورد واكتب، وارجع. (من قسم ٥)`,
              done: R`التلات فروع كل واحد بملحوظته، ومهما اتنقلت مفيش واحدة ضاعت.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

const branches = ['النخيل', 'ورد', 'خطوة']

function Note({ branch }) {
  const [text, setText] = useState('')
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return (
    <main>
      {branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}
      <Note key={branch} branch={branch} />
    </main>
  )
}`,
                checks: [
                  { say: R`فرع جديد بيبدأ فاضي، ومفيش غير خانة واحدة باينة`, run: R`const seen = () => $$('input').filter(x => x.getClientRects().length); if (seen().length !== 1) return false; await type(seen()[0], 'التكييف'); await click($$('button')[1]); return seen().length === 1 && seen()[0].value === ''` },
                  { say: R`رجعت للنخيل: ملحوظتها موجودة، وملحوظة ورد عند ورد`, run: R`const seen = () => $$('input').filter(x => x.getClientRects().length)[0], go = i => click($$('button')[i]); await type(seen(), 'التكييف'); await go(1); await type(seen(), 'الأسانسير'); await go(0); if (seen().value !== 'التكييف') return false; await go(1); if (seen().value !== 'الأسانسير') return false; await go(2); return seen().value === ''` },
                  { say: R`ترجع وتعدّل: التعديل هو اللي بيفضل`, run: R`const seen = () => $$('input').filter(x => x.getClientRects().length)[0], go = i => click($$('button')[i]); await type(seen(), 'قديم'); await go(2); await go(0); await type(seen(), 'جديد'); await go(1); await go(0); return seen().value === 'جديد'` }
                ],
                bad: [
                  { why: "شال الـ key: ملحوظة واحدة للتلاتة", code: R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
function Note({ branch }) {
  const [text, setText] = useState('')
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return <main>{branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}<Note branch={branch} /></main>
}` },
                  { why: "كل حفظ بيمسح ملحوظات باقي الفروع", code: R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [notes, setNotes] = useState({})
  return <main>{branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}<p><label>ملحوظة {branch}: <input value={notes[branch] ?? ''} onChange={e => setNotes({ [branch]: e.target.value })} /></label></p></main>
}` },
                  { why: "خانات كتير باينة مع بعض", code: R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
function Note({ branch }) {
  const [text, setText] = useState('')
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  return <main>{branches.map(name => <button key={name}>{name}</button>)}{branches.map(name => <Note key={name} branch={name} />)}</main>
}` }
                ],
                also: [R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
function Note({ branch }) {
  const [text, setText] = useState('')
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return <main>{branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}{branches.map(name => <div key={name} hidden={name !== branch}><Note branch={name} /></div>)}</main>
}`, R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
function Note({ branch }) {
  const [notes, setNotes] = useState({})
  return <p><label>ملحوظة {branch}: <input value={notes[branch] ?? ''} onChange={e => setNotes(old => ({ ...old, [branch]: e.target.value }))} /></label></p>
}
export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return <main>{branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}<Note branch={branch} /></main>
}`] },
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

const branches = ['النخيل', 'ورد', 'خطوة']

function Note({ branch, text, onText }) {
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => onText(e.target.value)} /></label></p>
}

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [notes, setNotes] = useState({})
  return (
    <main>
      {branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}
      <Note
        key={branch}
        branch={branch}
        text={notes[branch] ?? ''}
        onText={text => setNotes({ ...notes, [branch]: text })}
      />
    </main>
  )
}
~~~

- الكلام عايش في [[App]]، و [[App]] مبيتشالش. [[Note]] تروح وتيجي براحتها.
- **[[setNotes({ [branch]: text })]]** من غير [[...notes]] بيمسح ملحوظات الفروع التانية.
- **[[?? '']]:** أول مرة مفيش مفتاح للفرع، والخانة عايزة نص مش [[undefined]].
- ليه الـ [[key]] لسه موجود؟ النص مبقاش محتاجه. بس أول ما [[Note]] ياخد state تانية (محرر مفتوح مثلًا) هتختلط بين الفروع من غيره.` }
          ],
          sol: R`من غير [[key]] الكلام بيفضل والاسم بس يتغير: نفس المكان ونفس النوع. ولما رجّعته ورجعت للنخيل لقيت الخانة فاضية: [[Note]] القديمة اتشالت من الشجرة بذاكرتها. الحل في قسم ٥.`,
          ref: [{ t: "React: Preserving and Resetting State", url: "https://react.dev/learn/preserving-and-resetting-state" }, { t: "React: static-components", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components" }, { t: "React: component-hook-factories", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/component-hook-factories" }]
        }
      ]
    }
]);
