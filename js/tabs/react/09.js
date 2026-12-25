// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "منطق مشترك: reducer و context و custom hooks",
      l: 1,
      n: "هتطلّع المنطق من الـ component، وتوصّله لأي مكان في الشجرة، وتعمل hooks تتستخدم في كذا شاشة.",
      items: [
        {
          cmd: "useReducer",
          title: "state ليها قواعد انتقال: حطها كلها في دالة واحدة",
          learn: R`تنقل قواعد الـ state من كذا handler لدالة واحدة، وتعرف سبب كل عطل بيقابل الناس معاها، وإمتى [[useState]] أحسن.`,
          out: R`حجز فيه كذا زرار بيغيّروا الخدمة، ومستحيل واحد فيهم يسيب ميعاد الخدمة القديمة.`,
          pre: [{ to: "react/immutable updates", why: R`[[...]] وبعدها اللي اتغير` }, { to: "react/pure components", why: R`دالة نقية، و Strict Mode بينادي مرتين` }, { to: "react/visual states", why: R`حالة واحدة بدل كذا [[true]] و [[false]]` }],
          desc: R`لما كذا حدث بيغيّروا نفس الـ state بقواعد، القواعد بتتكرر في كل handler، وواحد بينساها. [[useReducer]] بتجمعها في دالة واحدة: الـ handler يقول «حصل إيه»، والدالة تقرر الـ state تبقى إيه.`,
          example: R`import { useReducer } from 'react'

const first = { minutes: 20, isRunning: false }

function breakReducer(state, action) {
  switch (action.type) {
    case 'added':
      return state.isRunning ? state : { ...state, minutes: state.minutes + action.minutes }
    case 'started':
      return { ...state, isRunning: true }
    case 'reset':
      return first
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export default function Break() {
  const [state, dispatch] = useReducer(breakReducer, first)

  return (
    <main>
      <h3>استراحة {state.minutes} دقيقة {state.isRunning && '(بدأت)'}</h3>
      <button onClick={() => dispatch({ type: 'added', minutes: 5 })}>زوّد 5</button>{' '}
      <button onClick={() => dispatch({ type: 'started' })}>ابدأ</button>{' '}
      <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
    </main>
  )
}`,
          try: R`ابدأ الاستراحة، ودوس «زوّد 5»: مفيش حاجة بتحصل، والزرار ميعرفش ليه. وبعدها غيّر [['added']] في الزرار لـ [['add']] ودوس.`,
          flag: "script",
          deep: {
            why: R`كل زرار جديد بيغيّر الـ state محتاج يفتكر كل القواعد. مع reducer، الزرار الجديد سطر، والقواعد موجودة أصلًا.`,
            how: R`[[dispatch]] بتحط الـ action في طابور وتطلب رسمة. وقت الرسمة React بتنادي الـ reducer بالـ state الحالية وكل action بالترتيب، واللي يرجع آخر مرة هو الـ state الجديدة. عشان كده الـ reducer بيشتغل وقت الرسم، ولازم يبقى نقي زي الـ component.`,
            when: R`كذا حدث بيغيّروا نفس الـ object بقواعد، أو باج بيتكرر من [[set]] ناقصة.`,
            mistakes: R`تعدّل في القديم، أو تنسى [[...]] أو [[return]]، أو تغلط في اسم الحدث (قسم ٣). و fetch أو [[Date.now()]] جواه (قسم ٢). وتستخدمه لقيمة واحدة ملهاش قواعد (قسم ٤).`
          },
          teach: R`## المشكلة: قاعدة واحدة، وزرار نسيها

كل خدمة ليها مواعيدها، فتغيير الخدمة لازم يفضّي الميعاد. اختار «تنضيف»، وبعدها 11:00، وبعدها دوس «زي المرة اللي فاتت»:

~~~react 170 App.jsx
import { useState } from 'react'

export default function App() {
  const [service, setService] = useState('كشف')
  const [time, setTime] = useState('')
  const [people, setPeople] = useState(1)

  function handleService(next) {
    setService(next)
    setTime('')
  }

  function handleLast() {
    setService('متابعة')
    setPeople(2)
  }

  return (
    <main>
      <button onClick={() => handleService('كشف')}>كشف</button>{' '}
      <button onClick={() => handleService('تنضيف')}>تنضيف</button>{' '}
      <button onClick={() => setTime('11:00')}>11:00</button>{' '}
      <button onClick={handleLast}>زي المرة اللي فاتت</button>
      <h3>{service}، {time || 'من غير ميعاد'}، {people} فرد</h3>
    </main>
  )
}
~~~

بقت «متابعة، 11:00»، والميعاد ده بتاع التنضيف. القاعدة مكتوبة في [[handleService]]، واللي كتب [[handleLast]] ميعرفش عنها حاجة. والزرار اللي بعده هينساها هو كمان.

---

## ١. من [[set]] لـ [[dispatch]] في ٣ خطوات

### الـ handler يقول حصل إيه

بدل «غيّر الخدمة، وفضّي الميعاد»، يقول «اختار خدمة»:

~~~jsx
dispatch({ type: 'picked_service', service: 'تنضيف' })
dispatch({ type: 'repeated_last' })
~~~

الـ object ده اسمه **action**. [[type]] بيقول حصل إيه، ومعاه أقل بيانات محتاجينها.

### الـ reducer يقرر

دالة برّه الـ component، بتاخد الـ state الحالية والـ action، وترجّع الـ state الجديدة:

~~~js
function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, time: '' }
    case 'picked_time':
      return { ...visit, time: action.time }
    case 'repeated_last':
      return { service: 'متابعة', time: '', people: 2 }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

### [[useReducer]] مكان [[useState]]

بتاخد الدالة وأول قيمة، وترجّع الـ state ومعاها [[dispatch]]:

~~~react 170 App.jsx
import { useReducer } from 'react'
import { firstVisit, visitReducer } from './visit'

export default function App() {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  function handleService(service) {
    dispatch({ type: 'picked_service', service })
  }

  return (
    <main>
      <button onClick={() => handleService('كشف')}>كشف</button>{' '}
      <button onClick={() => handleService('تنضيف')}>تنضيف</button>{' '}
      <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>{' '}
      <button onClick={() => dispatch({ type: 'repeated_last' })}>زي المرة اللي فاتت</button>
      <h3>{visit.service}، {visit.time || 'من غير ميعاد'}، {visit.people} فرد</h3>
    </main>
  )
}
//// visit.js
export const firstVisit = { service: 'كشف', time: '', people: 1 }

export function visitReducer(visit, action) {
  console.log(action.type, action)
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, time: '' }
    case 'picked_time':
      return { ...visit, time: action.time }
    case 'repeated_last':
      return { service: 'متابعة', time: '', people: 2 }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

عيد نفس الخطوات: الميعاد بيفضى. وسطر [[console.log]] واحد بيحكي كل اللي حصل، وبالترتيب.

---

## ٢. قاعدتين للـ reducer الكويس

### حدث واحد لكل حركة من المستخدم

«من الأول» بتفضّي ٣ خانات؟ ابعت [[{ type: 'reset' }]] واحدة، مش ٣ أحداث. سجل الأحداث لازم يتقري زي حكاية: اختار خدمة، اختار ميعاد، رجع للأول.

### نقي: بيحسب وبس

الـ reducer بيشتغل وقت الرسم، زي الـ component. فمفيش جواه [[fetch]] ولا [[alert]] ولا رقم عشوائي: دول مكانهم الـ handler. جرّب واحد بيعدّل، و Strict Mode شغال. دوس مرة واحدة:

~~~react 130 strict App.jsx
import { useReducer } from 'react'

function listReducer(list, action) {
  if (action.type === 'added') {
    list.push(action.name)
    return [...list]
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export default function App() {
  const [list, dispatch] = useReducer(listReducer, ['كشف'])
  return (
    <main>
      <button onClick={() => dispatch({ type: 'added', name: 'تنضيف' })}>ضيف تنضيف</button>
      <p>{list.join('، ')}</p>
    </main>
  )
}
~~~

اتنين «تنضيف» من دوسة. Strict Mode نادى الـ reducer مرتين، والمرة التانية لقت القايمة متعدّلة. بدّل السطرين بـ [[return [...list, action.name]]]: بينادي مرتين برضه، والنتيجة واحدة. (في الـ build بينادي مرة، فالغلطة كانت هتستخبى.)

---

## ٣. ٣ أعطال، وسببهم

الـ reducer ده فيه التلاتة. دوس كل زرار، وبص على السطر اللي تحت:

~~~react 190 App.jsx
import { useReducer } from 'react'

const first = { service: 'كشف', time: '', people: 1 }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_time':
      visit.time = action.time
      return visit
    case 'picked_people':
      return { people: action.people }
    case 'reset':
      visit = first
      break
  }
}

export default function App() {
  const [visit, dispatch] = useReducer(visitReducer, first)

  return (
    <main>
      <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>١: الميعاد</button>{' '}
      <button onClick={() => dispatch({ type: 'picked_people', people: 2 })}>٢: فردين</button>{' '}
      <button onClick={() => dispatch({ type: 'reset' })}>٣: من الأول</button>
      <pre>{JSON.stringify(visit) ?? 'undefined'}</pre>
    </main>
  )
}
~~~

### الشاشة متغيرتش

[[visit.time = …]] وبعدها [[return visit]]: نفس الـ object. React قارنت بـ [[Object.is]]، وقالت مفيش جديد. رجّع نسخة: [[{ ...visit, time: action.time }]].

### خانة بقت [[undefined]]

دوس ٢: الخدمة اختفت، لأن الـ object الجديد فيه [[people]] بس. [[...visit]] لازم تبقى أول حاجة في كل [[case]].

### الـ state كلها بقت [[undefined]]

دوس ٣. [[case]] من غير [[return]]، فالدالة رجّعت [[undefined]]. واسم حدث مكتوب غلط بيعمل نفس الشكل. في صفحة بتعرض [[visit.service]] الشاشة بتفضى:

~~~text الـ Console
TypeError: Cannot read properties of undefined (reading 'service')
~~~

الرسالة عن الصفحة، والغلطة في الـ reducer. عشان كده آخر سطر فيه [[throw]]: يقول اسم الحدث على طول.

---

## ٤. ولا [[useState]]؟

| | [[useState]] | [[useReducer]] |
|---|---|---|
| الكود | أقل في الأول | reducer وأحداث، وبيكسب لما الـ handlers تكتر |
| باج في الـ state | تدوّر على كل [[set]] | سطر [[console.log]] في الـ reducer |
| الاختبار | عن طريق الشاشة | دالة عادية: قيمة وحدث، ونتيجة |

[[const [isOpen, setIsOpen] = useState(false)]] بـ reducer تبقى ١٠ سطور من غير ولا قاعدة. سيبها. وتقدر تستخدم الاتنين في نفس الـ component.

---

## ٥. state مستحيلة، من غير ما حد يفتكر

في «visual states» كان ممكن رسالة الغلط تفضل ظاهرة بعد ما الحجز نجح. كل handler لازم يفتكر يمسحها. في reducer، النقلة سطر واحد:

~~~js
case 'sent':
  return { ...state, status: 'sent', error: null }
~~~

وأي حدث مش وقته يترفض هنا كمان: [[if (state.status !== 'sending') return state]]. نفس الـ object يعني «مفيش تغيير».

---

## الخلاصة

- الـ handler يقول حصل إيه. الـ reducer يقرر النتيجة.
- نسخة جديدة فيها [[...]] و [[return]] في كل [[case]]، و [[throw]] في الآخر.
- قواعد بين كذا خانة؟ reducer. قيمة لوحدها؟ [[useState]].

---

## للرجوع: من جوه، والباقي

### [[useReducer(reducer, initialArg, init?)]]

بترجّع [[[state, dispatch]]]. ومن غير [[init]]، أول state هي [[initialArg]]. ومعاها، [[init(initialArg)]].

~~~jsx
const [visit, dispatch] = useReducer(visitReducer, branch, createVisit)   // مرة واحدة
const [visit, dispatch] = useReducer(visitReducer, createVisit(branch))   // مع كل رسمة، والنتيجة بتترمي
~~~

طبعنا سطر جوه [[createVisit]]، وكتبنا ٣ حروف في خانة جنبها: الأول طبع مرة، والتاني ٤. ابعت الدالة نفسها، من غير [[()]]. و Strict Mode بينادي [[init]] كمان مرتين في التطوير.

### [[dispatch(action)]]

- ثابتة: نفس الدالة في كل رسمة.
- مش بترجّع حاجة. وكذا [[dispatch]] في نفس الدوسة رسمة واحدة.
- الـ action أي قيمة، والعادة object فيه [[type]].

### بعت الحدث، ولسه بقرا القيمة القديمة

~~~js
const action = { type: 'picked_people', people: 2 }
dispatch(action)
console.log(visit.people)                        // 1
console.log(visitReducer(visit, action).people)  // 2
~~~

زي [[set]] بالظبط: القيمة الجديدة في الرسمة الجاية. محتاجها دلوقتي؟ احسبها بالـ reducer نفسه.

### [[Too many re-renders]]

~~~text
Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.
~~~

حدث بيتبعت وقت الرسم. وغالبًا دي: [[onClick={dispatch({ type: 'reset' })}]]. ناقصها [[() =>]].

### ليه اسمه reducer؟

من [[reduce]] بتاعة الـ arrays: بتاخد «اللي وصلنا له» والعنصر اللي بعده، وترجّع اللي وصلنا له جديد. والـ reducer بتاعك بيشتغل معاها زي ما هو:

~~~js
const actions = [
  { type: 'picked_service', service: 'تنضيف' },
  { type: 'picked_time', time: '11:00' },
]
actions.reduce(visitReducer, firstVisit)
// { service: 'تنضيف', time: '11:00', people: 1 }
~~~

### بـ Immer: [[useImmerReducer]]

من [[use-immer]] (درس «immer»). [[draft]] بتتعدّل، ومفيش [[...]] ولا [[return]] للنسخة:

~~~js
case 'picked_service':
  draft.service = action.service
  draft.time = ''
  break
~~~`,
          lines: [
            R`هات [[useReducer]] من React.`,
            R`أول state، برّه الـ component.`,
            R`كل القواعد في دالة واحدة.`,
            R`شوف حصل إيه.`,
            R`حد عايز يزوّد وقت.`,
            R`بدأت؟ نفس الـ state. مبدأتش؟ نسخة بدقايق أكتر.`,
            R`حد بدأ الاستراحة.`,
            R`نسخة فيها [[isRunning]] بس اللي اتغيرت.`,
            R`حد رجّعها للأول.`,
            R`حدث واحد بيرجّع كل الخانات.`,
            R`قفلة الـ [[switch]].`,
            R`اسم حدث غلط يبان على طول.`,
            R`قفلة الـ reducer.`,
            R`الـ component بيعرض وبيبعت أحداث.`,
            R`الـ state، ومعاها [[dispatch]].`,
            R`من هنا اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين الباقي.`,
            R`بيقرا الاتنين من نفس الـ object.`,
            R`حدث، ومعاه الرقم اللي الـ reducer محتاجه.`,
            R`حدث من غير بيانات زيادة.`,
            R`الزرار ميعرفش فيه كام خانة هترجع.`,
            R`قفلة [[main]].`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**توقّع قبل ما تشغّل.** اكتب الـ state بعد كل حدث من الخمسة، وعلّم على الحدث اللي مش هيغيّر حاجة على الشاشة. (من قسم ١ و ٥)

~~~js
const first = { waiting: 1, last: 20 }

function hallReducer(hall, action) {
  switch (action.type) {
    case 'called':
      return hall.waiting === 0 ? hall : { waiting: hall.waiting - 1, last: hall.last + 1 }
    case 'joined':
      return { ...hall, waiting: hall.waiting + 1 }
    case 'closed':
      return { ...hall, waiting: 0 }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

const events = ['called', 'called', 'joined', 'closed', 'joined']
~~~`,
              done: R`٥ سطور، وعلامة على واحد.`,
              sol: R`الصق ده تحت الكود، وشغّله بـ [[node]] أو في الـ Console:

~~~js
let hall = first
for (const type of events) {
  const next = hallReducer(hall, { type })
  console.log(type, next, next === hall ? 'نفس الـ object' : '')
  hall = next
}
~~~

~~~text الناتج
called { waiting: 0, last: 21 }
called { waiting: 0, last: 21 } نفس الـ object
joined { waiting: 1, last: 21 }
closed { waiting: 0, last: 21 }
joined { waiting: 1, last: 21 }
~~~

التاني هو اللي مفيش بعده تغيير: القايمة فاضية، فالـ reducer رجّع [[hall]] نفسها. لو كتبت [[{ ...hall }]] بدلها، الأرقام هي هي، بس React هتشوف object جديد وترسم من غير لازمة.

**الغلطة الشائعة:** تحسب [[last]] من الأول مع كل حدث. الـ reducer بياخد اللي وصلنا له، مش [[first]].` },
            { lvl: "تطبيق", t: R`**٣ [[useState]]، وقاعدة اتنست.** قفل الشباك بيفضّي المستنيين، و«استراحة الغدا» بتقفل وتسيبهم. و«خدمنا واحد» والقايمة فاضية بتطلع سالب. انقل القواعد لـ [[deskReducer]] في [[desk.js]]، بأربع أحداث: [[arrived]] و [[served]] و [[closed]] و [[opened]]. (من قسم ١)`,
              done: R`دوس «استراحة الغدا» وفيه ٢ مستنيين: صفر. و«خدمنا واحد» والقايمة فاضية: ولا رقم بيتحرك.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  const [waiting, setWaiting] = useState(0)
  const [served, setServed] = useState(0)

  function handleArrive() {
    if (isOpen) setWaiting(waiting + 1)
  }

  function handleServe() {
    setWaiting(waiting - 1)
    setServed(served + 1)
  }

  function handleClose() {
    setIsOpen(false)
    setWaiting(0)
  }

  return (
    <main>
      <h3>الشباك {isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {waiting}، اتخدم: {served}</p>
      <button onClick={handleArrive}>جه واحد</button>{' '}
      <button onClick={handleServe}>خدمنا واحد</button>{' '}
      <button onClick={handleClose}>اقفل</button>{' '}
      <button onClick={() => setIsOpen(false)}>استراحة الغدا</button>{' '}
      <button onClick={() => setIsOpen(true)}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

// اكتب deskReducer هنا
export function deskReducer(desk, action) {
  return desk
}`,
                checks: [
                  { say: R`٣ جم، وواحد اتخدم: مستني 2، اتخدم 1`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); for (let i = 0; i < 3; i++) await click(b('جه')); await click(b('خدمنا')); return has(2, 1)` },
                  { say: R`«استراحة الغدا» بتقفل، وبتفضّي المستنيين`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); await click(b('جه')); await click(b('جه')); await click(b('الغدا')); return line().includes('مقفول') && has(0, 0)` },
                  { say: R`والشباك مقفول محدش بيدخل، ولما يفتح يدخلوا`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); await click(b('اقفل')); await click(b('جه')); if (!has(0, 0)) return false; await click(b('افتح')); await click(b('جه')); return line().includes('مفتوح') && has(1, 0)` },
                  { say: R`«خدمنا واحد» والقايمة فاضية: مفيش حاجة تتغير`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); await click(b('خدمنا')); return has(0, 0)` },
                  { say: R`[[deskReducer]] بترجّع نسخة، ومبتعدّلش في القديم`, run: R`const { deskReducer: r } = exports('desk'); const old = { isOpen: true, waiting: 5, served: 2 }; const all = ['arrived', 'served', 'closed'].map(type => r(old, { type })); return JSON.stringify(old) === '{"isOpen":true,"waiting":5,"served":2}' && all[0]?.waiting === 6 && all[1]?.waiting === 4 && all[1]?.served === 3 && all[2]?.waiting === 0 && all[2]?.served === 2` },
                  { say: R`زراير الصفحة بتشتغل من [[deskReducer]]`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); const m = exports('desk'), real = m.deskReducer, seen = []; m.deskReducer = (s, a) => { seen.push(a.type); return real(s, a) }; await click(b('افتح')); await click(b('جه')); await click(b('خدمنا')); await click(b('الغدا')); return ['arrived', 'served', 'closed'].every(t => seen.includes(t))` }
                ],
                bad: [
                  { why: "reducer مكتوب ومحدش بيستخدمه", code: R`import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  const [waiting, setWaiting] = useState(0)
  const [served, setServed] = useState(0)

  function handleArrive() {
    if (isOpen) setWaiting(waiting + 1)
  }

  function handleServe() {
    if (waiting === 0) return
    setWaiting(waiting - 1)
    setServed(served + 1)
  }

  function handleClose() {
    setIsOpen(false)
    setWaiting(0)
  }

  return (
    <main>
      <h3>الشباك {isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {waiting}، اتخدم: {served}</p>
      <button onClick={handleArrive}>جه واحد</button>{' '}
      <button onClick={handleServe}>خدمنا واحد</button>{' '}
      <button onClick={handleClose}>اقفل</button>{' '}
      <button onClick={handleClose}>استراحة الغدا</button>{' '}
      <button onClick={() => setIsOpen(true)}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "قفل من غير ما يفضّي", code: R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "بيعدّل في القديم وبعدها ينسخ", code: R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      if (desk.isOpen) desk.waiting++
      return { ...desk }
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "بيطلع سالب", code: R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` }
                ],
                also: [R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  const { type } = action
  if (type === 'arrived') return { ...desk, waiting: desk.waiting + (desk.isOpen ? 1 : 0) }
  if (type === 'served' && desk.waiting === 0) return desk
  if (type === 'served') return { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
  if (type === 'closed') return { ...desk, isOpen: false, waiting: 0 }
  if (type === 'opened') return { ...desk, isOpen: true }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                  R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button disabled={!desk.isOpen} onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button disabled={desk.waiting === 0} onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

- الزرارين بيبعتوا نفس الحدث [[closed]]. مبقاش فيه مكان تتنسي فيه القاعدة.
- السالب اتمنع في [[served]]، مش في الزرار: أي زرار جديد هيبعتها محمي.
- **الغلطة الشائعة:** تكتب الـ reducer، وتسيب الصفحة على الـ [[useState]] القديمة. بيبان إنه شغال، وفيه نسختين من القواعد.
- غلطة تانية: [[desk.waiting++]] وبعدها [[{ ...desk }]]. النسخة اتاخدت بعد ما القديم اتعدّل.` },
            { lvl: "تطبيق", t: R`**reducer فيه ٣ أغلاط، والصفحة فيها واحدة.** «ضيف هبة» بتضيف اتنين، و«وصل» مبيعملش حاجة، و«اللي وصلوا بس» بتوقّع الصفحة، و«امسح» كمان. لاقي سبب كل واحد. (من قسم ٢ و ٣)`,
              done: R`الأربع زراير شغالين، والـ reducer مفيهوش سطر بيعدّل في [[hall]]. وحدث اسمه غلط بيقول اسمه في الـ Console.`,
              work: { react: true, h: 230, file: "App.jsx", strict: true,
                start: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'remove', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      hall.people.push({ id, name: action.name, isHere: false })
      return { ...hall }
    }
    case 'arrived':
      hall.people.find(p => p.id === action.id).isHere = true
      return hall
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { onlyHere: !hall.onlyHere }
  }
}`,
                checks: [
                  { say: R`«ضيف هبة» بتضيف واحدة`, run: R`await click($$('button')[0]); return $$('li').length === 3 && $$('li')[2].textContent.includes('هبة')` },
                  { say: R`«وصل» جنب كريم بيكتب «(وصل)»`, run: R`await click($$('li')[1].querySelectorAll('button')[0]); return $$('li')[1].textContent.includes('(وصل)')` },
                  { say: R`«اللي وصلوا بس»: سلمى بس، ودوسة تانية ترجّع الكل`, run: R`await click($$('button')[1]); const one = $$('li').length === 1 && $$('li')[0].textContent.includes('سلمى'); await click($$('button')[1]); return one && $$('li').length === 2` },
                  { say: R`«امسح» جنب سلمى بيمسحها هي`, run: R`await click($$('li')[0].querySelectorAll('button')[1]); return $$('li').length === 1 && $$('li')[0].textContent.includes('كريم')` },
                  { say: R`الـ reducer مبيعدّلش في اللي بياخده`, run: R`const { hallReducer: r } = exports('hall'), old = { onlyHere: true, people: [{ id: 5, name: 'منى', isHere: false }, { id: 9, name: 'عمر', isHere: false }] }, was = JSON.stringify(old); const a = r(old, { type: 'added', name: 'سيف' }), b = r(old, { type: 'arrived', id: 9 }); return JSON.stringify(old) === was && a.people.length === 3 && new Set(a.people.map(p => p.id)).size === 3 && a.onlyHere === true && b.people[1].isHere && !b.people[0].isHere` },
                  { say: R`حدث اسمه غلط بيرمي رسالة فيها اسمه`, run: R`const { hallReducer: r, firstHall } = exports('hall'); let said = ''; try { r(firstHall, { type: 'zzz' }) } catch (e) { said = e.message } return said.includes('zzz')` }
                ],
                bad: [
                  { why: "بينسخ الـ array بعد ما عدّل فيها", code: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      hall.people.push({ id, name: action.name, isHere: false })
      return { ...hall, people: [...hall.people] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "نسخ الـ array، والشخص نفسه اتعدّل", code: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => {
        if (p.id === action.id) p.isHere = true
        return p
      }) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "«اللي وصلوا بس» من غير [[...hall]]، والقايمة من الأول", code: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'remove':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...firstHall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "حدث غلط بيعدّي ساكت", code: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  return hall
}` }
                ],
                also: [R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'remove', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'remove':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                  R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
    default:
      throw Error('ايه ده؟ ' + action.type)
  }
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

| العرض | السبب | التصليح |
|---|---|---|
| هبة مرتين | [[push]] في القديم، و Strict Mode نادى مرتين | array جديدة بـ [[...]] |
| «وصل» ساكت | عدّل جوه الشخص، ورجّع نفس [[hall]] | [[map]] بنسخة للي اتغير |
| «اللي وصلوا بس» بيوقّع | [[people]] ضاعت من غير [[...hall]] | [[...hall]] الأول |
| «امسح» بيوقّع | الزرار بيبعت [[remove]]، والـ reducer مستني [[removed]] | نفس الاسم، و [[throw]] في الآخر |

**الغلطة الشائعة:** تصلّح «وصل» بـ [[{ ...hall }]] وتسيب [[isHere = true]]. الشاشة بتتحرك، والشخص القديم اتعدّل. لو فيه [[memo]] على الصف، مش هيترسم. (سطر [[added]] جواه [[const]]، فالـ [[case]] بتاعه بين [[{ }]].)` },
            { lvl: "تطبيق", t: R`**اختبر القواعد من غير شاشة.** في [[react-lab]] حط [[visit.js]] بتاع قسم ١ (من غير سطر [[console.log]])، واكتب [[visit.test.js]] بـ ٤ اختبارات: تغيير الخدمة بيفضّي الميعاد، والميعاد مبيلمسش الباقي، والقديم متعدّلش، وحدث مش معروف بيرمي اسمه. وبعدها اكسر الـ reducer ٤ مرات، وشوف مين بيقع. (من قسم ٤، ودرس «Vitest + Testing Library»)`,
              done: R`٤ خضر، وكل كسرة بتوقّع اختبار. رجّع الملف زي ما كان.`,
              sol: R`~~~js visit.test.js
import { expect, it } from 'vitest'
import { visitReducer } from './visit'

const visit = { service: 'كشف', time: '11:00', people: 2 }

it('خدمة جديدة بتفضّي الميعاد', () => {
  const next = visitReducer(visit, { type: 'picked_service', service: 'تنضيف' })
  expect(next).toEqual({ service: 'تنضيف', time: '', people: 2 })
})

it('الميعاد مبيلمسش الباقي', () => {
  const next = visitReducer(visit, { type: 'picked_time', time: '4:00' })
  expect(next).toEqual({ service: 'كشف', time: '4:00', people: 2 })
})

it('القديم زي ما هو', () => {
  visitReducer(visit, { type: 'picked_service', service: 'تنضيف' })
  visitReducer(visit, { type: 'picked_time', time: '4:00' })
  expect(visit).toEqual({ service: 'كشف', time: '11:00', people: 2 })
})

it('حدث مش معروف بيقول اسمه', () => {
  expect(() => visitReducer(visit, { type: 'pick_time' })).toThrow('pick_time')
})
~~~

~~~text npx vitest run src/visit.test.js
 ✓ src/visit.test.js (4 tests)

 Test Files  1 passed (1)
      Tests  4 passed (4)
~~~

الكسر، واللي وقع:

| الكسر | وقع |
|---|---|
| شيل [[time: '']] من [[picked_service]] | خدمة جديدة بتفضّي الميعاد |
| شيل [[...visit]] من [[picked_time]] | الميعاد مبيلمسش الباقي |
| [[visit.time = action.time]]، و [[return visit]] | القديم زي ما هو |
| شيل [[throw]] | حدث مش معروف بيقول اسمه |

مفيش [[render]] ولا شاشة: قيمة وحدث، ونتيجة. والكائن اللي كله خانات بيتقارن بـ [[toEqual]]، فالخانة الناقصة بتبان لوحدها.

**الغلطة الشائعة:** تقارن [[next.service]] بس. كسرة [[...visit]] كانت هتعدّي.` },
            { lvl: "تطبيق", t: R`**مسودة لكل فرع.** بتكتب رسالة للنخيل، وتفتح ورد، وترجع: اللي كتبته راح. خلّي كل فرع يفتكر مسودته، و«ابعت» تفضّي مسودة الفرع المفتوح بس. الـ component كله زي ما هو، ما عدا سطر [[text]]. (من قسم ١)`,
              done: R`اكتب في التلاتة، ولف عليهم: كل واحد بكلامه. وابعت في ورد: النخيل لسه فيها كلامها.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.text

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', text: '' }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch, text: '' }
    case 'edited':
      return { ...state, text: action.text }
    case 'sent':
      return { ...state, text: '' }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                checks: [
                  { say: R`فرع جديد خانته فاضية، والعنوان بيقول اسمه`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; await type('input', 'أهلًا'); await go('ورد'); return val() === '' && text('label').includes('ورد')` },
                  { say: R`ارجع للنخيل: كلامه موجود`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; await type('input', 'أهلًا يا نخيل'); await go('ورد'); await type('input', 'أهلًا يا ورد'); await go('النخيل'); const a = val(); await go('ورد'); return a === 'أهلًا يا نخيل' && val() === 'أهلًا يا ورد'` },
                  { say: R`«ابعت» بتفضّي الفرع المفتوح بس`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; await type('input', 'واحد'); await go('ورد'); await type('input', 'اتنين'); await go('ابعت'); const a = val(); await go('النخيل'); return a === '' && val() === 'واحد'` },
                  { say: R`الـ reducer مبيعدّلش في القديم`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; const m = exports('drafts'), real = m.draftReducer; let bad = false; m.draftReducer = (s, a) => { const was = JSON.stringify(s), n = real(s, a); if (JSON.stringify(s) !== was) bad = true; return n }; await go('خطوة'); await type('input', 'ab'); await go('ورد'); await type('input', 'c'); await go('خطوة'); return !bad && val() === 'ab'` },
                  { say: R`مسح المسودة بيفضل ممسوح`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; await type('input', 'واحد'); await type('input', ''); await go('ورد'); await go('النخيل'); return val() === ''` }
                ],
                bad: [
                  { why: "بيمسح مسودات الباقي", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: { [state.branch]: action.text } }
    case 'sent':
      return { ...state, drafts: { ...state.drafts, [state.branch]: '' } }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "بيعدّل جوه [[drafts]] القديمة", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      state.drafts[state.branch] = action.text
      return { ...state }
    case 'sent':
      return { ...state, drafts: { ...state.drafts, [state.branch]: '' } }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "شال المسح بس: نفس الكلام في كل فرع", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.text

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', text: '' }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, text: action.text }
    case 'sent':
      return { ...state, text: '' }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "«ابعت» بتفضّي الكل", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: { ...state.drafts, [state.branch]: action.text } }
    case 'sent':
      return { ...state, drafts: {} }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` }
                ],
                also: [R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch]

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: { النخيل: '', ورد: '', خطوة: '' } }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: { ...state.drafts, [state.branch]: action.text } }
    case 'sent':
      return { ...state, drafts: { ...state.drafts, [state.branch]: '' } }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                  R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts.find(d => d.branch === state.branch)?.text ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: [] }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: [...state.drafts.filter(d => d.branch !== state.branch), { branch: state.branch, text: action.text }] }
    case 'sent':
      return { ...state, drafts: state.drafts.filter(d => d.branch !== state.branch) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: { ...state.drafts, [state.branch]: action.text } }
    case 'sent':
      return { ...state, drafts: { ...state.drafts, [state.branch]: '' } }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

- [[[state.branch]: action.text]] بيكتب في الخانة اللي **اسمها** قيمة [[state.branch]].
- مستويين، فنسختين: [[...state]] و [[...state.drafts]].
- ولا handler اتغير. الصفحة بتقول «اتكتب كذا»، والمكان اللي بيتخزّن فيه شغل الـ reducer.
- **الغلطة الشائعة:** [[state.drafts[state.branch] = …]] وبعدها [[{ ...state }]]. الشاشة صح، والـ [[drafts]] القديمة اتعدّلت.` },
            { lvl: "تحدي", t: R`**رد وصل بعد ما لغيت.** احجز، والغي على طول: بعد لحظة رقم بيظهر. ولو حجزت تاني بعد الإلغاء، رقم الطلب القديم ممكن ييجي مكان الجديد. صلّح [[sendReducer]] بس: الرد يتقبل لو لسه مستنيينه، ولو هو رد المحاولة دي. ومحاولة جديدة تمسح رسالة الغلط. (من قسم ٥)`,
              done: R`احجز والغي: ولا رقم. احجز والغي واحجز: 28، وبعد ثانية لسه 28.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  switch (action.type) {
    case 'submitted':
      return { ...state, status: 'sending', tryId: action.tryId }
    case 'cancelled':
      return { ...state, status: 'typing' }
    case 'got_number':
      return { ...state, status: 'sent', number: action.number }
    case 'failed':
      return { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}`,
                checks: [
                  { say: R`حجز عادي: «بنبعت…»، وبعدها الرقم لوحده`, run: R`await click('button'); const a = text().includes('بنبعت'); return a && await until(() => text('h3') === 'رقمك 27', 1200) && !text().includes('بنبعت')` },
                  { say: R`احجز والغي: مفيش رقم بييجي بعد كده`, run: R`await click($$('button')[0]); await click($$('button')[1]); await wait(900); return !$('h3') && !$$('button')[0].disabled` },
                  { say: R`احجز والغي واحجز: رقم التانية، والقديم مبيغطّيش`, run: R`await click($$('button')[0]); await click($$('button')[1]); await click($$('button')[0]); await wait(1000); return text('h3') === 'رقمك 28'` },
                  { say: R`ولو القديم وصل الأول: مستنيين التانية لسه`, run: R`const { answers } = exports('server'); answers[0].ms = 150; answers[1].ms = 500; await click($$('button')[0]); await click($$('button')[1]); await click($$('button')[0]); await wait(300); const early = !!$('h3'), busy = text().includes('بنبعت'); return !early && busy && await until(() => text('h3') === 'رقمك 28', 900)` },
                  { say: R`فشلت: الرسالة تظهر، ومحاولة جديدة تمسحها`, run: R`const { answers } = exports('server'); answers[0].ms = 60; answers[0].error = 'النت قطع'; await click($$('button')[0]); if (!await until(() => $('[role=alert]')?.textContent.includes('النت قطع'), 800)) return false; await click($$('button')[0]); const gone = !$('[role=alert]'); return gone && await until(() => text('h3') === 'رقمك 28', 900) && !$('[role=alert]')` },
                  { say: R`فشل قديم بعد الإلغاء مبيظهرش`, run: R`const { answers } = exports('server'); answers[0].ms = 100; answers[0].error = 'النت قطع'; await click($$('button')[0]); await click($$('button')[1]); await wait(250); return !$('[role=alert]') && !text().includes('بنبعت')` }
                ],
                bad: [
                  { why: "بيبص على الحالة بس: القديم بيعدّي وقت المحاولة التانية", code: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
  }
  if (state.status !== 'sending') return state

  switch (action.type) {
    case 'got_number':
      return { ...state, status: 'sent', number: action.number }
    case 'failed':
      return { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}` },
                  { why: "بيبص على الرقم بس: بعد الإلغاء بيظهر", code: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
  }
  if (action.tryId !== state.tryId) return state

  switch (action.type) {
    case 'got_number':
      return { ...state, status: 'sent', number: action.number }
    case 'failed':
      return { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}` },
                  { why: "رسالة الغلط بتفضل", code: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  switch (action.type) {
    case 'submitted':
      return { ...state, status: 'sending', tryId: action.tryId }
    case 'cancelled':
      return { ...state, status: 'typing' }
  }
  if (state.status !== 'sending' || action.tryId !== state.tryId) return state

  switch (action.type) {
    case 'got_number':
      return { ...state, status: 'sent', number: action.number }
    case 'failed':
      return { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}` },
                  { why: "الفشل القديم لسه بيعدّي", code: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
  }
  if (action.type === 'got_number' && (state.status !== 'sending' || action.tryId !== state.tryId)) return state

  switch (action.type) {
    case 'got_number':
      return { ...state, status: 'sent', number: action.number }
    case 'failed':
      return { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}` }
                ],
                also: [R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing', tryId: state.tryId + 1 }
  }
  if (state.status !== 'sending' || action.tryId !== state.tryId) return state

  switch (action.type) {
    case 'got_number':
      return { ...state, status: 'sent', number: action.number }
    case 'failed':
      return { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}`,
                  R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
  }
  const isMine = state.status === 'sending' && action.tryId === state.tryId
  if (action.type === 'got_number') return isMine ? { ...state, status: 'sent', number: action.number } : state
  if (action.type === 'failed') return isMine ? { ...state, status: 'failed', error: action.error } : state
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
  }
  if (state.status !== 'sending' || action.tryId !== state.tryId) return state

  switch (action.type) {
    case 'got_number':
      return { ...state, status: 'sent', number: action.number }
    case 'failed':
      return { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}
~~~

- **[[status]] لوحدها مش كفاية:** بعد الإلغاء والحجز من جديد، الحالة [[sending]] فعلًا، والرد اللي وصل بتاع الطلب الأول.
- **[[tryId]] لوحدها مش كفاية:** بعد الإلغاء مفيش محاولة جديدة، فالرقم لسه زي ما هو والرد بيعدّي.
- السطر في مكان واحد، قبل الحدثين اللي بييجوا من السيرفر. لو زاد تالت، محمي.
- **الغلطة الشائعة:** تعمل الفحص في [[handleSend]]. الدالة دي شايلة [[state]] بتاعة الرسمة اللي اتداست فيها، يعني قيمة قديمة.` }
          ],
          sol: R`القاعدة «مفيش زيادة بعد البداية» في الـ reducer: رجّع نفس الـ state، فالشاشة زي ما هي. ومع [['add']] الشاشة بتقف برسالة «حدث مش معروف: add». من غير [[throw]] كانت هتقف برضه، بس برسالة [[Cannot read properties of undefined]] من سطر تاني خالص.`,
          ref: [{ t: "React: useReducer", url: "https://react.dev/reference/react/useReducer" }, { t: "React: Extracting State Logic into a Reducer", url: "https://react.dev/learn/extracting-state-logic-into-a-reducer" }]
        },
        {
          cmd: "useContext",
          title: "وصّل قيمة لأي component في الشجرة من غير props",
          learn: R`توصّل قيمة لأي عمق من غير ما تعدّي على اللي في النص، وتعرف إمتى [[children]] أو props أحسن، وتلاقي ليه component مش شايف القيمة.`,
          out: R`اسم الموظف بيبان على كل زرار في الصالة، ومفيش component في النص يعرف عنه حاجة.`,
          pre: [{ to: "react/children", why: R`أول بديل قبل الـ context` }, { to: "react/lifting state up", why: R`الـ state بتطلع فوق لأقرب أب مشترك` }, { to: "react/React.memo", why: R`شفت هناك context بيرسم component ملفوف` }],
          desc: R`الـ context قيمة بيعرضها component فوق، وأي component تحته يقراها على طول، مهما كان عميق. مناسب لحاجة ناس كتير بعيد عن بعض محتاجاها: الموظف الحالي، أو الثيم، أو اللغة. والـ props لسه الاختيار الأول.`,
          example: R`import { createContext, useContext, useState } from 'react'

const Theme = createContext('light')

function Panel({ title }) {
  const theme = useContext(Theme)
  const style = theme === 'dark' ? { background: '#17323a', color: '#fff' } : { background: '#faf6ec' }
  return <section style={{ ...style, padding: 12, marginTop: 8 }}>{title}: {theme}</section>
}

export default function App() {
  const [theme, setTheme] = useState('light')

  return (
    <main>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>بدّل</button>
      <Panel title="برّه" />
      <Theme value={theme}>
        <Panel title="جوه" />
      </Theme>
    </main>
  )
}`,
          try: R`دوس «بدّل» مرتين: أنهي [[Panel]] بيتغير، وليه؟ وبعدها امسح [[value={theme}]] وبص على الاتنين وعلى الـ Console.`,
          flag: "script",
          deep: {
            why: R`قيمة محتاجها ١٠ components في أماكن بعيدة معناها prop بتعدّي على كل اللي في النص. وكل ما تنقل حاجة، تعدّل السلسلة كلها.`,
            how: R`الـ component اللي بينادي [[useContext]] بيدوّر لفوق في الشجرة على أقرب [[<Theme>]]، وياخد [[value]] بتاعتها. ولما [[value]] تتغير ([[Object.is]])، React بترسم كل اللي بيقروها تحتها. الـ context نفسه مفيهوش قيمة: هو اسم القناة بس.`,
            when: R`قيمة محتاجها ناس بعيد عن بعض، وبتتغير على مهلها.`,
            mistakes: R`تبدأ بيه قبل props و [[children]] (قسم ١). تفتكر إن القيمة الافتراضية بتتغير (قسم ٣). تقرا القيمة في نفس الـ component اللي بيعرضها (قسم ٥).`
          },
          teach: R`## المشكلة: prop بتعدّي على ناس مش محتاجينها

اسم الموظف لازم يبان على زرار النداء. عدّ كام مرة [[staff]] مكتوبة في الكود:

~~~react 180 App.jsx
import { useState } from 'react'

function Hall({ staff }) {
  return (
    <ul>
      <Row name="سلمى" staff={staff} />
      <Row name="كريم" staff={staff} />
    </ul>
  )
}

function Row({ name, staff }) {
  return <li>{name} <CallButton staff={staff} /></li>
}

function CallButton({ staff }) {
  return <button>نادي ({staff})</button>
}

export default function App() {
  const [staff, setStaff] = useState('هبة')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>
      <Hall staff={staff} />
    </main>
  )
}
~~~

[[Hall]] و [[Row]] مش بيستخدموها. بيوصّلوها وبس. اسمها prop drilling، ومع ٦ مستويات أي نقلة بتبقى شغل نص يوم.

---

## ١. قبل الـ context: props، وبعدها [[children]]

- **مستويين تلاتة؟** سيب الـ props. اللي يقرا الكود يشوف كل قيمة رايحة فين.
- **component في النص بيغلّف بس؟** خليه ياخد [[children]]. اللي معاه القيمة يكتب اللي محتاجها بنفسه:

~~~jsx
<Hall>
  <Row name="سلمى" action={<CallButton staff={staff} />} />
</Hall>
~~~

[[Hall]] و [[Row]] مبقوش يعرفوا [[staff]]. ده بيكفي في صفحات كتير. ولو القيمة محتاجها ١٠ أماكن بعيد عن بعض، هنا الـ context.

---

## ٢. ٣ خطوات

### اعمله في ملف لوحده

~~~js contexts.js
import { createContext } from 'react'

export const Staff = createContext('مفيش حد')
~~~

اللي بيعرض القيمة واللي بيقراها بيستوردوا نفس [[Staff]]. ملف لوحده، لأن الـ lint بيرفض [[export]] لـ context جنب component.

### اقراه من أي عمق

~~~jsx
const staff = useContext(Staff)
~~~

### اعرض القيمة من فوق

الـ context نفسه بيتكتب كـ component، والقيمة في [[value]]:

~~~react 180 App.jsx
import { useContext, useState } from 'react'
import { Staff } from './contexts'

function Hall() {
  return (
    <ul>
      <Row name="سلمى" />
      <Row name="كريم" />
    </ul>
  )
}

function Row({ name }) {
  return <li>{name} <CallButton /></li>
}

function CallButton() {
  const staff = useContext(Staff)
  return <button>نادي ({staff})</button>
}

export default function App() {
  const [staff, setStaff] = useState('هبة')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>
      <Staff value={staff}>
        <Hall />
      </Staff>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext('مفيش حد')
~~~

[[<Staff value={…}>]] ده اسمه **provider**. اللي في النص رجعوا نضاف.

---

## ٣. القيمة بتتغير إزاي؟

[['مفيش حد']] في [[createContext]] ثابتة: بتظهر لما مفيش provider فوق، ومفيش حاجة بتغيّرها. اللي بيتغير هو [[value]]. حط فيها state زي فوق، وكل [[setStaff]] بترسم كل اللي بيقروا.

واللي تحت عايز يغيّر؟ ابعتله دالة في نفس الـ context: [[value={{ staff, setStaff }}]]. (الـ object ده جديد كل رسمة، والدرس الجاي بيقيس تمنه.)

---

## ٤. جزء من الشجرة بقيمة تانية

القارئ بياخد **أقرب** provider فوقه. يعني تقدر تغيّر القيمة لجزء بس، من غير ما تلمس الباقي. وممكن component يقرا القيمة ويعرض غيرها للي جواه:

~~~react 230 App.jsx
import { createContext, useContext } from 'react'

const Level = createContext(1)

function Heading({ children }) {
  const level = useContext(Level)
  const Tag = 'h' + level
  return <Tag>{children} ({Tag})</Tag>
}

function Section({ children }) {
  const level = useContext(Level)
  return <Level value={level + 1}><section>{children}</section></Level>
}

export default function App() {
  return (
    <main>
      <Heading>عيادة النخيل</Heading>
      <Section>
        <Heading>الخدمات</Heading>
        <Section>
          <Heading>تنضيف</Heading>
        </Section>
      </Section>
    </main>
  )
}
~~~

نفس [[Heading]]، وكل واحد عرف مستواه من مكانه. انقل [[Section]] جوه التانية، والعناوين تتظبط لوحدها.

---

## ٥. «مش شايف القيمة»: ٣ أسباب، و٣ نواتج

توقّع كل سطر هيكتب إيه، وبعدها شغّل:

~~~react 200 App.jsx
import { createContext, useContext } from 'react'

const Staff = createContext('مفيش حد')

function Name({ from }) {
  return <p>{from}: {String(useContext(Staff))}</p>
}

function Desk() {
  const staff = useContext(Staff)
  return (
    <Staff value="هبة">
      <p>جوه نفس الـ component: {staff}</p>
      <Name from="ابن جواه" />
    </Staff>
  )
}

export default function App() {
  return (
    <main>
      <Name from="من غير provider" />
      <Staff><Name from="من غير value" /></Staff>
      <Desk />
    </main>
  )
}
~~~

### من غير provider: القيمة الافتراضية

«مفيش حد». ممكن تبقى قيمة مفيدة ([['light']])، وممكن تخبّي إنك نسيت الـ provider. لو ملهاش معنى، ابدأ بـ [[null]].

### provider من غير [[value]]: ‏[[undefined]]

لقى provider، فمبصش على الافتراضية. ونفس الشكل لو كتبت [[staff={…}]] بدل [[value]]. الـ Console بيقول:

~~~text الـ Console
The $__btvalue$__bt prop is required for the $__bt<Context.Provider>$__bt. Did you misspell it or forget to pass it?
~~~

### الـ provider جوه نفس الـ component

[[Desk]] شاف «مفيش حد»، وابنه شاف «هبة». [[useContext]] بتدوّر **فوق** الـ component، مش في الـ JSX اللي هو بيرجّعه. طلّع الـ provider للأب.

---

## ٦. يستاهل context؟

- **أيوه:** الثيم، والموظف الحالي، واللغة، والصفحة المفتوحة، و state محتاجها ناس كتير بعيد (الدرس الجاي).
- **لأ:** قيمة محتاجها أب وابنه. أو حاجة بتتغير مع كل حرف، وكل الصفحة بتقراها.
- **بيانات من سيرفر؟** ليها تحميل وغلط وتجديد، والـ context مبيعملش ولا واحدة. درس «useQuery».

---

## الخلاصة

- [[createContext]] في ملف، و [[<Staff value>]] فوق، و [[useContext(Staff)]] تحت.
- أقرب provider **فوق** بيكسب. ومن غيره: الافتراضية.
- props الأول، وبعدها [[children]]، وبعدها context.

---

## للرجوع: من جوه، والباقي

### [[createContext(defaultValue)]]

بتتنادى برّه أي component، وبترجّع object. مفيهوش القيمة، ده اسم القناة بس.

- **الـ provider:** [[<Staff value={…}>]] من React 19. في كود أقدم هتلاقي [[<Staff.Provider value={…}>]]، وهي نفس الحاجة.
- **[[<Staff.Consumer>]]:** قراية بالطريقة القديمة، جواها دالة: [[{staff => <p>{staff}</p>}]]. في كود جديد [[useContext]].

### [[useContext(SomeContext)]]

hook عادي: في أول الـ component، مش جوه [[if]]. (اللي بتتنادى جوه [[if]] اسمها [[use]]، في درس «use(Promise)».) بترجّع [[value]] بتاعة أقرب provider، والـ component بيترسم لوحده لما تتغير.

### [[memo]] مبتمنعش القيمة الجديدة

component ملفوف في [[memo]] وبيقرا context بيترسم مع كل قيمة جديدة. [[memo]] بتقارن الـ props بس. التجربة في درس «React.memo».

### نسختين من نفس الـ context

الملف اتنسخ، أو اتستورد من مسارين بيطلعوا نسختين (بيحصل مع symlinks وإعدادات build). كل [[createContext]] قناة لوحدها، حتى لو الاسم واحد:

~~~react 100 App.jsx
import { useContext } from 'react'
import { Staff } from './contexts'
import { Staff as OtherStaff } from './shared/contexts'

function Name() {
  return <p>{useContext(OtherStaff)}</p>
}

export default function App() {
  console.log('نفس الـ context؟', Staff === OtherStaff)
  return <Staff value="هبة"><Name /></Staff>
}
//// contexts.js
import { createContext } from 'react'
export const Staff = createContext('مفيش حد')
//// shared/contexts.js
import { createContext } from 'react'
export const Staff = createContext('مفيش حد')
~~~

الـ provider موجود، وفوقه، وبقيمة، ولسه «مفيش حد». السطر ده بيكشفها: [[false]] يعني قناتين. سيب ملف واحد، والكل يستورد منه.`,
          lines: [
            R`هات الاتنين: يعمل القناة، ويقراها.`,
            R`القناة، و [['light']] لما مفيش provider.`,
            R`أي component، في أي عمق.`,
            R`اقرا من أقرب provider فوق.`,
            R`ألوان على حسب القيمة.`,
            R`بيكتب القيمة اللي شافها.`,
            R`قفلة [[Panel]].`,
            R`الـ component اللي فوق.`,
            R`القيمة اللي بتتغير state عادية.`,
            R`من هنا اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين الباقي.`,
            R`بيغيّر الـ state وبس.`,
            R`برّه الـ provider.`,
            R`اعرض القيمة لكل اللي جواه.`,
            R`جوه الـ provider.`,
            R`آخر الجزء اللي بيشوف القيمة.`,
            R`قفلة [[main]].`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**props، ولا [[children]]، ولا context؟** لكل حالة اختار واحدة، وقول ليه في جملة. (من قسم ١ و ٦)

1. [[PriceTag]] محتاج [[price]] من الأب اللي فوقه على طول.
2. ١٢ component في أماكن مختلفة محتاجين لغة الصفحة.
3. [[Card]] بيرسم إطار، وجواه مرة صورة ومرة فورم. وبيستقبل [[photo]] و [[form]] وبيوصّلهم وبس.
4. خانة البحث، وكل حرف فيها. القايمة اللي جنبها بس محتاجاه.
5. قايمة الحجوزات من السيرفر، ومحتاجاها ٣ شاشات.`,
              done: R`٥ إجابات، وكل واحدة بجملة عن **مين** محتاج القيمة.`,
              sol: R`| | الاختيار | ليه |
|---|---|---|
| 1 | props | خطوة واحدة، وواضحة |
| 2 | context | ناس كتير، بعيد عن بعض، وبتتغير نادر |
| 3 | [[children]] | [[Card]] بيغلّف، ومش محتاج يعرف جواه إيه |
| 4 | props من أب مشترك | اتنين جنب بعض، وبتتغير مع كل حرف |
| 5 | ولا واحدة لوحدها | محتاجة تحميل وغلط وتجديد: أداة لبيانات السيرفر |

**الغلطة الشائعة:** «محتاجينها في كذا مكان» تبقى context على طول. اسأل الأول: هو في كذا مكان، ولا بيعدّي على كذا مكان؟` },
            { lvl: "تطبيق", t: R`**[[size]] بتعدّي على اتنين.** انقلها لـ context اسمه [[PhotoSize]] في [[contexts.js]]، و [[Photo]] تقراه. [[Gallery]] و [[Place]] ميبقاش فيهم كلمة [[size]]. (من قسم ٢)`,
              done: R`العلامة بتكبّر التلاتة وبترجّعهم، و [[size]] مش في [[Gallery]] ولا [[Place]].`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery({ size }) {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} size={size} />)}</ul>
}

function Place({ name, size }) {
  return <li><Photo name={name} size={size} /></li>
}

function Photo({ name, size }) {
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <Gallery size={isLarge ? 160 : 90} />
    </main>
  )
}
//// contexts.js
// اعمل PhotoSize هنا`,
                checks: [
                  { say: R`٣ صور، بعرض 90`, run: R`return $$('.photo').length === 3 && $$('.photo').every(p => p.style.width === '90px')` },
                  { say: R`العلامة بتخلّيهم 160، وشيلها بيرجّعهم`, run: R`const w = () => $$('main .photo').map(p => p.style.width).join(), C = exports('contexts').PhotoSize; if (!C) throw new Error('مفيش PhotoSize طالعة من contexts.js'); await click('input'); const a = w(); await click('input'); return a === '160px,160px,160px' && w() === '90px,90px,90px'` },
                  { say: R`[[Photo]] بتقرا من [[PhotoSize]]: أي قيمة فوقها بتبان`, run: R`const w = () => $$('main .photo').map(p => p.style.width).join(), C = exports('contexts').PhotoSize; if (!C) throw new Error('مفيش PhotoSize طالعة من contexts.js'); const p = await render(el(C, { value: 47 }, el('Photo', { name: 'تجربة' }))); return p.querySelector('.photo')?.style.width === '47px'` },
                  { say: R`[[Gallery]] و [[Place]] مبيوصّلوش حاجة`, run: R`const all = [...made('App').filter(x => x.name === 'Gallery'), ...made('Gallery').filter(x => x.name === 'Place'), ...made('Place').filter(x => x.name === 'Photo')]; return all.length >= 3 && all.every(x => !Object.values(x.props).some(v => v === 90 || v === '90px'))` }
                ],
                bad: [
                  { why: "لسه بتتبعت prop، والـ context للزينة", code: R`import { useState } from 'react'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery({ size }) {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} size={size} />)}</ul>
}

function Place({ name, size }) {
  return <li><Photo name={name} size={size} /></li>
}

function Photo({ name, size }) {
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <Gallery size={isLarge ? 160 : 90} />
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'
export const PhotoSize = createContext(90)` },
                  { why: "غيّر الافتراضية بدل [[value]]: الصفحة ثابتة", code: R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize)
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <Gallery />
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)` },
                  { why: "متغير برّه بدل context", code: R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const shared = { size: 90 }
const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = shared.size
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  shared.size = isLarge ? 160 : 90
  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize value={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)` },
                  { why: "الاسم [[size]] بدل [[value]]", code: R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize)
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize size={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)` }
                ],
                also: [R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize) + 'px'
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize value={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext('90')`,
                  R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize)
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize.Provider value={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize.Provider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize)
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize value={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)
~~~

- [[App]] صاحب الـ state زي ما هو. اللي اتغير طريقة التوصيل بس.
- [[createContext(90)]]: لو حد رسم [[Photo]] من غير provider، هتطلع بالمقاس العادي.
- **الغلطة الشائعة:** تعدّل الرقم اللي في [[createContext]] وتستنى الصفحة تتحرك. دي قيمة احتياطي، ومفيش حاجة بتغيّرها وقت التشغيل.` },
            { lvl: "فهم", t: R`**توقّع الخمس سطور.** اكتبهم على ورقة، وبعدها افتح الحل وقارن. (من قسم ٤ و ٥)

~~~jsx
const Staff = createContext('مفيش حد')

function Name() {
  return <p>{String(useContext(Staff))}</p>
}

export default function App() {
  return (
    <main>
      <Name />
      <Staff value="هبة">
        <Name />
        <Staff value="عمر">
          <Name />
        </Staff>
        <Staff value={null}>
          <Name />
        </Staff>
        <Name />
      </Staff>
    </main>
  )
}
~~~`,
              done: R`٥ كلمات بالترتيب، ومعاهم السبب للرابعة.`,
              sol: R`~~~react 200 App.jsx
import { createContext, useContext } from 'react'

const Staff = createContext('مفيش حد')

function Name() {
  return <p>{String(useContext(Staff))}</p>
}

export default function App() {
  return (
    <main>
      <Name />
      <Staff value="هبة">
        <Name />
        <Staff value="عمر">
          <Name />
        </Staff>
        <Staff value={null}>
          <Name />
        </Staff>
        <Name />
      </Staff>
    </main>
  )
}
~~~

«مفيش حد»، هبة، عمر، [[null]]، هبة.

- الرابعة [[null]] مش «هبة» ولا «مفيش حد». أقرب provider كسب، وقيمته [[null]]. الافتراضية بتظهر لما مفيش provider **خالص**.
- الخامسة رجعت «هبة»: القيمة الجديدة لحد قفلة [[</Staff>]] بتاعتها بس.` },
            { lvl: "تطبيق", t: R`**فاتورة فيها ٣ أغلاط context.** اسم الموظف فاضي فوق، و«الكاشير» فاضي، والعملة مش باينة في السطرين. صلّح الترتيب والأسماء، من غير ما تضيف prop جديدة. (من قسم ٥)`,
              done: R`الاسم في مكانين، والعملة في مكانين، والزرارين بيغيّروا الأربعة.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Header />
      <Staff staff={staff}>
        <Bill money={money} />
        <Total amount={550} />
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill({ money }) {
  return (
    <Money value={money}>
      <p id="bill">كشف 300 {useContext(Money)}</p>
    </Money>
  )
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)`,
                checks: [
                  { say: R`اسم الموظف في العنوان وفي الإجمالي`, run: R`return text('h3').includes('هبة') && text('#total').includes('الكاشير هبة')` },
                  { say: R`العملة في السطرين`, run: R`return text('#bill').includes('300 جنيه') && text('#total').includes('550 جنيه')` },
                  { say: R`«بدّل الوردية» بتغيّر الاسم في المكانين`, run: R`await click($$('button')[0]); return text('h3').includes('عمر') && text('#total').includes('عمر')` },
                  { say: R`«بدّل العملة» بتغيّر السطرين`, run: R`await click($$('button')[1]); return text('#bill').includes('دولار') && text('#total').includes('دولار') && !text('main p').includes('جنيه')` },
                  { say: R`التلاتة بيقروا من الـ context، مش من props`, run: R`const { Staff: S, Money: M } = exports('contexts'); const r = await render(el(S, { value: 'ليلى' }, el(M, { value: 'ريال' }, el('Header'), el('Bill'), el('Total', { amount: 7 })))); const t = text(r); return t.includes('الاستقبال: ليلى') && t.includes('300 ريال') && t.includes('7 ريال') && t.includes('الكاشير ليلى')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('h3') && logs('error').length === 0` }
                ],
                bad: [
                  { why: "[[Header]] لسه برّه الـ provider", code: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Header />
      <Staff value={staff}>
        <Money value={money}>
          <Bill />
          <Total amount={550} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)` },
                  { why: "القيمة اتكتبت في [[createContext]]", code: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Header />
      <Staff staff={staff}>
        <Bill money={money} />
        <Total amount={550} />
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill({ money }) {
  return (
    <Money value={money}>
      <p id="bill">كشف 300 {useContext(Money)}</p>
    </Money>
  )
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext('هبة')
export const Money = createContext('جنيه')` },
                  { why: "ابعتها props وخلاص", code: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Staff value={staff}>
        <Money value={money}>
          <Header staff={staff} />
          <Bill />
          <Total amount={550} money={money} staff={staff} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header({ staff }) {
  return <h3>على الاستقبال: {staff}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount, money, staff }) {
  return <p id="total">الإجمالي {amount} {money}، الكاشير {staff}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)` },
                  { why: "لسه بيقرا ويعرض في نفس الـ component", code: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Bill />
      <Staff value={staff}>
        <Money value={money}>
          <Header />
          <Total amount={550} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  return <Money value="جنيه"><p id="bill">كشف 300 {useContext(Money)}</p></Money>
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)` }
                ],
                also: [R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Money value={money}>
        <Staff value={staff}>
          <Header />
          <Bill />
          <Total amount={550} />
        </Staff>
      </Money>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)`,
                  R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Staff value={staff}>
        <Money value={money}>
          <Header />
          <Bill />
          <Total amount={550} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount }) {
  const money = useContext(Money)
  const staff = useContext(Staff)
  return <p id="total">الإجمالي {amount} {money}، الكاشير {staff}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Staff value={staff}>
        <Money value={money}>
          <Header />
          <Bill />
          <Total amount={550} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)
~~~

| العرض | السبب |
|---|---|
| العنوان فاضي | [[Header]] كان فوق الـ provider، مش جواه |
| «الكاشير» فاضي | [[staff={staff}]] بدل [[value={staff}]] |
| [[Bill]] من غير عملة | بيعرض [[Money]] وبيقراها في نفس الـ component |
| الإجمالي من غير عملة | الـ provider كان جوه [[Bill]]، و [[Total]] أخوه |

الأربعة طلعوا [[null]] أو [[undefined]]، و React مبتكتبش ولا واحدة. لما قيمة context تختفي، اطبعها بـ [[String(…)]]: [[null]] معناها «مفيش provider»، و [[undefined]] معناها «provider من غير [[value]]».

**الغلطة الشائعة:** تحط القيمة في [[createContext('هبة')]]. الشاشة بتتصلّح، والزراير مبتعملش حاجة.` },
            { lvl: "تطبيق", t: R`**نفس القايمة، بعملة تانية.** «للسياح» لازم تطلع بالدولار، والفوقانية بالجنيه، ونفس [[PriceList]] في المكانين من غير prop جديدة. حط العلامة والسعر في context اسمه [[Money]]، و [[Price]] تحسب وتقرّب لأقرب رقم صحيح. (من قسم ٤)`,
              done: R`فوق 300 و 450 جنيه، وتحت 6 و 9 دولار. غيّر السعر لـ 0.03: اللي تحت بس بيتغير.`,
              work: { react: true, h: 330, file: "App.jsx",
                start: R`import { useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  return <b>{amount} جنيه</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>سعر الدولار للجنيه <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <PriceList title="للسياح" />
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext(null)`,
                checks: [
                  { say: R`فوق: 300 جنيه و 450 جنيه`, run: R`const s = $$('section')[0].textContent; return s.includes('300 جنيه') && s.includes('450 جنيه')` },
                  { say: R`تحت: 6 دولار و 9 دولار`, run: R`const s = $$('section')[1].textContent; return s.includes('6 دولار') && s.includes('9 دولار') && !s.includes('جنيه')` },
                  { say: R`سعر جديد بيغيّر اللي تحت بس`, run: R`await type('input', '0.03'); const [a, b] = $$('section').map(s => s.textContent); return a.includes('300 جنيه') && b.includes('9 دولار') && b.includes('14 دولار')` },
                  { say: R`[[PriceList]] مخدتش غير العنوان`, run: R`return made('App').filter(x => x.name === 'PriceList').every(x => Object.keys(x.props).join() === 'title') && made('PriceList').filter(x => x.name === 'Price').every(x => Object.keys(x.props).join() === 'amount')` }
                ],
                bad: [
                  { why: "provider حوالين الاتنين", code: R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <label>سعر الدولار للجنيه <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="الأسعار" />
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })` },
                  { why: "بيبص على العنوان", code: R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount, isDollar }) {
  useContext(Money)
  const sign = isDollar ? 'دولار' : 'جنيه', rate = isDollar ? 0.02 : 1
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  const isDollar = title === 'للسياح'
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} isDollar={isDollar} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>سعر الدولار للجنيه <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })` },
                  { why: "السعر مكتوب بالإيد", code: R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>سعر الدولار للجنيه <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: 0.02 }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })` },
                  { why: "العلامة اتغيرت والسعر لأ", code: R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{amount} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>سعر الدولار للجنيه <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })` }
                ],
                also: [R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <Money value={{ sign: 'جنيه', rate: 1 }}>
        <PriceList title="الأسعار" />
      </Money>
      <label>سعر الدولار للجنيه <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext(null)`,
                  R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const rate = useContext(Money)
  return <b>{rate ? (amount * rate).toFixed(0) + ' دولار' : amount + ' جنيه'}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>سعر الدولار للجنيه <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={Number(rate)}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext(null)`]
              },
              sol: R`~~~react 330 الحل App.jsx
