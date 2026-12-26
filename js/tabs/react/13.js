// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "Suspense: التحميل من غير if (loading) في كل حتة",
      l: 1,
      n: "هتقسّم الكود، وتقرا promise في الـ render، وتقرر إيه يظهر الأول وإيه يستنى.",
      items: [
        {
          cmd: "lazy و Suspense",
          title: "قسّم الـ bundle وحمّل الصفحة وقت ما تتفتح",
          learn: R`تخلّي كود الجزء التقيل ينزل لما المستخدم يفتحه بس، وتعرض له كلام وهو نازل، وتلحقه لو منزلش. وتعرف إمتى التقسيم مش مستاهل.`,
          out: R`ملف JavaScript الأساسي في [[react-lab]] ينزل من 575 لـ 221 كيلو، بأرقام من [[npm run build]] على جهازك، وزرار «حاول تاني» بيشتغل فعلًا.`,
          pre: [{ to: "react/ErrorBoundary", why: R`هيمسك الملف اللي منزلش` }, { to: "js/dynamic import()", why: R`[[import()]] بترجّع promise` }, { to: "react/npm create vite", why: R`هتبني [[react-lab]] مرتين وتقارن` }],
          desc: R`[[lazy]] بتفصل كود component في ملف لوحده ينزل أول مرة تحتاجه. و [[<Suspense>]] بيعرض حاجة مكانه لحد ما يوصل. هتقيس الفرق بنفسك، وبعدها تكسرها: [[lazy]] في المكان الغلط، وملف منزلش، وتقسيم ملوش لازمة.`,
          example: R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const loadReports = () => import('./Reports')
const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(FirstReports)

  return (
    <main>
      <h1>طابور النهارده: 12</h1>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary onRetry={() => setReports(lazy(loadReports))}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}`,
          try: R`في صندوق قسم ١، انقل [[<Suspense>]] لبرّه لحد ما يلف [[<main>]] كله. توقّع: الزرار هيحصله إيه وانت مستني؟`,
          flag: "script",
          deep: {
            why: R`من غير تقسيم، اللي فاتح الطابور من موبايل بينزّل كود التقارير والإعدادات والمحرر، والمتصفح لازم يقراه كله قبل ما الصفحة ترد عليه.`,
            how: R`أول رسمة لـ [[<Reports />]] بتنادي [[load]] وتاخد promise. الـ component لسه مش موجود، فـ React بتوقف الرسم هنا (اسمها suspend)، وتطلع لأقرب [[<Suspense>]] فوقه، وتعرض [[fallback]]. ولما الـ promise تخلص، بترسم اللي جواه من الأول. والـ promise والنتيجة محفوظين في الـ [[lazy]] نفسها: عشان كده بتنزل مرة واحدة، وعشان كده فشلها محفوظ برضه.`,
            when: R`صفحة كاملة، أو حاجة تقيلة مش باينة أول ما الموقع يفتح: رسم بياني، ومحرر، وخريطة. مش لكل component.`,
            mistakes: R`[[lazy()]] جوه component (قسم ٢). «حاول تاني» بنفس الـ [[lazy]] (قسم ٣). [[import]] عادي للملف نفسه في مكان تاني، فالتقسيم يروح (قسم ٤). [[<Suspense>]] واحد فوق التطبيق، فأي تحميل بيخبّي كل حاجة (درس «Suspense boundaries»).`
          },
          teach: R`## المشكلة: كود بينزل ومحدش طلبه

في الطابور زرار «التقارير»، وجواه رسم بياني. في فولدر [[react-lab]] نزّل مكتبة الرسم: [[npm i recharts]]. وبعدها ملفين:

~~~tsx src/Reports.tsx
import { Bar, BarChart, XAxis, YAxis } from 'recharts'

const days = [
  { day: 'السبت', visits: 41 },
  { day: 'الأحد', visits: 58 },
  { day: 'الاتنين', visits: 37 },
]

export default function Reports() {
  return (
    <BarChart width={320} height={180} data={days}>
      <XAxis dataKey="day" />
      <YAxis />
      <Bar dataKey="visits" fill="#1b7f6b" />
    </BarChart>
  )
}
~~~

~~~tsx src/App.tsx
import { useState } from 'react'
import Reports from './Reports'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h1>طابور النهارده: 12</h1>
      <button onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && <Reports />}
    </main>
  )
}
~~~

~~~text npm run build
dist/assets/index-BRrGgQiX.js  575.45 kB │ gzip: 170.90 kB
(!) Some chunks are larger than 500 kB after minification. Consider:
- Using dynamic import() to code-split the application
~~~

كل واحد فتح الطابور نزّل 171 كيلو، حتى اللي عمره ما داس «التقارير». و Vite قالت الحل: [[import()]].

---

## ١. [[lazy]] و [[Suspense]]: ينزل مع الدوسة

الصندوق مبيقسّمش ملفات فعلًا، فبنأخّر الملف ثانية بإيدنا. دوس، وبص على الـ Console:

~~~react 170 App.jsx
import { lazy, Suspense, useState } from 'react'
import { slowly } from './net'

const Reports = lazy(() => slowly(() => import('./Reports')))

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <Suspense fallback={<p>بيحمّل التقارير…</p>}>
          <h3>كشوفات الأسبوع</h3>
          <Reports />
        </Suspense>
      )}
    </main>
  )
}
//// Reports.jsx
console.log('ملف التقارير اشتغل')

export default function Reports() {
  return <p>السبت 41، الأحد 58، الاتنين 37</p>
}
//// net.js helper
export function slowly(load) {
  return new Promise(done => setTimeout(done, 1000)).then(load)
}
~~~

السطر في الـ Console ظهر بعد الدوسة، مش مع فتح الصفحة. واقفل وافتح تاني: مفيش انتظار، الملف جه خلاص.

### [[lazy(load)]]

- [[load]] دالة بترجّع promise. وفي مشروعك: [[lazy(() => import('./Reports'))]].
- React بتناديها **أول مرة الـ component يترسم**، ومرة واحدة، وتحفظ النتيجة.
- اللي بيرجع component عادي، بتكتبه [[<Reports />]] وتديله props.
- الملف لازم يكون فيه [[export default]]. اسمه [[export function Reports]]؟ [[import('./Reports').then(m => ({ default: m.Reports }))]].

### [[<Suspense fallback>]]

