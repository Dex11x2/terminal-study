// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "Transitions و Actions: الإرسال على طريقة React 19",
      l: 1,
      n: "هتبعت وتعدّل وتمسح من غير ما الشاشة تهنّج، ومن غير useState لكل pending وخطأ، والشاشة بتسبق السيرفر.",
      items: [
        {
          cmd: "useTransition و useDeferredValue",
          title: "خانة البحث متهنّجش وهي بتفلتر list تقيلة",
          learn: R`تخلي الحرف يظهر أول ما يتكتب، والقايمة التقيلة تلحقه. وتعرف إمتى متحتاجش أي حاجة من دي.`,
          out: R`بحث في 20 ألف مريض مبيهنّجش، ومعاه أرقام مقاسة لكل حل، وتابات بترد من أول دوسة.`,
          pre: [{ to: "react/React.memo", why: R`القايمة لازم تتخطّى الرسمة لما الـ props متتغيرش` }, { to: "react/batching", why: R`كذا [[set]] في رسمة واحدة` }],
          desc: R`كل حرف في خانة البحث بيرسم الخانة والقايمة مع بعض، فالحرف مبيظهرش غير لما القايمة تخلص. هتقيس المشكلة، وتصغّر الشغل الأول. ولو لسه تقيل، [[useDeferredValue]] و [[useTransition]] بيقولوا لـ React: الجزء ده مش مستعجل.`,
          example: R`import { memo, useDeferredValue, useState } from 'react'
import { patients } from './patients'

const Results = memo(function Results({ query }) {
  const found = patients.filter(p => p.name.includes(query))
  return (
    <>
      <p>{found.length} مريض</p>
      <ul>{found.slice(0, 300).map(p => <Row key={p.id} patient={p} />)}</ul>
    </>
  )
})

function Row({ patient }) {
  const day = patient.visit.toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' })
  return <li>{patient.name}، آخر زيارة {day}</li>
}

export default function SlowSearch() {
  const [query, setQuery] = useState('')
  const laterQuery = useDeferredValue(query)
  const isOld = query !== laterQuery

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <div aria-busy={isOld} style={{ opacity: isOld ? 0.5 : 1 }}>
        <Results query={laterQuery} />
      </div>
    </main>
  )
}`,
          try: R`شيل [[memo]] من [[Results]] وسيب كل حاجة تانية زي ما هي. الحرف هيرجع يستنى القايمة؟ اكتب توقّعك، وبعدها عدّ: القايمة بتترسم كام مرة مع كل حرف؟`,
          flag: "script",
          deep: {
            why: R`الـ JavaScript والرسم على نفس الخيط. قايمة بتاخد نص ثانية يعني نص ثانية الصفحة مبتسمعش حد: لا حرف ولا دوسة. المستخدم بيفتكرها وقعت، وبيكتب تاني.`,
            how: R`الرسمة العاجلة بتجري لآخرها من غير وقفة. الرسمة المتأخرة بتقف كل كام مللي ثانية بعد أي component، وتشوف: فيه حاجة مستنية؟ لو المستخدم كتب، بترمي اللي رسمته وتبدأ بالقيمة الجديدة. عشان كده الشغل لازم يبقى متوزع على components: loop واحدة طويلة جوه component مبتتقاطعش. وتركيب العناصر في الصفحة في الآخر بيحصل مرة واحدة، من غير وقفة.`,
            when: R`بعد ما تقيس، وبعد ما تصغّر الشغل. القيمة جاية لك من برّه (prop أو hook)؟ [[useDeferredValue]]. الـ [[set]] في إيدك، أو محتاج [[isPending]]؟ [[useTransition]]. والقايمة نفسها طويلة بجد؟ ارسم اللي باين بس: درس «TanStack Virtual».`,
            mistakes: R`تنسى [[memo]] (قسم ٢). تحط [[set]] بتاع الخانة جوه [[startTransition]] (قسم ٤). تفتكرها بتقلل الطلبات (قسم ٣). تبعت object معمول وقت الرسم (للرجوع).`
          },
          teach: R`## المشكلة: الحرف مستني القايمة

20 ألف مريض، وبنعرض أول 300 نتيجة. اكتب «سمير» بسرعة وبص على الخانة نفسها:

~~~react 280 scroll SlowSearch.jsx
import { useState } from 'react'
import { patients } from './patients'

function Results({ query }) {
  const found = patients.filter(p => p.name.includes(query))
  return (
    <>
      <p>{found.length} مريض</p>
      <ul>{found.slice(0, 300).map(p => <Row key={p.id} patient={p} />)}</ul>
    </>
  )
}

function Row({ patient }) {
  const day = patient.visit.toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' })
  return <li>{patient.name}، آخر زيارة {day}</li>
}

export default function SlowSearch() {
  const [query, setQuery] = useState('')

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <Results query={query} />
    </main>
  )
}
//// patients.js
const first = ['سلمى', 'كريم', 'منى', 'يوسف', 'هدى', 'طارق', 'نهى', 'سامح', 'ليلى', 'عمر', 'دينا', 'خالد', 'سارة', 'مروان', 'هالة', 'شريف', 'ندى', 'باسم', 'رانيا', 'حسام']
const father = ['حسن', 'علي', 'محمود', 'سعيد', 'فؤاد', 'جمال', 'رضا', 'سمير', 'عادل', 'نبيل', 'صلاح', 'أشرف', 'وليد', 'هاني', 'ماهر', 'شوقي', 'فتحي', 'زكي', 'لطفي', 'منير']

export const patients = Array.from({ length: 20000 }, (_, i) => ({
  id: i + 1,
  name: first[i % 20] + ' ' + father[Math.floor(i / 20) % 20] + ' ' + (Math.floor(i / 400) + 1),
  visit: new Date(2026, 0, 1 + (i % 300)),
}))
~~~

الحروف بتتأخر، وممكن تنزل كلها مرة واحدة. جهازك سريع وملاحظتش؟ موبايل المستخدم مش سريع. وده اللي قسناه، وتعيده بإيدك في آخر تمرين.

**INP** هو أطول وقت بين ضغطة والشاشة وهي بترد عليها. لحد 200ms كويس، وفوق 500 وحش. نسخة الـ build، والمعالج مبطّأ ٤ مرات زي موبايل متوسط:

| | الحرف بيظهر بعد (INP) | القايمة بتوصل بعد آخر حرف |
|---|---|---|
| زي ما هي | 2460ms | 1730ms |
| منسّق تاريخ واحد لكل الصفوف | 520 | 80 |
| أول 30 صف بس | 180 | 85 |
| الاتنين دول مع بعض | **80** | 20 |
| [[useDeferredValue]] (قسم ٢) | 145 | 930 |
| debounce ‏300ms (قسم ٣) | 95 | 730 |

---

## ١. الأول: شغل أقل

الجدول بيقول إن أكبر فرق جه من غير أي hook. قبل ما تأجّل الشغل، شوف هو لازم أصلًا؟

- **حاجة غالية بتتعمل كل مرة:** [[toLocaleDateString]] بالاختيارات بتجهّز منسّق جديد لكل صف. واحد برّه الـ component يكفي: [[new Intl.DateTimeFormat(…)]]، وجوه الصف [[format(patient.visit)]].
- **صفوف محدش هيشوفها:** أول 30 ومعاهم «اكتب أكتر عشان تضيّق».

الاتنين مع بعض: 80ms، ومش محتاج باقي الدرس. ونفس الصفحة البطيئة على اللابتوب من غير إبطاء: 104ms. لو كل المستخدمين على أجهزة زيه، متعملش حاجة.

### الخانة مالهاش دعوة بالتقيل؟ افصلها

لو الجزء التقيل مش محتاج اللي بيتكتب، نزّل الـ state للـ component بتاع الخانة. اكتب، وبص على الـ Console:

~~~react 170 App.jsx
import { useState } from 'react'

function NoteField() {
  const [note, setNote] = useState('')
  return <input aria-label="ملحوظة" placeholder="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
}

function Report() {
  console.log('التقرير اترسم')
  return <p>تقرير الشهر: 412 كشف</p>
}

export default function App() {
  return <main><NoteField /><Report /></main>
}
~~~

سطر واحد مهما كتبت. لو [[note]] في [[App]]، التقرير بيترسم مع كل حرف.

---

## ٢. [[useDeferredValue]]: الحرف الأول، والقايمة تلحقه

هنا القايمة محتاجة اللي بيتكتب، ولسه تقيلة. اديها نسخة متأخرة منه:

~~~react 280 scroll App.jsx
import { memo, useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

const Results = memo(function Results({ query }) {
  console.log('القايمة بدأت: ' + query)
  return <ul>{Array.from({ length: 200 }, (_, i) => <SlowRow key={i} text={query + ' ' + i} />)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const laterQuery = useDeferredValue(query)
  console.log('الخانة: ' + query + ' | القايمة: ' + laterQuery)

  return (
    <main>
      <input aria-label="بحث" value={query} onChange={e => setQuery(e.target.value)} />
      <Results query={laterQuery} />
    </main>
  )
}
//// SlowRow.jsx helper
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}
~~~

([[SlowRow]] صف متصنّع بياخد 1ms، بدل شغلك التقيل. الـ lint بيرفض [[performance.now()]] وقت الرسم، ومعاه حق.)

### بيحصل إيه من جوه

كتبنا «سمي» بسرعة:

~~~text الـ Console
الخانة: س | القايمة:
الخانة: س | القايمة: س
القايمة بدأت: س
الخانة: سم | القايمة:
الخانة: سم | القايمة: سم
القايمة بدأت: سم
الخانة: سمي | القايمة:
الخانة: سمي | القايمة: سمي
القايمة بدأت: سمي
~~~

مع كل حرف رسمتين. الأولى مستعجلة: الخانة بالجديد، والقايمة بالقديم. والتانية في الخلفية بالقيمتين الجداد. حرف جه في النص؟ React بترمي رسمة الخلفية وتبدأ من الأول. عشان كده السطر التالت من تحت لسه بيقول القايمة فاضية: «س» و «سم» بدأوا ومظهروش.

### ليه [[memo]] شرط؟

الرسمة المستعجلة بتبعت للقايمة نفس القيمة القديمة. [[memo]] هي اللي بتقول «مفيش جديد، عدّيها». من غيرها القايمة بتترسم في المستعجلة كمان، ورجعنا للأول.

### القايمة قديمة؟ قول

[[query !== laterQuery]] يعني اللي ظاهر لسه بتاع الحرف اللي فات. في مثال الدرس بنبهّتها، و [[aria-busy]] بتقول نفس الكلام لقارئ الشاشة.

---

## ٣. ولا debounce؟

debounce يعني «استنى لما يبطّل كتابة 300ms». و throttle: «مرة كل 300ms بالكتير».

| | [[useDeferredValue]] | debounce |
|---|---|---|
| بيستنى قد إيه؟ | مفيش رقم. الجهاز السريع ميلاحظش | 300ms على الكل، حتى السريع |
| القايمة وهي بتترسم | حرف جديد بيقاطعها | بتوقّف الصفحة. بس أخّر اللحظة |
| طلبات السيرفر | طلب لكل حرف برضه | طلب واحد |

الرسم تقيل؟ [[useDeferredValue]]. الطلبات كتير؟ debounce. وينفع الاتنين سوا.

---

## ٤. [[useTransition]]: لما الـ [[set]] في إيدك

دوس «كل الزيارات»، وعلى طول «الأطباء»:

~~~react 260 scroll App.jsx
import { useState, useTransition } from 'react'
import SlowRow from './SlowRow'

export default function App() {
  const [tab, setTab] = useState('today')
  const [isPending, startTransition] = useTransition()

  function pick(next) {
    startTransition(() => setTab(next))
  }

  return (
    <main>
      <button onClick={() => pick('today')}>النهارده</button>{' '}
      <button onClick={() => pick('visits')}>كل الزيارات</button>{' '}
      <button onClick={() => pick('doctors')}>الأطباء</button>{' '}
      {isPending && <span role="status">بيفتح…</span>}
      <div style={{ opacity: isPending ? 0.5 : 1 }}>
        {tab === 'today' && <p>5 حجوزات</p>}
        {tab === 'visits' && <ul>{Array.from({ length: 800 }, (_, i) => <SlowRow key={i} text={'زيارة ' + (i + 1)} />)}</ul>}
        {tab === 'doctors' && <p>د. هالة، د. سامح</p>}
      </div>
    </main>
  )
}
//// SlowRow.jsx helper
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}
~~~

«الأطباء» فتحت فورًا، والزيارات اتسابت في نصها. التاب القديم بيفضل ظاهر لحد ما الجديد يجهز، و [[isPending]] بتقول إن فيه حاجة جاية. شيل [[startTransition]] وكرر: الدوسة التانية بتستنى الزيارات كلها.

### خانة الكتابة متدخلش

[[startTransition(() => setText(e.target.value))]] على خانة بتعرض [[text]]: الحرف بيختفي بعد ما يتكتب، ويرجع مع الرسمة المتأخرة. الخانة لازم تتحدث فورًا. يا [[useDeferredValue]]، يا اتنين state: واحدة للخانة، وواحدة للقايمة:

~~~jsx
setText(value)                          // الخانة: دلوقتي
startTransition(() => setQuery(value))  // القايمة: لما تقدر
~~~

---

## ٥. والشغل على السيرفر؟

الدالة اللي جوه [[startTransition]] اسمها **action**، وممكن تبقى [[async]]. زوّد الأفراد ٣ مرات بسرعة، فوق وتحت:

~~~react 250 App.jsx
import { useState, useTransition } from 'react'
import { askPrice } from './api'

function Plain() {
  const [price, setPrice] = useState(100)
  const [isBusy, setIsBusy] = useState(false)
  const [people, setPeople] = useState(1)

  async function add() {
    setPeople(people + 1)
    setIsBusy(true)
    setPrice(await askPrice(people + 1))
    setIsBusy(false)
  }

  return <p><button onClick={add}>عادي: {people}</button> {isBusy ? 'بيحسب…' : price + ' جنيه'}</p>
}

function WithAction() {
  const [price, setPrice] = useState(100)
  const [isPending, startTransition] = useTransition()
  const [people, setPeople] = useState(1)

  function add() {
    setPeople(people + 1)
    startTransition(async () => {
      const next = await askPrice(people + 1)
      startTransition(() => setPrice(next))
    })
  }

  return <p><button onClick={add}>action: {people}</button> {isPending ? 'بيحسب…' : price + ' جنيه'}</p>
}

export default function App() {
  return <main><Plain /><WithAction /></main>
}
//// api.js
export function askPrice(people) {
  return new Promise(done => setTimeout(() => done(people * 100), 800))
}
~~~

فوق: «بيحسب…» اختفت مع أول رد، والسعر نط 200 ثم 300 ثم 400. تحت: [[isPending]] فضلت لحد آخر رد، والسعر ظهر مرة واحدة: 400. ليه فيه [[startTransition]] تانية بعد [[await]]؟ ولو الردود رجعت بالمقلوب؟ ده درس «async transitions».

---

## الخلاصة

- قيس، وصغّر الشغل، وبعدها أجّل.
- [[useDeferredValue]] مع [[memo]]: القيمة متأخرة. [[useTransition]]: الـ [[set]] متأخر، ومعاه [[isPending]].
- ولا واحدة فيهم بتسرّع الشغل، ولا بتقلل الطلبات. بيخلوا الصفحة ترد وهو شغال.

---

## للرجوع: التفاصيل

### [[useDeferredValue(value, initialValue?)]]

- أول رسمة بترجّع القيمة نفسها. ومع [[initialValue]]: بترجّعها هي الأول، وبعدها رسمة في الخلفية بالقيمة.
- التغيير بيتقاس بـ [[Object.is]].
- مفيش وقت انتظار ثابت: رسمة الخلفية بتبدأ أول ما المستعجلة تخلص.
- لو التغيير نفسه جاي من transition، بترجّع الجديد على طول: كله متأخر أصلًا.
- [[useEffect]] بتاع رسمة الخلفية مبيشتغلش غير لما تظهر. في تجربة «سمي»: ٣ رسمات بدأت، و effect واحد اشتغل.

### object بيتعمل وقت الرسم

~~~react 120 دوس وعدّ السطور App.jsx
import { memo, useDeferredValue, useState } from 'react'

const Box = memo(function Box({ filter }) {
  console.log('رسمة زيادة لـ ' + (filter.word ?? filter))
  return null
})

function WithObject() {
  return <Box filter={useDeferredValue({ word: 'object' })} />
}

function WithText() {
  return <Box filter={useDeferredValue('نص')} />
}

export default function App() {
  const [n, setN] = useState(0)
  return <main><button onClick={() => setN(n + 1)}>رسمة {n}</button><WithObject /><WithText /></main>
}
~~~

الـ object جديد في كل رسمة، فـ [[Object.is]] بتقول «اتغير»، ورسمة خلفية بتشتغل على الفاضي. ابعت نص أو رقم، أو object معمول برّه الرسم.

### [[useTransition()]]

بترجّع اتنين: [[isPending]]، و [[startTransition]]. hook، فمكانها أول الـ component. و [[startTransition]] ثابتة، فمش لازم تتكتب في array الـ effect.

### [[startTransition(action)]]

- بتشغّل الدالة فورًا، من غير parameters، ومبترجّعش حاجة. ولو كذا action شغالين، [[isPending]] بتستنى آخرهم.
- اللي بيبقى متأخر هو الـ [[set]] اللي جواها وهي شغالة. اللي جوه [[setTimeout]] أو بعد [[await]] لأ.
- محتاج تأجّل prop مش معاك الـ [[set]] بتاعها؟ [[useDeferredValue]].
- دالة جاية prop وبتتنادى جواها: سمّيها [[action]]، أو اسم آخره [[Action]].

### والنتايج نفسها بتتحمّل؟

مع Suspense (درس «lazy و Suspense»): رسمة الخلفية لقت البيانات لسه مجتش؟ React بترميها، وتسيب النتايج القديمة، وتعيدها لما الرد يوصل. جرّبناها: من غير [[useDeferredValue]] النتايج اختفت و«بيحمّل» ظهرت مع كل حرف. والطلبات في الحالتين واحد لكل حرف.`,
          lines: [
            R`الأدوات التلاتة.`,
            R`20 ألف اسم. الملف في القسم الأول.`,
            R`[[memo]]: نفس [[query]]؟ متترسمش.`,
            R`التصفية نفسها.`,
            R`قوس الـ return.`,
            R`عنصرين جنب بعض من غير [[<div>]].`,
            R`العدد كله، حتى اللي مش معروض.`,
            R`أول 300، وكل واحد component لوحده فـ React تقدر تقف بينهم.`,
            R`قفلة العنصرين.`,
            R`قفلة الـ return.`,
            R`قفلة [[Results]] و [[memo]].`,
            R`مريض واحد.`,
            R`الجزء الغالي: منسّق تاريخ جديد لكل صف.`,
            R`السطر اللي بيظهر.`,
            R`قفلة [[Row]].`,
            R`الشاشة.`,
            R`اللي مكتوب في الخانة، وبيتغير فورًا.`,
            R`نفس القيمة، بس بتوصل متأخرة.`,
            R`مختلفين؟ يبقى القايمة لسه بتلحق.`,
            R`قوس الـ return.`,
            R`العنصر اللي حوالين الكل.`,
            R`الخانة بتاخد القيمة الفورية.`,
            R`القديم بيبهت، وقارئ الشاشة يعرف إنه بيتجدد.`,
            R`القايمة بتاخد المتأخرة.`,
            R`قفلة الصندوق.`,
            R`قفلة [[<main>]].`,
            R`قفلة الـ return.`,
            R`قفلة الشاشة.`
          ],
          practice: [
            { lvl: "سريع", t: R`**تأجيل، ولا شغل أقل، ولا ولا حاجة؟** قرر في كل واحدة، وقول ليه. (من أقسام ١ و ٣ و ٤)

1. خانة بحث على قايمة فيها 40 اسم.
2. خانة اسم المريض في فورم، وفوقها رسم بياني تقيل ملوش علاقة بيها.
3. رسم بياني بيتغير مع كل حرف، وبياخد 300ms على الموبايل، ومش عارف تسرّعه.
4. كل حرف بيبعت طلب للسيرفر، والنتايج 10 سطور.
5. دوسة على تاب بتفتح جدول تقيل، والـ [[set]] في نفس الـ component.
6. المكتبة بتاعة التابات بتبعتلك [[activeTab]] كـ prop، ومحتواه تقيل.`,
              done: R`٦ إجابات، واتنين منهم من غير أي hook.`,
              sol: R`| | القرار | ليه |
|---|---|---|
| 1 | ولا حاجة | 40 سطر بيترسموا في لحظة |
| 2 | انقل الـ state للـ component بتاع الخانة | الرسم البياني مش محتاجها، فمتأجلوش: متخليهوش يترسم |
| 3 | [[useDeferredValue]] مع [[memo]] | محتاج القيمة، وتقيل بجد |
| 4 | debounce | المشكلة عدد الطلبات، مش الرسم |
| 5 | [[useTransition]] | الـ [[set]] في إيدك، و [[isPending]] تقول «بيفتح…» |
| 6 | [[useDeferredValue(activeTab)]] | مفيش [[set]] تلفّه |

**الغلطة الشائعة:** [[useDeferredValue]] في 4. القايمة هتتأخر، والطلبات زي ما هي: واحد لكل حرف.` },
            { lvl: "تطبيق", t: R`**الحرف ميستناش القايمة:** كل صف هنا بياخد 1ms، والخانة بتستناهم كلهم. خلّي الحرف يظهر فورًا، والقايمة تلحقه من غير رقم انتظار من عندك. وطول ما القايمة قديمة، [[#box]] عليها [[aria-busy="true"]]. (من قسم ٢)`,
              done: R`الحرف بيظهر قبل ما القايمة تتغير، والقايمة بتبدأ مرة واحدة لكل حرف، وبتوصل لآخر حرف.`,
              work: { react: true, h: 300, file: "App.jsx",
                start: R`import { useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => setQuery(e.target.value)} />
      <div id="box">
        <Results query={query} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}`,
                checks: [
                  { say: R`أول ما الحرف يظهر، القايمة لسه القديمة`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.textContent), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); put('سم'); await tick(); return field().value === 'سم' && rows().length === 60` },
                  { say: R`وبعدها بتلحقه لوحدها، من غير [[setTimeout]]`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.textContent), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); const real = window.setTimeout; window.setTimeout = () => 0; try { put('سم'); return await until(() => all('سمير')) } finally { window.setTimeout = real }` },
                  { say: R`القايمة بتترسم مرة واحدة لكل حرف`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.textContent), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); const before = renders('Results'); put('كر'); if (!await until(() => all('كريم'))) return false; return renders('Results') - before === 1` },
                  { say: R`[[#box]] مشغولة وهي قديمة، وبتهدى لما تلحق`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.textContent), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); if ($('#box')?.getAttribute('aria-busy') === 'true') return false; put('سل'); await tick(); if ($('#box')?.getAttribute('aria-busy') !== 'true') return false; return await until(() => all('سلمى') && $('#box').getAttribute('aria-busy') !== 'true')` },
                  { say: R`٣ حروف بسرعة: القايمة بتاعة آخر واحد`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.textContent), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); for (const v of ['س', 'سل', 'سلم']) { put(v); await tick(); if (field().value !== v) return false } return await until(() => all('سلمى'))` }
                ],
                bad: [
                  { why: "من غير memo: القايمة بتترسم مرتين", code: R`import { useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const laterQuery = useDeferredValue(query)

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => setQuery(e.target.value)} />
      <div id="box" aria-busy={query !== laterQuery}>
        <Results query={laterQuery} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "القايمة واخدة القيمة الفورية", code: R`import { memo, useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const laterQuery = useDeferredValue(query)

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => setQuery(e.target.value)} />
      <div id="box" aria-busy={query !== laterQuery}>
        <Results query={query} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "الخانة هي اللي واخدة المتأخرة", code: R`import { memo, useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const laterQuery = useDeferredValue(query)

  return (
    <main>
      <input aria-label="اسم المريض" value={laterQuery} onChange={e => setQuery(e.target.value)} />
      <div id="box" aria-busy={query !== laterQuery}>
        <Results query={laterQuery} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "debounce بـ setTimeout", code: R`import { memo, useEffect, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const [laterQuery, setLater] = useState('')
  useEffect(() => {
    const timer = setTimeout(() => setLater(query), 100)
    return () => clearTimeout(timer)
  }, [query])

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => setQuery(e.target.value)} />
      <div id="box" aria-busy={query !== laterQuery}>
        <Results query={laterQuery} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "مفيش aria-busy", code: R`import { memo, useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const laterQuery = useDeferredValue(query)

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => setQuery(e.target.value)} />
      <div id="box">
        <Results query={laterQuery} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "aria-busy مكتوبة true بالإيد", code: R`import { memo, useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const laterQuery = useDeferredValue(query)

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => setQuery(e.target.value)} />
      <div id="box" aria-busy="true">
        <Results query={laterQuery} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` }
                ],
                also: [R`import { memo, useState, useTransition } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const [laterQuery, setLater] = useState('')
  const [isPending, startTransition] = useTransition()

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => { const v = e.target.value; setQuery(v); startTransition(() => setLater(v)) }} />
      <div id="box" aria-busy={isPending}>
        <Results query={laterQuery} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}`,
                  R`import { memo, useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

function List({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
}
const Results = memo(List)

export default function App() {
  const [query, setQuery] = useState('')
  const laterQuery = useDeferredValue(query)

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => setQuery(e.target.value)} />
      <div id="box" aria-busy={query !== laterQuery}>
        <Results query={laterQuery} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}`]
              },
              sol: R`~~~react 300 scroll الحل App.jsx
import { memo, useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const laterQuery = useDeferredValue(query)

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => setQuery(e.target.value)} />
      <div id="box" aria-busy={query !== laterQuery}>
        <Results query={laterQuery} />
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}
~~~

- [[useDeferredValue(query)]] بترجّع القديم في الرسمة المستعجلة. القايمة وصلها نفس الـ prop، و [[memo]] عدّتها. فالحرف مستناش حاجة.
- وفي الخلفية: القيمة الجديدة، والقايمة بتترسم مرة. كتبت تاني؟ بتترمي وتبدأ من الأول.
- [[query !== laterQuery]] محسوبة. مش محتاج [[useState]] لـ«مشغول».
- **الغلطة الشائعة:** تأجّل وتنسى [[memo]]. الكود شكله صح، والخانة لسه تقيلة، والقايمة بقت بتترسم مرتين.` },
            { lvl: "تطبيق", t: R`**غيّر رأيك في النص:** «كل الزيارات» بتاخد وقت، واللي داس عليها غلط بيستنى. خلّي الدوسة على «الأطباء» ترد فورًا والزيارات متظهرش، وطول ما فيه تاب بيفتح السطر [[role="status"]] يقول «بيفتح…». (من قسم ٤)`,
              done: R`«كل الزيارات» وبعدها على طول «الأطباء»: الزيارات مظهرتش ولا لحظة. والزيارات لوحدها بتفتح.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useState } from 'react'
import SlowRow from './SlowRow'

export default function App() {
  const [tab, setTab] = useState('today')

  function pick(next) {
    setTab(next)
  }

  return (
    <main>
      <button id="today" onClick={() => pick('today')}>النهارده</button>{' '}
      <button id="visits" onClick={() => pick('visits')}>كل الزيارات</button>{' '}
      <button id="doctors" onClick={() => pick('doctors')}>الأطباء</button>
      <p role="status"></p>
      <div id="panel">
        {tab === 'today' && <p>5 حجوزات</p>}
        {tab === 'visits' && <ul>{Array.from({ length: 150 }, (_, i) => <SlowRow key={i} text={'زيارة ' + (i + 1)} />)}</ul>}
        {tab === 'doctors' && <p>د. هالة</p>}
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}`,
                checks: [
                  { say: R`بعد الدوسة على «كل الزيارات»: القديم لسه ظاهر، ومكتوب «بيفتح…»`, run: R`const tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }, panel = () => $('#panel').textContent, status = () => $('main [role=status]')?.textContent.trim() || '', hit = id => $('#' + id).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); if (status()) return false; hit('visits'); await tick(); return panel().includes('5 حجوزات') && status().includes('بيفتح')` },
                  { say: R`الزيارات بتفتح، والسطر بيفضى`, run: R`const tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }, panel = () => $('#panel').textContent, status = () => $('main [role=status]')?.textContent.trim() || '', hit = id => $('#' + id).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); hit('visits'); return await until(() => panel().includes('زيارة 150') && !status() && !panel().includes('حجوزات'), 2500)` },
                  { say: R`«الأطباء» بعدها على طول: الزيارات مظهرتش خالص`, run: R`const tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }, panel = () => $('#panel').textContent, status = () => $('main [role=status]')?.textContent.trim() || '', hit = id => $('#' + id).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); let seen = false; const o = new MutationObserver(() => { if (panel().includes('زيارة')) seen = true }); o.observe($('main'), { childList: true, subtree: true, characterData: true }); hit('visits'); await tick(); hit('doctors'); const ok = await until(() => panel().includes('هالة') && !status()); o.disconnect(); return ok && !seen` }
                ],
                bad: [
                  { why: "isPending مش معروضة", code: R`import { useState, useTransition } from 'react'
import SlowRow from './SlowRow'

export default function App() {
  const [tab, setTab] = useState('today')
  const [isPending, startTransition] = useTransition()

  function pick(next) {
    startTransition(() => setTab(next))
  }

  return (
    <main>
      <button id="today" onClick={() => pick('today')}>النهارده</button>{' '}
      <button id="visits" onClick={() => pick('visits')}>كل الزيارات</button>{' '}
      <button id="doctors" onClick={() => pick('doctors')}>الأطباء</button>
      <p role="status"></p>
      <div id="panel">
        {tab === 'today' && <p>5 حجوزات</p>}
        {tab === 'visits' && <ul>{Array.from({ length: 150 }, (_, i) => <SlowRow key={i} text={'زيارة ' + (i + 1)} />)}</ul>}
        {tab === 'doctors' && <p>د. هالة</p>}
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "state عادية بدل isPending: بتتلغي في نفس الرسمة", code: R`import { useState, useTransition } from 'react'
import SlowRow from './SlowRow'

export default function App() {
  const [tab, setTab] = useState('today')
  const [isPending, setIsPending] = useState(false)

  function pick(next) {
    setIsPending(true)
    setTab(next)
    setIsPending(false)
  }

  return (
    <main>
      <button id="today" onClick={() => pick('today')}>النهارده</button>{' '}
      <button id="visits" onClick={() => pick('visits')}>كل الزيارات</button>{' '}
      <button id="doctors" onClick={() => pick('doctors')}>الأطباء</button>
      <p role="status">{isPending ? 'بيفتح…' : ''}</p>
      <div id="panel">
        {tab === 'today' && <p>5 حجوزات</p>}
        {tab === 'visits' && <ul>{Array.from({ length: 150 }, (_, i) => <SlowRow key={i} text={'زيارة ' + (i + 1)} />)}</ul>}
        {tab === 'doctors' && <p>د. هالة</p>}
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "startTransition من غير ما الـ set يبقى جواها", code: R`import { useState, useTransition } from 'react'
import SlowRow from './SlowRow'

export default function App() {
  const [tab, setTab] = useState('today')
  const [isPending, startTransition] = useTransition()

  function pick(next) {
    startTransition(() => {})
    setTab(next)
  }

  return (
    <main>
      <button id="today" onClick={() => pick('today')}>النهارده</button>{' '}
      <button id="visits" onClick={() => pick('visits')}>كل الزيارات</button>{' '}
      <button id="doctors" onClick={() => pick('doctors')}>الأطباء</button>
      <p role="status">{isPending ? 'بيفتح…' : ''}</p>
      <div id="panel">
        {tab === 'today' && <p>5 حجوزات</p>}
        {tab === 'visits' && <ul>{Array.from({ length: 150 }, (_, i) => <SlowRow key={i} text={'زيارة ' + (i + 1)} />)}</ul>}
        {tab === 'doctors' && <p>د. هالة</p>}
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "setTimeout جوه startTransition: مبقاش transition", code: R`import { useState, useTransition } from 'react'
import SlowRow from './SlowRow'

export default function App() {
  const [tab, setTab] = useState('today')
  const [isPending, startTransition] = useTransition()

  function pick(next) {
    startTransition(() => { setTimeout(() => setTab(next)) })
  }

  return (
    <main>
      <button id="today" onClick={() => pick('today')}>النهارده</button>{' '}
      <button id="visits" onClick={() => pick('visits')}>كل الزيارات</button>{' '}
      <button id="doctors" onClick={() => pick('doctors')}>الأطباء</button>
      <p role="status">{isPending ? 'بيفتح…' : ''}</p>
      <div id="panel">
        {tab === 'today' && <p>5 حجوزات</p>}
        {tab === 'visits' && <ul>{Array.from({ length: 150 }, (_, i) => <SlowRow key={i} text={'زيارة ' + (i + 1)} />)}</ul>}
        {tab === 'doctors' && <p>د. هالة</p>}
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` }
                ],
                also: [R`import { useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

export default function App() {
  const [tab, setTab] = useState('today')
  const later = useDeferredValue(tab)
  const isPending = later !== tab

  function pick(next) {
    setTab(next)
  }

  return (
    <main>
      <button id="today" onClick={() => pick('today')}>النهارده</button>{' '}
      <button id="visits" onClick={() => pick('visits')}>كل الزيارات</button>{' '}
      <button id="doctors" onClick={() => pick('doctors')}>الأطباء</button>
      <p role="status">{isPending ? 'بيفتح…' : ''}</p>
      <div id="panel">
        {later === 'today' && <p>5 حجوزات</p>}
        {later === 'visits' && <ul>{Array.from({ length: 150 }, (_, i) => <SlowRow key={i} text={'زيارة ' + (i + 1)} />)}</ul>}
        {later === 'doctors' && <p>د. هالة</p>}
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}`]
              },
              sol: R`~~~react 260 scroll الحل App.jsx
import { useState, useTransition } from 'react'
import SlowRow from './SlowRow'

export default function App() {
  const [tab, setTab] = useState('today')
  const [isPending, startTransition] = useTransition()

  function pick(next) {
    startTransition(() => setTab(next))
  }

  return (
    <main>
      <button id="today" onClick={() => pick('today')}>النهارده</button>{' '}
      <button id="visits" onClick={() => pick('visits')}>كل الزيارات</button>{' '}
      <button id="doctors" onClick={() => pick('doctors')}>الأطباء</button>
      <p role="status">{isPending ? 'بيفتح…' : ''}</p>
      <div id="panel">
        {tab === 'today' && <p>5 حجوزات</p>}
        {tab === 'visits' && <ul>{Array.from({ length: 150 }, (_, i) => <SlowRow key={i} text={'زيارة ' + (i + 1)} />)}</ul>}
        {tab === 'doctors' && <p>د. هالة</p>}
      </div>
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}
~~~

- الـ [[set]] جوه [[startTransition]] بقى مش مستعجل: React بترسم الزيارات صف صف في الخلفية، والصفحة بتسمع. دوسة «الأطباء» رمت اللي اترسم.
- [[isPending]] بتبقى [[true]] في رسمة مستعجلة لوحدها، فالمستخدم عارف إن دوسته وصلت.
- **الغلطة الشائعة:** [[setIsPending(true)]] وبعدها [[setTab]] وبعدها [[setIsPending(false)]]. التلاتة اتجمعوا في رسمة واحدة، و«بيفتح…» عمرها ما ظهرت.` },
            { lvl: "تطبيق", t: R`**الحروف بتختفي:** حد قرا إن [[startTransition]] بتخلي البحث أخف، فلفّ بيها [[setQuery]] بتاعة الخانة. دلوقتي الحرف بيختفي بعد ما يتكتب. صلّحها، والقايمة تفضل مش مستعجلة، و«امسح» تفضّي الخانة. (من قسم ٤)`,
              done: R`كل حرف بيثبت لحظة ما يتكتب، والقايمة بتلحقه.`,
              work: { react: true, h: 300, file: "App.jsx",
                start: R`import { memo, useState, useTransition } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [query, setQuery] = useState('')
  const [, startTransition] = useTransition()

  function change(next) {
    startTransition(() => setQuery(next))
  }

  return (
    <main>
      <input aria-label="اسم المريض" value={query} onChange={e => change(e.target.value)} />{' '}
      <button onClick={() => change('')}>امسح</button>
      <Results query={query} />
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}`,
                checks: [
                  { say: R`الحرف ثابت في الخانة من أول لحظة`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.textContent), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); for (const v of ['س', 'سم', 'سمي']) { put(v); await tick(); if (field().value !== v) return false } return true` },
                  { say: R`والقايمة لسه القديمة ساعتها`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.textContent), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); put('كر'); await tick(); return rows().length === 60` },
                  { say: R`القايمة بتوصل لآخر حرف`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.textContent), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); put('س'); await tick(); put('سل'); return await until(() => all('سلمى'))` },
                  { say: R`«امسح» بتفضّي الخانة وترجّع القايمة كلها`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.textContent), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); put('كر'); if (!await until(() => all('كريم'))) return false; await click('main button'); return await until(() => field().value === '' && rows().length === 60)` }
                ],
                bad: [
                  { why: "شال startTransition: الحرف ثبت، والقايمة رجعت توقّف الصفحة", code: R`import { memo, useState, useTransition } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [text, setText] = useState('')
  const [query, setQuery] = useState('')
  const [, startTransition] = useTransition()

  function change(next) {
    setText(next)
    setQuery(next)
  }

  return (
    <main>
      <input aria-label="اسم المريض" value={text} onChange={e => change(e.target.value)} />{' '}
      <button onClick={() => change('')}>امسح</button>
      <Results query={query} />
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "خانة من غير value: الحروف ثبتت، و«امسح» مبتفضّيش", code: R`import { memo, useState, useTransition } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [text, setText] = useState('')
  const [query, setQuery] = useState('')
  const [, startTransition] = useTransition()

  function change(next) {
    setText(next)
    startTransition(() => setQuery(next))
  }

  return (
    <main>
      <input aria-label="اسم المريض" defaultValue="" onChange={e => change(e.target.value)} />{' '}
      <button onClick={() => change('')}>امسح</button>
      <Results query={query} />
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "الاتنين جوه startTransition", code: R`import { memo, useState, useTransition } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [text, setText] = useState('')
  const [query, setQuery] = useState('')
  const [, startTransition] = useTransition()

  function change(next) {
    startTransition(() => { setText(next); setQuery(next) })
  }

  return (
    <main>
      <input aria-label="اسم المريض" value={text} onChange={e => change(e.target.value)} />{' '}
      <button onClick={() => change('')}>امسح</button>
      <Results query={query} />
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` },
                  { why: "القايمة واخدة نص الخانة", code: R`import { memo, useState, useTransition } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [text, setText] = useState('')
  const [query, setQuery] = useState('')
  const [, startTransition] = useTransition()

  function change(next) {
    setText(next)
    startTransition(() => setQuery(next))
  }

  return (
    <main>
      <input aria-label="اسم المريض" value={text} onChange={e => change(e.target.value)} />{' '}
      <button onClick={() => change('')}>امسح</button>
      <Results query={text} />
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}` }
                ],
                also: [R`import { memo, useDeferredValue, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [text, setText] = useState('')
  const query = useDeferredValue(text)

  function change(next) {
    setText(next)
  }

  return (
    <main>
      <input aria-label="اسم المريض" value={text} onChange={e => change(e.target.value)} />{' '}
      <button onClick={() => change('')}>امسح</button>
      <Results query={query} />
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}`,
                  R`import { memo, startTransition, useState } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [text, setText] = useState('')
  const [query, setQuery] = useState('')

  function change(next) {
    setText(next)
    startTransition(() => setQuery(next))
  }

  return (
    <main>
      <input aria-label="اسم المريض" value={text} onChange={e => change(e.target.value)} />{' '}
      <button onClick={() => change('')}>امسح</button>
      <Results query={query} />
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}`]
              },
              sol: R`~~~react 300 scroll الحل App.jsx
import { memo, useState, useTransition } from 'react'
import SlowRow from './SlowRow'

const names = Array.from({ length: 60 }, (_, i) => ['سمير', 'كريم', 'سلمى'][i % 3] + ' ' + (i + 1))

const Results = memo(function Results({ query }) {
  const found = names.filter(name => name.includes(query))
  return <ul>{found.map(name => <SlowRow key={name} text={name} />)}</ul>
})

export default function App() {
  const [text, setText] = useState('')
  const [query, setQuery] = useState('')
  const [, startTransition] = useTransition()

  function change(next) {
    setText(next)
    startTransition(() => setQuery(next))
  }

  return (
    <main>
      <input aria-label="اسم المريض" value={text} onChange={e => change(e.target.value)} />{' '}
      <button onClick={() => change('')}>امسح</button>
      <Results query={query} />
    </main>
  )
}
//// SlowRow.jsx
export default function SlowRow({ text }) {
  const start = performance.now()
  while (performance.now() - start < 1) { /* شغل تقيل: 1ms لكل صف */ }
  return <li>{text}</li>
}
~~~

- **ليه الحرف كان بيختفي؟** المتصفح كتبه، وReact لقت [[value]] لسه القديمة فرجّعتها. والقيمة الجديدة جت مع الرسمة المتأخرة.
- state الخانة برّه [[startTransition]]، و state القايمة جواها.
- أقصر: [[useDeferredValue(text)]] مكان الـ state التانية كلها. نفس النتيجة.
- **الغلطة الشائعة:** تشيل [[startTransition]] وخلاص. الحرف ثبت على جهازك، والموبايل البطيء رجع يهنّج.` },
            { lvl: "تطبيق", t: R`**التقرير ملوش دعوة:** كل حرف في الملحوظة بيرسم تقرير بياخد 60ms. خلّي الكتابة مترسمش لا [[Report]] ولا [[App]]، من غير [[memo]] ولا تأجيل. (من قسم ١)`,
              done: R`الخانة والعدّاد «فاضل» شغالين، و [[App]] والتقرير اترسموا مرة واحدة مهما كتبت.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'

function Report() {
  const start = performance.now()
  while (performance.now() - start < 60) { /* تقرير تقيل */ }
  return <p id="report">تقرير الشهر: 412 كشف</p>
}

export default function App() {
  const [note, setNote] = useState('')

  return (
    <main>
      <p>
        <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
        <span id="left">فاضل {40 - note.length} حرف</span>
      </p>
      <Report />
    </main>
  )
}`,
                checks: [
                  { say: R`الكتابة شغالة، و«فاضل» بينقص`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; if (!$('#left').textContent.includes('40')) return false; put('كشف'); await wait(20); return field().value === 'كشف' && $('#left').textContent.includes('37')` },
                  { say: R`التقرير مترسمش مع الكتابة`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const before = renders('Report'); if (!before) return false; for (const v of ['ك', 'كش', 'كشف']) { put(v); await wait(20) } return field().value === 'كشف' && renders('Report') === before && $('#report').textContent.includes('412')` },
                  { say: R`ولا [[App]]`, run: R`const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const before = renders('App'); for (const v of ['ك', 'كش']) { put(v); await wait(20) } return field().value === 'كش' && $('#left').textContent.includes('38') && renders('App') === before` }
                ],
                bad: [
                  { why: "memo على التقرير: App لسه بترسم مع كل حرف", code: R`import { memo, useState } from 'react'

const Report = memo(function Report() {
  const start = performance.now()
  while (performance.now() - start < 60) { /* تقرير تقيل */ }
  return <p id="report">تقرير الشهر: 412 كشف</p>
})

export default function App() {
  const [note, setNote] = useState('')

  return (
    <main>
      <p>
        <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
        <span id="left">فاضل {40 - note.length} حرف</span>
      </p>
      <Report />
    </main>
  )
}` },
                  { why: "component جديد، والـ state لسه في App", code: R`import { useState } from 'react'

function NoteForm({ note, setNote }) {
  return (
    <p>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <span id="left">فاضل {40 - note.length} حرف</span>
    </p>
  )
}

function Report() {
  const start = performance.now()
  while (performance.now() - start < 60) { /* تقرير تقيل */ }
  return <p id="report">تقرير الشهر: 412 كشف</p>
}

export default function App() {
  const [note, setNote] = useState('')
  return (
    <main>
      <NoteForm note={note} setNote={setNote} />
      <Report />
    </main>
  )
}` },
                  { why: "خانة من غير state: العدّاد وقف", code: R`import { useState } from 'react'

function NoteForm() {
  const [note, setNote] = useState('')
  return (
    <p>
      <input aria-label="ملحوظة" defaultValue="" />{' '}
      <span id="left">فاضل {40 - note.length} حرف</span>
    </p>
  )
}

function Report() {
  const start = performance.now()
  while (performance.now() - start < 60) { /* تقرير تقيل */ }
  return <p id="report">تقرير الشهر: 412 كشف</p>
}

export default function App() {
  return (
    <main>
      <NoteForm />
      <Report />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

function Page({ children }) {
  const [note, setNote] = useState('')
  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <span id="left">فاضل {40 - note.length} حرف</span>
      {children}
    </main>
  )
}

function Report() {
  const start = performance.now()
  while (performance.now() - start < 60) { /* تقرير تقيل */ }
  return <p id="report">تقرير الشهر: 412 كشف</p>
}

export default function App() {
  return (
    <Page>
      <Report />
    </Page>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useState } from 'react'

function NoteForm() {
  const [note, setNote] = useState('')
  return (
    <p>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <span id="left">فاضل {40 - note.length} حرف</span>
    </p>
  )
}

function Report() {
  const start = performance.now()
  while (performance.now() - start < 60) { /* تقرير تقيل */ }
  return <p id="report">تقرير الشهر: 412 كشف</p>
}

export default function App() {
  return (
    <main>
      <NoteForm />
      <Report />
    </main>
  )
}
~~~

- الـ state في [[NoteForm]]، فالحرف بيرسمها هي بس. [[App]] مترسمتش، فمفيش حاجة وصلت للتقرير.
- لو الخانة ملفوفة حوالين الصفحة كلها، نفس الفكرة بـ [[children]]: [[<Page><Report /></Page>]]. اللي جه في [[children]] جاي من [[App]]، ومبيترسمش مع [[Page]].
- **الغلطة الشائعة:** [[memo]] من الأول. بتشتغل، لحد ما حد يبعت للتقرير object أو دالة جداد.` },
            { lvl: "تحدي", t: R`**الرقم بإيدك:** في [[react-lab]]، اعمل [[SlowSearch]] من القسم الأول ونسخة مثال الدرس، وقيس INP للاتنين على نسخة الـ build. (من المشكلة وقسم ٢)

1. [[src/patients.js]] من الصندوق، و [[src/SlowSearch.jsx]]، و [[App]] بتعرضها.
2. [[npm run build]] وبعدها [[npm run preview]].
3. DevTools، تاب Performance، ومن الترس: CPU ‏[[4x slowdown]].
4. اكتب «سمير»، واقرا INP من الشاشة نفسها. حدّث الصفحة، وكرر ٣ مرات.
5. نفس الكلام على نسخة [[useDeferredValue]].`,
              done: R`جدول فيه رقمين لكل نسخة، والفرق واضح في التلات مرات.`,
              sol: R`اللي قسناه إحنا (React 19.3.1، و Chrome 159، والمعالج مبطّأ ٤ مرات، والوسط من ٥ مرات). كتبنا من سكربت بيبعت ضغطة كل 200ms، فأرقامك هتختلف والترتيب لأ:

| | INP | أقل وأكتر مرة |
|---|---|---|
| من غير حاجة | 2460ms | 1720 و 3360 |
| [[useDeferredValue]] | 145ms | 64 و 216 |

- **ليه build؟** نسخة التطوير فيها شغل زيادة للتحذيرات. رقمها مش رقم المستخدم.
- **ليه ٥ مرات؟** بص على الفرق بين أقل وأكتر رقم. قياس واحد ممكن يضحك عليك.
- **اللي ميصلحش:** تقيس على جهازك من غير إبطاء وتقول «سريعة». طلعت معانا 104ms.
- لو نزّلت الصفوف لـ 30 مع منسّق واحد برّه: 80ms من غير hook. ده الحل اللي أبدأ بيه.` }
          ],
          sol: R`الحرف هيرجع يستنى. القايمة بتترسم مرتين مع كل حرف: مرة في الرسمة المستعجلة بالقيمة القديمة، ومرة في الخلفية بالجديدة. يعني من غير [[memo]] الـ hook زوّد الشغل ومنفعش.`,
          ref: [
            { t: "react.dev: useDeferredValue", url: "https://react.dev/reference/react/useDeferredValue" },
            { t: "react.dev: useTransition", url: "https://react.dev/reference/react/useTransition" },
            { t: "react.dev: Optimizing re-rendering on every keystroke", url: "https://react.dev/reference/react-dom/components/input#optimizing-re-rendering-on-every-keystroke" },
            { t: "web.dev: Interaction to Next Paint (INP)", url: "https://web.dev/articles/inp" }
          ]
        },
        {
          cmd: "async transitions",
          title: "startTransition مع await: action props، والأخطاء، والردود اللي بترجع بالمقلوب",
          learn: R`تكتب زرار بيبعت للسيرفر، ويفضل «لحظة…» لحد ما الشغل يخلص فعلًا، ولو فشل يقول. وتعرف ليه رد قديم ممكن يكتب فوق الجديد، وتمنعه.`,
          out: R`[[ActionButton]] بتستخدمه مع أي دالة، و ٤ تجارب بوقت مكتوب: إمتى بدأ، وإمتى رد، وإمتى الشاشة اتغيرت.`,
          pre: [{ to: "react/useTransition و useDeferredValue", why: R`[[isPending]] و [[startTransition]]` }, { to: "react/ErrorBoundary", why: R`هيمسك الـ action اللي وقعت` }, { to: "react/race condition", why: R`نفس لخبطة الردود، بس مع زرار` }],
          desc: R`الدالة اللي جوه [[startTransition]] ممكن تستنى السيرفر، و [[isPending]] تفضل [[true]] لحد ما تخلص. بس فيه ٣ حاجات بتتنسي: الـ [[set]] اللي بعد [[await]]، والخطأ بيروح فين، ورد قديم وصل بعد الجديد. هتشوف كل واحدة بوقتها، وتقفلها.`,
          example: R`import { startTransition, useState, useTransition } from 'react'
import { confirmBooking } from './api'

function ActionButton({ action, children }) {
  const [isPending, startButton] = useTransition()

  function handleClick() {
    if (isPending) return
    startButton(async () => {
      await action()
    })
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}

export default function Booking() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [error, setError] = useState('')

  async function confirmAction() {
    try {
      const next = await confirmBooking(12)
      startTransition(() => {
        setStatus(next)
        setError('')
      })
    } catch (reason) {
      startTransition(() => setError(reason.message))
    }
  }

  return (
    <main>
      <p>حجز سلمى: {status}</p>
      <ActionButton action={confirmAction}>أكّد الحجز</ActionButton>
      <p role="alert">{error}</p>
    </main>
  )
}`,
          try: R`حط [[setError('')]] في أول سطر من [[confirmAction]]، قبل [[try]]، وشغّلها على سيرفر بيفشل أول مرة. الرسالة القديمة هتختفي أول ما تدوس تاني؟ توقّع قبل ما تجرّب.`,
          flag: "script",
          deep: {
            why: R`من غير transition هتكتب [[isBusy]] و [[try/finally]] في كل زرار، وتنسى واحدة. وخطأ مرمي جوه [[onClick]] مش بيوصل لأي boundary، فالزرار بيفضل «بيأكد» للأبد. الـ action بتجمع الاتنين في مكان واحد.`,
            how: R`React بتقلب علامة عندها، وتنادي دالتك، وترجّع العلامة. أي [[set]] حصل والعلامة مقلوبة بيتسجّل transition. الدالة بتقف عند أول [[await]] وترجع promise: العلامة رجعت، و React ماسكة الـ promise لحد ما تخلص. فـ [[isPending]] ماشية مع الـ promise، والـ [[set]] ماشي مع العلامة. دول حاجتين مختلفتين، وكل غلطات الدرس من هنا.`,
            when: R`زرار لوحده بيبعت حاجة: تأكيد، وحذف، ونسخ رابط. لو فيه خانات، استخدم الفورم: «form actions». ولو عايز نتيجة الـ action في state، أو الضغطات لازم تتنفذ بالترتيب: «useActionState». وللقراءة من السيرفر مع اختيار بيتغير، «race condition» زي ما هو.`,
            mistakes: R`[[.then]] من غير [[return]] ولا [[await]] (المشكلة فوق). [[set]] بعد [[await]] من غير لفّة تانية (قسم ١). ترمي خطأ متوقع زي «الميعاد اتحجز» فالشاشة كلها تتشال (قسم ٣). تفتكر إن React بترتّب الردود (قسم ٤).`
          },
          teach: R`## المشكلة: الزرار قال «خلصت» قبل ما يبدأ

السيرفر بيرد بعد ثانية. دوس، وراقب الزرار:

~~~react 170 App.jsx
import { useState, useTransition } from 'react'
import { confirmBooking } from './api'

export default function App() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(() => {
      confirmBooking().then(setStatus)
    })
  }

  return (
    <main>
      <p>حجز سلمى: {status}</p>
      <button onClick={handleClick}>{isPending ? 'بيأكد…' : 'أكّد الحجز'}</button>
    </main>
  )
}
//// api.js
export function confirmBooking() {
  return new Promise(done => setTimeout(() => done('مؤكد'), 1000))
}
~~~

ثانية كاملة والزرار شكله ولا كأنك دوست. الدالة خلصت في لحظتها: بعتت الطلب ومشيت. و [[isPending]] بتستنى **اللي الدالة بترجّعه**، والدالة مرجّعتش حاجة.

---

## ١. خلّي الدالة تستنى: [[async]] و [[await]]

~~~jsx
startTransition(async () => {
  const next = await confirmBooking()
  startTransition(() => setStatus(next))
})
~~~

الدالة بقت بترجّع promise، و [[isPending]] فضلت [[true]] ثانية كاملة. بس فيه لفّة تانية حوالين [[setStatus]].

### بعد [[await]] الـ [[set]] محتاج لفّة جديدة

التأكيد بياخد 0.4 ثانية، والرسالة بعده 0.8. دوس كل زرار لوحده، واقرا الـ Console:

~~~react 260 App.jsx
import { useState, useTransition } from 'react'
import { confirmBooking, sendSms } from './api'
import { at, press } from './clock'

export default function App() {
  const [status, setStatus] = useState('مستني')
  const [isPending, startTransition] = useTransition()
  at(status + (isPending ? ' | بيأكد…' : ' | الزرار جاهز'))

  function bare() {
    press('من غير لفّة')
    startTransition(async () => {
      setStatus(await confirmBooking())
      await sendSms()
    })
  }

  function wrapped() {
    press('بلفّة')
    startTransition(async () => {
      const next = await confirmBooking()
      startTransition(() => setStatus(next))
      await sendSms()
    })
  }

  return (
    <main>
      <p>حجز سلمى: {status} {isPending && 'بيأكد…'}</p>
      <button onClick={bare}>من غير لفّة</button>{' '}
      <button onClick={wrapped}>بلفّة</button>{' '}
      <button onClick={() => setStatus('مستني')}>من الأول</button>
    </main>
  )
}
//// api.js
const reply = (value, ms) => new Promise(done => setTimeout(() => done(value), ms))
export const confirmBooking = () => reply('مؤكد', 400)
export const sendSms = () => reply('وصلت', 800)
//// clock.js helper
let start = performance.now()

export function press(name) {
  start = performance.now()
  console.log('دوسة: ' + name)
}

export function at(text) {
  console.log(((performance.now() - start) / 1000).toFixed(1) + 's  ' + text)
}
~~~

~~~text
دوسة: من غير لفّة
0.0s  مستني | بيأكد…
0.4s  مؤكد | بيأكد…
1.2s  مؤكد | الزرار جاهز

دوسة: بلفّة
0.0s  مستني | بيأكد…
0.4s  مستني | بيأكد…
1.2s  مؤكد | الزرار جاهز
~~~

من غير لفّة، «مؤكد» ظهرت عند 0.4 والزرار لسه بيقول «بيأكد…». باللفّة، الاتنين اتغيروا سوا في الآخر.

السبب: React بتعرف إن الـ [[set]] ده transition لو حصل **والدالة شغالة**. عند [[await]] الدالة بتقف وترجع، ولما تكمّل، React مش عارفة إن ده لسه نفس الشغل. ده حد في JavaScript نفسها، والوثائق بتقول هيتحل لما [[AsyncContext]] ينزل. لحد ساعتها: بعد كل [[await]] لفّة.

وفيه حالة أوضح: لو التاب الجديد بيحمّل بياناته بـ Suspense (درس «lazy و Suspense»). من غير لفّة [[isPending]] خلصت مع الرد، والشاشة القديمة اتشالت وظهر «بيحمّل». باللفّة، الزرار فضل مشغول والقديمة فضلت لحد ما البيانات جت.

### [[setTimeout]] نفس الحكاية

~~~jsx
startTransition(() => {
  setTimeout(() => setTab('visits'), 300)      // مش transition
})
setTimeout(() => {
  startTransition(() => setTab('visits'))      // transition
}, 300)
~~~

### الدالة بتشتغل دلوقتي، مش بعدين

~~~jsx
console.log(1)
startTransition(() => console.log(2))
console.log(3)
~~~

بيطبع 1 ثم 2 ثم 3. اللي بيتأخر هو الرسم، مش الدالة.

---

## ٢. زرار يعرف لوحده: [[action]] كـ prop

كل زرار في التطبيق محتاج نفس الكلام. خلّي الزرار يلف، والأب يقول «اعمل إيه» بس:

~~~react 200 App.jsx
import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [log, setLog] = useState('')

  async function confirmAction() {
    await wait(1000)
    startTransition(() => setLog('الحجز اتأكد'))
  }

  return (
    <main>
      <ActionButton action={confirmAction}>أكّد الحجز</ActionButton>{' '}
      <ActionButton action={() => setLog('')}>امسح</ActionButton>
      <p role="status">{log}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    startTransition(async () => {
      await action()
    })
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}
~~~

- **[[await action()]]:** بتمشي مع الاتنين: دالة [[async]]، ودالة عادية زي «امسح».
- **الاسم اتفاق:** prop اسمها [[action]] أو آخرها [[Action]] معناها «هنادي عليها جوه transition». فاللي بيكتبها ميلفّش أول سطر فيها.
- الأب مبيعرفش حاجة عن [[isPending]]، وكل زرار مشغول لوحده.

### [[disabled]] ولا [[aria-disabled]]؟

جرّبناهم بالكيبورد في Chrome. مع [[disabled]]، المؤشر اتشال من على الزرار أول ما بقى مشغول، ومرجعش بعد الرد: المستخدم اللي على Tab تاه. مع [[aria-disabled]] فضل مكانه. بس دي كلام لقارئ الشاشة ومبتمنعش حاجة، فالمنع عليك: [[if (isPending) return]].

---

## ٣. فشل: مين بيقول للمستخدم؟

زرارين، ونفس السيرفر بيرفض بعد نص ثانية. كل واحد جوه boundary:

~~~react 220 App.jsx
import { Component, useState, useTransition } from 'react'

const refuse = () => new Promise((_, fail) => setTimeout(() => fail(new Error('السيرفر وقع')), 500))

class Boundary extends Component {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? <p role="alert">الجزء ده وقع، والـ boundary مسكه</p> : this.props.children
  }
}

function Handler() {
  const [isBusy, setIsBusy] = useState(false)

  async function handleClick() {
    setIsBusy(true)
    await refuse()
    setIsBusy(false)
  }

  return <p><button onClick={handleClick}>{isBusy ? 'بيأكد…' : 'handler عادي'}</button></p>
}

function Action() {
  const [isPending, startTransition] = useTransition()
  return <p><button onClick={() => startTransition(async () => { await refuse() })}>{isPending ? 'بيأكد…' : 'startTransition'}</button></p>
}

export default function App() {
  return (
    <main>
      <Boundary><Handler /></Boundary>
      <Boundary><Action /></Boundary>
    </main>
  )
}
~~~

الأول: الخطأ في الـ Console، والزرار «بيأكد…» للأبد. التاني: وصل للـ boundary، والمستخدم شايف كلام.

بس ده آخر حماية، مش أول واحدة. الـ boundary بيشيل الجزء كله. اسأل: أنا متوقع الفشل ده؟

| الفشل | تعمل إيه |
|---|---|
| متوقع: «الميعاد اتحجز»، ومفيش نت | [[try/catch]] جوه الـ action، ورسالة [[role="alert"]] جنب الزرار |
| مش متوقع: باج، ورد شكله غريب | سيبه يترمي، والـ boundary يعرض البديل |

مثال الدرس بيعمل الأول كامل.

---

## ٤. الردود بالمقلوب

زوّد الأفراد مرتين بسرعة. السيرفر بطيء في «فردين»، وسريع في «٣»:

~~~react 190 App.jsx
import { useState, useTransition } from 'react'
import { askPrice } from './api'
import { at, press } from './clock'

export default function App() {
  const [people, setPeople] = useState(1)
  const [price, setPrice] = useState(100)
  const [isPending, startTransition] = useTransition()

  function add() {
    const next = people + 1
    if (next === 2) press('زوّد')
    setPeople(next)
    startTransition(async () => {
      const total = await askPrice(next)
      at('رد ' + next + ' أفراد: ' + total)
      startTransition(() => setPrice(total))
    })
  }

  return (
    <main>
      <button onClick={add}>زوّد فرد</button>
      <p>{people} أفراد: {isPending ? 'بيحسب…' : price + ' جنيه'}</p>
    </main>
  )
}
//// api.js
export function askPrice(people) {
  return new Promise(done => setTimeout(() => done(people * 100), people === 2 ? 1500 : 500))
}
//// clock.js helper
let start = performance.now()

export function press(name) {
  start = performance.now()
  console.log('دوسة: ' + name)
}

export function at(text) {
  console.log(((performance.now() - start) / 1000).toFixed(1) + 's  ' + text)
}
~~~

~~~text
دوسة: زوّد
0.7s  رد 3 أفراد: 300
1.5s  رد 2 أفراد: 200
~~~

٣ أفراد بـ 200 جنيه، ومفيش خطأ في أي حتة. كل action شغالة لوحدها، والـ [[set]] بيتسجّل ساعة ما الرد يوصل. React معندهاش طريقة تعرف مين اتبعت الأول.

- **مش محتاج دوستين؟** امنع التانية: [[if (isPending) return]].
- **آخر واحدة هي المهمة؟** ادّي كل طلب رقم، واكتب رد آخر رقم بس. زي [[ignore]] في «race condition»:

~~~jsx
const lastRef = useRef(0)

// جوه add
lastRef.current += 1
const turn = lastRef.current
startTransition(async () => {
  const total = await askPrice(next)
  if (turn === lastRef.current) startTransition(() => setPrice(total))
})
~~~

- **كل واحدة لازم تتنفذ، وبالترتيب؟** طابور جاهز: الدرس الجاي بعد الفورم، «useActionState».

والتجاهل بيخص الشاشة بس. السيرفر استلم الطلبين.

---

## الخلاصة

- [[isPending]] بتستنى الـ promise اللي دالتك بترجّعه. [[await]]، أو مفيش انتظار.
- بعد كل [[await]]: [[startTransition]] حوالين الـ [[set]].
- فشل متوقع: رسالة جنب الزرار. غير كده: ارمي، والـ boundary يمسك.
- الترتيب عليك.

---

## للرجوع: التفاصيل

### [[startTransition(action)]] المستوردة من [[react]]

نفس اللي بترجع من الـ hook، بس من غير [[isPending]]. بتنفع في مكانين: component مش محتاج يعرض انتظار (زي [[confirmAction]] في مثال الدرس)، وكود برّه React خالص.

### عايز transition من ملف مش component

[[useTransition()]] في ملف عادي بترمي:

~~~text
TypeError: Cannot read properties of null (reading 'useTransition')
~~~

وفوقها تحذير [[Invalid hook call]]. استورد [[startTransition]] من [[react]]:

~~~js router.js
import { startTransition } from 'react'

export function open(setPage, page) {
  startTransition(() => setPage(page))
}
~~~

جرّبناها على صفحة تقيلة: دوسة على زرار تاني قاطعتها، وردّت، وبعدها الصفحة بدأت من الأول. والحدود نفسها: محتاج الـ [[set]] في إيدك، ومتنفعش لخانة كتابة.

والخطأ جواها ملوش component يطلع منه، فمفيش boundary بيمسكه، لا في العادية ولا في الـ [[async]]. بيروح لـ [[reportError]]: الـ Console و [[window.onerror]].

### الـ [[set]] اللي قبل [[await]] بيظهر إمتى؟

في الآخر، مع الباقي. هو transition، والـ transition مبتظهرش غير لما الـ action تخلص. عايز حاجة تظهر فورًا وهي شغالة؟ [[isPending]]، أو «useOptimistic».

### مين بيستنى مين؟

React 19.3 كتبت في التغييرات إن الـ transitions بقت مستقلة: البطيئة مبتعطلش اللي ملهاش علاقة. شغّلنا نفس الصفحة على 19.2.9 و 19.3.1. دوسنا A البطيئة وبعدها B السريعة، وده الوقت من دوسة A لحد ما B ظهرت:

| A بتعمل إيه | في 19.2.9 | في 19.3.1 |
|---|---|---|
| بتحمّل بيانات بـ Suspense في ثانية | 1010ms | 60ms |
| بترسم حاجة تقيلة في 0.7 ثانية | 700ms، والاتنين في رسمة واحدة | 770ms، وB في رسمة لوحدها بعد A |
| action فيها [[await]] ثانية | 1010ms | 1020ms |

يعني الاستقلال في **الرسم والبيانات**، مش في الـ actions اللي فيها [[await]]. دول لسه بيخلصوا سوا، والوثائق بتقول ده حد ممكن يتشال.

### الـ component اتشال والطلب شغال

الدالة بتكمّل، والـ [[set]] عند الأب بيشتغل، وبتاع اللي اتشال ملوش أثر ومن غير تحذير. ولو فشلت بعد ما اتشال، محدش بيمسكها ومفيش سطر في الـ Console: فشل مهم؟ [[catch]] جوه الـ action، ورسالة عند الأب.`,
          lines: [
            R`[[startTransition]] من React نفسها هتلفّ الـ [[set]] اللي في الأب، و [[useTransition]] للزرار`,
            R`الطلب في ملف لوحده`,
            R`زرار عام: [[action]] الدالة اللي هيناديها، و [[children]] الكلام اللي عليه`,
            R`كل زرار عنده [[isPending]] بتاعته`,
            R`لما المستخدم يدوس`,
            R`شغال؟ الدوسة دي ملهاش أثر. من غيرها، دوستين = طلبين`,
            R`ابدأ transition، والدالة [[async]] عشان تستنى`,
            R`استنى دالة الأب. من غير [[await]]، [[isPending]] بترجع [[false]] فورًا`,
            R`آخر الدالة: هنا [[isPending]] بتخلص`,
            R`آخر [[handleClick]]`,
            R`الشكل`,
            R`[[aria-disabled]] بتقول لقارئ الشاشة «مشغول»، والمؤشر بيفضل على الزرار`,
            R`الكلام بيتغير طول الانتظار`,
            R`آخر الزرار`,
            R`آخر الـ JSX`,
            R`آخر [[ActionButton]]`,
            R`الأب: عنده الحالة، ومعندوش أي حاجة عن الانتظار`,
            R`الحالة اللي السيرفر أكّدها`,
            R`رسالة الفشل، فاضية في الأول`,
            R`اسمها آخره [[Action]]: هتتنادى جوه transition`,
            R`الفشل هنا متوقع، فهنمسكه`,
            R`بنستنى الرد. لو رفض، السطر ده بيرمي`,
            R`إحنا بعد [[await]]، فلازم لفّة جديدة`,
            R`الحالة الجديدة من رد السيرفر، مش من عندنا`,
            R`نجحت؟ امسح رسالة المرة اللي فاتت`,
            R`آخر اللفّة`,
            R`السيرفر رفض`,
            R`برضه بعد [[await]]، فبرضه لفّة`,
            R`آخر [[catch]]`,
            R`آخر الـ action`,
            R`الصفحة`,
            R`العنصر الأساسي`,
            R`بتتغير مرة واحدة، مع رجوع الزرار`,
            R`بنبعت الدالة نفسها، من غير أقواس`,
            R`موجود من الأول وفاضي، فقارئ الشاشة بيقرا الرسالة أول ما تتكتب`,
            R`آخر الصفحة`,
            R`آخر الـ JSX`,
            R`آخر [[Booking]]`
          ],
          practice: [
            { lvl: "سريع", t: R`**توقّع الشاشة:** كل طلب بياخد ثانية. إيه المكتوب، والزرار مشغول ولا لأ، بعد 0.5 و 1.5 و 2.5 ثانية من الدوسة؟ (من قسم ١ و«للرجوع»)

~~~jsx
const [step, setStep] = useState('جديد')
const [isPending, startTransition] = useTransition()

startTransition(async () => {
  setStep('بدأ')
  await confirmBooking()
  setStep('اتأكد')
  await sendSms()
  startTransition(() => setStep('الرسالة وصلت'))
})
~~~`,
              done: R`٣ أوقات، وفي كل واحد: الكلام، و [[isPending]].`,
              sol: R`شغّلناها:

| بعد | المكتوب | [[isPending]] |
|---|---|---|
| 0.5s | جديد | [[true]] |
| 1.5s | اتأكد | [[true]] |
| 2.5s | الرسالة وصلت | [[false]] |

- «بدأ» **مظهرتش خالص**: قبل [[await]]، يعني transition، ومستنية الـ action تخلص. ولما خلصت كان فيه قيمة أحدث.
- «اتأكد» ظهرت في وقتها: بعد [[await]] ومن غير لفّة، فبقت [[set]] عادية.
- «الرسالة وصلت» ملفوفة، فظهرت مع رجوع الزرار.
- **الغلطة الشائعة:** [[setStep('بدأ')]] جوه الـ action عشان تقول للمستخدم «بدأنا». مكانها [[isPending]].` },
            { lvl: "تطبيق", t: R`**[[ActionButton]] من إيدك:** الزرار بينادي [[action]] وخلاص. خلّيه يقول «لحظة…» لحد ما الـ [[action]] تخلص، ويتجاهل الدوس وهو مشغول، ومن غير ما اللي بيستخدم الكيبورد يضيع مكانه. ولازم يمشي مع دالة عادية برضه. متلمسش [[App]]. (من قسم ٢)`,
              done: R`«ابعت تذكير» بيفضل «لحظة…» لحد ما الرسالة تظهر، ودوستين = نداء واحد.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
export function ActionButton({ action, children }) {
  return (
    <button type="button" onClick={action}>
      {children}
    </button>
  )
}`,
                checks: [
                  { say: R`«لحظة…» لحد ما الـ action تخلص، وبعدها الكلام الأصلي`, run: R`const make = async () => { let calls = 0, open; const action = () => { calls++; return new Promise(done => { open = done }) }; const box = await render(el('ActionButton', { action }, 'احجز')); const b = () => box.querySelector('button'); return { b, calls: () => calls, finish: () => open?.(), busy: () => b().textContent.includes('لحظة') } }; const x = await make(); await click(x.b()); if (!await until(x.busy)) return false; x.finish(); return await until(() => !x.busy() && x.b().textContent.includes('احجز'))` },
                  { say: R`دوسة تانية وهو مشغول: نداء واحد`, run: R`const make = async () => { let calls = 0, open; const action = () => { calls++; return new Promise(done => { open = done }) }; const box = await render(el('ActionButton', { action }, 'احجز')); const b = () => box.querySelector('button'); return { b, calls: () => calls, finish: () => open?.(), busy: () => b().textContent.includes('لحظة') } }; const x = await make(); await click(x.b()); if (!await until(x.busy)) return false; await click(x.b()); x.finish(); if (!await until(() => !x.busy())) return false; if (x.calls() !== 1) return false; await click(x.b()); return await until(() => x.calls() === 2)` },
                  { say: R`وهو مشغول المؤشر فاضل عليه، وقارئ الشاشة عارف`, run: R`const make = async () => { let calls = 0, open; const action = () => { calls++; return new Promise(done => { open = done }) }; const box = await render(el('ActionButton', { action }, 'احجز')); const b = () => box.querySelector('button'); return { b, calls: () => calls, finish: () => open?.(), busy: () => b().textContent.includes('لحظة') } }; const x = await make(); x.b().focus(); await click(x.b()); if (!await until(x.busy)) return false; return document.activeElement === x.b() && !x.b().disabled && x.b().getAttribute('aria-disabled') === 'true'` },
                  { say: R`وبعد الشغل مبيقولش مشغول`, run: R`const make = async () => { let calls = 0, open; const action = () => { calls++; return new Promise(done => { open = done }) }; const box = await render(el('ActionButton', { action }, 'احجز')); const b = () => box.querySelector('button'); return { b, calls: () => calls, finish: () => open?.(), busy: () => b().textContent.includes('لحظة') } }; const x = await make(); if (x.b().getAttribute('aria-disabled') === 'true') return false; await click(x.b()); if (!await until(x.busy)) return false; x.finish(); return await until(() => !x.busy() && x.b().getAttribute('aria-disabled') !== 'true')` },
                  { say: R`دالة عادية بتشتغل، والزرار بيرجع`, run: R`let n = 0; const box = await render(el('ActionButton', { action: () => { n++ } }, 'امسح')); const b = () => box.querySelector('button'); await click(b()); if (!await until(() => n === 1 && b().textContent === 'امسح' && b().getAttribute('aria-disabled') !== 'true')) return false; await click(b()); return await until(() => n === 2) && exports('ActionButton') && $('main button').textContent.includes('ابعت')` }
                ],
                bad: [
                  { why: "من غير await: الزرار بيرجع في لحظتها", code: R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    startTransition(async () => {
      action()
    })
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}` },
                  { why: "دالة عادية حوالين النداء من غير return", code: R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    startTransition(() => {
      action()
    })
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}` },
                  { why: "disabled: المؤشر بيضيع", code: R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    startTransition(async () => {
      await action()
    })
  }

  return (
    <button type="button" disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}` },
                  { why: "مفيش منع للدوسة التانية", code: R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(async () => {
      await action()
    })
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}` },
                  { why: "مفيش aria-disabled", code: R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    startTransition(async () => {
      await action()
    })
  }

  return (
    <button type="button" onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}` },
                  { why: "action().then: الدالة العادية بتقع", code: R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    startTransition(() => action().then(() => {}))
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}` }
                ],
                also: [R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    startTransition(action)
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}`,
                  R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    startTransition(() => action())
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}`,
                  R`import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useState } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, setBusy] = useState(false)

  async function handleClick() {
    if (isPending) return
    setBusy(true)
    try {
      await action()
    } finally {
      setBusy(false)
    }
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { startTransition, useState } from 'react'
import { ActionButton } from './ActionButton'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [note, setNote] = useState('')

  async function remindAction() {
    await wait(800)
    startTransition(() => setNote('التذكير اتبعت'))
  }

  return (
    <main>
      <ActionButton action={remindAction}>ابعت تذكير</ActionButton>{' '}
      <ActionButton action={() => setNote('')}>امسح</ActionButton>
      <p role="status">{note}</p>
    </main>
  )
}
//// ActionButton.jsx
import { useTransition } from 'react'

export function ActionButton({ action, children }) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    startTransition(async () => {
      await action()
    })
  }

  return (
    <button type="button" aria-disabled={isPending} onClick={handleClick}>
      {isPending ? 'لحظة…' : children}
    </button>
  )
}
~~~

- [[isPending]] بترجع [[false]] لما الـ promise اللي الدالة رجّعتها تخلص. عشان كده [[await action()]]، أو أقصر: [[startTransition(action)]].
- [[await]] على دالة عادية مبيعملش مشكلة: القيمة مش promise فبيكمّل على طول.
- [[aria-disabled]] كلام بس. المنع الحقيقي [[if (isPending) return]].
- [[useState]] و [[try/finally]] بيعدّوا الشروط برضه. الفرق في الفشل: مع [[startTransition]] الخطأ بيوصل للـ boundary، ومعاهم لأ.
- **الغلطة الشائعة:** [[action().then(…)]]. زرار «امسح» دالته مبترجعش promise، فبيقع بـ [[Cannot read properties of undefined]].` },
            { lvl: "تطبيق", t: R`**«مؤكد» قبل ما الرسالة تتبعت:** التأكيد خطوتين: السيرفر يأكد، وبعدها الرسالة تتبعت لصاحب الحجز. دلوقتي «مؤكد» بتظهر والزرار بيرجع بعد الخطوة الأولى. خلّي الاتنين يتغيروا سوا، بعد الخطوتين. (من قسم ١)`,
              done: R`طول الخطوتين: «مستني تأكيد» و«بيأكد…». وبعدهم: «مؤكد» و«أكّد الحجز».`,
              work: { react: true, h: 140, file: "App.jsx",
                start: R`import { useState, useTransition } from 'react'
import { confirmBooking, sendSms } from './api'

export default function App() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(async () => {
      const next = await confirmBooking(12)
      setStatus(next)
      sendSms(12)
    })
  }

  return (
    <main>
      <p id="status">حجز سلمى: {status}</p>
      <button type="button" onClick={handleClick}>{isPending ? 'بيأكد…' : 'أكّد الحجز'}</button>
    </main>
  )
}
//// api.js
const reply = (value, ms) => new Promise(done => setTimeout(() => done(value), ms))

