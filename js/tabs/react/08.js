// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "نفس الـ effect بعقل: memo، وقيم قديمة، و effects ملهاش لازمة",
      l: 1,
      n: "هتشيل الـ effect الزيادة، وتقلل الـ dependencies بتغيير الكود مش بتسكيت الـ linter، وتستخدم memo لما القياس يقول.",
      items: [
        {
          cmd: "useMemo و useCallback",
          title: "احفظ نتيجة حساب أو دالة بين الـ renders",
          learn: R`تقيس حساب وقت الرسم، وتقرر يستاهل [[useMemo]] ولا لأ، وتعرف ليه الحساب بيتعاد مع إنك لفّيته، وتثبّت دالة بـ [[useCallback]] من غير ما تقف على قيمة قديمة.`,
          out: R`صفحة بتدوّر في ٥٠ ألف حجز، والكتابة في خانة تانية مبقتش بتدفع تمن البحث.`,
          pre: [{ to: "react/dependency array", why: R`نفس الـ array، ونفس المقارنة` }, { to: "react/derived state", why: R`القيمة بتتحسب وقت الرسم` }, { to: "react/immutable updates", why: R`نفس الـ array ولا واحدة جديدة` }],
          desc: R`كل رسمة بتعيد كل حساب في الـ component، وغالبًا ده رخيص ومش محتاج حاجة. لما تقيس وتلاقي حساب تقيل، [[useMemo]] بيحفظ ناتجه لحد ما اللي بيقراه يتغير، و [[useCallback]] بيعمل نفس الحاجة لدالة.`,
          example: R`import { useCallback, useMemo, useState } from 'react'
import { bookings, search } from './bookings'

export default function Bookings() {
  const [query, setQuery] = useState('سلمى')
  const [picked, setPicked] = useState([])

  const found = useMemo(() => {
    console.log('بحث', query)
    return search(bookings, query)
  }, [query])

  const handlePick = useCallback(id => {
    setPicked(old => [...old, id])
  }, [])

  return (
    <main>
      <input aria-label="دوّر" value={query} onChange={e => setQuery(e.target.value)} />
      <button onClick={() => handlePick(found[0].id)}>علّم الأول</button>
      <p>{found.length} حجز، متعلّم {picked.length}</p>
    </main>
  )
}
//// bookings.js
const names = ['سلمى حسن', 'كريم فؤاد', 'هبة عادل', 'سلمى سامي']

export const bookings = names.map((name, i) => ({ id: i + 1, name }))

export function search(list, query) {
  return list.filter(b => b.name.includes(query))
}`,
          try: R`امسح [[[query]]] من [[useMemo]] خالص (سيبها [[})]])، ودوس «علّم الأول» ٣ مرات. وبعدها رجّعها ودوس تاني. كام «بحث» في كل مرة؟`,
          flag: "script",
          deep: {
            why: R`الحساب وقت الرسم أبسط حل وأصدق حل (درس «derived state»). عيبه الوحيد إنه بيتعاد مع رسمات ملهاش علاقة بيه. لو تقيل، الكتابة في خانة جنبه بتتقّل.`,
            how: R`React بتخزّن مع الـ component آخر ناتج وآخر dependencies. الرسمة الجاية: كل خانة زي اللي فاتت بـ [[Object.is]]؟ خد المحفوظ. واحدة اتغيرت؟ احسب واحفظ.`,
            when: R`حساب قسته ولقيته تقيل، أو قيمة رايحة لـ component ملفوف في [[memo]] (الدرس الجاي: «React.memo»)، أو قيمة أو دالة بيقراها hook تاني.`,
            mistakes: R`object جديد في الـ array (قسم ٣). وأقواس [[{]] من غير [[return]] (قسم ٤). و useCallback بيقرا الـ state اللي هيغيّرها (قسم ٥).`
          },
          teach: R`## المشكلة: الملاحظة بتدفع تمن البحث

سجل فيه ٥٠ ألف حجز، وجنبه خانة ملاحظة ملهاش علاقة بالبحث. اكتب كلمة في **الملاحظة** وبص على الـ Console:

~~~react 190 App.jsx
import { useState } from 'react'
import { bookings, search } from './bookings'
import { timed } from './timed'

export default function App() {
  const [query, setQuery] = useState('سلمى')
  const [note, setNote] = useState('')
  const found = timed('بحث', () => search(bookings, query))

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <label>دوّر <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <h3>{found.length} حجز</h3>
      <p>الأول: {found[0]?.name}</p>
    </main>
  )
}
//// bookings.js
const names = ['سلمى حسن', 'كريم فؤاد', 'هبة عادل', 'أحمد سامي', 'منى السيد']

export const bookings = Array.from({ length: 50_000 }, (_, i) => ({
  id: i + 1,
  name: names[i % 5],
  minute: (i * 7919) % 1440,
}))

const simplify = text => text.trim().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي')

export function search(list, query) {
  const wanted = simplify(query)
  return list.filter(b => simplify(b.name).includes(wanted)).sort((a, b) => a.minute - b.minute)
}
//// timed.js helper
export function timed(name, work) {
  const start = performance.now()
  const result = work()
  console.log(name + ': ' + (performance.now() - start).toFixed(1) + 'ms')
  return result
}
~~~

[[timed]] بتشغّل الدالة، وتطبع خدت كام، وترجّع ناتجها. كل حرف في الملاحظة رسمة، وكل رسمة بتدوّر في ٥٠ ألف من الأول عشان تطلّع نفس الناتج.

---

## ١. [[useMemo]]: الحساب المحفوظ

~~~jsx
const found = useMemo(
  () => timed('بحث', () => search(bookings, query)),
  [query]
)
~~~

- **الأولى دالة** من غير parameters، بترجّع القيمة. React بتناديها وقت الرسم، فلازم تكون حساب بس.
- **التانية الـ array** اللي عرفتها مع [[useEffect]]: كل اللي الدالة بتقراه.

زوّد [[useMemo]] في الـ [[import]]، وحطها في الصندوق، واكتب في الملاحظة تاني: الـ Console ساكت. اكتب في «دوّر»: الحساب رجع، لأن [[query]] اتغيرت.

---

## ٢. يستاهل ولا لأ؟ قيس

كتبنا ١٠ حروف في الملاحظة، وده زمن البحث في كل حرف على جهازنا (Chrome 159):

| | من غير useMemo | معاها |
|---|---|---|
| ٥٠ ألف حجز | ١٩ لـ ٢٢ms | مبيتحسبش |
| نفسهم، والمعالج مبطّأ ٤ مرات | ٩٠ لـ ١١٠ms | مبيتحسبش |
| ٥٠ حجز | ٠ لـ ٠٫١ms | مكسبتش حاجة |

رقمك هيبقى غير كده. اللي ثابت الفرق بين الصفوف: مع ٥٠، إنت زوّدت سطور على حاجة ببلاش.

في مشروعك قيس بـ [[console.time('بحث')]] قبل السطر و [[console.timeEnd('بحث')]] بعده. الوثائق بتقترح ١ms أو أكتر كبداية تستاهل التجربة، وغالبًا مش هتوصلها من غير آلاف العناصر. وقيس على جهاز زي بتاع المستخدم، أو من تاب Performance: اختيار CPU throttling. والرقم الدقيق من نسخة الـ build.

> أول رسمة مبتتسرّعش. الحفظ بيوفّر اللي بعدها بس.

---

## ٣. لفّيته ولسه بيتعاد مع كل رسمة

سببين. الأول إنك نسيت الـ array: من غيرها بيتحسب كل مرة. والتاني قيمة **جديدة كل رسمة** جواها. اكتب في الملاحظة:

~~~react 150 App.jsx
import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query] = useState('سلمى')
  const [note, setNote] = useState('')
  const options = { query, limit: 1 }
  const found = useMemo(() => search(options), [options])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>{found.join('، ')}</p>
    </main>
  )
}
//// bookings.js helper
const names = ['سلمى حسن', 'كريم فؤاد', 'سلمى سامي']
let count = 0

export function search({ query, limit }) {
  console.log('بحث رقم', ++count)
  return names.filter(name => name.includes(query)).slice(0, limit)
}
~~~

[[options]] object جديد مع كل رسمة، زي ما شفت في «dependency array»، فالـ memo هنا زينة. والـ lint بيقولها:

~~~text ESLint، قاعدة react-hooks/exhaustive-deps
The 'options' object makes the dependencies of useMemo Hook (at line 8) change on every render. Move it inside the useMemo callback. Alternatively, wrap the initialization of 'options' in its own useMemo() Hook.
~~~

الحل الأول أبسط: اعمل الـ object جوه الدالة، والـ array تبقى [[[query]]]. ولو محتاجه برّه كمان، لفّه هو في [[useMemo]] لوحده، والاتنين يفضلوا ماسكين في بعض.

### الحساب بيتعمل مرتين في التطوير

ده [[<StrictMode>]]: بينادي دالة [[useMemo]] مرتين ويرمي ناتج منهم، زي ما بيعمل مع الـ component. لو العدد في الشاشة اتضاعف، يبقى الدالة بتعدّل حاجة موجودة قبلها، زي [[list.push(...)]] على prop. عدّل في array إنت عاملها جوه الدالة بس.

---

## ٤. الـ object طلع [[undefined]]

~~~react 100 App.jsx
import { useMemo, useState } from 'react'

export default function App() {
  const [query] = useState('سلمى')
  const options = useMemo(() => {
    text: query
  }, [query])

  return <p>options: {String(options)}</p>
}
~~~

[[{]] بعد السهم بتبدأ **جسم الدالة**، مش object. فـ [[text:]] بقت اسم لسطر، ومفيش [[return]]. ([[({ … })]] بتصلّحها، بس قوس واحد يتمسح وترجع تاني. اكتب [[return { text: query }]] صريحة.)

### useMemo عشان تعمل حاجة، مش عشان تحسب

~~~jsx
useMemo(() => {
  sendVisit(branch) // غلط
}, [branch])
~~~

دي مش قيمة. لو سببها دوسة، مكانها دالة الدوسة. ولو سببها إن الشاشة ظاهرة، مكانها [[useEffect]].

### الـ lint بيمسك الاتنين، بعد سطر منك

صفحة قاعدة [[use-memo]] بتقول إنها بتمسك الـ [[return]] الناقصة. في 7.1.1 دي بقت قاعدة لوحدها ومقفولة. افتحها في [[eslint.config.js]]:

~~~js
rules: { 'react-hooks/void-use-memo': 'error' },
~~~

~~~text
Error: useMemo() callbacks must return a value
~~~

---

## ٥. [[useCallback]]: الدالة نفسها

الدوال كمان بتتعمل من جديد مع كل رسمة. ده رخيص، ومبيفرقش غير لما حد **بيقارنها**: effect بيقراها، أو component ملفوف في [[memo]]. هنا effect لكل دالة بيقول لما تتغير. اكتب ٣ حروف، وبعدها دوس «زوّد»:

~~~react 190 App.jsx
import { useCallback, useEffect, useState } from 'react'

export default function App() {
  const [names, setNames] = useState(['سلمى'])
  const [note, setNote] = useState('')

  const plain = () => setNames([...names, 'زائر'])
  const withNames = useCallback(() => setNames([...names, 'زائر']), [names])
  const withUpdater = useCallback(() => setNames(old => [...old, 'زائر']), [])

  useEffect(() => console.log('plain جديدة'), [plain])
  useEffect(() => console.log('withNames جديدة'), [withNames])
  useEffect(() => console.log('withUpdater جديدة'), [withUpdater])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={withUpdater}>زوّد</button>
      <p>{names.join('، ')}</p>
    </main>
  )
}
~~~

| | الظهور | ٣ حروف | «زوّد» | المجموع |
|---|---|---|---|---|
| [[plain]] | ١ | ٣ | ١ | ٥ |
| [[withNames]] | ١ | ٠ | ١ | ٢ |
| [[withUpdater]] | ١ | ٠ | ٠ | ١ |

- [[useCallback(fn, deps)]] هي [[useMemo(() => fn, deps)]] مكتوبة أقصر: بتحفظ الدالة، ومبتناديهاش.
- **دالة بتقرا الـ state عشان تحسب اللي بعدها؟** ابعت updater، والـ state تخرج من الـ array.
- نسيت الـ array؟ دالة جديدة كل مرة، زي [[plain]].

---

## ٦. قيمة بيقراها effect

object أو دالة الـ effect بيقراهم، فالخط بيتقفل ويتفتح مع كل حرف. الاتنين بيتحلّوا بالحفظ:

~~~jsx
const options = useMemo(() => {
  return { branch, sound: true }
}, [branch])

useEffect(() => {
  const close = openLine(options)
  return () => close()
}, [options])
~~~

ونفس الشكل لدالة بـ [[useCallback]]. بس قبلها اسأل: حد تاني محتاجها؟ لأ: اعملها **جوه** الـ effect، والـ array تبقى [[[branch]]]. سطور أقل، ومش معتمد على حاجة محفوظة.

---

## ٧. محتاجها لكل صف في [[map]]

الـ hook جوه loop ممنوع. اعمل component للصف، وحطها فيه:

~~~jsx
function Report({ branch }) {
  const total = useMemo(() => countAll(branch.days), [branch])
  return <li>{branch.name}: {total}</li>
}
// وفي الأب: branches.map(b => <Report key={b.id} branch={b} />)
~~~

كل صف بقى ليه المحفوظ بتاعه. ولو لفّيت [[Report]] كله في [[memo]]، مش محتاج [[useMemo]] جواه: الصف كله هيتخطى. ده الدرس الجاي.

---

## الخلاصة

- احسب وقت الرسم. تقيل بالقياس؟ [[useMemo]].
- بيتعاد مع كل رسمة؟ فيه قيمة جديدة في الـ array.
- [[useCallback]] مالهاش لازمة لو محدش بيقارن الدالة.

---

## للرجوع: تلفّ كل حاجة؟ والتوقيع

### تحطهم في كل حتة؟

الوثائق: مفيش ضرر كبير، وفيه فرق بتلفّ كل حاجة. التمن كود أصعب في القراية، وقيمة واحدة «جديدة دايمًا» بتضيّع الباقي. وغالبًا هتستغنى عنهم لو:

1. اللي بيلفّ غيره بياخده [[children]].
2. الـ state قريبة من اللي محتاجها، مش في أول الشجرة.
3. الرسم حساب بس. لو رسمة زيادة بتبوّظ حاجة، صلّح الباج، متخبّيهوش بـ memo.
4. مفيش effects بتغيّر state من غير لازمة.
5. الـ effects مبتقراش objects ودوال من برّه.

موقع بيبدّل صفحات كاملة نادرًا ما يحتاجهم. برنامج رسم بيتحرك فيه كل بكسل، محتاجهم أكتر.

### [[useMemo(calculateValue, dependencies)]]

بيرجّع الناتج المحفوظ أو ناتج جديد. الدالة pure، من غير parameters، ومش [[async]]: الـ lint بيرفض الاتنين. والـ array بتتكتب في مكانها، وعددها ثابت.

### [[useCallback(fn, dependencies)]]

بيرجّع الدالة اللي بعتّها، أو القديمة لو مفيش حاجة اتغيرت. الدالة الجديدة بتتعمل في الحالتين، React بس بتتجاهلها. والاتنين hooks: في أول الـ component.

### React ممكن ترمي المحفوظ

مبتعملش ده من غير سبب. الأسباب دلوقتي: عدّلت ملف الـ component وإنت شغال، أو الـ component وقف يستنى بيانات وهو بيظهر أول مرة (جربناها: الحساب اتعاد لما البيانات وصلت). والوثائق سايبة الباب لأسباب تانية. فالكود لازم يشتغل صح من غيرهم. حاجة **لازم** تفضل هي هي: state أو ref.

### و React Compiler؟

أداة وقت الـ build بتحفظ القيم والدوال لوحدها، فالكتابة بالإيد بتقل. لها وحدة باسمها، ومشروعك لسه من غيرها.`,
          lines: [
            R`هات التلاتة.`,
            R`السجل ودالة البحث.`,
            R`صفحة البحث.`,
            R`كلمة البحث.`,
            R`أرقام اللي اتعلّموا.`,
            R`احفظ ناتج اللي جوه.`,
            R`علامة تعدّ بيها.`,
            R`[[return]] صريحة.`,
            R`عيده لما [[query]] تتغير بس.`,
            R`دالة ثابتة، بتاخد رقم.`,
            R`updater: مبتقراش [[picked]].`,
            R`فالـ array فاضية بصدق.`,
            R`الشكل.`,
            R`العنصر الأب.`,
            R`كل حرف هنا بحث جديد.`,
            R`رسمة من غير بحث.`,
            R`الاتنين من نفس الرسمة.`,
            R`قفلة [[main]].`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`,
            R`٤ أسامي للتجربة.`,
            R`كل اسم معاه رقم.`,
            R`بترجّع array جديدة كل مرة.`,
            R`اللي اسمه فيه الكلمة.`,
            R`قفلة الدالة.`
          ],
          practice: [
            { lvl: "سريع", t: R`**كام مرة لكل حرف؟** الصفحة فتحت، وكتبت ٣ حروف في الملاحظة، ودوست «يوم» مرة. اكتب عدد مرات أ و ب و ج و د قبل ما تشغّل. (من قسم ١ و ٣)

~~~jsx App.jsx
const [day, setDay] = useState(1)
const [note, setNote] = useState('')
const filter = { day }

const a = useMemo(() => count('أ'), [])
const b = useMemo(() => count('ب'), [day])
const c = useMemo(() => count('ج'), [filter])
const d = useMemo(() => count('د'), [filter.day])
~~~`,
              done: R`٤ أرقام، ومعاهم ليه «د» مش زي «ج».`,
              sol: R`~~~react 170 اكتب ٣ حروف، وبعدها دوس App.jsx
import { useMemo, useState } from 'react'

function count(name) {
  console.log(name)
  return name
}

export default function App() {
  const [day, setDay] = useState(1)
  const [note, setNote] = useState('')
  const filter = { day }

  const a = useMemo(() => count('أ'), [])
  const b = useMemo(() => count('ب'), [day])
  const c = useMemo(() => count('ج'), [filter])
  const d = useMemo(() => count('د'), [filter.day])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setDay(day + 1)}>يوم {day}</button>
      <p>{a} {b} {c} {d}</p>
    </main>
  )
}
~~~

| | الظهور | ٣ حروف | «يوم» | المجموع |
|---|---|---|---|---|
| أ | ١ | ٠ | ٠ | ١ |
| ب | ١ | ٠ | ١ | ٢ |
| ج | ١ | ٣ | ١ | ٥ |
| د | ١ | ٠ | ١ | ٢ |

«ج» بتقارن الـ object نفسه، وهو جديد كل رسمة. «د» بتقارن الرقم اللي جواه.

**الغلطة الشائعة:** «[[filter]] فيها نفس [[day]]، يبقى زي بعض». المقارنة مش بتبص جوه الـ object.` },
            { lvl: "تطبيق", t: R`**useMemo موجودة ومش شغالة:** البحث بيتعاد مع كل حرف في الملاحظة. وقّف ده، والبحث و«مستعجل بس» يفضلوا شغالين. [[bookings.js]] زي ما هو. (من قسم ٣)`,
              done: R`سطر كامل في الملاحظة من غير ولا بحث جديد، و«مستعجل بس» بتجيب ناتجها من أول رسمة.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const options = { query, urgent }
  const found = useMemo(() => search(options), [options])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}`,
                checks: [
                  { say: R`٦ حروف في الملاحظة: ولا بحث زيادة`, run: R`const { calls } = exports('bookings'), n = calls.length; await type($$('main input')[0], 'صيام٦'); return n > 0 && calls.length === n && $$('main input')[0].value === 'صيام٦'` },
                  { say: R`«دوّر» بتجيب المطابق`, run: R`await type('main input[type=search]', 'سلمى'); if ($$('main li').length !== 2) return false; await type('main input[type=search]', 'كريم'); return $$('main li').length === 1 && text('main li').includes('كريم')` },
                  { say: R`«مستعجل بس» رايح جاي`, run: R`await click('main input[type=checkbox]'); if ($$('main li').length !== 2) return false; await click('main input[type=checkbox]'); return $$('main li').length === 3` },
                  { say: R`والناتج محسوب وقت الرسم: رسمة واحدة لكل تغيير`, run: R`const n = renders('App'); await click('main input[type=checkbox]'); return $$('main li').length === 2 && renders('App') === n + 1` }
                ],
                bad: [
                  { why: "array فاضية: البحث واقف", code: R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const found = useMemo(() => {
    const options = { query, urgent }
    return search(options)
  }, [])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}` },
                  { why: "ناسي urgent", code: R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const found = useMemo(() => {
    const options = { query, urgent }
    return search(options)
  }, [query])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}` },
                  { why: "الـ object لسه برّه ولسه في الـ array", code: R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const options = { query, urgent }
  const found = useMemo(() => search(options), [options, query, urgent])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}` },
                  { why: "state و effect بدل الحساب: كل تغيير برسمتين", code: R`import { useEffect, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const [found, setFound] = useState([])
  useEffect(() => setFound(search({ query, urgent })), [query, urgent])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}` }
                ],
                also: [R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const options = useMemo(() => ({ query, urgent }), [query, urgent])
  const found = useMemo(() => search(options), [options])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}`,
                  R`import { useMemo, useState } from 'react'
