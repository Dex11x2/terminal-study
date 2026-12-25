// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "refs و effects: لما تتعامل مع حاجة برّه React",
      l: 1,
      n: "هتوصّل React بالمتصفح والشبكة وتقفل اللي فتحته: من غير loops، ولا اشتراكات متسابة، ولا ردود متلخبطة.",
      items: [
        {
          cmd: "useRef",
          title: "امسك عنصر DOM أو افتكر قيمة من غير ما تعيد الرسم",
          learn: R`تفتكر قيمة بين الرسمات من غير ما تظهر على الشاشة، زي رقم timer، وتمسك عنصر في الصفحة وتقوله «خد المؤشر». وتعرف إمتى دي شغلة state.`,
          out: R`تايمر استراحة بيبدأ ويقف مهما الشاشة اترسمت، ومؤشر بينزل في خانة الملاحظة لوحده.`,
          pre: [{ to: "react/إمتى بيعيد الرسم", why: R`المتغير العادي بيتعمل من الأول مع كل رسمة` }, { to: "react/pure components", why: R`إيه اللي ممنوع وقت الرسم` }, { to: "react/events", why: R`دالة الضغطة بتشتغل بعد الرسم` }],
          desc: R`الـ component محتاج أحيانًا يفتكر حاجة محدش هيشوفها: رقم timer عشان يوقفه، أو عنصر في الصفحة. [[useRef]] صندوق بيفضل هو نفسه بين الرسمات، وتغيير اللي جواه مبيرسمش. هنا هتبني بيه تايمر، وتشوف إمتى يبقى غلط.`,
          example: R`import { useRef, useState } from 'react'

export default function Break() {
  const [tenths, setTenths] = useState(0)
  const timerRef = useRef(null)
  const noteRef = useRef(null)

  function handleStart() {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setTenths(t => t + 1), 100)
  }

  function handleStop() {
    clearInterval(timerRef.current)
    noteRef.current.focus()
  }

  return (
    <main>
      <h3>الاستراحة: {(tenths / 10).toFixed(1)} ثانية</h3>
      <button onClick={handleStart}>ابدأ</button> <button onClick={handleStop}>وقّف</button>
      <p><label>ملاحظة <input ref={noteRef} /></label></p>
    </main>
  )
}`,
          try: R`شيل سطر [[clearInterval]] الأول (اللي جوه [[handleStart]])، ودوس «ابدأ» مرتين، وبعدها «وقّف». التايمر هيقف؟ وليه؟`,
          flag: "script",
          deep: {
            why: R`الـ state ليها وظيفتين مع بعض: تفتكر، وترسم. فيه قيم محتاجة الأولى بس. رقم الـ timer محدش بيشوفه، ومن غيره مش هتعرف توقفه.`,
            how: R`[[useRef(x)]] بيرجّع object عادي فيه خانة واحدة اسمها [[current]]، ومع كل رسمة بيرجّع نفس الـ object. React مش بتراقبه، فلما تكتب فيه محدش بيعرف. ولما تحطه على عنصر بـ [[ref={…}]]، React هي اللي بتكتب العنصر في [[current]] بعد ما تعمله.`,
            when: R`رقم timer، وعنصر هتناديله [[focus]] أو scroll، و object من مكتبة مش React. أي حاجة الشاشة بتقراها مكانها state.`,
            mistakes: R`ref لقيمة معروضة (قسم ٢). وقراية [[current]] أو كتابتها وقت الرسم (قسم ٣). و [[useRef(new Bell())]] اللي بيعمل جرس كل رسمة ويرميه (قسم ٤).`
          },
          teach: R`## المشكلة: زرار «وقّف» مش بيوقّف

تايمر استراحة. رقم الـ timer محفوظ في [[let]] عشان نوقفه بيه. دوس «ابدأ»، استنى ثانية، ودوس «وقّف»:

~~~react 160 App.jsx
import { useState } from 'react'

export default function App() {
  const [tenths, setTenths] = useState(0)
  let timer

  function handleStart() {
    timer = setInterval(() => setTenths(t => t + 1), 100)
    console.log('بدأ')
  }

  function handleStop() {
    console.log('هيوقف', timer)
    clearInterval(timer)
  }

  return (
    <main>
      <h3>الاستراحة: {(tenths / 10).toFixed(1)} ثانية</h3>
      <button onClick={handleStart}>ابدأ</button> <button onClick={handleStop}>وقّف</button>
    </main>
  )
}
~~~

الـ Console بيقول [[هيوقف undefined]]. الدالة اتنادت من الأول مع كل رسمة، و [[let timer]] اتعملت من الأول معاها. زرار «وقّف» اللي على الشاشة دلوقتي بتاع آخر رسمة، والـ [[timer]] بتاعته فاضي. والـ lint قالها قبل ما تجرّب: [[Cannot reassign variable after render completes]].

---

## ١. [[useRef]]: صندوق بيفضل هو هو

~~~jsx
const timerRef = useRef(null)
~~~

بيرجّع object فيه خانة واحدة: [[{ current: null }]]. في كل رسمة بتاخد **نفس الـ object**، فاللي كتبته فيه من رسمة فاتت لسه موجود. جرّب نفس الخطوات:

~~~react 160 App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [tenths, setTenths] = useState(0)
  const timerRef = useRef(null)

  function handleStart() {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setTenths(t => t + 1), 100)
  }

  function handleStop() {
    clearInterval(timerRef.current)
  }

  return (
    <main>
      <h3>الاستراحة: {(tenths / 10).toFixed(1)} ثانية</h3>
      <button onClick={handleStart}>ابدأ</button> <button onClick={handleStop}>وقّف</button>
    </main>
  )
}
~~~

- [[timerRef.current = …]] بتكتب في الصندوق. مفيش دالة set، ومفيش رسمة.
- [[clearInterval]] في أول [[handleStart]]: من غيرها دوستين على «ابدأ» يعملوا اتنين timer، والتاني بيمسح رقم الأول، فمحدش يعرف يوقفه. ومع [[null]] مبتعملش حاجة.

> لو التايمر اتشال من الصفحة وهو شغال، الـ interval هيفضل يعد في السر. قفله بيحصل في درس «useEffect».

---

## ٢. ref ولا state ولا متغير؟

دوس «زوّد» ٣ مرات، وبص على السطر. وبعدها دوس «ارسم»:

~~~react 170 App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [draws, setDraws] = useState(0)
  const calledRef = useRef(0)
  let called = 0

  function handleCall() {
    called += 1
    calledRef.current += 1
    console.log('let:', called, 'ref:', calledRef.current)
  }

  return (
    <main>
      <button onClick={handleCall}>زوّد</button> <button onClick={() => setDraws(draws + 1)}>ارسم</button>
      <p>على الشاشة: let {called}، و ref {calledRef.current}</p>
    </main>
  )
}
~~~

الـ Console وصل 3 والشاشة واقفة على 0. بعد «ارسم»: الـ ref ظهر 3، والـ let رجع 0. يعني الـ ref **فاكر، بس مبيقولش لحد**.

| | بيفضل بين الرسمات | تغييره بيرسم | لكل نسخة لوحدها |
|---|---|---|---|
| [[let]] جوه الـ component | لأ | لأ | آه |
| متغير برّه الـ component | آه | لأ | لأ، كل النسخ بتكتب فيه |
| [[useRef]] | آه | لأ | آه |
| [[useState]] | آه | آه | آه |

السؤال اللي بيحسم: **الشاشة بتقراها؟** آه: state. لأ: ref.

---

## ٣. متلمسش [[current]] وقت الرسم

سطر [[{calledRef.current}]] اللي فوق كان غلط عن قصد. الشاشة بقت معتمدة على قيمة React مش عارفة إنها اتغيرت، فطلعت قديمة. القاعدة: اقرا واكتب [[current]] في دوال الأحداث وفي الـ effects بس. الـ lint بيمسكها:

~~~text ESLint، قاعدة react-hooks/refs
Error: Cannot access refs during render
~~~

### الـ lint زعلان من object عادي

~~~jsx
const pageRef = { current: page }
return <p>{pageRef.current}</p>
~~~

ده مش ref أصلًا، وطلعت نفس الرسالة. القاعدة بتعرف الـ ref من **اسمه** كمان: أي اسم آخره [[Ref]] وبعده [[.current]]. الحل اسم تاني: [[const box = { current: page }]]، والرسالة راحت.

---

## ٤. الاستثناء: حاجة بتتعمل مرة

جرس النداء object من class. دوس «أي رسمة» ٣ مرات، وعدّ كام جرس اتعمل:

~~~react 150 App.jsx
import { useRef, useState } from 'react'
import { Bell } from './bell'

export default function App() {
  const [draws, setDraws] = useState(0)
  const wastedRef = useRef(new Bell('أ'))

  const onceRef = useRef(null)
  if (onceRef.current === null) {
    onceRef.current = new Bell('ب')
  }

  return (
    <main>
      <button onClick={() => setDraws(draws + 1)}>أي رسمة: {draws}</button>{' '}
      <button onClick={() => { wastedRef.current.ring(); onceRef.current.ring() }}>رن</button>
    </main>
  )
}
//// bell.js
export class Bell {
  constructor(name) {
    this.name = name
    console.log('اتعمل جرس', name)
  }
  ring() {
    console.log('ترررن من', this.name)
  }
}
~~~

«أ» اتعمل ٤ مرات، و«ب» مرة. الاتنين شغالين، لأن React بتاخد القيمة الأولى مرة وبتتجاهل الباقي. بس [[new Bell('أ')]] مكتوبة كـ argument، و JavaScript بتحسبه **قبل** ما تنادي [[useRef]].

شرط [[=== null]] بيكتب في الـ ref وقت الرسم، وده مسموح هنا بس: بيحصل مرة، ونتيجته واحدة دايمًا. واكتبها [[=== null]] بالظبط: مع [[if (!onceRef.current)]] الـ lint اعترض.

---

## ٥. امسك عنصر في الصفحة

~~~react 170 App.jsx
import { useRef } from 'react'

export default function App() {
  const noteRef = useRef(null)
  console.log('وقت الرسم:', noteRef.current)

  function handleStop() {
    console.log('وقت الضغطة:', noteRef.current.tagName)
    noteRef.current.focus()
  }

  return (
    <main>
      <button onClick={handleStop}>وقّف، واكتب ملاحظة</button>
      <p><label>ملاحظة <input ref={noteRef} /></label></p>
    </main>
  )
}
~~~

[[ref={noteRef}]] معناها «لما تعملي الخانة دي، حطيها في [[noteRef.current]]». أول رسمة بتطبع [[null]]: الخانة لسه متعملتش. وقت الضغطة العنصر الحقيقي موجود، بكل اللي تعرفه عنه: [[focus]] و [[value]] و [[scrollIntoView]]. ولو العنصر اتشال من الصفحة، بترجع [[null]].

---

## الخلاصة

- الشاشة بتقراها: state. إنت بس اللي محتاجها: ref.
- [[current]] في دوال الأحداث والـ effects، مش وقت الرسم.
- حاجة تقيلة: [[useRef(null)]] وبعدها [[if (ref.current === null)]].

الدرس اللي بعده «DOM refs» بيكمّل على العناصر: كذا عنصر في قايمة، وعنصر لسه متضاف حالًا.

---

## للرجوع: من جوه، والأنواع، والـ lint

### [[useRef]] من جوه

تقدر تكتبها بنفسك من [[useState]]، والوثائق بتشرحها كده:

~~~jsx
function useMyRef(first) {
  const [ref] = useState({ current: first })
  return ref
}
~~~

object واحد في الـ state، ومحدش بينادي الـ set بتاعته. حطيناها مكان [[useRef]] في التايمر وفي مثال الخانة، والاتنين اشتغلوا.

### الـ lint بيعرف الـ ref منين

| شاف | اعتبره ref؟ |
|---|---|
| راجع من [[useRef()]] أو [[React.createRef()]] | آه، بأي اسم |
| اسم [[ref]] أو آخره [[Ref]]، ومعاه [[.current]] | آه، حتى لو prop أو object عادي |
| متبعت لعنصر: [[ref={field}]] | آه، بأي اسم |
| راجع من [[createRef()]] مستوردة بالاسم | الوثائق بتقول آه. نسخة 7.1.1 سكتت |
| متبعت لدالة برّه الـ component بتقرا [[current]] | الوثائق بتقول آه. نسخة 7.1.1 سكتت |

وسكت كمان على [[useRef(new Bell())]]: دي عليك.

### الأنواع، ومن غير فحص null كل مرة

في ملف [[.tsx]] الأنواع بتتكتب بين القوسين دول:

~~~tsx
const noteRef = useRef<HTMLInputElement>(null)
const timerRef = useRef<number | undefined>(undefined)
~~~

[[noteRef.current.focus()]] هنا بتطلّع [['noteRef.current' is possibly 'null']]. اكتبها [[noteRef.current?.focus()]]. ولو الحاجة بتتعمل أول ما تحتاجها، خلّي دالة واحدة تفحص، وباقي الكود يناديها:

~~~tsx
const bellRef = useRef<Bell | null>(null)

function getBell() {
  if (bellRef.current !== null) return bellRef.current
  const bell = new Bell('الاستقبال')
  bellRef.current = bell
  return bell
}
~~~

[[getBell()]] نوعها [[Bell]] من غير null. نادِيها من دوال الأحداث.`,
          lines: [
            R`هات الاتنين من React.`,
            R`تايمر استراحة.`,
            R`أعشار الثانية: معروضة، فهي state.`,
            R`رقم الـ timer: محدش بيشوفه.`,
            R`وده لعنصر الخانة.`,
            R`بيشتغل مع الضغطة.`,
            R`لو فيه timer قديم، وقّفه الأول.`,
            R`[[setInterval]] بيرجّع رقم، بنحفظه في الصندوق.`,
            R`قفلة [[handleStart]].`,
            R`بيشتغل مع «وقّف».`,
            R`الرقم لسه موجود مهما الشاشة اترسمت.`,
            R`المؤشر ينزل في الخانة.`,
            R`قفلة [[handleStop]].`,
            R`الشكل.`,
            R`العنصر الأب.`,
            R`عُشر واحد بعد العلامة.`,
            R`كل زرار بدالته.`,
            R`هنا React بتحط العنصر في [[noteRef.current]].`,
            R`قفلة [[main]].`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**state ولا ref ولا حاجة تالتة؟** لكل واحدة اكتب مكانها: [[state]]، أو [[ref]]، أو «تتحسب»، أو «ثابت برّه الـ component». (من قسم ٢)

~~~text ٨ حاجات في شاشة الاستقبال
1  كلمة البحث اللي بتفلتر القايمة
2  رقم الـ timer اللي هيخفي رسالة «اتحفظ»
3  عدد المستنيين، والقايمة نفسها في state
4  خانة الاسم، عشان المؤشر ينزل فيها بعد الحجز
5  «الجرس مكتوم؟»، والزرار مكتوب عليه الحالة
6  سعر الكشف: 300 دايمًا
7  وقت آخر نداء، عشان نتجاهل دوستين في نص ثانية
8  وقت آخر نداء، ومكتوب على الشاشة «آخر نداء 5:12»
~~~`,
              done: R`٨ إجابات. و ٧ و ٨ مش نفس الإجابة، وتقول ليه.`,
              sol: R`| | المكان | السبب |
|---|---|---|
| ١ | state | القايمة بتترسم منها |
| ٢ | ref | محدش بيشوف الرقم |
| ٣ | تتحسب | [[list.length]] |
| ٤ | ref | عنصر في الصفحة |
| ٥ | state | الزرار بيقراها |
| ٦ | ثابت برّه | مبيتغيرش |
| ٧ | ref | الدالة بس بتقارن بيه |
| ٨ | state | بقى على الشاشة |

**الغلطة الشائعة:** تحكم بنوع القيمة: «وقت يبقى ref». ٧ و ٨ نفس القيمة بالظبط، والفرق مين بيقراها.` },
            { lvl: "سريع", t: R`**٤ ضغطات:** قبل ما تشغّل، اكتب الأربع سطور اللي هيتطبعوا، والرقم اللي على الزرار في الآخر. (من قسم ٢)

~~~jsx App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [shown, setShown] = useState(0)
  const hitsRef = useRef(0)
  let local = 0

  function handleClick() {
    local += 1
    hitsRef.current += 1
    if (hitsRef.current % 2 === 0) setShown(hitsRef.current)
    console.log(local, hitsRef.current, shown)
  }

  return <button onClick={handleClick}>دوس: {shown}</button>
}
~~~`,
              done: R`٤ سطور ورقم، وبعدها قارن بالصندوق اللي في الحل.`,
              sol: R`~~~react 90 دوس ٤ مرات App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [shown, setShown] = useState(0)
  const hitsRef = useRef(0)
  let local = 0

  function handleClick() {
    local += 1
    hitsRef.current += 1
    if (hitsRef.current % 2 === 0) setShown(hitsRef.current)
    console.log(local, hitsRef.current, shown)
  }

  return <button onClick={handleClick}>دوس: {shown}</button>
}
~~~

~~~text الـ Console
1 1 0
2 2 0
1 3 2
2 4 2
~~~

والزرار مكتوب عليه 4.

- **أول ضغطتين:** مفيش رسمة بينهم، فـ [[local]] كمّلت 1 وبعدها 2. الضغطة التانية طلبت رسمة.
- **التالتة:** رسمة جديدة، فـ [[local]] بدأت من 0. والـ ref كمّل لـ 3.
- **العمود التالت** متأخر دايمًا: [[shown]] صورة للرسمة اللي الدالة اتعملت فيها.

**الغلطة الشائعة:** تكتب [[1]] في أول عمود في الأربع سطور. [[let]] مبتتصفّرش مع الضغطة، بتتصفّر مع الرسمة.` },
            { lvl: "تطبيق", t: R`**الرسالة التانية بتختفي بدري:** الغي سلمى، وبعد نص ثانية الغي كريم: «اتلغى حجز كريم» بتختفي بسرعة. كل رسالة لازم تاخد وقتها كامل، من آخر إلغاء. المدة في [[rules.js]]. (من قسم ١)`,
              done: R`إلغاءين ورا بعض: الرسالة التانية بتفضل مدتها كاملة، وبعدها بتختفي لوحدها.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'
import { SHOW_MS } from './rules'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'هبة', 'منى'])
  const [note, setNote] = useState('')

  function handleCancel(name) {
    setNames(names.filter(n => n !== name))
    setNote('اتلغى حجز ' + name)
    setTimeout(() => setNote(''), SHOW_MS)
  }

  return (
    <main>
      {names.map(name => <button key={name} onClick={() => handleCancel(name)}>الغي {name}</button>)}
      {note && <p role="status">{note}</p>}
    </main>
  )
}
//// rules.js
export const SHOW_MS = 1500`,
                checks: [
                  { say: R`إلغاء واحد: الرسالة باسم صاحبه، وبتفضل لآخر المدة وبعدها تختفي`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const said = () => $('[role=status]')?.textContent || ''; await click('main button'); if (!said().includes('سلمى')) return false; await pass(1400); if (!said().includes('سلمى')) return false; await pass(200); return said() === '' && $$('main button').length === 3 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`تلات إلغاءات، بين كل واحد والتاني نص ثانية: الأخيرة بتاخد مدتها كاملة`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const said = () => $('[role=status]')?.textContent || ''; for (let i = 0; i < 3; i++) { await click('main button'); await pass(500) } if (!said().includes('هبة')) return false; await pass(900); if (!said().includes('هبة')) return false; await pass(200); return said() === '' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`شاشتين جنب بعض: الإلغاء في واحدة مبيأثرش على رسالة التانية`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const b = await render('App'), said = x => x.querySelector('[role=status]')?.textContent || ''; const a = $('main'); await click(a.querySelector('button')); await pass(700); await click(b.querySelector('button')); await pass(900); if (said(a) !== '' || !said(b).includes('سلمى')) return false; await pass(700); return said(b) === '' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "رقم الـ timer في let: بيتصفّر مع الرسمة اللي الإلغاء نفسه عملها", code: R`import { useRef, useState } from 'react'
import { SHOW_MS } from './rules'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'هبة', 'منى'])
  const [note, setNote] = useState('')
  let timer

  function handleCancel(name) {
    setNames(names.filter(n => n !== name))
    setNote('اتلغى حجز ' + name)
    clearTimeout(timer)
    timer = setTimeout(() => setNote(''), SHOW_MS)
  }

  return (
    <main>
      {names.map(name => <button key={name} onClick={() => handleCancel(name)}>الغي {name}</button>)}
      {note && <p role="status">{note}</p>}
    </main>
  )
}
//// rules.js
export const SHOW_MS = 1500` },
                  { why: "متغير برّه الـ component: الشاشتين بيلغوا timers بعض", code: R`import { useRef, useState } from 'react'
import { SHOW_MS } from './rules'

let timer = null

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'هبة', 'منى'])
  const [note, setNote] = useState('')

  function handleCancel(name) {
    setNames(names.filter(n => n !== name))
    setNote('اتلغى حجز ' + name)
    clearTimeout(timer)
    timer = setTimeout(() => setNote(''), SHOW_MS)
  }

  return (
    <main>
      {names.map(name => <button key={name} onClick={() => handleCancel(name)}>الغي {name}</button>)}
      {note && <p role="status">{note}</p>}
    </main>
  )
}
//// rules.js
export const SHOW_MS = 1500` },
                  { why: "clearTimeout جوه الـ timer نفسه: اللي قبله لسه شغال", code: R`import { useRef, useState } from 'react'