import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>سعر الدولار للجنيه <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })
~~~

- الافتراضية هنا مفيدة: [[{ sign: 'جنيه', rate: 1 }]]، فالقايمة الفوقانية شغالة من غير provider.
- القايمة اللي تحت نفس الـ component بالظبط. اللي اتغير مكانها.
- **الغلطة الشائعة:** [[if (title === 'للسياح')]] جوه [[PriceList]]. يوم ما العنوان يتغير، الأسعار تتغير معاه.` },
            { lvl: "تحدي", t: R`**رسالة من أي زرار.** «احفظ» بيعمل [[alert]]، وبيوقف الصفحة. خلّي [[NotesProvider]] يعرض **دالة** في context اسمه [[Notes]]، وأي زرار يبعتلها نص. النصوص تظهر في [[#notes]]، وكل واحدة ليها ✕ بيمسحها هي بس. [[Hall]] و [[Row]] زي ما هما. (من قسم ٣)`,
              done: R`احفظ سلمى مرتين وكريم مرة: ٣ رسايل. ✕ على اللي في النص بيسيب الاتنين التانيين. ومفيش تحذير [[key]].`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

function SaveButton({ name }) {
  return <button onClick={() => alert('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  return (
    <>
      {children}
      <ul id="notes" role="status"></ul>
    </>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)`,
                checks: [
                  { say: R`«احفظ» جنب سلمى بيكتب رسالة فيها اسمها`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); await click(saves()[0]); return notes().length === 1 && notes()[0].textContent.includes('سلمى')` },
                  { say: R`٣ دوسات، ٣ رسايل بالترتيب`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); await click(saves()[0]); await click(saves()[1]); await click(saves()[0]); const t = notes().map(n => n.textContent); return t.length === 3 && t[0].includes('سلمى') && t[1].includes('كريم') && t[2].includes('سلمى')` },
                  { say: R`✕ بيمسح رسالته هي بس، والرسايل الجديدة لسه بتوصل`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); for (const i of [0, 1, 0, 1]) await click(saves()[i]); await click(notes()[1].querySelector('button')); const a = notes().map(n => n.textContent); await click(saves()[1]); return a.length === 3 && a[0].includes('سلمى') && a[1].includes('سلمى') && a[2].includes('كريم') && notes().length === 4 && logs('error').length === 0` },
                  { say: R`الدالة جاية من [[Notes]]`, run: R`const C = exports('contexts').Notes, got = []; const r = await render(el(C, { value: new Proxy(t => got.push(t), { get: (f, k) => (k === 'notify' || k === 'add' ? f : f[k]) }) }, el('SaveButton', { name: 'ليلى' }))); await click(r.querySelector('button')); return got.length === 1 && String(got[0]).includes('ليلى')` },
                  { say: R`ولا [[alert]]، ولا أحمر في الـ Console`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); await click(saves()[0]); await click(saves()[0]); return notes().length === 2 && logs('error').length === 0 && !logs().some(l => l.includes('alert'))` }
                ],
                bad: [
                  { why: "[[key]] مكرر: نفس النص مرتين", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])
  const [nextId, setNextId] = useState(1)

  function notify(text) {
    setNotes(old => [...old, { id: nextId, text }])
    setNextId(nextId + 1)
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.text}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` },
                  { why: "✕ بيمسح كل اللي بنفس النص", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])
  const [nextId, setNextId] = useState(1)

  function notify(text) {
    setNotes(old => [...old, { id: nextId, text }])
    setNextId(nextId + 1)
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.text !== n.text))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` },
                  { why: "رسالة واحدة بس بتفضل", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])
  const [nextId, setNextId] = useState(1)

  function notify(text) {
    setNotes(old => [{ id: nextId, text }])
    setNextId(nextId + 1)
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` },
                  { why: "الـ id من طول القايمة، وبيتكرر بعد المسح", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])
  const [nextId, setNextId] = useState(1)

  function notify(text) {
    setNotes(old => [...old, { id: old.length + 1, text }])
    setNextId(nextId + 1)
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` }
                ],
                also: [R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [...old, { id: crypto.randomUUID(), text }])
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)`,
                  R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const { notify } = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])
  const [nextId, setNextId] = useState(1)

  function notify(text) {
    setNotes(old => [...old, { id: nextId, text }])
    setNextId(nextId + 1)
  }

  return (
    <Notes value={{ notify }}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])
  const [nextId, setNextId] = useState(1)

  function notify(text) {
    setNotes(old => [...old, { id: nextId, text }])
    setNextId(nextId + 1)
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)
~~~

