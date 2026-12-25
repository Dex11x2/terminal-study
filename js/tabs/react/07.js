// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "refs و effects: لما تتعامل مع حاجة برّه React",
      l: 1,
      n: "هتوصّل React بالمتصفح والشبكة وتقفل اللي فتحته: من غير loops، ولا اشتراكات متسابة، ولا ردود متلخبطة.",
      pre: [{ to: "js/fetch و AbortController", why: R`[[res.ok]]، والإلغاء بـ [[signal]]` }, { to: "js/event loop", why: R`مين بيشتغل قبل مين` }, { to: "react/derived state", why: R`القيمة المحسوبة مش محتاجة effect` }],
      goal: [
        R`تفتكر قيمة من غير رسمة، وتمسك أي عنصر على الصفحة وتقوله يعمل إيه.`,
        R`تفتح اتصال أو timer أو listener مع الشاشة، وتثبت بالعدّ إنه اتقفل.`,
        R`تقرا effect وتقول هيشتغل تاني إمتى، وتصلّحه من غير ما تسكّت الـ lint.`,
        R`تجيب بيانات من سيرفر بطيء، والرد القديم ميكتبش فوق الجديد.`,
        R`تعرض «بيحمّل» والخطأ و«جرّب تاني»، وكل واحد في وقته.`
      ],
      projects: [
        { lvl: "صغير", dir: "break-timer", t: R`تايمر استراحة مبيتأخرش`,
          what: R`بطاقة لكل دكتور: مدة، و«ابدأ» و«وقّف» و«من الأول»، ورسالة لما تخلص. المطلوب الصعب: لو التاب نام أو الجهاز علّق ٣ ثواني، التايمر ميتأخرش ٣ ثواني. بطاقتين على الصفحة، وكل واحدة لوحدها. من دروس «useRef» و«useEffect» و«dependency array».`,
          done: R`شغّل البطاقة اللي ١٠ ثواني جنب ساعة موبايلك: بيخلصوا سوا، حتى لو رُحت تاب تاني ورجعت. و«وقّف» ثم «كمّل» بيكمّل من نفس الرقم.`,
          ext: R`صوت قصير لما تخلص (سببه effect ولا دوسة؟). أو احفظ [[endsAt]] في [[localStorage]]، وخلّي التايمر يكمّل بعد Refresh.`,
          sol: R`**الشكل النهائي.** شغّل د. سامي، ووقّفه، وكمّل:

~~~react 330 App.tsx
import BreakTimer from './BreakTimer'
import './App.css'

export default function App() {
  return (
    <main className="page">
      <h1>استراحات الدكاترة</h1>
      <div className="timers">
        <BreakTimer name="د. هالة" seconds={900} />
        <BreakTimer name="د. سامي" seconds={10} />
      </div>
    </main>
  )
}
//// BreakTimer.tsx
import { useEffect, useState } from 'react'
import { clock } from './clock'

export default function BreakTimer({ name, seconds }: { name: string; seconds: number }) {
  const full = seconds * 1000
  const [left, setLeft] = useState(full) // فاضل كام ms في آخر مرة بصّينا
  const [endsAt, setEndsAt] = useState<number | null>(null) // هتخلص الساعة كام. null: واقف

  useEffect(() => {
    if (endsAt === null) return
    const timer = setInterval(() => {
      const rest = Math.max(0, endsAt - Date.now())
      setLeft(rest)
      if (rest === 0) setEndsAt(null)
    }, 200)
    return () => clearInterval(timer)
  }, [endsAt])

  function handlePause() {
    if (endsAt === null) return
    setLeft(Math.max(0, endsAt - Date.now()))
    setEndsAt(null)
  }

  function handleReset() {
    setLeft(full)
    setEndsAt(null)
  }

  const isRunning = endsAt !== null
  const isDone = left === 0
  return (
    <section className={isDone ? 'timer done' : 'timer'} aria-label={'استراحة ' + name}>
      <h2>{name}</h2>
      <p className="left" role="timer">
        {clock(left)}
      </p>
      <p role="status">{isDone ? 'الاستراحة خلصت' : ''}</p>
      <div className="buttons">
        <button className="button strong" disabled={isRunning || isDone} onClick={() => setEndsAt(Date.now() + left)}>
          {left < full && !isDone ? 'كمّل' : 'ابدأ'}
        </button>
        <button className="button" disabled={!isRunning} onClick={handlePause}>
          وقّف
        </button>
        <button className="button" disabled={left === full && !isRunning} onClick={handleReset}>
          من الأول
        </button>
      </div>
    </section>
  )
}
//// clock.ts
// 61000 → "1:01". بيقرّب لفوق: 0:00 معناها خلصت فعلًا
export function clock(ms: number) {
  const seconds = Math.ceil(ms / 1000)
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 620px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; color: #17323a; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.timers { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr)); gap: 16px; }
.timer { display: grid; gap: 8px; justify-items: center; text-align: center; border: 2px solid #17323a; border-radius: 40px 40px 14px 14px; padding: 20px 14px; }
.timer h2 { font-size: 18px; margin: 0; }
.timer p { margin: 0; min-height: 1.6em; }
.timer .left { font-size: 46px; font-weight: 800; line-height: 1.2; font-variant-numeric: tabular-nums; direction: ltr; }
.timer.done { background: #17323a; color: #ffd479; }
.buttons { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
~~~

**ليه كده:**

- **بنخزّن هيخلص الساعة كام، مش عدّى كام.** الـ interval بيسأل الساعة كل ٢٠٠ms ويطرح. لو اتأخر، السؤال الجاي بيجيب الرقم الصح. لو كنا بننقّص واحد كل دقّة، كل دقّة ضاعت كانت هتبقى ثانية زيادة.
- **[[endsAt]] هي السبب الوحيد للـ timer.** رقم: فيه timer. [[null]]: مفيش. فـ «وقّف» و«من الأول» و«خلصت» كلهم سطر واحد، والـ cleanup بيقفل في كل الحالات، وكمان لو البطاقة خرجت.
- **[[left]] جنبها** عشان وهو واقف مفيش [[endsAt]] نحسب منها.
- **[[clock]] بتقرّب لفوق:** أول ما تدوس بيفضل 0:10 ثانية كاملة، و 0:00 معناها خلص فعلًا.
- **الزراير مقفولة بدل ما تختفي:** دوستين على «ابدأ» مبيعملوش حاجة تانية.

**الغلطات اللي هتقابلك:** [[setLeft(left - 1000)]] جوه الـ interval: بيقف عند أول رقم (قسم «الـ timer اللي واقف على ١»). وتحط [[left]] في الـ array: timer جديد كل ٢٠٠ms.

**اتجرّب** في Chrome مع StrictMode: ضغطتين على «ابدأ»، وبعد 2.1 ثانية 0:08. جمّدنا الصفحة ٣ ثواني، ولما فاقت كانت على 0:05 زي الساعة. وقف ثانية ونص على 0:05 متحركش. و«من الأول» وهو شغال رجّعه 0:10 ووقف. والبطاقة التانية متلمستش. وشكله على 320 و 390 و 1000.` },
        { lvl: "صغير", dir: "first-error", t: R`المؤشر على أول خانة غلط`,
          what: R`فورم ملف مريض بـ ٥ خانات. لما تبعته ناقص: كل خانة غلط تقول غلطها، وسطر بيقول فاضل كام، والمؤشر ينزل على **أول** واحدة فيهم بترتيب الشاشة. ولما يتبعت: المؤشر يروح لرسالة النجاح، عشان اللي بيسمع الصفحة يعرف. من درسين «useRef» و«DOM refs».`,
          done: R`املا الفورم كله من الكيبورد: Enter بيوصّلك كل مرة للخانة اللي بعدها محتاجة شغل، من غير ما تلمس الماوس.`,
          ext: R`فوق الفورم قايمة بالغلطات، وكل واحدة زرار بيوديك لخانتها: الـ [[Map]] موجودة أصلًا. أو خلّي الفورم من صفحتين، والغلط في الأولى وإنت في التانية: المؤشر هيروح إزاي لخانة مش مرسومة؟`,
          sol: R`**الشكل النهائي.** دوس «افتح الملف» على الفاضي، وبعدها اكتب و Enter:

~~~react 560 App.tsx
import PatientForm from './PatientForm'
import './App.css'

export default function App() {
  return (
    <main className="page">
      <h1>ملف مريض جديد</h1>
      <PatientForm />
    </main>
  )
}
//// PatientForm.tsx
import { useRef, useState, type SubmitEvent } from 'react'
import { flushSync } from 'react-dom'
import { fields, type Values } from './fields'
import Field from './Field'

const empty: Values = Object.fromEntries(fields.map((f) => [f.name, '']))

export default function PatientForm() {
  const [values, setValues] = useState(empty)
  const [hasTried, setHasTried] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const inputsRef = useRef(new Map<string, HTMLInputElement>())
  const doneRef = useRef<HTMLHeadingElement>(null)

  const wrong = fields.filter((f) => f.check(values[f.name]) !== '')

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault()
    if (wrong.length > 0) {
      flushSync(() => setHasTried(true))
      inputsRef.current.get(wrong[0].name)?.focus()
      return
    }
    flushSync(() => setIsSaved(true))
    doneRef.current?.focus()
  }

  function handleNew() {
    setValues(empty)
    setHasTried(false)
    flushSync(() => setIsSaved(false))
    inputsRef.current.get(fields[0].name)?.focus()
  }

  if (isSaved) {
    return (
      <section className="saved">
        <h2 ref={doneRef} tabIndex={-1}>
          الملف اتفتح باسم {values.name.trim()}
        </h2>
        <button className="button strong" onClick={handleNew}>
          ملف جديد
        </button>
      </section>
    )
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {fields.map((f) => (
        <Field
          key={f.name}
          label={f.label}
          type={f.type}
          value={values[f.name]}
          error={hasTried ? f.check(values[f.name]) : ''}
          onChange={(text) => setValues({ ...values, [f.name]: text })}
          ref={(node) => {
            const inputs = inputsRef.current
            if (node) inputs.set(f.name, node)
            return () => {
              inputs.delete(f.name)
            }
          }}
        />
      ))}
      <p role="status">{hasTried && wrong.length > 0 ? 'فاضل ' + wrong.length + ' محتاجين يتصلّحوا' : ''}</p>
      <button className="button strong">افتح الملف</button>
    </form>
  )
}
//// Field.tsx
import { useId, type Ref } from 'react'

type Props = {
  label: string
  type: string
  value: string
  error: string
  onChange: (text: string) => void
  ref: Ref<HTMLInputElement>
}

export default function Field({ label, type, value, error, onChange, ref }: Props) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        ref={ref}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error !== ''}
        aria-describedby={error ? id + '-error' : undefined}
      />
      {error && (
        <p className="error" id={id + '-error'}>
          {error}
        </p>
      )}
    </div>
  )
}
//// fields.ts
export type Values = Record<string, string>

export type Field = { name: string; label: string; type: string; check: (text: string) => string }

const digits = (text: string) => text.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
const need = (what: string) => (text: string) => (text.trim() === '' ? 'اكتب ' + what : '')

// الترتيب هنا هو ترتيب الشاشة، وهو اللي بيقول مين «أول» غلطة
export const fields: Field[] = [
  { name: 'name', label: 'الاسم', type: 'text', check: need('الاسم') },
  {
    name: 'phone',
    label: 'الموبايل',
    type: 'tel',
    check: (text) => (/^01\d{9}$/.test(digits(text.trim())) ? '' : 'رقم من 11 رقم أوله 01'),
  },
  {
    name: 'birth',
    label: 'سنة الميلاد',
    type: 'text',
    check: (text) => (/^(19|20)\d\d$/.test(digits(text.trim())) ? '' : 'سنة من 4 أرقام، زي 1990'),
  },
  { name: 'address', label: 'العنوان', type: 'text', check: need('العنوان') },
  { name: 'doctor', label: 'الدكتور', type: 'text', check: need('اسم الدكتور') },
]
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 460px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; color: #17323a; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.form { display: grid; gap: 14px; }
.field { display: grid; gap: 4px; }
.field label { font-weight: 700; }
.field input { width: 100%; border: 1px solid #b9a77f; border-radius: 8px; background: #fff; padding: 9px 12px; }
.field input[aria-invalid='true'] { border: 2px solid #a3261b; background: #fdf1ee; }
.error { margin: 0; color: #a3261b; }
.form > p { margin: 0; min-height: 1.6em; }
.saved { display: grid; gap: 14px; justify-items: start; border-inline-start: 8px solid #2c6e49; background: #eef6f0; padding: 20px; }
.saved h2 { margin: 0; font-size: 20px; }
~~~

**ليه كده:**

- **[[fields]] قايمة واحدة** فيها الترتيب والكلام والفحص. الشاشة بتترسم منها، و«أول غلطة» هي [[wrong[0] ]]. غيّر الترتيب، والمؤشر يمشي معاه.
- **[[Map]] بالاسم:** ref لكل خانة من غير ٥ [[useRef]]. و [[Field]] بياخد [[ref]] زي أي prop ويحطها على الـ [[<input>]].
- **[[flushSync]] قبل كل [[focus]]:** مع النجاح، العنوان لسه هيتعمل. ومع الغلط الخانة موجودة، بس غلطها لسه متكتبش: من غيرها المؤشر بيوصل لخانة [[aria-invalid]] بتاعتها [[false]] ومن غير وصف، كأنها سليمة.
- **[[tabIndex={-1}]]** بتخلّي العنوان يقبل [[focus]] من الكود، ومبتدخّلوش في لفّة الـ Tab.
- **الغلطات بتتحسب،** و [[hasTried]] بتقول نعرضها إمتى. فأول ما الخانة تتصلّح رسالتها بتختفي لوحدها.
- **[[digits]]** بتقبل ٠١٠ و 010.

**الغلطات اللي هتقابلك:** [[document.querySelector('[aria-invalid=true]')]] بعد [[setHasTried]]: الصفحة لسه قديمة، فأول مرة مبيلاقيش حد. و cleanup بيرجّع [[inputs.delete(…)]] مباشرة: TypeScript بيرفض لأنها بترجّع boolean، فحطها بين [[{ }]].

**اتجرّب** في Chrome بالكيبورد بس: فاضي راح للاسم، ولحظة ما المؤشر وصل كان [[aria-invalid]] بـ [[true]] والوصف «اكتب الاسم»، وبعدها الموبايل (بأرقام عربي)، وبعدها السنة ورفض «90»، لحد الدكتور. رجعنا مسحنا الاسم، فالمؤشر رجع له. اسم ٤٠ حرف من غير مسافة على 390 و 320 من غير scroll بالعرض، ودوستين على الزرارين.` },
        { lvl: "متوسط", dir: "call-log", t: R`كشف نداءات بيجري لوحده`,
          what: R`نداء جديد كل ثانية ونص، من [[calls.ts]]، وده تحت في «ملفات جاهزة». لو إنت واقف عند آخر سطر، الكشف ينزل معاه. لو طالع تقرا حاجة قديمة، ميشدّكش: زرار يقول «3 جديد تحت». و«اتنادى؟» بيوصّلك لآخر نداء على رقم. وفيه «وقّف الكشف»، والصفحة لما تتقفل متسيبش حاجة شغالة. من دروس «DOM refs» و«useEffect».`,
          done: R`سيبه ١٠ نداءات: إنت دايمًا عند الأخير. اطلع فوق واستنى نداءين: مكانك متحركش والزرار بيقول 2. دوسه: نزلت واختفى.`,
          ext: R`سيب آخر ٥٠ نداء بس. لما أول سطر يتشال وإنت طالع فوق، اللي بتقراه بينط: هتصلّحه بـ [[scrollTop]] إزاي؟ أو فلتر بالغرفة.`,
          ready: R`[[calls.ts]] بيمثّل السيرفر: بيبعت نداء، وبيرجّع دالة توقف.

~~~ts src/calls.ts
export type Call = { id: number; number: number; room: number; time: string }

let nextId = 1
let nextNumber = 21

// بيمثّل الموظفين وهم بينادوا: نداء كل ثانية ونص، ومرة من كل ٤ بينادوا تاني على رقم قديم
export function listenToCalls(onCall: (call: Call) => void) {
  const timer = setInterval(() => {
    const id = nextId++
    const number = id % 4 === 0 ? nextNumber - 2 : nextNumber++
    onCall({ id, number, room: (id % 3) + 1, time: new Date().toLocaleTimeString('ar-EG-u-nu-latn') })
  }, 1500)
  return () => clearInterval(timer)
}
~~~`,
          sol: R`**الشكل النهائي.** استنى ٥ نداءات، واطلع لفوق:

~~~react 480 App.tsx
import { useState } from 'react'
import CallLog from './CallLog'
import './App.css'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <main className="page">
      <h1>كشف النداءات</h1>
      {isOpen && <CallLog />}
      <button className="button" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'اقفل الصفحة' : 'افتح الصفحة'}
      </button>
    </main>
  )
}
//// CallLog.tsx
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { flushSync } from 'react-dom'
import { listenToCalls, type Call } from './calls'

const digits = (text: string) => text.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
const isAtEnd = (list: HTMLElement) => list.scrollHeight - list.scrollTop - list.clientHeight < 8

export default function CallLog() {
  const [calls, setCalls] = useState<Call[]>([])
  const [isListening, setIsListening] = useState(true)
  const [unread, setUnread] = useState(0)
  const [wanted, setWanted] = useState('')
  const [asked, setAsked] = useState<number | null>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const rowsRef = useRef(new Map<number, HTMLLIElement>())

  const found = calls.findLast((c) => c.number === asked)
  let note = ''
  if (asked === 0) note = 'اكتب رقم النداء'
  else if (found) note = 'آخر نداء على ' + asked + ': غرفة ' + found.room + '، ' + found.time
  else if (asked !== null) note = 'رقم ' + asked + ' لسه متنادش'

  useEffect(() => {
    if (!isListening) return
    return listenToCalls((call) => {
      const list = listRef.current
      const wasAtEnd = list !== null && isAtEnd(list)
      flushSync(() => {
        setCalls((old) => [...old, call])
        if (!wasAtEnd) setUnread((n) => n + 1)
      })
      if (wasAtEnd) list.scrollTop = list.scrollHeight
    })
  }, [isListening])

  function handleNewest() {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
    setUnread(0)
  }

  function handleScroll() {
    if (unread > 0 && listRef.current && isAtEnd(listRef.current)) setUnread(0)
  }

  function handleFind(e: SubmitEvent) {
    e.preventDefault()
    const number = Number(digits(wanted)) || 0
    setAsked(number)
    const call = calls.findLast((c) => c.number === number)
    if (call) rowsRef.current.get(call.id)?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <section className="log">
      <div className="bar">
        <button className="button" onClick={() => setIsListening(!isListening)}>
          {isListening ? 'وقّف الكشف' : 'كمّل الكشف'}
        </button>
        <form onSubmit={handleFind}>
          <input
            aria-label="رقم المريض"
            inputMode="numeric"
            value={wanted}
            onChange={(e) => setWanted(e.target.value)}
          />
          <button className="button">اتنادى؟</button>
        </form>
      </div>
      <p role="status">{note}</p>
      <ul ref={listRef} tabIndex={0} aria-label="النداءات" onScroll={handleScroll}>
        {calls.map((c) => (
          <li
            key={c.id}
            className={c.id === found?.id ? 'found' : undefined}
            ref={(node) => {
              const rows = rowsRef.current
              if (node) rows.set(c.id, node)
              return () => {
                rows.delete(c.id)
              }
            }}
          >
            <b>{c.number}</b> غرفة {c.room} <small>{c.time}</small>
          </li>
        ))}
      </ul>
      {unread > 0 && (
        <button className="button strong newest" onClick={handleNewest}>
          {unread} جديد تحت
        </button>
      )}
    </section>
  )
}
//// calls.ts helper
export type Call = { id: number; number: number; room: number; time: string }

let nextId = 1
let nextNumber = 21

// بيمثّل الموظفين وهم بينادوا: نداء كل ثانية ونص، ومرة من كل ٤ بينادوا تاني على رقم قديم
export function listenToCalls(onCall: (call: Call) => void) {
  const timer = setInterval(() => {
    const id = nextId++
    const number = id % 4 === 0 ? nextNumber - 2 : nextNumber++
    onCall({ id, number, room: (id % 3) + 1, time: new Date().toLocaleTimeString('ar-EG-u-nu-latn') })
  }, 1500)
  return () => clearInterval(timer)
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 520px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; color: #17323a; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.log { position: relative; display: grid; gap: 8px; margin-bottom: 14px; }
.log > p { margin: 0; min-height: 1.6em; }
.bar, .bar form { display: flex; flex-wrap: wrap; gap: 8px; }
.bar { justify-content: space-between; }
.bar input { width: 80px; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 10px; }
.log ul { list-style: none; margin: 0; padding: 0; height: 230px; overflow-y: auto; border-block: 3px solid #17323a; }
.log li { display: flex; gap: 12px; align-items: baseline; padding: 8px 12px; border-bottom: 1px solid #e6dcc8; }
.log li b { font-size: 22px; min-width: 2.5em; }
.log li small { margin-inline-start: auto; color: #47606a; }
.log li.found { background: #ffe9b8; }
.newest { position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%); box-shadow: 0 3px 10px #17323a55; }
~~~

الدالة اللي [[listenToCalls]] بترجّعها هي اللي الـ effect بيرجّعها زي ما هي.

**ليه الترتيب ده بالظبط:**

1. **[[wasAtEnd]] قبل الإضافة.** بعد ما السطر يتضاف، محدش واقف عند الآخر.
2. **[[flushSync]]** بترسم السطر الجديد حالًا.
3. **[[scrollTop = scrollHeight]]** بعدها، على الارتفاع الجديد.

- **الـ effect بيقرا [[isListening]] بس.** النداء بيتضاف بـ [[old => [...old, call] ]]، والقايمة والصفوف من refs. لو كتبت [[[...calls, call] ]]، [[calls]] تدخل الـ array، وكل نداء يقفل الاشتراك ويفتحه.
- **الصفوف في [[Map]] بالـ id مش بالرقم:** نفس الرقم بيتنادى مرتين، و [[findLast]] بتجيب آخرهم.
- **[[asked]] بس اللي متخزنة،** والسطر اللي بيرد بيتحسب من [[calls]]. سألت عن 37 قبل دوره؟ أول ما يتنادى الرد بيتغير لوحده. لو خزّنت الجملة نفسها، كانت هتفضل تقول «لسه متنادش».
- **[[tabIndex={0}]] على القايمة:** اللي شغال بالكيبورد يعرف ينزل فيها بالأسهم.
- **هامش ٨ بكسل في [[isAtEnd]]:** مع تكبير الصفحة، [[scrollTop]] بيبقى رقم بكسور، والمساواة بالظبط بتفشل.

**الغلطات اللي هتقابلك:** تنزل دايمًا مع كل نداء: اللي بيقرا بيتشد كل ثانية ونص. وتحسب [[wasAtEnd]] بعد الإضافة: بيطلع [[false]] على طول، والكشف مبينزلش ولا مرة.

**اتجرّب** في Chrome مع StrictMode: ٨ نداءات والمسافة من الآخر صفر. طلعنا بعجلة الماوس، ونداءين جم، والمكان متحركش والزرار «2 جديد تحت». دوّرنا بـ 22 وبـ ٢١ بالعربي ولقاهم، والخانة الفاضية قالت «اكتب رقم النداء». «وقّف» ثانيتين: ولا سطر. وقفلنا الصفحة وعدّينا الـ timers المفتوحة: رجعت لعددها قبل ما تفتح.` },
        { lvl: "متوسط", dir: "hall-screen", t: R`شاشة الصالة: خط حي مع سيرفر`,
          what: R`شاشة بتعرض الدور في فرع، والرقم بيتغير لوحده من سيرفر محلي شغال عندك. حالة الخط باينة («متصل»، «مقطوع»)، وتبديل الفرع بيقفل القديم، وإطفاء الشاشة بيقفل كله. السيرفر جاهز وبيطبع كام شاشة مفتوحة: ده الحكم. كوده وتشغيله تحت في «ملفات جاهزة». من دروس «useEffect» و«race condition».`,
          done: R`بدّل الفرع ٥ مرات واطفي وشغّل: السيرفر بيقول «مفتوح 1» طول ما الشاشة ظاهرة، و«مفتوح 0» وهي مطفية. واقفل السيرفر نفسه بـ Ctrl+C: بعد ١٠ ثواني الشاشة بتقول «مقطوع» ومعاها «وصّل تاني».`,
          ext: R`خلّي الشاشة توصّل لوحدها بعد القطع: بعد ثانية، وبعدها ٢، وبعدها ٤. أو لوحة فيها الفرعين جنب بعض: السيرفر المفروض يقول «مفتوح 1» لكل فرع.`,
          ready: R`السيرفر:

~~~js server/hall-server.js
// سيرفر صغير للتجربة: node server/hall-server.js
import http from 'node:http'

const halls = {
  طنطا: { number: 20, room: 1, screens: new Set() },
  الزقازيق: { number: 70, room: 1, screens: new Set() },
}

function say(hall, res) {
  res.write('data: ' + JSON.stringify({ number: hall.number, room: hall.room }) + '\n\n')
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  const branch = url.searchParams.get('branch') ?? ''
  const hall = Object.hasOwn(halls, branch) ? halls[branch] : null
  if (url.pathname !== '/api/hall' || !hall) {
    res.writeHead(404).end()
    return
  }

  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' })
  hall.screens.add(res)
  say(hall, res)
  console.log('شاشة فتحت:', branch, '| مفتوح', hall.screens.size)

  res.on('close', () => {
    hall.screens.delete(res)
    console.log('شاشة قفلت:', branch, '| مفتوح', hall.screens.size)
  })
})

setInterval(() => {
  for (const hall of Object.values(halls)) {
    hall.number += 1
    hall.room = (hall.room % 3) + 1
    for (const res of hall.screens) say(hall, res)
  }
}, 3000)

server.listen(8787, '127.0.0.1', () => console.log('سيرفر الصالة على http://127.0.0.1:8787'))
~~~

والإعدادات. [[proxy]] بيقول لـ Vite: أي طلب أوله [[/api]] ابعته للسيرفر ده. فالصفحة بتكلم عنوانها هي، ومفيش مشكلة CORS:

~~~ts vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api': 'http://127.0.0.1:8787' } },
})
~~~

**التشغيل** في نافذتين terminal، والاتنين في فولدر المشروع:

~~~powershell
node server/hall-server.js
~~~

~~~powershell
npm run dev
~~~

كل رسالة سطر [[data: …]] وبعده سطر فاضي، وجواها [[{ number, room }]]. في المتصفح بتفتح الخط بـ [[new EventSource('/api/hall?branch=' + …)]]، والرسايل بتوصل في [[onmessage]].`,
          sol: R`**الشكل النهائي.** الصندوق ده مفيهوش سيرفر، فالأرقام من بديل صغير لـ [[hall.ts]]. اللي تحته هو اللي هتشغّله:

~~~react 420 App.tsx
import { useState } from 'react'
import HallScreen from './HallScreen'
import './App.css'

const branches = ['طنطا', 'الزقازيق']

export default function App() {
  const [branch, setBranch] = useState(branches[0])
  const [isOn, setIsOn] = useState(true)
  return (
    <main className="page">
      <h1>شاشة الصالة</h1>
      <div className="bar">
        <label>
          الفرع{' '}
          <select value={branch} onChange={(e) => setBranch(e.target.value)}>
            {branches.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <button className="button" onClick={() => setIsOn(!isOn)}>
          {isOn ? 'اطفي الشاشة' : 'شغّل الشاشة'}
        </button>
      </div>
      {isOn && <HallScreen key={branch} branch={branch} />}
    </main>
  )
}
//// HallScreen.tsx
import { useEffect, useState } from 'react'
import { openHall, type LineState, type Turn } from './hall'

export default function HallScreen({ branch }: { branch: string }) {
  const [turn, setTurn] = useState<Turn | null>(null)
  const [line, setLine] = useState<LineState>('بيوصّل')
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    return openHall(branch, setTurn, setLine)
  }, [branch, attempt])

  function handleRetry() {
    setLine('بيوصّل')
    setAttempt(attempt + 1)
  }

  return (
    <section className="hall" aria-label={'صالة ' + branch}>
      <p className={line === 'متصل' ? 'line on' : 'line'} role="status">
        {line}
      </p>
      <h2>{branch}</h2>
      {turn ? (
        <p className={line === 'متصل' ? 'turn' : 'turn old'}>
          <b key={turn.number}>{turn.number}</b> غرفة {turn.room}
        </p>
      ) : (
        <p className="turn">…</p>
      )}
      {line === 'مقطوع' && (
        <button className="button strong" onClick={handleRetry}>
          وصّل تاني
        </button>
      )}
    </section>
  )
}
//// hall.ts helper
// بديل hall.ts جوه الصفحة دي بس: مفيش سيرفر، فالأرقام من timer
export type Turn = { number: number; room: number }
export type LineState = 'بيوصّل' | 'متصل' | 'بيحاول يرجع' | 'مقطوع'

const start: Record<string, number> = { طنطا: 20, الزقازيق: 70 }
let open = 0

export function openHall(branch: string, onTurn: (turn: Turn) => void, onState: (state: LineState) => void) {
  let number = start[branch]
  console.log('شاشة فتحت:', branch, '| مفتوح', ++open)
  const say = () => onTurn({ number, room: (number % 3) + 1 })
  const first = setTimeout(() => {
    onState('متصل')
    say()
  }, 400)
  const timer = setInterval(() => {
    number += 1
    say()
  }, 3000)
  return () => {
    clearTimeout(first)
    clearInterval(timer)
    console.log('شاشة قفلت:', branch, '| مفتوح', --open)
  }
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; color: #17323a; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.bar { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; margin-bottom: 14px; }
.bar select { border: 1px solid #b9a77f; border-radius: 10px; background: #fff; padding: 6px 10px; }
.hall { display: grid; gap: 6px; justify-items: center; text-align: center; background: #10262d; color: #fff8e8; border-radius: 10px; border-top: 12px solid #ffc247; padding: 18px 16px 26px; }
.hall h2, .hall p { margin: 0; }
.line { justify-self: end; font-size: 14px; background: #7a2d1b; color: #fff; border-radius: 99px; padding: 2px 12px; }
.line.on { background: #205c3b; }
.turn { font-size: 24px; min-height: 5.2em; }
.turn b { display: block; font-size: 88px; line-height: 1.1; color: #ffc247; animation: call 0.5s; }
.turn.old { opacity: 0.55; }
@keyframes call { from { transform: scale(1.25); } }
@media (prefers-reduced-motion: reduce) { .turn b { animation: none; } }
~~~

**الجديد هنا اسمه [[EventSource]]:** اتصال المتصفح بيفتحه مرة، والسيرفر يبعت فيه كل ما يكون عنده جديد.

~~~ts src/hall.ts
export type Turn = { number: number; room: number }
export type LineState = 'بيوصّل' | 'متصل' | 'بيحاول يرجع' | 'مقطوع'

const QUIET_MS = 10_000 // السيرفر بيبعت كل ٣ ثواني. سكت ١٠؟ الخط مات

export function openHall(branch: string, onTurn: (turn: Turn) => void, onState: (state: LineState) => void) {
  const line = new EventSource('/api/hall?branch=' + encodeURIComponent(branch))
  let watch = setTimeout(handleSilence, QUIET_MS)

  function handleSilence() {
    line.close()
    onState('مقطوع')
  }

  line.onopen = () => onState('متصل')
  line.onmessage = (e) => {
    clearTimeout(watch)
    watch = setTimeout(handleSilence, QUIET_MS)
    onTurn(JSON.parse(e.data))
  }
  line.onerror = () => onState(line.readyState === EventSource.CLOSED ? 'مقطوع' : 'بيحاول يرجع')

  return () => {
    clearTimeout(watch)
    line.close()
  }
}
~~~

~~~text نافذة السيرفر: فتحنا الصفحة، وبدّلنا للزقازيق
سيرفر الصالة على http://127.0.0.1:8787
شاشة فتحت: طنطا | مفتوح 1
شاشة قفلت: طنطا | مفتوح 0
شاشة فتحت: طنطا | مفتوح 1
شاشة قفلت: طنطا | مفتوح 0
شاشة فتحت: الزقازيق | مفتوح 1
شاشة قفلت: الزقازيق | مفتوح 0
شاشة فتحت: الزقازيق | مفتوح 1
~~~

كل فرع بيفتح ويقفل ويفتح: StrictMode. اللي يهم آخر سطر.

**ليه كده:**

- **[[openHall]] بترجّع دالة تقفل،** فالـ effect سطر واحد. وكل كلام الشبكة برّه الـ component: عشان كده البديل اللي في الصندوق اتبدّل من غير ما نلمس الشاشة.
- **[[key={branch}]]** على الشاشة: فرع جديد، شاشة من الأول. من غيرها رقم طنطا هيفضل تحت اسم الزقازيق لحد أول رسالة.
- **[[QUIET_MS]]:** قفلنا السيرفر والشاشة فضلت كاتبة «متصل» على رقم قديم، لأن الـ proxy بتاع Vite مبلّغش المتصفح. فبدل ما نستنى حد يقول، بنعدّ السكوت: السيرفر بيبعت كل ٣ ثواني، و ١٠ من غير كلام معناها الخط مات.
- **الرقم القديم بيبهت** مع القطع: المريض لازم يعرف إن ده آخر رقم وصل، مش الدور دلوقتي.

**الغلطات اللي هتقابلك:** تنسى تشغّل السيرفر: «مقطوع» على طول، وفي الـ Console [[502 (Bad Gateway)]]. وتكتب العنوان [[http://127.0.0.1:8787]] في [[EventSource]]: CORS. وتحط [[turn]] في الـ array: خط جديد مع كل رقم، والسيرفر هيفضحك. والنافذة السابعة مش بتفتح خالص: المتصفح بيسمح بـ ٦ اتصالات للعنوان الواحد على HTTP/1.1، وكل شاشة ماسكة واحد.

**اتجرّب** في Chrome مع StrictMode والسيرفر الحقيقي: تبديل، وإطفاء، ودوستين على زرار التشغيل. قفلنا السيرفر: بعد 11 ثانية «مقطوع»، و«وصّل تاني» والسيرفر لسه واقع رجّعت «مقطوع»، ولما قام وصلت. وقفلنا التاب: «مفتوح 0».` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: دوّر على ميعاد، والسيرفر بطيء`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. اللي بيحجز مش عارف أنهي فرع فاضي النهارده، فزوّد فوق قايمة الفروع بحث: يكتب «كشف» أو «المعادي»، ويشوف الفروع وساعاتها، و«اختار» تملا الفرع والخدمة وتنقل المؤشر للاسم. السيرفر بطيء، وأبطأ مع الكلمة القصيرة، وممكن يقع أو يسكت. المطلوب: طلب واحد لما الكتابة تقف 300ms، والنتيجة أو الخطأ دايمًا بتوع آخر طلب، و«جرّب تاني» لو وقع. والموقع المنشور ملوش سيرفر، فالبحث ميظهرش فيه. واكتب اختبارات للبحث: طلب واحد بعد 300ms، ورد قديم بيوصل بعد الجديد، وطلب وقع واتعاد، و«اختار» بتملا الفورم. والـ ٤٨ اختبار القدام يفضلوا خضر. السيرفر وتشغيله تحت في «ملفات جاهزة». أدوات جديدة: [[AbortSignal.any([a, b])]] signal واحد بيلغي لو أي واحد فيهم لغى، و [[AbortSignal.timeout(8000)]] بيلغي لوحده بعد ٨ ثواني، و [[import.meta.env.DEV]] بـ [[true]] مع [[npm run dev]] وفي الاختبارات، و [[false]] في الـ build، و [[vi.useFakeTimers()]] بتخلّي الساعة في إيد الاختبار. من كل دروس الوحدة.`,
          done: R`اكتب «ك»، وبعد نص ثانية كمّلها «كشف»: نتيجة «كشف» بتظهر ومبتتغيرش بعدها، ونافذة السيرفر فيها «اتلغى 1 ك». اقفل السيرفر واكتب «صبغة»: رسالة وزرار. زوّد حرف وامسحه: «بندوّر…» الأول، مش الرسالة القديمة. شغّله ودوس، والميعاد ظهر. و [[npm run check]] أخضر: الـ ٤٨ القدام واختباراتك (في الحل ١١، فالمجموع ٥٩).`,
          ext: R`النتيجة اللي جت قبل كده متتطلبش تاني: [[Map]] في ref، ومفتاحها الكلمة. إمتى تتمسح؟ أو السهم لتحت من خانة البحث ينقل المؤشر لأول «اختار».`,
          ready: R`السيرفر بيدوّر في المواعيد، وبيتأخر عن قصد. وبيستورد [[simplify]] من مشروعك، فالبحث بيفهم الكلام زي الصفحة بالظبط (Node من 22.18 بيشغّل [[.ts]] لوحده):

~~~js server/slots.js
// سيرفر المواعيد: بطيء عن قصد. شغّله بـ npm run api
import { createServer } from 'node:http'
import { setTimeout as sleep } from 'node:timers/promises'
import { simplify } from '../src/format.ts'

const PORT = 8789
const places = { nakheel: 'عيادة النخيل أسنان المعادي', ward: 'صالون ورد المعادي' }
const slots = [
  { branchId: 'nakheel', service: 'كشف', hours: [17, 18, 20] },
  { branchId: 'nakheel', service: 'تنضيف', hours: [19] },
  { branchId: 'nakheel', service: 'متابعة', hours: [16, 18] },
  { branchId: 'ward', service: 'قص وتصفيف', hours: [13, 18] },
  { branchId: 'ward', service: 'صبغة', hours: [15] },
]

function find(search) {
  const words = search.split(/\s+/)
  return slots.filter((s) => {
    const text = simplify(s.service + ' ' + places[s.branchId])
    return words.every((w) => text.includes(w))
  })
}

let count = 0

const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1')
  const search = simplify(url.searchParams.get('search') ?? '')
  const id = (count += 1)
  console.log('طلب', id, search)
  response.on('close', () => console.log(response.writableFinished ? 'رد' : 'اتلغى', id, search))

  await sleep(search.length < 3 ? 2500 : 600) // كلمة قصيرة: بحث أوسع، ووقت أطول
  response.setHeader('content-type', 'application/json; charset=utf-8')
  response.end(JSON.stringify(find(search)))
})

server.listen(PORT, '127.0.0.1', () => console.log('سيرفر المواعيد على http://127.0.0.1:' + PORT))
~~~

سطر في [[package.json]] جوه [[scripts]]، وسطرين في إعدادات Vite: [[server]]، و [[testTimeout]] عشان الاختبار اللي بيكتب فورم كامل ميقعش على جهاز مشغول:

~~~json package.json (جوه scripts)
"api": "node server/slots.js",
~~~

~~~ts vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  base: '/dork/',
  plugins: [react()],
  server: { proxy: { '/api': 'http://127.0.0.1:8789' } },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    testTimeout: 30_000, // جهاز مشغول بيبطّأ user-event، والحد العادي 5 ثواني
  },
})
~~~

~~~bash
git switch -c slot-search
~~~

ونافذتين terminal، والاتنين في فولدر [[dork]]:

~~~powershell
npm run api
~~~

~~~powershell
npm run dev
~~~

العنوان [[/api/slots?search=كشف]]، والرد:

~~~json
[
  {
    "branchId": "nakheel",
    "service": "كشف",
    "hours": [17, 18, 20]
  }
]
~~~

وأرقام [[hours]] بتتعرض بـ [[hourText]].`,
          sol: R`**الشكل النهائي.** انزل لـ «احجز دورك»، واكتب «المعادي»، ودوس «اختار». الصندوق مفيهوش سيرفر، فـ [[slots.ts]] هنا بديل بيتأخر زيه، و«صبغة» فيه بتقع أول مرة:

~~~reactview 900 App.tsx
import { useState } from 'react'
import Footer from './components/Footer'
import Header, { type Page } from './components/Header'
import Landing from './components/Landing'
import Reception from './components/Reception'
import StatesPage from './components/StatesPage'
import { firstDesks, type DeskData } from './queue'
import './App.css'

export default function App() {
  const [page, setPage] = useState<Page>('site')
  const [desks, setDesks] = useState(firstDesks)

  function handleOpen(next: Page) {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  function handleDeskChange(id: string, change: (desk: DeskData) => DeskData) {
    setDesks((all) => ({ ...all, [id]: change(all[id]) }))
  }

  return (
    <div className="page">
      <Header page={page} onOpen={handleOpen} />
      <main>
        <div hidden={page !== 'site'}>
          <Landing desks={desks} onDeskChange={handleDeskChange} />
        </div>
        <div hidden={page !== 'desk'}>
          <Reception desks={desks} onDeskChange={handleDeskChange} />
        </div>
        {page === 'states' && <StatesPage />}
      </main>
      <Footer onOpen={handleOpen} />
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

.button { font: inherit; color: var(--ink); background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button:hover { background: #fdf3da; }
.button.strong { background: var(--sun); border-color: var(--sun); font-weight: 800; }
.button[aria-pressed='true'] { background: var(--ink); border-color: var(--ink); color: #ffd479; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.page button:focus-visible, .page input:focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }
.top nav { align-items: center; }

.desk { max-width: 952px; margin: 0 auto; padding: 24px; display: grid; gap: 18px; }
.desk h1 { font-size: 27px; }
.desk h2 { font-size: 19px; }
.desk-top { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 18px; }
.now { background: var(--ink); color: #fff8e8; border-radius: 0 0 60px 0; padding: 24px; display: grid; gap: 16px; justify-items: center; align-content: center; text-align: center; }
.now .ticket { rotate: none; box-sizing: border-box; max-width: 100%; overflow-wrap: anywhere; }
.booking-form { background: var(--paper); border: 1px solid var(--line); border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 12px; }
.booking-form label { display: grid; gap: 4px; }
.booking-form input, .edit input { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.booking-form input[aria-invalid='true'] { border-color: #b3261e; }
.booking-form .strong { justify-self: start; padding-inline: 32px; }
.error { color: #b3261e; font-weight: 700; }
.filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.filters p { margin-inline-start: auto; color: var(--soft); }
.page .empty { text-align: center; border: 1px dashed #b9a77f; border-radius: 12px; padding: 24px; }

.queue { list-style: none; display: grid; gap: 8px; }
.queue li, .edit { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.queue li { background: var(--paper); border: 1px solid var(--line); border-radius: 12px; padding: 10px 14px; }
.queue li.arrived { background: #eef6ef; border-color: #a9cbb0; }
.queue li p { flex: 1; min-width: 150px; overflow-wrap: anywhere; }
.queue small { display: block; color: var(--soft); text-align: end; }
.edit { flex: 1; }
.edit input { flex: 1; min-width: 130px; width: auto; }

.reception { overflow-wrap: anywhere; max-width: 1000px; margin: 0 auto; padding: 24px 0; }
.reception > .filters, .notes { margin-inline: 24px; }
.desk-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
.desk-head > p { color: var(--soft); margin-inline-end: auto; }
.ask { flex-basis: 100%; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; background: #fdf3da; border: 1px solid var(--sun); border-radius: 12px; padding: 8px 14px; }
.notes { display: grid; gap: 6px; }
.notes textarea { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; resize: vertical; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.notes textarea:focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }

.booking-form fieldset { border: 0; margin: 0; padding: 0; min-width: 0; display: grid; gap: 12px; }
.booking-form fieldset:disabled { opacity: 0.6; }
.booking-form select, .booking-form textarea { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.booking-form textarea { resize: vertical; }
.booking-form select:focus-visible, .booking-form textarea:focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }
.booking-form [aria-invalid='true'] { border-color: #b3261e; }
.field { display: grid; gap: 4px; }
.hint { color: var(--soft); font-size: 14px; }
.section .booking-form { max-width: 440px; margin-top: 18px; box-sizing: border-box; }
.booked { justify-items: center; text-align: center; overflow-wrap: anywhere; }
.booked .ticket { rotate: none; box-sizing: border-box; max-width: 100%; padding-inline: 24px; }

.states { max-width: 1240px; margin: 0 auto; padding: 24px; }
.states h2 { font-size: 19px; }
.states-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 28px 18px; margin-top: 18px; }
.states-grid .booking-form { margin-top: 8px; }
.bottom .button { margin-bottom: 22px; }

.book { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 24px; align-items: start; margin-top: 18px; }
.section .book .booking-form { max-width: none; margin-top: 12px; }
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
//// booking.ts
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
  if (draft.branchId === '') errors.branchId = 'اختار الفرع'
  if (draft.branchId !== '' && draft.service === '') errors.service = 'اختار الخدمة'
  if (draft.name.trim() === '') errors.name = 'اكتب اسمك'
  if (draft.phone.trim() === '') errors.phone = 'اكتب رقم موبايلك'
  else if (!/^01\d{9}$/.test(cleanPhone(draft.phone))) errors.phone = 'اكتب 11 رقم بيبدأوا بـ 01'
  return errors
}

export function focusField(form: HTMLFormElement, name: string) {
  const field = form.elements.namedItem(name)
  if (field instanceof HTMLElement) field.focus()
}
//// components/BookingForm.tsx
import { useState, type SubmitEvent } from 'react'
import { flushSync } from 'react-dom'
import { focusField } from '../booking'
import TextField from './TextField'

type BookingFormProps = { services: string[]; onBook: (service: string, name: string, phone: string) => void }

export default function BookingForm({ services, onBook }: BookingFormProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(services[0])
  const [hasTried, setHasTried] = useState(false)

  const cleanName = name.trim()
  const isNameMissing = hasTried && cleanName === ''

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (cleanName === '') {
      flushSync(() => setHasTried(true))
      focusField(e.currentTarget, 'name')
      return
    }
    onBook(service, cleanName, phone.trim())
    setName('')
    setPhone('')
    setHasTried(false)
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>حجز جديد</h2>
      <TextField
        label="الاسم"
        name="name"
        value={name}
        onChange={setName}
        error={isNameMissing ? 'اكتب الاسم الأول' : undefined}
      />
      <TextField label="الموبايل (مش لازم)" name="phone" type="tel" value={phone} onChange={setPhone} />
      <div className="filters">
        {services.map((s) => (
          <button key={s} type="button" className="button" aria-pressed={s === service} onClick={() => setService(s)}>
            {s}
          </button>
        ))}
      </div>
      <button
        className="button strong"
        onClick={(e) => {
          if (e.detail > 1) e.preventDefault()
        }}
      >
        احجز
      </button>
    </form>
  )
}
//// components/BookingPanel.tsx
import { useId, type Ref, type SubmitEvent } from 'react'
import { findErrors, type Answer, type Draft, type Status } from '../booking'
import { branches, deskServices } from '../data'
import SelectField from './SelectField'
import TextField from './TextField'
import Ticket from './Ticket'

type BookingPanelProps = {
  draft: Draft
  hasTried: boolean
  status: Status
  answer: Answer | null
  onChange: (changes: Partial<Draft>) => void
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void
  onAgain: () => void
  ref?: Ref<HTMLFormElement>
}

export default function BookingPanel(props: BookingPanelProps) {
  const { draft, hasTried, status, answer, onChange, onSubmit, onAgain, ref } = props
  const id = useId()
  const branch = branches.find((b) => b.id === draft.branchId)
  const errors = hasTried ? findErrors(draft) : {}

  if (answer && answer.ahead === null) {
    return (
      <div className="booking-form booked">
        <p id={id}>رقم {answer.number} مبقاش في الطابور: دوره عدّى أو اتلغى.</p>
        <button className="button" aria-describedby={id} onClick={onAgain}>
          حجز تاني
        </button>
      </div>
    )
  }

  if (answer && answer.ahead !== null) {
    return (
      <div className="booking-form booked">
        <Ticket number={answer.number} ahead={answer.ahead} place={branch?.name ?? ''} service={draft.service} />
        <p id={id}>
          حجزك تم يا {draft.name.trim()}. رقمك {answer.number}،{' '}
          {answer.ahead === 0 ? 'ودورك دلوقتي' : 'وقدّامك ' + answer.ahead}.
        </p>
        <button className="button" autoFocus aria-describedby={id} onClick={onAgain}>
          حجز تاني
        </button>
      </div>
    )
  }

  return (
    <form ref={ref} className="booking-form" onSubmit={onSubmit} noValidate>
      <fieldset disabled={status === 'sending'}>
        <SelectField
          label="الفرع"
          name="branchId"
          placeholder="اختار الفرع"
          value={draft.branchId}
          onChange={(branchId) => onChange({ branchId, service: '' })}
          error={errors.branchId}
          autoFocus={draft.name !== ''} // راجع من «حجز تاني»: اسمه لسه مكتوب
        >
          {branches.map((b) => (
            <option key={b.id} value={b.id} disabled={b.booked === b.slots}>
              {b.name}، {b.area}
              {b.booked === b.slots && ' (اتملى النهارده)'}
            </option>
          ))}
        </SelectField>
        <SelectField
          label="الخدمة"
          name="service"
          placeholder={branch ? 'اختار الخدمة' : 'اختار الفرع الأول'}
          value={draft.service}
          onChange={(service) => onChange({ service })}
          error={errors.service}
          disabled={!branch}
        >
          {branch && deskServices[branch.id].map((s) => <option key={s}>{s}</option>)}
        </SelectField>
        <TextField
          label="الاسم"
          name="name"
          value={draft.name}
          onChange={(name) => onChange({ name })}
          error={errors.name}
          autoComplete="name"
        />
        <TextField
          label="الموبايل"
          name="phone"
          type="tel"
          value={draft.phone}
          onChange={(phone) => onChange({ phone })}
          error={errors.phone}
          hint="هنكلمك عليه لما دورك يقرّب"
          autoComplete="tel"
        />
        <TextField
          label="ملحوظة (مش لازم)"
          name="note"
          isLong
          value={draft.note}
          onChange={(note) => onChange({ note })}
        />
        {status === 'failed' && (
          <p className="error" role="alert">
            النت قطع. اللي كتبته لسه هنا، ابعته تاني.
          </p>
        )}
        <button key={status} className="button strong" autoFocus={status === 'failed'}>
          {status === 'typing' && 'احجز'}
          {status === 'sending' && 'بنبعت…'}
          {status === 'failed' && 'ابعت تاني'}
        </button>
      </fieldset>
    </form>
  )
}
//// components/BookingRow.tsx
import { useState, type SubmitEvent } from 'react'
import type { Booking } from '../queue'

type BookingRowProps = {
  booking: Booking
  canDelay: boolean
  onArrive: () => void
  onDelay: () => void
  onCancel: () => void
  onSave: (name: string, phone: string) => void
}

export default function BookingRow({ booking, canDelay, onArrive, onDelay, onCancel, onSave }: BookingRowProps) {
  const [draft, setDraft] = useState<Booking['patient'] | null>(null)
  const { number, service, hasArrived, patient } = booking

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (draft === null || draft.name.trim() === '') return
    onSave(draft.name.trim(), draft.phone.trim())
    setDraft(null)
  }

  if (draft !== null) {
    return (
      <li>
        <form className="edit" onSubmit={handleSubmit}>
          <b>#{number}</b>
          <input aria-label="الاسم" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          <input
            aria-label="الموبايل"
            type="tel"
            dir="ltr"
            value={draft.phone}
            onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
          />
          <button
            className="button strong"
            disabled={draft.name.trim() === ''}
            onClick={(e) => {
              if (e.detail > 1) e.preventDefault()
            }}
          >
            احفظ
          </button>
          <button type="button" className="button" onClick={(e) => e.detail < 2 && setDraft(null)}>
            سيبه
          </button>
        </form>
      </li>
    )
  }

  return (
    <li className={hasArrived ? 'arrived' : undefined}>
      <b>#{number}</b>
      <p>
        {patient.name}، {service}
        {patient.phone !== '' && <small dir="ltr">{patient.phone}</small>}
      </p>
      <button className="button" aria-label={'وصل ' + patient.name} aria-pressed={hasArrived} onClick={onArrive}>
        وصل
      </button>
      <button
        className="button"
        aria-label={'أجّل ' + patient.name}
        disabled={!canDelay}
        onClick={(e) => e.detail < 2 && onDelay()}
      >
        أجّل
      </button>
      <button className="button" aria-label={'عدّل ' + patient.name} onClick={(e) => e.detail < 2 && setDraft(patient)}>
        عدّل
      </button>
      <button className="button" aria-label={'الغي ' + patient.name} onClick={(e) => e.detail < 2 && onCancel()}>
        الغي
      </button>
    </li>
  )
}
//// components/BookVisit.tsx
import { useRef, useState, type SubmitEvent } from 'react'
import { flushSync } from 'react-dom'
import { cleanPhone, emptyDraft, findErrors, focusField, type Draft, type Status } from '../booking'
import { aheadOf, type DeskData } from '../queue'
import { sendBooking } from '../server'
import { hasSlotsServer, type loadSlots, type Slot } from '../slots'
import BookingPanel from './BookingPanel'
import BranchPicker from './BranchPicker'
import SlotSearch from './SlotSearch'
import VisitSummary from './VisitSummary'

type BookVisitProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
  send?: typeof sendBooking
  load?: typeof loadSlots
}

export default function BookVisit({ desks, onDeskChange, send = sendBooking, load }: BookVisitProps) {
  const [draft, setDraft] = useState(emptyDraft)
  const [hasTried, setHasTried] = useState(false)
  const [status, setStatus] = useState<Status>('typing')
  const [booked, setBooked] = useState<{ number: number; day: number } | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const desk = desks[draft.branchId]
  const isLocked = status === 'sending' || booked !== null
  const answer = booked && { number: booked.number, ahead: aheadOf(desk, booked.day, booked.number) }

  function handleChange(changes: Partial<Draft>) {
    setDraft((old) => ({ ...old, ...changes }))
    setStatus('typing')
  }

  function handlePick({ branchId, service }: Slot) {
    handleChange({ branchId, service })
    if (formRef.current) focusField(formRef.current, 'name')
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const [firstWrong] = Object.keys(findErrors(draft))
    if (firstWrong) {
      flushSync(() => setHasTried(true)) // الغلط يتكتب الأول، وبعده المؤشر
      focusField(e.currentTarget, firstWrong)
      return
    }

    setStatus('sending')
    try {
      const { number, day } = await send(draft)
      const patient = { name: draft.name.trim(), phone: cleanPhone(draft.phone) }
      onDeskChange(draft.branchId, (old) => ({
        ...old,
        queue: [...old.queue, { number, service: draft.service, hasArrived: false, patient }],
      }))
      setBooked({ number, day })
      setStatus('typing')
    } catch {
      setStatus('failed')
    }
  }

  function handleAgain() {
    setDraft({ ...emptyDraft, name: draft.name, phone: draft.phone })
    setHasTried(false)
    setBooked(null)
  }

  return (
    <>
      {hasSlotsServer && <SlotSearch isLocked={isLocked} onPick={handlePick} load={load} />}
      <div className="book">
        <BranchPicker
          desks={desks}
          selectedId={draft.branchId}
          isLocked={isLocked}
          onSelect={(branchId) => branchId !== draft.branchId && handleChange({ branchId, service: '' })}
        />
        <div>
          {!booked && <VisitSummary desk={desk} />}
          <BookingPanel
            ref={formRef}
            draft={draft}
            hasTried={hasTried}
            status={status}
            answer={answer}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onAgain={handleAgain}
          />
        </div>
      </div>
    </>
  )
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

type BranchNotesProps = { branchId: string; name: string }

export default function BranchNotes({ branchId, name }: BranchNotesProps) {
  const [notes, setNotes] = useState<Record<string, string>>({})

  return (
    <label className="notes">
      ملحوظات {name} (بتفضل بعد «يوم جديد»)
      <textarea
        rows={3}
        value={notes[branchId] ?? ''}
        onChange={(e) => setNotes({ ...notes, [branchId]: e.target.value })}
      />
    </label>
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
  isLocked: boolean
  onSelect: (id: string) => void
}

export default function BranchPicker({ desks, selectedId, isLocked, onSelect }: BranchPickerProps) {
  const [search, setSearch] = useState('')
  const [onlyOpen, setOnlyOpen] = useState(false)

  const shown = branches.filter((b) => {
    const isFound = simplify(b.name + ' ' + b.kind + ' ' + b.area).includes(simplify(search))
    return isFound && (!onlyOpen || b.booked < b.slots)
  })

  return (
    <fieldset className="picker" disabled={isLocked}>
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
//// components/Desk.tsx
import { useState } from 'react'
import { timeText } from '../format'
import { callNext, delay, peopleText, type Booking, type DeskData } from '../queue'
import { takeNumber } from '../server'
import BookingForm from './BookingForm'
import BookingRow from './BookingRow'
import NewDay from './NewDay'
import Ticket from './Ticket'

const filters = [
  { id: 'all', label: 'الكل' },
  { id: 'arrived', label: 'وصلوا' },
  { id: 'missing', label: 'لسه' },
]

type DeskProps = {
  branchId: string
  branchName: string
  services: string[]
  desk: DeskData
  onChange: (change: (desk: DeskData) => DeskData) => void
  onNewDay: () => void
}

export default function Desk({ branchId, branchName, services, desk, onChange, onNewDay }: DeskProps) {
  const [filter, setFilter] = useState('all')
  const [startedAt] = useState(() => new Date())

  const { queue, current } = desk
  const arrived = queue.filter((b) => b.hasArrived)
  const missing = queue.filter((b) => !b.hasArrived)
  const lists = [queue, arrived, missing]
  const shown = lists[filters.findIndex((f) => f.id === filter)]

  function changeQueue(change: (queue: Booking[]) => Booking[]) {
    onChange((old) => ({ ...old, queue: change(old.queue) }))
  }

  function handleBook(service: string, name: string, phone: string) {
    const booking = { number: takeNumber(branchId), service, hasArrived: false, patient: { name, phone } }
    changeQueue((old) => [...old, booking])
  }

  function handleArrive(number: number) {
    changeQueue((old) => old.map((b) => (b.number === number ? { ...b, hasArrived: !b.hasArrived } : b)))
  }

  function handleSavePatient(number: number, name: string, phone: string) {
    changeQueue((old) => old.map((b) => (b.number === number ? { ...b, patient: { name, phone } } : b)))
  }

  return (
    <section className="desk">
      <div className="desk-head">
        <h1>استقبال {branchName}</h1>
        <p>اليوم بدأ {timeText(startedAt)}</p>
        <NewDay waiting={queue.length} onStart={onNewDay} />
      </div>

      <div className="desk-top">
        <div className="now">
          {current ? (
            <Ticket number={current.number} ahead={0} place={current.patient.name} service={current.service} />
          ) : (
            <p className="empty">لسه محدش اتنادى</p>
          )}
          <button
            className="button strong"
            disabled={arrived.length === 0}
            onClick={(e) => e.detail < 2 && onChange(callNext)}
          >
            نادي اللي بعده
          </button>
          {queue.length > 0 && arrived.length === 0 && <p>مفيش حد وصل. علّم «وصل» الأول.</p>}
        </div>
        <BookingForm services={services} onBook={handleBook} />
      </div>

      <div className="filters">
        {filters.map((f, i) => (
          <button key={f.id} className="button" aria-pressed={f.id === filter} onClick={() => setFilter(f.id)}>
            {f.label} ({lists[i].length})
          </button>
        ))}
        <p role="status">في الطابور: {peopleText(queue.length)}</p>
      </div>

      {queue.length === 0 && <p className="empty">مفيش حجوزات. اليوم فاضي، احجز أول واحد من فوق.</p>}
      {queue.length > 0 && shown.length === 0 && <p className="empty">مفيش حد في القايمة دي.</p>}

      <ol className="queue">
        {shown.map((b) => (
          <BookingRow
            key={b.number}
            booking={b}
            canDelay={filter === 'all' && b !== queue[queue.length - 1]}
            onArrive={() => handleArrive(b.number)}
            onDelay={() => changeQueue((old) => delay(old, b.number))}
            onCancel={() => changeQueue((old) => old.filter((x) => x.number !== b.number))}
            onSave={(name, phone) => handleSavePatient(b.number, name, phone)}
          />
        ))}
      </ol>
    </section>
  )
}
//// components/Footer.tsx
import type { Page } from './Header'

export default function Footer({ onOpen }: { onOpen: (page: Page) => void }) {
  return (
    <footer className="bottom">
      <p>دورك مشروع تعليمي. العيادات والصالونات والأسعار هنا مخترعة.</p>
      <button className="button" onClick={() => onOpen('states')}>
        حالات الفورم
      </button>
    </footer>
  )
}
//// components/Header.tsx
import Logo from './Logo'

export type Page = 'site' | 'desk' | 'states'

type HeaderProps = { page: Page; onOpen: (page: Page) => void }

export default function Header({ page, onOpen }: HeaderProps) {
  const isSite = page === 'site'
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
        <button className="button" onClick={() => onOpen(isSite ? 'desk' : 'site')}>
          {isSite ? 'شاشة الاستقبال' : 'ارجع للموقع'}
        </button>
      </nav>
    </header>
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

      <Section id="book" title="احجز دورك" note="من البيت، ومن غير تليفون.">
        <BookVisit desks={desks} onDeskChange={onDeskChange} />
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
//// components/NewDay.tsx
import { useState } from 'react'
import { peopleText } from '../queue'

type NewDayProps = { waiting: number; onStart: () => void }

export default function NewDay({ waiting, onStart }: NewDayProps) {
  const [isAsking, setIsAsking] = useState(false)

  return (
    <>
      <button className="button" disabled={isAsking} onClick={() => setIsAsking(true)}>
        ابدأ يوم جديد
      </button>
      {isAsking && (
        <div className="ask" role="group" aria-label="تأكيد يوم جديد">
          <p role="alert">الطابور هيتمسح (فيه {peopleText(waiting)}). متأكد؟</p>
          <button className="button strong" onClick={onStart}>
            امسح وابدأ
          </button>
          <button className="button" onClick={() => setIsAsking(false)}>
            سيبه
          </button>
        </div>
      )}
    </>
  )
}
//// components/Reception.tsx
import { useState } from 'react'
import { branches, deskServices } from '../data'
import type { DeskData } from '../queue'
import { restartNumbers } from '../server'
import BranchNotes from './BranchNotes'
import Desk from './Desk'

type ReceptionProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
}

export default function Reception({ desks, onDeskChange }: ReceptionProps) {
  const [openId, setOpenId] = useState(branches[0].id)
  const openBranch = branches.find((b) => b.id === openId) ?? branches[0]

  function handleNewDay(id: string) {
    const day = restartNumbers(id)
    onDeskChange(id, () => ({ day, queue: [], current: null }))
  }

  return (
    <div className="reception">
      <nav className="filters" aria-label="الفروع">
        {branches.map((b) => (
          <button key={b.id} className="button" aria-pressed={b.id === openId} onClick={() => setOpenId(b.id)}>
            {b.name} ({desks[b.id].queue.length})
          </button>
        ))}
      </nav>

      {branches.map((b) => (
        <div key={b.id} hidden={b.id !== openId}>
          <Desk
            key={desks[b.id].day}
            branchId={b.id}
            branchName={b.name}
            services={deskServices[b.id]}
            desk={desks[b.id]}
            onChange={(change) => onDeskChange(b.id, change)}
            onNewDay={() => handleNewDay(b.id)}
          />
        </div>
      ))}

      <BranchNotes branchId={openBranch.id} name={openBranch.name} />
    </div>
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
//// components/SelectField.tsx
import { useId, type ReactNode } from 'react'

type SelectFieldProps = {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  children: ReactNode
  error?: string
  disabled?: boolean
  autoFocus?: boolean
}

export default function SelectField(props: SelectFieldProps) {
  const { label, name, value, onChange, placeholder, children, error, disabled, autoFocus } = props
  const id = useId()

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        autoFocus={autoFocus}
        aria-invalid={error !== undefined}
        aria-describedby={error ? id + '-note' : undefined}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {children}
      </select>
      {error && (
        <p id={id + '-note'} className="error">
          {error}
        </p>
      )}
    </div>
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

type SlotSearchProps = { isLocked: boolean; onPick: (slot: Slot) => void; load?: typeof loadSlots }
type Result = { search: string; slots: Slot[] | null } // null: الطلب وقع

export default function SlotSearch({ isLocked, onPick, load = loadSlots }: SlotSearchProps) {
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
    <fieldset className="picker wide" disabled={isLocked}>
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
import { emptyDraft, type Answer, type Draft, type Status } from '../booking'
import BookingPanel from './BookingPanel'

type State = { title: string; when: string; draft: Draft; hasTried?: boolean; status?: Status; answer?: Answer }

const full: Draft = { branchId: 'nakheel', service: 'كشف', name: 'منى', phone: '0100 000 0009', note: '' }

const states: State[] = [
  { title: 'فاضي', when: 'أول ما الصفحة تفتح', draft: emptyDraft },
  { title: 'ناقص', when: 'داس «احجز» بدري', draft: { ...emptyDraft, branchId: 'ward', phone: '0100' }, hasTried: true },
  { title: 'بيتبعت', when: 'لحد ما السيرفر يرد', draft: full, status: 'sending' },
  { title: 'غلط', when: 'النت قطع في النص', draft: full, status: 'failed' },
  { title: 'تم', when: 'السيرفر رد برقم', draft: full, answer: { number: 27, ahead: 3 } },
  { title: 'خلص', when: 'الاستقبال ناداه أو لغاه', draft: full, answer: { number: 27, ahead: null } },
]

function ignore() {}

export default function StatesPage() {
  return (
    <section className="states">
      <h1>حالات فورم الحجز</h1>
      <p className="section-note">نفس الـ component، 6 مرات. الصفحة دي للفريق، والفورمات فيها للفرجة بس.</p>
      <div className="states-grid">
        {states.map((s) => (
          <article key={s.title}>
            <h2>{s.title}</h2>
            <p className="section-note">{s.when}</p>
            <div inert>
              <BookingPanel
                draft={s.draft}
                hasTried={s.hasTried ?? false}
                status={s.status ?? 'typing'}
                answer={s.answer ?? null}
                onChange={ignore}
                onSubmit={ignore}
                onAgain={ignore}
              />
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
//// components/TextField.tsx
import { useId } from 'react'

type TextFieldProps = {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  type?: 'text' | 'tel'
  autoComplete?: string
  isLong?: boolean
}

export default function TextField(props: TextFieldProps) {
  const { label, name, value, onChange, error, hint, type = 'text', autoComplete, isLong = false } = props
  const id = useId()
  const shared = {
    id,
    name,
    value,
    autoComplete,
    'aria-invalid': error !== undefined,
    'aria-describedby': error || hint ? id + '-note' : undefined,
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {isLong ? (
        <textarea rows={2} {...shared} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          type={type}
          dir={type === 'tel' ? 'ltr' : undefined}
          {...shared}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {(error || hint) && (
        <p id={id + '-note'} className={error ? 'error' : 'hint'}>
          {error ?? hint}
        </p>
      )}
    </div>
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

export function timeText(date: Date) {
  return date.toLocaleTimeString('ar-EG-u-nu-latn', { hour: 'numeric', minute: '2-digit' })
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
//// queue.ts
export type Booking = {
  number: number
  service: string
  hasArrived: boolean
  patient: { name: string; phone: string }
}

export type DeskData = { day: number; queue: Booking[]; current: Booking | null }

export const firstDesks: Record<string, DeskData> = {
  nakheel: {
    day: 0,
    current: null,
    queue: [
      { number: 24, service: 'كشف', hasArrived: true, patient: { name: 'سلمى', phone: '0100 000 0001' } },
      { number: 25, service: 'متابعة', hasArrived: false, patient: { name: 'كريم', phone: '' } },
      { number: 26, service: 'تنضيف', hasArrived: true, patient: { name: 'هبة', phone: '0100 000 0003' } },
    ],
  },
  ward: {
    day: 0,
    current: null,
    queue: [
      { number: 11, service: 'صبغة', hasArrived: true, patient: { name: 'نهى', phone: '0100 000 0011' } },
      { number: 12, service: 'قص وتصفيف', hasArrived: false, patient: { name: 'منة', phone: '' } },
    ],
  },
  khatwa: { day: 0, current: null, queue: [] },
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

export function callNext(desk: DeskData): DeskData {
  const next = desk.queue.find((b) => b.hasArrived)
  if (!next) return desk
  return { ...desk, current: next, queue: desk.queue.filter((b) => b !== next) }
}

export function delay(queue: Booking[], number: number) {
  const index = queue.findIndex((b) => b.number === number)
  if (index === -1 || index === queue.length - 1) return queue
  return [...queue.slice(0, index), queue[index + 1], queue[index], ...queue.slice(index + 2)]
}

export function peopleText(count: number) {
  if (count === 0) return 'محدش'
  if (count === 1) return 'واحد'
  if (count === 2) return 'اتنين'
  return count + (count <= 10 ? ' أفراد' : ' فرد')
}
//// server.ts
import type { Draft } from './booking'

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
~~~

## ١. الطلب لوحده

~~~ts src/slots.ts
export type Slot = { branchId: string; service: string; hours: number[] }

// السيرفر على جهازك بس، والموقع المنشور ملوش سيرفر. لما يبقى له، شيل الشرط ده
export const hasSlotsServer = import.meta.env.DEV

export async function loadSlots(search: string, signal: AbortSignal) {
  const response = await fetch('/api/slots?search=' + encodeURIComponent(search), {
    signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]), // سابه، أو السيرفر سكت 8 ثواني
  })
  if (!response.ok) throw new Error('السيرفر رد بـ ' + response.status)
  const slots: Slot[] = await response.json()
  return slots
}
~~~

- **سببين للقطع في signal واحد:** المستخدم غيّر الكلام، أو ٨ ثواني عدّت من غير رد. من غير التاني، سيرفر ساكت معناه «بندوّر…» للأبد.
- **[[hasSlotsServer]]:** GitHub Pages بيقدّم ملفات بس، ومفيش حد هيرد على [[/api]]. فالبحث بيظهر مع [[npm run dev]] وفي الاختبارات، ومش موجود في الـ build. لما السيرفر يبقى له عنوان، شيل الشرط.

## ٢. البحث

~~~tsx src/components/SlotSearch.tsx
import { useEffect, useRef, useState } from 'react'
import { simplify } from '../format'
import { loadSlots, type Slot } from '../slots'
import SlotRow from './SlotRow'

type SlotSearchProps = { isLocked: boolean; onPick: (slot: Slot) => void; load?: typeof loadSlots }
type Result = { search: string; slots: Slot[] | null } // null: الطلب وقع

export default function SlotSearch({ isLocked, onPick, load = loadSlots }: SlotSearchProps) {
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
    <fieldset className="picker wide" disabled={isLocked}>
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
~~~

~~~tsx src/components/SlotRow.tsx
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
~~~

الـ effect واحد، وكل سطر في الـ cleanup ليه شغلانة:

| حصل إيه | اللي بيتعامل معاه |
|---|---|
| كتب حرف قبل الـ 300ms | [[clearTimeout]]: الطلب ماطلعش أصلًا |
| كتب حرف والطلب في السكة | [[controller.abort()]]: السيرفر نفسه بيعرف |
| الطلب اتلغى، و [[fetch]] رجّع الإلغاء كخطأ. أو الرد القديم كان وصل خلاص | [[signal.aborted]] في [[save]]: مبيتسجلش |
| النتيجة على الشاشة لكلام قديم | [[result?.search === search]]: بتختفي من أول حرف |
| غيّر الكلمة بعد خطأ، ورجع لها | [[setResult(null)]] في الـ cleanup: بيبدأ من «بندوّر…» |
| وقع | [[slots]] بـ [[null]]، وده غير [[[]]] اللي معناها «مفيش مواعيد» |

في درس «race condition» سألنا عن اسم الخطأ. هنا سؤال واحد بيغطّي النجاح والفشل، وخطأ الـ ٨ ثواني (اسمه [[TimeoutError]]) بيعدّي منه ويظهر للمستخدم.

«جرّب تاني» بيختفي أول ما يتداس، والمؤشر كان عليه. فبننقله لمكان النتيجة: [[tabIndex={-1}]] بتخلّيه يقبل [[focus]] من الكود. و [[aria-live="polite"]] بتخلّي قارئ الشاشة يقول اللي اتغير جواه من نفسه، زي [[role="status"]]. اخترناها لأن المكان فيه زراير، فالـ role بتاعه [[group]].

## ٣. «اختار» بتملا الفورم

البحث والفورم إخوات، و [[draft]] عند أبوهم [[BookVisit]]. فالاختيار بيطلع له، وهو بيكتب في الـ state، وبعدها ينقل المؤشر. والبحث برّه [[<div className="book">]] لأنه بعرض القسم كله، فالاتنين جوه [[<>]]. الساعات بتقول الفرع فاضي إمتى بس: الحجز لسه برقم في الطابور، ومفيش ساعة بتتحجز:

~~~tsx src/components/BookVisit.tsx
import { useRef, useState, type SubmitEvent } from 'react'
import { flushSync } from 'react-dom'
import { cleanPhone, emptyDraft, findErrors, focusField, type Draft, type Status } from '../booking'
import { aheadOf, type DeskData } from '../queue'
import { sendBooking } from '../server'
import { hasSlotsServer, type loadSlots, type Slot } from '../slots'
import BookingPanel from './BookingPanel'
import BranchPicker from './BranchPicker'
import SlotSearch from './SlotSearch'
import VisitSummary from './VisitSummary'

type BookVisitProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
  send?: typeof sendBooking
  load?: typeof loadSlots
}

export default function BookVisit({ desks, onDeskChange, send = sendBooking, load }: BookVisitProps) {
  const [draft, setDraft] = useState(emptyDraft)
  const [hasTried, setHasTried] = useState(false)
  const [status, setStatus] = useState<Status>('typing')
  const [booked, setBooked] = useState<{ number: number; day: number } | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const desk = desks[draft.branchId]
  const isLocked = status === 'sending' || booked !== null
  const answer = booked && { number: booked.number, ahead: aheadOf(desk, booked.day, booked.number) }

  function handleChange(changes: Partial<Draft>) {
    setDraft((old) => ({ ...old, ...changes }))
    setStatus('typing')
  }

  function handlePick({ branchId, service }: Slot) {
    handleChange({ branchId, service })
    if (formRef.current) focusField(formRef.current, 'name')
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const [firstWrong] = Object.keys(findErrors(draft))
    if (firstWrong) {
      flushSync(() => setHasTried(true)) // الغلط يتكتب الأول، وبعده المؤشر
      focusField(e.currentTarget, firstWrong)
      return
    }

    setStatus('sending')
    try {
      const { number, day } = await send(draft)
      const patient = { name: draft.name.trim(), phone: cleanPhone(draft.phone) }
      onDeskChange(draft.branchId, (old) => ({
        ...old,
        queue: [...old.queue, { number, service: draft.service, hasArrived: false, patient }],
      }))
      setBooked({ number, day })
      setStatus('typing')
    } catch {
      setStatus('failed')
    }
  }

  function handleAgain() {
    setDraft({ ...emptyDraft, name: draft.name, phone: draft.phone })
    setHasTried(false)
    setBooked(null)
  }

  return (
    <>
      {hasSlotsServer && <SlotSearch isLocked={isLocked} onPick={handlePick} load={load} />}
      <div className="book">
        <BranchPicker
          desks={desks}
          selectedId={draft.branchId}
          isLocked={isLocked}
          onSelect={(branchId) => branchId !== draft.branchId && handleChange({ branchId, service: '' })}
        />
        <div>
          {!booked && <VisitSummary desk={desk} />}
          <BookingPanel
            ref={formRef}
            draft={draft}
            hasTried={hasTried}
            status={status}
            answer={answer}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onAgain={handleAgain}
          />
        </div>
      </div>
    </>
  )
}
~~~

الفورم جوه [[BookingPanel]]، فالـ [[ref]] بيوصله prop. ٤ سطور بيتغيروا فيه:

~~~tsx src/components/BookingPanel.tsx (اللي اتغير)
import { useId, type Ref, type SubmitEvent } from 'react'

// آخر سطر في BookingPanelProps
  ref?: Ref<HTMLFormElement>

// أول سطر في الـ component
  const { draft, hasTried, status, answer, onChange, onSubmit, onAgain, ref } = props

// الفورم
    <form ref={ref} className="booking-form" onSubmit={onSubmit} noValidate>
~~~

**وعيب قديم بان.** [[handleSubmit]] كانت بتعمل [[setHasTried(true)]] وتنقل المؤشر في السطر اللي بعدها. الـ set لسه مترسمتش، فالمؤشر كان بيوصل لخانة لسه [[aria-invalid="false"]] ومن غير رسالة. [[flushSync]] بيكتب الغلط الأول. نفس السطر في فورم الاستقبال:

~~~tsx src/components/BookingForm.tsx (اللي اتغير)
import { flushSync } from 'react-dom'

// جوه handleSubmit
      flushSync(() => setHasTried(true))
~~~

~~~css src/App.css (في الآخر)
.section .wide { margin-top: 18px; }
.page .slots { min-height: 44px; border-radius: 8px; }
.page .slots:focus-visible { outline: 3px solid var(--clay); outline-offset: 4px; }
.slot { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 18px; background: var(--paper); border: 1px solid var(--line); border-radius: 12px; padding: 10px 14px; }
.slot span { color: var(--soft); }
.slot .button { margin-inline-start: auto; }
~~~

## ٤. الاختبارات: الساعة في إيدك

الاختبار اللي بيستنى 300ms حقيقية بيقع على جهاز بطيء. [[vi.useFakeTimers]] بتوقّف الساعة، و [[pass(300)]] بتقدّمها. وسيرفر الاختبار بيرد أو يقع لما **نقوله**، فالرد القديم يوصل بعد الجديد كل مرة، مش بالحظ:

~~~tsx src/components/SlotSearch.test.tsx
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { loadSlots, Slot } from '../slots'
import SlotSearch from './SlotSearch'

const check: Slot = { branchId: 'nakheel', service: 'كشف', hours: [17, 20] }
const clean: Slot = { branchId: 'nakheel', service: 'تنضيف', hours: [19] }
const color: Slot = { branchId: 'ward', service: 'صبغة', hours: [15] }

// ساعة في إيدنا: مفيش اختبار بيستنى وقت حقيقي
beforeEach(() => void vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] }))
afterEach(() => void vi.useRealTimers())
const pass = (ms: number) => act(async () => void vi.advanceTimersByTime(ms))

function renderSearch(load: typeof loadSlots, onPick = vi.fn()) {
  return render(<SlotSearch isLocked={false} onPick={onPick} load={load} />)
}

function type(text: string) {
  fireEvent.change(screen.getByRole('searchbox', { name: 'دوّر على ميعاد' }), { target: { value: text } })
}

// سيرفر بيرد لما نقوله، وبالترتيب اللي نختاره
function slowServer() {
  const waiting: Record<string, { resolve: (slots: Slot[]) => void; reject: (error: Error) => void }> = {}
  const load = vi.fn<typeof loadSlots>(
    (search) => new Promise((resolve, reject) => (waiting[search] = { resolve, reject })),
  )
  const answer = (search: string, slots: Slot[]) => act(async () => waiting[search].resolve(slots))
  const fail = (search: string) => act(async () => waiting[search].reject(new Error('الطلب وقع')))
  return { load, answer, fail }
}

it('الكلام بيوصل متنضف، وكل صف بفرعه وساعاته، و«اختار» بتبعت ميعاد الصف', async () => {
  const error = vi.spyOn(console, 'error')
  const load = vi.fn().mockResolvedValue([check, clean])
  const onPick = vi.fn()
  renderSearch(load, onPick)

  type(' عيادة ')
  await pass(300)

  expect(load.mock.lastCall?.[0]).toBe('عياده')
  expect(screen.getByRole('group', { name: 'نتيجة البحث' })).toHaveAttribute('aria-live', 'polite')
  const [first] = screen.getAllByRole('listitem')
  expect(first).toHaveTextContent('عيادة النخيل، المعادي')
  expect(first).toHaveTextContent('5 العصر، 8 بالليل')
  fireEvent.click(screen.getByRole('button', { name: 'اختار تنضيف في عيادة النخيل' }))
  expect(onPick.mock.calls).toEqual([[clean]])
  expect(error).not.toHaveBeenCalled() // صفين لنفس الفرع: كل واحد بـ key
})

it('حروف ورا بعض: طلب واحد بالأخير. والخانة الفاضية مبتطلبش', async () => {
  const { load } = slowServer()
  renderSearch(load)
  await pass(1000)
  expect(load).not.toHaveBeenCalled()

  type('ك')
  await pass(200)
  type('كش')
  await pass(200)
  type('كشف')
  await pass(299)
  expect(load).not.toHaveBeenCalled()
  await pass(1)
  type('كشف ') // المسافة مش كلام جديد
  await pass(1000)
  expect(load.mock.calls.map(([search]) => search)).toEqual(['كشف'])

  type('  ')
  await pass(1000)
  expect(load).toHaveBeenCalledTimes(1)
  expect(screen.getByText('اكتب خدمة أو فرع أو منطقة.')).toBeInTheDocument()
})

it('طلب قديم رد أو وقع متأخر: مبيمسحش الجديد', async () => {
  const { load, answer, fail } = slowServer()
  renderSearch(load)

  type('كش')
  await pass(300)
  type('كشف')
  await pass(300)
  type('صبغة')
  await pass(300)
  await answer('صبغه', [color])
  await answer('كش', [check])
  await fail('كشف') // fetch بيرجّع الإلغاء كخطأ

  expect(screen.getByRole('listitem')).toHaveTextContent('صبغة')
})

it('كلام جديد: النتيجة القديمة بتختفي من أول حرف', async () => {
  const { load, answer } = slowServer()
  renderSearch(load)

  type('كشف')
  await pass(300)
  await answer('كشف', [check])
  expect(screen.getByRole('listitem')).toHaveTextContent('كشف')

  type('صبغة')
  expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  expect(screen.getByText('بندوّر…')).toBeInTheDocument()
})

it('الطلب وقع: «جرّب تاني» بتشيل الخطأ وتبعت من جديد', async () => {
  const load = vi.fn<typeof loadSlots>().mockRejectedValueOnce(new Error('السيرفر واقع')).mockResolvedValue([check])
  renderSearch(load)

  type('كشف')
  await pass(300)
  fireEvent.click(screen.getByRole('button', { name: 'جرّب تاني' }))
  expect(screen.queryByText(/مقدرناش/)).not.toBeInTheDocument()
  expect(screen.getByText('بندوّر…')).toBeInTheDocument()
  expect(screen.getByRole('group', { name: 'نتيجة البحث' })).toHaveFocus()

  await pass(300)
  expect(screen.getByRole('button', { name: 'اختار كشف في عيادة النخيل' })).toBeInTheDocument()
  expect(load).toHaveBeenCalledTimes(2)
})

it('رجع لنفس الكلمة بعد خطأ: «بندوّر…»، مش الخطأ القديم', async () => {
  const { load, fail } = slowServer()
  renderSearch(load)

  type('كشف')
  await pass(300)
  await fail('كشف')
  expect(screen.getByText(/مقدرناش/)).toBeInTheDocument()

  type('كش')
  type('كشف')
  expect(screen.queryByText(/مقدرناش/)).not.toBeInTheDocument()
  expect(screen.getByText('بندوّر…')).toBeInTheDocument()
})

it('مفيش مواعيد: بيقول كده بكلام المستخدم، مش بيسكت', async () => {
  renderSearch(vi.fn().mockResolvedValue([]))

  type('أشعة')
  await pass(300)

  expect(screen.getByText('مفيش ميعاد فاضي لـ «أشعة» النهارده.')).toBeInTheDocument()
})

it('الشاشة اتقفلت والطلب في السكة: بيتلغى', async () => {
  const { load } = slowServer()
  const { unmount } = renderSearch(load)

  type('كشف')
  await pass(300)
  const signal = load.mock.lastCall?.[1]
  expect(signal?.aborted).toBe(false)

  unmount()
  expect(signal?.aborted).toBe(true)
})
~~~

[[toFake]] فيها [[setTimeout]] و [[clearTimeout]] بس: React والـ Testing Library محتاجين الباقي. و [[async]] جوه [[act]] عشان الـ Promise ترد قبل السطر اللي بعده.

~~~ts src/slots.test.ts
import { expect, it, vi } from 'vitest'
import { loadSlots } from './slots'

it('السيرفر واقع: رد 502 بيبقى خطأ، مش قايمة', async () => {
  const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 502 }))

  await expect(loadSlots('قص & صبغه', new AbortController().signal)).rejects.toThrow('السيرفر رد بـ 502')
  expect(new URL(String(fetch.mock.lastCall?.[0]), 'http://x').searchParams.get('search')).toBe('قص & صبغه')
})

it('الطلب بيتقطع في الحالتين: المستخدم سابه، أو السيرفر سكت', () => {
  const fetch = vi.spyOn(globalThis, 'fetch').mockReturnValue(new Promise(() => {}))
  const silence = new AbortController()
  const timeout = vi.spyOn(AbortSignal, 'timeout').mockReturnValue(silence.signal)
  const isCut = () => fetch.mock.lastCall?.[1]?.signal?.aborted

  const leave = new AbortController()
  void loadSlots('كشف', leave.signal)
  expect(isCut()).toBe(false)
  leave.abort()
  expect(isCut()).toBe(true)

  void loadSlots('كشف', new AbortController().signal)
  expect(isCut()).toBe(false)
  silence.abort()
  expect(isCut()).toBe(true)
  expect(timeout).toHaveBeenCalledWith(8000)
})
~~~

[[AbortSignal.timeout]] ساعته جوه المتصفح نفسه، و [[vi.useFakeTimers]] مبتوصلهاش. فحطينا مكانها signal بنلغيه بإيدنا، وسألنا إنها اتطلبت بـ 8000. و [[mock.lastCall]] هي الـ arguments بتاعة آخر نداء.

في [[BookVisit.test.tsx]]: [[TestPage]] بتاخد [[load]] وتبعتها، واختبار جديد في الآخر، و ٥ سطور في ٣ قدام:

~~~tsx src/components/BookVisit.test.tsx (اللي اتغير)
import type { loadSlots } from '../slots'

function TestPage({ send, load }: { send: typeof sendBooking; load?: typeof loadSlots }) {
  // … وتحت، جنب send={send}
      load={load}

// في «فورم فاضي»: قبل الدوسة، وبعدها
  const invalidOnFocus: (string | null)[] = []
  branch.addEventListener('focus', () => invalidOnFocus.push(branch.getAttribute('aria-invalid')))

  expect(invalidOnFocus).toEqual(['true']) // الغلط اتكتب قبل ما المؤشر يوصل

// في «حجز كامل»: آخر سطر. وفي «وقت الإرسال»: قبل آخر سطر
  expect(screen.getByRole('searchbox', { name: 'دوّر على ميعاد' })).toBeDisabled()

// وفي آخر الملف
it('اختيار ميعاد من البحث: الفرع والخدمة اتملوا، والمؤشر في الاسم', async () => {
  const user = userEvent.setup()
  const load = vi.fn().mockResolvedValue([{ branchId: 'nakheel', service: 'متابعة', hours: [16] }])
  render(<TestPage send={vi.fn()} load={load} />)

  await user.type(screen.getByRole('searchbox', { name: 'دوّر على ميعاد' }), 'متابعة')
  await user.click(await screen.findByRole('button', { name: 'اختار متابعة في عيادة النخيل' }, { timeout: 2000 }))

  expect(screen.getByRole('combobox', { name: 'الفرع' })).toHaveValue('nakheel')
  expect(screen.getByRole('combobox', { name: 'الخدمة' })).toHaveValue('متابعة')
  expect(screen.getByRole('textbox', { name: 'الاسم' })).toHaveFocus()
})
~~~

~~~tsx src/components/BookingForm.test.tsx (في «مسافات بس»، حوالين الدوسة على «احجز»)
  const invalidOnFocus: (string | null)[] = []
  name.addEventListener('focus', () => invalidOnFocus.push(name.getAttribute('aria-invalid')))
  await user.click(screen.getByRole('button', { name: 'احجز' }))
  expect(invalidOnFocus).toEqual(['true']) // الغلط اتكتب قبل ما المؤشر يوصل
~~~

وفي [[App.test.tsx]] شيل [[{ timeout: 15_000 }]]: الحد بقى مكتوب مرة واحدة في [[vite.config.ts]].

الـ ٤٨ القدام كلهم لسه موجودين. ٤ منهم زادوا سؤال: اتنين عن الغلط اللي بيتكتب قبل المؤشر، واتنين إن البحث مقفول وقت الإرسال وبعد الحجز. ومفيش سؤال اتشال.

~~~bash
npm run check
git add .
git commit -m "Search free slots by service, branch or area"
git push -u origin slot-search
~~~

افتح الـ PR، ولما [[check]] يبقى أخضر ادمجه، زي المرة اللي فاتت.

## الملفات

~~~text dork
server/slots.js                        جديد
src/slots.ts                           جديد
src/slots.test.ts                      جديد
src/components/SlotSearch.tsx          جديد
src/components/SlotSearch.test.tsx     جديد
src/components/SlotRow.tsx             جديد
src/components/BookVisit.tsx           اتغير
src/components/BookVisit.test.tsx      اتغير
src/components/BookingPanel.tsx        اتغير
src/components/BookingForm.tsx         اتغير
src/components/BookingForm.test.tsx    اتغير
src/App.test.tsx                       سطر
src/App.css                            اتغير
package.json                           سطر
vite.config.ts                         سطرين
~~~

وباقي الملفات زي ما هي.

## اتجرّب

**٣٥ كسرة، كل واحدة وقّعت الاختبار بتاعها.** أهمهم:

| الكسرة | وقع |
|---|---|
| من غير [[signal.aborted]] في [[save]]، أو الإلغاء اتسجل كفشل | «طلب قديم» |
| من غير [[setResult(null)]] في الـ cleanup | «رجع لنفس الكلمة»، و«الطلب وقع» |
| من غير [[clearTimeout]]، أو بيستنى 210 أو 320 بدل 300 | «حروف ورا بعض» |
| من غير [[controller.abort()]] | «طلب قديم»، و«الشاشة اتقفلت» |
| كل «اختار» بتبعت أول ميعاد، أو الصف بأول ساعة بس | «الكلام بيوصل متنضف» |
| الفشل بيتسجل [[[]]] بدل [[null]] | «الطلب وقع» |
| [[response.ok]] اتنسيت | «السيرفر واقع» |
| من غير حد الـ ٨ ثواني | «الطلب بيتقطع في الحالتين» |
| «اختار» مبتنقلش المؤشر | «اختيار ميعاد من البحث» |
| المؤشر قبل ما الغلط يتكتب | «فورم فاضي»، و«مسافات بس» |

سطر واحد الاختبارات مبتمسكوش: [[result?.search === search]]. React بترسم الكلام الجديد، وبعدها تشغّل الـ cleanup، و [[act]] بيجري الاتنين ورا بعض. في Chrome من غيره القايمة القديمة ظهرت لحظة تحت الكلام الجديد، ١٠ من ١٠.

**وفي Chrome مع StrictMode والسيرفر الحقيقي.** كتبنا «ك»، وبعد نص ثانية كمّلناها، وبعدها «المعادي» بسرعة:

~~~text نافذة npm run api
سيرفر المواعيد على http://127.0.0.1:8789
طلب 1 ك
اتلغى 1 ك
طلب 2 كشف
رد 2 كشف
طلب 3 المعادي
رد 3 المعادي
~~~

٧ حروف، وطلب واحد. وقفلنا السيرفر: الرسالة ظهرت، و«جرّب تاني» وهو لسه واقع رجّعتها، ودوستين عليها بعد ما قام بعتوا طلب واحد. و«ك» وقعت، ورجعنا لها بعد ما السيرفر قام: «بندوّر…» لحد الرد. وسيرفر مبيردّش خالص: الرسالة بعد 8.5 ثانية. وقفلنا الصفحة والطلب في السكة: «اتلغى». والعرض على 320 و 390 و 1000 من غير scroll بالعرض. ونسخة الـ build: البحث مش موجود، وباقي الصفحة زي ما هي. الـ PR والنشر زي الوحدة اللي فاتت، مشغّلناهمش على GitHub.

**الغلطات اللي هتقابلك:** تنسى [[npm run api]]: «مقدرناش نوصل للمواعيد» على طول، وفي الـ Console [[502 (Bad Gateway)]]. وتنسى سطر [[proxy]]: نفس الرسالة، وفي تاب Network [[404]] من Vite نفسه، مش من سيرفرك. وتحط [[result]] في الـ array: كل رد بيبعت طلب جديد (درس «dependency array»، الدايرة).

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "floor-map", t: R`خريطة من «مكتبة» مش React`,
          what: R`[[FloorMap]] class بيرسم جوه عنصر بتديهوله، ومبيعرفش React: [[new FloorMap(box, places)]] و [[mark(id)]] و [[onPick]] و [[destroy()]]. كوده تحت في «ملفات جاهزة». لفّه في component: دوسة على الخريطة تعلّم في القايمة، ودوسة في القايمة تعلّم على الخريطة، وتبديل الدور يبدّل الخريطة. بنفس الطريقة هتلف أي مكتبة خرايط أو رسوم بعدين. من درسين «DOM refs» و«useEffect».`,
          done: R`بدّل الدور ١٠ مرات: على الخريطة غرف الدور الحالي بس، والزراير لسه بتعلّم في الاتجاهين.`,
          ext: R`زوّد [[zoom]] prop، والكيبورد كمان بيغيّره: مين فيهم صاحب القيمة؟ أو جرّب نفس اللفّة على [[<video>]]: [[play()]] و [[pause()]] أوامر برضه.`,
          ready: R`«المكتبة»، وغرف كل دور:

~~~ts src/floor-map.ts
// «مكتبة» مش React: class بيرسم جوه عنصر، وبياخد أوامر
export type Place = { id: string; name: string; x: number; y: number }

export class FloorMap {
  private box: HTMLElement
  private spots = new Map<string, HTMLButtonElement>()
  private zoom = 1
  onPick: (id: string) => void = () => {}

  constructor(box: HTMLElement, places: Place[]) {
    this.box = box
    for (const p of places) {
      const spot = document.createElement('button')
      spot.type = 'button'
      spot.className = 'spot'
      spot.textContent = p.name
      spot.style.left = p.x + '%'
      spot.style.top = p.y + '%'
      spot.addEventListener('click', () => this.onPick(p.id))
      this.spots.set(p.id, spot)
      box.append(spot)
    }
    window.addEventListener('keydown', this.handleKey)
  }

  private handleKey = (e: KeyboardEvent) => {
    if (e.key === '+') this.setZoom(this.zoom + 0.25)
    if (e.key === '-') this.setZoom(this.zoom - 0.25)
  }

  setZoom(zoom: number) {
    this.zoom = Math.min(2, Math.max(1, zoom))
    this.box.style.setProperty('--zoom', String(this.zoom))
  }

  mark(id: string) {
    for (const [key, spot] of this.spots) spot.classList.toggle('on', key === id)
  }

  destroy() {
    window.removeEventListener('keydown', this.handleKey)
    this.box.replaceChildren()
    this.box.style.removeProperty('--zoom')
  }
}
~~~

~~~ts src/places.ts
import type { Place } from './floor-map'

export const ground: Place[] = [
  { id: 'desk', name: 'الاستقبال', x: 72, y: 74 },
  { id: 'lab', name: 'المعمل', x: 22, y: 24 },
  { id: 'xray', name: 'الأشعة', x: 24, y: 72 },
  { id: 'room1', name: 'غرفة 1', x: 74, y: 26 },
]

export const first: Place[] = [
  { id: 'room2', name: 'غرفة 2', x: 26, y: 30 },
  { id: 'room3', name: 'غرفة 3', x: 72, y: 30 },
  { id: 'office', name: 'الحسابات', x: 50, y: 74 },
]
~~~

وفي [[App.css]]: العنصر حواليها [[position: relative]] وله ارتفاع، و [[.spot]] فيه [[position: absolute]] و [[transform: scale(var(--zoom, 1))]].`,
          sol: R`**الشكل النهائي.** دوس على غرفة هنا أو هنا، وبدّل الدور:

~~~react 480 App.tsx
import { useState } from 'react'
import ClinicMap from './ClinicMap'
import { first, ground } from './places'
import './App.css'

export default function App() {
  const [isFirst, setIsFirst] = useState(false)
  const [picked, setPicked] = useState('')
  const places = isFirst ? first : ground

  return (
    <main className="page">
      <h1>خريطة المركز</h1>
      <button className="button strong" onClick={() => setIsFirst(!isFirst)}>
        {isFirst ? 'انزل للأرضي' : 'اطلع للأول'}
      </button>
      <div className="floor">
        <ClinicMap places={places} picked={picked} onPick={setPicked} />
        <ul>
          {places.map((p) => (
            <li key={p.id}>
              <button className="button" aria-pressed={p.id === picked} onClick={() => setPicked(p.id)}>
                {p.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p>+ و - من الكيبورد بيقرّبوا ويبعّدوا.</p>
    </main>
  )
}
//// ClinicMap.tsx
import { useEffect, useRef } from 'react'
import { FloorMap, type Place } from './floor-map'

type Props = { places: Place[]; picked: string; onPick: (id: string) => void }

export default function ClinicMap({ places, picked, onPick }: Props) {
  const boxRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<FloorMap | null>(null)

  useEffect(() => {
    if (boxRef.current === null) return
    const map = new FloorMap(boxRef.current, places)
    mapRef.current = map
    return () => {
      map.destroy()
      mapRef.current = null
    }
  }, [places])

  useEffect(() => {
    if (mapRef.current) mapRef.current.onPick = onPick
  }, [places, onPick])

  useEffect(() => {
    mapRef.current?.mark(picked)
  }, [places, picked])

  return <div className="map" ref={boxRef} />
}
//// floor-map.ts helper
// «مكتبة» مش React: class بيرسم جوه عنصر، وبياخد أوامر
export type Place = { id: string; name: string; x: number; y: number }

export class FloorMap {
  private box: HTMLElement
  private spots = new Map<string, HTMLButtonElement>()
  private zoom = 1
  onPick: (id: string) => void = () => {}

  constructor(box: HTMLElement, places: Place[]) {
    this.box = box
    for (const p of places) {
      const spot = document.createElement('button')
      spot.type = 'button'
      spot.className = 'spot'
      spot.textContent = p.name
      spot.style.left = p.x + '%'
      spot.style.top = p.y + '%'
      spot.addEventListener('click', () => this.onPick(p.id))
      this.spots.set(p.id, spot)
      box.append(spot)
    }
    window.addEventListener('keydown', this.handleKey)
  }

  private handleKey = (e: KeyboardEvent) => {
    if (e.key === '+') this.setZoom(this.zoom + 0.25)
    if (e.key === '-') this.setZoom(this.zoom - 0.25)
  }

  setZoom(zoom: number) {
    this.zoom = Math.min(2, Math.max(1, zoom))
    this.box.style.setProperty('--zoom', String(this.zoom))
  }

  mark(id: string) {
    for (const [key, spot] of this.spots) spot.classList.toggle('on', key === id)
  }

  destroy() {
    window.removeEventListener('keydown', this.handleKey)
    this.box.replaceChildren()
    this.box.style.removeProperty('--zoom')
  }
}
//// places.ts helper
import type { Place } from './floor-map'

export const ground: Place[] = [
  { id: 'desk', name: 'الاستقبال', x: 72, y: 74 },
  { id: 'lab', name: 'المعمل', x: 22, y: 24 },
  { id: 'xray', name: 'الأشعة', x: 24, y: 72 },
  { id: 'room1', name: 'غرفة 1', x: 74, y: 26 },
]

export const first: Place[] = [
  { id: 'room2', name: 'غرفة 2', x: 26, y: 30 },
  { id: 'room3', name: 'غرفة 3', x: 72, y: 30 },
  { id: 'office', name: 'الحسابات', x: 50, y: 74 },
]
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 720px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 16px; }
.page input, .page select, .page button { font: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.button { background: #fff; color: #17323a; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.floor { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 16px; margin: 14px 0; }
.map { position: relative; height: 260px; overflow: hidden; border: 3px solid #17323a; background: #f3f7f5 linear-gradient(90deg, transparent 49.6%, #b7c9c2 49.6% 50.4%, transparent 50.4%); direction: ltr; }
.spot { position: absolute; transform: translate(-50%, -50%) scale(var(--zoom, 1)); background: #fff; border: 2px solid #47606a; border-radius: 6px; padding: 4px 10px; cursor: pointer; transition: transform 0.2s; }
.spot.on { background: #17323a; color: #ffd479; }
.floor ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; align-content: start; }
.floor .button[aria-pressed='true'] { background: #17323a; color: #ffd479; border-color: #17323a; }
.page > p { margin: 0; color: #47606a; }
~~~

**ليه ٣ effects:**

| الـ effect | بيتعاد لما |
|---|---|
| اعمل الخريطة، واقفلها | [[places]] تتغير: دور تاني |
| ركّب [[onPick]] | الدالة أو الخريطة تتغير |
| علّم المختار | الاختيار أو الخريطة يتغير |

لو كانوا واحد، كل دوسة كانت هتهد الخريطة وتبنيها، والزوم يرجع لأوله. و [[places]] مكتوبة في التلاتة لأن خريطة جديدة محتاجة تركيب وتعليم من جديد، والـ effects بتشتغل بترتيبها في الملف.

- **[[<div ref={boxRef} />]] فاضي:** المكتبة هي اللي بتملاه، و React مبتلمسش اللي جواه.
- **[[destroy()]] مهمة:** الخريطة بتسمع الكيبورد على [[window]]. من غيرها كل تبديل بيسيب خريطة قديمة بتسمع، وغرفها لسه مرسومة فوق الجديدة. وبتشيل كمان [[--zoom]] من العنصر: العنصر بتاع React وباقي، فاللي المكتبة كتبته عليه لازم ترجّعه. من غيرها الدور الجديد بيترسم بزوم القديم.
- **[[places]] ثابتة برّه الـ component.** لو كتبتها array جوه [[App]]، كل رسمة تهد الخريطة (درس «dependency array»، قسم ٣).

**الغلطات اللي هتقابلك:** تحط بيانات الخريطة في state وترسم الأزرار بـ JSX جوه نفس العنصر: اتنين بيكتبوا في مكان واحد، وأول تبديل بيقع. وتعمل [[new FloorMap]] وقت الرسم: الـ ref لسه [[null]].

**اتجرّب** في Chrome مع StrictMode: التعليم رايح جاي في الاتجاهين، ودوستين على زرار الدور رجّعوه مكانه، و [[+]] مرتين وصّلت الزوم 1.5، والدور الجديد بدأ من 1، والـ listeners على [[window]] بعد كل ده واحد.` }
      ],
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
            how: R`[[useRef(x)]] بيرجّع object عادي فيه خانة واحدة اسمها [[current]]، ومع كل رسمة بيرجّع نفس الـ object، والقيمة اللي بين القوسين بتاخدها أول مرة بس. React مش بتراقبه، فلما تكتب فيه محدش بيعرف ومفيش رسمة. ولما تحطه على عنصر بـ [[ref={…}]]، React هي اللي بتكتب العنصر في [[current]] بعد ما تعمله، وبترجّعه [[null]] لما تشيله.`,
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

سطر [[{calledRef.current}]] اللي فوق كان غلط عن قصد. الشاشة بقت معتمدة على قيمة React مش عارفة إنها اتغيرت، فطلعت قديمة. القاعدة: اقرا واكتب [[current]] في دوال الأحداث وفي الـ effects بس. ولو حطيت في [[current]] object جاي من الـ state، متعدّلش جواه: هو نفسه اللي الشاشة بتترسم منه. الـ lint بيمسك القراية:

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

الأرقام دي من غير StrictMode. في مشروعك كل رسمة بتتنادى مرتين: «أ» ٨ مرات، و«ب» لسه مرة.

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

سطر [[وقت الرسم]] غلط عن قصد، عشان تشوف إنه [[null]]. امسحه من شغلك.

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

الوثائق بتقول إن StrictMode بيعمل كل ref مرتين ويرمي واحد. في React 19.3.1 الندائين خدوا نفس الـ object. وفي الحالتين كودك مش هيحس: إنت مبتكتبش في [[current]] وقت الرسم.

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
            R`تايمر استراحة، ومعاه خانة ملاحظة.`,
            R`أعشار الثانية: معروضة، فهي state.`,
            R`رقم الـ timer: محدش بيشوفه.`,
            R`صندوق تاني، لعنصر الخانة على الصفحة.`,
            R`دالة حدث: بتشتغل مع كل دوسة على «ابدأ».`,
            R`لو فيه timer قديم، وقّفه الأول.`,
            R`[[setInterval]] بيرجّع رقم، بنحفظه في الصندوق.`,
            R`قفلة [[handleStart]].`,
            R`دالة حدث تانية، لزرار «وقّف».`,
            R`الرقم لسه موجود مهما الشاشة اترسمت.`,
            R`المؤشر ينزل في الخانة.`,
            R`قفلة [[handleStop]].`,
            R`اللي هيتعرض، وبيتحسب من جديد كل عُشر ثانية.`,
            R`عنصر واحد حوالين الكل.`,
            R`عُشر واحد بعد العلامة.`,
            R`كل زرار متوصل بدالته من غير أقواس.`,
            R`هنا React بتحط العنصر في [[noteRef.current]].`,
            R`هنا بينتهي العنصر اللي حوالين الكل.`,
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
7  وقت آخر نداء، عشان نمنع دوستين
8  وقت آخر نداء، والمريض بيقراه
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
                  { say: R`نسختين على الصفحة: كل زرار بيرجّع المؤشر لخانته هو`, run: R`const b = await render('Search'), f = () => b.querySelector('input'); await type(f(), 'هبة'); await click(b.querySelector('button')); if (document.activeElement !== f() || f().value !== '') return false; await click($('main button')); return document.activeElement === $('main input')` }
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
                  { say: R`والرسمة اللي مفيهاش نداء مبتعملش جرس ولا بترن`, run: R`const { Bell } = exports('bell'), b = await render('Desk'); await b.set({}); await click('main button'); await click(b.querySelector('button')); const n = Bell.all.length, rings = Bell.all.map(x => x.rings).join(); for (let i = 0; i < 3; i++) await b.set({}); return n === 2 && Bell.all.length === 2 && Bell.all.map(x => x.rings).join() === rings` }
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
                  { why: "الشرط على الرقم مش على الـ ref: أي رسمة قبل أول نداء بتعمل جرس تاني", code: R`import { useRef, useState } from 'react'
import { Bell } from './bell'

export default function Desk() {
  const [number, setNumber] = useState(23)
  const bellRef = useRef(null)
  if (number === 23) {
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
              done: R`كتبت «ضغط عالي» بسرعة: حفظة واحدة بالجملة كاملة. وكتبت حرف ودوست «احفظ دلوقتي»: حفظة واحدة بس. وفتحت الصفحة ومكتبتش: ولا حفظة.`,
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
                  { say: R`فتحت الصفحة ومكتبتش: مفيش حفظ`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { saved } = exports('notes'); await pass(3000); return !!$('main input') && saved.length === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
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
                  { why: "effect بيراقب text: بيحفظ ملاحظة فاضية أول ما الصفحة تفتح", code: R`import { useEffect, useRef, useState } from 'react'
import { save, QUIET_MS } from './notes'

export default function Note() {
  const [text, setText] = useState('')
  const lastRef = useRef(null)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (lastRef.current === text) return
      lastRef.current = text
      save(text)
    }, QUIET_MS)
    return () => clearTimeout(timer)
  }, [text])

  function handleChange(e) {
    const next = e.target.value
    setText(next)
  }

  function handleSaveNow() {
    lastRef.current = text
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
- **ليه مش effect بيراقب [[text]]؟** الـ effect بيشتغل مع فتح الصفحة كمان، فبيحفظ ملاحظة فاضية محدش كتبها. السبب هنا حرف اتكتب، فمكانه دالة الحدث.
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
            how: R`React بتكتب في الـ ref في الـ commit، بالترتيب ده: بتفضّي الـ refs اللي هتتغير، وتعدّل الصفحة، وتحط العناصر الجديدة. فطول ما الـ commit محصلش إنت ماسك الصورة القديمة. و [[flushSync]] بتخلّي الـ commit ده يحصل قبل السطر اللي بعدها. ولو الـ [[ref]] دالة، React بتناديها بالعنصر وهو داخل، وبتنادي الـ cleanup بتاعها وهو خارج.`,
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

في TypeScript، نوع الـ [[ref]] اللي component بياخده prop هو [[Ref]]، وبيقبل الـ object والدالة:

~~~tsx
import type { Ref } from 'react'
function Field({ label, ref }: { label: string; ref: Ref<HTMLInputElement> }) {
~~~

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
            R`كشف نداءات بيتابع آخر سطر لوحده.`,
            R`الأرقام اللي اتنادت، والأحدث في الآخر.`,
            R`صندوق للقايمة نفسها، مش لكل سطر.`,
            R`بيشتغل مع كل نداء.`,
            R`اللي جوه القوس يترسم حالًا.`,
            R`آخر رقم زائد واحد، في array جديدة.`,
            R`هنا الصفحة بقت متحدّثة.`,
            R`آخر ابن للقايمة هو السطر الجديد. [[nearest]]: حرّك أقل حاجة تخليه يبان.`,
            R`قفلة [[handleCall]].`,
            R`اللي بيترسم بعد كل نداء.`,
            R`عنصر واحد حوالين الزرار والكشف.`,
            R`الدوسة دي هي اللي بتبدأ كل حاجة.`,
            R`ارتفاع ثابت و scroll جواه، والـ ref عليه.`,
            R`سطر لكل رقم، والـ [[key]] هو الرقم نفسه.`,
            R`هنا بتنتهي القايمة اللي عليها الـ ref.`,
            R`وهنا العنصر اللي حوالين الكل.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**آمن ولا خطر؟** [[boxRef.current]] عنصر React رسمته، ومحدّش مشيله. لكل سطر: آمن، ولا مكانه state؟ ٧ و ٨ تحتهم الـ JSX بتاعهم. (من قسم ٥)

~~~text ٨ سطور
1  boxRef.current.scrollIntoView()
2  boxRef.current.textContent = 'اتلغى'
3  boxRef.current.getBoundingClientRect().height
4  boxRef.current.style.display = 'none'
5  videoRef.current.pause()
6  boxRef.current.remove()
7  mapRef.current.append(canvas)
   <div ref={mapRef} />
8  boxRef.current.append(canvas)
   <div ref={boxRef}>{name}</div>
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
                  { say: R`٣ أرقام جداد: بعد كل واحد، آخر سطر هو الجديد وباين`, run: R`const end = u => u.scrollTop + u.clientHeight >= u.scrollHeight - 2, last = u => u.lastElementChild.textContent; const u = $('main ul'); for (const n of [26, 27, 28]) { await click('main button'); if (!last(u).includes(n) || !await until(() => end(u), 900)) return false } return $$('main li').length === 8` },
                  { say: R`«نادي تاني على 21»: اتنقل للآخر من غير تكرار، وباين`, run: R`const end = u => u.scrollTop + u.clientHeight >= u.scrollHeight - 2, last = u => u.lastElementChild.textContent; const u = $('main ul'); await click($$('main button')[1]); return last(u).includes('21') && $$('main li').length === 5 && await until(() => end(u), 900)` },
                  { say: R`كشفين على الصفحة: كل زرار بينزّل كشفه بس`, run: R`const end = u => u.scrollTop + u.clientHeight >= u.scrollHeight - 2, last = u => u.lastElementChild.textContent; const b = await render('App'), v = b.querySelector('ul'), u = $('main ul'); await click(b.querySelector('button')); if (!await until(() => end(v), 900) || u.scrollTop !== 0) return false; await click('main button'); return await until(() => end(u), 900) && last(u).includes('26')` },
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
    listRef.current.lastElementChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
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
                  { say: R`«اقفل الإعلان» مرتين ورا بعض: لسه مقفول، ومفيش وقوع`, run: R`const B = $$('main button'), said = () => { const p = $('main [role=status]'); return p && getComputedStyle(p).display !== 'none' ? p.textContent : '' }; await click(B[0]); await click(B[0]); if (said()) return false; await click(B[1]); return said().includes('المعمل') && errors().length === 0` }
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
                  { why: "!hidden بدل true: الدوسة التانية على «اقفل» بتفتحه", code: R`import { useState } from 'react'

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
      <button onClick={() => setHidden(!hidden)}>اقفل الإعلان</button>{' '}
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
- ولو نسيت [[setHidden(false)]] في «إعلان جديد»، رجعت لنص المشكلة: متقفل مرة، متقفل على طول. ولو كتبت [[setHidden(!hidden)]] على زرار اسمه «اقفل»، الدوسة التانية بترجّعه.` }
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
            how: R`React بتخلّص الـ commit، وتنفّذ الـ effect. لو الـ dependencies اتغيرت في رسمة جاية: بتنفّذ الـ cleanup القديم الأول، بقيم رسمته هو، وبعده الـ effect الجديد. ولو الـ component خرج من الصفحة: الـ cleanup بس. قبل الـ paint ولا بعده؟ الاتنين بيحصلوا (قسم ٤).`,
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

والعكس: كود لازم يستنى الـ paint، زي [[alert()]] بيوقّف الصفحة قبل ما الجديد يظهر؟ حطه جوه الـ effect في [[setTimeout(…, 0)]]. قسناها بعد ٢٠ ضغطة: الـ paint سبق في العشرين.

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
| [[setInterval]] | [[clearInterval]] بالرقم اللي رجع منها |
| [[dialog.showModal()]] | [[dialog.close()]] على نفس العنصر |
| يبدأ حركة: [[opacity = 1]] | يرجّعها: [[opacity = 0]] |
| أمر بيتكرر من غير ضرر | مش محتاج |
| يجيب بيانات | يتجاهل الرد القديم: درس «race condition» |
| يسجّل زيارة | سيبها: التكرار في التطوير بس |
| يحجز أو يدفع | مش effect أصلًا. مكانه الضغطة |

الـ [[<dialog>]] بيبعت حدث [[close]] **متأخر**: في StrictMode بيوصل بعد ما النافذة اتفتحت تاني، فـ [[onClose={onClose}]] بتقفلها عليك. اسأل العنصر الأول: [[if (!e.currentTarget.open) onClose()]].

تايمر الاستراحة اللي سبناه في درس «useRef» بيتقفل بنفس الطريقة: [[useEffect(() => () => clearInterval(timerRef.current), [])]].

الوثائق بتحذّر من cleanup من غير فتح قصاده، لأنه غالبًا بيقفل حاجة effect تاني فتحها. هنا الفتح موجود، بس في دوسة «ابدأ». ولو الفتح ينفع يبقى من state، شكل [[running]] اللي في حل التمرين ٣ أنضف.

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
- عايزه بشرط؟ حط الشرط جوه الدالة، أو طلّعه هو والـ state بتاعته في component لوحده يظهر ويختفي.
- hook: في أول الـ component، مش جوه [[if]].
- من غير array خالص: بتشتغل بعد كل رسمة. و [[[]]]: مرة لكل ظهور.
- مبتشتغلش على السيرفر. في موقع بيترسم هناك الأول، الـ effect مستني المتصفح.
- [[showModal]] مرتين: الوثائق بتقول بترمي خطأ. في Chrome 159 التانية مبتعملش حاجة طول ما هو مفتوح بيها. الـ [[close]] في الـ cleanup لازم في الحالتين.

### مجرد بتقرا قيمة متخزنة برّه؟

حالة الشبكة أو store مش React: فيه hook بيشترك وبيقرا مع بعض، اسمه [[useSyncExternalStore]]، وله درس باسمه.`,
          lines: [
            R`هات الـ hooks الاتنين من React.`,
            R`ساعة الصالة: component لوحده عشان يظهر ويختفي.`,
            R`الوقت معروض، فهو state. [[() =>]]: يتعمل مرة.`,
            R`اللي جوه يشتغل بعد ما الساعة تظهر.`,
            R`افتح timer وافتكر رقمه.`,
            R`سطر بيتطبع عشان تعدّ الـ timers الشغالة.`,
            R`وقت جديد، رسمة جديدة.`,
            R`المدة: ألف ملّي ثانية، يعني ثانية.`,
            R`الـ cleanup: اقفل نفس الـ timer.`,
            R`مرة لكل ظهور: مفيش prop ولا state بتتقري جوه.`,
            R`الوقت بأرقام عربي وصباحًا أو مساءً.`,
            R`قفلة [[Clock]].`,
            R`الأب، وهو اللي بيقرر الساعة تظهر ولا لأ.`,
            R`الساعة ظاهرة دلوقتي ولا لأ.`,
            R`اللي هيتعرض من الأب.`,
            R`عنصر واحد حوالين الزرار والساعة.`,
            R`بيقلب، واسمه بيتغير معاه.`,
            R`لما تختفي، الـ cleanup بيشتغل.`,
            R`هنا بينتهي العنصر اللي حوالين الكل.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**في أنهي مكان؟** لكل سطر: وقت الرسم، ولا دالة حدث، ولا effect؟ (من قسم ١)

~~~text ٨ سطور في «دورك»
1  عدد المستنيين من القايمة
2  يبعت الحجز للسيرفر
3  عنوان التاب فيه دايمًا آخر رقم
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

- effect مبيفتحش حاجة، بيقفل بس: الفتح سببه دوسة «ابدأ»، والقفل سببه إن الشاشة خرجت. الوثائق بتحذّر من cleanup من غير فتح، وده الاستثناء: الفتح موجود في الدوسة (قسم ٦).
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
                  { say: R`Esc بيقفل والمؤشر برّه الزرار، ولو نسختين مفتوحين بيقفل الاتنين`, run: R`const on = () => !!$('main section'), send = key => { for (const t of ['keydown', 'keyup']) document.body.dispatchEvent(new KeyboardEvent(t, { key, code: key, bubbles: true, cancelable: true })) }; await click('main button'); send('a'); await wait(30); if (!on()) return false; send('Escape'); if (!await until(() => !on(), 500)) return false; const b = await render('App'); await click('main button'); await click(b.querySelector('button')); if (!on() || !b.querySelector('section')) return false; send('Escape'); return await until(() => !on() && !b.querySelector('section'), 500)` },
                  { say: R`زرار تاني مبيقفلش، و Esc بعده لسه شغال`, run: R`const on = () => !!$('main section'); await click('main button'); await press('main button', 'a'); await press('main button', 'ArrowDown'); if (!on()) return false; await press('main button', 'Escape'); return !on()` },
                  { say: R`٥ مرات فتح وقفل: listener واحد بالكتير على الصفحة`, run: R`const live = new Set(), W = window, D = document, P = EventTarget.prototype, was = [W.addEventListener, D.addEventListener, P.removeEventListener], note = (t, f, o) => { if (/^key/.test(t)) { live.add(f); if (o && o.signal) o.signal.addEventListener('abort', () => live.delete(f)) } }; W.addEventListener = function (t, f, o) { note(t, f, o); return was[0].call(W, t, f, o) }; D.addEventListener = function (t, f, o) { note(t, f, o); return was[1].call(D, t, f, o) }; P.removeEventListener = function (t, f, o) { if (/^key/.test(t)) live.delete(f); return was[2].call(this, t, f, o) }; try { for (let i = 0; i < 5; i++) { await click('main button'); if (live.size > 1) return false; await press('main button', 'Escape'); if ($('main section')) return false } return live.size <= 1 } finally { W.addEventListener = was[0]; D.addEventListener = was[1]; P.removeEventListener = was[2] }` },
                  { say: R`نسخة خرجت من الصفحة: مسابتش listener وراها`, run: R`const live = new Set(), W = window, D = document, P = EventTarget.prototype, was = [W.addEventListener, D.addEventListener, P.removeEventListener], note = (t, f, o) => { if (/^key/.test(t)) { live.add(f); if (o && o.signal) o.signal.addEventListener('abort', () => live.delete(f)) } }; W.addEventListener = function (t, f, o) { note(t, f, o); return was[0].call(W, t, f, o) }; D.addEventListener = function (t, f, o) { note(t, f, o); return was[1].call(D, t, f, o) }; P.removeEventListener = function (t, f, o) { if (/^key/.test(t)) live.delete(f); return was[2].call(this, t, f, o) }; try { await click('main button'); await press('main button', 'Escape'); await click('main button'); const mine = [...live]; await remount(); return !$('main section') && mine.every(f => !live.has(f)) && live.size <= 1 } finally { W.addEventListener = was[0]; D.addEventListener = was[1]; P.removeEventListener = was[2] }` }
                ],
                bad: [
                  { why: "onKeyDown على main: دوسة على حتة فاضية، و Esc مبيوصلش", code: R`import { useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
      <button onClick={() => setOpen(true)}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}` },
                  { why: "onKeyDown على الزرار: بيشتغل بس والمؤشر عليه", code: R`import { useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <button onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }} onClick={() => setOpen(true)}>تفاصيل الحجز</button>
      {open && <section role="region" aria-label="التفاصيل">رقم 21، سلمى، الساعة 5</section>}
    </main>
  )
}` },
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
                  { why: "window.onkeydown: مكان واحد للصفحة كلها، فآخر نسخة بتمسح اللي قبلها", code: R`import { useEffect, useState } from 'react'

export default function App() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function handleKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.onkeydown = handleKey
    return () => { window.onkeydown = null }
  }, [open])

  return (
    <main>
      <button onClick={() => setOpen(true)}>تفاصيل الحجز</button>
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

- الـ listener على [[window]] مش [[onKeyDown]] على [[<main>]]: زرار الكيبورد بيروح للعنصر اللي عليه المؤشر. دوسة على حتة فاضية، و [[<main>]] مش بيسمع حاجة.
- [[handleKey]] جوه الـ effect، عشان [[add]] و [[remove]] ياخدوا **نفس الدالة**. [[removeEventListener]] بدالة جديدة مبيشيلش حاجة، ومبيقولش.
- [[if (!open) return]]: وهي مقفولة، مفيش حاجة تتسمع.
- **الغلطة الشائعة:** من غير cleanup كل حاجة شكلها شغالة. الـ listener القديم كمان بيعمل [[setOpen(false)]]، ومحدش بيلاحظ. الفرق بيبان في العدّ: ٥ فتحات، ٥ listeners.
- ممكن تقفل بـ [[signal]] من [[AbortController]] بدل [[remove]]. الدرس الأخير في الوحدة بيستخدمه مع [[fetch]].` },
            { lvl: "تطبيق", t: R`**نافذة بتسيب اللي وراها شغال:** [[<dialog open>]] بيظهر، بس الصفحة وراه لسه بتتداس. النافذة الحقيقية بتتفتح بـ [[showModal()]]، وده أمر مش prop. وصّل [[open]] بيه. (من قسم ٥ و ٦)`,
              done: R`بتتفتح فوق الصفحة، و«رجوع» و Esc بيقفلوها، وتفتح تاني بعد أي واحد فيهم. ولو [[Confirm]] ظهرت أول مرة و [[open]] بـ [[true]]، بتفضل مفتوحة.`,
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
                  { say: R`Confirm ظهرت و open بـ true: بتفضل مفتوحة، ومحدش قالها اقفلي`, run: R`let told = 0; const b = await render(el('StrictMode', null, el('Confirm', { open: true, onClose: () => { told++ } }, 'تجربة'))), d = b.querySelector('dialog'); await wait(80); if (!d.open || !d.matches(':modal') || told) return false; d.close(); return await until(() => told === 1, 500)` },
                  { say: R`وأول ما الصفحة تفتح هي مقفولة، ومن غير أخطاء`, run: R`return !$('main dialog').open && errors().length === 0` }
                ],
                bad: [
                  { why: "showModal وقت الرسم: الـ ref لسه null", code: R`import { useEffect, useRef, useState } from 'react'

function Confirm({ open, onClose, children }) {
  const dialogRef = useRef(null)

  if (open) dialogRef.current.showModal()

  return (
    <dialog ref={dialogRef} onClose={e => { if (!e.currentTarget.open) onClose() }}>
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
    <dialog ref={dialogRef} onClose={e => { if (!e.currentTarget.open) onClose() }}>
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
    <dialog ref={dialogRef} open={open} onClose={e => { if (!e.currentTarget.open) onClose() }}>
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
                  { why: "onClose بتتنادى من غير سؤال: لو ظهرت مفتوحة، StrictMode بيقفلها", code: R`import { useEffect, useRef, useState } from 'react'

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
    <dialog ref={dialogRef} onClose={e => { if (!e.currentTarget.open) onClose() }}>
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
    <dialog ref={dialogRef} onClose={e => { if (!e.currentTarget.open) onClose() }}>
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
    <dialog ref={dialogRef} onClose={e => { if (!e.currentTarget.open) onClose() }}>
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
    <dialog ref={dialogRef} onClose={e => { if (!e.currentTarget.open) onClose() }}>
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
- [[if (!e.currentTarget.open)]]: حدث [[close]] بيوصل متأخر. لو النافذة ظهرت مفتوحة من الأول، StrictMode بيفتح ويقفل ويفتح، والحدث القديم بيوصل وهي مفتوحة. من غير السؤال ده كانت هتتقفل لوحدها.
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
          sol: R`٣ في الثانية من غير StrictMode: الأصلية، واتنين من المرتين. و٦ في مشروعك معاه: كل ظهور بيفتح اتنين ومفيش حد بيقفل. كل إخفاء ساب timer شغال، وكل عرض فتح واحد جديد. الساعة شكلها سليم لأن [[setNow]] على component خرج مبتعملش حاجة، والظاهرة بتتحدّث عادي. عشان كده بنعدّ، مش بنبص.`,
          ref: [{ t: "React: Synchronizing with Effects", url: "https://react.dev/learn/synchronizing-with-effects" }, { t: "React: useEffect", url: "https://react.dev/reference/react/useEffect" }, { t: "React: StrictMode", url: "https://react.dev/reference/react/StrictMode" }]
        },
        {
          cmd: "dependency array",
          title: "إمتى الـ effect يشتغل تاني، وليه بيلف في loop",
          learn: R`تعرف من الكود الـ effect هيتقفل ويتفتح إمتى، وليه الـ array مش اختيارك، وتصلّح ٣ أعطال: خط على فرع قديم، و effect بيشتغل مع كل حرف، ولفّة بتبعت مئات الطلبات.`,
          out: R`شاشة صالة بتقفل وتفتح لما الفرع يتغير بس، والـ lint ساكت من غير ما تسكّته.`,
          pre: [{ to: "react/useEffect", why: R`الدالة، والـ cleanup، وعدّ المفتوح` }, { to: "react/إمتى بيعيد الرسم", why: R`كل set بيعيد الدالة من الأول` }, { to: "js/== و ===", why: R`[[{} === {}]] بـ false` }],
          desc: R`الـ array في آخر [[useEffect]] مش «شغّله إمتى»، دي قايمة بالقيم اللي الدالة بتقراها. React بتقارنها بعد كل رسمة، ولو واحدة اتغيرت بتقفل وتفتح. قيمة ناقصة: effect واقف على القديم. وقيمة جديدة كل رسمة: effect مبيقفش.`,
          example: R`import { useEffect, useState } from 'react'

export default function Turns() {
  const [number, setNumber] = useState(23)
  const [note, setNote] = useState('')

  useEffect(() => {
    document.title = 'الدور على ' + number
    console.log('العنوان', number)
  }, [number])

  useEffect(() => {
    const timer = setInterval(() => setNumber(n => n + 1), 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
    </main>
  )
}`,
          try: R`شيل الـ array من الـ effect الأول: خلّيه يقفل بـ [[})]] بدل [[}, [number])]]، واكتب ٤ حروف في الملاحظة. إيه اللي اتطبع؟ وليه الشاشة شكلها زي ما هي؟`,
          flag: "script",
          deep: {
            why: R`الـ effect شايف قيم الرسمة اللي اتعمل فيها. لو قيمة منهم اتغيرت ومحدش قاله، هيفضل شغال بالقديم. الـ array هي اللي بتقوله.`,
            how: R`بعد كل رسمة، React بتقارن كل خانة بنفس الخانة في المرة اللي فاتت بـ [[Object.is]]. الأرقام والنصوص بتتقارن بالقيمة، والـ objects والدوال: هي نفسها ولا نسخة تانية؟ كله زي ما هو: الـ effect مبيتلمسش. وخانة واحدة مختلفة تكفي: cleanup بالقيم القديمة، وبعده تشغيل بالجديدة.`,
            when: R`الـ array بتكتبها دايمًا، وبتطلع من الكود نفسه. عايز تغيّرها؟ غيّر الكود اللي جوه الـ effect.`,
            mistakes: R`[[[]]] عشان «عايزه مرة» والـ effect بيقرا prop (قسم ٢). و object معمول وقت الرسم في الـ array (قسم ٣). و [[set]] بقيمة هي نفسها في الـ array (قسم ٤).`
          },
          teach: R`## المشكلة: الفرع اتغير، و effect واحد ماعرفش

٣ شاشات بتقرا نفس الفرع، والفرق في الـ array بس. دوس «ارسم» ٥ مرات، وبعدها «الزقازيق»، وبعدها «العدد»:

~~~react 200 App.jsx
import { useEffect, useState } from 'react'

const log = { 'من غير array': [], '[ ]': [], '[branch]': [] }

function Hall({ branch }) {
  useEffect(() => { log['من غير array'].push(branch) })
  useEffect(() => { log['[ ]'].push(branch) }, [])
  useEffect(() => { log['[branch]'].push(branch) }, [branch])
  return <h3>صالة {branch}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [draws, setDraws] = useState(0)

  function handleCount() {
    for (const name in log) console.log(name, '| اشتغل', log[name].length, '| آخر فرع', log[name].at(-1))
  }

  return (
    <main>
      <button onClick={() => setDraws(draws + 1)}>ارسم {draws}</button>{' '}
      <button onClick={() => setBranch('الزقازيق')}>الزقازيق</button>{' '}
      <button onClick={handleCount}>العدد</button>
      <Hall branch={branch} />
    </main>
  )
}
~~~

~~~text الـ Console
من غير array | اشتغل 7 | آخر فرع الزقازيق
[ ] | اشتغل 1 | آخر فرع طنطا
[branch] | اشتغل 2 | آخر فرع الزقازيق
~~~

الأول شغال زيادة، والتاني واقف على فرع محدش بيبصله. التالت هو المطلوب.

الأرقام دي من غير StrictMode. في مشروعك هتلاقي كل واحد زايد 1: التشغيلة التجريبية في الأول.

---

## ١. التلات أشكال

| الشكل | بيشتغل إمتى |
|---|---|
| من غير array | بعد كل رسمة |
| [[[]]] | مع كل ظهور، مرة |
| [[[branch, sound]]] | مع الظهور، ولما أي واحدة فيهم تتغير |

ومع كل «تاني»، الـ cleanup القديم بيشتغل الأول.

اكتبها في مكانها بين القوسين، وبعدد **ثابت**. array معمولة في متغير، الـ lint مبيعرفش يراجعها. وعدد بيتغير من رسمة لرسمة، React بتقول [[changed size between renders]]: المقارنة واحد قصاد واحد.

---

## ٢. إنت مبتختارش اللي جواها

القاعدة: أي قيمة **ممكن تتغير مع رسمة** والـ effect بيقراها لازم تتكتب. القيم دي اسمها reactive: الـ props، والـ state، وأي متغير أو دالة معمولين جوه الـ component. الـ lint بيراجعك:

~~~text ESLint، قاعدة react-hooks/exhaustive-deps
React Hook useEffect has a missing dependency: 'branch'. Either include it or remove the dependency array.
~~~

اللي مبيتكتبش:

- ثابت برّه الـ component: [[const PORT = 8080]].
- حاجة معمولة جوه الـ effect نفسه.
- دالة الـ [[set]]، والـ ref اللي من [[useRef]] في نفس الـ component: React ضامنة إنهم هم هم في كل رسمة. لو الـ ref جاي prop، الـ lint هيطلبه: ممكن الأب يبدّله.

فـ [[[]]] صح لما الـ effect فعلًا مبيقراش أي قيمة من دول، مش لما «عايزه يشتغل مرة». السؤال «أشغّله إمتى؟» مش بتاعك. سؤالك: **إيه اللي بيقراه؟**

---

## ٣. اشتغل مع كل حرف

الـ array مظبوطة، والـ lint زعلان من سبب تاني. اكتب في الملاحظة:

~~~react 200 App.jsx
import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch }) {
  const [note, setNote] = useState('')
  const options = { branch, sound: true }

  useEffect(() => {
    const close = openLine(options)
    return () => close()
  }, [options])

  return <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
}

export default function App() {
  return <main><Hall branch="طنطا" /></main>
}
//// hall.js helper
let next = 1

export function openLine({ branch }) {
  const id = next++
  console.log('فتح', id, branch)
  return () => console.log('قفل', id)
}
~~~

كل حرف: قفل وفتح، والفرع هو هو. [[options]] object **جديد** مع كل رسمة، والمقارنة بـ [[Object.is]] شايفاه حاجة تانية.

لو مش عارف مين السبب، اطبع الـ array قبل الـ effect: [[console.log([options])]]. رسمتين في الـ Console، كليك يمين على كل واحدة و «Store as global variable»، وبعدها [[Object.is(temp1[0], temp2[0])]]. اللي يطلع [[false]] هو.

العلاج بالترتيب ده:

| الحالة | الحل |
|---|---|
| الـ object للـ effect بس | اعمله جوه الـ effect، والـ array تبقى [[[branch]]] |
| مفيهوش props ولا state | طلّعه برّه الـ component |
| جاي prop | فكّه: [[const { branch } = options]]، واكتب [[branch]] |
| لازم يفضل نفس الـ object | [[useMemo]]، وللدوال [[useCallback]] «بتحفظ نفس الدالة بين الـ renders». درس «useMemo و useCallback» |

---

## ٤. الدايرة

effect بيعمل [[set]]، والـ [[set]] بترسم، والرسمة بتغيّر حاجة في الـ array، فالـ effect بيشتغل. افتح القايمة، واستنى ثانية، واقفلها:

~~~react 170 App.jsx
import { useEffect, useState } from 'react'
import { getWaiting } from './api'

function Waiting() {
  const [names, setNames] = useState([])
  const filter = { today: true }

  useEffect(() => {
    getWaiting(filter).then(setNames)
  }, [filter])

  return <p>{names.join('، ') || 'بيحمّل…'}</p>
}

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <main>
      <button onClick={() => setOpen(!open)}>{open ? 'اقفل' : 'افتح'} القايمة</button>
      {open && <Waiting />}
    </main>
  )
}
//// api.js helper
let asked = 0

export function getWaiting() {
  console.log('طلب', ++asked)
  return new Promise(done => setTimeout(() => done(['سلمى', 'كريم']), 200))
}
~~~

الشاشة سليمة، والطلبات مبتقفش. نفس الكود على سيرفر محلي بعت **٥٩٣ طلب في ٣ ثواني**، ومن غير ولا سطر في الـ Console. وبعد ما [[filter]] اتنقل جوه: طلب واحد.

لو مفيش انتظار في النص، React بتقول:

~~~text
Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.
~~~

بتقول بس، مبتوقفش. واسأل قبل ما تصلّح: القيمة دي محتاجة effect أصلًا، ولا بتتحسب وقت الرسم؟

---

## ٥. الـ timer اللي واقف على ١

~~~react 130 App.jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [stuck, setStuck] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setStuck(stuck + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => setCount(c => c + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  return <h3>stuck + 1: {stuck}، و c + 1: {count}</h3>
}
~~~

الأول شايف [[stuck]] بتاع أول رسمة: صفر، فكل ثانية بيقول «خليها 1». لو كتبت [[stuck]] في الـ array هيمشي، بس هيقفل ويفتح timer كل ثانية. الأحسن الـ updater: الـ effect مبقاش بيقرا القيمة، فمفيش حاجة تتكتب.

---

## ٦. لكل شغلانة effect

الـ component له ٣ لحظات، وهتقابل أساميهم في كل حتة: **mount** ظهر، و **update** اترسم تاني بقيمة جديدة، و **unmount** خرج. الـ effect دورته تانية: **يبدأ ويقف**. الـ update هو اللي ممكن يقف فيه ويبدأ من جديد، عشر مرات والـ component مكانه. فكّر في كل effect لوحده، كأنه مش جوه component.

~~~jsx
// شغلانتين في effect واحد: كل رقم جديد بيقفل الخط ويفتحه
useEffect(() => {
  document.title = 'الدور على ' + number
  const close = openLine({ branch })
  return () => close()
}, [branch, number])
~~~

اقسمهم: واحد للعنوان بـ [[[number]]]، وواحد للخط بـ [[[branch]]]. السؤال اللي بيكشفها: لو مسحت شغلانة، التانية لسه ليها معنى؟

---

## الخلاصة

- الـ array قايمة باللي بيتقري، مش مواعيد تشغيل.
- مش عاجباك؟ غيّر الكود: انقل جوه، طلّع برّه، updater، اقسم.
- مع كل [[set]] جوه effect اسأل: هترجّعه لأوله؟

---

## للرجوع: قيم ملهاش مكان في الـ array

### قيمة بتتغير من غير رسمة

[[location.pathname]]، ومتغير برّه الـ component، و [[boxRef.current]]: محدش بيرسم لما يتغيروا، فمحدش بيقارن. الـ lint بيرفضهم:

~~~text
Outer scope values like 'location.pathname' aren't valid dependencies because mutating them doesn't re-render the component.
~~~

اقراهم **جوه** الـ effect. ولو الشاشة لازم تتابعهم، اشترك في التغيير نفسه.

### عايز تقرا قيمة من غير ما تعيد الـ effect

زي «شغّل الصوت لو مش مكتوم» من غير ما الخط يتقفل مع الكتم. ده [[useEffectEvent]]: دالة بتشوف آخر قيمة والـ effect مبيراقبهاش. له درس في الوحدة الجاية.

### نفس الـ effect في كذا component

طلّعه في دالة اسمها بيبدأ بـ [[use]]، زي [[useHall(branch)]]: دالة عادية جواها hooks. ده custom hook، وله درس باسمه.`,
          lines: [
            R`هات الـ hooks الاتنين من React.`,
            R`شاشة الدور: رقم وملاحظة و٢ effects.`,
            R`الرقم: الـ effect الأول بيقراه.`,
            R`الملاحظة: ولا effect بيقراها.`,
            R`شغلانة أولى: عنوان التاب.`,
            R`بيقرا [[number]]، وبيكتبه في عنوان التاب.`,
            R`سطر بيتطبع عشان تعدّ مرات التشغيل.`,
            R`فـ [[number]] في الـ array.`,
            R`شغلانة تانية: الرقم يزيد لوحده.`,
            R`updater: بياخد الرقم من React، فمبيقراش [[number]].`,
            R`والـ cleanup يقفل الـ timer.`,
            R`مفيش قيمة بتتقري، فـ [[[]]] صح.`,
            R`اللي بيترسم مع كل رقم وكل حرف.`,
            R`عنصر واحد حوالين الرقم والخانة.`,
            R`نفس الرقم اللي في عنوان التاب.`,
            R`الكتابة هنا بترسم، والاتنين فوق مبيتحركوش.`,
            R`هنا بينتهي العنصر اللي حوالين الكل.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اكتب الـ array:** ٧ effects جوه [[Hall]]، والـ array ناقصة من كلهم. (من قسم ١ و ٢)

~~~js الـ component
const PORT = 8080

function Hall({ branch, onCall }) {
  const [number, setNumber] = useState(23)
  const boxRef = useRef(null)
  const title = branch + ' ' + number
  // الـ effects السبعة هنا
}
~~~

~~~js ٧ effects
1  useEffect(() => { document.title = title })
2  useEffect(() => { boxRef.current.focus() })
3  useEffect(() => openLine(branch, PORT))
4  useEffect(() => { const t = setInterval(() => setNumber(n => n + 1), 1000); return () => clearInterval(t) })
5  useEffect(() => { onCall(number) })
6  useEffect(() => { console.log(location.pathname) })
7  useEffect(() => { const text = 'فرع ' + branch; console.log(text) })
~~~`,
              done: R`٧ arrays، وواحد منهم بيقرا قيمة ملهاش مكان فيها: مين؟`,
              sol: R`| | الـ array | ليه |
|---|---|---|
| ١ | [[[title]]] | متغير معمول جوه الـ component، ومحسوب من prop و state |
| ٢ | [[[]]] | الـ ref ثابت |
| ٣ | [[[branch]]] | [[PORT]] برّه، مبيتغيرش |
| ٤ | [[[]]] | updater: مبيقراش [[number]]. و [[setNumber]] ثابتة |
| ٥ | [[[onCall, number]]] | الدالة prop زي أي prop |
| ٦ | [[[]]] | ده اللي بيقرا قيمة ملهاش مكان: العنوان بيتغير من غير رسمة |
| ٧ | [[[branch]]] | [[text]] معمولة جوه الـ effect |

**الغلطة الشائعة:** [[[number]]] بس في ٥. لو الأب بعت دالة بتحفظ لفرع تاني، الـ effect هينادي القديمة.` },
            { lvl: "سريع", t: R`**كام مرة؟** من غير StrictMode: الصفحة فتحت، ودوست «حد جه» ٦ مرات. اكتب كل السطور بالترتيب قبل ما تشغّل. (من قسم ١)

~~~jsx App.jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(0)
  const crowded = waiting > 3

  useEffect(() => {
    console.log('الصالة', crowded ? 'زحمة' : 'فاضية')
    return () => console.log('مسح')
  }, [crowded])

  return <button onClick={() => setWaiting(waiting + 1)}>حد جه: {waiting}</button>
}
~~~`,
              done: R`السطور، وفي أنهي ضغطة طلعوا.`,
              sol: R`~~~react 100 دوس ٦ مرات App.jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(0)
  const crowded = waiting > 3

  useEffect(() => {
    console.log('الصالة', crowded ? 'زحمة' : 'فاضية')
    return () => console.log('مسح')
  }, [crowded])

  return <button onClick={() => setWaiting(waiting + 1)}>حد جه: {waiting}</button>
}
~~~

~~~text الـ Console
الصالة فاضية
مسح
الصالة زحمة
~~~

- ده من غير StrictMode. في مشروعك هتلاقي سطرين زيادة في الأول: «مسح» و«الصالة فاضية».
- أول سطر مع فتح الصفحة، والاتنين التانيين مع الضغطة **الرابعة**.
- ٦ رسمات، والمقارنة كل مرة على [[crowded]]: [[false]] مع [[false]] زي بعض، فمفيش تشغيل.

**الغلطة الشائعة:** تكتب سطر مع كل ضغطة. الـ effect بيقرا [[crowded]] مش [[waiting]]، فاللي بيشغّله إنها **تتقلب**. ده سلاح مفيد: حط في الـ array أقل حاجة الـ effect محتاجها.` },
            { lvl: "تطبيق", t: R`**سطر بيسكّت الـ lint:** حد عايز الخط «يتفتح مرة»، فكتب [[[]]] وسكّت التحذير. غيّر الفرع أو اقفل الصوت: الشاشة اتغيرت، والخط لسه بالقديم. (من قسم ٢)`,
              done: R`الخط المفتوح دايمًا واحد، وبالفرع والصوت اللي على الشاشة، ومن غير ولا سطر [[eslint-disable]].`,
              work: { react: true, h: 190, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch, sound }) {
  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <h3>صالة {branch}، الصوت {sound ? 'شغال' : 'مقفول'}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>الفرع <select value={branch} onChange={e => setBranch(e.target.value)}><option>طنطا</option><option>الزقازيق</option></select></label>{' '}
      <label><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> صوت</label>
      <Hall branch={branch} sound={sound} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}`,
                checks: [
                  { say: R`أول ما تفتح: خط واحد، طنطا وبالصوت`, run: R`const only = (b, s) => { const { lines } = exports('hall'); return lines.length === 1 && lines[0].branch === b && lines[0].sound === s }; return only('طنطا', true)` },
                  { say: R`غيّرت الفرع: القديم اتقفل، والمفتوح للزقازيق`, run: R`const only = (b, s) => { const { lines } = exports('hall'); return lines.length === 1 && lines[0].branch === b && lines[0].sound === s }; const s = $('main select'); await type(s, 'الزقازيق'); if (!only('الزقازيق', true)) return false; await type(s, 'طنطا'); return only('طنطا', true)` },
                  { say: R`قفلت الصوت: الخط المفتوح عرف`, run: R`const only = (b, s) => { const { lines } = exports('hall'); return lines.length === 1 && lines[0].branch === b && lines[0].sound === s }; await click('main input[type=checkbox]'); return only('طنطا', false) && text('main h3').includes('مقفول')` },
                  { say: R`Hall لوحده: قيمة متغيرتش، الخط متلمسش. واتغيرت، عرف`, run: R`const { lines } = exports('hall'), b = await render('Hall', { branch: 'بنها', sound: true }), id = lines.at(-1)?.id; await b.set({ branch: 'بنها', sound: true }); await b.set({ branch: 'بنها', sound: true }); if (lines.length !== 2 || lines.at(-1).id !== id || lines.at(-1).branch !== 'بنها') return false; await b.set({ branch: 'بنها', sound: false }); return lines.length === 2 && lines.at(-1).sound === false` },
                  { say: R`مفيش سطر بيسكّت الـ lint`, run: R`return !!$('main h3') && !/eslint-disable/.test(src)` }
                ],
                bad: [
                  { why: "من غير array: كل رسمة خط جديد", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch, sound }) {
  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  })

  return <h3>صالة {branch}، الصوت {sound ? 'شغال' : 'مقفول'}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>الفرع <select value={branch} onChange={e => setBranch(e.target.value)}><option>طنطا</option><option>الزقازيق</option></select></label>{' '}
      <label><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> صوت</label>
      <Hall branch={branch} sound={sound} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "الفرع بس: الصوت لسه القديم", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch, sound }) {
  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [branch])

  return <h3>صالة {branch}، الصوت {sound ? 'شغال' : 'مقفول'}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>الفرع <select value={branch} onChange={e => setBranch(e.target.value)}><option>طنطا</option><option>الزقازيق</option></select></label>{' '}
      <label><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> صوت</label>
      <Hall branch={branch} sound={sound} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "الصوت بس: الفرع لسه القديم", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch, sound }) {
  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [sound])

  return <h3>صالة {branch}، الصوت {sound ? 'شغال' : 'مقفول'}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>الفرع <select value={branch} onChange={e => setBranch(e.target.value)}><option>طنطا</option><option>الزقازيق</option></select></label>{' '}
      <label><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> صوت</label>
      <Hall branch={branch} sound={sound} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "الـ array اتصلّحت وسطر التسكيت لسه: أي قيمة تتزوّد بعدين محدش هيقولك", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch, sound }) {
  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branch, sound])

  return <h3>صالة {branch}، الصوت {sound ? 'شغال' : 'مقفول'}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>الفرع <select value={branch} onChange={e => setBranch(e.target.value)}><option>طنطا</option><option>الزقازيق</option></select></label>{' '}
      <label><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> صوت</label>
      <Hall branch={branch} sound={sound} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "key على Hall والـ array لسه فاضية: كل اللي بيستخدم Hall لازم يفتكر الـ key", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch, sound }) {
  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [])

  return <h3>صالة {branch}، الصوت {sound ? 'شغال' : 'مقفول'}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>الفرع <select value={branch} onChange={e => setBranch(e.target.value)}><option>طنطا</option><option>الزقازيق</option></select></label>{' '}
      <label><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> صوت</label>
      <Hall key={branch + sound} branch={branch} sound={sound} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "بيقرا من ref متحدّث وقت الرسم والـ array فاضية: اللي اتفتح زي ما هو", code: R`import { useEffect, useRef, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch, sound }) {
  const seenRef = useRef(null)
  seenRef.current = { branch, sound }
  useEffect(() => {
    const close = openLine(seenRef.current)
    return () => close()
  }, [])

  return <h3>صالة {branch}، الصوت {sound ? 'شغال' : 'مقفول'}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>الفرع <select value={branch} onChange={e => setBranch(e.target.value)}><option>طنطا</option><option>الزقازيق</option></select></label>{' '}
      <label><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> صوت</label>
      <Hall branch={branch} sound={sound} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall(props) {
  const { branch, sound } = props
  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [branch, sound])

  return <h3>صالة {branch}، الصوت {sound ? 'شغال' : 'مقفول'}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>الفرع <select value={branch} onChange={e => setBranch(e.target.value)}><option>طنطا</option><option>الزقازيق</option></select></label>{' '}
      <label><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> صوت</label>
      <Hall branch={branch} sound={sound} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch, sound }) {
  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [branch, sound])

  return <h3>صالة {branch}، الصوت {sound ? 'شغال' : 'مقفول'}</h3>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>الفرع <select value={branch} onChange={e => setBranch(e.target.value)}><option>طنطا</option><option>الزقازيق</option></select></label>{' '}
      <label><input type="checkbox" checked={sound} onChange={e => setSound(e.target.checked)} /> صوت</label>
      <Hall branch={branch} sound={sound} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}
~~~

- الـ effect بيقرا قيمتين، فالـ array فيها قيمتين. مفيش قرار تاخده.
- «عايزه يتفتح مرة» كان معناها «مش عايزه يتفتح من غير داعي»، وده حاصل: رسمة بنفس القيم مبتلمسوش.
- **الغلطة الشائعة:** تمسح سطر [[eslint-disable]] وتسيب [[[]]]. التحذير يرجع، والعطل زي ما هو. السطر ده كان مخبّي العطل، مش هو العطل.
- **والعكس:** تصلّح الـ array وتسيب سطر التسكيت. كله شغال النهارده، وأول ما الـ effect يقرا قيمة جديدة، محدش هيقولك.` },
            { lvl: "تطبيق", t: R`**الملاحظة بتقفل الخط:** [[App]] بيبعت [[options]] جديدة مع كل رسمة، فكل حرف في الملاحظة بيقفل الخط ويفتحه. صلّح [[Hall]]، ومتلمسش [[App]]: فيه ٥ شاشات بيبعتوا بنفس الشكل. (من قسم ٣)`,
              done: R`تكتب سطر كامل والخط مبيتحركش. وتبديل الفرع والكتم لسه بيوصلوا.`,
              work: { react: true, h: 210, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ options }) {
  useEffect(() => {
    const close = openLine(options)
    return () => close()
  }, [options])

  return <h3>صالة {options.branch}</h3>
}

export default function App() {
  const [note, setNote] = useState('')
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>{' '}
      <button onClick={() => setSound(!sound)}>{sound ? 'اكتم' : 'شغّل الصوت'}</button>
      <Hall options={{ branch, sound }} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}`,
                checks: [
                  { say: R`٨ حروف في الملاحظة: نفس الخط لسه مفتوح`, run: R`const { lines } = exports('hall'), id = lines[0]?.id; await type('main input', 'صيام 8س'); return lines.length === 1 && lines[0].id === id && $('main input').value === 'صيام 8س'` },
                  { say: R`بدّل الفرع: خط واحد، بالفرع الجديد`, run: R`const only = (b, s) => { const { lines } = exports('hall'); return lines.length === 1 && lines[0].branch === b && lines[0].sound === s }; await click($$('main button')[0]); return only('الزقازيق', true) && text('main h3').includes('الزقازيق')` },
                  { say: R`اكتم: الخط عرف`, run: R`const only = (b, s) => { const { lines } = exports('hall'); return lines.length === 1 && lines[0].branch === b && lines[0].sound === s }; await click($$('main button')[1]); if (!only('طنطا', false)) return false; await click($$('main button')[1]); return only('طنطا', true)` },
                  { say: R`شاشة تانية بتبعت object جديد كل رسمة: مبتتأثرش`, run: R`const { lines } = exports('hall'), b = await render('Hall', { options: { branch: 'بنها', sound: false } }), id = lines.at(-1)?.id; for (let i = 0; i < 3; i++) await b.set({ options: { branch: 'بنها', sound: false } }); if (lines.length !== 2 || lines.at(-1).id !== id) return false; await b.set({ options: { branch: 'بنها', sound: true } }); return lines.length === 2 && lines.at(-1).sound === true` }
                ],
                bad: [
                  { why: "array فاضية: الخط ثابت، والفرع الجديد مبيوصلوش", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ options }) {
  const { branch, sound } = options

  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [])

  return <h3>صالة {branch}</h3>
}

export default function App() {
  const [note, setNote] = useState('')
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>{' '}
      <button onClick={() => setSound(!sound)}>{sound ? 'اكتم' : 'شغّل الصوت'}</button>
      <Hall options={{ branch, sound }} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "الفرع بس: الكتم مبيوصلش", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ options }) {
  const { branch, sound } = options

  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [branch])

  return <h3>صالة {branch}</h3>
}

export default function App() {
  const [note, setNote] = useState('')
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>{' '}
      <button onClick={() => setSound(!sound)}>{sound ? 'اكتم' : 'شغّل الصوت'}</button>
      <Hall options={{ branch, sound }} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "object جديد جوه الـ array", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ options }) {
  const { branch, sound } = options

  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [{ branch, sound }])

  return <h3>صالة {branch}</h3>
}

export default function App() {
  const [note, setNote] = useState('')
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>{' '}
      <button onClick={() => setSound(!sound)}>{sound ? 'اكتم' : 'شغّل الصوت'}</button>
      <Hall options={{ branch, sound }} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "بيتفك جوه الـ effect والـ array لسه options", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ options }) {
  useEffect(() => {
    const { branch, sound } = options
    const close = openLine({ branch, sound })
    return () => close()
  }, [options])

  return <h3>صالة {options.branch}</h3>
}

export default function App() {
  const [note, setNote] = useState('')
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>{' '}
      <button onClick={() => setSound(!sound)}>{sound ? 'اكتم' : 'شغّل الصوت'}</button>
      <Hall options={{ branch, sound }} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ options }) {
  useEffect(() => {
    const close = openLine({ branch: options.branch, sound: options.sound })
    return () => close()
  }, [options.branch, options.sound])

  return <h3>صالة {options.branch}</h3>
}

export default function App() {
  const [note, setNote] = useState('')
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>{' '}
      <button onClick={() => setSound(!sound)}>{sound ? 'اكتم' : 'شغّل الصوت'}</button>
      <Hall options={{ branch, sound }} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}`,
                  R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ options: { branch, sound } }) {
  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [branch, sound])

  return <h3>صالة {branch}</h3>
}

export default function App() {
  const [note, setNote] = useState('')
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>{' '}
      <button onClick={() => setSound(!sound)}>{sound ? 'اكتم' : 'شغّل الصوت'}</button>
      <Hall options={{ branch, sound }} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ options }) {
  const { branch, sound } = options

  useEffect(() => {
    const close = openLine({ branch, sound })
    return () => close()
  }, [branch, sound])

  return <h3>صالة {branch}</h3>
}

export default function App() {
  const [note, setNote] = useState('')
  const [branch, setBranch] = useState('طنطا')
  const [sound, setSound] = useState(true)
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>{' '}
      <button onClick={() => setSound(!sound)}>{sound ? 'اكتم' : 'شغّل الصوت'}</button>
      <Hall options={{ branch, sound }} />
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}
~~~

- فكّيت الـ object **برّه** الـ effect، فالـ array بقى فيها نص و boolean. دول بيتقارنوا بقيمتهم.
- **الغلطة الأولى:** تفكّه جوه الـ effect وتسيب [[[options]]]. المقارنة لسه على الـ object.
- **الغلطة التانية:** [[[]]] مع تسكيت. الملاحظة اتحلّت، والفرع وقف.
- قاعدة لمكوناتك: خلّي الـ props قيم بسيطة، [[<Hall branch={branch} sound={sound} />]]، واللي بيستخدمها مش هيحتاج يفك حاجة.` },
            { lvl: "تطبيق", t: R`**٣ شغلانات في effect واحد:** عنوان التاب، وخط السيرفر، ورقم بيزيد كل ٣ ثواني. كل رقم جديد بيقفل الخط ويفتحه، ودوسة «نادي» بتبدأ الـ ٣ ثواني من الأول. افصلهم. (من قسم ٥ و ٦)`,
              done: R`الرقم بيزيد والعنوان وراه والخط ثابت. و«نادي» مبتأخّرش الزيادة الجاية.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [number, setNumber] = useState(23)

  useEffect(() => {
    document.title = branch + ': ' + number
    const close = openLine({ branch })
    const timer = setInterval(() => setNumber(number + 1), 3000)
    return () => {
      clearInterval(timer)
      close()
    }
  }, [branch, number])

  return (
    <main>
      <h3>{branch}: {number}</h3>
      <button onClick={() => setNumber(number + 1)}>نادي</button>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}`,
                checks: [
                  { say: R`٤ أرقام جديدة: الرقم والعنوان ماشيين، والخط هو هو`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { lines } = exports('hall'), id = lines[0]?.id; await pass(12100); return text('main h3').includes('27') && document.title.includes('27') && lines.length === 1 && lines[0].id === id } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«نادي» في نص المدة: الزيادة الجاية في ميعادها`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await pass(2000); await click('main button'); if (!text('main h3').includes('24')) return false; await pass(1100); return text('main h3').includes('25') && document.title.includes('25') && jobs.size === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بدّل الفرع: خط واحد بالجديد، والعنوان معاه، والعدّ مكمّل`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { lines } = exports('hall'); await pass(2000); await click($$('main button')[1]); if (lines.length !== 1 || lines[0].branch !== 'الزقازيق' || !document.title.includes('الزقازيق')) return false; await pass(1100); return text('main h3').includes('24') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الصفحة اتقفلت: لا خط ولا timer متسابين`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { lines } = exports('hall'); if (jobs.size !== 1 || lines.length !== 1) return false; await remount(); return jobs.size === 1 && lines.length === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "number + 1 مع array فاضية: واقف على 24", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [number, setNumber] = useState(23)

  useEffect(() => {
    document.title = branch + ': ' + number
  }, [branch, number])

  useEffect(() => {
    const close = openLine({ branch })
    return () => close()
  }, [branch])

  useEffect(() => {
    const timer = setInterval(() => setNumber(number + 1), 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      <h3>{branch}: {number}</h3>
      <button onClick={() => setNumber(number + 1)}>نادي</button>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "number في array الـ timer: كل نداء بيبدأ المدة من الأول", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [number, setNumber] = useState(23)

  useEffect(() => {
    document.title = branch + ': ' + number
  }, [branch, number])

  useEffect(() => {
    const close = openLine({ branch })
    return () => close()
  }, [branch])

  useEffect(() => {
    const timer = setInterval(() => setNumber(number + 1), 3000)
    return () => clearInterval(timer)
  }, [number])

  return (
    <main>
      <h3>{branch}: {number}</h3>
      <button onClick={() => setNumber(number + 1)}>نادي</button>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "العنوان ناسي الفرع", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [number, setNumber] = useState(23)

  useEffect(() => {
    document.title = branch + ': ' + number
  }, [number])

  useEffect(() => {
    const close = openLine({ branch })
    return () => close()
  }, [branch])

  useEffect(() => {
    const timer = setInterval(() => setNumber(n => n + 1), 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      <h3>{branch}: {number}</h3>
      <button onClick={() => setNumber(number + 1)}>نادي</button>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` },
                  { why: "اتقسموا اتنين بس: الـ timer مع الخط، فتبديل الفرع بيبدأ المدة من الأول", code: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [number, setNumber] = useState(23)

  useEffect(() => {
    document.title = branch + ': ' + number
  }, [branch, number])

  useEffect(() => {
    const close = openLine({ branch })
    const timer = setInterval(() => setNumber(n => n + 1), 3000)
    return () => {
      clearInterval(timer)
      close()
    }
  }, [branch])

  return (
    <main>
      <h3>{branch}: {number}</h3>
      <button onClick={() => setNumber(number + 1)}>نادي</button>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [number, setNumber] = useState(23)

  const title = branch + ': ' + number
  useEffect(() => {
    document.title = title
  }, [title])

  useEffect(() => {
    const close = openLine({ branch })
    return () => close()
  }, [branch])

  useEffect(() => {
    const timer = setInterval(() => setNumber(n => n + 1), 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      <h3>{branch}: {number}</h3>
      <button onClick={() => setNumber(number + 1)}>نادي</button>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}`,
                  R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [number, setNumber] = useState(23)

  useEffect(() => {
    const close = openLine({ branch })
    return () => close()
  }, [branch])

  useEffect(() => {
    const timer = setInterval(() => setNumber(n => n + 1), 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      <title>{branch + ': ' + number}</title>
      <h3>{branch}: {number}</h3>
      <button onClick={() => setNumber(number + 1)}>نادي</button>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useEffect, useState } from 'react'
import { openLine } from './hall'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [number, setNumber] = useState(23)

  useEffect(() => {
    document.title = branch + ': ' + number
  }, [branch, number])

  useEffect(() => {
    const close = openLine({ branch })
    return () => close()
  }, [branch])

  useEffect(() => {
    const timer = setInterval(() => setNumber(n => n + 1), 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      <h3>{branch}: {number}</h3>
      <button onClick={() => setNumber(number + 1)}>نادي</button>{' '}
      <button onClick={() => setBranch(branch === 'طنطا' ? 'الزقازيق' : 'طنطا')}>بدّل الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(options) {
  const line = { id: next++, ...options }
  lines.push(line)
  console.log('فتح', line.id, line.branch, '| مفتوح', lines.length)
  return function close() {
    const at = lines.indexOf(line)
    if (at !== -1) lines.splice(at, 1)
    console.log('قفل', line.id, '| مفتوح', lines.length)
  }
}
~~~

- الاختبار: «لو مسحت العنوان، الخط لسه ليه معنى؟» آه. يبقوا effects مختلفة.
- كل array بقت أقصر: العنوان محتاج الاتنين، والخط محتاج الفرع، والـ timer مش محتاج حد بفضل الـ updater.
- **الغلطة الشائعة:** تقسم وتسيب [[setNumber(number + 1)]] مع [[[]]]. الرقم بيطلع 24 ويقف. ومع [[[number]]] بيمشي، بس كل «نادي» بترجّع الـ ٣ ثواني لأولها.` },
            { lvl: "تحدي", t: R`**طلب كل عُشر ثانية:** القايمة شكلها سليم، والـ Console مبيقفش. وقّف اللفّة، وخلّي «مستعجل بس» لسه بيجيب قايمته. [[api.js]] زي ما هو. (من قسم ٣ و ٤)`,
              done: R`طلب واحد لكل اختيار (واتنين في الأول في StrictMode)، و«مستعجل بس» بيبدّل القايمة رايح جاي.`,
              work: { react: true, h: 200, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [urgent, setUrgent] = useState(false)
  const [names, setNames] = useState([])

  const filter = { urgent, limit: 20 }

  useEffect(() => {
    getWaiting(filter).then(setNames)
  }, [filter])

  return (
    <main>
      <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      <ul>{names.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}
//// api.js
export const asked = []

export function getWaiting({ urgent, limit }) {
  asked.push({ urgent, limit })
  console.log('طلب', asked.length, urgent ? 'المستعجل' : 'الكل')
  const names = urgent ? ['هبة'] : ['سلمى', 'كريم', 'هبة']
  return new Promise(done => setTimeout(() => done(names.slice(0, limit)), 100))
}`,
                checks: [
                  { say: R`القايمة وصلت، والطلبات وقفت`, run: R`const { asked } = exports('api'); if (!await until(() => $$('main li').length === 3)) return false; await wait(500); return asked.length >= 1 && asked.length <= 2` },
                  { say: R`«مستعجل بس»: طلب واحد زيادة، والقايمة هبة بس`, run: R`const { asked } = exports('api'); if (!await until(() => $$('main li').length === 3)) return false; await click('main input'); if (!await until(() => $$('main li').length === 1 && text('main li').includes('هبة'))) return false; await wait(250); return asked.filter(a => a.urgent).length === 1 && asked.at(-1).urgent === true` },
                  { say: R`ورجعت: الكل تاني، بطلب واحد`, run: R`const { asked } = exports('api'); await until(() => $$('main li').length === 3); await click('main input'); if (!await until(() => $$('main li').length === 1)) return false; const n = asked.length; await click('main input'); if (!await until(() => $$('main li').length === 3)) return false; await wait(300); return asked.length === n + 1 && asked.at(-1).limit === 20` }
                ],
                bad: [
                  { why: "array فاضية: اللفّة وقفت، ومعاها «مستعجل بس»", code: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [urgent, setUrgent] = useState(false)
  const [names, setNames] = useState([])

  useEffect(() => {
    const filter = { urgent, limit: 20 }
    getWaiting(filter).then(setNames)
  }, [])

  return (
    <main>
      <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      <ul>{names.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}
//// api.js
export const asked = []

export function getWaiting({ urgent, limit }) {
  asked.push({ urgent, limit })
  console.log('طلب', asked.length, urgent ? 'المستعجل' : 'الكل')
  const names = urgent ? ['هبة'] : ['سلمى', 'كريم', 'هبة']
  return new Promise(done => setTimeout(() => done(names.slice(0, limit)), 100))
}` },
                  { why: "names في الـ array: كل رد array جديدة، فطلب جديد", code: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [urgent, setUrgent] = useState(false)
  const [names, setNames] = useState([])

  useEffect(() => {
    const filter = { urgent, limit: 20 }
    getWaiting(filter).then(setNames)
  }, [urgent, names])

  return (
    <main>
      <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      <ul>{names.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}
//// api.js
export const asked = []

export function getWaiting({ urgent, limit }) {
  asked.push({ urgent, limit })
  console.log('طلب', asked.length, urgent ? 'المستعجل' : 'الكل')
  const names = urgent ? ['هبة'] : ['سلمى', 'كريم', 'هبة']
  return new Promise(done => setTimeout(() => done(names.slice(0, limit)), 100))
}` },
                  { why: "حارس بيقف بعد أول طلب", code: R`import { useEffect, useRef, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [urgent, setUrgent] = useState(false)
  const [names, setNames] = useState([])

  const askedRef = useRef(false)
  useEffect(() => {
    if (askedRef.current) return
    askedRef.current = true
    const filter = { urgent, limit: 20 }
    getWaiting(filter).then(setNames)
  }, [urgent])

  return (
    <main>
      <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      <ul>{names.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}
//// api.js
export const asked = []

export function getWaiting({ urgent, limit }) {
  asked.push({ urgent, limit })
  console.log('طلب', asked.length, urgent ? 'المستعجل' : 'الكل')
  const names = urgent ? ['هبة'] : ['سلمى', 'كريم', 'هبة']
  return new Promise(done => setTimeout(() => done(names.slice(0, limit)), 100))
}` },
                  { why: "الـ object طلع برّه الـ component بقيمة ثابتة", code: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

const filter = { urgent: false, limit: 20 }

export default function App() {
  const [urgent, setUrgent] = useState(false)
  const [names, setNames] = useState([])

  useEffect(() => {
    getWaiting(filter).then(setNames)
  }, [urgent])

  return (
    <main>
      <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      <ul>{names.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}
//// api.js
export const asked = []

export function getWaiting({ urgent, limit }) {
  asked.push({ urgent, limit })
  console.log('طلب', asked.length, urgent ? 'المستعجل' : 'الكل')
  const names = urgent ? ['هبة'] : ['سلمى', 'كريم', 'هبة']
  return new Promise(done => setTimeout(() => done(names.slice(0, limit)), 100))
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [urgent, setUrgent] = useState(false)
  const [names, setNames] = useState([])

  useEffect(() => {
    getWaiting({ urgent, limit: 20 }).then(setNames)
  }, [urgent])

  return (
    <main>
      <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      <ul>{names.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}
//// api.js
export const asked = []

export function getWaiting({ urgent, limit }) {
  asked.push({ urgent, limit })
  console.log('طلب', asked.length, urgent ? 'المستعجل' : 'الكل')
  const names = urgent ? ['هبة'] : ['سلمى', 'كريم', 'هبة']
  return new Promise(done => setTimeout(() => done(names.slice(0, limit)), 100))
}`,
                  R`import { useEffect, useMemo, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [urgent, setUrgent] = useState(false)
  const [names, setNames] = useState([])

  const filter = useMemo(() => ({ urgent, limit: 20 }), [urgent])

  useEffect(() => {
    getWaiting(filter).then(setNames)
  }, [filter])

  return (
    <main>
      <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      <ul>{names.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}
//// api.js
export const asked = []

export function getWaiting({ urgent, limit }) {
  asked.push({ urgent, limit })
  console.log('طلب', asked.length, urgent ? 'المستعجل' : 'الكل')
  const names = urgent ? ['هبة'] : ['سلمى', 'كريم', 'هبة']
  return new Promise(done => setTimeout(() => done(names.slice(0, limit)), 100))
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [urgent, setUrgent] = useState(false)
  const [names, setNames] = useState([])

  useEffect(() => {
    const filter = { urgent, limit: 20 }
    getWaiting(filter).then(setNames)
  }, [urgent])

  return (
    <main>
      <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      <ul>{names.map(n => <li key={n}>{n}</li>)}</ul>
    </main>
  )
}
//// api.js
export const asked = []

export function getWaiting({ urgent, limit }) {
  asked.push({ urgent, limit })
  console.log('طلب', asked.length, urgent ? 'المستعجل' : 'الكل')
  const names = urgent ? ['هبة'] : ['سلمى', 'كريم', 'هبة']
  return new Promise(done => setTimeout(() => done(names.slice(0, limit)), 100))
}
~~~

- الـ object اتنقل جوه الـ effect، فالـ array بقى فيها [[urgent]] بس.
- **الدايرة كانت:** رسمة ← [[filter]] جديد ← طلب ← [[setNames]] بـ array جديدة ← رسمة.
- **الغلطة الشائعة:** [[[]]]. الطلبات بتقف وتفرح، و«مستعجل بس» مبيعملش حاجة. جرّب دايمًا اللي **المفروض** يشغّل الـ effect، مش اللي المفروض ميشغّلوش بس.
- دوست «مستعجل» مرتين بسرعة، والرد القديم وصل بعد الجديد؟ ده موضوع الدرس اللي بعده.` }
          ],
          sol: R`«العنوان 23» مع كل حرف: ٤ سطور زيادة. الشاشة شكلها زي ما هي لأن كتابة نفس العنوان مرتين مبتضرش. لو مكانها خط أو طلب، كان هيبقى ٤ خطوط و ٤ طلبات. effect شغال زيادة مبيبانش بالعين، بيبان بالعدّ.`,
          ref: [{ t: "React: Lifecycle of Reactive Effects", url: "https://react.dev/learn/lifecycle-of-reactive-effects" }, { t: "React: useEffect", url: "https://react.dev/reference/react/useEffect#specifying-reactive-dependencies" }, { t: "ESLint: exhaustive-deps", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/exhaustive-deps" }]
        },
        {
          cmd: "race condition",
          title: "هات بيانات في effect من غير ما الردود تتلخبط",
          learn: R`تجيب بيانات من سيرفر لما اختيار المستخدم يتغير، ومهما الردود اتأخرت أو فشلت، الشاشة متعرضش غير رد الاختيار الحالي. ومعاها «بيحمّل»، والخطأ، و«جرّب تاني».`,
          out: R`شاشة مواعيد بتبدّل فيها بين الفروع بسرعة، والطلب القديم بيتلغي في الشبكة قدامك.`,
          pre: [{ to: "react/dependency array", why: R`الـ effect بيتعاد مع الفرع` }, { to: "js/fetch و AbortController", why: R`[[res.ok]]، و [[signal]]، و AbortError` }],
          desc: R`الشبكة مبترجّعش الردود بالترتيب. تختار القاهرة وبعدها طنطا، ورد القاهرة يوصل الأخير ويكتب فوقها. الاسم طنطا والمواعيد بتاعة القاهرة، ومفيش خطأ في أي حتة. العلاج في الـ cleanup: تجاهل الرد القديم، أو الغيه.`,
          example: R`import { useEffect, useState } from 'react'

export default function Slots({ branch }) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/slots?branch=' + encodeURIComponent(branch), { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error('السيرفر رد بـ ' + res.status)
        return res.json()
      })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (error.name !== 'AbortError') setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch])

  if (result?.branch !== branch) return <p>بيحمّل…</p>
  if (result.error) return <p role="alert">{result.error}</p>
  return <ul>{result.slots.map(time => <li key={time}>{time}</li>)}</ul>
}`,
          try: R`المستخدم اختار القاهرة، وبعدها طنطا، ومفيش cleanup خالص. رد طنطا وصل الأول، وبعده رد القاهرة. الشاشة هتعرض إيه في الآخر؟ مش مواعيد القاهرة.`,
          flag: "script",
          deep: {
            why: R`العطل ده بيظهر عند المستخدم مش عندك: محتاج شبكة بطيئة وحد مستعجل. وساعتها بيحجز ميعاد في فرع تاني.`,
            how: R`كل تشغيل للـ effect ليه متغيراته هو. لما الفرع يتغير، React بتشغّل cleanup التشغيل القديم قبل ما تبدأ الجديد، فهو بيعلّم على طلبه هو أو يلغيه، والجديد مبيتلمسش. ولأن كل نتيجة متخزنة باسم فرعها، الشاشة بتعرف لوحدها إذا كانت اللي معاها بتاعة الفرع المعروض، ولا لسه بتحمّل.`,
            when: R`طلب أو اتنين في مشروع صغير. لو كل شاشة بتجيب بيانات، مكتبة بتعمل ده كله (قسم ٥).`,
            mistakes: R`طلب من غير cleanup (قسم ١). ورسالة خطأ بسبب إلغاء إنت اللي عملته (قسم ٢). و [[useEffect(async () => …)]]: الـ async دايمًا بترجّع Promise، ومكان الـ cleanup بيضيع.`
          },
          teach: R`## المشكلة: طنطا، بمواعيد القاهرة

السيرفر المزيّف بيأخّر القاهرة ثانيتين، وطنطا نص ثانية. دوس «القاهرة» وبعدها على طول «طنطا»، واستنى:

~~~react 210 App.jsx
import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  const [slots, setSlots] = useState([])

  useEffect(() => {
    getSlots(branch).then(setSlots)
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('القاهرة')}>القاهرة</button>{' '}
      <button onClick={() => setBranch('طنطا')}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <p>{slots.join('، ')}</p>
    </main>
  )
}
//// api.js
const slots = { القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { القاهرة: 2000, طنطا: 500 }

export function getSlots(branch, { signal } = {}) {
  console.log('طلب', branch)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      console.log('رد', branch)
      done(slots[branch])
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      console.log('اتلغى', branch)
      fail(signal.reason)
    })
  })
}
~~~

~~~text الـ Console
طلب طنطا
رد طنطا
طلب القاهرة
طلب طنطا
رد طنطا
رد القاهرة
~~~

آخر رد وصل هو اللي كسب، مش آخر طلب اتبعت. ده اسمه race condition: النتيجة بتتحدد بمين يوصل الأول.

---

## ١. رد متأخر؟ تجاهله

كل تشغيل للـ effect بياخد متغير خاص بيه، والـ cleanup بيقلبه:

~~~jsx
useEffect(() => {
  let ignore = false
  getSlots(branch).then(list => {
    if (!ignore) setSlots(list)
  })
  return () => {
    ignore = true
  }
}, [branch])
~~~

حطها في الصندوق وكرر:

| اللحظة | [[ignore]] بتاع القاهرة | [[ignore]] بتاع طنطا |
|---|---|---|
| دوست القاهرة | false | مش موجود |
| دوست طنطا: cleanup القاهرة | **true** | false |
| رد طنطا | true | false: اتكتب |
| رد القاهرة | true: اتجاهل | false |

مش محتاج ref: المتغير بتاع التشغيل ده لوحده، والدالتين شايفينه. ونفس السطر بيغطّي الخروج من الشاشة قبل ما الرد يوصل. لو الطلب بيفشل، حط نفس الشرط في الـ [[catch]]: فشل قديم مينفعش يظهر على فرع جديد.

---

## ٢. أو الغيه: [[AbortController]]

[[ignore]] بيرمي الرد بعد ما نزل. [[abort]] بيقطع الطلب نفسه. شغّلنا الاتنين بـ [[fetch]] حقيقي على سيرفر محلي بيأخّر القاهرة ٣ ثواني (هتشغّله بإيدك في قسم ٤):

| | الشاشة في الآخر | طلب القاهرة في تاب Network |
|---|---|---|
| من غير حماية | طنطا بمواعيد القاهرة | 200 |
| [[ignore]] | سليمة | 200، بعد ٣ ثواني |
| [[abort]] | سليمة | [[(canceled)]] من أول ما اخترت طنطا |

الإلغاء بيرجع لك كـ خطأ اسمه [[AbortError]]. ده إنت اللي عملته، فمتعرضوش للمستخدم:

~~~jsx
useEffect(() => {
  const controller = new AbortController()
  getSlots(branch, { signal: controller.signal })
    .then(setSlots)
    .catch(error => {
      if (error.name !== 'AbortError') setMessage(error.message)
    })
  return () => controller.abort()
}, [branch])
~~~

ناقصها حاجة: [[message]] هتفضل مكتوبة بعد ما تبدّل الفرع. قسم ٣ بيحلها.

استخدم [[abort]] لما الدالة بتقبل [[signal]]، و [[ignore]] لما متقبلش.

في التطوير هتلاقي أول طلب [[(canceled)]] وبعده واحد نجح: StrictMode بتشغّل وتقفل وتشغّل. في الـ build طلب واحد.

---

## ٣. بيحمّل، ونجح، وفشل، وجرّب تاني

مع كل نتيجة خزّن **هي بتاعة مين**. أول طلب للقاهرة هنا بيفشل عن قصد:

~~~react 230 App.jsx
import { useEffect, useState } from 'react'
import { getSlots } from './api'

function Slots({ branch }) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (error.name !== 'AbortError') setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch, attempt])

  if (result?.branch !== branch) return <p>بيحمّل…</p>
  if (result.error) return <p role="alert">{result.error} <button onClick={() => setAttempt(attempt + 1)}>جرّب تاني</button></p>
  return <p>{result.slots.join('، ')}</p>
}

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  return (
    <main>
      <button onClick={() => setBranch('القاهرة')}>القاهرة</button>{' '}
      <button onClick={() => setBranch('طنطا')}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <Slots branch={branch} />
    </main>
  )
}
//// api.js helper
const slots = { القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
let failed = false

export function getSlots(branch, { signal } = {}) {
  console.log('طلب', branch)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      if (branch === 'القاهرة' && !failed) {
        failed = true
        return fail(new Error('السيرفر مش بيرد'))
      }
      done(slots[branch])
    }, 800)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      fail(signal.reason)
    })
  })
}
~~~

- **«بيحمّل» محسوبة:** النتيجة اللي معايا مش بتاعة الفرع ده؟ يبقى لسه. من غيرها كانت مواعيد طنطا هتفضل تحت عنوان القاهرة لحد ما الرد يوصل، وكنت هتحتاج [[setLoading(true)]] في أول الـ effect، والـ lint بيرفضها.
- **[[setResult(null)]] في الـ cleanup:** النتيجة بتمشي مع طلبها. شيلها، ودوس القاهرة واستنى الخطأ، وبعدها طنطا والقاهرة ورا بعض: الخطأ القديم رجع، والطلب الجديد لسه شغال. الاسم واحد، بس الطلب اتغير. والـ lint بيرفض [[set]] في جسم الـ effect، مش هنا.
- **ومش بديل للمقارنة:** React بترسم الفرع الجديد الأول، وبعدها تشغّل الـ cleanup. جرّبناها في Chrome ١٠ مرات من غير المقارنة: القديم ظهر لحظة تحت الجديد كل مرة.
- **[[attempt]]** في الـ array والـ effect مبيقراهاش. دي زيادة مسموحة، ومعناها «المستخدم طلب إعادة».

---

## ٤. [[fetch]] الحقيقي: شوف الإلغاء بعينك

في مثال الدرس: [[encodeURIComponent]] عشان اسم الفرع يدخل العنوان سليم، و [[if (!res.ok) throw …]] لأن [[fetch]] مبترفضش على 404 ولا 500. من غيرها، رسالة خطأ السيرفر هتتعامل كأنها قايمة مواعيد. شغّله في [[react-lab]]. سيرفر صغير بيأخّر القاهرة، وبيقع على أسوان:

~~~js server/slots.js
import http from 'node:http'

const slots = { القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }

http.createServer((req, res) => {
  const branch = new URL(req.url, 'http://localhost').searchParams.get('branch')
  const status = slots[branch] ? 200 : branch === 'أسوان' ? 500 : 404
  setTimeout(() => {
    res.writeHead(status, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(slots[branch] ?? []))
  }, branch === 'القاهرة' ? 3000 : 300)
}).listen(8788, '127.0.0.1', () => console.log('السيرفر على 8788'))
~~~

~~~tsx src/App.tsx
import { useState } from 'react'
import Slots from './Slots'

export default function App() {
  const [branch, setBranch] = useState('طنطا')
  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان', 'المنيا'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      <Slots branch={branch} />
    </main>
  )
}
~~~

1. حط مثال الدرس في [[src/Slots.jsx]]. المحرر هيخطّط تحت استيراده لأنه مش TypeScript، والتشغيل مبيتأثرش.
2. في [[vite.config.ts]]، جنب [[plugins]]: [[server: { proxy: { '/api': 'http://127.0.0.1:8788' } }]]. يعني أي طلب أوله [[/api]] يروح لسيرفرك.
3. نافذتين terminal في فولدر المشروع: [[node server/slots.js]] في واحدة، و [[npm run dev]] في التانية.
4. افتح تاب Network، ودوس «القاهرة» وبعدها على طول «طنطا».

~~~text تاب Network
slots?branch=القاهرة   (canceled)
slots?branch=طنطا      200
~~~

وبعدها أسوان: «السيرفر رد بـ 500». والمنيا: «السيرفر رد بـ 404».

---

## ٥. اللي الطريقة دي مبتحلهوش

| العيب | شفناه إزاي |
|---|---|
| السيرفر مبيشغّلش effects | الـ HTML اللي طلع فيه «بيحمّل…» بس، من غير ولا ميعاد |
| الطلبات بتستنى بعضها | أب بيجيب وبعده ابنه، كل واحد ٣٠٠ms: حوالي ٦٣٠ms. الاتنين مع بعض بـ [[Promise.all]]: حوالي ٣١٥ |
| مفيش cache | تخرج وترجع: طلب جديد لنفس البيانات |
| كود كتير | كل اللي فوق ده في كل شاشة |

البدائل: لو شغال بـ framework (زي Next.js)، استخدم طريقته في جلب البيانات. غير كده، مكتبة cache: TanStack Query، ودرسها «useQuery». ولو طلب أو اتنين، الشكل اللي هنا كفاية وسليم.

---

## الخلاصة

- آخر رد يوصل مش هو آخر طلب اتبعت.
- cleanup مع كل طلب: [[abort]] لو ينفع، غير كده [[ignore]].
- خزّن النتيجة ومعاها هي بتاعة مين، و«بيحمّل» تتحسب. وامسحها في الـ cleanup.
- [[AbortError]] مش خطأ. و [[404]] خطأ، و [[fetch]] مش هتقولك.`,
          lines: [
            R`هات الـ hooks الاتنين من React.`,
            R`مواعيد فرع واحد، واسمه جاي prop.`,
            R`آخر نتيجة وصلت: مواعيد أو خطأ، ومعاها فرعها.`,
            R`مع أول ظهور، ومع كل فرع جديد.`,
            R`زرار إلغاء للطلب ده بس.`,
            R`الاسم العربي بيتكتب سليم في العنوان، والـ signal بيربطه بالزرار.`,
            R`السيرفر رد، بس الرد ممكن يكون خطأ.`,
            R`404 و 500 ردود عادية عند [[fetch]]، فبنرميها إحنا.`,
            R`اقرا جسم الرد وحوّله من JSON.`,
            R`قفلة الدالة.`,
            R`خزّن المواعيد باسم فرعها.`,
            R`أي فشل فوق بيوصل هنا.`,
            R`إلا لو إحنا اللي لغينا.`,
            R`قفلة الـ [[catch]].`,
            R`الفرع اتغير أو الشاشة خرجت:`,
            R`اقطع الطلب القديم نفسه في الشبكة، مش بس تتجاهل رده.`,
            R`ونتيجته تمشي معاه. لو رجعت للفرع، تبدأ من «بيحمّل…».`,
            R`قفلة الـ cleanup.`,
            R`الـ effect بيقرا الفرع بس.`,
            R`النتيجة مش بتاعة الفرع ده: لسه.`,
            R`فشل: [[role="alert"]] بيخلي قارئ الشاشة يقراها.`,
            R`نجح، والفرع هو هو: اعرض كل ميعاد في سطر.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**الشاشة عند الثانية كام؟** القاهرة بترد بعد ٤ ثواني، وطنطا بعد ثانية، وبنها بعد ثانية ونص. المستخدم داس القاهرة عند 0، وطنطا عند 0.5، وبنها عند 1. اكتب مواعيد مين على الشاشة عند 2 و 3 و 5، مرة من غير cleanup ومرة بـ [[ignore]]. القايمة كانت فاضية، ومفيش «بيحمّل». (من قسم ١)`,
              done: R`٦ إجابات، ومع كل واحدة: صح ولا مواعيد فرع تاني؟`,
              sol: R`الردود بتوصل: طنطا عند 1.5، وبنها عند 2.5، والقاهرة عند 4. والعنوان من عند 1 مكتوب «بنها».

| الوقت | من غير cleanup | بـ [[ignore]] |
|---|---|---|
| 2 | طنطا: غلط | فاضية: رد طنطا اتجاهل |
| 3 | بنها: صح | بنها |
| 5 | القاهرة: غلط | بنها |

- في العمود الأول الشاشة كانت غلط، وبقت صح، وبعدها غلط تاني. لو جربت ووقفت عند 3، هتقول «شغالة».
- **الغلطة الشائعة:** تكتب «طنطا» عند 2 في العمود التاني. رد طنطا وصل، بس المستخدم كان سابها عند 1.` },
            { lvl: "تطبيق", t: R`**مواعيد القاهرة على طنطا:** دوس «القاهرة» وبعدها «طنطا». [[getSlots]] مبتقبلش [[signal]]، فمش هتعرف تلغي. خلّي الرد القديم ميكتبش. (من قسم ١)`,
              done: R`مهما بدّلت بسرعة، المواعيد في الآخر بتاعة العنوان. ولما ترجع للقاهرة بعد طنطا، مواعيدها بتظهر.`,
              work: { react: true, h: 210, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [slots, setSlots] = useState([])

  useEffect(() => {
    getSlots(branch).then(setSlots)
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('القاهرة')}>القاهرة</button>{' '}
      <button onClick={() => setBranch('طنطا')}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <p>{slots.join('، ')}</p>
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400 }
export const asked = []

export function getSlots(branch) {
  asked.push(branch)
  console.log('طلب', branch)
  return new Promise(done => setTimeout(() => {
    console.log('رد', branch)
    done(slots[branch])
  }, delay[branch]))
}`,
                checks: [
                  { say: R`القاهرة وبعدها طنطا على طول: المواعيد طنطا، وبتفضل طنطا`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await pass(200); await click($$('main button')[0]); await pass(100); await click($$('main button')[1]); await pass(500); if (!text('main p').includes('7:00')) return false; await pass(2000); return text('main p').includes('7:00') && !text('main p').includes('5:00') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`القاهرة لوحدها: مواعيدها بتوصل`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await click($$('main button')[0]); await pass(1600); return text('main p').includes('5:30') && text('main h3').includes('القاهرة') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`رايح جاي: طنطا، القاهرة، طنطا، القاهرة. الآخر بتاع القاهرة`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const B = $$('main button'); for (const i of [1, 0, 1, 0]) { await click(B[i]); await pass(150) } await pass(3000); return text('main p').includes('5:00') && text('main h3').includes('القاهرة') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`نسختين: تبديل في واحدة مبيوقّفش رد التانية`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const b = await render('App'); await click(b.querySelector('button')); await pass(300); await click($$('main button')[1]); await pass(1500); return b.querySelector('p').textContent.includes('5:00') && $('main p').textContent.includes('7:00') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "ignore برّه الـ component: القاهرة مبتوصلش تاني أبدًا", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

let ignore = false

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [slots, setSlots] = useState([])

  useEffect(() => {
    getSlots(branch).then(list => {
      if (!ignore) setSlots(list)
    })
    return () => {
      ignore = true
    }
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('القاهرة')}>القاهرة</button>{' '}
      <button onClick={() => setBranch('طنطا')}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <p>{slots.join('، ')}</p>
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400 }
export const asked = []

export function getSlots(branch) {
  asked.push(branch)
  console.log('طلب', branch)
  return new Promise(done => setTimeout(() => {
    console.log('رد', branch)
    done(slots[branch])
  }, delay[branch]))
}` },
                  { why: "ignore بقت true ومفيش cleanup: بتتقلب أول ما الطلب يتبعت", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [slots, setSlots] = useState([])

  useEffect(() => {
    let ignore = false
    getSlots(branch).then(list => {
      if (!ignore) setSlots(list)
    })
    ignore = true
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('القاهرة')}>القاهرة</button>{' '}
      <button onClick={() => setBranch('طنطا')}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <p>{slots.join('، ')}</p>
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400 }
export const asked = []

export function getSlots(branch) {
  asked.push(branch)
  console.log('طلب', branch)
  return new Promise(done => setTimeout(() => {
    console.log('رد', branch)
    done(slots[branch])
  }, delay[branch]))
}` },
                  { why: "بيقفل الأزرار لحد ما الرد يوصل: القاهرة بتحبس المستخدم", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [slots, setSlots] = useState([])
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let ignore = false
    getSlots(branch).then(list => {
      if (!ignore) setSlots(list)
      setBusy(false)
    })
    return () => {
      ignore = true
    }
  }, [branch])

  return (
    <main>
      <button disabled={busy} onClick={() => { setBranch('القاهرة'); setBusy(true) }}>القاهرة</button>{' '}
      <button disabled={busy} onClick={() => { setBranch('طنطا'); setBusy(true) }}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <p>{slots.join('، ')}</p>
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400 }
export const asked = []

export function getSlots(branch) {
  asked.push(branch)
  console.log('طلب', branch)
  return new Promise(done => setTimeout(() => {
    console.log('رد', branch)
    done(slots[branch])
  }, delay[branch]))
}` },
                  { why: "ref مشترك بيقول «فيه أحدث»، بس بيقارن بالاسم اللي اتحفظ مرة", code: R`import { useEffect, useRef, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [slots, setSlots] = useState([])
  const lastRef = useRef('بنها')

  useEffect(() => {
    let ignore = false
    getSlots(branch).then(list => {
      if (lastRef.current === 'بنها') setSlots(list)
    })
    return () => {
      ignore = true
    }
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('القاهرة')}>القاهرة</button>{' '}
      <button onClick={() => setBranch('طنطا')}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <p>{slots.join('، ')}</p>
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400 }
export const asked = []

export function getSlots(branch) {
  asked.push(branch)
  console.log('طلب', branch)
  return new Promise(done => setTimeout(() => {
    console.log('رد', branch)
    done(slots[branch])
  }, delay[branch]))
}` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [slots, setSlots] = useState([])
  const turnRef = useRef(0)

  useEffect(() => {
    turnRef.current += 1
    const turn = turnRef.current
    getSlots(branch).then(list => {
      if (turn === turnRef.current) setSlots(list)
    })
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('القاهرة')}>القاهرة</button>{' '}
      <button onClick={() => setBranch('طنطا')}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <p>{slots.join('، ')}</p>
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400 }
export const asked = []

export function getSlots(branch) {
  asked.push(branch)
  console.log('طلب', branch)
  return new Promise(done => setTimeout(() => {
    console.log('رد', branch)
    done(slots[branch])
  }, delay[branch]))
}`,
                  R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [slots, setSlots] = useState([])

  useEffect(() => {
    let ignore = false
    async function load() {
      const list = await getSlots(branch)
      if (!ignore) setSlots(list)
    }
    load()
    return () => {
      ignore = true
    }
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('القاهرة')}>القاهرة</button>{' '}
      <button onClick={() => setBranch('طنطا')}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <p>{slots.join('، ')}</p>
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400 }
export const asked = []

export function getSlots(branch) {
  asked.push(branch)
  console.log('طلب', branch)
  return new Promise(done => setTimeout(() => {
    console.log('رد', branch)
    done(slots[branch])
  }, delay[branch]))
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [slots, setSlots] = useState([])

  useEffect(() => {
    let ignore = false
    getSlots(branch).then(list => {
      if (!ignore) setSlots(list)
    })
    return () => {
      ignore = true
    }
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('القاهرة')}>القاهرة</button>{' '}
      <button onClick={() => setBranch('طنطا')}>طنطا</button>
      <h3>مواعيد {branch}</h3>
      <p>{slots.join('، ')}</p>
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400 }
export const asked = []

export function getSlots(branch) {
  asked.push(branch)
  console.log('طلب', branch)
  return new Promise(done => setTimeout(() => {
    console.log('رد', branch)
    done(slots[branch])
  }, delay[branch]))
}
~~~

- [[ignore]] متعرّفة **جوه** الـ effect، فكل تشغيل له واحدة. الـ cleanup بتاع القاهرة بيقلب بتاعة القاهرة بس.
- **الغلطة الأولى:** تطلّعها برّه. أول تبديل بيقلبها [[true]] للأبد، ومفيش رد بيتكتب بعدها.
- **الغلطة التانية:** تقفل الزراير لحد ما الرد يوصل. اللخبطة راحت، ومعاها المستخدم اللي داس غلط بقى مستني القاهرة غصب عنه.
- الرد القديم لسه بينزل. لو السيرفر بيقبل إلغاء، الدرس وراك شكله إيه.` },
            { lvl: "تطبيق", t: R`**رسالة خطأ محدش يستاهلها:** حد ضاف [[AbortController]]، ومن ساعتها كل تبديل فرع بيطلّع «signal is aborted without reason». صلّحها، من غير ما تخبّي خطأ أسوان الحقيقي. (من قسم ٢ و ٣)`,
              done: R`بنها ثم القاهرة ثم طنطا: «بيحمّل…» وبعدها المواعيد، من غير رسالة. أسوان: «السيرفر رد بـ 500». ومن أسوان لطنطا بسرعة: مفيش رسالة بتظهر، ولا أول ما الصفحة تفتح. وأي خطأ تاني من السيرفر بيظهر بنصه.`,
              work: { react: true, h: 220, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        setResult({ branch, error: error.message })
      })
    return () => controller.abort()
  }, [branch])

  const mine = result

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}`,
                checks: [
                  { say: R`من بنها للقاهرة: «بيحمّل…» وبعدها مواعيدها، ومفيش ولا رسالة في النص`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const alert = () => $('main [role=alert]')?.textContent || '', body = () => text('main'); await pass(200); if (!body().includes('4:00')) return false; await click($$('main button')[0]); for (let i = 0; i < 14; i++) { if (alert() || body().includes('4:00') || !body().includes('بيحمّل')) return false; await pass(100) } await pass(200); return body().includes('5:30') && !body().includes('بيحمّل') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`أسوان: الخطأ الحقيقي لسه بيظهر`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const alert = () => $('main [role=alert]')?.textContent || '', body = () => text('main'); await pass(200); await click($$('main button')[2]); if (alert()) return false; await pass(900); return alert().includes('500') && !body().includes('بيحمّل') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`من أسوان لطنطا قبل الرد: مفيش خطأ، لا دلوقتي ولا بعدين`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const alert = () => $('main [role=alert]')?.textContent || '', body = () => text('main'); await pass(200); await click($$('main button')[2]); await pass(300); await click($$('main button')[1]); for (let i = 0; i < 12; i++) { if (alert()) return false; await pass(100) } return body().includes('7:00') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الإلغاء مبيظهرش من أول لحظة، حتى لو المتصفح كتبه بنص تاني`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const alert = () => $('main [role=alert]')?.textContent || '', body = () => text('main'); const P = AbortController.prototype, abort = P.abort; P.abort = function () { return abort.call(this, new DOMException('The operation was cancelled', 'AbortError')) }; try { await remount(); if (alert()) return false; for (const i of [1, 0, 1]) { await click($$('main button')[i]); if (alert()) return false; await pass(50); if (alert()) return false } await pass(500); return !alert() && body().includes('7:00') } finally { P.abort = abort } } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`خطأ تاني من السيرفر، زي 503: بيظهر بنصه`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const alert = () => $('main [role=alert]')?.textContent || '', body = () => text('main'); exports('api').getSlots = () => Promise.reject(new Error('السيرفر رد بـ 503')); await click($$('main button')[2]); await pass(10); return alert().includes('503') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الطلبات القديمة اتلغت: طلب واحد بس شغال`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { inFlight } = exports('api'); await pass(200); await click($$('main button')[0]); await click($$('main button')[2]); await click($$('main button')[1]); return inFlight.length === 1 && inFlight[0] === 'طنطا' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "مسح الـ catch خالص: خطأ أسوان بقى «بيحمّل…» للأبد", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(() => {})
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch])

  const mine = result?.branch === branch ? result : null

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}` },
                  { why: "مفيش سؤال عن الاسم خالص: المقارنة بالفرع خبّت الرسالة، إلا أول ما الصفحة تفتح في StrictMode", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch])

  const mine = result?.branch === branch ? result : null

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}` },
                  { why: "بيقارن برسالة Chrome بالحرف: متصفح تاني، نص تاني", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (error.message !== 'signal is aborted without reason') setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch])

  const mine = result?.branch === branch ? result : null

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}` },
                  { why: "بيدوّر على aborted في الرسالة", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (!error.message.includes('aborted')) setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch])

  const mine = result?.branch === branch ? result : null

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}` },
                  { why: "بيعرض 500 بس: 503 بقت «بيحمّل…» للأبد", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (error.message.includes('500')) setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch])

  const mine = result?.branch === branch ? result : null

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}` },
                  { why: "شال الإلغاء: الطلبات القديمة بتكمّل", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (error.name !== 'AbortError') setResult({ branch, error: error.message })
      })
    return () => {
      setResult(null)
    }
  }, [branch])

  const mine = result?.branch === branch ? result : null

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}` },
                  { why: "لا مقارنة بالفرع ولا مسح: مواعيد القديم تحت العنوان الجديد", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (error.name !== 'AbortError') setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
    }
  }, [branch])

  const mine = result

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}` },
                  { why: "بيفلتر بالرسالة مش بالاسم، والمقارنة عمرها ما بتصح", code: R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (error.message !== 'AbortError') setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch])

  const mine = result

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (!controller.signal.aborted) setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch])

  const mine = result?.branch === branch ? result : null

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}`,
                  R`import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    let left = false
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (!left) setResult({ branch, error: error.message })
      })
    return () => {
      left = true
      controller.abort()
      setResult(null)
    }
  }, [branch])

  const mine = result?.branch === branch ? result : null

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useEffect, useState } from 'react'
import { getSlots } from './api'

