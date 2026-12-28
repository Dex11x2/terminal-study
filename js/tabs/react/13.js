// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "Suspense: التحميل من غير if (loading) في كل حتة",
      l: 1,
      n: "هتخلّي الموقع يفتح أسرع، وتقرر إيه يظهر الأول وإيه يستنى، وتابات بتفتكر اللي اتكتب فيها. من غير if (loading) في كل component.",
      pre: [{ to: "react/ErrorBoundary", why: R`هيمسك الملف أو الطلب اللي فشل` }, { to: "react/useTransition و useDeferredValue", why: R`القديم يفضل لحد ما الجديد يجهز` }, { to: "react/race condition", why: R`المشكلة اللي [[use]] مش هيقع فيها` }, { to: "react/npm create vite", why: R`[[react-lab]]: هتبنيه وتقيسه` }],
      goal: [
        R`تنزّل كود الجزء التقيل لما يتفتح بس، وتقيس الفرق بـ [[npm run build]].`,
        R`تخلّي «حاول تاني» يطلب فعلًا، سواء اللي فشل ملف أو بيانات.`,
        R`تقرا بيانات بـ [[use]] من cache صغير، وتعرف حدوده.`,
        R`ترتّب ظهور الصفحة: إيه الأول، ومن غير نطة ولا رمشة.`,
        R`تعمل تابات بتحتفظ باللي اتكتب، وبتجهّز التاب الجاي، وبتوقف اللي مش باين.`
      ],
      projects: [
        { lvl: "صغير", dir: "reports-window", t: R`نافذة تقارير بتنزل وقت الطلب`,
          what: R`زرار «تقارير الأسبوع» بيفتح [[<dialog>]] فيه رسم من [[recharts]]. معظم الناس مش هتفتحه.
• كود الرسم ينزل مع أول فتحة، والنافذة نفسها تفتح على طول.
• الملف منزلش؟ رسالة جوه النافذة، و«حاول تاني» بيطلب فعلًا.
• فشل تاني؟ يظهر كمان «حدّث الصفحة».
• «اقفل» شغال في كل الحالات.
من درس «lazy و Suspense».`,
          done: R`[[npm run build]] فيه ملف للتقارير لوحده. وفي [[npm run preview]] والنت Offline: افتح وحاول مرتين، ورجّع النت وحاول: الرسم ظهر من غير تحديث.`,
          ext: R`نزّل الملف أول ما الماوس يقف على الزرار، أو [[Tab]] يوصله: نادي [[loadReports()]] من غير ما تعمل حاجة بالنتيجة. هتلاقي «بيحمّل…» لسه بتظهر حوالي 0.3 ثانية والملف واصل. ليه؟ الإجابة في درس «Suspense boundaries»، والحل في «Activity».`,
          sol: R`**الشكل النهائي.** الصندوق مفيهوش [[recharts]]، فالأعمدة هنا [[<div>]]، وأول طلبين بيفشلوا بقصد. افتح، ودوس «حاول تاني» مرتين:

~~~react 520 App.tsx
import { lazy, Suspense, useRef, useState } from 'react'
import { LoadBoundary } from './LoadBoundary'
import { loadReports } from './load'
import './App.css'

const FirstReports = lazy(loadReports)
const queue = ['سلمى حسن', 'كريم علي', 'منى سامي']

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [Reports, setReports] = useState(() => FirstReports)
  const [retries, setRetries] = useState(0)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  function handleOpen() {
    setIsOpen(true)
    dialogRef.current?.showModal()
  }

  function handleRetry() {
    titleRef.current?.focus()
    setRetries(retries + 1)
    const Next = lazy(loadReports)
    setReports(() => Next)
  }

  return (
    <main className="page">
      <h1>طابور النهارده</h1>
      <ol>
        {queue.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ol>
      <button type="button" onClick={handleOpen}>
        تقارير الأسبوع
      </button>

      <dialog ref={dialogRef} aria-labelledby="reports-title" onClose={() => setIsOpen(false)}>
        <header>
          <h2 ref={titleRef} id="reports-title" tabIndex={-1}>
            تقارير الأسبوع
          </h2>
          <button type="button" onClick={() => dialogRef.current?.close()}>
            اقفل
          </button>
        </header>
        {isOpen && (
          <LoadBoundary onRetry={handleRetry} canReload={retries > 0}>
            <Suspense
              fallback={
                <p className="wait" role="status">
                  بيحمّل التقارير…
                </p>
              }
            >
              <Reports />
            </Suspense>
          </LoadBoundary>
        )}
      </dialog>
    </main>
  )
}
//// LoadBoundary.tsx
import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; onRetry: () => void; canReload: boolean }

export class LoadBoundary extends Component<Props, { hasError: boolean }> {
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
      <div className="wait" role="alert">
        <p>التقارير منزلتش.</p>
        <button type="button" onClick={this.handleRetry}>
          حاول تاني
        </button>
        {this.props.canReload && (
          <button type="button" onClick={() => location.reload()}>
            حدّث الصفحة
          </button>
        )}
      </div>
    )
  }
}
//// load.ts helper
let tries = 0

// أول طلبين بيفشلوا، والتالت بينزّل الملف
export async function loadReports() {
  tries += 1
  console.log('طلب ملف التقارير، المحاولة ' + tries)
  await new Promise((done) => setTimeout(done, 1000))
  if (tries < 3) throw new TypeError('Failed to fetch dynamically imported module')
  return import('./Reports')
}
//// Reports.tsx helper
const days = [
  { day: 'السبت', visits: 41 },
  { day: 'الأحد', visits: 58 },
  { day: 'الاتنين', visits: 37 },
  { day: 'التلات', visits: 49 },
]
const bar = { flex: 1, background: '#1b7f6b', color: '#fff', textAlign: 'center' as const }

export default function Reports() {
  return (
    <figure>
      <div className="chart" style={{ display: 'flex', alignItems: 'end', gap: 8 }}>
        {days.map(({ day, visits }) => (
          <div key={day} style={{ ...bar, height: visits * 3 }}>
            {visits}
          </div>
        ))}
      </div>
      <figcaption>185 كشف في 4 أيام: {days.map(({ day, visits }) => $__bt$__{day} $__{visits}$__bt).join('، ')}</figcaption>
    </figure>
  )
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; }
.page h1 { font-size: 26px; margin: 0 0 8px; }
.page h2 { font-size: 19px; margin: 0; }
.page ol { margin: 0 0 16px; padding-inline-start: 24px; }
.page button { font: inherit; color: inherit; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; cursor: pointer; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page dialog { box-sizing: border-box; width: min(520px, calc(100% - 32px)); border: 1px solid #e2d6b8; border-radius: 16px; padding: 18px; color: inherit; }
.page dialog::backdrop { background: rgb(23 50 58 / 0.45); }
.page header { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; }
.page figure { margin: 0; }
.chart { height: 220px; }
.page figcaption { min-height: 52px; margin-top: 8px; font-size: 15px; }
.wait { box-sizing: border-box; height: 280px; margin: 0; padding: 16px; border-radius: 12px; background: #f3eee0; }
.wait button { margin-inline-end: 8px; }
~~~

وفي مشروعك، بعد [[npm install recharts]]، الملفين دول بدالهم:

~~~ts src/load.ts
export const loadReports = () => import('./Reports')
~~~

~~~tsx src/Reports.tsx
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'

const days = [
  { day: 'السبت', visits: 41 },
  { day: 'الأحد', visits: 58 },
  { day: 'الاتنين', visits: 37 },
  { day: 'التلات', visits: 49 },
]
const total = days.reduce((sum, { visits }) => sum + visits, 0)

export default function Reports() {
  return (
    <figure>
      <div className="chart" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={days}>
            <XAxis dataKey="day" />
            <YAxis width={32} />
            <Bar dataKey="visits" fill="#1b7f6b" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <figcaption>
        {total} كشف في {days.length} أيام: {days.map(({ day, visits }) => $__bt$__{day} $__{visits}$__bt).join('، ')}
      </figcaption>
    </figure>
  )
}
~~~

**ليه كده:**

- **الـ [[<dialog>]] برّه الـ boundary:** بيفتح مع الدوسة، و«اقفل» شغال والملف لسه بينزل أو فشل.
- **[[lazy]] جديدة في [[handleRetry]]:** القديمة حافظة الفشل، وعمرها ما هتطلب تاني.
- **[[useState(() => FirstReports)]]:** من غير [[() =>]] الـ TypeScript بيرفض، لأنه شايف الـ component دالة بتحسب القيمة الأولى.
- **[[isOpen]]:** الرسم بيتعمل والنافذة مفتوحة بس. والفتحة التانية من غير تحميل: الـ [[lazy]] حافظة النجاح برضه.
- **[[.wait]] و [[.chart]] مقاسهم ثابت:** النافذة متنطش لما الرسم يوصل.
- **[[titleRef.current?.focus()]]:** زرار «حاول تاني» بيختفي مع الدوسة. من غيرها المؤشر بيروح لـ [[body]].
- **الأرقام مكتوبة تحت الرسم:** اللي مش شايف الرسم يقراها.

**الغلطات اللي هتقابلك:** [[import Reports]] عادية فضلت في ملف تاني: كله رجع ملف واحد. و«حاول تاني» بتصفّر الـ boundary بس: الرسالة ترجع في لحظتها، ومن غير طلب.

**اتجرّب** بـ build في Chrome: أول فتح 70 كيلو gzip، والتقارير 104 كيلو لوحدهم مع الدوسة. والنت مقطوع: كل «حاول تاني» طلب جديد، والتالتة بعد رجوع النت ظهّرت الرسم. وعلى 320 من غير scroll بالعرض.` },
        { lvl: "صغير", dir: "patient-hover", t: R`ملف المريض جاهز قبل الدوسة`,
          what: R`٤ مرضى، وملف كل واحد بياخد 0.7 ثانية.
• الطلب يبدأ مع وقوف الماوس، أو [[Tab]]، أو لمسة الصباع.
• مريض اتفتح قبل كده يظهر على طول، من غير طلب.
• مريض جديد: «بيجيب ملف…» باسمه، مش ملف اللي قبله.
• أول طلب لكريم بيفشل: رسالة و«حاول تاني».
من درس «use(Promise)».`,
          done: R`الـ Console فيه «طلب» واحد لكل مريض مهما عدّيت عليه. واقف على منى ثانية ودوس: ملفها ظهر من غير «بيجيب». وبـ [[Tab]] و Enter نفس الكلام.`,
          ext: R`عدّيت بالماوس على الأربعة = ٤ طلبات. استنى 100ms قبل الطلب، وألغي لو الماوس مشي. والدوسة نفسها متستناش.`,
          ready: R`السيرفر الوهمي:

~~~ts src/api.ts
export type Visit = { date: string; note: string }
export type Patient = { name: string; age: number; visits: Visit[] }

export const names = ['سلمى حسن', 'كريم علي', 'منى سامي', 'نادر فؤاد']

const files: Record<string, Patient> = {
  'سلمى حسن': { name: 'سلمى حسن', age: 34, visits: [{ date: '3 مايو', note: 'متابعة ضغط' }] },
  'كريم علي': { name: 'كريم علي', age: 51, visits: [{ date: '12 يونيو', note: 'تحليل سكر' }] },
  'منى سامي': { name: 'منى سامي', age: 28, visits: [] },
  'نادر فؤاد': { name: 'نادر فؤاد', age: 63, visits: [{ date: '1 يوليو', note: 'رسم قلب' }] },
}
let isKarimDown = true

// 0.7 ثانية لكل ملف. وأول طلب لكريم بيفشل
export async function askPatient(name: string): Promise<Patient> {
  console.log('طلب ' + name)
  await new Promise((done) => setTimeout(done, 700))
  if (name === 'كريم علي' && isKarimDown) {
    isKarimDown = false
    throw new Error('السيرفر رد بـ 500')
  }
  return files[name]
}
~~~`,
          sol: R`**الشكل النهائي.** قف على اسم ثانية وبعدها دوس، وقارنه باسم دوست عليه على طول:

~~~react 420 App.tsx
import { startTransition, Suspense, use, useRef, useState } from 'react'
import { names } from './api'
import { ErrorBoundary } from './ErrorBoundary'
import { forgetPatient, getPatient } from './patients'
import './App.css'

function PatientFile({ name }: { name: string }) {
  const { age, visits } = use(getPatient(name))
  return (
    <section className="card" aria-label={$__btملف $__{name}$__bt}>
      <h2>{name}</h2>
      <p>{age} سنة</p>
      {visits.length === 0 && <p>مفيش كشوفات قبل كده.</p>}
      <ul>
        {visits.map(({ date, note }) => (
          <li key={date}>
            {date}: {note}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function App() {
  const [picked, setPicked] = useState('')
  const [shown, setShown] = useState('')
  const placeRef = useRef<HTMLDivElement>(null)

  function handleRetry() {
    placeRef.current?.focus()
    forgetPatient(shown)
  }

  function open(name: string) {
    getPatient(name)
    setPicked(name)
    startTransition(() => setShown(name))
  }

  return (
    <main className="page">
      <h1>المرضى</h1>
      <div className="names">
        {names.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === picked}
            onPointerEnter={() => getPatient(name)}
            onFocus={() => getPatient(name)}
            onClick={() => open(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div ref={placeRef} tabIndex={-1}>
        {shown && (
          <ErrorBoundary key={shown} message={$__btملف $__{shown} منزلش.$__bt} onRetry={handleRetry}>
            <Suspense
              fallback={
                <p className="card" role="status">
                  بيجيب ملف {shown}…
                </p>
              }
            >
              <PatientFile name={shown} />
            </Suspense>
          </ErrorBoundary>
        )}
      </div>
    </main>
  )
}
//// patients.ts
import { askPatient, type Patient } from './api'

const cache = new Map<string, Promise<Patient>>()

export function getPatient(name: string) {
  let patient = cache.get(name)
  if (!patient) {
    patient = askPatient(name)
    patient.catch(() => {})
    cache.set(name, patient)
  }
  return patient
}

export function forgetPatient(name: string) {
  cache.delete(name)
}
//// ErrorBoundary.tsx
import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; message: string; onRetry: () => void }

export class ErrorBoundary extends Component<Props, { hasError: boolean }> {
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
      <div className="card" role="alert">
        <p>{this.props.message}</p>
        <button type="button" onClick={this.handleRetry}>
          حاول تاني
        </button>
      </div>
    )
  }
}
//// api.ts helper
export type Visit = { date: string; note: string }
export type Patient = { name: string; age: number; visits: Visit[] }

export const names = ['سلمى حسن', 'كريم علي', 'منى سامي', 'نادر فؤاد']

const files: Record<string, Patient> = {
  'سلمى حسن': { name: 'سلمى حسن', age: 34, visits: [{ date: '3 مايو', note: 'متابعة ضغط' }] },
  'كريم علي': { name: 'كريم علي', age: 51, visits: [{ date: '12 يونيو', note: 'تحليل سكر' }] },
  'منى سامي': { name: 'منى سامي', age: 28, visits: [] },
  'نادر فؤاد': { name: 'نادر فؤاد', age: 63, visits: [{ date: '1 يوليو', note: 'رسم قلب' }] },
}
let isKarimDown = true

// 0.7 ثانية لكل ملف. وأول طلب لكريم بيفشل
export async function askPatient(name: string): Promise<Patient> {
  console.log('طلب ' + name)
  await new Promise((done) => setTimeout(done, 700))
  if (name === 'كريم علي' && isKarimDown) {
    isKarimDown = false
    throw new Error('السيرفر رد بـ 500')
  }
  return files[name]
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page h2 { font-size: 19px; margin: 0; }
.page button { font: inherit; color: inherit; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; cursor: pointer; }
.page button:hover { background: #faf6ec; }
.page [aria-pressed='true'] { background: #ffc247; border-color: #ffc247; font-weight: 700; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.names { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
.card { box-sizing: border-box; min-height: 140px; margin: 0; padding: 14px 18px; border: 1px solid #e2d6b8; border-radius: 12px; background: #faf6ec; }
.card p { margin: 4px 0; }
.card ul { margin: 0; padding-inline-start: 20px; }
~~~

**ليه كده:**

- **[[getPatient]] بترجّع نفس الـ promise:** الماوس والمؤشر والدوسة كلهم بينادوها، والطلب واحد.
- **[[patient.catch(() => {})]]:** طلب بدأ بالماوس وفشل، ومحدش فتح الملف: مفيش خطأ أحمر في الـ Console. اللي يفتحه هيشوف الفشل عادي.
- **[[startTransition]] حوالين [[setShown]]:** الملف جاهز؟ يظهر من غير «بيجيب». من غيرها البديل بيفضل حوالي 300ms والرد موجود.
- **[[picked]] برّه اللفّة:** الزرار يتلوّن مع الدوسة.
- **[[key={shown}]]:** مريض تاني = boundary جديدة، فملف سلمى ميفضلش تحت اسم كريم. وغلطة كريم متفضلش على اللي بعده.
- **[[handleRetry]] بتشيل من الـ cache:** من غيرها الـ boundary بتتصفّر وتلاقي نفس الـ promise الفاشلة. والمؤشر بيروح لمكان الملف، لأن الزرار اختفى.

**الغلطات اللي هتقابلك:** [[onMouseEnter]] لوحدها: الكيبورد والموبايل برّه. وتشيل الفاشل من الـ cache **جوه** [[getPatient]]: كل رسمة بتطلب من جديد، ومبتقفش. والـ cache ده بيعيش لحد ما الصفحة تتقفل: قبل ما تحط فيه ملفات حقيقية، فضّيه مع «خروج».

**اتجرّب** في Chrome: من غير وقوف 0.7 ثانية. وبعد وقوف 0.8 ثانية، أو [[Tab]]: الملف ظهر مع الدوسة. و ٤ مرضى = ٥ طلبات، الخامس من «حاول تاني». وعلى 320 من غير scroll بالعرض.` },
        { lvl: "متوسط", dir: "branch-page", t: R`صفحة الفرع: البيانات الأول، والتقييمات بعدها`,
          what: R`بيانات الفرع بتاخد 0.5 ثانية، وتقييماته 1.2.
• أول فتح: الاسم والسعر الأول، وتحتهم مكان التقييمات بنفس المقاس.
• فرع تاني: القديم يفضل باهت لحد ما اسم الجديد يوصل، ومفيش تقييمات فرع تحت اسم فرع تاني.
• ترتيب التقييمات: القديمة تفضل لحد الجديدة.
• التقييمات فشلت؟ باقي الصفحة شغال، ومعاها «حاول تاني».
• بيانات الفرع نفسها فشلت؟ أزرار الفروع تفضل، وفرع تاني يفتح عادي.
• الصعب: الطلبين يبدأوا سوا مع الدوسة، مش ورا بعض.
من درس «Suspense boundaries».`,
          done: R`بدّل الفرع: الاسم بعد 0.5 ثانية، والتقييمات بعد 1.2 مش 1.7. وجرّب فرع وترتيب بسرعة ورا بعض: الاتنين اتطبقوا. و ٨ اختبارات خضرا.`,
          ext: R`زوّد قسم «مواعيد النهارده» بياخد 0.3 ثانية. مع بيانات الفرع في نفس الـ boundary، ولا له مكان لوحده؟ اكتب الترتيب اللي عايز المستخدم يشوفه الأول، وبعدها قرر.`,
          ready: R`السيرفر الوهمي:

~~~ts src/api.ts
export type Branch = { name: string; address: string; price: number }
export type Review = { id: number; by: string; text: string; stars: number }
export type Order = 'newest' | 'oldest'

const branches: Record<number, Branch> = {
  1: { name: 'فرع طنطا', address: 'شارع البحر، الدور التاني', price: 250 },
  2: { name: 'فرع المنصورة', address: 'شارع الجيش، جنب المكتبة', price: 220 },
  3: { name: 'فرع دمنهور', address: 'ميدان الساعة', price: 180 },
}
const reviews: Record<number, Review[]> = {
  1: [
    { id: 1, by: 'سلمى', text: 'الدور مشي بسرعة', stars: 5 },
    { id: 2, by: 'كريم', text: 'المكان هادي', stars: 4 },
    { id: 3, by: 'هبة', text: 'مفيش ركنة', stars: 3 },
  ],
  2: [
    { id: 4, by: 'منى', text: 'الدكتورة شرحت كل حاجة', stars: 5 },
    { id: 5, by: 'نادر', text: 'زحمة يوم السبت', stars: 3 },
    { id: 6, by: 'سامي', text: 'استقبال محترم', stars: 5 },
  ],
  3: [
    { id: 7, by: 'ليلى', text: 'قريب من المحطة', stars: 4 },
    { id: 8, by: 'عمر', text: 'المواعيد مظبوطة', stars: 5 },
    { id: 9, by: 'رنا', text: 'محتاج كراسي أكتر', stars: 3 },
  ],
}
let isDown = true

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

export async function askBranch(id: number) {
  console.log('طلب بيانات ' + id)
  await wait(500)
  return branches[id]
}

// بطيئة، وأول طلب لتقييمات دمنهور بيفشل
export async function askReviews(id: number, order: Order) {
  console.log('طلب تقييمات ' + id + ' ' + order)
  await wait(1200)
  if (id === 3 && isDown) {
    isDown = false
    throw new Error('السيرفر رد بـ 500')
  }
  return order === 'oldest' ? reviews[id] : reviews[id].toReversed()
}
~~~`,
          sol: R`**الشكل النهائي.** بدّل الفرع، وغيّر الترتيب، وجرّب دمنهور:

~~~react 560 App.tsx
import { Suspense, use, useDeferredValue, useRef, useState } from 'react'
import type { Order } from './api'
import { forgetBranch, forgetReviews, getBranch, getReviews } from './data'
import { ErrorBoundary } from './ErrorBoundary'
import { Reviews, ReviewsSkeleton } from './Reviews'
import './App.css'

type View = { id: number; order: Order }

const BRANCHES = [
  { id: 1, name: 'طنطا' },
  { id: 2, name: 'المنصورة' },
  { id: 3, name: 'دمنهور' },
]

function BranchInfo({ id }: { id: number }) {
  const { name, address, price } = use(getBranch(id))
  return (
    <>
      <h1>{name}</h1>
      <p>
        {address}. الكشف {price} جنيه.
      </p>
    </>
  )
}

export default function App() {
  const [view, setView] = useState<View>({ id: 1, order: 'newest' })
  const shown = useDeferredValue(view)
  const isPending = shown !== view
  const placeRef = useRef<HTMLElement>(null)

  function change(part: Partial<View>) {
    const next = { ...view, ...part }
    getBranch(next.id)
    getReviews(next.id, next.order)
    setView(next)
  }

  function retryBranch() {
    placeRef.current?.focus()
    forgetBranch(shown.id)
  }

  function retryReviews() {
    placeRef.current?.focus()
    forgetReviews(shown.id, shown.order)
  }

  return (
    <main className="page">
      <nav aria-label="الفروع">
        {BRANCHES.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={id === view.id} onClick={() => change({ id })}>
            {name}
          </button>
        ))}
      </nav>
      <label>
        ترتيب التقييمات{' '}
        <select value={view.order} onChange={(e) => change({ order: e.target.value as Order })}>
          <option value="newest">الأحدث الأول</option>
          <option value="oldest">الأقدم الأول</option>
        </select>
      </label>
      <p className="state" role="status">
        {isPending && 'بيحدّث…'}
      </p>

      <section ref={placeRef} tabIndex={-1} aria-label="الفرع">
        <ErrorBoundary resetKey={shown.id} message="الفرع منزلش. اختار فرع تاني، أو حاول تاني." onRetry={retryBranch}>
          <Suspense fallback={<p className="first">بيجيب الفرع…</p>}>
            <article aria-busy={isPending}>
              <BranchInfo id={shown.id} />
              <h2>التقييمات</h2>
              <ErrorBoundary
                key={shown.id}
                resetKey={shown.order}
                message="التقييمات منزلتش. باقي الصفحة شغال."
                onRetry={retryReviews}
              >
                <Suspense fallback={<ReviewsSkeleton />}>
                  <Reviews id={shown.id} order={shown.order} />
                </Suspense>
              </ErrorBoundary>
            </article>
          </Suspense>
        </ErrorBoundary>
      </section>
    </main>
  )
}
//// Reviews.tsx
import { use } from 'react'
import type { Order } from './api'
import { getReviews } from './data'

export function Reviews({ id, order }: { id: number; order: Order }) {
  const reviews = use(getReviews(id, order))
  return (
    <ul className="reviews">
      {reviews.map(({ id: reviewId, by, text, stars }) => (
        <li key={reviewId}>
          <b>{by}</b> {text} <span>{stars} من 5</span>
        </li>
      ))}
    </ul>
  )
}

export function ReviewsSkeleton() {
  return (
    <div className="reviews" role="status">
      <p>بيجيب التقييمات…</p>
      <p />
      <p />
    </div>
  )
}
//// data.ts
import { askBranch, askReviews, type Order } from './api'

const cache = new Map<string, Promise<unknown>>()

function once<T>(key: string, ask: () => Promise<T>) {
  if (!cache.has(key)) {
    const promise = ask()
    promise.catch(() => {})
    cache.set(key, promise)
  }
  return cache.get(key) as Promise<T>
}

export const getBranch = (id: number) => once($__btbranch/$__{id}$__bt, () => askBranch(id))
export const getReviews = (id: number, order: Order) => once($__btreviews/$__{id}/$__{order}$__bt, () => askReviews(id, order))
export const forgetBranch = (id: number) => cache.delete($__btbranch/$__{id}$__bt)
export const forgetReviews = (id: number, order: Order) => cache.delete($__btreviews/$__{id}/$__{order}$__bt)
export const clearData = () => cache.clear()
//// ErrorBoundary.tsx
import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; message: string; resetKey: string | number; onRetry: () => void }
type State = { hasError: boolean }

export class ErrorBoundary extends Component<Props, State> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidUpdate(before: Props, stateBefore: State) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
  }

  handleRetry = () => {
    this.props.onRetry()
    this.setState({ hasError: false })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="card" role="alert">
        <p>{this.props.message}</p>
        <button type="button" onClick={this.handleRetry}>
          حاول تاني
        </button>
      </div>
    )
  }
}
//// api.ts helper
export type Branch = { name: string; address: string; price: number }
export type Review = { id: number; by: string; text: string; stars: number }
export type Order = 'newest' | 'oldest'

const branches: Record<number, Branch> = {
  1: { name: 'فرع طنطا', address: 'شارع البحر، الدور التاني', price: 250 },
  2: { name: 'فرع المنصورة', address: 'شارع الجيش، جنب المكتبة', price: 220 },
  3: { name: 'فرع دمنهور', address: 'ميدان الساعة', price: 180 },
}
const reviews: Record<number, Review[]> = {
  1: [
    { id: 1, by: 'سلمى', text: 'الدور مشي بسرعة', stars: 5 },
    { id: 2, by: 'كريم', text: 'المكان هادي', stars: 4 },
    { id: 3, by: 'هبة', text: 'مفيش ركنة', stars: 3 },
  ],
  2: [
    { id: 4, by: 'منى', text: 'الدكتورة شرحت كل حاجة', stars: 5 },
    { id: 5, by: 'نادر', text: 'زحمة يوم السبت', stars: 3 },
    { id: 6, by: 'سامي', text: 'استقبال محترم', stars: 5 },
  ],
  3: [
    { id: 7, by: 'ليلى', text: 'قريب من المحطة', stars: 4 },
    { id: 8, by: 'عمر', text: 'المواعيد مظبوطة', stars: 5 },
    { id: 9, by: 'رنا', text: 'محتاج كراسي أكتر', stars: 3 },
  ],
}
let isDown = true

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

export async function askBranch(id: number) {
  console.log('طلب بيانات ' + id)
  await wait(500)
  return branches[id]
}

// بطيئة، وأول طلب لتقييمات دمنهور بيفشل
export async function askReviews(id: number, order: Order) {
  console.log('طلب تقييمات ' + id + ' ' + order)
  await wait(1200)
  if (id === 3 && isDown) {
    isDown = false
    throw new Error('السيرفر رد بـ 500')
  }
  return order === 'oldest' ? reviews[id] : reviews[id].toReversed()
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0; }
.page h2 { font-size: 19px; margin: 16px 0 8px; }
.page p { margin: 4px 0; }
.page button, .page select { font: inherit; color: inherit; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; cursor: pointer; }
.page [aria-pressed='true'] { background: #ffc247; border-color: #ffc247; font-weight: 700; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page nav { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.page .state { min-height: 26px; color: #2f6b3a; font-weight: 700; }
.first { min-height: 280px; }
.page article { transition: opacity 0.2s 0.1s; }
.page [aria-busy='true'] { opacity: 0.55; }
.reviews { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.page .reviews > * { box-sizing: border-box; min-height: 48px; margin: 0; padding: 10px 14px; border: 1px solid #e2d6b8; border-radius: 12px; background: #faf6ec; }
.reviews span { color: #6b5a2e; }
.card { padding: 14px 18px; border: 1px solid #b3261e; border-radius: 12px; }
~~~

**الاختبارات.** جهّز Vitest زي قسم ١ من درس «Vitest + Testing Library»:

~~~tsx src/App.test.tsx
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import * as api from './api'
import type { Order } from './api'
import App from './App'
import { clearData } from './data'

type Answer = { done: (value: never) => void; fail: (reason: Error) => void }
let waiting = new Map<string, Answer>()

// السيرفر بيرد لما الاختبار يقول
function hold(key: string) {
  return new Promise<never>((done, fail) => waiting.set(key, { done, fail }))
}

// اللي بيوقف على promise محتاج await act حواليه
function start() {
  render(<App />)
}

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const sortBy = (value: Order) => fireEvent.change(screen.getByRole('combobox'), { target: { value } })

const reply = (key: string, value: unknown) => act(async () => waiting.get(key)?.done(value as never))
const refuse = (key: string) => act(async () => waiting.get(key)?.fail(new Error('500')))
const branch = (name: string) => ({ name, address: 'شارع البحر', price: 200 })
const reviews = (...texts: string[]) => texts.map((text, id) => ({ id, by: 'سلمى', text, stars: 5 }))

beforeEach(() => {
  clearData()
  waiting = new Map()
  vi.restoreAllMocks()
  vi.spyOn(api, 'askBranch').mockImplementation((id) => hold('branch' + id))
  vi.spyOn(api, 'askReviews').mockImplementation((id, order) => hold('reviews' + id + order))
})

async function openTanta() {
  await act(async () => start())
  await reply('branch1', branch('فرع طنطا'))
  await reply('reviews1newest', reviews('هادي', 'سريع'))
}

it('اسم الفرع يظهر من غير ما يستنى التقييمات', async () => {
  await act(async () => start())
  await reply('branch1', branch('فرع طنطا'))

  expect(screen.getByRole('heading', { name: 'فرع طنطا' })).toBeVisible()
  expect(screen.getByText('بيجيب التقييمات…')).toBeVisible()
})

it('فرع تاني: القديم يفضل لحد الاسم الجديد، ومن غير تقييمات قديمة تحته', async () => {
  await openTanta()

  await act(async () => click('المنصورة'))
  expect(screen.getByRole('heading', { name: 'فرع طنطا' })).toBeVisible()
  expect(screen.getByText('بيحدّث…')).toBeVisible()

  await reply('branch2', branch('فرع المنصورة'))
  expect(screen.getByRole('heading', { name: 'فرع المنصورة' })).toBeVisible()
  expect(screen.queryByText('هادي')).not.toBeInTheDocument()
  expect(screen.getByText('بيجيب التقييمات…')).toBeVisible()
})

it('الترتيب: التقييمات القديمة تفضل لحد الجديدة', async () => {
  await openTanta()

  await act(async () => sortBy('oldest'))
  expect(screen.getByText('هادي')).toBeVisible()
  expect(screen.queryByText('بيجيب التقييمات…')).not.toBeInTheDocument()

  await reply('reviews1oldest', reviews('سريع', 'هادي'))
  const [first] = within(screen.getByRole('list')).getAllByRole('listitem')
  expect(first).toHaveTextContent('سريع')
})

it('فرع وبعده ترتيب بسرعة: الاتنين يتطبقوا', async () => {
  await openTanta()

  await act(async () => click('المنصورة'))
  await act(async () => sortBy('oldest'))
  await reply('branch2', branch('فرع المنصورة'))
  await reply('reviews2oldest', reviews('زحمة'))

  expect(screen.getByRole('heading', { name: 'فرع المنصورة' })).toBeVisible()
  expect(screen.getByText('زحمة')).toBeVisible()
})

it('التقييمات فشلت: الصفحة شغالة، و«حاول تاني» بيطلب', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  await act(async () => start())
  await reply('branch1', branch('فرع طنطا'))
  await refuse('reviews1newest')

  expect(screen.getByRole('alert')).toHaveTextContent('التقييمات منزلتش')
  expect(screen.getByRole('heading', { name: 'فرع طنطا' })).toBeVisible()

  await act(async () => click('حاول تاني'))
  await reply('reviews1newest', reviews('هادي'))
  expect(screen.getByText('هادي')).toBeVisible()
  expect(api.askReviews).toHaveBeenCalledTimes(2)
})

it('بيانات الفرع فشلت: الأزرار شغالة، وفرع تاني يفتح', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  await act(async () => start())
  await refuse('branch1')
  expect(screen.getByRole('alert')).toHaveTextContent('الفرع منزلش')

  await act(async () => click('المنصورة'))
  await reply('branch2', branch('فرع المنصورة'))
  expect(screen.getByRole('heading', { name: 'فرع المنصورة' })).toBeVisible()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

it('بيانات الفرع فشلت: «حاول تاني» بيطلبها من جديد', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  await act(async () => start())
  await refuse('branch1')

  await act(async () => click('حاول تاني'))
  await reply('branch1', branch('فرع طنطا'))
  expect(screen.getByRole('heading', { name: 'فرع طنطا' })).toBeVisible()
  expect(api.askBranch).toHaveBeenCalledTimes(2)
})

it('التقييمات فشلت، والترتيب اتغير ونجح: الرسالة تروح', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  await act(async () => start())
  await reply('branch1', branch('فرع طنطا'))
  await refuse('reviews1newest')

  await act(async () => sortBy('oldest'))
  await reply('reviews1oldest', reviews('هادي'))
  expect(screen.getByText('هادي')).toBeVisible()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
~~~

~~~powershell
npm test -- --run
~~~

لازم تشوف [[8 passed]].

**ليه كده:**

- **boundary برّه وواحدة جوه:** الاسم هو اللي المستخدم جاي له، والتقييمات تستنى لوحدها. لو واحدة بس، الاسم هيستنى 1.2 ثانية.
- **[[view]] واحدة فيها الفرع والترتيب، و [[useDeferredValue]] عليها:** الزراير والقايمة من [[view]] فورًا، والمحتوى من [[shown]] لما يجهز. و [[shown !== view]] هي «بيحدّث…».
- **[[getBranch]] و [[getReviews]] في [[change]]:** الطلبين يبدأوا مع الدوسة، مهما كان ترتيب الرسم. شيلناهم وجرّبنا: نفس الأرقام هنا، لأن React بترسم التقييمات بدري وهي مستنية الاسم. بس مع [[key]] على الـ boundary اللي برّه، التقييمات استنت الاسم: 1.75 ثانية.
- **[[key={shown.id}]] على الـ boundary اللي جوه:** فرع جديد = مكان جديد للتقييمات، فالاسم ميستناهمش. من غيرها الصفحة كلها بتستنى 1.2 ثانية. والترتيب مش في الـ [[key]]، فالقديم يفضل.
- **[[ErrorBoundary]] جوه وبرّه:** فشل التقييمات ميشيلش السعر، وفشل الفرع ميشيلش الأزرار. من غير اللي برّه الصفحة كلها كانت بتبقى بيضا.
- **[[resetKey]]، مش [[key]]، على اللي برّه:** [[key]] جديد كان هيخفي الفرع القديم مع كل دوسة. [[resetKey]] بتشيل الخطأ بس، لو كان فيه. وعلى التقييمات فيها الترتيب: ترتيب جديد بيطلب من جديد، فالرسالة تروح.
- **[[placeRef]]:** «حاول تاني» بيختفي مع الدوسة، فالمؤشر بيروح لمكان الفرع.
- **الـ [[ul]] والـ skeleton نفس الـ class:** نفس الارتفاع، فمفيش نطة.
- **في الاختبار، [[hold]]:** السيرفر بيرد لما الاختبار يقول، فمفيش وقت ولا حظ. و [[await act(async () => …)]] حوالين كل حاجة ممكن توقف على promise: من غيرها الرسمة بتفضل واقفة. و [[start]] دالة لوحدها عشان الـ linter بيعترض على [[render]] مكتوبة جوه [[act]] على طول.

**الغلطات اللي هتقابلك:** [[key={shown.id}]] على الـ [[<Suspense>]] اللي برّه: الاسم القديم يختفي مع كل دوسة، ويظهر «بيجيب الفرع…». و [[change]] تقرا من [[shown]]: الترتيب بيرجّعك للفرع القديم.

**اتجرّب.** ٨ من ٨. وفي Chrome: أول فتح 0.5 و 1.2. وفرع جديد: القديم فضل، والاسم بعد 0.5، والتقييمات بعد 1.2. والرجوع لترتيب اتجاب قبل كده على طول. وعلى 320 من غير scroll بالعرض.` },
        { lvl: "متوسط", dir: "visit-tabs", t: R`تابات الكشف بتفتكر اللي اتكتب`,
          what: R`صفحة كشف فيها ٤ تابات: الملحوظة، ورسالة المريض (صوت)، والتحاليل، والطابور.
• الملحوظة ونوع الكشف يفضلوا مهما لفّيت.
• التحاليل بتاخد 1.2 ثانية، وتبقى جاهزة قبل ما تفتحها.
• الصوت يقف لما تسيب تابه.
• الطابور بيسأل السيرفر كل ٣ ثواني، وتابه مفتوح بس.
• التحاليل فشلت؟ تابها بس اللي بيقول، ومعاه «حاول تاني».
• الصعب: مريض تاني = ملحوظة فاضية.
من درس «Activity».`,
          done: R`اكتب ملحوظة، ولفّ على الأربعة وارجع: مكانها. وشغّل الصوت واخرج: وقف. و «سؤال عن الطابور» في الـ Console بيقف لما تسيب تابه. وكريم: أول طلب لتحاليله بيفشل، والملحوظة مكانها، و«حاول تاني» بيجيبها. و ٦ اختبارات خضرا.`,
          ext: R`روح لكريم وارجع لسلمى: ملحوظتها راحت، لأنها مش محفوظة في حتة. احفظ مسودة لكل مريض. فين؟ وإمتى تتمسح؟`,
          ready: R`السيرفر الوهمي، والصوت:

~~~ts src/api.ts
const tests: Record<string, string[]> = {
  'سلمى حسن': ['سكر صايم: 95', 'ضغط: 120/80'],
  'كريم علي': ['سكر صايم: 132', 'كوليسترول: 210'],
}
let waiting = 12
let isDown = true

// أول طلب لتحاليل كريم بيفشل
export async function askTests(patient: string) {
  console.log('طلب تحاليل ' + patient)
  await new Promise((done) => setTimeout(done, 1200))
  if (patient === 'كريم علي' && isDown) {
    isDown = false
    throw new Error('السيرفر رد بـ 500')
  }
  return tests[patient]
}

export async function askQueue() {
  console.log('سؤال عن الطابور')
  waiting = waiting > 0 ? waiting - 1 : 12
  return waiting
}
~~~

~~~ts src/sound.ts
// نغمة ٢٠ ثانية معمولة في الصفحة، مكان ملف الصوت الحقيقي
const rate = 8000
const length = rate * 20
const bytes = new Uint8Array(44 + length)
const view = new DataView(bytes.buffer)
const put = (at: number, text: string) => [...text].forEach((c, i) => (bytes[at + i] = c.charCodeAt(0)))

put(0, 'RIFF')
view.setUint32(4, 36 + length, true)
put(8, 'WAVEfmt ')
view.setUint32(16, 16, true)
view.setUint16(20, 1, true)
view.setUint16(22, 1, true)
view.setUint32(24, rate, true)
view.setUint32(28, rate, true)
view.setUint16(32, 1, true)
view.setUint16(34, 8, true)
put(36, 'data')
view.setUint32(40, length, true)
for (let i = 0; i < length; i++) bytes[44 + i] = 128 + (i % rate < 1600 ? 20 * Math.sin(i / 3) : 0)

export const voiceUrl = URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }))
~~~`,
          sol: R`**الشكل النهائي.** اكتب ملحوظة، وشغّل الصوت، ولفّ على التابات:

~~~react 480 App.tsx
import { Activity, Suspense, useRef, useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { Note, Queue, Tests, Voice } from './panels'
import { forgetTests } from './tests-cache'
import './App.css'

const PATIENTS = ['سلمى حسن', 'كريم علي']

function VisitTabs({ patient }: { patient: string }) {
  const [openId, setOpenId] = useState('note')
  const tabsRef = useRef<HTMLDivElement>(null)
  const tabs = [
    { id: 'note', name: 'الملحوظة', panel: <Note /> },
    { id: 'voice', name: 'رسالة المريض', panel: <Voice /> },
    { id: 'tests', name: 'التحاليل', panel: <Tests patient={patient} /> },
    { id: 'queue', name: 'الطابور', panel: <Queue /> },
  ]

  function handleRetry() {
    tabsRef.current?.focus()
    forgetTests(patient)
  }

  return (
    <>
      <div className="tabs" ref={tabsRef} tabIndex={-1} role="group" aria-label="أجزاء الكشف">
        {tabs.map(({ id, name }) => (
          <button key={id} type="button" aria-pressed={id === openId} onClick={() => setOpenId(id)}>
            {name}
          </button>
        ))}
      </div>
      {tabs.map(({ id, name, panel }) => (
        <Activity key={id} mode={id === openId ? 'visible' : 'hidden'}>
          <section>
            <ErrorBoundary message={$__bt$__{name}: حصلت مشكلة. باقي التابات شغالة.$__bt} onRetry={handleRetry}>
              <Suspense fallback={<p role="status">بيحمّل {name}…</p>}>{panel}</Suspense>
            </ErrorBoundary>
          </section>
        </Activity>
      ))}
    </>
  )
}

export default function App() {
  const [patient, setPatient] = useState(PATIENTS[0])

  return (
    <main className="page">
      <h1>كشف {patient}</h1>
      <label>
        المريض{' '}
        <select value={patient} onChange={(e) => setPatient(e.target.value)}>
          {PATIENTS.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <VisitTabs key={patient} patient={patient} />
    </main>
  )
}
//// panels.tsx
import { use, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { askQueue } from './api'
import { voiceUrl } from './sound'
import { getTests } from './tests-cache'

export function Note() {
  return (
    <>
      <label>
        النوع{' '}
        <select defaultValue="كشف">
          <option>كشف</option>
          <option>متابعة</option>
          <option>استشارة</option>
        </select>
      </label>
      <label>
        الملحوظة
        <textarea rows={4} />
      </label>
    </>
  )
}

export function Voice() {
  const audioRef = useRef<HTMLAudioElement>(null)

  useLayoutEffect(() => {
    const audio = audioRef.current
    return () => audio?.pause()
  }, [])

  return <audio ref={audioRef} controls src={voiceUrl} aria-label="رسالة المريض الصوتية" />
}

export function Tests({ patient }: { patient: string }) {
  const tests = use(getTests(patient))
  return (
    <ul>
      {tests.map((test) => (
        <li key={test}>{test}</li>
      ))}
    </ul>
  )
}

export function Queue() {
  const [waiting, setWaiting] = useState<number | null>(null)

  useEffect(() => {
    let ignore = false
    async function ask() {
      const next = await askQueue()
      if (!ignore) setWaiting(next)
    }
    ask()
    const id = setInterval(ask, 3000)
    return () => {
      ignore = true
      clearInterval(id)
    }
  }, [])

  return <p>{waiting === null ? 'بيسأل…' : $__btمنتظرين: $__{waiting}$__bt}</p>
}
//// tests-cache.ts
import { askTests } from './api'

const cache = new Map<string, Promise<string[]>>()

export function getTests(patient: string) {
  if (!cache.has(patient)) cache.set(patient, askTests(patient))
  return cache.get(patient)!
}

export const forgetTests = (patient: string) => cache.delete(patient)
export const clearTests = () => cache.clear()
//// ErrorBoundary.tsx
import { Component, type ReactNode } from 'react'

type Props = { children: ReactNode; message: string; onRetry: () => void }

export class ErrorBoundary extends Component<Props, { hasError: boolean }> {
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
      <div className="card" role="alert">
        <p>{this.props.message}</p>
        <button type="button" onClick={this.handleRetry}>
          حاول تاني
        </button>
      </div>
    )
  }
}
//// api.ts helper
const tests: Record<string, string[]> = {
  'سلمى حسن': ['سكر صايم: 95', 'ضغط: 120/80'],
  'كريم علي': ['سكر صايم: 132', 'كوليسترول: 210'],
}
let waiting = 12
let isDown = true

// أول طلب لتحاليل كريم بيفشل
export async function askTests(patient: string) {
  console.log('طلب تحاليل ' + patient)
  await new Promise((done) => setTimeout(done, 1200))
  if (patient === 'كريم علي' && isDown) {
    isDown = false
    throw new Error('السيرفر رد بـ 500')
  }
  return tests[patient]
}

export async function askQueue() {
  console.log('سؤال عن الطابور')
  waiting = waiting > 0 ? waiting - 1 : 12
  return waiting
}
//// sound.ts helper
// نغمة ٢٠ ثانية معمولة في الصفحة، مكان ملف الصوت الحقيقي
const rate = 8000
const length = rate * 20
const bytes = new Uint8Array(44 + length)
const view = new DataView(bytes.buffer)
const put = (at: number, text: string) => [...text].forEach((c, i) => (bytes[at + i] = c.charCodeAt(0)))

put(0, 'RIFF')
view.setUint32(4, 36 + length, true)
put(8, 'WAVEfmt ')
view.setUint32(16, 16, true)
view.setUint16(20, 1, true)
view.setUint16(22, 1, true)
view.setUint32(24, rate, true)
view.setUint32(28, rate, true)
view.setUint16(32, 1, true)
view.setUint16(34, 8, true)
put(36, 'data')
view.setUint32(40, length, true)
for (let i = 0; i < length; i++) bytes[44 + i] = 128 + (i % rate < 1600 ? 20 * Math.sin(i / 3) : 0)

export const voiceUrl = URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }))
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page button, .page select, .page textarea { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page textarea { display: block; width: 100%; margin-top: 4px; }
.page [aria-pressed='true'] { background: #ffc247; border-color: #ffc247; font-weight: 700; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0 12px; }
.page section { box-sizing: border-box; min-height: 220px; padding: 16px 18px; border: 1px solid #e2d6b8; border-radius: 12px; background: #faf6ec; }
.page section label { display: block; margin-bottom: 12px; }
.page audio { width: 100%; }
.page section [role='alert'] { padding: 10px 14px; border: 1px solid #b3261e; border-radius: 12px; background: #fff; }
~~~

**الاختبارات:**

~~~tsx src/App.test.tsx
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import * as api from './api'
import App from './App'
import { clearTests } from './tests-cache'

vi.mock('./sound', () => ({ voiceUrl: 'voice.wav' }))

const pause = vi.fn()
const askQueue = vi.spyOn(api, 'askQueue')
const pass = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } })
const open = (name: string) => act(async () => click(name))

// اللي بيوقف على promise محتاج await act حواليه
function start() {
  render(<App />)
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.clearAllMocks()
  clearTests()
  HTMLMediaElement.prototype.pause = pause
})
afterEach(() => vi.useRealTimers())

it('الملحوظة والنوع فاضلين بعد ما تلف على التابات', async () => {
  await act(async () => start())
  type('الملحوظة', 'ضغط عالي')
  type('النوع', 'متابعة')

  await open('التحاليل')
  expect(screen.getByLabelText('الملحوظة')).not.toBeVisible()
  await open('الملحوظة')

  expect(screen.getByLabelText('الملحوظة')).toBeVisible()
  expect(screen.getByLabelText('الملحوظة')).toHaveValue('ضغط عالي')
  expect(screen.getByLabelText('النوع')).toHaveValue('متابعة')
})

it('مريض تاني: ملحوظة فاضية', async () => {
  await act(async () => start())
  type('الملحوظة', 'ضغط عالي')
  await act(async () => type('المريض', 'كريم علي'))
  expect(screen.getByLabelText('الملحوظة')).toHaveValue('')
})

it('الطابور بيسأل وهو مفتوح بس', async () => {
  await act(async () => start())
  await pass(9000)
  expect(askQueue).not.toHaveBeenCalled()

  await open('الطابور')
  await pass(3000)
  expect(askQueue).toHaveBeenCalledTimes(2)

  await open('الملحوظة')
  await pass(9000)
  expect(askQueue).toHaveBeenCalledTimes(2)
})

it('الصوت بيقف مع الخروج من تابه', async () => {
  await act(async () => start())
  await open('رسالة المريض')
  pause.mockClear()
  await open('الملحوظة')
  expect(pause).toHaveBeenCalledTimes(1)
})

it('التحاليل جاهزة قبل الدوسة', async () => {
  await act(async () => start())
  await pass(1300)
  await open('التحاليل')
  expect(screen.getByText('سكر صايم: 95')).toBeVisible()
})

it('التحاليل فشلت: تابها بس اللي بيقول، والملحوظة مكانها', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const askTests = vi.spyOn(api, 'askTests').mockRejectedValueOnce(new Error('500'))
  await act(async () => start())
  type('الملحوظة', 'ضغط عالي')

  await open('التحاليل')
  expect(screen.getByRole('alert')).toHaveTextContent('التحاليل: حصلت مشكلة')
  await open('الملحوظة')
  expect(screen.getByLabelText('الملحوظة')).toHaveValue('ضغط عالي')

  await open('التحاليل')
  await open('حاول تاني')
  await pass(1300)
  expect(screen.getByText('سكر صايم: 95')).toBeVisible()
  expect(askTests).toHaveBeenCalledTimes(2)
})
~~~

لازم تشوف [[6 passed]].

**ليه كده:**

- **[[<Activity>]] مش [[&&]]:** الملحوظة [[<textarea>]] من غير state، واللي مكتوب فيها عايش في الـ DOM. [[&&]] كانت هتشيله.
- **[[<Suspense>]] جوه كل [[<Activity>]]:** التحاليل لسه بتحمّل وفتحتها؟ البديل في التاب بس، والتابات فوق شغالة.
- **و [[ErrorBoundary]] جوه كل [[<Activity>]] كمان:** تحاليل كريم فشلت وتابها مقفول، ومفيش حاجة بانت. من غيرها، أول ما تفتحه الصفحة كلها بتبيضّ، والملحوظة اللي مش محفوظة بتروح.
- **[[forgetTests]] في [[handleRetry]]:** الـ promise الفاشلة محفوظة. من غيرها «حاول تاني» بيلاقي نفس الفشل.
- **[[use]] في [[Tests]]:** المتخبي بيترسم، فبيطلب التحاليل من بدري. لو الطلب في effect، مكانش هيبدأ غير مع الفتح.
- **[[setInterval]] في effect بـ cleanup:** نفس الكود اللي تعرفه. [[<Activity>]] بتشغّل الـ cleanup مع التخبية، فالأسئلة بتقف لوحدها.
- **[[pause()]] في cleanup بتاع [[useLayoutEffect]]:** عنصر الصوت لسه في الصفحة، ومفيش حاجة هتوقفه غيرك.
- **[[key={patient}]] على [[VisitTabs]]:** [[<Activity>]] بتفتكر، والافتكار هنا خطر: ملحوظة سلمى كانت هتظهر في كشف كريم.
- **في الاختبار [[toBeVisible]]:** المتخبي موجود في الصفحة، فـ [[getByLabelText]] بتلاقيه وهو مش باين.

**الغلطات اللي هتقابلك:** الـ [[key]] على كل [[<Activity>]] بـ [[openId]]: كل لفّة بتبدأ من جديد، وكل اللي اتكتب راح. و boundary واحدة حوالين كل التابات: تفتح التحاليل بدري، فالبديل ياخد مكان الأربعة.

**اتجرّب.** ٦ من ٦. وفي Chrome: الصوت وقف عند 0.4 ثانية مع الخروج، والتحاليل ظهرت مع الدوسة، والطابور ولا سؤال في 3.5 ثانية برّه تابه. وعلى 320 من غير scroll بالعرض.` },
        { lvl: "فكرة", dir: "promise-cache", t: R`cache صغير للـ promises`,
          what: R`[[createCache(load, { maxAge, maxSize })]] في ملف لوحده، ينفع لأي طلب:
• [[get(key)]]: نفس الـ promise لحد ما تقدم.
• [[refresh(key)]]: يجيب من جديد، والقديم يفضل محفوظ لحد ما الجديد ينجح.
• [[clear()]]: مع «خروج».
• زاد عن [[maxSize]]؟ الأقدم يتشال.
• الصعب: رد متأخر ميكتبش فوق الأحدث منه، ولا يرجع بعد [[clear]].
قبل ما تكتب، جاوب: [[maxAge]] يتحسب من بداية الطلب ولا من وصول الرد؟`,
          done: R`اكتب الاختبارات الأول، من غير React ومن غير وقت حقيقي. ٩ خضرا. وفي الصفحة: «ارجع» وافتح نفس المريض، نفس رقم الطلب. «خروج» وافتحه: رقم جديد.`,
          ext: R`«حدّث» والسيرفر وقع: الـ promise الجديدة بترمي، والصفحة كلها بتختفي لأن مفيش boundary. والحجز القديم لسه في الـ cache! خليه يفضل ظاهر ومعاه «التحديث فشل».`,
          ready: R`السيرفر الوهمي:

~~~ts src/api.ts
const doctors: Record<string, string> = { 'سلمى حسن': 'د. هالة، 5:30', 'كريم علي': 'د. سامي، 7:00' }
let count = 0

// حجز كل مريض، ومعاه رقم الطلب عشان نشوف المحفوظ من الجديد
export async function askBooking(patient: string) {
  count += 1
  const turn = count
  console.log($__btطلب $__{turn}: $__{patient}$__bt)
  await new Promise((done) => setTimeout(done, 600))
  return $__bt$__{doctors[patient]} (طلب $__{turn})$__bt
}
~~~`,
          sol: R`**الشكل النهائي.** افتح سلمى، و«ارجع»، وافتحها تاني، وبعدها «خروج»:

~~~react 360 App.tsx
import { Suspense, use, useState, useTransition } from 'react'
import { bookings } from './bookings'
import './App.css'

const PATIENTS = ['سلمى حسن', 'كريم علي']

function Booking({ promise }: { promise: Promise<string> }) {
  return <p>{use(promise)}</p>
}

export default function App() {
  const [view, setView] = useState<{ patient: string; promise: Promise<string> } | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleOut() {
    bookings.clear()
    setView(null)
  }

  if (!view) {
    return (
      <main className="page">
        <h1>مين اللي داخل؟</h1>
        {PATIENTS.map((patient) => (
          <button key={patient} type="button" onClick={() => setView({ patient, promise: bookings.get(patient) })}>
            {patient}
          </button>
        ))}
      </main>
    )
  }

  return (
    <main className="page">
      <h1>حجز {view.patient}</h1>
      <Suspense fallback={<p role="status">بيجيب الحجز…</p>}>
        <Booking promise={view.promise} />
      </Suspense>
      <button
        type="button"
        onClick={() => startTransition(() => setView({ ...view, promise: bookings.refresh(view.patient) }))}
      >
        {isPending ? 'بيحدّث…' : 'حدّث'}
      </button>
      <button type="button" onClick={() => setView(null)}>
        ارجع من غير خروج
      </button>
      <button type="button" onClick={handleOut}>
        خروج
      </button>
    </main>
  )
}
//// create-cache.ts
type Options = { maxAge: number; maxSize: number }
type Entry<T> = { promise: Promise<T>; readyAt: number | null }

export function createCache<T>(load: (key: string) => Promise<T>, { maxAge, maxSize }: Options) {
  let entries = new Map<string, Entry<T>>()
  const lastTurn = new Map<string, number>()

  function nextTurn(key: string) {
    const turn = (lastTurn.get(key) ?? 0) + 1
    lastTurn.set(key, turn)
    return turn
  }

  function save(key: string, promise: Promise<T>) {
    const entry: Entry<T> = { promise, readyAt: null }
    const stamp = () => {
      entry.readyAt = Date.now()
    }
    promise.then(stamp, stamp)
    entries.delete(key)
    entries.set(key, entry)
    if (entries.size > maxSize) entries.delete(entries.keys().next().value!)
  }

  return {
    get(key: string) {
      const entry = entries.get(key)
      const isFresh = entry && (entry.readyAt === null || Date.now() - entry.readyAt < maxAge)
      if (!isFresh) {
        nextTurn(key)
        save(key, load(key))
      }
      return entries.get(key)!.promise
    },

    refresh(key: string) {
      const home = entries
      const turn = nextTurn(key)
      const next = load(key)
      next.then(
        () => {
          if (home === entries && turn === lastTurn.get(key)) save(key, next)
        },
        () => {},
      )
      return next
    },

    clear() {
      entries = new Map()
    },
  }
}
//// bookings.ts
import { askBooking } from './api'
import { createCache } from './create-cache'

export const bookings = createCache(askBooking, { maxAge: 10_000, maxSize: 20 })
//// api.ts helper
const doctors: Record<string, string> = { 'سلمى حسن': 'د. هالة، 5:30', 'كريم علي': 'د. سامي، 7:00' }
let count = 0

// حجز كل مريض، ومعاه رقم الطلب عشان نشوف المحفوظ من الجديد
export async function askBooking(patient: string) {
  count += 1
  const turn = count
  console.log($__btطلب $__{turn}: $__{patient}$__bt)
  await new Promise((done) => setTimeout(done, 600))
  return $__bt$__{doctors[patient]} (طلب $__{turn})$__bt
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page p { min-height: 26px; }
.page button { font: inherit; color: inherit; margin: 0 0 8px; margin-inline-end: 8px; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; cursor: pointer; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
~~~

**الاختبارات:**

~~~ts src/create-cache.test.ts
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createCache } from './create-cache'

let answers: { key: string; done: (value: string) => void; fail: (reason: Error) => void }[]
const load = vi.fn((key: string) => new Promise<string>((done, fail) => answers.push({ key, done, fail })))
const make = (maxSize = 3) => createCache(load, { maxAge: 60_000, maxSize })
const tick = () => vi.advanceTimersByTimeAsync(0)

beforeEach(() => {
  vi.useFakeTimers()
  load.mockClear()
  answers = []
})
afterEach(() => vi.useRealTimers())

it('نفس المفتاح: نفس الـ promise وطلب واحد', () => {
  const cache = make()
  expect(cache.get('سلمى')).toBe(cache.get('سلمى'))
  expect(load).toHaveBeenCalledTimes(1)
})

it('طلب أبطأ من maxAge مبيتطلبش تاني وهو في الطريق', async () => {
  const cache = make()
  const first = cache.get('سلمى')
  await vi.advanceTimersByTimeAsync(90_000)
  expect(cache.get('سلمى')).toBe(first)
})

it('بعد maxAge من وصول الرد بيطلب من جديد', async () => {
  const cache = make()
  const first = cache.get('سلمى')
  answers[0].done('قديم')
  await vi.advanceTimersByTimeAsync(59_000)
  expect(cache.get('سلمى')).toBe(first)
  await vi.advanceTimersByTimeAsync(2_000)
  expect(cache.get('سلمى')).not.toBe(first)
})

it('الفشل بيفضل محفوظ لحد ما تطلب بإيدك', async () => {
  const cache = make()
  const first = cache.get('سلمى')
  answers[0].fail(new Error('500'))
  await expect(first).rejects.toThrow('500')
  expect(cache.get('سلمى')).toBe(first)
})

it('تحديث فشل: القديم السليم مكانه', async () => {
  const cache = make()
  const first = cache.get('سلمى')
  answers[0].done('قديم')
  const next = cache.refresh('سلمى')
  answers[1].fail(new Error('500'))
  await expect(next).rejects.toThrow('500')
  expect(cache.get('سلمى')).toBe(first)
})

it('تحديثين بالمقلوب: الأخير هو اللي يفضل', async () => {
  const cache = make()
  cache.get('سلمى')
  answers[0].done('1')
  cache.refresh('سلمى')
  const last = cache.refresh('سلمى')
  answers[2].done('3')
  await tick()
  answers[1].done('2')
  await tick()
  expect(cache.get('سلمى')).toBe(last)
})

it('طلب أقدم وصل بعد get جديدة: مبيكتبش فوقها', async () => {
  const cache = make()
  cache.get('سلمى')
  answers[0].done('1')
  await vi.advanceTimersByTimeAsync(59_000)
  cache.refresh('سلمى')
  await vi.advanceTimersByTimeAsync(2_000)
  const newest = cache.get('سلمى')
  answers[1].done('2')
  await tick()
  expect(cache.get('سلمى')).toBe(newest)
})

it('رد وصل بعد الخروج مبيرجعش للـ cache', async () => {
  const cache = make()
  cache.get('سلمى')
  answers[0].done('ملف سلمى')
  const late = cache.refresh('سلمى')
  cache.clear()
  answers[1].done('ملف سلمى')
  await late
  await tick()
  expect(cache.get('سلمى')).not.toBe(late)
  expect(load).toHaveBeenCalledTimes(3)
})

it('زاد عن maxSize: الأقدم بيتشال', () => {
  const cache = make(2)
  cache.get('سلمى')
  cache.get('كريم')
  cache.get('منى')
  cache.get('كريم')
  expect(load).toHaveBeenCalledTimes(3)
  cache.get('سلمى')
  expect(load).toHaveBeenCalledTimes(4)
})
~~~

لازم تشوف [[9 passed]].

**[[maxAge]] من وصول الرد.** لو من البداية، طلب أبطأ من [[maxAge]] بيبقى «قديم» وهو لسه في الطريق، فكل [[get]] بتبدأ واحد جديد.

**ليه كده:**

- **[[readyAt: null]]:** لسه في الطريق، فمبيقدمش.
- **[[turn]] لكل مفتاح:** تحديثين ردهم اتلخبط؟ اللي رقمه مش الأخير بيترمي.
- **[[home === entries]]:** [[clear]] بتعمل [[Map]] جديدة. رد بدأ قبل الخروج بيلاقي إن بيته اتغير، فميدخلش. من غيرها ملف سلمى يرجع للي دخل بعدها.
- **الفشل محفوظ في [[get]]، ومش محفوظ من [[refresh]]:** الأولى عشان الرسم ميطلبش في دايرة. والتانية عشان القديم السليم أحسن من غلطة.
- **[[Map]] بتفتكر ترتيب الإضافة:** أول مفتاح فيها هو الأقدم.
- **[[bookings.get]] في الدوسة، والـ promise في state:** لو ناديتها في الرسم، [[maxAge]] ممكن يعدّي في النص، والرسمة تاخد promise جديدة والشاشة ترجع «بيجيب…».

**الغلطات اللي هتقابلك:** [[maxSize]] أصغر من اللي ظاهر في الصفحة، و [[get]] في الرسم: كل واحد بيشيل التاني. جرّبناها بـ [[maxSize: 1]] وحجزين ظاهرين: ٢٤ طلب في كام ثانية، ولا حجز ظهر. وفيه حد فاضل: [[lastTurn]] بتحفظ رقم صغير لكل مفتاح ومبتتفضّاش. لو شلت الرقم مع المفتاح، رد قديم ممكن يكتب فوق الجديد.

في مشروع حقيقي المكتبة هي صاحبة الـ cache: درس «useQuery». اكتبه هنا مرة عشان تفهم هي بتقرر إيه بدالك.

**اتجرّب.** ٩ من ٩. وفي Chrome: «ارجع» وفتح تاني من غير طلب، و«حدّث» سابت القديم 0.6 ثانية لحد ما الجديد وصل، وبعد «خروج» طلب جديد.` }
      ],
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
- أي حاجة ليها [[.then]] تنفع مكان الـ promise. والـ [[default]] ينفع يكون component ملفوف بـ [[memo]].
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