export const confirmBooking = id => reply('مؤكد، رقم ' + id, 400)
export const sendSms = id => reply('وصلت لصاحب حجز ' + id, 800)`,
                checks: [
                  { say: R`في نص الخطوة الأولى: مشغول، ولسه مستني`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const status = () => $('#status').textContent, b = () => $('main button'), busy = () => b().textContent.includes('بيأكد'); await remount(); await click(b()); await pass(200); return await until(busy) && status().includes('مستني') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بين الخطوتين: لسه مشغول، و«مؤكد» مظهرتش`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const status = () => $('#status').textContent, b = () => $('main button'), busy = () => b().textContent.includes('بيأكد'); await remount(); await click(b()); await pass(450); await wait(30); return busy() && status().includes('مستني') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بعد الخطوتين: مؤكد، والزرار رجع`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const status = () => $('#status').textContent, b = () => $('main button'), busy = () => b().textContent.includes('بيأكد'); await remount(); await click(b()); await pass(450); await pass(850); return await until(() => status().includes('مؤكد، رقم 12') && !busy()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الرسالة اتبعتت مرة واحدة، وبعد التأكيد`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const status = () => $('#status').textContent, b = () => $('main button'), busy = () => b().textContent.includes('بيأكد'); await remount(); const m = exports('api'), real = { ...m }, seen = []; m.confirmBooking = id => { seen.push('confirm'); return real.confirmBooking(id) }; m.sendSms = id => { seen.push('sms' + id); return real.sendSms(id) }; try { await click(b()); await pass(300); if (seen.join() !== 'confirm') return false; await pass(200); await pass(900); return await until(() => seen.join() === 'confirm,sms12') } finally { Object.assign(m, real) } } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "await بس، والـ set لسه من غير لفّة ومكانها قبل الرسالة", code: R`import { useState, useTransition } from 'react'
import { confirmBooking, sendSms } from './api'

export default function App() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(async () => {
      const next = await confirmBooking(12)
      setStatus(next)
      await sendSms(12)
    })
  }

  return (
    <main>
      <p id="status">حجز سلمى: {status}</p>
      <button type="button" onClick={handleClick}>{isPending ? 'بيأكد…' : 'أكّد الحجز'}</button>
    </main>
  )
}
//// api.js
const reply = (value, ms) => new Promise(done => setTimeout(() => done(value), ms))

export const confirmBooking = id => reply('مؤكد، رقم ' + id, 400)
export const sendSms = id => reply('وصلت لصاحب حجز ' + id, 800)` },
                  { why: "لفّة من غير await على الرسالة", code: R`import { useState, useTransition } from 'react'
import { confirmBooking, sendSms } from './api'

export default function App() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(async () => {
      const next = await confirmBooking(12)
      startTransition(() => setStatus(next))
      sendSms(12)
    })
  }

  return (
    <main>
      <p id="status">حجز سلمى: {status}</p>
      <button type="button" onClick={handleClick}>{isPending ? 'بيأكد…' : 'أكّد الحجز'}</button>
    </main>
  )
}
//// api.js
const reply = (value, ms) => new Promise(done => setTimeout(() => done(value), ms))

export const confirmBooking = id => reply('مؤكد، رقم ' + id, 400)
export const sendSms = id => reply('وصلت لصاحب حجز ' + id, 800)` },
                  { why: "الاتنين مع بعض بـ Promise.all: الرسالة خرجت قبل التأكيد", code: R`import { useState, useTransition } from 'react'
import { confirmBooking, sendSms } from './api'

export default function App() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(async () => {
      const [next] = await Promise.all([confirmBooking(12), sendSms(12)])
      startTransition(() => setStatus(next))
    })
  }

  return (
    <main>
      <p id="status">حجز سلمى: {status}</p>
      <button type="button" onClick={handleClick}>{isPending ? 'بيأكد…' : 'أكّد الحجز'}</button>
    </main>
  )
}
//// api.js
const reply = (value, ms) => new Promise(done => setTimeout(() => done(value), ms))

export const confirmBooking = id => reply('مؤكد، رقم ' + id, 400)
export const sendSms = id => reply('وصلت لصاحب حجز ' + id, 800)` },
                  { why: "then من غير return", code: R`import { useState, useTransition } from 'react'
import { confirmBooking, sendSms } from './api'

export default function App() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(() => {
      confirmBooking(12).then(async next => {
        await sendSms(12)
        startTransition(() => setStatus(next))
      })
    })
  }

  return (
    <main>
      <p id="status">حجز سلمى: {status}</p>
      <button type="button" onClick={handleClick}>{isPending ? 'بيأكد…' : 'أكّد الحجز'}</button>
    </main>
  )
}
//// api.js
const reply = (value, ms) => new Promise(done => setTimeout(() => done(value), ms))

export const confirmBooking = id => reply('مؤكد، رقم ' + id, 400)
export const sendSms = id => reply('وصلت لصاحب حجز ' + id, 800)` }
                ],
                also: [R`import { useState, useTransition } from 'react'
import { confirmBooking, sendSms } from './api'

export default function App() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(async () => {
      const next = await confirmBooking(12)
      startTransition(() => setStatus(next))
      await sendSms(12)
    })
  }

  return (
    <main>
      <p id="status">حجز سلمى: {status}</p>
      <button type="button" onClick={handleClick}>{isPending ? 'بيأكد…' : 'أكّد الحجز'}</button>
    </main>
  )
}
//// api.js
const reply = (value, ms) => new Promise(done => setTimeout(() => done(value), ms))

export const confirmBooking = id => reply('مؤكد، رقم ' + id, 400)
export const sendSms = id => reply('وصلت لصاحب حجز ' + id, 800)`,
                  R`import { useState, useTransition } from 'react'
import { confirmBooking, sendSms } from './api'

export default function App() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(() => confirmBooking(12).then(next => sendSms(12).then(() => startTransition(() => setStatus(next)))))
  }

  return (
    <main>
      <p id="status">حجز سلمى: {status}</p>
      <button type="button" onClick={handleClick}>{isPending ? 'بيأكد…' : 'أكّد الحجز'}</button>
    </main>
  )
}
//// api.js
const reply = (value, ms) => new Promise(done => setTimeout(() => done(value), ms))

export const confirmBooking = id => reply('مؤكد، رقم ' + id, 400)
export const sendSms = id => reply('وصلت لصاحب حجز ' + id, 800)`]
              },
              sol: R`~~~react 140 الحل App.jsx
import { useState, useTransition } from 'react'
import { confirmBooking, sendSms } from './api'

export default function App() {
  const [status, setStatus] = useState('مستني تأكيد')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    startTransition(async () => {
      const next = await confirmBooking(12)
      await sendSms(12)
      startTransition(() => setStatus(next))
    })
  }

  return (
    <main>
      <p id="status">حجز سلمى: {status}</p>
      <button type="button" onClick={handleClick}>{isPending ? 'بيأكد…' : 'أكّد الحجز'}</button>
    </main>
  )
}
//// api.js
const reply = (value, ms) => new Promise(done => setTimeout(() => done(value), ms))

export const confirmBooking = id => reply('مؤكد، رقم ' + id, 400)
export const sendSms = id => reply('وصلت لصاحب حجز ' + id, 800)
~~~

- [[sendSms(12)]] من غير [[await]] اتبعتت والـ action قالت «خلصت». [[isPending]] صدّقتها.
- الـ [[set]] ملفوفة، فـ«مؤكد» ورجوع الزرار في رسمة واحدة.
- ممكن اللفّة تيجي قبل [[await sendSms(12)]]: برضه هتستنى للآخر، لأنها transition.
- **الغلطة الشائعة:** تزوّد [[await]] وتسيب [[setStatus(next)]] قبلها عريانة. «مؤكد» جنب «بيأكد…» لمدة 0.8 ثانية.` },
            { lvl: "تطبيق", t: R`**ميعاد الطبيب الغلط:** دوس «د. هالة» وبعدها «د. سامي» بسرعة. الاتنين بيردوا، وآخر كلام على الشاشة ميعاد هالة. خلّي آخر دوسة هي اللي تكسب، ومن غير ما تمنع المستخدم يغيّر رأيه. (من قسم ٤)`,
              done: R`مهما كان ترتيب الردود، الميعاد بتاع آخر طبيب اتداس عليه.`,
              work: { react: true, h: 140, file: "App.jsx",
                start: R`import { useState, useTransition } from 'react'
import { askSlot } from './api'

export default function App() {
  const [slot, setSlot] = useState('اختار طبيب')
  const [isPending, startTransition] = useTransition()

  function pick(doctor) {
    startTransition(async () => {
      const next = await askSlot(doctor)
      startTransition(() => setSlot(next))
    })
  }

  return (
    <main>
      <button type="button" onClick={() => pick('هالة')}>د. هالة</button>{' '}
      <button type="button" onClick={() => pick('سامي')}>د. سامي</button>
      <p id="slot">{isPending ? 'بيسأل…' : slot}</p>
    </main>
  )
}
//// api.js
export const slots = {
  'هالة': { time: '5:30', ms: 900 },
  'سامي': { time: '7:00', ms: 300 },
}

export function askSlot(doctor) {
  const { time, ms } = slots[doctor]
  return new Promise(done => setTimeout(() => done('د. ' + doctor + ': ' + time), ms))
}`,
                checks: [
                  { say: R`دوسة واحدة: الميعاد بيظهر`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const said = () => $('#slot').textContent, b = $$('main button'), wrong = []; await remount(); const c = $$('main button'); await click(c[0]); if (!await until(() => said().includes('بيسأل'))) return false; await pass(950); return await until(() => said().includes('5:30')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`هالة البطيئة وبعدها سامي: ميعاد سامي`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const said = () => $('#slot').textContent, b = $$('main button'), wrong = []; await remount(); const c = $$('main button'); await click(c[0]); await click(c[1]); await pass(350); await pass(650); if (!await until(() => !said().includes('بيسأل'))) return false; return said().includes('سامي') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`سامي السريع وبعده هالة: ميعاد هالة`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const said = () => $('#slot').textContent, b = $$('main button'), wrong = []; await remount(); const c = $$('main button'); await click(c[1]); await click(c[0]); await pass(350); await pass(650); if (!await until(() => !said().includes('بيسأل'))) return false; return said().includes('هالة') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`هالة، سامي، هالة: ميعاد هالة، ومن آخر سؤال`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const said = () => $('#slot').textContent, b = $$('main button'), wrong = []; await remount(); const { slots } = exports('api'), was = { ...slots['هالة'] }; try { const c = $$('main button'); slots['هالة'].time = '1:11'; await click(c[0]); await click(c[1]); Object.assign(slots['هالة'], { time: '2:22', ms: 100 }); await click(c[0]); await pass(150); await pass(250); await pass(650); if (!await until(() => !said().includes('بيسأل'))) return false; return said().includes('2:22') } finally { Object.assign(slots['هالة'], was) } } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "منع الدوسة التانية: المستخدم مش قادر يغيّر رأيه", code: R`import { useState, useTransition } from 'react'
import { askSlot } from './api'

export default function App() {
  const [slot, setSlot] = useState('اختار طبيب')
  const [isPending, startTransition] = useTransition()

  function pick(doctor) {
    if (isPending) return
    startTransition(async () => {
      const next = await askSlot(doctor)
      startTransition(() => setSlot(next))
    })
  }

  return (
    <main>
      <button type="button" onClick={() => pick('هالة')}>د. هالة</button>{' '}
      <button type="button" onClick={() => pick('سامي')}>د. سامي</button>
      <p id="slot">{isPending ? 'بيسأل…' : slot}</p>
    </main>
  )
}
//// api.js
export const slots = {
  'هالة': { time: '5:30', ms: 900 },
  'سامي': { time: '7:00', ms: 300 },
}

export function askSlot(doctor) {
  const { time, ms } = slots[doctor]
  return new Promise(done => setTimeout(() => done('د. ' + doctor + ': ' + time), ms))
}` },
                  { why: "المقارنة بـ state: الدالة شايفة القديمة", code: R`import { useState, useTransition } from 'react'
import { askSlot } from './api'

export default function App() {
  const [slot, setSlot] = useState('اختار طبيب')
  const [isPending, startTransition] = useTransition()

  const [last, setLast] = useState('')

  function pick(doctor) {
    setLast(doctor)
    startTransition(async () => {
      const next = await askSlot(doctor)
      if (last === doctor || !last) startTransition(() => setSlot(next))
    })
  }

  return (
    <main>
      <button type="button" onClick={() => pick('هالة')}>د. هالة</button>{' '}
      <button type="button" onClick={() => pick('سامي')}>د. سامي</button>
      <p id="slot">{isPending ? 'بيسأل…' : slot}</p>
    </main>
  )
}
//// api.js
export const slots = {
  'هالة': { time: '5:30', ms: 900 },
  'سامي': { time: '7:00', ms: 300 },
}

export function askSlot(doctor) {
  const { time, ms } = slots[doctor]
  return new Promise(done => setTimeout(() => done('د. ' + doctor + ': ' + time), ms))
}` },
                  { why: "المقارنة باسم الطبيب: هالة القديمة بتعدّي مع هالة الجديدة", code: R`import { useRef, useState, useTransition } from 'react'
import { askSlot } from './api'

export default function App() {
  const [slot, setSlot] = useState('اختار طبيب')
  const [isPending, startTransition] = useTransition()
  const lastRef = useRef(0)

  function pick(doctor) {
    lastRef.current = doctor
    startTransition(async () => {
      const next = await askSlot(doctor)
      if (doctor === lastRef.current) startTransition(() => setSlot(next))
    })
  }

  return (
    <main>
      <button type="button" onClick={() => pick('هالة')}>د. هالة</button>{' '}
      <button type="button" onClick={() => pick('سامي')}>د. سامي</button>
      <p id="slot">{isPending ? 'بيسأل…' : slot}</p>
    </main>
  )
}
//// api.js
export const slots = {
  'هالة': { time: '5:30', ms: 900 },
  'سامي': { time: '7:00', ms: 300 },
}

export function askSlot(doctor) {
  const { time, ms } = slots[doctor]
  return new Promise(done => setTimeout(() => done('د. ' + doctor + ': ' + time), ms))
}` },
                  { why: "الرقم بيتاخد بعد الرد", code: R`import { useRef, useState, useTransition } from 'react'
import { askSlot } from './api'

export default function App() {
  const [slot, setSlot] = useState('اختار طبيب')
  const [isPending, startTransition] = useTransition()
  const lastRef = useRef(0)

  function pick(doctor) {
    lastRef.current += 1
    startTransition(async () => {
      const next = await askSlot(doctor)
      const turn = lastRef.current
      if (turn === lastRef.current) startTransition(() => setSlot(next))
    })
  }

  return (
    <main>
      <button type="button" onClick={() => pick('هالة')}>د. هالة</button>{' '}
      <button type="button" onClick={() => pick('سامي')}>د. سامي</button>
      <p id="slot">{isPending ? 'بيسأل…' : slot}</p>
    </main>
  )
}
//// api.js
export const slots = {
  'هالة': { time: '5:30', ms: 900 },
  'سامي': { time: '7:00', ms: 300 },
}

export function askSlot(doctor) {
  const { time, ms } = slots[doctor]
  return new Promise(done => setTimeout(() => done('د. ' + doctor + ': ' + time), ms))
}` }
                ],
                also: [R`import { useRef, useState, useTransition } from 'react'
import { askSlot } from './api'

export default function App() {
  const [slot, setSlot] = useState('اختار طبيب')
  const [isPending, startTransition] = useTransition()
  const lastRef = useRef(0)

  function pick(doctor) {
    const turn = {}
    lastRef.current = turn
    startTransition(async () => {
      const next = await askSlot(doctor)
      if (turn === lastRef.current) startTransition(() => setSlot(next))
    })
  }

  return (
    <main>
      <button type="button" onClick={() => pick('هالة')}>د. هالة</button>{' '}
      <button type="button" onClick={() => pick('سامي')}>د. سامي</button>
      <p id="slot">{isPending ? 'بيسأل…' : slot}</p>
    </main>
  )
}
//// api.js
export const slots = {
  'هالة': { time: '5:30', ms: 900 },
  'سامي': { time: '7:00', ms: 300 },
}

export function askSlot(doctor) {
  const { time, ms } = slots[doctor]
  return new Promise(done => setTimeout(() => done('د. ' + doctor + ': ' + time), ms))
}`,
                  R`import { useRef, useState, useTransition } from 'react'
import { askSlot } from './api'

export default function App() {
  const [slot, setSlot] = useState('اختار طبيب')
  const [isPending, startTransition] = useTransition()
  const lastRef = useRef(null)

  function pick(doctor) {
    lastRef.current?.abort()
    const turn = new AbortController()
    lastRef.current = turn
    startTransition(async () => {
      const next = await askSlot(doctor)
      if (!turn.signal.aborted) startTransition(() => setSlot(next))
    })
  }

  return (
    <main>
      <button type="button" onClick={() => pick('هالة')}>د. هالة</button>{' '}
      <button type="button" onClick={() => pick('سامي')}>د. سامي</button>
      <p id="slot">{isPending ? 'بيسأل…' : slot}</p>
    </main>
  )
}
//// api.js
export const slots = {
  'هالة': { time: '5:30', ms: 900 },
  'سامي': { time: '7:00', ms: 300 },
}

export function askSlot(doctor) {
  const { time, ms } = slots[doctor]
  return new Promise(done => setTimeout(() => done('د. ' + doctor + ': ' + time), ms))
}`]
              },
              sol: R`~~~react 140 الحل App.jsx
import { useRef, useState, useTransition } from 'react'
import { askSlot } from './api'

export default function App() {
  const [slot, setSlot] = useState('اختار طبيب')
  const [isPending, startTransition] = useTransition()
  const lastRef = useRef(0)

  function pick(doctor) {
    lastRef.current += 1
    const turn = lastRef.current
    startTransition(async () => {
      const next = await askSlot(doctor)
      if (turn === lastRef.current) startTransition(() => setSlot(next))
    })
  }

  return (
    <main>
      <button type="button" onClick={() => pick('هالة')}>د. هالة</button>{' '}
      <button type="button" onClick={() => pick('سامي')}>د. سامي</button>
      <p id="slot">{isPending ? 'بيسأل…' : slot}</p>
    </main>
  )
}
//// api.js
export const slots = {
  'هالة': { time: '5:30', ms: 900 },
  'سامي': { time: '7:00', ms: 300 },
}

export function askSlot(doctor) {
  const { time, ms } = slots[doctor]
  return new Promise(done => setTimeout(() => done('د. ' + doctor + ': ' + time), ms))
}
~~~

- كل دوسة بتاخد رقم **قبل** الطلب. وقت الرد: لو فيه رقم أحدث، الرد ده فات أوانه.
- الرقم في [[ref]] مش state: الدالة القديمة محتاجة تشوف آخر قيمة، والـ state عندها متجمّدة من ساعة الدوسة.
- اسم الطبيب مينفعش مكان الرقم. هالة، سامي، هالة: ردين لهالة، والقديم منهم بيعدّي.
- **التمن:** سامي رد بعد 0.3 ثانية، وظهر بعد 0.9. الـ actions الشغالة بتخلص سوا، والقديمة لسه شغالة. لو ده بيضايق، الغي القديمة بجد: [[AbortController]] في «useActionState».
- **الغلطة الشائعة:** [[if (isPending) return]]. الردود مبقتش تتلخبط، بس اللي داس غلط على هالة لازم يستناها.` },
            { lvl: "تطبيق", t: R`**«حد سبقك» مش كارثة:** لما الميعاد يكون اتحجز، السيرفر بيرمي خطأ [[status]] بتاعه 409، والجزء كله بيتشال. خلّي 409 رسالة [[role="alert"]] جنب الزرار، والمستخدم يقدر يجرب تاني. وأي خطأ غيره يفضل يروح للـ boundary. (من قسم ٣)`,
              done: R`أول دوسة: «حد سبقك» والزرار مكانه. التانية: اتحجز والرسالة اختفت. التالتة: الـ boundary.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      const next = await holdSlot()
      startHold(() => setText(next))
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}`,
                checks: [
                  { say: R`409: رسالة السيرفر في [[role="alert"]]، والزرار لسه موجود`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const set = (...list) => { const { answers } = exports('api'); answers.length = 0; answers.push(...list) }, busy = { status: 409, message: 'سبقك مريض تاني' }, yes = { text: '9:15 بتاعك' }, b = () => $('main section button'), said = () => $$('main section [role=alert]').map(x => x.textContent).join('').trim(); await remount(); set(busy); await click(b()); await pass(350); return await until(() => said().includes('سبقك مريض تاني') && b() && b().textContent.includes('احجزه') && !$('#broken')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`نجحت بعدها: الميعاد اتغير والرسالة اختفت`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const set = (...list) => { const { answers } = exports('api'); answers.length = 0; answers.push(...list) }, busy = { status: 409, message: 'سبقك مريض تاني' }, yes = { text: '9:15 بتاعك' }, b = () => $('main section button'), said = () => $$('main section [role=alert]').map(x => x.textContent).join('').trim(); await remount(); set(busy, yes); await click(b()); await pass(350); if (!await until(() => said().includes('سبقك') && b().textContent.includes('احجزه'))) return false; await click(b()); await pass(350); return await until(() => $('#text')?.textContent.includes('9:15 بتاعك') && said() === '') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`500: الـ boundary هو اللي بيعرض البديل`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const set = (...list) => { const { answers } = exports('api'); answers.length = 0; answers.push(...list) }, busy = { status: 409, message: 'سبقك مريض تاني' }, yes = { text: '9:15 بتاعك' }, b = () => $('main section button'), said = () => $$('main section [role=alert]').map(x => x.textContent).join('').trim(); await remount(); set({ status: 500, message: 'وقع' }); await click(b()); await pass(350); return await until(() => !!$('#broken')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`خطأ من غير [[status]] خالص، زي باج: الـ boundary برضه`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const set = (...list) => { const { answers } = exports('api'); answers.length = 0; answers.push(...list) }, busy = { status: 409, message: 'سبقك مريض تاني' }, yes = { text: '9:15 بتاعك' }, b = () => $('main section button'), said = () => $$('main section [role=alert]').map(x => x.textContent).join('').trim(); await remount(); set({ message: 'x is not a function' }); await click(b()); await pass(350); return await until(() => !!$('#broken')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "catch بيبلع كل حاجة", code: R`import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => {
          setText(next)
          setError('')
        })
      } catch (reason) {
        startTransition(() => setError(reason.message))
      }
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      <p role="alert">{error}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}` },
                  { why: "الرسالة مبتتمسحش بعد النجاح", code: R`import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => {
          setText(next)
        })
      } catch (reason) {
        if (reason.status !== 409) throw reason
        startTransition(() => setError(reason.message))
      }
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      <p role="alert">{error}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}` },
                  { why: "رسالة من غير role=\"alert\"", code: R`import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => {
          setText(next)
          setError('')
        })
      } catch (reason) {
        if (reason.status !== 409) throw reason
        startTransition(() => setError(reason.message))
      }
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      <p>{error}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}` },
                  { why: "العكس: 409 بيترمي", code: R`import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => {
          setText(next)
          setError('')
        })
      } catch (reason) {
        if (reason.status === 409) throw reason
        startTransition(() => setError(reason.message))
      }
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      <p role="alert">{error}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}` },
                  { why: "بيقرر من الرسالة مش من الـ status", code: R`import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => {
          setText(next)
          setError('')
        })
      } catch (reason) {
        if (reason.message !== 'حد سبقك على الميعاد ده') throw reason
        startTransition(() => setError(reason.message))
      }
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      <p role="alert">{error}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}` },
                  { why: "الرمي جوه setTimeout: محدش بيمسكه", code: R`import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => {
          setText(next)
          setError('')
        })
      } catch (reason) {
        if (reason.status !== 409) { setTimeout(() => { throw reason }); return }
        startTransition(() => setError(reason.message))
      }
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      <p role="alert">{error}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}` }
                ],
                also: [R`import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => {
          setText(next)
          setError('')
        })
      } catch (reason) {
        if (reason.status !== 409) throw reason
        startTransition(() => setError(reason.message))
      }
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      {error && <p role="alert">{error}</p>}
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}`,
                  R`import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    setError('')
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => {
          setText(next)
        })
      } catch (reason) {
        if (reason.status !== 409) throw reason
        startTransition(() => setError(reason.message))
      }
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      <p role="alert">{error}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}`,
                  R`import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      const result = await holdSlot().catch(reason => {
        if (reason.status === 409) return reason
        throw reason
      })
      startTransition(() => {
        if (result instanceof Error) setError(result.message)
        else { setText(result); setError('') }
      })
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      <p role="alert">{error}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { startTransition, useState, useTransition } from 'react'
import { Boundary } from './Boundary'
import { holdSlot } from './api'

function Hold() {
  const [text, setText] = useState('5:30 فاضي')
  const [error, setError] = useState('')
  const [isPending, startHold] = useTransition()

  function handleClick() {
    if (isPending) return
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => {
          setText(next)
          setError('')
        })
      } catch (reason) {
        if (reason.status !== 409) throw reason
        startTransition(() => setError(reason.message))
      }
    })
  }

  return (
    <section>
      <p id="text">{text}</p>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : 'احجزه'}
      </button>
      <p role="alert">{error}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Hold /></Boundary>
    </main>
  )
}
//// api.js
// رد لكل دوسة، بالترتيب. status 409 يعني حد سبقك
export const answers = [
  { status: 409, message: 'حد سبقك على الميعاد ده' },
  { text: '5:30 محجوز ليك' },
  { status: 500, message: 'السيرفر وقع' },
]

export function holdSlot() {
  const answer = answers.shift() ?? { text: '5:30 محجوز ليك' }
  return new Promise((done, fail) => setTimeout(() => {
    if (answer.text) done(answer.text)
    else fail(Object.assign(new Error(answer.message), { status: answer.status }))
  }, 300))
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">الجزء ده وقع. حدّث الصفحة</p> : this.props.children
  }
}
~~~

- القرار من [[status]]، مش من نص الرسالة: النص بيتغير، والرقم اتفاق.
- [[throw reason]] جوه [[catch]] بترمي نفس الخطأ تاني، فالـ action بتفشل، والـ boundary بيشوفه.
- بعد [[await]] جوه [[catch]] إحنا برّه الـ transition، فـ [[setError]] ملفوفة.
- **الغلطة الشائعة:** [[catch]] بيعرض أي رسالة. باج في كودك هيطلع للمستخدم كأنه «حاول تاني»، وعمرك ما هتعرف بيه.` },
            { lvl: "سريع", t: R`**مين بيمسك الخطأ؟** فيه boundary حوالين الـ component، و [[refuse()]] بترجع promise بتفشل. في كل سطر: الـ boundary بيشوف الخطأ، ولا لأ؟ [[start]] هي اللي راجعة من [[useTransition]]. (من قسم ٣ و«للرجوع»)

~~~jsx
onClick={() => start(async () => { await refuse() })}                    // 1
onClick={async () => { await refuse() }}                                 // 2
onClick={() => start(() => { refuse() })}                                // 3
onClick={() => startTransition(async () => { await refuse() })}          // 4
onClick={() => start(() => { throw new Error('وقع') })}                  // 5
~~~`,
              done: R`٥ إجابات، وكل واحدة معاها سبب من كلمتين.`,
              sol: R`| | الـ boundary | ليه |
|---|---|---|
| 1 | آه | الـ promise رجعت للـ hook، والـ hook جوه component |
| 2 | لأ | handler عادي، React مستلمتش الـ promise |
| 3 | لأ | [[refuse()]] من غير [[await]] ولا [[return]]: محدش ماسكها |
| 4 | لأ | المستوردة من [[react]] متعرفش هي تبع أنهي component |
| 5 | آه | رمي على طول جوه [[start]]، والـ hook بيمسكه برضه |

في 2 و 3 و 4 الخطأ في الـ Console بس، والمستخدم مش شايف حاجة. شغّلنا الخمسة.

**الغلطة الشائعة:** 3. شكلها زي 1 بالظبط، والفرق كلمة [[await]].` }
          ],
          sol: R`لأ، بتفضل لحد ما الرد الجديد يوصل. [[setError('')]] جوه الـ action، يعني transition، والـ transition بتظهر لما الـ action تخلص. لو عايزها تختفي مع الدوسة، امسحها في الـ [[onClick]] قبل [[startTransition]]، أو سيبها: المستخدم شايف «لحظة…»، والرسالة القديمة لسه صح لحد ما نعرف غيرها.`,
          ref: [
            { t: "react.dev: useTransition", url: "https://react.dev/reference/react/useTransition" },
            { t: "react.dev: startTransition", url: "https://react.dev/reference/react/startTransition" },
            { t: "React 19.3: Changelog", url: "https://react.dev/blog/2026/09/09/react-19-3#changelog" }
          ]
        },
        {
          cmd: "form actions",
          title: "React 19: action على الفورم، و useActionState و useOptimistic من غير Next",
          desc: R`في React 19 تقدر تدّي [[<form action={fn}>]] دالة (حتى في Vite من غير سيرفر)، و React بتناديها بالـ [[FormData]] جوه transition، وبتعمل reset للفورم لما تخلص بنجاح. و [[useActionState(action, initial)]] بيدّيك الـ state اللي الـ action رجّعتها (أخطاء أو نتيجة) و [[isPending]]، و [[useFormStatus()]] في أي component جوه الفورم يعرف إنه بيتبعت.

و [[useOptimistic(value, reducer)]] بيعرض قيمة متفائلة وانت مستني الـ action، وبترجع للقيمة الحقيقية لوحدها لما الـ action تخلص، سواء نجحت أو فشلت. في Next.js نفس الـ hooks مع Server Actions (تاب Next.js، درس useActionState).`,
          example: R`import { useActionState, useOptimistic } from 'react'
import { useFormStatus } from 'react-dom'

type State = { error: string | null; saved: string | null; email: string }
function SubmitButton() {
  const { pending } = useFormStatus()
  return <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>
}
export function NewsletterForm({ subscribe }: { subscribe: (email: string) => Promise<void> }) {
  const [state, formAction, isPending] = useActionState(async (_prev: State, formData: FormData): Promise<State> => {
    const email = String(formData.get('email') ?? '').trim()
    if (!email.includes('@')) return { error: 'Enter a valid email', saved: null, email }
    try {
      await subscribe(email)
      return { error: null, saved: email, email: '' }
    } catch {
      return { error: 'Server error, try again', saved: null, email }
    }
  }, { error: null, saved: null, email: '' })
  return (
    <form action={formAction}>
      <input name="email" aria-label="Email" defaultValue={state.email} />
      <SubmitButton />
      {state.error && <p role="alert">{state.error}</p>}
      {state.saved && !isPending && <p role="status">Subscribed {state.saved}</p>}
    </form>
  )
}
export function LikeButton({ likes, onLike }: { likes: number; onLike: () => Promise<void> }) {
  const [optimisticLikes, addOptimistic] = useOptimistic(likes, (current, delta: number) => current + delta)
  async function likeAction() {
    addOptimistic(1)
    await onLike()
  }
  return <form action={likeAction}><button>♥ {optimisticLikes}</button></form>
}`,
          try: R`ارسم NewsletterForm بـ subscribe بتستنى ثانيتين. اكتب «bad» وابعت: الرسالة تظهر والنص يفضل في الخانة. امسح [[defaultValue={state.email}]] وكرّر: النص بيتمسح مع الخطأ. بعدين ارسم LikeButton جوه أب عنده [[likes]] في state، و onLike بتفشل مرة وتنجح مرة (وفي النجاح الأب يزوّد likes)، ودوس.`,
          flag: "script",
          deep: {
            why: R`الفورم العادي في React فيه كود بيتكرر: [[e.preventDefault()]]، و isSubmitting، و try/catch، و state للخطأ، و reset بعد النجاح، وزرار مقفول. الـ Actions بتعمل الدورة دي جاهزة، ومع Next.js نفس الفورم بيشتغل حتى قبل ما الـ JS يتحمّل. و useOptimistic بيدّيك الـ optimistic update من غير كاش ومن غير rollback بإيدك.`,
            how: R`[[action={fn}]] على [[<form>]]: React بتمنع الإرسال العادي وتنادي fn بـ [[FormData]] (كل خانة ليها name). وده بيحصل جوه transition، فالواجهة مبتهنّجش، وأي [[useFormStatus]] تحته بيقول [[pending: true]]. و [[useFormStatus]] بيقرا حالة الفورم الأب، فلازم يتنادى في component جوه [[<form>]] مش في الـ component اللي بيرسم الفورم نفسه.

[[useActionState(fn, initial)]] بيلف الـ action: fn بتاخد الـ state اللي فاتت والـ FormData، واللي بترجّعه بيبقى [[state]] الجديدة. الأخطاء المتوقعة (validation، وإيميل مستخدم) بترجع كقيمة مش throw: أي throw بيروح لأقرب ErrorBoundary. و [[isPending]] true طول ما شغالة، وطلبات ورا بعض بتتنفذ بالترتيب.

الـ reset: بعد ما الـ action تخلص، React بتعمل [[form.reset()]] للـ uncontrolled inputs، يعني كل خانة ترجع لـ defaultValue بتاعها. ده كويس بعد النجاح، ومزعج بعد الخطأ (المستخدم يكتب تاني من الأول). الحل في المثال: الـ state بترجّع الإيميل اللي اتكتب، و [[defaultValue={state.email}]]، فالـ reset بيرجّع الخانة لنفس النص في الخطأ، ولفاضي في النجاح (متجرّب).

[[useOptimistic(likes, reducer)]]: طول ما مفيش action شغالة، [[optimisticLikes]] = [[likes]]. جوه action، [[addOptimistic(1)]] بيعرض [[likes + 1]] فورًا. لما الـ action تخلص، React بترمي القيمة المتفائلة وترجع لـ [[likes]] الحقيقية: لو الأب زوّدها (نجاح) تفضل 11، لو لأ (فشل) ترجع 10 لوحدها. و addOptimistic لازم تتنادى جوه action أو transition، وإلا React بتطبع warning.

والفرق عن React Query: useOptimistic للحالات البسيطة اللي الـ state فيها في component واحد، و [[onMutate]] بتاع Query لما نفس البيانات معروضة في كذا مكان من الكاش.`,
            when: R`فورمات بسيطة لحد متوسطة في React 19 (اشتراك، وتعليق، وإعدادات)، وأي فورم في Next.js مع Server Actions. و useOptimistic لـ like و toggle وإضافة تعليق. ولفورم كبير بـ validation لحظي ورسايل لكل خانة، react-hook-form لسه أقوى (وممكن يتجمع مع actions).`,
            mistakes: R`[[useFormStatus]] في نفس الـ component اللي بيرسم الـ form فيرجّع دايمًا false. و throw للأخطاء المتوقعة فالصفحة تروح للـ ErrorBoundary بدل رسالة تحت الخانة. ونسيان الـ reset: المستخدم يفقد اللي كتبه بعد خطأ. و [[value]] (controlled) على الخانات مع actions، فالـ reset ملوش أثر والـ state متلخبطة. و [[addOptimistic]] برا action. و [[onSubmit]] و [[action]] الاتنين على نفس الفورم.`
          },
          teach: R`## الفكرة: الفورم بياخد دالة، و React بتعمل الباقي

[[NewsletterForm]] فورم اشتراك من غير [[onSubmit]] ولا [[preventDefault]] ولا [[useState]] للخطأ أو للتحميل: [[<form action={formAction}>]] بيبعت الـ FormData لدالة، و [[useActionState]] بيمسك اللي الدالة رجّعته، و [[useFormStatus]] بيعرف إن الفورم بيتبعت. و [[LikeButton]] بيزوّد الرقم فورًا بـ [[useOptimistic]] قبل ما الطلب يخلص.

اتشغّل في Vite 8.3 + React 19.3 في Chrome headless، بالـ LikeHost اللي في الـ solCode، و [[subscribe]] بتستنى ثانيتين (وخلّيناها تفشل في المرة التانية عشان نشوف الـ catch).

---

## ١. الـ imports

~~~text المثال
import { useActionState, useOptimistic } from 'react'
import { useFormStatus } from 'react-dom'
~~~

[[useFormStatus]] من [[react-dom]] مش [[react]]، لأنه مربوط بعنصر [[<form>]] في الـ DOM.

## ٢. شكل الـ state

~~~text المثال
type State = { error: string | null; saved: string | null; email: string }
~~~

- [[error]]: رسالة خطأ أو [[null]].
- [[saved]]: الإيميل اللي اشترك أو [[null]].
- [[email]]: النص اللي هيرجع في الخانة بعد ما الـ action تخلص (هتفهم ليه تحت).

## ٣. زرار بيعرف حالة الفورم

~~~text المثال
function SubmitButton() {
  const { pending } = useFormStatus()
  return <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>
}
~~~

- [[useFormStatus()]]: بيقرا حالة أقرب [[<form>]] **فوقه**. عشان كده هو component لوحده جوه الفورم، مش في NewsletterForm نفسه (هناك الفورم تحته مش فوقه، فـ [[pending]] هتفضل false).
- [[disabled={pending}]]: الزرار مقفول وهو بيتبعت، فمفيش ضغطتين.
- [[<button>]] من غير [[type]] جوه فورم = submit.

## ٤. الـ action

~~~text المثال
const [state, formAction, isPending] = useActionState(async (_prev: State, formData: FormData): Promise<State> => {
~~~

- [[useActionState(fn, initial)]] بيرجّع ٣ حاجات: [[state]] (آخر حاجة [[fn]] رجّعتها، أو [[initial]] في الأول)، و [[formAction]] (نسخة ملفوفة من fn تحطها على الفورم)، و [[isPending]].
- [[async]]: الدالة بترجّع promise، فينفع جواها [[await]].
- [[_prev]]: الـ state اللي فاتت (مش محتاجينها، فالـ [[_]] في أول الاسم عرف إنها مش مستخدمة).
- [[formData: FormData]]: كل خانات الفورم اللي ليها [[name]]. React بتبعتها لوحدها.
- [[: Promise<State>]]: الدالة بترجّع (بعد الانتظار) State.

~~~text المثال
const email = String(formData.get('email') ?? '').trim()
if (!email.includes('@')) return { error: 'Enter a valid email', saved: null, email }
~~~

- [[formData.get('email')]]: قيمة الخانة اللي [[name="email"]]. نوعها [[string | File | null]]، فـ [[?? '']] و [[String(...)]] بيضمنوا نص.
- [[.trim()]]: شيل المسافات من الأول والآخر.
- الخطأ المتوقع بيرجع **كقيمة** مش [[throw]]. ومعاه [[email]] اللي اتكتب.

~~~text المثال
try {
  await subscribe(email)
  return { error: null, saved: email, email: '' }
} catch {
  return { error: 'Server error, try again', saved: null, email }
}
~~~

- [[try / catch]]: لو [[subscribe]] رمت error، الـ catch بيمسكها ويرجّع رسالة بدل ما الصفحة تقع. ([[catch]] من غير [[(e)]] مسموح لو مش محتاج الـ error نفسه.)
- النجاح: [[email: '']] عشان الخانة تفضى.

~~~text المثال
}, { error: null, saved: null, email: '' })
~~~

القيمة الأولى لـ [[state]].

## ٥. الـ JSX

~~~text المثال
<form action={formAction}>
  <input name="email" aria-label="Email" defaultValue={state.email} />
  <SubmitButton />
  {state.error && <p role="alert">{state.error}</p>}
  {state.saved && !isPending && <p role="status">Subscribed {state.saved}</p>}
</form>
~~~

- [[action={formAction}]]: React بتمنع الإرسال العادي (مفيش reload)، وتنادي الدالة بالـ FormData جوه transition.
- [[defaultValue={state.email}]]: الخانة uncontrolled. بعد ما الـ action تخلص، React بتعمل [[form.reset()]]، يعني كل خانة ترجع لـ [[defaultValue]] بتاعها. وبما إن [[defaultValue]] = [[state.email]]: بعد الخطأ ترجع للنص اللي اتكتب، وبعد النجاح تفضى.
- [[role="alert"]] و [[role="status"]]: قارئ الشاشة بيقرا الرسالة لوحده لما تظهر.
- [[!isPending]]: متعرضش «Subscribed» القديمة وفيه إرسال جديد شغال.

### اللي حصل

~~~text الناتج (Chrome)
   843ms submit "bad"           input="bad"      button="Save"       disabled=false  msg="Enter a valid email"
  1110ms submit a@b.com         input="a@b.com"  button="Saving..."  disabled=true   msg="Enter a valid email"
  3221ms after 2s               input=""         button="Save"       disabled=false  msg="Subscribed a@b.com"
  5475ms c@d.com (server fails) input="c@d.com"  button="Save"       disabled=false  msg="Server error, try again"
~~~

- [[bad]]: الرسالة ظهرت والنص فضل في الخانة.
- [[a@b.com]]: الزرار بقى «Saving...» ومقفول على طول. والرسالة القديمة لسه ظاهرة لأن [[state]] مبتتغيرش غير لما الـ action تخلص.
- بعد ثانيتين: «Subscribed a@b.com» والخانة فضيت.
- الطلب اللي فشل: الـ catch رجّع الرسالة، والإيميل فضل في الخانة.

ومن غير [[defaultValue={state.email}]]:

~~~text الناتج (Chrome)
submit "bad"   input=""   msg="Enter a valid email"
~~~

الخطأ ظهر بس الخانة اتمسحت: الـ reset بيحصل بعد أي action، ناجحة أو لأ.

---

## ٦. [[useOptimistic]]

~~~text المثال
export function LikeButton({ likes, onLike }: { likes: number; onLike: () => Promise<void> }) {
  const [optimisticLikes, addOptimistic] = useOptimistic(likes, (current, delta: number) => current + delta)
~~~

- [[useOptimistic(value, reducer)]]: بيرجّع [[optimisticLikes]] (اللي هيتعرض) و [[addOptimistic]] (تضيف تعديل متفائل).
- طول ما مفيش action شغالة: [[optimisticLikes]] = [[likes]] بالظبط.
- الـ reducer [[(current, delta) => current + delta]]: لما تنادي [[addOptimistic(1)]]، React بتنادي الـ reducer بالقيمة الحالية و [[1]].

~~~text المثال
async function likeAction() {
  addOptimistic(1)
  await onLike()
}
return <form action={likeAction}><button>♥ {optimisticLikes}</button></form>
~~~

- [[addOptimistic(1)]]: الرقم يزيد على الشاشة فورًا.
- [[await onLike()]]: الطلب الحقيقي. لما يخلص، الـ action خلصت، و React بترمي التعديل المتفائل وترجع لـ [[likes]] اللي جاية من الأب.
- [[<form action={likeAction}>]]: الـ action لازم تبقى جوه action أو transition عشان [[addOptimistic]] يشتغل، والفورم بيوفر ده.

### الـ solCode: أب بيفشل مرة وينجح مرة

~~~text solCode
const [likes, setLikes] = useState(10)
const attempt = useRef(0)
async function onLike() {
  await new Promise(r => setTimeout(r, 1000))
  attempt.current++
  if (attempt.current % 2 === 1) return // فشل: مفيش تحديث
  setLikes(l => l + 1)
}
~~~

- [[new Promise(r => setTimeout(r, 1000))]]: promise بتخلص بعد ثانية، يعني «استنى ثانية».
- [[attempt]]: ref بيعد المحاولات (مش ظاهر، فمش state).
- [[% 2 === 1]]: المحاولة الفردية (1، 3...) «تفشل»: ترجع من غير ما تزوّد. الزوجية تزوّد [[likes]].

~~~text الناتج (Chrome)
click 1: right after = ♥ 11
click 1: after 1.2s  = ♥ 10
click 2: right after = ♥ 11
click 2: after 1.2s  = ♥ 11
~~~

- الدوسة الأولى: 11 فورًا، والطلب «فشل» فالأب فضل 10، والرقم رجع 10 لوحده. مفيش rollback كتبناه.
- التانية: 11 فورًا، والأب زوّد فعلًا، فالرقم الحقيقي بقى 11 وفضل.

---

## الخلاصة

| الأداة | بتدّيك |
|---|---|
| [[<form action={fn}>]] | FormData، من غير preventDefault، جوه transition، و reset بعد ما تخلص |
| [[useActionState(fn, initial)]] | [[state]] اللي fn رجّعتها، و [[formAction]]، و [[isPending]] |
| [[useFormStatus()]] | [[pending]] للفورم اللي فوقه (في component جوه الفورم) |
| [[useOptimistic(value, reducer)]] | قيمة متفائلة وقت الـ action، وترجع للحقيقية لوحدها |

- الأخطاء المتوقعة ترجع كقيمة، مش [[throw]].
- الـ reset بيمسح الخانات: رجّع اللي اتكتب في الـ state واستخدمه [[defaultValue]].`,
          lines: [
            R`[[useActionState]] بيشغّل دالة (action) لما الفورم يتبعت ويحفظ اللي بترجّعه كـ state ومعاه [[isPending]]، و [[useOptimistic]] بيعرض قيمة مؤقتة على الشاشة لحد ما الـ action تخلص. الاتنين من React 19.`,
            R`ده من [[react-dom]] مش [[react]] لأنه خاص بعنصر [[<form>]] في الـ DOM. بيقول لأي component جوه الفورم هل الفورم ده بيتبعت دلوقتي.`,
            R`شكل اللي الـ action بترجّعه كل مرة: [[error]] رسالة خطأ أو [[null]]، و [[saved]] الإيميل اللي اتسجّل أو [[null]]، و [[email]] القيمة اللي الخانة ترجع لها بعد الإرسال.`,
            R`زرار الإرسال في component لوحده، ودي مش مسألة ترتيب وبس: [[useFormStatus]] بيقرا حالة أقرب [[<form>]] **فوقه** في الشجرة، فلازم يتنادى في component مترسوم جوه الفورم، مش في الـ component اللي بيرسم الفورم نفسه.`,
            R`[[pending]] بيبقى [[true]] من ساعة ما الفورم يتبعت لحد ما الـ action تخلص، والزرار بيترسم تاني لما يتغير. لو ناديت [[useFormStatus]] في [[NewsletterForm]] نفسه (برّه الفورم) هيرجّع [[false]] على طول.`,
            R`وقت الإرسال الزرار بيتقفل فالمستخدم ميعرفش يبعت مرتين، والنص بيتغير لـ «Saving...» عشان يعرف إن فيه حاجة شغالة. ومن غير [[type]] الزرار اللي جوه فورم بيبقى [[submit]] تلقائي، فالضغطة بتبعت الفورم.`,
            R`قفلة [[SubmitButton]].`,
            R`فورم الاشتراك. [[subscribe]] جاي من الأب، ودي الدالة اللي بتكلم السيرفر فعلًا وبترجّع Promise؛ بنستقبلها كـ prop عشان الفورم ميعرفش تفاصيل الـ API، ونقدر نختبره بدالة وهمية.`,
            R`بيرجّع تلاتة: [[state]] آخر حاجة الـ action رجّعتها، و [[formAction]] نسخة ملفوفة من الـ action هنحطها على الفورم، و [[isPending]] هل لسه شغالة. الـ action بتاخد الـ state اللي فاتت (مش محتاجينها فاسمها [[_prev]]) و [[FormData]] فيها كل خانات الفورم، واللي بترجّعه بيبقى [[state]] الجديدة ويعمل re-render.`,
            R`[[get('email')]] بتقرا الخانة اللي [[name]] بتاعها [[email]]. بترجّع [[null]] لو مش موجودة، فـ [[String(... ?? '')]] بتضمن إن معانا نص، و [[trim]] بتشيل المسافات اللي في الأول والآخر.`,
            R`خطأ متوقع (المستخدم كتب غلط) بنرجّعه كقيمة في الـ state مش بـ [[throw]]، فيظهر تحت الخانة. وبنرجّع [[email]] اللي كتبه عشان الفورم بيعمل reset بعد كل action، والخانة ترجع بنفس الكلام بدل ما تتمسح.`,
            R`بنحاول نكلم السيرفر، ولو رمى error نمسكه تحت ونحوّله لرسالة بدل ما يطلع للـ error boundary ويشيل الصفحة.`,
            R`بيستنى طلب الاشتراك يخلص. وطول ما احنا مستنيين، [[isPending]] و [[pending]] بتاع الزرار قيمتهم [[true]].`,
            R`نجح: مفيش خطأ، و [[saved]] فيه الإيميل عشان رسالة النجاح، و [[email]] فاضي فالـ reset يفضّي الخانة للاشتراك الجاي.`,
            R`لو [[subscribe]] رمت (السيرفر واقع أو النت قطع) بنيجي هنا. من غير اسم متغير بعد [[catch]] لأننا مش هنستخدم الـ error نفسه.`,
            R`رسالة للمستخدم، والإيميل يفضل في الخانة عشان يدوس Save تاني من غير ما يكتبه من الأول.`,
            R`قفلة الـ [[catch]].`,
            R`التاني لـ [[useActionState]] هو الـ state الأولى قبل أي إرسال: مفيش خطأ ولا نجاح، والخانة فاضية.`,
            R`بداية الـ JSX. القوس بيخلي الـ JSX ينفع يتكتب على كذا سطر من غير ما JS يحط [[;]] بعد [[return]] لوحده ويرجّع [[undefined]].`,
            R`بنحط [[formAction]] على [[action]] بتاع الفورم، و React بيمنع الـ reload لوحده، ويجمع الخانات في [[FormData]]، وينادي الـ action جوه transition. فمفيش [[onSubmit]] ولا [[preventDefault]]. وبعد ما الـ action تخلص React بيعمل reset للخانات الـ uncontrolled.`,
            R`[[name]] هو المفتاح اللي [[formData.get]] بتقرا بيه. الخانة uncontrolled ([[defaultValue]] مش [[value]])، فالمتصفح ماسك الكلام ومفيش re-render مع كل حرف، ولما الفورم يعمل reset بيرجّعها لـ [[state.email]] الجديدة. و [[aria-label]] اسم للخانة يقراه قارئ الشاشة، لأن مفيش label ظاهر.`,
            R`الزرار مترسوم جوه الـ [[<form>]]، فـ [[useFormStatus]] اللي جواه يقدر يشوف حالة الفورم ده.`,
            R`لو فيه خطأ بيتعرض: [[&&]] بترسم الـ [[<p>]] بس لو [[state.error]] نص مش فاضي. و [[role="alert"]] بيخلي قارئ الشاشة يقرا الرسالة أول ما تظهر.`,
            R`رسالة النجاح بتظهر لو فيه إيميل اتسجّل ومفيش إرسال جديد شغال، فمتفضلش ظاهرة وانت بتبعت تاني. و [[role="status"]] بيتقري بهدوء من غير ما يقاطع المستخدم.`,
            R`قفلة الفورم؛ أي خانة أو زرار جواه بيتبعت معاه وبيشوف حالته.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[NewsletterForm]].`,
            R`زرار like بيزوّد الرقم على الشاشة فورًا قبل ما السيرفر يرد. [[likes]] القيمة الحقيقية من الأب، و [[onLike]] الطلب اللي بيسجّل الـ like.`,
            R`[[optimisticLikes]] هي اللي بنعرضها: في العادي بتساوي [[likes]]، ووقت الـ action بتبقى [[likes]] زائد كل اللي اتضاف بـ [[addOptimistic]]، والدالة التانية بتقول إزاي يتطبّق التعديل. أول ما الـ action تخلص القيمة المتفائلة بتتشال وترجع [[likes]]، فلو الأب محدّثش [[likes]] الرقم بيرجع زي ما كان.`,
            R`الـ action اللي هتتحط على الفورم. [[addOptimistic]] لازم يتنادى جوه action أو transition، وده متحقق هنا لأن React بينادي أي دالة على [[<form action>]] جوه transition.`,
            R`بيزوّد 1 على الشاشة فورًا من غير ما يستنى الشبكة، فالضغطة تحس إنها سريعة.`,
            R`بيبعت الطلب ويستنى، وطول ما هو شغال الرقم المتفائل ظاهر. لما يخلص القيمة المتفائلة بتتشال، فالمفروض الأب يكون حدّث [[likes]] بالرقم الجديد (من الكاش أو الـ state)، وإلا الرقم يرجع للقديم.`,
            R`قفلة [[likeAction]].`,
            R`فورم صغير فيه زرار بس: الضغطة بتبعت الفورم، فـ React ينادي [[likeAction]] جوه transition، وده اللي بيخلي [[useOptimistic]] يشتغل. والزرار بيعرض [[optimisticLikes]] مش [[likes]].`,
            R`قفلة [[LikeButton]].`,
          ],
          sol: R`«bad»: رسالة «Enter a valid email» والنص «bad» فاضل في الخانة. إيميل سليم: الزرار «Saving...» ومقفول ثانيتين، وبعدين «Subscribed a@b.com» والخانة فاضية. من غير [[defaultValue={state.email}]]: الخطأ بيظهر والخانة بتتمسح، لأن React بتعمل reset بعد أي action خلصت.

LikeButton: الرقم بيبقى ♥ 11 فورًا. لو onLike فشلت (والأب مزوّدش)، بيرجع ♥ 10 لوحده لما الـ promise تخلص. لو نجحت والأب زوّد، بيفضل 11. (الاتنين متجرّبين في اختبار بـ user-event.)`,
          solCode: R`function LikeHost() {
  const [likes, setLikes] = useState(10)
  const attempt = useRef(0)
  async function onLike() {
    await new Promise(r => setTimeout(r, 1000))
    attempt.current++
    if (attempt.current % 2 === 1) return // فشل: مفيش تحديث
    setLikes(l => l + 1)
  }
  return <LikeButton likes={likes} onLike={onLike} />
}
<NewsletterForm subscribe={() => new Promise(r => setTimeout(r, 2000))} />`
        }
      ]
    }
]);