import { SHOW_MS } from './rules'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'هبة', 'منى'])
  const [note, setNote] = useState('')
  const timerRef = useRef(null)

  function handleCancel(name) {
    setNames(names.filter(n => n !== name))
    setNote('اتلغى حجز ' + name)
    timerRef.current = setTimeout(() => { clearTimeout(timerRef.current); setNote('') }, SHOW_MS)
  }

  return (
    <main>
      {names.map(name => <button key={name} onClick={() => handleCancel(name)}>الغي {name}</button>)}
      {note && <p role="status">{note}</p>}
    </main>
  )
}
//// rules.js
export const SHOW_MS = 1500` },
                  { why: "المدة زادت للكل بدل ما القديم يتلغي", code: R`import { useRef, useState } from 'react'
import { SHOW_MS } from './rules'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'هبة', 'منى'])
  const [note, setNote] = useState('')
  const timerRef = useRef(null)

  function handleCancel(name) {
    setNames(names.filter(n => n !== name))
    setNote('اتلغى حجز ' + name)
    timerRef.current = setTimeout(() => setNote(''), SHOW_MS * 2)
  }

  return (
    <main>
      {names.map(name => <button key={name} onClick={() => handleCancel(name)}>الغي {name}</button>)}
      {note && <p role="status">{note}</p>}
    </main>
  )
}
//// rules.js
export const SHOW_MS = 1500` }
                ],
                also: [R`import { useRef, useState } from 'react'
import { SHOW_MS } from './rules'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'هبة', 'منى'])
  const [note, setNote] = useState('')
  const [timer, setTimer] = useState(null)

  function handleCancel(name) {
    setNames(names.filter(n => n !== name))
    setNote('اتلغى حجز ' + name)
    clearTimeout(timer)
    setTimer(setTimeout(() => setNote(''), SHOW_MS))
  }

  return (
    <main>
      {names.map(name => <button key={name} onClick={() => handleCancel(name)}>الغي {name}</button>)}
      {note && <p role="status">{note}</p>}
    </main>
  )
}
//// rules.js
export const SHOW_MS = 1500`,
                  R`import { useRef, useState } from 'react'
import { SHOW_MS } from './rules'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'هبة', 'منى'])
  const [note, setNote] = useState('')
  const turnRef = useRef(0)

  function handleCancel(name) {
    setNames(names.filter(n => n !== name))
    setNote('اتلغى حجز ' + name)
    turnRef.current += 1
    const mine = turnRef.current
    setTimeout(() => {
      if (mine === turnRef.current) setNote('')
    }, SHOW_MS)
  }

  return (
    <main>
      {names.map(name => <button key={name} onClick={() => handleCancel(name)}>الغي {name}</button>)}
      {note && <p role="status">{note}</p>}
    </main>
  )
}
//// rules.js
export const SHOW_MS = 1500`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useRef, useState } from 'react'
import { SHOW_MS } from './rules'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'هبة', 'منى'])
  const [note, setNote] = useState('')
  const timerRef = useRef(null)

  function handleCancel(name) {
    setNames(names.filter(n => n !== name))
    setNote('اتلغى حجز ' + name)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setNote(''), SHOW_MS)
  }

  return (
    <main>
      {names.map(name => <button key={name} onClick={() => handleCancel(name)}>الغي {name}</button>)}
      {note && <p role="status">{note}</p>}
    </main>
  )
}
//// rules.js
export const SHOW_MS = 1500
~~~

- قبل ما تبدأ عدّ جديد، بتوقّف القديم. عشان توقفه لازم تفتكر رقمه، والرقم محدش بيشوفه: ref.
- **الغلطة الأولى:** [[let timer]] جوه الـ component. الإلغاء نفسه بيرسم، فالضغطة الجاية بتلاقي [[timer]] فاضي.
- **الغلطة التانية:** [[let timer]] برّه الـ component. بتشتغل لحد ما الشاشة تتعرض مرتين: إلغاء في واحدة بيوقّف عدّ التانية، ورسالتها مبتختفيش أبدًا.
- رقم الـ timer في state هيشتغل كمان. بس بتقول للي بعدك إن الشاشة بتقراه، وهي لأ.` },
            { lvl: "تطبيق", t: R`**امسح، وكمّل كتابة:** «امسح» بيفضّي الخانة، بس المؤشر بيفضل على الزرار، فالمستخدم لازم يدوس على الخانة تاني. خلّي المؤشر يرجع لها لوحده. والصفحة لما تفتح متسحبش المؤشر. (من قسم ٥)`,
              done: R`كتبت «سل»، ودوست «امسح»، وكتبت «ها» على طول من غير ما تلمس الخانة.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'

const names = ['سلمى', 'كريم', 'هبة', 'سلوى']

export default function Search() {
  const [text, setText] = useState('')
  const found = names.filter(n => n.includes(text.trim()))

  function handleClear() {
    setText('')
  }

  return (
    <main>
      <input aria-label="دوّر على اسم" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleClear}>امسح</button>
      <ul>{found.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}`,
                checks: [
                  { say: R`«امسح»: الخانة فضيت، والمؤشر فيها، والقايمة رجعت كاملة`, run: R`await type('main input', 'سل'); if ($$('main li').length !== 2) return false; await click('main button'); const f = $('main input'); return f.value === '' && document.activeElement === f && $$('main li').length === 4` },
                  { say: R`الصفحة فتحت والمؤشر مش مسحوب للخانة`, run: R`return !!$('main input') && document.activeElement !== $('main input')` },
                  { say: R`نسختين على الصفحة: كل زرار بيرجّع المؤشر لخانته هو`, run: R`const b = await render('Search'), f = b.querySelector('input'); await type(f, 'هبة'); await click(b.querySelector('button')); if (document.activeElement !== f || f.value !== '') return false; await click($('main button')); return document.activeElement === $('main input')` }
                ],
                bad: [
                  { why: "بيدوّر على أول خانة في الصفحة كلها", code: R`import { useState } from 'react'

const names = ['سلمى', 'كريم', 'هبة', 'سلوى']

export default function Search() {
  const [text, setText] = useState('')
  const found = names.filter(n => n.includes(text.trim()))

  function handleClear() {
    setText('')
    document.querySelector('input').focus()
  }

  return (
    <main>
      <input aria-label="دوّر على اسم" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleClear}>امسح</button>
      <ul>{found.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}` },
                  { why: "autoFocus: بيسحب المؤشر أول ما الصفحة تفتح، ومبيرجّعوش بعد «امسح»", code: R`import { useState } from 'react'

const names = ['سلمى', 'كريم', 'هبة', 'سلوى']

export default function Search() {
  const [text, setText] = useState('')
  const found = names.filter(n => n.includes(text.trim()))

  function handleClear() {
    setText('')
  }

  return (
    <main>
      <input autoFocus aria-label="دوّر على اسم" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleClear}>امسح</button>
      <ul>{found.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}` },
                  { why: "focus وقت الرسم: أول رسمة بتقع، ومع ؟. بتسحب المؤشر من غير ما حد يدوس", code: R`import { useRef, useState } from 'react'

const names = ['سلمى', 'كريم', 'هبة', 'سلوى']

export default function Search() {
  const [text, setText] = useState('')
  const fieldRef = useRef(null)
  const found = names.filter(n => n.includes(text.trim()))

  if (text === '') fieldRef.current?.focus()

  function handleClear() {
    setText('')
  }

  return (
    <main>
      <input ref={fieldRef} aria-label="دوّر على اسم" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleClear}>امسح</button>
      <ul>{found.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}` },
                  { why: "الخانة بقت من غير value: المؤشر رجع، والكلام لسه مكتوب", code: R`import { useRef, useState } from 'react'

const names = ['سلمى', 'كريم', 'هبة', 'سلوى']

export default function Search() {
  const [text, setText] = useState('')
  const fieldRef = useRef(null)
  const found = names.filter(n => n.includes(text.trim()))

  function handleClear() {
    setText('')
    fieldRef.current.focus()
  }

  return (
    <main>
      <input ref={fieldRef} aria-label="دوّر على اسم" onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleClear}>امسح</button>
      <ul>{found.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const names = ['سلمى', 'كريم', 'هبة', 'سلوى']

export default function Search() {
  const [text, setText] = useState('')
  const found = names.filter(n => n.includes(text.trim()))

  function handleClear(e) {
    setText('')
    e.currentTarget.closest('main').querySelector('input').focus()
  }

  return (
    <main>
      <input aria-label="دوّر على اسم" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleClear}>امسح</button>
      <ul>{found.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}`,
                  R`import { useRef, useState } from 'react'

const names = ['سلمى', 'كريم', 'هبة', 'سلوى']

export default function Search() {
  const [text, setText] = useState('')
  const mainRef = useRef(null)
  const found = names.filter(n => n.includes(text.trim()))

  function handleClear() {
    setText('')
    mainRef.current.querySelector('input').focus()
  }

  return (
    <main ref={mainRef}>
      <input aria-label="دوّر على اسم" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleClear}>امسح</button>
      <ul>{found.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useRef, useState } from 'react'

const names = ['سلمى', 'كريم', 'هبة', 'سلوى']

export default function Search() {
  const [text, setText] = useState('')
  const fieldRef = useRef(null)
  const found = names.filter(n => n.includes(text.trim()))

  function handleClear() {
    setText('')
    fieldRef.current.focus()
  }

  return (
    <main>
      <input ref={fieldRef} aria-label="دوّر على اسم" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleClear}>امسح</button>
      <ul>{found.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}
~~~

- الـ state بتفضّي الخانة، والـ ref بينقل المؤشر. شغلتين مختلفتين، فمتخلطهمش: [[fieldRef.current.value = '']] كانت هتفضّي اللي على الشاشة وتسيب [[text]] زي ما هي.
- **الغلطة الشائعة:** [[document.querySelector('input')]]. بتجيب أول خانة في الصفحة كلها. نسخة تانية من البحث، والمؤشر راح للأولى.
- و [[autoFocus]] بيشتغل مرة لما الخانة تدخل الصفحة، والخانة هنا مخرجتش.` },
            { lvl: "تطبيق", t: R`**جرس لكل شاشة، مش لكل رسمة:** [[Bell.all]] في [[bell.js]] فيها كل جرس اتعمل. دلوقتي كل رسمة بتعمل واحد. خلّي كل [[Desk]] يعمل جرس واحد، ويرن هو نفسه مهما الشاشة اترسمت. (من قسم ٤)`,
              done: R`١٠ رسمات، والمعمول جرس واحد. وشاشتين، يبقوا جرسين.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'
import { Bell } from './bell'

export default function Desk() {
  const [number, setNumber] = useState(23)
  const bellRef = useRef(new Bell())

  function handleCall() {
    setNumber(number + 1)
    bellRef.current.ring()
  }

  return (
    <main>
      <h3>الدور على {number}</h3>
      <button onClick={handleCall}>نادي اللي بعده</button>
    </main>
  )
}
//// bell.js
export class Bell {
  static all = []
  rings = 0
  constructor() {
    Bell.all.push(this)
    console.log('أجراس معمولة:', Bell.all.length)
  }
  ring() {
    this.rings += 1
  }
}`,
                checks: [
                  { say: R`٥ نداءات: جرس واحد معمول، ورن ٥ مرات، والدور على 28`, run: R`const { Bell } = exports('bell'); for (let i = 0; i < 5; i++) await click('main button'); return Bell.all.length === 1 && Bell.all[0].rings === 5 && text('main h3').includes('28')` },
                  { say: R`شاشتين: جرسين، وكل نداء بيرن جرس شاشته بس`, run: R`const { Bell } = exports('bell'), b = await render('Desk'); await click(b.querySelector('button')); await click(b.querySelector('button')); await click('main button'); const r = Bell.all.map(x => x.rings).sort().join(); return r === '1,2'` },
                  { say: R`والرسمة اللي مفيهاش نداء مبتعملش جرس ولا بترن`, run: R`const { Bell } = exports('bell'), b = await render('Desk'); await click('main button'); await click(b.querySelector('button')); const n = Bell.all.length, rings = Bell.all.map(x => x.rings).join(); for (let i = 0; i < 3; i++) await b.set({}); return n === 2 && Bell.all.length === 2 && Bell.all.map(x => x.rings).join() === rings` }
                ],
                bad: [
                  { why: "جرس واحد على مستوى الملف: الشاشتين بيرنوا نفس الجرس", code: R`import { useRef, useState } from 'react'
import { Bell } from './bell'

const bell = new Bell()

export default function Desk() {
  const [number, setNumber] = useState(23)

  function handleCall() {
    setNumber(number + 1)
    bell.ring()
  }

  return (
    <main>
      <h3>الدور على {number}</h3>
      <button onClick={handleCall}>نادي اللي بعده</button>
    </main>
  )
}
//// bell.js
export class Bell {
  static all = []
  rings = 0
  constructor() {
    Bell.all.push(this)
    console.log('أجراس معمولة:', Bell.all.length)
  }
  ring() {
    this.rings += 1
  }
}` },
                  { why: "الدالة اتحطت في الـ ref: كل نداء بيعمل جرس جديد", code: R`import { useRef, useState } from 'react'
import { Bell } from './bell'

export default function Desk() {
  const [number, setNumber] = useState(23)
  const bellRef = useRef(() => new Bell())

  function handleCall() {
    setNumber(number + 1)
    bellRef.current().ring()
  }

  return (
    <main>
      <h3>الدور على {number}</h3>
      <button onClick={handleCall}>نادي اللي بعده</button>
    </main>
  )
}
//// bell.js
export class Bell {
  static all = []
  rings = 0
  constructor() {
    Bell.all.push(this)
    console.log('أجراس معمولة:', Bell.all.length)
  }
  ring() {
    this.rings += 1
  }
}` },
                  { why: "useState من غير () =>: برضه جرس كل رسمة", code: R`import { useRef, useState } from 'react'
import { Bell } from './bell'

export default function Desk() {
  const [number, setNumber] = useState(23)
  const [bell] = useState(new Bell())

  function handleCall() {
    setNumber(number + 1)
    bell.ring()
  }

  return (
    <main>
      <h3>الدور على {number}</h3>
      <button onClick={handleCall}>نادي اللي بعده</button>
    </main>
  )
}
//// bell.js
export class Bell {
  static all = []
  rings = 0
  constructor() {
    Bell.all.push(this)
    console.log('أجراس معمولة:', Bell.all.length)
  }
  ring() {
    this.rings += 1
  }
}` },
                  { why: "جرس جديد جوه الضغطة", code: R`import { useRef, useState } from 'react'
import { Bell } from './bell'

export default function Desk() {
  const [number, setNumber] = useState(23)
  const bellRef = useRef(null)

  function handleCall() {
    setNumber(number + 1)
    new Bell().ring()
  }

  return (
    <main>
      <h3>الدور على {number}</h3>
      <button onClick={handleCall}>نادي اللي بعده</button>
    </main>
  )
}
//// bell.js
export class Bell {
  static all = []
  rings = 0
  constructor() {
    Bell.all.push(this)
    console.log('أجراس معمولة:', Bell.all.length)
  }
  ring() {
    this.rings += 1
  }
}` }
                ],
                also: [R`import { useRef, useState } from 'react'
import { Bell } from './bell'

export default function Desk() {
  const [number, setNumber] = useState(23)
  const [bell] = useState(() => new Bell())

  function handleCall() {
    setNumber(number + 1)
    bell.ring()
  }

  return (
    <main>
      <h3>الدور على {number}</h3>
      <button onClick={handleCall}>نادي اللي بعده</button>
    </main>
  )
}
//// bell.js
export class Bell {
  static all = []
  rings = 0
  constructor() {
    Bell.all.push(this)
    console.log('أجراس معمولة:', Bell.all.length)
  }
  ring() {
    this.rings += 1
  }
}`,
                  R`import { useRef, useState } from 'react'
import { Bell } from './bell'

export default function Desk() {
  const [number, setNumber] = useState(23)
  const bellRef = useRef(null)

  function getBell() {
    if (bellRef.current !== null) return bellRef.current
    bellRef.current = new Bell()
    return bellRef.current
  }

  function handleCall() {
    setNumber(number + 1)
    getBell().ring()
  }

  return (
    <main>
      <h3>الدور على {number}</h3>
      <button onClick={handleCall}>نادي اللي بعده</button>
    </main>
  )
}
//// bell.js
export class Bell {
  static all = []
  rings = 0
  constructor() {
    Bell.all.push(this)
    console.log('أجراس معمولة:', Bell.all.length)
  }
  ring() {
    this.rings += 1
  }
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useRef, useState } from 'react'
import { Bell } from './bell'

export default function Desk() {
  const [number, setNumber] = useState(23)
  const bellRef = useRef(null)
  if (bellRef.current === null) {
    bellRef.current = new Bell()
  }

  function handleCall() {
    setNumber(number + 1)
    bellRef.current.ring()
  }

  return (
    <main>
      <h3>الدور على {number}</h3>
      <button onClick={handleCall}>نادي اللي بعده</button>
    </main>
  )
}
//// bell.js
export class Bell {
  static all = []
  rings = 0
  constructor() {
    Bell.all.push(this)
    console.log('أجراس معمولة:', Bell.all.length)
  }
  ring() {
    this.rings += 1
  }
}
~~~

- الـ console قبل التصليح: «أجراس معمولة: 6» بعد ٥ نداءات. وبعده: 1.
- [[useState(() => new Bell())]] إجابة سليمة برضه، وهتعرفها من درس «setState». الـ [[() =>]] هي اللي بتفرق: من غيرها بترجع لنفس المشكلة.
- **الغلطة الشائعة:** [[const bell = new Bell()]] برّه الـ component. رقم «أجراس معمولة» بيبقى 1 وشكلها اتحلّت، لحد ما الاستقبال يفتح شاشتين والاتنين يرنوا نفس الجرس.` },
            { lvl: "تحدي", t: R`**احفظ لما يسكت:** ملاحظة المريض بتتحفظ لوحدها بـ [[save(text)]] من [[notes.js]]، لما الكتابة تقف 800ms ([[QUIET_MS]]). زرار «احفظ دلوقتي» بيحفظ حالًا، ومبيتحفظش مرة تانية بعدها. (من قسم ١ و ٢)`,
              done: R`كتبت «ضغط عالي» بسرعة: حفظة واحدة بالجملة كاملة. وكتبت حرف ودوست «احفظ دلوقتي»: حفظة واحدة بس.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'
import { save, QUIET_MS } from './notes'

export default function Note() {
  const [text, setText] = useState('')

  function handleChange(e) {
    setText(e.target.value)
    save(e.target.value)
  }

  return (
    <main>
      <p><label>ملاحظة <input value={text} onChange={handleChange} /></label></p>
      <button onClick={() => save(text)}>احفظ دلوقتي</button>
    </main>
  )
}
//// notes.js
export const QUIET_MS = 800
export const saved = []
export function save(text) {
  saved.push(text)
  console.log('اتحفظ:', text)
}`,
                checks: [
                  { say: R`كلمة ورا بعض: حفظة واحدة بالكلمة كاملة، وبعد ما الكتابة تقف`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const { saved } = exports('notes'); await type('main input', 'ضغط عالي'); await pass(700); if (saved.length) return false; await pass(200); return saved.length === 1 && saved[0] === 'ضغط عالي' && $('main input').value === 'ضغط عالي' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وقفة أقصر من المدة مبتحفظش نص الكلام`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const { saved } = exports('notes'); await type('main input', 'سكر'); await pass(500); await type('main input', 'سكر عالي'); await pass(500); if (saved.length) return false; await pass(400); return saved.join('|') === 'سكر عالي' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«احفظ دلوقتي» بتحفظ حالًا، ومرة واحدة بس`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const { saved } = exports('notes'); await type('main input', 'صيام'); await click('main button'); if (saved.join('|') !== 'صيام') return false; await pass(2000); return saved.length === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وبعدها لو كتب تاني، بتتحفظ لوحدها`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const { saved } = exports('notes'); await type('main input', 'صيام'); await click('main button'); await type('main input', 'صايم'); await pass(900); return saved.join('|') === 'صيام|صايم' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`ملاحظتين على الشاشة: كل واحدة بتتحفظ`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const { saved } = exports('notes'), b = await render('Note'); await type('main input', 'أ'); await type(b.querySelector('input'), 'ب'); await pass(900); return saved.length === 2 && saved.includes('أ') && saved.includes('ب') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "بتحفظ text بدل next: ناقصة آخر حرف", code: R`import { useRef, useState } from 'react'
import { save, QUIET_MS } from './notes'

export default function Note() {
  const [text, setText] = useState('')
  const timerRef = useRef(null)

  function handleChange(e) {
    setText(e.target.value)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => save(text), QUIET_MS)
  }

  function handleSaveNow() {
    clearTimeout(timerRef.current)
    save(text)
  }

  return (
    <main>
      <p><label>ملاحظة <input value={text} onChange={handleChange} /></label></p>
      <button onClick={handleSaveNow}>احفظ دلوقتي</button>
    </main>
  )
}
//// notes.js
export const QUIET_MS = 800
export const saved = []
export function save(text) {
  saved.push(text)
  console.log('اتحفظ:', text)
}` },
                  { why: "let جوه الـ component: كل حرف بيتحفظ", code: R`import { useRef, useState } from 'react'
import { save, QUIET_MS } from './notes'

export default function Note() {
  const [text, setText] = useState('')
  let timer

  function handleChange(e) {
    const next = e.target.value
    setText(next)
    clearTimeout(timer)
    timer = setTimeout(() => save(next), QUIET_MS)
  }

  function handleSaveNow() {
    clearTimeout(timer)
    save(text)
  }

  return (
    <main>
      <p><label>ملاحظة <input value={text} onChange={handleChange} /></label></p>
      <button onClick={handleSaveNow}>احفظ دلوقتي</button>
    </main>
  )
}
//// notes.js
export const QUIET_MS = 800
export const saved = []
export function save(text) {
  saved.push(text)
  console.log('اتحفظ:', text)
}` },
                  { why: "«احفظ دلوقتي» سابت الـ timer شغال: حفظتين", code: R`import { useRef, useState } from 'react'
import { save, QUIET_MS } from './notes'

export default function Note() {
  const [text, setText] = useState('')
  const timerRef = useRef(null)

  function handleChange(e) {
    const next = e.target.value
    setText(next)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => save(next), QUIET_MS)
  }

  function handleSaveNow() {
    save(text)
  }

  return (
    <main>
      <p><label>ملاحظة <input value={text} onChange={handleChange} /></label></p>
      <button onClick={handleSaveNow}>احفظ دلوقتي</button>
    </main>
  )
}
//// notes.js
export const QUIET_MS = 800
export const saved = []
export function save(text) {
  saved.push(text)
  console.log('اتحفظ:', text)
}` },
                  { why: "timer واحد للملف كله: ملاحظة بتلغي حفظ التانية", code: R`import { useRef, useState } from 'react'
import { save, QUIET_MS } from './notes'

const timer = { current: null }

export default function Note() {
  const [text, setText] = useState('')

  function handleChange(e) {
    const next = e.target.value
    setText(next)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => save(next), QUIET_MS)
  }

  function handleSaveNow() {
    clearTimeout(timer.current)
    save(text)
  }

  return (
    <main>
      <p><label>ملاحظة <input value={text} onChange={handleChange} /></label></p>
      <button onClick={handleSaveNow}>احفظ دلوقتي</button>
    </main>
  )
}
//// notes.js
export const QUIET_MS = 800
export const saved = []
export function save(text) {
  saved.push(text)
  console.log('اتحفظ:', text)
}` }
                ],
                also: [R`import { useRef, useState } from 'react'
import { save, QUIET_MS } from './notes'

export default function Note() {
  const [text, setText] = useState('')
  const timerRef = useRef(null)
  const textRef = useRef('')

  function handleChange(e) {
    textRef.current = e.target.value
    setText(e.target.value)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => save(textRef.current), QUIET_MS)
  }

  function handleSaveNow() {
    clearTimeout(timerRef.current)
    save(text)
  }

  return (
    <main>
      <p><label>ملاحظة <input value={text} onChange={handleChange} /></label></p>
      <button onClick={handleSaveNow}>احفظ دلوقتي</button>
    </main>
  )
}
//// notes.js
export const QUIET_MS = 800
export const saved = []
export function save(text) {
  saved.push(text)
  console.log('اتحفظ:', text)
}`,
                  R`import { useRef, useState } from 'react'
import { save, QUIET_MS } from './notes'

export default function Note() {
  const [text, setText] = useState('')
  const [timer, setTimer] = useState(null)

  function handleChange(e) {
    const next = e.target.value
    setText(next)
    clearTimeout(timer)
    setTimer(setTimeout(() => save(next), QUIET_MS))
  }

  function handleSaveNow() {
    clearTimeout(timer)
    save(text)
  }

  return (
    <main>
      <p><label>ملاحظة <input value={text} onChange={handleChange} /></label></p>
      <button onClick={handleSaveNow}>احفظ دلوقتي</button>
    </main>
  )
}
//// notes.js
export const QUIET_MS = 800
export const saved = []
export function save(text) {
  saved.push(text)
  console.log('اتحفظ:', text)
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useRef, useState } from 'react'
import { save, QUIET_MS } from './notes'

export default function Note() {
  const [text, setText] = useState('')
  const timerRef = useRef(null)

  function handleChange(e) {
    const next = e.target.value
    setText(next)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => save(next), QUIET_MS)
  }

  function handleSaveNow() {
    clearTimeout(timerRef.current)
    save(text)
  }

  return (
    <main>
      <p><label>ملاحظة <input value={text} onChange={handleChange} /></label></p>
      <button onClick={handleSaveNow}>احفظ دلوقتي</button>
    </main>
  )
}
//// notes.js
export const QUIET_MS = 800
export const saved = []
export function save(text) {
  saved.push(text)
  console.log('اتحفظ:', text)
}
~~~

- كل حرف بيلغي العدّ اللي قبله ويبدأ واحد. الأخير بس اللي بيوصل لآخره. ده اسمه debounce، وخدته في كورس JavaScript.
- **[[next]] مش [[text]]:** [[text]] في الدالة دي بتاعة الرسمة اللي فاتت، فالحفظة كانت هتبقى ناقصة آخر حرف.
- **«احفظ دلوقتي» بتلغي قبل ما تحفظ.** من غيرها نفس الكلام بيتحفظ تاني بعد 800ms.
- فاضل ثغرة: لو المستخدم خرج من الصفحة قبل الـ 800ms، الـ timer بيفضل شغال وبيحفظ بعد ما الشاشة راحت. هنا ده في صالحك. في حاجات تانية (زي setState على شاشة اتشالت، أو نداء للصالة) لازم تقفله، وده درس «useEffect».` }
          ],
          sol: R`لأ. كل «ابدأ» عملت timer، والتاني كتب رقمه فوق رقم الأول. «وقّف» وقّفت التاني بس. وهتلاحظ إن العدّ كان بضعف السرعة: اتنين بيزوّدوا. السطر اللي شلته بيوقّف القديم قبل ما رقمه يضيع.`,
          ref: [{ t: "React: useRef", url: "https://react.dev/reference/react/useRef" }, { t: "React: Referencing Values with Refs", url: "https://react.dev/learn/referencing-values-with-refs" }, { t: "ESLint: refs", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/refs" }]
        },
        {
          cmd: "DOM refs",
          title: "عناصر القايمة: تنزل لآخر سطر، وتوصل لأي صف",
          learn: R`تعرف React بتكتب العنصر في الـ ref إمتى، وتنزل لسطر لسه متضاف حالًا، وتمسك صف معيّن من قايمة، وعنصر جوه component تاني. وتعرف إيه اللي ينفع تعمله في العنصر وإيه اللي بيوقّع الصفحة.`,
          out: R`كشف نداءات بينزل لآخر نداء لوحده، وقايمة مرضى بتوصل فيها لأي رقم بدوسة.`,
          pre: [{ to: "react/useRef", why: R`[[ref={…}]] على عنصر، و [[current]] في دوال الأحداث` }, { to: "react/reconciliation", why: R`الـ render والـ commit` }, { to: "react/key", why: R`كل صف له id ثابت` }],
          desc: R`الـ ref في درس «useRef» كان لعنصر واحد موجود من الأول. القوايم أصعب: السطر لسه متضاف، والصفوف كتير، والعنصر أحيانًا جوه component تاني. هنا هتعرف العنصر بيوصل للـ ref إمتى بالظبط، وتبني عليه.`,
          example: R`import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function CallLog() {
  const [calls, setCalls] = useState([21, 22, 23])
  const listRef = useRef(null)

  function handleCall() {
    flushSync(() => {
      setCalls([...calls, calls[calls.length - 1] + 1])
    })
    listRef.current.lastElementChild.scrollIntoView({ block: 'nearest' })
  }

  return (
    <main>
      <button onClick={handleCall}>نادي اللي بعده</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map(n => <li key={n}>رقم {n}</li>)}
      </ul>
    </main>
  )
}`,
          try: R`زوّد زرار «أول نداء» بيطلع لأول سطر في الكشف. محتاج [[flushSync]]؟`,
          flag: "script",
          deep: {
            why: R`الـ state بيقول الشاشة فيها إيه. مبيقولش المؤشر فين، ولا القايمة واقفة عند أنهي سطر. دي حاجات في المتصفح، وبتوصل لها من العنصر نفسه.`,
            how: R`React بتكتب في الـ ref في الـ commit: بتفضّي اللي اتغير، وتعدّل الصفحة، وتحط العناصر الجديدة. فقبل الـ commit إنت ماسك الصورة القديمة.`,
            when: R`focus، و scroll، وقياس مكان عنصر، وتشغيل فيديو. تغيير نص أو لون أو ظهور عنصر: ده state.`,
            mistakes: R`تقرا العنصر بعد [[set]] على طول (قسم ١). وتحط [[useRef]] جوه [[map]] (قسم ٣). وتشيل بـ [[remove()]] عنصر React عاملاه (قسم ٥).`
          },
          teach: R`## المشكلة: النزول بيقف عند اللي قبل الأخير