النت رجع، و«حاول تاني» بيفشل في لحظتها. وفي الـ Console: **طلب واحد بس**. الـ [[lazy]] حفظت الفشل زي ما بتحفظ النجاح. شيل [[//]] من [[handleRetry]] وشغّل من الأول: [[lazy]] جديدة، طلب جديد، والتقارير بتظهر. وفي TypeScript: [[useState(() => FirstReports)]]، و [[setReports(() => Next)]]، لأن الـ types شايفة الـ component دالة.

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

أشهر مكان للتقسيم: كل صفحة ملف. و [[<Suspense>]] حوالين مكان الصفحة، والقايمة برّه.

متشغلش بالك بكلام الـ router دلوقتي. اللي يهمك حاجتين: [[<Outlet />]] المكان اللي الصفحة بتتحط فيه، و [[<Link>]] لينك بيبدّلها من غير ما الموقع يتحمّل من جديد:

~~~react 170 App.jsx
import { lazy, Suspense } from 'react'
import { Link, Outlet } from 'react-router'
import { slowly } from './net'
import { makeSite } from './router'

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

const Site = makeSite(Layout, { home: <p>12 مريض</p>, Reports })

export default function App() {
  return <Site />
}
//// router.jsx helper
import { createMemoryRouter, RouterProvider } from 'react-router'

export function makeSite(Layout, { home, Reports }) {
  const router = createMemoryRouter([
    { path: '/', Component: Layout, children: [
      { index: true, element: home },
      { path: 'reports', Component: Reports },
    ] },
  ])
  return () => <RouterProvider router={router} />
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
| [[<link rel="stylesheet" precedence>]] جوه الجزء | ✓ لحد ما الملف ينزل، وليها حد أقصى (من الوثائق) |
| خطوط وصور | ✗ إلا لو الجزء بيظهر بحركة [[<ViewTransition>]]: ساعتها لحد نص ثانية (من الوثائق) |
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
                  { say: R`قبل الدوسة: ملف الإعدادات مشتغلش`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const ran = () => logs().filter(l => l.includes('ملف الإعدادات')).length; await remount(); await pass(600); await wait(50); return ran() === 0 && !!btn('الإعدادات') && page().includes('طابور النهارده') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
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
                  { why: "الملف بيتطلب مع فتح الصفحة، من useEffect", code: R`import { lazy, Suspense, useEffect, useState } from 'react'
import { loadSettings } from './net'

const Settings = lazy(() => loadSettings().then(file => ({ default: file.Settings })))

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  useEffect(() => { loadSettings() }, [])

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
                  { say: R`«حدّث الصفحة» بيبدأ الصفحة من الأول`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.seen.includes(t)); const { answers } = exports('net'), set = (...list) => { answers.length = 0; answers.push(...list) }, asked = () => logs().filter(l => l === 'طلب ملف التقارير').length, broken = () => page().includes('منزلش'), done = () => page().includes('الأحد 58'); await click(btn('التقارير')); if (!await until(broken)) return false; await click(btn('حاول تاني')); if (!await until(() => broken() && !!btn('حدّث الصفحة'))) return false; await click(btn('حدّث الصفحة')); return await until(() => !!btn('التقارير') && !broken() && !btn('حدّث الصفحة') && !page().includes('بيحمّل') && !done())` }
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
                  { why: "«حدّث الصفحة» بينادي نفس دالة «حاول تاني»", code: R`import { lazy, Suspense, useState } from 'react'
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
        {this.props.canReload && <button type="button" onClick={this.handleRetry}>حدّث الصفحة</button>}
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={() => setSlotsPromise(refreshSlots('طنطا'))}>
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

## ٣. احفظ الـ promise في cache: [[Map]]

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
      <ErrorBoundary resetKey={slotsPromise} onRetry={() => setSlotsPromise(refreshSlots('طنطا'))}>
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
- **[[resetKey]]** (من درس «ErrorBoundary»): «حدّث» بعد الفشل بيعمل promise جديدة، فالـ boundary يفتح من جديد. من غيرها جرّبناها: الطلب ٤ نجح، ورسالة الخطأ فضلت مكانها. والشرط بيبص على [[stateBefore]]، عشان خطأ لسه جاي مع الـ promise الجديدة نفسها ميتمسحش.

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

## ٦. promise في context، من غير props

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

[[use]] مش hook، فقاعدة «أول الـ component» مش عليها. بس لازم تتنادى جوه component أو hook، مش في [[onClick]]. وفي Server Component، [[use(context)]] مبتشتغلش (من الوثائق).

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

لـ component محتاج المتصفح ([[localStorage]] مثلًا) في موقع بيترسم على السيرفر. [[browser]] من [[react-dom]]. على السيرفر الـ [[fallback]] هو اللي بيتكتب في الـ HTML، ولازم [[<Suspense>]] فوقه: من غيرها الرسم على السيرفر بيفشل كله. وفي المتصفح بترجّع [[undefined]] والـ component بيكمّل. هتحتاجها في درس «SSR و hydration».`,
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
            R`promise جديدة بتشيل الخطأ، و«حاول تاني» بيعملها`,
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
- أول تحميل لو فشل، الـ [[ErrorBoundary]] يعرض الخطأ زي ما هو، و«حدّث» لو نجح يشيله. (من قسم ٤)`,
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={handleRefresh}>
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
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const set = (...l) => { const { answers } = exports('api'); answers.length = 0; answers.push(...l) }, first = () => btn('حدّث'), broken = () => page().includes('منزلتش'); await remount(); set('5:00', null); await pass(450); if (!await until(() => page().includes('5:00'))) return false; await click(first()); await pass(450); return await until(() => page().includes('التحديث فشل') && page().includes('5:00') && !broken() && !waiting()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`تحديث ناجح بعده: الجديد ظهر، والرسالة راحت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const set = (...l) => { const { answers } = exports('api'); answers.length = 0; answers.push(...l) }, first = () => btn('حدّث'), broken = () => page().includes('منزلتش'); await remount(); set('5:00', null, '8:00'); await pass(450); await until(() => page().includes('5:00')); await click(first()); await pass(450); if (!await until(() => page().includes('التحديث فشل'))) return false; await click(first()); await pass(450); if (!await until(() => page().includes('8:00') && !page().includes('5:00') && !page().includes('التحديث فشل'))) return false; const again = await render('App'); await pass(450); return await until(() => again.seen.includes('8:00') && !again.seen.includes('5:00')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وقت التحديث: القديم ظاهر، والزرار بيقول «بيحدّث…»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const set = (...l) => { const { answers } = exports('api'); answers.length = 0; answers.push(...l) }, first = () => btn('حدّث'), broken = () => page().includes('منزلتش'); await remount(); set('5:00', '8:00'); await pass(450); await until(() => page().includes('5:00')); await click(first()); await pass(200); return page().includes('5:00') && page().includes('بيحدّث') && !waiting() } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`قفل وفتح بعد الفشل: آخر مواعيد سليمة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const set = (...l) => { const { answers } = exports('api'); answers.length = 0; answers.push(...l) }, first = () => btn('حدّث'), broken = () => page().includes('منزلتش'); await remount(); set('5:00', null, null, null); await pass(450); await until(() => page().includes('5:00')); await click(first()); await pass(450); if (!await until(() => page().includes('التحديث فشل') || broken())) return false; const again = await render('App'); await pass(450); return await until(() => again.seen.includes('5:00') && !again.seen.includes('منزلتش')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`أول تحميل فشل، و«حدّث» نجح: المواعيد مكان الخطأ`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), asked = t => logs().filter(l => l.startsWith('طلب') && l.includes(t)).length, waiting = () => page().includes('بيجيب'), watch = () => { let seen = waiting(); const m = new MutationObserver(() => { seen ||= waiting() }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); return () => { seen ||= waiting(); m.disconnect(); return seen } }; const set = (...l) => { const { answers } = exports('api'); answers.length = 0; answers.push(...l) }, first = () => btn('حدّث'), broken = () => page().includes('منزلتش'); await remount(); set(null, '8:00'); await pass(450); if (!await until(broken)) return false; await click(first()); await pass(450); return await until(() => page().includes('8:00') && !broken()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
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
    if (isPending) return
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={handleRefresh}>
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
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
    if (isPending) return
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={handleRefresh}>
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
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
    if (isPending) return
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={handleRefresh}>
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
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
                  { why: "الجديدة متحطتش في الـ cache: القفل والفتح بيرجّع القديمة", code: R`import { Suspense, use, useState, useTransition } from 'react'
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
    if (isPending) return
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={handleRefresh}>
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
  next.catch(() => {})
  return next
}
//// api.js
// رد لكل طلب، بالترتيب. null يعني فشل
export const answers = ['5:00، 5:30، 7:00', null, '5:30، 7:00']

export function askSlots(branch) {
  console.log('طلب مواعيد ' + branch)
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
                  { why: "من غير resetKey: «حدّث» نجح، ورسالة أول تحميل فضلت", code: R`import { Suspense, use, useState, useTransition } from 'react'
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
    if (isPending) return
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
      <ErrorBoundary onRetry={handleRefresh}>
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
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
    if (isPending) return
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={handleRefresh}>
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
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
    if (isPending) return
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={handleRefresh}>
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
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
    if (isPending) return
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={handleRefresh}>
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
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
    if (isPending) return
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
      <ErrorBoundary resetKey={slotsPromise} onRetry={handleRefresh}>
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
  return new Promise((done, fail) => setTimeout(() => {
    const answer = answers.length ? answers.shift() : '5:30، 7:00'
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

  componentDidUpdate(before, stateBefore) {
    if (stateBefore.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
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
- أول تحميل مختلف: مفيش قديم تعرضه، فالـ boundary هو الصح. ولما «حدّث» ينجح بعده، [[resetKey]] اتغيّرت، فالـ boundary بيفتح من جديد.
- [[if (isPending) return]]: في قسم ٣ محدش كان بيكتب فوق حد. هنا كل نجاح بيكتب في الـ cache وفي الـ state، فمشكلة «race condition» رجعت: دوستين، والرد القديم يوصل الأخير ويكسب. الدوسة التانية بتتساب لحد ما الأولى تخلص.
- [[() => {}]] التانية في [[.then]]: الفشل متاخد في [[handleRefresh]]. من غيرها السطر ده promise لوحده فشلت ومحدش مسكها، والـ Console بتكتب [[Uncaught (in promise)]].` }
          ],
          sol: R`لأ. «حدّث» بترجّع نفس الـ promise المحفوظة، فالـ state متغيرتش، ومفيش طلب في الـ Console. الزرار بيقول «بيحدّث…» لحظة ويرجع، والنسخة هي هي. شكله شغال ومبيعملش حاجة: عشان كده المسح والطلب في دالة واحدة.`,
          ref: [
            { t: "react.dev: use", url: "https://react.dev/reference/react/use" },
            { t: "react.dev: error-boundaries (ESLint)", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/error-boundaries" },
            { t: "react.dev: browser", url: "https://react.dev/reference/react-dom/browser" }
          ]
        },
        {
          cmd: "Suspense boundaries",
          title: "فين تحط الـ boundary: حاجة تظهر الأول، والقديم يفضل ظاهر",
          learn: R`تقرر إيه يظهر الأول وإيه يستنى إيه، وتنقل بين صفحات من غير ما القديم يختفي، وتعرف إمتى تختار إنه يختفي. ومن غير ما الشاشة تنط ولا المؤشر يضيع.`,
          out: R`نفس الصفحة بـ ٣ ترتيبات، ونفس التنقل بـ ٣ طرق، وكل واحدة بخط زمني مكتوب بالمللي ثانية من تشغيل حقيقي.`,
          pre: [{ to: "react/use(Promise)", why: R`البيانات هنا كلها بـ [[use]] و cache` }, { to: "react/useTransition و useDeferredValue", why: R`القديم يفضل، و [[isPending]]` }, { to: "react/reconciliation", why: R`[[key]] جديد يعني جزء جديد` }],
          desc: R`كل [[<Suspense>]] بيقول: اللي جوايا يظهر سوا. فمكانها قرار عن المستخدم، مش عن الكود. هتجرّب تلات ترتيبات بوقت ثابت، وبعدها هتمنع أكتر حاجة بتضايق: محتوى كان ظاهر واتبدّل بـ «بيحمّل».`,
          example: R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Info({ id }) {
  const branch = use(getBranch(id))
  return <h3>{branch.name}</h3>
}

function Reviews({ id }) {
  const reviews = use(getReviews(id))
  return <p>{reviews}</p>
}

export default function App() {
  const [id, setId] = useState(1)
  const [isPending, startTransition] = useTransition()

  function open(next) {
    getBranch(next)
    getReviews(next)
    startTransition(() => setId(next))
  }

  return (
    <main>
      {[1, 2, 3].map(n => <button key={n} type="button" onClick={() => open(n)}>فرع {n}</button>)}
      <p role="status">{isPending && 'بيفتح الفرع…'}</p>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Info id={id} />
          <Suspense key={id} fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={id} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}`,
          try: R`في صندوق قسم ١ خلّي [[reviews]] بـ 100 بدل 1800، واختار «تلاتة». توقّع: أول حاجة هتظهر إيه، وهيحصل إيه للي تحتها؟`,
          flag: "script",
          deep: {
            why: R`[[if (isLoading)]] في كل component كان بيقرر لوحده، فالشاشة بتطلع حتت مالهاش ترتيب. هنا القرار في مكان واحد تشوفه: اللي حوالين إيه.`,
            how: R`الـ component اللي مستني بيطلع لأقرب [[<Suspense>]]. لو الجزء ده جديد، الـ [[fallback]] يظهر. ولو كان ظاهر، React بتسأل: التغيير ده جه منين؟ من [[set]] عادي: خبّيه واعرض البديل. من transition أو [[useDeferredValue]]: سيبه، وجهّز الجديد ورا، وبدّلهم لما يخلص. وعشان كده [[key]] جديد بيرجّع البديل: ده جزء جديد، ومفيش قديم يتساب.`,
            when: R`حدود الأجزاء اللي مصمم الصفحة رسم لها شكل انتظار: هيكل الصفحة، وقايمة، وتقييمات. مش حوالين كل component بيطلب بيانات.`,
            mistakes: R`كل حتة ليها [[<Suspense>]]، فالصفحة بتبني نفسها قدام المستخدم (قسم ١). بديل سطر مكان قايمة طويلة (قسم ٢). [[set]] عادي في التنقل (قسم ٣). خانة البحث جوه الـ boundary (قسم ٥).`
          },
          teach: R`## المشكلة: كله مستني أبطأ واحد

صفحة فرع فيها ٣ طلبات: البيانات 0.4 ثانية، والمواعيد 1، والتقييمات 1.8. دوس كل زرار، واقرا الـ Console:

~~~react 250 App.jsx
import { Suspense, use, useState } from 'react'
import { ask } from './api'
import { Show, watch } from './clock'

const TIMES = { info: 400, slots: 1000, reviews: 1800 }

function Part({ id, name, label }) {
  use(ask(id + name, TIMES[name]))
  return <Show>{label}</Show>
}

function Branch({ shape, id }) {
  const info = <Part id={id} name="info" label="بيانات" />
  const slots = <Part id={id} name="slots" label="مواعيد" />
  const reviews = <Part id={id} name="reviews" label="تقييمات" />

  if (shape === 'واحدة') {
    return <Suspense fallback={<Show>…الصفحة</Show>}>{info}{slots}{reviews}</Suspense>
  }

  if (shape === 'تلاتة') {
    return (
      <>
        <Suspense fallback={<Show>…البيانات</Show>}>{info}</Suspense>
        <Suspense fallback={<Show>…المواعيد</Show>}>{slots}</Suspense>
        <Suspense fallback={<Show>…التقييمات</Show>}>{reviews}</Suspense>
      </>
    )
  }

  return (
    <Suspense fallback={<Show>…الصفحة</Show>}>
      {info}
      <Suspense fallback={<Show>…الباقي</Show>}>{slots}{reviews}</Suspense>
    </Suspense>
  )
}

export default function App() {
  const [view, setView] = useState({ id: 0, shape: '' })

  function open(shape) {
    watch(shape)
    setView({ id: view.id + 1, shape })
  }

  return (
    <main>
      {['واحدة', 'تلاتة', 'متداخلة'].map(shape => <button key={shape} onClick={() => open(shape)}>{shape}</button>)}
      {view.shape && <Branch key={view.id} id={view.id} shape={view.shape} />}
    </main>
  )
}
//// api.js helper
const cache = new Map()

export function ask(key, ms) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(done, ms)))
  return cache.get(key)
}
//// clock.jsx helper
let start = 0
let last = ''

export function Show({ children }) {
  return <p data-show>{children}</p>
}

export function watch(name) {
  start = performance.now()
  last = ''
  console.log('— ' + name)
}

function look() {
  const now = [...document.querySelectorAll('[data-show]')].filter(p => p.checkVisibility()).map(p => p.textContent).join(' + ')
  if (now && now !== last) console.log(((performance.now() - start) / 1000).toFixed(1) + 's  ' + now)
  last = now
  requestAnimationFrame(look)
}
look()
~~~

~~~text
— واحدة
0.0s  …الصفحة
1.8s  بيانات + مواعيد + تقييمات

— تلاتة
0.0s  …البيانات + …المواعيد + …التقييمات
0.4s  بيانات + …المواعيد + …التقييمات
1.0s  بيانات + مواعيد + …التقييمات
1.8s  بيانات + مواعيد + تقييمات

— متداخلة
0.0s  …الصفحة
0.4s  بيانات + …الباقي
1.8s  بيانات + مواعيد + تقييمات
~~~

الطلبات خرجت كلها مع بعض في الـ ٣. اللي اتغير هو **إمتى تظهر**.

---

## ١. فين الـ boundary؟ اسأل عن المستخدم

- **واحدة:** لما الأجزاء من غير بعضها تضلل. السعر والخصم يظهروا سوا.
- **تلاتة:** كل جزء مفيد لوحده، ومكانه محجوز. بس لو السريع تحت، هيظهر الأول، والمستخدم هيبدأ يقرا من تحت.
- **متداخلة:** ترتيب مقصود.

### متداخلة: الأساس، وبعده الباقي

اللي برّه بيظهر أول ما **حاجته هو** تجهز، من غير ما يستنى اللي جوه. وعمر الباقي ما هيظهر قبل الأساس: لو التقييمات خلصت الأول، بتستنى. ابدأ بالشكل ده: boundary للصفحة، وجواها واحدة للجزء البطيء اللي الصفحة تنفع من غيره.

---

## ٢. البديل بنفس المقاس

دوس، وراقب زرار «احجز»:

~~~react 330 App.jsx
import { Suspense, use, useState } from 'react'
import { ask } from './api'

function Reviews({ id }) {
  use(ask(id))
  return <ul style={{ height: 120, margin: 0 }}><li>سلمى: الدور مشي بسرعة</li><li>كريم: المكان هادي</li></ul>
}

export default function App() {
  const [id, setId] = useState(0)

  return (
    <main>
      <button onClick={() => setId(id + 1)}>افتح</button>
      {id > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <section>
            <h4>سطر</h4>
            <Suspense key={id} fallback={<div>بيحمّل…</div>}><Reviews id={id} /></Suspense>
            <button>احجز</button>
          </section>
          <section>
            <h4>نفس المقاس</h4>
            <Suspense key={id} fallback={<div style={{ height: 120, background: '#8883' }}>بيحمّل…</div>}><Reviews id={id} /></Suspense>
            <button>احجز</button>
          </section>
        </div>
      )}
    </main>
  )
}
//// api.js helper
const cache = new Map()

export function ask(key) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(done, 1200)))
  return cache.get(key)
}
~~~

