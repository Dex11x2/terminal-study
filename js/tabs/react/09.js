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
          desc: R`الـ context بيخليك تحط قيمة فوق في الشجرة، وأي component تحت يقراها مباشرة من غير ما تعدّي على كل مستوى props. مناسب لحاجات قليلة التغيير كتير ناس محتاجاها: المستخدم الحالي، والثيم، واللغة.

في React 19 بتكتب [[<AuthContext value={...}>]] مباشرة بدل [[.Provider]]. والعادة تلف القراية في custom hook بيرمي error لو اتنده برا الـ provider. ومش لكل حاجة: كل تغيير في القيمة بيعيد رسم كل اللي بيقروها.`,
          example: R`type Auth = { user: User | null; logout: () => void }
const AuthContext = createContext<Auth | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const value = useMemo(() => ({ user, logout: () => setUser(null) }), [user])
  return <AuthContext value={value}>{children}</AuthContext>
}
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}`,
          try: R`استخدم [[useAuth()]] في component برا الـ AuthProvider واقرا رسالة الـ error. وبعدين شيل الـ useMemo وحط [[console.log]] في consumer: هتلاقيه بيعيد الرسم مع كل render للـ provider حتى لو user زي ما هو.`,
          flag: "script",
          deep: {
            why: "المستخدم الحالي محتاجه الـ header، وصفحة البروفايل، وزرار «اطلب»، و ٢٠ component تانيين في أعماق مختلفة. تعدّيه props من App لكل دول (prop drilling) بيخلي components في النص تاخد props مبتستخدمهاش.",
            how: R`[[createContext(default)]] بيعمل «قناة». الـ provider بيحط قيمة في القناة للي تحته، و [[useContext]] بيطلع لفوق لأقرب provider ويقرا قيمته. لو مفيش provider، بياخد الـ default (هنا null، والـ hook بيحوّلها لـ error واضح).

لما قيمة الـ provider تتغير (بـ [[Object.is]])، React بتعيد رسم كل component بيقرا الـ context ده، حتى لو في النص component ملفوف في [[memo]]. وأي component بيقرا الـ context كله، مش جزء منه: لو القيمة فيها user و theme، اللي بيقرا user بس هيعيد الرسم لما theme تتغير.

عشان كده: ثبّت القيمة بـ [[useMemo]] (وإلا كل render للـ provider بيعمل object جديد، وكل الـ consumers يعيدوا الرسم). وقسّم الـ contexts حسب معدل التغيير: [[AuthContext]] لوحده و [[ThemeContext]] لوحده، أو القيمة لوحدها والدوال لوحدها. وأي حاجة بتتغير كتير (مكان الماوس، أو نص بيتكتب) مكانها مش context. ولـ state عام بيتغير كتير ومحتاج كل component يقرا جزء بس، Zustand بالـ selectors أنسب.

وفي React 19 فيه [[use(AuthContext)]] بيعمل نفس الشغل بس ينفع يتنادى جوه if.`,
            when: "Theme، والمستخدم الحالي، واللغة، و feature flags، والـ state الداخلية لـ compound components (درس compound components في المستوى التالت). ومش لبيانات السيرفر (TanStack Query) ولا لـ state بتتغير كل ثانية.",
            mistakes: R`قيمة provider بتتعمل object جديد كل render. و context واحد عملاق فيه كل حاجة. وفي مشروع حقيقي كان فيه ٤ providers متداخلين (Auth و Currency و Cart و Toast)، و CartContext شايل بيانات السلة من الـ API بـ loading و error و cache يدوي: ده server state مكانه React Query. وتنسى إن الـ default بيتستخدم لما مفيش provider، فالـ bug بيبقى صامت بدل error.`
          },
          teach: R`## الفكرة: قناة من فوق لتحت

الـ context بيحط قيمة في «قناة» عند component فوق، وأي component تحته (مهما كان عمقه) يقراها على طول من غير ما الـ props تعدّي على كل مستوى. المثال بيعمل ٣ حاجات: القناة نفسها، و provider بيملاها، و hook بيقراها. اتشغّل في Vite 8.3 + React 19.3 في Chrome headless (من غير Strict Mode عشان كل سطر يتطبع مرة).

---

## ١. شكل القيمة والقناة

~~~text AuthContext.tsx
type Auth = { user: User | null; logout: () => void }
const AuthContext = createContext<Auth | null>(null)
~~~

- [[type Auth]]: نوع TypeScript للي جوه القناة: المستخدم (أو [[null]] لو مش داخل)، ودالة خروج. [[() => void]] يعني دالة مش بتاخد حاجة ومش بترجّع حاجة.
- [[createContext<Auth | null>(null)]]: بيعمل القناة. الـ [[null]] بين القوسين هو الـ **default**: القيمة اللي أي حد هياخدها لو قرا القناة ومفيش provider فوقه. اخترنا [[null]] عشان نكشف الحالة دي بعدين.

## ٢. الـ provider

~~~text AuthContext.tsx
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const value = useMemo(() => ({ user, logout: () => setUser(null) }), [user])
  return <AuthContext value={value}>{children}</AuthContext>
}
~~~

- [[children: ReactNode]]: أي حاجة هتتحط جوه [[<AuthProvider>...</AuthProvider>]]. [[ReactNode]] نوع «أي حاجة React تعرف ترسمها».
- [[useState]]: الـ state الحقيقية عايشة هنا، في الـ provider.
- [[useMemo(..., [user])]]: بيبني الـ object [[{ user, logout }]] **مرة واحدة**، ومش بيعمل واحد جديد غير لما [[user]] يتغير. ليه ده مهم؟ تحت في التجربة.
- [[<AuthContext value={value}>]]: في React 19 الـ context نفسه بيتكتب كـ component ويبقى provider. في React 18 كانت [[<AuthContext.Provider value={value}>]] (لسه شغالة).

## ٣. hook القراية

~~~text AuthContext.tsx
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
~~~

- [[useContext(AuthContext)]]: بيطلع لفوق في الشجرة لأقرب [[<AuthContext>]] ويرجّع قيمته. مفيش؟ يرجّع الـ default ([[null]]).
- [[if (!ctx) throw ...]]: [[!ctx]] صح لو [[ctx]] بـ [[null]]. بدل ما الـ null يعدّي ويوقع الكود بعدين في مكان بعيد، بنرمي error برسالة بتقول المشكلة بالظبط.
- بعد السطر ده TypeScript عارف إن [[ctx]] نوعه [[Auth]] مش [[Auth | null]]، فاللي بيستخدم [[useAuth()]] مش محتاج يتأكد من null.

---

## ٤. اللي حصل

ركّبنا [[Consumer]] بيقرا [[useAuth()]] ويطبع [[consumer render]] وفيه زرار Logout، وزرار [[tick]] جوه الـ provider بيغيّر state تانية خالص (زي ما الـ sol بيقول). وبدأنا بـ [[user]] قيمته Sara عشان يبقى فيه حد يعمل logout.

### مع الـ useMemo

~~~text الـ Console (Chrome)
[log] consumer render Sara
>> tick
>> tick
>> Logout
[log] consumer render null
~~~

الـ tick مرتين: الـ provider اترسم، بس [[value]] هو نفس الـ object (لأن [[user]] متغيرش)، فـ React مش بتعيد رسم الـ Consumer. الـ Logout غيّر [[user]]، فـ [[useMemo]] عمل object جديد، والـ Consumer اترسم وعرض «Logged out».

### من غير الـ useMemo

بدّلناها بـ [[const value = { user, logout: () => setUser(null) }]]:

~~~text الـ Console
[log] consumer render Sara
>> tick
[log] consumer render Sara
>> tick
[log] consumer render Sara
>> Logout
[log] consumer render null
~~~

كل tick عمل object جديد. React بتقارن القيمة القديمة بالجديدة بـ [[Object.is]]: نفس المحتوى بس مرجع مختلف، يعني «اتغيرت»، فكل اللي بيقرا الـ context بيترسم تاني. مع consumer واحد مش فارق، مع ٥٠ فارق.

> ليه الـ tick جوه الـ provider مش في App؟ لأن [[Consumer]] ابن App، فلو App اترسم، الـ Consumer هيترسم كابن عادي في الحالتين، ومش هتشوف أثر الـ context.

### برا الـ provider

حطينا component بينادي [[useAuth()]] من غير [[AuthProvider]] فوقه:

~~~text الـ Console
[pageerror] useAuth must be used inside <AuthProvider>
[warning] An error occurred in the <Outside> component.
~~~

الصفحة فضيت، والرسالة بتقول بالظبط إيه الغلط وفين. من غير الـ [[throw]]، كان هيرجع [[null]] والكود يقع بعدين بـ «Cannot read properties of null».

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[createContext(default)]] | القناة، والـ default لو مفيش provider |
| [[<Ctx value={v}>]] | بيحط [[v]] لكل اللي تحته (React 19) |
| [[useContext(Ctx)]] | يقرا أقرب provider فوقه |
| [[useMemo]] للقيمة | من غيرها كل render للـ provider بيعيد رسم كل الـ consumers |
| hook بيرمي error | null صامت يتحول لرسالة واضحة |

الـ context للحاجات قليلة التغيير اللي ناس كتير محتاجاها (المستخدم، والثيم، واللغة). أي تغيير في القيمة بيعيد رسم كل اللي بيقروها.`,
          lines: [
            R`شكل القيمة اللي هتتوزع على الـ components: المستخدم الحالي (أو [[null]] لو مش داخل)، ودالة [[logout]]. الـ type ده بيخلي أي حد بيقرا الـ context يعرف هيلاقي إيه.`,
            R`[[createContext]] بتعمل «قناة» تقدر تحط فيها قيمة فوق، وأي component تحت يقراها من غير ما تعدّيها prop prop. الـ default [[null]] هو اللي بيرجع لو حد قرا الـ context وهو مش جوه provider، وده اللي هنستخدمه عشان نكتشف الغلطة دي.`,
            R`الـ provider component: بيلف جزء من التطبيق، و [[children]] هو أي حاجة تتكتب جواه (زي [[<AuthProvider><App /></AuthProvider>]]). نوعها [[ReactNode]] يعني أي حاجة React يعرف يرسمها.`,
            R`الـ state الحقيقية بتاعة المستخدم عايشة هنا، في الـ provider، مش في الـ context نفسه. أي [[setUser]] بتعمل re-render للـ provider، وده بيوصل قيمة جديدة لكل اللي بيقروا.`,
            R`بنبني الـ object اللي هيتوزع جوه [[useMemo]] بـ deps [[[user]]]. ليه؟ لو كتبته من غير memo، كل re-render للـ provider (حتى لسبب ملوش علاقة) هيعمل object جديد، و React بيقارن قيمة الـ context بالمرجع، فكل اللي بيقروا هيترسموا تاني على الفاضي. و [[setUser]] ثابتة فمش محتاجة تبقى في الـ deps.`,
            R`في React 19 الـ context نفسه بيتكتب كـ provider: [[<AuthContext value={...}>]]، والقديم [[<AuthContext.Provider>]] لسه شغال. الـ [[value]] هي اللي أي [[useContext(AuthContext)]] تحت هيلاقيها، و [[{children}]] بيرسم الأولاد جوه.`,
            R`قفلة [[AuthProvider]].`,
            R`custom hook للقراية: بدل ما كل component يكتب [[useContext(AuthContext)]] ويتحقق من [[null]] بنفسه، كله بينادي [[useAuth()]]. واسمه بيبدأ بـ [[use]] عشان React و الـ linter يعاملوه كـ hook.`,
            R`[[useContext]] بترجّع قيمة أقرب provider لـ [[AuthContext]] فوق الـ component ده في الشجرة. وأي component بينادي السطر ده بيعمل re-render لوحده كل ما الـ [[value]] تتغير، حتى لو الأب بتاعه ماترسمش.`,
            R`لو مفيش provider فوق، القيمة هتبقى الـ default [[null]]، فبنرمي error برسالة بتقول الحل بالظبط. من غير السطر ده، الغلطة هتظهر بعدين كـ «Cannot read properties of null» في مكان بعيد ومش واضح.`,
            R`بعد الـ [[if]]، TypeScript عارف إن [[ctx]] نوعها [[Auth]] مش [[null]]، فاللي بيستخدم [[useAuth()]] يقرا [[user]] و [[logout]] من غير [[?.]] ولا [[!]].`,
            R`قفلة [[useAuth]].`,
          ],
          sol: R`برا الـ provider الصفحة بتقع وفي الـ console (و overlay بتاع Vite) هتلاقي [[Error: useAuth must be used inside <AuthProvider>]]. ده أحسن من إن [[ctx]] يطلع null وتقع بعدين بـ «Cannot read properties of null» في مكان بعيد.

الجزء التاني محتاج الـ provider يعيد الرسم لسبب تاني غير user، وإلا مش هتشوف فرق. زوّد في AuthProvider state زي [[tick]] بزرار. بالـ useMemo الـ consumer بيطبع مرة واحدة بس مهما دوست، ومن غيرها بيطبع مع كل ضغطة، لأن [[{ user, logout }]] بقى object جديد كل render، و React بتقارن قيمة الـ context بـ [[Object.is]]. (لو حطيت الـ state في App فوق الـ provider، الـ consumer هيعيد الرسم في الحالتين لأنه ابن App عادي، فمش هتشوف الفرق.)`,
          solCode: R`export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [tick, setTick] = useState(0)
  const value = { user, logout: () => setUser(null) } // من غير useMemo للتجربة
  return (
    <AuthContext value={value}>
      <button onClick={() => setTick(t => t + 1)}>tick {tick}</button>
      {children}
    </AuthContext>
  )
}
function Consumer() {
  useAuth()
  console.log('consumer render')
  return null
}`
        },
        {
          cmd: "reducer + context",
          title: "wizard من كذا خطوة: reducer واحد وكل الخطوات تقراه",
          desc: R`لما الـ state بتاعة الـ reducer محتاجاها components كتير في أعماق مختلفة (كل خطوة في الـ wizard component لوحده، والـ header بيعرض رقم الخطوة، والملخص على الجنب)، حط الـ reducer في provider وابعت الـ state والـ dispatch في contextين منفصلين.

كده أي خطوة تقرا اللي محتاجاه بـ [[useCheckout()]] وتبعت أحداث بـ [[useCheckoutDispatch()]]، من غير ما تعدّي props على كل مستوى.`,
          example: R`import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react'

const StateCtx = createContext<State | null>(null)
const DispatchCtx = createContext<Dispatch<Action> | null>(null)

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(checkoutReducer, initial)
  return <StateCtx value={state}><DispatchCtx value={dispatch}>{children}</DispatchCtx></StateCtx>
}
export function useCheckout() {
  const state = useContext(StateCtx)
  if (!state) throw new Error('useCheckout must be used inside <CheckoutProvider>')
  return state
}
export function useCheckoutDispatch() {
  const dispatch = useContext(DispatchCtx)
  if (!dispatch) throw new Error('useCheckoutDispatch must be used inside <CheckoutProvider>')
  return dispatch
}
function ShippingStep() {
  const { shipping } = useCheckout()
  const dispatch = useCheckoutDispatch()
  return <><input aria-label="City" value={shipping.city} onChange={e => dispatch({ type: 'setShipping', city: e.target.value })} /><button onClick={() => dispatch({ type: 'next' })}>Next</button></>
}
const StepTitle = () => <h2>Step {useCheckout().step}</h2>
export const Checkout = () => <CheckoutProvider><StepTitle /><ShippingStep /></CheckoutProvider>`,
          try: R`كمّل الـ wizard: [[PaymentStep]] فيه radio لـ cash و card، و [[ReviewStep]] بيعرض المدينة وطريقة الدفع وزرار «أكّد» بيعمل [[reset]]. اعرض الخطوة المناسبة حسب [[state.step]]. بعدين اعمل component [[BackButton]] بيستخدم [[useCheckoutDispatch()]] بس، وحط فيه [[console.log('BackButton render')]]: اكتب في خانة المدينة وشوف هل بيطبع مع كل حرف.`,
          flag: "script",
          deep: {
            why: R`الـ wizard بطبيعته متقسم: كل خطوة component، وفيه مؤشر الخطوات فوق، وملخص الطلب على الجنب، وكلهم محتاجين نفس البيانات. من غير context، الأب الكبير بيعدّي [[state]] و [[dispatch]] لكل واحد. ومن غير reducer، كل خطوة بتعمل setState بقواعدها هي، فالقواعد بتتفرق. الاتنين مع بعض هما «Redux صغير» جوه React من غير مكتبة.`,
            how: R`contextين مش واحد: [[dispatch]] مرجعها ثابت للأبد، فالـ [[DispatchCtx]] قيمته عمرها ما بتتغير، وأي component بيقرا الـ dispatch بس (زرار Back مثلًا) مش هيعيد الرسم لما المستخدم يكتب. لو حطيتهم في object واحد [[{ state, dispatch }]]، كل consumer هيعيد الرسم مع كل حرف. وكده كمان مش محتاج [[useMemo]] للقيمة، لأن [[state]] نفسها بتتغير بس لما الـ reducer يرجّع object جديد.

الـ hooks اللي بترمي error برا الـ provider بتحوّل bug صامت (قيمة null) لرسالة واضحة، و TypeScript بعدها عارف إن القيمة موجودة.

الـ state بتتصفّر لو الـ provider اتشال من الشجرة: لو الـ wizard في modal بيتقفل، البيانات بتروح. لو عايزها تفضل، ارفع الـ provider فوق، أو خزّن مسودة (الـ init function بتاعة useReducer تقرا من localStorage).

وأي component بيقرا [[useCheckout()]] بيعيد الرسم مع أي تغيير في الـ state كلها، حتى لو بيقرا [[step]] بس. لـ wizard عادي ده مش فارق. لو الـ state كبيرة وبتتغير كتير وفيه components كتير بتقرا أجزاء صغيرة، Zustand بالـ selectors أنسب.`,
            when: R`wizard أو checkout من كذا خطوة، أو محرر فيه toolbar و sidebar و canvas بيشتغلوا على نفس البيانات، أو أي feature state ليها قواعد ومحتاجاها components كتير جوه جزء واحد من التطبيق.`,
            mistakes: R`context واحد فيه [[{ state, dispatch }]] من غير تفكير، فالأزرار اللي بتبعت بس بتعيد الرسم مع كل حرف. وتحط الـ provider فوق التطبيق كله وهو محتاج جوه صفحة الـ checkout بس. وتخزّن بيانات السيرفر (المنتجات والأسعار) في الـ reducer بدل React Query. وتنادي [[useCheckout()]] في component برا الـ provider فتاخد error، والحل مكان الـ provider مش إنك تشيل الـ throw.`
          },
          teach: R`## الفكرة: الـ reducer في provider، والـ state والـ dispatch في قناتين

الدرس ده بيجمع الدرسين اللي فاتوا: [[useReducer]] (قواعد التغيير في مكان واحد) جوه provider، و [[useContext]] (أي component تحت يوصل له). نفس [[checkoutReducer]] و [[initial]] و [[State]] و [[Action]] من درس useReducer. اتشغّل في Vite 8.3 + React 19.3 في Chrome headless، والكتابة والضغط بـ Playwright (من غير Strict Mode عشان كل سطر يتطبع مرة).

---

## ١. الـ imports

~~~text CheckoutContext.tsx
import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react'
~~~

[[type Dispatch]] و [[type ReactNode]] أنواع TypeScript بس. كلمة [[type]] قدامهم بتقول «ده import للـ types، امسحه وقت الـ build». [[Dispatch<Action>]] نوع دالة بتاخد [[Action]] ومبترجّعش حاجة، يعني نوع [[dispatch]].

## ٢. قناتين مش واحدة

~~~text CheckoutContext.tsx
const StateCtx = createContext<State | null>(null)
const DispatchCtx = createContext<Dispatch<Action> | null>(null)
~~~

- [[StateCtx]]: فيها الـ state، وبتتغير مع كل حرف وكل خطوة.
- [[DispatchCtx]]: فيها [[dispatch]]، و [[dispatch]] مرجعها ثابت طول عمر الـ component، فالقيمة دي **عمرها ما بتتغير**.

ليه ده فارق؟ تحت في التجربة.

## ٣. الـ provider

~~~text CheckoutContext.tsx
export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(checkoutReducer, initial)
  return <StateCtx value={state}><DispatchCtx value={dispatch}>{children}</DispatchCtx></StateCtx>
}
~~~

- [[useReducer]] عايش هنا، مرة واحدة للـ wizard كله.
- الـ providers متداخلين: [[StateCtx]] برة و [[DispatchCtx]] جوه، و [[children]] جوه الاتنين، فأي component تحت يقدر يقرا من أي واحدة.
- مش محتاجين [[useMemo]] هنا (زي درس useContext) لأن [[state]] نفسها object مبيتعملش جديد غير لما الـ reducer يرجّع واحد جديد، و [[dispatch]] ثابتة.

## ٤. hooks القراية

~~~text CheckoutContext.tsx
export function useCheckout() {
  const state = useContext(StateCtx)
  if (!state) throw new Error('useCheckout must be used inside <CheckoutProvider>')
  return state
}
export function useCheckoutDispatch() {
  const dispatch = useContext(DispatchCtx)
  if (!dispatch) throw new Error('useCheckoutDispatch must be used inside <CheckoutProvider>')
  return dispatch
}
~~~

نفس فكرة [[useAuth]]: اقرا، ولو [[null]] (مفيش provider) ارمي error واضح، وبعدها TypeScript عارف إن القيمة موجودة.

## ٥. الخطوات

~~~text Checkout.tsx
function ShippingStep() {
  const { shipping } = useCheckout()
  const dispatch = useCheckoutDispatch()
  return <><input aria-label="City" value={shipping.city} onChange={e => dispatch({ type: 'setShipping', city: e.target.value })} /><button onClick={() => dispatch({ type: 'next' })}>Next</button></>
}
~~~

- [[const { shipping } = useCheckout()]]: خد [[shipping]] بس من الـ state.
- [[<>...</>]]: Fragment، بيلم عنصرين من غير ما يزوّد [[<div>]].
- [[aria-label="City"]]: اسم للخانة لقارئ الشاشة (وللاختبارات تلاقيها بيه).
- [[onChange]]: كل حرف بيبعت [[setShipping]] بالقيمة الجديدة ([[e.target.value]]). الخانة controlled: قيمتها جاية من الـ state.
- Next بيبعت [[next]] وبس. القاعدة «مينفعش من غير مدينة» في الـ reducer.

~~~text Checkout.tsx
const StepTitle = () => <h2>Step {useCheckout().step}</h2>
export const Checkout = () => <CheckoutProvider><StepTitle /><ShippingStep /></CheckoutProvider>
~~~

- [[StepTitle]] component بسطر واحد (arrow function بترجّع JSX)، بيقرا [[step]] من نفس الـ state. مفيش props اتعدّت.
- [[Checkout]] بيلف كل حاجة في الـ provider.

---

## ٦. اللي حصل

شغّلنا الـ wizard الكامل من الـ solCode ([[PaymentStep]] و [[ReviewStep]] و [[BackButton]] و [[CurrentStep]] بيختار الخطوة حسب [[step]])، و [[console.log]] في [[StepTitle]] و [[BackButton]]. كتبنا Cai، و Next، واخترنا Card، و Next، و Confirm:

~~~text الـ Console (Chrome)
[log] StepTitle render 1
[log] BackButton render
>> type Cai
[log] StepTitle render 1
[log] StepTitle render 1
[log] StepTitle render 1
>> Next
[log] StepTitle render 2
>> Card
[log] StepTitle render 2
>> Next
[log] StepTitle render 3
>> Confirm
[log] StepTitle render 1
~~~

~~~text الـ HTML في الخطوة ٣
<h2>Step 3</h2><p>Cai · card <button>Confirm</button></p><button>Back</button>
~~~

- [[StepTitle]] بيقرا [[useCheckout()]]، فبيترسم مع **كل** تغيير في الـ state: ٣ حروف = ٣ renders، حتى لو [[step]] متغيرش. ده الثمن العادي للـ context.
- [[BackButton]] اترسم **مرة واحدة** بس طول التجربة، لأنه بيقرا [[DispatchCtx]] بس، وقيمتها متغيرتش أبدًا.
- بعد Confirm رجعنا [[Step 1]] والخانة فاضية: [[reset]] رجّع [[initial]].

### لو حطيناهم في قناة واحدة

عملنا نسخة فيها context واحد قيمته [[{ state, dispatch }]]، و [[BackButton]] بياخد [[dispatch]] منه:

~~~text الـ Console
[log] BackButton render
>> type Cai
[log] BackButton render
[log] BackButton render
[log] BackButton render
~~~

كل حرف بيعمل object جديد [[{ state, dispatch }]]، فكل اللي بيقرا القناة (حتى اللي محتاج dispatch بس) بيترسم تاني. القناتين بيحلّوا ده من غير أي [[memo]].

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[useReducer]] في الـ provider | state واحدة وقواعد واحدة للـ wizard كله |
| [[StateCtx]] | الـ state، واللي بيقراها بيترسم مع أي تغيير فيها |
| [[DispatchCtx]] | [[dispatch]] الثابتة، واللي بيقراها بس مبيترسمش |
| [[useCheckout()]] و [[useCheckoutDispatch()]] | قراية آمنة بتقع برسالة واضحة برا الـ provider |

لو الـ provider اتشال من الشجرة (الـ modal اتقفل مثلًا) الـ state بتروح معاه.`,
          lines: [
            R`بنجيب [[createContext]] و [[useContext]] للقنوات، و [[useReducer]] للـ state. و [[type Dispatch]] و [[type ReactNode]] أنواع بس (كلمة [[type]] بتقول كده)، فمبيدخلوش في الـ bundle.`,
            R`context أول شايل الـ state نفسها، و default [[null]] عشان نكشف لو حد استخدمه برا الـ provider. أي component بيقرا القناة دي بيعمل re-render مع كل تغيير في الـ state.`,
            R`context تاني منفصل للـ [[dispatch]] بس. React ضامنة إن [[dispatch]] مرجعها ثابت طول عمر الـ component، فالـ components اللي بتبعت أحداث بس (زي زرار) ومبتقراش الـ state مش هتترسم تاني لما الـ state تتغير.`,
            R`الـ provider اللي بيلف الـ wizard كله، و [[children]] هي الخطوات اللي جواه.`,
            R`نفس [[checkoutReducer]] و [[initial]] بتوع الدرس اللي فات، بس دلوقتي عايشين في مكان واحد فوق، بدل ما كل خطوة تحتاج تاخدهم props.`,
            R`بنحط الـ state في قناة والـ [[dispatch]] في قناة، والاتنين متداخلين حوالين [[children]]. في React 19 الـ context نفسه بيتكتب كـ provider بـ [[value]]. ولأن [[children]] اتعملت فوق في [[Checkout]]، تغيير الـ state بيرسم تاني اللي بيقرا [[StateCtx]] بس، مش كل الأولاد (جرّبناها: component بيقرا [[DispatchCtx]] بس فضل متعملش له render).`,
            R`قفلة [[CheckoutProvider]].`,
            R`custom hook لقراية الـ state، عشان كل الخطوات تنادي [[useCheckout()]] بدل ما تعرف اسم الـ context وتتحقق من [[null]] بنفسها.`,
            R`بيقرا الـ state من أقرب [[StateCtx]]، والـ component اللي بينادي ده بيتسجل إنه بيقرا القناة دي، فيعمل re-render مع كل حدث بيغيّر الـ state.`,
            R`لو مفيش provider فوق، القيمة [[null]] فبنرمي error واضح فيه اسم الـ provider الناقص، بدل «Cannot read properties of null» بعدين في مكان مش مفهوم.`,
            R`بنرجّع الـ state، و TypeScript عارف إنها [[State]] مش [[null]] بعد الـ [[if]].`,
            R`قفلة [[useCheckout]].`,
            R`custom hook تاني لـ [[dispatch]] بس. الـ component اللي بيبعت أحداث ومبيعرضش بيانات يستخدم ده لوحده، فمبيتربطش بتغييرات الـ state.`,
            R`بيقرا الـ [[dispatch]] من [[DispatchCtx]]. ولأن قيمتها عمرها ما بتتغير، السطر ده عمره ما هيسبب re-render.`,
            R`نفس الحماية: لو اتنادى برا الـ provider، error فيه اسم الـ hook والـ provider المطلوب.`,
            R`بنرجّع [[dispatch]] بنوعها [[Dispatch<Action>]]، فـ TypeScript يرفض أي حدث مش من الأنواع المعرّفة.`,
            R`قفلة [[useCheckoutDispatch]].`,
            R`خطوة الشحن: component عادي جوه الـ wizard، مش بياخد أي props.`,
            R`بيقرا [[shipping]] من الـ state المشتركة، فالخطوة دي هتترسم تاني مع كل حرف بيتكتب (لأن الـ state بتتغير).`,
            R`وبياخد [[dispatch]] عشان يبعت الأحداث.`,
            R`الخانة controlled: قيمتها من الـ state، و [[onChange]] بيبعت حدث [[setShipping]] بالقيمة الجديدة مع كل حرف. والزرار بيبعت [[next]] بس من غير ما يقرر حاجة، والـ reducer هو اللي يرفض لو المدينة فاضية. و [[<>...</>]] Fragment عشان نرجّع عنصرين من غير div زيادة.`,
            R`قفلة [[ShippingStep]].`,
            R`عنوان الخطوة: arrow component بيقرا [[step]] بـ [[useCheckout()]] جوه الـ JSX مباشرة. ده نداء hook عادي لأنه بيحصل كل render وبنفس الترتيب. ولما الخطوة تتغير بيتحدّث لوحده، من غير ما حد يبعتله الرقم.`,
            R`الـ wizard كله: الـ provider بيلف العنوان والخطوة، فالاتنين بيشوفوا نفس الـ state. لو [[StepTitle]] اتحطت برا [[CheckoutProvider]]، الـ hook هيرمي الـ error اللي كتبناه.`,
          ],
          sol: R`الـ BackButton مش المفروض يطبع مع كل حرف، لأنه بيقرا [[DispatchCtx]] بس، وقيمته ثابتة. لو بيطبع، يا إما حاطط الـ state والـ dispatch في context واحد، يا إما الـ BackButton ابن مباشر لـ component بيعيد الرسم (زي الخطوة نفسها) فبيترسم معاه كابن عادي، وده مش ذنب الـ context. حطه جنب الخطوات مش جواها، أو لفّه في [[memo]]، وشوف الفرق.

الـ wizard الصح: Next من غير مدينة مبيعملش حاجة، وفي الخطوة ٢ Next من غير طريقة دفع كمان لازم يتمنع (ضيف القاعدة دي في الـ reducer نفسه مش في الزرار)، و «أكّد» بيرجّعك لـ Step 1 وخانة فاضية.`,
          solCode: R`function PaymentStep() {
  const { payment } = useCheckout()
  const dispatch = useCheckoutDispatch()
  return (
    <fieldset>
      <label><input type="radio" name="pay" checked={payment === 'cash'} onChange={() => dispatch({ type: 'setPayment', method: 'cash' })} /> Cash</label>
      <label><input type="radio" name="pay" checked={payment === 'card'} onChange={() => dispatch({ type: 'setPayment', method: 'card' })} /> Card</label>
      <button onClick={() => dispatch({ type: 'next' })}>Next</button>
    </fieldset>
  )
}
function ReviewStep() {
  const { shipping, payment } = useCheckout()
  const dispatch = useCheckoutDispatch()
  return <p>{shipping.city} · {payment} <button onClick={() => dispatch({ type: 'reset' })}>Confirm</button></p>
}
function BackButton() {
  const dispatch = useCheckoutDispatch()
  console.log('BackButton render')
  return <button onClick={() => dispatch({ type: 'back' })}>Back</button>
}
function CurrentStep() {
  const { step } = useCheckout()
  return step === 1 ? <ShippingStep /> : step === 2 ? <PaymentStep /> : <ReviewStep />
}
export const Checkout = () => (
  <CheckoutProvider><StepTitle /><CurrentStep /><BackButton /></CheckoutProvider>
)
// وفي الـ reducer:
// if (state.step === 2 && !state.payment) return state`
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