كشف نداءات ارتفاعه صغير، وكل نداء المفروض ينزل لآخر سطر. دوس ٣ مرات:

~~~react 190 App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [calls, setCalls] = useState([21, 22, 23])
  const listRef = useRef(null)

  function handleCall() {
    setCalls([...calls, calls[calls.length - 1] + 1])
    const last = listRef.current.lastElementChild
    console.log('نزلت لـ', last.textContent)
    last.scrollIntoView({ block: 'nearest' })
  }

  return (
    <main>
      <button onClick={handleCall}>نادي اللي بعده</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map(n => <li key={n}>رقم {n}</li>)}
      </ul>
    </main>
  )
}
~~~

أول دوسة ضافت 24، والـ Console قال «نزلت لـ رقم 23». [[setCalls]] طلبت رسمة، بس الدالة كمّلت قبل ما الرسمة تحصل، فآخر سطر في الصفحة كان لسه القديم.

---

## ١. React بتكتب في الـ ref إمتى؟

في الـ commit، مش وقت الرسم:

| اللحظة | [[ref.current]] |
|---|---|
| أول رسمة، والدالة شغالة | [[null]]: مفيش عناصر لسه |
| رسمة بعدها، والدالة شغالة | العنصر، بشكله القديم |
| الـ commit، قبل تعديل الصفحة | الـ refs اللي هتتغير بترجع [[null]] |
| الـ commit، بعد التعديل على طول | العنصر الجديد |
| جوه الضغطة | اللي سابه آخر commit |

فالمكان الطبيعي لاستخدام الـ ref هو دوال الأحداث. المشكلة هنا إن السطر اللي إنت عايزه لسه في commit جاي.

---

## ٢. [[flushSync]]: ارسم دلوقتي

[[flushSync]] من [[react-dom]] بتاخد دالة، وتنفّذ اللي فيها، وتخلّص الـ commit **قبل ما ترجع**. السطر اللي بعدها بيلاقي الصفحة متحدّثة:

~~~jsx
import { flushSync } from 'react-dom'

flushSync(() => {
  setCalls([...calls, calls[calls.length - 1] + 1])
})
const last = listRef.current.lastElementChild
~~~

جرّبها في الصندوق اللي فوق: الـ Console بقى «نزلت لـ رقم 24».

- الـ [[set]] جواها، والقراية براها وبعدها.
- بتلغي الـ batching: مرتين [[flushSync]] في ضغطة واحدة يبقوا رسمتين بدل واحدة. فهي **آخر حل**، لما سطرك الجاي محتاج الصفحة نفسها.

### والطباعة

كشف بيعرض أول ٥، وعند الطباعة عايزه كامل. المتصفح بيطلق [[beforeprint]] وبيصوّر الصفحة أول ما دالتك تخلص، ومبيستناش رسمة React. جربناها على ٩٠ كشف وطبعنا PDF:

| جوه دالة [[beforeprint]] | اللي اتطبع |
|---|---|
| [[setAll(true)]] | ٥ كشوف، صفحة واحدة |
| [[flushSync(() => setAll(true))]] | ٩٠ كشف، صفحتين |

ده المكان اللي [[flushSync]] معمولة له: كود مش React مستني الصفحة تجهز في نفس اللحظة. تركيب الـ listener نفسه في درس «useEffect».

---

## ٣. ref لكل صف في القايمة

[[useRef]] جوه [[map]] ممنوع: ده hook جوه loop. و ref واحد على كل الصفوف بيشيل آخر صف بس. الحل إن [[ref]] بتقبل **دالة**: React بتناديها بالعنصر لما يدخل الصفحة، وبتنادي الدالة اللي رجّعتها لما يخرج.