- **[[children]]:** اللي عايز تعرضه. لو أي حاجة جواه مش جاهزة، كله بيستنى: العنوان فوق مستني مع التقارير.
- **[[fallback]]:** اللي بيظهر مكانهم. حاجة خفيفة: سطر، أو شكل رمادي بنفس المقاس.
- اللي **برّه** ([[<button>]]) شغال طول الوقت.

ومن غير [[<Suspense>]] خالص؟ جرّبناها: الدوسة ملهاش أي أثر على الشاشة لحد ما الملف يوصل، ومفيش رسالة. ولو ده أول فتح للموقع: صفحة بيضا.

### نفس البناء بعد [[lazy]]

في [[src/App.tsx]] شيل سطر [[import Reports]]، وحط [[lazy]] و [[<Suspense>]] زي الصندوق (من غير [[slowly]]). وبعدها [[npm run build]]:

~~~text
dist/assets/index-CuVXeVnh.js    221.03 kB │ gzip:  69.55 kB
dist/assets/Reports-OtwtvV0c.js  355.89 kB │ gzip: 102.55 kB
~~~

أول فتح نزل من 171 لـ 70 كيلو. دلوقتي [[npm run preview]]، وافتح تاب Network، وعلّم على JS: ملف واحد. دوس «التقارير»، و [[Reports-….js]] يظهر ساعتها.

---

## ٢. [[lazy]] بتتكتب برّه أي component

هنا مكتوبة جوه. اكتب ملحوظة، وبعدها اكتب اسم:

~~~react 210 App.jsx
import { lazy, Suspense, useState } from 'react'
import { slowly } from './net'