import { search } from './bookings'

function Note() {
  const [note, setNote] = useState('')
  return <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
}

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)

  const found = useMemo(() => {
    const options = { query, urgent }
    return search(options)
  }, [query, urgent])

  return (
    <main>
      <Note />
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const found = useMemo(() => {
    const options = { query, urgent }
    return search(options)
  }, [query, urgent])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}
~~~

- الـ object اتعمل جوه الدالة، فالـ array بقى فيها نص و boolean، ودول بيتقارنوا بقيمتهم.
- **الغلطة الأولى:** تضيف [[query]] و [[urgent]] وتسيب [[options]] معاهم. خانة واحدة جديدة تكفي عشان الحساب يتعاد.
- **الغلطة التانية:** [[[]]]: الملاحظة بقت ببلاش، والبحث مات معاها.
- فيه حل تاني من غير ما تلمس الـ memo: الملاحظة في component لوحدها، فـ [[App]] مبتترسمش أصلًا. مقبول هنا.` },
            { lvl: "تطبيق", t: R`**«NaN جنيه»، واشتراك اتبعت من غير ما حد يدوس:** [[useMemo]] مرتين هنا، ومرة بترجّع [[undefined]]، ومرة بتبعت للسيرفر. صلّح الاتنين. (من قسم ٤)`,
              done: R`الصفحة بتفتح على 300 ومن غير ولا إرسال. أول دوسة: 240، وإرسال واحد.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    percent: isVip ? 20 : 0
  }, [isVip])

  useMemo(() => {
    saveVip(isVip)
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
  }

  return (
    <main>
      <h3>{price - (price * offer?.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}`,
                checks: [
                  { say: R`السعر من غير اشتراك 300`, run: R`return text('main h3').includes('300')` },
                  { say: R`ومع الاشتراك 240، ورايح جاي`, run: R`await click('main button'); if (!text('main h3').includes('240')) return false; await click('main button'); return text('main h3').includes('300')` },
                  { say: R`سعر تاني: 500 بيبقى 400`, run: R`const p = await render('Price', { price: 500 }); if (!text(p).includes('500')) return false; await click([...$$('button')].at(-1)); return $$('h3').at(-1).textContent.includes('400')` },
                  { say: R`الصفحة فتحت: مفيش إرسال`, run: R`const { saved } = exports('server'); return !!$('main h3') && saved.length === 0` },
                  { say: R`كل دوسة إرسال واحد بالحالة الجديدة`, run: R`const { saved } = exports('server'); saved.length = 0; await click('main button'); if (saved.join() !== 'true') return false; await click('main button'); return saved.join() === 'true,false'` }
                ],
                bad: [
                  { why: "return صح، والإرسال لسه في useMemo", code: R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
  }

  useMemo(() => {
    saveVip(isVip)
  }, [isVip])

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` },
                  { why: "الإرسال اتنقل effect: بيتبعت أول ما الصفحة تفتح", code: R`import { useEffect, useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
  }

  useEffect(() => {
    saveVip(isVip)
  }, [isVip])

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` },
                  { why: "بيبعت الحالة القديمة", code: R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
    saveVip(isVip)
  }

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` },
                  { why: "الخصم اتكتب من غير return", code: R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    ({ percent: isVip ? 20 : 0 })
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
    saveVip(!isVip)
  }

  return (
    <main>
      <h3>{price - (price * (offer?.percent ?? 0)) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` }
                ],
                also: [R`import { useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const percent = isVip ? 20 : 0

  function handleVip() {
    setIsVip(!isVip)
    saveVip(!isVip)
  }

  return (
    <main>
      <h3>{price - (price * percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}`,
                  R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    const next = !isVip
    saveVip(next)
    setIsVip(next)
  }

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
    saveVip(!isVip)
  }

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}
~~~