export default function App() {
  const [branch, setBranch] = useState('بنها')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    getSlots(branch, { signal: controller.signal })
      .then(slots => setResult({ branch, slots }))
      .catch(error => {
        if (error.name !== 'AbortError') setResult({ branch, error: error.message })
      })
    return () => {
      controller.abort()
      setResult(null)
    }
  }, [branch])

  const mine = result?.branch === branch ? result : null

  return (
    <main>
      {['القاهرة', 'طنطا', 'أسوان'].map(b => <button key={b} onClick={() => setBranch(b)}>{b}</button>)}
      <h3>مواعيد {branch}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error}</p>}
      {mine?.slots && <p>{mine.slots.join('، ')}</p>}
    </main>
  )
}
//// api.js
const slots = { بنها: ['4:00'], القاهرة: ['5:00', '5:30'], طنطا: ['7:00', '7:30'] }
const delay = { بنها: 100, القاهرة: 1500, طنطا: 400, أسوان: 800 }
export const asked = []
export const inFlight = []

export function getSlots(branch, { signal } = {}) {
  asked.push(branch)
  inFlight.push(branch)
  const end = () => inFlight.splice(inFlight.indexOf(branch), 1)
  return new Promise((done, fail) => {
    const timer = setTimeout(() => {
      end()
      slots[branch] ? done(slots[branch]) : fail(new Error('السيرفر رد بـ 500'))
    }, delay[branch])
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      end()
      fail(signal.reason)
    })
  })
}
~~~