export default function App() {
  const [name, setName] = useState('')
  const Note = lazy(() => slowly(() => import('./Note')))

  return (
    <main>
      <p><label>اسم المريض <input value={name} onChange={e => setName(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل الملحوظة…</p>}>
        <Note />
      </Suspense>
    </main>
  )
}
//// Note.jsx
import { useState } from 'react'

export default function Note() {
  const [text, setText] = useState('')
  return <label>ملحوظة <input value={text} onChange={e => setText(e.target.value)} /></label>
}
//// net.js helper
export function slowly(load) {
  return new Promise(done => setTimeout(done, 500)).then(load)
}
~~~

مع كل حرف في الاسم، الملحوظة بتختفي و«بيحمّل» ترجع. كل رسمة لـ [[App]] بتعمل [[lazy]] جديدة، يعني component جديد. انقل السطر فوق [[export default]]، وجرّب تاني.

الوثائق بتقول كمان إن الـ state بتتصفّر. في تجربتنا كلام الملحوظة رجع، لأن [[import()]] بترجّع نفس الـ component. متعتمدش عليها: لو [[load]] بتعمل component جديد كل مرة، الكلام بيروح فعلًا. والـ linter بيمسكها قبل ما تشغّل:

~~~text ESLint: react-hooks/static-components
Error: Cannot create components during render
~~~

---

## ٣. الملف منزلش

النت قطع، والـ promise فشلت. الـ [[lazy]] بترمي الخطأ وقت الرسم، فمكانه [[ErrorBoundary]]. دوس «التقارير»، وبعدها «رجّع النت»، وبعدها «حاول تاني»:

~~~react 210 App.jsx
import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { goOnline, loadReports } from './net'

const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(FirstReports)

  function handleRetry() {
    // setReports(lazy(loadReports))
  }

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>التقارير</button>{' '}
      <button onClick={goOnline}>رجّع النت</button>
      {isOpen && (
        <ErrorBoundary onRetry={handleRetry}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}><Reports /></Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش. حاول تاني، ولو فضل كده حدّث الصفحة.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58، الاتنين 37</p>
}
//// net.js helper
let isOnline = false

export function goOnline() {
  isOnline = true
  console.log('النت رجع')
}

export async function loadReports() {
  console.log('طلب ملف التقارير')
  await new Promise(done => setTimeout(done, 400))
  if (!isOnline) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}
~~~

النت رجع، و«حاول تاني» بيفشل في لحظتها. وفي الـ Console: **طلب واحد بس**. الـ [[lazy]] حفظت الفشل زي ما بتحفظ النجاح. شيل [[//]] من [[handleRetry]] وشغّل من الأول: [[lazy]] جديدة، طلب جديد، والتقارير بتظهر.

وفي مشروعك: [[npm run preview]]، وافتح الصفحة، وفي تاب Network اختار Offline بدل No throttling، ودوس. مفيش boundary هناك، فالصفحة كلها راحت، وفي الـ Console: [[TypeError: Failed to fetch dynamically imported module]]. رجّع No throttling وحدّث الصفحة.

### الموقع اتنشر من جديد وهو فاتح

الصفحة المفتوحة من الصبح فاكرة الاسم القديم [[Reports-OtwtvV0c.js]]، والملف ده اتشال من السيرفر. هنا [[lazy]] جديدة هتفشل كل مرة: نفس الاسم. الحل تحديث الصفحة، وعشان كده البديل فيه زرارين. ومتحدّثهاش لوحدك: ممكن يكون كاتب نص فورم.

---

## ٤. إمتى متقسّمش

جرّبنا تلات حالات على نفس المشروع:

| عملنا إيه | طلع إيه |
|---|---|
| [[lazy]] لصفحة فيها سطر واحد | ملف 0.15 kB: رحلة كاملة للسيرفر عشان سطر |
| صفحتين [[lazy]]، والاتنين فيهم [[recharts]] | المكتبة في ملف تالت مشترك (355.63)، وكل صفحة 0.36. نزلت مرة واحدة |
| [[lazy]] لـ [[Reports]]، و [[import]] عادي ليها نسيناه | ملف واحد 577.20، والتقسيم راح |

الأخيرة Vite بتقولها:

~~~text
[INEFFECTIVE_DYNAMIC_IMPORT] src/Reports.tsx is dynamically imported by src/App.tsx
but also statically imported by src/App.tsx
~~~

- **قسّم:** صفحة كاملة، أو حاجة تقيلة بتظهر بدوسة.
- **متقسّمش:** حاجة باينة أول ما الموقع يفتح. هتخلّي المستخدم يستنى رحلتين بدل واحدة.

---

## ٥. صفحات الموقع

أشهر مكان للتقسيم: كل صفحة ملف. و [[<Suspense>]] حوالين مكان الصفحة، والقايمة برّه:

~~~react 170 App.jsx
import { lazy, Suspense } from 'react'
import { createMemoryRouter, Link, Outlet, RouterProvider } from 'react-router'
import { slowly } from './net'

const Reports = lazy(() => slowly(() => import('./Reports')))

function Layout() {
  return (
    <main>
      <nav><Link to="/">الطابور</Link> <Link to="/reports">التقارير</Link></nav>
      <Suspense fallback={<p>بيحمّل الصفحة…</p>}>
        <Outlet />
      </Suspense>
    </main>
  )
}

const router = createMemoryRouter([
  { path: '/', Component: Layout, children: [
    { index: true, element: <p>12 مريض</p> },
    { path: 'reports', Component: Reports },
  ] },
])

export default function App() {
  return <RouterProvider router={router} />
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58، الاتنين 37</p>
}
//// net.js helper
export function slowly(load) {
  return new Promise(done => setTimeout(done, 1000)).then(load)
}
~~~

دوس «التقارير»: «12 مريض» فضلت ثانية، و«بيحمّل» مظهرتش. الـ router بيتنقل جوه [[startTransition]]، فالقديم بيفضل. وفي موقع حقيقي، اللي بيفتح لينك [[/reports]] على طول هو اللي هيشوف «بيحمّل الصفحة…». تفاصيل الـ router في درس «React Router».

---

## الخلاصة

- [[lazy(() => import('./X'))]] برّه أي component، و [[<Suspense fallback>]] حواليه.
- الملف بينزل أول مرة يترسم، ومرة واحدة.
- فشل؟ [[lazy]] جديدة، وزرار «حدّث الصفحة».
- قسّم التقيل اللي مش باين في الأول، وقيس بـ [[npm run build]].

---

## للرجوع: تفاصيل Suspense

### إيه اللي بيشغّل [[<Suspense>]]

| الجزء مستني إيه | [[fallback]] بيظهر؟ |
|---|---|
| كود من [[lazy]] | ✓ |
| promise بتتقري بـ [[use]] (الدرس الجاي)، أو مكتبة بتعمل كده | ✓ |
| [[<link rel="stylesheet" precedence>]] جوه الجزء | ✓ لحد ما الملف ينزل (من الوثائق) |
| صفحة كبيرة جاية من السيرفر على حتت | ✓ حتى لو مفيش حاجة فيها مستنية (من الوثائق) |
| [[fetch]] جوه [[useEffect]] أو [[onClick]] | ✗ جرّبناها: الجزء بيظهر فاضي على طول |

### [[fallback]] مستني هو كمان

لو جوه الـ [[fallback]] حاجة مش جاهزة، أقرب [[<Suspense>]] فوق هو اللي بيظهر بديله، لحد ما الـ [[fallback]] يجهز. جرّبناها: بديل الأب لحد 0.4 ثانية، وبعده بديل الابن، وبعده المحتوى.

### الجزء اللي وقف قبل ما يظهر

- **من غير state:** مظهرش قبل كده؟ React بترمي الرسمة وتبدأ من الأول. دالة [[useState]] الابتدائية اشتغلت عندنا ٣ مرات، والـ effects ولا مرة لحد ما ظهر.
- **كان ظاهر ورجع يستنى:** بيستخبى بـ [[display: none]]، والكلام اللي في خاناته محفوظ. الـ [[useLayoutEffect]] بيتنضّف ويشتغل تاني لما يرجع، والـ [[useEffect]] بيفضل شغال.
- **الـ [[fallback]] بيفضل ٣٠٠ مللي ثانية على الأقل** لو ظهر، حتى لو الملف وصل بعد ٥. عشان الشاشة مترعشش.

### React 19: اللي جنبه بيتطلب بعد الـ [[fallback]]

تلات أجزاء [[lazy]] جنب بعض في نفس الـ [[<Suspense>]]، سجّلنا الترتيب:

~~~text React 18.3.1
طلب ١، طلب ٢، طلب ٣، وبعدها الـ fallback ظهر
~~~

~~~text React 19.3.1
طلب ١، الـ fallback ظهر، وبعدها طلب ٢ وطلب ٣
~~~

في 19 المستخدم بيشوف الـ [[fallback]] أسرع، والملفات التانية برضه بتتطلب من غير ما تستنى الأول. ده تغيير من دليل الترقية لـ React 19.`,
          lines: [
            R`[[lazy]] بتجيب الكود، و [[Suspense]] بتعرض الانتظار`,
            R`نفس الـ class بتاعة قسم ٣، بزرارين`,
            R`دالة الطلب باسم، عشان نستخدمها مرتين`,
            R`برّه الـ component: بتتعمل مرة واحدة`,
            R`المحتوى كله: زرار ونافذة`,
            R`النافذة مقفولة، يعني مفيش طلب`,
            R`الـ [[lazy]] الحالية في state عشان نقدر نبدّلها`,
            R`الشكل: عنوان وزرار ونافذة`,
            R`العنصر اللي حوالين الكل`,
            R`برّه الـ boundary، فظاهر دايمًا`,
            R`شغال حتى والتقارير بتنزل`,
            R`اترسمت أول مرة؟ الطلب هيخرج دلوقتي`,
            R`الملف فشل؟ [[lazy]] جديدة بطلب جديد`,
            R`لحد ما الملف يوصل، السطر ده`,
            R`component عادي، وكوده جاي من ملف تاني`,
            R`آخر الجزء اللي بيستنى الملف`,
            R`آخر الجزء اللي بيمسك الفشل`,
            R`آخر الشرط [[isOpen]]`,
            R`آخر العنصر اللي حوالين الكل`,
            R`آخر الـ JSX`,
            R`آخر الـ component [[App]]`
          ],
          practice: [
            { lvl: "سريع", t: R`**تقسّم ولا لأ؟** قرّر لكل واحدة، وقول السبب في جملة (من قسم ٤):

1. صفحة «إعدادات الفرع»: بيفتحها المدير مرة في الشهر، وفيها محرر نصوص كبير.
2. الـ component بتاع «دورك الجاي 13»، أول حاجة في الصفحة.
3. زرار «نزّل الكشف PDF»: مكتبة تقيلة، بس مفيهاش أي component.
4. أيقونة جنب كل اسم، سطرين كود.`,
              done: R`قرار وسبب لكل واحدة من الأربعة.`,
              sol: R`1. **قسّم.** تقيلة، ومعظم الناس مش هيفتحوها: [[lazy]] و [[<Suspense>]].
2. **متقسّمش.** المستخدم فاتح الموقع عشانها. هينزّل الملف الأساسي، وبعده يستنى ملف تاني.
3. **قسّم، بس من غير [[lazy]].** [[lazy]] للـ components. هنا [[import()]] عادية جوه الـ handler:

~~~jsx
async function handleDownload() {
  const { makePdf } = await import('./makePdf')
  makePdf(queue)
}
~~~

ومعاها اللي اتعلمته عن أي طلب: «لحظة…» على الزرار، ورسالة لو فشل.

4. **متقسّمش.** في قسم ٤ صفحة بسطر واحد طلعت ملف 0.15 kB. الطلب نفسه أكبر من الكود.

**الغلطة الشائعة:** تقسّم كل حاجة «عشان الملف الأساسي يصغر». الرقم ده مش الهدف. الهدف إن المستخدم يشوف اللي جه عشانه أسرع.` },
            { lvl: "تطبيق", t: R`**الإعدادات تنزل لما تتفتح:** ملف [[Settings.jsx]] بيشتغل مع فتح الصفحة، والـ Console بتقول كده. خلّيه ينزل مع أول دوسة بس، بـ [[loadSettings()]] من [[net.js]]، ويظهر مكانه «بيحمّل الإعدادات…» لحد ما يوصل. العنوان والزرار ميختفوش. وخد بالك الملف بيصدّر إيه. (من قسم ١)`,
              done: R`الـ Console فاضية لحد ما تدوس. وقفل وفتح تاني من غير انتظار.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'
import { Settings } from './Settings'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      {isOpen && <Settings />}
    </main>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 400)).then(() => import('./Settings'))
}`,
                checks: [
                  { say: R`قبل الدوسة: ملف الإعدادات مشتغلش`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const ran = () => logs().filter(l => l.includes('ملف الإعدادات')).length; return ran() === 0 && !!btn('الإعدادات') && page().includes('طابور النهارده')` },
                  { say: R`بعد الدوسة: «بيحمّل الإعدادات…»، والعنوان والزرار مكانهم`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const ran = () => logs().filter(l => l.includes('ملف الإعدادات')).length; await click(btn('الإعدادات')); await pass(200); return page().includes('بيحمّل الإعدادات') && page().includes('طابور النهارده') && !!btn('الإعدادات')?.checkVisibility() && ran() === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الملف وصل: الخانة ظهرت، و«بيحمّل» راحت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const ran = () => logs().filter(l => l.includes('ملف الإعدادات')).length; await click(btn('الإعدادات')); await pass(450); return await until(() => page().includes('أقصى عدد') && !page().includes('بيحمّل') && !!$('main input')?.checkVisibility()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`قفل وفتح تاني: من غير انتظار`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const ran = () => logs().filter(l => l.includes('ملف الإعدادات')).length; await click(btn('الإعدادات')); await pass(450); if (!await until(() => page().includes('أقصى عدد'))) return false; await click(btn('الإعدادات')); if (page().includes('أقصى عدد')) return false; await click(btn('الإعدادات')); return page().includes('أقصى عدد') && !page().includes('بيحمّل') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "Suspense حوالين الصفحة كلها: العنوان والزرار بيختفوا", code: R`import { lazy, Suspense, useState } from 'react'
import { loadSettings } from './net'

const Settings = lazy(() => loadSettings().then(file => ({ default: file.Settings })))

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Suspense fallback={<main><p>بيحمّل الإعدادات…</p></main>}><main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      {isOpen && (
        <Settings />
      )}
    </main></Suspense>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 400)).then(() => import('./Settings'))
}` },
                  { why: "الملف named export و lazy محتاجة default", code: R`import { lazy, Suspense, useState } from 'react'
import { loadSettings } from './net'

const Settings = lazy(() => loadSettings())

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      {isOpen && (
        <Suspense fallback={<p>بيحمّل الإعدادات…</p>}>
          <Settings />
        </Suspense>
      )}
    </main>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 400)).then(() => import('./Settings'))
}` },
                  { why: "lazy جوه App: كل فتح بينزّل من الأول", code: R`import { lazy, Suspense, useState } from 'react'
import { loadSettings } from './net'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const Settings = lazy(() => loadSettings().then(file => ({ default: file.Settings })))

  return (
    <main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      {isOpen && (
        <Suspense fallback={<p>بيحمّل الإعدادات…</p>}>
          <Settings />
        </Suspense>
      )}
    </main>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 400)).then(() => import('./Settings'))
}` },
                  { why: "الطلب خرج مع فتح الصفحة، قبل الدوسة", code: R`import { lazy, Suspense, useState } from 'react'
import { loadSettings } from './net'

const file = loadSettings()
const Settings = lazy(() => file.then(m => ({ default: m.Settings })))

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      {isOpen && (
        <Suspense fallback={<p>بيحمّل الإعدادات…</p>}>
          <Settings />
        </Suspense>
      )}
    </main>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 0)).then(() => import('./Settings'))
}` },
                  { why: "مفيش fallback: مكان فاضي", code: R`import { lazy, Suspense, useState } from 'react'
import { loadSettings } from './net'

const Settings = lazy(() => loadSettings().then(file => ({ default: file.Settings })))

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      {isOpen && (
        <Suspense>
          <Settings />
        </Suspense>
      )}
    </main>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 400)).then(() => import('./Settings'))
}` }
                ],
                also: [R`import { lazy, Suspense, useState } from 'react'
import { loadSettings } from './net'

const Settings = lazy(() => loadSettings())

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      {isOpen && (
        <Suspense fallback={<p>بيحمّل الإعدادات…</p>}>
          <Settings />
        </Suspense>
      )}
    </main>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export default function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 400)).then(() => import('./Settings'))
}`,
                  R`import { lazy, Suspense, useState } from 'react'
import { loadSettings } from './net'

const Settings = lazy(() => loadSettings().then(file => ({ default: file.Settings })))

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      <Suspense fallback={<p>بيحمّل الإعدادات…</p>}>{isOpen ? <Settings /> : null}</Suspense>
    </main>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 400)).then(() => import('./Settings'))
}`,
                  R`import { lazy, Suspense, useState } from 'react'
import { loadSettings } from './net'

const Settings = lazy(async () => {
  const { Settings } = await loadSettings()
  return { default: Settings }
})

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      {isOpen && (
        <Suspense fallback={<p>بيحمّل الإعدادات…</p>}>
          <Settings />
        </Suspense>
      )}
    </main>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 400)).then(() => import('./Settings'))
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { lazy, Suspense, useState } from 'react'
import { loadSettings } from './net'

const Settings = lazy(() => loadSettings().then(file => ({ default: file.Settings })))

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <h3>طابور النهارده: 12</h3>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>الإعدادات</button>
      {isOpen && (
        <Suspense fallback={<p>بيحمّل الإعدادات…</p>}>
          <Settings />
        </Suspense>
      )}
    </main>
  )
}
//// Settings.jsx
console.log('ملف الإعدادات اشتغل')

export function Settings() {
  return <p><label>أقصى عدد في اليوم <input defaultValue="40" /></label></p>
}
//// net.js
// بترجّع promise بملف Settings.jsx كله، بعد 0.4 ثانية
export function loadSettings() {
  return new Promise(done => setTimeout(done, 400)).then(() => import('./Settings'))
}
~~~

- الـ [[import]] العادي في أول الملف هو اللي كان بيشغّل الإعدادات من بدري. طول ما هو موجود، [[lazy]] ملهاش لازمة.
- [[Settings.jsx]] فيه [[export function]]، و [[lazy]] بتدوّر على [[default]]. من غير [[.then]] الرسالة: [[Element type is invalid. Received a promise that resolves to: undefined]].
- [[<Suspense>]] حوالين [[<Settings />]] بس. برّه [[<main>]]، الزرار اللي دسته بيختفي مع الدوسة.
- ينفع كمان تغيّر الملف لـ [[export default]]، لو محدش غيرك بيستورده.` },
            { lvl: "تطبيق", t: R`**البحث بيخبّي القايمة:** التابات شغالة، بس مع كل حرف في البحث القايمة بتختفي و«بيحمّل…» ترجع، والـ Console بتطلب الملف من تاني. صلّحها: كل تاب ينزل أول مرة يتفتح بس، والرجوع ليه من غير انتظار. (من قسم ٢)`,
              done: R`اكتب «سلمى»: القايمة بتتصفّى قدامك. وروح للأطباء وارجع: طلب واحد لكل ملف.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { lazy, Suspense, useState } from 'react'
import { loadPanel } from './net'

export default function App() {
  const [name, setName] = useState('Queue')
  const [search, setSearch] = useState('')
  const Panel = lazy(() => loadPanel(name))

  return (
    <main>
      <button type="button" onClick={() => setName('Queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setName('Doctors')}>الأطباء</button>
      <p><label>بحث <input value={search} onChange={e => setSearch(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل…</p>}>
        <Panel search={search} />
      </Suspense>
    </main>
  )
}
//// Queue.jsx
const names = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function Queue({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// Doctors.jsx
const names = ['د. هالة', 'د. سامي']

export default function Doctors({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// net.js
const files = { Queue: () => import('./Queue'), Doctors: () => import('./Doctors') }

export function loadPanel(name) {
  console.log('طلب ' + name)
  return new Promise(done => setTimeout(done, 400)).then(files[name])
}`,
                checks: [
                  { say: R`البحث بيصفّي، و«بيحمّل» مبترجعش`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const asked = n => logs().filter(l => l === 'طلب ' + n).length, list = () => $$('main li').map(x => x.seen).join('،'), waiting = () => page().includes('بيحمّل'); await remount(); await pass(450); if (!await until(() => list().includes('كريم'))) return false; await type('main input', 'سل'); return !waiting() && list() === 'سلمى حسن' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`ملف الأطباء بيتطلب لما تابه يتفتح، مش قبل كده`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const asked = n => logs().filter(l => l === 'طلب ' + n).length, list = () => $$('main li').map(x => x.seen).join('،'), waiting = () => page().includes('بيحمّل'); await remount(); await pass(450); if (!await until(() => list().includes('سلمى')) || asked('Doctors')) return false; await click(btn('الأطباء')); if (!waiting()) return false; await pass(450); return await until(() => list() === 'د. هالة،د. سامي' && !waiting()) && asked('Doctors') === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`رجعت للطابور: من غير انتظار ولا طلب جديد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const asked = n => logs().filter(l => l === 'طلب ' + n).length, list = () => $$('main li').map(x => x.seen).join('،'), waiting = () => page().includes('بيحمّل'); await click(btn('الأطباء')); await pass(450); await until(() => list().includes('هالة')); const before = asked('Queue'); await click(btn('الطابور')); await pass(450); if (!await until(() => list().includes('سلمى'))) return false; await click(btn('الأطباء')); if (waiting() || !list().includes('هالة')) return false; await click(btn('الطابور')); return !waiting() && list().includes('سلمى') && asked('Doctors') === 1 && asked('Queue') <= before + 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "useMemo بالاسم: البحث اتصلّح، والرجوع لتاب بيطلب من جديد", code: R`import { lazy, Suspense, useMemo, useState } from 'react'
import { loadPanel } from './net'

const PANELS = {
  Queue: lazy(() => loadPanel('Queue')),
  Doctors: lazy(() => loadPanel('Doctors')),
}

export default function App() {
  const [name, setName] = useState('Queue')
  const [search, setSearch] = useState('')
  const Panel = useMemo(() => lazy(() => loadPanel(name)), [name])

  return (
    <main>
      <button type="button" onClick={() => setName('Queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setName('Doctors')}>الأطباء</button>
      <p><label>بحث <input value={search} onChange={e => setSearch(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل…</p>}>
        <Panel search={search} />
      </Suspense>
    </main>
  )
}
//// Queue.jsx
const names = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function Queue({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// Doctors.jsx
const names = ['د. هالة', 'د. سامي']

export default function Doctors({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// net.js
const files = { Queue: () => import('./Queue'), Doctors: () => import('./Doctors') }

export function loadPanel(name) {
  console.log('طلب ' + name)
  return new Promise(done => setTimeout(done, 400)).then(files[name])
}` },
                  { why: "الجدول نفسه جوه App", code: R`import { lazy, Suspense, useState } from 'react'
import { loadPanel } from './net'

export default function App() {
  const [name, setName] = useState('Queue')
  const [search, setSearch] = useState('')
  const PANELS = {
    Queue: lazy(() => loadPanel('Queue')),
    Doctors: lazy(() => loadPanel('Doctors')),
  }
  const Panel = PANELS[name]

  return (
    <main>
      <button type="button" onClick={() => setName('Queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setName('Doctors')}>الأطباء</button>
      <p><label>بحث <input value={search} onChange={e => setSearch(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل…</p>}>
        <Panel search={search} />
      </Suspense>
    </main>
  )
}
//// Queue.jsx
const names = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function Queue({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// Doctors.jsx
const names = ['د. هالة', 'د. سامي']

export default function Doctors({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// net.js
const files = { Queue: () => import('./Queue'), Doctors: () => import('./Doctors') }

export function loadPanel(name) {
  console.log('طلب ' + name)
  return new Promise(done => setTimeout(done, 400)).then(files[name])
}` },
                  { why: "الملفين بيتطلبوا مع فتح الصفحة", code: R`import { lazy, Suspense, useState } from 'react'
import { loadPanel } from './net'

const files = { Queue: loadPanel('Queue'), Doctors: loadPanel('Doctors') }
const PANELS = { Queue: lazy(() => files.Queue), Doctors: lazy(() => files.Doctors) }

export default function App() {
  const [name, setName] = useState('Queue')
  const [search, setSearch] = useState('')
  const Panel = PANELS[name]

  return (
    <main>
      <button type="button" onClick={() => setName('Queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setName('Doctors')}>الأطباء</button>
      <p><label>بحث <input value={search} onChange={e => setSearch(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل…</p>}>
        <Panel search={search} />
      </Suspense>
    </main>
  )
}
//// Queue.jsx
const names = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function Queue({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// Doctors.jsx
const names = ['د. هالة', 'د. سامي']

export default function Doctors({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// net.js
const files = { Queue: () => import('./Queue'), Doctors: () => import('./Doctors') }

export function loadPanel(name) {
  console.log('طلب ' + name)
  return new Promise(done => setTimeout(done, 400)).then(files[name])
}` },
                  { why: "lazy واحدة للاتنين", code: R`import { lazy, Suspense, useState } from 'react'
import { loadPanel } from './net'

const Only = lazy(() => loadPanel('Queue'))
const PANELS = { Queue: Only, Doctors: Only }

export default function App() {
  const [name, setName] = useState('Queue')
  const [search, setSearch] = useState('')
  const Panel = PANELS[name]

  return (
    <main>
      <button type="button" onClick={() => setName('Queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setName('Doctors')}>الأطباء</button>
      <p><label>بحث <input value={search} onChange={e => setSearch(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل…</p>}>
        <Panel search={search} />
      </Suspense>
    </main>
  )
}
//// Queue.jsx
const names = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function Queue({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// Doctors.jsx
const names = ['د. هالة', 'د. سامي']

export default function Doctors({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// net.js
const files = { Queue: () => import('./Queue'), Doctors: () => import('./Doctors') }

export function loadPanel(name) {
  console.log('طلب ' + name)
  return new Promise(done => setTimeout(done, 400)).then(files[name])
}` }
                ],
                also: [R`import { lazy, Suspense, useState } from 'react'
import { loadPanel } from './net'

const Queue = lazy(() => loadPanel('Queue'))
const Doctors = lazy(() => loadPanel('Doctors'))

export default function App() {
  const [name, setName] = useState('Queue')
  const [search, setSearch] = useState('')

  return (
    <main>
      <button type="button" onClick={() => setName('Queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setName('Doctors')}>الأطباء</button>
      <p><label>بحث <input value={search} onChange={e => setSearch(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل…</p>}>
        {name === 'Queue' ? <Queue search={search} /> : <Doctors search={search} />}
      </Suspense>
    </main>
  )
}
//// Queue.jsx
const names = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function Queue({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// Doctors.jsx
const names = ['د. هالة', 'د. سامي']

export default function Doctors({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// net.js
const files = { Queue: () => import('./Queue'), Doctors: () => import('./Doctors') }

export function loadPanel(name) {
  console.log('طلب ' + name)
  return new Promise(done => setTimeout(done, 400)).then(files[name])
}`,
                  R`import { lazy, Suspense, useState } from 'react'
import { loadPanel } from './net'

const made = new Map()

function getPanel(name) {
  if (!made.has(name)) made.set(name, lazy(() => loadPanel(name)))
  return made.get(name)
}

export default function App() {
  const [name, setName] = useState('Queue')
  const [search, setSearch] = useState('')
  const Panel = getPanel(name)

  return (
    <main>
      <button type="button" onClick={() => setName('Queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setName('Doctors')}>الأطباء</button>
      <p><label>بحث <input value={search} onChange={e => setSearch(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل…</p>}>
        <Panel search={search} />
      </Suspense>
    </main>
  )
}
//// Queue.jsx
const names = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function Queue({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// Doctors.jsx
const names = ['د. هالة', 'د. سامي']

export default function Doctors({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// net.js
const files = { Queue: () => import('./Queue'), Doctors: () => import('./Doctors') }

export function loadPanel(name) {
  console.log('طلب ' + name)
  return new Promise(done => setTimeout(done, 400)).then(files[name])
}`,
                  R`import { lazy, Suspense, useState } from 'react'
import { loadPanel } from './net'

const PANELS = Object.fromEntries(['Queue', 'Doctors'].map(name => [name, lazy(() => loadPanel(name))]))

export default function App() {
  const [name, setName] = useState('Queue')
  const [search, setSearch] = useState('')
  const Panel = PANELS[name]

  return (
    <main>
      <button type="button" onClick={() => setName('Queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setName('Doctors')}>الأطباء</button>
      <p><label>بحث <input value={search} onChange={e => setSearch(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل…</p>}>
        <Panel search={search} />
      </Suspense>
    </main>
  )
}
//// Queue.jsx
const names = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function Queue({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// Doctors.jsx
const names = ['د. هالة', 'د. سامي']

export default function Doctors({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// net.js
const files = { Queue: () => import('./Queue'), Doctors: () => import('./Doctors') }

export function loadPanel(name) {
  console.log('طلب ' + name)
  return new Promise(done => setTimeout(done, 400)).then(files[name])
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { lazy, Suspense, useState } from 'react'
import { loadPanel } from './net'

const PANELS = {
  Queue: lazy(() => loadPanel('Queue')),
  Doctors: lazy(() => loadPanel('Doctors')),
}

export default function App() {
  const [name, setName] = useState('Queue')
  const [search, setSearch] = useState('')
  const Panel = PANELS[name]

  return (
    <main>
      <button type="button" onClick={() => setName('Queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setName('Doctors')}>الأطباء</button>
      <p><label>بحث <input value={search} onChange={e => setSearch(e.target.value)} /></label></p>
      <Suspense fallback={<p>بيحمّل…</p>}>
        <Panel search={search} />
      </Suspense>
    </main>
  )
}
//// Queue.jsx
const names = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function Queue({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// Doctors.jsx
const names = ['د. هالة', 'د. سامي']

export default function Doctors({ search }) {
  return <ul>{names.filter(n => n.includes(search)).map(n => <li key={n}>{n}</li>)}</ul>
}
//// net.js
const files = { Queue: () => import('./Queue'), Doctors: () => import('./Doctors') }

export function loadPanel(name) {
  console.log('طلب ' + name)
  return new Promise(done => setTimeout(done, 400)).then(files[name])
}
~~~

- [[lazy()]] جوه [[App]] بتتعمل مع كل رسمة، والكتابة في البحث رسمة. الجدول برّه بيتعمل مرة واحدة.
- الجدول مش بيطلب حاجة: [[lazy]] بتستنى أول رسمة. فملف الأطباء مبينزلش غير لما تفتح تابهم.
- [[const Panel = PANELS[name]]] بتختار component موجود، مبتعملش واحد جديد، والـ linter بيقبلها.
- **الحل اللي شكله صح:** [[useMemo(() => lazy(…), [name])]]. البحث بيتصلّح، بس كل رجوع لتاب بيعمل [[lazy]] جديدة و«بيحمّل…» بترجع.` },
            { lvl: "تطبيق", t: R`**«حاول تاني» اللي مبيحاولش:** أول طلبين للتقارير بيفشلوا، والتالت بينجح. الزرار دلوقتي بيعيد نفس الفشل من غير ما يطلب. خلّيه يطلب فعلًا. ولو المحاولة التانية فشلت كمان، يظهر جنبه زرار «حدّث الصفحة» بيعمل [[location.reload()]]. (من قسم ٣)`,
              done: R`أول فشل: «حاول تاني» لوحده. تاني فشل: الاتنين. تالت محاولة: التقارير.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

const Reports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}`,
                checks: [
                  { say: R`أول فشل: «حاول تاني» من غير «حدّث الصفحة»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const { answers } = exports('net'), set = (...list) => { answers.length = 0; answers.push(...list) }, asked = () => logs().filter(l => l === 'طلب ملف التقارير').length, broken = () => page().includes('منزلش'), done = () => page().includes('الأحد 58'); await click(btn('التقارير')); await pass(250); return await until(broken) && !!btn('حاول تاني') && !btn('حدّث الصفحة') && asked() === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«حاول تاني» بيطلب من جديد، والتقارير بتظهر`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const { answers } = exports('net'), set = (...list) => { answers.length = 0; answers.push(...list) }, asked = () => logs().filter(l => l === 'طلب ملف التقارير').length, broken = () => page().includes('منزلش'), done = () => page().includes('الأحد 58'); set(false, true); await click(btn('التقارير')); await pass(250); if (!await until(broken)) return false; await click(btn('حاول تاني')); await pass(250); return await until(() => done() && !broken()) && asked() === 2 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`فشل مرتين: «حدّث الصفحة» ظهر، و«حاول تاني» لسه شغال`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const { answers } = exports('net'), set = (...list) => { answers.length = 0; answers.push(...list) }, asked = () => logs().filter(l => l === 'طلب ملف التقارير').length, broken = () => page().includes('منزلش'), done = () => page().includes('الأحد 58'); await click(btn('التقارير')); await pass(250); if (!await until(broken)) return false; await click(btn('حاول تاني')); await pass(250); if (!await until(() => broken() && !!btn('حدّث الصفحة') && !!btn('حاول تاني'))) return false; await click(btn('حاول تاني')); await pass(250); return await until(done) && asked() === 3 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`نزلت؟ قفل وفتح من غير طلب جديد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const { answers } = exports('net'), set = (...list) => { answers.length = 0; answers.push(...list) }, asked = () => logs().filter(l => l === 'طلب ملف التقارير').length, broken = () => page().includes('منزلش'), done = () => page().includes('الأحد 58'); set(true); await click(btn('التقارير')); await pass(250); if (!await until(done)) return false; await click(btn('التقارير')); if (done()) return false; await click(btn('التقارير')); return done() && asked() === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«حدّث الصفحة» بيبدأ الصفحة من الأول`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const { answers } = exports('net'), set = (...list) => { answers.length = 0; answers.push(...list) }, asked = () => logs().filter(l => l === 'طلب ملف التقارير').length, broken = () => page().includes('منزلش'), done = () => page().includes('الأحد 58'); await click(btn('التقارير')); if (!await until(broken)) return false; await click(btn('حاول تاني')); if (!await until(() => broken() && !!btn('حدّث الصفحة'))) return false; await click(btn('حدّث الصفحة')); return await until(() => !!btn('التقارير') && !broken() && !btn('حدّث الصفحة'))` }
                ],
                bad: [
                  { why: "boundary بيرجع لحالته بس: نفس الـ lazy بالفشل المحفوظ", code: R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(FirstReports)
  const [retries, setRetries] = useState(0)

  function handleRetry() {
    setRetries(retries + 1)
  }

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary onRetry={handleRetry} canReload={retries > 0}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        {this.props.canReload && <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>}
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}` },
                  { why: "«حدّث الصفحة» من أول فشل", code: R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(FirstReports)
  const [retries, setRetries] = useState(0)

  function handleRetry() {
    setRetries(retries + 1)
    setReports(lazy(loadReports))
  }

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary onRetry={handleRetry} canReload>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        {this.props.canReload && <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>}
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}` },
                  { why: "key جديد على الـ boundary بدل lazy جديدة", code: R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(FirstReports)
  const [retries, setRetries] = useState(0)

  function handleRetry() {
    setRetries(retries + 1)
  }

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary key={retries} onRetry={handleRetry} canReload={retries > 0}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        {this.props.canReload && <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>}
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}` },
                  { why: "بينادي loadReports ومبيديهاش لـ lazy", code: R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(FirstReports)
  const [retries, setRetries] = useState(0)

  function handleRetry() {
    setRetries(retries + 1)
    loadReports().catch(() => {})
  }

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary onRetry={handleRetry} canReload={retries > 0}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        {this.props.canReload && <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>}
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}` },
                  { why: "تحديث الصفحة لوحده بدل زرار", code: R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(FirstReports)
  const [retries, setRetries] = useState(0)

  function handleRetry() {
    setRetries(retries + 1)
    location.reload()
  }

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary onRetry={handleRetry} canReload={retries > 0}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        {this.props.canReload && <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>}
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}` }
                ],
                also: [R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [tries, setTries] = useState([FirstReports])
  const Reports = tries.at(-1)

  function handleRetry() {
    setTries([...tries, lazy(loadReports)])
  }

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary onRetry={handleRetry} canReload={tries.length > 1}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        {this.props.canReload && <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>}
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}`,
                  R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(FirstReports)

  function handleRetry() {
    setReports(lazy(loadReports))
  }

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary onRetry={handleRetry}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false, retries: 0 }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false, retries: this.state.retries + 1 })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        {this.state.retries > 0 && <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>}
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}`,
                  R`import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

let Reports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [retries, setRetries] = useState(0)

  function handleRetry() {
    setRetries(retries + 1)
    Reports = lazy(loadReports)
  }

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary onRetry={handleRetry} canReload={retries > 0}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        {this.props.canReload && <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>}
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { lazy, Suspense, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { loadReports } from './net'

const FirstReports = lazy(loadReports)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(FirstReports)
  const [retries, setRetries] = useState(0)

  function handleRetry() {
    setRetries(retries + 1)
    setReports(lazy(loadReports))
  }

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>التقارير</button>
      {isOpen && (
        <ErrorBoundary onRetry={handleRetry} canReload={retries > 0}>
          <Suspense fallback={<p>بيحمّل التقارير…</p>}>
            <Reports />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div role="alert">
        <p>الجزء ده منزلش.</p>
        <button type="button" onClick={this.handleRetry}>حاول تاني</button>{' '}
        {this.props.canReload && <button type="button" onClick={() => location.reload()}>حدّث الصفحة</button>}
      </div>
    )
  }
}
//// Reports.jsx
export default function Reports() {
  return <p>السبت 41، الأحد 58</p>
}
//// net.js
// رد لكل طلب، بالترتيب. false يعني الملف منزلش
export const answers = [false, false, true]

export async function loadReports() {
  console.log('طلب ملف التقارير')
  const isUp = answers.shift() ?? true
  await new Promise(done => setTimeout(done, 200))
  if (!isUp) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}
~~~

- الـ [[lazy]] الأولى برّه: لو نجحت، القفل والفتح من غير طلب. و state شايلة الحالية، عشان نبدّلها لما تفشل.
- [[setReports(lazy(loadReports))]] لازم تحصل مع رجوع الـ boundary لحالته. واحدة من غير التانية متنفعش.
- «حدّث الصفحة» بعد تاني فشل: يا النت مقطوع، يا الموقع اتنشر من جديد والملف القديم اتشال، وساعتها التحديث هو الحل.
- **الغلطات الشائعة:** [[key]] جديد على الـ boundary (بيبدأ من جديد بنفس الـ [[lazy]] الفاشلة)، و [[location.reload()]] لوحدها من غير ما المستخدم يختار: كلامه اللي مكتبوش السيرفر بيضيع.` },
            { lvl: "تحدي", t: R`**توقّع الملفات:** في [[react-lab]]، صفحتين [[lazy]]، والاتنين بيستوردوا [[pounds]] من [[src/money.ts]]. اعمل [[npm run build]] مرتين: مرة كده، ومرة بعد ما [[App]] نفسها تستورد [[pounds]] وتستخدمها. قبل كل مرة اكتب توقّعك: كام ملف JavaScript، و [[money]] هتبقى فين؟ (من قسم ٤)

~~~ts src/money.ts
export const pounds = (amount: number) => amount.toLocaleString('en-US') + ' جنيه'
~~~

~~~tsx src/Invoices.tsx
import { pounds } from './money'

export default function Invoices() {
  return <p>فاتورة سلمى: {pounds(1450)}</p>
}
~~~

وفي [[Reports.tsx]] زوّد [[<p>الإجمالي: {pounds(14850)}</p>]] تحت الرسم.`,
              done: R`توقّعين، وقايمتين من [[dist/assets]]، وسبب لكل فرق.`,
              sol: R`[[App]] في المرة الأولى:

~~~tsx src/App.tsx
import { lazy, Suspense, useState } from 'react'

const Reports = lazy(() => import('./Reports'))
const Invoices = lazy(() => import('./Invoices'))

export default function App() {
  const [page, setPage] = useState('')

  return (
    <main>
      <button onClick={() => setPage('reports')}>التقارير</button>
      <button onClick={() => setPage('invoices')}>الفواتير</button>
      <Suspense fallback={<p>بيحمّل…</p>}>
        {page === 'reports' && <Reports />}
        {page === 'invoices' && <Invoices />}
      </Suspense>
    </main>
  )
}
~~~

~~~text أول مرة: ٤ ملفات
dist/assets/money-BajYqawx.js       0.06 kB
dist/assets/Invoices-OdwPyWKb.js    0.18 kB
dist/assets/index-B_E8y6Hr.js     221.35 kB
dist/assets/Reports-CYsdjNct.js   355.99 kB
~~~

[[money]] محتاجينها صفحتين، ومش محتاجها أول فتح. فـ Vite عملت لها ملف لوحده، 0.06 kB. اللي يفتح «الفواتير» بينزّل ملفين.

وبعد [[import { pounds } from './money']] و [[<p>دخل النهارده: {pounds(2300)}</p>]] في [[App]]:

~~~text تاني مرة: ٣ ملفات
dist/assets/Invoices-C_STxgVt.js    0.14 kB
dist/assets/index-BwekpqMd.js     221.25 kB
dist/assets/Reports-BtlEjCzh.js   355.97 kB
~~~

[[App]] بتنزل دايمًا، فـ [[money]] راحت معاها في [[index]]، ومحدش محتاج يطلبها تاني.

**الدرس:** انت بتختار مكان الـ [[import()]] بس. توزيع المشترك على Vite، ومحدش بينزّل نفس الكود مرتين. ولو الملفات الصغيرة كترت، ده معناه إنك قسّمت زيادة.` }
          ],
          sol: R`الزرار بيختفي هو كمان، والشاشة كلها «بيحمّل التقارير…» لحد ما الملف يوصل. كل اللي جوه [[<Suspense>]] بيستنى سوا، حتى اللي كان ظاهر من بدري. عشان كده الـ boundary بيتحط حوالين الجزء اللي بيستنى بس.`,
          ref: [
            { t: "react.dev: lazy", url: "https://react.dev/reference/react/lazy" },
            { t: "react.dev: Suspense", url: "https://react.dev/reference/react/Suspense" },
            { t: "React 19: Improvements to Suspense", url: "https://react.dev/blog/2024/04/25/react-19-upgrade-guide#improvements-to-suspense" },
            { t: "Vite: Load Error Handling", url: "https://vite.dev/guide/build#load-error-handling" }
          ]
        }
      ]
    }
]);