- القيمة في الـ context ممكن تبقى دالة. الزرار مش محتاج يعرف الرسايل فين ولا شكلها إيه.
- الـ state في [[NotesProvider]]، و [[Hall]] جاي [[children]]: رسالة جديدة بترسم القايمة. [[SaveButton]] كمان بيترسم، لأن [[notify]] دالة جديدة كل رسمة. (الدرس الجاي بيقيس ده.)
- **الغلطة الشائعة:** [[key={n.text}]]. نفس الرسالة مرتين يعني نفس الـ key، والـ Console بيشتكي. ونفس المشكلة لو الـ id هو [[old.length + 1]]: امسح واحدة، والجديدة هتاخد رقم موجود.` }
          ],
          sol: R`«جوه» بس. «برّه» مفيش provider فوقه، فبيقرا [['light']] الافتراضية، ودي مبتتغيرش. ومن غير [[value]]: «برّه» لسه [[light]]، و«جوه» مكتوب جنبه فاضي: القيمة [[undefined]]، و React مبترسمش [[undefined]]. والـ Console بيقول إن [[value]] ناقصة.`,
          ref: [{ t: "React: useContext", url: "https://react.dev/reference/react/useContext" }, { t: "React: createContext", url: "https://react.dev/reference/react/createContext" }, { t: "React: Passing Data Deeply with Context", url: "https://react.dev/learn/passing-data-deeply-with-context" }]
        },
        {
          cmd: "reducer + context",
          title: "wizard من كذا خطوة: reducer واحد وكل الخطوات تقراه",
          learn: R`توصّل الـ state و [[dispatch]] بتوع reducer واحد لكل الخطوات من غير props، وتقسّمهم على ملفات، ومتخلّيش زرار يترسم مع كل حرف من غير سبب.`,
          out: R`حجز من ٣ خطوات، كل خطوة component لوحدها، وشريط تقدم وزرار «رجوع» في أي مكان.`,
          pre: [{ to: "react/useReducer", why: R`الأحداث والقواعد في دالة واحدة` }, { to: "react/useContext", why: R`توصيل القيمة لأي عمق` }],
          desc: R`الـ reducer بيجمع القواعد في مكان واحد، والـ context بيوصّل لأي عمق. مع بعض: كل شاشة تقرا اللي محتاجاه، وتبعت حدث، ومحدش في النص بيوصّل حاجة.`,
          example: R`import { createContext, useContext, useReducer } from 'react'