- الإلغاء بيوصل للـ [[catch]] زي أي فشل. اسمه [[AbortError]]، وده اللي بيفرّقه.
- المقارنة بالاسم مش بالرسالة: الرسالة نص بيتغير من متصفح لمتصفح.
- **الغلطة الشائعة:** [[.catch(() => {})]]. الرسالة اختفت، ومعاها خطأ أسوان: الشاشة «بيحمّل…» للأبد، والمستخدم مستني حاجة مش جاية.
- شرط [[result?.branch === branch]] هو اللي رجّع «بيحمّل…» مع كل فرع جديد. ولوحده مش كفاية: StrictMode بيلغي أول طلب لبنها، والرسالة بتظهر على بنها نفسها لحد ما الرد التاني يوصل.
- [[setResult(null)]] زيادة على المطلوب: ترجع لأسوان بعد خطأها، فتشوف «بيحمّل…» مش الخطأ القديم.` },
            { lvl: "تطبيق", t: R`**السيرفر وقع أول مرة:** الشاشة واقفة على «بيحمّل…» للأبد. اعرض الخطأ في عنصر [[role="alert"]]، وجنبه زرار «جرّب تاني» بيبعت طلب جديد. (من قسم ٣)`,
              done: R`الخطأ بيظهر، و«جرّب تاني» بترجّع «بيحمّل…» وبعدها الأسامي. ولو بدّلت لبكرة قبل ما الخطأ يوصل، أو بعد «جرّب تاني» على طول، مفيش حاجة من النهارده بتظهر على بكرة. ولو بدّلت بعد الخطأ ورجعت على طول: «بيحمّل…»، مش الخطأ القديم.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day).then(names => {
      if (!ignore) setResult({ day, names })
    })
    return () => {
      ignore = true
    }
  }, [day])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}`,
                checks: [
                  { say: R`الخطأ بيظهر برسالته، ومعاه «جرّب تاني»، ومفيش «بيحمّل»`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await pass(1000); return !!$('main [role=alert]') && text('main [role=alert]').includes('السيرفر مش بيرد') && $$('main button').some(b => b.textContent.includes('جرّب')) && !text('main').includes('بيحمّل') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`جرّب تاني: «بيحمّل…» والخطأ اختفى، وبعدها الأسامي، بطلب واحد زيادة`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { asked } = exports('api'); await pass(1000); await click($$('main button').find(b => b.textContent.includes('جرّب'))); if ($('main [role=alert]') || !text('main').includes('بيحمّل') || asked.length !== 2) return false; await pass(600); return $$('main li').map(l => l.textContent).join() === 'سلمى,كريم' && !text('main').includes('بيحمّل') && asked.length === 2 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بدّلت لبكرة قبل الفشل: الخطأ القديم مبيظهرش، ومنى بتظهر`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const tomorrow = () => !$('main [role=alert]') && $$('main li').map(l => l.textContent).join() === 'منى'; await pass(300); await click('main button'); await pass(300); if ($('main [role=alert]')) return false; await pass(250); if (!tomorrow()) return false; await pass(500); return tomorrow() } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`جرّب تاني وبعدها بكرة على طول: رد النهارده المتأخر مبيمسحش منى`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await pass(1000); const waiting = {}; exports('api').getWaiting = day => new Promise(done => { waiting[day] = done }); await click($$('main button').find(b => b.textContent.includes('جرّب'))); await click('main button'); if (!waiting['بكرة'] || !waiting['النهارده']) return false; waiting['بكرة'](['منى']); await pass(10); waiting['النهارده'](['سلمى']); await pass(10); return $$('main li').map(l => l.textContent).join() === 'منى' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بعد الخطأ بدّلت لبكرة ورجعت على طول: «بيحمّل…»، مش الخطأ القديم`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await pass(1000); await click('main button'); if ($('main [role=alert]')) return false; await pass(100); await click('main button'); if ($('main [role=alert]') || !text('main').includes('بيحمّل')) return false; await pass(600); return $$('main li').length === 2 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "الـ catch من غير ignore: خطأ النهارده بيمسح نتيجة بكرة", code: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [attempt, setAttempt] = useState(1)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        setResult({ day, error: error.message })
      })
    return () => {
      ignore = true
      setResult(null)
    }
  }, [day, attempt])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error} <button onClick={() => setAttempt(attempt + 1)}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}` },
                  { why: "الزرار بيطلب بنفسه من غير ignore: السباق رجع من باب تاني", code: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        if (!ignore) setResult({ day, error: error.message })
      })
    return () => {
      ignore = true
      setResult(null)
    }
  }, [day])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error} <button onClick={() => {
        setResult(null)
        getWaiting(day).then(names => setResult({ day, names })).catch(error => setResult({ day, error: error.message }))
      }}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}` },
                  { why: "الزرار بيزوّد attempt، والـ effect مش مربوط بيها", code: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [attempt, setAttempt] = useState(1)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        if (!ignore) setResult({ day, error: error.message })
      })
    return () => {
      ignore = true
      setResult(null)
    }
  }, [day])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error} <button onClick={() => setAttempt(attempt + 1)}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}` },
                  { why: "مفيش setResult(null): الخطأ لسه مكتوب والطلب شغال", code: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [attempt, setAttempt] = useState(1)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        if (!ignore) setResult({ day, error: error.message })
      })
    return () => {
      ignore = true
    }
  }, [day, attempt])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error} <button onClick={() => setAttempt(attempt + 1)}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}` },
                  { why: "المسح في الضغطة بس: بدّلت ورجعت، والخطأ القديم رجع معاك", code: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [attempt, setAttempt] = useState(1)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        if (!ignore) setResult({ day, error: error.message })
      })
    return () => {
      ignore = true
    }
  }, [day, attempt])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error} <button onClick={() => { setResult(null); setAttempt(attempt + 1) }}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}` },
                  { why: "الخطأ في state لوحدها من غير يوم: بيفضل بعد التبديل", code: R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [attempt, setAttempt] = useState(1)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        if (!ignore) setError(error.message)
      })
    return () => {
      ignore = true
      setResult(null)
    }
  }, [day, attempt])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && !error && <p>بيحمّل…</p>}
      {error && <p role="alert">{error} <button onClick={() => { setError(''); setAttempt(attempt + 1) }}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [attempt, setAttempt] = useState({})
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        if (!ignore) setResult({ day, error: error.message })
      })
    return () => {
      ignore = true
      setResult(null)
    }
  }, [day, attempt])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error} <button onClick={() => setAttempt({})}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}`,
                  R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [attempt, setAttempt] = useState(1)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, attempt, names })
      })
      .catch(error => {
        if (!ignore) setResult({ day, attempt, error: error.message })
      })
    return () => {
      ignore = true
      setResult(null)
    }
  }, [day, attempt])

  const mine = result?.day === day && result.attempt === attempt ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error} <button onClick={() => setAttempt(attempt + 1)}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}`,
                  R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [attempt, setAttempt] = useState(1)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        if (!ignore) setResult({ day, error: error.message })
      })
    return () => {
      ignore = true
    }
  }, [day, attempt])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => { setDay(day === 'النهارده' ? 'بكرة' : 'النهارده'); setResult(null) }}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error} <button onClick={() => { setResult(null); setAttempt(attempt + 1) }}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}`,
                  R`import { useEffect, useState } from 'react'