- [[{ percent: … }]] بعد السهم كانت جسم دالة. [[return { … }]] صريحة بتقفل الباب ده.
- الإرسال سببه الدوسة، فمكانه [[handleVip]]. و [[!isVip]] لأن [[isVip]] جوه الدالة لسه القديمة.
- **الغلطة الشائعة:** تنقل الإرسال لـ [[useEffect]]. الصفحة هتبعت «مش مشترك» كل ما حد يفتحها.
- والحساب هنا رقم صغير: [[const percent = isVip ? 20 : 0]] من غير [[useMemo]] أحسن حل.` },
            { lvl: "تطبيق", t: R`**الخط بيتقفل مع كل نداء:** [[Hall]] بتفتح خط بالدالة اللي [[App]] بيبعتها، والدالة جديدة كل رسمة. ثبّتها، ومتلمسش [[Hall]] ولا [[hall.js]]. (من قسم ٥)`,
              done: R`نداءات وملاحظات، ونفس الخط لسه مفتوح، ومفيش اسم ضاع.`,
              work: { react: true, h: 190, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  function handleCall(name) {
    setNames([...names, name])
  }

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}`,
                checks: [
                  { say: R`ملاحظة من ٥ حروف: نفس الخط`, run: R`const { lines } = exports('hall'), id = lines[0]?.id; await type('main input', 'صيام8'); return lines.length === 1 && lines[0].id === id` },
                  { say: R`٣ نداءات بينهم رسمة: نفس الخط، والتلات أسامي`, run: R`const { lines, call } = exports('hall'), id = lines[0]?.id; for (const n of ['سلمى', 'كريم', 'هبة']) { call(n); if (!await until(() => text('main').includes(n))) return false } return lines.length === 1 && lines[0].id === id && ['سلمى', 'كريم', 'هبة'].every(n => text('main').includes(n))` },
                  { say: R`نداءين في نفس اللحظة: الاتنين باينين`, run: R`const { call } = exports('hall'); call('منى'); call('سامي'); return await until(() => text('main').includes('منى') && text('main').includes('سامي'))` }
                ],
                bad: [
                  { why: "names في الـ array: كل نداء خط جديد", code: R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames([...names, name])
  }, [names])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}` },
                  { why: "array فاضية بقيمة قديمة: كل اسم بيمسح اللي قبله", code: R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames([...names, name])
  }, [])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}` },
                  { why: "useCallback من غير array", code: R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames(old => [...old, name])
  })

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}` },
                  { why: "updater من غير useCallback: الملاحظة بتقفل الخط", code: R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = name => {
    setNames(old => [...old, name])
  }

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}` }
                ],
                also: [R`import { useEffect, useMemo, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useMemo(() => name => setNames(old => [...old, name]), [])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}`,
                  R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames(prev => prev.concat(name))
  }, [])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames(old => [...old, name])
  }, [])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}
~~~