const People = createContext(null)
const PeopleDispatch = createContext(null)

function peopleReducer(people, action) {
  if (action.type === 'added') return people + 1
  if (action.type === 'reset') return 1
  throw new Error('حدث مش معروف: ' + action.type)
}

function AddButton() {
  const dispatch = useContext(PeopleDispatch)
  return <button onClick={() => dispatch({ type: 'added' })}>فرد كمان</button>
}

function Summary() {
  return <h3>{useContext(People)} فرد</h3>
}

export default function App() {
  const [people, dispatch] = useReducer(peopleReducer, 1)

  return (
    <People value={people}>
      <PeopleDispatch value={dispatch}>
        <Summary />
        <AddButton />
      </PeopleDispatch>
    </People>
  )
}`,
          try: R`اعمل [[ResetButton]] بيبعت [['reset']]، وحط [[<Summary />]] تانية تحت الزراير. عدّلت إيه في [[AddButton]] أو في الـ reducer؟`,
          flag: "script",
          deep: {
            why: R`من غير context، الأب بيعدّي [[state]] و [[dispatch]] على كل مستوى. ومن غير reducer، كل خطوة بتغيّر الـ state بقواعدها.`,
            how: R`[[dispatch]] نفس الدالة طول عمر الـ component، فالـ context بتاعها قيمته مبتتغيرش، واللي بيقراها لوحدها مبيترسمش بسببها. الـ state بتتغير مع كل حدث، فكل اللي بيقروها بيترسموا، حتى لو محتاجين خانة واحدة منها.`,
            when: R`جزء من الصفحة فيه components كتير على نفس البيانات، وليها قواعد: حجز من خطوات، أو محرر، أو سلة.`,
            mistakes: R`object واحد فيه الاتنين (قسم ٣). الـ provider فوق التطبيق كله وهو محتاج في صفحة (قسم ٥). بيانات السيرفر في الـ reducer.`
          },
          teach: R`## المشكلة: [[dispatch]] رايحة لحد مش محتاجها