تحت «سطر»، الزرار نط 102 بكسل وانت رايح تدوسه. والتاني متحركش. مش عارف الطول؟ [[min-height]] بأقل حاجة متوقعة.

---

## ٣. التنقل: القديم يفضل ولا يختفي؟

البيانات 0.5 ثانية، والتقييمات 1.2. كل زرار بيفتح الفرع اللي بعده بطريقة:

~~~react 260 App.jsx
import { startTransition, Suspense, use, useState } from 'react'
import { ask } from './api'
import { Show, watch } from './clock'

function Info({ id }) {
  use(ask('info' + id, 500))
  return <Show>فرع {id}</Show>
}

function Reviews({ id }) {
  use(ask('reviews' + id, 1200))
  return <Show>تقييمات {id}</Show>
}

export default function App() {
  const [page, setPage] = useState({ id: 1, key: 1 })
  const next = page.id + 1

  function plain() {
    watch('set عادي')
    setPage({ ...page, id: next })
  }

  function withTransition() {
    watch('transition')
    startTransition(() => setPage({ ...page, id: next }))
  }

  function withKey() {
    watch('transition و key')
    startTransition(() => setPage({ id: next, key: next }))
  }

  return (
    <main>
      <button onClick={plain}>set عادي</button>{' '}
      <button onClick={withTransition}>transition</button>{' '}
      <button onClick={withKey}>transition و key</button>
      <Suspense fallback={<Show>…الفرع</Show>}>
        <Info id={page.id} />
        <Suspense key={page.key} fallback={<Show>…التقييمات</Show>}>
          <Reviews id={page.id} />
        </Suspense>
      </Suspense>
    </main>
  )
}
//// api.js helper
const cache = new Map()