import { getWaiting } from './api'

function Waiting({ day }) {
  const [attempt, setAttempt] = useState(1)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        if (!ignore) setResult({ day, error: error.message })
      })
    return () => {
      ignore = true
    }
  }, [day, attempt])

  return (
    <>
      {!result && <p>بيحمّل…</p>}
      {result?.error && <p role="alert">{result.error} <button onClick={() => { setResult(null); setAttempt(attempt + 1) }}>جرّب تاني</button></p>}
      {result?.names && <ul>{result.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </>
  )
}

export default function App() {
  const [day, setDay] = useState('النهارده')
  const other = day === 'النهارده' ? 'بكرة' : 'النهارده'
  return (
    <main>
      <button onClick={() => setDay(other)}>{other}</button>
      <h3>حجوزات {day}</h3>
      <Waiting key={day} day={day} />
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useEffect, useState } from 'react'
import { getWaiting } from './api'

export default function App() {
  const [day, setDay] = useState('النهارده')
  const [attempt, setAttempt] = useState(1)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let ignore = false
    getWaiting(day)
      .then(names => {
        if (!ignore) setResult({ day, names })
      })
      .catch(error => {
        if (!ignore) setResult({ day, error: error.message })
      })
    return () => {
      ignore = true
      setResult(null)
    }
  }, [day, attempt])

  const mine = result?.day === day ? result : null

  return (
    <main>
      <button onClick={() => setDay(day === 'النهارده' ? 'بكرة' : 'النهارده')}>{day === 'النهارده' ? 'بكرة' : 'النهارده'}</button>
      <h3>حجوزات {day}</h3>
      {!mine && <p>بيحمّل…</p>}
      {mine?.error && <p role="alert">{mine.error} <button onClick={() => setAttempt(attempt + 1)}>جرّب تاني</button></p>}
      {mine?.names && <ul>{mine.names.map(n => <li key={n}>{n}</li>)}</ul>}
    </main>
  )
}
//// api.js
export const asked = []