حجز من ٣ خطوات، والـ state في [[useReducer]] فوق. زرار «رجوع» تحت ٣ مستويات، فلازم حد يوصّله:

~~~jsx
<Wizard visit={visit} dispatch={dispatch} />
  <Step visit={visit} dispatch={dispatch} />
    <Footer dispatch={dispatch} />
      <BackButton dispatch={dispatch} />
~~~

الـ reducer حل مشكلة القواعد. مشكلة التوصيل لسه، والـ context بيحلها.

---

## ١. قناتين: واحدة للـ state، وواحدة لـ [[dispatch]]

~~~js contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)
~~~

والـ provider بيشغّل الـ reducer، ويعرض الاتنين، وياخد الصفحة [[children]]:

~~~jsx VisitProvider.jsx
export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
~~~

---

## ٢. كل خطوة تقرا وتبعت بنفسها

امشي الخطوات للآخر، وارجع، وغيّر الخدمة:

~~~react 270 App.jsx
import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 3 <progress value={step} max={3} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(service => (
    <button key={service} onClick={() => dispatch({ type: 'picked_service', service })}>{service}</button>
  ))
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return ['10:00', '11:00'].map(time => (
    <button key={time} onClick={() => dispatch({ type: 'picked_time', time })}>{time}</button>
  ))
}

function NameStep() {
  const { service, time, name } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <label>
        الاسم <input value={name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
      </label>
      <p>{name || 'من غير اسم'}، {service}، الساعة {time}</p>
    </>
  )
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <TimeStep />
  return <NameStep />
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}
//// visit.js
export const firstVisit = { step: 1, service: '', time: '', name: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, time: '', step: 2 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 3 }
    case 'changed_name':
      return { ...visit, name: action.name }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

[[App]] مفيهاش ولا prop. و [[ServiceStep]] ميعرفش الخطوة التانية فيها إيه: بيقول «اختار خدمة»، والـ reducer ينقل.

[[useVisit]] دالة صغيرة حوالين [[useContext]]. من غير provider بترمي رسالة فيها الحل، بدل [[Cannot destructure property 'step'…]].

### كل حاجة في ملف

| الملف | فيه |
|---|---|
| [[visit.js]] | أول state، والـ reducer |
| [[contexts.js]] | القناتين، و [[useVisit]] و [[useVisitDispatch]] |
| [[VisitProvider.jsx]] | الـ provider بس |

الـ docs بتحط التلاتة في ملف واحد. الـ lint بتاعنا بيرفض: ملف بيطلّع component مع حاجة تانية، React مبتعرفش تحدّثه لوحده وانت بتكتب.

---

## ٣. ليه قناتين؟

[[value={{ state, dispatch }}]] في قناة واحدة أقصر. قيسها: ٣ قرّاء، وكل واحد بيكتب في الـ Console لما يترسم. اكتب حرف في الخانة، وبعدها دوس «مساعدة»:

~~~react 170 App.jsx
import { createContext, useContext, useReducer, useState } from 'react'

const Both = createContext(null)
const Name = createContext(null)
const NameDispatch = createContext(null)

function nameReducer(name, action) {
  return action.type === 'changed' ? action.name : ''
}

function ClearFromBoth() {
  const { dispatch } = useContext(Both)
  console.log('زرار من القناة الواحدة')
  return <button onClick={() => dispatch({ type: 'cleared' })}>امسح ١</button>
}

function ClearFromDispatch() {
  const dispatch = useContext(NameDispatch)
  console.log('زرار من قناة dispatch')
  return <button onClick={() => dispatch({ type: 'cleared' })}>امسح ٢</button>
}

function Hello() {
  const name = useContext(Name)
  console.log('الاسم من قناة الـ state')
  return <p>أهلًا {name}</p>
}

function Provider({ children }) {
  const [name, dispatch] = useReducer(nameReducer, '')
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  return (
    <main>
      <input aria-label="الاسم" value={name} onChange={e => dispatch({ type: 'changed', name: e.target.value })} />{' '}
      <button onClick={() => setIsHelpOpen(!isHelpOpen)}>مساعدة</button> {isHelpOpen && 'اكتب اسمك'}
      <Both value={{ name, dispatch }}>
        <Name value={name}>
          <NameDispatch value={dispatch}>{children}</NameDispatch>
        </Name>
      </Both>
    </main>
  )
}

export default function App() {
  return <Provider><Hello /><ClearFromBoth /> <ClearFromDispatch /></Provider>
}
~~~

| مين اترسم؟ | حرف في الخانة | «مساعدة» |
|---|---|---|
| زرار من [[{ name, dispatch }]] | أيوه | أيوه |
| الاسم من قناة الـ state | أيوه | لأ |
| زرار من قناة [[dispatch]] | لأ | لأ |

الـ object جديد في كل رسمة، فـ React شايفاه قيمة جديدة حتى لو مفيش حاجة جواه اتغيرت. في صفحة صغيرة الفرق مبيتحسش، وبيكبر مع عدد القرّاء. والقناتين مش أصعب، فابدأ بيهم.

---

## ٤. شريط التقدم: [[<progress>]]

[[value]] وصلنا لفين، و [[max]] الآخر. ولو مش عارف فاضل قد إيه، [[value={null}]]:

~~~react 130 App.jsx
import { useState } from 'react'

export default function App() {
  const [step, setStep] = useState(1)
  const [isSending, setIsSending] = useState(false)

  return (
    <main>
      <label>الحجز <progress value={isSending ? null : step} max={3} /></label>
      <p>
        <button onClick={() => setStep(step % 3 + 1)}>الخطوة الجاية</button>{' '}
        <button onClick={() => setIsSending(!isSending)}>ابعت / وقّف</button>
      </p>
    </main>
  )
}
~~~