export function ask(key, ms) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(done, ms)))
  return cache.get(key)
}
//// clock.jsx helper
let start = 0
let last = ''

export function Show({ children }) {
  return <p data-show>{children}</p>
}

export function watch(name) {
  start = performance.now()
  last = ''
  console.log('— ' + name)
}

function look() {
  const now = [...document.querySelectorAll('[data-show]')].filter(p => p.checkVisibility()).map(p => p.textContent).join(' + ')
  if (now && now !== last) console.log(((performance.now() - start) / 1000).toFixed(1) + 's  ' + now)
  last = now
  requestAnimationFrame(look)
}
look()
~~~

~~~text بعد أول تحميل
— set عادي
0.0s  …الفرع
0.5s  فرع 2 + …التقييمات
1.2s  فرع 2 + تقييمات 2

— transition
0.0s  فرع 2 + تقييمات 2
1.2s  فرع 3 + تقييمات 3

— transition و key
0.0s  فرع 3 + تقييمات 3
0.5s  فرع 4 + …التقييمات
1.2s  فرع 4 + تقييمات 4
~~~

### [[set]] عادي: المحتوى اتمسح

كان قدامك فرع كامل، واتبدّل بسطر. ده اللي لازم تمنعه.

### [[startTransition]]: القديم يفضل

React مبتخبّيش حاجة **ظاهرة** في transition. بس استنت الاتنين: الـ boundary بتاعة التقييمات كانت ظاهرة هي كمان.

### قول إن فيه حاجة بتحصل: [[isPending]]

القديم فاضل من غير علامة؟ المستخدم هيدوس تاني. [[const [isPending, startTransition] = useTransition()]]، و [[isPending]] تبهّت القديم وتكتب «بيفتح الفرع…». في مثال الدرس.

وممكن يدوس تاني قبل ما الأولى تخلص. ساعتها الـ [[page]] اللي الدالة شايفها لسه القديمة: دوس «transition» هنا مرتين بسرعة، وهيفتح فرع واحد. الجديد محسوب من القديم؟ اكتب [[setPage(old => …)]]. هتجرّبها في تمرين «زرارين، وانتظارين مختلفين».

### [[key]]: ده فرع تاني، ابدأ من جديد

تقييمات فرع ١ تحت اسم فرع ٢ تضلل. [[key={id}]] على الـ boundary بتقول «جزء جديد»، فالبديل بيظهر حتى في transition. والبيانات ظهرت عند 0.5، من غير ما تستنى التقييمات.

| السؤال | الكود |
|---|---|
| نفس الحاجة بتتحدّث (ترتيب، فلتر، «حدّث») | transition |
| حاجة تانية خالص (مريض تاني، فرع تاني) | transition و [[key]] على الأجزاء البطيئة |

---

## ٤. بحث: [[useDeferredValue]]

هنا مفيش [[set]] تلفّه: الكتابة لازم تظهر فورًا. فالخانة بتاخد الجديد، والنتايج بتاخد نسخة متأخرة. اكتب «س» وبعدها «سل»:

~~~react 230 App.jsx
import { Suspense, use, useDeferredValue, useState } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <Suspense fallback={<p>بيدوّر…</p>}>
        <div aria-busy={isStale} style={{ opacity: isStale ? 0.5 : 1 }}>
          <Results query={deferredQuery} />
        </div>
      </Suspense>
    </main>
  )
}
//// api.js helper
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    console.log('طلب «' + query + '»')
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 700)))
  }
  return cache.get(query)
}
~~~

«بيدوّر…» ظهرت أول مرة بس. بعدها النتايج القديمة بتبهت لحد ما الجديدة توصل. وكل حرف لسه بيبعت طلب: اللي اتأجل هو العرض.

---

## ٥. اللي مش شايف الشاشة، واللي ماشي بالكيبورد

- **المؤشر:** لو الزرار اللي واقف عليه جوه جزء رجع يستنى، بيستخبى، والمؤشر بيضيع: Enter مبيعملش حاجة، ولما الزرار يرجع المؤشر مبيرجعش ليه. و Tab في Chrome بيكمّل من نفس المكان. عشان كده خانة البحث والتابات **برّه** الـ [[<Suspense>]]، والتحديث transition. وزرار «حاول تاني» نفس الحكاية، بيختفي مع الدوسة: انقل المؤشر للعنوان بـ [[titleRef.current.focus()]].
- **[[role="status"]]:** سطر موجود من الأول برّه الـ boundary، وكلامه بيتغير: «بيفتح الفرع…». قارئ الشاشة بيقراه من غير ما المؤشر يتحرك.
- **[[aria-busy]]:** على الجزء اللي بيتغير: لسه مش جاهز.

---

## الخلاصة

- كل [[<Suspense>]] = حاجات تظهر سوا. واحدة للصفحة، وجواها واحدة للبطيء.
- بديل بنفس المقاس.
- نفس الحاجة بتتحدّث: transition. حاجة تانية: [[key]].
- بحث: [[useDeferredValue]].
- اللي في إيد المستخدم يفضل برّه الـ boundary.

---

## للرجوع: التوقيت والـ router

### ليه حاجات بتظهر سوا ومواعيدها مختلفة: ٣٠٠ مللي ثانية

React بتسيب ٣٠٠ مللي ثانية على الأقل بين كل ظهور والتاني (والـ [[fallback]] الأول محسوب). اللي يجهز جواهم يستنى ويظهر سوا. تلات boundaries جنب بعض:

| الطلبات | ظهروا |
|---|---|
| 100 و 200 و 350 | الأول والتاني عند 310، والتالت عند 610 |
| 400 و 500 و 600 | الأول عند 410، والباقي عند 710 |
| 400 و 1000 و 1800 | كل واحد في وقته |

### [[key]] على الـ boundary اللي برّه

لو الـ [[key]] على كل الصفحة، البديل الكبير بيظهر من أول لحظة. وفي transition لقينا حاجة تانية: طلب التقييمات مخرجش غير بعد ما البيانات وصلت، فظهرت عند 1.7 بدل 1.2. الحل في الحالتين: ابدأ الطلبين في الـ handler قبل [[startTransition]]، زي [[open]] في مثال الدرس.

### راوتر بيشتغل مع Suspense

التنقل في أي router لازم يبقى transition:

~~~jsx
function Router() {
  const [url, setUrl] = useState('/')
  const [isPending, startTransition] = useTransition()

  function navigate(next) {
    startTransition(() => setUrl(next))
  }

  const page = url === '/' ? <Home navigate={navigate} /> : <Branch key={url} url={url} />
  return <Layout isPending={isPending}>{page}</Layout>
}
~~~

ليه؟ الصفحة القديمة تفضل لحد ما الجديدة تبقى مفيدة. والمستخدم يقدر يدوس لينك تاني قبل ما الأول يخلص. وأي action شغالة بتخلص قبل ما الصفحة تتبدّل. و React Router بيعمل كده لوحده.`,
          lines: [
            R`[[useTransition]] للتنقل، و [[Suspense]] لأول تحميل`,
            R`دالتين فوق cache، زي الدرس اللي فات`,
            R`الأساس اللي الصفحة قايمة عليه: اسم الفرع`,
            R`بيستنى طلب البيانات بس`,
            R`عنوان الصفحة أول ما يوصل`,
            R`آخر الجزء الأساسي بتاع الصفحة`,
            R`البطيء: الصفحة تنفع من غيره`,
            R`بيستنى طلب التقييمات هو كمان`,
            R`التقييمات نفسها في سطر`,
            R`آخر الجزء البطيء بتاع الصفحة`,
            R`الصفحة كلها: زرار، وحالة، وفرع`,
            R`رقم الفرع اللي على الشاشة`,
            R`[[isPending]] طول ما الجديد بيجهز`,
            R`بتتنادى مع كل دوسة`,
            R`الطلب يخرج دلوقتي، مش وقت الرسم`,
            R`والتقييمات معاه، مش بعده`,
            R`القديم يفضل لحد ما الأساس يجهز`,
            R`آخر دالة التنقل [[open]]`,
            R`الشكل اللي على الشاشة`,
            R`العنصر اللي حوالين الكل`,
            R`برّه الـ boundary، فالمؤشر عمره ما يضيع`,
            R`السطر موجود دايمًا، وكلامه بيتغير`,
            R`بديل الصفحة، لأول تحميل بس`,
            R`باهت و«مشغول» وقت الانتظار`,
            R`الاسم، ومن غيره مفيش صفحة`,
            R`فرع جديد؟ التقييمات تبدأ من البديل`,
            R`التقييمات بتاعة الفرع اللي على الشاشة`,
            R`آخر الجزء البطيء وبديله`,
            R`آخر الجزء اللي بيبهت`,
            R`آخر boundary بتاعة الصفحة`,
            R`آخر العنصر اللي حوالين الكل`,
            R`آخر الـ JSX`,
            R`آخر الـ component [[App]]`
          ],
          practice: [
            { lvl: "سريع", t: R`**اكتب الخط الزمني:** صندوق قسم ١، بأوقات تانية: البيانات 1 ثانية، والمواعيد 0.4، والتقييمات 0.7. إيه اللي هيظهر، وإمتى، في كل ترتيب من الـ ٣؟ اكتب توقّعك، وبعدها غيّر [[TIMES]] وشغّل. (من قسم ١ و«للرجوع»)`,
              done: R`٣ خطوط زمنية، وسبب لكل سطر.`,
              sol: R`شغّلناها:

~~~text
— واحدة
0.0s  …الصفحة
1.0s  بيانات + مواعيد + تقييمات

— تلاتة
0.0s  …البيانات + …المواعيد + …التقييمات
0.4s  …البيانات + مواعيد + …التقييمات
0.7s  …البيانات + مواعيد + تقييمات
1.0s  بيانات + مواعيد + تقييمات

— متداخلة
0.0s  …الصفحة
1.0s  بيانات + مواعيد + تقييمات
~~~

- **تلاتة:** الصفحة اتبنت من تحت لفوق. البيانات، أهم حاجة، ظهرت الأخيرة وزقّت اللي تحتها.
- **متداخلة:** المواعيد والتقييمات خلصوا واستنوا البيانات. ومفيش «…الباقي» خالص: لما البيانات وصلت، كانوا جاهزين.
- **واحدة** زي المتداخلة هنا بالظبط. الفرق بيبان لما البطيء يبقى جوه.` },
            { lvl: "تطبيق", t: R`**الصفحة بمراحل:** كله دلوقتي مستني الخريطة. رتّبها: الاسم والسعر الأول. وبعدهم الخريطة والتقييمات، كل واحدة أول ما تجهز، وبديل باسمها. ومفيش حاجة تظهر قبل الاسم والسعر، حتى لو وصلت بدري. (من قسم ١)`,
              done: R`0.5 ثانية: الاسم والسعر، وبديلين. ثانية: التقييمات. 1.5: الخريطة.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { Suspense, use, useState } from 'react'
import { getBranch, getMap, getReviews } from './data'

function Head() {
  const branch = use(getBranch())
  return <h3>{branch.name}، الكشف {branch.price} جنيه</h3>
}

function BranchMap() {
  return <p>الخريطة: {use(getMap())}</p>
}

function Reviews() {
  return <p>التقييمات: {use(getReviews())}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>افتح الفرع</button>
      {isOpen && (
        <Suspense fallback={<p>بيجيب الفرع…</p>}>
          <Head />
          <BranchMap />
          <Reviews />
        </Suspense>
      )}
    </main>
  )
}
//// data.js
// الوقت بتاع كل طلب، بالمللي ثانية
export const ms = { branch: 500, map: 1500, reviews: 1000 }
const cache = new Map()

function ask(key, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms[key])))
  return cache.get(key)
}

export const getBranch = () => ask('branch', { name: 'فرع طنطا', price: 250 })
export const getMap = () => ask('map', 'شارع البحر، الدور التاني')
export const getReviews = () => ask('reviews', '4.6 من 5')`,
                checks: [
                  { say: R`الاسم والسعر أول ما يوصلوا، ومعاهم بديل للخريطة وبديل للتقييمات`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const time = t => Object.assign(exports('data').ms, t), open = async t => { if (t) time(t); await click(btn('افتح')) }; await open(); await pass(300); if (has('فرع طنطا') || !page().includes('بيجيب')) return false; await pass(250); return await until(() => has('فرع طنطا', '250', 'بيجيب الخريطة', 'بيجيب التقييمات')) && !has('بيجيب الفرع') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`التقييمات تظهر لوحدها من غير ما تستنى الخريطة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const time = t => Object.assign(exports('data').ms, t), open = async t => { if (t) time(t); await click(btn('افتح')) }; await open(); await pass(550); await pass(500); return await until(() => has('4.6', 'بيجيب الخريطة')) && !has('شارع') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`والعكس: خريطة سريعة متستناش التقييمات`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const time = t => Object.assign(exports('data').ms, t), open = async t => { if (t) time(t); await click(btn('افتح')) }; await open({ map: 700, reviews: 1500 }); await pass(550); await pass(200); return await until(() => has('شارع', 'بيجيب التقييمات')) && !has('4.6') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`لو التقييمات وصلت قبل الاسم، تستنى`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const time = t => Object.assign(exports('data').ms, t), open = async t => { if (t) time(t); await click(btn('افتح')) }; await open({ branch: 1000, reviews: 200, map: 300 }); await pass(500); await until(() => has('بيجيب الفرع')); if (has('4.6') || has('شارع')) return false; await pass(600); return await until(() => has('فرع طنطا', '4.6', 'شارع')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "تلاتة جنب بعض: التقييمات ممكن تظهر قبل الاسم", code: R`import { Suspense, use, useState } from 'react'
import { getBranch, getMap, getReviews } from './data'

function Head() {
  const branch = use(getBranch())
  return <h3>{branch.name}، الكشف {branch.price} جنيه</h3>
}

function BranchMap() {
  return <p>الخريطة: {use(getMap())}</p>
}

function Reviews() {
  return <p>التقييمات: {use(getReviews())}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>افتح الفرع</button>
      {isOpen && (
        <Suspense fallback={<p>بيجيب الفرع…</p>}>
          <Head />
        </Suspense>
      )}
      {isOpen && (
        <Suspense fallback={null}>
          <Suspense fallback={<p>بيجيب الخريطة…</p>}>
            <BranchMap />
          </Suspense>
          <Suspense fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews />
          </Suspense>
        </Suspense>
      )}
    </main>
  )
}
//// data.js
// الوقت بتاع كل طلب، بالمللي ثانية
export const ms = { branch: 500, map: 1500, reviews: 1000 }
const cache = new Map()

function ask(key, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms[key])))
  return cache.get(key)
}

export const getBranch = () => ask('branch', { name: 'فرع طنطا', price: 250 })
export const getMap = () => ask('map', 'شارع البحر، الدور التاني')
export const getReviews = () => ask('reviews', '4.6 من 5')` },
                  { why: "واحدة للاتنين البطيئين: التقييمات مستنية الخريطة", code: R`import { Suspense, use, useState } from 'react'
import { getBranch, getMap, getReviews } from './data'

function Head() {
  const branch = use(getBranch())
  return <h3>{branch.name}، الكشف {branch.price} جنيه</h3>
}

function BranchMap() {
  return <p>الخريطة: {use(getMap())}</p>
}

function Reviews() {
  return <p>التقييمات: {use(getReviews())}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>افتح الفرع</button>
      {isOpen && (
        <Suspense fallback={<p>بيجيب الفرع…</p>}>
          <Head />
          <Suspense fallback={<p>بيجيب الخريطة…</p>}>
            <BranchMap />
            <Reviews />
            <p hidden>بيجيب التقييمات…</p>
          </Suspense>
        </Suspense>
      )}
    </main>
  )
}
//// data.js
// الوقت بتاع كل طلب، بالمللي ثانية
export const ms = { branch: 500, map: 1500, reviews: 1000 }
const cache = new Map()

function ask(key, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms[key])))
  return cache.get(key)
}

export const getBranch = () => ask('branch', { name: 'فرع طنطا', price: 250 })
export const getMap = () => ask('map', 'شارع البحر، الدور التاني')
export const getReviews = () => ask('reviews', '4.6 من 5')` },
                  { why: "الخريطة جوه boundary التقييمات: السريعة بتستنى البطيئة", code: R`import { Suspense, use, useState } from 'react'
import { getBranch, getMap, getReviews } from './data'

function Head() {
  const branch = use(getBranch())
  return <h3>{branch.name}، الكشف {branch.price} جنيه</h3>
}

function BranchMap() {
  return <p>الخريطة: {use(getMap())}</p>
}

function Reviews() {
  return <p>التقييمات: {use(getReviews())}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>افتح الفرع</button>
      {isOpen && (
        <Suspense fallback={<p>بيجيب الفرع…</p>}>
          <Head />
          <Suspense fallback={<><p>بيجيب الخريطة…</p><p>بيجيب التقييمات…</p></>}>
            <Reviews />
            <Suspense fallback={<p>بيجيب الخريطة…</p>}>
              <BranchMap />
            </Suspense>
          </Suspense>
        </Suspense>
      )}
    </main>
  )
}
//// data.js
// الوقت بتاع كل طلب، بالمللي ثانية
export const ms = { branch: 500, map: 1500, reviews: 1000 }
const cache = new Map()

function ask(key, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms[key])))
  return cache.get(key)
}

export const getBranch = () => ask('branch', { name: 'فرع طنطا', price: 250 })
export const getMap = () => ask('map', 'شارع البحر، الدور التاني')
export const getReviews = () => ask('reviews', '4.6 من 5')` },
                  { why: "الاسم لوحده برّه، والصفحة من غير بديل ليه", code: R`import { Suspense, use, useState } from 'react'
import { getBranch, getMap, getReviews } from './data'

function Head() {
  const branch = use(getBranch())
  return <h3>{branch.name}، الكشف {branch.price} جنيه</h3>
}

function BranchMap() {
  return <p>الخريطة: {use(getMap())}</p>
}

function Reviews() {
  return <p>التقييمات: {use(getReviews())}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>افتح الفرع</button>
      {isOpen && (
        <Suspense fallback={null}>
          <Head />
          <Suspense fallback={<p>بيجيب الخريطة…</p>}>
            <BranchMap />
          </Suspense>
          <Suspense fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews />
          </Suspense>
        </Suspense>
      )}
    </main>
  )
}
//// data.js
// الوقت بتاع كل طلب، بالمللي ثانية
export const ms = { branch: 500, map: 1500, reviews: 1000 }
const cache = new Map()

function ask(key, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms[key])))
  return cache.get(key)
}

export const getBranch = () => ask('branch', { name: 'فرع طنطا', price: 250 })
export const getMap = () => ask('map', 'شارع البحر، الدور التاني')
export const getReviews = () => ask('reviews', '4.6 من 5')` }
                ],
                also: [R`import { Suspense, use, useState } from 'react'
import { getBranch, getMap, getReviews } from './data'

function Head() {
  const branch = use(getBranch())
  return <h3>{branch.name}، الكشف {branch.price} جنيه</h3>
}

function BranchMap() {
  return <p>الخريطة: {use(getMap())}</p>
}

function Reviews() {
  return <p>التقييمات: {use(getReviews())}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>افتح الفرع</button>
      {isOpen && (
        <Suspense fallback={<p>بيجيب الفرع…</p>}>
          <Head />
          <Suspense fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews />
          </Suspense>
          <Suspense fallback={<p>بيجيب الخريطة…</p>}>
            <BranchMap />
          </Suspense>
        </Suspense>
      )}
    </main>
  )
}
//// data.js
// الوقت بتاع كل طلب، بالمللي ثانية
export const ms = { branch: 500, map: 1500, reviews: 1000 }
const cache = new Map()

function ask(key, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms[key])))
  return cache.get(key)
}

export const getBranch = () => ask('branch', { name: 'فرع طنطا', price: 250 })
export const getMap = () => ask('map', 'شارع البحر، الدور التاني')
export const getReviews = () => ask('reviews', '4.6 من 5')`,
                  R`import { Suspense, use, useState } from 'react'
import { getBranch, getMap, getReviews } from './data'

function Stage({ name, children }) {
  return <Suspense fallback={<p>بيجيب {name}…</p>}>{children}</Suspense>
}

function Head() {
  const branch = use(getBranch())
  return <h3>{branch.name}، الكشف {branch.price} جنيه</h3>
}

function BranchMap() {
  return <p>الخريطة: {use(getMap())}</p>
}

function Reviews() {
  return <p>التقييمات: {use(getReviews())}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>افتح الفرع</button>
      {isOpen && (
        <Suspense fallback={<p>بيجيب الفرع…</p>}>
          <Head />
          <Stage name="الخريطة"><BranchMap /></Stage>
          <Stage name="التقييمات"><Reviews /></Stage>
        </Suspense>
      )}
    </main>
  )
}
//// data.js
// الوقت بتاع كل طلب، بالمللي ثانية
export const ms = { branch: 500, map: 1500, reviews: 1000 }
const cache = new Map()

function ask(key, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms[key])))
  return cache.get(key)
}

export const getBranch = () => ask('branch', { name: 'فرع طنطا', price: 250 })
export const getMap = () => ask('map', 'شارع البحر، الدور التاني')
export const getReviews = () => ask('reviews', '4.6 من 5')`,
                  R`import { Suspense, use, useState } from 'react'
import { getBranch, getMap, getReviews } from './data'

function Head() {
  const branch = use(getBranch())
  return <h3>{branch.name}، الكشف {branch.price} جنيه</h3>
}

function BranchMap() {
  return <p>الخريطة: {use(getMap())}</p>
}

function Reviews() {
  return <p>التقييمات: {use(getReviews())}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>افتح الفرع</button>
      {isOpen && getMap() && getReviews() && (
        <Suspense fallback={<p>بيجيب الفرع…</p>}>
          <Head />
          <Suspense fallback={<p>بيجيب الخريطة…</p>}>
            <BranchMap />
          </Suspense>
          <Suspense fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews />
          </Suspense>
        </Suspense>
      )}
    </main>
  )
}
//// data.js
// الوقت بتاع كل طلب، بالمللي ثانية
export const ms = { branch: 500, map: 1500, reviews: 1000 }
const cache = new Map()

function ask(key, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms[key])))
  return cache.get(key)
}

export const getBranch = () => ask('branch', { name: 'فرع طنطا', price: 250 })
export const getMap = () => ask('map', 'شارع البحر، الدور التاني')
export const getReviews = () => ask('reviews', '4.6 من 5')`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { Suspense, use, useState } from 'react'
import { getBranch, getMap, getReviews } from './data'

function Head() {
  const branch = use(getBranch())
  return <h3>{branch.name}، الكشف {branch.price} جنيه</h3>
}

function BranchMap() {
  return <p>الخريطة: {use(getMap())}</p>
}

function Reviews() {
  return <p>التقييمات: {use(getReviews())}</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>افتح الفرع</button>
      {isOpen && (
        <Suspense fallback={<p>بيجيب الفرع…</p>}>
          <Head />
          <Suspense fallback={<p>بيجيب الخريطة…</p>}>
            <BranchMap />
          </Suspense>
          <Suspense fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews />
          </Suspense>
        </Suspense>
      )}
    </main>
  )
}
//// data.js
// الوقت بتاع كل طلب، بالمللي ثانية
export const ms = { branch: 500, map: 1500, reviews: 1000 }
const cache = new Map()

