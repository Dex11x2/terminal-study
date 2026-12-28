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
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: كل شاشة تنزل لوحدها، وملف المريض جاهز قبل النداء`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. فيه مشكلتين. الزائر اللي داخل يحجز بينزّل معاه كود شاشة الاستقبال، وهو عمره ما هيفتحها. والموظف بينادي على سلمى، وميعرفش عنها غير اسمها.
• **كل شاشة في ملف لوحدها:** الاستقبال وحالات الفورم ومعرض المكونات ينزلوا لما حد يحتاجهم.
• **من غير استنى:** الماوس قرّب من الزرار، أو [[Tab]] وصله؟ الشاشة تتجهّز وهي متخبية، والدوسة تفتحها على طول.
• **الملف منزلش؟** رسالة مكان الشاشة، و«حاول تاني» يطلب من جديد فعلًا. فشل تاني؟ يظهر كمان «حدّث الصفحة».
• **ملف اللي جوه،** تحت التذكرة: بياناته الأول، وزياراته لما توصل.
• **اللي بعده جاهز:** أول واحد وصل في الطابور، ملفه بيتجاب قبل ما تناديه.
• **طلب فشل؟** الزيارات بس اللي تقول «وقف»، والباقي شغال.
• **الصفحة ثابتة:** ولا حاجة تحت الملف تتحرك لما الرد يوصل.
• **يوم جديد:** ملفات امبارح تتنسي.`,
          done: R`[[npm run build]] فيه [[Reception]] و [[StatesPage]] و [[UiPage]]، كل واحد في ملف. شغّل [[npm run preview]] وافتح Network: ملف [[index]] بس. قرّب الماوس من «شاشة الاستقبال»: ملفها نزل. دوس: فتحت من غير «بيفتح…». استنى ثانيتين ودوس «نادي اللي بعده»: ملف سلمى كله على طول. ثانيتين كمان ودوس تاني: هبة، وزياراتها مكتوب مكانها «وقف». دوس «حاول تاني»: وصلت بعد ثانية ونص. اعمل refresh، وحط Network على Offline، وافتح الاستقبال: رسالة. «حاول تاني»: رسالة، ومعاها «حدّث الصفحة». رجّع النت وحاول: فتحت. و [[npm run check]] أخضر.`,
          ext: R`ملف الفرع التاني بيتطلب مع فتح التاب بتاعه. خليه يتجهّز لما الماوس يقرّب من التاب، من غير ما كل الفروع تطلب من أول الشاشة. نفس فكرة [[stages]] في [[App]]، بس جوه [[Reception]]. و [[<Tab>]] محتاجة prop جديدة.`,
          ready: R`الأول branch للشغل:

~~~powershell
git switch -c lazy-pages
~~~

الـ CSS جاهز. السطرين دول في آخر الملف بعد سطر فاضي:

~~~css src/App.css (في الآخر، بعد سطر فاضي)
.page-wait { min-height: 70vh; padding: 24px; text-align: center; color: var(--soft); }
.bottom .filters { justify-content: center; }
~~~

والملف ده جديد، في فولدر جديد اسمه [[patients]]:

~~~css src/patients/patients.css
.file { box-sizing: border-box; height: 220px; overflow-y: auto; background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 14px 18px; display: grid; gap: 8px; align-content: start; overflow-wrap: anywhere; }
.file .alert { color: #b3261e; margin-inline-start: 12px; }
.file .boundary { gap: 8px; }
.file dl { margin: 0; display: grid; gap: 4px; }
.file dl div { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 8px; border-top: 1px dashed var(--line); padding-top: 4px; }
.file dt { color: var(--soft); }
.file dd { margin: 0; }
~~~

وبعدها نافذتين terminal في فولدر [[dork]]، وسيبهم شغالين:

~~~powershell
npm run api
~~~

~~~powershell
npm run dev
~~~

الموقع زي ما كان. الشاشات بتنزل لوحدها بعد قسم ٢، وملف المريض بيظهر بعد قسم ٥.`,
          sol: R`**الشكل النهائي.** حط الماوس على «شاشة الاستقبال» لحظة، ودوس. وبعدها «نادي اللي بعده» مرتين، وبينهم ثانيتين: هبة زياراتها بتفشل أول مرة بقصد. الصندوق كله ملف واحد، ومفيهوش سيرفر مواعيد، فالبحث والشات بديل:

~~~reactview 900 App.tsx
import { useState } from 'react'
import Footer from './components/Footer'
import Header, { type Page } from './components/Header'
import Landing from './components/Landing'
import PageSlot, { type Stage } from './components/PageSlot'
import { firstPages, makePage, type LatePage } from './pages'
import { firstDesks, type DeskData } from './queue'
import './ui/ui.css'
import './App.css'

export default function App() {
  const [page, setPage] = useState<Page>('site')
  const [desks, setDesks] = useState(firstDesks)
  const [pages, setPages] = useState(firstPages)
  const [stages, setStages] = useState<Partial<Record<Page, Stage>>>({})

  function handlePrepare(next: Page) {
    if (!stages[next]) setStages({ ...stages, [next]: 'ready' })
  }

  function handleOpen(next: Page) {
    setStages({ ...stages, [next]: 'opened' })
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function handleDeskChange(id: string, change: (desk: DeskData) => DeskData) {
    setDesks((all) => ({ ...all, [id]: change(all[id]) }))
  }

  const slotOf = (name: LatePage) => ({
    isShown: page === name,
    stage: stages[name],
    onRetry: () => setPages({ ...pages, [name]: makePage[name]() }), // القديمة حافظة الفشل
  })

  return (
    <div className="page">
      <Header page={page} onOpen={handleOpen} onPrepare={handlePrepare} />
      <main>
        <div hidden={page !== 'site'}>
          <Landing desks={desks} onDeskChange={handleDeskChange} />
        </div>
        <PageSlot title="شاشة الاستقبال" {...slotOf('desk')}>
          <pages.desk isShown={page === 'desk'} desks={desks} onDeskChange={handleDeskChange} />
        </PageSlot>
        <PageSlot title="حالات الفورم" {...slotOf('states')}>
          <pages.states />
        </PageSlot>
        <PageSlot title="معرض المكونات" {...slotOf('ui')}>
          <pages.ui />
        </PageSlot>
      </main>
      <Footer onOpen={handleOpen} onPrepare={handlePrepare} />
    </div>
  )
}
//// App.css
:root { --ink: #17323a; --soft: #47606a; --paper: #fffdf8; --line: #e6dcc8; --sun: #ffc247; --clay: #b85a12; }
html { scroll-behavior: smooth; }
body { margin: 0; background: #fff; }
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: var(--ink); line-height: 1.6; }
.page h1, .page h2, .page h3, .page p, .page ol { margin: 0; padding: 0; }
.page a:focus-visible { outline: 3px solid var(--clay); outline-offset: 3px; }

.top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 6px 24px; max-width: 1000px; margin: 0 auto; padding: 14px 24px; }
.brand { display: flex; align-items: center; gap: 8px; font-size: 21px; font-weight: 800; }
.top nav { display: flex; flex-wrap: wrap; gap: 4px 18px; }
.top nav a { color: var(--soft); text-decoration: none; padding: 6px 0; }
.top nav a:hover { color: var(--ink); text-decoration: underline; }

.hero { background: var(--ink); color: #fff8e8; border-radius: 0 0 90px 0; padding: 48px max(24px, calc((100% - 952px) / 2)); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 32px; align-items: center; }
.hero h1 { font-size: clamp(28px, 5vw, 44px); line-height: 1.3; text-wrap: balance; }
.hero div p { color: #c9d6d3; margin: 14px 0 22px; max-width: 42ch; }
.cta { display: inline-block; background: var(--sun); color: var(--ink); font-weight: 800; text-decoration: none; border-radius: 10px; padding: 12px 26px; }
.page .cta:focus-visible { outline-color: #fff; }

.ticket { justify-self: center; background: var(--sun); color: var(--ink); text-align: center; padding: 22px 46px; border-inline: 9px dotted var(--ink); rotate: -4deg; }
.ticket strong { display: block; font-size: 92px; line-height: 1.05; }

.section { max-width: 952px; margin: 0 auto; padding: 44px 24px 0; }
.section h2 { font-size: 27px; }
.section-note { color: var(--soft); }
.grid, .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 16px; }
.section > .grid, .section > .steps { margin-top: 18px; }

.steps { counter-reset: step; list-style: none; }
.steps li { counter-increment: step; border-top: 3px solid var(--sun); padding-top: 12px; }
.steps li::before { content: counter(step); font-size: 30px; font-weight: 800; color: var(--clay); line-height: 1.2; }
.steps p { color: var(--soft); }

.service, .branch { background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 8px; align-content: start; }
.service h3, .branch h3 { font-size: 19px; }
.about, .kind, .hours { color: var(--soft); }
.meta { display: flex; justify-content: space-between; gap: 10px; border-top: 1px dashed #d9ccb2; padding-top: 10px; font-size: 15px; }
.service.popular { border: 2px solid var(--clay); }
.flag { justify-self: start; background: var(--clay); color: #fff; border-radius: 99px; padding: 1px 12px; font-size: 13px; }

.track { height: 10px; background: #efe6d3; border-radius: 99px; overflow: hidden; }
.fill { height: 100%; background: var(--clay); }
.free { font-weight: 700; }
.branch.full { background: #f3f4f3; }
.branch.full .fill { background: var(--soft); }

.bottom { margin-top: 56px; border-top: 1px solid var(--line); text-align: center; color: var(--soft); font-size: 14px; }
.page .bottom p { padding: 22px; }

.page button:focus-visible, .page input:focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }
.top nav { align-items: center; }

.desk { box-sizing: border-box; width: 100%; max-width: 1000px; margin: 0 auto; padding: 24px; display: grid; gap: 18px; }
.desk h2 { font-size: 19px; }
.desk-top { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 18px; }
.now { background: var(--ink); color: #fff8e8; border-radius: 0 0 60px 0; padding: 24px; display: grid; gap: 16px; justify-items: center; align-content: center; text-align: center; }
.now .ticket { rotate: none; box-sizing: border-box; max-width: 100%; overflow-wrap: anywhere; }
.booking-form { background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 12px; }
.booking-form .strong { justify-self: start; padding-inline: 32px; }
.filters p { margin-inline-start: auto; color: var(--soft); }
.page .empty { text-align: center; border: 1px dashed #b9a77f; border-radius: 12px; padding: 24px; }

.queue { list-style: none; display: grid; gap: 8px; }
.queue li { background: var(--paper); border: 1px solid var(--line); border-radius: 12px; padding: 10px 14px; }
.queue li.arrived { background: #eef6ef; border-color: #a9cbb0; }
.queue li p { flex: 1; min-width: 150px; overflow-wrap: anywhere; }
.queue small { display: block; color: var(--soft); text-align: end; }

.reception { overflow-wrap: anywhere; max-width: 1000px; margin: 0 auto; padding: 24px 0; }
.desk-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }

.booking-form fieldset { border: 0; margin: 0; padding: 0; min-width: 0; display: grid; gap: 12px; }
.booking-form fieldset:disabled { opacity: 0.6; }
.section .booking-form { max-width: 440px; margin-top: 18px; box-sizing: border-box; }
.booked { justify-items: center; text-align: center; overflow-wrap: anywhere; }
.booked .ticket { rotate: none; box-sizing: border-box; max-width: 100%; padding-inline: 24px; }

.states { max-width: 1240px; margin: 0 auto; padding: 24px; }
.states h2 { font-size: 19px; }
.states-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 28px 18px; margin-top: 18px; }
.states-grid .booking-form { margin-top: 8px; }
.bottom .button { margin-bottom: 22px; }

.picker { border: 0; margin: 0; padding: 0; min-width: 0; display: grid; gap: 10px; }
.picker legend { font-weight: 800; margin-bottom: 8px; padding: 0; }
.picker > input { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.picker ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.picker:disabled { opacity: 0.6; }
.option { font: inherit; color: var(--ink); text-align: start; width: 100%; display: grid; grid-template-columns: 1fr auto; gap: 0 12px; background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 12px 18px; cursor: pointer; }
.option:hover { background: #fdf3da; }
.option small { color: var(--soft); font-size: 14px; }
.option[aria-pressed='true'] { background: var(--ink); border-color: var(--ink); color: #ffd479; }
.option[aria-pressed='true'] small { color: #c9d6d3; }
.option:disabled { cursor: not-allowed; }
.option:disabled[aria-pressed='false'] { background: #f3f4f3; color: var(--soft); }
.page .summary { background: #fdf3da; border-inline-start: 4px solid var(--sun); border-radius: 8px; padding: 10px 14px; font-weight: 700; }

.section .wide { margin-top: 18px; }
.page .slots { min-height: 44px; border-radius: 8px; }
.page .slots:focus-visible { outline: 3px solid var(--clay); outline-offset: 4px; }
.slot { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 18px; background: var(--paper); border: 1px solid var(--line); border-radius: 12px; padding: 10px 14px; }
.slot span { color: var(--soft); }
.slot .button { margin-inline-start: auto; }

.chat { --button: #fff; --hover: #fdf3da; --focus: var(--clay); margin: 0 24px 24px; background: var(--paper); color: var(--ink); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 12px; }
.chat.dark { --ink: #f3ead6; --soft: #b7c6c4; --paper: #17323a; --line: #3d5a64; --button: #24444e; --hover: #31565f; --focus: var(--sun); }
.chat-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.chat h2 { font-size: 19px; margin-inline-end: auto; }
.chat .button { background: var(--button); }
.chat .button:hover { background: var(--hover); }
.chat .button.strong { background: var(--sun); color: #17323a; }
.chat .button[aria-pressed='true'] { background: var(--sun); border-color: var(--sun); color: #17323a; }
.chat.dark .error { color: #ffb4a9; }
.chat .filters p { margin-inline: 0; }
.messages { height: 320px; overflow-y: auto; border-block: 1px solid var(--line); }
.messages:focus-visible, .chat [role='status']:focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }
.page .chat button:focus-visible, .page .chat input:focus-visible { outline-color: var(--focus); }
.messages ol { list-style: none; display: grid; gap: 8px; padding-block: 12px; }
.messages li { justify-self: start; max-width: 80%; border: 1px solid var(--line); border-radius: 12px; padding: 6px 14px; }
.messages li.mine { justify-self: end; background: var(--button); }
.messages time { color: var(--soft); font-size: 14px; }
.chat-form { display: flex; flex-wrap: wrap; gap: 8px; }
.chat-form input { flex: 1; min-width: 160px; font: inherit; color: var(--ink); background: var(--button); border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.chat-form input::placeholder { color: var(--soft); opacity: 1; }
.reply { overflow-wrap: anywhere; }

.wizard { max-width: 560px; margin-top: 18px; display: grid; gap: 14px; overflow-wrap: anywhere; }
.wizard h3 { font-size: 21px; }
.wizard h3:focus { outline: none; }
.wizard h3:focus-visible { outline: 3px solid var(--clay); outline-offset: 4px; }
.wizard progress { width: 100%; height: 12px; accent-color: var(--clay); }
.section .wizard .booking-form { max-width: none; margin-top: 0; }
.section .wizard .wide { margin-top: 0; }
.wizard fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
.review { margin: 0; display: grid; }
.review div { display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 12px; border-bottom: 1px solid var(--line); padding-block: 8px; }
.review dt { color: var(--soft); font-size: 14px; }
.review dd { grid-column: 1; margin: 0; min-width: 0; font-weight: 700; }
.review .button { grid-area: 1 / 2 / 3; }

.queue li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.reception .tabs, .reception .desk-head, .notes { margin-inline: 24px; }
.desk-head h1 { font-size: 27px; margin-inline-end: auto; }
.edit { display: grid; gap: 12px; }
.ui article { background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 12px; align-content: start; min-width: 0; }
.ui .states-grid { grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); align-items: start; overflow-wrap: anywhere; }
.ui pre { margin: 0; padding: 10px 14px; background: var(--ink); color: #fff8e8; border-radius: 8px; white-space: pre-wrap; font-size: 13px; }

.board { display: grid; gap: 8px; min-width: 0; }
.board:focus { outline: none; }
.board > p { height: 3.2em; overflow-y: auto; }
.board table { width: 100%; border-collapse: collapse; table-layout: fixed; }
.board tr { height: 56px; border-top: 1px solid var(--line); }
.board th { width: 100px; padding: 0 8px; text-align: start; }
.board td { padding: 4px 0; }
.board td > * { margin-block: 2px; }
.board td > .button { display: block; margin-inline: auto 12px; }
/* مكان «هنا» محجوز من الأول: لو الصف كبر مع بداية السحب، الصفوف اللي تحته هتتزحلق من تحت الماوس */
.board tr:first-child td { position: relative; padding-bottom: 48px; }
.board tr:first-child td > .button { position: absolute; inset-inline-end: 12px; bottom: 6px; margin: 0; }
.board .free { background: #fdf3da; }
.board .over { background: var(--sun); }
.visit { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; background: var(--paper); border: 1px solid var(--line); border-radius: 12px; padding: 4px 12px; }
.visit[draggable='true'] { cursor: grab; }
.visit span { flex: 1; min-width: 84px; overflow-wrap: anywhere; }
.visit.moving { border-color: var(--clay); }
.visit .button { margin-inline-start: auto; min-width: 66px; }

.queue b, .visit b { min-width: 34px; }
.queue small { min-height: 1.6em; white-space: nowrap; }
.queue .error { color: #b3261e; text-align: start; }
.queue .button { min-width: 66px; }
.filters [role='status'] { min-width: 230px; text-align: end; }
.queue .unsaved, .visit.unsaved { border: 1px dashed var(--clay); }

.page-wait { min-height: 70vh; padding: 24px; text-align: center; color: var(--soft); }
.bottom .filters { justify-content: center; }
//// beep.ts
let audio: AudioContext | undefined

export function beep() {
  audio ??= new AudioContext() // واحد للصفحة كلها، مش واحد لكل رسالة
  const tone = audio.createOscillator()
  const volume = audio.createGain()
  tone.frequency.value = 660
  volume.gain.value = 0.1
  tone.connect(volume).connect(audio.destination)
  tone.start()
  tone.stop(audio.currentTime + 0.15)
}
//// board.ts
import { lineOf, type DeskData } from './queue'

export function hoursOf({ from, to }: { from: number; to: number }) {
  return Array.from({ length: to - from }, (_, i) => from + i)
}

// مينفعش؟ بترجّع نفس الـ desk اللي دخلت: الساعة مشغولة، أو هو فيها أصلًا، أو الحجز مشي
export function moveTo(desk: DeskData, number: number, hour: number | null): DeskData {
  const booking = desk.queue.find((b) => b.number === number)
  const isTaken = hour !== null && lineOf(desk).some((b) => b.hour === hour)
  if (!booking || isTaken || booking.hour === hour) return desk
  return { ...desk, queue: desk.queue.map((b) => (b === booking ? { ...b, hour } : b)) }
}
//// booking.ts
import { branches, deskServices } from './data'

export type Draft = { branchId: string; service: string; name: string; phone: string; note: string }
export type Answer = { number: number; ahead: number | null } // null: مبقاش في الطابور
export type Status = 'typing' | 'sending' | 'failed'

export const emptyDraft: Draft = { branchId: '', service: '', name: '', phone: '', note: '' }

const arabicDigits = '٠١٢٣٤٥٦٧٨٩'

export function cleanPhone(text: string) {
  return text
    .replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)))
    .replace(/[^\d+]/g, '')
    .replace(/^(\+|00)20/, '0')
}

export function findErrors(draft: Draft) {
  const errors: Partial<Draft> = {}
  const branch = branches.find((b) => b.id === draft.branchId)
  // المسودة ممكن تكون من امبارح: فرع اتملى، أو خدمة اتشالت
  if (!branch || branch.booked === branch.slots) errors.branchId = 'اختار الفرع'
  else if (!deskServices[branch.id].includes(draft.service)) errors.service = 'اختار الخدمة'
  if (draft.name.trim() === '') errors.name = 'اكتب اسمك'
  if (draft.phone.trim() === '') errors.phone = 'اكتب رقم موبايلك'
  else if (!/^01\d{9}$/.test(cleanPhone(draft.phone))) errors.phone = 'اكتب 11 رقم بيبدأوا بـ 01'
  return errors
}

export function focusField(form: HTMLFormElement, name: string) {
  const field = form.elements.namedItem(name)
  if (field instanceof HTMLElement) field.focus()
}
//// chat.ts helper
// بديل chat.ts جوه الصفحة دي بس: مفيش سيرفر، فالرسايل من timer
export type Message = { id: string; from: string; text: string; at: string }
export type Line = 'connecting' | 'open' | 'lost'

export type Reply = { id: number; branchId: string; branchName: string; text: string; hasFailed: boolean }

export const desk = 'الاستقبال'

type Handlers = {
  onHistory: (messages: Message[]) => void
  onMessage: (message: Message) => void
  onLine: (line: Line) => void
}

const people = ['سلمى', 'كريم', 'هبة', 'طارق', 'منى']
const texts = ['أنا قدامي 10 دقايق', 'الدور وصل كام؟', 'ينفع أجي بعد العصر؟', 'وصلت، أدخل على طول؟', 'شكرًا']
const rooms: Record<string, Message[]> = {}
let lastId = 0
let turn = 0
let hasCut = false
let tell: ((message: Message) => void) | null = null

function write(from: string, text: string, minutesAgo = 0): Message {
  lastId += 1
  return { id: String(lastId), from, text, at: new Date(Date.now() - minutesAgo * 60_000).toISOString() }
}

function add(branchId: string, message: Message) {
  rooms[branchId].push(message)
  tell?.(message)
}

export function openChat(branchId: string, { onHistory, onMessage, onLine }: Handlers) {
  rooms[branchId] ??= Array.from({ length: 600 }, (_, i) =>
    i % 3 === 2 ? write(desk, 'تمام، مستنيينك', 600 - i) : write(people[i % 5], texts[i % 5], 600 - i),
  )
  const opening = setTimeout(() => {
    console.log('خط اتفتح', branchId)
    onLine('open')
    onHistory([...rooms[branchId]])
    tell = onMessage
  }, 300)
  const customers = setInterval(() => {
    turn += 1
    if (tell) add(branchId, write(people[turn % 5], texts[turn % 5]))
  }, 6000)

  return () => {
    clearTimeout(opening)
    clearInterval(customers)
    if (tell === onMessage) console.log('خط اتقفل', branchId)
    tell = null
  }
}

export function addMessage(messages: Message[] | null, message: Message) {
  if (messages?.some((m) => m.id === message.id)) return messages
  return [...(messages ?? []), message]
}

export async function sendMessage(branchId: string, text: string) {
  const hasFailed = text === 'النت' && !hasCut
  if (hasFailed) hasCut = true
  await new Promise((resolve) => setTimeout(resolve, hasFailed ? 2000 : 300))
  if (hasFailed) throw new Error('السيرفر رد بـ 502')
  const message = write(desk, text)
  add(branchId, message)
  return message
}
//// components/BookedTicket.tsx
import { useId } from 'react'
import type { Answer, Draft } from '../booking'
import { branches } from '../data'
import Ticket from './Ticket'

type BookedTicketProps = { answer: Answer; draft: Draft; onAgain: () => void }

export default function BookedTicket({ answer, draft, onAgain }: BookedTicketProps) {
  const { number, ahead } = answer
  const id = useId()
  const branch = branches.find((b) => b.id === draft.branchId)

  return (
    <div className="booking-form booked">
      {ahead !== null && <Ticket number={number} ahead={ahead} place={branch?.name ?? ''} service={draft.service} />}
      <p id={id}>
        {ahead === null && 'رقم ' + number + ' مبقاش في الطابور: دوره عدّى أو اتلغى.'}
        {ahead !== null && 'حجزك تم يا ' + draft.name.trim() + '. رقمك ' + number + '، '}
        {ahead !== null && (ahead === 0 ? 'ودورك دلوقتي.' : 'وقدّامك ' + ahead + '.')}
      </p>
      <button
        className="button"
        autoFocus
        aria-describedby={id}
        onKeyDown={(e) => {
          if (e.repeat && e.key === 'Enter') e.preventDefault() // لسه مدوسة من «احجز»: التذكرة متختفيش
        }}
        onClick={onAgain}
      >
        حجز تاني
      </button>
    </div>
  )
}
//// components/BookingForm.tsx
import { useRef, useState, type SubmitEvent } from 'react'
import { flushSync } from 'react-dom'
import Button from '../ui/Button'
import { ignoreHeldEnter } from '../ui/held'
import TextField from '../ui/TextField'

type BookingFormProps = { services: string[]; onBook: (service: string, name: string, phone: string) => void }

export default function BookingForm({ services, onBook }: BookingFormProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(services[0])
  const [hasTried, setHasTried] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)

  const cleanName = name.trim()
  const isNameMissing = hasTried && cleanName === ''

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (cleanName === '') {
      flushSync(() => setHasTried(true))
      nameRef.current?.focus()
      return
    }
    onBook(service, cleanName, phone.trim())
    setName('')
    setPhone('')
    setHasTried(false)
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} onKeyDown={ignoreHeldEnter}>
      <h2>حجز جديد</h2>
      <TextField
        label="الاسم"
        ref={nameRef}
        value={name}
        onChange={setName}
        error={isNameMissing ? 'اكتب الاسم الأول' : undefined}
      />
      <TextField label="الموبايل (مش لازم)" type="tel" value={phone} onChange={setPhone} />
      <div className="filters">
        {services.map((s) => (
          <Button key={s} aria-pressed={s === service} onClick={() => setService(s)}>
            {s}
          </Button>
        ))}
      </div>
      <Button type="submit" look="strong">
        احجز
      </Button>
    </form>
  )
}
//// components/BookingRow.tsx
import type { Op } from '../ops'
import type { Booking } from '../queue'
import Button from '../ui/Button'

type BookingRowProps = {
  booking: Booking
  canDelay: boolean
  isSending: boolean
  lost?: Op['type'] // العملية اللي ردها ضاع
  onArrive: () => void
  onDelay: () => void
  onEdit: () => void
  onCancel: () => void
  onResend: () => void
}

const notes = { booked: 'مفيش رد على الحجز', canceled: 'مفيش رد على الإلغاء', delayed: 'مفيش رد على التأجيل' }

export default function BookingRow(props: BookingRowProps) {
  const { booking, canDelay, isSending, lost, onArrive, onDelay, onEdit, onCancel, onResend } = props
  const { number, service, hasArrived, patient } = booking
  const isUnsaved = number === 0
  const isWaiting = isUnsaved && !lost

  return (
    <li className={(hasArrived ? 'arrived' : '') + (isSending || isUnsaved ? ' unsaved' : '')}>
      <b>#{isUnsaved ? '…' : number}</b>
      <p>
        <bdi>{patient.name}</bdi>، {service}
        {lost && (
          <small role="alert" className="error">
            {notes[lost]}
          </small>
        )}
        {!lost && <small dir="ltr">{patient.phone}</small>}
      </p>
      <Button aria-label={'وصل ' + patient.name} aria-pressed={hasArrived} isBlocked={isUnsaved} onClick={onArrive}>
        وصل
      </Button>
      <Button aria-label={'أجّل ' + patient.name} isBlocked={!canDelay} onClick={onDelay}>
        أجّل
      </Button>
      {isUnsaved && lost ? (
        <Button
          aria-label={(lost === 'canceled' ? 'ابعت إلغاء حجز ' : 'ابعت حجز ') + patient.name + ' تاني'}
          onClick={onResend}
        >
          ابعت
        </Button>
      ) : (
        <Button aria-label={'عدّل ' + patient.name} isBlocked={isUnsaved} onClick={onEdit}>
          عدّل
        </Button>
      )}
      <Button aria-label={'الغي ' + patient.name} isBlocked={isWaiting} onClick={onCancel}>
        الغي
      </Button>
    </li>
  )
}
//// components/BookVisit.tsx
import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { cleanPhone, type Draft, type Status } from '../booking'
import { aheadOf, type DeskData } from '../queue'
import { sendBooking } from '../server'
import type { loadSlots } from '../slots'
import { useWizard, useWizardDispatch } from '../wizardContext'
import BookedTicket from './BookedTicket'
import WizardPanel from './WizardPanel'

type BookVisitProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
  send?: typeof sendBooking
  load?: typeof loadSlots
}

type Booked = { number: number; day: number; draft: Draft }

export default function BookVisit({ desks, onDeskChange, send = sendBooking, load }: BookVisitProps) {
  const { draft } = useWizard()
  const dispatch = useWizardDispatch()
  const [isSending, setIsSending] = useState(false)
  const [failedDraft, setFailedDraft] = useState<Draft | null>(null)
  const [booked, setBooked] = useState<Booked | null>(null)

  const titleRef = useRef<HTMLHeadingElement>(null)

  let status: Status = 'typing'
  if (failedDraft === draft) status = 'failed' // أي تعديل بيعمل draft جديدة، فالرسالة بتروح لوحدها
  if (isSending) status = 'sending'

  async function handleSend() {
    setIsSending(true)
    try {
      const { number, day } = await send(draft)
      const patient = { name: draft.name.trim(), phone: cleanPhone(draft.phone) }
      onDeskChange(draft.branchId, (old) => ({
        ...old,
        queue: [...old.queue, { number, service: draft.service, hour: null, hasArrived: false, patient }],
      }))
      setBooked({ number, day, draft })
      dispatch({ type: 'booked' }) // الحجز تم: بياناته متفضلش على الجهاز
    } catch {
      setFailedDraft(draft)
    }
    setIsSending(false)
  }

  function handleAgain({ name, phone }: Draft) {
    flushSync(() => {
      setBooked(null)
      dispatch({ type: 'restarted', name, phone })
    })
    titleRef.current?.focus() // الزرار اختفى
  }

  if (booked) {
    const { number, day, draft: visit } = booked
    const ahead = aheadOf(desks[visit.branchId], day, number)
    return <BookedTicket answer={{ number, ahead }} draft={visit} onAgain={() => handleAgain(visit)} />
  }

  return <WizardPanel desks={desks} status={status} titleRef={titleRef} onSend={handleSend} load={load} />
}
//// components/BranchCard.tsx
import { hourText } from '../format'

type BranchCardProps = {
  name: string
  kind: string
  area: string
  from: number
  to: number
  booked: number
  slots: number
}

function slotsText(free: number) {
  if (free === 0) return 'اتملى النهارده'
  if (free === 1) return 'فاضل ميعاد واحد'
  if (free === 2) return 'فاضل ميعادين'
  return 'فاضل ' + free + (free <= 10 ? ' مواعيد' : ' ميعاد')
}

export default function BranchCard({ name, kind, area, from, to, booked, slots }: BranchCardProps) {
  const free = slots - booked
  return (
    <article className={free === 0 ? 'branch full' : 'branch'}>
      <p className="kind">
        {kind} · {area}
      </p>
      <h3>{name}</h3>
      <p className="hours">
        {hourText(from)} لـ {hourText(to)}
      </p>
      <div className="track">
        <div className="fill" style={{ width: (booked / slots) * 100 + '%' }} />
      </div>
      <p className="free">{slotsText(free)}</p>
    </article>
  )
}
//// components/BranchNotes.tsx
import { useState } from 'react'
import LongField from '../ui/LongField'

type BranchNotesProps = { branchId: string; name: string }

export default function BranchNotes({ branchId, name }: BranchNotesProps) {
  const [notes, setNotes] = useState<Record<string, string>>({})

  return (
    <div className="notes">
      <LongField
        label={'ملحوظات ' + name}
        hint="بتفضل بعد «يوم جديد»، وبتروح مع refresh"
        rows={3}
        value={notes[branchId] ?? ''}
        onChange={(value) => setNotes({ ...notes, [branchId]: value })}
      />
    </div>
  )
}
//// components/BranchOption.tsx
import { peopleText } from '../queue'

type BranchOptionProps = {
  name: string
  about: string
  ahead: number
  isFull: boolean
  isSelected: boolean
  onSelect: () => void
}

export default function BranchOption({ name, about, ahead, isFull, isSelected, onSelect }: BranchOptionProps) {
  return (
    <li>
      <button type="button" className="option" disabled={isFull} aria-pressed={isSelected} onClick={onSelect}>
        <strong>{name}</strong>
        <span>{isFull ? 'اتملى النهارده' : 'قدّامك ' + peopleText(ahead)}</span>
        <small>{about}</small>
      </button>
    </li>
  )
}
//// components/BranchPicker.tsx
import { useState } from 'react'
import { branches } from '../data'
import { simplify } from '../format'
import { lineOf, type DeskData } from '../queue'
import BranchOption from './BranchOption'

type BranchPickerProps = {
  desks: Record<string, DeskData>
  selectedId: string
  onSelect: (id: string) => void
}

export default function BranchPicker({ desks, selectedId, onSelect }: BranchPickerProps) {
  const [search, setSearch] = useState('')
  const [onlyOpen, setOnlyOpen] = useState(false)

  const shown = branches.filter((b) => {
    const isFound = simplify(b.name + ' ' + b.kind + ' ' + b.area).includes(simplify(search))
    return isFound && (!onlyOpen || b.booked < b.slots)
  })

  return (
    <fieldset className="picker">
      <legend>اختار فرع قريب</legend>
      <input
        type="search"
        aria-label="دوّر على فرع"
        placeholder="اسم، أو منطقة، أو تخصص"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <label>
        <input type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} /> اللي فيه مكان بس
      </label>
      {shown.length === 0 && <p className="empty">مفيش فرع بالكلام ده.</p>}
      <ul>
        {shown.map((b) => (
          <BranchOption
            key={b.id}
            name={b.name}
            about={b.kind + '، ' + b.area}
            ahead={lineOf(desks[b.id]).length}
            isFull={b.booked === b.slots}
            isSelected={b.id === selectedId}
            onSelect={() => onSelect(b.id)}
          />
        ))}
      </ul>
    </fieldset>
  )
}
//// components/BranchStep.tsx
import { findErrors } from '../booking'
import type { DeskData } from '../queue'
import { hasSlotsServer, type loadSlots, type Slot } from '../slots'
import { useWizard, useWizardDispatch } from '../wizardContext'
import BranchPicker from './BranchPicker'
import SlotSearch from './SlotSearch'

type BranchStepProps = {
  desks: Record<string, DeskData>
  onPickSlot: (slot: Slot) => void
  load?: typeof loadSlots
}

export default function BranchStep({ desks, onPickSlot, load }: BranchStepProps) {
  const { draft, hasTried } = useWizard()
  const dispatch = useWizardDispatch()
  const error = findErrors(draft).branchId

  return (
    <>
      {error && draft.branchId !== '' && <p className="error">الفرع اللي كنت مختاره مبقاش متاح. اختار غيره.</p>}
      <BranchPicker
        desks={desks}
        selectedId={draft.branchId}
        onSelect={(branchId) => dispatch({ type: 'branch_picked', branchId })}
      />
      {hasSlotsServer && <SlotSearch onPick={onPickSlot} load={load} />}
      {hasTried && error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </>
  )
}
//// components/Chat.tsx
import { useRef, useState } from 'react'
import type { beep } from '../beep'
import { sendMessage, type openChat, type Reply } from '../chat'
import Button from '../ui/Button'
import ErrorBoundary from '../ui/ErrorBoundary'
import ChatRoom from './ChatRoom'

type ChatProps = {
  branchId: string
  branchName: string
  isShown: boolean
  connect?: typeof openChat
  send?: typeof sendMessage
  play?: typeof beep
}

export default function Chat({ branchId, branchName, isShown, connect, send = sendMessage, play }: ChatProps) {
  const [isMuted, setIsMuted] = useState(false)
  const [isDark, setIsDark] = useState(false)
  const [replies, setReplies] = useState<Reply[]>([]) // في السكة أو وقعت، لكل الفروع
  const lastIdRef = useRef(0)

  async function deliver(reply: Reply) {
    setReplies((all) => [...all.filter((r) => r.id !== reply.id), reply])
    try {
      const message = await send(reply.branchId, reply.text)
      setReplies((all) => all.filter((r) => r.id !== reply.id))
      return message
    } catch {
      setReplies((all) => all.map((r) => (r.id === reply.id ? { ...r, hasFailed: true } : r)))
      return null
    }
  }

  function handleSend(text: string) {
    lastIdRef.current += 1
    return deliver({ id: lastIdRef.current, branchId, branchName, text, hasFailed: false })
  }

  return (
    <section className={isDark ? 'chat dark' : 'chat'} aria-label={'شات ' + branchName}>
      <div className="chat-head">
        <h2>شات {branchName}</h2>
        <Button aria-pressed={isMuted} onClick={() => setIsMuted(!isMuted)}>
          اكتم
        </Button>
        <Button aria-pressed={isDark} onClick={() => setIsDark(!isDark)}>
          ليلي
        </Button>
      </div>
      {isShown && (
        <ErrorBoundary key={branchId} title={'شات ' + branchName}>
          <ChatRoom
            branchId={branchId}
            isMuted={isMuted}
            replies={replies}
            onSend={handleSend}
            onResend={(reply) => deliver({ ...reply, hasFailed: false })}
            connect={connect}
            play={play}
          />
        </ErrorBoundary>
      )}
    </section>
  )
}
//// components/ChatForm.tsx
import { useState, type SubmitEvent } from 'react'
import Button from '../ui/Button'

export default function ChatForm({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState('')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (text.trim() === '') return
    onSend(text.trim())
    setText('')
  }

  return (
    <form className="chat-form" onSubmit={handleSubmit}>
      <input
        aria-label="رسالة"
        placeholder="اكتب رد"
        maxLength={500}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button type="submit" look="strong">
        ابعت
      </Button>
    </form>
  )
}
//// components/ChatRoom.tsx
import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { beep } from '../beep'
import { addMessage, desk, openChat, type Line, type Message, type Reply } from '../chat'
import Button from '../ui/Button'
import ChatForm from './ChatForm'
import MessageRow from './MessageRow'

type ChatRoomProps = {
  branchId: string
  isMuted: boolean
  replies: Reply[]
  onSend: (text: string) => Promise<Message | null>
  onResend: (reply: Reply) => Promise<Message | null>
  connect?: typeof openChat
  play?: typeof beep
}

const lineText: Record<Line, string> = { connecting: 'بيوصّل…', open: 'متصل', lost: 'الخط اتقطع' }

export default function ChatRoom(props: ChatRoomProps) {
  const { branchId, isMuted, replies, onSend, onResend, connect = openChat, play = beep } = props
  const [messages, setMessages] = useState<Message[] | null>(null) // null: القديم لسه موصلش
  const [line, setLine] = useState<Line>('connecting')
  const [attempt, setAttempt] = useState(1)
  const [hasUnseen, setHasUnseen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLParagraphElement>(null)
  const isAtEndRef = useRef(true)

  const onArrive = useEffectEvent((message: Message) => {
    if (message.from !== desk && !isMuted) play()
    if (!isAtEndRef.current) setHasUnseen(true)
  })

  const onHistory = useEffectEvent((all: Message[]) => {
    const hasMissed = messages !== null && all.length > messages.length // كلام وصل والخط مقطوع
    if (hasMissed && !isAtEndRef.current) setHasUnseen(true)
    setMessages(all)
  })

  useEffect(() => {
    return connect(branchId, {
      onHistory: (all) => onHistory(all),
      onMessage: (message) => {
        setMessages((old) => addMessage(old, message))
        onArrive(message)
      },
      onLine: setLine,
    })
  }, [branchId, attempt, connect])

  useLayoutEffect(() => {
    const box = boxRef.current
    if (box && isAtEndRef.current) box.scrollTop = box.scrollHeight
  }, [messages])

  function handleScroll() {
    const box = boxRef.current
    if (!box) return
    isAtEndRef.current = box.scrollHeight - box.scrollTop - box.clientHeight < 40
    if (isAtEndRef.current) setHasUnseen(false)
  }

  function goToEnd() {
    const box = boxRef.current
    if (!box) return
    isAtEndRef.current = true
    box.scrollTop = box.scrollHeight
  }

  function handleShowNew() {
    goToEnd()
    boxRef.current?.focus() // الزرار هيختفي
  }

  function handleRetry() {
    setLine('connecting')
    setAttempt(attempt + 1)
    lineRef.current?.focus() // الزرار هيختفي
  }

  async function handleSend(text: string) {
    goToEnd()
    const message = await onSend(text)
    if (message) setMessages((old) => addMessage(old, message)) // الخط ممكن يكون ميت
  }

  async function handleResend(reply: Reply) {
    handleShowNew()
    const message = await onResend(reply)
    if (message && reply.branchId === branchId) setMessages((old) => addMessage(old, message))
  }

  return (
    <>
      <div className="filters">
        <p role="status" tabIndex={-1} ref={lineRef} className={line === 'lost' ? 'error' : undefined}>
          {lineText[line]}
        </p>
        {line === 'lost' && <Button onClick={handleRetry}>وصّل تاني</Button>}
      </div>
      {messages && (
        <div className="messages" role="log" aria-label="الرسايل" tabIndex={0} ref={boxRef} onScroll={handleScroll}>
          <ol>
            {messages.map((m) => (
              <MessageRow key={m.id} message={m} />
            ))}
          </ol>
        </div>
      )}
      {hasUnseen && (
        <Button look="strong" onClick={handleShowNew}>
          رسايل جديدة ↓
        </Button>
      )}
      {replies.map((r) => (
        <p key={r.id} className="reply">
          ردّك على {r.branchName}: «{r.text}»{' '}
          {r.hasFailed ? (
            <>
              <b className="error" role="alert">
                موصلش.
              </b>{' '}
              <Button onClick={() => handleResend(r)}>ابعت تاني</Button>
            </>
          ) : (
            'بيتبعت…'
          )}
        </p>
      ))}
      <ChatForm onSend={handleSend} />
    </>
  )
}
//// components/DayBoard.tsx
import { useRef, useState, type DragEvent, type KeyboardEvent, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { moveTo } from '../board'
import { hourText } from '../format'
import { lineOf, rowKey, type Booking, type DeskData } from '../queue'
import HourRow from './HourRow'
import VisitCard from './VisitCard'

type DayBoardProps = {
  branchId: string
  hours: number[]
  desk: DeskData
  held?: Booking[] // بيتلغوا: ساعتهم لسه محجوزة، ومبيتنقلوش
  onChange: (change: (desk: DeskData) => DeskData) => void
}

const titleOf = (hour: number | null) => (hour === null ? 'من غير ميعاد' : hourText(hour))

export default function DayBoard({ branchId, hours, desk, held = [], onChange }: DayBoardProps) {
  const [picked, setPicked] = useState<{ number: number; isMoving: boolean } | null>(null)
  const tableRef = useRef<HTMLTableElement>(null)

  const booking = desk.queue.find((b) => b.number === picked?.number && !held.includes(b))
  const moving = picked?.isMoving ? booking : undefined
  const typeOf = (number?: number) => 'application/x-dork-' + branchId + '-' + number

  const rows = [null, ...hours]
  const canGo = (hour: number | null) => moving !== undefined && moveTo(desk, moving.number, hour) !== desk
  const stops = () => [...(tableRef.current?.querySelectorAll<HTMLElement>('[data-stop]') ?? [])]
  const buttonOf = (number: number) => tableRef.current?.querySelector<HTMLElement>($__bt[data-number="$__{number}"]$__bt)

  function handlePick(number: number) {
    if (moving?.number === number) return setPicked(null)
    flushSync(() => setPicked({ number, isMoving: true }))
    const list = stops()
    const i = list.findIndex((stop) => stop === buttonOf(number))
    const next = list[i + 1] ?? list[i - 1]
    next?.focus()
  }

  function handleDragStart(e: DragEvent, number: number) {
    e.dataTransfer.setData(typeOf(number), String(number))
    e.dataTransfer.effectAllowed = 'move'
    setPicked({ number, isMoving: true })
  }

  function handlePlace(hour: number | null) {
    if (!moving) return
    const { number } = moving
    flushSync(() => {
      onChange((old) => moveTo(old, number, hour))
      setPicked({ number, isMoving: false })
    })
    buttonOf(number)?.focus({ preventScroll: true })
  }

  // تاني دوسة في دبل كليك: الصفوف ممكن تكون طلعت، فوقعت بره الحجز وخدت المؤشر معاها
  function handleClick(e: MouseEvent) {
    if (e.detail > 1 && picked) buttonOf(picked.number)?.focus({ preventScroll: true })
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (!moving) return
    if (e.key === 'Escape') {
      setPicked(null)
      buttonOf(moving.number)?.focus()
      return
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    const list = stops()
    const i = list.findIndex((stop) => stop === e.target)
    if (step === undefined || i === -1) return
    e.preventDefault()
    list[i + step]?.focus()
  }

  return (
    <section
      className="board"
      aria-label="مواعيد النهارده"
      tabIndex={-1}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <h2>مواعيد النهارده</h2>
      <p role="status">
        {!picked?.isMoving && !booking && 'اسحب الحجز على ميعاده، أو دوس «انقل».'}
        {picked?.isMoving && !booking && 'الحجز ده اتنادى أو اتلغى.'}
        {moving && (
          <>
            حجز <bdi>{moving.patient.name}</bdi>: {rows.some(canGo) ? 'اختار ميعاد فاضي، أو Esc.' : 'مفيش ميعاد فاضي.'}
          </>
        )}
        {!picked?.isMoving && booking && (
          <>
            حجز <bdi>{booking.patient.name}</bdi> بقى {titleOf(booking.hour)}.
          </>
        )}
      </p>
      <table ref={tableRef}>
        <tbody>
          {rows.map((hour) => (
            <HourRow
              key={hour}
              title={titleOf(hour)}
              dragType={typeOf(moving?.number)}
              target={canGo(hour) ? 'حط ' + moving?.patient.name + ' في «' + titleOf(hour) + '»' : null}
              onPlace={() => handlePlace(hour)}
            >
              {lineOf(desk)
                .filter((b) => b.hour === hour)
                .map((b) => (
                  <VisitCard
                    key={rowKey(b)}
                    booking={b}
                    isInside={b === desk.current}
                    isUnsaved={b.number === 0 || held.includes(b)}
                    isMoving={b === moving}
                    onDragStart={(e) => handleDragStart(e, b.number)}
                    onDragEnd={() => setPicked(null)}
                    onPick={() => handlePick(b.number)}
                  />
                ))}
            </HourRow>
          ))}
        </tbody>
      </table>
    </section>
  )
}
//// components/Desk.tsx
import { useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { timeText } from '../format'
import { applyOp, type Op } from '../ops'
import { callNext, peopleText, rowKey, type Booking, type DeskData } from '../queue'
import Button from '../ui/Button'
import ConfirmDialog from '../ui/ConfirmDialog'
import Dialog from '../ui/Dialog'
import BookingForm from './BookingForm'
import BookingRow from './BookingRow'
import DayBoard from './DayBoard'
import EditPatient from './EditPatient'
import Ticket from './Ticket'

const filters = [
  { id: 'all', label: 'الكل' },
  { id: 'arrived', label: 'وصلوا' },
  { id: 'missing', label: 'لسه' },
]

type DeskProps = {
  branchId: string
  services: string[]
  hours: number[]
  saved: DeskData // اللي السيرفر قبله
  desk: DeskData // وفوقه اللي لسه في السكة
  sending: Op[]
  lost: Op[]
  onChange: (change: (desk: DeskData) => DeskData) => void
  onRun: (op: Op) => void
  children?: ReactNode // تحت التذكرة
}

export default function Desk(props: DeskProps) {
  const { branchId, services, hours, saved, desk, sending, lost, onChange, onRun, children } = props
  const [filter, setFilter] = useState('all')
  const [startedAt] = useState(() => new Date())
  const [editing, setEditing] = useState<Booking | null>(null)
  const [canceling, setCanceling] = useState<Booking | null>(null)
  const countRef = useRef<HTMLParagraphElement>(null)

  const { queue, current } = desk
  const arrived = queue.filter((b) => b.hasArrived)
  const missing = queue.filter((b) => !b.hasArrived)
  const lists = [queue, arrived, missing]
  const shown = lists[filters.findIndex((f) => f.id === filter)]

  const at = { branchId, day: desk.day }
  const isAbout = (b: Booking) => (op: Op) => rowKey(op.booking) === rowKey(b)
  // الحجز اللي رده ضاع سطره مكانه، بس مبيتعدّش: محدش يعرف هو اتسجّل ولا لأ
  const unsent = lost.filter((op) => op.booking.number === 0)
  const all = unsent.map((op): Op => ({ ...op, type: 'booked' })).reduce(applyOp, desk).queue
  const visible = all.filter((b) => shown.includes(b) || !queue.includes(b))
  // بيتلغي وله ميعاد: الميعاد مبيفضاش في اللوحة غير لما السيرفر يوافق
  const held = saved.queue.filter((b) => b.hour !== null && !queue.some((q) => rowKey(q) === rowKey(b)))

  function changeQueue(change: (queue: Booking[]) => Booking[]) {
    onChange((old) => ({ ...old, queue: change(old.queue) }))
  }

  function handleBook(service: string, name: string, phone: string) {
    const id = crypto.randomUUID()
    const ahead = all.map(rowKey)
    const booking = { id, number: 0, ahead, service, hour: null, hasArrived: false, patient: { name, phone } }
    onRun({ ...at, type: 'booked', booking })
  }

  // نفس العملية اللي ردها ضاع: حجز أو إلغاء
  function handleResend(op?: Op) {
    if (!op) return
    flushSync(() => onRun(op))
    if (op.type === 'canceled' || filter === 'arrived') countRef.current?.focus() // السطر مشي من القايمة
  }

  function handleArrive(number: number) {
    flushSync(() => {
      changeQueue((old) => old.map((b) => (b.number === number ? { ...b, hasArrived: !b.hasArrived } : b)))
    })
    if (filter !== 'all') countRef.current?.focus() // السطر راح للقايمة التانية
  }

  function handleDelay(booking: Booking) {
    const after = queue[queue.indexOf(booking) + 1].number
    onRun({ ...at, type: 'delayed', booking, after })
  }

  function handleSave(name: string, phone: string) {
    changeQueue((old) => old.map((b) => (b.number === editing?.number ? { ...b, patient: { name, phone } } : b)))
    setEditing(null)
  }

  function handleCancel() {
    if (!canceling) return
    flushSync(() => {
      onRun({ ...at, type: 'canceled', booking: canceling })
      setCanceling(null)
    })
    countRef.current?.focus() // زرار «الغي» راح مع السطر
  }

  return (
    <section className="desk" aria-label="الطابور">
      <p className="section-note">اليوم بدأ {timeText(startedAt)}</p>

      <div className="desk-top">
        <div className="now">
          {current ? (
            <Ticket number={current.number} ahead={0} place={current.patient.name} service={current.service} />
          ) : (
            <p className="empty">لسه محدش اتنادى</p>
          )}
          <Button
            look="strong"
            isBlocked={arrived.length === 0}
            onClick={() => onChange((old) => callNext(old, arrived[0].number))}
          >
            نادي اللي بعده
          </Button>
          {queue.length > 0 && arrived.length === 0 && <p>مفيش حد وصل. علّم «وصل» الأول.</p>}
        </div>
        <BookingForm services={services} onBook={handleBook} />
      </div>

      {children}

      <div className="filters">
        {filters.map((f, i) => (
          <Button key={f.id} aria-pressed={f.id === filter} onClick={() => setFilter(f.id)}>
            {f.label} ({lists[i].length})
          </Button>
        ))}
        <p role="status" tabIndex={-1} ref={countRef}>
          في الطابور: {peopleText(queue.length)}
          {sending.length > 0 && '، وبيتسجّل…'}
        </p>
      </div>

      {all.length === 0 && <p className="empty">مفيش حجوزات. اليوم فاضي، احجز أول واحد من فوق.</p>}
      {all.length > 0 && visible.length === 0 && <p className="empty">مفيش حد في القايمة دي.</p>}

      <ol className="queue">
        {visible.map((b) => (
          <BookingRow
            key={rowKey(b)}
            booking={b}
            canDelay={filter === 'all' && b.number !== 0 && !!queue[queue.indexOf(b) + 1]?.number}
            isSending={sending.some(isAbout(b))}
            lost={lost.find(isAbout(b))?.type}
            onArrive={() => handleArrive(b.number)}
            onDelay={() => handleDelay(b)}
            onEdit={() => setEditing(b)}
            onCancel={() => setCanceling(b)}
            onResend={() => handleResend(lost.find(isAbout(b)))}
          />
        ))}
      </ol>

      <DayBoard
        branchId={branchId}
        hours={hours}
        desk={{ ...desk, queue: [...all, ...held] }}
        held={held}
        onChange={onChange}
      />

      <Dialog open={editing !== null} onClose={() => setEditing(null)} title={'بيانات حجز رقم ' + editing?.number}>
        {editing && <EditPatient patient={editing.patient} onSave={handleSave} onCancel={() => setEditing(null)} />}
      </Dialog>
      <ConfirmDialog
        open={canceling !== null}
        title={
          <>
            نلغي حجز <bdi>{canceling?.patient.name}</bdi>؟
          </>
        }
        confirmText="الغي الحجز"
        onConfirm={handleCancel}
        onClose={() => setCanceling(null)}
      >
        {canceling?.number !== 0 && 'رقم ' + canceling?.number + '، '}
        {canceling?.service}. لو رجع، هياخد رقم جديد في آخر الطابور.
      </ConfirmDialog>
    </section>
  )
}
//// components/EditPatient.tsx
import { useRef, useState, type SubmitEvent } from 'react'
import { flushSync } from 'react-dom'
import type { Booking } from '../queue'
import Button from '../ui/Button'
import { ignoreHeldEnter } from '../ui/held'
import TextField from '../ui/TextField'

type EditPatientProps = {
  patient: Booking['patient']
  onSave: (name: string, phone: string) => void
  onCancel: () => void
}

export default function EditPatient({ patient, onSave, onCancel }: EditPatientProps) {
  const [name, setName] = useState(patient.name)
  const [phone, setPhone] = useState(patient.phone)
  const [hasTried, setHasTried] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const isNameMissing = name.trim() === ''

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!isNameMissing) return onSave(name.trim(), phone.trim())
    flushSync(() => setHasTried(true))
    nameRef.current?.focus()
  }

  return (
    <form className="edit" onSubmit={handleSubmit} onKeyDown={ignoreHeldEnter}>
      <TextField
        label="الاسم"
        ref={nameRef}
        value={name}
        onChange={setName}
        error={hasTried && isNameMissing ? 'اكتب الاسم الأول' : undefined}
      />
      <TextField label="الموبايل (مش لازم)" type="tel" value={phone} onChange={setPhone} />
      <div className="filters">
        <Button type="submit" look="strong">
          احفظ
        </Button>
        <Button onClick={onCancel}>سيبه</Button>
      </div>
    </form>
  )
}
//// components/Footer.tsx
import Button from '../ui/Button'
import type { Page } from './Header'

type FooterProps = { onOpen: (page: Page) => void; onPrepare: (page: Page) => void }

const links: { page: Page; text: string }[] = [
  { page: 'states', text: 'حالات الفورم' },
  { page: 'ui', text: 'معرض المكونات' },
]

export default function Footer({ onOpen, onPrepare }: FooterProps) {
  return (
    <footer className="bottom">
      <p>دورك مشروع تعليمي. العيادات والصالونات والأسعار هنا مخترعة.</p>
      <div className="filters">
        {links.map(({ page, text }) => (
          <Button
            key={page}
            onPointerEnter={() => onPrepare(page)}
            onFocus={() => onPrepare(page)}
            onClick={() => onOpen(page)}
          >
            {text}
          </Button>
        ))}
      </div>
    </footer>
  )
}
//// components/Header.tsx
import Button from '../ui/Button'
import Logo from './Logo'

export type Page = 'site' | 'desk' | 'states' | 'ui'

type HeaderProps = { page: Page; onOpen: (page: Page) => void; onPrepare: (page: Page) => void }

export default function Header({ page, onOpen, onPrepare }: HeaderProps) {
  const isSite = page === 'site'
  const next = isSite ? 'desk' : 'site'

  return (
    <header className="top">
      <p className="brand">
        <Logo /> دورك
      </p>
      <nav aria-label="أقسام الصفحة">
        {isSite && (
          <>
            <a href="#how">بيشتغل إزاي</a>
            <a href="#services">الخدمات</a>
            <a href="#branches">الفروع</a>
            <a href="#book">احجز</a>
          </>
        )}
        <Button onPointerEnter={() => onPrepare(next)} onFocus={() => onPrepare(next)} onClick={() => onOpen(next)}>
          {isSite ? 'شاشة الاستقبال' : 'ارجع للموقع'}
        </Button>
      </nav>
    </header>
  )
}
//// components/HourRow.tsx
import { useState, type DragEvent, type ReactNode } from 'react'
import Button from '../ui/Button'

type HourRowProps = {
  title: string
  dragType: string
  target: string | null // اسم زرار «هنا». null: الصف ده مش بيستقبل
  onPlace: () => void
  children: ReactNode
}

export default function HourRow({ title, dragType, target, onPlace, children }: HourRowProps) {
  const [isOver, setIsOver] = useState(false)

  function handleDragOver(e: DragEvent) {
    if (target === null || !e.dataTransfer.types.includes(dragType)) return
    e.preventDefault()
    setIsOver(true)
  }

  function handleDragLeave(e: DragEvent) {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsOver(false)
  }

  function handleDrop(e: DragEvent) {
    e.preventDefault()
    setIsOver(false)
    onPlace()
  }

  let look = ''
  if (target !== null) look = isOver ? 'free over' : 'free'

  return (
    <tr className={look} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
      <th scope="row">{title}</th>
      <td>
        {children}
        {target !== null && (
          <Button data-stop aria-label={target} onClick={onPlace}>
            هنا
          </Button>
        )}
      </td>
    </tr>
  )
}
//// components/Landing.tsx
import { branches, services } from '../data'
import type { DeskData } from '../queue'
import BookVisit from './BookVisit'
import BranchCard from './BranchCard'
import Section from './Section'
import ServiceCard from './ServiceCard'
import Step from './Step'
import Ticket from './Ticket'
import WizardProvider from './WizardProvider'

type LandingProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
}

export default function Landing({ desks, onDeskChange }: LandingProps) {
  return (
    <>
      <section className="hero">
        <div>
          <h1>استنى دورك في البيت، مش في العيادة</h1>
          <p>دورك بيحجزلك رقم في عيادة أو صالون، ويوريك قدّامك كام واحد لحد ما تنزل.</p>
          <a className="cta" href="#book">
            احجز دورك
          </a>
        </div>
        <Ticket label="مثال: تذكرة رقم 27" number={27} ahead={3} place="عيادة النخيل" service="كشف" />
      </section>

      <Section id="how" title="بيشتغل إزاي">
        <ol className="steps">
          <Step title="اختار الفرع والخدمة">بتشوف السعر والمدة قبل ما تحجز.</Step>
          <Step title="خد رقمك">الرقم بيتحجز ليك من غير تليفونات.</Step>
          <Step title="انزل لما يقرب">بنقولك قدّامك كام، فمتستناش هناك.</Step>
        </ol>
      </Section>

      <Section id="services" title="خدمات بتتحجز كتير" note="الأسعار بتختلف من فرع لفرع">
        <div className="grid">
          {services.map((s) => (
            <ServiceCard key={s.id} name={s.name} minutes={s.minutes} price={s.price} popular={s.isPopular}>
              {s.about}
            </ServiceCard>
          ))}
        </div>
      </Section>

      <Section id="branches" title="الفروع">
        <div className="grid">
          {branches.map(({ id, ...branch }) => (
            <BranchCard key={id} {...branch} />
          ))}
        </div>
      </Section>

      <Section id="book" title="احجز دورك" note="4 خطوات. ولو قفلت الصفحة، هتكمّل من مكانك.">
        <WizardProvider>
          <BookVisit desks={desks} onDeskChange={onDeskChange} />
        </WizardProvider>
      </Section>
    </>
  )
}
//// components/Logo.tsx
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path fill="#ffc247" d="M4 6h24v7a3 3 0 0 0 0 6v7H4v-7a3 3 0 0 0 0-6z" />
      <path fill="none" stroke="#17323a" strokeWidth="2.6" strokeLinecap="round" d="M12 12v8M17 12v8M22 12v8" />
    </svg>
  )
}
//// components/MessageRow.tsx
import { memo } from 'react'
import { desk, type Message } from '../chat'
import { timeText } from '../format'

function MessageRow({ message }: { message: Message }) {
  const { from, text, at } = message
  return (
    <li className={from === desk ? 'mine' : undefined}>
      <b>{from}</b> <time dateTime={at}>{timeText(new Date(at))}</time>
      <p dir="auto">{text}</p>
    </li>
  )
}

export default memo(MessageRow)
//// components/NewDay.tsx
import { useState } from 'react'
import { peopleText } from '../queue'
import Button from '../ui/Button'
import ConfirmDialog from '../ui/ConfirmDialog'

type NewDayProps = { branchName: string; waiting: number; onStart: () => void }

export default function NewDay({ branchName, waiting, onStart }: NewDayProps) {
  const [isAsking, setIsAsking] = useState(false)

  function handleConfirm() {
    setIsAsking(false)
    onStart()
  }

  return (
    <>
      <Button onClick={() => setIsAsking(true)}>ابدأ يوم جديد</Button>
      <ConfirmDialog
        open={isAsking}
        title={'يوم جديد في ' + branchName + '؟'}
        confirmText="امسح وابدأ"
        onConfirm={handleConfirm}
        onClose={() => setIsAsking(false)}
      >
        الطابور هيتمسح (فيه {peopleText(waiting)})، والأرقام هتبدأ من 1. مفيش رجوع.
      </ConfirmDialog>
    </>
  )
}
//// components/PageSlot.tsx
import { Activity, Suspense, useState, type ReactNode } from 'react'
import ErrorBoundary from '../ui/ErrorBoundary'

export type Stage = 'ready' | 'opened' // حد قرّب من زرارها، أو فتحها

type PageSlotProps = {
  title: string
  stage?: Stage
  isShown: boolean
  onRetry: () => void
  children: ReactNode
}

export default function PageSlot({ title, stage, isShown, onRetry, children }: PageSlotProps) {
  const [retries, setRetries] = useState(0)
  if (!stage) return null

  function handleRetry() {
    setRetries(retries + 1)
    onRetry()
  }

  return (
    <Activity mode={stage === 'opened' ? 'visible' : 'hidden'}>
      <div hidden={!isShown}>
        <ErrorBoundary title={title} onRetry={handleRetry} canReload={retries > 0}>
          <Suspense
            fallback={
              <p role="status" className="page-wait">
                بيفتح {title}…
              </p>
            }
          >
            {children}
          </Suspense>
        </ErrorBoundary>
      </div>
    </Activity>
  )
}
//// components/PersonStep.tsx
import { findErrors } from '../booking'
import LongField from '../ui/LongField'
import TextField from '../ui/TextField'
import { useWizard, useWizardDispatch } from '../wizardContext'

export default function PersonStep() {
  const { draft, hasTried } = useWizard()
  const dispatch = useWizardDispatch()
  const errors = hasTried ? findErrors(draft) : {}

  return (
    <>
      <TextField
        label="الاسم"
        name="name"
        value={draft.name}
        onChange={(value) => dispatch({ type: 'field_changed', field: 'name', value })}
        error={errors.name}
        autoComplete="name"
      />
      <TextField
        label="الموبايل"
        name="phone"
        type="tel"
        value={draft.phone}
        onChange={(value) => dispatch({ type: 'field_changed', field: 'phone', value })}
        error={errors.phone}
        hint="هنكلمك عليه لما دورك يقرّب"
        autoComplete="tel"
      />
      <LongField
        label="ملحوظة (مش لازم)"
        name="note"
        value={draft.note}
        onChange={(value) => dispatch({ type: 'field_changed', field: 'note', value })}
      />
    </>
  )
}
//// components/Reception.tsx
import { useState } from 'react'
import { hoursOf } from '../board'
import { branches, deskServices } from '../data'
import DeskFile from '../patients/DeskFile'
import { forgetAll } from '../patients/files'
import type { DeskData } from '../queue'
import { restartNumbers, type sendOp } from '../server'
import { hasSlotsServer } from '../slots'
import ErrorBoundary from '../ui/ErrorBoundary'
import { Tab, TabList, TabPanel, Tabs } from '../ui/Tabs'
import { useDeskOps, type ChangeDesk } from '../useDeskOps'
import BranchNotes from './BranchNotes'
import Chat from './Chat'
import Desk from './Desk'
import NewDay from './NewDay'

type ReceptionProps = {
  isShown: boolean
  desks: Record<string, DeskData>
  onDeskChange: ChangeDesk
  send?: typeof sendOp
}

export default function Reception({ isShown, desks, onDeskChange, send }: ReceptionProps) {
  const { view, run } = useDeskOps(desks, onDeskChange, send)
  const [openId, setOpenId] = useState(branches[0].id)
  const openBranch = branches.find((b) => b.id === openId) ?? branches[0]

  function handleNewDay(id: string) {
    const day = restartNumbers(id)
    forgetAll() // ملفات امبارح متفضلش على الجهاز
    onDeskChange(id, () => ({ day, queue: [], current: null }))
  }

  return (
    <div className="reception">
      <Tabs value={openId} onValueChange={setOpenId}>
        <TabList label="الفروع">
          {branches.map((b) => (
            <Tab key={b.id} value={b.id}>
              {b.name} ({view(b.id).desk.queue.length})
            </Tab>
          ))}
        </TabList>

        {branches.map((b) => (
          <TabPanel key={b.id} value={b.id}>
            <div className="desk-head">
              <h1>استقبال {b.name}</h1>
              <NewDay branchName={b.name} waiting={view(b.id).desk.queue.length} onStart={() => handleNewDay(b.id)} />
            </div>
            <ErrorBoundary key={desks[b.id].day} title={'طابور ' + b.name}>
              <Desk
                branchId={b.id}
                services={deskServices[b.id]}
                hours={hoursOf(b)}
                saved={desks[b.id]}
                {...view(b.id)}
                onChange={(change) => onDeskChange(b.id, change)}
                onRun={run}
              >
                {b.id === openBranch.id && <DeskFile desk={view(b.id).desk} />}
              </Desk>
            </ErrorBoundary>
          </TabPanel>
        ))}
      </Tabs>

      {hasSlotsServer && <Chat branchId={openBranch.id} branchName={openBranch.name} isShown={isShown} />}

      <BranchNotes branchId={openBranch.id} name={openBranch.name} />
    </div>
  )
}
//// components/ReviewStep.tsx
import { cleanPhone } from '../booking'
import { branches } from '../data'
import { useWizard } from '../wizardContext'

export default function ReviewStep({ onEdit }: { onEdit: (step: number) => void }) {
  const { draft } = useWizard()
  const branch = branches.find((b) => b.id === draft.branchId)
  const rows = [
    { label: 'الفرع', text: branch?.name, step: 1 },
    { label: 'الخدمة', text: draft.service, step: 2 },
    { label: 'الاسم', text: draft.name.trim(), step: 3 },
    { label: 'الموبايل', text: cleanPhone(draft.phone), step: 3 },
    { label: 'ملحوظة', text: draft.note.trim() || 'مفيش', step: 3 },
  ]

  return (
    <dl className="review">
      {rows.map(({ label, text, step }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <bdi>{text}</bdi>
          </dd>
          <button type="button" className="button" aria-label={'عدّل ' + label} onClick={() => onEdit(step)}>
            عدّل
          </button>
        </div>
      ))}
    </dl>
  )
}
//// components/Section.tsx
import type { ReactNode } from 'react'

type SectionProps = { title: string; note?: string; id?: string; children: ReactNode }

export default function Section({ title, note, id, children }: SectionProps) {
  return (
    <section className="section" id={id}>
      <h2>{title}</h2>
      {note ? <p className="section-note">{note}</p> : null}
      {children}
    </section>
  )
}
//// components/ServiceCard.tsx
import type { ReactNode } from 'react'
import { priceText } from '../format'

type ServiceCardProps = {
  name: string
  minutes: number
  price?: number | null
  popular?: boolean
  children: ReactNode
}

export default function ServiceCard({ name, minutes, price, popular = false, children }: ServiceCardProps) {
  return (
    <article className={popular ? 'service popular' : 'service'}>
      {popular ? <span className="flag">الأكتر طلبًا</span> : null}
      <h3>{name}</h3>
      <p className="about">{children}</p>
      <p className="meta">
        <span>{minutes} دقيقة</span>
        <strong>{priceText(price)}</strong>
      </p>
    </article>
  )
}
//// components/ServiceStep.tsx
import { findErrors } from '../booking'
import { deskServices } from '../data'
import SelectField from '../ui/SelectField'
import { useWizard, useWizardDispatch } from '../wizardContext'

export default function ServiceStep() {
  const { draft, hasTried } = useWizard()
  const dispatch = useWizardDispatch()

  return (
    <SelectField
      label="الخدمة"
      name="service"
      placeholder="اختار الخدمة"
      value={draft.service}
      onChange={(value) => dispatch({ type: 'field_changed', field: 'service', value })}
      error={hasTried ? findErrors(draft).service : undefined}
    >
      {deskServices[draft.branchId].map((s) => (
        <option key={s}>{s}</option>
      ))}
    </SelectField>
  )
}
//// components/SlotRow.tsx
import { branches } from '../data'
import { hourText } from '../format'
import type { Slot } from '../slots'

export default function SlotRow({ slot, onPick }: { slot: Slot; onPick: () => void }) {
  const branch = branches.find((b) => b.id === slot.branchId)
  if (!branch) return null

  return (
    <li className="slot">
      <strong>{slot.service}</strong>
      <span>
        {branch.name}، {branch.area}
      </span>
      <span>{slot.hours.map(hourText).join('، ')}</span>
      <button
        type="button"
        className="button"
        aria-label={'اختار ' + slot.service + ' في ' + branch.name}
        onClick={onPick}
      >
        اختار
      </button>
    </li>
  )
}
//// components/SlotSearch.tsx
import { useEffect, useRef, useState } from 'react'
import { simplify } from '../format'
import { loadSlots, type Slot } from '../slots'
import SlotRow from './SlotRow'

type SlotSearchProps = { onPick: (slot: Slot) => void; load?: typeof loadSlots }
type Result = { search: string; slots: Slot[] | null } // null: الطلب وقع

export default function SlotSearch({ onPick, load = loadSlots }: SlotSearchProps) {
  const [text, setText] = useState('')
  const [result, setResult] = useState<Result | null>(null)
  const [attempt, setAttempt] = useState(1)
  const answerRef = useRef<HTMLDivElement>(null)

  const search = simplify(text)
  const slots = result?.search === search ? result.slots : undefined // undefined: مفيش رد على الكلام ده لسه

  useEffect(() => {
    if (search === '') return

    const controller = new AbortController()
    const { signal } = controller

    function save(found: Slot[] | null) {
      if (!signal.aborted) setResult({ search, slots: found })
    }

    const timer = setTimeout(() => {
      load(search, signal).then(save, () => save(null))
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
      setResult(null) // رجع لنفس الكلمة بعد خطأ: يبدأ من «بندوّر…»
    }
  }, [search, attempt, load])

  function handleRetry() {
    setAttempt(attempt + 1)
    answerRef.current?.focus() // الزرار هيختفي، والكيبورد محتاج مكان يقف فيه
  }

  let message = ''
  if (search === '') message = 'اكتب خدمة أو فرع أو منطقة.'
  else if (slots === undefined) message = 'بندوّر…'
  else if (slots?.length === 0) message = 'مفيش ميعاد فاضي لـ «' + text.trim() + '» النهارده.'

  return (
    <fieldset className="picker wide">
      <legend>دوّر على ميعاد فاضي النهارده</legend>
      <input
        type="search"
        aria-label="دوّر على ميعاد"
        placeholder="كشف، أو صبغة، أو المعادي"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="slots" role="group" aria-label="نتيجة البحث" ref={answerRef} tabIndex={-1} aria-live="polite">
        {message && <p className="hint">{message}</p>}
        {slots === null && (
          <p className="error">
            مقدرناش نوصل للمواعيد.{' '}
            <button type="button" className="button" onClick={handleRetry}>
              جرّب تاني
            </button>
          </p>
        )}
        {slots && slots.length > 0 && (
          <ul>
            {slots.map((s) => (
              <SlotRow key={s.branchId + s.service} slot={s} onPick={() => onPick(s)} />
            ))}
          </ul>
        )}
      </div>
    </fieldset>
  )
}
//// components/StatesPage.tsx
import { useRef } from 'react'
import { emptyDraft, type Draft, type Status } from '../booking'
import { firstDesks } from '../queue'
import type { Wizard } from '../wizard'
import { WizardContext, WizardDispatchContext } from '../wizardContext'
import BookedTicket from './BookedTicket'
import WizardPanel from './WizardPanel'

type State = { title: string; when: string; wizard: Wizard; status?: Status }

const full: Draft = { branchId: 'nakheel', service: 'كشف', name: 'منى', phone: '0100 000 0009', note: '' }
const half: Draft = { ...emptyDraft, branchId: 'ward', service: 'صبغة', phone: '0100' }

const states: State[] = [
  { title: 'الفرع', when: 'أول ما الصفحة تفتح', wizard: { step: 1, draft: emptyDraft, hasTried: false } },
  { title: 'الخدمة', when: 'اختار صالون ورد', wizard: { step: 2, draft: half, hasTried: false } },
  { title: 'ناقص', when: 'داس «كمّل» بدري', wizard: { step: 3, draft: half, hasTried: true } },
  { title: 'مراجعة', when: 'كله تمام', wizard: { step: 4, draft: full, hasTried: false } },
  { title: 'بيتبعت', when: 'لحد ما السيرفر يرد', wizard: { step: 4, draft: full, hasTried: false }, status: 'sending' },
  { title: 'غلط', when: 'النت قطع في النص', wizard: { step: 4, draft: full, hasTried: false }, status: 'failed' },
]

const answers = [
  { title: 'تم', when: 'السيرفر رد برقم', ahead: 3 },
  { title: 'خلص', when: 'الاستقبال ناداه أو لغاه', ahead: null },
]

function ignore() {}

export default function StatesPage() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  return (
    <section className="states">
      <h1>حالات الحجز</h1>
      <p className="section-note">نفس الخطوات في 8 حالات. الصفحة دي للفريق، والفورمات فيها للفرجة بس.</p>
      <div className="states-grid">
        {states.map((s) => (
          <article key={s.title}>
            <h2>{s.title}</h2>
            <p className="section-note">{s.when}</p>
            <div inert>
              <WizardContext value={s.wizard}>
                <WizardDispatchContext value={ignore}>
                  <WizardPanel desks={firstDesks} status={s.status ?? 'typing'} titleRef={titleRef} onSend={ignore} />
                </WizardDispatchContext>
              </WizardContext>
            </div>
          </article>
        ))}
        {answers.map(({ title, when, ahead }) => (
          <article key={title}>
            <h2>{title}</h2>
            <p className="section-note">{when}</p>
            <div inert>
              <BookedTicket answer={{ number: 27, ahead }} draft={full} onAgain={ignore} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
//// components/Step.tsx
import type { ReactNode } from 'react'

export default function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li>
      <h3>{title}</h3>
      <p>{children}</p>
    </li>
  )
}
//// components/Ticket.tsx
type TicketProps = { number: number; ahead: number; place: string; service: string; label?: string }

export default function Ticket({ number, ahead, place, service, label = 'تذكرة رقم ' + number }: TicketProps) {
  return (
    <aside className="ticket" aria-label={label}>
      <p>
        {place}، {service}
      </p>
      <strong>{number}</strong>
      <p>{ahead === 0 ? 'دورك دلوقتي' : 'قدّامك ' + ahead}</p>
    </aside>
  )
}
//// components/UiPage.tsx
import { useState, type ReactNode } from 'react'
import Button from '../ui/Button'
import ConfirmDialog from '../ui/ConfirmDialog'
import Dialog from '../ui/Dialog'
import ErrorBoundary from '../ui/ErrorBoundary'
import LongField from '../ui/LongField'
import SelectField from '../ui/SelectField'
import { Tab, TabList, TabPanel, Tabs } from '../ui/Tabs'
import TextField from '../ui/TextField'

type SampleProps = { title: string; about: string; code: string; children: ReactNode }

function Sample({ title, about, code, children }: SampleProps) {
  return (
    <article>
      <h2>{title}</h2>
      <p className="section-note">{about}</p>
      {children}
      <pre dir="ltr">{code}</pre>
    </article>
  )
}

function Price({ answer }: { answer: string }) {
  return <p>السعر: {JSON.parse(answer).price.toFixed(2)} جنيه</p>
}

export default function UiPage() {
  const [clicks, setClicks] = useState(0)
  const [name, setName] = useState('')
  const [service, setService] = useState('')
  const [note, setNote] = useState('')
  const [day, setDay] = useState('today')
  const [tomorrow, setTomorrow] = useState('')
  const [isMuted, setIsMuted] = useState(false)
  const [isWriting, setIsWriting] = useState(false)
  const [client, setClient] = useState('')
  const [isAsking, setIsAsking] = useState(false)
  const [isDeleted, setIsDeleted] = useState(false)
  const [answer, setAnswer] = useState('{"price":300}')

  return (
    <section className="states ui">
      <h1>معرض المكونات</h1>
      <p className="section-note">كل حاجة هنا شغالة، ومن نفس الملفات اللي في شاشة الاستقبال. جرّبها قبل ما تستخدمها.</p>
      <div className="states-grid">
        <Sample
          title="Button"
          about="دبل كليك بدوسة واحدة، و Enter المدوسة مبتتكررش. والمقفول بيفضل يوصله Tab."
          code={'<Button look="strong" isBlocked={isEmpty} onClick={handleCall}>'}
        >
          <div className="filters">
            <Button onClick={() => setClicks(clicks + 1)}>عادي</Button>
            <Button look="strong" onClick={() => setClicks(clicks + 1)}>
              مهم
            </Button>
            <Button look="danger" onClick={() => setClicks(clicks + 1)}>
              بيمسح
            </Button>
            <Button isBlocked onClick={() => setClicks(clicks + 1)}>
              مقفول
            </Button>
            <Button aria-pressed={isMuted} onClick={() => setIsMuted(!isMuted)}>
              اكتم
            </Button>
          </div>
          <p role="status">الدوسات: {clicks}</p>
        </Sample>

        <Sample
          title="TextField و SelectField و LongField"
          about="العنوان والتلميح والغلط مربوطين بالخانة. وأي حاجة الـ input بياخدها بتعدّي."
          code={'<TextField label="الاسم" value={name} onChange={setName} error={error} />'}
        >
          <TextField
            label="الاسم"
            value={name}
            onChange={setName}
            hint="زي ما هو في البطاقة"
            error={/\d/.test(name) ? 'الاسم مفيهوش أرقام' : undefined}
          />
          <SelectField
            label="الخدمة"
            value={service}
            onChange={setService}
            placeholder="اختار الخدمة"
            error={service === '' ? 'اختار الخدمة' : undefined}
          >
            <option>كشف</option>
            <option>متابعة</option>
          </SelectField>
          <LongField
            label="ملحوظة"
            value={note}
            onChange={setNote}
            maxLength={80}
            hint={'باقي ' + (80 - note.length)}
            error={note.length === 80 ? 'وصلت لآخر الخانة' : undefined}
          />
        </Sample>

        <Sample
          title="Tabs"
          about="Tab واحدة تدخل، والأسهم تتنقل. واللي كتبته في تاب مقفول مكانه."
          code={'<Tab value="today">النهارده</Tab>  …  <TabPanel value="today">'}
        >
          <Tabs value={day} onValueChange={setDay}>
            <TabList label="الأيام">
              <Tab value="today">النهارده</Tab>
              <Tab value="tomorrow">بكرة</Tab>
              <Tab value="week">الأسبوع اللي بعد الجاي كله على بعضه</Tab>
            </TabList>
            <TabPanel value="today">3 حجوزات.</TabPanel>
            <TabPanel value="tomorrow">
              <TextField
                label="ملحوظة بكرة"
                value={tomorrow}
                onChange={setTomorrow}
                hint="اكتب، وروح لتاب تاني وارجع"
              />
            </TabPanel>
            <TabPanel value="week">لسه محدش حجز.</TabPanel>
          </Tabs>
        </Sample>

        <Sample
          title="Dialog و ConfirmDialog"
          about="Esc بيقفل، والمؤشر بيرجع للزرار اللي فتح. وأول زرار هو الآمن."
          code={'<ConfirmDialog open={isAsking} title="نمسح؟" confirmText="امسح" …>'}
        >
          <div className="filters">
            <Button onClick={() => setIsAsking(true)}>امسح القايمة</Button>
            <Button onClick={() => setIsWriting(true)}>اكتب اسم</Button>
            <p role="status">{isDeleted ? 'اتمسحت' : 'لسه موجودة'}</p>
          </div>
          <Dialog open={isWriting} onClose={() => setIsWriting(false)} title="اسم للتجربة">
            <TextField label="اسم العميل" value={client} onChange={setClient} />
            <Button onClick={() => setIsWriting(false)}>تمام</Button>
          </Dialog>
          <ConfirmDialog
            open={isAsking}
            title="نمسح القايمة؟"
            confirmText="امسح"
            onConfirm={() => {
              setIsDeleted(true)
              setIsAsking(false)
            }}
            onClose={() => setIsAsking(false)}
          >
            دي قايمة للتجربة. مفيش حاجة هتتمسح بجد.
          </ConfirmDialog>
        </Sample>

        <Sample
          title="ErrorBoundary"
          about="امسح قوس من الرد: السعر يقع لوحده. رجّع القوس ودوس «حاول تاني»."
          code={'<ErrorBoundary title="السعر"><Price answer={answer} /></ErrorBoundary>'}
        >
          <TextField label="رد السيرفر" dir="ltr" value={answer} onChange={setAnswer} />
          <ErrorBoundary title="السعر">
            <Price answer={answer} />
          </ErrorBoundary>
        </Sample>
      </div>
    </section>
  )
}
//// components/VisitCard.tsx
import type { DragEvent } from 'react'
import type { Booking } from '../queue'
import Button from '../ui/Button'

type VisitCardProps = {
  booking: Booking
  isInside: boolean
  isUnsaved: boolean // من غير رقم، أو بيتلغي
  isMoving: boolean
  onDragStart: (e: DragEvent) => void
  onDragEnd: () => void
  onPick: () => void
}

export default function VisitCard(props: VisitCardProps) {
  const { booking, isInside, isUnsaved, isMoving, onDragStart, onDragEnd, onPick } = props
  const { number, service, patient } = booking

  return (
    <div
      className={'visit' + (isMoving ? ' moving' : '') + (isUnsaved ? ' unsaved' : '')}
      draggable={!isInside && !isUnsaved}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <b>#{number === 0 ? '…' : number}</b>
      <span>
        <bdi>{patient.name}</bdi>، {service}
      </span>
      {isInside ? (
        <span>جوه دلوقتي</span>
      ) : (
        <Button
          data-stop={isMoving || undefined}
          data-number={number}
          aria-label={isMoving ? 'سيب ' + patient.name + ' مكانه' : 'انقل ' + patient.name}
          isBlocked={isUnsaved}
          onClick={onPick}
        >
          {isMoving ? 'سيبه' : 'انقل'}
        </Button>
      )}
    </div>
  )
}
//// components/VisitSummary.tsx
import { serviceMinutes } from '../data'
import { waitText } from '../format'
import { lineOf, peopleText, type DeskData } from '../queue'

export default function VisitSummary({ desk }: { desk: DeskData | undefined }) {
  const line = desk ? lineOf(desk) : []
  const minutes = line.reduce((sum, b) => sum + serviceMinutes[b.service], 0)

  return (
    <p className="summary" role="status">
      {!desk && 'اختار فرع، وهنقولك قدّامك كام.'}
      {desk && line.length === 0 && 'محدش قدّامك. احجز وانزل على طول.'}
      {line.length > 0 && 'قدّامك دلوقتي ' + peopleText(line.length) + '، حوالي ' + waitText(minutes) + '.'}
    </p>
  )
}
//// components/WizardPanel.tsx
import { useId, type RefObject, type SubmitEvent } from 'react'
import { flushSync } from 'react-dom'
import { findErrors, focusField, type Status } from '../booking'
import type { DeskData } from '../queue'
import type { loadSlots } from '../slots'
import { stepOf, steps, type WizardAction } from '../wizard'
import { useWizard, useWizardDispatch } from '../wizardContext'
import BranchStep from './BranchStep'
import PersonStep from './PersonStep'
import ReviewStep from './ReviewStep'
import ServiceStep from './ServiceStep'
import VisitSummary from './VisitSummary'

type WizardPanelProps = {
  desks: Record<string, DeskData>
  status: Status
  titleRef: RefObject<HTMLHeadingElement | null>
  onSend: () => void
  load?: typeof loadSlots
}

export default function WizardPanel({ desks, status, titleRef, onSend, load }: WizardPanelProps) {
  const wizard = useWizard()
  const dispatch = useWizardDispatch()
  const id = useId()

  const { draft } = wizard
  const errors = findErrors(draft)
  const step = stepOf(wizard)
  const isLast = step === steps.length

  // الخطوة الجديدة تترسم الأول، وبعدها المؤشر على عنوانها
  function go(action: WizardAction) {
    flushSync(() => dispatch(action))
    titleRef.current?.focus()
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (isLast) return onSend()
    const wrong = steps[step - 1].fields.find((f) => errors[f])
    if (!wrong) return go({ type: 'next_pressed' })
    flushSync(() => dispatch({ type: 'next_pressed' })) // الغلط يتكتب الأول، وبعده المؤشر
    focusField(e.currentTarget, wrong)
  }

  return (
    <div className="wizard">
      <h3 id={id} ref={titleRef} tabIndex={-1}>
        خطوة {step} من {steps.length}: {steps[step - 1].name}
      </h3>
      <progress value={step} max={steps.length} aria-labelledby={id} />
      <VisitSummary desk={errors.branchId ? undefined : desks[draft.branchId]} />

      {/* برّه الـ form: Enter في خانات البحث مش «كمّل» */}
      {step === 1 && <BranchStep desks={desks} load={load} onPickSlot={(slot) => go({ type: 'slot_picked', slot })} />}

      <form className={step === 1 ? undefined : 'booking-form'} onSubmit={handleSubmit} noValidate>
        <fieldset disabled={status === 'sending'}>
          {step === 2 && <ServiceStep />}
          {step === 3 && <PersonStep />}
          {isLast && <ReviewStep onEdit={(to) => go({ type: 'step_opened', step: to })} />}
          {isLast && status === 'failed' && (
            <p className="error" role="alert">
              النت قطع. اللي كتبته لسه هنا، ابعته تاني.
            </p>
          )}
          <div className="filters">
            <button
              key={isLast ? status : 'next'}
              className="button strong"
              autoFocus={isLast && status === 'failed'}
              onKeyDown={(e) => {
                if (e.repeat && e.key === 'Enter') e.preventDefault() // لسه مدوسة من «احجز»: متبعتش تاني لوحدها
              }}
              onClick={(e) => {
                if (e.detail > 1) e.preventDefault() // تاني دوسة من الدبل كليك كانت هتقع على زرار الخطوة الجديدة
              }}
            >
              {!isLast && 'كمّل'}
              {isLast && status === 'typing' && 'احجز'}
              {isLast && status === 'sending' && 'بنبعت…'}
              {isLast && status === 'failed' && 'ابعت تاني'}
            </button>
            {step > 1 && (
              <button type="button" className="button" onClick={() => go({ type: 'step_opened', step: step - 1 })}>
                ارجع
              </button>
            )}
            {(draft.name || draft.phone || draft.note) && (
              <button
                type="button"
                className="button"
                onClick={(e) => {
                  if (e.detail > 1) return // على الموبايل: تاني دوسة من دبل كليك «كمّل» بتقع هنا
                  go({ type: 'restarted', name: '', phone: '' })
                }}
              >
                امسح اللي كتبته
              </button>
            )}
          </div>
        </fieldset>
      </form>
    </div>
  )
}
//// components/WizardProvider.tsx
import type { ReactNode } from 'react'
import { useSavedReducer } from '../useSavedReducer'
import { firstWizard, isWizard, wizardReducer } from '../wizard'
import { WizardContext, WizardDispatchContext } from '../wizardContext'

export default function WizardProvider({ children }: { children: ReactNode }) {
  const [wizard, dispatch] = useSavedReducer('dork-visit', wizardReducer, firstWizard, isWizard)

  return (
    <WizardContext value={wizard}>
      <WizardDispatchContext value={dispatch}>{children}</WizardDispatchContext>
    </WizardContext>
  )
}
//// data.ts
export type Service = {
  id: string
  name: string
  minutes: number
  price: number | null
  isPopular: boolean
  about: string
}

export const services: Service[] = [
  { id: 'check', name: 'كشف أسنان', minutes: 20, price: 300, isPopular: false, about: 'فحص كامل وخطة علاج مكتوبة.' },
  { id: 'cut', name: 'قص وتصفيف', minutes: 45, price: 250, isPopular: true, about: 'غسيل وقص وسشوار.' },
  { id: 'therapy', name: 'جلسة علاج طبيعي', minutes: 50, price: 400, isPopular: false, about: 'تمارين مع أخصائي.' },
  { id: 'color', name: 'صبغة', minutes: 120, price: null, isPopular: false, about: 'السعر حسب الطول واللون.' },
]

export const branches = [
  { id: 'nakheel', name: 'عيادة النخيل', kind: 'أسنان', area: 'المعادي', from: 9, to: 21, booked: 14, slots: 20 },
  { id: 'ward', name: 'صالون ورد', kind: 'صالون', area: 'المعادي', from: 10, to: 22, booked: 9, slots: 12 },
  { id: 'khatwa', name: 'مركز خطوة', kind: 'علاج طبيعي', area: 'سموحة', from: 12, to: 20, booked: 10, slots: 10 },
]

export const deskServices: Record<string, string[]> = {
  nakheel: ['كشف', 'تنضيف', 'متابعة'],
  ward: ['قص وتصفيف', 'صبغة'],
  khatwa: ['جلسة علاج طبيعي', 'متابعة'],
}

export const serviceMinutes: Record<string, number> = {
  كشف: 20,
  تنضيف: 30,
  متابعة: 10,
  'قص وتصفيف': 45,
  صبغة: 120,
  'جلسة علاج طبيعي': 50,
}
//// format.ts
export function priceText(price: number | null | undefined) {
  if (price === null || price === undefined) return 'بيتحدد في الفرع'
  if (price === 0) return 'مجاني'
  return price + ' جنيه'
}

export function hourText(hour: number) {
  const h = hour % 24 // 24 زي 0: نص الليل
  let part = 'بالليل'
  if (h >= 1 && h < 12) part = 'الصبح'
  if (h >= 12 && h < 15) part = 'الضهر'
  if (h >= 15 && h < 18) part = 'العصر'
  return (h % 12 || 12) + ' ' + part
}

// واحد لكل النداءات: عمله هو الغالي، مش استخدامه
const clock = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { hour: 'numeric', minute: '2-digit' })

export function timeText(date: Date) {
  return clock.format(date)
}

function minutesText(minutes: number) {
  return minutes + (minutes > 2 && minutes <= 10 ? ' دقايق' : ' دقيقة')
}

export function waitText(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return minutesText(rest)
  let text = 'ساعة'
  if (hours === 2) text = 'ساعتين'
  if (hours > 2) text = hours + (hours <= 10 ? ' ساعات' : ' ساعة')
  return rest === 0 ? text : text + ' و ' + minutesText(rest)
}

export function simplify(text: string) {
  return text
    .replace(/[\u064b-\u0652]/g, '') // التشكيل
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim()
}
//// ops.ts
import { placeAfter, rowKey, type Booking, type DeskData } from './queue'

export type Op = { branchId: string; day: number; booking: Booking } & (
  { type: 'booked' } | { type: 'canceled' } | { type: 'delayed'; after: number }
)

// نفس الدالة للشاشة قبل الرد، وللطابور بعده
export function applyOp(desk: DeskData, op: Op): DeskData {
  const { queue } = desk
  if (op.day !== desk.day) return desk // عملية من يوم خلص متلمسش اليوم الجديد
  if (op.type === 'booked') {
    const { ahead = queue.map(rowKey) } = op.booking
    const next = queue.findIndex((b) => !ahead.includes(rowKey(b))) // أول واحد جه بعده
    const place = next === -1 ? queue.length : next
    return { ...desk, queue: [...queue.slice(0, place), op.booking, ...queue.slice(place)] }
  }
  if (op.type === 'delayed') return { ...desk, queue: placeAfter(queue, op.booking.number, op.after) }
  return { ...desk, queue: queue.filter((b) => rowKey(b) !== rowKey(op.booking)) }
}

// رقم 1 ممكن يبقى موجود في فرعين، وفي يومين
export function isSameRow(a: Op, b: Op) {
  return a.branchId === b.branchId && a.day === b.day && rowKey(a.booking) === rowKey(b.booking)
}
//// pages.ts
import { lazy } from 'react'

// الشاشات اللي مش كل زائر بيفتحها: كل واحدة في ملف لوحدها
export const makePage = {
  desk: () => lazy(() => import('./components/Reception')),
  states: () => lazy(() => import('./components/StatesPage')),
  ui: () => lazy(() => import('./components/UiPage')),
}

export type LatePage = keyof typeof makePage

export const firstPages = { desk: makePage.desk(), states: makePage.states(), ui: makePage.ui() }
//// patients/DeskFile.tsx
import { Activity } from 'react'
import { rowKey, type DeskData } from '../queue'
import PatientFile from './PatientFile'
import './patients.css'

export default function DeskFile({ desk }: { desk: DeskData }) {
  const { current, queue } = desk
  const next = queue.find((b) => b.hasArrived)
  const people = [current, next].filter((b) => !!b)

  return (
    <section className="file" aria-label="ملف اللي جوه">
      {!current && <p className="hint">نادي أول واحد، وملفه يظهر هنا.</p>}
      {people.map((b) => (
        <Activity key={rowKey(b)} mode={b === current ? 'visible' : 'hidden'}>
          <PatientFile patient={b.patient} />
        </Activity>
      ))}
    </section>
  )
}
//// patients/files.ts
import { askInfo, askVisits, type Info, type Visit } from './server'

const infos = new Map<string, Promise<Info | null>>()
const visits = new Map<string, Promise<Visit[]>>()

function keep<T>(cache: Map<string, Promise<T>>, phone: string, ask: (phone: string) => Promise<T>) {
  let answer = cache.get(phone)
  if (!answer) {
    answer = ask(phone)
    cache.set(phone, answer)
  }
  return answer
}

export const getInfo = (phone: string) => keep(infos, phone, askInfo)
export const getVisits = (phone: string) => keep(visits, phone, askVisits)

export const forgetInfo = (phone: string) => infos.delete(phone)
export const forgetVisits = (phone: string) => visits.delete(phone)

export function forgetAll() {
  infos.clear()
  visits.clear()
}
//// patients/PatientFile.tsx
import { Suspense, use } from 'react'
import { cleanPhone } from '../booking'
import type { Booking } from '../queue'
import ErrorBoundary from '../ui/ErrorBoundary'
import { forgetInfo, forgetVisits, getInfo, getVisits } from './files'

function Info({ phone }: { phone: string }) {
  const info = use(getInfo(phone))
  if (!info) return <p>أول زيارة: ملوش ملف.</p>
  return (
    <p>
      في الملف: <bdi>{info.name}</bdi>، من {info.since}
      {info.alert && <strong className="alert">{info.alert}</strong>}
    </p>
  )
}

function Visits({ phone }: { phone: string }) {
  const visits = use(getVisits(phone))
  if (visits.length === 0) return <p className="hint">مفيش زيارات قبل كده.</p>
  return (
    <dl>
      {visits.map(({ id, date, note }) => (
        <div key={id}>
          <dt>{date}</dt>
          <dd>{note}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function PatientFile({ patient }: { patient: Booking['patient'] }) {
  const phone = cleanPhone(patient.phone)

  return (
    <>
      <h2>
        ملف <bdi>{patient.name}</bdi>
      </h2>
      {phone === '' && <p>مفيش موبايل، فمفيش ملف. اكتبه من «عدّل» قبل ما تناديه.</p>}
      {phone !== '' && (
        <ErrorBoundary key={phone} title="الملف" onRetry={() => forgetInfo(phone)}>
          <Suspense fallback={<p role="status">بيجيب الملف…</p>}>
            <Info phone={phone} />
            <ErrorBoundary title="الزيارات" onRetry={() => forgetVisits(phone)}>
              <Suspense fallback={<p role="status">بيجيب الزيارات…</p>}>
                <Visits phone={phone} />
              </Suspense>
            </ErrorBoundary>
          </Suspense>
        </ErrorBoundary>
      )}
    </>
  )
}
//// patients/patients.css
.file { box-sizing: border-box; height: 220px; overflow-y: auto; background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 14px 18px; display: grid; gap: 8px; align-content: start; overflow-wrap: anywhere; }
.file .alert { color: #b3261e; margin-inline-start: 12px; }
.file .boundary { gap: 8px; }
.file dl { margin: 0; display: grid; gap: 4px; }
.file dl div { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 8px; border-top: 1px dashed var(--line); padding-top: 4px; }
.file dt { color: var(--soft); }
.file dd { margin: 0; }
//// patients/server.ts
export type Info = { name: string; since: string; alert: string }
export type Visit = { id: number; date: string; note: string }

// ملفات وهمية، بالموبايل: الرقم اللي في الطابور بيتغيّر كل يوم
const infos: Record<string, Info> = {
  '01000000001': { name: 'سلمى حسن', since: '2023', alert: 'حساسية من البنسلين' },
  '01000000003': { name: 'هبة سمير', since: '2025', alert: '' },
  '01000000011': { name: 'نهى عادل', since: '2024', alert: 'صبغة من غير أمونيا' },
}

const visits: Record<string, Visit[]> = {
  '01000000001': [
    { id: 1, date: '12 نوفمبر', note: 'حشو ضرس' },
    { id: 2, date: '3 سبتمبر', note: 'كشف وأشعة' },
  ],
  '01000000003': [{ id: 3, date: '20 أكتوبر', note: 'تنضيف جير' }],
  '01000000011': [{ id: 4, date: '1 ديسمبر', note: 'صبغة بني' }],
}

let isDown = true // أول طلب لزيارات هبة بيفشل عن قصد

export async function askInfo(phone: string): Promise<Info | null> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return infos[phone] ?? null
}

export async function askVisits(phone: string): Promise<Visit[]> {
  await new Promise((resolve) => setTimeout(resolve, 1500))
  if (phone === '01000000003' && isDown) {
    isDown = false
    throw new Error('السيرفر رد بـ 500')
  }
  return visits[phone] ?? []
}
//// queue.ts
export type Booking = {
  id?: string // للي اتحجز من الاستقبال: سطره بيظهر قبل ما رقمه يوصل
  number: number // 0: السيرفر لسه مردّش برقم
  ahead?: (string | number)[] // مين كان قدّامه على الشاشة ساعة ما اتحجز
  service: string
  hour: number | null // null: من غير ميعاد
  hasArrived: boolean
  patient: { name: string; phone: string }
}

export type DeskData = { day: number; queue: Booking[]; current: Booking | null }

export const firstDesks: Record<string, DeskData> = {
  nakheel: {
    day: 0,
    current: null,
    queue: [
      { number: 24, service: 'كشف', hour: 10, hasArrived: true, patient: { name: 'سلمى', phone: '0100 000 0001' } },
      { number: 25, service: 'متابعة', hour: null, hasArrived: false, patient: { name: 'كريم', phone: '' } },
      { number: 26, service: 'تنضيف', hour: 11, hasArrived: true, patient: { name: 'هبة', phone: '0100 000 0003' } },
    ],
  },
  ward: {
    day: 0,
    current: null,
    queue: [
      { number: 11, service: 'صبغة', hour: 11, hasArrived: true, patient: { name: 'نهى', phone: '0100 000 0011' } },
      { number: 12, service: 'قص وتصفيف', hour: null, hasArrived: false, patient: { name: 'منة', phone: '' } },
    ],
  },
  khatwa: { day: 0, current: null, queue: [] },
}

export function rowKey({ id, number }: Booking) {
  return id ?? number
}

// اللي جوه الأول، وبعده المستنيين بالترتيب
export function lineOf({ current, queue }: DeskData) {
  return current ? [current, ...queue] : queue
}

// null: الحجز مش في الطابور، خلص أو اتلغى أو بدأ يوم جديد
export function aheadOf(desk: DeskData, day: number, number: number) {
  const index = lineOf(desk).findIndex((b) => b.number === number)
  return desk.day !== day || index === -1 ? null : index
}

// من غير رقم: أول واحد وصل
export function callNext(desk: DeskData, number = desk.queue.find((b) => b.hasArrived)?.number): DeskData {
  const next = desk.queue.find((b) => b.number === number)
  if (!next) return desk
  return { ...desk, current: next, queue: desk.queue.filter((b) => b !== next) }
}

// «بعد 26»، مش «خطوة لتحت»: لو اتطبقت مرتين، نفس النتيجة
export function placeAfter(queue: Booking[], number: number, after: number) {
  const booking = queue.find((b) => b.number === number)
  if (!booking || !queue.some((b) => b.number === after)) return queue // واحد منهم مشي
  return queue.filter((b) => b !== booking).flatMap((b) => (b.number === after ? [b, booking] : [b]))
}

export function peopleText(count: number) {
  if (count === 0) return 'محدش'
  if (count === 1) return 'واحد'
  if (count === 2) return 'اتنين'
  return count + (count <= 10 ? ' أفراد' : ' فرد')
}
//// server.ts
import type { Draft } from './booking'
import type { Op } from './ops'

// سيرفر وهمي: هو اللي بيوزّع الأرقام، للموقع وللاستقبال. وأول محاولة من الموقع بتفشل عن قصد
let tries = 0
const lastNumbers: Record<string, number> = { nakheel: 26, ward: 12, khatwa: 0 }
const days: Record<string, number> = { nakheel: 0, ward: 0, khatwa: 0 }

export function takeNumber(branchId: string) {
  lastNumbers[branchId] += 1
  return lastNumbers[branchId]
}

export function restartNumbers(branchId: string) {
  lastNumbers[branchId] = 0
  days[branchId] += 1
  return days[branchId]
}

export async function sendBooking({ branchId }: Draft) {
  await new Promise((resolve) => setTimeout(resolve, 900))
  tries += 1
  if (tries === 1) throw new Error('النت قطع')
  return { number: takeNumber(branchId), day: days[branchId] }
}

let requests = 0
const numbers: Record<string, number> = {} // رقم كل حجز بالـ id بتاعه: لو اتبعت تاني، ياخد نفس الرقم

// كل رابع طلب السيرفر بينفذه، والرد بيضيع في السكة
export async function sendOp({ type, branchId, day, booking }: Op) {
  requests += 1
  const isLost = requests % 4 === 0
  if (day !== days[branchId]) throw new Error('اليوم ده خلص')
  const { id } = booking
  if (type === 'booked' && id) numbers[id] ??= takeNumber(branchId)
  await new Promise((resolve) => setTimeout(resolve, 600))
  if (isLost) throw new Error('الرد ضاع')
  return id && numbers[id] ? { ...booking, number: numbers[id] } : booking
}
//// slots.ts helper
// بديل slots.ts جوه الصفحة دي بس: مفيش سيرفر، فالرد من timer
import { simplify } from './format'

export type Slot = { branchId: string; service: string; hours: number[] }
export const hasSlotsServer = true

const places: Record<string, string> = { nakheel: 'عيادة النخيل أسنان المعادي', ward: 'صالون ورد المعادي' }
const slots: Slot[] = [
  { branchId: 'nakheel', service: 'كشف', hours: [17, 18, 20] },
  { branchId: 'nakheel', service: 'تنضيف', hours: [19] },
  { branchId: 'nakheel', service: 'متابعة', hours: [16, 18] },
  { branchId: 'ward', service: 'قص وتصفيف', hours: [13, 18] },
  { branchId: 'ward', service: 'صبغة', hours: [15] },
]
let hasFailed = false

export function loadSlots(search: string, signal: AbortSignal) {
  console.log('طلب', search)
  return new Promise<Slot[]>((done, fail) => {
    const timer = setTimeout(
      () => {
        if (search === 'صبغه' && !hasFailed) {
          hasFailed = true
          fail(new Error('السيرفر واقع'))
          return
        }
        console.log('رد', search)
        done(
          slots.filter((s) =>
            search.split(/\s+/).every((w) => simplify(s.service + ' ' + places[s.branchId]).includes(w)),
          ),
        )
      },
      search.length < 3 ? 2500 : 600,
    )
    signal.addEventListener('abort', () => {
      clearTimeout(timer)
      console.log('اتلغى', search)
      fail(signal.reason)
    })
  })
}
//// ui/Button.tsx
import type { ComponentProps, MouseEvent } from 'react'
import { ignoreHeldEnter } from './held'

type ButtonProps = Omit<ComponentProps<'button'>, 'disabled' | 'onKeyDown'> & {
  look?: 'plain' | 'strong' | 'danger'
  isBlocked?: boolean
}

export default function Button({ look = 'plain', isBlocked = false, onClick, ...props }: ButtonProps) {
  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    if (isBlocked || e.detail > 1) return e.preventDefault()
    onClick?.(e)
  }

  return (
    <button
      type="button"
      {...props}
      className={'button ' + look}
      aria-disabled={isBlocked || undefined}
      onClick={handleClick}
      onKeyDown={ignoreHeldEnter}
    />
  )
}
//// ui/ConfirmDialog.tsx
import type { ReactNode } from 'react'
import Button from './Button'
import Dialog from './Dialog'

type ConfirmDialogProps = {
  open: boolean
  title: ReactNode
  children: ReactNode
  confirmText: string
  onConfirm: () => void
  onClose: () => void
}

export default function ConfirmDialog(props: ConfirmDialogProps) {
  const { open, title, children, confirmText, onConfirm, onClose } = props

  return (
    <Dialog open={open} onClose={onClose} title={title}>
      <p>{children}</p>
      <div className="filters">
        <Button onClick={onClose}>سيبه</Button>
        <Button look="danger" onClick={onConfirm}>
          {confirmText}
        </Button>
      </div>
    </Dialog>
  )
}
//// ui/Dialog.tsx
import { useEffect, useId, useRef, type ReactNode, type SyntheticEvent } from 'react'

type DialogProps = { open: boolean; onClose: () => void; title: ReactNode; children: ReactNode }

export default function Dialog({ open, onClose, title, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()

  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])

  function handleClose(e: SyntheticEvent<HTMLDialogElement>) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <dialog ref={ref} className="dialog" aria-labelledby={id} onClose={handleClose}>
      {open && (
        <>
          <h2 id={id}>{title}</h2>
          {children}
        </>
      )}
    </dialog>
  )
}
//// ui/ErrorBoundary.tsx
import { Component, createRef, type ReactNode } from 'react'
import Button from './Button'

type Props = { title: string; children: ReactNode; onRetry?: () => void; canReload?: boolean }
type State = { hasError: boolean; tries: number }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, tries: 0 }
  boxRef = createRef<HTMLDivElement>()

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidUpdate(_props: Props, old: State) {
    const { hasError, tries } = this.state
    const hasChanged = hasError !== old.hasError || tries !== old.tries
    // React شال اللي جوه، ومعاه الزرار أو الخانة اللي كان عليها المؤشر
    if (hasChanged && document.activeElement === document.body) this.boxRef.current?.focus({ preventScroll: true })
    if (!hasError && tries > 0) this.setState({ tries: 0 }) // رجع اشتغل: العدّ من الأول
  }

  handleRetry = () => {
    this.props.onRetry?.()
    this.setState(({ tries }) => ({ hasError: false, tries: tries + 1 }))
  }

  render() {
    const { title, children, canReload } = this.props
    const { hasError, tries } = this.state

    return (
      <div ref={this.boxRef} className="boundary" tabIndex={-1}>
        {hasError ? (
          <div className="broken">
            <p role="alert">
              «{title}» وقف. باقي الصفحة شغال.{tries > 0 && ' محاولات فشلت: ' + tries}
            </p>
            <Button onClick={this.handleRetry}>حاول تاني</Button>
            {canReload && <Button onClick={() => location.reload()}>حدّث الصفحة</Button>}
          </div>
        ) : (
          children
        )}
      </div>
    )
  }
}
//// ui/Field.tsx
import { useId, type ReactNode } from 'react'

export type FieldTexts = { label: string; hint?: string; error?: string }

type Control = { id: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string }
type FieldProps = FieldTexts & { children: (control: Control) => ReactNode }

export default function Field({ label, hint, error, children }: FieldProps) {
  const id = useId()
  const noteId = id + '-note'
  const note = error || hint

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': note ? noteId : undefined,
      })}
      {note && (
        <p id={noteId} className={error ? 'error' : 'hint'}>
          {note}
        </p>
      )}
    </div>
  )
}
//// ui/held.ts
import type { KeyboardEvent } from 'react'

// Enter اللي لسه مدوسة بتبعت keydown كذا مرة في الثانية، وكل واحدة بتدوس الزرار أو تبعت الفورم
export function ignoreHeldEnter(e: KeyboardEvent) {
  if (e.repeat && e.key === 'Enter') e.preventDefault()
}
//// ui/LongField.tsx
import type { ComponentProps } from 'react'
import Field, { type FieldTexts } from './Field'

type LongFieldProps = Omit<
  ComponentProps<'textarea'>,
  'id' | 'value' | 'onChange' | 'aria-invalid' | 'aria-describedby'
> &
  FieldTexts & { value: string; onChange: (value: string) => void }

export default function LongField({ label, hint, error, onChange, ...props }: LongFieldProps) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(control) => <textarea rows={2} {...props} {...control} onChange={(e) => onChange(e.target.value)} />}
    </Field>
  )
}
//// ui/SelectField.tsx
import type { ComponentProps } from 'react'
import Field, { type FieldTexts } from './Field'

type SelectFieldProps = Omit<
  ComponentProps<'select'>,
  'id' | 'value' | 'onChange' | 'aria-invalid' | 'aria-describedby'
> &
  FieldTexts & { value: string; onChange: (value: string) => void; placeholder: string }

export default function SelectField(props: SelectFieldProps) {
  const { label, hint, error, onChange, placeholder, children, ...rest } = props

  return (
    <Field label={label} hint={hint} error={error}>
      {(control) => (
        <select {...rest} {...control} onChange={(e) => onChange(e.target.value)}>
          <option value="" disabled>
            {placeholder}
          </option>
          {children}
        </select>
      )}
    </Field>
  )
}
//// ui/Tabs.tsx
import { createContext, useContext, useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'

type TabsValue = {
  value: string
  onValueChange: (value: string) => void
  idOf: (part: string, value: string) => string
}

const TabsContext = createContext<TabsValue | null>(null)

function useTabs(part: string) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

type TabsProps = { value: string; onValueChange: (value: string) => void; children: ReactNode }

export function Tabs({ value, onValueChange, children }: TabsProps) {
  const id = useId()
  const idOf = (part: string, name: string) => id + part + encodeURIComponent(name)
  return <TabsContext value={{ value, onValueChange, idOf }}>{children}</TabsContext>
}

export function TabList({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const isAnyActive = ref.current?.querySelector('[aria-selected="true"]')
    if (!isAnyActive) ref.current?.querySelector<HTMLElement>('[role="tab"]:not(:disabled)')?.click()
  })

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.repeat || e.altKey || e.ctrlKey || e.metaKey) return
    const tabs = [...e.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)')]
    const i = tabs.findIndex((tab) => tab === e.target)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const moves: Record<string, number> = { ArrowRight: i + step, ArrowLeft: i - step, Home: 0, End: -1 }
    const next = moves[e.key]
    if (i === -1 || next === undefined) return
    e.preventDefault()
    const tab = tabs.at(next % tabs.length)
    tab?.focus()
    tab?.click()
  }

  return (
    <div ref={ref} role="tablist" className="tabs" aria-label={label} onKeyDown={handleKeyDown}>
      {children}
    </div>
  )
}

export function Tab({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs('Tab')
  const isActive = tabs.value === value

  return (
    <button
      type="button"
      role="tab"
      id={tabs.idOf('tab', value)}
      aria-selected={isActive}
      aria-controls={tabs.idOf('panel', value)}
      tabIndex={isActive ? 0 : -1}
      onClick={() => tabs.onValueChange(value)}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }: { value: string; children: ReactNode }) {
  const tabs = useTabs('TabPanel')

  return (
    <div
      role="tabpanel"
      className="panel"
      id={tabs.idOf('panel', value)}
      aria-labelledby={tabs.idOf('tab', value)}
      tabIndex={0}
      hidden={tabs.value !== value}
    >
      {children}
    </div>
  )
}
//// ui/TextField.tsx
import type { ComponentProps } from 'react'
import Field, { type FieldTexts } from './Field'

type TextFieldProps = Omit<ComponentProps<'input'>, 'id' | 'value' | 'onChange' | 'aria-invalid' | 'aria-describedby'> &
  FieldTexts & { value: string; onChange: (value: string) => void }

export default function TextField({ label, hint, error, onChange, ...props }: TextFieldProps) {
  return (
    <Field label={label} hint={hint} error={error}>
      {(control) => (
        <input
          dir={props.type === 'tel' ? 'ltr' : undefined}
          {...props}
          {...control}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </Field>
  )
}
//// ui/ui.css
.button { font: inherit; color: var(--ink); background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button:hover { background: #fdf3da; }
.button.strong { background: var(--sun); border-color: var(--sun); font-weight: 800; }
.button.danger { background: #b3261e; border-color: #b3261e; color: #fff; }
.button[aria-pressed='true'] { background: var(--ink); border-color: var(--ink); color: #ffd479; }
.button:disabled, .button[aria-disabled='true'] { opacity: 0.45; cursor: not-allowed; }
.filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }

.field { display: grid; gap: 4px; }
.field input, .field select, .field textarea { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.field textarea { resize: vertical; }
.field [aria-invalid='true'] { border-color: #b3261e; }
.field :focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }
.hint { color: var(--soft); font-size: 14px; }
.error { color: #b3261e; font-weight: 700; }

.tabs { display: flex; flex-wrap: wrap; gap: 6px; border-bottom: 3px solid var(--ink); }
.tabs button { font: inherit; color: var(--ink); max-width: 100%; background: var(--paper); border: 1px solid #b9a77f; border-bottom: 0; border-radius: 12px 12px 0 0; padding: 8px 18px; cursor: pointer; overflow-wrap: anywhere; }
.tabs [aria-selected='true'] { background: var(--ink); border-color: var(--ink); color: #ffd479; font-weight: 800; }
.panel { padding-top: 18px; }

.dialog { box-sizing: border-box; width: min(420px, calc(100vw - 32px)); border: 0; border-radius: 16px; padding: 20px; color: var(--ink); background: #fff; box-shadow: 0 20px 60px rgb(0 0 0 / 0.35); overflow-wrap: anywhere; }
.dialog[open] { display: grid; gap: 14px; }
html:has(.dialog[open]) { overflow: hidden; }
.dialog::backdrop { background: rgb(23 50 58 / 0.55); }

.boundary { display: grid; grid-template-columns: minmax(0, 1fr); gap: inherit; }
.boundary:focus:not(:has(> .broken)) { outline: none; }
.boundary:focus:not(:focus-visible) { outline: none; }
.broken { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; border: 1px dashed currentColor; border-radius: 12px; padding: 14px 18px; }

.dialog h2, .dialog p, .field p, .broken p { margin: 0; }
.button:focus-visible, .tabs button:focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }
//// useDeskOps.ts
import { startTransition, useActionState, useOptimistic } from 'react'
import { applyOp, isSameRow, type Op } from './ops'
import type { DeskData } from './queue'
import { sendOp } from './server'

export type ChangeDesk = (id: string, change: (desk: DeskData) => DeskData) => void

const nothing: Op[] = []

export function useDeskOps(desks: Record<string, DeskData>, onDeskChange: ChangeDesk, send = sendOp) {
  const [sending, addSending] = useOptimistic(nothing, (ops, op: Op) => [...ops, op])

  const [lost, deliver] = useActionState(async (old: Op[], op: Op) => {
    const rest = old.filter((o) => !isSameRow(o, op))
    try {
      const booking = await send(op)
      startTransition(() => onDeskChange(op.branchId, (desk) => applyOp(desk, { ...op, booking })))
      return rest
    } catch {
      return [...rest, op]
    }
  }, nothing)

  function run(op: Op) {
    startTransition(() => {
      addSending(op)
      deliver(op)
    })
  }

  // الفرع زي ما الشاشة بترسمه: اللي السيرفر قبله، وفوقه اللي في السكة
  function view(id: string) {
    const isHere = (op: Op) => op.branchId === id && op.day === desks[id].day
    const here = sending.filter(isHere)
    return {
      desk: here.reduce(applyOp, desks[id]),
      sending: here,
      lost: lost.filter((o) => isHere(o) && !here.some((op) => isSameRow(op, o))),
    }
  }

  return { view, run }
}
//// useLocalStorage.ts
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read<T>(key: string, initial: T, isValid: (value: unknown) => boolean): T {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
    return value !== null && isValid(value) ? (value as T) : initial
  } catch {
    return initial
  }
}

export function useLocalStorage<T>(key: string, initial: T, isValid: (value: unknown) => boolean) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // مليان أو ممنوع: الصفحة تكمّل من غير حفظ
    }
  }, [key, value])

  const onStorage = useEffectEvent((event: StorageEvent) => {
    if (event.key !== key && event.key !== null) return
    const next = localStorage.getItem(key) === null ? initial : read(key, value, isValid)
    saved.current = next
    setValue(next)
  })

  useEffect(() => {
    const handle = (event: StorageEvent) => onStorage(event)
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [])

  return [value, setValue] as const
}
//// useSavedReducer.ts
import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

// زي useReducer، والـ state بتفضل لو الصفحة اتقفلت
export function useSavedReducer<State, Action>(
  key: string,
  reducer: (state: State, action: Action) => State,
  first: State,
  isValid: (value: unknown) => boolean,
) {
  const [state, setState] = useLocalStorage(key, first, isValid)
  const dispatch = useCallback((action: Action) => setState((old) => reducer(old, action)), [reducer, setState])
  return [state, dispatch] as const
}
//// wizard.ts
import { emptyDraft, findErrors, type Draft } from './booking'
import type { Slot } from './slots'

export type Wizard = { step: number; draft: Draft; hasTried: boolean }
export type WizardAction =
  | { type: 'branch_picked'; branchId: string }
  | { type: 'slot_picked'; slot: Slot }
  | { type: 'field_changed'; field: 'service' | 'name' | 'phone' | 'note'; value: string }
  | { type: 'next_pressed' }
  | { type: 'step_opened'; step: number }
  | { type: 'booked' }
  | { type: 'restarted'; name: string; phone: string }

export const steps: { name: string; fields: (keyof Draft)[] }[] = [
  { name: 'الفرع', fields: ['branchId'] },
  { name: 'الخدمة', fields: ['service'] },
  { name: 'بياناتك', fields: ['name', 'phone', 'note'] },
  { name: 'راجع واحجز', fields: [] },
]

export const firstWizard: Wizard = { step: 1, draft: emptyDraft, hasTried: false }

// الخطوة المعروضة: اللي وقف عندها، أو أول خطوة قبلها فيها ناقص
export function stepOf({ step, draft }: Wizard) {
  const errors = findErrors(draft)
  const missing = steps.findIndex(({ fields }) => fields.some((f) => errors[f]))
  return missing === -1 ? step : Math.min(step, missing + 1)
}

export function wizardReducer(wizard: Wizard, action: WizardAction): Wizard {
  const { draft } = wizard
  const step = stepOf(wizard)
  switch (action.type) {
    case 'branch_picked':
      if (action.branchId === draft.branchId) return wizard
      return { ...wizard, step, draft: { ...draft, branchId: action.branchId, service: '' } }
    case 'slot_picked': {
      const { branchId, service } = action.slot
      return { step: 3, draft: { ...draft, branchId, service }, hasTried: false }
    }
    case 'field_changed':
      return { ...wizard, step, draft: { ...draft, [action.field]: action.value } }
    case 'next_pressed': {
      if (step === steps.length) return wizard
      const next = stepOf({ ...wizard, step: step + 1 })
      return { ...wizard, step: next, hasTried: next === step }
    }
    case 'step_opened':
      return { ...wizard, step: action.step, hasTried: false }
    case 'booked':
      return firstWizard
    case 'restarted':
      return { ...firstWizard, draft: { ...emptyDraft, name: action.name, phone: action.phone } }
  }
}

// الشكل بس. القيم نفسها (فرع اتملى، خدمة اتشالت) شغلانة stepOf
export function isWizard(value: unknown) {
  const w = value as Wizard
  return (
    typeof w === 'object' &&
    w !== null &&
    Number.isInteger(w.step) &&
    w.step >= 1 &&
    w.step <= steps.length &&
    typeof w.hasTried === 'boolean' &&
    typeof w.draft === 'object' &&
    w.draft !== null &&
    Object.keys(emptyDraft).every((field) => typeof w.draft[field as keyof Draft] === 'string')
  )
}
//// wizardContext.ts
import { createContext, useContext } from 'react'
import type { Wizard, WizardAction } from './wizard'

export const WizardContext = createContext<Wizard | null>(null)
export const WizardDispatchContext = createContext<((action: WizardAction) => void) | null>(null)

export function useWizard() {
  const wizard = useContext(WizardContext)
  if (!wizard) throw new Error('useWizard محتاجة <WizardProvider> فوقيها')
  return wizard
}

export function useWizardDispatch() {
  const dispatch = useContext(WizardDispatchContext)
  if (!dispatch) throw new Error('useWizardDispatch محتاجة <WizardProvider> فوقيها')
  return dispatch
}
~~~

## ١. كل شاشة في ملف

**المشكلة:** [[import Reception from …]] فوق في [[App.tsx]] معناها إن كودها جوه الملف الأساسي. الزائر بينزّله، ومش هيستعمله.

~~~ts src/pages.ts
import { lazy } from 'react'

// الشاشات اللي مش كل زائر بيفتحها: كل واحدة في ملف لوحدها
export const makePage = {
  desk: () => lazy(() => import('./components/Reception')),
  states: () => lazy(() => import('./components/StatesPage')),
  ui: () => lazy(() => import('./components/UiPage')),
}

export type LatePage = keyof typeof makePage

export const firstPages = { desk: makePage.desk(), states: makePage.states(), ui: makePage.ui() }
~~~

- **[[import()]] جوه [[lazy]]:** Vite بيشوفها، ويعمل للشاشة ملف لوحدها، ومعاها الـ CSS بتاعها.
- **ليه [[makePage]] functions، مش ٣ شاشات وخلاص؟** [[lazy]] فشلت مرة؟ بتفضل حافظة الفشل، ومبتطلبش تاني أبدًا. «حاول تاني» محتاجة [[lazy]] جديدة، وده اللي بيعملها (درس «lazy و Suspense»).
- **[[Landing]] مش هنا:** دي أول حاجة كل زائر بيشوفها. لو اتأخرت، الموقع يفتح على «بيفتح…».
- **في ملف لوحده:** [[App]] بتقول إمتى الشاشة تظهر، والملف ده بيقول بتيجي منين.

## ٢. مكان الشاشة

كل شاشة محتاجة نفس ٣ حاجات: تتجهّز وهي متخبية، وبديل وهي بتنزل، ورسالة لو منزلتش. فبدل ما نكتبهم ٣ مرات:

~~~tsx src/components/PageSlot.tsx
import { Activity, Suspense, useState, type ReactNode } from 'react'
import ErrorBoundary from '../ui/ErrorBoundary'

export type Stage = 'ready' | 'opened' // حد قرّب من زرارها، أو فتحها

type PageSlotProps = {
  title: string
  stage?: Stage
  isShown: boolean
  onRetry: () => void
  children: ReactNode
}

export default function PageSlot({ title, stage, isShown, onRetry, children }: PageSlotProps) {
  const [retries, setRetries] = useState(0)
  if (!stage) return null

  function handleRetry() {
    setRetries(retries + 1)
    onRetry()
  }

  return (
    <Activity mode={stage === 'opened' ? 'visible' : 'hidden'}>
      <div hidden={!isShown}>
        <ErrorBoundary title={title} onRetry={handleRetry} canReload={retries > 0}>
          <Suspense
            fallback={
              <p role="status" className="page-wait">
                بيفتح {title}…
              </p>
            }
          >
            {children}
          </Suspense>
        </ErrorBoundary>
      </div>
    </Activity>
  )
}
~~~

- **[[stage]] ليها ٣ حالات:** مفيش: ولا حاجة في الصفحة، ولا طلب. [[ready]]: حد قرّب من الزرار. [[opened]]: دخلها.
- **[[Activity]] للتجهيز:** الشاشة بتترسم متخبية، فملفها بينزل. والـ effects لسه، يعني خط الشات مبيتفتحش عشان ماوس عدّى جنب زرار.
- **و [[<div hidden>]] بعد أول فتحة:** الأول خلّينا [[Activity]] تخبّي وتظهر على طول، وظهر عندنا طارق في الطابور مرتين. قايمة بتتغير، وجنبها [[Suspense]] بيحمّل، والـ [[Activity]] اتخبت: ده الـ bug اللي في درس «Activity» («صف اتكتب مرتين»). في ٦٠ تجربة سريعة حصل ١٢ مرة، وبالكود ده ولا مرة. وكمان الاستقبال محتاجة تفضل شغالة وهي متخبية: رسالة شات بتوصل والموظف في صفحة تانية.
- **[[ErrorBoundary]] برّه [[Suspense]]:** ملف منزلش بيعدّي على [[Suspense]] زي أي خطأ في الرسم. من غيرها الموقع كله يفضى.
- **[[retries]] هنا، مش في [[ErrorBoundary]]:** عدّادها هي بيرجع صفر كل ما «بيفتح…» يظهر، لأن من ناحيتها مفيش خطأ دلوقتي.
- **«حدّث الصفحة» من تاني فشل:** ممكن تكون نشرت نسخة جديدة، واسم الملف القديم مبقاش موجود. ساعتها ولا محاولة هتنفع غير بـ refresh.

TypeScript هيعترض على [[PageSlot]] لحد ما [[ErrorBoundary]] تعرف الاتنين دول:

~~~tsx src/ui/ErrorBoundary.tsx (اللي اتغير)
// مكان سطر type Props
type Props = { title: string; children: ReactNode; onRetry?: () => void; canReload?: boolean }

// في handleRetry، فوق this.setState
    this.props.onRetry?.()

// في render، مكان أول سطر
    const { title, children, canReload } = this.props

// تحت زرار «حاول تاني»
            {canReload && <Button onClick={() => location.reload()}>حدّث الصفحة</Button>}
~~~

السطرين في [[handleRetry]] في نفس الدوسة، فرسمة واحدة: الشاشة بترجع تترسم، والطلب الجديد جاهز.

دلوقتي [[App]]:

~~~tsx src/App.tsx
import { useState } from 'react'
import Footer from './components/Footer'
import Header, { type Page } from './components/Header'
import Landing from './components/Landing'
import PageSlot, { type Stage } from './components/PageSlot'
import { firstPages, makePage, type LatePage } from './pages'
import { firstDesks, type DeskData } from './queue'
import './ui/ui.css'
import './App.css'

export default function App() {
  const [page, setPage] = useState<Page>('site')
  const [desks, setDesks] = useState(firstDesks)
  const [pages, setPages] = useState(firstPages)
  const [stages, setStages] = useState<Partial<Record<Page, Stage>>>({})

  function handlePrepare(next: Page) {
    if (!stages[next]) setStages({ ...stages, [next]: 'ready' })
  }

  function handleOpen(next: Page) {
    setStages({ ...stages, [next]: 'opened' })
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function handleDeskChange(id: string, change: (desk: DeskData) => DeskData) {
    setDesks((all) => ({ ...all, [id]: change(all[id]) }))
  }

  const slotOf = (name: LatePage) => ({
    isShown: page === name,
    stage: stages[name],
    onRetry: () => setPages({ ...pages, [name]: makePage[name]() }), // القديمة حافظة الفشل
  })

  return (
    <div className="page">
      <Header page={page} onOpen={handleOpen} onPrepare={handlePrepare} />
      <main>
        <div hidden={page !== 'site'}>
          <Landing desks={desks} onDeskChange={handleDeskChange} />
        </div>
        <PageSlot title="شاشة الاستقبال" {...slotOf('desk')}>
          <pages.desk isShown={page === 'desk'} desks={desks} onDeskChange={handleDeskChange} />
        </PageSlot>
        <PageSlot title="حالات الفورم" {...slotOf('states')}>
          <pages.states />
        </PageSlot>
        <PageSlot title="معرض المكونات" {...slotOf('ui')}>
          <pages.ui />
        </PageSlot>
      </main>
      <Footer onOpen={handleOpen} onPrepare={handlePrepare} />
    </div>
  )
}
~~~

- **[[<pages.desk>]]:** اسم component ممكن يبقى خانة في object. كده «حاول تاني» بتغيّر الـ object، والسطر ده زي ما هو.
- **[[handlePrepare]] مبتلمسش شاشة اتفتحت:** من غير الشرط، الماوس عدّى على الزرار تاني يرجّعها [[ready]]، يعني متخبية.
- **[[setPage]] عادية، مش جوه [[startTransition]]:** جرّبناها. لو فيه إلغاء في السكة، React بتستنى رده الأول، والدوسة مبتعملش حاجة لحد 0.6 ثانية. العادية: 0.03.
- **الشاشتين الصغيرين بقوا بيفضلوا موجودين** بعد أول فتحة، زي الاستقبال. اللي كتبته في «حالات الفورم» تلاقيه لما ترجع.

TypeScript هيعترض على [[App]] لحد الملفين دول. الزراير هي اللي بتقول «حد قرّب»:

~~~tsx src/components/Header.tsx
import Button from '../ui/Button'
import Logo from './Logo'

export type Page = 'site' | 'desk' | 'states' | 'ui'

type HeaderProps = { page: Page; onOpen: (page: Page) => void; onPrepare: (page: Page) => void }

export default function Header({ page, onOpen, onPrepare }: HeaderProps) {
  const isSite = page === 'site'
  const next = isSite ? 'desk' : 'site'

  return (
    <header className="top">
      <p className="brand">
        <Logo /> دورك
      </p>
      <nav aria-label="أقسام الصفحة">
        {isSite && (
          <>
            <a href="#how">بيشتغل إزاي</a>
            <a href="#services">الخدمات</a>
            <a href="#branches">الفروع</a>
            <a href="#book">احجز</a>
          </>
        )}
        <Button onPointerEnter={() => onPrepare(next)} onFocus={() => onPrepare(next)} onClick={() => onOpen(next)}>
          {isSite ? 'شاشة الاستقبال' : 'ارجع للموقع'}
        </Button>
      </nav>
    </header>
  )
}
~~~

~~~tsx src/components/Footer.tsx
import Button from '../ui/Button'
import type { Page } from './Header'

type FooterProps = { onOpen: (page: Page) => void; onPrepare: (page: Page) => void }

const links: { page: Page; text: string }[] = [
  { page: 'states', text: 'حالات الفورم' },
  { page: 'ui', text: 'معرض المكونات' },
]

export default function Footer({ onOpen, onPrepare }: FooterProps) {
  return (
    <footer className="bottom">
      <p>دورك مشروع تعليمي. العيادات والصالونات والأسعار هنا مخترعة.</p>
      <div className="filters">
        {links.map(({ page, text }) => (
          <Button
            key={page}
            onPointerEnter={() => onPrepare(page)}
            onFocus={() => onPrepare(page)}
            onClick={() => onOpen(page)}
          >
            {text}
          </Button>
        ))}
      </div>
    </footer>
  )
}
~~~

- **[[onPointerEnter]] و [[onFocus]]:** الماوس والكيبورد. على الموبايل مفيش «قرّب»: الحدث بييجي مع اللمسة نفسها، فالشاشة بتبدأ تنزل قبل الدوسة بلحظة.
- **ليه مش [[import()]] مع الـ hover وخلاص؟** الملف بينزل بدري فعلًا، بس [[lazy]] لسه مبدأتش، فأول رسمة بتقف و«بيفتح…» تظهر 0.3 ثانية. جرّبناها. لما الشاشة نفسها تترسم متخبية، مفيش حاجة تتستنى.
- **وليه مش التلاتة من أول الصفحة؟** كل زائر كان هينزّلهم. رجعنا للمشكلة الأولى.

**شغّل وشوف:** افتح Network في التطوير، وقرّب من «معرض المكونات»: [[UiPage.tsx]] ظهر. والموقع كله زي الأول.

## ٣. ملفات المرضى

سيرفر وهمي تاني، والمفتاح هو الموبايل، لأن رقم الطابور بيتغيّر كل يوم:

~~~ts src/patients/server.ts
export type Info = { name: string; since: string; alert: string }
export type Visit = { id: number; date: string; note: string }

// ملفات وهمية، بالموبايل: الرقم اللي في الطابور بيتغيّر كل يوم
const infos: Record<string, Info> = {
  '01000000001': { name: 'سلمى حسن', since: '2023', alert: 'حساسية من البنسلين' },
  '01000000003': { name: 'هبة سمير', since: '2025', alert: '' },
  '01000000011': { name: 'نهى عادل', since: '2024', alert: 'صبغة من غير أمونيا' },
}

const visits: Record<string, Visit[]> = {
  '01000000001': [
    { id: 1, date: '12 نوفمبر', note: 'حشو ضرس' },
    { id: 2, date: '3 سبتمبر', note: 'كشف وأشعة' },
  ],
  '01000000003': [{ id: 3, date: '20 أكتوبر', note: 'تنضيف جير' }],
  '01000000011': [{ id: 4, date: '1 ديسمبر', note: 'صبغة بني' }],
}

let isDown = true // أول طلب لزيارات هبة بيفشل عن قصد

export async function askInfo(phone: string): Promise<Info | null> {
  await new Promise((resolve) => setTimeout(resolve, 400))
  return infos[phone] ?? null
}

export async function askVisits(phone: string): Promise<Visit[]> {
  await new Promise((resolve) => setTimeout(resolve, 1500))
  if (phone === '01000000003' && isDown) {
    isDown = false
    throw new Error('السيرفر رد بـ 500')
  }
  return visits[phone] ?? []
}
~~~

طلبين مش واحد: البيانات بتيجي في 0.4 ثانية، والزيارات في 1.5. وواحد من غير ملف بيرجع [[null]]: ده رد، مش خطأ.

~~~ts src/patients/files.ts
import { askInfo, askVisits, type Info, type Visit } from './server'

const infos = new Map<string, Promise<Info | null>>()
const visits = new Map<string, Promise<Visit[]>>()

function keep<T>(cache: Map<string, Promise<T>>, phone: string, ask: (phone: string) => Promise<T>) {
  let answer = cache.get(phone)
  if (!answer) {
    answer = ask(phone)
    cache.set(phone, answer)
  }
  return answer
}

export const getInfo = (phone: string) => keep(infos, phone, askInfo)
export const getVisits = (phone: string) => keep(visits, phone, askVisits)

export const forgetInfo = (phone: string) => infos.delete(phone)
export const forgetVisits = (phone: string) => visits.delete(phone)

export function forgetAll() {
  infos.clear()
  visits.clear()
}
~~~

- **نفس الموبايل، نفس الـ promise:** [[use]] بتتنادى مع كل رسمة. لو كل رسمة عملت promise جديدة، الشاشة تفضل تحمّل للأبد (درس «use(Promise)»).
- **الفشل محفوظ هو كمان:** زيارات هبة فشلت وهي متخبية، فالرسالة تستنى لحد ما تناديها. وبيتنسي لما حد يدوس «حاول تاني»، مش لوحده: لو مسحناه أول ما يفشل، الرسمة اللي بعدها تطلب من جديد، وتفشل، وتطلب.

## ٤. الملف على الشاشة

~~~tsx src/patients/PatientFile.tsx
import { Suspense, use } from 'react'
import { cleanPhone } from '../booking'
import type { Booking } from '../queue'
import ErrorBoundary from '../ui/ErrorBoundary'
import { forgetInfo, forgetVisits, getInfo, getVisits } from './files'

function Info({ phone }: { phone: string }) {
  const info = use(getInfo(phone))
  if (!info) return <p>أول زيارة: ملوش ملف.</p>
  return (
    <p>
      في الملف: <bdi>{info.name}</bdi>، من {info.since}
      {info.alert && <strong className="alert">{info.alert}</strong>}
    </p>
  )
}

function Visits({ phone }: { phone: string }) {
  const visits = use(getVisits(phone))
  if (visits.length === 0) return <p className="hint">مفيش زيارات قبل كده.</p>
  return (
    <dl>
      {visits.map(({ id, date, note }) => (
        <div key={id}>
          <dt>{date}</dt>
          <dd>{note}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function PatientFile({ patient }: { patient: Booking['patient'] }) {
  const phone = cleanPhone(patient.phone)

  return (
    <>
      <h2>
        ملف <bdi>{patient.name}</bdi>
      </h2>
      {phone === '' && <p>مفيش موبايل، فمفيش ملف. اكتبه من «عدّل» قبل ما تناديه.</p>}
      {phone !== '' && (
        <ErrorBoundary key={phone} title="الملف" onRetry={() => forgetInfo(phone)}>
          <Suspense fallback={<p role="status">بيجيب الملف…</p>}>
            <Info phone={phone} />
            <ErrorBoundary title="الزيارات" onRetry={() => forgetVisits(phone)}>
              <Suspense fallback={<p role="status">بيجيب الزيارات…</p>}>
                <Visits phone={phone} />
              </Suspense>
            </ErrorBoundary>
          </Suspense>
        </ErrorBoundary>
      )}
    </>
  )
}
~~~

- **حدّين جوه بعض:** البيانات توصل الأول وتظهر، والزيارات لسه «بيجيب…» في مكانها. بحدّ واحد، «حساسية من البنسلين» كانت هتستنى 1.5 ثانية وهي وصلت من 0.4.
- **الطلبين بيبدأوا سوا:** [[Visits]] جوه نفس الـ [[Suspense]] مع [[Info]]. لما [[Info]] تقف، React بتكمّل رسم اللي جنبها، فـ [[getVisits]] بتتنادى.
- **ولكل حدّ [[ErrorBoundary]]:** الزيارات فشلت؟ «حاول تاني» تنسى الزيارات بس، والبيانات مكانها.
- **[[key={phone}]]:** الموظف صلّح الموبايل من «عدّل»؟ ملف تاني، فالخطأ القديم ميفضلش مكتوب.
- **الاسم اللي في الملف مكتوب جنب الاسم اللي في الحجز:** رقم غلط بيفتح ملف حد تاني. لازم الموظف يشوف ده بعينه.
- **[[<dl>]] للزيارات:** كل تاريخ ومعاه حصل إيه.

~~~tsx src/patients/DeskFile.tsx
import { Activity } from 'react'
import { rowKey, type DeskData } from '../queue'
import PatientFile from './PatientFile'
import './patients.css'

export default function DeskFile({ desk }: { desk: DeskData }) {
  const { current, queue } = desk
  const next = queue.find((b) => b.hasArrived)
  const people = [current, next].filter((b) => !!b)

  return (
    <section className="file" aria-label="ملف اللي جوه">
      {!current && <p className="hint">نادي أول واحد، وملفه يظهر هنا.</p>}
      {people.map((b) => (
        <Activity key={rowKey(b)} mode={b === current ? 'visible' : 'hidden'}>
          <PatientFile patient={b.patient} />
        </Activity>
      ))}
    </section>
  )
}
~~~

- **اللي جوه ظاهر، واللي بعده متخبي:** نفس الـ [[key]] قبل النداء وبعده، فالنداء بيغيّر [[mode]] بس. الملف اللي كان متجهّز يظهر، ومفيش طلب.
- **أول واحد علّمته «وصل»، مش أول واحد في الطابور:** «نادي اللي بعده» بتختار كده، فلازم نجهّز نفس الشخص.
- **هنا [[Activity]] آمنة:** كل ملف في [[Activity]] لوحده، والزيارات جوه [[Suspense]] بتاعها. مفيش قايمة بتتغير جنب حاجة بتحمّل.

## ٥. التوصيل

[[Desk]] تاخد مكان فاضي تحت التذكرة والفورم، ومتعرفش هيتحط فيه إيه:

~~~tsx src/components/Desk.tsx (اللي اتغير)
// مكان import بتاع react
import { useRef, useState, type ReactNode } from 'react'

// في type DeskProps، تحت onRun
  children?: ReactNode // تحت التذكرة

// مكان أول سطر في Desk
  const { branchId, services, hours, saved, desk, sending, lost, onChange, onRun, children } = props

// تحت قفلة <div className="desk-top">، بعد سطر فاضي
      {children}
~~~

~~~tsx src/components/Reception.tsx (اللي اتغير)
// فوق import بتاع queue
import DeskFile from '../patients/DeskFile'
import { forgetAll } from '../patients/files'

// في handleNewDay، تحت const day
    forgetAll() // ملفات امبارح متفضلش على الجهاز

// مكان قفلة <Desk />
              >
                {b.id === openBranch.id && <DeskFile desk={view(b.id).desk} />}
              </Desk>
~~~

- **[[children]] بدل ما [[Desk]] تعمل import للملفات:** الملفات في [[patients/]]، و [[Desk]] مش محتاجة تعرف. واختبارات الطابور تفضل على الطابور.
- **[[b.id === openBranch.id]]:** لوحات الفروع كلها مرسومة، والمقفولة متخبية. من غير الشرط كل فرع يطلب ملفاته، ومحدش بيبص عليه.
- **[[view(b.id).desk]] مش [[desks[b.id]]]:** اللي بيتلغي دلوقتي مبيتناداش، فمتجهّزش ملفه.
- **[[forgetAll]]:** بيانات مرضى امبارح مش لازم تفضل في الذاكرة على جهاز الاستقبال.

**شغّل وشوف:** اعمل اللي في «خلصت لما» كله. وحاجة اتغيّرت من غير ما نقصد: «اليوم بدأ» فوق الشاشة بقت الساعة اللي الاستقبال اتجهّزت فيها، مش اللي الموقع فتح فيها. وده أصح: قبل كده كانت بتتحسب والزائر لسه بيقرا الأسعار.

## ٦. الاختبارات

**القاعدة هنا:** أي رسمة ممكن تقف على promise لازم تبقى جوه [[await act(async () => …)]]. من غيرها الاختبار بيفضل على البديل، وساعات بينجح وساعات لأ.

~~~tsx src/components/PageSlot.test.tsx
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { lazy, useEffect, useState } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import PageSlot, { type Stage } from './PageSlot'

const load = vi.fn<() => Promise<{ default: () => React.ReactNode }>>()
const connect = vi.fn()

function Reports() {
  useEffect(() => connect(), [])
  return <h1>التقارير</h1>
}

function Site({ stage, isShown }: { stage?: Stage; isShown: boolean }) {
  const [Page, setPage] = useState(() => lazy(load))
  return (
    <PageSlot title="التقارير" stage={stage} isShown={isShown} onRetry={() => setPage(() => lazy(load))}>
      <Page />
    </PageSlot>
  )
}

const start = (stage: Stage | undefined, isShown: boolean) => render(<Site stage={stage} isShown={isShown} />)

async function show(stage: Stage | undefined, isShown: boolean) {
  const { rerender } = await act(async () => start(stage, isShown))
  const again = (next: Stage, shown: boolean) => rerender(<Site stage={next} isShown={shown} />)
  return (next: Stage, shown: boolean) => act(async () => again(next, shown))
}

beforeEach(() => {
  connect.mockReset()
  load.mockReset().mockResolvedValue({ default: Reports })
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

it('محدش قرّب: مفيش طلب. قرّب: بتتجهّز متخبية من غير اشتراكات. فتح: على طول', async () => {
  const change = await show(undefined, false)
  expect(load).not.toHaveBeenCalled()

  await change('ready', false)
  expect(load).toHaveBeenCalledTimes(1)
  expect(screen.getByText('التقارير')).not.toBeVisible()
  expect(connect).not.toHaveBeenCalled() // الاشتراكات لسه

  await change('opened', true)
  expect(screen.getByRole('heading', { name: 'التقارير' })).toBeVisible()
  expect(load).toHaveBeenCalledTimes(1)
  expect(connect).toHaveBeenCalledTimes(1)

  await change('opened', false)
  await change('opened', true)
  expect(connect).toHaveBeenCalledTimes(1) // التنقل بعدها مبيقفلش ولا بيفتح
})

it('الملف منزلش: رسالة، وكل محاولة بتطلب من جديد، والتانية معاها «حدّث الصفحة»', async () => {
  const user = userEvent.setup()
  load.mockRejectedValueOnce(new Error('offline')).mockRejectedValueOnce(new Error('offline'))
  await show('opened', true)
  expect(screen.getByRole('alert')).toHaveTextContent('«التقارير» وقف')
  expect(screen.queryByRole('button', { name: 'حدّث الصفحة' })).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'حاول تاني' }))
  expect(await screen.findByRole('button', { name: 'حدّث الصفحة' })).toBeVisible()
  expect(document.body).not.toHaveFocus()

  await user.click(screen.getByRole('button', { name: 'حاول تاني' }))
  expect(await screen.findByRole('heading', { name: 'التقارير' })).toBeVisible()
  expect(load).toHaveBeenCalledTimes(3)
})
~~~

~~~ts src/patients/files.test.ts
import { beforeEach, expect, it, vi } from 'vitest'
import { forgetAll, forgetVisits, getInfo, getVisits } from './files'
import { askInfo, askVisits } from './server'

vi.mock('./server')

beforeEach(() => {
  forgetAll()
  vi.mocked(askInfo).mockReset().mockResolvedValue(null)
  vi.mocked(askVisits).mockReset().mockResolvedValue([])
})

it('نفس الموبايل: طلب واحد، ونفس الـ promise', () => {
  expect(getInfo('01000000001')).toBe(getInfo('01000000001'))
  getInfo('01000000003')

  expect(askInfo).toHaveBeenCalledTimes(2)
})

it('الفشل بيفضل محفوظ لحد ما يتنسي', async () => {
  vi.mocked(askVisits).mockRejectedValueOnce(new Error('500'))
  await expect(getVisits('01000000003')).rejects.toThrow('500')
  await expect(getVisits('01000000003')).rejects.toThrow('500')
  expect(askVisits).toHaveBeenCalledTimes(1)

  forgetVisits('01000000003')
  await expect(getVisits('01000000003')).resolves.toEqual([])
})
~~~

~~~tsx src/patients/DeskFile.test.tsx
import { act, render, screen, within } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { callNext, firstDesks, type DeskData } from '../queue'
import DeskFile from './DeskFile'
import { forgetAll } from './files'
import { askInfo, askVisits, type Info, type Visit } from './server'

vi.mock('./server')

// الرد بيوصل لما الاختبار يقول
const infos: Record<string, (info: Info | null | Error) => void> = {}
const visits: Record<string, (visits: Visit[] | Error) => void> = {}

function hold<T>(answers: Record<string, (answer: T | Error) => void>, phone: string) {
  return new Promise<T>((resolve, reject) => {
    answers[phone] = (answer) => (answer instanceof Error ? reject(answer) : resolve(answer))
  })
}

beforeEach(() => {
  forgetAll()
  vi.spyOn(console, 'error').mockImplementation(() => {}) // React بيكتب كل غلط اتمسك
  vi.mocked(askInfo)
    .mockReset()
    .mockImplementation((phone) => hold(infos, phone))
  vi.mocked(askVisits)
    .mockReset()
    .mockImplementation((phone) => hold(visits, phone))
})

const salma = '01000000001'
const heba = '01000000003'
const waiting = firstDesks.nakheel // سلمى وصلت، وكريم لسه، وهبة وصلت
const inside = callNext(waiting) // سلمى جوه، وبعدها هبة

const file = () => within(screen.getByRole('region', { name: 'ملف اللي جوه' }))

const start = (desk: DeskData) => render(<DeskFile desk={desk} />)

// الرسم نفسه بيقف على promise، فلازم يبقى جوه act بـ await
async function show(desk: DeskData) {
  const { rerender } = await act(async () => start(desk))
  const again = (next: DeskData) => rerender(<DeskFile desk={next} />)
  return (next: DeskData) => act(async () => again(next))
}
const answer = (send: () => void) => act(async () => send())

it('البيانات الأول، والزيارات بعدها في مكانها', async () => {
  await show(inside)
  expect(file().getByRole('heading', { name: 'ملف سلمى' })).toBeVisible()
  expect(file().getByRole('status')).toHaveTextContent('بيجيب الملف…')
  expect(askVisits).toHaveBeenCalledWith(salma) // الطلبين بدأوا سوا

  await answer(() => infos[salma]({ name: 'سلمى حسن', since: '2023', alert: 'حساسية من البنسلين' }))
  expect(file().getByText('حساسية من البنسلين')).toBeVisible()
  expect(file().getByRole('status')).toHaveTextContent('بيجيب الزيارات…')

  await answer(() => visits[salma]([{ id: 1, date: '12 نوفمبر', note: 'حشو ضرس' }]))
  expect(file().getByRole('definition')).toHaveTextContent('حشو ضرس')
  expect(file().queryByRole('status')).not.toBeInTheDocument()
})

it('اللي بعده بيتجهّز وهو متخبي، ومع النداء ملفه على طول', async () => {
  const change = await show(waiting)
  expect(file().getByText('نادي أول واحد، وملفه يظهر هنا.')).toBeVisible()
  expect(askInfo).toHaveBeenCalledWith(salma)
  await answer(() => infos[salma](null))
  await answer(() => visits[salma]([]))
  expect(file().queryByRole('heading')).not.toBeInTheDocument()
  const title = file().getByRole('heading', { hidden: true })

  await change(inside)
  expect(file().getByRole('heading')).toBe(title) // نفس العنصر، مش رسمة جديدة
  expect(title).toHaveTextContent('ملف سلمى')
  expect(file().getByText('أول زيارة: ملوش ملف.')).toBeVisible()
  expect(file().getByText('مفيش زيارات قبل كده.')).toBeVisible()
  expect(file().queryByRole('status')).not.toBeInTheDocument()
  expect(vi.mocked(askInfo).mock.calls).toEqual([[salma], [heba]]) // ودور هبة تتجهّز
})

it('الزيارات فشلت وهو متخبي: تتقال مع النداء، والبيانات مكانها، و«حاول تاني» بيطلب فعلًا', async () => {
  const change = await show(inside)
  await answer(() => infos[heba]({ name: 'هبة سمير', since: '2025', alert: '' }))
  await answer(() => visits[heba](new Error('500')))
  expect(file().queryByRole('alert')).not.toBeInTheDocument()

  await change(callNext(inside))
  expect(file().getByRole('alert')).toHaveTextContent('«الزيارات» وقف')
  expect(file().getByText('هبة سمير')).toBeVisible()

  await answer(() => file().getByRole('button', { name: 'حاول تاني' }).click())
  await answer(() => visits[heba]([{ id: 3, date: '20 أكتوبر', note: 'تنضيف جير' }]))
  expect(file().getByRole('definition')).toHaveTextContent('تنضيف جير')
  expect(vi.mocked(askVisits).mock.calls.filter(([phone]) => phone === heba)).toHaveLength(2)
})

it('البيانات نفسها فشلت: الملف كله وقف، و«حاول تاني» بيطلبها هي بس', async () => {
  await show(inside)
  await answer(() => infos[salma](new Error('500')))
  expect(file().getByRole('alert')).toHaveTextContent('«الملف» وقف')

  await answer(() => file().getByRole('button', { name: 'حاول تاني' }).click())
  await answer(() => infos[salma]({ name: 'سلمى حسن', since: '2023', alert: '' }))
  expect(file().getByText('سلمى حسن')).toBeVisible()
  expect(vi.mocked(askInfo).mock.calls.filter(([phone]) => phone === salma)).toHaveLength(2)
  expect(vi.mocked(askVisits).mock.calls.filter(([phone]) => phone === salma)).toHaveLength(1)
})

it('من غير موبايل: مفيش طلب. ورقم فشل واتصلّح: ملف جديد من غير الخطأ القديم', async () => {
  const karim = (phone: string) => ({ ...waiting.queue[1], hasArrived: true, patient: { name: 'كريم', phone } })
  const change = await show({ ...waiting, queue: [], current: karim('') })
  expect(file().getByText(/مفيش موبايل/)).toBeVisible()
  expect(askInfo).not.toHaveBeenCalled()

  await change({ ...waiting, queue: [], current: karim('0100 000 0009') })
  await answer(() => infos['01000000009'](new Error('500')))
  expect(file().getByRole('alert')).toHaveTextContent('«الملف» وقف')

  await change({ ...waiting, queue: [], current: karim('٠١٠٠ 000 0003') })
  await answer(() => infos[heba]({ name: 'هبة سمير', since: '2025', alert: '' }))
  expect(file().getByText('هبة سمير')).toBeVisible() // الاسم اللي في الملف باين، عشان الموظف ياخد باله
})
~~~

والاختبارات القديمة مش عايزة ملفات، فبنحط بديل فاضي مكان [[DeskFile]]:

~~~tsx src/useDeskOps.test.tsx (اللي اتغير)
// تحت vi.mock بتاع الشات
vi.mock('./patients/DeskFile') // بيقف على promise، وله اختباراته
~~~

~~~tsx src/components/Reception.test.tsx (اللي اتغير)
// مكان import بتاع testing-library/react
import { act, createEvent, fireEvent, render, screen, within } from '@testing-library/react'

// فوق import بتاع Reception
import DeskFile from '../patients/DeskFile'
import { getInfo } from '../patients/files'

// تحت vi.mock بتاع الشات
vi.mock('../patients/DeskFile') // بيقف على promise، وله اختباراته

// في اختبار «يوم جديد: بيسأل»، تحت render
  const oldFile = getInfo('01000000001')

// تحت آخر سطر في نفس الاختبار
  expect(getInfo('01000000001')).not.toBe(oldFile) // ملفات امبارح اتنسيت

// تحت آخر سطر في الملف، بعد سطر فاضي
it('ملف اللي جوه: للفرع المفتوح بس، ومن الطابور اللي على الشاشة', async () => {
  const user = userEvent.setup()
  const names = () => vi.mocked(DeskFile).mock.lastCall?.[0].desk.queue.map((b) => b.patient.name)
  let answer = () => {}
  render(<Page send={({ booking }) => new Promise((resolve) => (answer = () => resolve(booking)))} />)
  expect(names()).toEqual(['سلمى', 'كريم', 'هبة'])

  await user.click(button('الغي سلمى'))
  await user.click(button('الغي الحجز'))
  expect(names()).toEqual(['كريم', 'هبة']) // قبل الرد
  await act(async () => answer())

  await user.click(screen.getByRole('tab', { name: /^صالون ورد/ }))
  expect(names()).toEqual(['نهى', 'منة'])
})
~~~

~~~tsx src/App.test.tsx (اللي اتغير)
// مكان import بتاع testing-library/react
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'

// تحت vi.mock بتاع الشات
vi.mock('./patients/DeskFile') // بيقف على promise، وله اختباراته

// ملف الشاشة دي بينزل أو لأ، على حسب الاختبار
const net = vi.hoisted(() => ({ isDown: false }))
vi.mock('./components/StatesPage', (original) => {
  if (net.isDown) throw new Error('offline')
  return original()
})

// أول فتحة بتقف على ملف بينزل، فلازم await act
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const open = (name: string) => act(async () => press(name))
const slow = { timeout: 5000 } // الملف بينزل على مهله لو الجهاز مشغول

// مكان أول دوسة على «شاشة الاستقبال»، والسطر اللي تحتها
  await open('شاشة الاستقبال')
  await waitFor(() => expect(vi.mocked(openChat).mock.lastCall?.[0]).toBe('nakheel'), slow)

// تحت سطر «طارق، كشف»
  await screen.findByText('#28', { selector: 'li *' }, slow) // ردّه وصل

// فوق آخر سطر في الاختبار ده
  await user.click(screen.getByRole('button', { name: 'شاشة الاستقبال' })) // الرد لسه مجاش
  expect(screen.queryByText(/^بيفتح/)).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'ارجع للموقع' }))

// مكان اختبار «معرض المكونات» كله، لآخر الملف
it.each([
  ['شاشة الاستقبال', 'استقبال عيادة النخيل', fireEvent.pointerEnter],
  ['شاشة الاستقبال', 'استقبال عيادة النخيل', fireEvent.focus],
  ['معرض المكونات', 'معرض المكونات', fireEvent.pointerEnter],
  ['معرض المكونات', 'معرض المكونات', fireEvent.focus],
])('«%s»: حد قرّب فاتجهّزت متخبية، والدوسة بتظهر نفس العنوان', async (name, heading, comeNear) => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  render(<App />)

  await act(async () => comeNear(screen.getByRole('button', { name })))
  const title = await screen.findByText(heading, { selector: 'h1' }, slow)
  expect(title).not.toBeVisible()

  await open(name)
  expect(title).toBeVisible()
  await open('ارجع للموقع')
  expect(title).not.toBeVisible()
})

it('الملف منزلش: رسالة، و«حاول تاني» بيطلبه من جديد', async () => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  vi.spyOn(console, 'error').mockImplementation(() => {})
  net.isDown = true
  render(<App />)
  await open('حالات الفورم')
  expect(await screen.findByRole('alert', {}, slow)).toHaveTextContent('«حالات الفورم» وقف')

  net.isDown = false
  await open('حاول تاني')
  const title = await screen.findByRole('heading', { level: 1 }, slow)
  fireEvent.pointerEnter(screen.getByRole('button', { name: 'حالات الفورم' }))
  expect(title).toBeVisible() // مفتوحة، فمبترجعش للتجهيز
})
~~~

- **[[#28]] قبل ما نكمّل:** لو رد حجز طارق وصل في نص دوسة تانية، وفيه إلغاء مستني وراه، [[act]] بتسيب الرسمة واقفة للأبد. حصل عندنا في الاختبارات بس، ولما الجهاز كان مشغول. في Chrome محصلش.
- **[[slow]]:** أول [[import()]] في الاختبار بياخد وقته، والحد العادي ثانية.
- **[[net.isDown]]:** [[vi.mock]] بتشتغل قبل كل الملف، فالمتغيّر اللي جواها لازم يتعمل بـ [[vi.hoisted]]. لما الملف يفشل، [[import()]] اللي بعدها بتنادي الـ mock من جديد، زي الشبكة.

~~~powershell
npx vitest run
npm run check
~~~

لازم تشوف [[224 passed]].

## الملفات

~~~text dork
src/components/PageSlot.test.tsx    جديد
src/components/PageSlot.tsx         جديد
src/pages.ts                        جديد
src/patients/DeskFile.test.tsx      جديد
src/patients/DeskFile.tsx           جديد
src/patients/PatientFile.tsx        جديد
src/patients/files.test.ts          جديد
src/patients/files.ts               جديد
src/patients/patients.css           جديد
src/patients/server.ts              جديد
src/App.css                         اتغير
src/App.test.tsx                    اتغير
src/App.tsx                         اتغير
src/components/Desk.tsx             اتغير
src/components/Footer.tsx           اتغير
src/components/Header.tsx           اتغير
src/components/Reception.test.tsx   اتغير
src/components/Reception.tsx        اتغير
src/ui/ErrorBoundary.tsx            اتغير
src/useDeskOps.test.tsx             اتغير
~~~

وباقي الملفات زي ما هي.

## كل فولدر، وليه

~~~text الفولدرات
dork/
  .github/workflows/   النشر: GitHub بيشغّل الملف ده مع كل push
  public/              بيتنسخ زي ما هو من غير Vite: أيقونة التاب
  server/              برامج Node، مش React: سيرفر المواعيد والشات في التطوير
  src/                 كل اللي بيوصل للمتصفح
    ui/                مكونات متعرفش حاجة عن الطوابير: زرار، رسالة، تابات، خانات. تتنقل لأي مشروع
    components/        شاشات «دورك» وأجزاؤها: الموقع، والحجز، والاستقبال
    patients/          جديد. ملف المريض كله: طلباته، وذاكرته، وشكله، والـ CSS، واختباراته
    test/              تجهيز الاختبارات كلها قبل ما تبدأ
    App.tsx            الشاشة المفتوحة، والطوابير اللي كل الشاشات بتشوفها
    pages.ts           جديد. الشاشات اللي بتنزل لوحدها، وكل واحدة بتيجي منين
    data.ts            الفروع والخدمات والأسعار
    queue.ts           حسابات من غير React، فاختبارها من غير صفحة. وزيه ops و booking و board و wizard و format
    server.ts          الكلام مع السيرفر. وزيه slots و chat
    useDeskOps.ts      hooks: شغل من غير شكل. وزيه useLocalStorage و useSavedReducer
~~~

**[[patients/]] أول فولدر بالموضوع، مش بالنوع.** الشكل والطلبات والـ CSS والاختبارات بتوع ملف المريض جنب بعض، لأنهم بيتغيّروا سوا. ليه الباقي مش كده؟ [[ui/]] و [[components/]] كبروا قبل ما يبقى فيه مواضيع منفصلة، ونقلهم دلوقتي يغيّر كل [[import]] ومش هيغيّر حاجة على الشاشة. الموضوع الجديد هو الوقت الصح تبدأ فيه.

## اتجرّب

**الحجم، من [[npm run build]] بعد gzip:** الملف الأساسي كان 83.21 kB وبقى 77.25. الاستقبال لوحدها 5.76. الفرق صغير لأن معظم الملف React نفسها. أول شاشة فيها رسوم أو خريطة هتفرق أكتر بكتير، والمكان جاهز ليها.

**٣٨ كسرة، سطر في كل مرة،** والاختبارات مسكتهم كلهم. أهمهم:

| الكسرة | وقع |
|---|---|
| «حاول تاني» من غير [[lazy]] جديدة | «الملف منزلش» في [[App.test.tsx]] |
| [[handlePrepare]] من غير الشرط | نفسه: الشاشة المفتوحة استخبت |
| [[onPointerEnter]] أو [[onFocus]] اتشالت من زرار | «حد قرّب فاتجهّزت متخبية» |
| [[mode]] دايمًا [[visible]] | «محدش قرّب»: الاشتراك اتفتح بدري |
| الـ [[Suspense]] اللي جوه اتشالت | «البيانات الأول، والزيارات بعدها» |
| [[key={phone}]] اتشالت | «ورقم فشل واتصلّح»: الخطأ القديم فضل |
| أول واحد في الطابور، مش أول واحد وصل | «اللي بعده بيتجهّز وهو متخبي» |
| [[key]] تانية بعد النداء | نفسه: الملف اترسم من جديد |
| [[desks]] بدل [[view]] | «ملف اللي جوه: للفرع المفتوح بس» |
| [[forgetAll]] اتشالت | «يوم جديد: بيسأل» |

**وده اللي شفناه في Chrome، على الـ build، بسكريبت:**

- **أول الصفحة:** ملف [[index]] والـ CSS بتاعه بس. الاستقبال نزلت مع الماوس، ومعرض المكونات مع [[Tab]].
- **ماوس على الزرار 0.1 ثانية وبعدها دوسة:** الشاشة فتحت على طول. لمسة على موبايل من غير تجهيز: «بيفتح…» حوالي 0.3 ثانية.
- **نت بطيء (تأخير 400ms و 60 kB في الثانية):** 0.6 ثانية من غير ماوس، وعلى طول بعد ثانية ونص من الوقوف عليه.
- **النت مقطوع:** رسالة، وكل «حاول تاني» بيطلب، والمؤشر على مكان الشاشة. رجع النت: فتحت، والـ CSS بتاعها معاها.
- **النت قطع والماوس على الزرار، ورجع قبل الدوسة:** الرسالة بتظهر برضه، لأن المحاولة خلصت. دوسة على «حاول تاني» بتفتحها.
- **أول نداء بعد ثانيتين ونص:** ملف سلمى كله في 20ms. نداء من غير تجهيز: البيانات بعد حوالي نص ثانية، والزيارات بعد 1.5.
- **كل اللي تحت الملف،** على 1240 و 390 و 320، من «بيجيب…» لحد الزيارات: مفيش حاجة اتحركت.
- **إلغاء في السكة، ورحت وجيت بين الشاشات:** ٦٠ مرة بتوقيت عشوائي، والطابور مظبوط فيهم كلهم.

الموبايل الحقيقي متجرّبش: اللمسة هنا من Chrome.

## لما يبقى فيه سيرفر حقيقي

- **ملف المريض بيانات خاصة:** السيرفر هو اللي يتأكد إن اللي بيسأل موظف في الفرع ده، مع كل طلب. إخفاء الزرار مش حماية، وكود الشاشة أي حد يقدر ينزّله.
- **الموبايل ميتكتبش في اللينك:** اللينكات بتتسجّل في logs. ابعت [[id]] المريض.
- **ملف اتغيّر من جهاز تاني:** الـ [[Map]] هنا هترجّع القديم لحد يوم جديد. مكتبة زي TanStack Query بتجدّد لوحدها، وليها وحدة جاية.
- **بعد كل نشر:** سيب ملفات النسخة اللي فاتت على السيرفر كام يوم. اللي فاتح الموقع من امبارح يلاقي ملفه، بدل «حدّث الصفحة».

**الغلطات اللي هتقابلك:** [[lazy(() => …)]] جوه [[App]]: كل رسمة [[lazy]] جديدة، فالشاشة المفتوحة ترجع لـ «بيفتح…» والمؤشر يضيع. و [[import Reception]] عادية فضلت في مكان تاني: الملف يرجع جوه [[index]]، و Vite يكتب [[INEFFECTIVE_DYNAMIC_IMPORT]]. و [[getInfo]] من غير الـ [[Map]]: «بيجيب الملف…» للأبد، ومن غير رسالة. و [[<Suspense>]] حوالين [[<main>]] كلها بدل كل شاشة: أول فتحة تمسح الموقع كله.

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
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