مع [[null]] الشريط بيتحرك رايح جاي: «شغال، ومش معروف قد إيه».

---

## ٥. الـ provider فين؟

حوالين الجزء اللي محتاجه: صفحة الحجز، مش التطبيق كله. لما الـ provider يتشال من الصفحة، الـ state بتروح معاه، والحجز الجاي يبدأ فاضي. عايزها تفضل؟ طلّعه لفوق، أو احفظها (درس «useLocalStorage»).

قايمة الحجوزات اللي جاية من السيرفر مكانها مش هنا: درس «useQuery».

---

## الخلاصة

- reducer في ملف، وقناتين في ملف، و provider في ملف.
- الـ state في قناة، و [[dispatch]] في قناة: اللي بيبعت بس مبيترسمش مع كل حرف.
- [[useVisit()]] بترمي رسالة واضحة لو مفيش provider.
- الـ provider حوالين اللي محتاجه بس.

---

## للرجوع: تفاصيل

### object لازم يتبعت؟ [[useMemo]]

[[value={{ staff, setStaff }}]] من [[useState]] ملهاش [[dispatch]]. ثبّت الـ object، ويتغير لما [[staff]] تتغير بس:

~~~jsx
const session = useMemo(() => ({ staff, setStaff }), [staff])

return <Session value={session}>{children}</Session>
~~~

ده بيصلّح عمود «مساعدة» في الجدول، مش عمود الحرف. ولو جواه دالة بتاعتك، لفّها بـ [[useCallback]] الأول.

### [[<progress>]]

| | |
|---|---|
| [[value]] | رقم من 0 لـ [[max]]، أو [[null]]. أكبر من [[max]] بيتقص عندها |
| [[max]] | من غيرها 1، يعني [[value={0.4}]] هي 40% |
| [[position]] | للقراية من الـ DOM: النسبة، أو [[-1]] مع [[null]] |

لازم [[<label>]] حواليه أو [[aria-label]]: قارئ الشاشة بيقرا الاسم وبعده النسبة. وهو للعرض بس، فمفيهوش [[onChange]].

### اسم الـ hook

الـ docs بتسمّيهم [[useTasks]] و [[useTasksDispatch]]. الدرس الجاي عن الـ hooks اللي انت بتعملها.`,
          lines: [
            R`هات التلاتة.`,
            R`قناة الـ state.`,
            R`قناة [[dispatch]].`,
            R`القواعد، برّه الـ components.`,
            R`حد زاد.`,
            R`رجّع للأول.`,
            R`اسم غلط يبان على طول.`,
            R`قفلة الـ reducer.`,
            R`زرار بيبعت بس.`,
            R`بيقرا قناة [[dispatch]]، مش الـ state.`,
            R`يقول حصل إيه.`,
            R`قفلة الزرار.`,
            R`component بيعرض بس.`,
            R`بيقرا قناة الـ state.`,
            R`قفلة [[Summary]].`,
            R`صاحب الـ state.`,
            R`الـ reducer بيشتغل هنا، مرة واحدة للكل.`,
            R`من هنا اللي هيبان على الشاشة.`,
            R`اعرض الـ state لكل اللي جواه.`,
            R`واعرض [[dispatch]].`,
            R`من غير props.`,
            R`من غير props.`,
            R`قفلة قناة [[dispatch]].`,
            R`قفلة قناة الـ state.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**فين الـ provider؟** لكل حالة قول يتحط حوالين إيه، وإيه اللي يحصل للـ state لما المستخدم يسيب الصفحة. (من قسم ٥)

1. الموظف الحالي، وبيبان في كل الشاشات.
2. حجز من ٣ خطوات في صفحة [[/book]].
3. سلة خدمات: صفحة الخدمات بتضيف، وصفحة الدفع بتعرض.
4. فورم تعديل جوه نافذة، وكل مرة تتفتح تبدأ من جديد.`,
              done: R`٤ أماكن، والرابعة فيها ليه المكان ده بيفضّيها لوحده.`,
              sol: R`| | حوالين إيه | لما يسيب الصفحة |
|---|---|---|
| 1 | التطبيق كله | موجودة |
| 2 | صفحة الحجز بس | بتروح، والحجز الجاي فاضي |
| 3 | أقرب أب للصفحتين | موجودة بينهم |
| 4 | جوه النافذة | بتروح مع القفلة |

الرابعة: النافذة بتتقفل، فالـ provider بيتشال من الصفحة، والـ state معاه. مش محتاج حدث [[reset]].

**الغلطة الشائعة:** كل الـ providers فوق [[App]] «عشان نرتاح». الحجز القديم بيفضل موجود لما المستخدم يرجع يحجز تاني.` },
            { lvl: "تطبيق", t: R`**زرارين بيترسموا مع كل حرف.** «فرد كمان» و«من الأول» بيبعتوا أحداث بس. اكتب في الاسم، والاتنين بيترسموا. قسّم القناة لاتنين: [[Booking]] للـ state، و [[BookingDispatch]] للـ dispatch، من غير [[memo]]. (من قسم ٣)`,
              done: R`حروف الاسم مبترسمش الزرارين، والتلاتة لسه شغالين.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useContext, useReducer } from 'react'
import { Booking } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={{ booking, dispatch }}>{children}</Booking>
  )
}

function NameInput() {
  const { booking, dispatch } = useContext(Booking)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const { booking } = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                checks: [
                  { say: R`الاسم والعدد شغالين`, run: R`await type('input', 'سلمى'); await click($$('button')[0]); return text('h3').includes('سلمى') && text('h3').includes('2 فرد')` },
                  { say: R`«من الأول» بيفضّي الاتنين`, run: R`await type('input', 'سلمى'); await click($$('button')[0]); await click($$('button')[1]); return $('input').value === '' && text('h3').includes('1 فرد')` },
                  { say: R`الكتابة مبترسمش «فرد كمان»`, run: R`const a = renders('PeopleButton'); await type('input', 'س'); await type('input', 'سل'); return a > 0 && text('h3').includes('سل') && renders('PeopleButton') === a` },
                  { say: R`ولا «من الأول»`, run: R`const a = renders('ResetButton'); await type('input', 'س'); await type('input', 'سل'); return a > 0 && text('h3').includes('سل') && renders('ResetButton') === a` },
                  { say: R`[[dispatch]] جاية من [[BookingDispatch]]`, run: R`const got = [], { BookingDispatch: D } = exports('contexts'); const r = await render(el(D, { value: a => got.push(a.type) }, el('PeopleButton'), el('ResetButton'))); for (const b of r.querySelectorAll('button')) await click(b); return got.join() === 'added_person,reset'` }
                ],
                bad: [
                  { why: "[[useMemo]] على الـ object: بيتغير مع كل حرف برضه", code: R`import { useContext, useMemo, useReducer } from 'react'
import { Booking } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={useMemo(() => ({ booking, dispatch }), [booking])}>{children}</Booking>
  )
}

function NameInput() {
  const { booking, dispatch } = useContext(Booking)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const { booking } = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "[[memo]] على الزرار، والقناة زي ما هي", code: R`import { memo, useContext, useReducer } from 'react'
import { Booking } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={{ booking, dispatch }}>{children}</Booking>
  )
}

function NameInput() {
  const { booking, dispatch } = useContext(Booking)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

const PeopleButton = memo(function PeopleButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
})

function ResetButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const { booking } = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "قناتين، والتانية فيها object جديد", code: R`import { useContext, useReducer } from 'react'
import { Booking, BookingDispatch } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={booking}>
      <BookingDispatch value={{ dispatch }}>{children}</BookingDispatch>
    </Booking>
  )
}

function NameInput() {
  const booking = useContext(Booking)
  const { dispatch } = useContext(BookingDispatch)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const { dispatch } = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const { dispatch } = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const booking = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
export const BookingDispatch = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` }
                ],
                also: [R`import { useContext, useReducer } from 'react'
import { Booking, BookingDispatch } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <BookingDispatch value={dispatch}>
      <Booking value={booking}>{children}</Booking>
    </BookingDispatch>
  )
}

function NameInput() {
  const booking = useContext(Booking)
  const dispatch = useContext(BookingDispatch)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const booking = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
export const BookingDispatch = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                  R`import { useContext, useReducer } from 'react'
import { Booking, BookingDispatch } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={booking}>
      <BookingDispatch value={dispatch}>{children}</BookingDispatch>
    </Booking>
  )
}

function NameInput() {
  const booking = useContext(Booking)
  const dispatch = useContext(BookingDispatch)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const booking = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
export const BookingDispatch = createContext(() => {})
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useContext, useReducer } from 'react'
import { Booking, BookingDispatch } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={booking}>
      <BookingDispatch value={dispatch}>{children}</BookingDispatch>
    </Booking>
  )
}

function NameInput() {
  const booking = useContext(Booking)
  const dispatch = useContext(BookingDispatch)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const booking = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
export const BookingDispatch = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

[[dispatch]] نفس الدالة دايمًا، فقناتها مبتتغيرش، واللي بيقراها لوحدها مبيترسمش.

| المحاولة | ليه مش كفاية |
|---|---|
| [[useMemo]] على [[{ booking, dispatch }]] | [[booking]] بتتغير مع كل حرف، فالـ object بيتعمل جديد |
| [[memo]] على الزرار | بتقارن الـ props، والقيمة هنا جاية من context |
| [[value={{ dispatch }}]] في القناة التانية | object جديد كل رسمة، فرجعنا لنفس المشكلة |` },
            { lvl: "تطبيق", t: R`**شريط واقف على ١٠٠% من أول خطوة.** صلّحه: يمشي مع الـ ٤ خطوات، ووقت الحجز يبقى «شغال، ومش معروف قد إيه»، ويبقى ليه اسم لقارئ الشاشة. (من قسم ٤)`,
              done: R`ربع، نص، ٣ أرباع، كله. وبعد «احجز»: بيتحرك رايح جاي لحد «اتحجز».`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress value={step} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}`,
                checks: [
                  { say: R`الخطوة الأولى ربع الشريط`, run: R`return $('progress').position === 0.25` },
                  { say: R`كل «التالي» بتزوّد ربع، و«رجوع» بينقّص`, run: R`const p = [], n = () => $$('button')[1]; for (let i = 0; i < 3; i++) { await click(n()); p.push($('progress').position) } await click($$('button')[0]); return p.join() === '0.5,0.75,1' && $('progress').position === 0.75` },
                  { say: R`وقت الإرسال مفيش نسبة`, run: R`for (let i = 0; i < 4; i++) await click($$('button')[1]); return $('progress').position === -1` },
                  { say: R`وبعدها «اتحجز»`, run: R`for (let i = 0; i < 4; i++) await click($$('button')[1]); await wait(400); return text().includes('اتحجز') && !$('progress')` },
                  { say: R`الشريط ليه اسم`, run: R`const p = $('progress'); return !!(p.getAttribute('aria-label')?.trim() || p.labels?.[0]?.textContent.trim() || (p.getAttribute('aria-labelledby') && document.getElementById(p.getAttribute('aria-labelledby'))?.textContent.trim()))` },
                  { say: R`الـ Console من غير أحمر`, run: R`for (let i = 0; i < 4; i++) await click($$('button')[1]); return $('progress')?.position === -1 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "صفر بدل [[null]]: كأنه رجع للأول", code: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? 0 : step} max={steps.length} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}` },
                  { why: "[[max]] ناقصة", code: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? null : step} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}` },
                  { why: "من غير اسم", code: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress value={status === 'sending' ? null : step} max={steps.length} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}` },
                  { why: "النسبة مئوية من غير [[max]]", code: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? null : step * 25} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? undefined : step / steps.length} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}`,
                  R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <label>التقدم <progress value={status === 'sending' ? null : step} max={4} /></label>
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? null : step} max={steps.length} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}
~~~

- من غير [[max]]، الآخر [[1]]. الخطوة الأولى قيمتها 1، يعني خلصنا.
- [[null]] بتشيل [[value]] من العنصر خالص. [[0]] حاجة تانية: «لسه مبدأناش».
- **الغلطة الشائعة:** شريط بيمشي بـ [[setInterval]] ويقف عند ٩٠%. لو مش عارف فاضل قد إيه، قول كده.` },
            { lvl: "تطبيق", t: R`**خطوة جديدة في النص.** بين الخدمة والميعاد: عدد الأفراد، من ١ لـ ٤، بأزرار «أقل» و«أكتر» و«تمام». القواعد كلها في [[visit.js]]، و [[PeopleStep]] يبعت أحداث بس. الشريط يبقى على ٤. (من قسم ٢)`,
              done: R`كشف، وأكتر مرتين، وتمام، و 11:00: «كشف، 3 فرد، الساعة 11:00». و«رجوع» بيمشي خطوة خطوة، والعدد لسه 3.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 3 <progress value={step} max={3} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  return <p>هنا: أقل، العدد، أكتر، وتمام</p>
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 3 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)`,
                checks: [
                  { say: R`بعد الخدمة: خطوة 2 من 4، وفيها العدد`, run: R`const upto = async n => { const s = ['كشف', 'تمام', '11:00']; for (let i = 0; i < n; i++) await click($$('button').find(b => b.textContent === s[i])) }, bt = t => $$('button').find(b => b.textContent === t); await upto(1); return text('label').includes('2') && $('progress').position === 0.5 && !!bt('أكتر') && text().includes('1 فرد')` },
                  { say: R`العدد بين ١ و ٤`, run: R`const upto = async n => { const s = ['كشف', 'تمام', '11:00']; for (let i = 0; i < n; i++) await click($$('button').find(b => b.textContent === s[i])) }, bt = t => $$('button').find(b => b.textContent === t); await upto(1); await click(bt('أقل')); const a = text().includes('1 فرد'); for (let i = 0; i < 6; i++) { if (!bt('أكتر').disabled) await click(bt('أكتر')) } return a && text().includes('4 فرد')` },
                  { say: R`المراجعة فيها التلاتة`, run: R`const upto = async n => { const s = ['كشف', 'تمام', '11:00']; for (let i = 0; i < n; i++) await click($$('button').find(b => b.textContent === s[i])) }, bt = t => $$('button').find(b => b.textContent === t); await upto(1); await click(bt('أكتر')); await click(bt('أكتر')); await click(bt('تمام')); await click(bt('11:00')); return text('#review').includes('كشف') && text('#review').includes('3 فرد') && text('#review').includes('11:00') && $('progress').position === 1` },
                  { say: R`«رجوع» خطوة خطوة، والعدد محفوظ`, run: R`const upto = async n => { const s = ['كشف', 'تمام', '11:00']; for (let i = 0; i < n; i++) await click($$('button').find(b => b.textContent === s[i])) }, bt = t => $$('button').find(b => b.textContent === t); await upto(1); await click(bt('أكتر')); await click(bt('تمام')); await click(bt('11:00')); await click(bt('رجوع')); const a = !!bt('11:00'); await click(bt('رجوع')); return a && text().includes('2 فرد') && !!bt('تمام')` },
                  { say: R`العدد في الـ state بتاعة الـ reducer`, run: R`return Object.entries(exports('visit').firstVisit).some(([k, v]) => k !== 'step' && v === 1)` }
                ],
                bad: [
                  { why: "العدد [[useState]] جوه الخطوة: المراجعة متشوفوش", code: R`import { useState } from 'react'
import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const [people, setPeople] = useState(1)
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => setPeople(Math.max(1, people - 1))}>أقل</button> {people} فرد{' '}
      <button onClick={() => setPeople(Math.min(4, people + 1))}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: Math.min(4, visit.people + 1) }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` },
                  { why: "نسي ينقل رقم الخطوة اللي بعدها", code: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: Math.min(4, visit.people + 1) }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 3 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` },
                  { why: "الشريط لسه على ٣", code: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={3} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: Math.min(4, visit.people + 1) }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` },
                  { why: "العدد من غير حد", code: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: visit.people + 1 }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` }
                ],
                also: [R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'changed_people', by: -1 })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'changed_people', by: 1 })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'changed_people':
      return { ...visit, people: Math.min(4, Math.max(1, visit.people + action.by)) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)`,
                  R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })} disabled={people === 4}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: visit.people + 1 }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: Math.min(4, visit.people + 1) }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)