function ask(key, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms[key])))
  return cache.get(key)
}

export const getBranch = () => ask('branch', { name: 'فرع طنطا', price: 250 })
export const getMap = () => ask('map', 'شارع البحر، الدور التاني')
export const getReviews = () => ask('reviews', '4.6 من 5')
~~~

- اللي برّه مستنية [[<Head />]] بس. اللي جوه boundary تانية مبيوقّفهاش.
- الطلبات التلاتة بتخرج مع بعض: React بتبدأ اللي جوه بعد ما البديل يظهر.
- **الغلطة الشائعة:** تلاتة جنب بعض. شكلها شغال على جهازك، لحد يوم ما طلب الاسم يتأخر، والتقييمات تظهر لوحدها من غير صاحب.` },
            { lvl: "تطبيق", t: R`**البحث بيبلع الحروف:** مع أول حرف الخانة نفسها بتختفي، والمؤشر يضيع. صلّحها: الخانة تفضل، والنتايج القديمة تفضل لحد ما الجديدة توصل، وعلى [[#results]] [[aria-busy]] طول الانتظار. و«بيدوّر…» لأول تحميل بس. (من قسم ٤ و ٥)`,
              done: R`اكتب «سل» ورا بعض: الخانة مكانها، والقايمة بتبهت وبعدها تتصفّى.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { Suspense, use, useState } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  if (names.length === 0) return <p>مفيش مريض بالاسم ده</p>
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')

  return (
    <main>
      <Suspense fallback={<p>بيدوّر…</p>}>
        <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
        <div id="results">
          <Results query={query} />
        </div>
      </Suspense>
    </main>
  )
}
//// api.js
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 500)))
  }
  return cache.get(query)
}`,
                checks: [
                  { say: R`أول تحميل: «بيدوّر…» والخانة ظاهرة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const list = () => $$('main li').filter(x => x.checkVisibility()).map(x => x.seen).join(), ready = async () => { await remount(); await pass(550); return until(() => list().split(',').length === 4) }, box = () => $('main input'), busy = () => $('#results')?.getAttribute('aria-busy') === 'true'; await remount(); await pass(100); return has('بيدوّر') && !!box()?.checkVisibility() } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`حرف: الخانة مكانها وفيها الحرف، والنتايج القديمة ظاهرة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const list = () => $$('main li').filter(x => x.checkVisibility()).map(x => x.seen).join(), ready = async () => { await remount(); await pass(550); return until(() => list().split(',').length === 4) }, box = () => $('main input'), busy = () => $('#results')?.getAttribute('aria-busy') === 'true'; if (!await ready()) return false; const same = box(); await type(same, 'سل'); await pass(200); return box() === same && same.checkVisibility() && same.value === 'سل' && list().split(',').length === 4 && !has('بيدوّر') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`النتايج الجديدة وصلت، و aria-busy رجعت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const list = () => $$('main li').filter(x => x.checkVisibility()).map(x => x.seen).join(), ready = async () => { await remount(); await pass(550); return until(() => list().split(',').length === 4) }, box = () => $('main input'), busy = () => $('#results')?.getAttribute('aria-busy') === 'true'; if (!await ready() || busy()) return false; await type(box(), 'سل'); if (!busy()) return false; await pass(550); return await until(() => list() === 'سلمى حسن' && !busy()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`اسم مش موجود: رسالة، مش قايمة فاضية`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const list = () => $$('main li').filter(x => x.checkVisibility()).map(x => x.seen).join(), ready = async () => { await remount(); await pass(550); return until(() => list().split(',').length === 4) }, box = () => $('main input'), busy = () => $('#results')?.getAttribute('aria-busy') === 'true'; if (!await ready()) return false; await type(box(), 'زز'); await pass(550); return await until(() => has('مفيش مريض') && !list()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "الخانة برّه بس: «بيدوّر» بتمسح النتايج مع كل حرف", code: R`import { Suspense, use, useState } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  if (names.length === 0) return <p>مفيش مريض بالاسم ده</p>
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const deferredQuery = query
  const isStale = query !== deferredQuery

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <Suspense fallback={<p>بيدوّر…</p>}>
        <div id="results" aria-busy={isStale} style={{ opacity: isStale ? 0.5 : 1 }}>
          <Results query={deferredQuery} />
        </div>
      </Suspense>
    </main>
  )
}
//// api.js
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 500)))
  }
  return cache.get(query)
}` },
                  { why: "useDeferredValue بس: مفيش علامة إن فيه حاجة بتحصل", code: R`import { Suspense, use, useDeferredValue, useState } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  if (names.length === 0) return <p>مفيش مريض بالاسم ده</p>
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <Suspense fallback={<p>بيدوّر…</p>}>
        <div id="results" style={{ opacity: isStale ? 0.5 : 1 }}>
          <Results query={deferredQuery} />
        </div>
      </Suspense>
    </main>
  )
}
//// api.js
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 500)))
  }
  return cache.get(query)
}` },
                  { why: "transition حوالين setQuery: الخانة نفسها بتتأخر", code: R`import { startTransition, Suspense, use, useDeferredValue, useState } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  if (names.length === 0) return <p>مفيش مريض بالاسم ده</p>
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => startTransition(() => setQuery(e.target.value))} /></label>
      <Suspense fallback={<p>بيدوّر…</p>}>
        <div id="results" aria-busy={isStale} style={{ opacity: isStale ? 0.5 : 1 }}>
          <Results query={deferredQuery} />
        </div>
      </Suspense>
    </main>
  )
}
//// api.js
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 500)))
  }
  return cache.get(query)
}` },
                  { why: "key بالكلمة: البديل بيرجع مع كل حرف", code: R`import { Suspense, use, useDeferredValue, useState } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  if (names.length === 0) return <p>مفيش مريض بالاسم ده</p>
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <Suspense key={deferredQuery} fallback={<p>بيدوّر…</p>}>
        <div id="results" aria-busy={isStale} style={{ opacity: isStale ? 0.5 : 1 }}>
          <Results query={deferredQuery} />
        </div>
      </Suspense>
    </main>
  )
}
//// api.js
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 500)))
  }
  return cache.get(query)
}` },
                  { why: "النتايج واخدة الكلمة الجديدة، والمتأخرة للشكل بس", code: R`import { Suspense, use, useDeferredValue, useState } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  if (names.length === 0) return <p>مفيش مريض بالاسم ده</p>
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <Suspense fallback={<p>بيدوّر…</p>}>
        <div id="results" aria-busy={isStale} style={{ opacity: isStale ? 0.5 : 1 }}>
          <Results query={query} />
        </div>
      </Suspense>
    </main>
  )
}
//// api.js
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 500)))
  }
  return cache.get(query)
}` }
                ],
                also: [R`import { Suspense, use, useState, useTransition } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  if (names.length === 0) return <p>مفيش مريض بالاسم ده</p>
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const [shown, setShown] = useState('')
  const [isStale, startTransition] = useTransition()

  function handleChange(e) {
    const next = e.target.value
    setQuery(next)
    startTransition(() => setShown(next))
  }

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={handleChange} /></label>
      <Suspense fallback={<p>بيدوّر…</p>}>
        <div id="results" aria-busy={isStale} style={{ opacity: isStale ? 0.5 : 1 }}>
          <Results query={shown} />
        </div>
      </Suspense>
    </main>
  )
}
//// api.js
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 500)))
  }
  return cache.get(query)
}`,
                  R`import { Suspense, use, useDeferredValue, useState } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  if (names.length === 0) return <p>مفيش مريض بالاسم ده</p>
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <div id="results" aria-busy={isStale}>
      <Suspense fallback={<p>بيدوّر…</p>}>
        <Results query={deferredQuery} />
      </Suspense>
      </div>
    </main>
  )
}
//// api.js
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 500)))
  }
  return cache.get(query)
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { Suspense, use, useDeferredValue, useState } from 'react'
import { search } from './api'

function Results({ query }) {
  const names = use(search(query))
  if (names.length === 0) return <p>مفيش مريض بالاسم ده</p>
  return <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery

  return (
    <main>
      <label>اسم المريض <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <Suspense fallback={<p>بيدوّر…</p>}>
        <div id="results" aria-busy={isStale} style={{ opacity: isStale ? 0.5 : 1 }}>
          <Results query={deferredQuery} />
        </div>
      </Suspense>
    </main>
  )
}
//// api.js
const names = ['سلمى حسن', 'سامي نادر', 'كريم علي', 'منى سامي']
const cache = new Map()

export function search(query) {
  if (!cache.has(query)) {
    const found = names.filter(name => name.includes(query))
    cache.set(query, new Promise(done => setTimeout(() => done(found), 500)))
  }
  return cache.get(query)
}
~~~

- الخانة برّه الـ [[<Suspense>]]: أي حاجة جوه ممكن تختفي، والمؤشر يروح معاها.
- [[deferredQuery]] بتفضل على القديم لحد ما نتايج الجديد توصل. و [[query !== deferredQuery]] هي «لسه بيدوّر».
- [[useTransition]] بـ state تانية بتعدّي برضه. المهم إن [[setQuery]] نفسها تفضل عادية: Transition على كلام الخانة بيأخّر الحروف.` },
            { lvl: "تطبيق", t: R`**الزرار اللي بيهرب:** «اتصل بالفرع» بينزل لتحت أول ما المواعيد توصل. اعمل بديل بنفس طول المواعيد (٣ صفوف، كل واحد 44px)، ومعاه كلام يقول إن فيه تحميل. (من قسم ٢)`,
              done: R`الزرار في نفس المكان قبل ما المواعيد توصل وبعدها.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './data'

const row = { boxSizing: 'border-box', height: 44, padding: 10 }

function Slots() {
  return <div>{use(getSlots()).map(time => <div key={time} style={row}>{time}</div>)}</div>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>المواعيد</button>
      {isOpen && (
        <section>
          <Suspense fallback={<p>بيجيب المواعيد…</p>}>
            <Slots />
          </Suspense>
          <button type="button">اتصل بالفرع</button>
        </section>
      )}
    </main>
  )
}
//// data.js
let promise

// ٣ مواعيد دايمًا
export function getSlots() {
  promise ??= new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 800))
  return promise
}`,
                checks: [
                  { say: R`الزرار متحركش لما المواعيد وصلت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const top = () => btn('اتصل').getBoundingClientRect().top; await click(btn('المواعيد')); await pass(300); if (has('5:00')) return false; const a = top(); await pass(600); if (!await until(() => has('5:00', '7:00'))) return false; return Math.abs(top() - a) < 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وقت الانتظار فيه كلام ظاهر`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const top = () => btn('اتصل').getBoundingClientRect().top; await click(btn('المواعيد')); await pass(300); return /بيجيب|بيحمّل|لحظة|انتظر|جاري/.test(page()) && !has('5:00') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الـ ٣ مواعيد ظهرت، والبديل راح`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const top = () => btn('اتصل').getBoundingClientRect().top; await click(btn('المواعيد')); await pass(850); return await until(() => has('5:00', '5:30', '7:00')) && !/بيجيب|بيحمّل|لحظة…/.test(page()) && btn('اتصل').getBoundingClientRect().top - $$('main div').find(x => x.checkVisibility() && x.seen === '5:00').getBoundingClientRect().top >= 130 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "صفين بدل تلاتة", code: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './data'

const row = { boxSizing: 'border-box', height: 44, padding: 10 }

function Slots() {
  return <div>{use(getSlots()).map(time => <div key={time} style={row}>{time}</div>)}</div>
}

function SlotsSkeleton() {
  return (
    <div role="status">
      {[1, 2].map(n => <div key={n} style={row}>{n === 1 && 'بيجيب المواعيد…'}</div>)}
    </div>
  )
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>المواعيد</button>
      {isOpen && (
        <section>
          <Suspense fallback={<SlotsSkeleton />}>
            <Slots />
          </Suspense>
          <button type="button">اتصل بالفرع</button>
        </section>
      )}
    </main>
  )
}
//// data.js
let promise

// ٣ مواعيد دايمًا
export function getSlots() {
  promise ??= new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 800))
  return promise
}` },
                  { why: "بديل من غير كلام", code: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './data'

const row = { boxSizing: 'border-box', height: 44, padding: 10 }

function Slots() {
  return <div>{use(getSlots()).map(time => <div key={time} style={row}>{time}</div>)}</div>
}

function SlotsSkeleton() {
  return (
    <div role="status">
      {[1, 2, 3].map(n => <div key={n} style={row}>{null}</div>)}
    </div>
  )
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>المواعيد</button>
      {isOpen && (
        <section>
          <Suspense fallback={<SlotsSkeleton />}>
            <Slots />
          </Suspense>
          <button type="button">اتصل بالفرع</button>
        </section>
      )}
    </main>
  )
}
//// data.js
let promise

// ٣ مواعيد دايمًا
export function getSlots() {
  promise ??= new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 800))
  return promise
}` },
                  { why: "الكلام زيادة فوق الصفوف", code: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './data'

const row = { boxSizing: 'border-box', height: 44, padding: 10 }

function Slots() {
  return <div>{use(getSlots()).map(time => <div key={time} style={row}>{time}</div>)}</div>
}

function SlotsSkeleton() {
  return (
    <div role="status">
      <p>بيجيب المواعيد…</p>
      {[1, 2, 3].map(n => <div key={n} style={row} />)}
    </div>
  )
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>المواعيد</button>
      {isOpen && (
        <section>
          <Suspense fallback={<SlotsSkeleton />}>
            <Slots />
          </Suspense>
          <button type="button">اتصل بالفرع</button>
        </section>
      )}
    </main>
  )
}
//// data.js
let promise

// ٣ مواعيد دايمًا
export function getSlots() {
  promise ??= new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 800))
  return promise
}` },
                  { why: "المواعيد نفسها اتقصّت عشان الزرار ميتحركش", code: R`import { Suspense, use, useState } from 'react'
import { getSlots } from './data'

const row = { boxSizing: 'border-box', height: 44, padding: 10 }

function Slots() {
  return <div style={{ height: 24, overflow: 'hidden' }}>{use(getSlots()).map(time => <div key={time} style={row}>{time}</div>)}</div>
}

function SlotsSkeleton() {
  return (
    <div role="status">
      {[1, 2, 3].map(n => <div key={n} style={row}>{n === 1 && 'بيجيب المواعيد…'}</div>)}
    </div>
  )
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>المواعيد</button>
      {isOpen && (
        <section>
          <Suspense fallback={<div style={{ height: 24 }}>بيجيب المواعيد…</div>}>
            <Slots />
          </Suspense>
          <button type="button">اتصل بالفرع</button>
        </section>
      )}
    </main>
  )
}
//// data.js
let promise

// ٣ مواعيد دايمًا
export function getSlots() {
  promise ??= new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 800))
  return promise
}` }
                ],
                also: [R`import { Suspense, use, useState } from 'react'
import { getSlots } from './data'

const row = { boxSizing: 'border-box', height: 44, padding: 10 }

function Slots() {
  return <div>{use(getSlots()).map(time => <div key={time} style={row}>{time}</div>)}</div>
}

function SlotsSkeleton() {
  return (
    <div role="status">
      <div style={{ height: 44 * 3 }}>بيجيب المواعيد…</div>
    </div>
  )
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>المواعيد</button>
      {isOpen && (
        <section>
          <Suspense fallback={<SlotsSkeleton />}>
            <Slots />
          </Suspense>
          <button type="button">اتصل بالفرع</button>
        </section>
      )}
    </main>
  )
}
//// data.js
let promise

// ٣ مواعيد دايمًا
export function getSlots() {
  promise ??= new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 800))
  return promise
}`,
                  R`import { Suspense, use, useState } from 'react'
import { getSlots } from './data'

const row = { boxSizing: 'border-box', height: 44, padding: 10 }

function Slots() {
  return <div>{use(getSlots()).map(time => <div key={time} style={row}>{time}</div>)}</div>
}

function SlotsSkeleton() {
  return (
    <div role="status">
      {[1, 2, 3].map(n => <div key={n} style={row}>{n === 1 && 'بيجيب المواعيد…'}</div>)}
    </div>
  )
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>المواعيد</button>
      {isOpen && (
        <section>
          <div style={{ minHeight: 132 }}>
          <Suspense fallback={<p>لحظة…</p>}>
            <Slots />
          </Suspense>
          </div>
          <button type="button">اتصل بالفرع</button>
        </section>
      )}
    </main>
  )
}
//// data.js
let promise

// ٣ مواعيد دايمًا
export function getSlots() {
  promise ??= new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 800))
  return promise
}`]
              },
              sol: R`~~~react 240 الحل App.jsx
import { Suspense, use, useState } from 'react'
import { getSlots } from './data'

const row = { boxSizing: 'border-box', height: 44, padding: 10 }

function Slots() {
  return <div>{use(getSlots()).map(time => <div key={time} style={row}>{time}</div>)}</div>
}

function SlotsSkeleton() {
  return (
    <div role="status">
      {[1, 2, 3].map(n => <div key={n} style={row}>{n === 1 && 'بيجيب المواعيد…'}</div>)}
    </div>
  )
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>المواعيد</button>
      {isOpen && (
        <section>
          <Suspense fallback={<SlotsSkeleton />}>
            <Slots />
          </Suspense>
          <button type="button">اتصل بالفرع</button>
        </section>
      )}
    </main>
  )
}
//// data.js
let promise

// ٣ مواعيد دايمًا
export function getSlots() {
  promise ??= new Promise(done => setTimeout(() => done(['5:00', '5:30', '7:00']), 800))
  return promise
}
~~~

- الصف في البديل واخد نفس [[row]] بتاعة المواعيد. لو الطول اتغير بكرة، الاتنين يتغيروا سوا.
- الكلام جوه أول صف، مش فوقهم: سطر زيادة هيزق الزرار لتحت، وبعدها يرجّعه.
- عدد الصفوف مش معروف؟ اختار المعتاد، وحط اللي ممكن يتحرك (زي الزرار ده) **فوق** القايمة.` },
            { lvl: "تحدي", t: R`**زرارين، وانتظارين مختلفين:** أي دوسة دلوقتي بتمسح الصفحة. المطلوب:

- «اقلب الترتيب»: نفس الفرع، فالتقييمات القديمة تفضل لحد ما الجديدة توصل، و [[<section>]] عليها [[aria-busy]].
- «الفرع التاني»: القديم يفضل لحد ما اسم الجديد يوصل. ساعتها الاسم يظهر، ومعاه «بيجيب التقييمات…»: مينفعش تقييمات طنطا تحت اسم المنصورة، ولا الاسم يستنى التقييمات.
- دوستين ورا بعض من غير انتظار: الاتنين يتطبقوا. (من قسم ٣)`,
              done: R`الترتيب: مفيش «بيجيب» خالص. الفرع: 0.4 ثانية والاسم اتغير، وثانية والتقييمات.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { Suspense, use, useState } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })

  function switchBranch() {
    setView({ ...view, id: view.id === 1 ? 2 : 1 })
  }

  function flipOrder() {
    setView({ ...view, order: view.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section>
          <Head id={view.id} />
          <Suspense fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())`,
                checks: [
                  { say: R`الترتيب: التقييمات القديمة تفضل، ومفيش «بيجيب»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const ready = async () => { await remount(); await pass(450); await pass(1050); return until(() => has('فرع طنطا', 'الدور سريع')) }; if (!await ready()) return false; await click(btn('اقلب')); await pass(500); if (!has('فرع طنطا', 'الدور سريع') || page().includes('بيجيب') || $('main section').getAttribute('aria-busy') !== 'true') return false; await pass(600); return await until(() => { const l = $$('main li').filter(x => x.checkVisibility()); return l[0]?.seen.includes('كريم') && $('main section').getAttribute('aria-busy') !== 'true' }) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الفرع: القديم كله ظاهر لحد ما الاسم يوصل`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const ready = async () => { await remount(); await pass(450); await pass(1050); return until(() => has('فرع طنطا', 'الدور سريع')) }; if (!await ready()) return false; await click(btn('الفرع التاني')); await pass(200); return has('فرع طنطا', 'الدور سريع') && !page().includes('بيجيب') && $('main section').getAttribute('aria-busy') === 'true' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الاسم وصل: ظهر، ومعاه بديل التقييمات، من غير تقييمات طنطا`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const ready = async () => { await remount(); await pass(450); await pass(1050); return until(() => has('فرع طنطا', 'الدور سريع')) }; if (!await ready()) return false; await click(btn('الفرع التاني')); await pass(450); return await until(() => has('فرع المنصورة', 'بيجيب التقييمات')) && !has('الدور سريع') && !has('شاطرة') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وبعدها تقييمات الفرع الجديد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const ready = async () => { await remount(); await pass(450); await pass(1050); return until(() => has('فرع طنطا', 'الدور سريع')) }; if (!await ready()) return false; await click(btn('الفرع التاني')); await pass(450); await pass(1050); return await until(() => has('فرع المنصورة', 'شاطرة')) && !page().includes('بيجيب') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الدوستين ورا بعض: الفرع والترتيب اتغيروا الاتنين`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const ready = async () => { await remount(); await pass(450); await pass(1050); return until(() => has('فرع طنطا', 'الدور سريع')) }; if (!await ready()) return false; await click(btn('الفرع التاني')); await pass(80); await click(btn('اقلب')); await pass(450); await pass(1050); return await until(() => { const l = $$('main li').filter(x => x.checkVisibility()); return has('فرع المنصورة') && l[0]?.seen.includes('نادر') }) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`ترتيب بعد تغيير الفرع: برضه من غير بديل`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const ready = async () => { await remount(); await pass(450); await pass(1050); return until(() => has('فرع طنطا', 'الدور سريع')) }; if (!await ready()) return false; await click(btn('الفرع التاني')); await pass(450); await pass(1050); if (!await until(() => has('شاطرة'))) return false; await click(btn('اقلب')); await pass(500); if (!has('شاطرة') || page().includes('بيجيب')) return false; await pass(600); return await until(() => { const l = $$('main li').filter(x => x.checkVisibility()); return l[0]?.seen.includes('نادر') }) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "transition من غير key: الاسم مستني التقييمات", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const [isPending, startTransition] = useTransition()

  function switchBranch() {
    startTransition(() => setView(old => ({ ...old, id: old.id === 1 ? 2 : 1 })))
  }

  function flipOrder() {
    startTransition(() => setView(old => ({ ...old, order: old.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })))
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <Suspense fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())` },
                  { why: "key فيه الترتيب كمان: القلب بيرجّع البديل", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const [isPending, startTransition] = useTransition()

  function switchBranch() {
    startTransition(() => setView(old => ({ ...old, id: old.id === 1 ? 2 : 1 })))
  }

  function flipOrder() {
    startTransition(() => setView(old => ({ ...old, order: old.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })))
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <Suspense key={view.id + view.order} fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())` },
                  { why: "key من غير transition: الصفحة بتتمسح", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const [isPending, startTransition] = useTransition()

  function switchBranch() {
    setView({ ...view, id: view.id === 1 ? 2 : 1 })
  }

  function flipOrder() {
    setView({ ...view, order: view.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <Suspense key={view.id} fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())` },
                  { why: "الـ view اللي في الـ handler قديمة: الدوسة التانية بتمسح الأولى", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const [isPending, startTransition] = useTransition()

  function switchBranch() {
    startTransition(() => setView({ ...view, id: view.id === 1 ? 2 : 1 }))
  }

  function flipOrder() {
    startTransition(() => setView({ ...view, order: view.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' }))
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <Suspense key={view.id} fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())` },
                  { why: "key على الـ boundary اللي برّه: الاسم القديم بيختفي على طول", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const [isPending, startTransition] = useTransition()

  function switchBranch() {
    startTransition(() => setView(old => ({ ...old, id: old.id === 1 ? 2 : 1 })))
  }

  function flipOrder() {
    startTransition(() => setView(old => ({ ...old, order: old.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })))
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense key={view.id} fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <Suspense fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())` },
                  { why: "مفيش aria-busy", code: R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const [isPending, startTransition] = useTransition()

  function switchBranch() {
    startTransition(() => setView(old => ({ ...old, id: old.id === 1 ? 2 : 1 })))
  }

  function flipOrder() {
    startTransition(() => setView(old => ({ ...old, order: old.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })))
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <Suspense key={view.id} fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())` }
                ],
                also: [R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const [isPending, startTransition] = useTransition()

  function switchBranch() {
    startTransition(() => setView(old => ({ ...old, id: old.id === 1 ? 2 : 1 })))
  }

  function flipOrder() {
    startTransition(() => setView(old => ({ ...old, order: old.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })))
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <div key={view.id}><Suspense fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense></div>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())`,
                  R`import { Suspense, use, useDeferredValue, useState } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const shown = useDeferredValue(view)
  const isPending = shown !== view

  function switchBranch() {
    setView({ ...view, id: view.id === 1 ? 2 : 1 })
  }

  function flipOrder() {
    setView({ ...view, order: view.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={shown.id} />
          <Suspense key={shown.id} fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={shown.id} order={shown.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())`,
                  R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const [wanted, setWanted] = useState(view)
  const [isPending, startTransition] = useTransition()

  function change(part) {
    const next = { ...wanted, ...part }
    getBranch(next.id)
    getReviews(next.id, next.order)
    setWanted(next)
    startTransition(() => setView(next))
  }

  function switchBranch() {
    change({ id: wanted.id === 1 ? 2 : 1 })
  }

  function flipOrder() {
    change({ order: wanted.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <Suspense key={view.id} fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())`,
                  R`import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [id, setId] = useState(1)
  const [order, setOrder] = useState('الأقدم')
  const view = { id, order }
  const [isPending, startTransition] = useTransition()

  function switchBranch() {
    startTransition(() => setId(id === 1 ? 2 : 1))
  }

  function flipOrder() {
    startTransition(() => setOrder(order === 'الأقدم' ? 'الأحدث' : 'الأقدم'))
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <Suspense key={view.id} fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { Suspense, use, useState, useTransition } from 'react'
import { getBranch, getReviews } from './data'

function Head({ id }) {
  return <h3>{use(getBranch(id))}</h3>
}

function Reviews({ id, order }) {
  const reviews = use(getReviews(id, order))
  return <ul>{reviews.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [view, setView] = useState({ id: 1, order: 'الأقدم' })
  const [isPending, startTransition] = useTransition()

  function switchBranch() {
    startTransition(() => setView(old => ({ ...old, id: old.id === 1 ? 2 : 1 })))
  }

  function flipOrder() {
    startTransition(() => setView(old => ({ ...old, order: old.order === 'الأقدم' ? 'الأحدث' : 'الأقدم' })))
  }

  return (
    <main>
      <button type="button" onClick={switchBranch}>الفرع التاني</button>{' '}
      <button type="button" onClick={flipOrder}>اقلب الترتيب</button>
      <Suspense fallback={<p>بيجيب الفرع…</p>}>
        <section aria-busy={isPending} style={{ opacity: isPending ? 0.6 : 1 }}>
          <Head id={view.id} />
          <Suspense key={view.id} fallback={<p>بيجيب التقييمات…</p>}>
            <Reviews id={view.id} order={view.order} />
          </Suspense>
        </section>
      </Suspense>
    </main>
  )
}
//// data.js
const names = { 1: 'فرع طنطا', 2: 'فرع المنصورة' }
const reviews = { 1: ['سلمى: الدور سريع', 'كريم: المكان هادي'], 2: ['منى: الدكتورة شاطرة', 'نادر: الزحمة كتير'] }
const cache = new Map()

function ask(key, ms, value) {
  if (!cache.has(key)) cache.set(key, new Promise(done => setTimeout(() => done(value), ms)))
  return cache.get(key)
}

export const getBranch = id => ask('branch' + id, 400, names[id])
export const getReviews = (id, order) =>
  ask('reviews' + id + order, 1000, order === 'الأقدم' ? reviews[id] : reviews[id].toReversed())
~~~

- transition للاتنين: مفيش حاجة ظاهرة تتمسح.
- [[setView(old => …)]]: الـ transition الأولى لسه مخلصتش، فالـ [[view]] اللي الـ handler شايفها هي القديمة. [[{ ...view, … }]] في الدوسة التانية بترجّع الفرع القديم. جرّبناها: الترتيب اتقلب، والفرع فضل طنطا.
- [[key={view.id}]] على التقييمات بس، وبرقم الفرع بس. الفرع اتغير؟ جزء جديد، والبديل يظهر. الترتيب اتغير؟ نفس الجزء، والقديم يفضل.
- **الغلطة الشائعة:** الـ [[key]] على الـ boundary الكبيرة. الاسم القديم بيختفي من أول لحظة، وده اللي كنت بتهرب منه.` }
          ],
          sol: R`«تقييمات» ظهرت الأول، وفوقيها لسه «…البيانات» و«…المواعيد». وكل واحد من دول لما يوصل بمقاس مختلف بيزق اللي تحته، والمستخدم بيقرا سطر بيتحرك. ومظهرتش عند 0.1: الـ [[fallback]] ليه ٣٠٠ مللي ثانية على الأقل. والبيانات نفسها اتأخرت لـ 0.6 بدل 0.4، لنفس السبب. لو الترتيب مهم، حطها جوه boundary البيانات.`,
          ref: [
            { t: "react.dev: Suspense", url: "https://react.dev/reference/react/Suspense" },
            { t: "react.dev: useTransition", url: "https://react.dev/reference/react/useTransition" },
            { t: "react.dev: useDeferredValue", url: "https://react.dev/reference/react/useDeferredValue" }
          ]
        },
        {
          cmd: "Activity",
          title: "خبّي من غير ما تهد: Activity بتحفظ الـ state وتجهّز اللي جاي",
          learn: R`تعمل تابات بترجع لها تلاقي كلامك ومكانك، والمتخبي فيها ساكت، والتاب اللي جاي جاهز قبل ما تدوس. وتعرف إمتى الشرط العادي أحسن.`,
          out: R`نفس الملحوظة بـ [[&&]] وبـ [[<Activity>]] جنب بعض، وصوت بيفضل شغال وهو مش باين وتوقّفه، وجدول مقارنة بأرقام من تشغيل.`,
          pre: [{ to: "react/lazy و Suspense", why: R`هنجهّز تاب بياناته لسه جاية` }, { to: "react/useLayoutEffect", why: R`هنوقف بيها الصوت مع الإخفاء` }, { to: "react/conditional rendering", why: R`[[&&]] هي البديل اللي هنقارن بيه` }],
          desc: R`[[{tab === 'note' && <Note />}]] بتهد التاب مع كل خروج، والكلام اللي نصه مكتوب بيروح. [[<Activity mode="hidden">]] بتخبّيه وتوقف شغله، وتسيب كل حاجة مكانها. هتشوف إيه اللي بيفضل، وإيه اللي بيقف، وإيه اللي بيفضل شغال من وراك.`,
          example: R`import { Activity, Suspense, useState } from 'react'
import { Note } from './Note'
import { Visits } from './Visits'

const TABS = [
  { id: 'note', name: 'الملحوظة', Panel: Note },
  { id: 'visits', name: 'الكشوفات', Panel: Visits },
]

export default function PatientTabs() {
  const [openId, setOpenId] = useState('note')

  return (
    <main>
      {TABS.map(({ id, name }) => (
        <button key={id} type="button" aria-pressed={id === openId} onClick={() => setOpenId(id)}>{name}</button>
      ))}
      {TABS.map(({ id, name, Panel }) => (
        <Activity key={id} mode={id === openId ? 'visible' : 'hidden'}>
          <section aria-label={name}>
            <Suspense fallback={<p>بيحمّل {name}…</p>}>
              <Panel />
            </Suspense>
          </section>
        </Activity>
      ))}
    </main>
  )
}`,
          try: R`في صندوق قسم ١ بدّل [[<Activity mode=…>]] بـ [[<div hidden={tab !== 'note'}>]]. الكلام هيفضل برضه. توقّع: إيه اللي هيختفي من الـ Console؟`,
          flag: "script",
          deep: {
            why: R`قبلها كان قدامك حلين. ترفع كل state لفوق، وده بيلخبط الأب، ومبيرجّعش مكان الـ scroll ولا [[<textarea>]] من غير state. أو تخبّي بـ CSS، والـ timers والطلبات بتفضل شغالة في تابات محدش شايفها.`,
            how: R`مع [[hidden]] React بتحط [[display: none !important]] على العناصر، وتشغّل الـ cleanup بتاع كل effect، وتسيب الـ state والـ DOM. لو props اتغيرت، بترسم المتخبي بعد الظاهر، بأقل أولوية. ومع [[visible]] بتشيل الـ [[display]] وتشغّل الـ effects من جديد. فهي زي unmount بالنسبة للـ effects بس.`,
            when: R`تابات بيتنقل بينها كتير، وفورم نصه مكتوب، وجزء شبه أكيد هيتفتح. **و [[&&]] أحسن** لحاجة بتتفتح مرة، أو تقيلة في الذاكرة، أو لازم تبدأ من جديد كل مرة: نافذة حذف، ونتيجة قديمة.`,
            mistakes: R`صوت أو فيديو من غير cleanup (قسم ٢). تعتمد على effect جوه حاجة متخبية من الأول (قسم ٢). تنسى [[<Suspense>]] جوه الـ [[<Activity>]]، فالدوسة البدري تمسح التابات (قسم ٣). تنسى [[ErrorBoundary]] جواه، فطلب فشل يوقّع الصفحة (قسم ٣). تخبّي كل حاجة وتنسى إنها لسه بتترسم (قسم ٤). [[mode="Hidden"]] بحرف كبير: بتظهر، ومن غير رسالة.`
          },
          teach: R`## المشكلة: رحت أشوف الطابور، ورجعت لقيت الملحوظة فاضية

نفس الـ component مرتين: مرة بشرط، ومرة بـ [[<Activity>]]. اكتب في الاتنين، وروح «الطابور»، وارجع:

~~~react 220 App.jsx
import { Activity, useEffect, useState } from 'react'

function Note({ name }) {
  const [text, setText] = useState('')

  useEffect(() => {
    console.log(name + ': الـ effect اشتغل')
    return () => console.log(name + ': الـ effect اتنضّف')
  }, [name])

  return <p><label>{name} <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}

export default function App() {
  const [tab, setTab] = useState('note')

  return (
    <main>
      <button onClick={() => setTab('note')}>الملحوظة</button>{' '}
      <button onClick={() => setTab('queue')}>الطابور</button>
      {tab === 'note' && <Note name="بشرط" />}
      <Activity mode={tab === 'note' ? 'visible' : 'hidden'}>
        <Note name="بـ Activity" />
      </Activity>
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
~~~

الأول رجع فاضي، والتاني زي ما سبته. وفي الـ Console الاتنين **زي بعض**: effect بيتنضّف مع الخروج، وبيشتغل مع الرجوع.

---

## ١. [[<Activity>]]: مخبّي، مش متشال

### [[mode]]

[[visible]] أو [[hidden]]. من غيرها: [[visible]].

### [[children]]

أي JSX. وهو متخبي بيبقى [[display: none]]: مش باين، ومش بيتوصل له بـ Tab، ولا بيتقري.

### الـ state بتفضل

كل [[useState]] جواه، وكل [[useRef]] شايل قيمة، والأولاد كمان. من غير ما ترفع حاجة للأب.

### والـ DOM نفسه بيفضل

حاجات عمرها ما كانت في state: كلام [[<textarea>]] عادية، ومكان الـ scroll، و [[<details>]] مفتوحة. جرّبناهم التلاتة ورجعوا زي ما كانوا. ولو رفعت الـ state للأب، دول كانوا هيروحوا.

---

## ٢. اللي بيقف، واللي لأ

### effects المتخبي بتقف

الاشتراك بيتقفل، والـ timer بيقف. يعني تاب «مباشر» مش هيفضل يسأل السيرفر ومحدش شايفه. بشرط واحد: إن الـ effect عنده cleanup صح.

وده بيفاجئ لو الجزء **متخبي من الأول**: الـ effects متشتغلش خالص لحد أول ظهور. فلو عدّاد «٣ رسايل جديدة» جاي من effect جوه التاب، العدّاد هيفضل فاضي. الحاجة اللي الصفحة محتاجاها دايمًا مكانها برّه الـ [[<Activity>]].

### الـ DOM بيكمّل: صوت من تاب مش باين

شغّل الاتنين، وبعدها دوس «الطابور»:

~~~react 270 App.jsx
import { Activity, useLayoutEffect, useRef, useState } from 'react'
import { beep, SoundState } from './sound'

function Voice() {
  return <audio controls loop src={beep} style={{ width: '100%' }} />
}

function QuietVoice() {
  const audioRef = useRef(null)

  useLayoutEffect(() => {
    const audio = audioRef.current
    return () => audio.pause()
  }, [])

  return <audio ref={audioRef} controls loop src={beep} style={{ width: '100%' }} />
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button onClick={() => setTab('voice')}>الرسالة الصوتية</button>{' '}
      <button onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'voice' ? 'visible' : 'hidden'}>
        <p>من غير cleanup <Voice /></p>
        <p>بـ cleanup <QuietVoice /></p>
      </Activity>
      <SoundState />
    </main>
  )
}
//// sound.jsx helper
import { useEffect, useState } from 'react'

const rate = 8000, seconds = 20, bytes = new Uint8Array(44 + rate * seconds), view = new DataView(bytes.buffer)
const put = (at, text) => [...text].forEach((c, i) => { bytes[at + i] = c.charCodeAt(0) })
put(0, 'RIFF'); view.setUint32(4, 36 + rate * seconds, true); put(8, 'WAVEfmt '); view.setUint32(16, 16, true)
view.setUint16(20, 1, true); view.setUint16(22, 1, true); view.setUint32(24, rate, true); view.setUint32(28, rate, true)
view.setUint16(32, 1, true); view.setUint16(34, 8, true); put(36, 'data'); view.setUint32(40, rate * seconds, true)
for (let i = 0; i < rate * seconds; i++) bytes[44 + i] = 128 + (i % rate < 1600 ? 20 * Math.sin(i / 3) : 0)
export const beep = URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }))

export function SoundState() {
  const [text, setText] = useState('')

  useEffect(() => {
    const id = setInterval(() => {
      const all = [...document.querySelectorAll('audio')]
      setText(all.map(a => (a.paused ? 'واقف' : 'شغال') + ' عند ' + a.currentTime.toFixed(0) + 's').join('، '))
    }, 250)
    return () => clearInterval(id)
  }, [])

  return <p>الأول والتاني: {text}</p>
}
~~~

الأول بيكمّل ومحدش شايفه. مع [[&&]] المشكلة دي مكانتش موجودة: العنصر اتشال، والصوت معاه. هنا العنصر لسه في الصفحة، فأي حاجة **الـ DOM** هو اللي بيعملها بتكمّل: [[<audio>]] و [[<video>]] و [[<iframe>]].

الحل cleanup بـ [[pause()]]. و [[useLayoutEffect]] لأنه مربوط بالإخفاء نفسه: بيتنضّف في نفس اللحظة اللي الجزء اختفى فيها. ولما ترجع، الصوت واقف في مكانه، مش من الأول.

ليه [[const audio = audioRef.current]] الأول؟ مع الإخفاء React بتفضّي الـ ref اللي على عنصر. في cleanup بتاع [[useEffect]] لقيناها [[null]]، و [[audioRef.current.pause()]] كانت هتقع.

---

## ٣. جهّز التاب اللي جاي

المتخبي بيترسم فعلًا، بأولوية أقل. فلو جواه [[use]] أو [[lazy]]، الطلب بيخرج قبل ما حد يدوس. البيانات بتاخد 1.2 ثانية. استنى ثانيتين، ودوس كل زرار:

~~~react 190 App.jsx
import { Activity, Suspense, use, useEffect, useState } from 'react'
import { getVisits } from './api'
import { press, shown } from './clock'

function Visits({ name }) {
  const visits = use(getVisits(name))
  useEffect(() => shown(name), [name])
  return <p>{name}: {visits} كشف</p>
}

export default function App() {
  const [tab, setTab] = useState('')

  function open(name) {
    press()
    setTab(name)
  }

  return (
    <main>
      <button onClick={() => open('بشرط')}>بشرط</button>{' '}
      <button onClick={() => open('متجهّز')}>متجهّز</button>
      {tab === 'بشرط' && <Suspense fallback={<p>بيحمّل…</p>}><Visits name="بشرط" /></Suspense>}
      <Activity mode={tab === 'متجهّز' ? 'visible' : 'hidden'}>
        <Suspense fallback={<p>بيحمّل…</p>}><Visits name="متجهّز" /></Suspense>
      </Activity>
    </main>
  )
}
//// api.js helper
const cache = new Map()

export function getVisits(name) {
  if (!cache.has(name)) {
    console.log('طلب ' + name)
    cache.set(name, new Promise(done => setTimeout(() => done(412), 1200)))
  }
  return cache.get(name)
}
//// clock.js helper
let start = 0

export function press() {
  start = performance.now()
}

export function shown(name) {
  console.log(name + ' ظهر بعد ' + Math.round(performance.now() - start) + 'ms')
}
~~~

~~~text الـ Console
طلب متجهّز
متجهّز ظهر بعد 2ms
طلب بشرط
بشرط ظهر بعد 1205ms
~~~

«طلب متجهّز» خرج مع فتح الصفحة، قبل أي دوسة.

- **[[fetch]] في [[useEffect]] مش هيتجهّز:** effects المتخبي مبتشتغلش.
- **[[<Suspense>]] جوه الـ [[<Activity>]]، مش برّه بس.** لو دوست قبل ما البيانات توصل، الأقرب هو اللي بيظهر بديله. من غيرها جرّبناها، والتابات والعنوان اختفوا كلهم.
- **وبنفس المنطق [[ErrorBoundary]] جوه كل [[<Activity>]].** طلب فشل وهي متخبية بيسكت. وأول ما تتفتح، الصفحة كلها بتقع، ومعاها الكلام اللي في التابات التانية. وهي جواه، التاب ده بس هو اللي بيقول. الكود كامل في مشروع «تابات الكشف».

---

## ٤. التمن: المتخبي لسه بيترسم

كل حرف بيغيّر prop بيرسم المتخبي كمان. قسنا كتابة ٦ حروف، وجنب الخانة ٤٠٠٠ صف متخبيين، والـ CPU مبطّأ ٤ مرات:

| | [[&&]] | [[<Activity>]] | CSS [[hidden]] |
|---|---|---|---|
| الـ state وكلام الخانات | بيروح | بيفضل | بيفضل |
| الـ effects | بتتنضّف | بتتنضّف | **شغالة** |
| الصوت والفيديو | بيقف | **شغال** | **شغال** |
| بيترسم وهو مش باين | لأ | آه، بعد الظاهر | آه، **مع** الظاهر |
| رد الخانة على الحرف | من 16 لـ 48ms | من 16 لـ 24ms | من 56 لـ 120ms |
| عناصر في الصفحة | 10 | 4011 | 4012 |

[[<Activity>]] مبتعطلش اللي قدامك، بس الذاكرة محجوزة والـ CPU بيشتغل. ٣ تابات؟ تمام. ٥٠ صفحة اتفتحت النهارده؟ خلّي آخر كام واحدة، والباقي [[&&]].

---

## الخلاصة

- هترجع له، وعايز تلاقيه زي ما سبته؟ [[<Activity>]]. مش هترجع؟ [[&&]].
- الـ effects بتقف لوحدها. الصوت والفيديو عليك.
- [[<Suspense>]] و [[ErrorBoundary]] جوه كل [[<Activity>]].
- متخبي مش يعني ببلاش.

---

## للرجوع: حالات خاصة

### كلام من غير عنصر

[[display]] بتتحط على عنصر. component بيرجّع كلام بس، وهو متخبي، مبيكتبش حاجة في الصفحة. ولو كلام وجنبه [[<b>]]، الـ [[<b>]] بس هو اللي هتلاقيه. الـ state بتفضل، والكلام بيظهر مع [[visible]].

### [[<dialog>]] والـ portal

الـ portal اللي جواه بيستخبى معاه. أما [[<dialog>]] مفتوحة بـ [[showModal()]]، فلقيناها بتفضل مفتوحة وهي مش باينة: الصفحة كلها مبتردش على الماوس لحد ما المستخدم يدوس Esc. اقفلها في نفس الـ cleanup: [[return () => dialog.close()]].

### خانة [[required]] في تاب متخبي

التابات جوه [[<form>]] واحدة، وخانة [[required]] فاضية في تاب مش باين: زرار الحفظ مبيعملش حاجة، وفي الـ Console:

~~~text
An invalid form control with name='name' is not focusable.
~~~

المتصفح عايز يقف على الخانة، وهي [[display: none]]. حط [[noValidate]] على الـ [[<form>]]، وراجع الخانات بنفسك، وافتح التاب اللي فيه أول غلطة.

### صف اتكتب مرتين: [[<Suspense>]] جنب قايمة

ده bug في React نفسها، قابلنا في مشروع «دورك» على 19.3.1، وموجود في 19.2.9 كمان. تلات حاجات بتحصل ورا بعض في [[<Activity>]] واحدة: [[<Suspense>]] بدأ يحمّل، وصف اتشال من قايمة جنبه، والـ [[<Activity>]] اتخبت على طول. الزرار ده بيعمل التلاتة:

~~~react 260 App.jsx
import { Activity, Suspense, use, useState } from 'react'

const wait = ms => new Promise(done => setTimeout(() => done('التحاليل: ضغط وسكر'), ms))

function Tests({ promise }) {
  return <p>{use(promise)}</p>
}

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم', 'منى', 'نادر'])
  const [promise, setPromise] = useState(null)
  const [isShown, setIsShown] = useState(true)

  async function handleRun() {
    setPromise(wait(1000)) // التحاليل بتتحمّل
    await wait(50)
    setNames(names.filter(name => name !== 'كريم')) // كريم مشي
    await wait(100)
    setIsShown(false) // فتحت صفحة تانية
    await wait(500)
    setIsShown(true) // ورجعت
  }

  return (
    <main>
      <button onClick={handleRun}>كريم مشي، وروح وارجع</button>
      <Activity mode={isShown ? 'visible' : 'hidden'}>
        <ol>{names.map(name => <li key={name}>{name}</li>)}</ol>
        <Suspense fallback={<p>بيجيب التحاليل…</p>}>
          {promise && <Tests promise={promise} />}
        </Suspense>
      </Activity>
    </main>
  )
}
~~~

رجعت لقيت «منى» و«نادر» مرتين. الـ [[names]] سليمة وفيها تلاتة، والزيادة في الـ DOM بس. ومفيش رسالة في الـ Console، والصفوف دي مبتروحش لو القايمة اتغيرت تاني. ولما خبّينا بعد ٤٠٠ms من بداية التحميل بدل ١٥٠، محصلش. فهتشوفه مرة كل فين وفين، وهو ده اللي بيصعّبه.

السبب: التحميل بيخلّي React تبدأ رسمة جديدة للي جوه، والإخفاء بيقطعها في نصها. ساعتها React بتفك الربط بين صفوف القايمة الحقيقية بالغلط، فمبتعرفش تشيلهم بعد كده. فريق React صلّحها (PR #38593 تحت)، وجرّبنا نسخة canary بتاعة 21 ديسمبر 2026 والصف الزيادة راح. بس لحد 19.3.1 الإصلاح لسه منزلش.

لحد ما ينزل، لو عندك قايمة بتتغير جنب حاجة بتحمّل، اعمل واحدة من دول. جرّبنا كل واحدة ٦٠٠ مرة بترتيب عشوائي، ومفيش صف زيادة:

- لفّ القايمة في [[<Suspense>]] لوحدها، من غير [[fallback]].
- أو حط القايمة واللي بيحمّل كل واحد في [[<Activity>]] بتاعته.
- أو خبّي بـ [[<div hidden>]]. الـ effects هتفضل شغالة، زي ما في أول الدرس.

### [[ref]] على Fragment

لو متخبي، الـ listeners بتاعته بتقف وترجع. والاستثناء اللي لقيناه لو متخبي من أول رسمة مكتوب في درس «Fragment ref».

### مع [[<ViewTransition>]]

لو الظهور حصل جوه [[startTransition]]، حركة الدخول بتشتغل، والإخفاء بيشغّل حركة الخروج (من الوثائق). درس «ViewTransition».

### الاختبار بيلاقي المتخبي

شغّلناها بـ Testing Library: [[getByText]] و [[getByLabelText]] بيلاقوا عناصر التاب المتخبي، و [[getByRole]] لأ. فاسأل عن اللي المستخدم شايفه: [[getByRole]]، أو [[expect(el).not.toBeVisible()]].

### [[StrictMode]] بيمسك الـ cleanup الناقص

في التطوير بيشغّل كل effect مرتين مع الظهور: اشتغل، اتنضّف، اشتغل. effect بيبوظ من ده هيبوظ مع الإخفاء والظهور.`,
          lines: [
            R`[[Activity]] للإخفاء، و [[Suspense]] لكل تاب`,
            R`تاب فيها خانة كتابة`,
            R`تاب بيانات بتيجي من السيرفر`,
            R`قايمة التابات في مكان واحد`,
            R`[[Panel]] بحرف كبير عشان تتكتب كـ component`,
            R`دي هتتجهّز وهي لسه مش باينة`,
            R`آخر القايمة بتاعة التابات`,
            R`صفحة المريض كلها بالتابات`,
            R`رقم التاب المفتوح، والباقي متخبي`,
            R`الشكل: زراير، وبعدها التابات كلها`,
            R`العنصر اللي حوالين الكل`,
            R`زرار لكل تاب، برّه الـ [[Activity]]`,
            R`[[aria-pressed]] بتقول أنهي تاب مفتوح`,
            R`آخر الزراير بتاعة التابات`,
            R`كل التابات موجودة، مش المفتوح بس`,
            R`واحد ظاهر، والباقي متخبي بحالته`,
            R`عنصر واحد باسم التاب`,
            R`بديل التاب ده بس`,
            R`محتوى التاب بالـ state بتاعته`,
            R`آخر الجزء اللي بيستنى بياناته`,
            R`آخر عنصر التاب اللي جوه`,
            R`آخر [[Activity]] بتاعة التاب ده`,
            R`آخر اللفّة على كل التابات`,
            R`آخر العنصر اللي حوالين الكل`,
            R`آخر الـ JSX`,
            R`آخر الـ component [[PatientTabs]]`
          ],
          practice: [
            { lvl: "سريع", t: R`**[[&&]] ولا [[<Activity>]] ولا CSS؟** اختار لكل واحدة، وقول السبب في جملة (من قسم ٤ والخلاصة):

1. نافذة «متأكد عايز تلغي الحجز؟».
2. تاب «الملحوظة»، والدكتور بيروح لتاب «التحاليل» ويرجع كل دقيقة.
3. خريطة كبيرة في آخر الصفحة، بتتفتح مرة في اليوم.
4. سطر مساعدة صغير بيظهر تحت الخانة على الشاشات الكبيرة بس.`,
              done: R`اختيار وسبب لكل واحدة من الأربعة.`,
              sol: R`1. **[[&&]].** لازم تبدأ من جديد كل مرة، ومفيش حاجة تتحفظ.
2. **[[<Activity>]].** بيرجع كتير، وفيه كلام نصه مكتوب.
3. **[[&&]]**، ومعاها [[lazy]] من الدرس الأول. الذاكرة هتفضل محجوزة طول اليوم عشان مرة.
4. **CSS**، بـ media query. ده شكل بس: مفيش effect ولا state، ومش محتاج React يعرف.

**الغلطة الشائعة:** [[<Activity>]] لكل حاجة بتتقفل. اسأل: هو راجع لها، وعايز يلاقي إيه؟` },
            { lvl: "تطبيق", t: R`**التشخيص بيضيع:** الدكتور بيكتب، ويبص على الطابور، ويرجع يلاقي الخانتين فاضيين. صلّحها من غير ما ترفع state لـ [[App]]. وتاب «الطابور» بيسأل السيرفر كل ثانية: لازم يفضل ساكت وهو مش باين. (من قسم ١ و ٢)`,
              done: R`الخانتين زي ما سبتهم. و«سؤال السيرفر» بيظهر والطابور مفتوح بس.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { askQueue } from './api'

function Note() {
  const [text, setText] = useState('')
  return (
    <section>
      <p><label>التشخيص <input value={text} onChange={e => setText(e.target.value)} /></label></p>
      <p><label>ملاحظات <textarea rows="2" /></label></p>
    </section>
  )
}

function Queue() {
  const [waiting, setWaiting] = useState(12)

  useEffect(() => {
    const id = setInterval(() => setWaiting(askQueue()), 1000)
    return () => clearInterval(id)
  }, [])

  return <section><p>منتظرين: {waiting}</p></section>
}

export default function App() {
  const [tab, setTab] = useState('note')

  return (
    <main>
      <button type="button" onClick={() => setTab('note')}>الملحوظة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      {tab === 'note' && <Note />}
      {tab === 'queue' && <Queue />}
    </main>
  )
}
//// api.js
let waiting = 12

export function askQueue() {
  waiting -= 1
  console.log('سؤال السيرفر')
  return waiting
}`,
                checks: [
                  { say: R`الخانتين فاضلين بعد الروحة والرجعة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const asked = () => logs().filter(l => l.includes('سؤال')).length, input = () => $$('main input').find(x => x.checkVisibility()), area = () => $$('main textarea').find(x => x.checkVisibility()); await type(input(), 'ضغط عالي'); area().value = 'يرجع بعد أسبوع'; await click(btn('الطابور')); if (input() || area()) return false; await click(btn('الملحوظة')); return input()?.value === 'ضغط عالي' && area()?.value === 'يرجع بعد أسبوع'` },
                  { say: R`الطابور ساكت لحد ما يتفتح`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const asked = () => logs().filter(l => l.includes('سؤال')).length, input = () => $$('main input').find(x => x.checkVisibility()), area = () => $$('main textarea').find(x => x.checkVisibility()); await remount(); await pass(3500); if (asked() !== 0) return false; await click(btn('الطابور')); await pass(2100); return asked() === 2 && has('منتظرين: 10') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وساكت تاني لما تسيبه، ومكمّل لما ترجع`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const asked = () => logs().filter(l => l.includes('سؤال')).length, input = () => $$('main input').find(x => x.checkVisibility()), area = () => $$('main textarea').find(x => x.checkVisibility()); await remount(); await click(btn('الطابور')); await pass(2100); await click(btn('الملحوظة')); await pass(3000); if (asked() !== 2) return false; await click(btn('الطابور')); await pass(1100); return asked() === 3 && has('منتظرين: 9') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "CSS hidden: الطابور بيسأل السيرفر وهو مش باين", code: R`import { Activity, useEffect, useState } from 'react'
import { askQueue } from './api'

function Note() {
  const [text, setText] = useState('')
  return (
    <section>
      <p><label>التشخيص <input value={text} onChange={e => setText(e.target.value)} /></label></p>
      <p><label>ملاحظات <textarea rows="2" /></label></p>
    </section>
  )
}

function Queue() {
  const [waiting, setWaiting] = useState(12)

  useEffect(() => {
    const id = setInterval(() => setWaiting(askQueue()), 1000)
    return () => clearInterval(id)
  }, [])

  return <section><p>منتظرين: {waiting}</p></section>
}

export default function App() {
  const [tab, setTab] = useState('note')

  return (
    <main>
      <button type="button" onClick={() => setTab('note')}>الملحوظة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <div hidden={tab !== 'note'}><Note /></div>
      <div hidden={tab !== 'queue'}><Queue /></div>
    </main>
  )
}
//// api.js
let waiting = 12

export function askQueue() {
  waiting -= 1
  console.log('سؤال السيرفر')
  return waiting
}` },
                  { why: "الـ state مرفوعة: كلام الـ textarea ضاع", code: R`import { Activity, useEffect, useState } from 'react'
import { askQueue } from './api'

function Note({ text, setText }) {
  return (
    <section>
      <p><label>التشخيص <input value={text} onChange={e => setText(e.target.value)} /></label></p>
      <p><label>ملاحظات <textarea rows="2" /></label></p>
    </section>
  )
}

function Queue() {
  const [waiting, setWaiting] = useState(12)

  useEffect(() => {
    const id = setInterval(() => setWaiting(askQueue()), 1000)
    return () => clearInterval(id)
  }, [])

  return <section><p>منتظرين: {waiting}</p></section>
}

export default function App() {
  const [tab, setTab] = useState('note')
  const [text, setText] = useState('')

  return (
    <main>
      <button type="button" onClick={() => setTab('note')}>الملحوظة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      {tab === 'note' && <Note text={text} setText={setText} />}
      <Activity mode={tab === 'queue' ? 'visible' : 'hidden'}><Queue /></Activity>
    </main>
  )
}
//// api.js
let waiting = 12

export function askQueue() {
  waiting -= 1
  console.log('سؤال السيرفر')
  return waiting
}` },
                  { why: "Activity جوه الشرط: بتتشال معاه", code: R`import { Activity, useEffect, useState } from 'react'
import { askQueue } from './api'

function Note() {
  const [text, setText] = useState('')
  return (
    <section>
      <p><label>التشخيص <input value={text} onChange={e => setText(e.target.value)} /></label></p>
      <p><label>ملاحظات <textarea rows="2" /></label></p>
    </section>
  )
}

function Queue() {
  const [waiting, setWaiting] = useState(12)

  useEffect(() => {
    const id = setInterval(() => setWaiting(askQueue()), 1000)
    return () => clearInterval(id)
  }, [])

  return <section><p>منتظرين: {waiting}</p></section>
}

export default function App() {
  const [tab, setTab] = useState('note')

  return (
    <main>
      <button type="button" onClick={() => setTab('note')}>الملحوظة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      {tab === 'note' && <Activity mode="visible"><Note /></Activity>}
      <Activity mode={tab === 'queue' ? 'visible' : 'hidden'}><Queue /></Activity>
    </main>
  )
}
//// api.js
let waiting = 12

export function askQueue() {
  waiting -= 1
  console.log('سؤال السيرفر')
  return waiting
}` },
                  { why: "الحروف الكبيرة: الاتنين ظاهرين", code: R`import { Activity, useEffect, useState } from 'react'
import { askQueue } from './api'

function Note() {
  const [text, setText] = useState('')
  return (
    <section>
      <p><label>التشخيص <input value={text} onChange={e => setText(e.target.value)} /></label></p>
      <p><label>ملاحظات <textarea rows="2" /></label></p>
    </section>
  )
}

function Queue() {
  const [waiting, setWaiting] = useState(12)

  useEffect(() => {
    const id = setInterval(() => setWaiting(askQueue()), 1000)
    return () => clearInterval(id)
  }, [])

  return <section><p>منتظرين: {waiting}</p></section>
}

export default function App() {
  const [tab, setTab] = useState('note')

  return (
    <main>
      <button type="button" onClick={() => setTab('note')}>الملحوظة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'note' ? 'Visible' : 'Hidden'}><Note /></Activity>
      <Activity mode={tab === 'queue' ? 'visible' : 'hidden'}><Queue /></Activity>
    </main>
  )
}
//// api.js
let waiting = 12

export function askQueue() {
  waiting -= 1
  console.log('سؤال السيرفر')
  return waiting
}` }
                ],
                also: [R`import { Activity, useEffect, useState } from 'react'
import { askQueue, asks } from './api'

function Note() {
  const [text, setText] = useState('')
  return (
    <section>
      <p><label>التشخيص <input value={text} onChange={e => setText(e.target.value)} /></label></p>
      <p><label>ملاحظات <textarea rows="2" /></label></p>
    </section>
  )
}

function Queue() {
  const [waiting, setWaiting] = useState(() => 12 - asks())

  useEffect(() => {
    const id = setInterval(() => setWaiting(askQueue()), 1000)
    return () => clearInterval(id)
  }, [])

  return <section><p>منتظرين: {waiting}</p></section>
}

export default function App() {
  const [tab, setTab] = useState('note')

  return (
    <main>
      <button type="button" onClick={() => setTab('note')}>الملحوظة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'note' ? 'visible' : 'hidden'}><Note /></Activity>
      {tab === 'queue' && <Queue first={12} />}
    </main>
  )
}
//// api.js
let waiting = 12

export const asks = () => 12 - waiting

export function askQueue() {
  waiting -= 1
  console.log('سؤال السيرفر')
  return waiting
}`,
                  R`import { Activity, useEffect, useState } from 'react'
import { askQueue } from './api'

function Note() {
  const [text, setText] = useState('')
  return (
    <section>
      <p><label>التشخيص <input value={text} onChange={e => setText(e.target.value)} /></label></p>
      <p><label>ملاحظات <textarea rows="2" /></label></p>
    </section>
  )
}

function Queue() {
  const [waiting, setWaiting] = useState(12)

  useEffect(() => {
    const id = setInterval(() => setWaiting(askQueue()), 1000)
    return () => clearInterval(id)
  }, [])

  return <section><p>منتظرين: {waiting}</p></section>
}

export default function App() {
  const [tab, setTab] = useState('note')

  return (
    <main>
      <button type="button" onClick={() => setTab('note')}>الملحوظة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      {[['note', Note], ['queue', Queue]].map(([id, Panel]) => (
        <Activity key={id} mode={tab === id ? 'visible' : 'hidden'}><Panel /></Activity>
      ))}
    </main>
  )
}
//// api.js
let waiting = 12

export function askQueue() {
  waiting -= 1
  console.log('سؤال السيرفر')
  return waiting
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { Activity, useEffect, useState } from 'react'
import { askQueue } from './api'

function Note() {
  const [text, setText] = useState('')
  return (
    <section>
      <p><label>التشخيص <input value={text} onChange={e => setText(e.target.value)} /></label></p>
      <p><label>ملاحظات <textarea rows="2" /></label></p>
    </section>
  )
}

function Queue() {
  const [waiting, setWaiting] = useState(12)

  useEffect(() => {
    const id = setInterval(() => setWaiting(askQueue()), 1000)
    return () => clearInterval(id)
  }, [])

  return <section><p>منتظرين: {waiting}</p></section>
}

export default function App() {
  const [tab, setTab] = useState('note')

  return (
    <main>
      <button type="button" onClick={() => setTab('note')}>الملحوظة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'note' ? 'visible' : 'hidden'}><Note /></Activity>
      <Activity mode={tab === 'queue' ? 'visible' : 'hidden'}><Queue /></Activity>
    </main>
  )
}
//// api.js
let waiting = 12

export function askQueue() {
  waiting -= 1
  console.log('سؤال السيرفر')
  return waiting
}
~~~

- [[<Activity>]] لكل تاب. الـ [[textarea]] مفيهاش state أصلًا، ورجعت بكلامها لأن الـ DOM نفسه فاضل.
- الـ [[setInterval]] كان عنده cleanup من الأول، فـ [[<Activity>]] وقّفته من غير ما تلمسه.
- [[<div hidden>]] بيحفظ الكلام برضه، بس «سؤال السيرفر» بيفضل شغال في الخلفية.` },
            { lvl: "تطبيق", t: R`**صوت من تاب مقفول:** شغّل رسالة سلمى، وروح للطابور: «الصوت وقف» مبتظهرش. خلّيه يقف مع الإخفاء، والزرار يرجع «شغّل»، ومن غير ما يشتغل لوحده لما ترجع. [[player.js]] جاهز ومتلمسهوش. (من قسم ٢)`,
              done: R`شغّل، وروح للطابور: «الصوت وقف». وارجع: الزرار «شغّل».`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { Activity, useState } from 'react'
import { player } from './player'

function Voice() {
  const [isPlaying, setIsPlaying] = useState(false)

  function toggle() {
    if (isPlaying) player.pause()
    else player.play()
    setIsPlaying(!isPlaying)
  }

  return (
    <section>
      <p>رسالة من سلمى حسن</p>
      <button type="button" onClick={toggle}>{isPlaying ? 'وقّف' : 'شغّل'}</button>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button type="button" onClick={() => setTab('voice')}>الرسالة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'voice' ? 'visible' : 'hidden'}><Voice /></Activity>
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
//// player.js
// مشغّل صوت برّه React. بيكمّل لحد ما حد ينادي pause
export const player = {
  isOn: false,
  play() {
    this.isOn = true
    console.log('الصوت شغال')
  },
  pause() {
    if (this.isOn) console.log('الصوت وقف')
    this.isOn = false
  },
}`,
                checks: [
                  { say: R`روحت للطابور: الصوت وقف`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const { player } = exports('player'); await click(btn('شغّل')); if (!player.isOn) return false; await click(btn('الطابور')); return await until(() => !player.isOn && has('12 مريض'))` },
                  { say: R`رجعت: الزرار «شغّل»، والصوت ساكت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const { player } = exports('player'); await click(btn('شغّل')); await click(btn('الطابور')); await click(btn('الرسالة')); return !!btn('شغّل') && !btn('وقّف') && !player.isOn` },
                  { say: R`ودوسة بعد الرجوع بتشغّله على طول`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const { player } = exports('player'); await click(btn('شغّل')); await click(btn('الطابور')); await click(btn('الرسالة')); if (!btn('شغّل')) return false; await click(btn('شغّل')); if (!player.isOn || !btn('وقّف')) return false; await click(btn('وقّف')); return !player.isOn && !!btn('شغّل')` },
                  { say: R`ولو الجزء اتشال خالص، برضه يقف`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const { player } = exports('player'); await click(btn('شغّل')); if (!player.isOn) return false; await unmount(); return !player.isOn` }
                ],
                bad: [
                  { why: "pause من غير ما الزرار يعرف", code: R`import { Activity, useLayoutEffect, useState } from 'react'
import { player } from './player'

function Voice() {
  const [isPlaying, setIsPlaying] = useState(false)

  useLayoutEffect(() => {
    return () => {
      player.pause()
    }
  }, [])

  function toggle() {
    if (isPlaying) player.pause()
    else player.play()
    setIsPlaying(!isPlaying)
  }

  return (
    <section>
      <p>رسالة من سلمى حسن</p>
      <button type="button" onClick={toggle}>{isPlaying ? 'وقّف' : 'شغّل'}</button>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button type="button" onClick={() => setTab('voice')}>الرسالة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'voice' ? 'visible' : 'hidden'}><Voice /></Activity>
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
//// player.js
// مشغّل صوت برّه React. بيكمّل لحد ما حد ينادي pause
export const player = {
  isOn: false,
  play() {
    this.isOn = true
    console.log('الصوت شغال')
  },
  pause() {
    if (this.isOn) console.log('الصوت وقف')
    this.isOn = false
  },
}` },
                  { why: "cleanup جواه play: بيشتغل وانت راجع", code: R`import { Activity, useLayoutEffect, useState } from 'react'
import { player } from './player'

function Voice() {
  const [isPlaying, setIsPlaying] = useState(false)

  useLayoutEffect(() => {
    if (isPlaying) player.play()
    return () => {
      player.pause()
    }
  }, [isPlaying])

  function toggle() {
    if (isPlaying) player.pause()
    else player.play()
    setIsPlaying(!isPlaying)
  }

  return (
    <section>
      <p>رسالة من سلمى حسن</p>
      <button type="button" onClick={toggle}>{isPlaying ? 'وقّف' : 'شغّل'}</button>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button type="button" onClick={() => setTab('voice')}>الرسالة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'voice' ? 'visible' : 'hidden'}><Voice /></Activity>
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
//// player.js
// مشغّل صوت برّه React. بيكمّل لحد ما حد ينادي pause
export const player = {
  isOn: false,
  play() {
    this.isOn = true
    console.log('الصوت شغال')
  },
  pause() {
    if (this.isOn) console.log('الصوت وقف')
    this.isOn = false
  },
}` },
                  { why: "الوقف في زرار «الطابور» بس: لو الجزء اتشال بيكمّل", code: R`import { Activity, useLayoutEffect, useState } from 'react'
import { player } from './player'

function Voice() {
  const [isPlaying, setIsPlaying] = useState(false)

  function toggle() {
    if (isPlaying) player.pause()
    else player.play()
    setIsPlaying(!isPlaying)
  }

  return (
    <section>
      <p>رسالة من سلمى حسن</p>
      <button type="button" onClick={toggle}>{isPlaying ? 'وقّف' : 'شغّل'}</button>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button type="button" onClick={() => setTab('voice')}>الرسالة</button>{' '}
      <button type="button" onClick={() => { player.pause(); setTab('queue') }}>الطابور</button>
      <Activity mode={tab === 'voice' ? 'visible' : 'hidden'}><Voice key={tab} /></Activity>
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
//// player.js
// مشغّل صوت برّه React. بيكمّل لحد ما حد ينادي pause
export const player = {
  isOn: false,
  play() {
    this.isOn = true
    console.log('الصوت شغال')
  },
  pause() {
    if (this.isOn) console.log('الصوت وقف')
    this.isOn = false
  },
}` },
                  { why: "الـ effect من غير cleanup: الـ pause وقت الظهور", code: R`import { Activity, useLayoutEffect, useState } from 'react'
import { player } from './player'

function Voice() {
  const [isPlaying, setIsPlaying] = useState(false)

  useLayoutEffect(() => {
    player.pause()
    setIsPlaying(false)
  }, [])

  function toggle() {
    if (isPlaying) player.pause()
    else player.play()
    setIsPlaying(!isPlaying)
  }

  return (
    <section>
      <p>رسالة من سلمى حسن</p>
      <button type="button" onClick={toggle}>{isPlaying ? 'وقّف' : 'شغّل'}</button>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button type="button" onClick={() => setTab('voice')}>الرسالة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'voice' ? 'visible' : 'hidden'}><Voice /></Activity>
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
//// player.js
// مشغّل صوت برّه React. بيكمّل لحد ما حد ينادي pause
export const player = {
  isOn: false,
  play() {
    this.isOn = true
    console.log('الصوت شغال')
  },
  pause() {
    if (this.isOn) console.log('الصوت وقف')
    this.isOn = false
  },
}` }
                ],
                also: [R`import { Activity, useEffect, useState } from 'react'
import { player } from './player'

function Voice() {
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    return () => {
      player.pause()
      setIsPlaying(false)
    }
  }, [])

  function toggle() {
    if (isPlaying) player.pause()
    else player.play()
    setIsPlaying(!isPlaying)
  }

  return (
    <section>
      <p>رسالة من سلمى حسن</p>
      <button type="button" onClick={toggle}>{isPlaying ? 'وقّف' : 'شغّل'}</button>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button type="button" onClick={() => setTab('voice')}>الرسالة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'voice' ? 'visible' : 'hidden'}><Voice /></Activity>
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
//// player.js
// مشغّل صوت برّه React. بيكمّل لحد ما حد ينادي pause
export const player = {
  isOn: false,
  play() {
    this.isOn = true
    console.log('الصوت شغال')
  },
  pause() {
    if (this.isOn) console.log('الصوت وقف')
    this.isOn = false
  },
}`,
                  R`import { Activity, useEffect, useState } from 'react'
import { player } from './player'

function Voice() {
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (!isPlaying) return
    player.play()
    return () => {
      player.pause()
      setIsPlaying(false)
    }
  }, [isPlaying])

  function toggle() {
    setIsPlaying(!isPlaying)
  }

  return (
    <section>
      <p>رسالة من سلمى حسن</p>
      <button type="button" onClick={toggle}>{isPlaying ? 'وقّف' : 'شغّل'}</button>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button type="button" onClick={() => setTab('voice')}>الرسالة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'voice' ? 'visible' : 'hidden'}><Voice /></Activity>
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
//// player.js
// مشغّل صوت برّه React. بيكمّل لحد ما حد ينادي pause
export const player = {
  isOn: false,
  play() {
    this.isOn = true
    console.log('الصوت شغال')
  },
  pause() {
    if (this.isOn) console.log('الصوت وقف')
    this.isOn = false
  },
}`,
                  R`import { Activity, useLayoutEffect, useState } from 'react'
import { player } from './player'

function Voice() {
  const [isPlaying, setIsPlaying] = useState(false)

  useLayoutEffect(() => {
    return () => {
      player.pause()
      setIsPlaying(false)
    }
  }, [])

  function toggle() {
    if (isPlaying) player.pause()
    else player.play()
    setIsPlaying(!isPlaying)
  }

  return (
    <section>
      <p>رسالة من سلمى حسن</p>
      <button type="button" onClick={toggle}>{isPlaying ? 'وقّف' : 'شغّل'}</button>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button type="button" onClick={() => setTab('voice')}>الرسالة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      {tab === 'voice' && <Voice />}
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
//// player.js
// مشغّل صوت برّه React. بيكمّل لحد ما حد ينادي pause
export const player = {
  isOn: false,
  play() {
    this.isOn = true
    console.log('الصوت شغال')
  },
  pause() {
    if (this.isOn) console.log('الصوت وقف')
    this.isOn = false
  },
}`]
              },
              sol: R`~~~react 180 الحل App.jsx
import { Activity, useLayoutEffect, useState } from 'react'
import { player } from './player'

function Voice() {
  const [isPlaying, setIsPlaying] = useState(false)

  useLayoutEffect(() => {
    return () => {
      player.pause()
      setIsPlaying(false)
    }
  }, [])

  function toggle() {
    if (isPlaying) player.pause()
    else player.play()
    setIsPlaying(!isPlaying)
  }

  return (
    <section>
      <p>رسالة من سلمى حسن</p>
      <button type="button" onClick={toggle}>{isPlaying ? 'وقّف' : 'شغّل'}</button>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('voice')

  return (
    <main>
      <button type="button" onClick={() => setTab('voice')}>الرسالة</button>{' '}
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>
      <Activity mode={tab === 'voice' ? 'visible' : 'hidden'}><Voice /></Activity>
      {tab === 'queue' && <p>12 مريض</p>}
    </main>
  )
}
//// player.js
// مشغّل صوت برّه React. بيكمّل لحد ما حد ينادي pause
export const player = {
  isOn: false,
  play() {
    this.isOn = true
    console.log('الصوت شغال')
  },
  pause() {
    if (this.isOn) console.log('الصوت وقف')
    this.isOn = false
  },
}
~~~

- الـ cleanup هو المكان الوحيد اللي بيشتغل مع الإخفاء **ومع** الشيل. مسكت الحالتين بسطر.
- [[setIsPlaying(false)]] معاه: الـ state محفوظة، فمن غيرها الزرار هيرجع «وقّف» والصوت ساكت.
- [[useEffect]] تعدّي هنا. مع [[<audio>]] حقيقي [[useLayoutEffect]] أدق: بيقف في نفس لحظة الإخفاء.
- الوقف في [[onClick]] بتاع «الطابور» بيصلّح الطريق ده بس. بكرة فيه لينك تالت، والصوت يرجع.` },
            { lvl: "تطبيق", t: R`**جهّز «الكشوفات»:** أول دوسة على التاب بتمسح الصفحة كلها بـ «بيحمّل…». خلّي البيانات تتطلب من ورا وهو على «البيانات»، وتظهر في لحظة الدوسة. ولو داس قبل ما توصل: التابات تفضل، و«بيحمّل الكشوفات…» مكان المحتوى بس. (من قسم ٣)`,
              done: R`استنى ثانية ودوس: على طول. ودوس بسرعة: التابات مكانها.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { Suspense, use, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const visits = use(getVisits())
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function Root() {
  return <Suspense fallback={<p>بيحمّل…</p>}><App /></Suspense>
}

function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => setTab('visits')}>الكشوفات</button>
      {tab === 'info' && <p>سلمى حسن، 34 سنة</p>}
      {tab === 'visits' && <Visits />}
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}`,
                checks: [
                  { say: R`الطلب خرج من غير دوسة، ومفيش كشوفات باينة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const asked = () => logs().filter(l => l.includes('طلب')).length, seen = () => $$('body p, body li').filter(x => x.checkVisibility()).map(x => x.seen).join(' | '), tab = t => $$('button').find(b => b.checkVisibility() && b.seen.includes(t)); await remount(); await pass(900); return asked() >= 1 && seen().includes('34 سنة') && !seen().includes('متابعة') && !seen().includes('بيحمّل') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الدوسة بعد ما وصلت: ظهرت في لحظتها`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const asked = () => logs().filter(l => l.includes('طلب')).length, seen = () => $$('body p, body li').filter(x => x.checkVisibility()).map(x => x.seen).join(' | '), tab = t => $$('button').find(b => b.checkVisibility() && b.seen.includes(t)); await remount(); await pass(900); if (!tab('الكشوفات')) return false; let bad = false; const m = new MutationObserver(() => { bad ||= seen().includes('بيحمّل') }); m.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true }); await click(tab('الكشوفات')); m.disconnect(); return !bad && seen().includes('متابعة') && !seen().includes('بيحمّل') && !seen().includes('34 سنة') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`دوسة بدري: التابات مكانها، والبديل مكان المحتوى`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const asked = () => logs().filter(l => l.includes('طلب')).length, seen = () => $$('body p, body li').filter(x => x.checkVisibility()).map(x => x.seen).join(' | '), tab = t => $$('button').find(b => b.checkVisibility() && b.seen.includes(t)); await remount(); await pass(200); if (!tab('الكشوفات')) return false; await click(tab('الكشوفات')); if (!seen().includes('بيحمّل الكشوفات') || !tab('البيانات') || !tab('الكشوفات')) return false; await pass(700); return await until(() => seen().includes('تحليل') && !seen().includes('بيحمّل')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`رجعت للبيانات وللكشوفات: طلب واحد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const asked = () => logs().filter(l => l.includes('طلب')).length, seen = () => $$('body p, body li').filter(x => x.checkVisibility()).map(x => x.seen).join(' | '), tab = t => $$('button').find(b => b.checkVisibility() && b.seen.includes(t)); await remount(); const n = asked(); await pass(900); if (!tab('الكشوفات')) return false; await click(tab('الكشوفات')); if (!tab('البيانات')) return false; await click(tab('البيانات')); if (!seen().includes('34 سنة') || seen().includes('متابعة')) return false; await click(tab('الكشوفات')); return seen().includes('متابعة') && asked() === n } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "Suspense برّه بس: الدوسة البدري بتمسح التابات", code: R`import { Activity, Suspense, use, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const visits = use(getVisits())
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function Root() {
  return <Suspense fallback={<p>بيحمّل الكشوفات…</p>}><App /></Suspense>
}

function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => setTab('visits')}>الكشوفات</button>
      {tab === 'info' && <p>سلمى حسن، 34 سنة</p>}
      <Activity mode={tab === 'visits' ? 'visible' : 'hidden'}>
        <Visits />
      </Activity>
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}` },
                  { why: "الطلب في effect جوه المتخبي: مبيخرجش", code: R`import { Activity, useEffect, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const [visits, setVisits] = useState([])
  useEffect(() => { getVisits().then(setVisits) }, [])
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => setTab('visits')}>الكشوفات</button>
      {tab === 'info' && <p>سلمى حسن، 34 سنة</p>}
      <Activity mode={tab === 'visits' ? 'visible' : 'hidden'}>
        <Visits />
      </Activity>
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}` },
                  { why: "Suspense من غير Activity: بيبدأ مع الدوسة", code: R`import { Activity, Suspense, use, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const visits = use(getVisits())
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => setTab('visits')}>الكشوفات</button>
      {tab === 'info' && <p>سلمى حسن، 34 سنة</p>}
      {tab === 'visits' && <Suspense fallback={<p>بيحمّل الكشوفات…</p>}><Visits /></Suspense>}
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}` },
                  { why: "الطلب بدري، والعرض بـ && و set عادي: «بيحمّل» بتبان مع إن الرد وصل", code: R`import { Suspense, use, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const visits = use(getVisits())
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

getVisits()

export default function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => setTab('visits')}>الكشوفات</button>
      {tab === 'info' && <p>سلمى حسن، 34 سنة</p>}
      {tab === 'visits' && <Suspense fallback={<p>بيحمّل الكشوفات…</p>}><Visits /></Suspense>}
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}` },
                  { why: "Suspense حوالين Activity: البديل بان من غير دوسة أو البيانات اختفت", code: R`import { Activity, Suspense, use, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const visits = use(getVisits())
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => setTab('visits')}>الكشوفات</button>
      {tab === 'info' && <p>سلمى حسن، 34 سنة</p>}
      <Activity mode="visible">
        <Suspense fallback={<p>بيحمّل الكشوفات…</p>}>
          {tab === 'visits' ? <Visits /> : null}
        </Suspense>
      </Activity>
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}` }
                ],
                also: [R`import { startTransition, Suspense, use, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const visits = use(getVisits())
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

getVisits()

export default function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => startTransition(() => setTab('visits'))}>الكشوفات</button>
      {tab === 'info' && <p>سلمى حسن، 34 سنة</p>}
      {tab === 'visits' && <Suspense fallback={<p>بيحمّل الكشوفات…</p>}><Visits /></Suspense>}
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}`,
                  R`import { Activity, Suspense, use, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const visits = use(getVisits())
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => setTab('visits')}>الكشوفات</button>
      <Activity mode={tab === 'info' ? 'visible' : 'hidden'}><p>سلمى حسن، 34 سنة</p></Activity>
      <Activity mode={tab === 'visits' ? 'visible' : 'hidden'}>
        <Suspense fallback={<p>بيحمّل الكشوفات…</p>}>
          <Visits />
        </Suspense>
      </Activity>
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}`,
                  R`import { Activity, Suspense, use, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const visits = use(getVisits())
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => setTab('visits')}>الكشوفات</button>
      {tab === 'info' && <p>سلمى حسن، 34 سنة</p>}
      <Suspense fallback={<p>بيحمّل الكشوفات…</p>}>
        <Activity mode={tab === 'visits' ? 'visible' : 'hidden'}>
          <Visits />
        </Activity>
      </Suspense>
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { Activity, Suspense, use, useState } from 'react'
import { getVisits } from './api'

