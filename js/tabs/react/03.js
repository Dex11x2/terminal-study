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
                  { say: R`فاتورة تانية جنبها بحسابها هي: [[120]]`, run: R`const b = await render('Bill', { lines: [{ id: 'a', name: 'أ', price: 50 }, { id: 'b', name: 'ب', price: 70 }] }); return /(^|\D)120(\D|$)/.test(b.textContent)` },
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
- **حل بيعدّي الشروط ومش سليم:** تسيب [[total]] برّه وتكتب [[total = 0]] أول الدالة. الشاشة بتطلع صح، بس فاتورتين بيكتبوا في نفس المتغير، والـ lint بيقول [[Cannot reassign variables declared outside]].` },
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
                  { say: R`كتبت «أشعة»: العدّاد بيقول [[4]]، ومسحت حرف فبقى [[3]]`, run: R`if (!$('input') || !$('#count')) return false; await type('input', 'أشعة'); if (!/(^|\D)4(\D|$)/.test(text('#count'))) return false; await type('input', 'أشع'); return /(^|\D)3(\D|$)/.test(text('#count'))` },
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