~~~

اتغير: ٣ أحداث و [[people: 1]] في [[visit.js]]، والخطوة نفسها، وترتيب [[CurrentStep]]. [[ServiceStep]] و [[TimeStep]] و [[BackButton]] متلمسوش: محدش فيهم بيقول «روح للخطوة 3».

**الغلطة الشائعة:** العدد في [[useState]] جوه [[PeopleStep]]. الخطوة بتتشال من الشاشة بعد «تمام»، والعدد بيروح معاها.` },
            { lvl: "تحدي", t: R`**حجزين في صفحة، والاتنين بيتغيروا مع بعض.** اختار «كشف» لسلمى، وكريم هياخدها كمان. وكل حاجة واصلة بـ props. انقلها لـ [[VisitProvider]] و [[useVisit]] و [[useVisitDispatch]] في [[visit.jsx]]، وكل كارت يبقى له حجزه. والـ hooks من غير provider ترمي رسالة فيها [[VisitProvider]]. (من قسم ٢ و ٥)`,
              done: R`سلمى «كشف» وكريم «تنضيف» في نفس الوقت، و«من الأول» بيفضّي كارته بس. [[Services]] و [[ResetButton]] من غير props.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useReducer } from 'react'
import { firstVisit, visitReducer } from './visit'

function Services({ service, dispatch }) {
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton({ dispatch }) {
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name, visit, dispatch }) {
  return (
    <section>
      <h3>{name}: {visit.service || 'مختارش'}</h3>
      <Services service={visit.service} dispatch={dispatch} /> <ResetButton dispatch={dispatch} />
    </section>
  )
}

export default function App() {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <main>
      <Card name="سلمى" visit={visit} dispatch={dispatch} />
      <Card name="كريم" visit={visit} dispatch={dispatch} />
    </main>
  )
}
//// visit.jsx
export const firstVisit = { service: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                checks: [
                  { say: R`كل كارت له اختياره`, run: R`const s = i => $$('section')[i], b = (i, t) => [...s(i).querySelectorAll('button')].find(x => x.textContent.includes(t)); await click(b(0, 'كشف')); const a = text(s(1).querySelector('h3')); await click(b(1, 'تنضيف')); return a.includes('مختارش') && text(s(0).querySelector('h3')).includes('كشف') && text(s(1).querySelector('h3')).includes('تنضيف')` },
                  { say: R`«من الأول» بيفضّي كارته بس`, run: R`const s = i => $$('section')[i], b = (i, t) => [...s(i).querySelectorAll('button')].find(x => x.textContent.includes(t)); await click(b(0, 'كشف')); await click(b(1, 'تنضيف')); await click(b(0, 'من الأول')); return text(s(0).querySelector('h3')).includes('مختارش') && text(s(1).querySelector('h3')).includes('تنضيف')` },
                  { say: R`[[Services]] و [[ResetButton]] من غير props`, run: R`const m = made('Card').filter(x => x.name === 'Services' || x.name === 'ResetButton'); return m.length >= 2 && m.every(x => Object.keys(x.props).length === 0)` },
                  { say: R`[[visit.jsx]] بيطلّع التلاتة`, run: R`const v = exports('visit'); return ['VisitProvider', 'useVisit', 'useVisitDispatch'].every(n => typeof v[n] === 'function')` },
                  { say: R`من غير provider: رسالة فيها [[VisitProvider]]`, run: R`const v = exports('visit'), said = []; if (!v.useVisit || !v.useVisitDispatch) return false; for (const h of ['useVisit', 'useVisitDispatch']) { const T = () => { try { v[h]() } catch (e) { said.push(e.message) } return null }; await render(el(T)) } return said.length >= 2 && said.every(m => m.includes('VisitProvider'))` }
                ],
                bad: [
                  { why: "provider واحد حوالين الاتنين", code: R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider>
        <Card name="سلمى" />
        <Card name="كريم" />
      </VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}` },
                  { why: "من غير رسالة", code: R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider><Card name="سلمى" /></VisitProvider>
      <VisitProvider><Card name="كريم" /></VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  return dispatch
}` },
                  { why: "الـ provider جوه [[Card]] اللي بيقرا", code: R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <VisitProvider>
      <section>
        <h3>{name}: {service || 'مختارش'}</h3>
        <Services /> <ResetButton />
      </section>
    </VisitProvider>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider><Card name="سلمى" /></VisitProvider>
      <VisitProvider><Card name="كريم" /></VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}` }
                ],
                also: [R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      {['سلمى', 'كريم'].map(name => <VisitProvider key={name}><Card name={name} /></VisitProvider>)}
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}`,
                  R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider><Card name="سلمى" /></VisitProvider>
      <VisitProvider><Card name="كريم" /></VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (!visit) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (!dispatch) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}`]
              },
              sol: R`~~~react 260 الحل App.jsx
import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider><Card name="سلمى" /></VisitProvider>
      <VisitProvider><Card name="كريم" /></VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}
~~~

- كل [[<VisitProvider>]] بينادي [[useReducer]] بتاعه، فالاتنين مستقلين. نفس القناة، وكل قارئ بياخد أقرب provider فوقه.
- الملف ده فيه component و hooks مع بعض عشان التمرين قصير. في المشروع اقسمه زي جدول قسم ٢.
- **الغلطة الشائعة:** provider واحد حوالين الاتنين. الـ props اختفت، والمشكلة لسه: state واحدة لكارتين.` }
          ],
          sol: R`ولا سطر. [[ResetButton]] شبه [[AddButton]] وبيبعت [['reset']]، والقاعدة موجودة أصلًا. و [[Summary]] التانية بتقرا نفس القناة، فالرقمين واحد دايمًا. أي component جديد بيضيف نفسه من غير ما يلمس اللي قبله.`,
          ref: [{ t: "React: Scaling Up with Reducer and Context", url: "https://react.dev/learn/scaling-up-with-reducer-and-context" }, { t: "React: useContext (Optimizing re-renders)", url: "https://react.dev/reference/react/useContext#optimizing-re-renders-when-passing-objects-and-functions" }, { t: "React: progress", url: "https://react.dev/reference/react-dom/components/progress" }]
        },
        {
          cmd: "custom hook",
          title: "اعمل hook بتاعك تعيد بيه نفس المنطق",
          desc: R`الـ custom hook دالة اسمها بيبدأ بـ [[use]] وجواها hooks تانية. بتاخد منطق بيتكرر (state و effects) وتحطه في مكان واحد، وكل component بيستخدمه بياخد نسخة state خاصة بيه.

مثال مشهور [[useDebounce]]: بيأخر القيمة لحد ما المستخدم يبطّل كتابة، فمش هتبعت طلب بحث مع كل حرف.`,
          example: R`export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return debounced
}
function SearchPage() {
  const [q, setQ] = useState('')
  const debouncedQ = useDebounce(q, 500)
  return <><input value={q} onChange={e => setQ(e.target.value)} /><Results query={debouncedQ} /></>
}`,
          try: R`خلي Results يطبع [[console.log('search', query)]] جوه [[useEffect]] معتمد على [[[query]]]، واكتب كلمة طويلة بسرعة: هيطبع مرة واحدة بعد ما تقف. (لو حطيته في جسم الـ component هيطبع مع كل حرف بالقيمة القديمة، لأن Results بيعيد الرسم مع كل render للأب.) غيّر الـ delay لـ 0 وشوف الفرق.`,
          flag: "script",
          deep: {
            why: "نفس الـ state ونفس الـ effect بيتكتبوا في عشر components: debounce، و localStorage، و media query، و online status. نسخهم معناه عشر أماكن للـ bugs. الـ custom hook بيحطهم في مكان واحد باسم واضح.",
            how: R`الـ hook مش سحر: دالة عادية بتتنادى جوه الـ component في كل render، والـ hooks اللي جواها بتتسجل في الـ component اللي ناداها. عشان كده اتنين components بيستخدموا [[useDebounce]] كل واحد ليه state منفصلة. الـ hooks بتشارك المنطق، مش الـ state.

إزاي الـ debounce شغال: كل ما [[value]] يتغير (حرف جديد)، الـ cleanup بيلغي الـ timeout القديم والـ effect يعمل واحد جديد. لو فضلت تكتب، مفيش timeout بيلحق يخلص. أول ما تقف 500ms، آخر timeout يخلص و [[debounced]] تتحدث، و Results بيشوف القيمة الجديدة.

البادئة [[use]] مش شكليات: eslint بيطبّق قواعد الـ hooks على أي دالة اسمها كده (متتنادش جوه if، والـ dependencies)، و React Compiler بيعتمد عليها. ولو الدالة مفيهاش أي hook، متسميهاش use: دي دالة عادية.

والـ debounce بيقلل عدد الطلبات بس، مبيحلش race condition: الردود لسه ممكن ترجع بترتيب غلط. لو Results بيستخدم TanStack Query بـ key فيه الـ query، المشكلة دي محلولة لوحدها.`,
            when: "أي منطق فيه hooks اتكرر مرتين: [[useDebounce]]، و [[useLocalStorage]]، و [[useMediaQuery]]، و [[useAuth]]، و hooks بتلف TanStack Query لكل resource ([[useProducts]]).",
            mistakes: R`دالة من غير hooks اسمها [[useFormatDate]]. و hook بيرجّع object أو دالة جديدة كل مرة، وحد يحطها في dependencies فيعمل loop. و debounce بـ lodash جوه الـ component من غير [[useMemo]] أو [[useRef]]: بيتعمل debounce جديد كل render، فكل حرف بيتأخر لوحده ومفيش حاجة بتتلغي، يعني طلب لكل حرف برضه.`
          },
          teach: R`## الفكرة: دالة اسمها [[use...]] جواها hooks

الـ custom hook مش حاجة جديدة في React: دالة عادية اسمها بيبدأ بـ [[use]] وبتنادي hooks تانية ([[useState]] و [[useEffect]]). المثال [[useDebounce]]: بياخد قيمة بتتغير بسرعة (اللي بيتكتب) ويرجّع نسخة منها مبتتحدثش غير لما التغيير يقف مدة معينة. اتشغّل في Vite 8.3 + React 19.3 في Chrome headless، والكتابة بـ Playwright حرف كل 80ms (من غير Strict Mode عشان كل سطر يتطبع مرة).

---

## ١. التعريف