// أول طلب بيفشل وبعد ٩٠٠ms، والباقي بينجح في ٥٠٠
export function getWaiting(day) {
  asked.push(day)
  const n = asked.length
  return new Promise((done, fail) => setTimeout(() => {
    if (n === 1) fail(new Error('السيرفر مش بيرد'))
    else done(day === 'النهارده' ? ['سلمى', 'كريم'] : ['منى'])
  }, n === 1 ? 900 : 500))
}
~~~

- الزرار مبيبعتش طلب بإيده: بيغيّر [[attempt]]، والـ effect هو اللي يبعت. كده مفيش غير مكان واحد بيطلب، ومعاه cleanup واحد. لو الزرار نادى [[getWaiting]] بنفسه، مفيش [[ignore]] بتوقّف رده: تدوس بكرة، ورد النهارده يمسحها.
- [[setResult(null)]] في الـ cleanup بتغطّي الحالتين: دوسة «جرّب تاني»، والتبديل والرجوع. لو حطيتها في الضغطة بس، ترجع للنهارده تلاقي الخطأ القديم والطلب الجديد لسه شغال.
- **الغلطة الشائعة:** [[error]] في state لوحدها. خطأ النهارده بيفضل معروض وإنت في بكرة. لما الخطأ جوه النتيجة ومعاها يومها، بيختفي لوحده.
- والـ [[catch]] محتاج [[ignore]] زي الـ [[then]] بالظبط: الفشل برضه ممكن يوصل متأخر.` },
            { lvl: "تحدي", t: R`**ثانية وخُمس بدل ٦٠٠ms:** كل طلب بياخد ٦٠٠ms، والمواعيد مستنية الدكتور من غير سبب. خلّيهم يطلعوا مع بعض. (من قسم ٥)`,
              done: R`الاتنين على الشاشة بعد حوالي ٦٠٠ms، وطلبين بس.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { getDoctor, getSlots } from './api'