~~~react 230 App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([21, 22, 23, 24, 25, 26, 27, 28])
  const nodesRef = useRef(new Map())

  function handleFind(n) {
    console.log('محفوظ', nodesRef.current.size)
    nodesRef.current.get(n)?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <main>
      <button onClick={() => handleFind(21)}>روح لـ 21</button>{' '}
      <button onClick={() => handleFind(28)}>روح لـ 28</button>
      <ul style={{ height: 90, overflowY: 'auto' }}>
        {rows.map(n => (
          <li
            key={n}
            ref={node => {
              nodesRef.current.set(n, node)
              return () => nodesRef.current.delete(n)
            }}
          >
            رقم {n} <button onClick={() => setRows(rows.filter(r => r !== n))}>خرج</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
~~~

[[Map]] مفتاحها رقم المريض وقيمتها الصف. خرّج 28 ودوس «روح لـ 28»: المحفوظ 7، و [[get]] رجّعت [[undefined]]، فـ [[?.]] عدّتها.

(الـ [[Map]] الفاضية رخيصة، فسيبناها في [[useRef]] على طول. اللي بيتقل عمله، زي الجرس، له شرط [[=== null]].)

### نسيت الـ cleanup؟ StrictMode بيبيّنها

قايمة ٣ صفوف في StrictMode، والدالة بتضيف ومبتشيلش:

~~~react 130 strict App.jsx
import { useRef } from 'react'

export default function App() {
  const nodesRef = useRef([])
  return (
    <main>
      {[21, 22, 23].map(n => <p key={n} ref={node => { nodesRef.current.push(node) }}>رقم {n}</p>)}
      <button onClick={() => console.log('محفوظ', nodesRef.current.length)}>كام صف؟</button>
    </main>
  )
}
~~~

٩ بدل ٣: StrictMode ركّبت كل ref، وفكّته، وركّبته تاني، وفي الفك نادت دالتك بـ [[null]]. من غيره كنت هتلاقي نفس الزيادة بعد أول رسمة تانية. الـ cleanup اللي بيشيل اللي ضفته بيحلها.

---

## ٤. عنصر جوه component تاني

[[ref]] على component بتاعك بتوصله prop عادية، وهو اللي يقرر يحطها فين:

~~~react 130 App.jsx
import { useRef } from 'react'

function Field({ label, ref }) {
  return <label>{label} <input ref={ref} /></label>
}

export default function App() {
  const phoneRef = useRef(null)
  return (
    <main>
      <Field label="الموبايل" ref={phoneRef} />{' '}
      <button onClick={() => phoneRef.current.focus()}>عدّل الموبايل</button>
    </main>
  )
}
~~~

لو [[Field]] نسي يحطها على عنصر، [[phoneRef.current]] بيفضل [[null]] من غير أي تحذير. ولما component يسلّم عنصره، اللي فوق يقدر يعمل فيه أي حاجة. تحديد المسموح في درس «ref كـ prop».

---

## ٥. امسك، ومتعدّلش اللي React عاملاه

دوس «شيلها بإيدي»، وبعدها «اعرض / اخفي»:

~~~react 150 App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(true)
  const noteRef = useRef(null)
  return (
    <main>
      <button onClick={() => noteRef.current?.remove()}>شيلها بإيدي</button>{' '}
      <button onClick={() => setOpen(!open)}>اعرض / اخفي</button>
      {open && <p ref={noteRef}>العيادة قفلت بدري</p>}
    </main>
  )
}
~~~

~~~text الـ Console
NotFoundError: Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.
~~~

React راحت تشيل عنصر إنت شلته قبلها، فالشاشة كلها وقعت. قسّمها كده:

- **آمن:** [[focus]]، [[scrollIntoView]]، [[getBoundingClientRect]]، [[play]]. مبتغيرش اللي React رسمته.
- **خطر:** [[remove]]، [[append]]، [[textContent =]] على عنصر React بتكتب جواه.
- **استثناء آمن:** عنصر سايبه فاضي في الـ JSX، زي [[<div ref={mapRef} />]]. React ملهاش حاجة جواه، فتقدر مكتبة تانية تملاه.

---

## الخلاصة

- الـ ref بيتكتب في الـ commit. بعد [[set]] على طول لسه قديم.
- محتاج العنصر الجديد في السطر الجاي: [[flushSync]]، وبعدها اقرا.
- صفوف كتير: [[ref]] دالة، و [[Map]] بالـ id، و cleanup بيشيل.
- على العنصر: حرّك وقيس. التغيير نفسه في الـ state.

---

## للرجوع: أشكال [[ref]]، وحدود [[flushSync]]

### اللي بتقبله [[ref]]

| القيمة | بيحصل إيه |
|---|---|
| object من [[useRef]] أو [[createRef]] | العنصر في [[current]]، و [[null]] لما يخرج |
| دالة بترجّع cleanup | بتتنادى بالعنصر، والـ cleanup لما يخرج (من React 19) |
| دالة مبترجّعش حاجة | بتتنادى تاني بـ [[null]] لما يخرج. الوثائق بتقول ده هيتشال في نسخة جاية |
| نص: [[ref="note"]] | اتشال في React 19 |

الدالة المكتوبة جوه الـ JSX دالة جديدة كل رسمة، فـ React بتفك القديمة وتركّب الجديدة مع كل رسمة. مع [[Map]] ده مبيأثرش.

### حدود [[flushSync]]

- ممكن تنفّذ معاها أي [[set]] مستني من نفس الضغطة، و effects كانت لسه مستنية.
- مبترجّعش حاجة، وممكن تبطّأ الصفحة لو كترت، وممكن ترجّع شاشة تحميل كانت خلصت (درس «lazy و Suspense»).
- جوه effect مبترسمش في ساعتها. الـ set بيحصل بعدين، والـ Console فيه:

~~~text
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
~~~

الحل إنها تتنقل لدالة الحدث.`,
          lines: [
            R`الـ hooks من [[react]].`,
            R`و [[flushSync]] من [[react-dom]]: شغلها على صفحة المتصفح.`,
            R`كشف النداءات.`,
            R`الأرقام اللي اتنادت.`,
            R`صندوق للقايمة نفسها، مش لكل سطر.`,
            R`بيشتغل مع كل نداء.`,
            R`اللي جوه القوس يترسم حالًا.`,
            R`آخر رقم زائد واحد، في array جديدة.`,
            R`هنا الصفحة بقت متحدّثة.`,
            R`آخر ابن للقايمة هو السطر الجديد. [[nearest]]: حرّك أقل حاجة تخليه يبان.`,
            R`قفلة [[handleCall]].`,
            R`الشكل.`,
            R`العنصر الأب.`,
            R`زرار النداء.`,
            R`ارتفاع ثابت و scroll جواه، والـ ref عليه.`,
            R`سطر لكل رقم.`,
            R`قفلة القايمة.`,
            R`قفلة [[main]].`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**آمن ولا خطر؟** [[boxRef.current]] عنصر React رسمته، ومحدّش مشيله. لكل سطر: آمن، ولا مكانه state؟ (من قسم ٥)

~~~text ٨ سطور
1  boxRef.current.scrollIntoView()
2  boxRef.current.textContent = 'اتلغى'
3  boxRef.current.getBoundingClientRect().height
4  boxRef.current.style.display = 'none'
5  videoRef.current.pause()
6  boxRef.current.remove()
7  mapRef.current.append(canvas)      وفي الـ JSX: <div ref={mapRef} />
8  boxRef.current.append(canvas)      وفي الـ JSX: <div ref={boxRef}>{name}</div>
~~~`,
              done: R`٨ إجابات، ومع كل «خطر» السطر اللي هتكتبه بداله.`,
              sol: R`| | | |
|---|---|---|
| ١ | آمن | بيحرّك، مبيغيرش |
| ٢ | state | [[<p>{status}</p>]]. React لسه فاكرة النص القديم |
| ٣ | آمن | قراية |
| ٤ | state | [[{open && <p>…</p>}]] |
| ٥ | آمن | نداء على العنصر، والصفحة زي ما هي |
| ٦ | state | نفس حل ٤. ودي بتوقّع الشاشة كلها |
| ٧ | آمن | العنصر فاضي في الـ JSX، فـ React ملهاش حاجة جواه |
| ٨ | خطر | جواه نص React بتكتبه. افصل: عنصر للاسم، وعنصر فاضي للـ canvas |

**الغلطة الشائعة:** تحكم على ٧ و ٨ من اسم الدالة. الاتنين [[append]]، والفرق مين بيملا العنصر.` },
            { lvl: "سريع", t: R`**٤ ضغطات:** «عادي»، «عادي»، «حالًا»، «حالًا». اكتب السطور الأربعة قبل ما تشغّل. (من قسم ١ و ٢)

~~~jsx App.jsx
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [open, setOpen] = useState(false)
  const noteRef = useRef(null)

  function handlePlain() {
    setOpen(!open)
    console.log('عادي', noteRef.current?.tagName)
  }

  function handleNow() {
    flushSync(() => setOpen(!open))
    console.log('حالًا', noteRef.current?.tagName)
  }

  return (
    <main>
      <button onClick={handlePlain}>عادي</button> <button onClick={handleNow}>حالًا</button>
      {open && <p><input ref={noteRef} aria-label="ملاحظة" /></p>}
    </main>
  )
}
~~~`,
              done: R`٤ سطور، وجنب كل واحد: الخانة على الشاشة ولا لأ بعد الضغطة.`,
              sol: R`~~~react 130 عادي مرتين، وحالًا مرتين App.jsx
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [open, setOpen] = useState(false)
  const noteRef = useRef(null)

  function handlePlain() {
    setOpen(!open)
    console.log('عادي', noteRef.current?.tagName)
  }

  function handleNow() {
    flushSync(() => setOpen(!open))
    console.log('حالًا', noteRef.current?.tagName)
  }

  return (
    <main>
      <button onClick={handlePlain}>عادي</button> <button onClick={handleNow}>حالًا</button>
      {open && <p><input ref={noteRef} aria-label="ملاحظة" /></p>}
    </main>
  )
}
~~~

~~~text الـ Console
عادي undefined
عادي INPUT
حالًا INPUT
حالًا undefined
~~~

- «عادي» بتطبع حال الصفحة **قبل** الضغطة. فالسطرين عكس اللي على الشاشة: أول ضغطة فتحت الخانة والـ ref لسه فاضي، والتانية قفلتها والـ ref لسه ماسكها.
- «حالًا» بتطبع حالها **بعد** الضغطة. وآخر سطر [[undefined]] لأن React رجّعت الـ ref لـ [[null]] لما الخانة خرجت.` },
            { lvl: "تطبيق", t: R`**آخر نداء يبان دايمًا:** «رقم جديد» بيضيف سطر، و«نادي تاني على 21» بينقل 21 لآخر الكشف. بعد أي واحدة فيهم، الكشف لازم يكون نازل لآخره. (من قسم ٢)`,
              done: R`٣ أرقام جداد ورا بعض، وبعدها نداء تاني على 21: كل مرة آخر سطر باين كامل.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'

export default function App() {
  const [calls, setCalls] = useState([21, 22, 23, 24, 25])
  const listRef = useRef(null)

  function handleCall(n) {
    setCalls([...calls.filter(c => c !== n), n])
    listRef.current.lastElementChild.scrollIntoView({ block: 'nearest' })
  }

  return (
    <main>
      <button onClick={() => handleCall(Math.max(...calls) + 1)}>رقم جديد</button>{' '}
      <button onClick={() => handleCall(21)}>نادي تاني على 21</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map(n => <li key={n}>رقم {n}</li>)}
      </ul>
    </main>
  )
}`,
                checks: [
                  { say: R`٣ أرقام جداد: بعد كل واحد، آخر سطر هو الجديد وباين`, run: R`const end = u => u.scrollTop + u.clientHeight >= u.scrollHeight - 2, last = u => u.lastElementChild.textContent; const u = $('main ul'); for (const n of [26, 27, 28]) { await click('main button'); if (!last(u).includes(n) || !end(u)) return false } return $$('main li').length === 8` },
                  { say: R`«نادي تاني على 21»: اتنقل للآخر من غير تكرار، وباين`, run: R`const end = u => u.scrollTop + u.clientHeight >= u.scrollHeight - 2, last = u => u.lastElementChild.textContent; const u = $('main ul'); await click($$('main button')[1]); return last(u).includes('21') && $$('main li').length === 5 && end(u)` },
                  { say: R`كشفين على الصفحة: كل زرار بينزّل كشفه بس`, run: R`const end = u => u.scrollTop + u.clientHeight >= u.scrollHeight - 2, last = u => u.lastElementChild.textContent; const b = await render('App'), v = b.querySelector('ul'), u = $('main ul'); await click(b.querySelector('button')); if (!end(v) || u.scrollTop !== 0) return false; await click('main button'); return end(u) && last(u).includes('26')` },
                  { say: R`الـ Console من غير أخطاء`, run: R`await click('main button'); return errors().length === 0` }
                ],
                bad: [
                  { why: "القراية جوه flushSync: لسه قبل الرسم", code: R`import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [calls, setCalls] = useState([21, 22, 23, 24, 25])
  const listRef = useRef(null)

  function handleCall(n) {
    flushSync(() => {
      setCalls([...calls.filter(c => c !== n), n])
      listRef.current.lastElementChild.scrollIntoView({ block: 'nearest' })
    })
  }

  return (
    <main>
      <button onClick={() => handleCall(Math.max(...calls) + 1)}>رقم جديد</button>{' '}
      <button onClick={() => handleCall(21)}>نادي تاني على 21</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map(n => <li key={n}>رقم {n}</li>)}
      </ul>
    </main>
  )
}` },
                  { why: "flushSync حوالين الـ scroll بس، والـ set براها", code: R`import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [calls, setCalls] = useState([21, 22, 23, 24, 25])
  const listRef = useRef(null)

  function handleCall(n) {
    setCalls([...calls.filter(c => c !== n), n])
    flushSync(() => {})
    setCalls([...calls.filter(c => c !== n), n])
    listRef.current.children[calls.length - 1].scrollIntoView({ block: 'nearest' })
  }

  return (
    <main>
      <button onClick={() => handleCall(Math.max(...calls) + 1)}>رقم جديد</button>{' '}
      <button onClick={() => handleCall(21)}>نادي تاني على 21</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map(n => <li key={n}>رقم {n}</li>)}
      </ul>
    </main>
  )
}` },
                  { why: "بالترتيب: children[calls.length]، ومع النقل مفيش سطر زيادة", code: R`import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [calls, setCalls] = useState([21, 22, 23, 24, 25])
  const listRef = useRef(null)

  function handleCall(n) {
    flushSync(() => {
      setCalls([...calls.filter(c => c !== n), n])
    })
    listRef.current.children[calls.length].scrollIntoView({ block: 'nearest' })
  }

  return (
    <main>
      <button onClick={() => handleCall(Math.max(...calls) + 1)}>رقم جديد</button>{' '}
      <button onClick={() => handleCall(21)}>نادي تاني على 21</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map(n => <li key={n}>رقم {n}</li>)}
      </ul>
    </main>
  )
}` },
                  { why: "بيدوّر على أول كشف في الصفحة", code: R`import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [calls, setCalls] = useState([21, 22, 23, 24, 25])
  const listRef = useRef(null)

  function handleCall(n) {
    flushSync(() => {
      setCalls([...calls.filter(c => c !== n), n])
    })
    document.querySelector('ul').lastElementChild.scrollIntoView({ block: 'nearest' })
  }

  return (
    <main>
      <button onClick={() => handleCall(Math.max(...calls) + 1)}>رقم جديد</button>{' '}
      <button onClick={() => handleCall(21)}>نادي تاني على 21</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map(n => <li key={n}>رقم {n}</li>)}
      </ul>
    </main>
  )
}` }
                ],
                also: [R`import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [calls, setCalls] = useState([21, 22, 23, 24, 25])
  const listRef = useRef(null)

  function handleCall(n) {
    flushSync(() => {
      setCalls([...calls.filter(c => c !== n), n])
    })
    listRef.current.scrollTop = listRef.current.scrollHeight
  }

  return (
    <main>
      <button onClick={() => handleCall(Math.max(...calls) + 1)}>رقم جديد</button>{' '}
      <button onClick={() => handleCall(21)}>نادي تاني على 21</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map(n => <li key={n}>رقم {n}</li>)}
      </ul>
    </main>
  )
}`,
                  R`import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [calls, setCalls] = useState([21, 22, 23, 24, 25])
  const listRef = useRef(null)
  const lastRef = useRef(null)

  function handleCall(n) {
    flushSync(() => {
      setCalls([...calls.filter(c => c !== n), n])
    })
    lastRef.current.scrollIntoView({ block: 'nearest' })
  }

  return (
    <main>
      <button onClick={() => handleCall(Math.max(...calls) + 1)}>رقم جديد</button>{' '}
      <button onClick={() => handleCall(21)}>نادي تاني على 21</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map((n, i) => <li key={n} ref={i === calls.length - 1 ? lastRef : null}>رقم {n}</li>)}
      </ul>
    </main>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export default function App() {
  const [calls, setCalls] = useState([21, 22, 23, 24, 25])
  const listRef = useRef(null)

  function handleCall(n) {
    flushSync(() => {
      setCalls([...calls.filter(c => c !== n), n])
    })
    listRef.current.lastElementChild.scrollIntoView({ block: 'nearest' })
  }

  return (
    <main>
      <button onClick={() => handleCall(Math.max(...calls) + 1)}>رقم جديد</button>{' '}
      <button onClick={() => handleCall(21)}>نادي تاني على 21</button>
      <ul ref={listRef} style={{ height: 80, overflowY: 'auto' }}>
        {calls.map(n => <li key={n}>رقم {n}</li>)}
      </ul>
    </main>
  )
}
~~~

- الـ [[set]] جوه [[flushSync]]، والقراية بعدها. لما ترجع، آخر سطر في الصفحة هو الجديد.
- [[lastElementChild]] بيشتغل مع الإضافة ومع النقل. [[children[calls.length] ]] كان هيشتغل مع الإضافة بس: في النقل عدد السطور زي ما هو.
- **الغلطة الشائعة:** تحط سطر الـ scroll جوه [[flushSync]] مع الـ [[set]]. جواها لسه مفيش رسم. الرسم بيحصل وهي بترجع.` },
            { lvl: "تطبيق", t: R`**«روح له» بيروح لآخر صف دايمًا:** ref واحد متحط على كل الأزرار. اكتب رقم ودوس «روح له»: المؤشر المفروض يروح لزرار «خرج» بتاع نفس الرقم. رقم مش في القايمة: «مش موجود». (من قسم ٣)`,
              done: R`كل رقم بيوصل لزراره، وبعد ما 23 يخرج، البحث عنه بيقول «مش موجود»، والباقي لسه بيوصل صح.`,
              work: { react: true, h: 250, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([21, 22, 23, 24, 25])
  const [wanted, setWanted] = useState('')
  const [note, setNote] = useState('')
  const rowRef = useRef(null)

  function handleFind() {
    setNote('')
    rowRef.current.focus()
  }

  return (
    <main>
      <input aria-label="رقم المريض" value={wanted} onChange={e => setWanted(e.target.value)} />{' '}
      <button onClick={handleFind}>روح له</button> {note && <b role="status">{note}</b>}
      <ul>
        {rows.map(n => (
          <li key={n}>
            رقم {n}{' '}
            <button ref={rowRef} onClick={() => setRows(rows.filter(r => r !== n))}>
              خرج
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}`,
                checks: [
                  { say: R`كل رقم بيوصل لزرار صفه`, run: R`const row = n => $$('main li').find(l => l.textContent.includes(n)); for (const n of [22, 25, 21]) { await type('main input', String(n)); await click('main > button, main button'); const a = document.activeElement; if (a.tagName !== 'BUTTON' || a.closest('li') !== row(n)) return false } return true` },
                  { say: R`رقم مش موجود: «مش موجود»، والمؤشر مراحش لصف حد`, run: R`await type('main input', '90'); await click('main button'); return text('main [role=status]').includes('مش موجود') && !document.activeElement.closest('li')` },
                  { say: R`23 خرج: 24 لسه بيوصل لصفه، و 23 «مش موجود»`, run: R`const row = n => $$('main li').find(l => l.textContent.includes(n)); await click(row(23).querySelector('button')); await type('main input', '24'); await click('main button'); if (document.activeElement.closest('li') !== row(24) || !row(24)) return false; document.activeElement.blur(); await type('main input', '23'); await click('main button'); return $$('main li').length === 4 && text('main [role=status]').includes('مش موجود') && !document.activeElement.closest('li')` },
                  { say: R`قايمتين على الصفحة: كل بحث في قايمته`, run: R`const b = await render('App'); await type(b.querySelector('input'), '22'); await click(b.querySelector('button')); const a = document.activeElement; return b.contains(a) && a.closest('li')?.textContent.includes('22') && errors().length === 0` }
                ],
                bad: [
                  { why: "بالترتيب: الرقم ناقص 21. بعد أول خروج بيوصل للصف الغلط", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([21, 22, 23, 24, 25])
  const [wanted, setWanted] = useState('')
  const [note, setNote] = useState('')
  const listRef = useRef(null)

  function handleFind() {
    const button = listRef.current.children[Number(wanted) - 21]?.querySelector('button')
    setNote(button ? '' : 'مش موجود')
    button?.focus()
  }

  return (
    <main>
      <input aria-label="رقم المريض" value={wanted} onChange={e => setWanted(e.target.value)} />{' '}
      <button onClick={handleFind}>روح له</button> {note && <b role="status">{note}</b>}
      <ul ref={listRef}>
        {rows.map(n => (
          <li key={n}>
            رقم {n}{' '}
            <button
              onClick={() => setRows(rows.filter(r => r !== n))}
            >
              خرج
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}` },
                  { why: "بيدوّر بالـ id في الصفحة كلها: القايمة التانية بتروح للأولى", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([21, 22, 23, 24, 25])
  const [wanted, setWanted] = useState('')
  const [note, setNote] = useState('')
  const nodesRef = useRef(new Map())

  function handleFind() {
    const button = document.getElementById('row-' + wanted)
    setNote(button ? '' : 'مش موجود')
    button?.focus()
  }

  return (
    <main>
      <input aria-label="رقم المريض" value={wanted} onChange={e => setWanted(e.target.value)} />{' '}
      <button onClick={handleFind}>روح له</button> {note && <b role="status">{note}</b>}
      <ul>
        {rows.map(n => (
          <li key={n}>
            رقم {n}{' '}
            <button
              id={'row-' + n}
              onClick={() => setRows(rows.filter(r => r !== n))}
            >
              خرج
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}` },
                  { why: "المفتاح رقم الصف في القايمة، مش رقم المريض", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([21, 22, 23, 24, 25])
  const [wanted, setWanted] = useState('')
  const [note, setNote] = useState('')
  const nodesRef = useRef(new Map())

  function handleFind() {
    const button = nodesRef.current.get(Number(wanted))
    setNote(button ? '' : 'مش موجود')
    button?.focus()
  }

  return (
    <main>
      <input aria-label="رقم المريض" value={wanted} onChange={e => setWanted(e.target.value)} />{' '}
      <button onClick={handleFind}>روح له</button> {note && <b role="status">{note}</b>}
      <ul>
        {rows.map((n, i) => (
          <li key={n}>
            رقم {n}{' '}
            <button
              ref={node => {
                nodesRef.current.set(i + 21, node)
                return () => nodesRef.current.delete(i + 21)
              }}
              onClick={() => setRows(rows.filter(r => r !== n))}
            >
              خرج
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}` },
                  { why: "wanted نص والمفتاح رقم: مبيلاقيش حد", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([21, 22, 23, 24, 25])
  const [wanted, setWanted] = useState('')
  const [note, setNote] = useState('')
  const nodesRef = useRef(new Map())

  function handleFind() {
    const button = nodesRef.current.get(wanted)
    setNote(button ? '' : 'مش موجود')
    button?.focus()
  }

  return (
    <main>
      <input aria-label="رقم المريض" value={wanted} onChange={e => setWanted(e.target.value)} />{' '}
      <button onClick={handleFind}>روح له</button> {note && <b role="status">{note}</b>}
      <ul>
        {rows.map(n => (
          <li key={n}>
            رقم {n}{' '}
            <button
              ref={node => {
                nodesRef.current.set(n, node)
                return () => nodesRef.current.delete(n)
              }}
              onClick={() => setRows(rows.filter(r => r !== n))}
            >
              خرج
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}` }
                ],
                also: [R`import { useRef, useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([21, 22, 23, 24, 25])
  const [wanted, setWanted] = useState('')
  const [note, setNote] = useState('')
  const nodesRef = useRef(new Map())

  function handleFind() {
    const button = nodesRef.current.get(Number(wanted))
    setNote(button ? '' : 'مش موجود')
    button?.focus()
  }

  return (
    <main>
      <input aria-label="رقم المريض" value={wanted} onChange={e => setWanted(e.target.value)} />{' '}
      <button onClick={handleFind}>روح له</button> {note && <b role="status">{note}</b>}
      <ul>
        {rows.map(n => (
          <li key={n}>
            رقم {n}{' '}
            <button
              ref={node => {
                nodesRef.current.set(n, node)
              }}
              onClick={() => setRows(rows.filter(r => r !== n))}
            >
              خرج
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}`,
                  R`import { useRef, useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([21, 22, 23, 24, 25])
  const [wanted, setWanted] = useState('')
  const [note, setNote] = useState('')
  const nodesRef = useRef({})

  function handleFind() {
    const button = nodesRef.current[wanted]
    setNote(button ? '' : 'مش موجود')
    button?.focus()
  }

  return (
    <main>
      <input aria-label="رقم المريض" value={wanted} onChange={e => setWanted(e.target.value)} />{' '}
      <button onClick={handleFind}>روح له</button> {note && <b role="status">{note}</b>}
      <ul>
        {rows.map(n => (
          <li key={n}>
            رقم {n}{' '}
            <button
              ref={node => {
                nodesRef.current[n] = node
                return () => delete nodesRef.current[n]
              }}
              onClick={() => setRows(rows.filter(r => r !== n))}
            >
              خرج
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}`]
              },
              sol: R`~~~react 250 الحل App.jsx
import { useRef, useState } from 'react'

export default function App() {
  const [rows, setRows] = useState([21, 22, 23, 24, 25])
  const [wanted, setWanted] = useState('')
  const [note, setNote] = useState('')
  const nodesRef = useRef(new Map())

  function handleFind() {
    const button = nodesRef.current.get(Number(wanted))
    setNote(button ? '' : 'مش موجود')
    button?.focus()
  }

  return (
    <main>
      <input aria-label="رقم المريض" value={wanted} onChange={e => setWanted(e.target.value)} />{' '}
      <button onClick={handleFind}>روح له</button> {note && <b role="status">{note}</b>}
      <ul>
        {rows.map(n => (
          <li key={n}>
            رقم {n}{' '}
            <button
              ref={node => {
                nodesRef.current.set(n, node)
                return () => nodesRef.current.delete(n)
              }}
              onClick={() => setRows(rows.filter(r => r !== n))}
            >
              خرج
            </button>
          </li>
        ))}
      </ul>
    </main>
  )
}
~~~

- المفتاح رقم المريض، لأنه مبيتغيرش لما حد يخرج.
- **الغلطة الشائعة:** تحسب المكان: [[children[wanted - 21] ]]. بتشتغل لحد ما 23 يخرج، وبعدها 24 بيودّيك لـ 25.
- [[document.getElementById('row-22')]] بتشتغل لقايمة واحدة. قايمتين، والـ id بقى مكرر والأولى بس اللي بترد.
- وخلّي بالك من النوع: [[wanted]] جاي من خانة، فهو [["22"]]، والمفتاح [[22]].` },
            { lvl: "تطبيق", t: R`**زرارين مبيعملوش حاجة:** [[App]] بيبعت ref لكل [[Field]]، والزراير بتقع بـ [[Cannot read properties of null (reading 'focus')]]. صلّح [[Field]] من غير ما تلمس [[App]]. (من قسم ٤)`,
              done: R`«عدّل الموبايل» بيعلّم على رقم الموبايل كله، فأول حرف تكتبه بيمسحه. و«عدّل الاسم» نفس الكلام.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'

function Field({ label, value, onChange }) {
  return (
    <p><label>{label} <input value={value} onChange={e => onChange(e.target.value)} /></label></p>
  )
}

function edit(ref) {
  ref.current.focus()
  ref.current.select()
}

export default function App() {
  const [name, setName] = useState('سلمى')
  const [phone, setPhone] = useState('01000000021')
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  return (
    <main>
      <Field label="الاسم" value={name} onChange={setName} ref={nameRef} />
      <Field label="الموبايل" value={phone} onChange={setPhone} ref={phoneRef} />
      <button onClick={() => edit(nameRef)}>عدّل الاسم</button>{' '}
      <button onClick={() => edit(phoneRef)}>عدّل الموبايل</button>
    </main>
  )
}`,
                checks: [
                  { say: R`كل زرار بيعلّم على خانته هو`, run: R`const B = $$('main button'), I = $$('main input'); await click(B[1]); if (document.activeElement !== I[1] || I[1].selectionEnd - I[1].selectionStart !== 11) return false; await click(B[0]); return document.activeElement === I[0] && I[0].selectionEnd === 4 && I[0].selectionStart === 0` },
                  { say: R`الكتابة في الخانتين لسه شغالة، والاسمين لسه جنبهم`, run: R`const I = $$('main input'); await type(I[0], 'هبة'); await type(I[1], '01000000022'); return I[0].value === 'هبة' && I[1].value === '01000000022' && I[0].closest('label')?.textContent.includes('الاسم') && I[1].closest('label')?.textContent.includes('الموبايل')` },
                  { say: R`الـ ref ماسك الخانة نفسها، لأي حد يستخدم Field`, run: R`const r = { current: null }, b = await render('Field', { label: 'العنوان', value: 'طنطا', onChange() {}, ref: r }), i = b.querySelector('input'); return !!i && r.current === i` },
                  { say: R`فورمين على الصفحة: كل زرار في فورمه`, run: R`const b = await render('App'); await click(b.querySelectorAll('button')[1]); return document.activeElement === b.querySelectorAll('input')[1]` }
                ],
                bad: [
                  { why: "الـ ref على الـ label: مفيهوش select", code: R`import { useRef, useState } from 'react'

function Field({ label, value, onChange, ref }) {
  return (
    <p><label ref={ref}>{label} <input value={value} onChange={e => onChange(e.target.value)} /></label></p>
  )
}

function edit(ref) {
  ref.current.focus()
  ref.current.select()
}

export default function App() {
  const [name, setName] = useState('سلمى')
  const [phone, setPhone] = useState('01000000021')
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  return (
    <main>
      <Field label="الاسم" value={name} onChange={setName} ref={nameRef} />
      <Field label="الموبايل" value={phone} onChange={setPhone} ref={phoneRef} />
      <button onClick={() => edit(nameRef)}>عدّل الاسم</button>{' '}
      <button onClick={() => edit(phoneRef)}>عدّل الموبايل</button>
    </main>
  )
}` },
                  { why: "ref جديد جوه Field: بتاع App لسه null", code: R`import { useRef, useState } from 'react'

function Field({ label, value, onChange }) {
  const ref = useRef(null)
  return (
    <p><label>{label} <input ref={ref} value={value} onChange={e => onChange(e.target.value)} /></label></p>
  )
}

function edit(ref) {
  ref.current.focus()
  ref.current.select()
}

export default function App() {
  const [name, setName] = useState('سلمى')
  const [phone, setPhone] = useState('01000000021')
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  return (
    <main>
      <Field label="الاسم" value={name} onChange={setName} ref={nameRef} />
      <Field label="الموبايل" value={phone} onChange={setPhone} ref={phoneRef} />
      <button onClick={() => edit(nameRef)}>عدّل الاسم</button>{' '}
      <button onClick={() => edit(phoneRef)}>عدّل الموبايل</button>
    </main>
  )
}` },
                  { why: "autoFocus في Field: بيشتغل مرة عند الفتح، والزراير لسه واقعة", code: R`import { useRef, useState } from 'react'

function Field({ label, value, onChange }) {
  return (
    <p><label>{label} <input autoFocus value={value} onChange={e => onChange(e.target.value)} /></label></p>
  )
}

function edit(ref) {
  ref.current.focus()
  ref.current.select()
}

export default function App() {
  const [name, setName] = useState('سلمى')
  const [phone, setPhone] = useState('01000000021')
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  return (
    <main>
      <Field label="الاسم" value={name} onChange={setName} ref={nameRef} />
      <Field label="الموبايل" value={phone} onChange={setPhone} ref={phoneRef} />
      <button onClick={() => edit(nameRef)}>عدّل الاسم</button>{' '}
      <button onClick={() => edit(phoneRef)}>عدّل الموبايل</button>
    </main>
  )
}` }
                ],
                also: [R`import { useRef, useState } from 'react'

function Field({ label, onChange, ...rest }) {
  return (
    <p><label>{label} <input {...rest} onChange={e => onChange(e.target.value)} /></label></p>
  )
}

function edit(ref) {
  ref.current.focus()
  ref.current.select()
}

export default function App() {
  const [name, setName] = useState('سلمى')
  const [phone, setPhone] = useState('01000000021')
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  return (
    <main>
      <Field label="الاسم" value={name} onChange={setName} ref={nameRef} />
      <Field label="الموبايل" value={phone} onChange={setPhone} ref={phoneRef} />
      <button onClick={() => edit(nameRef)}>عدّل الاسم</button>{' '}
      <button onClick={() => edit(phoneRef)}>عدّل الموبايل</button>
    </main>
  )
}`,
                  R`import { useRef, useState } from 'react'

function Field(props) {
  const { label, value, onChange } = props
  return (
    <p><label>{label} <input ref={props.ref} value={value} onChange={e => onChange(e.target.value)} /></label></p>
  )
}

function edit(ref) {
  ref.current.focus()
  ref.current.select()
}

export default function App() {
  const [name, setName] = useState('سلمى')
  const [phone, setPhone] = useState('01000000021')
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  return (
    <main>
      <Field label="الاسم" value={name} onChange={setName} ref={nameRef} />
      <Field label="الموبايل" value={phone} onChange={setPhone} ref={phoneRef} />
      <button onClick={() => edit(nameRef)}>عدّل الاسم</button>{' '}
      <button onClick={() => edit(phoneRef)}>عدّل الموبايل</button>
    </main>
  )
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useRef, useState } from 'react'

function Field({ label, value, onChange, ref }) {
  return (
    <p><label>{label} <input ref={ref} value={value} onChange={e => onChange(e.target.value)} /></label></p>
  )
}

function edit(ref) {
  ref.current.focus()
  ref.current.select()
}

export default function App() {
  const [name, setName] = useState('سلمى')
  const [phone, setPhone] = useState('01000000021')
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  return (
    <main>
      <Field label="الاسم" value={name} onChange={setName} ref={nameRef} />
      <Field label="الموبايل" value={phone} onChange={setPhone} ref={phoneRef} />
      <button onClick={() => edit(nameRef)}>عدّل الاسم</button>{' '}
      <button onClick={() => edit(phoneRef)}>عدّل الموبايل</button>
    </main>
  )
}
~~~

- [[ref]] prop زي أي prop. [[App]] بعتها، و [[Field]] مكانتش بتقراها، فمحدش حط العنصر فيها. ومفيش تحذير واحد في الـ Console قبل الدوسة.
- لازم تتحط على الـ [[<input>]]: الـ [[<label>]] ملوش [[select]]، فالزرار هيقع برسالة تانية.
- [[edit]] بتنادي الاتنين لأن [[select]] لوحدها بتعلّم على النص ومبتنقلش المؤشر.
- **الغلطة الشائعة:** [[const ref = useRef(null)]] جوه [[Field]]. بقى عندك صندوقين، و [[App]] بيبص في الفاضي.` },
            { lvl: "تحدي", t: R`**الإعلان اللي مبيرجعش:** «اقفل الإعلان»، وبعدها «إعلان جديد»: مبيظهرش حاجة. وبعدها «اقفل العيادة»: الشاشة كلها بتقع. صلّح الاتنين. (من قسم ٥)`,
              done: R`إعلان مقفول بيفضل مقفول لحد «إعلان جديد»، وفتح وقفل العيادة في أي وقت مبيوقّعش حاجة ومبيرجّعش اللي قفلته.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'

const notes = ['الدكتور هيتأخر ربع ساعة', 'المعمل قفل', 'الجراج مليان']

export default function App() {
  const [turn, setTurn] = useState(0)
  const [closed, setClosed] = useState(false)
  const noteRef = useRef(null)

  function handleNext() {
    setTurn(turn + 1)
  }

  return (
    <main>
      <button onClick={() => noteRef.current.remove()}>اقفل الإعلان</button>{' '}
      <button onClick={handleNext}>إعلان جديد</button>{' '}
      <button onClick={() => setClosed(!closed)}>{closed ? 'افتح' : 'اقفل'} العيادة</button>
      {closed && <h3>العيادة قافلة</h3>}
      {!closed && <p ref={noteRef} role="status">{notes[turn % notes.length]}</p>}
    </main>
  )
}`,
                checks: [
                  { say: R`اقفل الإعلان: اختفى. إعلان جديد: ظهر التاني`, run: R`const B = $$('main button'), said = () => { const p = $('main [role=status]'); return p && getComputedStyle(p).display !== 'none' ? p.textContent : '' }; if (!said().includes('ربع ساعة')) return false; await click(B[0]); if (said()) return false; await click(B[1]); return said().includes('المعمل')` },
                  { say: R`اقفل الإعلان، وبعدها اقفل العيادة وافتحها: مفيش وقوع، والإعلان لسه مقفول`, run: R`const B = $$('main button'), said = () => { const p = $('main [role=status]'); return p && getComputedStyle(p).display !== 'none' ? p.textContent : '' }; await click(B[0]); await click(B[2]); if (!text('main h3').includes('قافلة') || said()) return false; await click(B[2]); return !$('main h3') && !said()` },
                  { say: R`من غير ما تقفل الإعلان: العيادة بتقفل وبتفتح، والإعلان بيرجع`, run: R`const B = $$('main button'); await click(B[1]); await click(B[1]); await click(B[2]); if ($('main [role=status]')) return false; await click(B[2]); return text('main [role=status]').includes('الجراج')` },
                  { say: R`«اقفل الإعلان» مرتين ورا بعض مبتوقّعش`, run: R`const B = $$('main button'); await click(B[0]); await click(B[0]); await click(B[1]); return text('main [role=status]').includes('المعمل') && errors().length === 0` }
                ],
                bad: [
                  { why: "display none بالـ ref: React مش عارفة، فالإعلان الجديد مخفي", code: R`import { useRef, useState } from 'react'

const notes = ['الدكتور هيتأخر ربع ساعة', 'المعمل قفل', 'الجراج مليان']

export default function App() {
  const [turn, setTurn] = useState(0)
  const noteRef = useRef(null)
  const [closed, setClosed] = useState(false)

  function handleNext() {
    setTurn(turn + 1)
  }

  return (
    <main>
      <button onClick={() => { noteRef.current.style.display = 'none' }}>اقفل الإعلان</button>{' '}
      <button onClick={handleNext}>إعلان جديد</button>{' '}
      <button onClick={() => setClosed(!closed)}>{closed ? 'افتح' : 'اقفل'} العيادة</button>
      {closed && <h3>العيادة قافلة</h3>}
      {!closed && <p ref={noteRef} role="status">{notes[turn % notes.length]}</p>}
    </main>
  )
}` },
                  { why: "hidden بقت state، بس الإعلان الجديد مبيرجّعهاش", code: R`import { useState } from 'react'

const notes = ['الدكتور هيتأخر ربع ساعة', 'المعمل قفل', 'الجراج مليان']

export default function App() {
  const [turn, setTurn] = useState(0)
  const [hidden, setHidden] = useState(false)
  const [closed, setClosed] = useState(false)

  function handleNext() {
    setTurn(turn + 1)
  }

  return (
    <main>
      <button onClick={() => setHidden(true)}>اقفل الإعلان</button>{' '}
      <button onClick={handleNext}>إعلان جديد</button>{' '}
      <button onClick={() => setClosed(!closed)}>{closed ? 'افتح' : 'اقفل'} العيادة</button>
      {closed && <h3>العيادة قافلة</h3>}
      {!closed && !hidden && <p role="status">{notes[turn % notes.length]}</p>}
    </main>
  )
}` },
                  { why: "?. على remove: الوقوع لسه موجود", code: R`import { useRef, useState } from 'react'

const notes = ['الدكتور هيتأخر ربع ساعة', 'المعمل قفل', 'الجراج مليان']

export default function App() {
  const [turn, setTurn] = useState(0)
  const noteRef = useRef(null)
  const [closed, setClosed] = useState(false)

  function handleNext() {
    setTurn(turn + 1)
  }

  return (
    <main>
      <button onClick={() => noteRef.current?.remove()}>اقفل الإعلان</button>{' '}
      <button onClick={handleNext}>إعلان جديد</button>{' '}
      <button onClick={() => setClosed(!closed)}>{closed ? 'افتح' : 'اقفل'} العيادة</button>
      {closed && <h3>العيادة قافلة</h3>}
      {!closed && <p ref={noteRef} role="status">{notes[turn % notes.length]}</p>}
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const notes = ['الدكتور هيتأخر ربع ساعة', 'المعمل قفل', 'الجراج مليان']

export default function App() {
  const [turn, setTurn] = useState(0)
  const [hiddenTurn, setHiddenTurn] = useState(-1)
  const [closed, setClosed] = useState(false)

  function handleNext() {
    setTurn(turn + 1)
  }

  return (
    <main>
      <button onClick={() => setHiddenTurn(turn)}>اقفل الإعلان</button>{' '}
      <button onClick={handleNext}>إعلان جديد</button>{' '}
      <button onClick={() => setClosed(!closed)}>{closed ? 'افتح' : 'اقفل'} العيادة</button>
      {closed && <h3>العيادة قافلة</h3>}
      {!closed && hiddenTurn !== turn && <p role="status">{notes[turn % notes.length]}</p>}
    </main>
  )
}`,
                  R`import { useState } from 'react'

const notes = ['الدكتور هيتأخر ربع ساعة', 'المعمل قفل', 'الجراج مليان']

export default function App() {
  const [turn, setTurn] = useState(0)
  const [hidden, setHidden] = useState(false)
  const [closed, setClosed] = useState(false)

  function handleNext() {
    setTurn(turn + 1)
    setHidden(false)
  }

  return (
    <main>
      <button onClick={() => setHidden(true)}>اقفل الإعلان</button>{' '}
      <button onClick={handleNext}>إعلان جديد</button>{' '}
      <button onClick={() => setClosed(!closed)}>{closed ? 'افتح' : 'اقفل'} العيادة</button>
      {closed && <h3>العيادة قافلة</h3>}
      {!closed && <p role="status" hidden={hidden}>{notes[turn % notes.length]}</p>}
    </main>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useState } from 'react'

const notes = ['الدكتور هيتأخر ربع ساعة', 'المعمل قفل', 'الجراج مليان']

export default function App() {
  const [turn, setTurn] = useState(0)
  const [hidden, setHidden] = useState(false)
  const [closed, setClosed] = useState(false)

  function handleNext() {
    setTurn(turn + 1)
    setHidden(false)
  }

  return (
    <main>
      <button onClick={() => setHidden(true)}>اقفل الإعلان</button>{' '}
      <button onClick={handleNext}>إعلان جديد</button>{' '}
      <button onClick={() => setClosed(!closed)}>{closed ? 'افتح' : 'اقفل'} العيادة</button>
      {closed && <h3>العيادة قافلة</h3>}
      {!closed && !hidden && <p role="status">{notes[turn % notes.length]}</p>}
    </main>
  )
}
~~~

- الظهور والاختفاء قرار بتاع الشاشة، فمكانه state. ومعاه الـ ref مبقاش له لازمة.
- **ليه مكانش بيرجع؟** بعد [[remove()]]، React كملت تكتب النص الجديد في عنصر مبقاش في الصفحة. مفيش خطأ، ومفيش إعلان.
- **وليه وقع؟** «اقفل العيادة» خلّتها تشيل العنصر ده من مكانه، وهو مش هناك.
- **الغلطة الشائعة:** [[noteRef.current?.remove()]]. الـ [[?.]] بتحمي من [[null]]، والعنصر هنا مش [[null]].
- ولو نسيت [[setHidden(false)]] في «إعلان جديد»، رجعت لنص المشكلة: متقفل مرة، متقفل على طول.` }
          ],
          sol: R`لأ. أول سطر موجود في الصفحة من قبل الضغطة، ومفيش [[set]] أصلًا:

~~~jsx
function handleFirst() {
  listRef.current.firstElementChild.scrollIntoView({ block: 'nearest' })
}
~~~

[[flushSync]] بتلزم لما السطر اللي بعدها يقرا حاجة الـ [[set]] لسه هتعملها.`,
          ref: [{ t: "React: Manipulating the DOM with Refs", url: "https://react.dev/learn/manipulating-the-dom-with-refs" }, { t: "React: ref callback function", url: "https://react.dev/reference/react-dom/components/common#ref-callback" }, { t: "React: flushSync", url: "https://react.dev/reference/react-dom/flushSync" }, { t: "React: StrictMode", url: "https://react.dev/reference/react/StrictMode" }]
        },
        {
          cmd: "useEffect",
          title: "زامن الـ component مع حاجة برا React",
          learn: R`تفتح حاجة برّه React (اتصال، timer، listener، خريطة) لما الشاشة تظهر، وتقفلها لما تختفي، وتتأكد بالعدّ إن مفيش حاجة فضلت مفتوحة.`,
          out: R`شاشة صالة بتفتح خط واحد مع الفرع اللي معروض، وعدّاد الخطوط المفتوحة بيرجع صفر لما تقفلها.`,
          pre: [{ to: "react/useRef", why: R`timer محتاج يتقفل` }, { to: "react/pure components", why: R`الرسم حساب بس، و StrictMode` }, { to: "js/event loop", why: R`مين بيشتغل قبل مين` }],
          desc: R`أغلب الكود يا إما بيحسب الشاشة، يا إما بيرد على دوسة. فاضل نوع تالت: حاجة لازم تحصل عشان الشاشة **ظاهرة**، زي خط مفتوح مع السيرفر. مكانها [[useEffect]]: دالة بتشتغل بعد ما الصفحة تتعدّل، وبترجّع دالة تقفل اللي اتفتح.`,
          example: R`import { useEffect, useState } from 'react'

function Clock() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      console.log('دقّة')
      setNow(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return <h3>{now.toLocaleTimeString('ar-EG')}</h3>
}

export default function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اخفي' : 'اعرض'} الساعة</button>
      {open && <Clock />}
    </main>
  )
}`,
          try: R`شيل سطر الـ [[return]] من الـ effect، واخفي الساعة واعرضها مرتين. كام «دقّة» في الثانية؟ وليه الساعة نفسها شكلها سليم؟`,
          flag: "script",
          deep: {
            why: R`الـ component بيتنادى كتير، وفي أي وقت. لو فتحت اتصال وهو بيترسم، هتفتح واحد مع كل حرف بيتكتب. محتاج مكان مضمون إنه بعد الـ commit، ومعاه مكان للقفل.`,
            how: R`React بتخلّص الـ commit، وتنفّذ الـ effect. لو الـ dependencies اتغيرت في رسمة جاية: بتنفّذ الـ cleanup القديم الأول وبعده الـ effect الجديد. ولو الـ component خرج: الـ cleanup بس. قبل الـ paint ولا بعده؟ الاتنين بيحصلوا (قسم ٤).`,
            when: R`خط مع سيرفر، و listener على [[window]]، و timer مربوط بظهور شاشة، ومكتبة مش React. مش لحساب قيمة من state (درس «derived state»)، ومش لحاجة سببها دوسة.`,
            mistakes: R`effect بيفتح ومبيقفلش (قسم ٢). ومنع التشغيل التاني بـ ref بدل ما تكتب cleanup (قسم ٣). وكود معتمد إن الـ paint حصل (قسم ٤).`
          },
          teach: R`## المشكلة: خط جديد مع كل رسمة

شاشة صالة الانتظار لازم تفتح خط مع سيرفر الفرع. السيرفر هنا ملف مزيّف، بيعدّ الخطوط المفتوحة. دوس «كبّر الخط» ٣ مرات:

~~~react 170 App.jsx
import { useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)
  openLine(branch)

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  return <Hall branch="طنطا" />
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}
~~~

٤ خطوط مفتوحة، ومحدش قفل حاجة. الرسم حساب بس، وده مش حساب. ومفيش دوسة نحطه فيها: الشاشة متعلقة على الحيطة، ومحدش بيلمسها.

---

## ١. تلات أماكن للكود

اسأل: إيه السبب إن السطر ده يشتغل؟

| السبب | المكان | مثال |
|---|---|---|
| الشاشة بتتحسب | جسم الـ component | [[calls.length]] |
| المستخدم عمل حاجة | event handler | «احجز» يبعت الحجز |
| الشاشة ظاهرة، من غير ما حد يدوس | effect | خط الصالة |

لو قيمة بتتحسب من props أو state، فهي في الصف الأول، مش التالت. شفتها في درس «derived state».

---

## ٢. [[useEffect]]: افتح، واقفل

~~~react 220 strict App.jsx
import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  useEffect(() => {
    const close = openLine(branch)
    return () => close()
  }, [branch])

  return <h3>صالة {branch}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل الشاشة' : 'افتح الشاشة'}</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js helper
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}
~~~

التلات حتت:

1. **الدالة** بتفتح. React بتنفّذها بعد الـ commit.
2. **[[[branch]]]** بتقول: عيدها بس لو [[branch]] اتغير. فيها كل prop أو state الدالة بتقراه، والدرس اللي بعده كله عليها.
3. **الدالة اللي راجعة** هي الـ cleanup: بتقفل اللي نفس المرة دي فتحته.

دوس «الزقازيق» وبعدها «اقفل الشاشة»:

~~~text الـ Console
فتح 1 طنطا | مفتوح 1
قفل 1 طنطا | مفتوح 0
فتح 2 طنطا | مفتوح 1
قفل 2 طنطا | مفتوح 0
فتح 3 الزقازيق | مفتوح 1
قفل 3 الزقازيق | مفتوح 0
~~~

- **مع التغيير:** القديم بيتقفل الأول، وباسمه القديم. الـ cleanup اشتغل والشاشة لسه موجودة، وده الطبيعي.
- **مع الخروج:** الـ cleanup بس. مفتوح 0.

### ليه فتح مرتين في الأول؟

أول ٣ سطور من [[<StrictMode>]]: في التطوير بيشغّل كل effect، ويقفله، ويشغّله تاني. بيجرّب عنك واحد فتح الشاشة ومشي ورجع. لو الـ cleanup ناقص، «مفتوح 2» هتبان من أول ثانية. بعد [[npm run build]] بيشتغل مرة.

---

## ٣. متسكّتهاش بـ ref

الحل اللي بييجي في بال الناس: «هفتكر إني فتحت». جرّب تقفل الشاشة وتفتحها:

~~~react 170 strict App.jsx
import { useEffect, useRef, useState } from 'react'
import { openLine } from './hall'

function Hall() {
  const openedRef = useRef(false)
  useEffect(() => {
    if (openedRef.current) return
    openedRef.current = true
    openLine('طنطا')
  }, [])

  return <h3>صالة طنطا</h3>
}

export default function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل الشاشة' : 'افتح الشاشة'}</button>
      {open && <Hall />}
    </main>
  )
}
//// hall.js helper
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}
~~~

في الأول سطر واحد، وشكلها اتحلّت. اقفل: مفيش «قفل». افتح: «مفتوح 2». الـ ref خبّى الإنذار وساب المشكلة. السؤال مش «ازاي أشغّله مرة؟»، السؤال «ازاي أخليه يستحمل يتقفل ويتفتح؟».

---

## ٤. الـ effect قبل الـ paint ولا بعده؟

مضمون إنه بعد **تعديل الصفحة**: العنصر موجود، وتقدر تقراه. الـ paint، يعني المتصفح يلوّن البكسلات، حاجة تانية. قسناها في Chrome 159 على نسخة الـ build، ٦ مرات لكل صف غير الأخير:

| سبب الرسمة | effect قبل الـ paint | بعده |
|---|---|---|
| ضغطة أو حرف | ٦ | ٠ |
| الصفحة بتفتح | ٣ | ٣ |
| timer لوحده | ٠ | ٦ |
| ٤٠ timer ورا بعض | ٣٤ | ٦ |

فمع الضغطة ممكن يسبق، ومع غيرها ممكن ده أو ده. متكتبش كود محتاج واحد فيهم. ولو [[set]] جوه effect، المستخدم ممكن يشوف القديم لحظة: في الست ضغطات اللي قسناهم اترسم القديم الأول. لو الرمشة دي مضايقاك، علاجها في درس «useLayoutEffect».

---

## ٥. مكتبة مش React ليها أوامر

الخريطة دي object بتقوله «زوم كذا»، ومتعرفش props. الـ effect بيترجم الـ state لأمر:

~~~react 210 strict App.jsx
import { useEffect, useRef, useState } from 'react'
import { MiniMap } from './mini-map'

export default function App() {
  const [zoom, setZoom] = useState(1)
  const boxRef = useRef(null)
  const mapRef = useRef(null)

  useEffect(() => {
    if (mapRef.current === null) mapRef.current = new MiniMap(boxRef.current)
    mapRef.current.setZoom(zoom)
  }, [zoom])

  return (
    <main>
      <button onClick={() => setZoom(zoom + 1)}>قرّب</button> زوم {zoom}
      <div ref={boxRef} />
    </main>
  )
}
//// mini-map.js
export class MiniMap {
  constructor(box) {
    console.log('خريطة جديدة')
    this.box = box
    box.style.height = '80px'
    box.style.backgroundImage = 'linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)'
  }
  setZoom(zoom) {
    console.log('زوم', zoom)
    this.box.style.backgroundSize = zoom * 12 + 'px ' + zoom * 12 + 'px'
  }
}
~~~

مفيش cleanup هنا: «زوم 1» مرتين زي مرة، والخريطة ماسكة عنصرها بس. لو كانت بتفتح شبكة أو timer، كنا هنقفلها. والعنصر سايبينه فاضي عشان هي اللي بتملاه (درس «DOM refs»).

---

## ٦. الـ cleanup على حسب الشغل

| الـ effect بيعمل | الـ cleanup |
|---|---|
| [[addEventListener]] | [[removeEventListener]] بنفس الدالة |
| [[setInterval]] | [[clearInterval]] |
| [[dialog.showModal()]] | [[dialog.close()]] |
| يبدأ حركة: [[opacity = 1]] | يرجّعها: [[opacity = 0]] |
| أمر بيتكرر من غير ضرر | مش محتاج |
| يجيب بيانات | يتجاهل الرد القديم: درس «race condition» |
| يسجّل زيارة | سيبها: التكرار في التطوير بس |
| يحجز أو يدفع | مش effect أصلًا. مكانه الضغطة |

تايمر الاستراحة اللي سبناه في درس «useRef» بيتقفل بنفس الطريقة: [[useEffect(() => () => clearInterval(timerRef.current), [])]].

---

## الخلاصة

- سبب التشغيل إن الشاشة ظاهرة؟ effect.
- افتح في الدالة، واقفل في اللي بترجّعها، وعدّ المفتوح.
- التشغيل مرتين في التطوير اختبار. الحل cleanup، مش ref.

---

## للرجوع: من جوه، والحدود

### كل رسمة ليها effect بتاعها

الدالة بتتعمل من جديد مع كل رسمة، وشايفة قيم رسمتها. عشان كده الـ cleanup اللي اشتغل بعد ما بقينا في الزقازيق قفل خط **طنطا**: هو cleanup بتاع رسمة طنطا.

### [[useEffect(setup, deps)]]

- مبترجّعش حاجة. و [[setup]] بترجّع دالة أو مترجّعش حاجة.
- hook: في أول الـ component، مش جوه [[if]].
- من غير array خالص: بتشتغل بعد كل رسمة. و [[[]]]: مرة لكل ظهور.
- مبتشتغلش على السيرفر. في موقع بيترسم هناك الأول، الـ effect مستني المتصفح.
- [[showModal]] مرتين: الوثائق بتقول بترمي خطأ. في Chrome 159 التانية مبتعملش حاجة طول ما هو مفتوح بيها. الـ [[close]] في الـ cleanup لازم في الحالتين.

### مجرد بتقرا قيمة متخزنة برّه؟

حالة الشبكة أو store مش React: فيه hook بيشترك وبيقرا مع بعض، اسمه [[useSyncExternalStore]]، وله درس باسمه.`,
          lines: [
            R`هات الاتنين.`,
            R`ساعة الصالة.`,
            R`الوقت معروض، فهو state. [[() =>]]: يتعمل مرة.`,
            R`اللي جوه يشتغل بعد ما الساعة تظهر.`,
            R`افتح timer وافتكر رقمه.`,
            R`علامة تعدّ بيها.`,
            R`وقت جديد، رسمة جديدة.`,
            R`كل ثانية.`,
            R`الـ cleanup: اقفل نفس الـ timer.`,
            R`مرة لكل ظهور: مفيش prop ولا state بتتقري جوه.`,
            R`ساعة بالعربي.`,
            R`قفلة [[Clock]].`,
            R`الأب.`,
            R`ظاهرة ولا لأ.`,
            R`الشكل.`,
            R`العنصر الأب.`,
            R`بيقلب، واسمه بيتغير معاه.`,
            R`لما تختفي، الـ cleanup بيشتغل.`,
            R`قفلة [[main]].`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**في أنهي مكان؟** لكل سطر: وقت الرسم، ولا دالة حدث، ولا effect؟ (من قسم ١)

~~~text ٨ سطور في «دورك»
1  عدد المستنيين من القايمة
2  يبعت الحجز للسيرفر
3  عنوان التاب: «الدور على 23»، مهما كان السبب اللي غيّر الرقم
4  يفتح خط مع سيرفر الصالة أول ما الشاشة تتعلق
5  يمسح الخانة بعد «احجز»
6  يفلتر الأسامي بالكلمة المكتوبة
7  يسمع زرار Esc طول ما النافذة مفتوحة
8  يشغّل صوت النداء لما الموظف يدوس «نادي»
~~~`,
              done: R`٨ إجابات، ومع كل effect: إيه اللي هيقفله؟`,
              sol: R`| | المكان | ليه |
|---|---|---|
| ١ | وقت الرسم | [[list.length]] |
| ٢ | دالة حدث | سببه دوسة. في effect كان هيتبعت مرتين في StrictMode |
| ٣ | effect | العنوان برّه React، ولازم يمشي مع الرقم. مرتين زي مرة، فمفيش cleanup |
| ٤ | effect | مفيش دوسة. الـ cleanup يقفل الخط |
| ٥ | دالة حدث | نفس الضغطة |
| ٦ | وقت الرسم | حساب |
| ٧ | effect | الـ cleanup يشيل الـ listener |
| ٨ | دالة حدث | الدوسة هي السبب |

(٣ ليها حل أسهل في React 19: عنصر [[<title>]] في الـ JSX.)

**الغلطة الشائعة:** ٥ في effect بيراقب «هل الحجز اتبعت؟». لو السبب دوسة، حط الكود في الدوسة.` },
            { lvl: "سريع", t: R`**اكتب الـ Console قبل ما تشغّل:** من غير StrictMode. الصفحة فتحت، وبعدها: «طنطا»، «الزقازيق»، «كبّر الخط»، «اقفل الشاشة». (من قسم ٢)

~~~jsx App.jsx
import { useEffect, useState } from 'react'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  useEffect(() => {
    console.log('فتح', branch)
    return () => console.log('قفل', branch)
  }, [branch])

  return <button style={{ fontSize: size }} onClick={() => setSize(size + 2)}>كبّر الخط: {branch}</button>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(false)}>اقفل الشاشة</button>
      <p>{open && <Hall branch={branch} />}</p>
    </main>
  )
}
~~~`,
              done: R`السطور بالترتيب، وجنب كل واحد الضغطة اللي عملته. وضغطتين مبيعملوش حاجة.`,
              sol: R`~~~react 150 طنطا، الزقازيق، كبّر الخط، اقفل App.jsx
import { useEffect, useState } from 'react'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  useEffect(() => {
    console.log('فتح', branch)
    return () => console.log('قفل', branch)
  }, [branch])

  return <button style={{ fontSize: size }} onClick={() => setSize(size + 2)}>كبّر الخط: {branch}</button>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(false)}>اقفل الشاشة</button>
      <p>{open && <Hall branch={branch} />}</p>
    </main>
  )
}
~~~

~~~text الـ Console
فتح طنطا
قفل طنطا
فتح الزقازيق
قفل الزقازيق
~~~

- «طنطا» والفرع طنطا أصلًا: مفيش رسمة، فمفيش effect.
- «الزقازيق»: القديم بيتقفل **باسمه** الأول، وبعده الجديد يفتح.
- «كبّر الخط»: فيه رسمة، بس [[branch]] متغيرش، فالـ effect متلمسش.
- «اقفل»: الـ cleanup بس.

**الغلطة الشائعة:** تكتب «قفل الزقازيق» مع ضغطة الزقازيق. الـ cleanup بتاع الرسمة اللي فاتت، فشايف طنطا.` },
            { lvl: "تطبيق", t: R`**التايمر اللي بيعد وهو مش موجود:** ابدأ التايمر واخفيه: الـ [[setInterval]] لسه شغال، ومحدش يعرف يوقفه. اقفله لما التايمر يخرج من الصفحة. (من قسم ٦)`,
              done: R`ابدأ، واخفي: مفيش timer شغال. اعرض: بيبدأ من 0.0، و«ابدأ» و«وقّف» زي ما كانوا.`,
              work: { react: true, h: 200, file: "App.jsx", strict: true,
                start: R`import { useRef, useState } from 'react'

function Break() {
  const [tenths, setTenths] = useState(0)
  const timerRef = useRef(null)

  function handleStart() {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setTenths(t => t + 1), 100)
  }

  return (
    <section>
      <h3>{(tenths / 10).toFixed(1)}</h3>
      <button onClick={handleStart}>ابدأ</button>{' '}
      <button onClick={() => clearInterval(timerRef.current)}>وقّف</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اخفي' : 'اعرض'} التايمر</button>
      {open && <Break />}
    </main>
  )
}`,
                checks: [
                  { say: R`ابدأ واخفي: مفيش ولا timer شغال`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await click($$('main section button')[0]); await pass(500); if (!text('main h3').includes('0.5') || jobs.size !== 1) return false; await click('main button'); return !$('main h3') && jobs.size === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`٣ مرات ابدأ واخفي واعرض: بيرجع 0.0، والعدّ بسرعته`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { for (let i = 0; i < 3; i++) { await click($$('main section button')[0]); await pass(300); await click('main button'); if (jobs.size) return false; await click('main button') } if (text('main h3').trim() !== '0.0') return false; await click($$('main section button')[0]); await pass(1000); return text('main h3').trim() === '1.0' && jobs.size === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وهو ظاهر: العدّ مبيقفش لوحده، و«وقّف» بيوقّفه`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const B = $$('main section button'); await click(B[0]); await pass(2000); if (text('main h3').trim() !== '2.0') return false; await click(B[1]); await pass(500); return text('main h3').trim() === '2.0' && jobs.size === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`تايمرين: تخفي واحد، والتاني بيكمّل`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const b = await render('App'); await click($$('main section button')[0]); await click(b.querySelector('section button')); await pass(200); await click('main button'); if (jobs.size !== 1) return false; await pass(300); return b.querySelector('h3').textContent.trim() === '0.5' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "clearInterval جوه الـ effect نفسه: بيشتغل أول ما الشاشة تظهر، مش لما تختفي", code: R`import { useEffect, useRef, useState } from 'react'

function Break() {
  const [tenths, setTenths] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    clearInterval(timerRef.current)
  }, [])

  function handleStart() {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setTenths(t => t + 1), 100)
  }

  return (
    <section>
      <h3>{(tenths / 10).toFixed(1)}</h3>
      <button onClick={handleStart}>ابدأ</button>{' '}
      <button onClick={() => clearInterval(timerRef.current)}>وقّف</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اخفي' : 'اعرض'} التايمر</button>
      {open && <Break />}
    </main>
  )
}` },
                  { why: "من غير array: كل عُشر ثانية رسمة، والـ cleanup بيوقّف العدّ", code: R`import { useEffect, useRef, useState } from 'react'

function Break() {
  const [tenths, setTenths] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => clearInterval(timerRef.current)
  })

  function handleStart() {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setTenths(t => t + 1), 100)
  }

  return (
    <section>
      <h3>{(tenths / 10).toFixed(1)}</h3>
      <button onClick={handleStart}>ابدأ</button>{' '}
      <button onClick={() => clearInterval(timerRef.current)}>وقّف</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اخفي' : 'اعرض'} التايمر</button>
      {open && <Break />}
    </main>
  )
}` },
                  { why: "رقم واحد للملف كله، والإخفاء بيقفله: تايمرين بيوقفوا بعض", code: R`import { useEffect, useRef, useState } from 'react'

let timer = null

function Break() {
  const [tenths, setTenths] = useState(0)

  useEffect(() => {
    return () => clearInterval(timer)
  }, [])

  function handleStart() {
    clearInterval(timer)
    timer = setInterval(() => setTenths(t => t + 1), 100)
  }

  return (
    <section>
      <h3>{(tenths / 10).toFixed(1)}</h3>
      <button onClick={handleStart}>ابدأ</button>{' '}
      <button onClick={() => clearInterval(timer)}>وقّف</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اخفي' : 'اعرض'} التايمر</button>
      {open && <Break />}
    </main>
  )
}` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'

function Break() {
  const [tenths, setTenths] = useState(0)

  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setTenths(t => t + 1), 100)
    return () => clearInterval(id)
  }, [running])

  function handleStart() {
    setRunning(true)
  }

  return (
    <section>
      <h3>{(tenths / 10).toFixed(1)}</h3>
      <button onClick={handleStart}>ابدأ</button>{' '}
      <button onClick={() => setRunning(false)}>وقّف</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اخفي' : 'اعرض'} التايمر</button>
      {open && <Break />}
    </main>
  )
}`,
                  R`import { useEffect, useRef, useState } from 'react'

function Break() {
  const [tenths, setTenths] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => clearInterval(timerRef.current)
  }, [])

  function handleStart() {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setTenths(t => t + 1), 100)
  }

  return (
    <section>
      <h3>{(tenths / 10).toFixed(1)}</h3>
      <button onClick={handleStart}>ابدأ</button>{' '}
      <button onClick={() => clearInterval(timerRef.current)}>وقّف</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اخفي' : 'اعرض'} التايمر</button>
      {open && <Break key="b" />}
    </main>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useEffect, useRef, useState } from 'react'

function Break() {
  const [tenths, setTenths] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => clearInterval(timerRef.current)
  }, [])

  function handleStart() {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setTenths(t => t + 1), 100)
  }

  return (
    <section>
      <h3>{(tenths / 10).toFixed(1)}</h3>
      <button onClick={handleStart}>ابدأ</button>{' '}
      <button onClick={() => clearInterval(timerRef.current)}>وقّف</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اخفي' : 'اعرض'} التايمر</button>
      {open && <Break />}
    </main>
  )
}
~~~

- effect مبيفتحش حاجة، بيقفل بس: الفتح سببه دوسة «ابدأ»، والقفل سببه إن الشاشة خرجت.
- **الغلطة الأولى:** [[clearInterval]] من غير [[return () =>]]. بتتنفّذ وقت الظهور، قبل ما يبقى فيه timer.
- **الغلطة التانية:** تنسى [[[]]]. كل عُشر ثانية فيه رسمة، فالـ cleanup بيقفل الـ timer بعد أول عُشر.
- فيه شكل تاني سليم: state اسمها [[running]]، و effect بيفتح لما تبقى [[true]]. لو الزرار نفسه لازم يبان «شغال»، ده أحسن.` },
            { lvl: "تطبيق", t: R`**Esc يقفل التفاصيل:** لازم يشتغل والمؤشر في أي حتة في الصفحة، فالـ listener على [[window]]. (من قسم ٦)`,
              done: R`Esc بيقفل، وأي زرار تاني لأ. وبعد ما تفتح وتقفل ٥ مرات، مفيش أكتر من listener واحد.`,
              work: { react: true, h: 170, file: "App.jsx", strict: true,
                start: R`import { useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <button onClick={() => setOpen(true)}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}`,
                checks: [
                  { say: R`Esc بيقفل، وبعدها بتفتح تاني وتقفل بيه`, run: R`const on = () => !!$('main section'); await click('main button'); if (!on()) return false; await press('main button', 'Escape'); if (on()) return false; await click('main button'); if (!on()) return false; await press('main button', 'Escape'); return !on()` },
                  { say: R`زرار تاني مبيقفلش، و Esc بعده لسه شغال`, run: R`const on = () => !!$('main section'); await click('main button'); await press('main button', 'a'); await press('main button', 'ArrowDown'); if (!on()) return false; await press('main button', 'Escape'); return !on()` },
                  { say: R`٥ مرات فتح وقفل: listener واحد بالكتير على الصفحة`, run: R`const live = new Set(), W = window, D = document, P = EventTarget.prototype, was = [W.addEventListener, D.addEventListener, P.removeEventListener], note = (t, f, o) => { if (/^key/.test(t)) { live.add(f); if (o && o.signal) o.signal.addEventListener('abort', () => live.delete(f)) } }; W.addEventListener = function (t, f, o) { note(t, f, o); return was[0].call(W, t, f, o) }; D.addEventListener = function (t, f, o) { note(t, f, o); return was[1].call(D, t, f, o) }; P.removeEventListener = function (t, f, o) { if (/^key/.test(t)) live.delete(f); return was[2].call(this, t, f, o) }; try { for (let i = 0; i < 5; i++) { await click('main button'); if (live.size > 1) return false; await press('main button', 'Escape'); if ($('main section')) return false } return live.size <= 1 } finally { W.addEventListener = was[0]; D.addEventListener = was[1]; P.removeEventListener = was[2] }` },
                  { say: R`نسخة خرجت من الصفحة: مسابتش listener وراها`, run: R`const live = new Set(), W = window, D = document, P = EventTarget.prototype, was = [W.addEventListener, D.addEventListener, P.removeEventListener], note = (t, f, o) => { if (/^key/.test(t)) { live.add(f); if (o && o.signal) o.signal.addEventListener('abort', () => live.delete(f)) } }; W.addEventListener = function (t, f, o) { note(t, f, o); return was[0].call(W, t, f, o) }; D.addEventListener = function (t, f, o) { note(t, f, o); return was[1].call(D, t, f, o) }; P.removeEventListener = function (t, f, o) { if (/^key/.test(t)) live.delete(f); return was[2].call(this, t, f, o) }; try { await click('main button'); await press('main button', 'Escape'); await click('main button'); const mine = [...live]; await remount(); return !$('main section') && mine.every(f => !live.has(f)) && live.size <= 1 } finally { W.addEventListener = was[0]; D.addEventListener = was[1]; P.removeEventListener = was[2] }` }
                ],
                bad: [
                  { why: "من غير cleanup: كل فتحة بتسيب listener", code: R`import { useEffect, useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
  }, [open])

  return (
    <main>
      <button onClick={() => setOpen(true)}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}` },
                  { why: "بيشيل دالة تانية شبهها، فمبيشيلش حاجة", code: R`import { useEffect, useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', e => handleKey(e))
  }, [open])

  return (
    <main>
      <button onClick={() => setOpen(true)}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}` },
                  { why: "الـ listener جوه الضغطة: محدش بيشيله", code: R`import { useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  function handleOpen() {
    setOpen(true)
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') setOpen(false)
    })
  }

  return (
    <main>
      <button onClick={handleOpen}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}` },
                  { why: "once: أول زرار غير Esc بيستهلكه", code: R`import { useEffect, useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey, { once: true })
  }, [open])

  return (
    <main>
      <button onClick={() => setOpen(true)}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <main>
      <button onClick={() => setOpen(true)}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}`,
                  R`import { useEffect, useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keyup', handleKey)
    return () => document.removeEventListener('keyup', handleKey)
  }, [open])

  return (
    <main>
      <button onClick={() => setOpen(true)}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  return (
    <main>
      <button onClick={() => setOpen(true)}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}
~~~

- [[handleKey]] جوه الـ effect، عشان [[add]] و [[remove]] ياخدوا **نفس الدالة**. [[removeEventListener]] بدالة جديدة مبيشيلش حاجة، ومبيقولش.
- [[if (!open) return]]: وهي مقفولة، مفيش حاجة تتسمع.
- **الغلطة الشائعة:** من غير cleanup كل حاجة شكلها شغالة. الـ listener القديم كمان بيعمل [[setOpen(false)]]، ومحدش بيلاحظ. الفرق بيبان في العدّ: ٥ فتحات، ٥ listeners.
- ممكن تقفل بـ [[signal]] من [[AbortController]] بدل [[remove]]. الدرس الأخير في الوحدة بيستخدمه مع [[fetch]].` },
            { lvl: "تطبيق", t: R`**نافذة بتسيب اللي وراها شغال:** [[<dialog open>]] بيظهر، بس الصفحة وراه لسه بتتداس. النافذة الحقيقية بتتفتح بـ [[showModal()]]، وده أمر مش prop. وصّل [[open]] بيه. (من قسم ٥ و ٦)`,
              done: R`بتتفتح فوق الصفحة، و«رجوع» و Esc بيقفلوها، وتفتح تاني بعد أي واحد فيهم.`,
              work: { react: true, h: 230, file: "App.jsx", strict: true,
                start: R`import { useState } from 'react'

function Confirm({ open, onClose, children }) {
  return (
    <dialog open={open} onClose={onClose}>
      <p>{children}</p>
      <button onClick={onClose}>رجوع</button>
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>إلغاء الحجز</button>
      <Confirm open={open} onClose={() => setOpen(false)}>متأكد إنك عايز تلغي؟</Confirm>
    </main>
  )
}`,
                checks: [
                  { say: R`بتتفتح modal: فوق الصفحة واللي وراها مقفول`, run: R`const d = $('main dialog'); if (d.open) return false; await click('main > button, main button'); return d.open && d.matches(':modal') && d.textContent.includes('متأكد')` },
                  { say: R`«رجوع» بتقفل، وتفتح تاني، ٣ مرات`, run: R`const d = $('main dialog'); for (let i = 0; i < 3; i++) { await click('main button'); if (!d.matches(':modal')) return false; await click('main dialog button'); if (d.open) return false; await wait(30) } return errors().length === 0` },
                  { say: R`Esc (المتصفح بيقفلها بنفسه): بعدها الزرار لسه بيفتحها`, run: R`const d = $('main dialog'); await click('main button'); d.close(); await wait(60); if (d.open) return false; await click('main button'); return d.open && d.matches(':modal')` },
                  { say: R`وأول ما الصفحة تفتح هي مقفولة، ومن غير أخطاء`, run: R`return !$('main dialog').open && errors().length === 0` }
                ],
                bad: [
                  { why: "showModal وقت الرسم: الـ ref لسه null", code: R`import { useEffect, useRef, useState } from 'react'

function Confirm({ open, onClose, children }) {
  const dialogRef = useRef(null)

  if (open) dialogRef.current.showModal()

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      <p>{children}</p>
      <button onClick={onClose}>رجوع</button>
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>إلغاء الحجز</button>
      <Confirm open={open} onClose={() => setOpen(false)}>متأكد إنك عايز تلغي؟</Confirm>
    </main>
  )
}` },
                  { why: "بيفتح ومبيقفلش: «رجوع» مبتعملش حاجة", code: R`import { useEffect, useRef, useState } from 'react'

function Confirm({ open, onClose, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    dialog.showModal()
  }, [open])

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      <p>{children}</p>
      <button onClick={onClose}>رجوع</button>
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>إلغاء الحجز</button>
      <Confirm open={open} onClose={() => setOpen(false)}>متأكد إنك عايز تلغي؟</Confirm>
    </main>
  )
}` },
                  { why: "open لسه موجودة مع showModal: بترمي خطأ", code: R`import { useEffect, useRef, useState } from 'react'

function Confirm({ open, onClose, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [open])

  return (
    <dialog ref={dialogRef} open={open} onClose={onClose}>
      <p>{children}</p>
      <button onClick={onClose}>رجوع</button>
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>إلغاء الحجز</button>
      <Confirm open={open} onClose={() => setOpen(false)}>متأكد إنك عايز تلغي؟</Confirm>
    </main>
  )
}` },
                  { why: "show بدل showModal: اللي وراها لسه بيتداس", code: R`import { useEffect, useRef, useState } from 'react'

function Confirm({ open, onClose, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    dialog.show()
    return () => dialog.close()
  }, [open])

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      <p>{children}</p>
      <button onClick={onClose}>رجوع</button>
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>إلغاء الحجز</button>
      <Confirm open={open} onClose={() => setOpen(false)}>متأكد إنك عايز تلغي؟</Confirm>
    </main>
  )
}` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'

function Confirm({ open, onClose, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (open) dialogRef.current.showModal()
    else dialogRef.current.close()
  }, [open])

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      <p>{children}</p>
      <button onClick={onClose}>رجوع</button>
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>إلغاء الحجز</button>
      <Confirm open={open} onClose={() => setOpen(false)}>متأكد إنك عايز تلغي؟</Confirm>
    </main>
  )
}`,
                  R`import { useEffect, useRef, useState } from 'react'

function Confirm({ open, onClose, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [open])

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      <p>{children}</p>
      <button onClick={() => dialogRef.current.close()}>رجوع</button>
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>إلغاء الحجز</button>
      <Confirm open={open} onClose={() => setOpen(false)}>متأكد إنك عايز تلغي؟</Confirm>
    </main>
  )
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useEffect, useRef, useState } from 'react'

function Confirm({ open, onClose, children }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    dialog.showModal()
    return () => dialog.close()
  }, [open])

  return (
    <dialog ref={dialogRef} onClose={onClose}>
      <p>{children}</p>
      <button onClick={onClose}>رجوع</button>
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(true)}>إلغاء الحجز</button>
      <Confirm open={open} onClose={() => setOpen(false)}>متأكد إنك عايز تلغي؟</Confirm>
    </main>
  )
}
~~~

- الـ state هي اللي بتقرر، والـ effect بيترجم القرار لأمر: [[showModal]] للفتح، و [[close]] في الـ cleanup.
- [[onClose]] كانت موجودة لسبب: Esc بيقفل النافذة من المتصفح، و React مش عارفة. من غيرها [[open]] بتفضل [[true]]، والزرار ميفتحش تاني.
- **الغلطة الشائعة:** تسيب [[open={open}]] مع [[showModal]]. النافذة بتبقى مفتوحة خلاص بالطريقة العادية، والمتصفح بيرفض:

~~~text
InvalidStateError: Failed to execute 'showModal' on 'HTMLDialogElement': The dialog is already open as a non-modal dialog, and therefore cannot be opened as a modal dialog.
~~~` },
            { lvl: "تحدي", t: R`**حد «صلّحها» بـ ref:** فتح مرتين في التطوير ضايقه، فحط حارس. دلوقتي: الفرع بيتغير والخط لسه على القديم، وكل فتحة للشاشة بتسيب خط وراها. امسح الحارس وصلّح السبب. [[hall.js]] زي ما هو. (من قسم ٢ و ٣)`,
              done: R`خط واحد بالظبط وهي مفتوحة، وباسم الفرع اللي معروض. وصفر وهي مقفولة. و«كبّر الخط» مبيفتحش جديد.`,
              work: { react: true, h: 260, file: "App.jsx", strict: true,
                start: R`import { useEffect, useRef, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  const openedRef = useRef(false)
  useEffect(() => {
    if (openedRef.current) return
    openedRef.current = true
    openLine(branch)
  }, [branch])

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}`,
                checks: [
                  { say: R`أول ما تفتح: خط واحد لطنطا، حتى في StrictMode`, run: R`const { lines } = exports('hall'); return lines.length === 1 && lines[0].branch === 'طنطا'` },
                  { say: R`غيّرت الفرع مرتين: دايمًا خط واحد، وباسم الفرع المعروض`, run: R`const { lines } = exports('hall'), B = $$('main > button, main button'); await click(B[1]); if (lines.length !== 1 || lines[0].branch !== 'الزقازيق') return false; await click(B[0]); return lines.length === 1 && lines[0].branch === 'طنطا'` },
                  { say: R`٣ مرات قفل وفتح: صفر وهي مقفولة، وواحد وهي مفتوحة`, run: R`const { lines } = exports('hall'), b = $$('main button')[2]; for (let i = 0; i < 3; i++) { await click(b); if (lines.length !== 0) return false; await click(b); if (lines.length !== 1) return false } return true` },
                  { say: R`«كبّر الخط» مبيقفلش ولا بيفتح: نفس الخط`, run: R`const { lines } = exports('hall'), id = lines[0]?.id; await click('main section button'); await click('main section button'); return lines.length === 1 && lines[0].id === id && $('main h3').style.fontSize === '24px'` },
                  { say: R`شاشتين: كل واحدة بخطها، وقفل واحدة ميقفلش التانية`, run: R`const { lines } = exports('hall'), b = await render('App'); await click(b.querySelectorAll('button')[1]); if (lines.map(l => l.branch).sort().join() !== ['طنطا', 'الزقازيق'].sort().join()) return false; await click($$('main button')[2]); return lines.length === 1 && lines[0].branch === 'الزقازيق'` },
                  { say: R`الصفحة نفسها اتقفلت: مفيش خط متساب`, run: R`const { lines } = exports('hall'); await click($$('main button')[1]); await remount(); return lines.length === 0 && exports('hall').lines.length === 1` }
                ],
                bad: [
                  { why: "cleanup مع الحارس من غير ما يرجّعه: StrictMode قفلت ومحدش فتح تاني", code: R`import { useEffect, useRef, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  const openedRef = useRef(false)
  useEffect(() => {
    if (openedRef.current) return
    openedRef.current = true
    const close = openLine(branch)
    return () => close()
  }, [branch])

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}` },
                  { why: "شال الحارس بس: مفيش cleanup", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  useEffect(() => {
    openLine(branch)
  }, [branch])

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}` },
                  { why: "من غير array: كل رسمة بتقفل وتفتح", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  useEffect(() => {
    const close = openLine(branch)
    return () => close()
  })

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}` },
                  { why: "array فاضية: الفرع الجديد مبيوصلوش خط", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  useEffect(() => {
    const close = openLine(branch)
    return () => close()
  }, [])

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}` },
                  { why: "بيقفل القديم وقت الفتح، ومحدش بيقفل الأخير لما الشاشة تخرج", code: R`import { useEffect, useRef, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  const closeRef = useRef(null)
  useEffect(() => {
    closeRef.current?.()
    closeRef.current = openLine(branch)
  }, [branch])

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}` },
                  { why: "الحارس متغير برّه الـ component: خط واحد للصفحة كلها", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

let opened = false

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  useEffect(() => {
    if (opened) return
    opened = true
    const close = openLine(branch)
    return () => close()
  }, [branch])

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  useEffect(() => {
    return openLine(branch)
  }, [branch])

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}`,
                  R`import { useEffect, useRef, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  const openedRef = useRef(false)
  useEffect(() => {
    if (openedRef.current) return
    openedRef.current = true
    const close = openLine(branch)
    return () => {
      openedRef.current = false
      close()
    }
  }, [branch])

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}`]
              },
              sol: R`~~~react 260 الحل App.jsx
import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [size, setSize] = useState(16)

  useEffect(() => {
    const close = openLine(branch)
    return () => close()
  }, [branch])

  return (
    <section>
      <h3 style={{ fontSize: size }}>صالة {branch}</h3>
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
    </section>
  )
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [open, setOpen] = useState(true)
  return (
    <main>
      <button onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} الشاشة</button>
      {open && <Hall branch={branch} />}
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(branch) {
  const line = { id: next++, branch }
  lines.push(line)
  console.log('فتح', line.id, branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, line.branch, '| مفتوح', lines.length)
  }
}
~~~

- في التطوير الـ Console بيقول فتح، قفل، فتح. ده المطلوب: «مفتوح 1» في الآخر هو اللي يهم.
- الحارس كان بيعمل ضررين: كل فرع جديد بيترفض، وكل خروج بيسيب خط.
- **الغلطة الشائعة:** تضيف cleanup وتسيب الحارس. StrictMode بتقفل الخط الأول، والحارس بيمنع التاني: شاشة شغالة من غير ولا خط. وفي الـ build شكلها سليمة، فبتوصل للناس.
- **وغلطة أذكى:** تقفل القديم أول ما تفتح الجديد. الفروع بتتبدل صح، بس آخر خط محدش بيقفله لما الشاشة تخرج.` }
          ],
          sol: R`٣ في الثانية: الأصلية، واتنين من المرتين. كل إخفاء ساب timer شغال، وكل عرض فتح واحد جديد. الساعة شكلها سليم لأن [[setNow]] على component خرج مبتعملش حاجة، والظاهرة بتتحدّث عادي. عشان كده بنعدّ، مش بنبص.`,
          ref: [{ t: "React: Synchronizing with Effects", url: "https://react.dev/learn/synchronizing-with-effects" }, { t: "React: useEffect", url: "https://react.dev/reference/react/useEffect" }, { t: "React: StrictMode", url: "https://react.dev/reference/react/StrictMode" }]
        },
        {
          cmd: "dependency array",
          title: "إمتى الـ effect يشتغل تاني، وليه بيلف في loop",
          desc: R`كل قيمة من الـ component بتستخدمها جوه الـ effect (props، و state، ودوال ومتغيرات متعرّفة جوه الـ component) لازم تبقى في الـ dependencies. القاعدة دي الـ linter بيفرضها بـ [[react-hooks/exhaustive-deps]] (في eslint، وفي oxlint اللي قالب Vite بيجي بيه دلوقتي)، وسيبها شغالة.

المشكلة إن React بتقارن بالمرجع: object أو array أو دالة بتتعمل جديدة في كل render، فالـ effect بيشتغل مع كل render. ولو الـ effect بيعمل setState، عندك loop مبيخلصش.`,
          example: R`// غلط: options = {} بتتعمل object جديد كل render، فالـ effect بيلف للأبد
function useFetchBad(url: string, options = {}) {
  const [data, setData] = useState(null)
  const load = useCallback(async () => {
    setData(await (await fetch(url, options)).json())
  }, [url, options])
  useEffect(() => { load() }, [load])
  return data
}
// صح: الـ dependencies قيم بسيطة، والطلب جوه الـ effect نفسه
function useFetchJson(url: string, method = 'GET') {
  const [data, setData] = useState(null)
  useEffect(() => {
    fetch(url, { method }).then(r => r.json()).then(setData)
  }, [url, method])
  return data
}`,
          try: R`استخدم [[useFetchBad('/api/products')]] في component وافتح تاب Network: هتلاقي الطلبات مبتقفش. بدّلها بـ [[useFetchJson]] وشوف طلب واحد (أو اتنين في Strict Mode).`,
          flag: "script",
          deep: {
            why: "الـ effect بيقرا قيم من الـ render اللي اتعمل فيه. لو قيمة اتغيرت ومش في الـ dependencies، الـ effect هيفضل شايف القديمة (stale closure). ولو حطيت فيها حاجة بتتعمل جديدة كل مرة، هيشتغل كل مرة. الاتنين bugs، والحل تفهم المقارنة.",
            how: R`React بتحفظ الـ dependencies بتاعة آخر مرة، وبعد كل render تقارن كل واحدة بـ [[Object.is]]. الأرقام والنصوص والـ booleans بتتقارن بالقيمة. الـ objects والـ arrays والدوال بالمرجع: [[{} === {}]] بـ false.

اللي حصل في المثال الغلط: [[options = {}]] default parameter بيعمل object جديد في كل نداء للـ hook، يعني كل render. فـ [[useCallback]] شايف dependency اتغيرت ويرجّع دالة جديدة. فالـ effect شايف [[load]] اتغيرت ويشتغل. فـ fetch ثم setData ثم render ثم options جديدة... للأبد. وفي مشروع حقيقي كان فيه hook اسمه useFetch بالشكل ده بالظبط.

الحلول بالترتيب: اعمل الـ object أو الدالة جوه الـ effect نفسه. أو طلّع الثابت برا الـ component خالص. أو خلي الـ dependency قيمة بسيطة ([[options.method]] بدل [[options]]). أو ثبّت المرجع بـ [[useMemo]] و [[useCallback]] لو لازم.

ولو محتاج تقرا أحدث قيمة جوه الـ effect من غير ما تغييرها يعيد تشغيله (زي [[theme]] وانت فاتح اتصال بـ [[roomId]])، React 19.2 فيها [[useEffectEvent]]: دالة بتشوف أحدث props و state ومبتتحطش في الـ dependencies. استخدمها للجزء اللي زي «event» جوه الـ effect بس، مش عشان تسكّت الـ linter.

وفي الـ timers: [[setInterval(() => setCount(count + 1), 1000)]] مع [[[]]] هيفضل يحط 1، لأن count جوه الـ closure دايمًا 0. الحل الـ updater: [[setCount(c => c + 1)]]، ووقتها count مش dependency أصلًا.`,
            when: "مع كل effect و [[useMemo]] و [[useCallback]]. واعتبر تحذير الـ linter bug لحد ما تثبت العكس.",
            mistakes: R`[[eslint-disable-next-line react-hooks/exhaustive-deps]] عشان «الـ effect كان بيشتغل كتير»: بتخبّي المشكلة وبتعمل stale closure. وتحط [[props]] كلها أو object من context كـ dependency. ودالة متعرّفة في الـ component ومستخدمة في الـ effect ومش في الـ dependencies.`
          },
          teach: R`## الفكرة: نفس الـ hook مرتين، واحد بيبعت طلب وواحد بيبعت ١٤٧٢

المثال فيه custom hook (دالة بتبدأ بـ [[use]] وبتستخدم hooks تانية جواها) بيجيب JSON، مكتوب مرتين. الفرق الوحيد هو **إيه اللي في الـ dependencies**. شغّلنا الاتنين ٣ ثواني على [[/products.json]] (ملف في [[public]]) وعدّينا الطلبات، في Vite 8.3 + React 19.2 (وضع التطوير) في Chrome headless.

---

## ١. React بتقارن إزاي؟

بعد كل render، React بتقارن كل dependency بقيمتها في المرة اللي فاتت بـ [[Object.is]]:

| النوع | بيتقارن بـ | مثال |
|---|---|---|
| نص، رقم، boolean | القيمة | [['GET' === 'GET']] = true |
| object، array، دالة | المرجع (مكانه في الذاكرة) | [[{} === {}]] = false |

يعني أي [[{}]] أو [[[]]] أو [[() => {}]] بيتكتب **جوه** الـ component هو قيمة **جديدة** في كل render، حتى لو شكلها نفس الشكل.

---

## ٢. النسخة الغلط

~~~text useFetchBad.ts
function useFetchBad(url: string, options = {}) {
  const [data, setData] = useState(null)
  const load = useCallback(async () => {
    setData(await (await fetch(url, options)).json())
  }, [url, options])
  useEffect(() => { load() }, [load])
  return data
}
~~~

### سطر سطر

- [[options = {}]]: default parameter. لو اللي نادى الـ hook مبعتش [[options]]، تبقى [[{}]]. والمهم: الـ [[{}]] دي بتتعمل **جديدة** في كل نداء للـ hook، يعني كل render.
- [[useCallback(fn, deps)]]: «رجّعلي نفس الدالة طول ما الـ deps متغيرتش». شغلته يثبّت مرجع الدالة.
- [[await (await fetch(url, options)).json()]]: من جوه لبرة: [[fetch]] بيبعت الطلب، و [[await]] الأولى (الداخلية) بتستنى الرد، و [[.json()]] بتقرا الـ body كـ JSON، و [[await]] التانية بتستنى القراية. والنتيجة بتروح لـ [[setData]].
- [[useEffect(() => { load() }, [load])]]: شغّل [[load]] كل ما [[load]] تتغير.

### الدايرة

1. render: [[options]] = [[{}]] جديد.
2. [[useCallback]] شايف [[options]] اتغير، فبيرجّع [[load]] **جديدة**.
3. [[useEffect]] شايف [[load]] اتغيرت، فبيشتغل ويبعت طلب.
4. الرد بيوصل و [[setData]] بـ array جديدة (JSON بيتقرا كل مرة object جديد)، فـ render.
5. ارجع لـ ١.

~~~text الناتج (Chrome)
requests in 3s: 1472
~~~

١٤٧٢ طلب في ٣ ثواني، ومبيقفش. والشاشة شكلها طبيعي خالص (نفس البيانات)، فمش هتاخد بالك إلا لو فتحت تاب Network.

---

## ٣. النسخة الصح

~~~text useFetchJson.ts
function useFetchJson(url: string, method = 'GET') {
  const [data, setData] = useState(null)
  useEffect(() => {
    fetch(url, { method }).then(r => r.json()).then(setData)
  }, [url, method])
  return data
}
~~~

- [[method = 'GET']]: بدل object كامل، القيمة البسيطة اللي محتاجينها. النص [['GET']] بيتقارن بالقيمة، فمش بيتغير.
- [[fetch(url, { method })]]: الـ object اتعمل **جوه** الـ effect، فمش dependency أصلًا. و [[{ method }]] اختصار [[{ method: method }]].
- [[.then(r => r.json()).then(setData)]]: نفس الخطوات بـ [[then]] بدل [[await]]: لما الرد يوصل اقرا JSON، ولما يتقري ابعته لـ [[setData]]. و [[then(setData)]] بتبعت الدالة نفسها، وهي هتتنادى بالنتيجة.
- [[[url, method]]]: الاتنين نصوص.

~~~text الناتج (Chrome)
requests in 3s: 2
~~~

طلبين: واحد عادي وواحد من الـ mount التاني بتاع Strict Mode في التطوير.

---

## ٤. الـ linter بيقولك قبل ما يحصل

قالب Vite بيجي بـ [[oxlint]] ([[npm run lint]])، وفيه نفس قاعدة [[react-hooks/exhaustive-deps]] اللي في eslint. على effect بيستخدم [[url]] ومش حاطه في الـ array:

~~~text npx oxlint
warning react-hooks(exhaustive-deps): React Hook useEffect has a missing dependency: 'url' help: Either include it or remove the dependency array.
~~~

## ٥. الـ timer اللي واقف على ١

~~~text Timer.tsx
useEffect(() => { const t = setInterval(() => setCount(count + 1), 500); return () => clearInterval(t) }, [])
~~~

[[setInterval(fn, 500)]] بينادي [[fn]] كل نص ثانية، و [[clearInterval]] بيوقفه في الـ cleanup. بعد حوالي ٣ ثواني، قارنّاه بنسخة فيها [[setCount(c => c + 1)]]:

~~~text الناتج (Chrome)
count + 1:       1
c => c + 1:      6
~~~

الـ effect اشتغل مرة واحدة ([[[]]])، فالدالة اللي جواه شايفة [[count]] بتاع أول render للأبد، يعني [[0]]. فكل مرة بتقول «خليها 0 + 1». ده اسمه **stale closure**: دالة ماسكة قيم قديمة. و oxlint كان قال [[missing dependency: 'count']]. الحل مش إنك تضيف [[count]] (كده الـ interval هيتقفل ويتفتح كل نص ثانية)، الحل الـ updater: كده [[count]] مش مستخدمة جوه الـ effect أصلًا.

---

## الخلاصة

| المشكلة | الحل |
|---|---|
| object أو array أو دالة بتتعمل في الـ render وداخلة الـ deps | اعملها جوه الـ effect |
| ثابت ملوش علاقة بالـ props | طلّعه برا الـ component |
| محتاج حتة من object | حط القيمة البسيطة ([[options.method]]) |
| لازم مرجع ثابت | [[useMemo]] و [[useCallback]] بـ deps صح |
| setState من القيمة القديمة | [[setX(prev => ...)]] |

> تحذير [[exhaustive-deps]] اعتبره bug لحد ما تثبت العكس، ومتسكّتوش بـ [[eslint-disable]].`,
          lines: [
            R`النسخة الغلط: custom hook بياخد [[options]]، ولو محدش بعتها بيستخدم [[{}]]. المشكلة إن [[{}]] دي object جديد في كل نداء، يعني في كل render.`,
            R`البيانات اللي هتوصل، بتبدأ [[null]]. كل [[setData]] بعد كده بيعمل render للـ component اللي بيستخدم الـ hook.`,
            R`[[useCallback]] المفروض يرجّع نفس الدالة بين الرسمات طالما الـ dependencies متغيرتش. بس هنا معتمد على [[options]] اللي بتتغير كل render، فالتثبيت مبيعملش حاجة.`,
            R`بيعمل الطلب، يحوّل الرد لـ JSON، ويحطه في الـ state. و [[setData]] بـ object جديد معناه render جديد.`,
            R`الـ dependencies: React بتقارن كل واحدة بقيمتها القديمة بـ [[Object.is]]. [[options]] object جديد كل مرة فمبيتساويش أبدًا، فـ [[load]] بتتعمل دالة جديدة كل render.`,
            R`الـ effect بيشتغل كل ما [[load]] تتغير، وهي بتتغير كل render: render ← effect ← fetch ← [[setData]] ← render... infinite loop بيضرب الـ API من غير ما يقف.`,
            R`الـ hook بيرجّع البيانات للـ component اللي ناداه.`,
            R`قفلة [[useFetchBad]].`,
            R`النسخة الصح: بدل object الـ options بتاخد [[method]] كنص. النصوص بتتقارن بالقيمة، فـ [['GET']] بيساوي [['GET']] في كل render.`,
            R`نفس الـ state للبيانات، بتبدأ [[null]].`,
            R`الطلب جوه الـ effect نفسه، فمفيش دالة برّه محتاجة [[useCallback]] ولا محتاجة تتحط في الـ dependencies.`,
            R`بيطلب ويحط النتيجة في الـ state. [[.then(setData)]] بتدّي [[setData]] نفسها كدالة تتنادى بالـ JSON. (لسه ناقصه إلغاء الطلب القديم والتعامل مع الأخطاء: ده درس race condition.)`,
            R`الـ dependencies نصين بيتقارنوا بالقيمة، فالـ effect بيشتغل أول مرة وتاني بس لما الـ url أو الـ method يتغيروا فعلًا.`,
            R`الـ hook بيرجّع البيانات للـ component اللي ناداه.`,
            R`قفلة [[useFetchJson]].`,
          ],
          sol: R`مع [[useFetchBad]] تاب Network بيتملي طلبات ورا بعض ومبيقفش. السلسلة: كل render بيعمل [[options = {}]] جديد، فـ [[load]] بتتعمل من جديد، فالـ effect بيشتغل ويبعت طلب، والرد بيعمل [[setData]] بـ object جديد، فـ render، وهكذا للأبد.

مع [[useFetchJson]] طلب واحد (اتنين في Strict Mode وقت التطوير)، لأن [[url]] و [[method]] strings بتتقارن بالقيمة. لو جربت useFetchBad ولقيت طلب واحد بس، غالبًا [[/api/products]] مش موجود فبيرجع HTML و [[res.json()]] بيرمي error قبل [[setData]]، فالـ loop مبيكملش. خلي الـ endpoint يرجّع JSON حقيقي (أو استخدم ملف JSON في [[public]]) عشان تشوفه.`
        },
        {
          cmd: "race condition",
          title: "هات بيانات في effect من غير ما الردود تتلخبط",
          desc: R`لو المستخدم غيّر الـ id بسرعة (1 وبعدين 2)، الطلبين بيطلعوا ومفيش ضمان إن رد 2 يرجع الأخير. لو رد 1 اتأخر، هيكتب فوق رد 2 والشاشة تعرض بيانات غلط.

الحل: الـ cleanup يلغي الطلب القديم بـ [[AbortController]]، أو يعلّمه بـ flag ([[ignore = true]]) فرده يتجاهل. وخلي معاك loading و error، مش data بس.`,
          example: R`type User = { id: number; name: string }
function UserCard({ id }: { id: number }) {
  const [result, setResult] = useState<{ id: number; user?: User; error?: string } | null>(null)
  useEffect(() => {
    const controller = new AbortController()
    fetch($__bt/api/users/$__{id}$__bt, { signal: controller.signal })
      .then(res => { if (!res.ok) throw new Error($__btHTTP $__{res.status}$__bt); return res.json() })
      .then((user: User) => setResult({ id, user }))
      .catch(err => { if (err.name !== 'AbortError') setResult({ id, error: err.message }) })
    return () => controller.abort()
  }, [id])
  if (result?.id !== id) return <p>Loading...</p>
  if (result.error) return <p role="alert">{result.error}</p>
  return <h2>{result.user?.name}</h2>
}`,
          try: R`افتح DevTools > Network واعمل throttling على Slow 3G، وغيّر الـ id بسرعة: هتلاقي الطلبات القديمة (canceled) والشاشة بتعرض آخر واحد بس. بعدين امسح سطر الـ cleanup وكرّر.`,
          flag: "script",
          deep: {
            why: "الشبكة مش بترجّع الردود بالترتيب. من غير ما تتعامل مع ده، هتلاقي bug نادر وصعب يتكرر: «ساعات بيفتح بروفايل واحد تاني». وده بيحصل أكتر على موبايل وشبكة بطيئة، يعني عند المستخدمين مش عندك.",
            how: R`اللي بيحصل: id=1 فالـ effect يطلب 1. المستخدم يغيّر لـ 2، فـ React تنادي cleanup الأول ([[controller.abort()]]) وبعدين الـ effect الجديد يطلب 2. الـ abort بيوقف طلب 1 في الشبكة فعلًا، و [[fetch]] بترفض بـ error اسمه [[AbortError]]، واحنا بنتجاهله. فمفيش رد قديم يقدر يكتب فوق الجديد.

بديل أبسط في react.dev: [[let ignore = false]] جوه الـ effect، والـ cleanup يخليها true، وقبل [[setState]] تتأكد إنها false. الفرق إن الطلب القديم بيكمل في الشبكة بس نتيجته بتترمي. الـ abort أحسن لأنه بيوفّر الشبكة.

والـ loading هنا محسوب مش state: النتيجة متخزنة ومعاها الـ id بتاعها. لو الـ id الحالي غير اللي في النتيجة، يبقى لسه بيحمّل. كده مش محتاج تعمل setState في أول الـ effect، ومش هتعرض بيانات المستخدم القديم وانت بتجيب الجديد.

و [[fetch]] مبترفضش على 404 ولا 500، بترفض بس لو الشبكة وقعت. عشان كده [[res.ok]] لازم تتفحص بإيدك.

وفي Strict Mode هتلاقي في Network طلب canceled عند أول ظهور: ده الـ mount التاني بتاع التطوير، والـ abort شغال صح.`,
            when: "مشروع صغير فيه طلب أو اتنين. لو أكتر من كده، الكود ده (و cache، ومنع التكرار، و retry، وتحديث لما ترجع للتاب) بيتكتب في كل مكان، ووقتها TanStack Query (بعد كام درس) أو loaders بتاعة React Router أو server components في Next.js.",
            mistakes: R`[[useEffect(async () => ...)]]. ومفيش [[res.ok]] فالـ error page بتتعامل كأنها بيانات. و setState للـ error لما الطلب يتلغي بـ abort. وفي مشروع حقيقي كان فيه CartContext عامل cache بإيده «٥ ثواني» بـ [[lastLoadTime]] و loading و error في state: ده نفس اللي React Query بيعمله أحسن بسطر.`
          },
          teach: R`## الفكرة: الطلب القديم ممكن يرجع بعد الجديد

[[UserCard]] بيجيب مستخدم برقمه من [[/api/users/<id>]] ويعرض اسمه. المشكلة اللي بيحلها: لو الـ [[id]] اتغير والطلب القديم لسه مرجعش، مين يكسب؟ عشان نجرّب بجد عملنا API صغير بـ Node فيه تأخير مقصود: [[/api/users/1]] (Ali) بيرد بعد 1.5 ثانية، و [[/api/users/2]] (Mona) بعد 0.2 ثانية، وأي رقم مش موجود بيرجّع 404. ووصّلناه بـ [[server.proxy]] في Vite (درس vite.config)، وضغطنا 1 وبعدها 2 بسرعة، في Vite 8.3 + React 19.2 في Chrome headless.

---

## ١. شكل النتيجة

~~~text UserCard.tsx
const [result, setResult] = useState<{ id: number; user?: User; error?: string } | null>(null)
~~~

state واحدة فيها: الـ [[id]] اللي النتيجة دي **بتاعته**، والمستخدم لو نجح، أو رسالة خطأ لو فشل. و [[| null]] معناها «أو null»، وهي القيمة في الأول.

ليه نخزّن الـ [[id]] مع النتيجة؟ عشان نعرف بعدين هل النتيجة اللي في إيدنا بتاعة الـ [[id]] الحالي ولا لأ.

---

## ٢. الـ effect

### [[new AbortController()]]

أداة بتلغي طلب. فيها حاجتين: [[controller.signal]] (إشارة بتتربط بالطلب)، و [[controller.abort()]] (اضغط زرار الإلغاء).

### [[fetch(..., { signal: controller.signal })]]

الطلب مربوط بالإشارة. لو حد نادى [[abort()]]، المتصفح بيقطع الطلب فعلًا، و [[fetch]] بترمي error اسمه [[AbortError]].

### السلسلة

~~~text UserCard.tsx
.then(res => { if (!res.ok) throw new Error($__btHTTP $__{res.status}$__bt); return res.json() })
.then((user: User) => setResult({ id, user }))
.catch(err => { if (err.name !== 'AbortError') setResult({ id, error: err.message }) })
~~~

1. [[res.ok]]: [[true]] لو الـ status بين 200 و 299. [[fetch]] **مبترميش** error على 404 ولا 500، بترمي بس لو الشبكة نفسها وقعت. فبنفحص بإيدنا، و [[throw]] بيرمي error بنفسنا ([[HTTP 404]] مثلًا) فيروح للـ [[catch]].
2. [[setResult({ id, user })]]: خزّن المستخدم **ومعاه الـ id اللي اتطلب عشانه**.
3. [[.catch(...)]]: أي error في السلسلة. لو هو الإلغاء بتاعنا، تجاهله. غير كده خزّنه.

### الـ cleanup

~~~text UserCard.tsx
return () => controller.abort()
}, [id])
~~~

لما [[id]] يتغير، React بتنادي الـ cleanup بتاع الـ effect **القديم** الأول، فالطلب القديم يتلغي، وبعدين الـ effect الجديد يبعت طلب جديد.

---

## ٣. العرض

~~~text UserCard.tsx
if (result?.id !== id) return <p>Loading...</p>
if (result.error) return <p role="alert">{result.error}</p>
return <h2>{result.user?.name}</h2>
~~~

- [[result?.id]]: [[?.]] (optional chaining) معناها «لو [[result]] مش null هات [[id]]، غير كده [[undefined]]». فالشرط صح لو مفيش نتيجة، **أو** النتيجة بتاعة id تاني. في الحالتين: لسه بيحمّل.
- الـ loading **محسوب** مش state، فمش محتاج تعمل [[setLoading(true)]] في أول الـ effect.

---

## ٤. اللي حصل

~~~text الناتج (Chrome)
start (id=3)                   id=3  <h2>Sara</h2>
0.4s after clicking 1 then 2   id=2  <h2>Mona</h2>
1.9s after                     id=2  <h2>Mona</h2>
id=9 (404)                     id=9  <p role="alert">HTTP 404</p>
~~~

~~~text الشبكة
request /api/users/1 failed: net::ERR_ABORTED
request /api/users/2 finished
~~~

طلب 1 اتلغى وهو في الطريق ([[ERR_ABORTED]]، وفي DevTools بيتكتب [[(canceled)]])، فرده عمره ما وصل. و 404 طلع رسالة بدل ما يتعامل كبيانات.

### من غير الـ cleanup (الشرط موجود)

~~~text الناتج
0.4s after clicking 1 then 2   id=2  <h2>Mona</h2>
1.9s after                     id=2  <p>Loading...</p>
~~~

الطلبين كمّلوا. رد 2 وصل الأول واتعرض، وبعدين رد 1 وصل وعمل [[setResult({ id: 1, ... })]] فوقه. الشرط شاف [[1 !== 2]] فعرض Loading... وهيفضل كده للأبد. الشرط منع البيانات الغلط، بس مش كفاية.

### من غير الاتنين

~~~text الناتج
0.4s after clicking 1 then 2   id=2  <h2>Mona</h2>
1.9s after                     id=2  <h2>Ali</h2>
~~~

ده الـ race condition بعينه: الـ id = 2 والشاشة بتقول Ali، لأن الرد اللي وصل **آخر** هو اللي كسب، مش الطلب اللي اتبعت آخر.

---

## الخلاصة

| الحماية | بتمنع إيه |
|---|---|
| [[AbortController]] في الـ cleanup | الرد القديم يوصل أصلًا (وبتوفّر الشبكة) |
| [[id]] متخزّن مع النتيجة | عرض نتيجة id تاني، و loading من غير state |
| [[res.ok]] | التعامل مع صفحة 404 أو 500 كأنها بيانات |
| [[err.name !== 'AbortError']] | الإلغاء بتاعك يتعرض كـ error |

> الكود ده بيتكتب في كل component بيجيب بيانات. لما يكتروا، TanStack Query بيعمل ده كله ومعاه cache.`,
          lines: [
            R`شكل المستخدم اللي الـ API بيرجّعه: رقم واسم.`,
            R`component بيعرض مستخدم برقمه. [[id]] بيتغير من الأب (مثلًا المستخدم بيقلّب بسرعة)، وده اللي بيعمل السباق: رد طلب قديم ممكن يوصل بعد رد الجديد.`,
            R`النتيجة في state واحدة ومعاها الـ [[id]] اللي جت عشانه، أو [[null]] قبل أي رد. حفظ الـ id مع البيانات هو اللي بيخلينا نعرف النتيجة دي تخص الـ id الحالي ولا قديمة.`,
            R`الـ effect اللي بيجيب البيانات بعد الرسم، وبيتعاد مع كل [[id]] جديد.`,
            R`بيعمل controller نقدر نلغي بيه الطلب ده بالذات. كل تشغيل للـ effect بيعمل واحد جديد خاص بطلبه.`,
            R`بيطلب المستخدم، و [[signal]] بيربط الطلب بالـ controller: لما نعمل [[abort()]] المتصفح يقطع الطلب و [[fetch]] يرفض بـ [[AbortError]].`,
            R`[[fetch]] مبترفضش على 404 أو 500؛ بترفض بس لو الشبكة نفسها فشلت. فبنفحص [[res.ok]] بنفسنا ونرمي error برقم الحالة، وإلا هنحاول نقرا صفحة الخطأ كأنها بيانات.`,
            R`بيخزّن المستخدم ومعاه الـ [[id]] بتاع الـ effect ده (الـ closure فاكر الـ id اللي الطلب اتعمل عشانه).`,
            R`أي خطأ يتخزّن كرسالة مع الـ id، ما عدا [[AbortError]]: ده إحنا اللي لغينا الطلب عمدًا، فمش خطأ يتعرض للمستخدم.`,
            R`الـ cleanup: React بتناديه قبل الـ effect الجاي (لما الـ id يتغير) وقبل ما الـ component يتشال. بيلغي الطلب القديم، فرده المتأخر عمره ما يكتب فوق رد الـ id الجديد.`,
            R`الـ dependencies: الـ effect يشتغل أول مرة وتاني مع كل [[id]] جديد. لو نسيت [[id]] هنا، الكارت هيفضل يعرض أول مستخدم.`,
            R`حالة التحميل محسوبة مش state: لو مفيش نتيجة لسه ([[null]]) أو النتيجة لـ id قديم، اعرض Loading. و [[?.]] بتمنع الـ error لما [[result]] تبقى [[null]].`,
            R`لو النتيجة خطأ، اعرض الرسالة. [[role="alert"]] بيخلي قارئ الشاشة يقراها أول ما تظهر.`,
            R`الحالة الناجحة: اسم المستخدم. [[?.]] هنا لأن [[user]] اختياري في النوع، فـ TypeScript عايزك تتعامل مع إنه ممكن يبقى [[undefined]].`,
            R`قفلة الـ component [[UserCard]].`,
          ],
          sol: R`بالـ cleanup هتلاقي الطلبات القديمة في Network مكتوب جنبها [[(canceled)]] بالأحمر، والشاشة بتعرض «Loading...» لحد ما رد آخر id يوصل، وبعدين اسمه هو بس.

من غير الـ cleanup كل الطلبات بتكمّل. الشرط [[result?.id !== id]] بيحميك من إنك تعرض user غلط، بس لو رد قديم وصل بعد الرد الجديد، الـ result بتبقى بتاعة id قديم فالشاشة تفضل «Loading...» للأبد. ومن غير الشرط والـ cleanup الاتنين، هتشوف اسم user تاني غير اللي في الـ URL، وده الـ race condition بعينه.

ملحوظة: Slow 3G بيأخّر كل الطلبات بنفس القدر، فغالبًا الردود بتوصل بالترتيب ومش هتشوف اللخبطة. عشان تجبرها خلي الـ API يستنى وقت عشوائي (مثلًا [[setTimeout]] بين 0 و 3 ثواني قبل الرد).`
        }
      ]
    }
]);