~~~text useDebounce.ts
export function useDebounce<T>(value: T, delay = 400): T {
~~~

- [[<T>]]: generic في TypeScript. [[T]] «أي نوع»، ويتحدد وقت الاستخدام: لو بعت string يرجع string، لو بعت رقم يرجع رقم.
- [[value: T]]: القيمة اللي بتتغير بسرعة.
- [[delay = 400]]: parameter ليه قيمة افتراضية: لو ماحددتش، 400 ميلي ثانية.
- [[: T]] بعد القوسين: بيرجّع نفس النوع.

## ٢. القيمة المتأخرة

~~~text useDebounce.ts
const [debounced, setDebounced] = useState(value)
~~~

state جوه الـ hook، بتبدأ بنفس القيمة. الـ state دي بتتسجل في الـ component اللي نادى الـ hook، يعني لو component تاني استخدم [[useDebounce]] هياخد state منفصلة خالص.

## ٣. الـ effect: timer يتلغي ويتعمل من جديد

~~~text useDebounce.ts
useEffect(() => {
  const id = setTimeout(() => setDebounced(value), delay)
  return () => clearTimeout(id)
}, [value, delay])
~~~

- [[setTimeout(fn, delay)]]: نادي [[fn]] بعد [[delay]] ميلي ثانية، وبيرجّع رقم ([[id]]) تقدر تلغيه بيه.
- [[setDebounced(value)]]: لما الوقت يخلص، القيمة المتأخرة تبقى القيمة الحالية.
- [[return () => clearTimeout(id)]]: الـ cleanup. React بتناديها **قبل** ما تشغّل الـ effect تاني، وكمان لما الـ component يتشال.
- [[[value, delay]]]: شغّل الـ effect تاني مع أي تغيير فيهم.

السيناريو مع كل حرف:

1. حرف جديد، فـ [[value]] اتغيرت.
2. React تنادي الـ cleanup القديم: الـ timer اللي فات **اتلغى** قبل ما يخلص.
3. الـ effect يعمل timer جديد.
4. لو الحرف اللي بعده جه قبل [[delay]]، نفس الكلام تاني. ولو المستخدم وقف، آخر timer بيخلص و [[debounced]] تتحدث.

## ٤. الرجوع

~~~text useDebounce.ts
return debounced
~~~

الـ hook بيرجّع القيمة المتأخرة بس. اللي بينادي مش محتاج يعرف أي حاجة عن الـ timers.

## ٥. الاستخدام

~~~text SearchPage.tsx
function SearchPage() {
  const [q, setQ] = useState('')
  const debouncedQ = useDebounce(q, 500)
  return <><input value={q} onChange={e => setQ(e.target.value)} /><Results query={debouncedQ} /></>
}
~~~

- [[q]]: اللي في الخانة دلوقتي، بيتحدث مع كل حرف (controlled input).
- [[debouncedQ]]: نفس الكلام بس متأخر 500ms بعد آخر حرف.
- الخانة بتاخد [[q]] (عشان الكتابة متتأخرش)، و [[Results]] بياخد [[debouncedQ]] (عشان البحث ميحصلش مع كل حرف).

---

## ٦. اللي حصل

[[Results]] بيطبع جوه [[useEffect]] معتمد على [[query]] (زي الـ solCode)، ومعاه الوقت من أول ما الصفحة اتفتحت ([[performance.now()]]). كتبنا [[react]] حرف كل 80ms:

~~~text الـ Console (Chrome، delay 500)
[log] search "" 207ms
>> typing react (80ms per key)
>> done typing 1620ms
[log] search "react" 2040ms
~~~

- [[search ""]] أول مرة: الـ effect بيشتغل بعد أول render دايمًا.
- ٥ حروف ومفيش غير بحث واحد. آخر حرف اتكتب حوالي 1540ms (Playwright بيستنى 80ms بعده قبل ما يكمّل، فطبعنا 1620)، والبحث 2040ms: بعد آخر حرف بـ 500ms بالظبط تقريبًا.

~~~text الـ HTML
50ms بعد الكتابة:   <input value="react"><p>Results for: </p>
750ms بعد الكتابة:  <input value="react"><p>Results for: react</p>
~~~

الخانة فيها الكلمة على طول، والنتايج لسه فاضية لحد ما الـ debounce يخلص.

### بـ delay صفر

~~~text الـ Console (delay 0)
[log] search "" 213ms
>> typing react (80ms per key)
[log] search "r" 1248ms
[log] search "re" 1283ms
[log] search "rea" 1374ms
[log] search "reac" 1467ms
[log] search "react" 1562ms
~~~

كل timer بيخلص قبل الحرف اللي بعده (0ms أقل من 80ms)، فمفيش حاجة بتتلغي: بحث مع كل حرف.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| اسمه [[use...]] | eslint و React Compiler يطبّقوا قواعد الـ hooks عليه |
| [[useState]] جواه | كل component بينادي الـ hook بياخد نسخة state خاصة بيه |
| [[setTimeout]] في effect | التأخير |
| الـ cleanup بـ [[clearTimeout]] | يلغي الـ timer القديم مع كل حرف، فمفيش غير آخر واحد اللي يخلص |
| [[<T>]] | الـ hook يشتغل مع أي نوع |

الـ hooks بتشارك **المنطق** بين الـ components، مش الـ state.`,
          lines: [
            R`hook عام: [[<T>]] معناها إنه شغال مع أي نوع (نص، رقم، object)، وبيرجّع نفس النوع اللي دخل. و [[delay = 400]] قيمة افتراضية لو اللي بينادي مبعتش مدة.`,
            R`state جوه الـ hook شايلة القيمة «المتأخرة»، وبتبدأ بنفس القيمة الأولى. كل component بينادي [[useDebounce]] بياخد نسخة state خاصة بيه، مش مشتركة.`,
            R`effect بيشتغل بعد الرسم، وبيتعاد كل ما [[value]] أو [[delay]] يتغيروا (حسب الـ deps تحت).`,
            R`بيبدأ timer: بعد [[delay]] ملي ثانية يحط [[value]] في الـ state المتأخرة، وده بيعمل re-render للـ component اللي بيستخدم الـ hook. و [[id]] بنحتفظ بيه عشان نقدر نلغي الـ timer.`,
            R`الـ cleanup: React بتناديها قبل ما تشغّل الـ effect تاني (يعني لما [[value]] تتغير قبل ما المدة تخلص)، وكمان لما الـ component يتشال. فالـ timer القديم بيتلغى ويبدأ واحد جديد، والقيمة مبتتحدّثش غير لما الكتابة تقف [[delay]] كاملة. من غيرها كل حرف هيوصل متأخر، مش بس آخر واحد.`,
            R`قفلة الـ effect، والـ deps [[[value, delay]]]: لو شيلت [[value]] الـ effect مش هيعرف إن فيه قيمة جديدة، ولو شيلت الـ array خالص هيشتغل بعد كل render.`,
            R`بيرجّع القيمة المتأخرة بس. الـ hook ده بيخبي الـ state والـ effect جواه، واللي بيستخدمه بيشوف قيمة وخلاص.`,
            R`قفلة [[useDebounce]].`,
            R`صفحة بحث بتستخدم الـ hook.`,
            R`[[q]] هي اللي بتتكتب دلوقتي، وبتتحدّث مع كل حرف فالخانة تفضل سريعة الاستجابة.`,
            R`[[debouncedQ]] نفس [[q]] بس متأخرة: مبتتغيرش غير لما المستخدم يبطّل كتابة نص ثانية. فلو كتب «mug» بسرعة، [[debouncedQ]] هتتغير مرة واحدة بدل تلات مرات.`,
            R`الخانة controlled بـ [[q]] اللحظية (لو حطيت [[debouncedQ]] هنا الكتابة هتعلّق). و [[Results]] بتاخد المتأخرة، فالطلب أو الفلترة التقيلة بتحصل مرة بعد ما الكتابة تقف، مش مع كل حرف.`,
            R`قفلة [[SearchPage]].`,
          ],
          sol: R`لو كتبت «react» بسرعة هتلاقي [[search react]] مرة واحدة بعد نص ثانية من آخر حرف. كل حرف بيغيّر [[value]]، فالـ cleanup بيلغي الـ timeout اللي فات قبل ما يخلص، ومفيش غير آخر واحد اللي بيكمّل.

مع delay [[0]] هيطبع مع كل حرف ([[search r]]، [[search re]]...) لأن الـ timeout بيخلص قبل ما تلحق تكتب الحرف اللي بعده. ولو حطيت الـ log في جسم Results بدل الـ effect، هيطبع مع كل حرف بقيمة فاضية أو قديمة، ودا مش معناه إن الـ debounce بايظ: ده render عادي للابن مع أبوه، والـ query لسه متغيرتش.`,
          solCode: R`function Results({ query }: { query: string }) {
  useEffect(() => {
    console.log('search', query)
  }, [query])
  return <p>Results for: {query}</p>
}`
        },
        {
          cmd: "useLocalStorage",
          title: "state بتفضل بعد ما تقفل الصفحة",
          desc: R`hook بيشتغل زي [[useState]] بالظبط، بس بيقرا القيمة الأولى من localStorage ويكتب فيه مع كل تغيير. مناسب للثيم، وآخر تاب اتفتح، ومسودة فورم.

تلات حاجات لازم تتعمل صح: القراية الأولى lazy (دالة جوه [[useState]]) عشان متقراش التخزين مع كل render، و [[try/catch]] لأن الـ JSON ممكن يبقى بايظ أو التخزين مقفول، والكتابة في effect بعد ما الـ state تتغير، فالـ updater function تشتغل صح.`,
          example: R`export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw !== null ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* مليان أو مقفول */ }
  }, [key, value])
  return [value, setValue] as const
}
// const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('theme', 'light')`,
          try: R`استخدمه لعداد، واضغط كذا مرة واعمل refresh: الرقم باقي. بعدين من DevTools > Application > Local Storage غيّر القيمة لـ [[{bad json]] واعمل refresh: المفروض يرجع للقيمة الأولى من غير ما الصفحة تقع.`,
          flag: "script",
          deep: {
            why: "الـ state بتروح مع الـ refresh. حاجات زي الثيم واللغة لازم تفضل، والمستخدم هيضايق لو كل مرة يرجع يختارها. localStorage أبسط تخزين في المتصفح، والـ hook بيخلي استخدامه زي state عادية.",
            how: R`[[useState(() => ...)]] بينادي الدالة مرة واحدة بس في أول render. localStorage متزامن وبيقرا من الديسك، فمتقراهوش في كل render.

ليه الكتابة في effect؟ عشان [[setValue]] هنا هي بتاعة React نفسها، فبتقبل updater ([[setCount(c => c + 1)]]) وبتتجمع صح في الطابور. والـ effect بيكتب القيمة النهائية بعد الـ render.

في مشروع حقيقي كان الـ hook بيلف [[setValue]] بدالة بتحسب [[value(storedValue)]] من الـ closure وتكتب في localStorage على طول. المشكلة: لو اتنادت مرتين في نفس الـ event بـ updater، التانية بتحسب من نفس القيمة القديمة، فزيادتين بيبقوا واحدة. نفس bug الـ [[setCount(count + 1)]] مرتين.

حاجات تانية: localStorage بيخزّن نصوص بس (من هنا JSON)، وحده حوالي 5MB، والتاب التاني بيعرف بالتغيير من event اسمه [[storage]] لو عايز تزامن التابات. وفي Next.js مفيش localStorage على السيرفر، فالقراية وقت الرسم هتعمل hydration mismatch: اقراه في effect أو استخدم [[useSyncExternalStore]].

ولو الـ state دي جوه store عام، [[persist]] بتاع Zustand بيعمل ده لوحده (درس جاي).`,
            when: "تفضيلات المستخدم، ومسودات، وآخر اختيار. مش للبيانات الحساسة.",
            mistakes: R`توكن الدخول في localStorage: أي XSS يقراه، والأأمن httpOnly cookie (تاب أمان الموقع). و [[JSON.parse]] من غير try فالصفحة تقع لو القيمة بايظة. وتخزين بيانات كبيرة (localStorage بيوقف الـ main thread وهو بيكتب). والـ updater bug اللي فوق.`
          },
          teach: R`## الفكرة: [[useState]] بيقرا ويكتب في localStorage

hook شكله من برا زي [[useState]] بالظبط ([[[value, setValue]]])، بس القيمة الأولى جاية من localStorage لو موجودة، وكل تغيير بيتكتب فيه. فالقيمة بتفضل بعد الـ refresh وبعد ما تقفل المتصفح. اتشغّل في Vite 8.3 + React 19.3 في Chrome headless، والضغط والـ refresh بـ Playwright.

---

## ١. التعريف

~~~text useLocalStorage.ts
export function useLocalStorage<T>(key: string, initial: T) {
~~~

- [[<T>]]: generic، نوع القيمة بيتحدد من الاستخدام: [[useLocalStorage('count', 0)]] يبقى [[T]] هو [[number]].
- [[key]]: اسم الخانة في localStorage. [[initial]]: القيمة لو مفيش حاجة متخزنة.

## ٢. القراية الأولى (lazy)

~~~text useLocalStorage.ts
const [value, setValue] = useState<T>(() => {
  try {
    const raw = localStorage.getItem(key)
    return raw !== null ? (JSON.parse(raw) as T) : initial
  } catch {
    return initial
  }
})
~~~

- [[useState(() => ...)]]: لما تدّي [[useState]] **دالة** بدل قيمة، React بتناديها مرة واحدة بس في أول render (lazy initializer). لو كتبت [[useState(localStorage.getItem(key))]] كانت القراية هتحصل مع كل render وتترمي.
- [[localStorage.getItem(key)]]: بيرجّع النص المتخزن، أو [[null]] لو المفتاح مش موجود.
- [[raw !== null ? ... : initial]]: موجود؟ حوّله. مش موجود؟ القيمة الافتراضية.
- [[JSON.parse(raw)]]: localStorage بيخزّن **نصوص** بس، فالرقم [[3]] متخزن [["3"]]، والـ object متخزن JSON. [[JSON.parse]] بيرجّعه لأصله.
- [[as T]]: [[JSON.parse]] بيرجّع [[any]]، والـ [[as]] بيقول لـ TypeScript يعامله كـ [[T]]. (مفيش تحقق حقيقي: لو حد كتب نوع تاني في التخزين، هيعدّي.)
- [[try { ... } catch { ... }]]: لو [[JSON.parse]] رمى error (النص مش JSON سليم)، أو المتصفح قافل التخزين، نرجع للافتراضي بدل ما الصفحة تقع. [[catch]] من غير [[(e)]] مسموحة لو مش محتاج الـ error.

## ٣. الكتابة في effect

~~~text useLocalStorage.ts
useEffect(() => {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* مليان أو مقفول */ }
}, [key, value])
~~~

- [[JSON.stringify(value)]]: القيمة لنص JSON.
- [[localStorage.setItem]]: ممكن يرمي لو التخزين مليان (حوالي 5MB لكل موقع)، فبرضه جوه try.
- [[[key, value]]]: اكتب كل ما القيمة أو المفتاح يتغيروا.

ليه في effect ومش جوه دالة set بتاعتنا؟ عشان [[setValue]] اللي بنرجّعها هي بتاعة React نفسها، فبتقبل updater ([[c => c + 1]]) وبتتجمع صح. والـ effect بيكتب القيمة **النهائية** بعد الـ render.

## ٤. الرجوع

~~~text useLocalStorage.ts
return [value, setValue] as const
~~~

[[as const]] بيخلي TypeScript يفهم الـ array دي tuple ثابت: أول عنصر [[T]] وتاني عنصر دالة set. من غيرها النوع هيبقى array كل عنصر فيها «[[T]] أو دالة»، و [[count + 1]] مش هيعدّي.

---

## ٥. اللي حصل

[[ClickCounter]] من الـ solCode، وزودنا زرار [[+2]] بينادي [[setCount(c => c + 1)]] مرتين في نفس الضغطة. وكل خطوة بنطبع الزرار وقيمة [[localStorage.count]]:

~~~text الناتج (Chrome)
fresh                      button=0  localStorage.count="0"
after 3 clicks             button=3  localStorage.count="3"
after refresh              button=3  localStorage.count="3"
after +2                   button=5  localStorage.count="5"
set to bad json            button=5  localStorage.count="{bad json"
after refresh              button=0  localStorage.count="0"
~~~

- **fresh**: التخزين فاضي، فالقيمة [[0]]، والـ effect كتب [["0"]] على طول.
- **after refresh**: الـ lazy initializer قرا [["3"]] و [[JSON.parse]] رجّعه [[3]].
- **after +2**: الزيادتين اتحسبوا (3 لـ 5)، لأن الـ updaters بتتجمع في طابور React، والـ effect كتب النتيجة النهائية مرة.
- **bad json**: كتبنا [[{bad json]] بإيدنا. بعد الـ refresh، [[JSON.parse]] رمى:

~~~text Chrome
SyntaxError: Expected property name or '}' in JSON at position 1 (line 1 column 2)
~~~

الـ [[catch]] مسكه ورجّع [[0]]، والـ effect كتب [["0"]] فوق القيمة البايظة، فالتخزين اتصلّح لوحده والصفحة موقعتش.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[useState(() => ...)]] | يقرا التخزين مرة واحدة بس |
| [[JSON.parse]] / [[JSON.stringify]] | localStorage نصوص بس |
| [[try/catch]] في الاتنين | JSON بايظ، أو تخزين مليان أو مقفول |
| الكتابة في [[useEffect]] | الـ updaters تشتغل صح، والقيمة النهائية هي اللي تتكتب |
| [[as const]] | النوع يبقى tuple زي [[useState]] |

مش للبيانات الحساسة (توكنات الدخول): أي XSS يقدر يقرا localStorage.`,
          lines: [
            R`hook عام: [[key]] اسم الخانة في [[localStorage]]، و [[initial]] القيمة لو مفيش حاجة محفوظة. و [[<T>]] بيخلي نوع القيمة اللي راجعة هو نوع [[initial]].`,
            R`[[useState]] بدالة (lazy initializer): React بتنادي الدالة دي في أول render بس، وبعد كده بتتجاهلها. لو كتبت [[useState(readStorage())]] كانت القراية والـ [[JSON.parse]] هيحصلوا مع كل render على الفاضي.`,
            R`[[try]] لأن الخطوتين اللي جاية ممكن يرموا error: [[localStorage]] ممكن يبقى مقفول (إعدادات خصوصية) أو مش موجود (على السيرفر في SSR)، والنص المحفوظ ممكن يكون مش JSON صحيح.`,
            R`بيقرا النص المحفوظ تحت [[key]]. [[getItem]] بترجّع [[null]] لو المفتاح مش موجود، ودايمًا بترجّع نص، حتى لو اللي اتحفظ كان رقم.`,
            R`لو فيه نص، [[JSON.parse]] بيرجّعه القيمة الأصلية (رقم أو object) و [[as T]] بتقول لـ TypeScript نوعها. لو [[null]] (أول زيارة) بناخد [[initial]]. وبنقارن بـ [[!== null]] مش truthiness عشان النص الفاضي يتعامل صح.`,
            R`لو أي حاجة جوه [[try]] رمت error (JSON بايظ أو التخزين مقفول):`,
            R`بنرجع للقيمة الافتراضية، فالصفحة تشتغل عادي بدل ما تقع بسبب بيانات قديمة بايظة.`,
            R`قفلة الـ [[catch]].`,
            R`قفلة الدالة اللي اتبعتت لـ [[useState]]، وقوس [[useState]] نفسه.`,
            R`effect بيكتب القيمة في التخزين. بيشتغل بعد أول رسم (فبيكتب القيمة الأولى حتى لو كانت هي الافتراضية)، وبعدين بعد كل تغيير في [[key]] أو [[value]].`,
            R`[[JSON.stringify]] بيحوّل القيمة لنص عشان [[localStorage]] مبيشيلش غير نصوص. و [[try/catch]] لأن [[setItem]] بترمي لو التخزين مليان (QuotaExceededError) أو مقفول، ومش عايزين ده يوقع الـ component.`,
            R`الـ deps: لو [[value]] اتغيرت بـ [[setValue]] بيتحفظ، ولو [[key]] اتغير بيتكتب تحت المفتاح الجديد. ولو شيلت [[value]] من هنا، التغييرات مش هتتحفظ خالص.`,
            R`بيرجّع نفس شكل [[useState]]: [[[value, setValue]]] فاللي بيستخدمه يكتب [[const [theme, setTheme] = useLocalStorage('theme', 'light')]]. و [[as const]] بتخلي TypeScript يفهمها tuple (أول عنصر قيمة وتاني عنصر دالة) بدل array أي عنصر فيها ممكن يبقى أي حاجة من الاتنين.`,
            R`قفلة [[useLocalStorage]].`,
          ],
          sol: R`بعد refresh الرقم فاضل زي ما سبته، وفي Local Storage هتلاقي key [[count]] قيمته الرقم كنص JSON. بعد ما تغيرها لـ [[{bad json]] وتعمل refresh، [[JSON.parse]] بيرمي error، والـ catch بيرجّع القيمة الأولى ([[0]])، والـ effect بيكتب [[0]] فوق القيمة البايظة، فالتخزين اتصلّح لوحده.

لو الصفحة وقعت بـ [[SyntaxError: Expected property name or '}' in JSON at position 1]] (رسالة Chrome، وفي متصفحات تانية «Unexpected token»)، الـ try/catch مش حوالين الـ parse. ولو الرقم رجع صفر مع كل refresh من غير ما تبوّظ حاجة، غالبًا بتقرا في effect بعد الرسم بدل الـ lazy initializer، أو الـ key اتغير.`,
          solCode: R`function ClickCounter() {
  const [count, setCount] = useLocalStorage('count', 0)
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>
}`
        }
      ]
    }
]);