export default function App() {
  const [doctor, setDoctor] = useState(null)
  const [slots, setSlots] = useState(null)

  useEffect(() => {
    let ignore = false
    getDoctor().then(name => {
      if (!ignore) setDoctor(name)
    })
    return () => {
      ignore = true
    }
  }, [])

  useEffect(() => {
    if (!doctor) return
    let ignore = false
    getSlots().then(list => {
      if (!ignore) setSlots(list)
    })
    return () => {
      ignore = true
    }
  }, [doctor])

  return (
    <main>
      <h3>{doctor ?? 'بيحمّل الدكتور…'}</h3>
      <p>{slots ? slots.join('، ') : 'بيحمّل المواعيد…'}</p>
    </main>
  )
}
//// api.js
export const asked = []
const answer = (name, value, ms) => {
  asked.push(name)
  console.log('طلب', name)
  return new Promise(done => setTimeout(() => done(value), ms))
}

export const getDoctor = () => answer('الدكتور', 'د. هالة', 600)
export const getSlots = () => answer('المواعيد', ['5:00', '5:30'], 600)`,
                checks: [
                  { say: R`بعد ٧٠٠ms: الدكتور والمواعيد ظاهرين`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await pass(700); return text('main h3').includes('هالة') && text('main p').includes('5:30') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الطلبين طلعوا مع بعض من أول لحظة، وطلبين بس`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { asked } = exports('api'); if (asked.length !== 2) return false; await pass(2000); return asked.length === 2 && asked.includes('الدكتور') && asked.includes('المواعيد') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`قبل الردود: «بيحمّل» في المكانين`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await pass(200); return text('main h3').includes('بيحمّل') && text('main p').includes('بيحمّل') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "await ورا await: لسه ورا بعض", code: R`import { useEffect, useState } from 'react'
import { getDoctor, getSlots } from './api'

export default function App() {
  const [doctor, setDoctor] = useState(null)
  const [slots, setSlots] = useState(null)

  useEffect(() => {
    let ignore = false
    async function load() {
      const name = await getDoctor()
      const list = await getSlots()
      if (ignore) return
      setDoctor(name)
      setSlots(list)
    }
    load()
    return () => {
      ignore = true
    }
  }, [])

  return (
    <main>
      <h3>{doctor ?? 'بيحمّل الدكتور…'}</h3>
      <p>{slots ? slots.join('، ') : 'بيحمّل المواعيد…'}</p>
    </main>
  )
}
//// api.js
export const asked = []
const answer = (name, value, ms) => {
  asked.push(name)
  console.log('طلب', name)
  return new Promise(done => setTimeout(() => done(value), ms))
}

export const getDoctor = () => answer('الدكتور', 'د. هالة', 600)
export const getSlots = () => answer('المواعيد', ['5:00', '5:30'], 600)` },
                  { why: "الطلبات وقت الرسم: كل رسمة طلبين جداد", code: R`import { useEffect, useState } from 'react'
import { getDoctor, getSlots } from './api'

export default function App() {
  const [doctor, setDoctor] = useState(null)
  const [slots, setSlots] = useState(null)

  if (!doctor) getDoctor().then(setDoctor)
  if (!slots) getSlots().then(setSlots)

  return (
    <main>
      <h3>{doctor ?? 'بيحمّل الدكتور…'}</h3>
      <p>{slots ? slots.join('، ') : 'بيحمّل المواعيد…'}</p>
    </main>
  )
}
//// api.js
export const asked = []
const answer = (name, value, ms) => {
  asked.push(name)
  console.log('طلب', name)
  return new Promise(done => setTimeout(() => done(value), ms))
}

export const getDoctor = () => answer('الدكتور', 'د. هالة', 600)
export const getSlots = () => answer('المواعيد', ['5:00', '5:30'], 600)` },
                  { why: "من غير array: كل رد بيبعت اتنين تاني", code: R`import { useEffect, useState } from 'react'
import { getDoctor, getSlots } from './api'

export default function App() {
  const [doctor, setDoctor] = useState(null)
  const [slots, setSlots] = useState(null)

  useEffect(() => {
    let ignore = false
    Promise.all([getDoctor(), getSlots()]).then(([name, list]) => {
      if (ignore) return
      setDoctor(name)
      setSlots(list)
    })
    return () => {
      ignore = true
    }
  })

  return (
    <main>
      <h3>{doctor ?? 'بيحمّل الدكتور…'}</h3>
      <p>{slots ? slots.join('، ') : 'بيحمّل المواعيد…'}</p>
    </main>
  )
}
//// api.js
export const asked = []
const answer = (name, value, ms) => {
  asked.push(name)
  console.log('طلب', name)
  return new Promise(done => setTimeout(() => done(value), ms))
}

export const getDoctor = () => answer('الدكتور', 'د. هالة', 600)
export const getSlots = () => answer('المواعيد', ['5:00', '5:30'], 600)` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { getDoctor, getSlots } from './api'

export default function App() {
  const [doctor, setDoctor] = useState(null)
  const [slots, setSlots] = useState(null)

  useEffect(() => {
    let ignore = false
    getDoctor().then(name => {
      if (!ignore) setDoctor(name)
    })
    return () => {
      ignore = true
    }
  }, [])

  useEffect(() => {
    let ignore = false
    getSlots().then(list => {
      if (!ignore) setSlots(list)
    })
    return () => {
      ignore = true
    }
  }, [])

  return (
    <main>
      <h3>{doctor ?? 'بيحمّل الدكتور…'}</h3>
      <p>{slots ? slots.join('، ') : 'بيحمّل المواعيد…'}</p>
    </main>
  )
}
//// api.js
export const asked = []
const answer = (name, value, ms) => {
  asked.push(name)
  console.log('طلب', name)
  return new Promise(done => setTimeout(() => done(value), ms))
}

export const getDoctor = () => answer('الدكتور', 'د. هالة', 600)
export const getSlots = () => answer('المواعيد', ['5:00', '5:30'], 600)`,
                  R`import { useEffect, useState } from 'react'
import { getDoctor, getSlots } from './api'

export default function App() {
  const [doctor, setDoctor] = useState(null)
  const [slots, setSlots] = useState(null)

  useEffect(() => {
    let ignore = false
    async function load() {
      const [name, list] = await Promise.all([getDoctor(), getSlots()])
      if (ignore) return
      setDoctor(name)
      setSlots(list)
    }
    load()
    return () => {
      ignore = true
    }
  }, [])

  return (
    <main>
      <h3>{doctor ?? 'بيحمّل الدكتور…'}</h3>
      <p>{slots ? slots.join('، ') : 'بيحمّل المواعيد…'}</p>
    </main>
  )
}
//// api.js
export const asked = []
const answer = (name, value, ms) => {
  asked.push(name)
  console.log('طلب', name)
  return new Promise(done => setTimeout(() => done(value), ms))
}

export const getDoctor = () => answer('الدكتور', 'د. هالة', 600)
export const getSlots = () => answer('المواعيد', ['5:00', '5:30'], 600)`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useEffect, useState } from 'react'
import { getDoctor, getSlots } from './api'

export default function App() {
  const [doctor, setDoctor] = useState(null)
  const [slots, setSlots] = useState(null)

  useEffect(() => {
    let ignore = false
    Promise.all([getDoctor(), getSlots()]).then(([name, list]) => {
      if (ignore) return
      setDoctor(name)
      setSlots(list)
    })
    return () => {
      ignore = true
    }
  }, [])

  return (
    <main>
      <h3>{doctor ?? 'بيحمّل الدكتور…'}</h3>
      <p>{slots ? slots.join('، ') : 'بيحمّل المواعيد…'}</p>
    </main>
  )
}
//// api.js
export const asked = []
const answer = (name, value, ms) => {
  asked.push(name)
  console.log('طلب', name)
  return new Promise(done => setTimeout(() => done(value), ms))
}

export const getDoctor = () => answer('الدكتور', 'د. هالة', 600)
export const getSlots = () => answer('المواعيد', ['5:00', '5:30'], 600)
~~~

- المواعيد مكانتش محتاجة اسم الدكتور. لو كانت محتاجة رقمه، الانتظار كان هيبقى ليه سبب.
- [[Promise.all]] بتستنى الاتنين، فبيظهروا مع بعض. لو عايز كل واحد يظهر أول ما يوصل، اعمل اتنين effects بـ [[[]]]، والاتنين هيطلعوا من أول لحظة برضه.
- **الغلطة الشائعة:** تلم الاتنين في دالة async واحدة وتكتب [[await]] ورا [[await]]. شكلها «مع بعض»، والتانية مستنية الأولى.` }
          ],
          sol: R`«بيحمّل…» للأبد. رد القاهرة كتب [[{ branch: 'القاهرة', … }]] فوق نتيجة طنطا، والشرط شاف إن النتيجة مش بتاعة طنطا. الشرط منع المواعيد الغلط، بس المواعيد الصح ضاعت. عشان كده الاتنين مع بعض: الـ cleanup يمنع القديم يكتب، والاسم يحسب «بيحمّل».`,
          ref: [{ t: "React: Fetching data with Effects", url: "https://react.dev/reference/react/useEffect#fetching-data-with-effects" }, { t: "React: alternatives to data fetching in Effects", url: "https://react.dev/learn/synchronizing-with-effects#what-are-good-alternatives-to-data-fetching-in-effects" }, { t: "MDN: AbortController", url: "https://developer.mozilla.org/en-US/docs/Web/API/AbortController" }]
        }
      ]
    }
]);
