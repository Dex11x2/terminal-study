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
        },
        {
          cmd: "use(Promise)",
          title: "اقرا promise في الـ render: use، والـ cache، وإعادة التحميل",
          learn: R`تعرض بيانات من السيرفر من غير [[isLoading]] ولا [[useEffect]]، وتحفظ الطلب عشان ميتكررش، وتحدّثه، وتجهّزه قبل الدوسة. وتعرف حدود الـ cache اللي كتبته بإيدك.`,
          out: R`ملف [[slots.js]] من ١٥ سطر، ومواعيد فروع مبتتلخبطش ولا بتتطلب مرتين، وأرقام بالمللي ثانية للفرق بين دوسة عادية ودوسة متجهّزة.`,
          pre: [{ to: "react/lazy و Suspense", why: R`[[<Suspense>]] هو اللي هيعرض الانتظار` }, { to: "react/race condition", why: R`هنشوف ليه المشكلة دي راحت هنا` }, { to: "react/ErrorBoundary", why: R`هيمسك الطلب اللي فشل` }, { to: "react/useTransition و useDeferredValue", why: R`القديم يفضل وقت التحديث` }],
          desc: R`[[use(promise)]] بترجّع القيمة اللي جوه الـ promise. لسه موصلتش؟ أقرب [[<Suspense>]] بيظهر. فشلت؟ أقرب boundary. الصعب مش [[use]]، الصعب إن الـ promise تفضل هي هي بين الرسمات. هتشوف اللفة اللي مبتخلصش، وتقفلها بـ [[Map]].`,
          example: R`import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time}</li>)}</ul>
}

export default function BranchSlots() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    startTransition(() => setSlotsPromise(refreshSlots('طنطا')))
  }

  return (
    <main>
      <button type="button" onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <ErrorBoundary onRetry={() => setSlotsPromise(refreshSlots('طنطا'))}>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}`,
          try: R`في صندوق قسم ٤ شيل [[cache.delete(branch)]] من [[slots.js]]، وشغّل. دوس «حدّث» مرة. توقّع: هيتطلب طلب جديد؟`,
          flag: "script",
          deep: {
            why: R`[[useEffect]] بتبدأ الطلب بعد الرسم، ومعاها ٣ states وشرطين، وحماية من رد قديم. كل component بيعيدهم. مع [[use]] الـ component بيكتب حالة النجاح بس، والانتظار والفشل مكانهم فوقه.`,
            how: R`React بتلزق على الـ promise نفسها علامة: مستنية، أو نجحت ومعاها القيمة، أو فشلت. [[use]] بتقرا العلامة دي. فأول رسمة بتقف، ولما الـ promise تخلص React بترسم الـ component من الأول، و [[use]] تلاقي القيمة جاهزة على **نفس الـ promise**. لو لقت واحدة جديدة، العلامة «مستنية»، ومن أول وجديد.`,
            when: R`بيانات الشاشة محتاجاها عشان تترسم. **مش** حفظ ولا حذف (دي actions). وفي مشروع حقيقي متكتبش الـ cache بإيدك: مكتبة زي TanStack Query، أو framework، هي صاحبته.`,
            mistakes: R`[[use(fetch(…))]] جوه الرسم (قسم ٢). [[.then]] على promise محفوظة، فبقت جديدة (قسم ٢). [[try/catch]] حوالين [[use]] (قسم ٤). تمسح الفشل من الـ cache لوحده وانت بتطلب في الرسم (قسم ٤). تنسى الـ cache لما المستخدم يخرج (قسم ٣).`
          },
          teach: R`## المشكلة: تلات states عشان سطر واحد

ده اللي بتكتبه مع كل طلب من ساعة «fetch في useEffect»:

~~~jsx
const [slots, setSlots] = useState(null)
const [error, setError] = useState(null)
const [isLoading, setIsLoading] = useState(true)
// useEffect، و ignore عشان رد قديم ميكتبش فوق الجديد
if (isLoading) return <p>بيجيب المواعيد…</p>
if (error) return <p>المواعيد منزلتش</p>
return <List slots={slots} />
~~~

السطر الأخير هو الشغل. الباقي بيتكرر في كل component.

---

## ١. [[use(promise)]]: القيمة على طول

~~~react 190 App.jsx
import { Suspense, use } from 'react'
import { askSlots } from './api'

const tanta = askSlots('طنطا')

function Slots({ slotsPromise }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time}</li>)}</ul>
}

export default function App() {
  return (
    <main>
      <h3>مواعيد طنطا</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={tanta} />
      </Suspense>
    </main>
  )
}
//// api.js helper
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 1000))
}
~~~

- الـ promise **مستنية**: الـ component بيقف، و [[<Suspense>]] يعرض البديل.
- **نجحت**: [[use]] بترجّع القيمة، ومفيش [[if]].
- **فشلت**: [[use]] بترمي الخطأ، وأقرب [[ErrorBoundary]] يمسكه.

الـ promise هنا اتعملت برّه الـ component. ولو جوه؟

---

## ٢. promise جديدة كل رسمة: لفّة مبتخلصش

دوس «افتح»، وعدّ «طلب» في الـ Console. وبعدها «اقفل»:

~~~react 170 App.jsx
import { Suspense, use, useState } from 'react'
import { askSlots } from './api'

function Slots() {
  const slots = use(askSlots('طنطا'))
  return <p>{slots.join('، ')}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'افتح'}</button>
      {isOpen && <Suspense fallback={<p>بيجيب المواعيد…</p>}><Slots /></Suspense>}
    </main>
  )
}
//// api.js helper
let count = 0

export function askSlots(branch) {
  count += 1
  console.log('طلب ' + count)
  return new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 500))
}
~~~

طلب كل نص ثانية، والمواعيد عمرها ما ظهرت، ومفيش خطأ. الـ component وقف قبل ما يظهر، فـ React مبتحفظش منه حاجة. الرد وصل؟ بترسمه من الأول، و [[askSlots]] تعمل promise **جديدة**، مستنية. وبـ [[fetch]] حقيقي في Vite، لقينا ٢٢ طلب في ٣ ثواني.

نفس المشكلة في شكلين تانيين:

- **[[useState(() => askSlots(…))]] أو [[useMemo]] في نفس الـ component:** مبتتحفظش، لنفس السبب. تنفع في **الأب**، فوق [[<Suspense>]].
- **[[use(getSlots().then(…))]]:** حتى لو [[getSlots]] بترجّع نفس الـ promise، [[.then]] بتعمل واحدة جديدة.

### رسالة [[uncached promise]]

بتظهر لو الـ promise الجديدة بتخلص في لحظتها، زي [[.then]] على رد وصل:

~~~text الـ Console
A component was suspended by an uncached promise. Creating promises inside a Client Component
or hook is not yet supported, except via a Suspense-compatible library or framework.
~~~

مع طلب بطيء مشفناش أي رسالة. اللي هتشوفه: تحميل مبيخلصش، وتاب Network بيزيد.

---

## ٣. احفظ الـ promise: cache بـ [[Map]]

أول طلب للفرع بيتحفظ، واللي بعده ياخد نفس الـ promise. دوس «القاهرة» (بطيئة) وعلى طول «طنطا»:

~~~react 210 App.jsx
import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  return <p>{slots.join('، ')}</p>
}

export default function App() {
  const [branch, setBranch] = useState('المنصورة')

  return (
    <main>
      {['المنصورة', 'القاهرة', 'طنطا'].map(name => (
        <button key={name} onClick={() => setBranch(name)}>{name}</button>
      ))}
      <h3>مواعيد {branch}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots branch={branch} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}
//// api.js helper
const slots = { 'المنصورة': ['4:00', '4:30'], 'القاهرة': ['6:00', '9:00'], 'طنطا': ['5:00', '7:00'] }

export function askSlots(branch) {
  console.log('طلب ' + branch)
  const ms = branch === 'القاهرة' ? 2000 : 500
  return new Promise(done => setTimeout(() => {
    console.log('رد ' + branch)
    done(slots[branch])
  }, ms))
}
~~~

~~~text الـ Console بعد الدوستين
طلب القاهرة
طلب طنطا
رد طنطا
رد القاهرة
~~~

رد القاهرة وصل الأخير، والشاشة فضلت على مواعيد طنطا. في «race condition» كنت محتاج [[ignore]]، لأن كل رد بيكتب في نفس الـ state. هنا مفيش حد بيكتب: كل رد في promise بتاعة فرعه، والـ component بيقرا فرعه هو. وارجع لـ «القاهرة»: على طول، من غير طلب.

### حدود الـ cache ده

| الحد | اللي بيحصل | تعمل إيه |
|---|---|---|
| بيكبر | كل فرع اتفتح بيفضل في الذاكرة | امسح الأقدم بعد عدد معين |
| بيقدم | المواعيد من ساعة | «حدّث»، وامسح بعد أي حجز (قسم ٤) |
| المستخدم خرج | حجوزات سلمى لسه موجودة لكريم اللي دخل بعدها | [[cache.clear()]] مع الخروج |
| الفشل اتحفظ | نفس الخطأ كل مرة | امسحه مع «حاول تاني» (قسم ٤) |

---

## ٤. حدّث، ولو فشل حاول تاني

امسح القديم، واطلب، وحط الـ promise الجديدة في state. الطلب التالت هنا بيفشل عن قصد. دوس «حدّث»، ولما يخلص دوسه تاني:

~~~react 210 App.jsx
import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  return <p>{use(slotsPromise)}</p>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    startTransition(() => setSlotsPromise(refreshSlots('طنطا')))
  }

  return (
    <main>
      <button onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <ErrorBoundary onRetry={() => setSlotsPromise(refreshSlots('طنطا'))}>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}
//// api.js helper
let count = 0

export function askSlots(branch) {
  count += 1
  const turn = count
  console.log('طلب ' + turn)
  return new Promise((done, fail) => setTimeout(() => {
    if (turn === 3) fail(new Error('السيرفر وقع'))
    else done(branch + '، نسخة ' + turn)
  }, 900))
}
~~~

- **[[startTransition]]:** «نسخة 1» فضلت، والزرار بيقول «بيحدّث…». من غيرها «بيجيب المواعيد…» كانت هتمسحها.
- **[[ErrorBoundary]]:** الطلب التالت فشل. و«حاول تاني» بينادي [[refreshSlots]]: الـ promise الفاشلة محفوظة، ولازم تتمسح.

**متمسحش الفشل لوحده** جوه [[getSlots]] بـ [[.catch(() => cache.delete(branch))]] وانت بتناديها في الرسم زي قسم ٣. جرّبناها: فشل، مسح، رسم، طلب جديد، وفشل تاني: ١٧ طلب في ثانيتين ونص.

### [[try/catch]] مش هتنفع

[[use]] بتوقف الـ component عن طريق رمية جواها، والـ [[catch]] هتمسكها هي:

~~~text اللي وصل للـ catch
Suspense Exception: This is not a real error! It's an implementation detail of $__btuse$__bt to interrupt
the current render. You must either rethrow it immediately, or move the $__btuse$__bt call outside of the
$__bttry/catch$__bt block.
~~~

والشاشة وقفت عندنا على كلام الـ [[catch]]، حتى بعد ما الرد وصل.

---

## ٥. ابدأ الطلب قبل الدوسة

الماوس بيوصل للزرار قبل الدوسة بشوية. افتح «طنطا»، وبعدها قف على «القاهرة» ثانية ودوس:

~~~react 190 App.jsx
import { startTransition, Suspense, use, useEffect, useState } from 'react'
import { getSlots } from './slots'
import { press, shown } from './clock'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  useEffect(() => shown(branch), [branch])
  return <p>{slots}</p>
}

export default function App() {
  const [branch, setBranch] = useState('')

  function open(name) {
    press()
    startTransition(() => setBranch(name))
  }

  return (
    <main>
      <button onClick={() => open('طنطا')}>طنطا</button>{' '}
      <button onPointerEnter={() => getSlots('القاهرة')} onFocus={() => getSlots('القاهرة')} onClick={() => open('القاهرة')}>
        القاهرة
      </button>
      {branch && <Suspense key={branch} fallback={<p>بيجيب المواعيد…</p>}><Slots branch={branch} /></Suspense>}
    </main>
  )
}
//// slots.js
const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise(done => setTimeout(() => done(branch + ': 5:00، 7:00'), 600))
}
//// clock.js helper
let start = 0

export function press() {
  start = performance.now()
}

export function shown(name) {
  console.log(name + ' ظهرت بعد ' + Math.round(performance.now() - start) + 'ms')
}
~~~

| شفنا في Chrome (الرد بياخد 600ms) | ظهرت بعد |
|---|---|
| دوسة من غير تجهيز | 623ms |
| الماوس وقف 800ms، ودوسة | 5ms |
| الكيبورد: Tab، وبعد 800ms اضغط Enter | 2ms |
| لمسة موبايل 100ms | 506ms |

[[onPointerEnter]] للماوس ولأول ما الصباع يلمس، و [[onFocus]] للكيبورد. والـ cache بيخلّي التكرار من غير طلب زيادة. ومن غير [[startTransition]]، «بيجيب المواعيد…» ظهرت حوالي 300ms حتى والرد واصل.

---

## ٦. من غير props: promise في context

~~~react 150 App.jsx
import { createContext, Suspense, use } from 'react'
import { askUser } from './api'

const UserContext = createContext(null)
const userPromise = askUser()

function Hello({ isGuest }) {
  if (isGuest) return <p>أهلًا بيك في دورك</p>
  const user = use(use(UserContext))
  return <p>أهلًا يا {user.name}</p>
}

export default function App() {
  return (
    <UserContext value={userPromise}>
      <Hello isGuest />
      <Suspense fallback={<p>لحظة…</p>}><Hello /></Suspense>
    </UserContext>
  )
}
//// api.js helper
export function askUser() {
  return new Promise(done => setTimeout(() => done({ name: 'سلمى' }), 800))
}
~~~

[[use]] مرتين: الأولى بتقرا الـ context زي [[useContext]] وبترجّع الـ promise، والتانية بتقرا الـ promise. والسطر ده جه **بعد [[return]]**، وده ممنوع في أي hook.

---

## الخلاصة

- [[use(promise)]] بترجّع القيمة. الانتظار لـ [[<Suspense>]]، والفشل لـ [[ErrorBoundary]].
- الـ promise لازم تفضل هي هي: من cache، أو من state في الأب.
- حدّث = امسح، واطلب، و [[startTransition]].
- في مشروع حقيقي الـ cache ده شغل مكتبة: درس «useQuery».

---

## للرجوع: تفاصيل [[use]]

### [[use]] في [[if]] و loop

[[use]] مش hook، فقاعدة «أول الـ component» مش عليها. بس لازم تتنادى جوه component أو hook، مش في [[onClick]].

~~~jsx
if (showBranch) names.push(use(BranchContext))
for (const slotsPromise of promises) all.push(use(slotsPromise))
~~~

اعمل الـ promises كلها **قبل** أول [[use]]. طلبين بـ 500ms في component واحد: [[use(askA())]] وبعدها [[use(askB())]] ظهروا بعد 1050، والتاني استنى الأول. لما بدأنا الاتنين الأول: 500.

### متبصّش على [[promise.status]]

React بتلزق [[status]] و [[value]] على الـ promise. متعملش [[if (promise.status === 'fulfilled') return promise.value]] عشان تعدّي [[use]]: الوثائق بتقول ده بيكسر Suspense والـ DevTools. الشرط يبقى على حاجة عندك انت، زي [[isGuest]].

### cache بيقول لـ React إن الرد جاهز

لو بتكتب مكتبة، حط العلامة بإيدك، و [[use]] تاخد القيمة من أول رسمة:

~~~js
const promise = askSlots(branch)
promise.status = 'pending'
promise.then(
  value => { promise.status = 'fulfilled'; promise.value = value },
  reason => { promise.status = 'rejected'; promise.reason = reason },
)
~~~

مع كده، دوسة قسم ٥ بعد 800ms ظهرت في 0ms من غير [[startTransition]].

### الـ linter و [[try/catch]]

~~~text ESLint: react-hooks/rules-of-hooks
React Hook "use" cannot be called in a try/catch block.
~~~

صفحة القاعدة في الوثائق بتقول إن الـ [[catch]] عمرها ما هتشتغل. في 19.3.1 اشتغلت، وده أسوأ: الشاشة بتقف على رسالة غلط.

### [[use(browser('السبب'))]]

لـ component محتاج المتصفح ([[localStorage]] مثلًا) في موقع بيترسم على السيرفر. [[browser]] من [[react-dom]]. على السيرفر الـ [[fallback]] هو اللي بيتكتب في الـ HTML، وفي المتصفح بترجّع [[undefined]] والـ component بيكمّل. هتحتاجها في درس «SSR و hydration».`,
          lines: [
            R`[[use]] بتقرا الـ promise، والباقي للانتظار والتحديث`,
            R`نفس الـ class بتاعة قسم ٤`,
            R`ملف الـ cache: هات، وحدّث`,
            R`بياخد الـ promise جاهزة، مبيعملهاش`,
            R`بيقف هنا لحد ما الرد يوصل`,
            R`حالة النجاح بس، من غير [[if]]`,
            R`آخر الـ component اللي بيقرا`,
            R`الأب: صاحب الـ promise والأزرار`,
            R`فوق [[<Suspense>]]، فالـ state بتتحفظ`,
            R`[[isPending]] طول ما الجديدة لسه موصلتش`,
            R`زرار التحديث بينادي دي`,
            R`امسح، واطلب، والقديم فاضل على الشاشة`,
            R`آخر [[handleRefresh]] بتاعة الزرار`,
            R`الشكل: زرار وتحته المواعيد`,
            R`العنصر اللي حوالين الكل`,
            R`كلام الزرار هو علامة التحديث`,
            R`فشل؟ [[refreshSlots]] بتمسح الفشل وتطلب`,
            R`أول تحميل بس، مش مع التحديث`,
            R`نفس الـ promise مع كل رسمة`,
            R`آخر الجزء اللي بيستنى الرد`,
            R`آخر الجزء اللي بيمسك الفشل`,
            R`آخر العنصر اللي حوالين الكل`,
            R`آخر الـ JSX`,
            R`آخر الـ component [[BranchSlots]]`
          ],
          practice: [
            { lvl: "سريع", t: R`**مين فيهم بيعمل promise جديدة كل رسمة؟** [[getUser(id)]] بترجّع promise من cache، و [[askUser(id)]] بتطلب من السيرفر كل مرة. كل سطر جوه component تحت [[<Suspense>]]. (من قسم ٢)

~~~jsx
const a = use(getUser(id))
const b = use(getUser(id).then(user => user.name))
const c = use(askUser(id))
const [promise] = useState(() => askUser(id))
const d = use(promise)
const e = use(userPromise) // prop، الأب عاملها في useState
~~~`,
              done: R`كلمة لكل واحد من الخمسة: محفوظة ولا جديدة، وليه.`,
              sol: R`| السطر | الحال | السبب |
|---|---|---|
| [[a]] | محفوظة | نفس الـ promise لنفس الـ [[id]] |
| [[b]] | **جديدة** | [[.then]] بترجّع promise جديدة حتى على واحدة محفوظة |
| [[c]] | **جديدة** | طلب جديد كل رسمة |
| [[d]] | **جديدة**، لحد ما يظهر | الـ component وقف قبل ما يظهر، فالـ [[useState]] بتاعته اترمت |
| [[e]] | محفوظة | الأب فوق [[<Suspense>]]، وظاهر، فالـ state بتاعته ثابتة |

تصليح [[b]]: [[use(getUser(id)).name]]. خد القيمة الأول، واشتغل عليها بعدها.

جرّبنا كل واحد لوحده: [[c]] و [[d]] تحميل مبيخلصش، و [[b]] بيظهر ومعاه رسالة [[uncached promise]]، والـ [[fallback]] بيرعش مع كل رسمة بعد كده.` },
            { lvl: "تطبيق", t: R`**المواعيد مبتظهرش:** «بيجيب المواعيد…» للأبد، والـ Console بتطلب من غير ما تقف. صلّح [[getSlots]] في [[slots.js]]: كل طبيب في كل يوم يتطلب مرة واحدة بس، والرجوع ليه على طول. (من قسم ٣)`,
              done: R`د. هالة السبت 5:00، والأحد 6:00، ود. سامي السبت 7:00. ٣ طلبات، والرجوع من غير طلب.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

export function getSlots(doctor, day) {
  return askSlots(doctor, day)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}`,
                checks: [
                  { say: R`المواعيد ظهرت بطلب واحد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; await remount(); const n = asked('هالة السبت'); await pass(2000); return await until(() => page().includes('5:00') && !waiting()) && asked('هالة السبت') <= n + 1 && asked('') <= n + 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`يوم تاني لنفس الطبيب: مواعيده هو`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; await click(btn('الأحد')); await pass(650); return await until(() => page().includes('6:00') && !page().includes('5:00') && !waiting()) && asked('هالة الأحد') === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`طبيب تاني في نفس اليوم: مواعيده هو`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; await click(btn('سامي')); await pass(650); return await until(() => page().includes('7:00') && !waiting()) && asked('سامي السبت') === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الرجوع لحاجة اتفتحت: على طول ومن غير طلب`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; await click(btn('الأحد')); await pass(650); if (!await until(() => page().includes('6:00'))) return false; await click(btn('سامي')); await pass(650); if (!await until(() => page().includes('8:00'))) return false; const n = asked(''), seen = watch(); await click(btn('هالة')); return page().includes('6:00') && !seen() && asked('') === n } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "المفتاح هو الطبيب بس: الأحد بيعرض مواعيد السبت", code: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(doctor, day) {
  const key = doctor
  if (!cache.has(key)) cache.set(key, askSlots(doctor, day))
  return cache.get(key)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}` },
                  { why: "المفتاح array: كل مرة واحدة جديدة", code: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(doctor, day) {
  const key = [doctor, day]
  if (!cache.has(key)) cache.set(key, askSlots(doctor, day))
  return cache.get(key)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}` },
                  { why: "الـ Map جوه الدالة", code: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

export function getSlots(doctor, day) {
  const cache = new Map()
  const key = doctor + '|' + day
  if (!cache.has(key)) cache.set(key, askSlots(doctor, day))
  return cache.get(key)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}` },
                  { why: "useMemo جوه الـ component اللي واقف", code: R`import { Suspense, use, useMemo, useState } from 'react'
import { askSlots } from './api'

function Slots({ doctor, day }) {
  const slots = use(useMemo(() => askSlots(doctor, day), [doctor, day]))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(doctor, day) {
  const key = doctor + '|' + day
  if (!cache.has(key)) cache.set(key, askSlots(doctor, day))
  return cache.get(key)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}` },
                  { why: "then على المحفوظة: promise جديدة، و«بيجيب» بترعش مع الرجوع", code: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(doctor, day) {
  const key = doctor + '|' + day
  if (!cache.has(key)) cache.set(key, askSlots(doctor, day))
  return cache.get(key).then(slots => slots)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}` },
                  { why: "آخر طلب بس محفوظ: الرجوع بيطلب تاني", code: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(doctor, day) {
  const key = doctor + '|' + day
  if (!cache.has(key)) cache.clear()
  if (!cache.has(key)) cache.set(key, askSlots(doctor, day))
  return cache.get(key)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}` }
                ],
                also: [R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(doctor, day) {
  const key = JSON.stringify([doctor, day])
  if (!cache.has(key)) cache.set(key, askSlots(doctor, day))
  return cache.get(key)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}`,
                  R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = {}

export function getSlots(doctor, day) {
  const key = doctor + '|' + day
  cache[key] ??= askSlots(doctor, day)
  return cache[key]
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}`,
                  R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(doctor, day) {
  if (!cache.has(doctor)) cache.set(doctor, new Map())
  const days = cache.get(doctor)
  if (!days.has(day)) days.set(day, askSlots(doctor, day))
  return days.get(day)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

function Slots({ doctor, day }) {
  const slots = use(getSlots(doctor, day))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('هالة')
  const [day, setDay] = useState('السبت')

  return (
    <main>
      <p>
        {['هالة', 'سامي'].map(name => <button key={name} type="button" onClick={() => setDoctor(name)}>د. {name}</button>)}
      </p>
      <p>
        {['السبت', 'الأحد'].map(name => <button key={name} type="button" onClick={() => setDay(name)}>{name}</button>)}
      </p>
      <h3>د. {doctor}، {day}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots doctor={doctor} day={day} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(doctor, day) {
  const key = doctor + '|' + day
  if (!cache.has(key)) cache.set(key, askSlots(doctor, day))
  return cache.get(key)
}
//// api.js
const times = {
  'هالة': { 'السبت': '5:00، 5:30', 'الأحد': '6:00، 6:30' },
  'سامي': { 'السبت': '7:00، 7:30', 'الأحد': '8:00، 8:30' },
}

export function askSlots(doctor, day) {
  console.log('طلب ' + doctor + ' ' + day)
  return new Promise(done => setTimeout(() => done(times[doctor][day]), 600))
}
~~~

- المفتاح فيه **كل حاجة بتغيّر الرد**. لو الطلب بقى فيه فرع كمان، الفرع يدخل المفتاح.
- [[[doctor, day]]] مفتاح شكله معقول، بس الـ [[Map]] بتقارن الـ array بمكانها، وكل رسمة array جديدة. اللفّة هترجع.
- [[useMemo]] في [[Slots]] مبتنفعش: الـ component بيقف قبل ما يظهر، فمفيش حاجة منه بتتحفظ.` },
            { lvl: "تطبيق", t: R`**اتحجز ولسه في القايمة:** «احجز» بيبعت الحجز، بس الميعاد بيفضل باين. بعد ما الحجز يتأكد، هات المواعيد من السيرفر من جديد. والقايمة القديمة تفضل قدام المستخدم لحد ما الجديدة توصل، من غير «بيجيب المواعيد…». (من قسم ٤)`,
              done: R`احجز 5:30: القايمة فاضلة و«بيحجز…» فوق، وبعدها 5:00 و 7:00 بس.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    startTransition(async () => {
      await bookSlot('طنطا', time)
    })
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}`,
                checks: [
                  { say: R`الميعاد اللي اتحجز اختفى، والباقي موجود`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const list = () => $$('main li').filter(x => x.checkVisibility()).map(x => x.seen.replace('احجز', '').trim()).join(), book = t => $$('main li').find(x => x.seen.includes(t))?.querySelector('button'), open = async () => { await remount(); await pass(450); return until(() => list() === '5:00,5:30,7:00') }; if (!await open()) return false; await click(book('5:30')); await pass(350); await pass(450); return await until(() => list() === '5:00,7:00' && !waiting()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`القايمة من السيرفر: ميعاد اتحجز من مكان تاني اختفى كمان`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const list = () => $$('main li').filter(x => x.checkVisibility()).map(x => x.seen.replace('احجز', '').trim()).join(), book = t => $$('main li').find(x => x.seen.includes(t))?.querySelector('button'), open = async () => { await remount(); await pass(450); return until(() => list() === '5:00,5:30,7:00') }; if (!await open()) return false; await click(book('5:30')); exports('api').server['طنطا'] = ['5:30', '7:00', '8:00']; await pass(350); await pass(450); return await until(() => list() === '7:00,8:00') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`طول الانتظار: القايمة القديمة مكانها، من غير «بيجيب»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const list = () => $$('main li').filter(x => x.checkVisibility()).map(x => x.seen.replace('احجز', '').trim()).join(), book = t => $$('main li').find(x => x.seen.includes(t))?.querySelector('button'), open = async () => { await remount(); await pass(450); return until(() => list() === '5:00,5:30,7:00') }; if (!await open()) return false; await click(book('5:30')); await pass(200); if (waiting() || !list().includes('5:00')) return false; await pass(300); return !waiting() && list().includes('5:00') && page().includes('بيحجز') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الطلب بيخرج بعد ما الحجز يتأكد، ومرة واحدة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const list = () => $$('main li').filter(x => x.checkVisibility()).map(x => x.seen.replace('احجز', '').trim()).join(), book = t => $$('main li').find(x => x.seen.includes(t))?.querySelector('button'), open = async () => { await remount(); await pass(450); return until(() => list() === '5:00,5:30,7:00') }; if (!await open()) return false; const n = asked('مواعيد'); await click(book('7:00')); await pass(250); if (asked('مواعيد') !== n) return false; await pass(100); await pass(500); return await until(() => list() === '5:00,5:30') && asked('مواعيد') === n + 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "بيطلب قبل الحجز ما يتأكد: القايمة القديمة بترجع", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    startTransition(async () => {
      const next = refreshSlots('طنطا')
      await bookSlot('طنطا', time)
      startTransition(() => setSlotsPromise(next))
    })
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}` },
                  { why: "من غير مسح: نفس الـ promise القديمة", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    startTransition(async () => {
      await bookSlot('طنطا', time)
      const next = refreshSlots('طنطا')
      startTransition(() => setSlotsPromise(next))
    })
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  return getSlots(branch)
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}` },
                  { why: "set من غير لفّة بعد await: «بيجيب» بتمسح القايمة", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    startTransition(async () => {
      await bookSlot('طنطا', time)
      const next = refreshSlots('طنطا')
      setSlotsPromise(next)
    })
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}` },
                  { why: "مسح من غير ما الـ state تتغير", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    startTransition(async () => {
      await bookSlot('طنطا', time)
      const next = refreshSlots('طنطا')
    })
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}` },
                  { why: "handler عادي من غير transition", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    bookSlot('طنطا', time).then(() => setSlotsPromise(refreshSlots('طنطا')))
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}` }
                ],
                also: [R`import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    startTransition(async () => {
      await bookSlot('طنطا', time)
      startTransition(() => setSlotsPromise(refreshSlots('طنطا')))
    })
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}`,
                  R`import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    startTransition(async () => {
      await bookSlot('طنطا', time)
      const next = refreshSlots('طنطا')
      await next
      startTransition(() => setSlotsPromise(next))
    })
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}`,
                  R`import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    startTransition(async () => {
      await bookSlot('طنطا', time)
      const next = refreshSlots('طنطا')
      startTransition(() => setSlotsPromise(next))
    })
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  const next = askSlots(branch)
  cache.set(branch, next)
  return next
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { Suspense, use, useState, useTransition } from 'react'
import { bookSlot } from './api'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise, onBook }) {
  const slots = use(slotsPromise)
  return <ul>{slots.map(time => <li key={time}>{time} <button type="button" onClick={() => onBook(time)}>احجز</button></li>)}</ul>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleBook(time) {
    startTransition(async () => {
      await bookSlot('طنطا', time)
      const next = refreshSlots('طنطا')
      startTransition(() => setSlotsPromise(next))
    })
  }

  return (
    <main>
      <h3>مواعيد طنطا {isPending && '(بيحجز…)'}</h3>
      <Suspense fallback={<p>بيجيب المواعيد…</p>}>
        <Slots slotsPromise={slotsPromise} onBook={handleBook} />
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// api.js
// المواعيد اللي على السيرفر
export const server = { 'طنطا': ['5:00', '5:30', '7:00'] }

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise(done => setTimeout(() => done([...server[branch]]), 400))
}

export function bookSlot(branch, time) {
  console.log('حجز ' + time)
  return new Promise(done => setTimeout(() => {
    server[branch] = server[branch].filter(slot => slot !== time)
    done()
  }, 300))
}
~~~

- الترتيب مهم: [[await bookSlot]] الأول، وبعدها [[refreshSlots]]. لو الاتنين خرجوا سوا، السيرفر ممكن يرد بالقايمة قبل ما الحجز يتسجّل.
- بعد [[await]] لفّة جديدة من [[startTransition]]، زي «async transitions». من غيرها «بيجيب المواعيد…» بتمسح القايمة.
- ليه مش [[filter]] على القايمة عندك وخلاص؟ حد تاني ممكن يكون حجز ميعاد غيره في نفس الدقيقة. السيرفر هو اللي عارف.` },
            { lvl: "تطبيق", t: R`**الغلطة اللي بتطاردك:** أول طلب لـ «طنطا» بيفشل. «حاول تاني» مبيطلبش، ولو رحت «القاهرة» الرسالة لسه مكانها. صلّح الاتنين، وفي قسم ٤ السطر اللي شكله أسهل ومينفعش. (من قسم ٤)`,
              done: R`«حاول تاني» بطلب جديد ومواعيد. و«القاهرة» بتعرض مواعيدها حتى وطنطا فاشلة.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { Suspense, use, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots } from './slots'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  return <p>{slots}</p>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')

  return (
    <main>
      <button type="button" onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button type="button" onClick={() => setBranch('القاهرة')}>القاهرة</button>
      <h3>مواعيد {branch}</h3>
      <ErrorBoundary>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots branch={branch} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}
//// api.js
const times = { 'طنطا': '5:00، 5:30', 'القاهرة': '6:00، 9:00' }
let failures = 1

// أول طلب لطنطا بيفشل، واللي بعده بينجح
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    if (branch === 'طنطا' && failures > 0) {
      failures -= 1
      fail(new Error('السيرفر رد بـ 500'))
    } else done(times[branch])
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}`,
                checks: [
                  { say: R`الفشل: رسالة وزرار، وبطلب واحد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const broken = () => page().includes('منزلتش'); await pass(0); await until(() => asked('طنطا') === 1); await remount(); await pass(2000); return await until(() => broken() || page().includes('5:00')) && asked('طنطا') <= 3 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«حاول تاني» بيطلب، والمواعيد بتظهر`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const broken = () => page().includes('منزلتش'); if (!await until(broken)) return false; const n = asked('طنطا'); await click(btn('حاول تاني')); return await until(() => page().includes('5:00') && !broken()) && asked('طنطا') === n + 1` },
                  { say: R`«القاهرة» بتعرض مواعيدها وطنطا لسه فاشلة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const broken = () => page().includes('منزلتش'); if (!await until(broken)) return false; await click(btn('القاهرة')); return await until(() => page().includes('9:00') && !broken())` },
                  { say: R`من غير «حاول تاني»: مفيش طلبات زيادة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const broken = () => page().includes('منزلتش'); if (!await until(broken)) return false; await click(btn('القاهرة')); if (!await until(() => page().includes('9:00'))) return false; return asked('طنطا') === 1 && asked('القاهرة') === 1` }
                ],
                bad: [
                  { why: "مسح من غير key: القاهرة تحت رسالة طنطا", code: R`import { Suspense, use, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { forgetSlots, getSlots } from './slots'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  return <p>{slots}</p>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')

  return (
    <main>
      <button type="button" onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button type="button" onClick={() => setBranch('القاهرة')}>القاهرة</button>
      <h3>مواعيد {branch}</h3>
      <ErrorBoundary onRetry={() => forgetSlots(branch)}>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots branch={branch} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function forgetSlots(branch) {
  cache.delete(branch)
}
//// api.js
const times = { 'طنطا': '5:00، 5:30', 'القاهرة': '6:00، 9:00' }
let failures = 1

// أول طلب لطنطا بيفشل، واللي بعده بينجح
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    if (branch === 'طنطا' && failures > 0) {
      failures -= 1
      fail(new Error('السيرفر رد بـ 500'))
    } else done(times[branch])
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}` },
                  { why: "key من غير مسح: نفس الفشل المحفوظ", code: R`import { Suspense, use, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { forgetSlots, getSlots } from './slots'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  return <p>{slots}</p>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')

  return (
    <main>
      <button type="button" onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button type="button" onClick={() => setBranch('القاهرة')}>القاهرة</button>
      <h3>مواعيد {branch}</h3>
      <ErrorBoundary key={branch}>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots branch={branch} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function forgetSlots(branch) {
  cache.delete(branch)
}
//// api.js
const times = { 'طنطا': '5:00، 5:30', 'القاهرة': '6:00، 9:00' }
let failures = 1

// أول طلب لطنطا بيفشل، واللي بعده بينجح
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    if (branch === 'طنطا' && failures > 0) {
      failures -= 1
      fail(new Error('السيرفر رد بـ 500'))
    } else done(times[branch])
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}` },
                  { why: "الـ cache بيمسح الفشل لوحده: طلبات من غير ما تقف", code: R`import { Suspense, use, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { forgetSlots, getSlots } from './slots'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  return <p>{slots}</p>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')

  return (
    <main>
      <button type="button" onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button type="button" onClick={() => setBranch('القاهرة')}>القاهرة</button>
      <h3>مواعيد {branch}</h3>
      <ErrorBoundary key={branch} onRetry={() => forgetSlots(branch)}>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots branch={branch} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) {
    cache.set(branch, askSlots(branch))
    cache.get(branch).catch(() => cache.delete(branch))
  }
  return cache.get(branch)
}

export function forgetSlots(branch) {
  cache.delete(branch)
}
//// api.js
const times = { 'طنطا': '5:00، 5:30', 'القاهرة': '6:00، 9:00' }
let failures = 1

// أول طلب لطنطا بيفشل، واللي بعده بينجح
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    if (branch === 'طنطا' && failures > 0) {
      failures -= 1
      fail(new Error('السيرفر رد بـ 500'))
    } else done(times[branch])
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}` },
                  { why: "try/catch حوالين use", code: R`import { Suspense, use, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { forgetSlots, getSlots } from './slots'

function Slots({ branch }) {
  try {
    const slots = use(getSlots(branch))
    return <p>{slots}</p>
  } catch {
    return <p>المواعيد منزلتش. <button onClick={() => forgetSlots(branch)}>حاول تاني</button></p>
  }
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')

  return (
    <main>
      <button type="button" onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button type="button" onClick={() => setBranch('القاهرة')}>القاهرة</button>
      <h3>مواعيد {branch}</h3>
      <ErrorBoundary key={branch} onRetry={() => forgetSlots(branch)}>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots branch={branch} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function forgetSlots(branch) {
  cache.delete(branch)
}
//// api.js
const times = { 'طنطا': '5:00، 5:30', 'القاهرة': '6:00، 9:00' }
let failures = 1

// أول طلب لطنطا بيفشل، واللي بعده بينجح
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    if (branch === 'طنطا' && failures > 0) {
      failures -= 1
      fail(new Error('السيرفر رد بـ 500'))
    } else done(times[branch])
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}` }
                ],
                also: [R`import { Suspense, use, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { forgetSlots, getSlots } from './slots'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  return <p>{slots}</p>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')

  return (
    <main>
      <button type="button" onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button type="button" onClick={() => setBranch('القاهرة')}>القاهرة</button>
      <h3>مواعيد {branch}</h3>
      <ErrorBoundary key={branch} onRetry={() => forgetSlots(branch)}>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots branch={branch} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function forgetSlots(branch) {
  cache.set(branch, askSlots(branch))
}
//// api.js
const times = { 'طنطا': '5:00، 5:30', 'القاهرة': '6:00، 9:00' }
let failures = 1

// أول طلب لطنطا بيفشل، واللي بعده بينجح
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    if (branch === 'طنطا' && failures > 0) {
      failures -= 1
      fail(new Error('السيرفر رد بـ 500'))
    } else done(times[branch])
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}`,
                  R`import { Suspense, use, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { forgetSlots, getSlots } from './slots'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  return <p>{slots}</p>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [tries, setTries] = useState(0)

  function handleRetry() {
    forgetSlots(branch)
    setTries(tries + 1)
  }

  return (
    <main>
      <button type="button" onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button type="button" onClick={() => setBranch('القاهرة')}>القاهرة</button>
      <h3>مواعيد {branch}</h3>
      <ErrorBoundary key={branch + tries} onRetry={handleRetry}>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots branch={branch} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function forgetSlots(branch) {
  cache.delete(branch)
}
//// api.js
const times = { 'طنطا': '5:00، 5:30', 'القاهرة': '6:00، 9:00' }
let failures = 1

// أول طلب لطنطا بيفشل، واللي بعده بينجح
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    if (branch === 'طنطا' && failures > 0) {
      failures -= 1
      fail(new Error('السيرفر رد بـ 500'))
    } else done(times[branch])
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}`,
                  R`import { Suspense, use, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { forgetSlots, getSlots } from './slots'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  return <p>{slots}</p>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')

  return (
    <main>
      <button type="button" onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button type="button" onClick={() => setBranch('القاهرة')}>القاهرة</button>
      <h3>مواعيد {branch}</h3>
      <Suspense key={branch} fallback={<p>بيجيب المواعيد…</p>}>
        <ErrorBoundary onRetry={() => forgetSlots(branch)}>
          <Slots branch={branch} />
        </ErrorBoundary>
      </Suspense>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function forgetSlots(branch) {
  cache.delete(branch)
}
//// api.js
const times = { 'طنطا': '5:00، 5:30', 'القاهرة': '6:00، 9:00' }
let failures = 1

// أول طلب لطنطا بيفشل، واللي بعده بينجح
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    if (branch === 'طنطا' && failures > 0) {
      failures -= 1
      fail(new Error('السيرفر رد بـ 500'))
    } else done(times[branch])
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { Suspense, use, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { forgetSlots, getSlots } from './slots'

function Slots({ branch }) {
  const slots = use(getSlots(branch))
  return <p>{slots}</p>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')

  return (
    <main>
      <button type="button" onClick={() => setBranch('طنطا')}>طنطا</button>{' '}
      <button type="button" onClick={() => setBranch('القاهرة')}>القاهرة</button>
      <h3>مواعيد {branch}</h3>
      <ErrorBoundary key={branch} onRetry={() => forgetSlots(branch)}>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots branch={branch} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function forgetSlots(branch) {
  cache.delete(branch)
}
//// api.js
const times = { 'طنطا': '5:00، 5:30', 'القاهرة': '6:00، 9:00' }
let failures = 1

// أول طلب لطنطا بيفشل، واللي بعده بينجح
export function askSlots(branch) {
  console.log('طلب ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    if (branch === 'طنطا' && failures > 0) {
      failures -= 1
      fail(new Error('السيرفر رد بـ 500'))
    } else done(times[branch])
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}
~~~

- الفشل محفوظ في مكانين: الـ [[Map]] ماسكة الـ promise الفاشلة، والـ boundary فاكر [[hasError]]. [[forgetSlots]] للأول، و [[handleRetry]] للتاني.
- [[key={branch}]]: فرع جديد، boundary جديد. الرسالة بتاعة طنطا متخصّش القاهرة.
- **الحل اللي شكله أسهل:** [[.catch(() => cache.delete(branch))]] جوه [[getSlots]]. الرسم بينادي [[getSlots]]، فكل فشل بيمسح، وكل رسمة بتطلب، ولا رسالة بتظهر ولا الطلبات بتقف.` },
            { lvl: "تطبيق", t: R`**جهّز قبل الدوسة:** كل طبيب بياخد نص ثانية بعد الدوسة. ابدأ الطلب لما الماوس يقف على الزرار، أو الصباع يلمسه، أو يوصله بـ Tab. ولو الرد جاهز، المواعيد تظهر من غير «بيجيب المواعيد…» ولا لحظة. (من قسم ٥)`,
              done: R`قف ثانية على «د. سامي» ودوس: على طول. ومفيش طلبات مع فتح الصفحة.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')

  return (
    <main>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onClick={() => setDoctor(name)}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) cache.set(doctor, askSlots(doctor))
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}`,
                checks: [
                  { say: R`الماوس على الزرار: الطلب خرج من غير دوسة، ومفيش مواعيد لسه`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const E = (x, t, C, o) => x.dispatchEvent(new C(t, { bubbles: true, ...o })), hover = t => flush(() => { const x = btn(t); E(x, 'pointerover', PointerEvent, { pointerType: 'mouse' }); E(x, 'mouseover', MouseEvent) }), touch = t => flush(() => { const x = btn(t), o = { pointerType: 'touch' }; E(x, 'pointerover', PointerEvent, o); E(x, 'pointerdown', PointerEvent, o); E(x, 'touchstart', Event) }), focus = t => flush(() => btn(t).focus()); if (asked('') !== 0) return false; await hover('سامي'); if (asked('سامي') !== 1 || asked('') !== 1) return false; await pass(600); return !page().includes('7:00') && !waiting() } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الكيبورد والموبايل زيه`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const E = (x, t, C, o) => x.dispatchEvent(new C(t, { bubbles: true, ...o })), hover = t => flush(() => { const x = btn(t); E(x, 'pointerover', PointerEvent, { pointerType: 'mouse' }); E(x, 'mouseover', MouseEvent) }), touch = t => flush(() => { const x = btn(t), o = { pointerType: 'touch' }; E(x, 'pointerover', PointerEvent, o); E(x, 'pointerdown', PointerEvent, o); E(x, 'touchstart', Event) }), focus = t => flush(() => btn(t).focus()); await focus('نادر'); if (asked('نادر') !== 1) return false; await touch('هالة'); return asked('هالة') === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الرد جاهز، ودوسة: «بيجيب» مظهرتش خالص`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const E = (x, t, C, o) => x.dispatchEvent(new C(t, { bubbles: true, ...o })), hover = t => flush(() => { const x = btn(t); E(x, 'pointerover', PointerEvent, { pointerType: 'mouse' }); E(x, 'mouseover', MouseEvent) }), touch = t => flush(() => { const x = btn(t), o = { pointerType: 'touch' }; E(x, 'pointerover', PointerEvent, o); E(x, 'pointerdown', PointerEvent, o); E(x, 'touchstart', Event) }), focus = t => flush(() => btn(t).focus()); await hover('سامي'); await pass(600); const seen = watch(); await click(btn('سامي')); const ok = await until(() => page().includes('7:00')); return ok && !seen() } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`دوسة من غير تجهيز: لسه شغالة، و«بيجيب» بتظهر`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const E = (x, t, C, o) => x.dispatchEvent(new C(t, { bubbles: true, ...o })), hover = t => flush(() => { const x = btn(t); E(x, 'pointerover', PointerEvent, { pointerType: 'mouse' }); E(x, 'mouseover', MouseEvent) }), touch = t => flush(() => { const x = btn(t), o = { pointerType: 'touch' }; E(x, 'pointerover', PointerEvent, o); E(x, 'pointerdown', PointerEvent, o); E(x, 'touchstart', Event) }), focus = t => flush(() => btn(t).focus()); await flush(() => btn('هالة').dispatchEvent(new MouseEvent('click', { bubbles: true }))); await pass(100); if (!waiting()) return false; await pass(500); return await until(() => page().includes('5:30') && !waiting()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`تروح وتيجي بالماوس: طلب واحد لكل طبيب`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const E = (x, t, C, o) => x.dispatchEvent(new C(t, { bubbles: true, ...o })), hover = t => flush(() => { const x = btn(t); E(x, 'pointerover', PointerEvent, { pointerType: 'mouse' }); E(x, 'mouseover', MouseEvent) }), touch = t => flush(() => { const x = btn(t), o = { pointerType: 'touch' }; E(x, 'pointerover', PointerEvent, o); E(x, 'pointerdown', PointerEvent, o); E(x, 'touchstart', Event) }), focus = t => flush(() => btn(t).focus()); for (const n of ['هالة', 'سامي', 'هالة', 'سامي', 'هالة']) await hover(n); await pass(600); await focus('هالة'); await click(btn('هالة')); await click(btn('سامي')); return asked('هالة') === 1 && asked('سامي') === 1 && asked('نادر') === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "set عادي: «بيجيب» بتظهر حتى والرد جاهز", code: R`import { startTransition, Suspense, use, useState } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')

  return (
    <main>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onPointerEnter={() => getSlots(name)}
          onFocus={() => getSlots(name)}
          onClick={() => setDoctor(name)}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) cache.set(doctor, askSlots(doctor))
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}` },
                  { why: "الماوس بس، والكيبورد متنسي", code: R`import { startTransition, Suspense, use, useState } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')

  return (
    <main>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onPointerEnter={() => getSlots(name)}
          onClick={() => startTransition(() => setDoctor(name))}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) cache.set(doctor, askSlots(doctor))
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}` },
                  { why: "onMouseEnter بس: الماوس والكيبورد، والموبايل مستني الدوسة", code: R`import { startTransition, Suspense, use, useState } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')

  return (
    <main>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onMouseEnter={() => getSlots(name)}
          onFocus={() => getSlots(name)}
          onClick={() => startTransition(() => setDoctor(name))}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) cache.set(doctor, askSlots(doctor))
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}` },
                  { why: "كل الأطباء بيتطلبوا مع فتح الصفحة", code: R`import { startTransition, Suspense, use, useState } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

DOCTORS.forEach(getSlots)

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')

  return (
    <main>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onPointerEnter={() => getSlots(name)}
          onFocus={() => getSlots(name)}
          onClick={() => startTransition(() => setDoctor(name))}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) cache.set(doctor, askSlots(doctor))
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}` },
                  { why: "الماوس بيفتح الطبيب من غير دوسة", code: R`import { startTransition, Suspense, use, useState } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')

  return (
    <main>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onPointerEnter={() => setDoctor(name)}
          onFocus={() => getSlots(name)}
          onClick={() => startTransition(() => setDoctor(name))}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) cache.set(doctor, askSlots(doctor))
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}` }
                ],
                also: [R`import { startTransition, Suspense, use, useState } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')

  return (
    <main>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onMouseEnter={() => getSlots(name)}
          onTouchStart={() => getSlots(name)}
          onFocus={() => getSlots(name)}
          onClick={() => startTransition(() => setDoctor(name))}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) cache.set(doctor, askSlots(doctor))
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}`,
                  R`import { Suspense, use, useState } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')

  return (
    <main>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onPointerEnter={() => getSlots(name)}
          onFocus={() => getSlots(name)}
          onClick={() => setDoctor(name)}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) {
    const promise = askSlots(doctor)
    promise.status = 'pending'
    promise.then(value => {
      promise.status = 'fulfilled'
      promise.value = value
    })
    cache.set(doctor, promise)
  }
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}`,
                  R`import { Suspense, use, useState, useTransition } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')
  const [isPending, startTransition] = useTransition()

  return (
    <main aria-busy={isPending}>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onPointerEnter={() => getSlots(name)}
          onFocus={() => getSlots(name)}
          onClick={() => startTransition(() => setDoctor(name))}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) cache.set(doctor, askSlots(doctor))
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { startTransition, Suspense, use, useState } from 'react'
import { getSlots } from './slots'

const DOCTORS = ['هالة', 'سامي', 'نادر']

function Slots({ doctor }) {
  const slots = use(getSlots(doctor))
  return <p>{slots}</p>
}

export default function App() {
  const [doctor, setDoctor] = useState('')

  return (
    <main>
      {DOCTORS.map(name => (
        <button
          key={name}
          type="button"
          onPointerEnter={() => getSlots(name)}
          onFocus={() => getSlots(name)}
          onClick={() => startTransition(() => setDoctor(name))}
        >
          د. {name}
        </button>
      ))}
      {doctor && (
        <Suspense key={doctor} fallback={<p>بيجيب المواعيد…</p>}>
          <Slots doctor={doctor} />
        </Suspense>
      )}
    </main>
  )
}
//// slots.js
const times = { 'هالة': '5:00، 5:30', 'سامي': '7:00، 7:30', 'نادر': '9:00' }
const cache = new Map()

export function getSlots(doctor) {
  if (!cache.has(doctor)) cache.set(doctor, askSlots(doctor))
  return cache.get(doctor)
}

function askSlots(doctor) {
  console.log('طلب ' + doctor)
  return new Promise(done => setTimeout(() => done(times[doctor]), 500))
}
~~~

- [[onPointerEnter]] بتشتغل للماوس، ومع أول لمسة في الموبايل (قبل الدوسة بحوالي 100ms). و [[onFocus]] للي ماشي بـ Tab.
- الـ handler بينادي [[getSlots]] وبيرمي النتيجة. المهم إن الـ promise دخلت الـ cache.
- [[startTransition]] لازمة هنا. من غيرها [[use]] بتقف لحظة حتى لو الرد وصل، و«بيجيب» بتظهر ٣٠٠ مللي ثانية.
- مش كل حاجة تستاهل: قايمة فيها ٢٠٠ مريض، والماوس معدّي عليها، يعني عشرات الطلبات على الفاضي.` },
            { lvl: "تحدي", t: R`**التحديث فشل والمواعيد راحت:** «حدّث» دلوقتي بتبدّل مواعيد سليمة برسالة خطأ. خلّي الفشل ده ميلمسش القديم:

- المواعيد تفضل، وفوقها «التحديث فشل. دي آخر مواعيد وصلت».
- تحديث ناجح بعدها يشيل الرسالة.
- لو القارئ قفل الجزء وفتحه تاني، يلاقي آخر مواعيد سليمة، مش الفشل.
- أول تحميل لو فشل، يفضل مع الـ [[ErrorBoundary]] زي ما هو. (من قسم ٤)`,
              done: R`الطلب التاني بيفشل: المواعيد مكانها، والرسالة فوقها. والتالت بينجح: 5:30 و 7:00.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  return <p>{use(slotsPromise)}</p>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    startTransition(() => setSlotsPromise(refreshSlots('طنطا')))
  }

  return (
    <main>
      <button type="button" onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <ErrorBoundary>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// api.js
// رد لكل طلب، بالترتيب. null يعني فشل
export const answers = ['5:00، 5:30، 7:00', null, '5:30، 7:00']

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  const answer = answers.length ? answers.shift() : '5:30، 7:00'
  return new Promise((done, fail) => setTimeout(() => {
    if (answer) done(answer)
    else fail(new Error('السيرفر رد بـ 500'))
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}`,
                checks: [
                  { say: R`تحديث فشل: المواعيد مكانها، والرسالة فوقها`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const set = (...l) => { const { answers } = exports('api'); answers.length = 0; answers.push(...l) }, first = () => btn('حدّث'), broken = () => page().includes('منزلتش'); await remount(); set(null); await pass(450); if (!await until(() => page().includes('5:00'))) return false; await click(first()); await pass(450); return await until(() => page().includes('التحديث فشل') && page().includes('5:00') && !broken() && !waiting()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`تحديث ناجح بعده: الجديد ظهر، والرسالة راحت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const set = (...l) => { const { answers } = exports('api'); answers.length = 0; answers.push(...l) }, first = () => btn('حدّث'), broken = () => page().includes('منزلتش'); await remount(); set(null, '8:00'); await pass(450); await until(() => page().includes('5:00')); await click(first()); await pass(450); if (!await until(() => page().includes('التحديث فشل'))) return false; await click(first()); await pass(450); return await until(() => page().includes('8:00') && !page().includes('5:00') && !page().includes('التحديث فشل')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وقت التحديث: القديم ظاهر، والزرار بيقول «بيحدّث…»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const set = (...l) => { const { answers } = exports('api'); answers.length = 0; answers.push(...l) }, first = () => btn('حدّث'), broken = () => page().includes('منزلتش'); await remount(); set('8:00'); await pass(450); await until(() => page().includes('5:00')); await click(first()); await pass(200); return page().includes('5:00') && page().includes('بيحدّث') && !waiting() } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`قفل وفتح بعد الفشل: آخر مواعيد سليمة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const set = (...l) => { const { answers } = exports('api'); answers.length = 0; answers.push(...l) }, first = () => btn('حدّث'), broken = () => page().includes('منزلتش'); await remount(); set(null, null, null); await pass(450); await until(() => page().includes('5:00')); await click(first()); await pass(450); if (!await until(() => page().includes('التحديث فشل') || broken())) return false; const again = await render('App'); await pass(450); return await until(() => again.seen.includes('5:00') && !again.seen.includes('منزلتش')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "المسح قبل الرد: الفشل قعد مكان المواعيد السليمة", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  return <p>{use(slotsPromise)}</p>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    startTransition(async () => {
      const next = refreshSlots('طنطا')
      try {
        await next
        startTransition(() => {
          setSlotsPromise(next)
          setError('')
        })
      } catch {
        startTransition(() => setError('التحديث فشل. دي آخر مواعيد وصلت'))
      }
    })
  }

  return (
    <main>
      <button type="button" onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <p role="status">{error}</p>
      <ErrorBoundary>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  cache.delete(branch)
  return getSlots(branch)
}
//// api.js
// رد لكل طلب، بالترتيب. null يعني فشل
export const answers = ['5:00، 5:30، 7:00', null, '5:30، 7:00']

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  const answer = answers.length ? answers.shift() : '5:30، 7:00'
  return new Promise((done, fail) => setTimeout(() => {
    if (answer) done(answer)
    else fail(new Error('السيرفر رد بـ 500'))
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}` },
                  { why: "الرسالة فاضلة بعد تحديث ناجح", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  return <p>{use(slotsPromise)}</p>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    startTransition(async () => {
      const next = refreshSlots('طنطا')
      try {
        await next
        startTransition(() => {
          setSlotsPromise(next)
        })
      } catch {
        startTransition(() => setError('التحديث فشل. دي آخر مواعيد وصلت'))
      }
    })
  }

  return (
    <main>
      <button type="button" onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <p role="status">{error}</p>
      <ErrorBoundary>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  const next = askSlots(branch)
  next.then(() => cache.set(branch, next), () => {})
  return next
}
//// api.js
// رد لكل طلب، بالترتيب. null يعني فشل
export const answers = ['5:00، 5:30، 7:00', null, '5:30، 7:00']

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  const answer = answers.length ? answers.shift() : '5:30، 7:00'
  return new Promise((done, fail) => setTimeout(() => {
    if (answer) done(answer)
    else fail(new Error('السيرفر رد بـ 500'))
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}` },
                  { why: "الـ promise في الـ state قبل ما نعرف نجحت ولا لأ", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  return <p>{use(slotsPromise)}</p>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    startTransition(async () => {
      const next = refreshSlots('طنطا')
      try {
        startTransition(() => {
          setSlotsPromise(next)
          setError('')
        })
        await next
      } catch {
        startTransition(() => setError('التحديث فشل. دي آخر مواعيد وصلت'))
      }
    })
  }

  return (
    <main>
      <button type="button" onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <p role="status">{error}</p>
      <ErrorBoundary>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  const next = askSlots(branch)
  next.then(() => cache.set(branch, next), () => {})
  return next
}
//// api.js
// رد لكل طلب، بالترتيب. null يعني فشل
export const answers = ['5:00، 5:30، 7:00', null, '5:30، 7:00']

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  const answer = answers.length ? answers.shift() : '5:30، 7:00'
  return new Promise((done, fail) => setTimeout(() => {
    if (answer) done(answer)
    else fail(new Error('السيرفر رد بـ 500'))
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}` },
                  { why: "من غير transition: مفيش «بيحدّث…»", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  return <p>{use(slotsPromise)}</p>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    Promise.resolve().then(async () => {
      const next = refreshSlots('طنطا')
      try {
        await next
        startTransition(() => {
          setSlotsPromise(next)
          setError('')
        })
      } catch {
        startTransition(() => setError('التحديث فشل. دي آخر مواعيد وصلت'))
      }
    })
  }

  return (
    <main>
      <button type="button" onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <p role="status">{error}</p>
      <ErrorBoundary>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  const next = askSlots(branch)
  next.then(() => cache.set(branch, next), () => {})
  return next
}
//// api.js
// رد لكل طلب، بالترتيب. null يعني فشل
export const answers = ['5:00، 5:30، 7:00', null, '5:30، 7:00']

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  const answer = answers.length ? answers.shift() : '5:30، 7:00'
  return new Promise((done, fail) => setTimeout(() => {
    if (answer) done(answer)
    else fail(new Error('السيرفر رد بـ 500'))
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}` }
                ],
                also: [R`import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  return <p>{use(slotsPromise)}</p>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    startTransition(async () => {
      const next = refreshSlots('طنطا')
      try {
        await next
        startTransition(() => {
          setSlotsPromise(next)
          setError('')
        })
      } catch {
        startTransition(() => setError('التحديث فشل. دي آخر مواعيد وصلت'))
      }
    })
  }

  return (
    <main>
      <button type="button" onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <p role="status">{error}</p>
      <ErrorBoundary>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  const old = cache.get(branch)
  const next = askSlots(branch)
  cache.set(branch, next)
  next.catch(() => cache.set(branch, old))
  return next
}
//// api.js
// رد لكل طلب، بالترتيب. null يعني فشل
export const answers = ['5:00، 5:30، 7:00', null, '5:30، 7:00']

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  const answer = answers.length ? answers.shift() : '5:30، 7:00'
  return new Promise((done, fail) => setTimeout(() => {
    if (answer) done(answer)
    else fail(new Error('السيرفر رد بـ 500'))
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}`,
                  R`import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  return <p>{use(slotsPromise)}</p>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    startTransition(async () => {
      const next = refreshSlots('طنطا')
      try {
        await next
        startTransition(() => {
          setSlotsPromise(next)
          setError('')
        })
      } catch {
        startTransition(() => setError('التحديث فشل. دي آخر مواعيد وصلت'))
      }
    })
  }

  return (
    <main>
      <button type="button" onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <p role="status">{error}</p>
      <ErrorBoundary>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export async function refreshSlots(branch) {
  const slots = await askSlots(branch)
  const next = Promise.resolve(slots)
  cache.set(branch, next)
  return slots
}
//// api.js
// رد لكل طلب، بالترتيب. null يعني فشل
export const answers = ['5:00، 5:30، 7:00', null, '5:30، 7:00']

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  const answer = answers.length ? answers.shift() : '5:30، 7:00'
  return new Promise((done, fail) => setTimeout(() => {
    if (answer) done(answer)
    else fail(new Error('السيرفر رد بـ 500'))
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { Suspense, use, useState, useTransition } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { getSlots, refreshSlots } from './slots'

function Slots({ slotsPromise }) {
  return <p>{use(slotsPromise)}</p>
}

export default function App() {
  const [slotsPromise, setSlotsPromise] = useState(() => getSlots('طنطا'))
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleRefresh() {
    startTransition(async () => {
      const next = refreshSlots('طنطا')
      try {
        await next
        startTransition(() => {
          setSlotsPromise(next)
          setError('')
        })
      } catch {
        startTransition(() => setError('التحديث فشل. دي آخر مواعيد وصلت'))
      }
    })
  }

  return (
    <main>
      <button type="button" onClick={handleRefresh}>{isPending ? 'بيحدّث…' : 'حدّث'}</button>
      <p role="status">{error}</p>
      <ErrorBoundary>
        <Suspense fallback={<p>بيجيب المواعيد…</p>}>
          <Slots slotsPromise={slotsPromise} />
        </Suspense>
      </ErrorBoundary>
    </main>
  )
}
//// slots.js
import { askSlots } from './api'

const cache = new Map()

export function getSlots(branch) {
  if (!cache.has(branch)) cache.set(branch, askSlots(branch))
  return cache.get(branch)
}

export function refreshSlots(branch) {
  const next = askSlots(branch)
  next.then(() => cache.set(branch, next), () => {})
  return next
}
//// api.js
// رد لكل طلب، بالترتيب. null يعني فشل
export const answers = ['5:00، 5:30، 7:00', null, '5:30، 7:00']

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  const answer = answers.length ? answers.shift() : '5:30، 7:00'
  return new Promise((done, fail) => setTimeout(() => {
    if (answer) done(answer)
    else fail(new Error('السيرفر رد بـ 500'))
  }, 400))
}
//// ErrorBoundary.jsx helper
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
    return <p role="alert">المواعيد منزلتش. <button type="button" onClick={this.handleRetry}>حاول تاني</button></p>
  }
}
~~~

- [[await next]] جوه الـ action: لو فشلت، مدخلتش الـ state خالص، والمواعيد القديمة متلمستش.
- [[refreshSlots]] بتحط الجديدة في الـ [[Map]] **بعد ما تنجح**. لو مسحت الأول، القديم السليم راح، والفشل قعد مكانه لحد ما حد يدوس.
- أول تحميل مختلف: مفيش قديم تعرضه، فالـ boundary هو الصح.
- [[() => {}]] التانية في [[.then]]: الفشل متاخد في [[handleRefresh]]. من غيرها السطر ده promise لوحده فشلت ومحدش مسكها، والـ Console بتكتب [[Uncaught (in promise)]].` }
          ],
          sol: R`لأ. «حدّث» بترجّع نفس الـ promise المحفوظة، فالـ state متغيرتش، ومفيش طلب في الـ Console. الزرار بيقول «بيحدّث…» لحظة ويرجع، والنسخة هي هي. شكله شغال ومبيعملش حاجة: عشان كده المسح والطلب في دالة واحدة.`,
          ref: [
            { t: "react.dev: use", url: "https://react.dev/reference/react/use" },
            { t: "react.dev: error-boundaries (ESLint)", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/error-boundaries" },
            { t: "react.dev: browser", url: "https://react.dev/reference/react-dom/browser" }
          ]
        }
      ]
    }
]);