- الخطوتين لازم مع بعض: [[useCallback]] بتحفظ، والـ updater بيخلّي الـ array فاضية بصدق.
- **الغلطة الأولى:** [[useCallback]] ومعاها [[[names]]]. الملاحظة اتحلّت، وكل نداء لسه بيقفل الخط.
- **الغلطة التانية:** [[[]]] مع [[[...names, name]]]. الخط ثابت، وكل نداء بيمسح اللي قبله، لأن [[names]] فاضية من أول رسمة.
- [[Hall]] بتقارن الدالة في الـ array بتاعتها. من غيرها [[useCallback]] مكانتش هتفرق.` },
            { lvl: "تحدي", t: R`**ملاحظة بتعيد كل التقارير:** الجمع هنا سريع عشان التجربة، وفي الحقيقة سنة كاملة لكل فرع. الملاحظة متعيدش ولا تقرير، ويوم جديد لفرع يعيد تقرير الفرع ده بس. [[report.js]] زي ما هو. (من قسم ٧)`,
              done: R`الـ Console ساكت مع الملاحظة، وبيقول اسم فرع واحد مع كل «يوم جديد».`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import { countAll, first } from './report'

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>
        {branches.map(b => (
          <li key={b.id}>
            {b.name}: <b>{countAll(b)}</b>{' '}
            <button onClick={() => handleAdd(b.id)}>يوم جديد</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}`,
                checks: [
                  { say: R`المجاميع: 35 و 15 و 21`, run: R`const rows = () => $$('main li').map(x => x.querySelector('b').textContent).join(); return rows() === '35,15,21'` },
                  { say: R`الملاحظة: ولا تقرير اتعاد`, run: R`const { counted } = exports('report'), n = counted.length; await type('main input', 'جرد'); return n > 0 && counted.length === n` },
                  { say: R`يوم جديد لورد: ورد بس اللي اتجمع`, run: R`const rows = () => $$('main li').map(x => x.querySelector('b').textContent).join(); const { counted } = exports('report'); counted.length = 0; await click($$('main li button')[1]); return rows() === '35,25,21' && counted.length > 0 && counted.every(id => id === 'ward')` },
                  { say: R`ومرتين للنخيل: 55، والباقي زي ما هو`, run: R`const rows = () => $$('main li').map(x => x.querySelector('b').textContent).join(); const { counted } = exports('report'); counted.length = 0; await click($$('main li button')[0]); await click($$('main li button')[0]); return rows() === '55,15,21' && counted.every(id => id === 'nakheel')` }
                ],
                bad: [
                  { why: "useMemo واحدة حوالين القايمة كلها: فرع واحد بيعيد التلاتة", code: R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const total = useMemo(() => countAll(branch), [branch])
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  const totals = useMemo(() => branches.map(b => countAll(b)), [branches])

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map((b, i) => <li key={b.id}>{b.name}: <b>{totals[i]}</b> <button onClick={() => handleAdd(b.id)}>يوم جديد</button></li>)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}` },
                  { why: "component للصف من غير حفظ", code: R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const total = countAll(branch)
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}` },
                  { why: "بيعتمد على الـ id: الجمع مبيتحدّثش", code: R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const total = useMemo(() => countAll(branch), [branch.id])
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}` },
                  { why: "المجموع state ابتدائية: مبيتحدّثش", code: R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const [total] = useState(() => countAll(branch))
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}` }
                ],
                also: [R`import { memo, useCallback, useState } from 'react'
import { countAll, first } from './report'

const Branch = memo(function Branch({ branch, onAdd }) {
  const total = countAll(branch)
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
})

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  const handleAdd = useCallback(id => {
    setBranches(old => old.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }, [])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}`,
                  R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Total({ branch }) {
  const total = useMemo(() => countAll(branch), [branch])
  return <b>{total}</b>
}

function Branch({ branch, onAdd }) {
  return (
    <li>
      {branch.name}: <Total branch={branch} />{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const total = useMemo(() => countAll(branch), [branch])
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}
~~~

- الـ hook جوه [[map]] ممنوع، فالصف بقى component وليه [[useMemo]] بتاعته.
- **ليه التلاتة مبيتعادوش مع «يوم جديد»؟** [[handleAdd]] بتعمل object جديد للفرع ده بس، والباقيين نفس الـ objects. لو كتبت [[{ ...b }]] للكل، الحفظ كله راح.
- **الغلطة الشائعة:** [[useMemo]] واحدة على [[branches]] كلها. الملاحظة اتحلّت، بس يوم واحد في فرع بيعيد جمع التلاتة.
- [[[branch.id]]] بتقف على المجموع القديم: الـ id مبيتغيرش لما الأيام تزيد، والـ lint بيقولها.` },
            { lvl: "تحدي", t: R`**قيس قبل ما تلف:** التلات حسابات دول في صفحة فيها ألف حجز. كل واحد [[timed]] حواليه. اكتب ١٠ حروف في الملاحظة، واكتب رقم كل حساب، وقرر: مين يستاهل [[useMemo]]؟ (من قسم ٢)

~~~jsx
const arrived = today.filter(b => b.hasArrived).length // 40 حجز
const names = bookings.map(b => b.name.trim()).sort() // ألف
const times = bookings.map(b => b.at.toLocaleTimeString('ar-EG')) // ألف
~~~`,
              done: R`٣ أرقام من جهازك، وقرار مكتوب قدام كل واحد.`,
              sol: R`~~~react 190 اكتب ١٠ حروف App.jsx
import { useState } from 'react'
import { timed } from './timed'

const day = new Date(2026, 0, 5)
const bookings = Array.from({ length: 1000 }, (_, i) => ({ id: i + 1, name: 'زائر ' + (i + 1), hasArrived: i % 3 === 0, at: new Date(day.getTime() + i * 60_000) }))
const today = bookings.slice(0, 40)

export default function App() {
  const [note, setNote] = useState('')
  const arrived = timed('وصلوا', () => today.filter(b => b.hasArrived).length)
  const names = timed('أسامي', () => bookings.map(b => b.name.trim()).sort())
  const times = timed('مواعيد', () => bookings.map(b => b.at.toLocaleTimeString('ar-EG')))
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>وصل {arrived} من {today.length}. أول اسم: {names[0]}، أول ميعاد: {times[0]}</p>
    </main>
  )
}
//// timed.js helper
export function timed(name, work) {
  const start = performance.now()
  const result = work()
  console.log(name + ': ' + (performance.now() - start).toFixed(1) + 'ms')
  return result
}
~~~

اللي طلع عندنا في كل حرف (نسخة التطوير والـ build زي بعض تقريبًا):

| | أول رسمة | بعدها | القرار |
|---|---|---|---|
| وصلوا | ٠٫١ms | ٠ | سيبه |
| أسامي | ٠٫٢ لـ ٠٫٣ms | ٠٫١ لـ ٠٫٤ms | سيبه |
| مواعيد | حوالي ٢٢ms | ١٫١ لـ ١٫٩ms | على الحد |

- التالت مش أطول من التاني، وأبطأ منه بمرات. مش العدد بس: **إيه اللي بيتعمل** لكل عنصر.
- ولو فيه مشكلة فيه، [[useMemo]] مش أول حل: الشاشة بتعرض ١٠ مواعيد، فاكتب الوقت للي ظاهر بس. وأول رسمة، اللي هي الأتقل، [[useMemo]] مبتلمسهاش.
- **الغلطة الشائعة:** تلف التلاتة «احتياطي». زوّدت ٣ arrays للمراجعة، وكسبت في واحد.` }
          ],
          sol: R`من غير الـ array: «بحث» مع كل ضغطة، يعني ٣ زيادة، و [[useMemo]] موجودة ومش بتعمل حاجة. ومعاها: ولا واحدة، لأن الضغطة بتغيّر [[picked]] والبحث مبيقراهاش. والـ lint بيقولك على الأولى: [[useMemo does nothing when called with only one argument]].`,
          ref: [{ t: "React: useMemo", url: "https://react.dev/reference/react/useMemo" }, { t: "React: useCallback", url: "https://react.dev/reference/react/useCallback" }, { t: "ESLint: use-memo", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/use-memo" }]
        },
        {
          cmd: "React.memo",
          title: "memo و referential equality: ليه الـ memo بتاعك مش شغال",
          desc: R`[[memo(Component)]] بيخلي الكومبوننت يتخطى الـ render لو كل الـ props زي القديمة بالظبط ([[Object.is]] لكل prop). الأرقام والنصوص بتتقارن بالقيمة، بس الـ objects والـ arrays والدوال بالمرجع: [[{ color: 'red' }]] مكتوبة في الـ JSX بتبقى object جديد كل render، فالـ memo بيشوفها «اتغيرت» ويرسم.

عشان memo يشتغل، كل prop مش primitive لازم مرجعها يفضل ثابت: متعرّفة برا الـ component، أو [[useMemo]] و [[useCallback]]، أو جاية من state. ومع React Compiler ده بيحصل لوحده (الدرس الجاي).`,
          example: R`const MemoWithObject = memo(function MemoWithObject({ style }: { style: { color: string } }) {
  return <p style={style}>obj</p>
})
const MemoWithFn = memo(function MemoWithFn({ onPick }: { onPick: () => void }) {
  return <button onClick={onPick}>pick</button>
})
const RED = { color: 'red' }
export function Parent() {
  const [count, setCount] = useState(0)
  const onPick = useCallback(() => console.log('pick'), [])
  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>count {count}</button>
      <MemoWithObject style={{ color: 'red' }} />
      <MemoWithObject style={RED} />
      <MemoWithFn onPick={onPick} />
      <MemoWithFn onPick={() => console.log('pick')} />
    </>
  )
}`,
          try: R`حط [[console.log]] في الاتنين، ودوس count. عد مين من الأربعة بيترسم. وبعدين افتح React DevTools > Profiler، اعمل Record ودوس، ودوس على أي component بيترسم: «Why did this render?» بتقول بالظبط أنهي prop اتغيرت (لازم تفعّل «Record why each component rendered» من الإعدادات).`,
          flag: "script",
          deep: {
            why: R`memo أشهر أداة أداء في React وأكتر واحدة بتتستخدم غلط: ناس بتلف component في memo وتبعتله [[onClick={() => ...}]]، فالـ memo بيقارن كل render ويلاقيها اتغيرت ويرسم برضه. يعني دفعت تمن المقارنة ومأخدتش حاجة. لازم تفهم الـ referential equality عشان تعرف ليه.`,
            how: R`[[memo(C)]] بيرجّع component جديد بيحتفظ بآخر props. في كل render للأب بيقارن كل prop بالقديمة بـ [[Object.is]] (shallow: مش بيدخل جوه الـ objects). لو كلها زي ما هي بيرجّع آخر ناتج من غير ما ينادي C. تقدر تبعت دالة مقارنة تانية [[memo(C, (prev, next) => ...)]] بس نادرًا ما ده فكرة كويسة.

في المثال: [[style={{ color: 'red' }}]] object جديد كل render فبيترسم. [[style={RED}]] ثابت لأنه متعرّف برا الـ component مرة واحدة، فبيتخطى. [[onPick]] من useCallback بـ [[[]]] نفس الدالة كل مرة، فبيتخطى. والـ arrow function في الـ JSX جديدة كل مرة، فبيترسم.

و [[children]] كمان prop: [[<Memoized><p>hi</p></Memoized>]] الـ [[<p>]] بيتعمل جديد كل render، فالـ memo مش هيشتغل. وأي context الـ component بيقراه بيعدّي الـ memo: لو قيمة الـ context اتغيرت بيرسم حتى لو الـ props زي ما هي.

memo بيستاهل لما: الكومبوننت تقيل فعلًا (list كبيرة، chart، محرر)، وبيعيد الرسم كتير بنفس الـ props، والـ props بسيطة أو تقدر تثبّتها. غير كده، المقارنة نفسها تكلفة، والكود بيبقى أصعب.`,
            when: R`بعد ما القياس (Profiler) يقول إن component معين بياخد وقت وبيترسم على الفاضي. وفي مشروع شغال بـ React Compiler، غالبًا مش هتكتب memo خالص.`,
            mistakes: R`memo على component بيستلم دالة arrow أو object أو array جديدة كل مرة. و memo على component صغير رخيص «احتياطي». و useCallback لدالة رايحة لـ [[<button>]] عادي (مش memo). و deep compare بـ [[JSON.stringify]] في دالة المقارنة: أبطأ من الـ render نفسه غالبًا. وتنسى إن الـ context بيعدّي memo. وسؤال انترفيو: «ليه component ملفوف في memo بيعيد الرسم؟» (prop مرجعها بيتغير، أو children، أو context، أو state جواه).`
          },
          teach: R`## الفكرة: memo بيقارن بالمرجع، مش بالشكل

المثال فيه component واحد بياخد object ([[MemoWithObject]]) وواحد بياخد دالة ([[MemoWithFn]])، الاتنين ملفوفين في [[memo]]، وكل واحد مرسوم مرتين: مرة بـ prop مرجعها ثابت، ومرة بـ prop بتتعمل جديدة كل render. نشوف مين الـ memo بتاعه بيشتغل.

اتشغّل في Vite 8.3 + React 19.3 (وضع التطوير) في Chrome headless، بالـ [[console.log]] اللي في الـ solCode، وضفنا prop اسمها [[tag]] لـ MemoWithFn عشان نعرف أنهي نسخة اللي اترسمت.

---

## ١. يعني إيه «زي القديمة»؟ [[Object.is]]

[[memo]] بيقارن كل prop بالقديمة بـ [[Object.is(a, b)]]. جرّبناها في Node:

~~~text Node
Object.is('same', 'same')                 true
Object.is(3, 3)                           true
Object.is({color:'red'}, {color:'red'})   false
Object.is(RED, RED)                       true
Object.is(() => 1, () => 1)               false
~~~

- النصوص والأرقام (primitives) بتتقارن بالقيمة.
- الـ objects والدوال بتتقارن بالمرجع: «هل ده نفس الـ object في الذاكرة؟». اتنين شكلهم واحد بس كل واحد اتعمل لوحده = مختلفين.

ده اللي اسمه **referential equality**.

---

## ٢. الـ components الملفوفة

~~~text المثال
const MemoWithObject = memo(function MemoWithObject({ style }: { style: { color: string } }) {
  return <p style={style}>obj</p>
})
~~~

- [[memo(...)]]: بياخد component ويرجّع component جديد بيفتكر آخر props. قبل أي render بيقارنهم، ولو كله زي ما هو بيرجّع آخر ناتج من غير ما ينادي الدالة.
- [[function MemoWithObject]]: دالة ليها اسم (مش arrow مجهولة)، عشان الاسم يظهر في React DevTools.
- [[{ style }: { style: { color: string } }]]: prop واحدة اسمها [[style]]، نوعها object فيه [[color]] نص.
- [[style={style}]]: الـ [[style]] في JSX بياخد object (مش نص CSS).

~~~text المثال
const MemoWithFn = memo(function MemoWithFn({ onPick }: { onPick: () => void }) {
  return <button onClick={onPick}>pick</button>
})
~~~

- [[() => void]]: نوع «دالة مبتاخدش حاجة ومبترجعش حاجة».

## ٣. الحاجات الثابتة

~~~text المثال
const RED = { color: 'red' }
~~~

متعرّف **برا** أي component، فبيتعمل مرة واحدة لما الملف يتحمّل، ومرجعه ثابت للأبد.

~~~text المثال
const onPick = useCallback(() => console.log('pick'), [])
~~~

- [[useCallback(fn, deps)]]: بيرجّع نفس الدالة في كل render طول ما الـ deps زي ما هي.
- [[[]]]: مفيش deps، فالدالة بتتعمل مرة واحدة وبتفضل هي هي.

## ٤. الأربع نسخ

~~~text المثال
<MemoWithObject style={{ color: 'red' }} />
<MemoWithObject style={RED} />
<MemoWithFn onPick={onPick} />
<MemoWithFn onPick={() => console.log('pick')} />
~~~

| السطر | الـ prop في كل render | الـ memo |
|---|---|---|
| [[style={{ color: 'red' }}]] | object جديد (القوس الخارجي للـ JSX، والداخلي object) | بيرسم |
| [[style={RED}]] | نفس الـ object | بيتخطى |
| [[onPick={onPick}]] | نفس الدالة من useCallback | بيتخطى |
| [[onPick={() => ...}]] | arrow جديدة | بيرسم |

---

## ٥. اللي حصل

~~~text الـ Console
render MemoWithObject inline
render MemoWithObject RED
render MemoWithFn useCallback
render MemoWithFn arrow
>> click count 0
render MemoWithObject inline
render MemoWithFn arrow
>> click count 1
render MemoWithObject inline
render MemoWithFn arrow
~~~

- أول ٤ سطور: الـ mount، كله بيترسم.
- مع كل دوسة: اتنين بس، اللي واخد object مكتوب في الـ JSX ([[inline]]) واللي واخد arrow. التانيين اتخطوا.
- [[style === RED ? 'RED' : 'inline']] في الـ solCode: بتقارن المرجع بـ [[===]] (زي Object.is هنا) عشان نعرف أنهي نسخة اللي بتطبع.

### نفس الكود بـ React Compiler

~~~text الـ Console (بالـ compiler)
>> click count 0
>> click count 1
~~~

ولا render: الـ compiler ثبّت الـ object والـ arrow لوحده (درس «React Compiler»).

---

## الخلاصة

- [[memo]] = مقارنة shallow لكل prop بـ [[Object.is]]، مش بيدخل جوه الـ objects.
- أي [[{...}]] أو [[[...]]] أو [[() => ...]] مكتوبة في الـ JSX = prop جديدة كل render = الـ memo بيرسم برضه.
- ثبّت المرجع: برا الـ component، أو [[useMemo]] / [[useCallback]]، أو state. أو سيب React Compiler يعملها.
- [[children]] prop برضه، و context بيعدّي الـ memo.`,
          lines: [
            R`[[memo]] بيلف الـ component فـ React تقارن الـ props الجديدة بالقديمة قبل ما ترسمه، ولو كلها نفس القيمة ([[Object.is]]) تتخطاه. الـ prop هنا object، وده اللي هيكشف المشكلة. والدالة ليها اسم عشان تظهر باسمها في React DevTools.`,
            R`بيحط الـ object كـ [[style]] على [[<p>]]. شكل الـ component نفسه مش مهم؛ المهم هل React هتعيد رسمه ولا لأ.`,
            R`قفلة الدالة وقفلة [[memo]].`,
            R`نفس الفكرة بس الـ prop دالة. الدوال في JavaScript objects برضه، فبتتقارن بالمرجع مش بالكود اللي جواها.`,
            R`بيدّي الدالة نفسها للزرار ([[onClick={onPick}]] مش [[onClick={onPick()}]])، فبتتنادى وقت الضغط بس مش وقت الرسم.`,
            R`قفلة الدالة وقفلة [[memo]] التاني.`,
            R`object متعرّف مرة واحدة برا أي component، فمرجعه ثابت للأبد: كل render بيبعت نفس الـ object بالظبط، فمقارنة [[memo]] تنجح.`,
            R`الأب اللي هنعيد رسمه بالزرار، ونشوف أنهي نسخة من الأربعة بتترسم معاه.`,
            R`state هدفها الوحيد إنها تتغير: كل [[setCount]] بتعيد تشغيل [[Parent]] من أولها، فأي object أو arrow مكتوبة جواها بتتعمل جديدة.`,
            R`[[useCallback]] بيرجّع نفس الدالة في كل render طالما الـ dependencies متغيرتش، والـ array هنا فاضية فمرجعها ثابت طول عمر الـ component. لو الدالة بتستخدم state أو props لازم تحطهم في الـ array، وإلا هتقرا قيم قديمة.`,
            R`بداية الـ JSX، وكل اللي جواه بيتحسب من جديد مع كل render للأب.`,
            R`Fragment بيلم الزرار والأربع نسخ من غير عنصر زيادة في الـ DOM.`,
            R`بيزوّد [[count]] بالـ updater، فـ [[Parent]] يعيد الرسم ونشوف مين تحته اترسم معاه (بالـ Profiler في React DevTools أو [[console.log]] جوه كل component).`,
            R`الأقواس الأولى معناها «JavaScript جوه JSX» والتانية object. الـ object ده بيتعمل جديد مع كل render للأب فمرجعه مختلف، و [[memo]] بيشوف prop اتغير ويرسم كل مرة؛ يعني الـ memo هنا شغال على الفاضي.`,
            R`نفس الـ object اللي برا الـ component في كل render، فـ [[Object.is]] بترجّع [[true]] والـ memo بيتخطى الرسم.`,
            R`الدالة اللي من [[useCallback]]، نفس المرجع كل render، فالـ memo بيتخطى.`,
            R`arrow مكتوبة جوه الـ JSX بتتعمل دالة جديدة مع كل render حتى لو الكود جواها هو هو، فالـ memo بيرسم كل مرة. ده أشهر سبب إن [[memo]] «مش شغال».`,
            R`قفلة الـ Fragment اللي لامم العناصر.`,
            R`قفلة قوس الـ JSX.`,
            R`قفلة [[Parent]].`,
          ],
          sol: R`مع كل دوسة count اتنين بس بيترسموا: [[MemoWithObject]] اللي واخد [[{{ color: 'red' }}]] مكتوب في الـ JSX، و [[MemoWithFn]] اللي واخد arrow function. التانيين (RED و onPick من useCallback) بيتخطوا.

في الـ Profiler، «Why did this render?» للأول بتقول «Props changed: (style)» وللتاني «Props changed: (onPick)»، ومع إن القيمة «هي هي» في عينك، المرجع جديد.

ولو شغّلت نفس الكود بـ React Compiler، الاتنين دول كمان هيتخطوا، لأن الـ compiler بيثبّت الـ object والـ arrow لوحده.`,
          solCode: R`const MemoWithObject = memo(function MemoWithObject({ style }: { style: { color: string } }) {
  console.log('render MemoWithObject', style === RED ? 'RED' : 'inline')
  return <p style={style}>obj</p>
})
const MemoWithFn = memo(function MemoWithFn({ onPick }: { onPick: () => void }) {
  console.log('render MemoWithFn')
  return <button onClick={onPick}>pick</button>
})
// بعد دوسة count:
// render MemoWithObject inline
// render MemoWithFn`
        },
        {
          cmd: "You Might Not Need an Effect",
          title: "أغلب الـ effects اللي بتكتبها ملهاش لازمة",
          desc: R`لو مفيش نظام برا React في الموضوع، غالبًا مش محتاج effect. تلات حالات بتتكرر: قيمة محسوبة من state (احسبها وقت الرسم)، وحاجة بتحصل بسبب ضغطة المستخدم (حطها في الـ handler)، و state لازم تتصفّر لما prop تتغير (استخدم [[key]]).

الـ effect بيشتغل بعد الرسم، فأي setState جواه معناها render زيادة، ولحظة الشاشة بتظهر فيها بقيمة قديمة. وكل effect زيادة مكان جديد للـ bugs.`,
          example: R`// غلط: state محسوبة و effect بيزامنها
const [visible, setVisible] = useState<Todo[]>([])
useEffect(() => setVisible(todos.filter(t => !t.done)), [todos])
// صح: احسبها وانت بترسم
const visibleTodos = todos.filter(t => !t.done)

// غلط: effect مستني state عشان يبعت الطلب
useEffect(() => { if (submitted) postOrder(cart) }, [submitted, cart])
// صح: ابعت في الـ handler نفسه، انت عارف السبب هناك
function handleBuy() { postOrder(cart) }

// غلط: effect يفضّي التعليق لما المستخدم يتغير
useEffect(() => setComment(''), [userId])
// صح: key جديد يعني component جديد بـ state فاضية
<Profile userId={userId} key={userId} />`,
          try: R`دوّر في أي مشروع عندك على [[useEffect]] جواه [[set]] بس ومفيش fetch ولا subscription. جرّب تشيله وتحسب القيمة وقت الرسم أو تنقله للـ handler.`,
          flag: "script",
          deep: {
            why: "الـ effect أداة للمزامنة مع حاجة برا React. لما تستخدمه كـ «لما X يتغير اعمل Y» جوه React نفسها، بتعمل سلسلة renders صعب تتتبعها، وبتلاقي الشاشة بتومض بقيم قديمة، والـ bug بيبقى «ساعات بيحصل».",
            how: R`الدورة في النسخة الغلط: render بـ visible القديمة، والشاشة تترسم بيها، وبعدين الـ effect يشتغل ويعمل setVisible، فـ render تاني بالصح. ولو فيه effect تاني معتمد على visible، سلسلة. النسخة الصح render واحد والقيمة صح من أوله.

الأحداث: لما الطلب يتبعت من effect مستني [[submitted]]، الكود بقى مش عارف ليه بيبعت. لو المستخدم رجع للصفحة والـ state لسه true، هيبعت تاني. في الـ handler انت عارف بالظبط إن المستخدم داس «اشتري»، فابعت هناك.

الـ reset بـ key: React بتعتبر [[<Profile key="1">]] و [[<Profile key="2">]] components مختلفين، فلما الـ key يتغير بتشيل القديم بكل الـ state اللي جواه وتعمل جديد. أنضف من effect بيصفّر كل state لوحدها.

وحالة كمان: لو الابن بيبلّغ الأب بتغيير، ناديه في نفس الـ handler اللي غيّر الـ state، مش في effect بيراقبها.

وفي مشروع حقيقي كان فيه hook للـ RTL فيه [[isRTL]] كـ state، و effect بيحدّثها من اللغة، وعداد [[forceUpdate]]، و [[setTimeout]] بـ 50ms «عشان نضمن كل الـ components تعيد الرسم». كل ده بدل سطر واحد محسوب: [[const isRTL = i18n.language === 'ar']]. الجزء الوحيد اللي محتاج effect فعلًا هو تغيير [[dir]] على عنصر [[<html>]]، لأنه برا React.`,
            when: "قبل ما تكتب أي effect اسأل: فيه نظام برا React؟ (شبكة، أو DOM برا الـ component، أو timer، أو مكتبة). لو لأ، غالبًا مكانه الـ render أو الـ handler.",
            mistakes: R`effects متسلسلة كل واحد بيعمل setState للي بعده. و «لما الصفحة تفتح» تعمل حاجة المفروض تحصل لما المستخدم يدوس. و [[setTimeout]] عشان «تجبر» render. و effect يزامن prop مع state.`
          },
          teach: R`## الفكرة: ٣ أزواج «غلط وصح»

المثال ٣ حالات، كل حالة فيها effect ملوش لازمة والبديل بتاعه. السطور حتت من components مش ملفات كاملة. عشان نشوف الفرق فعلًا، حطينا الحالة الأولى والتالتة في components حقيقية فيها [[console.log]] في الـ render، وشغّلناها في Vite 8.3 + React 19.2 (وضع التطوير، فكل سطر بيتكرر مرتين بسبب Strict Mode) في Chrome headless.

السؤال اللي بيفرز الحالات: **هل فيه حاجة برا React؟** (شبكة، أو DOM برا الـ component، أو timer، أو مكتبة.) لو لأ، غالبًا مش محتاج effect.

---

## ١. قيمة محسوبة

~~~text غلط
const [visible, setVisible] = useState<Todo[]>([])
useEffect(() => setVisible(todos.filter(t => !t.done)), [todos])
~~~

~~~text صح
const visibleTodos = todos.filter(t => !t.done)
~~~

- [[todos.filter(t => !t.done)]]: المهام اللي [[done]] بتاعها [[false]]. [[!]] بتقلب.
- في الغلط: state جديدة + effect كل شغلته ينسخ نتيجة الـ filter فيها كل ما [[todos]] يتغير.
- في الصح: [[const]] بيتحسب في كل render.

شغّلنا الاتنين جنب بعض على مهمتين (واحدة خلصانة)، وبعدين ضفنا مهمة:

~~~text الـ Console
effect version renders, visible = 0
derived version renders, visible = 1
effect version renders, visible = 1
>> add todo
effect version renders, visible = 1
derived version renders, visible = 2
effect version renders, visible = 2
~~~

(شلنا التكرار بتاع Strict Mode.) نسخة الـ effect اترسمت **مرتين** في كل مرة، والأولى بالرقم الغلط: [[0]] في الأول، و [[1]] بعد الإضافة والصح [[2]]. النسخة المحسوبة مرة واحدة بالرقم الصح.

---

## ٢. حاجة بسبب ضغطة

~~~text غلط
useEffect(() => { if (submitted) postOrder(cart) }, [submitted, cart])
~~~

~~~text صح
function handleBuy() { postOrder(cart) }
~~~

- في الغلط: الضغطة بتعمل [[setSubmitted(true)]]، والـ effect «مستني» يشوف [[submitted]] بقت true عشان يبعت. و [[postOrder]] هنا دالة افتراضية بتبعت الطلب للسيرفر.
- المشكلة: الـ effect مش عارف **ليه** [[submitted]] true. وهو كمان معتمد على [[cart]]: لو السلة اتغيرت و [[submitted]] لسه true، الطلب هيتبعت **تاني**.
- في الصح: [[handleBuy]] هو الـ [[onClick]] بتاع زرار «اشتري». بيتنادى مرة لكل ضغطة، وانت عارف السبب بالظبط.

القاعدة: لو الكود بيحصل **لأن المستخدم عمل حاجة**، مكانه الـ handler. لو بيحصل **لأن الـ component ظهر على الشاشة**، ده effect.

---

## ٣. تصفير state لما prop تتغير

~~~text غلط
useEffect(() => setComment(''), [userId])
~~~

~~~text صح
<Profile userId={userId} key={userId} />
~~~

[[Profile]] فيه خانة تعليق ([[comment]] state). لما تفتح بروفايل مستخدم تاني، المفروض الخانة تبقى فاضية.

- في الغلط: effect بيفضّيها كل ما [[userId]] يتغير.
- في الصح: [[key={userId}]] على الـ component نفسه. [[key]] مش بس للـ lists: React بتعتبر [[<Profile key={1}>]] و [[<Profile key={2}>]] **اتنين مختلفين**. فلما الـ key يتغير بتشيل القديم بكل الـ state اللي جواه وتعمل جديد من الصفر.

كتبنا [[hi]] في الخانة وبعدين بدّلنا لمستخدم 2:

~~~text الـ Console (effect)
>> switch to user 2
Profile(effect) user 2 comment = "hi"
Profile(effect) user 2 comment = ""
~~~

~~~text الـ Console (key)
>> switch to user 2
Profile(key) user 2 comment = ""
~~~

(من غير تكرار Strict Mode.) بالـ effect، بروفايل مستخدم 2 اترسم الأول **بتعليق مستخدم 1** ([[hi]])، وبعدين اتصلّح. بالـ key اترسم فاضي من أول مرة. وفي الحالتين الخانة في الآخر فاضية، الفرق في اللحظة اللي في النص وفي الـ render الزيادة.

---

## الخلاصة

| لو عايز... | متعملش | اعمل |
|---|---|---|
| قيمة من state أو props | state + effect بيعمل set | [[const x = ...]] وقت الرسم |
| حاجة لما المستخدم يدوس | effect مستني flag | في الـ handler |
| تصفّر state الـ component لما prop تتغير | effect بيعمل set لكل state | [[key={prop}]] |
| تتكلم مع حاجة برا React | | effect، ودي شغلته |`,
          lines: [
            R`الغلط: state زيادة بنخزن فيها نسخة مفلترة من [[todos]]. أي قيمة تقدر تحسبها من props أو state موجودين مش محتاجة state، لأن كده بقى عندك نسختين لازم يفضلوا متطابقين.`,
            R`effect كل شغلته ينسخ قيمة محسوبة. React بترسم الأول بالقايمة القديمة، وبعدين الـ effect يشتغل ويعمل [[setVisible]] فيبقى فيه render تاني: الشاشة بتعرض قيمة قديمة للحظة والشغل بيتعمل مرتين.`,
            R`الصح: [[const]] عادي بيتحسب جوه الـ render نفسه، فهو دايمًا من [[todos]] الحالية ومفيش render زيادة. لو الحساب تقيل فعلًا، لفّه في [[useMemo]].`,
            R`الغلط: effect بيبعت الطلب لما flag [[submitted]] يبقى true. المشكلة إنه مش عارف ليه اتغير: لو [[cart]] اتغيرت بعد الإرسال والـ flag لسه true، الطلب هيتبعت تاني.`,
            R`الصح: الإرسال نتيجة ضغطة، فمكانه الـ event handler نفسه. بيحصل مرة واحدة لحظة الضغط، من غير flag ولا effect.`,
            R`الغلط: بيصفّر التعليق لما [[userId]] يتغير. بس الـ effect بيشتغل بعد الرسم، فالشاشة بتظهر ببروفايل المستخدم الجديد والتعليق القديم للحظة، وبعدين render تاني.`,
            R`الصح: [[key]] بالـ [[userId]]. لما الـ key يتغير React بتعتبره component تاني خالص: ترمي القديم بكل الـ state بتاعته وتعمل واحد جديد بـ state فاضية، من غير ولا effect.`,
          ],
          sol: R`مفيش ناتج واحد هنا لأنه على الكود بتاعك، بس اللي المفروض تلاقيه: effects شكلها [[useEffect(() => setX(f(y)), [y])]]، وده حساب تحوّله لـ [[const x = f(y)]]. أو effect مستني flag زي submitted عشان يعمل حاجة، وده مكانه الـ handler. أو effect بيعمل reset لـ state لما prop تتغير، وده [[key]].

بعد الشيل: عدد الـ renders بيقل (افتح React DevTools > Profiler وقارن)، ومفيش لحظة بتبان فيها قيمة قديمة. اللي يفضل effect: fetch (أو أحسن React Query)، و subscriptions (WebSocket، و [[addEventListener]] على window)، و timers، ومزامنة حاجة برا React زي [[document.title]]. لو الـ effect فيه set بس وملوش cleanup ولا بيكلم حاجة برا، غالبًا ملوش لازمة.`,
          solCode: R`// قبل
const [fullName, setFullName] = useState('')
useEffect(() => setFullName(first + ' ' + last), [first, last])
// بعد
const fullName = first + ' ' + last`
        },
        {
          cmd: "stale closure",
          title: "الـ effect أو الـ interval شايف قيمة قديمة: ليه وإزاي تصلّحه؟",
          desc: R`كل render ليه نسخة خاصة بيه من الـ props والـ state والدوال (closure). الـ effect أو الـ handler اللي اتعمل في render معين شايف قيم الـ render ده بس. لو الـ effect اشتغل مرة ([[[]]]) وجواه [[setInterval]] بيقرا [[count]]، هيفضل شايف [[count]] بتاعة أول render (0) للأبد. الحل حسب الحالة: حط القيمة في الـ dependencies (والـ effect يتعاد)، أو استخدم الـ updater [[setCount(c => c + 1)]] فمش محتاج تقرا القيمة أصلًا، أو [[useEffectEvent]] (React 19.2) للجزء اللي محتاج أحدث قيمة من غير ما يعيد تشغيل الـ effect، أو ref.`,
          example: R`useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000)
  return () => clearInterval(id)
}, [])
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000)
  return () => clearInterval(id)
}, [])`,
          try: R`اكتب الاتنين في component وشوف الأول واقف عند 1 للأبد. وبعدين اشرح ليه [[eslint-disable-next-line react-hooks/exhaustive-deps]] على الأول كان هيخبّي الـ bug.`,
          flag: "script",
          deep: {
            why: "أشهر bug في الـ hooks، وبيختبر إنك فاهم إن الـ component دالة بتتنادى من الأول كل مرة، مش object عايش.",
            how: R`نقط أكتر: الـ linter [[exhaustive-deps]] موجود عشان يمنع ده، وتسكيته غالبًا غلط. و [[useEffectEvent]]: [[const onTick = useEffectEvent(() => log(count))]] دالة بتشوف أحدث قيم ومبتتحطش في الـ deps، للأجزاء اللي «event» جوه effect (زي analytics بالـ theme الحالي وانت فاتح اتصال بـ roomId). والـ objects والدوال في الـ deps بتتقارن بالمرجع فبتعمل loop (درس dependency array).`,
            when: R`«ليه العداد واقف عند 1؟»، و «إمتى تستخدم الـ updater function؟»، و «إيه اللي بيحصل لو شلت dependency عشان الـ effect بيشتغل كتير؟»، و «useEffectEvent بيحل إيه؟».`,
            mistakes: R`«React bug». و «هحط count في الـ deps» من غير ما تلاحظ إن الـ interval هيتعمل ويتلغي كل ثانية (شغال بس مش أنضف حل). و «useRef لكل حاجة» كأول حل.`
          },
          teach: R`## الفكرة: كل render ليه نسخته من [[count]]

المثال فيه effect-ين شبه بعض. الأول عداد واقف عند 1، والتاني شغال. جربناهم الاتنين في نفس الصفحة في Vite + React 19.3 في Chrome headless، والـ lint بـ oxlint 1.87 (الـ linter اللي مشروع Vite الجديد جاي بيه).

---

## ١. الأول: الـ bug

~~~text المثال
useEffect(() => {
  const id = setInterval(() => setCount(count + 1), 1000)
  return () => clearInterval(id)
}, [])
~~~

- [[setInterval(fn, 1000)]]: نادي [[fn]] كل 1000 millisecond (ثانية)، وبترجّع رقم [[id]] تقدر توقفه بيه.
- [[return () => clearInterval(id)]]: الـ cleanup، بيوقف الـ interval لما الـ component يتشال.
- [[[]]]: الـ effect ده بيشتغل **مرة واحدة** بعد أول render.

فين المشكلة؟ الدالة [[() => setCount(count + 1)]] اتعملت جوه أول render، و [[count]] في أول render كانت [[0]]. الدالة دي «قفلت» على القيمة دي (ده معنى closure: دالة فاكرة المتغيرات اللي كانت حواليها لما اتعملت). والـ effect مبيتعادش، فالـ interval فاضل بنفس الدالة القديمة للأبد:

| الثانية | [[count]] اللي الدالة شايفاها | اللي بيتنادى | النتيجة |
|---|---|---|---|
| ١ | 0 | [[setCount(0 + 1)]] | 1 |
| ٢ | 0 (لسه) | [[setCount(0 + 1)]] | 1 |
| ٣ | 0 | [[setCount(0 + 1)]] | 1 |

## ٢. التاني: الحل

~~~text المثال
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000)
  return () => clearInterval(id)
}, [])
~~~

الفرق كله في [[c => c + 1]]: ده updater. انت مش بتقول «خليها 1»، انت بتقول «خد آخر قيمة وزوّد واحد». React هي اللي بتدّي [[c]] القيمة الحالية وقت التنفيذ، فالدالة مش محتاجة تقرا [[count]] خالص، و [[[]]] هنا صح.

~~~text الناتج (Chrome، كل ثانية)
stale 1  fixed 2
stale 1  fixed 3
stale 1  fixed 4
stale 1  fixed 5
~~~

(fixed سابق بواحد لأننا بدأنا نقرا بعد ما الصفحة اتحملت بشوية.)

---

## ٣. الـ linter كان قال

~~~text الناتج (oxlint)
src/i/l6.tsx:5:43: error react-hooks(exhaustive-deps): React Hook useEffect has a missing dependency: 'count' help: Either include it or remove the dependency array.
~~~

[[exhaustive-deps]] بيدوّر على أي قيمة من الـ render مستخدمة جوه الـ effect ومش في الـ deps. لو كتبت فوق السطر [[// eslint-disable-next-line react-hooks/exhaustive-deps]] التحذير بيختفي (جربناها، oxlint بيحترم نفس التعليق)، **والـ bug بيفضل**. الأداة كانت بتشاور على المشكلة بالظبط.

---

## ٤. الحلول التانية وإمتى

| الحل | إمتى |
|---|---|
| updater [[setX(x => ...)]] | لما الحاجة الوحيدة اللي محتاجها القيمة القديمة للـ state نفسها (زي هنا) |
| [[count]] في الـ deps | شغال، بس الـ interval بيتلغي ويتعمل كل ثانية، مش أنضف حاجة |
| [[useEffectEvent]] (React 19.2) | جزء جوه الـ effect محتاج أحدث قيمة (زي analytics بالـ theme الحالي) ومينفعش يعيد تشغيل الـ effect |
| [[useRef]] | آخر حل: [[ref.current]] بيتقرا وقت التنفيذ، بس React مبتعرفش إنه اتغير |

---

## الخلاصة

- الـ component دالة بتتنادى من الأول كل render، وكل render ليه نسخة من الـ props والـ state.
- effect بـ [[[]]] شايف قيم أول render بس.
- الحل الأنضف هنا الـ updater، لأنه مش محتاج يقرا القيمة.
- تسكيت [[exhaustive-deps]] بيخبّي الـ bug مش بيصلّحه.`,
          lines: [
            R`الـ effect ده هيشتغل مرة واحدة بعد أول render بس، لأن الـ deps تحت فاضية. والدالة اللي جواه شايلة (closure) قيم أول render.`,
            R`كل ثانية [[setInterval]] بينادي الدالة دي. بس [[count]] اللي جواها هو اللي كان موجود في أول render (يعني 0) ومبيتحدّثش أبدًا، فكل مرة بتقول «خليها 0 + 1»: العداد بيوصل 1 ويقف هناك. ده الـ stale closure: دالة شايلة قيمة قديمة من render فات.`,
            R`الـ cleanup: React بينادي [[clearInterval]] لما الـ component يتشال، فالـ interval ميفضلش شغال وينادي [[setCount]] على component مش موجود.`,
            R`الـ deps فاضية، فالـ effect مش بيتعاد ومش بياخد [[count]] الجديد. الـ linter ([[react-hooks/exhaustive-deps]]) كان هيحذّرك إن [[count]] ناقصة. ولو ضفتها هيشتغل صح، بس الـ interval هيتلغي ويتعمل من جديد كل ثانية.`,
            R`الحل الصح: نفس الـ effect، بس من غير ما الدالة اللي جواه تحتاج [[count]] خالص.`,
            R`[[c => c + 1]] اسمها updater function: React بيناديها بآخر قيمة حقيقية للـ state وقت التحديث، مش القيمة اللي الـ closure شايلها. فالعداد بيزيد كل ثانية رغم إن الـ effect اتعمل مرة واحدة.`,
            R`نفس الـ cleanup: بيوقف الـ interval لما الـ component يتشال (وفي Strict Mode بيتنادى بين التشغيلتين وقت التطوير).`,
            R`الـ deps فاضية وده صح هنا، لأن الدالة جوه الـ effect مبتقراش أي قيمة من الـ render، فمفيش حاجة تبقى قديمة. والـ linter مش هيشتكي.`,
          ],
          sol: R`الأول بيعرض 1 ويقف: كل ثانية بيحط [[0 + 1]]. التاني بيعد 1، 2، 3. تسكيت الـ linter على الأول كان هيشيل التحذير بس والـ bug يفضل، لأن المشكلة إن الـ effect بيقرا قيمة من الـ render ومش معلن عنها. الإجابة في الانترفيو: «الـ closure بتاع أول render، والحل الـ updater لأنه مش محتاج يقرا القيمة».`
        },
        {
          cmd: "useLayoutEffect",
          title: "useEffect ولا useLayoutEffect؟",
          desc: R`الاتنين بيشتغلوا بعد ما React تعدّل الـ DOM، والفرق إمتى: [[useLayoutEffect]] بيشتغل قبل ما المتصفح يرسم الشاشة (sync)، و [[useEffect]] بعد الرسم. فلو محتاج تقيس عنصر وتغيّر حاجة على أساسه (مكان tooltip، أو ارتفاع textarea) قبل ما المستخدم يشوف، useLayoutEffect بيمنع الوميض: المستخدم مش هيشوف الـ tooltip في المكان الغلط لحظة. بس لأنه بيوقف الرسم، أي شغل تقيل فيه بيبطّأ الصفحة، فالقاعدة: useEffect دايمًا، و useLayoutEffect بس لقياس الـ layout وتعديله. وعلى السيرفر مبيشتغلش خالص.`,
          example: R`function Tooltip({ anchor, children }: { anchor: DOMRect; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(anchor.bottom)
  const { top: anchorTop, bottom: anchorBottom, left } = anchor
  useLayoutEffect(() => {
    const height = ref.current!.getBoundingClientRect().height
    const fitsBelow = anchorBottom + height <= window.innerHeight
    setTop(fitsBelow ? anchorBottom : anchorTop - height)
  }, [anchorTop, anchorBottom])
  return <div ref={ref} style={{ position: 'fixed', top, left }}>{children}</div>
}`,
          try: R`حط الـ Tooltip ده قريب من آخر الشاشة، وغيّر [[useLayoutEffect]] لـ [[useEffect]]، واعمل CPU throttling 6x: هتلاقي الـ tooltip بيظهر تحت لحظة وبعدين ينط فوق.`,
          flag: "script",
          deep: {
            why: "بيختبر إنك فاهم دورة render ثم commit ثم paint، وإن الأداة الأقوى مش دايمًا الأحسن.",
            how: R`الترتيب: render (حساب الـ JSX)، و commit (تعديل الـ DOM)، و useLayoutEffect (sync، والمتصفح لسه مرسمش)، و paint، و useEffect. أي setState جوه useLayoutEffect بيعمل render تاني sync قبل الـ paint، فالمستخدم بيشوف النتيجة النهائية بس. ومكتبات الـ positioning (Floating UI) بتستخدمه. وفي SSR بيطبع warning زمان (React 18) لأنه مبيشتغلش على السيرفر، و [[useInsertionEffect]] نوع تالت لمكتبات CSS-in-JS بس.`,
            when: R`«ليه الـ tooltip بيومض؟»، و «ترتيب الـ effects إيه؟»، و «useLayoutEffect في Next.js بيعمل إيه؟».`,
            mistakes: R`«useLayoutEffect أسرع فاستخدمه دايمًا» (هو بيوقف الرسم). وجلب بيانات جواه. ونسيان إنه مش بيشتغل على السيرفر. وتحط object زي [[DOMRect]] في الـ deps، فالـ effect يتعاد مع كل render لأن الأب بيبعت object جديد؛ حط الأرقام نفسها. وتصحح المكان في اتجاه واحد بس ([[if (...) setTop(...)]])، فلو العنصر اتحرك الـ tooltip يفضل في المكان القديم.`
          },
          teach: R`## الفكرة: نقيس قبل ما المستخدم يشوف

[[Tooltip]] بيظهر تحت العنصر اللي بيشاور عليه. لو مفيش مكان تحت (هيخرج برا الشاشة)، بيتنقل فوقه. عشان يعرف، لازم يتعمل الأول ويتقاس، وده اللي [[useLayoutEffect]] بيعمله قبل ما المتصفح يرسم.

جربناه في Vite + React 19.3 في Chrome headless: الشاشة ارتفاعها 600، والزرار تحت خالص (طرفه التحتاني عند 590)، والـ tooltip ٣ سطور. وسجّلنا مكان الـ tooltip في كل فريم بيترسم (بـ [[requestAnimationFrame]]، اللي بيتنادى مرة قبل رسم كل فريم).

---

## ١. الـ props والـ ref والـ state

~~~text المثال
function Tooltip({ anchor, children }: { anchor: DOMRect; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(anchor.bottom)
  const { top: anchorTop, bottom: anchorBottom, left } = anchor
~~~

- [[anchor: DOMRect]]: مكان العنصر اللي بيشاور عليه، من [[getBoundingClientRect()]]: فيه [[top]] و [[bottom]] و [[left]] بالبكسل من أول الشاشة.
- [[ref]]: عشان نوصل لـ div الـ tooltip نفسه ونقيسه (درس useRef).
- [[top]]: المكان الرأسي، ومبدئيًا [[anchor.bottom]] يعني تحت العنصر على طول. الـ [[useState]] بيقرا القيمة دي أول render بس، فالـ effect تحت هو اللي بيحسب المكان الصح كل مرة.
- [[const { top: anchorTop, bottom: anchorBottom, left } = anchor]]: بنطلّع الأرقام من الـ [[DOMRect]] في متغيرات (و [[top: anchorTop]] بيغيّر الاسم عشان ميتلخبطش مع الـ state [[top]]). ليه؟ عشان نحط **أرقام** في الـ deps مش الـ object: الأب غالبًا بينادي [[getBoundingClientRect()]] في كل render، وده بيرجّع object جديد كل مرة حتى لو العنصر مكانه زي ما هو، فلو الـ deps فيها [[anchor]] نفسه كان الـ effect هيتعاد مع كل render. الأرقام بتتقارن بقيمتها، فالـ effect بيتعاد بس لو العنصر اتحرك فعلًا.

## ٢. القياس

~~~text المثال
  useLayoutEffect(() => {
    const height = ref.current!.getBoundingClientRect().height
    const fitsBelow = anchorBottom + height <= window.innerHeight
    setTop(fitsBelow ? anchorBottom : anchorTop - height)
  }, [anchorTop, anchorBottom])
~~~

- [[ref.current!]]: الـ div، و [[!]] لأننا متأكدين إنه اترسم (الـ effect بيشتغل بعد تعديل الـ DOM).
- [[.height]]: ارتفاع الـ tooltip الحقيقي بعد ما اترسم بالنص بتاعه.
- [[window.innerHeight]]: ارتفاع الشاشة الظاهرة.
- [[fitsBelow]]: هل تحت العنصر + ارتفاع الـ tooltip لسه جوه الشاشة؟
- [[setTop(...)]]: لو فيه مكان تحت حطه تحت ([[anchorBottom]])، غير كده فوق ([[anchorTop - height]]). بنحدد المكان **في الحالتين** كل مرة: لو كتبنا [[setTop]] للحالة اللي فوق بس، والعنصر اتحرك بعد كده لمكان فيه مساحة تحت، الـ tooltip هيفضل في المكان القديم. ولو القيمة الجديدة هي نفس القديمة، React مبيعملش render تاني.
- الـ deps فيها [[anchorTop]] و [[anchorBottom]]: الـ effect بيتعاد لما العنصر يتحرك لفوق أو لتحت بس.

## ٣. الرسم

~~~text المثال
  return <div ref={ref} style={{ position: 'fixed', top, left }}>{children}</div>
}
~~~

[[position: 'fixed']] يعني [[top]] و [[left]] محسوبين من الشاشة نفسها، زي أرقام [[DOMRect]] بالظبط. و [[top]] لوحدها اختصار [[top: top]] (الـ state)، و [[left]] اختصار [[left: left]] (اللي طلّعناه من [[anchor]]).

---

## ٤. الترتيب: إمتى كل حاجة بتشتغل

| الخطوة | اللي بيحصل |
|---|---|
| ١. render | React تنادي [[Tooltip]] وتحسب الـ JSX ([[top]] = تحت) |
| ٢. commit | تعدّل الـ DOM |
| ٣. [[useLayoutEffect]] | sync، والمتصفح **لسه مرسمش**. لو فيه [[setTop]] هنا، React تعمل render تاني على طول |
| ٤. paint | المتصفح يرسم الشاشة |
| ٥. [[useEffect]] | بعد الرسم |

## ٥. الناتج: مكان الـ tooltip في كل فريم

~~~text الناتج (Chrome، الشاشة 600)
useEffect       [590, 497, 497, 497, ...]
useLayoutEffect [497, 497, 497, 497, ...]

CPU throttling 6x:
useEffect       [590, 590, 497, 497, ...]
useLayoutEffect [497, 497, 497, ...]
~~~

- [[590]] = تحت الزرار، يعني الـ tooltip ظاهر ومقصوص من آخر الشاشة.
- [[497]] = فوق الزرار (طرفه فوق عند 590 ناقص ارتفاع الـ tooltip). الفرق 93 هو ارتفاع الـ tooltip + ارتفاع الزرار.
- بـ [[useEffect]]: أول فريم اترسم والـ tooltip تحت، وبعدين نط فوق. ومع CPU أبطأ ٦ مرات (زي موبايل ضعيف) فضل تحت فريمين. ده الوميض.
- بـ [[useLayoutEffect]]: من أول فريم فوق. التصحيح حصل قبل أي رسم.
- ونفس النتيجة لما فتحناه بدوسة على الزرار.

---

## ٦. ليه مش [[useLayoutEffect]] دايمًا؟

لأنه بيوقف الرسم لحد ما يخلص. أي شغل تقيل فيه (أو جلب بيانات) الشاشة كلها بتستناه. ومبيشتغلش على السيرفر خالص في SSR. عشان كده القاعدة: [[useEffect]] دايمًا، و [[useLayoutEffect]] بس لما تقيس الـ layout وتعدّل عليه قبل ما المستخدم يشوف. ومكتبات الـ positioning زي Floating UI بتستخدمه لنفس السبب.

---

## الخلاصة

- الاتنين بعد تعديل الـ DOM. [[useLayoutEffect]] قبل الرسم، و [[useEffect]] بعده.
- قياس وتعديل مكان أو حجم = [[useLayoutEffect]]، فمفيش وميض.
- أي حاجة تانية = [[useEffect]].`,
          lines: [
            R`tooltip بياخد [[anchor]]، وده مكان ومقاس العنصر اللي بيشاور عليه (نتيجة [[getBoundingClientRect()]])، و [[children]] المحتوى اللي جواه.`,
            R`ref عشان نقيس ارتفاع الـ tooltip نفسه بعد ما يترسم في الـ DOM، لأن الارتفاع بيعتمد على المحتوى ومنقدرش نعرفه قبل الرسم.`,
            R`مكان الـ tooltip الرأسي، وبيبدأ تحت العنصر مباشرة ([[anchor.bottom]]). الـ [[useState]] بيقرا القيمة دي أول render بس، فالـ effect تحت هو اللي بيحسب المكان الصح كل ما العنصر يتحرك.`,
            R`بنطلّع الأرقام من الـ [[DOMRect]] في متغيرات ([[top: anchorTop]] بيغيّر الاسم عشان ميتلخبطش مع الـ state [[top]]). ليه؟ عشان نحط أرقام في الـ deps مش الـ object: الأب غالبًا بينادي [[getBoundingClientRect()]] في كل render وده بيرجّع object جديد كل مرة، فالـ effect كان هيتعاد مع كل render حتى لو العنصر مكانه زي ما هو.`,
            R`[[useLayoutEffect]] بيشتغل بعد ما React يحدّث الـ DOM وقبل ما المتصفح يرسم الشاشة. فلو غيّرنا الـ state جواه، الـ render الجديد بيحصل قبل ما المستخدم يشوف أي حاجة. مع [[useEffect]] كان المستخدم هيشوف الـ tooltip تحت لحظة وبعدين ينط فوق (وميض).`,
            R`بيقيس ارتفاع الـ tooltip الحقيقي. [[!]] بيقول لـ TypeScript إن [[current]] مش [[null]]، وده صح هنا لأن React بيربط الـ ref بالعنصر قبل ما الـ layout effect يشتغل.`,
            R`هل فيه مكان تحت؟ لو طرف العنصر التحتاني + ارتفاع الـ tooltip لسه أقل من أو يساوي [[window.innerHeight]] (ارتفاع الجزء الظاهر من الشاشة)، يبقى الـ tooltip هيظهر كله تحت.`,
            R`بنحدد المكان في الحالتين كل مرة: تحت العنصر لو فيه مكان، غير كده فوقه ([[anchorTop - height]]). لو كنا بنكتب [[setTop]] للحالة اللي فوق بس، والعنصر اتحرك بعد كده لمكان فيه مساحة تحت، الـ tooltip كان هيفضل فوق في المكان القديم. ولو القيمة نفس القديمة React مبيعملش render تاني، ولو اتغيرت الـ render ده بيحصل قبل الرسم فمفيش وميض.`,
            R`الـ deps أرقام مش object، فبتتقارن بقيمتها: الـ effect بيتعاد بس لما العنصر يتحرك لفوق أو لتحت فعلًا، مش مع كل render للأب.`,
            R`الـ tooltip بـ [[position: 'fixed']]، يعني مكانه بالنسبة للشاشة نفسها، وده نفس النظام اللي [[getBoundingClientRect()]] بيرجّع بيه الأرقام. و [[top]] جاي من الـ state، و [[left]] اختصار [[left: left]] من العنصر. والـ [[ref]] عليه عشان القياس اللي فوق.`,
            R`قفلة [[Tooltip]].`,
          ],
          sol: R`بـ useEffect والـ throttling: فريم أو اتنين الـ tooltip تحت العنصر ومقصوص من الشاشة، وبعدين ينط فوق. بـ useLayoutEffect: بيظهر فوق على طول. الإجابة: «useLayoutEffect بيشتغل بعد تعديل الـ DOM وقبل الـ paint، فالتصحيح بيبان في نفس الفريم».`
        }
      ]
    }
]);