function Visits() {
  const visits = use(getVisits())
  return <ul>{visits.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('info')

  return (
    <main>
      <button type="button" onClick={() => setTab('info')}>البيانات</button>{' '}
      <button type="button" onClick={() => setTab('visits')}>الكشوفات</button>
      {tab === 'info' && <p>سلمى حسن، 34 سنة</p>}
      <Activity mode={tab === 'visits' ? 'visible' : 'hidden'}>
        <Suspense fallback={<p>بيحمّل الكشوفات…</p>}>
          <Visits />
        </Suspense>
      </Activity>
    </main>
  )
}
//// api.js
let promise

export function getVisits() {
  if (!promise) {
    console.log('طلب الكشوفات')
    promise = new Promise(done => setTimeout(() => done(['3 مايو: متابعة', '12 يونيو: تحليل']), 800))
  }
  return promise
}
~~~

- المتخبي بيترسم بعد الظاهر، و [[use]] جواه بتبدأ الطلب. مفيش [[onPointerEnter]] ولا كود زيادة.
- [[<Suspense>]] قريب من [[<Visits />]]: الدوسة البدري بتأثر على مكانه بس. لو أقرب واحدة حوالين التطبيق، التابات بتختفي مع الدوسة.
- **الغلطة الشائعة:** تسيب الطلب في [[useEffect]]. effects المتخبي مبتشتغلش، فالتجهيز مبيحصلش، ومفيش أي رسالة.
- مش كل تاب تستاهل: ده طلب بيخرج لكل واحد فتح الصفحة، حتى اللي مش هيدوس.` },
            { lvl: "تحدي", t: R`**العدّاد على صفر:** فيه رسالتين، والزرار بيقول «الرسايل (0)» لحد ما تفتح التاب. ورسالة جديدة والتاب مقفول مبتغيّرش الرقم. صلّحها، و[[<Activity>]] تفضل زي ما هي. وسطر «الرسايل اتفتحت» في الـ Console مينفعش يظهر غير لما التاب يتفتح فعلًا. (من قسم ٢)`,
              done: R`الزرار «الرسايل (2)» من أول لحظة، وبعد ٣ ثواني (3)، من غير ما تفتح.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { Activity, useEffect, useState } from 'react'
import { getMessages, listen } from './messages'

function Messages({ onCount }) {
  const [messages, setMessages] = useState(getMessages)

  useEffect(() => listen(() => setMessages(getMessages())), [])
  useEffect(() => onCount(messages.length), [messages, onCount])
  useEffect(() => {
    console.log('الرسايل اتفتحت')
  }, [])

  return <ul>{messages.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('queue')
  const [count, setCount] = useState(0)

  return (
    <main>
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setTab('messages')}>الرسايل ({count})</button>
      {tab === 'queue' && <p>12 مريض</p>}
      <Activity mode={tab === 'messages' ? 'visible' : 'hidden'}>
        <Messages onCount={setCount} />
      </Activity>
    </main>
  )
}
//// messages.js
let messages = ['سلمى: ممكن أأجل؟', 'كريم: وصلت']
const listeners = new Set()

export const getMessages = () => messages

// بينادي الدالة مع كل رسالة جديدة، وبيرجّع دالة توقف
export function listen(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

export function receive(text) {
  messages = [...messages, text]
  listeners.forEach(callback => callback())
}

setTimeout(() => receive('منى: فين المكان؟'), 3000)`,
                checks: [
                  { say: R`العدّاد صح والتاب لسه متفتحش`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const badge = () => btn('الرسايل')?.seen.replace(/[^0-9]/g, ''), receive = t => flush(() => exports('messages').receive(t)), opened = () => logs().filter(l => l.includes('اتفتحت')).length; return badge() === '2' && opened() === 0` },
                  { say: R`رسالة جديدة والتاب مقفول: العدّاد زاد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const badge = () => btn('الرسايل')?.seen.replace(/[^0-9]/g, ''), receive = t => flush(() => exports('messages').receive(t)), opened = () => logs().filter(l => l.includes('اتفتحت')).length; await receive('نادر: شكرًا'); return badge() === '3' && opened() === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`التاب اتفتح: كل الرسايل موجودة، والسطر اتكتب`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const badge = () => btn('الرسايل')?.seen.replace(/[^0-9]/g, ''), receive = t => flush(() => exports('messages').receive(t)), opened = () => logs().filter(l => l.includes('اتفتحت')).length; await receive('نادر: شكرًا'); if (opened()) return false; await click(btn('الرسايل')); return has('سلمى: ممكن', 'كريم: وصلت', 'نادر: شكرًا') && opened() >= 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`رجعت للطابور: الرسايل الجديدة لسه بتتعد، ومن غير «اتفتحت»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const page = () => $('main') ? $('main').seen : '', btn = t => $$('main button').find(b => b.checkVisibility() && b.seen.includes(t)), has = (...l) => l.every(t => page().includes(t)); const badge = () => btn('الرسايل')?.seen.replace(/[^0-9]/g, ''), receive = t => flush(() => exports('messages').receive(t)), opened = () => logs().filter(l => l.includes('اتفتحت')).length; await click(btn('الرسايل')); await click(btn('الطابور')); const n = opened(); await receive('أ'); await receive('ب'); return badge() === '4' && opened() === n && !has('سلمى: ممكن') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "رقم مكتوب بالإيد كبداية: الجديدة مبتتعدش", code: R`import { Activity, useEffect, useState } from 'react'
import { getMessages, listen } from './messages'

function Messages({ messages }) {
  useEffect(() => {
    console.log('الرسايل اتفتحت')
  }, [])

  return <ul>{messages.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('queue')
  const [messages] = useState(getMessages)

  return (
    <main>
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setTab('messages')}>الرسايل ({messages.length})</button>
      {tab === 'queue' && <p>12 مريض</p>}
      <Activity mode={tab === 'messages' ? 'visible' : 'hidden'}>
        <Messages messages={messages} />
      </Activity>
    </main>
  )
}
//// messages.js
let messages = ['سلمى: ممكن أأجل؟', 'كريم: وصلت']
const listeners = new Set()

export const getMessages = () => messages

// بينادي الدالة مع كل رسالة جديدة، وبيرجّع دالة توقف
export function listen(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

export function receive(text) {
  messages = [...messages, text]
  listeners.forEach(callback => callback())
}

setTimeout(() => receive('منى: فين المكان؟'), 3000)` },
                  { why: "CSS بدل Activity: «اتفتحت» بتتكتب من غير ما حد يفتح", code: R`import { Activity, useEffect, useState } from 'react'
import { getMessages, listen } from './messages'

function Messages({ messages }) {
  useEffect(() => {
    console.log('الرسايل اتفتحت')
  }, [])

  return <ul>{messages.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('queue')
  const [messages, setMessages] = useState(getMessages)

  useEffect(() => listen(() => setMessages(getMessages())), [])

  return (
    <main>
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setTab('messages')}>الرسايل ({messages.length})</button>
      {tab === 'queue' && <p>12 مريض</p>}
      <div hidden={tab !== 'messages'}>
        <Messages messages={messages} />
      </div>
    </main>
  )
}
//// messages.js
let messages = ['سلمى: ممكن أأجل؟', 'كريم: وصلت']
const listeners = new Set()

export const getMessages = () => messages

// بينادي الدالة مع كل رسالة جديدة، وبيرجّع دالة توقف
export function listen(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

export function receive(text) {
  messages = [...messages, text]
  listeners.forEach(callback => callback())
}

setTimeout(() => receive('منى: فين المكان؟'), 3000)` },
                  { why: "الاشتراك لسه جوه المتخبي", code: R`import { Activity, useEffect, useState } from 'react'
import { getMessages, listen } from './messages'

function Messages({ messages, setMessages }) {
  useEffect(() => listen(() => setMessages(getMessages())), [setMessages])
  useEffect(() => {
    console.log('الرسايل اتفتحت')
  }, [])

  return <ul>{messages.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('queue')
  const [messages, setMessages] = useState(getMessages)

  return (
    <main>
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setTab('messages')}>الرسايل ({messages.length})</button>
      {tab === 'queue' && <p>12 مريض</p>}
      <Activity mode={tab === 'messages' ? 'visible' : 'hidden'}>
        <Messages messages={messages} setMessages={setMessages} />
      </Activity>
    </main>
  )
}
//// messages.js
let messages = ['سلمى: ممكن أأجل؟', 'كريم: وصلت']
const listeners = new Set()

export const getMessages = () => messages

// بينادي الدالة مع كل رسالة جديدة، وبيرجّع دالة توقف
export function listen(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

export function receive(text) {
  messages = [...messages, text]
  listeners.forEach(callback => callback())
}

setTimeout(() => receive('منى: فين المكان؟'), 3000)` },
                  { why: "التاب ظاهر من ورا الستارة بـ mode ثابت", code: R`import { Activity, useEffect, useState } from 'react'
import { getMessages, listen } from './messages'

function Messages({ messages }) {
  useEffect(() => {
    console.log('الرسايل اتفتحت')
  }, [])

  return <ul>{messages.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('queue')
  const [messages, setMessages] = useState(getMessages)

  useEffect(() => listen(() => setMessages(getMessages())), [])

  return (
    <main>
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setTab('messages')}>الرسايل ({messages.length})</button>
      {tab === 'queue' && <p>12 مريض</p>}
      <Activity mode="visible">
        <Messages messages={messages} />
      </Activity>
    </main>
  )
}
//// messages.js
let messages = ['سلمى: ممكن أأجل؟', 'كريم: وصلت']
const listeners = new Set()

export const getMessages = () => messages

// بينادي الدالة مع كل رسالة جديدة، وبيرجّع دالة توقف
export function listen(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

export function receive(text) {
  messages = [...messages, text]
  listeners.forEach(callback => callback())
}

setTimeout(() => receive('منى: فين المكان؟'), 3000)` }
                ],
                also: [R`import { Activity, useEffect, useState, useSyncExternalStore } from 'react'
import { getMessages, listen } from './messages'

function Messages({ messages }) {
  useEffect(() => {
    console.log('الرسايل اتفتحت')
  }, [])

  return <ul>{messages.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('queue')
  const messages = useSyncExternalStore(listen, getMessages)

  return (
    <main>
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setTab('messages')}>الرسايل ({messages.length})</button>
      {tab === 'queue' && <p>12 مريض</p>}
      <Activity mode={tab === 'messages' ? 'visible' : 'hidden'}>
        <Messages messages={messages} />
      </Activity>
    </main>
  )
}
//// messages.js
let messages = ['سلمى: ممكن أأجل؟', 'كريم: وصلت']
const listeners = new Set()

export const getMessages = () => messages

// بينادي الدالة مع كل رسالة جديدة، وبيرجّع دالة توقف
export function listen(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

export function receive(text) {
  messages = [...messages, text]
  listeners.forEach(callback => callback())
}

setTimeout(() => receive('منى: فين المكان؟'), 3000)`,
                  R`import { Activity, useEffect, useState } from 'react'
import { getMessages, listen } from './messages'

function useMessages() {
  const [messages, setMessages] = useState(getMessages)
  useEffect(() => listen(() => setMessages(getMessages())), [])
  return messages
}

function Messages({ messages }) {
  useEffect(() => {
    console.log('الرسايل اتفتحت')
  }, [])

  return <ul>{messages.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('queue')
  const messages = useMessages()

  return (
    <main>
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setTab('messages')}>الرسايل ({messages.length})</button>
      {tab === 'queue' && <p>12 مريض</p>}
      <Activity mode={tab === 'messages' ? 'visible' : 'hidden'}>
        <Messages messages={messages} />
      </Activity>
    </main>
  )
}
//// messages.js
let messages = ['سلمى: ممكن أأجل؟', 'كريم: وصلت']
const listeners = new Set()

export const getMessages = () => messages

// بينادي الدالة مع كل رسالة جديدة، وبيرجّع دالة توقف
export function listen(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

export function receive(text) {
  messages = [...messages, text]
  listeners.forEach(callback => callback())
}

setTimeout(() => receive('منى: فين المكان؟'), 3000)`,
                  R`import { Activity, useEffect, useState } from 'react'
import { getMessages, listen } from './messages'

function Messages({ messages }) {
  useEffect(() => {
    console.log('الرسايل اتفتحت')
  }, [])

  return <ul>{messages.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('queue')
  const [messages, setMessages] = useState(getMessages)

  useEffect(() => listen(() => setMessages(getMessages())), [])

  return (
    <main>
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setTab('messages')}>الرسايل ({messages.length})</button>
      <Activity mode={tab === 'queue' ? 'visible' : 'hidden'}><p>12 مريض</p></Activity>
      <Activity mode={tab === 'messages' ? 'visible' : 'hidden'}>
        <Messages messages={messages} />
      </Activity>
    </main>
  )
}
//// messages.js
let messages = ['سلمى: ممكن أأجل؟', 'كريم: وصلت']
const listeners = new Set()

export const getMessages = () => messages

// بينادي الدالة مع كل رسالة جديدة، وبيرجّع دالة توقف
export function listen(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

export function receive(text) {
  messages = [...messages, text]
  listeners.forEach(callback => callback())
}

setTimeout(() => receive('منى: فين المكان؟'), 3000)`]
              },
              sol: R`~~~react 180 الحل App.jsx
import { Activity, useEffect, useState } from 'react'
import { getMessages, listen } from './messages'

function Messages({ messages }) {
  useEffect(() => {
    console.log('الرسايل اتفتحت')
  }, [])

  return <ul>{messages.map(text => <li key={text}>{text}</li>)}</ul>
}

export default function App() {
  const [tab, setTab] = useState('queue')
  const [messages, setMessages] = useState(getMessages)

  useEffect(() => listen(() => setMessages(getMessages())), [])

  return (
    <main>
      <button type="button" onClick={() => setTab('queue')}>الطابور</button>{' '}
      <button type="button" onClick={() => setTab('messages')}>الرسايل ({messages.length})</button>
      {tab === 'queue' && <p>12 مريض</p>}
      <Activity mode={tab === 'messages' ? 'visible' : 'hidden'}>
        <Messages messages={messages} />
      </Activity>
    </main>
  )
}
//// messages.js
let messages = ['سلمى: ممكن أأجل؟', 'كريم: وصلت']
const listeners = new Set()

export const getMessages = () => messages

// بينادي الدالة مع كل رسالة جديدة، وبيرجّع دالة توقف
export function listen(callback) {
  listeners.add(callback)
  return () => listeners.delete(callback)
}

export function receive(text) {
  messages = [...messages, text]
  listeners.forEach(callback => callback())
}

setTimeout(() => receive('منى: فين المكان؟'), 3000)
~~~

- الزرار ظاهر دايمًا، فبياناته مكانها جنبه، برّه الـ [[<Activity>]]. والتاب بياخدها prop.
- تاب متخبي من الأول effects بتاعته **مشتغلتش ولا مرة**: لا الاشتراك، ولا [[onCount]].
- «الرسايل اتفتحت» مكانها جوه: دي حاجة عايزها تحصل مع الظهور فعلًا، و [[<Activity>]] بتظبطها لك.
- **الهروب السهل:** [[<div hidden>]]. الرقم بيتصلّح، والسطر بيتكتب من غير ما حد يفتح التاب.` }
          ],
          sol: R`«بـ Activity: الـ effect اتنضّف» مش هتظهر مع الخروج، ولا «اشتغل» مع الرجوع. الـ CSS خبّى الشكل بس، و React مش عارفة. لو الـ effect ده كان بيسأل السيرفر كل ٥ ثواني، هيفضل يسأل.`,
          ref: [
            { t: "react.dev: Activity", url: "https://react.dev/reference/react/Activity" },
            { t: "React PR #38593: old child left in the DOM after an Activity hide", url: "https://github.com/react/react/pull/38593" },
            { t: "MDN: HTMLMediaElement.pause()", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/pause" }
          ]
        }
      ]
    }
]);
