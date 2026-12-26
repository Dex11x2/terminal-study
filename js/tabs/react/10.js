// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "مكونات تتعاد في أي مشروع",
      l: 1,
      n: "هتعمل components غيرك يستخدمها من غير ما يفتح ملفها: تابات، و modal، وحقول. شغالة بالكيبورد، ولو جزء وقع الباقي يكمّل.",
      pre: [{ to: "react/useContext", why: R`الأجزاء بتعرف الأب منه` }, { to: "react/useRef", why: R`تمسك عنصر في الصفحة` }, { to: "react/Vitest + Testing Library", why: R`هتختبر الكيبورد بـ role` }],
      goal: [
        R`تعمل component بأجزاء يترتبوا على مزاج اللي بيستخدمه، من غير props لكل حاجة.`,
        R`تخلي نفس الـ component يشتغل لوحده، أو تحت إيد الأب.`,
        R`تفتح modal المؤشر بيفضل جواه، وبيرجع لمكانه لما يقفل.`,
        R`تحصر الغلط في جزء صغير من الشاشة، وتدي المستخدم «حاول تاني».`,
        R`تعرض HTML جاي من برّه من غير ما يشتغل فيه كود.`
      ],
      projects: [
        { lvl: "صغير", dir: "faq-accordion", t: R`Accordion بيتحط في أي صفحة`,
          what: R`صفحة «قبل ما تيجي»: ٤ أسئلة، سؤال واحد بس مفتوح. وتحتها تفاصيل الفرع، ودي ينفع كلها تتفتح سوا. الاتنين من نفس [[Accordion]] و [[AccordionItem]]، والفرق كلمة [[single]]. ابنيهم على [[<details name>]]، من غير [[useState]] ولا كيبورد من عندك. المطلوب الصعب: فوق عدّاد «قريت 1 من 4»، فالـ component لازم يبلّغ إن سؤال اتفتح. من درس «compound components».`,
          done: R`افتح سؤالين ورا بعض: الأول قفل لوحده، والعدّاد 2. والمواعيد فضلت مفتوحة. وبالكيبورد: Tab و Enter.`,
          ext: R`زرار «اقفل الكل». الفتح والقفل دلوقتي عند المتصفح، فالزرار هيوصلهم إزاي: ref، ولا الـ state تطلع للأب؟ جرّب الاتنين وقارن.`,
          ready: R`الأسئلة:

~~~ts src/questions.ts
export const questions = [
  { id: 1, title: 'أقدر ألغي الحجز؟', answer: 'أيوه، لحد ساعتين قبل الميعاد.' },
  { id: 2, title: 'أجيب معايا إيه؟', answer: 'البطاقة، وآخر أشعة لو عندك.' },
  { id: 3, title: 'فيه جراج؟', answer: 'قدام الباب الخلفي، ومجاني أول ساعة.' },
  { id: 4, title: 'الدفع كاش بس؟', answer: 'كاش أو كارت.' },
]
~~~`,
          sol: R`**الشكل النهائي.** افتح كذا سؤال، وبص على العدّاد:

~~~react 640 App.tsx
import { useState } from 'react'
import { Accordion, AccordionItem } from './Accordion'
import { questions } from './questions'
import './App.css'

export default function App() {
  const [read, setRead] = useState<number[]>([])

  function handleOpen(id: number) {
    if (!read.includes(id)) setRead([...read, id])
  }

  return (
    <main className="page">
      <h1>قبل ما تيجي</h1>
      <p role="status">
        قريت {read.length} من {questions.length}
      </p>
      <Accordion single>
        {questions.map((q) => (
          <AccordionItem key={q.id} title={q.title} onOpen={() => handleOpen(q.id)}>
            <p>{q.answer}</p>
          </AccordionItem>
        ))}
      </Accordion>

      <h2>تفاصيل الفرع</h2>
      <Accordion>
        <AccordionItem title="المواعيد" defaultOpen>
          <p>من السبت للخميس، 10 الصبح لـ 9 بالليل.</p>
        </AccordionItem>
        <AccordionItem title="العنوان">
          <p>14 شارع النخيل، الدور التاني.</p>
        </AccordionItem>
      </Accordion>
    </main>
  )
}
//// Accordion.tsx
import { createContext, useContext, useId, type ReactNode } from 'react'

const NameContext = createContext<string | undefined>(undefined)

export function Accordion({ single = false, children }: { single?: boolean; children: ReactNode }) {
  const id = useId()
  return (
    <NameContext value={single ? id : undefined}>
      <div className="accordion">{children}</div>
    </NameContext>
  )
}

type ItemProps = { title: string; defaultOpen?: boolean; onOpen?: () => void; children: ReactNode }

export function AccordionItem({ title, defaultOpen = false, onOpen, children }: ItemProps) {
  const name = useContext(NameContext)

  return (
    <details
      name={name}
      open={defaultOpen}
      onToggle={(e) => {
        if (e.target === e.currentTarget && e.currentTarget.open) onOpen?.()
      }}
    >
      <summary>{title}</summary>
      <div className="answer">{children}</div>
    </details>
  )
}
//// questions.ts helper
export const questions = [
  { id: 1, title: 'أقدر ألغي الحجز؟', answer: 'أيوه، لحد ساعتين قبل الميعاد.' },
  { id: 2, title: 'أجيب معايا إيه؟', answer: 'البطاقة، وآخر أشعة لو عندك.' },
  { id: 3, title: 'فيه جراج؟', answer: 'قدام الباب الخلفي، ومجاني أول ساعة.' },
  { id: 4, title: 'الدفع كاش بس؟', answer: 'كاش أو كارت.' },
]
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page h2 { font-size: 19px; margin: 0; }
.page button, .page input, .page select { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page h2 { margin: 24px 0 10px; }
.accordion { display: grid; gap: 8px; }
.accordion details { border: 1px solid #e2d6b8; border-radius: 12px; background: #faf6ec; }
.accordion summary { display: flex; gap: 10px; align-items: center; padding: 12px 16px; font-weight: 700; cursor: pointer; border-radius: 12px; }
.accordion summary::-webkit-details-marker { display: none; }
.accordion summary::after { content: '+'; margin-inline-start: auto; font-size: 22px; line-height: 1; }
.accordion [open] > summary::after { content: '−'; }
.answer { padding: 0 16px 12px; }
.answer p { margin: 0; }
~~~

**ليه كده:**

- **[[name]] واحد = مجموعة واحدة.** المتصفح بيقفل القديم لما تفتح جديد من نفس الاسم. و [[undefined]] يعني من غير attribute، فكل واحد لوحده.
- **الاسم من [[useId]]:** حط اتنين [[<Accordion single>]] في نفس الصفحة، وكل واحد هيقفل بتوعه هو بس.
- **الاسم بيوصل بـ context،** فاللي بيستخدمه مبيكتبوش مع كل سؤال.
- **[[e.currentTarget.open]]:** [[onToggle]] بيشتغل في الفتح والقفل (قسم ٥ في الدرس). إحنا عايزين الفتح.
- **[[e.target === e.currentTarget]]:** في React الحدث ده بيطلع للأب. لو حد حط Accordion جوه إجابة، فتحه ميتحسبش على السؤال اللي برّه.
- **[[read]] فيها ids، مش رقم:** فتحت نفس السؤال ٣ مرات؟ اتحسب مرة.

**الغلطات اللي هتقابلك:** [[name="faq"]] ثابتة جوه الـ component: أول ما يتكرر، المجموعتين بيقفلوا بعض. و [[setRead(read + 1)]]: العدّاد بيعدّي الـ 4.

**اتجرّب** في Chrome مع StrictMode: سؤال واحد مفتوح دايمًا، والمواعيد مقفلتش، و Enter فتح من الكيبورد، ودوبل كليك فتح وقفل من غير ما يزوّد العدّاد. وعلى 320 من غير scroll بالعرض.` },
        { lvl: "صغير", dir: "form-field", t: R`حقل فورم: عنوان وغلط وتلميح`,
          what: R`فورم حجز فيه ٣ خانات، وكل خانة محتاجة نفس الحاجات: عنوان مربوط بيها، وتلميح، ورسالة غلط بلون. اعمل [[Field]] واحد بياخد [[label]] و [[hint]] و [[error]]، وأي prop تاني يروح للـ [[<input>]]. المطلوب الصعب: لو الفورم فيها غلط، المؤشر يروح لأول خانة غلط، يبقى الـ ref لازم تعدّي من [[Field]]. من درس «ref كـ prop».`,
          done: R`دوس «احجز» والخانات فاضية: رسالتين، والمؤشر في الاسم. اكتب الاسم: رسالته راحت. واكتب الموبايل بأرقام عربي: يتقبل.`,
          ext: R`[[SelectField]] لاختيار الفرع بنفس الشكل. الـ label والغلط هيتكرروا: إيه اللي تطلّعه في component، وإيه اللي يفضل؟`,
          ready: R`الفحص، دالة عادية من غير React:

~~~ts src/check.ts
export type Errors = { name?: string; phone?: string }

const toLatin = (text: string) => text.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))

export function check(name: string, phone: string): Errors {
  const errors: Errors = {}
  const digits = toLatin(phone).replace(/[\s-]/g, '')

  if (name.trim() === '') errors.name = 'اكتب الاسم'
  if (digits === '') errors.phone = 'اكتب الموبايل'
  else if (!/^01\d{9}$/.test(digits)) errors.phone = 'لازم 11 رقم ويبدأ بـ 01'

  return errors
}
~~~`,
          sol: R`**الشكل النهائي.** دوس «احجز» الأول، وبعدها املا:

~~~react 480 App.tsx
import { useRef, useState, type SubmitEvent } from 'react'
import { check, type Errors } from './check'
import Field from './Field'
import './App.css'

export default function App() {
  const [errors, setErrors] = useState<Errors>({})
  const [done, setDone] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name'))
    const found = check(name, String(data.get('phone')))

    setErrors(found)
    setDone(found.name || found.phone ? '' : 'اتحجز لـ ' + name.trim())
    if (found.name) nameRef.current?.focus()
    else if (found.phone) phoneRef.current?.focus()
  }

  return (
    <main className="page">
      <h1>حجز جديد</h1>
      <form noValidate onSubmit={handleSubmit}>
        <Field
          label="الاسم"
          name="name"
          autoComplete="name"
          error={errors.name}
          onChange={() => setErrors({ ...errors, name: undefined })}
          ref={nameRef}
        />
        <Field
          label="الموبايل"
          name="phone"
          type="tel"
          autoComplete="tel"
          hint="11 رقم، بيبدأ بـ 01"
          error={errors.phone}
          onChange={() => setErrors({ ...errors, phone: undefined })}
          ref={phoneRef}
        />
        <Field label="كود الخصم" name="code" hint="لو مش معاك سيبه" />
        <button className="strong">احجز</button>
      </form>
      <p role="status">{done}</p>
    </main>
  )
}
//// Field.tsx
import { useId, type ComponentProps } from 'react'

type FieldProps = ComponentProps<'input'> & { label: string; hint?: string; error?: string }

export default function Field({ label, hint, error, ...props }: FieldProps) {
  const id = useId()
  const note = error ?? hint

  return (
    <p className={error ? 'field wrong' : 'field'}>
      <label htmlFor={id}>{label}</label>
      <input
        {...props}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? id + '-note' : undefined}
      />
      {note && <span id={id + '-note'}>{note}</span>}
    </p>
  )
}
//// check.ts helper
export type Errors = { name?: string; phone?: string }

const toLatin = (text: string) => text.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))

export function check(name: string, phone: string): Errors {
  const errors: Errors = {}
  const digits = toLatin(phone).replace(/[\s-]/g, '')

  if (name.trim() === '') errors.name = 'اكتب الاسم'
  if (digits === '') errors.phone = 'اكتب الموبايل'
  else if (!/^01\d{9}$/.test(digits)) errors.phone = 'لازم 11 رقم ويبدأ بـ 01'

  return errors
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page h2 { font-size: 19px; margin: 0; }
.page button, .page input, .page select { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page form { display: grid; gap: 14px; }
.page form button { justify-self: start; }
.field { display: grid; gap: 4px; margin: 0; }
.field label { font-weight: 700; }
.field input { width: 100%; }
.field span { font-size: 15px; color: #55676e; }
.wrong input { border: 2px solid #b3261e; }
.wrong span { color: #b3261e; font-weight: 700; }
~~~

**ليه كده:**

- **[[ComponentProps<'input'>]]:** كل props الـ input، والـ [[ref]] معاهم. فـ [[type]] و [[autoComplete]] و [[onChange]] شغالين من غير ما تكتبهم واحد واحد.
- **[[{...props}]] الأول، وبعدها [[id]] و [[aria-…]]:** اللي بعد بيكسب، فمحدش يكسر الربط بالغلط.
- **[[aria-describedby]]:** قارئ الشاشة بيقول الغلط لما المؤشر يدخل الخانة. و [[aria-invalid]] بيقول إنها غلط، مش اللون بس.
- **الغلط بيمسح التلميح:** سطر واحد في نفس المكان، ونفس الـ id.
- **الخانات uncontrolled:** القيم بتتقرا مرة، وقت الإرسال، بـ [[FormData]]. الـ state للغلطات بس.
- **[[noValidate]]:** من غيرها، لو حطيت [[required]]، رسالة المتصفح هتسبق رسالتك.

**الغلطات اللي هتقابلك:** [[id={label}]]: خانتين «الاسم» في صفحة واحدة، والدوسة على التاني بتروح للأول. و [[{...props}]] في الآخر مع [[aria-describedby]] من برّه: الغلط بيختفي من قارئ الشاشة.

**اتجرّب** في Chrome: Enter وصّل لأول خانة غلط، والرسالة راحت مع أول حرف، و [[٠١٠٠ ١٢٣ ٤٥٦٧]] اتقبلت، واسم من ٤٠ حرف على 320 من غير scroll.` },
        { lvl: "متوسط", dir: "confirm-dialog", t: R`«متأكد؟» قبل ما الحجز يتلغي`,
          what: R`قايمة حجوزات، وكل واحد له «الغي». الدوسة بتفتح [[<dialog>]] مكتوب فيه اسم صاحب الحجز وميعاده، وزرارين. اعمل [[Dialog]] عام ([[open]] و [[onClose]] و [[title]] و [[children]])، والتأكيد فوقيه. المطلوب الصعب: المؤشر. قفلت من غير إلغاء؟ يرجع للزرار اللي فتحت منه. لغيت؟ الزرار ده اختفى، فيروح فين؟ من درس «dialog».`,
          done: R`بالكيبورد بس: افتح، و Esc، والمؤشر رجع. افتح تاني، ولغي: الرسالة ظهرت، والمؤشر على العنوان. و ٤ اختبارات خضرا.`,
          ext: R`الإلغاء بيروح لسيرفر وممكن يفشل. الـ dialog يفضل مفتوح ويقول السبب، والزرار يتقفل وهو بيبعت، و Esc كمان ([[closedby]]). مين اللي هيمسك [[isPending]]: [[Dialog]] ولا [[App]]؟`,
          ready: R`الحجوزات:

~~~ts src/bookings.ts
export const firstBookings = [
  { id: 1, name: 'سلمى حسن', time: '4:00' },
  { id: 2, name: 'كريم علي', time: '4:30' },
  { id: 3, name: 'منى فؤاد', time: '5:15' },
]
~~~`,
          sol: R`**الشكل النهائي.** الغي حجز، وجرّب Esc:

~~~react 420 App.tsx
import { useRef, useState } from 'react'
import { firstBookings } from './bookings'
import Dialog from './Dialog'
import './App.css'

export default function App() {
  const [bookings, setBookings] = useState(firstBookings)
  const [asked, setAsked] = useState(firstBookings[0])
  const [isAsking, setIsAsking] = useState(false)
  const [message, setMessage] = useState('')
  const titleRef = useRef<HTMLHeadingElement>(null)

  function handleConfirm() {
    setBookings((list) => list.filter((b) => b.id !== asked.id))
    setMessage('اتلغى حجز ' + asked.name)
    setIsAsking(false)
  }

  function handleClose() {
    setIsAsking(false)
    if (!bookings.includes(asked)) titleRef.current?.focus()
  }

  return (
    <main className="page">
      <h1 ref={titleRef} tabIndex={-1}>
        حجوزات بكرة ({bookings.length})
      </h1>
      <p role="status">{message}</p>
      <ul className="list">
        {bookings.map((b) => (
          <li key={b.id}>
            <strong>{b.name}</strong> <span>{b.time}</span>
            <button
              aria-label={'الغي حجز ' + b.name}
              onClick={() => {
                setAsked(b)
                setIsAsking(true)
              }}
            >
              الغي
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={isAsking} onClose={handleClose} title={'نلغي حجز ' + asked.name + '؟'}>
        <p>ميعاد {asked.time} هيبقى متاح لحد تاني، ومش هترجّعه.</p>
        <div className="tools">
          <button type="button" onClick={() => setIsAsking(false)}>
            سيبه
          </button>
          <button type="button" className="danger" onClick={handleConfirm}>
            الغي الحجز
          </button>
        </div>
      </Dialog>
    </main>
  )
}
//// Dialog.tsx
import { useEffect, useRef, type ReactNode, type SyntheticEvent } from 'react'

type DialogProps = { open: boolean; onClose: () => void; title: string; children: ReactNode }

export default function Dialog({ open, onClose, title, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])

  function handleClose(e: SyntheticEvent<HTMLDialogElement>) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <dialog ref={ref} className="dialog" aria-label={title} onClose={handleClose}>
      <h2>{title}</h2>
      {children}
    </dialog>
  )
}
//// bookings.ts helper
export const firstBookings = [
  { id: 1, name: 'سلمى حسن', time: '4:00' },
  { id: 2, name: 'كريم علي', time: '4:30' },
  { id: 3, name: 'منى فؤاد', time: '5:15' },
]
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page h2 { font-size: 19px; margin: 0; }
.page button, .page input, .page select { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page h1:focus { outline: none; }
.page [role='status'] { min-height: 26px; margin: 0 0 10px; color: #2f6b3a; font-weight: 700; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.list li { display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; border: 1px solid #e2d6b8; border-radius: 12px; padding: 10px 14px; background: #faf6ec; }
.list button { margin-inline-start: auto; }
.dialog { box-sizing: border-box; width: min(420px, calc(100vw - 32px)); border: 0; border-radius: 16px; padding: 20px; color: inherit; background: #fff; box-shadow: 0 20px 60px rgb(0 0 0 / 0.35); }
.dialog::backdrop { background: rgb(23 50 58 / 0.55); }
.dialog .tools { display: flex; flex-wrap: wrap; gap: 10px; margin: 18px 0 0; }
.page .danger { background: #b3261e; border-color: #b3261e; color: #fff; }
~~~

**الاختبارات.** الأدوات نزلت في «ابدأ إزاي». حط [[vite.config.ts]] و [["test": "vitest"]] زي قسم ١ من درس «Vitest + Testing Library». و [[src/test/setup.ts]] زوّد عليه الـ dialog:

~~~ts src/test/setup.ts
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(cleanup)

HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}

HTMLDialogElement.prototype.close = function () {
  if (!this.open) return
  this.open = false
  this.dispatchEvent(new Event('close'))
}
~~~

~~~tsx src/App.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from './App'

async function ask(name: string) {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'الغي حجز ' + name }))
  expect(screen.getByRole('dialog', { name: 'نلغي حجز ' + name + '؟' })).toBeVisible()
  return user
}

it('بيسأل باسم صاحب الحجز وميعاده', async () => {
  await ask('كريم علي')

  expect(screen.getByRole('dialog')).toHaveTextContent('4:30')
})

it('«سيبه» بيقفل، والحجز مكانه', async () => {
  const user = await ask('كريم علي')

  await user.click(screen.getByRole('button', { name: 'سيبه' }))

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(screen.getByText('كريم علي')).toBeVisible()
})

it('التأكيد بيلغي الحجز ده بس، حتى بدوستين', async () => {
  const user = await ask('كريم علي')

  await user.dblClick(screen.getByRole('button', { name: 'الغي الحجز' }))

  expect(screen.queryByText('كريم علي')).not.toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(screen.getByRole('status')).toHaveTextContent('اتلغى حجز كريم علي')
})

it('بعد الإلغاء المؤشر على العنوان', async () => {
  const user = await ask('سلمى حسن')

  await user.click(screen.getByRole('button', { name: 'الغي الحجز' }))

  expect(screen.getByRole('heading', { name: 'حجوزات بكرة (2)' })).toHaveFocus()
})
~~~

~~~powershell
npm test -- --run
~~~

لازم تشوف [[4 passed]].

**ليه كده:**

- **[[<Dialog>]] مرسوم دايمًا، و [[open]] بتفتحه:** لو كتبت [[{isAsking && <Dialog />}]]، العنصر بيتشال قبل ما المتصفح يرجّع المؤشر.
- **[[asked]] لوحدها، و [[isAsking]] لوحدها:** بعد القفل [[asked]] لسه فيها الحجز، فالكلام مبيختفيش من الـ dialog وهو بيقفل. وبتقولنا هو اتلغى ولا لأ.
- **[[if (!bookings.includes(asked))]]:** الحجز راح، وزراره راح معاه. من غير السطر ده المؤشر بيضيع، واللي على الكيبورد يبدأ الصفحة من أولها. و [[tabIndex={-1}]] بتخلي العنوان ياخد المؤشر بالكود بس.
- **[[type="button"]] على زراير السؤال:** لو حد حط الـ [[<Dialog>]] جوه [[<form>]]، «سيبه» متبعتهاش.
- **[[e.target === e.currentTarget]] في [[Dialog]]:** لو حطيت جواه dialog تاني، قفلته متقفلش الكبير (قسم ٤ في الدرس).
- **«سيبه» الأول:** [[showModal]] بيحط المؤشر على أول زرار، فـ Enter بالغلط مبيلغيش.
- **[[filter]] بالـ id:** دوبل كليك بيشيل نفس الحجز، مش اللي بعده.

**الغلطات اللي هتقابلك:** من غير [[onClose]]: تقفل بـ Esc، و [[isAsking]] لسه [[true]]، فالدوسة الجاية مبتفتحش. و [[confirm('متأكد؟')]]: بيوقّف الصفحة كلها، وشكله مش في إيدك.

**اتجرّب.** الاختبارات ٤ من ٤، وكل واحد وقع لما كسرنا اللي بيحرسه. و Tab و Esc ورجوع المؤشر في Chrome بالكيبورد، لأن [[jsdom]] مبيعملهمش. ومن 320 لـ 1000 من غير scroll بالعرض.` },
        { lvl: "متوسط", dir: "branch-tabs", t: R`تابات الفروع، وفرع بياناته ناقصة`,
          what: R`طابور كل فرع في تاب. الرد وصل من السيرفر، وفرع الواحة من غير دكتور. اعمل [[Tabs]] بأجزاءها، controlled: [[value]] و [[onValueChange]]، عشان زرار «أزحم فرع» اللي برّه يفتح تاب. المطلوب الصعب: الكيبورد في صفحة عربي، والفرع البايظ ميوقّعش الباقي. من دروس «compound components» و«controlled ولا uncontrolled API» و«ErrorBoundary».`,
          done: R`بالسهم الشمال: النخيل، الواحة، الورد، وترجع للنخيل. والواحة فيها رسالة، والباقي شغال. ونادي مريض، وروح لفرع تاني وارجع: العدد زي ما سبته. و ٣ اختبارات خضرا.`,
          ext: R`الفرع المفتوح يتكتب في الـ URL: [[?branch=ward]]. [[Tabs]] هتتغير فيها إيه؟ لو الإجابة «ولا حاجة»، فالـ API بتاعك صح.`,
          ready: R`رد السيرفر، زي ما وصل:

~~~ts src/branches.ts
export type Branch = { id: string; name: string; doctor: { name: string }; queue: string[] }

const reply = $__bt[
  { "id": "nakheel", "name": "النخيل", "doctor": { "name": "د. سلمى" }, "queue": ["كريم", "منى"] },
  { "id": "waha", "name": "الواحة", "doctor": null, "queue": ["هالة"] },
  { "id": "ward", "name": "الورد", "doctor": { "name": "د. عمر" }, "queue": ["ليلى", "يوسف", "نور", "آدم"] }
]$__bt

export const branches: Branch[] = JSON.parse(reply)
~~~`,
          sol: R`**الشكل النهائي.** دوس على تاب، وكمّل بالأسهم، وافتح الواحة. السطر الأحمر في الـ Console متوقع: React بتكتب الغلط حتى لو الـ boundary مسكه:

~~~react 430 App.tsx
import { useState } from 'react'
import BranchPanel from './BranchPanel'
import { branches } from './branches'
import ErrorBoundary from './ErrorBoundary'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'
import './App.css'

const busiest = branches.reduce((a, b) => (b.queue.length > a.queue.length ? b : a))

export default function App() {
  const [branchId, setBranchId] = useState(branches[0].id)

  return (
    <main className="page">
      <h1>طابور الفروع</h1>
      <p>
        <button onClick={() => setBranchId(busiest.id)}>أزحم فرع: {busiest.name}</button>
      </p>
      <Tabs value={branchId} onValueChange={setBranchId}>
        <TabList label="الفروع">
          {branches.map((b) => (
            <Tab key={b.id} value={b.id}>
              {b.name}
            </Tab>
          ))}
        </TabList>
        {branches.map((b) => (
          <TabPanel key={b.id} value={b.id}>
            <ErrorBoundary fallback={<p>بيانات {b.name} مش كاملة. الباقي شغال.</p>}>
              <BranchPanel branch={b} />
            </ErrorBoundary>
          </TabPanel>
        ))}
      </Tabs>
    </main>
  )
}
//// Tabs.tsx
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
    if (e.altKey || e.ctrlKey || e.metaKey) return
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
//// BranchPanel.tsx
import { useState } from 'react'
import type { Branch } from './branches'

export default function BranchPanel({ branch }: { branch: Branch }) {
  const [called, setCalled] = useState(0)
  const waiting = branch.queue.slice(called)
  const isEmpty = waiting.length === 0

  function handleCall() {
    if (!isEmpty) setCalled(called + 1)
  }

  return (
    <>
      <p>
        المستنيين: {waiting.length}. الدكتور: {branch.doctor.name}
      </p>
      <button className="strong" aria-disabled={isEmpty} onClick={handleCall}>
        نادي اللي بعده
      </button>
      <ol>
        {waiting.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ol>
    </>
  )
}
//// ErrorBoundary.tsx
import { Component, type ReactNode } from 'react'

type Props = { fallback: ReactNode; children: ReactNode }

export default class ErrorBoundary extends Component<Props, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}
//// branches.ts helper
export type Branch = { id: string; name: string; doctor: { name: string }; queue: string[] }

const reply = $__bt[
  { "id": "nakheel", "name": "النخيل", "doctor": { "name": "د. سلمى" }, "queue": ["كريم", "منى"] },
  { "id": "waha", "name": "الواحة", "doctor": null, "queue": ["هالة"] },
  { "id": "ward", "name": "الورد", "doctor": { "name": "د. عمر" }, "queue": ["ليلى", "يوسف", "نور", "آدم"] }
]$__bt

export const branches: Branch[] = JSON.parse(reply)
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page h2 { font-size: 19px; margin: 0; }
.page button, .page input, .page select { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.tabs { display: flex; flex-wrap: wrap; gap: 6px; }
.page [aria-selected='true'] { background: #17323a; border-color: #17323a; color: #fff; }
.panel { margin-top: 12px; border: 1px solid #e2d6b8; border-radius: 12px; padding: 14px 18px; background: #faf6ec; }
.panel p { margin: 0 0 10px; }
.panel [aria-disabled='true'] { opacity: 0.5; cursor: default; }
.panel ol { margin: 12px 0 0; padding-inline-start: 22px; }
~~~

**الاختبارات،** بإعداد درس «Vitest + Testing Library» زي ما هو:

~~~tsx src/App.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'
import App from './App'

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  document.documentElement.dir = 'rtl'
})

const panel = (name: string) => screen.getByRole('tabpanel', { name })

it('الأسهم بتلف في اتجاه الصفحة، و Home و End', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('tab', { name: 'النخيل' }))
  await user.keyboard('{ArrowRight}')
  expect(screen.getByRole('tab', { name: 'الورد' })).toHaveFocus()

  await user.keyboard('{ArrowLeft}')
  expect(panel('النخيل')).toHaveTextContent('د. سلمى')

  await user.keyboard('{End}')
  expect(panel('الورد')).toHaveTextContent('المستنيين: 4')

  await user.keyboard('{Home}')
  expect(panel('النخيل')).toBeVisible()
})

it('فرع بياناته ناقصة مبيوقّعش الباقي', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('tab', { name: 'الواحة' }))
  expect(panel('الواحة')).toHaveTextContent('بيانات الواحة مش كاملة')

  await user.click(screen.getByRole('tab', { name: 'الورد' }))
  expect(panel('الورد')).toHaveTextContent('د. عمر')
})

it('الزرار اللي برّه بيفتح التاب، والنداء بيفضل محفوظ', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'نادي اللي بعده' }))
  await user.click(screen.getByRole('button', { name: 'أزحم فرع: الورد' }))
  expect(panel('الورد')).toBeVisible()

  await user.click(screen.getByRole('tab', { name: 'النخيل' }))
  expect(panel('النخيل')).toHaveTextContent('المستنيين: 1')
})
~~~

شغّلها بـ [[npm test -- --run]]. لازم تشوف [[3 passed]].

**ليه كده:**

- **controlled بس:** [[App]] محتاجة تفتح تاب من برّه، فالـ state عندها. مفيش [[defaultValue]] محدش هيستخدمه.
- **كل الـ panels مرسومين، والمقفول [[hidden]]:** عشان كده النداء محفوظ لما تسيب الفرع وترجع.
- **boundary لكل فرع:** الواحة وقعت لوحدها. لو boundary واحد حوالين [[Tabs]]، التابات كلها كانت راحت.
- **الـ boundary جوه [[TabPanel]]،** مش حواليه. الـ panel نفسه لازم يفضل، لأن [[aria-controls]] بيشاور عليه.
- **[[getComputedStyle(…).direction]]:** «الشمال» يعني «اللي بعده» في العربي، والعكس في الإنجليزي. نفس الـ component شغال في الاتنين.
- **TypeScript مقالش حاجة:** النوع بيقول الدكتور موجود، بس [[JSON.parse]] بترجّع [[any]]، فمحدش فحص الرد. الـ boundary هو اللي لحقك.
- **[[idOf]] و [[type="button"]]:** الـ id فاضل صح لو اسم الفرع فيه مسافة، والتابات متبعتش فورم لو اتحطت جواها.
- **الـ [[useEffect]] في [[TabList]]:** فرع اتشال من القايمة وهو مفتوح؟ من غيره مفيش تاب مختار، وزرار Tab مش هيوصل للتابات.
- **[[aria-disabled]] مش [[disabled]] على «نادي»:** آخر مريض اتنادى، والمؤشر على الزرار. [[disabled]] كانت هترميه على [[<body>]]، واللي على الكيبورد يبدأ من أول الصفحة. فالزرار بيفضل، وشكله باهت، والدالة هي اللي بترجع من غير ما تعمل حاجة.
- **زرار «نادي» فوق القايمة:** تحتها، كان بيطلع سطر مع كل نداء، والدوسة التانية تروح في الهوا.

**الغلطات اللي هتقابلك:** [[ArrowRight]] يعني [[i + 1]] من غير ما تبص على الاتجاه: بيمشي عكس العين. و [[{value === tab && children}]]: كل زيارة بتبدأ العدد من الأول.

**اتجرّب.** الاختبارات ٣ من ٣، وكل كسر وقّع اللي بيحرسه. وفي Chrome بالكيبورد: الأسهم و Home و End، و Tab من التاب للـ panel للزرار، وآخر نداء ساب المؤشر على الزرار. وجوه فورم متبعتتش، ولما شلنا الفرع المفتوح اتفتح أول واحد. ومن 320 لـ 1000 من غير scroll بالعرض.` },
        { lvl: "فكرة", dir: "doctor-combobox", t: R`Combobox: اكتب، واختار بالأسهم`,
          what: R`خانة «الدكتور»: تكتب «احمد» وتلاقي «أحمد»، وتنزل بالأسهم، و Enter بيختار، و Esc بيرجّع اللي كان. والماوس شغال برضه. الفرق عن التابات: المؤشر بيفضل في الخانة، والاختيار الحالي بيتقال بـ [[aria-activedescendant]]. ابدأ من صفحة [Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) في APG، دليل W3C، وقرّر: إيه controlled، وإيه جوه؟`,
          done: R`من غير ماوس: اكتب «سلم»، و Enter، وشوف «هنحجزلك مع د. سلمى حسن». افتح تاني، واكتب أي كلام، و Tab: الاسم رجع.`,
          ext: R`الدكاترة من السيرفر، والبحث هناك. الرد ممكن يتأخر أو يوصل متلخبط. أو اختيار أكتر من دكتور. وبعدها قارن بمكتبة جاهزة زي React Aria: إيه اللي نسيته؟`,
          ready: R`الدكاترة:

~~~ts src/doctors.ts
const names = [
  'د. سلمى حسن',
  'د. كريم علي',
  'د. منى فؤاد',
  'د. أحمد رؤوف',
  'د. هالة سمير',
  'د. يوسف عادل',
  'د. ليلى نبيل',
  'د. آدم شريف',
  'د. نور وائل',
  'د. سلوى أنور',
]

export const doctors = names.map((name, i) => ({ id: 'd' + (i + 1), name }))
~~~`,
          sol: R`**الشكل النهائي.** اكتب «احمد»، أو دوس وانزل بالأسهم:

~~~react 480 App.tsx
import { useState } from 'react'
import Combobox from './Combobox'
import { doctors } from './doctors'
import './App.css'

export default function App() {
  const [doctor, setDoctor] = useState<{ id: string; name: string } | null>(null)

  return (
    <main className="page">
      <h1>حجز كشف</h1>
      <Combobox label="الدكتور" options={doctors} value={doctor} onValueChange={setDoctor} />
      <p>{doctor ? 'هنحجزلك مع ' + doctor.name : 'اختار الدكتور الأول'}</p>
    </main>
  )
}
//// Combobox.tsx
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { matches } from './search'

type Option = { id: string; name: string }
type ComboboxProps = { label: string; options: Option[]; value: Option | null; onValueChange: (value: Option) => void }

export default function Combobox({ label, options, value, onValueChange }: ComboboxProps) {
  const id = useId()
  const [typed, setTyped] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLUListElement>(null)

  const text = typed ?? value?.name ?? ''
  const shown = typed === null ? options : options.filter((o) => matches(o.name, typed))
  const isListed = isOpen && shown.length > 0
  const current = Math.min(active, shown.length - 1)
  const chosen = Math.max(
    options.findIndex((o) => o.id === value?.id),
    0,
  )
  const optionId = (option: Option) => id + '-' + encodeURIComponent(option.id)

  useEffect(() => {
    if (isListed) listRef.current?.children[current]?.scrollIntoView({ block: 'nearest' })
  }, [isListed, current])

  function close() {
    setIsOpen(false)
    setTyped(null)
  }

  function pick(option: Option) {
    onValueChange(option)
    close()
  }

  function open(at: number) {
    setIsOpen(true)
    setActive(at)
  }

  function handleKeyDown(e: KeyboardEvent) {
    const isArrow = e.key === 'ArrowDown' || e.key === 'ArrowUp'
    if (isArrow) e.preventDefault()

    if (!isListed) {
      if (isArrow) open(chosen)
      else if (e.key === 'Escape') close()
      return
    }
    if (isArrow) setActive((current + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length)
    if (e.key === 'Escape') close()
    if (e.key === 'Enter') {
      e.preventDefault()
      pick(shown[current])
    }
  }

  return (
    <div className="combobox">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        role="combobox"
        autoComplete="off"
        aria-expanded={isListed}
        aria-controls={id + '-list'}
        aria-autocomplete="list"
        aria-activedescendant={isListed ? optionId(shown[current]) : undefined}
        value={text}
        onChange={(e) => {
          setTyped(e.target.value)
          open(0)
        }}
        onClick={() => {
          if (!isOpen) open(chosen)
        }}
        onKeyDown={handleKeyDown}
        onBlur={close}
      />
      <ul ref={listRef} id={id + '-list'} role="listbox" aria-label={label} hidden={!isListed}>
        {shown.map((o, i) => (
          <li
            key={o.id}
            id={optionId(o)}
            role="option"
            aria-selected={i === current}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => pick(o)}
          >
            {o.name}
          </li>
        ))}
      </ul>
      <p role="status">{isOpen && typed !== null && shown.length === 0 ? 'مفيش دكتور بالاسم ده' : ''}</p>
    </div>
  )
}
//// search.ts
const simple = (text: string) =>
  text
    .replace(/[\u064B-\u0652]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim()

export const matches = (name: string, typed: string) => simple(name).includes(simple(typed))
//// doctors.ts helper
const names = [
  'د. سلمى حسن',
  'د. كريم علي',
  'د. منى فؤاد',
  'د. أحمد رؤوف',
  'د. هالة سمير',
  'د. يوسف عادل',
  'د. ليلى نبيل',
  'د. آدم شريف',
  'د. نور وائل',
  'د. سلوى أنور',
]

export const doctors = names.map((name, i) => ({ id: 'd' + (i + 1), name }))
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 640px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page h2 { font-size: 19px; margin: 0; }
.page button, .page input, .page select { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page { min-height: 420px; }
.combobox { position: relative; display: grid; gap: 4px; }
.combobox label { font-weight: 700; }
.combobox ul { position: absolute; inset: 72px 0 auto; z-index: 1; box-sizing: border-box; max-height: 190px; overflow: auto; margin: 0; padding: 4px; list-style: none; border: 1px solid #b9a77f; border-radius: 10px; background: #fff; box-shadow: 0 10px 30px rgb(0 0 0 / 0.15); }
.combobox ul[hidden] { display: none; }
.combobox li { padding: 6px 12px; border-radius: 8px; cursor: pointer; }
.combobox [aria-selected='true'] { background: #17323a; color: #fff; }
.combobox [role='status'] { margin: 0; min-height: 26px; color: #b3261e; }
~~~

**ليه كده:**

- **[[value]] controlled، والباقي جوه:** [[App]] يهمها الدكتور اللي اتختار. المكتوب والمفتوح والسطر الحالي شغل الخانة.
- **[[typed]] بـ [[null]] يعني «محدش بيكتب»:** الخانة بتعرض الاسم المختار. و [[close]] بترجّعها [[null]]، فأي كلام نص نص بيختفي مع Esc و Tab.
- **[[aria-activedescendant]]:** المؤشر في الخانة عشان تكمّل كتابة، وقارئ الشاشة بيقول السطر اللي وصلتله.
- **[[onMouseDown]] مع [[preventDefault]]:** الدوسة على سطر كانت هتسحب المؤشر، فـ [[onBlur]] يقفل القايمة قبل ما الـ click يوصل.
- **[[scrollIntoView]] في effect:** السطر الحالي ممكن يكون تحت، والقايمة ليها scroll.
- **[[open(chosen)]] و [[open(0)]]:** فتحت بالدوسة أو بالسهم؟ بيبدأ من الدكتور المختار، فـ Enter بالغلط ميغيّرهوش. كتبت حرف؟ من أول القايمة.
- **[[current]] مش [[active]]:** الـ [[options]] جاية من الأب، وممكن تقصر والقايمة مفتوحة. [[Math.min]] بيخلّي السطر الحالي موجود دايمًا.
- **الاختيار إجباري:** تمسح الخانة وتخرج، الاسم بيرجع. عايزه اختياري؟ في [[close]]: لو [[typed === '']]، نادي [[onValueChange(null)]]، ووسّع نوعها لـ [[Option | null]].
- **[[simple]]:** بتوحّد أ إ آ، و ى ي، و ة ه، وتشيل التشكيل. من الناحيتين: الاسم والمكتوب.

**امتى متستخدموش:** ٥ اختيارات؟ [[<select>]] أسرع، وشغال على الموبايل بشكل النظام.

**الغلطات اللي هتقابلك:** Enter من غير [[preventDefault]]: جوه فورم، بيختار ويبعت الفورم سوا. و [[shown[active]]] من غير [[current]]: القايمة قصرت، والسطر رقم 5 مبقاش موجود، فبقت [[undefined]] والصفحة بتقع.

**اتجرّب** في Chrome بالكيبورد وبالماوس: السهم لفّ من الأول للآخر والسطر باين، و Esc و Tab رجّعوا الاسم، والدوسة بالماوس سابت المؤشر في الخانة. و «زز» قالت «مفيش دكتور بالاسم ده». وعلى 320 من غير scroll بالعرض.` }
      ],
      items: [
        {
          cmd: "compound components",
          title: "Tabs و Accordion و Select: أجزاء بتشتغل مع بعض من غير props كتير",
          learn: R`تكتب component من أجزاء بتتفاهم مع بعض، واللي بيستخدمه يرتّبها زي ما هو عايز. وتخلّيه يشتغل من الكيبورد، ويقول الغلطة بالاسم لو جزء اتحط برّه مكانه.`,
          out: R`تابات بتتنقل بالأسهم في صفحة عربي، واختبار بيستخدمها زي إنسان.`,
          pre: [{ to: "react/useContext", why: R`الأجزاء بتقرا من الأب بـ context` }, { to: "react/useId", why: R`كل تاب مربوط بالمحتوى بتاعه بـ id` }, { to: "react/queries", why: R`الاختبار بيدوّر بالـ role` }],
          desc: R`الـ compound component أب ماسك state، وأجزاء بتقراها منه بـ context: [[<Tabs>]] و [[<Tab>]] و [[<TabPanel>]]. اللي بيستخدمهم بيكتب JSX عادي ويرتّب الأجزاء بنفسه، زي [[<select>]] و [[<option>]].`,
          example: R`import { createContext, useContext, useState } from 'react'

const Picker = createContext(null)

function TimePicker({ children }) {
  const [picked, setPicked] = useState(null)
  return <Picker value={{ picked, setPicked }}>{children}</Picker>
}

function Time({ value }) {
  const { picked, setPicked } = useContext(Picker)
  return <button type="button" aria-pressed={picked === value} onClick={() => setPicked(value)}>{value}</button>
}

function PickedTime() {
  const { picked } = useContext(Picker)
  return <strong>{picked ?? 'لسه'}</strong>
}

export default function App() {
  return (
    <main>
      <TimePicker>
        <h3>ميعادك: <PickedTime /></h3>
        <Time value="10:00" /> <Time value="10:30" />
        <p>بعد الضهر</p>
        <Time value="4:00" />
      </TimePicker>
    </main>
  )
}`,
          try: R`كرّر [[<TimePicker>]] كله مرتين تحت بعض، واختار من كل واحد. وبعدها انقل [[<PickedTime />]] لآخر الصفحة، برّه الاتنين. توقّع الأول.`,
          flag: "script",
          deep: {
            why: R`component بـ ٢٠ prop صعب يتقري، وكل طلب جديد بيزوّده واحدة. الأجزاء بتسيب الترتيب والشكل للي بيستخدمها، وبتحتفظ بالمنطق. ومكتبات الأجزاء الجاهزة مبنية كده: Radix بتدّيك أجزاء من غير شكل، و shadcn نفس الأجزاء بشكل، وبتتنسخ في مشروعك.`,
            how: R`الأب بيعرض [[{ active, setActive, idOf }]] في context. كل جزء بيقراها ويقارن الـ [[value]] بتاعته بالمختار، فيعرف حالته لوحده، ومفيش prop بتعدّي بينهم. الدوسة على جزء بتغيّر الـ state عند الأب، فكل اللي بيقرا الـ context بيترسم تاني بالاختيار الجديد. و [[useId]] بيدّي كل نسخة بادئة، فالـ ids مبتتكررش.`,
            when: R`حاجة من كذا جزء مربوطين ببعض، وبتتستخدم في أماكن بترتيب مختلف: تابات، وقايمة أوامر، وخطوات. لو بتتستخدم في مكان واحد، component عادي كفاية.`,
            mistakes: R`تبعت كل حاجة في array واحدة (المشكلة فوق). تسيب جزء برّه الأب يقع برسالة مش مفهومة (قسم ٣). تنسى الأسهم، أو تعكسها في صفحة عربي (قسم ٤). تكتب Accordion والمتصفح عنده واحد (قسم ٥).`
          },
          teach: R`## المشكلة: كل طلب بيبقى prop

تابات شاشة الاستقبال. [[TabsBox]] بياخد array، وبيرسم كل حاجة بنفسه:

~~~react 210 App.jsx
import { useState } from 'react'

function TabsBox({ tabs }) {
  const [active, setActive] = useState(tabs[0].value)

  return (
    <section>
      {tabs.map(t => <button key={t.value} onClick={() => setActive(t.value)}>{t.label}</button>)}
      <div>{tabs.find(t => t.value === active).content}</div>
    </section>
  )
}

const tabs = [
  { value: 'waiting', label: 'مستنيين', content: <p>سلمى، كريم</p> },
  { value: 'done', label: 'خلصوا', content: <p>منى</p> },
]

export default function App() {
  return <main><TabsBox tabs={tabs} /></main>
}
~~~

المدير عايز زرار «حدّث» في نفس سطر التابات. حاول تضيفه من [[App]]: مفيش مكان. السطر جوه [[TabsBox]]، فلازم prop اسمها [[extra]]. وبكرة خانة بحث فوق المحتوى، و prop كمان. بعد شهر عندك ٢٠ prop، ومحدش فاكرهم.

و [[<select>]] محلولة من زمان: انت بتكتب الـ [[<option>]] بإيدك، وهي بتعرف مين المختار.

---

## ١. الأب ماسك الـ state، والأجزاء بتقراها

قسّمه لأربع أجزاء، و context بينهم:

~~~react 260 App.jsx
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

export default function App() {
  return (
    <main>
      <Tabs defaultValue="waiting">
        <div style={{ display: 'flex', gap: 8 }}>
          <TabList label="الطابور">
            <Tab value="waiting">مستنيين <b>2</b></Tab>
            <Tab value="done">خلصوا</Tab>
          </TabList>
          <button onClick={() => console.log('حدّث')}>حدّث</button>
        </div>
        <TabPanel value="waiting"><p>سلمى، كريم</p><input placeholder="ملحوظة" /></TabPanel>
        <TabPanel value="done"><p>منى</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const id = useId()
  const idOf = (part, value) => id + part + encodeURIComponent(value)
  return <TabsContext value={{ active, setActive, idOf }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive, idOf } = useContext(TabsContext)
  return (
    <button
      type="button"
      role="tab"
      id={idOf('tab', value)}
      aria-selected={active === value}
      aria-controls={idOf('panel', value)}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, idOf } = useContext(TabsContext)
  return (
    <div role="tabpanel" id={idOf('panel', value)} aria-labelledby={idOf('tab', value)} hidden={active !== value}>
      {children}
    </div>
  )
}
~~~

«حدّث» والعدد اتحطوا من [[App]]، ومحدش فتح [[Tabs.jsx]]. و [[App]] مفيهوش [[useState]] ولا بيقول لتاب «انت المختار».

المحتوى المش مختار مرسوم ومتخبي بـ [[hidden]]. اكتب ملحوظة، وروح «خلصوا»، وارجع: لسه مكانها.

---

## ٢. مربوطين ببعض، مش جنب بعض بس

### [[role]]: ده تاب، مش أي زرار

الـ [[role]] نوع العنصر عند قارئ الشاشة وعند [[getByRole]]. [[tablist]] و [[tab]] و [[tabpanel]] بيخلّوه يقول «تاب، ١ من ٢، مختار» بدل «زرار». و [[aria-selected]] هي «مختار»: اللون الغامق لوحده مبيتسمعش.

### [[id]] واحد بيطلّع الباقي

التاب بيشاور على المحتوى بتاعه بـ [[aria-controls]]، والمحتوى بياخد اسمه من التاب بـ [[aria-labelledby]]. الاتنين محتاجين ids، فالأب بينادي [[useId]] مرة، و [[idOf]] بتزوّد عليها الجزء والـ [[value]]. لو حطيت [[<Tabs>]] مرتين في الصفحة، كل واحدة ليها بادئتها.

وليه [[encodeURIComponent]]؟ [[aria-labelledby]] بتاخد **كذا** id بينهم مسافة. لو الـ [[value]] «د. سلمى»، المتصفح هيدوّر على اتنين: واحد آخره «د.»، وواحد اسمه «سلمى»، ومش هيلاقي ولا واحد. هي بتقلب المسافة لـ [[%20]].

---

## ٣. جزء برّه الأب

حد كتب [[<Tab>]] ونسي [[<Tabs>]]. مفيش provider فوقه، فالـ context بـ [[null]]:

~~~text
TypeError: Cannot destructure property 'active' of '…' as it is null.
~~~

ولا كلمة عن [[Tabs]]. الأجزاء دي غيرك هيستخدمها، فخلّي الرسالة تقول الحل. hook واحد، وكل جزء بيناديه باسمه:

~~~react 150 crash App.jsx
import { createContext, useContext } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

function Tab({ value, children }) {
  const { active } = useTabs('Tab')
  return <button type="button" role="tab" aria-selected={active === value}>{children}</button>
}

export default function App() {
  return <Tab value="waiting">مستنيين</Tab>
}
~~~

امسح سطر الـ [[if]] وشوف الرسالة الأولى. [[useTabs]] و [[TabsContext]] من غير [[export]]: شغل داخلي في [[Tabs.jsx]].

---

## ٤. الكيبورد: وقفة واحدة، والباقي بالأسهم

W3C عندها دليل للأجزاء دي اسمه APG (اللينك تحت الدرس). في التابات بيقول: زرار Tab بيقف على التاب المختار بس، والأسهم بتتنقل بين التابات وبتلف من الآخر للأول. فمن ٨ تابات للمحتوى دوسة واحدة، مش ٨.

في صفحة عربي التاب اللي بعده على **الشمال**. يعني السهم الشمال هو «اللي بعده»، والعكس في الإنجليزي. الدليل مبيتكلمش عن الاتجاه، والمكتبات بتاخده منك. اسأل الصفحة:

~~~react 200 دوس على تاب، وبعدها الأسهم و Home و End App.jsx
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

export default function App() {
  return (
    <main dir="rtl">
      <Tabs defaultValue="sat">
        <TabList label="اليوم">
          <Tab value="sat">السبت</Tab>
          <Tab value="sun">الحد</Tab>
          <Tab value="mon">الاتنين</Tab>
        </TabList>
        <TabPanel value="sat"><p>٤ حجوزات</p></TabPanel>
        <TabPanel value="sun"><p>إجازة</p></TabPanel>
        <TabPanel value="mon"><p>٧ حجوزات</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const id = useId()
  const idOf = (part, value) => id + part + encodeURIComponent(value)
  return <TabsContext value={{ active, setActive, idOf }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const isAnyActive = ref.current.querySelector('[aria-selected="true"]')
    if (!isAnyActive) ref.current.querySelector('[role="tab"]:not(:disabled)')?.click()
  })

  function handleKeyDown(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]:not(:disabled)')]
    const i = tabs.indexOf(e.target)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const next = { ArrowRight: i + step, ArrowLeft: i - step, Home: 0, End: -1 }[e.key]
    if (i === -1 || next === undefined) return
    e.preventDefault()
    const tab = tabs.at(next % tabs.length)
    tab.focus()
    tab.click()
  }

  return <div ref={ref} role="tablist" aria-label={label} onKeyDown={handleKeyDown}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive, idOf } = useTabs('Tab')
  const isActive = active === value
  return (
    <button
      type="button"
      role="tab"
      id={idOf('tab', value)}
      aria-selected={isActive}
      aria-controls={idOf('panel', value)}
      tabIndex={isActive ? 0 : -1}
      onClick={() => setActive(value)}
      style={{ fontWeight: isActive ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, idOf } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={idOf('panel', value)} aria-labelledby={idOf('tab', value)} tabIndex={0} hidden={active !== value}>
      {children}
    </div>
  )
}
~~~

- [[tabIndex={-1}]]: زرار Tab بيعدّيه، و [[focus()]] من الكود لسه بتوصله.
- [[tabs.at(next % tabs.length)]]: ‏[[at(-1)]] آخر واحد، و [[3 % 3]] بترجع للأول.
- أول سطر بيسيب اختصارات المتصفح: [[Alt]] مع سهم بترجّع الصفحة.
- [[tabIndex={0}]] على المحتوى: لو كله كلام، الكيبورد لازم يعرف يقف عليه.
- الـ [[useEffect]] من غير array، فبيشتغل بعد كل رسمة: لو التاب المختار اتشال من الصفحة، كل الباقي [[-1]]، وزرار Tab مش هيوصل لحد فيهم. فبيدوس على أول واحد. و [[:not(:disabled)]] بتعدّي التاب المقفول.
- [[type="button"]]: زرار من غيرها جوه [[<form>]] بيبعت الفورم. وانت مش عارف الناس هتحط أجزاءك فين.

---

## ٥. Accordion و Select: المتصفح سبقك

~~~react 190 App.jsx
export default function App() {
  return (
    <main>
      <details name="faq" open>
        <summary>أقدر ألغي؟</summary>
        <p>أيوه، لحد ساعتين قبل الميعاد.</p>
      </details>
      <details name="faq">
        <summary>فيه جراج؟</summary>
        <p>قدام الباب الخلفي.</p>
      </details>
    </main>
  )
}
~~~

[[<details>]] بيفتح ويقفل، وبالكيبورد، من غير state. ونفس الـ [[name]] معناها واحدة بس مفتوحة. و [[<select>]] قايمة كاملة. اكتب بتاعك لما تعوز اللي هم مبيعملوهوش: بحث جوه القايمة، أو state في الأب، أو تابات (مفيش عنصر ليها).

عايز تعرف إن واحد اتفتح؟ [[onToggle]]. بتيجي في الفتح **وفي القفل**، وبعد ما يخلص، فاسأل [[open]]:

~~~react 150 افتح واقفل كذا مرة App.jsx
import { useState } from 'react'

export default function App() {
  const [reads, setReads] = useState(0)

  function handleToggle(e) {
    if (e.currentTarget.open) setReads(reads + 1)
  }

  return (
    <main>
      <details onToggle={handleToggle}>
        <summary>أقدر ألغي؟</summary>
        <p>أيوه، لحد ساعتين قبل الميعاد.</p>
      </details>
      <p>اتقرا {reads} مرة</p>
    </main>
  )
}
~~~

ولو مكتوب [[<details open>]]، بتيجي مرة في أول الصفحة كمان.

---

## ٦. اختبرها زي ما بتتستخدم

[[Tabs.jsx]] بتاع قسم ٤ في [[react-lab/src]]، وجنبه:

~~~jsx src/Tabs.test.jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

it('في صفحة عربي، السهم الشمال بيروح للي بعده', async () => {
  const user = userEvent.setup()
  render(
    <main dir="rtl">
      <Tabs defaultValue="sat">
        <TabList label="اليوم">
          <Tab value="sat">السبت</Tab>
          <Tab value="sun">الحد</Tab>
          <Tab value="mon">الاتنين</Tab>
        </TabList>
        <TabPanel value="sat">٤ حجوزات</TabPanel>
        <TabPanel value="sun">إجازة</TabPanel>
        <TabPanel value="mon">٧ حجوزات</TabPanel>
      </Tabs>
    </main>,
  )

  await user.tab()
  await user.keyboard('{ArrowLeft}')

  expect(screen.getByRole('tab', { name: 'الحد' })).toHaveFocus()
  expect(screen.getByRole('tabpanel', { name: 'الحد' })).toHaveTextContent('إجازة')

  await user.tab()
  expect(screen.getByRole('tabpanel', { name: 'الحد' })).toHaveFocus()
})
~~~

[[user.tab()]] بتدوس زرار Tab، و [[user.keyboard('{ArrowLeft}')]] السهم. وبعدها محتوى **اسمه** «الحد»: لو [[aria-labelledby]] غلط مش هيتلاقي. وآخر سطرين: دوسة Tab واحدة بتخرج من التابات.

[[Tests  1 passed (1)]]. اعكسها لـ [[1 : -1]] في [[TabList]] وشوفه أحمر. وليه ٣ تابات؟ في اتنين بس، يمين زي شمال، والاختبار كان هيفضل أخضر.

---

## الخلاصة

- الأب: state و [[useId]] في context. والأجزاء بتقرا، واللي بيستخدمها بيرتّب.
- hook داخلي بيرمي رسالة فيها اسم الجزء والحل.
- تابات: [[role]]، ووقفة Tab واحدة، وأسهم بتمشي مع اتجاه الصفحة.
- [[<details>]] و [[onToggle]]، و [[<select>]] الأول، وبتاعك بعدهم.
- الجزء هيتحط جوه فورم، وبقيم فيها مسافات، وفي لستة بتتغيّر: [[type="button"]]، و [[idOf]]، ومختار موجود دايمًا.

---

## للرجوع: أشكال تانية

### [[Tabs.List]] ولا [[TabList]]؟

نفس الفكرة. الأولى بتحط الأجزاء على الدالة نفسها: [[Tabs.List = TabList]]، فـ import واحد يكفي. إحنا كاتبينهم أسماء منفصلة زي shadcn.

### محتوى تقيل؟

[[hidden]] بترسم كل المحتويات من الأول. لو واحد منهم تقرير كبير، رجّع [[null]] بدل [[hidden]] وهو مش مختار: مش هيترسم غير لما يتفتح، بس اللي اتكتب جواه بيروح لما تسيبه.

### [[<details>]] جوه [[<details>]]

في React الـ [[onToggle]] بتاعة الجوّاني بتوصل للبرّاني كمان. شرط واحد يفرّقهم: [[e.target === e.currentTarget]]، يعني «ده أنا اللي اتفتحت، مش حاجة جوايا».

### [[cloneElement]] في كود قديم

قبل الـ context كان الأب بيلف على [[children]] ويزوّدهم props بـ [[cloneElement]]. بيقف أول ما حد يلف [[<Tab>]] في [[<div>]]. درس «Children و cloneElement».`,
          lines: [
            R`context بأدواته الاتنين، والـ state بتاعة الأب.`,
            R`القناة اللي بين الأب والأجزاء.`,
            R`الأب: بياخد أي ترتيب في [[children]].`,
            R`الـ state هنا، ومحدش برّه شايفها.`,
            R`اعرض القيمة والدالة لكل اللي جواه.`,
            R`قفلة [[TimePicker]].`,
            R`جزء: زرار ميعاد واحد.`,
            R`بيعرف المختار من الأب، مش من prop.`,
            R`مدوس لو ده هو، والدوسة بتغيّر عند الأب.`,
            R`قفلة [[Time]].`,
            R`جزء تاني: بيعرض المختار بس.`,
            R`نفس القراية، من أي مكان جوه الأب.`,
            R`قبل أول اختيار بيكتب «لسه».`,
            R`قفلة [[PickedTime]].`,
            R`الشاشة: بتكتب الأجزاء وترتّبها زي ما عايزة.`,
            R`من هنا شكل الصفحة.`,
            R`العنصر اللي حوالين الكل.`,
            R`كل اللي جواه بيشوف نفس الاختيار.`,
            R`المختار في العنوان، فوق الزراير.`,
            R`ميعادين جنب بعض، وكل واحد عارف قيمته.`,
            R`عنوان في النص، من غير prop ليه.`,
            R`زرار تحته، ولسه تبع نفس المجموعة.`,
            R`لحد هنا الأجزاء بتشوف نفس الاختيار.`,
            R`قفلة [[<main>]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**هتكتبه، ولا موجود؟** لكل طلب اختار: عنصر من المتصفح (قول اسمه)، أو component عادي بـ props، أو compound component. وجملة ليه. (من قسم ٥)

1. أسئلة شائعة بتفتح وتقفل، وواحدة بس مفتوحة.
2. اختيار الفرع من ٦ فروع.
3. بطاقة مريض: اسم ورقم، بنفس الشكل في كل مكان.
4. تابات، ومرة العدد جنب الاسم، ومرة زرار جنب السطر.
5. اختيار دكتور من ٣٠٠، بخانة بحث وصور.`,
              done: R`٥ إجابات. واتنين منهم من غير ولا سطر JavaScript.`,
              sol: R`| | الاختيار | ليه |
|---|---|---|
| 1 | [[<details name="faq">]] | الفتح والكيبورد والواحدة بس جاهزين |
| 2 | [[<select>]] | قايمة قصيرة، والموبايل بيفتحها بطريقته |
| 3 | component بـ props | شكل واحد، ومفيش أجزاء بتتكلم مع بعض |
| 4 | compound | مفيش عنصر تابات، والترتيب بيتغير من شاشة لشاشة |
| 5 | component بـ props | [[<select>]] مفيهاش خانة بحث، والشكل واحد في كل شاشة. لو كل شاشة هترتّب أجزاءه، compound |

رقم 5 اسمه combobox، وهتكتبه في مشروع آخر الوحدة.

**الغلطة الشائعة:** رقم 3 compound «عشان المرونة». لو الترتيب ثابت، انت بتطلب من كل شاشة تكتب نفس الـ ٥ سطور.` },
            { lvl: "تطبيق", t: R`**الأجزاء جاهزة، ومحدش سامع التاني.** علّم على مريض: العدد واقف على 0. وصّل [[PickList]] و [[PickItem]] و [[PickCount]] ببعض من غير ما تلمس [[App.jsx]]. ولو حد حط جزء برّه، الرسالة تقوله يحطه جوه إيه. (من قسم ١ و ٣)`,
              done: R`علّم على اتنين: 2. شيل واحد: 1. وانقل [[<PickCount />]] برّه الأب: الرسالة فيها [[<PickList>]].`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { PickCount, PickItem, PickList } from './PickList'

export default function App() {
  return (
    <main>
      <PickList>
        <h3>تذكير لـ <PickCount /> من المرضى</h3>
        <ul>
          <li><PickItem value="سلمى" /> <small>متأخرة</small></li>
          <li><PickItem value="كريم" /></li>
          <li><PickItem value="منى" /></li>
        </ul>
      </PickList>
    </main>
  )
}
//// PickList.jsx
export function PickList({ children }) {
  return children
}

export function PickItem({ value }) {
  return <label><input type="checkbox" /> {value}</label>
}

export function PickCount() {
  return <strong>0</strong>
}`,
                checks: [
                  { say: R`العدد بيبدأ 0، وكل علامة بتزوّده`, run: R`const boxes = () => $$('main input'), n = () => text('main strong').trim(); if (n() !== '0') return false; await click(boxes()[0]); const a = n(); await click(boxes()[2]); return a === '1' && n() === '2'` },
                  { say: R`شيل العلامة، والعدد يقل`, run: R`const boxes = () => $$('main input'), n = () => text('main strong').trim(); await click(boxes()[0]); await click(boxes()[1]); await click(boxes()[0]); return n() === '1' && !boxes()[0].checked && boxes()[1].checked` },
                  { say: R`الأجزاء شغالة بأي ترتيب، وبأي أسامي`, run: R`const r = await render(el('PickList', {}, el('section', {}, el('div', {}, el('PickItem', { value: 'ليلى' })), el('PickItem', { value: 'هنا' })), el('footer', {}, el('PickCount')))); const b = [...r.ownerDocument.querySelectorAll('input')].slice(-2); await click(b[0]); await click(b[1]); const s = [...r.ownerDocument.querySelectorAll('footer strong')]; return s.length === 1 && s[0].textContent.trim() === '2'` },
                  { say: R`قايمتين في صفحة واحدة: كل واحدة بعددها`, run: R`const r = await render(el('main', {}, el('PickList', {}, el('PickItem', { value: 'أ' }), el('PickCount')), el('PickList', {}, el('PickItem', { value: 'أ' }), el('PickCount')))); const see = () => [...r.querySelectorAll('strong')].map(x => x.textContent.trim()).join(); await click(r.querySelectorAll('input')[0]); const a = see(); await click(r.querySelectorAll('input')[1]); if (see() !== '1,1') return false; const late = await render(el('PickList', {}, el('PickItem', { value: 'أ' }), el('footer', {}, el('PickCount')))); const z = [...late.querySelectorAll('footer strong')]; return a === '1,0' && z.length === 1 && z[0].textContent.trim() === '0'` },
                  { say: R`جزء برّه الأب: الرسالة فيها اسم الأب`, run: R`let m = ''; try { await render('PickCount') } catch (e) { m = String(e.message) } m += errors().join(); return m.includes('PickList') && !/destructure|Cannot read|is not iterable/.test(m)` }
                ],
                bad: [
                  { why: "العدد من الصفحة: برّه React", code: R`import { PickCount, PickItem, PickList } from './PickList'

export default function App() {
  return (
    <main>
      <PickList>
        <h3>تذكير لـ <PickCount /> من المرضى</h3>
        <ul>
          <li><PickItem value="سلمى" /> <small>متأخرة</small></li>
          <li><PickItem value="كريم" /></li>
          <li><PickItem value="منى" /></li>
        </ul>
      </PickList>
    </main>
  )
}
//// PickList.jsx
import { createContext, useContext, useState } from 'react'

const PickContext = createContext(null)

function usePick(part) {
  const pick = useContext(PickContext)
  if (pick === null) throw new Error('<' + part + '> لازم يبقى جوه <PickList>')
  return pick
}

export function PickList({ children }) {
  const [picked, setPicked] = useState([])

  function toggle(value) {
    setPicked(picked.includes(value) ? picked.filter(v => v !== value) : [...picked, value])
  }

  return <PickContext value={{ picked, toggle }}>{children}</PickContext>
}

export function PickItem({ value }) {
  const { picked, toggle } = usePick('PickItem')
  return (
    <label>
      <input type="checkbox" checked={picked.includes(value)} onChange={() => toggle(value)} /> {value}
    </label>
  )
}

export function PickCount() {
  usePick('PickCount')
  return <strong>{document.querySelectorAll('input:checked').length}</strong>
}` },
                  { why: "الـ state في متغير مشترك بين كل القوايم", code: R`import { PickCount, PickItem, PickList } from './PickList'

export default function App() {
  return (
    <main>
      <PickList>
        <h3>تذكير لـ <PickCount /> من المرضى</h3>
        <ul>
          <li><PickItem value="سلمى" /> <small>متأخرة</small></li>
          <li><PickItem value="كريم" /></li>
          <li><PickItem value="منى" /></li>
        </ul>
      </PickList>
    </main>
  )
}
//// PickList.jsx
import { createContext, useContext, useState } from 'react'

const PickContext = createContext(null)

function usePick(part) {
  const pick = useContext(PickContext)
  if (pick === null) throw new Error('<' + part + '> لازم يبقى جوه <PickList>')
  return pick
}

let shared = []
export function PickList({ children }) {
  const [, draw] = useState(0)
  const picked = shared
  const setPicked = v => { shared = v; draw(x => x + 1) }

  function toggle(value) {
    setPicked(picked.includes(value) ? picked.filter(v => v !== value) : [...picked, value])
  }

  return <PickContext value={{ picked, toggle }}>{children}</PickContext>
}

export function PickItem({ value }) {
  const { picked, toggle } = usePick('PickItem')
  return (
    <label>
      <input type="checkbox" checked={picked.includes(value)} onChange={() => toggle(value)} /> {value}
    </label>
  )
}

export function PickCount() {
  const { picked } = usePick('PickCount')
  return <strong>{picked.length}</strong>
}` },
                  { why: "من غير فحص: الرسالة مش مفهومة", code: R`import { PickCount, PickItem, PickList } from './PickList'

export default function App() {
  return (
    <main>
      <PickList>
        <h3>تذكير لـ <PickCount /> من المرضى</h3>
        <ul>
          <li><PickItem value="سلمى" /> <small>متأخرة</small></li>
          <li><PickItem value="كريم" /></li>
          <li><PickItem value="منى" /></li>
        </ul>
      </PickList>
    </main>
  )
}
//// PickList.jsx
import { createContext, useContext, useState } from 'react'

const PickContext = createContext(null)

function usePick(part) {
  const pick = useContext(PickContext)
  return pick
}

export function PickList({ children }) {
  const [picked, setPicked] = useState([])

  function toggle(value) {
    setPicked(picked.includes(value) ? picked.filter(v => v !== value) : [...picked, value])
  }

  return <PickContext value={{ picked, toggle }}>{children}</PickContext>
}

export function PickItem({ value }) {
  const { picked, toggle } = usePick('PickItem')
  return (
    <label>
      <input type="checkbox" checked={picked.includes(value)} onChange={() => toggle(value)} /> {value}
    </label>
  )
}

export function PickCount() {
  const { picked } = usePick('PickCount')
  return <strong>{picked.length}</strong>
}` },
                  { why: "بيزوّد بس، ومبيشيلش", code: R`import { PickCount, PickItem, PickList } from './PickList'

export default function App() {
  return (
    <main>
      <PickList>
        <h3>تذكير لـ <PickCount /> من المرضى</h3>
        <ul>
          <li><PickItem value="سلمى" /> <small>متأخرة</small></li>
          <li><PickItem value="كريم" /></li>
          <li><PickItem value="منى" /></li>
        </ul>
      </PickList>
    </main>
  )
}
//// PickList.jsx
import { createContext, useContext, useState } from 'react'

const PickContext = createContext(null)

function usePick(part) {
  const pick = useContext(PickContext)
  if (pick === null) throw new Error('<' + part + '> لازم يبقى جوه <PickList>')
  return pick
}

export function PickList({ children }) {
  const [picked, setPicked] = useState([])

  function toggle(value) {
    setPicked([...picked, value])
  }

  return <PickContext value={{ picked, toggle }}>{children}</PickContext>
}

export function PickItem({ value }) {
  const { picked, toggle } = usePick('PickItem')
  return (
    <label>
      <input type="checkbox" checked={picked.includes(value)} onChange={() => toggle(value)} /> {value}
    </label>
  )
}

export function PickCount() {
  const { picked } = usePick('PickCount')
  return <strong>{picked.length}</strong>
}` },
                  { why: "قيمة افتراضية بتسكّت الغلطة", code: R`import { PickCount, PickItem, PickList } from './PickList'

export default function App() {
  return (
    <main>
      <PickList>
        <h3>تذكير لـ <PickCount /> من المرضى</h3>
        <ul>
          <li><PickItem value="سلمى" /> <small>متأخرة</small></li>
          <li><PickItem value="كريم" /></li>
          <li><PickItem value="منى" /></li>
        </ul>
      </PickList>
    </main>
  )
}
//// PickList.jsx
import { createContext, useContext, useState } from 'react'

const PickContext = createContext({ picked: [], toggle() {} })

function usePick(part) {
  const pick = useContext(PickContext)
  if (pick === null) throw new Error('<' + part + '> لازم يبقى جوه <PickList>')
  return pick
}

export function PickList({ children }) {
  const [picked, setPicked] = useState([])

  function toggle(value) {
    setPicked(picked.includes(value) ? picked.filter(v => v !== value) : [...picked, value])
  }

  return <PickContext value={{ picked, toggle }}>{children}</PickContext>
}

export function PickItem({ value }) {
  const { picked, toggle } = usePick('PickItem')
  return (
    <label>
      <input type="checkbox" checked={picked.includes(value)} onChange={() => toggle(value)} /> {value}
    </label>
  )
}

export function PickCount() {
  const { picked } = usePick('PickCount')
  return <strong>{picked.length}</strong>
}` }
                ],
                also: [R`import { PickCount, PickItem, PickList } from './PickList'

export default function App() {
  return (
    <main>
      <PickList>
        <h3>تذكير لـ <PickCount /> من المرضى</h3>
        <ul>
          <li><PickItem value="سلمى" /> <small>متأخرة</small></li>
          <li><PickItem value="كريم" /></li>
          <li><PickItem value="منى" /></li>
        </ul>
      </PickList>
    </main>
  )
}
//// PickList.jsx
import { createContext, useContext, useState } from 'react'

const PickContext = createContext(null)

function usePick(part) {
  const pick = useContext(PickContext)
  if (pick === null) throw new Error('<' + part + '> لازم يبقى جوه <PickList>')
  return pick
}

export function PickList({ children }) {
  const [picked, setPicked] = useState(() => new Set())

  function toggle(value) {
    const next = new Set(picked)
    if (!next.delete(value)) next.add(value)
    setPicked(next)
  }

  return <PickContext value={{ picked, toggle }}>{children}</PickContext>
}

export function PickItem({ value }) {
  const { picked, toggle } = usePick('PickItem')
  return (
    <label>
      <input type="checkbox" checked={picked.has(value)} onChange={() => toggle(value)} /> {value}
    </label>
  )
}

export function PickCount() {
  const { picked } = usePick('PickCount')
  return <strong>{picked.size}</strong>
}`,
                  R`import { PickCount, PickItem, PickList } from './PickList'

export default function App() {
  return (
    <main>
      <PickList>
        <h3>تذكير لـ <PickCount /> من المرضى</h3>
        <ul>
          <li><PickItem value="سلمى" /> <small>متأخرة</small></li>
          <li><PickItem value="كريم" /></li>
          <li><PickItem value="منى" /></li>
        </ul>
      </PickList>
    </main>
  )
}
//// PickList.jsx
import { createContext, use, useState } from 'react'

const PickContext = createContext(null)

function usePick(part) {
  const pick = use(PickContext)
  if (pick === null) throw new Error('PickList مش موجودة فوق ' + part)
  return pick
}

export function PickList({ children }) {
  const [picked, setPicked] = useState([])

  function toggle(value) {
    setPicked(picked.includes(value) ? picked.filter(v => v !== value) : [...picked, value])
  }

  return <PickContext value={{ picked, toggle }}>{children}</PickContext>
}

export function PickItem({ value }) {
  const { picked, toggle } = usePick('PickItem')
  return (
    <label>
      <input type="checkbox" checked={picked.includes(value)} onChange={() => toggle(value)} /> {value}
    </label>
  )
}

export function PickCount() {
  const { picked } = usePick('PickCount')
  return <strong>{picked.length}</strong>
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { PickCount, PickItem, PickList } from './PickList'

export default function App() {
  return (
    <main>
      <PickList>
        <h3>تذكير لـ <PickCount /> من المرضى</h3>
        <ul>
          <li><PickItem value="سلمى" /> <small>متأخرة</small></li>
          <li><PickItem value="كريم" /></li>
          <li><PickItem value="منى" /></li>
        </ul>
      </PickList>
    </main>
  )
}
//// PickList.jsx
import { createContext, useContext, useState } from 'react'

const PickContext = createContext(null)

function usePick(part) {
  const pick = useContext(PickContext)
  if (pick === null) throw new Error('<' + part + '> لازم يبقى جوه <PickList>')
  return pick
}

export function PickList({ children }) {
  const [picked, setPicked] = useState([])

  function toggle(value) {
    setPicked(picked.includes(value) ? picked.filter(v => v !== value) : [...picked, value])
  }

  return <PickContext value={{ picked, toggle }}>{children}</PickContext>
}

export function PickItem({ value }) {
  const { picked, toggle } = usePick('PickItem')
  return (
    <label>
      <input type="checkbox" checked={picked.includes(value)} onChange={() => toggle(value)} /> {value}
    </label>
  )
}

export function PickCount() {
  const { picked } = usePick('PickCount')
  return <strong>{picked.length}</strong>
}
~~~

- [[App]] زي ما هو: «متأخرة» جنب سلمى بس، والعدد في العنوان. الأجزاء مش فارق معاها.
- [[toggle]] عند الأب، والجزء بيقوله اسمه بس.
- القايمة هنا ثابتة. لو المرضى بيتغيّروا، اسم اتشال من الشاشة لسه في [[picked]] والعدد بيحسبه: شيله من [[picked]] في نفس الـ event اللي شال المريض.
- **الغلطة الشائعة:** [[createContext({ picked: [], toggle() {} })]] عشان متقعش. الجزء اللي برّه هيترسم، وتدوس عليه، ومفيش حاجة بتحصل ولا حد يقولك ليه.` },
            { lvl: "تطبيق", t: R`**فرعين، وقارئ الشاشة بيقرا فرع واحد.** الـ ids في [[Tabs.jsx]] مكتوبة من [[value]] بس، والفرعين عندهم «النهارده». خلّي كل تاب مربوط بالمحتوى **بتاعه**، من غير ما تلمس [[App.jsx]]. (من قسم ٢)`,
              done: R`٨ ids، ومفيش اتنين زي بعض، ومبتتغيرش لما تدوس «حدّث».`,
              work: { react: true, h: 330, file: "App.jsx",
                start: R`import { useState } from 'react'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

function BranchTabs({ name, today, tomorrow }) {
  return (
    <section>
      <h3>{name}</h3>
      <Tabs defaultValue="today">
        <TabList label={'حجوزات ' + name}>
          <Tab value="today">النهارده</Tab>
          <Tab value="tomorrow">بكرة</Tab>
        </TabList>
        <TabPanel value="today"><p>{today} حجوزات</p></TabPanel>
        <TabPanel value="tomorrow"><p>{tomorrow} حجوزات</p></TabPanel>
      </Tabs>
    </section>
  )
}

export default function App() {
  const [refreshes, setRefreshes] = useState(0)

  return (
    <main>
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <BranchTabs name="النخيل" today={8} tomorrow={3} />
      <BranchTabs name="الواحة" today={5} tomorrow={9} />
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive } = useTabs('Tab')
  return (
    <button
      type="button"
      role="tab"
      id={'tab-' + value}
      aria-selected={active === value}
      aria-controls={'panel-' + value}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={'panel-' + value} aria-labelledby={'tab-' + value} hidden={active !== value}>
      {children}
    </div>
  )
}`,
                checks: [
                  { say: R`مفيش id مكرر`, run: R`const ids = () => $$('main [id]').filter(e => e.id !== 'refresh').map(e => e.id); const sec = i => $$('main section')[i]; const a = ids(); return a.length >= 8 && new Set(a).size === a.length` },
                  { say: R`كل تاب بيشاور على محتوى جوه نفس الفرع`, run: R`const ids = () => $$('main [id]').filter(e => e.id !== 'refresh').map(e => e.id); const sec = i => $$('main section')[i]; return [0, 1].every(i => { const t = [...sec(i).querySelectorAll('[role=tab]')], p = [...sec(i).querySelectorAll('[role=tabpanel]')]; return t.length === 2 && t.every((x, k) => x.getAttribute('aria-controls') === p[k].id && document.getElementById(p[k].id) === p[k]) })` },
                  { say: R`وكل محتوى اسمه من التاب بتاعه`, run: R`const ids = () => $$('main [id]').filter(e => e.id !== 'refresh').map(e => e.id); const sec = i => $$('main section')[i]; return [0, 1].every(i => { const t = [...sec(i).querySelectorAll('[role=tab]')], p = [...sec(i).querySelectorAll('[role=tabpanel]')]; return p.length === 2 && p.every((x, k) => x.getAttribute('aria-labelledby') === t[k].id && document.getElementById(t[k].id) === t[k]) })` },
                  { say: R`الـ ids ثابتة مع «حدّث»`, run: R`const ids = () => $$('main [id]').filter(e => e.id !== 'refresh').map(e => e.id); const sec = i => $$('main section')[i]; const a = ids().join(); await click('#refresh'); return ids().length >= 8 && ids().join() === a` },
                  { say: R`التابات لسه شغالة، وكل فرع لوحده`, run: R`const ids = () => $$('main [id]').filter(e => e.id !== 'refresh').map(e => e.id); const sec = i => $$('main section')[i]; await click(sec(1).querySelectorAll('[role=tab]')[1]); const see = i => [...sec(i).querySelectorAll('[role=tabpanel]')].filter(p => !p.hidden).map(p => p.textContent).join(); return see(1).includes('9') && see(0).includes('8')` },
                  { say: R`ومجموعتين بنفس الـ label ونفس القيم برضه مفترقين`, run: R`const one = () => el('Tabs', { defaultValue: 'a' }, el('TabList', { label: 'اليوم' }, el('Tab', { value: 'a' }, 'أ')), el('TabPanel', { value: 'a' }, 'م')); const r = await render(el('main', {}, one(), one())); const a = [...r.querySelectorAll('[id]')].map(e => e.id); return a.length === 4 && new Set(a).size === 4` }
                ],
                bad: [
                  { why: "رقم عشوائي: بيتغير مع كل رسمة", code: R`import { useState } from 'react'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

function BranchTabs({ name, today, tomorrow }) {
  return (
    <section>
      <h3>{name}</h3>
      <Tabs defaultValue="today">
        <TabList label={'حجوزات ' + name}>
          <Tab value="today">النهارده</Tab>
          <Tab value="tomorrow">بكرة</Tab>
        </TabList>
        <TabPanel value="today"><p>{today} حجوزات</p></TabPanel>
        <TabPanel value="tomorrow"><p>{tomorrow} حجوزات</p></TabPanel>
      </Tabs>
    </section>
  )
}

export default function App() {
  const [refreshes, setRefreshes] = useState(0)

  return (
    <main>
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <BranchTabs name="النخيل" today={8} tomorrow={3} />
      <BranchTabs name="الواحة" today={5} tomorrow={9} />
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const id = Math.random()
  const idOf = (part, value) => id + part + encodeURIComponent(value)
  return <TabsContext value={{ active, setActive, idOf }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive, idOf } = useTabs('Tab')
  return (
    <button
      type="button"
      role="tab"
      id={idOf('tab', value)}
      aria-selected={active === value}
      aria-controls={idOf('panel', value)}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, idOf } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={idOf('panel', value)} aria-labelledby={idOf('tab', value)} hidden={active !== value}>
      {children}
    </div>
  )
}` },
                  { why: "[[useId]] في كل جزء: الاتنين مبيتلاقوش", code: R`import { useState } from 'react'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

function BranchTabs({ name, today, tomorrow }) {
  return (
    <section>
      <h3>{name}</h3>
      <Tabs defaultValue="today">
        <TabList label={'حجوزات ' + name}>
          <Tab value="today">النهارده</Tab>
          <Tab value="tomorrow">بكرة</Tab>
        </TabList>
        <TabPanel value="today"><p>{today} حجوزات</p></TabPanel>
        <TabPanel value="tomorrow"><p>{tomorrow} حجوزات</p></TabPanel>
      </Tabs>
    </section>
  )
}

export default function App() {
  const [refreshes, setRefreshes] = useState(0)

  return (
    <main>
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <BranchTabs name="النخيل" today={8} tomorrow={3} />
      <BranchTabs name="الواحة" today={5} tomorrow={9} />
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const id = useId()
  return <TabsContext value={{ active, setActive, id }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive } = useTabs('Tab')
  const id = useId()
  return (
    <button
      type="button"
      role="tab"
      id={id + '-tab-' + value}
      aria-selected={active === value}
      aria-controls={id + '-panel-' + value}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, id } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={id + '-panel-' + value} aria-labelledby={id + '-tab-' + value} hidden={active !== value}>
      {children}
    </div>
  )
}` },
                  { why: "التاب اتصلّح، والمحتوى لأ", code: R`import { useState } from 'react'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

function BranchTabs({ name, today, tomorrow }) {
  return (
    <section>
      <h3>{name}</h3>
      <Tabs defaultValue="today">
        <TabList label={'حجوزات ' + name}>
          <Tab value="today">النهارده</Tab>
          <Tab value="tomorrow">بكرة</Tab>
        </TabList>
        <TabPanel value="today"><p>{today} حجوزات</p></TabPanel>
        <TabPanel value="tomorrow"><p>{tomorrow} حجوزات</p></TabPanel>
      </Tabs>
    </section>
  )
}

export default function App() {
  const [refreshes, setRefreshes] = useState(0)

  return (
    <main>
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <BranchTabs name="النخيل" today={8} tomorrow={3} />
      <BranchTabs name="الواحة" today={5} tomorrow={9} />
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const id = useId()
  const idOf = (part, value) => id + part + encodeURIComponent(value)
  return <TabsContext value={{ active, setActive, idOf }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive, idOf } = useTabs('Tab')
  return (
    <button
      type="button"
      role="tab"
      id={idOf('tab', value)}
      aria-selected={active === value}
      aria-controls={idOf('panel', value)}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, idOf } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={idOf('panel', value)} aria-labelledby={'tab-' + value} hidden={active !== value}>
      {children}
    </div>
  )
}` },
                  { why: "البادئة من أول تاب مختار: الفرعين زي بعض", code: R`import { useState } from 'react'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

function BranchTabs({ name, today, tomorrow }) {
  return (
    <section>
      <h3>{name}</h3>
      <Tabs defaultValue="today">
        <TabList label={'حجوزات ' + name}>
          <Tab value="today">النهارده</Tab>
          <Tab value="tomorrow">بكرة</Tab>
        </TabList>
        <TabPanel value="today"><p>{today} حجوزات</p></TabPanel>
        <TabPanel value="tomorrow"><p>{tomorrow} حجوزات</p></TabPanel>
      </Tabs>
    </section>
  )
}

export default function App() {
  const [refreshes, setRefreshes] = useState(0)

  return (
    <main>
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <BranchTabs name="النخيل" today={8} tomorrow={3} />
      <BranchTabs name="الواحة" today={5} tomorrow={9} />
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const id = defaultValue
  const idOf = (part, value) => id + part + encodeURIComponent(value)
  return <TabsContext value={{ active, setActive, idOf }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive, idOf } = useTabs('Tab')
  return (
    <button
      type="button"
      role="tab"
      id={idOf('tab', value)}
      aria-selected={active === value}
      aria-controls={idOf('panel', value)}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, idOf } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={idOf('panel', value)} aria-labelledby={idOf('tab', value)} hidden={active !== value}>
      {children}
    </div>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

function BranchTabs({ name, today, tomorrow }) {
  return (
    <section>
      <h3>{name}</h3>
      <Tabs defaultValue="today">
        <TabList label={'حجوزات ' + name}>
          <Tab value="today">النهارده</Tab>
          <Tab value="tomorrow">بكرة</Tab>
        </TabList>
        <TabPanel value="today"><p>{today} حجوزات</p></TabPanel>
        <TabPanel value="tomorrow"><p>{tomorrow} حجوزات</p></TabPanel>
      </Tabs>
    </section>
  )
}

export default function App() {
  const [refreshes, setRefreshes] = useState(0)

  return (
    <main>
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <BranchTabs name="النخيل" today={8} tomorrow={3} />
      <BranchTabs name="الواحة" today={5} tomorrow={9} />
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const id = useId()
  return <TabsContext value={{ active, setActive, id }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive, id } = useTabs('Tab')
  return (
    <button
      type="button"
      role="tab"
      id={id + '-tab-' + value}
      aria-selected={active === value}
      aria-controls={id + '-panel-' + value}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, id } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={id + '-panel-' + value} aria-labelledby={id + '-tab-' + value} hidden={active !== value}>
      {children}
    </div>
  )
}`,
                  R`import { useState } from 'react'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

function BranchTabs({ name, today, tomorrow }) {
  return (
    <section>
      <h3>{name}</h3>
      <Tabs defaultValue="today">
        <TabList label={'حجوزات ' + name}>
          <Tab value="today">النهارده</Tab>
          <Tab value="tomorrow">بكرة</Tab>
        </TabList>
        <TabPanel value="today"><p>{today} حجوزات</p></TabPanel>
        <TabPanel value="tomorrow"><p>{tomorrow} حجوزات</p></TabPanel>
      </Tabs>
    </section>
  )
}

export default function App() {
  const [refreshes, setRefreshes] = useState(0)

  return (
    <main>
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <BranchTabs name="النخيل" today={8} tomorrow={3} />
      <BranchTabs name="الواحة" today={5} tomorrow={9} />
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const prefix = useId()
  const idOf = (kind, value) => prefix + kind + value
  return <TabsContext value={{ active, setActive, idOf }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive, idOf } = useTabs('Tab')
  return (
    <button
      type="button"
      role="tab"
      id={idOf('t', value)}
      aria-selected={active === value}
      aria-controls={idOf('p', value)}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, idOf } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={idOf('p', value)} aria-labelledby={idOf('t', value)} hidden={active !== value}>
      {children}
    </div>
  )
}`,
                  R`import { useState } from 'react'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

function BranchTabs({ name, today, tomorrow }) {
  return (
    <section>
      <h3>{name}</h3>
      <Tabs defaultValue="today">
        <TabList label={'حجوزات ' + name}>
          <Tab value="today">النهارده</Tab>
          <Tab value="tomorrow">بكرة</Tab>
        </TabList>
        <TabPanel value="today"><p>{today} حجوزات</p></TabPanel>
        <TabPanel value="tomorrow"><p>{tomorrow} حجوزات</p></TabPanel>
      </Tabs>
    </section>
  )
}

export default function App() {
  const [refreshes, setRefreshes] = useState(0)

  return (
    <main>
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <BranchTabs name="النخيل" today={8} tomorrow={3} />
      <BranchTabs name="الواحة" today={5} tomorrow={9} />
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const [id] = useState(() => crypto.randomUUID())
  const idOf = (part, value) => id + part + encodeURIComponent(value)
  return <TabsContext value={{ active, setActive, idOf }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive, idOf } = useTabs('Tab')
  return (
    <button
      type="button"
      role="tab"
      id={idOf('tab', value)}
      aria-selected={active === value}
      aria-controls={idOf('panel', value)}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, idOf } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={idOf('panel', value)} aria-labelledby={idOf('tab', value)} hidden={active !== value}>
      {children}
    </div>
  )
}`]
              },
              sol: R`~~~react 330 الحل App.jsx
import { useState } from 'react'
import { Tab, TabList, TabPanel, Tabs } from './Tabs'

function BranchTabs({ name, today, tomorrow }) {
  return (
    <section>
      <h3>{name}</h3>
      <Tabs defaultValue="today">
        <TabList label={'حجوزات ' + name}>
          <Tab value="today">النهارده</Tab>
          <Tab value="tomorrow">بكرة</Tab>
        </TabList>
        <TabPanel value="today"><p>{today} حجوزات</p></TabPanel>
        <TabPanel value="tomorrow"><p>{tomorrow} حجوزات</p></TabPanel>
      </Tabs>
    </section>
  )
}

export default function App() {
  const [refreshes, setRefreshes] = useState(0)

  return (
    <main>
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <BranchTabs name="النخيل" today={8} tomorrow={3} />
      <BranchTabs name="الواحة" today={5} tomorrow={9} />
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const tabs = useContext(TabsContext)
  if (tabs === null) throw new Error('<' + part + '> لازم يبقى جوه <Tabs>')
  return tabs
}

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)
  const id = useId()
  const idOf = (part, value) => id + part + encodeURIComponent(value)
  return <TabsContext value={{ active, setActive, idOf }}>{children}</TabsContext>
}

export function TabList({ label, children }) {
  return <div role="tablist" aria-label={label}>{children}</div>
}

export function Tab({ value, children }) {
  const { active, setActive, idOf } = useTabs('Tab')
  return (
    <button
      type="button"
      role="tab"
      id={idOf('tab', value)}
      aria-selected={active === value}
      aria-controls={idOf('panel', value)}
      onClick={() => setActive(value)}
      style={{ fontWeight: active === value ? 'bold' : 'normal' }}
    >
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active, idOf } = useTabs('TabPanel')
  return (
    <div role="tabpanel" id={idOf('panel', value)} aria-labelledby={idOf('tab', value)} hidden={active !== value}>
      {children}
    </div>
  )
}
~~~

- الـ [[id]] لازم يبقى فريد في **الصفحة**، مش في الـ component. [[document.getElementById]] بترجّع أول واحد، فتاب «الواحة» كان بيودّي لمحتوى «النخيل».
- [[useId]] مرة عند الأب، وفي [[idOf]] واحدة بينادوها الاتنين، فالكلمة مبتتكتبش مرتين بشكلين. لو كل جزء نادى [[useId]] بتاعته، الـ id بتاع التاب مش هيبقى معروف للمحتوى.
- **الغلطة الشائعة:** [[Math.random()]] في الـ body. id جديد مع كل رسمة، والعناصر كلها بتتعدّل من غير سبب.` },
            { lvl: "تطبيق", t: R`**تابات بتقع من الكيبورد.** الأسهم معكوسة في صفحة عربي، وأول وآخر تاب بيرموا خطأ، والمؤشر بيفضل ورا، وزرار Tab بيقف ٤ مرات. صلّح الأربعة. (من قسم ٤)`,
              done: R`دوس على أول تاب، والسهم الشمال ٤ مرات: ترجع لأول واحد. وزرار Tab بعدها يروح للمحتوى على طول.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const i = tabs.indexOf(e.target)
    if (e.key === 'ArrowRight') tabs[i + 1].click()
    if (e.key === 'ArrowLeft') tabs[i - 1].click()
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.id}
            aria-selected={active === d.id}
            aria-controls="day"
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + active} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}`,
                checks: [
                  { say: R`السهم الشمال بيروح للي بعده، والمؤشر معاه`, run: R`const tabs = () => $$('[role=tab]'), on = () => tabs().findIndex(t => t.getAttribute('aria-selected') === 'true'), at = () => tabs().indexOf(document.activeElement); const go = async k => { await press(document.activeElement, k) }; tabs()[0].focus(); await go('ArrowLeft'); return on() === 1 && at() === 1` },
                  { say: R`واليمين بيرجع`, run: R`const tabs = () => $$('[role=tab]'), on = () => tabs().findIndex(t => t.getAttribute('aria-selected') === 'true'), at = () => tabs().indexOf(document.activeElement); const go = async k => { await press(document.activeElement, k) }; tabs()[0].focus(); await go('ArrowLeft'); await go('ArrowLeft'); await go('ArrowRight'); return on() === 1 && at() === 1` },
                  { say: R`بيلف من الناحيتين من غير خطأ`, run: R`const tabs = () => $$('[role=tab]'), on = () => tabs().findIndex(t => t.getAttribute('aria-selected') === 'true'), at = () => tabs().indexOf(document.activeElement); const go = async k => { await press(document.activeElement, k) }; tabs()[0].focus(); await go('ArrowRight'); const a = [on(), at()].join(); await go('ArrowLeft'); return a === '3,3' && on() === 0 && at() === 0 && errors().length === 0` },
                  { say: R`تاب واحد بس بيقف عنده زرار Tab، وهو المختار`, run: R`const tabs = () => $$('[role=tab]'), on = () => tabs().findIndex(t => t.getAttribute('aria-selected') === 'true'), at = () => tabs().indexOf(document.activeElement); const go = async k => { await press(document.activeElement, k) }; const stops = () => tabs().map(t => t.tabIndex).join(); const a = stops(); tabs()[0].focus(); await go('ArrowLeft'); await go('ArrowLeft'); return a === '0,-1,-1,-1' && stops() === '-1,-1,0,-1'` },
                  { say: R`صفحة إنجليزي: الأسهم بالعكس`, run: R`const tabs = () => $$('[role=tab]'), on = () => tabs().findIndex(t => t.getAttribute('aria-selected') === 'true'), at = () => tabs().indexOf(document.activeElement); const go = async k => { await press(document.activeElement, k) }; $('main').dir = 'ltr'; tabs()[0].focus(); await go('ArrowRight'); return on() === 1 && at() === 1` },
                  { say: R`والمحتوى لسه اسمه من التاب المختار`, run: R`const tabs = () => $$('[role=tab]'), on = () => tabs().findIndex(t => t.getAttribute('aria-selected') === 'true'), at = () => tabs().indexOf(document.activeElement); const go = async k => { await press(document.activeElement, k) }; tabs()[0].focus(); await go('ArrowLeft'); const p = $('[role=tabpanel]'), ids = (p.getAttribute('aria-labelledby') || '-').split(/\s+/), t = document.getElementById(ids[0]); return ids.length === 1 && t === tabs()[1] && t.getAttribute('aria-controls') === p.id && p.textContent.includes('كريم')` },
                  { say: R`أي زرار تاني ملوش أثر`, run: R`const tabs = () => $$('[role=tab]'), on = () => tabs().findIndex(t => t.getAttribute('aria-selected') === 'true'), at = () => tabs().indexOf(document.activeElement); const go = async k => { await press(document.activeElement, k) }; await click(tabs()[2]); tabs()[2].focus(); await go('a'); await go('ArrowDown'); return on() === 2 && at() === 2 && errors().length === 0` }
                ],
                bad: [
                  { why: "مكتوبة للعربي بس", code: R`import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const i = tabs.indexOf(e.target)
    const step = -1
    const next = { ArrowRight: i + step, ArrowLeft: i - step }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const tab = tabs.at(next % tabs.length)
    tab.focus()
    tab.click()
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.id}
            aria-selected={active === d.id}
            aria-controls="day"
            tabIndex={active === d.id ? 0 : -1}
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + active} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}` },
                  { why: "المختار اتغير، والمؤشر لسه مكانه", code: R`import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const i = tabs.indexOf(e.target)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const next = { ArrowRight: i + step, ArrowLeft: i - step }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const tab = tabs.at(next % tabs.length)
    tab.click()
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.id}
            aria-selected={active === d.id}
            aria-controls="day"
            tabIndex={active === d.id ? 0 : -1}
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + active} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}` },
                  { why: "بيقف عند الآخر بدل ما يلف", code: R`import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const i = tabs.indexOf(e.target)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const next = { ArrowRight: i + step, ArrowLeft: i - step }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const tab = tabs[Math.max(0, Math.min(next, tabs.length - 1))]
    tab.focus()
    tab.click()
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.id}
            aria-selected={active === d.id}
            aria-controls="day"
            tabIndex={active === d.id ? 0 : -1}
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + active} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}` },
                  { why: "كل التابات لسه بتوقّف زرار Tab", code: R`import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const i = tabs.indexOf(e.target)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const next = { ArrowRight: i + step, ArrowLeft: i - step }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const tab = tabs.at(next % tabs.length)
    tab.focus()
    tab.click()
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.id}
            aria-selected={active === d.id}
            aria-controls="day"
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + active} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}` },
                  { why: "الـ id من الاسم، وفيه مسافة: محدش بيلاقيه", code: R`import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const i = tabs.indexOf(e.target)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const next = { ArrowRight: i + step, ArrowLeft: i - step }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const tab = tabs.at(next % tabs.length)
    tab.focus()
    tab.click()
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.name}
            aria-selected={active === d.id}
            aria-controls="day"
            tabIndex={active === d.id ? 0 : -1}
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + doctors.find(d => d.id === active).name} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}` },
                  { why: "أول تاب هو اللي بيقف على طول", code: R`import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const i = tabs.indexOf(e.target)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const next = { ArrowRight: i + step, ArrowLeft: i - step }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const tab = tabs.at(next % tabs.length)
    tab.focus()
    tab.click()
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.id}
            aria-selected={active === d.id}
            aria-controls="day"
            tabIndex={d === doctors[0] ? 0 : -1}
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + active} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = e.currentTarget.children
    const i = doctors.findIndex(d => d.id === active)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const next = { ArrowRight: i + step, ArrowLeft: i - step }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const k = (next + doctors.length) % doctors.length
    tabs[k].focus()
    setActive(doctors[k].id)
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.id}
            aria-selected={active === d.id}
            aria-controls="day"
            tabIndex={active === d.id ? 0 : -1}
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + active} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}`,
                  R`import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const i = tabs.indexOf(e.target)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const next = e.key === 'ArrowRight' ? i + step : i - step
    e.preventDefault()
    const tab = tabs.at(next % tabs.length)
    tab.focus()
    tab.click()
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.id}
            aria-selected={active === d.id}
            aria-controls="day"
            tabIndex={active === d.id ? 0 : -1}
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + active} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}`]
              },
              sol: R`~~~react 180 الحل App.jsx
import { useState } from 'react'

const doctors = [
  { id: 'salma', name: 'د. سلمى' },
  { id: 'karim', name: 'د. كريم' },
  { id: 'mona', name: 'د. منى' },
  { id: 'omar', name: 'د. عمر' },
]

export default function App() {
  const [active, setActive] = useState('salma')

  function handleKeyDown(e) {
    const tabs = [...e.currentTarget.querySelectorAll('[role="tab"]')]
    const i = tabs.indexOf(e.target)
    const step = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const next = { ArrowRight: i + step, ArrowLeft: i - step }[e.key]
    if (next === undefined) return
    e.preventDefault()
    const tab = tabs.at(next % tabs.length)
    tab.focus()
    tab.click()
  }

  return (
    <main dir="rtl">
      <div role="tablist" aria-label="الدكاترة" onKeyDown={handleKeyDown}>
        {doctors.map(d => (
          <button
            key={d.id}
            type="button"
            role="tab"
            id={'tab-' + d.id}
            aria-selected={active === d.id}
            aria-controls="day"
            tabIndex={active === d.id ? 0 : -1}
            onClick={() => setActive(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="day" aria-labelledby={'tab-' + active} tabIndex={0}>يوم {doctors.find(d => d.id === active).name}</div>
    </main>
  )
}
~~~

- [[step]] سطر واحد بيقلب الاتجاهين. من غيره كنت هتكتب ٤ شروط.
- [[tab.focus()]] على [[tabIndex={-1}]] شغالة: الـ [[-1]] بتعدّيه من زرار Tab بس.
- الـ id من [[d.id]]، مش من [[d.name]]: «د. سلمى» فيها مسافة، و [[aria-labelledby]] هتقراها اتنين.
- **الغلطة الشائعة:** تعكس الاسمين وخلاص. نفس الـ component في صفحة إنجليزي هيبقى معكوس، ومحدش عندك هيلاحظ.` },
            { lvl: "سريع", t: R`**امسح الـ Accordion ده.** عنوان عليه [[onClick]]: الكيبورد مبيوصلوش، وقارئ الشاشة مبيقولش إنه بيفتح. اعمله بعناصر المتصفح، ومن غير state: الأول مفتوح، وواحد بس في نفس الوقت. (من قسم ٥)`,
              done: R`افتح التاني: الأول اتقفل. ومفيش [[useState]] في الملف. وزرار Tab بيقف على كل سؤال.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useState } from 'react'

const questions = [
  { id: 1, q: 'أقدر ألغي الحجز؟', a: 'لحد ساعتين قبل الميعاد.' },
  { id: 2, q: 'فيه جراج؟', a: 'قدام الباب الخلفي.' },
  { id: 3, q: 'الدفع كاش بس؟', a: 'كاش أو كارت.' },
]

export default function App() {
  const [openId, setOpenId] = useState(1)

  return (
    <main>
      {questions.map(x => (
        <section key={x.id}>
          <h4 onClick={() => setOpenId(openId === x.id ? null : x.id)}>{x.q}</h4>
          {openId === x.id && <p>{x.a}</p>}
        </section>
      ))}
    </main>
  )
}`,
                checks: [
                  { say: R`٣ أسئلة، والأول مفتوح لوحده`, run: R`const d = $$('details'); return d.length === 3 && d.map(x => x.open).join() === 'true,false,false' && d.every(x => x.querySelector('summary'))` },
                  { say: R`فتح واحد بيقفل اللي قبله`, run: R`const d = $$('details'); if (d.length !== 3) return false; await click(d[1].querySelector('summary')); await wait(30); const a = d.map(x => x.open).join(); await click(d[2].querySelector('summary')); await wait(30); return a === 'false,true,false' && d.map(x => x.open).join() === 'false,false,true'` },
                  { say: R`دوسة تانية بتقفله`, run: R`const s = $('details summary'); if (!s) return false; await click(s); await wait(30); return $$('details').every(x => !x.open)` },
                  { say: R`السؤال والإجابة في كل واحد`, run: R`const d = $$('details'); return d.length === 3 && d[1].querySelector('summary').textContent.includes('جراج') && !d[1].querySelector('summary').textContent.includes('الباب') && d[1].textContent.includes('الباب الخلفي')` },
                  { say: R`من غير state`, run: R`return $$('details').length === 3 && !/useState|useReducer|useRef/.test(src)` }
                ],
                bad: [
                  { why: "من غير [[name]]: كلهم بيفضلوا مفتوحين", code: R`const questions = [
  { id: 1, q: 'أقدر ألغي الحجز؟', a: 'لحد ساعتين قبل الميعاد.' },
  { id: 2, q: 'فيه جراج؟', a: 'قدام الباب الخلفي.' },
  { id: 3, q: 'الدفع كاش بس؟', a: 'كاش أو كارت.' },
]

export default function App() {
  return (
    <main>
      {questions.map(x => (
        <details key={x.id} open={x.id === 1}>
          <summary>{x.q}</summary>
          <p>{x.a}</p>
        </details>
      ))}
    </main>
  )
}` },
                  { why: "[[name]] مختلف لكل واحد", code: R`const questions = [
  { id: 1, q: 'أقدر ألغي الحجز؟', a: 'لحد ساعتين قبل الميعاد.' },
  { id: 2, q: 'فيه جراج؟', a: 'قدام الباب الخلفي.' },
  { id: 3, q: 'الدفع كاش بس؟', a: 'كاش أو كارت.' },
]

export default function App() {
  return (
    <main>
      {questions.map(x => (
        <details key={x.id} name={'faq-' + x.id} open={x.id === 1}>
          <summary>{x.q}</summary>
          <p>{x.a}</p>
        </details>
      ))}
    </main>
  )
}` },
                  { why: "لسه state بتفتح وتقفل", code: R`import { useState } from 'react'

const questions = [
  { id: 1, q: 'أقدر ألغي الحجز؟', a: 'لحد ساعتين قبل الميعاد.' },
  { id: 2, q: 'فيه جراج؟', a: 'قدام الباب الخلفي.' },
  { id: 3, q: 'الدفع كاش بس؟', a: 'كاش أو كارت.' },
]

export default function App() {
  const [openId, setOpenId] = useState(1)

  return (
    <main>
      {questions.map(x => (
        <details key={x.id} open={openId === x.id}>
          <summary onClick={e => { e.preventDefault(); setOpenId(openId === x.id ? null : x.id) }}>{x.q}</summary>
          <p>{x.a}</p>
        </details>
      ))}
    </main>
  )
}` }
                ],
                also: [R`const questions = [
  { id: 1, q: 'أقدر ألغي الحجز؟', a: 'لحد ساعتين قبل الميعاد.' },
  { id: 2, q: 'فيه جراج؟', a: 'قدام الباب الخلفي.' },
  { id: 3, q: 'الدفع كاش بس؟', a: 'كاش أو كارت.' },
]

export default function App() {
  return (
    <main>
      {questions.map((x, i) => (
        <details key={x.id} name="questions" open={i === 0}>
          <summary>{x.q}</summary>
          <p>{x.a}</p>
        </details>
      ))}
    </main>
  )
}`,
                  R`const questions = [
  { id: 1, q: 'أقدر ألغي الحجز؟', a: 'لحد ساعتين قبل الميعاد.' },
  { id: 2, q: 'فيه جراج؟', a: 'قدام الباب الخلفي.' },
  { id: 3, q: 'الدفع كاش بس؟', a: 'كاش أو كارت.' },
]

export default function App() {
  return (
    <main>
      {questions.map(x => (
        <details key={x.id} name="faq" open={x.id === 1}>
          <summary><strong>{x.q}</strong></summary>
          <div>{x.a}</div>
        </details>
      ))}
    </main>
  )
}`]
              },
              sol: R`~~~react 260 الحل App.jsx
const questions = [
  { id: 1, q: 'أقدر ألغي الحجز؟', a: 'لحد ساعتين قبل الميعاد.' },
  { id: 2, q: 'فيه جراج؟', a: 'قدام الباب الخلفي.' },
  { id: 3, q: 'الدفع كاش بس؟', a: 'كاش أو كارت.' },
]

export default function App() {
  return (
    <main>
      {questions.map(x => (
        <details key={x.id} name="faq" open={x.id === 1}>
          <summary>{x.q}</summary>
          <p>{x.a}</p>
        </details>
      ))}
    </main>
  )
}
~~~

- [[open]] مبتتغيرش بين الرسمات، فـ React مبتلمسهاش تاني، والمتصفح بيفتح ويقفل على راحته.
- محتاج تعرف إن واحد اتفتح؟ [[onToggle]]، زي آخر قسم ٥.
- **الغلطة الشائعة:** تسيب الـ [[useState]] وتزوّد [[role]] و [[tabIndex]] و [[onKeyDown]] على الـ [[<h4>]]. بتكتب بإيدك زرار المتصفح عامله.` },
            { lvl: "تحدي", t: R`**٣ اختبارات لـ [[Tabs.jsx]].** الاختبار اللي في الدرس مبيمسكش الأعطال دي. اكتب اختبار لكل واحد، واكسر الكود بنفسك وشوفه أحمر: (من قسم ٢ و ٣ و ٦)

1. حد كتب [[const id = 'tabs']] بدل [[useId()]]، والصفحة فيها اتنين [[<Tabs>]].
2. حد مسح سطر الـ [[throw]].
3. حد رجّع [[null]] بدل [[hidden]]، والملحوظة اللي اتكتبت بتضيع.`,
              done: R`[[Tests  4 passed (4)]]، وكل عطل بيوقّع اختباره هو بس.`,
              sol: R`~~~jsx في آخر src/Tabs.test.jsx
function Day({ label }) {
  return (
    <Tabs defaultValue="sat">
      <TabList label={label}>
        <Tab value="sat">السبت</Tab>
        <Tab value="sun">الحد</Tab>
      </TabList>
      <TabPanel value="sat">
        <input aria-label="ملحوظة" />
      </TabPanel>
      <TabPanel value="sun">إجازة</TabPanel>
    </Tabs>
  )
}

it('مجموعتين في صفحة واحدة: مفيش id مكرر', () => {
  const { container } = render(<><Day label="النخيل" /><Day label="الواحة" /></>)

  const ids = [...container.querySelectorAll('[id]')].map(e => e.id)

  expect(new Set(ids).size).toBe(ids.length)
})

it('جزء برّه الأب: الرسالة بتقول الحل', () => {
  const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})

  expect(() => render(<Tab value="sat">السبت</Tab>)).toThrow('<Tab> لازم يبقى جوه <Tabs>')

  quiet.mockRestore()
})

it('اللي اتكتب بيفضل لما تروح وترجع', async () => {
  const user = userEvent.setup()
  render(<Day label="النخيل" />)

  await user.type(screen.getByLabelText('ملحوظة'), 'أشعة')
  await user.click(screen.getByRole('tab', { name: 'الحد' }))
  await user.click(screen.getByRole('tab', { name: 'السبت' }))

  expect(screen.getByLabelText('ملحوظة')).toHaveValue('أشعة')
})
~~~

وزوّد [[vi]] على سطر [[vitest]] فوق.

~~~text مين وقع
useId          → مجموعتين في صفحة واحدة: مفيش id مكرر
throw          → جزء برّه الأب: الرسالة بتقول الحل
null           → اللي اتكتب بيفضل لما تروح وترجع
~~~

- الـ ids مش حاجة المستخدم بيشوفها، فده من المرات القليلة اللي [[querySelectorAll]] فيها في محلها.
- [[spyOn]] بتسكّت [[console.error]] في الاختبار ده بس، وإلا الـ terminal هيتملي بخطأ انت قاصده.
- **الغلطة الشائعة:** [[toThrow()]] فاضية. من غير الـ [[throw]] بتاعك الصفحة برضه بترمي، بس [[Cannot destructure…]]، والاختبار أخضر.` }
          ],
          sol: R`كل [[<TimePicker>]] ليه اختياره: كل واحد [[useState]] و provider لوحده. و [[<PickedTime />]] برّه الاتنين بيوقّع الصفحة بـ [[Cannot destructure property 'picked' of '…' as it is null]]، لأن مفيش provider فوقه. رسالة قسم ٣ كانت هتقولك تحطه فين.`,
          ref: [{ t: "W3C APG: Tabs Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/" }, { t: "W3C APG: Accordion Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/accordion/" }, { t: "React: useId", url: "https://react.dev/reference/react/useId" }, { t: "MDN: <details name>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/details" }]
        },
        {
          cmd: "controlled ولا uncontrolled API",
          title: "component بتاعك يشتغل بـ value و onChange، أو defaultValue لوحده",
          learn: R`تكتب component يشتغل لوحده بـ [[defaultValue]]، أو الأب يمسكه بـ [[value]]، من غير ما تكتبه مرتين.`,
          out: R`نجوم تقييم بتشتغل بالطريقتين، و hook صغير يعملها لأي component تاني.`,
          pre: [{ to: "react/controlled ولا uncontrolled؟", why: R`الفرق في [[<input>]] الأول` }, { to: "react/custom hook", why: R`المنطق هيطلع في hook` }],
          desc: R`[[<input>]] بيشتغل بطريقتين: [[defaultValue]] وهو ماسك القيمة (uncontrolled)، أو [[value]] مع [[onChange]] والأب ماسكها (controlled). الـ component اللي هتستخدمه في كذا شاشة محتاج الاتنين: شاشة عايزة تتحكم فيه، وشاشة مش فارق معاها.`,
          example: R`import { useState } from 'react'

function Toggle({ label, checked, defaultChecked = false, onCheckedChange }) {
  const [inner, setInner] = useState(defaultChecked)
  const on = checked !== undefined ? checked : inner

  function handleClick() {
    if (checked === undefined) setInner(!on)
    onCheckedChange?.(!on)
  }

  return (
    <button type="button" role="switch" aria-checked={on} onClick={handleClick}>
      {label} <span aria-hidden="true">{on ? 'شغال' : 'مقفول'}</span>
    </button>
  )
}

export default function App() {
  const [sms, setSms] = useState(true)

  return (
    <main>
      <p><Toggle label="صوت النداء" defaultChecked /></p>
      <p><Toggle label="رسايل" checked={sms} onCheckedChange={setSms} /></p>
      <button onClick={() => setSms(false)}>وقّف الرسايل</button>
    </main>
  )
}`,
          try: R`زوّد تالت: [[<Toggle label="الدفع" checked={false} />]] ودوس عليه. توقّع الأول. وبعدها شيل [[checked={sms}]] من التاني وسيب [[onCheckedChange]]: «وقّف الرسايل» لسه بتعمل حاجة؟`,
          flag: "script",
          deep: {
            why: R`لو الـ component ماسك قيمته لوحده، الأب مش هيعرف يصفّرها ولا يفتحها من زرار بعيد. ولو الأب ماسكها دايمًا، كل شاشة هتكتب [[useState]] حتى لو مش فارق معاها. مكتبات زي Radix بتدّيك الاتنين في component واحد.`,
            how: R`[[value !== undefined]] بتتحسب كل رسمة. الأب بعت قيمة: بنعرضها هي، ومع كل تغيير بننادي [[onValueChange]] ونستنى قراره، ومبنغيّرش حاجة جوه. مبعتش: بنعرض الـ state الداخلية ونغيّرها على طول، وبرضه بنبلّغه لو بعت الدالة. و [[defaultValue]] بتدخل [[useState]]، فبتتقري في أول رسمة وبس، وتغييرها بعدها ملوش أثر.`,
            when: R`component بيمسك قيمة وهيتستخدم في كذا مكان: تقييم، وتابات، و accordion، واختيار تاريخ. لو في شاشة واحدة، اختار طريقة واحدة وخلاص.`,
            mistakes: R`تنسخ [[value]] في [[useState(value)]] (المشكلة فوق). تكتب [[value ?? inner]] فـ [[null]] تتفهم غلط (قسم ٣). تبعت [[undefined]] لحد ما البيانات توصل (قسم ٤). تبعت الـ event بدل القيمة (قسم ٥).`
          },
          teach: R`## المشكلة: الأب صفّر، والنجوم مسمعتش

مريض بيقيّم الفرع، وزرار بيمسح التقييم. اختار ٢، ودوس «امسح»:

~~~react 210 App.jsx
import { useId, useState } from 'react'

function Rating({ label, value, onValueChange }) {
  const [stars, setStars] = useState(value)
  const name = useId()

  function pick(next) {
    setStars(next)
    onValueChange(next)
  }

  return (
    <fieldset>
      <legend>{label}: {'★'.repeat(stars) || 'لسه'}</legend>
      {[1, 2, 3, 4, 5].map(n => (
        <label key={n}><input type="radio" name={name} checked={stars === n} onChange={() => pick(n)} />{n} </label>
      ))}
    </fieldset>
  )
}

export default function App() {
  const [stars, setStars] = useState(4)

  return (
    <main>
      <Rating label="فرع النخيل" value={stars} onValueChange={setStars} />
      <p>عند الأب: {stars}</p>
      <button onClick={() => setStars(0)}>امسح</button>
    </main>
  )
}
~~~

الأب بقى 0، والنجوم لسه ★★. القيمة متسجّلة مرتين، و [[useState(value)]] بتقرا [[value]] في أول رسمة بس.

الحل السهل تشيل الـ [[useState]] من [[Rating]]. بس ساعتها الشاشة اللي مش فارق معاها غير «ابعت» هتكتب state هي كمان. [[<input>]] بتسيبك تختار. خلّي [[Rating]] زيها.

---

## ١. نفس الـ component، والأب يختار

دوس 5 في الاتنين:

~~~react 290 دوس 5 في الاتنين App.jsx
import { useState } from 'react'
import { Rating } from './Rating'

export default function App() {
  const [stars, setStars] = useState(4)

  function handleChange(next) {
    console.log('النخيل طلب ' + next)
    if (next < 5) setStars(next)
  }

  return (
    <main>
      <Rating label="النخيل" value={stars} onValueChange={handleChange} />
      <Rating label="الواحة" defaultValue={4} onValueChange={next => console.log('الواحة بقى ' + next)} />
    </main>
  )
}
//// Rating.jsx
import { useId, useState } from 'react'

export function Rating({ label, value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const stars = isControlled ? value : inner
  const name = useId()

  function pick(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <fieldset>
      <legend>{label}: {'★'.repeat(stars) || 'لسه'}</legend>
      {[1, 2, 3, 4, 5].map(n => (
        <label key={n}><input type="radio" name={name} checked={stars === n} onChange={() => pick(n)} />{n} </label>
      ))}
    </fieldset>
  )
}
~~~

~~~text الـ Console
النخيل طلب 5
الواحة بقى 5
~~~

«النخيل» فضل 4: الأب ماسك القيمة، ورفض. و «الواحة» بقى 5 لوحده.

- [[value !== undefined]]: الأب بعت قيمة؟ يبقى هو صاحبها.
- [[if (!isControlled)]]: الـ state الداخلية بتتغيّر لما تكون هي المستخدمة بس.
- [[onValueChange?.(next)]]: في الحالتين. واللي مش عايز يعرف ميبعتهاش.

---

## ٢. طلّعها في hook

الأربع سطور دول هيتكرروا في كل component. حطهم مرة:

~~~react 200 App.jsx
import { useState } from 'react'
import { useControllable } from './useControllable'

function Counter({ value, defaultValue = 1, onValueChange }) {
  const [count, setCount] = useControllable(value, defaultValue, onValueChange)
  return <button type="button" onClick={() => setCount(count + 1)}>{count} أفراد</button>
}

export default function App() {
  const [people, setPeople] = useState(2)

  return (
    <main>
      <p>لوحده: <Counter /></p>
      <p>مع الأب: <Counter value={people} onValueChange={setPeople} /> بـ {people * 200} جنيه</p>
    </main>
  )
}
//// useControllable.js
import { useState } from 'react'

export function useControllable(value, defaultValue, onChange) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined

  function setValue(next) {
    if (!isControlled) setInner(next)
    onChange?.(next)
  }

  return [isControlled ? value : inner, setValue]
}
~~~

و [[Tabs]] بتاع درس «compound components» بيتغير فيها سطرين. الأجزاء زي ما هي:

~~~jsx src/Tabs.jsx
export function Tabs({ value, defaultValue, onValueChange, children }) {
  const [active, setActive] = useControllable(value, defaultValue, onValueChange)
~~~

كده زرار برّه التابات يقدر يفتح «خلصوا»: [[<Tabs value={tab} onValueChange={setTab}>]].

---

## ٣. [[null]] قيمة، و [[undefined]] لأ

«لسه مقيّمش» عند الأب [[null]]. اختار 3، ودوس «امسح»:

~~~react 210 صلّح سطر واحد App.jsx
import { useState } from 'react'

function Mood({ value, defaultValue = null, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const mood = value ?? inner

  function pick(next) {
    if (value == null) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {[1, 2, 3].map(n => <button key={n} type="button" aria-pressed={mood === n} onClick={() => pick(n)}>{n}</button>)}
      {' '}المختار: {mood ?? 'لسه'}
    </p>
  )
}

export default function App() {
  const [mood, setMood] = useState(null)

  return (
    <main>
      <Mood value={mood} onValueChange={setMood} />
      <button onClick={() => setMood(null)}>امسح</button> عند الأب: {mood ?? 'لسه'}
    </main>
  )
}
~~~

الأب «لسه»، والمختار 3. [[??]] شافت [[null]] فراحت للقيمة الداخلية القديمة. خلّيهم [[value !== undefined ? value : inner]] و [[value === undefined]]. نفس الكلام على [[0]] و [['']] و [[false]] لو كتبت [[value || inner]].

---

## ٤. قرّر من أول رسمة

~~~jsx البيانات لسه بتحمّل
<Rating label="النخيل" value={visit?.stars} onValueChange={saveStars} />
~~~

قبل ما [[visit]] توصل، [[value]] بـ [[undefined]]: الـ component فاكر نفسه لوحده. المريض يختار 2، فتتسجّل جوه. وبعد ثانية البيانات توصل بـ 5، والـ 2 تختفي من الشاشة.

الأب بيمسك القيمة؟ يبقى يبعتها من أول رسمة: [[value={visit?.stars ?? 0}]]. أو استنى البيانات، وبعدها ارسم.

و [[defaultValue]] العكس: بتتقري مرة واحدة، وتغييرها بعد كده ملوش أثر. عايز تبدأ من جديد بقيمة جديدة؟ غيّر الـ [[key]].

---

## ٥. سمّيها بالأسامي المعروفة

| القيمة | الأب ماسكها | البداية بس | لما تتغيّر |
|---|---|---|---|
| قيمة مختارة | [[value]] | [[defaultValue]] | [[onValueChange]] |
| آه أو لأ | [[checked]] | [[defaultChecked]] | [[onCheckedChange]] |
| مفتوح أو مقفول | [[open]] | [[defaultOpen]] | [[onOpenChange]] |

دي أسامي Radix (مكتبة أجزاء جاهزة)، واللي بعدك هيعرفها من غير ما يفتح ملفك. [[onValueChange]] بتاخد **القيمة**، فـ [[onValueChange={setStars}]] شغالة على طول. و [[onChange]] الناس متوقعة منها event.

ولو كل اللي جواك [[<input>]] واحد، مفيش hook: مرّر الـ props بـ [[{...props}]]، والـ input بيعرف الطريقتين.

---

## الخلاصة

- متنسخش [[value]] في [[useState]].
- [[value !== undefined]]: الأب صاحب القيمة. غير كده الـ state الداخلية.
- [[onValueChange]] بتتنادى في الحالتين، بالقيمة.
- الأب يبعت [[value]] من أول رسمة لآخرها، أو ميبعتهاش خالص.

---

## للرجوع

### controlled دي عن حاجة واحدة، مش عن الـ component كله

[[Rating]] ممكن الأب يمسك نجومه، ويسيبله هو «الماوس فوق أنهي نجمة». اسأل السؤال لكل state لوحدها: حد برّه محتاجها؟

### بالأنواع

~~~ts src/useControllable.ts
import { useState } from 'react'

export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined

  function setValue(next: T) {
    if (!isControlled) setInner(next)
    onChange?.(next)
  }

  return [isControlled ? value : inner, setValue] as const
}
~~~

[[as const]] بتقول لـ TypeScript إن الترتيب ثابت: الأولى قيمة والتانية دالة.

### [[setValue(old => old + 1)]] مش شغالة هنا

الـ hook ده بياخد قيمة بس. في الـ controlled مفيش قيمة قديمة عنده غير اللي في الرسمة دي.`,
          lines: [
            R`الـ state الداخلية وحالة الأب.`,
            R`بياخد [[checked]] من الأب، أو [[defaultChecked]] للبداية بس.`,
            R`دي بتتستخدم لو الأب مبعتش [[checked]].`,
            R`الأب بعت؟ خد بتاعته. مبعتش؟ خد الداخلية.`,
            R`لما حد يدوس على المفتاح.`,
            R`الداخلية بتتغيّر لما الأب مش ماسك بس.`,
            R`قول للأب القيمة الجديدة، لو مستني يعرف.`,
            R`قفلة [[handleClick]].`,
            R`من هنا شكل المفتاح نفسه.`,
            R`زرار نوعه مفتاح، وحالته بتتقال في [[aria-checked]].`,
            R`الاسم ثابت. والكلمة للعين بس، عشان الحالة متتقالش مرتين.`,
            R`قفلة الزرار، وهنا بينتهي المفتاح.`,
            R`قفلة القوس بتاع الـ return.`,
            R`قفلة [[Toggle]].`,
            R`الشاشة اللي بتستخدمه مرتين.`,
            R`الرسايل عند الأب، عشان زرار تاني بيقفلها.`,
            R`من هنا شكل الصفحة.`,
            R`العنصر اللي حوالين الكل.`,
            R`لوحده: بيبدأ شغال ويتصرف.`,
            R`الأب ماسكه: القيمة منه، والتغيير بيرجعله.`,
            R`زرار برّه المفتاح بيغيّره.`,
            R`قفلة [[<main>]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**مين يمسك القيمة؟** لكل واحدة: [[value]] ولا [[defaultValue]]؟ وليه؟ (من قسم ١ و ٤ و ٥)

1. تقييم في آخر الصفحة، وبيتبعت مع الفورم مرة.
2. الفرع المختار في الهيدر، والجدول تحت بيتصفّى بيه.
3. accordion في صفحة الأسئلة.
4. نفس الـ accordion، وزرار فوق «افتح الكل».
5. اسم المريض في شاشة تعديل، ولسه بيتحمّل.`,
              done: R`٥ إجابات، وواحدة منهم «يا إما كده يا إما كده» بشرط.`,
              sol: R`| | الاختيار | ليه |
|---|---|---|
| 1 | [[defaultValue]] | محدش محتاجها قبل الإرسال |
| 2 | [[value]] | الجدول بيقراها دلوقتي |
| 3 | [[defaultOpen]] أو ولا حاجة | كل سؤال في حاله |
| 4 | [[open]] | زرار برّه بيغيّرها |
| 5 | [[value={patient?.name ?? ''}]]، أو [[defaultValue]] بعد ما البيانات توصل | المهم إنها متبدأش [[undefined]] وبعدين تبقى قيمة |

**الغلطة الشائعة:** كله [[value]] «عشان أضمن». كل حرف هيرسم الأب، وهتكتب state لحاجة محدش بيقراها.` },
            { lvl: "تطبيق", t: R`**[[Stepper]] ماسك قيمته لوحده.** الأب بيبعتله [[value={chairs}]] ومش سامع. خلّيه يشتغل بالطريقتين من غير ما تلمس [[App.jsx]]. (من قسم ١)`,
              done: R`الأكواب بتزيد لوحدها. والكراسي بتقف عند 4 لأن الأب بيرفض، و «صفّر» بترجّعها 0.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'
import { Stepper } from './Stepper'

export default function App() {
  const [chairs, setChairs] = useState(2)

  return (
    <main>
      <Stepper label="أكواب" defaultValue={1} />
      <Stepper label="كراسي" value={chairs} onValueChange={n => n <= 4 && setChairs(n)} />
      <button id="reset" onClick={() => setChairs(0)}>صفّر الكراسي</button>
    </main>
  )
}
//// Stepper.jsx
import { useState } from 'react'

export function Stepper({ label, defaultValue = 0 }) {
  const [count, setCount] = useState(defaultValue)

  return (
    <p>
      {label}: <button type="button" aria-label={'أقل ' + label} onClick={() => setCount(count - 1)}>-</button>{' '}
      <output>{count}</output>{' '}
      <button type="button" aria-label={'أكتر ' + label} onClick={() => setCount(count + 1)}>+</button>
    </p>
  )
}`,
                checks: [
                  { say: R`الأكواب شغالة لوحدها من 1`, run: R`const out = () => $$('main output').map(x => x.textContent.trim()), plus = i => $$('main button')[i * 2 + 1], minus = i => $$('main button')[i * 2]; if (out()[0] !== '1') return false; await click(plus(0)); await click(plus(0)); await click(minus(0)); return out()[0] === '2'` },
                  { say: R`الكراسي بتبدأ من قيمة الأب، وبتقف عند 4`, run: R`const out = () => $$('main output').map(x => x.textContent.trim()), plus = i => $$('main button')[i * 2 + 1], minus = i => $$('main button')[i * 2]; if (out()[1] !== '2') return false; await click(plus(1)); const a = out()[1]; await click(plus(1)); await click(plus(1)); return a === '3' && out()[1] === '4'` },
                  { say: R`«صفّر» بتوصل، و 0 قيمة عادية`, run: R`const out = () => $$('main output').map(x => x.textContent.trim()), plus = i => $$('main button')[i * 2 + 1], minus = i => $$('main button')[i * 2]; await click(plus(1)); await click('#reset'); const a = out()[1]; await click(plus(1)); const c = out()[1]; await click('#reset'); return a === '0' && c === '1' && out()[1] === '0'` },
                  { say: R`بيقول القيمة الجديدة في الحالتين`, run: R`const got = []; const r = await render(el('main', {}, el('Stepper', { label: 'أ', defaultValue: 7, onValueChange: v => got.push('أ' + v) }), el('Stepper', { label: 'ب', value: 3, onValueChange: v => got.push('ب' + v) }))); const b = [...r.querySelectorAll('button')]; await click(b[1]); await click(b[2]); return got.join() === 'أ8,ب2' && [...r.querySelectorAll('output')].map(x => x.textContent.trim()).join() === '8,3'` },
                  { say: R`ومن غير [[onValueChange]] مبيقعش`, run: R`const r = await render(el('main', {}, el('Stepper', { label: 'أ' }))); await click([...r.querySelectorAll('button')][1]); return errors().length === 0 && r.querySelector('output').textContent.trim() === '1'` }
                ],
                bad: [
                  { why: "نسخة من [[value]] في الـ state", code: R`import { useState } from 'react'
import { Stepper } from './Stepper'

export default function App() {
  const [chairs, setChairs] = useState(2)

  return (
    <main>
      <Stepper label="أكواب" defaultValue={1} />
      <Stepper label="كراسي" value={chairs} onValueChange={n => n <= 4 && setChairs(n)} />
      <button id="reset" onClick={() => setChairs(0)}>صفّر الكراسي</button>
    </main>
  )
}
//// Stepper.jsx
import { useState } from 'react'

export function Stepper({ label, value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(value ?? defaultValue)
  const count = inner

  function change(next) {
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {label}: <button type="button" aria-label={'أقل ' + label} onClick={() => change(count - 1)}>-</button>{' '}
      <output>{count}</output>{' '}
      <button type="button" aria-label={'أكتر ' + label} onClick={() => change(count + 1)}>+</button>
    </p>
  )
}` },
                  { why: "0 بتتفهم «مفيش»", code: R`import { useState } from 'react'
import { Stepper } from './Stepper'

export default function App() {
  const [chairs, setChairs] = useState(2)

  return (
    <main>
      <Stepper label="أكواب" defaultValue={1} />
      <Stepper label="كراسي" value={chairs} onValueChange={n => n <= 4 && setChairs(n)} />
      <button id="reset" onClick={() => setChairs(0)}>صفّر الكراسي</button>
    </main>
  )
}
//// Stepper.jsx
import { useState } from 'react'

export function Stepper({ label, value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = Boolean(value)
  const count = isControlled ? value : inner

  function change(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {label}: <button type="button" aria-label={'أقل ' + label} onClick={() => change(count - 1)}>-</button>{' '}
      <output>{count}</output>{' '}
      <button type="button" aria-label={'أكتر ' + label} onClick={() => change(count + 1)}>+</button>
    </p>
  )
}` },
                  { why: "[[onValueChange]] للـ controlled بس", code: R`import { useState } from 'react'
import { Stepper } from './Stepper'

export default function App() {
  const [chairs, setChairs] = useState(2)

  return (
    <main>
      <Stepper label="أكواب" defaultValue={1} />
      <Stepper label="كراسي" value={chairs} onValueChange={n => n <= 4 && setChairs(n)} />
      <button id="reset" onClick={() => setChairs(0)}>صفّر الكراسي</button>
    </main>
  )
}
//// Stepper.jsx
import { useState } from 'react'

export function Stepper({ label, value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const count = isControlled ? value : inner

  function change(next) {
    if (isControlled) onValueChange?.(next)
    else setInner(next)
  }

  return (
    <p>
      {label}: <button type="button" aria-label={'أقل ' + label} onClick={() => change(count - 1)}>-</button>{' '}
      <output>{count}</output>{' '}
      <button type="button" aria-label={'أكتر ' + label} onClick={() => change(count + 1)}>+</button>
    </p>
  )
}` },
                  { why: "بينادي من غير ما يسأل موجودة ولا لأ", code: R`import { useState } from 'react'
import { Stepper } from './Stepper'

export default function App() {
  const [chairs, setChairs] = useState(2)

  return (
    <main>
      <Stepper label="أكواب" defaultValue={1} />
      <Stepper label="كراسي" value={chairs} onValueChange={n => n <= 4 && setChairs(n)} />
      <button id="reset" onClick={() => setChairs(0)}>صفّر الكراسي</button>
    </main>
  )
}
//// Stepper.jsx
import { useState } from 'react'

export function Stepper({ label, value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const count = isControlled ? value : inner

  function change(next) {
    if (!isControlled) setInner(next)
    onValueChange(next)
  }

  return (
    <p>
      {label}: <button type="button" aria-label={'أقل ' + label} onClick={() => change(count - 1)}>-</button>{' '}
      <output>{count}</output>{' '}
      <button type="button" aria-label={'أكتر ' + label} onClick={() => change(count + 1)}>+</button>
    </p>
  )
}` },
                  { why: "controlled وبس", code: R`import { useState } from 'react'
import { Stepper } from './Stepper'

export default function App() {
  const [chairs, setChairs] = useState(2)

  return (
    <main>
      <Stepper label="أكواب" defaultValue={1} />
      <Stepper label="كراسي" value={chairs} onValueChange={n => n <= 4 && setChairs(n)} />
      <button id="reset" onClick={() => setChairs(0)}>صفّر الكراسي</button>
    </main>
  )
}
//// Stepper.jsx
import { useState } from 'react'

export function Stepper({ label, value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const count = isControlled ? value : inner

  function change(next) {
    onValueChange?.(next)
  }

  return (
    <p>
      {label}: <button type="button" aria-label={'أقل ' + label} onClick={() => change(count - 1)}>-</button>{' '}
      <output>{count}</output>{' '}
      <button type="button" aria-label={'أكتر ' + label} onClick={() => change(count + 1)}>+</button>
    </p>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
import { Stepper } from './Stepper'

export default function App() {
  const [chairs, setChairs] = useState(2)

  return (
    <main>
      <Stepper label="أكواب" defaultValue={1} />
      <Stepper label="كراسي" value={chairs} onValueChange={n => n <= 4 && setChairs(n)} />
      <button id="reset" onClick={() => setChairs(0)}>صفّر الكراسي</button>
    </main>
  )
}
//// Stepper.jsx
import { useState } from 'react'

function useControllable(value, defaultValue, onChange) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  return [isControlled ? value : inner, next => { if (!isControlled) setInner(next); onChange?.(next) }]
}

export function Stepper({ label, value, defaultValue = 0, onValueChange }) {
  const [count, change] = useControllable(value, defaultValue, onValueChange)

  return (
    <p>
      {label}: <button type="button" aria-label={'أقل ' + label} onClick={() => change(count - 1)}>-</button>{' '}
      <output>{count}</output>{' '}
      <button type="button" aria-label={'أكتر ' + label} onClick={() => change(count + 1)}>+</button>
    </p>
  )
}`,
                  R`import { useState } from 'react'
import { Stepper } from './Stepper'

export default function App() {
  const [chairs, setChairs] = useState(2)

  return (
    <main>
      <Stepper label="أكواب" defaultValue={1} />
      <Stepper label="كراسي" value={chairs} onValueChange={n => n <= 4 && setChairs(n)} />
      <button id="reset" onClick={() => setChairs(0)}>صفّر الكراسي</button>
    </main>
  )
}
//// Stepper.jsx
import { useState } from 'react'

export function Stepper({ label, value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const count = isControlled ? value : inner

  function change(next) {
    setInner(next)
    if (onValueChange) onValueChange(next)
  }

  return (
    <p>
      {label}: <button type="button" aria-label={'أقل ' + label} onClick={() => change(count - 1)}>-</button>{' '}
      <output>{count}</output>{' '}
      <button type="button" aria-label={'أكتر ' + label} onClick={() => change(count + 1)}>+</button>
    </p>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useState } from 'react'
import { Stepper } from './Stepper'

export default function App() {
  const [chairs, setChairs] = useState(2)

  return (
    <main>
      <Stepper label="أكواب" defaultValue={1} />
      <Stepper label="كراسي" value={chairs} onValueChange={n => n <= 4 && setChairs(n)} />
      <button id="reset" onClick={() => setChairs(0)}>صفّر الكراسي</button>
    </main>
  )
}
//// Stepper.jsx
import { useState } from 'react'

export function Stepper({ label, value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const count = isControlled ? value : inner

  function change(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {label}: <button type="button" aria-label={'أقل ' + label} onClick={() => change(count - 1)}>-</button>{' '}
      <output>{count}</output>{' '}
      <button type="button" aria-label={'أكتر ' + label} onClick={() => change(count + 1)}>+</button>
    </p>
  )
}
~~~

- الـ [[JSX]] متغيرش غير إن [[setCount]] بقت [[change]]. القرار كله في التلات سطور الأولى.
- [[value={chairs}]] و [[chairs]] بـ 0: لسه controlled، عشان بنقارن بـ [[undefined]] مش بنسأل «فيه قيمة؟».
- **الغلطة الشائعة:** [[useState(value ?? defaultValue)]]. أول رسمة صح، فبتفتكرها خلصت. و «صفّر» مش بتوصل.` },
            { lvl: "تطبيق", t: R`**«اقفل الملاحظات» مبتقفلش.** افتح «ملاحظات الدكتور»، ودوس الزرار اللي تحت: لسه مفتوحة. وعند الأب [[open]] بقت [[false]] فعلًا. العطل في [[Notes]]. (من قسم ٣)`,
              done: R`الزرار بيقفلها، و «الحساسية» لسه بتفتح وتقفل لوحدها.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(defaultOpen)
  const isOpen = open || inner

  function toggle() {
    setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}`,
                checks: [
                  { say: R`بتفتح بدوسة، وبتقفل من زرارها`, run: R`const ex = () => $$('main [aria-expanded]').map(b => b.getAttribute('aria-expanded')).join(); if (ex() !== 'false,true') return false; await click($$('main [aria-expanded]')[0]); const a = ex(); await click($$('main [aria-expanded]')[0]); return a === 'true,true' && ex() === 'false,true'` },
                  { say: R`«اقفل الملاحظات» بتقفلها`, run: R`const ex = () => $$('main [aria-expanded]').map(b => b.getAttribute('aria-expanded')).join(); await click($$('main [aria-expanded]')[0]); const a = ex(); await click('#close'); return a === 'true,true' && ex() === 'false,true' && !text().includes('الأشعة')` },
                  { say: R`«الحساسية» لوحدها`, run: R`const ex = () => $$('main [aria-expanded]').map(b => b.getAttribute('aria-expanded')).join(); await click($$('main [aria-expanded]')[1]); const a = ex(); await click($$('main [aria-expanded]')[1]); return a === 'false,false' && ex() === 'false,true'` },
                  { say: R`الأب رافض يفتحها: بتفضل مقفولة`, run: R`const got = [], r = await render(el('Notes', { title: 'ملاحظة', open: false, onOpenChange: v => got.push(v) }, 'سر')); const b = r.querySelector('button'); await click(b); await click(b); return b.getAttribute('aria-expanded') === 'false' && !r.textContent.includes('سر') && got.join() === 'true,true'` },
                  { say: R`وبتفتح تاني بعد ما اتقفلت من برّه`, run: R`const ex = () => $$('main [aria-expanded]').map(b => b.getAttribute('aria-expanded')).join(); const b = () => $$('main [aria-expanded]')[0]; await click(b()); await click('#close'); await click(b()); return ex() === 'true,true' && text().includes('الأشعة')` }
                ],
                bad: [
                  { why: "الأب بس: [[defaultOpen]] مبقتش شغالة", code: R`import { useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = open

  function toggle() {
    if (!isControlled) setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}` },
                  { why: "مزامنة بـ effect في اتجاه واحد", code: R`import { useEffect, useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(defaultOpen)
  useEffect(() => { if (open) setInner(true) }, [open])
  const isOpen = open || inner

  function toggle() {
    setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}` },
                  { why: "[[key]] بيعيد الـ component لما الأب يغيّر: ولما الأب يرفض، بتفتح لوحدها", code: R`import { useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(open ?? defaultOpen)
  const isOpen = inner

  function toggle() {
    setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes key={String(open)} title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}` },
                  { why: "نسخة بـ effect في الاتجاهين: برضه بتفتح والأب رافض", code: R`import { useEffect, useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(defaultOpen)
  useEffect(() => { if (open !== undefined) setInner(open) }, [open])
  const isOpen = inner

  function toggle() {
    setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}` },
                  { why: "الشرط اتقلب", code: R`import { useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(defaultOpen)
  const isControlled = open === undefined
  const isOpen = isControlled ? open : inner

  function toggle() {
    if (!isControlled) setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}` },
                  { why: "الأب مبقاش يعرف", code: R`import { useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : inner

  function toggle() {
    if (!isControlled) setInner(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(defaultOpen)
  const isOpen = open ?? inner

  function toggle() {
    if (open === undefined) setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}`,
                  R`import { useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : inner

  function toggle() {
    setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen ? <p>{children}</p> : null}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useState } from 'react'

function Notes({ title, open, defaultOpen = false, onOpenChange, children }) {
  const [inner, setInner] = useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : inner

  function toggle() {
    if (!isControlled) setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <section>
      <button type="button" aria-expanded={isOpen} onClick={toggle}>{title}</button>
      {isOpen && <p>{children}</p>}
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <Notes title="ملاحظات الدكتور" open={open} onOpenChange={setOpen}>يعيد الأشعة بعد شهر.</Notes>
      <Notes title="الحساسية" defaultOpen>بنسلين.</Notes>
      <button id="close" onClick={() => setOpen(false)}>اقفل الملاحظات</button>
    </main>
  )
}
~~~

- أول دوسة حطت [[true]] في الاتنين: الأب، و [[inner]]. الزرار رجّع الأب [[false]]، و [[false || true]] بتطلع [[true]].
- [[open ?? inner]] كانت هتنفع هنا كمان: [[false]] مش [[null]]. بس لو القيمة ممكن تبقى [[null]]، زي نجمة لسه متختارتش، هتقع في نفس العطل. [[!== undefined]] بتنفع في الاتنين.
- **الغلطة الشائعة:** تصلّحها بـ [[useEffect]] تنسخ [[open]] في [[inner]]. قيمتين لنفس الحاجة، ورسمة زيادة. ولو الأب رفض يفتحها، هتفتح برضه. [[key={String(open)}]] نفس الكلام.` },
            { lvl: "تطبيق", t: R`**اختيار المريض بيختفي.** افتح الشاشة، واختار 2، وبعدها دوس «التقييم القديم وصل»: الـ 2 راحت، و «هيتبعت» مكنتش شايفاها أصلًا. صلّح [[App]] بس: اختيار المريض يكسب، ولو مختارش تظهر القديمة. (من قسم ٤)`,
              done: R`اختار 2 وحمّل: لسه 2 في المكانين. ومن غير اختيار، التحميل بيجيب 5.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'

function Rating({ value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const stars = isControlled ? value : inner

  function pick(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {[1, 2, 3, 4, 5].map(n => <button key={n} type="button" aria-pressed={stars === n} onClick={() => pick(n)}>{n}</button>)}
      {' '}<output>{stars}</output>
    </p>
  )
}

export default function App() {
  const [saved, setSaved] = useState()

  return (
    <main>
      <Rating value={saved} onValueChange={next => saved !== undefined && setSaved(next)} />
      <button id="load" onClick={() => setSaved(5)}>التقييم القديم وصل</button>
      <p>هيتبعت: <b>{saved ?? 0}</b></p>
    </main>
  )
}`,
                checks: [
                  { say: R`قبل التحميل: اختيار المريض واصل للأب`, run: R`const st = () => $('main output').textContent.trim() + '/' + $('main b').textContent.trim(), star = n => $$('main button').find(b => b.textContent.trim() === String(n)); if (st() !== '0/0') return false; await click(star(2)); return st() === '2/2'` },
                  { say: R`التحميل مبيمسحش الاختيار`, run: R`const st = () => $('main output').textContent.trim() + '/' + $('main b').textContent.trim(), star = n => $$('main button').find(b => b.textContent.trim() === String(n)); await click(star(2)); await click('#load'); return st() === '2/2'` },
                  { say: R`مختارش؟ القديمة بتظهر`, run: R`const st = () => $('main output').textContent.trim() + '/' + $('main b').textContent.trim(), star = n => $$('main button').find(b => b.textContent.trim() === String(n)); await click('#load'); return st() === '5/5'` },
                  { say: R`وبعد التحميل لسه بيقدر يغيّر`, run: R`const st = () => $('main output').textContent.trim() + '/' + $('main b').textContent.trim(), star = n => $$('main button').find(b => b.textContent.trim() === String(n)); await click('#load'); await click(star(3)); const a = st(); await click(star(1)); return a === '3/3' && st() === '1/1'` },
                  { say: R`[[Rating]] زي ما هو`, run: R`return /isControlled \? value : inner/.test(src)` }
                ],
                bad: [
                  { why: "قيمة من أول رسمة، بس التحميل بيكسب", code: R`import { useState } from 'react'

function Rating({ value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const stars = isControlled ? value : inner

  function pick(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {[1, 2, 3, 4, 5].map(n => <button key={n} type="button" aria-pressed={stars === n} onClick={() => pick(n)}>{n}</button>)}
      {' '}<output>{stars}</output>
    </p>
  )
}

export default function App() {
  const [saved, setSaved] = useState(0)

  return (
    <main>
      <Rating value={saved} onValueChange={setSaved} />
      <button id="load" onClick={() => setSaved(5)}>التقييم القديم وصل</button>
      <p>هيتبعت: <b>{saved}</b></p>
    </main>
  )
}` },
                  { why: "[[defaultValue]]: القديمة مبتظهرش", code: R`import { useState } from 'react'

function Rating({ value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const stars = isControlled ? value : inner

  function pick(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {[1, 2, 3, 4, 5].map(n => <button key={n} type="button" aria-pressed={stars === n} onClick={() => pick(n)}>{n}</button>)}
      {' '}<output>{stars}</output>
    </p>
  )
}

export default function App() {
  const [saved, setSaved] = useState()
  const [picked, setPicked] = useState(null)

  return (
    <main>
      <Rating defaultValue={saved} onValueChange={setPicked} />
      <button id="load" onClick={() => setSaved(5)}>التقييم القديم وصل</button>
      <p>هيتبعت: <b>{picked ?? saved ?? 0}</b></p>
    </main>
  )
}` },
                  { why: "لسه بتبدأ [[undefined]]", code: R`import { useState } from 'react'

function Rating({ value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const stars = isControlled ? value : inner

  function pick(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {[1, 2, 3, 4, 5].map(n => <button key={n} type="button" aria-pressed={stars === n} onClick={() => pick(n)}>{n}</button>)}
      {' '}<output>{stars}</output>
    </p>
  )
}

export default function App() {
  const [saved, setSaved] = useState()
  const [picked, setPicked] = useState(null)

  return (
    <main>
      <Rating value={saved} onValueChange={setPicked} />
      <button id="load" onClick={() => setSaved(5)}>التقييم القديم وصل</button>
      <p>هيتبعت: <b>{picked ?? saved ?? 0}</b></p>
    </main>
  )
}` },
                  { why: "القديمة بتكسب", code: R`import { useState } from 'react'

function Rating({ value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const stars = isControlled ? value : inner

  function pick(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {[1, 2, 3, 4, 5].map(n => <button key={n} type="button" aria-pressed={stars === n} onClick={() => pick(n)}>{n}</button>)}
      {' '}<output>{stars}</output>
    </p>
  )
}

export default function App() {
  const [saved, setSaved] = useState()
  const [picked, setPicked] = useState(null)

  return (
    <main>
      <Rating value={saved ?? picked ?? 0} onValueChange={setPicked} />
      <button id="load" onClick={() => setSaved(5)}>التقييم القديم وصل</button>
      <p>هيتبعت: <b>{picked ?? saved ?? 0}</b></p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

function Rating({ value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const stars = isControlled ? value : inner

  function pick(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {[1, 2, 3, 4, 5].map(n => <button key={n} type="button" aria-pressed={stars === n} onClick={() => pick(n)}>{n}</button>)}
      {' '}<output>{stars}</output>
    </p>
  )
}

export default function App() {
  const [saved, setSaved] = useState()
  const [picked, setPicked] = useState()
  const stars = picked === undefined ? saved || 0 : picked

  return (
    <main>
      <Rating value={stars} onValueChange={setPicked} />
      <button id="load" onClick={() => setSaved(5)}>التقييم القديم وصل</button>
      <p>هيتبعت: <b>{stars}</b></p>
    </main>
  )
}`,
                  R`import { useState } from 'react'

function Rating({ value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const stars = isControlled ? value : inner

  function pick(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {[1, 2, 3, 4, 5].map(n => <button key={n} type="button" aria-pressed={stars === n} onClick={() => pick(n)}>{n}</button>)}
      {' '}<output>{stars}</output>
    </p>
  )
}

export default function App() {
  const [stars, setStars] = useState(0)
  const [touched, setTouched] = useState(false)

  return (
    <main>
      <Rating value={stars} onValueChange={n => { setTouched(true); setStars(n) }} />
      <button id="load" onClick={() => touched || setStars(5)}>التقييم القديم وصل</button>
      <p>هيتبعت: <b>{stars}</b></p>
    </main>
  )
}`]
              },
              sol: R`~~~react 180 الحل App.jsx
import { useState } from 'react'

function Rating({ value, defaultValue = 0, onValueChange }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const stars = isControlled ? value : inner

  function pick(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return (
    <p>
      {[1, 2, 3, 4, 5].map(n => <button key={n} type="button" aria-pressed={stars === n} onClick={() => pick(n)}>{n}</button>)}
      {' '}<output>{stars}</output>
    </p>
  )
}

export default function App() {
  const [saved, setSaved] = useState()
  const [picked, setPicked] = useState(null)

  return (
    <main>
      <Rating value={picked ?? saved ?? 0} onValueChange={setPicked} />
      <button id="load" onClick={() => setSaved(5)}>التقييم القديم وصل</button>
      <p>هيتبعت: <b>{picked ?? saved ?? 0}</b></p>
    </main>
  )
}
~~~

- [[picked ?? saved ?? 0]] مبتبقاش [[undefined]] أبدًا، فـ [[Rating]] ماسكاه [[App]] من أول رسمة.
- [[saved]] من السيرفر، و [[picked]] من المريض. حاجتين مختلفتين، فـ state لكل واحدة، والأولوية مكتوبة في سطر.
- **الغلطة الشائعة:** state واحدة بتبدأ بـ 0. الـ [[undefined]] راحت، والتحميل لسه بيكتب فوق اختيار المريض.` },
            { lvl: "تحدي", t: R`**متسيبش الملحوظة تضيع.** خلّي [[Tabs]] يقبل [[value]] و [[onValueChange]]، ولسه شغال بـ [[defaultValue]]. وفي [[App]]: لو فيه ملحوظة مكتوبة، التاب ميتغيرش ويظهر «احفظ الملحوظة أو امسحها الأول» في الـ [[role="alert"]]. و «احفظ» تفضّيها وتفتح «المرضى». (من قسم ١ و ٢)`,
              done: R`اكتب ودوس «المرضى»: مكانك، والرسالة. احفظ: اتنقلت. ارجع: الخانة والرسالة فاضيين.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import { Tab, TabPanel, Tabs } from './Tabs'

export default function App() {
  const [note, setNote] = useState('')

  function save() {
    console.log('اتحفظت: ' + note)
    setNote('')
  }

  return (
    <main>
      <Tabs defaultValue="note">
        <Tab value="note">ملحوظة</Tab> <Tab value="list">المرضى</Tab>
        <TabPanel value="note">
          <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
          <button id="save" onClick={save}>احفظ</button>
          <p role="alert"></p>
        </TabPanel>
        <TabPanel value="list"><p>سلمى، كريم</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue)

  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>
}

export function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext)
  return (
    <button type="button" role="tab" aria-selected={active === value} onClick={() => setActive(value)}>
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active } = useContext(TabsContext)
  return <div role="tabpanel" hidden={active !== value}>{children}</div>
}`,
                checks: [
                  { say: R`من غير ملحوظة التابات عادية`, run: R`const on = () => $$('main [role=tab]').findIndex(t => t.getAttribute('aria-selected') === 'true'), tab = i => $$('main [role=tab]')[i], box = () => $('main input'), al = () => $('main [role=alert]').textContent.trim(); await click(tab(1)); const a = on(); await click(tab(0)); return a === 1 && on() === 0 && al() === ''` },
                  { say: R`بملحوظة: مكانك، ومعاها رسالة`, run: R`const on = () => $$('main [role=tab]').findIndex(t => t.getAttribute('aria-selected') === 'true'), tab = i => $$('main [role=tab]')[i], box = () => $('main input'), al = () => $('main [role=alert]').textContent.trim(); await type(box(), 'أشعة'); await click(tab(1)); return on() === 0 && !$$('main [role=tabpanel]')[0].hidden && box().value === 'أشعة' && al().length > 5` },
                  { say: R`«احفظ» بتنقل وتفضّي`, run: R`const on = () => $$('main [role=tab]').findIndex(t => t.getAttribute('aria-selected') === 'true'), tab = i => $$('main [role=tab]')[i], box = () => $('main input'), al = () => $('main [role=alert]').textContent.trim(); await type(box(), 'أشعة'); await click(tab(1)); await click('#save'); const a = on(); await click(tab(0)); return a === 1 && on() === 0 && box().value === '' && al() === ''` },
                  { say: R`مسح الملحوظة بيفتح الطريق`, run: R`const on = () => $$('main [role=tab]').findIndex(t => t.getAttribute('aria-selected') === 'true'), tab = i => $$('main [role=tab]')[i], box = () => $('main input'), al = () => $('main [role=alert]').textContent.trim(); await type(box(), 'أ'); await click(tab(1)); await type(box(), ''); await click(tab(1)); return on() === 1` },
                  { say: R`دوسة على التاب اللي انت فيه مبتزعقش`, run: R`const on = () => $$('main [role=tab]').findIndex(t => t.getAttribute('aria-selected') === 'true'), tab = i => $$('main [role=tab]')[i], box = () => $('main input'), al = () => $('main [role=alert]').textContent.trim(); await type(box(), 'أشعة'); await click(tab(0)); return on() === 0 && al() === ''` },
                  { say: R`و [[Tabs]] لسه شغال لوحده`, run: R`const got = []; const r = await render(el('main', {}, el('Tabs', { defaultValue: 'b', onValueChange: v => got.push(v) }, el('Tab', { value: 'a' }, 'أ'), el('Tab', { value: 'b' }, 'ب')))); const t = [...r.querySelectorAll('[role=tab]')], s = () => t.map(x => x.getAttribute('aria-selected')).join(); const a = s(); await click(t[0]); return a === 'false,true' && s() === 'true,false' && got.join() === 'a'` }
                ],
                bad: [
                  { why: "الأب بيزعق، والتاب بيتغيّر برضه", code: R`import { useState } from 'react'
import { Tab, TabPanel, Tabs } from './Tabs'

export default function App() {
  const [tab, setTab] = useState('note')
  const [note, setNote] = useState('')
  const [warning, setWarning] = useState('')

  function handleTabChange(next) {
    if (note !== '' && next !== tab) setWarning('احفظ الملحوظة أو امسحها الأول')
    setTab(next)
  }

  function save() {
    console.log('اتحفظت: ' + note)
    setNote('')
    setWarning('')
    setTab('list')
  }

  return (
    <main>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <Tab value="note">ملحوظة</Tab> <Tab value="list">المرضى</Tab>
        <TabPanel value="note">
          <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
          <button id="save" onClick={save}>احفظ</button>
          <p role="alert">{warning}</p>
        </TabPanel>
        <TabPanel value="list"><p>سلمى، كريم</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ value, defaultValue, onValueChange, children }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const active = isControlled ? value : inner

  function setActive(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>
}

export function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext)
  return (
    <button type="button" role="tab" aria-selected={active === value} onClick={() => setActive(value)}>
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active } = useContext(TabsContext)
  return <div role="tabpanel" hidden={active !== value}>{children}</div>
}` },
                  { why: "[[Tabs]] بقى controlled وبس", code: R`import { useState } from 'react'
import { Tab, TabPanel, Tabs } from './Tabs'

export default function App() {
  const [tab, setTab] = useState('note')
  const [note, setNote] = useState('')
  const [warning, setWarning] = useState('')

  function handleTabChange(next) {
    if (note !== '' && next !== tab) return setWarning('احفظ الملحوظة أو امسحها الأول')
    setTab(next)
  }

  function save() {
    console.log('اتحفظت: ' + note)
    setNote('')
    setWarning('')
    setTab('list')
  }

  return (
    <main>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <Tab value="note">ملحوظة</Tab> <Tab value="list">المرضى</Tab>
        <TabPanel value="note">
          <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
          <button id="save" onClick={save}>احفظ</button>
          <p role="alert">{warning}</p>
        </TabPanel>
        <TabPanel value="list"><p>سلمى، كريم</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ value, defaultValue, onValueChange, children }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const active = isControlled ? value : inner

  function setActive(next) {
    onValueChange?.(next)
  }

  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>
}

export function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext)
  return (
    <button type="button" role="tab" aria-selected={active === value} onClick={() => setActive(value)}>
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active } = useContext(TabsContext)
  return <div role="tabpanel" hidden={active !== value}>{children}</div>
}` },
                  { why: "الرسالة بتفضل بعد الحفظ", code: R`import { useState } from 'react'
import { Tab, TabPanel, Tabs } from './Tabs'

export default function App() {
  const [tab, setTab] = useState('note')
  const [note, setNote] = useState('')
  const [warning, setWarning] = useState('')

  function handleTabChange(next) {
    if (note !== '' && next !== tab) return setWarning('احفظ الملحوظة أو امسحها الأول')
    setTab(next)
  }

  function save() {
    console.log('اتحفظت: ' + note)
    setNote('')
    setTab('list')
  }

  return (
    <main>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <Tab value="note">ملحوظة</Tab> <Tab value="list">المرضى</Tab>
        <TabPanel value="note">
          <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
          <button id="save" onClick={save}>احفظ</button>
          <p role="alert">{warning}</p>
        </TabPanel>
        <TabPanel value="list"><p>سلمى، كريم</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ value, defaultValue, onValueChange, children }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const active = isControlled ? value : inner

  function setActive(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>
}

export function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext)
  return (
    <button type="button" role="tab" aria-selected={active === value} onClick={() => setActive(value)}>
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active } = useContext(TabsContext)
  return <div role="tabpanel" hidden={active !== value}>{children}</div>
}` },
                  { why: "زرار التاب متقفل بـ [[disabled]] من غير رسالة", code: R`import { useState } from 'react'
import { Tab, TabPanel, Tabs } from './Tabs'

export default function App() {
  const [tab, setTab] = useState('note')
  const [note, setNote] = useState('')
  const [warning, setWarning] = useState('')

  function handleTabChange(next) {
    if (note !== '' && next !== tab) return
    setTab(next)
  }

  function save() {
    console.log('اتحفظت: ' + note)
    setNote('')
    setWarning('')
    setTab('list')
  }

  return (
    <main>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <Tab value="note">ملحوظة</Tab> <Tab value="list">المرضى</Tab>
        <TabPanel value="note">
          <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
          <button id="save" onClick={save}>احفظ</button>
          <p role="alert">{warning}</p>
        </TabPanel>
        <TabPanel value="list"><p>سلمى، كريم</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ value, defaultValue, onValueChange, children }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const active = isControlled ? value : inner

  function setActive(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>
}

export function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext)
  return (
    <button type="button" role="tab" aria-selected={active === value} onClick={() => setActive(value)}>
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active } = useContext(TabsContext)
  return <div role="tabpanel" hidden={active !== value}>{children}</div>
}` }
                ],
                also: [R`import { useState } from 'react'
import { Tab, TabPanel, Tabs } from './Tabs'

export default function App() {
  const [tab, setTab] = useState('note')
  const [note, setNote] = useState('')
  const [warning, setWarning] = useState('')

  function handleTabChange(next) {
    if (next === tab) return
    if (note) {
      setWarning('احفظ الملحوظة أو امسحها الأول')
      return
    }
    setWarning('')
    setTab(next)
  }

  function save() {
    console.log('اتحفظت: ' + note)
    setNote('')
    setWarning('')
    setTab('list')
  }

  return (
    <main>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <Tab value="note">ملحوظة</Tab> <Tab value="list">المرضى</Tab>
        <TabPanel value="note">
          <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
          <button id="save" onClick={save}>احفظ</button>
          <p role="alert">{warning}</p>
        </TabPanel>
        <TabPanel value="list"><p>سلمى، كريم</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ value, defaultValue, onValueChange, children }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const active = value === undefined ? inner : value

  function setActive(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>
}

export function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext)
  return (
    <button type="button" role="tab" aria-selected={active === value} onClick={() => setActive(value)}>
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active } = useContext(TabsContext)
  return <div role="tabpanel" hidden={active !== value}>{children}</div>
}`,
                  R`import { useState } from 'react'
import { Tab, TabPanel, Tabs } from './Tabs'

export default function App() {
  const [tab, setTab] = useState('note')
  const [note, setNote] = useState('')
  const [warning, setWarning] = useState('')

  function handleTabChange(next) {
    if (note.trim() && next !== tab) return setWarning('احفظ الملحوظة أو امسحها الأول')
    setTab(next)
  }

  function save() {
    console.log('اتحفظت: ' + note)
    setNote('')
    setWarning('')
    setTab('list')
  }

  return (
    <main>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <Tab value="note">ملحوظة</Tab> <Tab value="list">المرضى</Tab>
        <TabPanel value="note">
          <input aria-label="الملحوظة" value={note} onChange={e => { setNote(e.target.value); setWarning('') }} />
          <button id="save" onClick={save}>احفظ</button>
          <p role="alert">{warning}</p>
        </TabPanel>
        <TabPanel value="list"><p>سلمى، كريم</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ value, defaultValue, onValueChange, children }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const active = isControlled ? value : inner

  function setActive(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>
}

export function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext)
  return (
    <button type="button" role="tab" aria-selected={active === value} onClick={() => setActive(value)}>
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active } = useContext(TabsContext)
  return <div role="tabpanel" hidden={active !== value}>{children}</div>
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useState } from 'react'
import { Tab, TabPanel, Tabs } from './Tabs'

export default function App() {
  const [tab, setTab] = useState('note')
  const [note, setNote] = useState('')
  const [warning, setWarning] = useState('')

  function handleTabChange(next) {
    if (note !== '' && next !== tab) return setWarning('احفظ الملحوظة أو امسحها الأول')
    setTab(next)
  }

  function save() {
    console.log('اتحفظت: ' + note)
    setNote('')
    setWarning('')
    setTab('list')
  }

  return (
    <main>
      <Tabs value={tab} onValueChange={handleTabChange}>
        <Tab value="note">ملحوظة</Tab> <Tab value="list">المرضى</Tab>
        <TabPanel value="note">
          <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
          <button id="save" onClick={save}>احفظ</button>
          <p role="alert">{warning}</p>
        </TabPanel>
        <TabPanel value="list"><p>سلمى، كريم</p></TabPanel>
      </Tabs>
    </main>
  )
}
//// Tabs.jsx
import { createContext, useContext, useState } from 'react'

const TabsContext = createContext(null)

export function Tabs({ value, defaultValue, onValueChange, children }) {
  const [inner, setInner] = useState(defaultValue)
  const isControlled = value !== undefined
  const active = isControlled ? value : inner

  function setActive(next) {
    if (!isControlled) setInner(next)
    onValueChange?.(next)
  }

  return <TabsContext value={{ active, setActive }}>{children}</TabsContext>
}

export function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext)
  return (
    <button type="button" role="tab" aria-selected={active === value} onClick={() => setActive(value)}>
      {children}
    </button>
  )
}

export function TabPanel({ value, children }) {
  const { active } = useContext(TabsContext)
  return <div role="tabpanel" hidden={active !== value}>{children}</div>
}
~~~

- الأب بيرفض بإنه ميغيّرش [[tab]]. [[Tabs]] ملهاش أي علاقة بالملاحظات.
- الـ [[<Tab>]] و [[<TabPanel>]] متلمسوش: هم بيقروا [[active]]، ومش فارق معاهم مين ماسكها.
- **الغلطة الشائعة:** تزوّد لـ [[Tabs]] prop اسمها [[canLeave]]. بكرة شاشة تانية هتعوز [[onBeforeLeave]]. الـ controlled بتغنيك عن الاتنين.` },
            { lvl: "تطبيق", t: R`**اختبر الطريقتين.** [[Rating.jsx]] بتاع قسم ١ في [[react-lab/src]]. اكتب اختبارين: واحد لوحده بـ [[defaultValue={4}]]، وواحد الأب فيه مبيغيّرش القيمة. وفي الاتنين [[onValueChange]] لازم تاخد 5. (من قسم ١)`,
              done: R`الاتنين أخضر. وكل عطل من دول بيوقّع واحد بس: شيل [[if (!isControlled)]] وخلّي [[stars = inner]]، أو شيل [[setInner(next)]].`,
              sol: R`~~~jsx src/Rating.test.jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { Rating } from './Rating'

it('لوحده: بيتغيّر، وبيقول القيمة', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Rating label="النخيل" defaultValue={4} onValueChange={onValueChange} />)

  await user.click(screen.getByRole('radio', { name: '5' }))

  expect(screen.getByRole('radio', { name: '5' })).toBeChecked()
  expect(onValueChange).toHaveBeenCalledWith(5)
})

it('الأب ماسك القيمة ومغيّرهاش: بيفضل مكانه', async () => {
  const user = userEvent.setup()
  const onValueChange = vi.fn()
  render(<Rating label="النخيل" value={4} defaultValue={4} onValueChange={onValueChange} />)

  await user.click(screen.getByRole('radio', { name: '5' }))

  expect(screen.getByRole('radio', { name: '4' })).toBeChecked()
  expect(onValueChange).toHaveBeenCalledWith(5)
})
~~~

- [[value={4}]] ثابتة في الاختبار هي نفسها «أب بيرفض». مش محتاج component تاني.
- [[defaultValue={4}]] مع [[value]] في التاني عشان العطل بتاع [[inner]] يبدأ من نفس المكان ويتمسك من الدوسة، مش من البداية.
- **الغلطة الشائعة:** تختبر [[onValueChange]] بس. الـ component اللي بينادي ومبيتحركش هيعدّي.` }
          ],
          sol: R`التالت مبيتحركش: الأب بيقول [[false]] في كل رسمة، ومفيش [[onCheckedChange]] تغيّرها. ولما تشيل [[checked]]: المفتاح بيشتغل لوحده وبيبدأ مقفول، والأب لسه بيوصله كل تغيير، بس «وقّف الرسايل» مبقتش بتقفله. الأب بيسمع، ومش ماسك.`,
          ref: [
            { t: "react.dev: Controlled and uncontrolled components", url: "https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components" },
            { t: "react.dev: Resetting state with a key", url: "https://react.dev/reference/react/useState#resetting-state-with-a-key" },
            { t: "Radix Primitives: Tabs (value, defaultValue, onValueChange)", url: "https://www.radix-ui.com/primitives/docs/components/tabs" }
          ]
        },
        {
          cmd: "ref كـ prop",
          title: "الأب يوصل لـ input جوه component بتاعك، أو لدوال بتعرّفها انت",
          learn: R`توصّل [[ref]] من الأب لحد الخانة، ولو بينهم كذا component. وتدّي الأب أوامر انت كاتبها بدل العنصر كله. وتقرا [[forwardRef]] في كود قديم.`,
          out: R`فورم بتقف على أول خانة فاضية، ولوحة طابور بتروح لأي دور بأمر واحد.`,
          pre: [{ to: "react/DOM refs", why: R`الـ ref على عنصر، وعلى component واحد` }, { to: "react/props", why: R`[[...props]] بتشيل اللي فاضل` }],
          desc: R`في React 19 الـ [[ref]] اللي الأب بيبعته بيوصل للـ component بتاعك وسط الـ props. تحطه على [[<input>]] فالأب يمسك الخانة نفسها، أو تدّيه لـ [[useImperativeHandle]] فالأب يمسك دوال انت اخترتها.`,
          example: R`import { useRef } from 'react'

function Field({ label, ...props }) {
  return <p><label>{label} <input {...props} /></label></p>
}

export default function App() {
  const nameRef = useRef(null)
  const phoneRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const empty = [nameRef, phoneRef].find(r => r.current.value === '')
    if (empty) empty.current.focus()
    else console.log('اتحجز لـ ' + nameRef.current.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" ref={nameRef} />
      <Field label="الموبايل" ref={phoneRef} />
      <button>احجز</button>
    </form>
  )
}`,
          try: R`[[Field]] مفيهاش كلمة [[ref]] خالص، والمؤشر بيروح للخانة. خمّن وصلت إزاي. وبعدها اكتبها [[function Field({ label })]] و [[<input />]] ودوس «احجز»: إيه الرسالة؟`,
          flag: "script",
          deep: {
            why: R`الخانة بتاعتك لازم تتصرف زي [[<input>]] العادي: الفورم بتقف على أول غلطة، والـ tooltip بيقيس الزرار، ومكتبات الفورمات بتسجّل الخانة بالـ ref. لو الـ component بلع الـ ref، كل ده بيقف.`,
            how: R`[[ref]] بتوصل للـ component وسط الـ props. اللي بيستلمها بيحطها على عنصر، أو يعدّيها لـ component تاني، أو يدّيها لـ [[useImperativeHandle]]. ساعة ما React بتحدّث الصفحة، بتكتب في [[current]] العنصر أو الـ object بتاعك، ولما يخرج من الشاشة بترجّعها [[null]]. عشان كده بتقراها في event أو effect، مش وقت الرسم.`,
            when: R`أي component بيلف [[<input>]] أو [[<button>]] واتعمل عشان يتكرر: عدّي الـ ref. و [[useImperativeHandle]] للأوامر: روح، وقف هنا، وشغّل. الباقي props.`,
            mistakes: R`تنسى تعدّي الـ ref في طبقة من النص (المشكلة فوق). تكتب handle من غير dependencies، أو بـ [[[]]] وجواه state (قسم ٢). تعمل [[open()]] و [[close()]] والـ prop كانت تكفي (قسم ٣). تكتب [[forwardRef]] في كود جديد (قسم ٤).`
          },
          teach: R`## المشكلة: الـ ref ضاعت في النص

الفورم فيها [[PhoneField]]، وجواها [[Field]]، وجواها الخانة. دوس «احجز» والخانة فاضية:

~~~react 170 App.jsx
import { useRef } from 'react'

function Field({ label, ...props }) {
  return <label>{label} <input {...props} /></label>
}

function PhoneField({ defaultValue }) {
  return <Field label="الموبايل" type="tel" dir="ltr" defaultValue={defaultValue} />
}

export default function App() {
  const phoneRef = useRef(null)

  function handleClick() {
    if (phoneRef.current.value === '') phoneRef.current.focus()
  }

  return (
    <main>
      <PhoneField defaultValue="" ref={phoneRef} />{' '}
      <button onClick={handleClick}>احجز</button>
    </main>
  )
}
~~~

~~~text الـ Console
TypeError: Cannot read properties of null (reading 'value')
~~~

[[phoneRef]] اتبعت، و [[PhoneField]] أخد [[defaultValue]] وساب الباقي. ومفيش تحذير: الـ ref prop، والـ component حر ميستخدمهاش.

---

## ١. عدّيها لحد العنصر

سطرين في [[PhoneField]]:

~~~jsx App.jsx
function PhoneField({ defaultValue, ref }) {
  return <Field label="الموبايل" type="tel" dir="ltr" defaultValue={defaultValue} ref={ref} />
}
~~~

و [[Field]] متغيرتش. هي بتاخد [[label]] لوحدها، والباقي في [[...props]]، والـ [[ref]] من الباقي. فـ [[<input {...props} />]] حطتها على الخانة.

لو [[...props]] رايحة لعنصر والـ ref المفروض تروح لعنصر تاني، خدها بالاسم: [[{ label, ref, ...props }]].

والأب مبعتش ref؟ بتوصل [[undefined]]، و React بتتجاهلها.

---

## ٢. أوامر بتاعتك: [[useImperativeHandle]]

لوحة الطابور فيها [[<ul>]] بـ scroll. لو سلّمت الـ [[<ul>]] كله، الأب يقدر يعمل فيه أي حاجة، ولازم يعرف إنها [[<ul>]] أصلًا. هو محتاج أمر واحد: «روح لدور ١٢»:

~~~react 230 App.jsx
import { useImperativeHandle, useRef } from 'react'

const turns = Array.from({ length: 20 }, (_, i) => i + 1)

function Board({ ref }) {
  const listRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      jumpTo(turn) {
        const row = listRef.current.children[turns.indexOf(turn)]
        if (!row) return
        row.scrollIntoView({ block: 'nearest' })
        row.focus()
      },
    }
  }, [])

  return (
    <ul ref={listRef} style={{ height: 90, overflow: 'auto' }}>
      {turns.map(t => <li key={t} tabIndex={-1}>دور {t}</li>)}
    </ul>
  )
}

export default function App() {
  const boardRef = useRef(null)

  function handleClick() {
    console.log(Object.keys(boardRef.current), boardRef.current.style)
    boardRef.current.jumpTo(12)
  }

  return <main><Board ref={boardRef} /><button onClick={handleClick}>دور 12 وصل</button></main>
}
~~~

~~~text الـ Console
["jumpTo"] undefined
~~~

[[boardRef.current]] مش عنصر. ده الـ object اللي انت رجّعته، ومفيهوش [[style]] ولا [[remove]]. دور خلص ومبقاش في القايمة؟ الأمر بيرجع من غير ما يوقّع الشاشة. وبكرة تبدّل الـ [[<ul>]] بجدول، والأب مش هيحس.

### [[useImperativeHandle(ref, createHandle, dependencies?)]]

- [[ref]]: اللي جات في الـ props.
- [[createHandle]]: دالة من غير arguments، بترجّع اللي الأب هيمسكه.
- [[dependencies]]: زي [[useEffect]]. القيم اللي [[createHandle]] بتقراها من جوه الـ component. اتغيّرت؟ يتعمل handle جديد.

وهي نفسها بترجّع [[undefined]].

### نسيت الـ dependencies، أو كذبت فيها

دوس «+» مرتين، وبعدها «اقرا من برّه»:

~~~react 170 App.jsx
import { useImperativeHandle, useRef, useState } from 'react'

function Counter({ ref }) {
  const [people, setPeople] = useState(0)

  useImperativeHandle(ref, () => {
    console.log('handle جديد')
    return { read: () => people }
  })

  return <button type="button" onClick={() => setPeople(people + 1)}>+ ({people})</button>
}

export default function App() {
  const ref = useRef(null)
  return <main><Counter ref={ref} /> <button onClick={() => console.log(ref.current.read())}>اقرا من برّه</button></main>
}
~~~

| آخر argument | [[handle جديد]] | «اقرا» |
|---|---|---|
| مفيش | 3 مرات: مع كل رسمة | 2 |
| [[[]]] | مرة | 0: قيمة أول رسمة |
| [[[people]]] | 3: مع كل تغيير | 2 |

جرّب التلاتة. في مشروعك StrictMode بتزوّد واحدة في الأول، فهتلاقيهم 4 و 2 و 4. والـ linter بيمسك التانية: [[React Hook useImperativeHandle has a missing dependency: 'people']]. و [[jumpTo]] فوق بتقرا من ref بس، فـ [[[]]] صح هناك.

---

## ٣. prop ولا أمر؟

| عايز إيه | الطريقة |
|---|---|
| الـ modal يفتح ويقفل | prop: [[open]] |
| الخانة قيمتها كذا | prop: [[value]] |
| روح لصف، قف على خانة، شغّل صوت، علّم على النص | أمر |

«مفتوح» **حالة**: بتفضل، ولازم الشاشة كلها تعرفها. و «روح لصف ١٢» **لحظة**: حصلت وخلصت. لو تقدر تكتبها prop، اكتبها prop.

---

## ٤. كود قديم: [[forwardRef]]

### عنصر واحد

قبل React 19 الـ [[ref]] مكانتش بتوصل في الـ props. كنت بتلف الـ component بـ [[forwardRef]]، وتستلمها argument تاني:

~~~react 170 App.jsx
import { forwardRef, useRef } from 'react'

const OldField = forwardRef(function OldField({ label, ...props }, ref) {
  return <label>{label} <input {...props} ref={ref} /></label>
})

function NewField({ label, ref, ...props }) {
  return <label>{label} <input {...props} ref={ref} /></label>
}

export default function App() {
  const oldRef = useRef(null)
  const newRef = useRef(null)

  return (
    <main>
      <p><OldField label="قديم" ref={oldRef} /> <button onClick={() => oldRef.current.focus()}>قف هنا</button></p>
      <p><NewField label="جديد" ref={newRef} /> <button onClick={() => newRef.current.focus()}>قف هنا</button></p>
    </main>
  )
}
~~~

الاتنين شغالين زي بعض في 19. وفي القديم خد بالك من تلاتة:

- الأب مبعتش ref؟ الـ argument التاني [[null]]، مش [[undefined]].
- ممكن يوصلك دالة بدل object، فمتقراش [[ref.current]] من اللي جالك. عدّيه وخلاص.
- StrictMode بينادي الدالة اللي جوه [[forwardRef]] مرتين في التطوير، زي أي component.

الوثائق بتقول [[forwardRef]] مبقاش لازم، وهيتعلّم عليه deprecated في نسخة جاية. قابلته؟ سيبه لحد ما تعدّل في الملف، وساعتها شيل اللفة وانقل [[ref]] جوه الأقواس.

### كذا طبقة

كل طبقة بتتلف لوحدها، وبتعدّيها للي بعدها:

~~~jsx
const OldPhoneField = forwardRef(function OldPhoneField(props, ref) {
  return <OldField label="الموبايل" type="tel" {...props} ref={ref} />
})
~~~

### مع handle

نفس [[useImperativeHandle]]. الـ [[ref]] جاية من مكان تاني وبس:

~~~jsx
const OldBoard = forwardRef(function OldBoard(props, ref) {
  useImperativeHandle(ref, () => ({ jumpTo(turn) { /* … */ } }), [])
~~~

### متلفوف بـ [[forwardRef]]، والـ ref لسه [[null]]

- استلمتها ومحطتهاش على حاجة. ده الأغلب.
- محطوطة على عنصر جوه شرط: [[{open && <input ref={ref} />}]]. طول ما [[open]] بـ [[false]] مفيش عنصر يتمسك. وساعات الشرط مستخبي جوه component زي [[<Panel open={open}>]].

ونفس السببين في الكود الجديد. [[ref.current?.focus()]] بتمنع الخطأ، ومبتوصلش الـ ref.

---

## الخلاصة

- [[ref]] prop: كل طبقة تعدّيها، أو [[...props]] تشيلها.
- أمر مش عنصر: [[useImperativeHandle]]، بأقل عدد دوال، وبـ dependencies.
- حالة؟ prop. لحظة؟ أمر.
- [[forwardRef]] للقراية.

---

## للرجوع

### محتاج العنصر جوه وبرّه

الـ component بيستخدم الخانة، والأب عايزها هو كمان. امسكها بـ ref بتاعك، وسلّمها:

~~~jsx
const inputRef = useRef(null)
useImperativeHandle(ref, () => inputRef.current, [])
~~~

### بالأنواع

خانة بتاخد كل اللي [[<input>]] بياخده، ومعاه [[label]]:

~~~tsx src/Field.tsx
import type { ComponentProps } from 'react'

type FieldProps = ComponentProps<'input'> & { label: string }

export function Field({ label, ...props }: FieldProps) {
  return <label>{label} <input {...props} /></label>
}
~~~

[[ComponentProps<'input'>]] نوع فيه كل props الـ [[<input>]]، والـ [[ref]] منهم. و [[&]] بتزوّد عليه [[label]]. والأمر ليه نوع بتكتبه انت:

~~~tsx src/Board.tsx
import { useImperativeHandle, useRef, type Ref } from 'react'

export type BoardHandle = { jumpTo: (turn: number) => void }

export function Board({ ref }: { ref?: Ref<BoardHandle> }) {
  const listRef = useRef<HTMLUListElement>(null)
  useImperativeHandle(ref, () => ({ jumpTo: turn => listRef.current?.children[turn - 1]?.scrollIntoView() }), [])
  return <ul ref={listRef} />
}
~~~

وعند الأب: [[useRef<BoardHandle>(null)]].

### مكتبات الفورمات

[[register('phone')]] بتاعة react-hook-form بترجّع [[ref]] مع الـ props. لو خانتك بلعتها، المكتبة مش هتوصل للخانة. درس «react-hook-form + zod».`,
          lines: [
            R`الـ ref بيمسك العنصر.`,
            R`[[label]] لوحدها، وكل الباقي في [[props]].`,
            R`الباقي كله راح للـ [[<input>]]، والـ ref معاه.`,
            R`قفلة [[Field]].`,
            R`الفورم اللي بتستخدم الخانة مرتين.`,
            R`صندوق للأب، هيمسك خانة الاسم.`,
            R`وواحدة تانية لخانة الموبايل.`,
            R`بتشتغل لما الفورم تتبعت.`,
            R`امنع المتصفح يعيد تحميل الصفحة.`,
            R`أول خانة فاضية، بالترتيب اللي في الشاشة.`,
            R`لقيت واحدة؟ حط المؤشر فيها.`,
            R`مفيش فاضي: الحجز تمام.`,
            R`قفلة [[handleSubmit]].`,
            R`من هنا شكل الصفحة.`,
            R`الفورم، و Enter أو الزرار بينادوا الدالة.`,
            R`الـ ref على component بتاعك، زي أي prop.`,
            R`نفس الـ component، و ref تاني.`,
            R`جوه فورم، فالدوسة عليه بتبعتها.`,
            R`قفلة الفورم، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**prop ولا أمر؟** لكل طلب من الأب، اختار، وقول اسم الـ prop أو الدالة. (من قسم ٣)

1. الخريطة تبقى على الفرع اللي الموظف مختاره.
2. الفيديو يرجع لأوله.
3. الـ accordion بتاع «الحساسية» يفتح مع زرار «مريض جديد».
4. النص اللي في خانة الكود كله يتعلّم عليه، عشان يتكتب فوقه.
5. الجدول مرتّب بالاسم.
6. لوحة الإمضا تتمسح.`,
              done: R`٦ إجابات، وتلاتة منهم أوامر.`,
              sol: R`| | الاختيار | ليه |
|---|---|---|
| 1 | prop: [[branch]] | الاختيار حالة، والقايمة جنبها بتعرضه هي كمان |
| 2 | أمر: [[restart()]] | لحظة، ومفيش state اسمها «رجع» |
| 3 | prop: [[open]] | مفتوح بيفضل مفتوح |
| 4 | أمر: [[select()]] | زي [[focus()]] |
| 5 | prop: [[sortBy]] | الشاشة كلها مبنية عليها |
| 6 | أمر: [[clear()]] | الرسمة جوه الـ [[<canvas>]]، مش في state |

**الغلطة الشائعة:** في ٢ و ٦ حد يعمل prop اسمها [[shouldClear]]، يخليها [[true]]، وبعدين يفتكر يرجّعها [[false]]. لو محتاج ترجّعها، دي لحظة.` },
            { lvl: "تطبيق", t: R`**اكتب الاسم ودوس «احجز»: خطأ.** الفورم المفروض تقف على أول خانة فاضية، وتلات خانات منهم اتنين بيضيّعوا الـ ref، وكل واحدة بطريقة. صلّح [[fields.jsx]] بس. (من قسم ١)`,
              done: R`فاضي كله: الاسم. اكتب الاسم: الموبايل. اكتبه: الشكوى. اكتبها: [[اتحجز]] في الـ Console.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useRef } from 'react'
import { Field, NoteField, PhoneField } from './fields'

export default function App() {
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const noteRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const empty = [nameRef, phoneRef, noteRef].find(r => r.current.value === '')
    if (empty) empty.current.focus()
    else console.log('اتحجز لـ ' + nameRef.current.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" ref={nameRef} />
      <PhoneField ref={phoneRef} />
      <NoteField label="الشكوى" ref={noteRef} />
      <button>احجز</button>
    </form>
  )
}
//// fields.jsx
export function Field({ label, ...props }) {
  return <p><label>{label} <input {...props} /></label></p>
}

export function PhoneField() {
  return <Field label="الموبايل" type="tel" dir="ltr" />
}

export function NoteField({ label, ...props }) {
  return <p {...props}><label>{label} <textarea rows={2} /></label></p>
}`,
                checks: [
                  { say: R`فاضية كلها: بتقف على الاسم من غير خطأ`, run: R`const f = () => [...$$('form input'), $('form textarea')], at = () => f().indexOf(document.activeElement), send = () => click('form button'); await send(); return at() === 0 && errors().length === 0` },
                  { say: R`الموبايل بعده، وبعده الشكوى`, run: R`const f = () => [...$$('form input'), $('form textarea')], at = () => f().indexOf(document.activeElement), send = () => click('form button'); await type(f()[0], 'سلمى'); await send(); const a = at(); await type(f()[1], '0100'); await send(); return a === 1 && at() === 2 && errors().length === 0` },
                  { say: R`بتختار اللي ناقصة، مش الأولى وخلاص`, run: R`const f = () => [...$$('form input'), $('form textarea')], at = () => f().indexOf(document.activeElement), send = () => click('form button'); await type(f()[1], '0100'); await send(); const a = at(); await type(f()[0], 'سلمى'); await send(); return a === 0 && at() === 2 && errors().length === 0` },
                  { say: R`الخانات زي ما هي`, run: R`const f = () => [...$$('form input'), $('form textarea')], at = () => f().indexOf(document.activeElement), send = () => click('form button'); return f().length === 3 && f()[1].type === 'tel' && f()[1].dir === 'ltr' && f()[2].rows === 2 && $$('form label').length === 3` }
                ],
                bad: [
                  { why: "الموبايل اتصلّح، والشكوى الـ ref بتاعتها على الـ [[<p>]]", code: R`import { useRef } from 'react'
import { Field, NoteField, PhoneField } from './fields'

export default function App() {
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const noteRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const empty = [nameRef, phoneRef, noteRef].find(r => r.current.value === '')
    if (empty) empty.current.focus()
    else console.log('اتحجز لـ ' + nameRef.current.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" ref={nameRef} />
      <PhoneField ref={phoneRef} />
      <NoteField label="الشكوى" ref={noteRef} />
      <button>احجز</button>
    </form>
  )
}
//// fields.jsx
export function Field({ label, ...props }) {
  return <p><label>{label} <input {...props} /></label></p>
}

export function PhoneField({ ref }) {
  return <Field label="الموبايل" type="tel" dir="ltr" ref={ref} />
}

export function NoteField({ label, ...props }) {
  return <p {...props}><label>{label} <textarea rows={2} /></label></p>
}` },
                  { why: "بتسأل [[?.]] وتعدّي: مفيش خطأ، ومفيش خانة", code: R`import { useRef } from 'react'
import { Field, NoteField, PhoneField } from './fields'

export default function App() {
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const noteRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const empty = [nameRef, phoneRef, noteRef].find(r => r.current?.value === '')
    if (empty) empty.current.focus()
    else console.log('اتحجز لـ ' + nameRef.current.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" ref={nameRef} />
      <PhoneField ref={phoneRef} />
      <NoteField label="الشكوى" ref={noteRef} />
      <button>احجز</button>
    </form>
  )
}
//// fields.jsx
export function Field({ label, ...props }) {
  return <p><label>{label} <input {...props} /></label></p>
}

export function PhoneField() {
  return <Field label="الموبايل" type="tel" dir="ltr" />
}

export function NoteField({ label, ...props }) {
  return <p {...props}><label>{label} <textarea rows={2} /></label></p>
}` },
                  { why: "استلمتها ومعدّتهاش", code: R`import { useRef } from 'react'
import { Field, NoteField, PhoneField } from './fields'

export default function App() {
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const noteRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const empty = [nameRef, phoneRef, noteRef].find(r => r.current.value === '')
    if (empty) empty.current.focus()
    else console.log('اتحجز لـ ' + nameRef.current.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" ref={nameRef} />
      <PhoneField ref={phoneRef} />
      <NoteField label="الشكوى" ref={noteRef} />
      <button>احجز</button>
    </form>
  )
}
//// fields.jsx
export function Field({ label, ...props }) {
  return <p><label>{label} <input {...props} /></label></p>
}

export function PhoneField({ ref }) {
  return <Field label="الموبايل" type="tel" dir="ltr" />
}

export function NoteField({ label, ref, ...props }) {
  return <p {...props}><label>{label} <textarea rows={2} ref={ref} /></label></p>
}` },
                  { why: "بتدوّر على أول خانة فاضية في الصفحة: الـ ref لسه [[null]]", code: R`import { useRef } from 'react'
import { Field, NoteField, PhoneField } from './fields'

export default function App() {
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const noteRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const empty = [nameRef, phoneRef, noteRef].find(r => r.current.value === '')
    if (empty) empty.current.focus()
    else console.log('اتحجز لـ ' + nameRef.current.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" ref={nameRef} />
      <PhoneField ref={phoneRef} />
      <NoteField label="الشكوى" ref={noteRef} />
      <button>احجز</button>
    </form>
  )
}
//// fields.jsx
export function Field({ label, ...props }) {
  return <p><label>{label} <input {...props} /></label></p>
}

export function PhoneField({ ref }) {
  void ref
  return <Field label="الموبايل" type="tel" dir="ltr" />
}

export function NoteField({ label, ...props }) {
  return <p {...props}><label>{label} <textarea rows={2} /></label></p>
}` }
                ],
                also: [R`import { useRef } from 'react'
import { Field, NoteField, PhoneField } from './fields'

export default function App() {
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const noteRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const empty = [nameRef, phoneRef, noteRef].find(r => r.current.value === '')
    if (empty) empty.current.focus()
    else console.log('اتحجز لـ ' + nameRef.current.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" ref={nameRef} />
      <PhoneField ref={phoneRef} />
      <NoteField label="الشكوى" ref={noteRef} />
      <button>احجز</button>
    </form>
  )
}
//// fields.jsx
export function Field({ label, ...props }) {
  return <p><label>{label} <input {...props} /></label></p>
}

export function PhoneField(props) {
  return <Field label="الموبايل" type="tel" dir="ltr" {...props} />
}

export function NoteField({ label, ...props }) {
  return <p><label>{label} <textarea rows={2} {...props} /></label></p>
}`,
                  R`import { useRef } from 'react'
import { Field, NoteField, PhoneField } from './fields'

export default function App() {
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const noteRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const empty = [nameRef, phoneRef, noteRef].find(r => r.current.value === '')
    if (empty) empty.current.focus()
    else console.log('اتحجز لـ ' + nameRef.current.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" ref={nameRef} />
      <PhoneField ref={phoneRef} />
      <NoteField label="الشكوى" ref={noteRef} />
      <button>احجز</button>
    </form>
  )
}
//// fields.jsx
import { useImperativeHandle, useRef } from 'react'
export function Field({ label, ...props }) {
  return <p><label>{label} <input {...props} /></label></p>
}

export function PhoneField({ ref }) {
  const inputRef = useRef(null)
  useImperativeHandle(ref, () => inputRef.current, [])
  return <Field label="الموبايل" type="tel" dir="ltr" ref={inputRef} />
}

export function NoteField({ label, ref, ...props }) {
  return <p {...props}><label>{label} <textarea rows={2} ref={ref} /></label></p>
}`]
              },
              sol: R`~~~react 260 الحل App.jsx
import { useRef } from 'react'
import { Field, NoteField, PhoneField } from './fields'

export default function App() {
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const noteRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    const empty = [nameRef, phoneRef, noteRef].find(r => r.current.value === '')
    if (empty) empty.current.focus()
    else console.log('اتحجز لـ ' + nameRef.current.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" ref={nameRef} />
      <PhoneField ref={phoneRef} />
      <NoteField label="الشكوى" ref={noteRef} />
      <button>احجز</button>
    </form>
  )
}
//// fields.jsx
export function Field({ label, ...props }) {
  return <p><label>{label} <input {...props} /></label></p>
}

export function PhoneField({ ref }) {
  return <Field label="الموبايل" type="tel" dir="ltr" ref={ref} />
}

export function NoteField({ label, ref, ...props }) {
  return <p {...props}><label>{label} <textarea rows={2} ref={ref} /></label></p>
}
~~~

- [[PhoneField]] مكانتش بتستلم حاجة، فالـ ref اتبعت وفضلت [[null]].
- [[NoteField]] كانت بتستلمها جوه [[...props]] وتحطها على الـ [[<p>]]. دي أصعب: مفيش [[null]]، و [[value]] على [[<p>]] بـ [[undefined]]، فالفورم فاكراها مليانة.
- **الغلطة الشائعة:** [[r.current?.value]] عشان الخطأ يختفي. الخطأ كان بيقولك الـ ref موصلتش.` },
            { lvl: "تطبيق", t: R`**«اللي بعده» يبدأ بحث جديد.** نص البحث جوه [[PatientSearch]]، والزرار برّه. اعمل للأب أمر واحد اسمه [[startOver]]: يفضّي البحث ويحط المؤشر في الخانة. و [[App]] زي ما هو. (من قسم ٢)`,
              done: R`اكتب «سلمى»: اسمين. دوس الزرار: أربعة، والمؤشر في الخانة. والأب ماسك [[startOver]] وبس.`,
              work: { react: true, h: 250, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'

const patients = ['سلمى حسن', 'كريم علي', 'منى فؤاد', 'سلمى رؤوف']

function PatientSearch() {
  const [query, setQuery] = useState('')

  return (
    <section>
      <label>دوّر <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{patients.filter(p => p.includes(query)).map(p => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}

export default function App() {
  const searchRef = useRef(null)
  const [served, setServed] = useState(0)

  function handleNext() {
    setServed(served + 1)
    searchRef.current.startOver()
  }

  return (
    <main>
      <PatientSearch ref={searchRef} />
      <button onClick={handleNext}>اللي بعده ({served})</button>
    </main>
  )
}`,
                checks: [
                  { say: R`البحث لسه شغال`, run: R`const inp = () => $('main input'), rows = () => $$('main li').length, next = () => click('main > button, main div > button'); await type(inp(), 'سلمى'); return rows() === 2` },
                  { say: R`الزرار بيفضّي الخانة ويرجّع القايمة`, run: R`const inp = () => $('main input'), rows = () => $$('main li').length, next = () => click('main > button, main div > button'); await type(inp(), 'سلمى'); await next(); return inp().value === '' && rows() === 4 && errors().length === 0` },
                  { say: R`والمؤشر في الخانة، كل مرة`, run: R`const inp = () => $('main input'), rows = () => $$('main li').length, next = () => click('main > button, main div > button'); await next(); const a = document.activeElement === inp(); inp().blur(); await type(inp(), 'منى'); $('main > button, main div > button').focus(); await next(); return a && document.activeElement === inp() && $('main > button, main div > button').textContent.includes('2')` },
                  { say: R`والأب ممكن يبعت دالة بدل object`, run: R`let h = null; await render(el('PatientSearch', { ref: x => { if (x) h = x } })); return typeof h?.startOver === 'function'` },
                  { say: R`الأب ماسك أمر، مش العنصر`, run: R`const r = { current: null }; await render(el('PatientSearch', { ref: r })); const seen = r.current; return !!seen && !(seen instanceof Node) && typeof seen.startOver === 'function' && Object.keys(seen).length === 1` }
                ],
                bad: [
                  { why: "بيفضّي العنصر، والـ state لسه فيها «سلمى»", code: R`import { useImperativeHandle, useRef, useState } from 'react'

const patients = ['سلمى حسن', 'كريم علي', 'منى فؤاد', 'سلمى رؤوف']

function PatientSearch({ ref }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      startOver() {
        inputRef.current.value = ''
        inputRef.current.focus()
      },
    }
  }, [])

  return (
    <section>
      <label>دوّر <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{patients.filter(p => p.includes(query)).map(p => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}

export default function App() {
  const searchRef = useRef(null)
  const [served, setServed] = useState(0)

  function handleNext() {
    setServed(served + 1)
    searchRef.current.startOver()
  }

  return (
    <main>
      <PatientSearch ref={searchRef} />
      <button onClick={handleNext}>اللي بعده ({served})</button>
    </main>
  )
}` },
                  { why: "مكتوبة في الـ ref بإيدك وقت الرسم", code: R`import { useImperativeHandle, useRef, useState } from 'react'

const patients = ['سلمى حسن', 'كريم علي', 'منى فؤاد', 'سلمى رؤوف']

function PatientSearch({ ref }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  ref.current = {
    startOver() {
      setQuery('')
      inputRef.current.focus()
    },
  }

  return (
    <section>
      <label>دوّر <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{patients.filter(p => p.includes(query)).map(p => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}

export default function App() {
  const searchRef = useRef(null)
  const [served, setServed] = useState(0)

  function handleNext() {
    setServed(served + 1)
    searchRef.current.startOver()
  }

  return (
    <main>
      <PatientSearch ref={searchRef} />
      <button onClick={handleNext}>اللي بعده ({served})</button>
    </main>
  )
}` },
                  { why: "بيفضّي ومبيقفش", code: R`import { useImperativeHandle, useRef, useState } from 'react'

const patients = ['سلمى حسن', 'كريم علي', 'منى فؤاد', 'سلمى رؤوف']

function PatientSearch({ ref }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      startOver() {
        setQuery('')
      },
    }
  }, [])

  return (
    <section>
      <label>دوّر <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{patients.filter(p => p.includes(query)).map(p => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}

export default function App() {
  const searchRef = useRef(null)
  const [served, setServed] = useState(0)

  function handleNext() {
    setServed(served + 1)
    searchRef.current.startOver()
  }

  return (
    <main>
      <PatientSearch ref={searchRef} />
      <button onClick={handleNext}>اللي بعده ({served})</button>
    </main>
  )
}` },
                  { why: "الـ handle هو الـ input ومتزوّد عليه", code: R`import { useImperativeHandle, useRef, useState } from 'react'

const patients = ['سلمى حسن', 'كريم علي', 'منى فؤاد', 'سلمى رؤوف']

function PatientSearch({ ref }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useImperativeHandle(ref, () => {
    return Object.assign(inputRef.current, { startOver() { setQuery(''); inputRef.current.focus() } })
  }, [])

  return (
    <section>
      <label>دوّر <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{patients.filter(p => p.includes(query)).map(p => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}

export default function App() {
  const searchRef = useRef(null)
  const [served, setServed] = useState(0)

  function handleNext() {
    setServed(served + 1)
    searchRef.current.startOver()
  }

  return (
    <main>
      <PatientSearch ref={searchRef} />
      <button onClick={handleNext}>اللي بعده ({served})</button>
    </main>
  )
}` },
                  { why: "حاجات أكتر من اللي الأب طلبها", code: R`import { useImperativeHandle, useRef, useState } from 'react'

const patients = ['سلمى حسن', 'كريم علي', 'منى فؤاد', 'سلمى رؤوف']

function PatientSearch({ ref }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      input: inputRef.current,
      startOver() {
        setQuery('')
        inputRef.current.focus()
      },
    }
  }, [])

  return (
    <section>
      <label>دوّر <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{patients.filter(p => p.includes(query)).map(p => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}

export default function App() {
  const searchRef = useRef(null)
  const [served, setServed] = useState(0)

  function handleNext() {
    setServed(served + 1)
    searchRef.current.startOver()
  }

  return (
    <main>
      <PatientSearch ref={searchRef} />
      <button onClick={handleNext}>اللي بعده ({served})</button>
    </main>
  )
}` }
                ],
                also: [R`import { useImperativeHandle, useRef, useState } from 'react'

const patients = ['سلمى حسن', 'كريم علي', 'منى فؤاد', 'سلمى رؤوف']

function PatientSearch({ ref }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  function startOver() {
    setQuery('')
    inputRef.current.focus()
  }

  useImperativeHandle(ref, () => ({ startOver }))

  return (
    <section>
      <label>دوّر <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{patients.filter(p => p.includes(query)).map(p => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}

export default function App() {
  const searchRef = useRef(null)
  const [served, setServed] = useState(0)

  function handleNext() {
    setServed(served + 1)
    searchRef.current.startOver()
  }

  return (
    <main>
      <PatientSearch ref={searchRef} />
      <button onClick={handleNext}>اللي بعده ({served})</button>
    </main>
  )
}`,
                  R`import { forwardRef, useImperativeHandle, useRef, useState } from 'react'

const patients = ['سلمى حسن', 'كريم علي', 'منى فؤاد', 'سلمى رؤوف']

const PatientSearch = forwardRef(function PatientSearch(_, ref) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      startOver() {
        setQuery('')
        inputRef.current.focus()
      },
    }
  }, [])

  return (
    <section>
      <label>دوّر <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{patients.filter(p => p.includes(query)).map(p => <li key={p}>{p}</li>)}</ul>
    </section>
  )
})

export default function App() {
  const searchRef = useRef(null)
  const [served, setServed] = useState(0)

  function handleNext() {
    setServed(served + 1)
    searchRef.current.startOver()
  }

  return (
    <main>
      <PatientSearch ref={searchRef} />
      <button onClick={handleNext}>اللي بعده ({served})</button>
    </main>
  )
}`]
              },
              sol: R`~~~react 250 الحل App.jsx
import { useImperativeHandle, useRef, useState } from 'react'

const patients = ['سلمى حسن', 'كريم علي', 'منى فؤاد', 'سلمى رؤوف']

function PatientSearch({ ref }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      startOver() {
        setQuery('')
        inputRef.current.focus()
      },
    }
  }, [])

  return (
    <section>
      <label>دوّر <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} /></label>
      <ul>{patients.filter(p => p.includes(query)).map(p => <li key={p}>{p}</li>)}</ul>
    </section>
  )
}

export default function App() {
  const searchRef = useRef(null)
  const [served, setServed] = useState(0)

  function handleNext() {
    setServed(served + 1)
    searchRef.current.startOver()
  }

  return (
    <main>
      <PatientSearch ref={searchRef} />
      <button onClick={handleNext}>اللي بعده ({served})</button>
    </main>
  )
}
~~~

- الأمر واحد، وبيعمل حاجتين: لو الأب ماسك الخانة، كان هيقف عليها، والنص مش هيعرف يفضّيه.
- [[[]]] صح: [[setQuery]] والـ ref ثابتين، والـ linter عارف.
- ليه مش [[ref.current = { startOver() {} }]]؟ كتابة وقت الرسم، ولو الأب بعت دالة بدل object، مش هيوصله حاجة. [[useImperativeHandle]] عاملة حسابها في الاتنين.
- **الغلطة الشائعة:** [[inputRef.current.value = '']]. الـ state لسه «سلمى»، فالقايمة على اسمين، والخانة بترجع تتكتب مع أول رسمة.` },
            { lvl: "تطبيق", t: R`**الزرار بيكدب.** افتح التفاصيل، واقفلها من زرار «اقفل» اللي جواها: الزرار اللي فوق لسه «اخفي التفاصيل». الحالة متسجّلة مرتين، والأوامر بتحاول تجمعهم. شيل الأوامر، وخلّيها prop. (من قسم ٣)`,
              done: R`الاتنين متفقين دايمًا، من أي زرار. ومفيش [[useImperativeHandle]] ولا [[ref]].`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useImperativeHandle, useRef, useState } from 'react'

function Details({ ref }) {
  const [open, setOpen] = useState(false)
  useImperativeHandle(ref, () => ({ open: () => setOpen(true), close: () => setOpen(false) }), [])

  if (!open) return null
  return (
    <section>
      <p>سلمى، دور 12، د. كريم</p>
      <button onClick={() => setOpen(false)}>اقفل</button>
    </section>
  )
}

export default function App() {
  const detailsRef = useRef(null)
  const [shown, setShown] = useState(false)

  function handleClick() {
    if (shown) detailsRef.current.close()
    else detailsRef.current.open()
    setShown(!shown)
  }

  return (
    <main>
      <button id="toggle" aria-expanded={shown} onClick={handleClick}>{shown ? 'اخفي التفاصيل' : 'اعرض التفاصيل'}</button>
      <Details ref={detailsRef} />
    </main>
  )
}`,
                checks: [
                  { say: R`بتفتح وتقفل من الزرار اللي فوق`, run: R`const t = () => $('#toggle'), say = () => t().textContent.trim() + '/' + t().getAttribute('aria-expanded') + '/' + !!$('main section'); const CLOSED = 'اعرض التفاصيل/false/false', OPEN = 'اخفي التفاصيل/true/true'; const a = say(); await click(t()); const b = say(); await click(t()); return a === CLOSED && b === OPEN && say() === CLOSED` },
                  { say: R`«اقفل» اللي جوه بيغيّر الزرار اللي فوق`, run: R`const t = () => $('#toggle'), say = () => t().textContent.trim() + '/' + t().getAttribute('aria-expanded') + '/' + !!$('main section'); const CLOSED = 'اعرض التفاصيل/false/false', OPEN = 'اخفي التفاصيل/true/true'; await click(t()); await click('main section button'); return say() === CLOSED` },
                  { say: R`وبعدها دوسة واحدة بتفتح`, run: R`const t = () => $('#toggle'), say = () => t().textContent.trim() + '/' + t().getAttribute('aria-expanded') + '/' + !!$('main section'); const CLOSED = 'اعرض التفاصيل/false/false', OPEN = 'اخفي التفاصيل/true/true'; await click(t()); await click('main section button'); await click(t()); return say() === OPEN` },
                  { say: R`من غير أوامر`, run: R`return !/useImperativeHandle|useRef|useEffect/.test(src)` }
                ],
                bad: [
                  { why: "الأب بيتبلّغ، والحالة لسه مرتين", code: R`import { useImperativeHandle, useRef, useState } from 'react'

function Details({ ref, onClose }) {
  const [open, setOpen] = useState(false)
  useImperativeHandle(ref, () => ({ open: () => setOpen(true), close: () => setOpen(false) }), [])

  if (!open) return null
  return (
    <section>
      <p>سلمى، دور 12، د. كريم</p>
      <button onClick={() => { setOpen(false); onClose() }}>اقفل</button>
    </section>
  )
}

export default function App() {
  const detailsRef = useRef(null)
  const [shown, setShown] = useState(false)

  function handleClick() {
    if (shown) detailsRef.current.close()
    else detailsRef.current.open()
    setShown(!shown)
  }

  return (
    <main>
      <button id="toggle" aria-expanded={shown} onClick={handleClick}>{shown ? 'اخفي التفاصيل' : 'اعرض التفاصيل'}</button>
      <Details ref={detailsRef} onClose={() => setShown(false)} />
    </main>
  )
}` },
                  { why: "prop للبداية بس", code: R`import { useState } from 'react'

function Details({ open: first, onClose }) {
  const [open] = useState(first)
  if (!open) return null
  return (
    <section>
      <p>سلمى، دور 12، د. كريم</p>
      <button onClick={onClose}>اقفل</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <button id="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'اخفي التفاصيل' : 'اعرض التفاصيل'}</button>
      <Details open={open} onClose={() => setOpen(false)} />
    </main>
  )
}` },
                  { why: "«اقفل» مش واصلة", code: R`import { useState } from 'react'

function Details({ open, onClose }) {
  if (!open) return null
  return (
    <section>
      <p>سلمى، دور 12، د. كريم</p>
      <button onClick={onClose}>اقفل</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <button id="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'اخفي التفاصيل' : 'اعرض التفاصيل'}</button>
      <Details open={open} onClose={() => {}} />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

function Details({ onClose }) {
  return (
    <section>
      <p>سلمى، دور 12، د. كريم</p>
      <button onClick={onClose}>اقفل</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <button id="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'اخفي التفاصيل' : 'اعرض التفاصيل'}</button>
      {open && <Details onClose={() => setOpen(false)} />}
    </main>
  )
}`,
                  R`import { useState } from 'react'

function Details({ open, onClose }) {
  return open && (
    <section>
      <p>سلمى، دور 12، د. كريم</p>
      <button onClick={onClose}>اقفل</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <button id="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'اخفي التفاصيل' : 'اعرض التفاصيل'}</button>
      <Details open={open} onClose={() => setOpen(false)} />
    </main>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useState } from 'react'

function Details({ open, onClose }) {
  if (!open) return null
  return (
    <section>
      <p>سلمى، دور 12، د. كريم</p>
      <button onClick={onClose}>اقفل</button>
    </section>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <button id="toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'اخفي التفاصيل' : 'اعرض التفاصيل'}</button>
      <Details open={open} onClose={() => setOpen(false)} />
    </main>
  )
}
~~~

- [[open]] في مكان واحد، والتلاتة بيقروها: الكلام، و [[aria-expanded]]، والتفاصيل.
- الكود قلّ، والعطل مش ممكن يرجع: مفيش نسختين يختلفوا.
- **الغلطة الشائعة:** تصلّحها بـ [[onClose]] وتسيب الـ handle. اشتغلت النهارده، وبكرة زرار تالت ينسى يبلّغ.` },
            { lvl: "تطبيق", t: R`**الفاتورة بتطبع 0.** اختار كشف وأشعة، ودوس «اطبع». صلّح سطر واحد في [[Bill]]. (من قسم ٢)`,
              done: R`كشف وأشعة: [[750 جنيه]]. وبعد الخصم، «اطبع» تاني: [[700 جنيه]].`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useImperativeHandle, useRef, useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'أشعة', price: 450 }, { name: 'تحليل', price: 150 }]

function Bill({ discount, ref }) {
  const [picked, setPicked] = useState([])
  const total = picked.reduce((sum, s) => sum + s.price, 0) - discount

  useImperativeHandle(ref, () => ({ total: () => total }), [])

  return services.map(s => (
    <button key={s.name} disabled={picked.includes(s)} onClick={() => setPicked([...picked, s])}>{s.name}</button>
  ))
}

export default function App() {
  const billRef = useRef(null)
  const [discount, setDiscount] = useState(0)
  const [printed, setPrinted] = useState('')

  return (
    <main>
      <Bill discount={discount} ref={billRef} />
      <p><button id="off" onClick={() => setDiscount(50)}>خصم 50</button></p>
      <button id="print" onClick={() => setPrinted(billRef.current.total() + ' جنيه')}>اطبع</button> <output>{printed}</output>
    </main>
  )
}`,
                checks: [
                  { say: R`خدمتين: المجموع بتاعهم`, run: R`await click($$('main button')[0]); await click($$('main button')[1]); await click('#print'); return $('output').textContent.includes('750')` },
                  { say: R`والخصم كمان بيتحسب`, run: R`await click($$('main button')[0]); await click($$('main button')[1]); await click('#off'); await click('#print'); return $('output').textContent.includes('700')` },
                  { say: R`من غير ما تكتب في [[.current]] بإيدك`, run: R`return !/\.current\s*=[^=]/.test(src)` },
                  { say: R`الطباعة بتاخد وقتها: خدمة بعد أول طباعة`, run: R`await click($$('main button')[2]); await click('#print'); const a = $('output').textContent; await click($$('main button')[0]); const b = $('output').textContent; await click('#print'); return a.includes('150') && b === a && $('output').textContent.includes('450')` }
                ],
                bad: [
                  { why: "مكتوبة في الـ ref وقت الرسم", code: R`import { useImperativeHandle, useRef, useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'أشعة', price: 450 }, { name: 'تحليل', price: 150 }]

function Bill({ discount, ref }) {
  const [picked, setPicked] = useState([])
  const total = picked.reduce((sum, s) => sum + s.price, 0) - discount

  ref.current = { total: () => total }

  return services.map(s => (
    <button key={s.name} disabled={picked.includes(s)} onClick={() => setPicked([...picked, s])}>{s.name}</button>
  ))
}

export default function App() {
  const billRef = useRef(null)
  const [discount, setDiscount] = useState(0)
  const [printed, setPrinted] = useState('')

  return (
    <main>
      <Bill discount={discount} ref={billRef} />
      <p><button id="off" onClick={() => setDiscount(50)}>خصم 50</button></p>
      <button id="print" onClick={() => setPrinted(billRef.current.total() + ' جنيه')}>اطبع</button> <output>{printed}</output>
    </main>
  )
}` },
                  { why: "الخصم اتنسى", code: R`import { useImperativeHandle, useRef, useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'أشعة', price: 450 }, { name: 'تحليل', price: 150 }]

function Bill({ discount, ref }) {
  const [picked, setPicked] = useState([])
  const total = picked.reduce((sum, s) => sum + s.price, 0) - discount

  useImperativeHandle(ref, () => ({ total: () => total }), [picked])

  return services.map(s => (
    <button key={s.name} disabled={picked.includes(s)} onClick={() => setPicked([...picked, s])}>{s.name}</button>
  ))
}

export default function App() {
  const billRef = useRef(null)
  const [discount, setDiscount] = useState(0)
  const [printed, setPrinted] = useState('')

  return (
    <main>
      <Bill discount={discount} ref={billRef} />
      <p><button id="off" onClick={() => setDiscount(50)}>خصم 50</button></p>
      <button id="print" onClick={() => setPrinted(billRef.current.total() + ' جنيه')}>اطبع</button> <output>{printed}</output>
    </main>
  )
}` },
                  { why: "[[discount]] بس", code: R`import { useImperativeHandle, useRef, useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'أشعة', price: 450 }, { name: 'تحليل', price: 150 }]

function Bill({ discount, ref }) {
  const [picked, setPicked] = useState([])
  const total = picked.reduce((sum, s) => sum + s.price, 0) - discount

  useImperativeHandle(ref, () => ({ total: () => total }), [discount])

  return services.map(s => (
    <button key={s.name} disabled={picked.includes(s)} onClick={() => setPicked([...picked, s])}>{s.name}</button>
  ))
}

export default function App() {
  const billRef = useRef(null)
  const [discount, setDiscount] = useState(0)
  const [printed, setPrinted] = useState('')

  return (
    <main>
      <Bill discount={discount} ref={billRef} />
      <p><button id="off" onClick={() => setDiscount(50)}>خصم 50</button></p>
      <button id="print" onClick={() => setPrinted(billRef.current.total() + ' جنيه')}>اطبع</button> <output>{printed}</output>
    </main>
  )
}` },
                  { why: "عدد الخدمات بدل المجموع: الخصم مش محسوب", code: R`import { useImperativeHandle, useRef, useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'أشعة', price: 450 }, { name: 'تحليل', price: 150 }]

function Bill({ discount, ref }) {
  const [picked, setPicked] = useState([])
  const total = picked.reduce((sum, s) => sum + s.price, 0) - discount

  useImperativeHandle(ref, () => ({ total: () => total }), [picked.length])

  return services.map(s => (
    <button key={s.name} disabled={picked.includes(s)} onClick={() => setPicked([...picked, s])}>{s.name}</button>
  ))
}

export default function App() {
  const billRef = useRef(null)
  const [discount, setDiscount] = useState(0)
  const [printed, setPrinted] = useState('')

  return (
    <main>
      <Bill discount={discount} ref={billRef} />
      <p><button id="off" onClick={() => setDiscount(50)}>خصم 50</button></p>
      <button id="print" onClick={() => setPrinted(billRef.current.total() + ' جنيه')}>اطبع</button> <output>{printed}</output>
    </main>
  )
}` }
                ],
                also: [R`import { useImperativeHandle, useRef, useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'أشعة', price: 450 }, { name: 'تحليل', price: 150 }]

function Bill({ discount, ref }) {
  const [picked, setPicked] = useState([])
  const total = picked.reduce((sum, s) => sum + s.price, 0) - discount

  useImperativeHandle(ref, () => ({ total: () => total }), [picked, discount])

  return services.map(s => (
    <button key={s.name} disabled={picked.includes(s)} onClick={() => setPicked([...picked, s])}>{s.name}</button>
  ))
}

export default function App() {
  const billRef = useRef(null)
  const [discount, setDiscount] = useState(0)
  const [printed, setPrinted] = useState('')

  return (
    <main>
      <Bill discount={discount} ref={billRef} />
      <p><button id="off" onClick={() => setDiscount(50)}>خصم 50</button></p>
      <button id="print" onClick={() => setPrinted(billRef.current.total() + ' جنيه')}>اطبع</button> <output>{printed}</output>
    </main>
  )
}`,
                  R`import { useImperativeHandle, useRef, useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'أشعة', price: 450 }, { name: 'تحليل', price: 150 }]

function Bill({ discount, ref }) {
  const [picked, setPicked] = useState([])
  const total = picked.reduce((sum, s) => sum + s.price, 0) - discount

  useImperativeHandle(ref, () => ({ total: () => total }))

  return services.map(s => (
    <button key={s.name} disabled={picked.includes(s)} onClick={() => setPicked([...picked, s])}>{s.name}</button>
  ))
}

export default function App() {
  const billRef = useRef(null)
  const [discount, setDiscount] = useState(0)
  const [printed, setPrinted] = useState('')

  return (
    <main>
      <Bill discount={discount} ref={billRef} />
      <p><button id="off" onClick={() => setDiscount(50)}>خصم 50</button></p>
      <button id="print" onClick={() => setPrinted(billRef.current.total() + ' جنيه')}>اطبع</button> <output>{printed}</output>
    </main>
  )
}`,
                  R`import { useImperativeHandle, useRef, useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'أشعة', price: 450 }, { name: 'تحليل', price: 150 }]

function Bill({ discount, ref }) {
  const [picked, setPicked] = useState([])
  const total = picked.reduce((sum, s) => sum + s.price, 0) - discount

  useImperativeHandle(ref, () => {
    return { total: () => picked.reduce((sum, s) => sum + s.price, 0) - discount }
  }, [picked, discount])

  return services.map(s => (
    <button key={s.name} disabled={picked.includes(s)} onClick={() => setPicked([...picked, s])}>{s.name}</button>
  ))
}

export default function App() {
  const billRef = useRef(null)
  const [discount, setDiscount] = useState(0)
  const [printed, setPrinted] = useState('')

  return (
    <main>
      <Bill discount={discount} ref={billRef} />
      <p><button id="off" onClick={() => setDiscount(50)}>خصم 50</button></p>
      <button id="print" onClick={() => setPrinted(billRef.current.total() + ' جنيه')}>اطبع</button> <output>{printed}</output>
    </main>
  )
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useImperativeHandle, useRef, useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'أشعة', price: 450 }, { name: 'تحليل', price: 150 }]

function Bill({ discount, ref }) {
  const [picked, setPicked] = useState([])
  const total = picked.reduce((sum, s) => sum + s.price, 0) - discount

  useImperativeHandle(ref, () => ({ total: () => total }), [total])

  return services.map(s => (
    <button key={s.name} disabled={picked.includes(s)} onClick={() => setPicked([...picked, s])}>{s.name}</button>
  ))
}

export default function App() {
  const billRef = useRef(null)
  const [discount, setDiscount] = useState(0)
  const [printed, setPrinted] = useState('')

  return (
    <main>
      <Bill discount={discount} ref={billRef} />
      <p><button id="off" onClick={() => setDiscount(50)}>خصم 50</button></p>
      <button id="print" onClick={() => setPrinted(billRef.current.total() + ' جنيه')}>اطبع</button> <output>{printed}</output>
    </main>
  )
}
~~~

- الدالة اتعملت في أول رسمة، و [[total]] وقتها 0. [[[]]] قالت لـ React متعملش غيرها.
- من غير dependencies خالص بتشتغل برضه: handle جديد مع كل رسمة. [[[total]]] بتقول ليه بيتغيّر.
- **الغلطة الشائعة:** [[[picked]]]. نص الطريق: الخدمات صح، والخصم لأ. اسمع للـ linter، هو بيقرا اللي الدالة بتستخدمه.` },
            { lvl: "تطبيق", t: R`**ملف من أيام React 18.** شيل [[forwardRef]] من الاتنين. و «اكتب الكود» بترمي خطأ من قبل ما تبدأ: لقّي السبب وانت بتنقل. (من قسم ٤)`,
              done: R`امضي وامسح. و «اكتب الكود» بتحط المؤشر في الخانة. والملف مفيهوش [[forwardRef]].`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { forwardRef, useImperativeHandle, useRef } from 'react'

const SignBox = forwardRef(function SignBox({ label }, ref) {
  const canvasRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      clear() {
        const canvas = canvasRef.current
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
      },
    }
  }, [])

  function handlePointerMove(e) {
    if (e.buttons === 0) return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.getContext('2d').fillRect(e.clientX - box.left, e.clientY - box.top, 3, 3)
  }

  return (
    <p>
      {label}<br />
      <canvas ref={canvasRef} width={240} height={80} style={{ border: '1px solid' }} onPointerMove={handlePointerMove} />
    </p>
  )
})

const CodeInput = forwardRef(function CodeInput({ label }, ref) {
  return <label>{label} <input inputMode="numeric" /></label>
})

export default function App() {
  const signRef = useRef(null)
  const codeRef = useRef(null)

  return (
    <main>
      <SignBox label="امضي هنا" ref={signRef} />
      <CodeInput label="كود الحجز" ref={codeRef} />
      <p>
        <button id="again" onClick={() => signRef.current.clear()}>امسح الإمضا</button>{' '}
        <button id="code" onClick={() => codeRef.current.focus()}>اكتب الكود</button>
      </p>
    </main>
  )
}`,
                checks: [
                  { say: R`«امسح الإمضا» بتمسح`, run: R`const c = $('main canvas'), g = c.getContext('2d'), ink = () => g.getImageData(0, 0, 240, 80).data.some(x => x); g.fillRect(5, 5, 20, 20); const a = ink(); await click('#again'); return a && !ink() && errors().length === 0` },
                  { say: R`«اكتب الكود» بتقف على الخانة`, run: R`await click('#code'); return document.activeElement === $('main input') && errors().length === 0` },
                  { say: R`مفيش [[forwardRef]]`, run: R`return !/forwardRef/.test(src)` }
                ],
                bad: [
                  { why: "اللفة اتشالت، والـ ref لسه مش على الخانة", code: R`import { useImperativeHandle, useRef } from 'react'

function SignBox({ label, ref }) {
  const canvasRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      clear() {
        const canvas = canvasRef.current
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
      },
    }
  }, [])

  function handlePointerMove(e) {
    if (e.buttons === 0) return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.getContext('2d').fillRect(e.clientX - box.left, e.clientY - box.top, 3, 3)
  }

  return (
    <p>
      {label}<br />
      <canvas ref={canvasRef} width={240} height={80} style={{ border: '1px solid' }} onPointerMove={handlePointerMove} />
    </p>
  )
}

function CodeInput({ label, ref }) {
  return <label>{label} <input inputMode="numeric" /></label>
}

export default function App() {
  const signRef = useRef(null)
  const codeRef = useRef(null)

  return (
    <main>
      <SignBox label="امضي هنا" ref={signRef} />
      <CodeInput label="كود الحجز" ref={codeRef} />
      <p>
        <button id="again" onClick={() => signRef.current.clear()}>امسح الإمضا</button>{' '}
        <button id="code" onClick={() => codeRef.current.focus()}>اكتب الكود</button>
      </p>
    </main>
  )
}` },
                  { why: "الـ ref لسه argument تاني: مبيوصلش", code: R`import { useImperativeHandle, useRef } from 'react'

function SignBox({ label }, ref) {
  const canvasRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      clear() {
        const canvas = canvasRef.current
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
      },
    }
  }, [])

  function handlePointerMove(e) {
    if (e.buttons === 0) return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.getContext('2d').fillRect(e.clientX - box.left, e.clientY - box.top, 3, 3)
  }

  return (
    <p>
      {label}<br />
      <canvas ref={canvasRef} width={240} height={80} style={{ border: '1px solid' }} onPointerMove={handlePointerMove} />
    </p>
  )
}

function CodeInput({ label, ref }) {
  return <label>{label} <input ref={ref} inputMode="numeric" /></label>
}

export default function App() {
  const signRef = useRef(null)
  const codeRef = useRef(null)

  return (
    <main>
      <SignBox label="امضي هنا" ref={signRef} />
      <CodeInput label="كود الحجز" ref={codeRef} />
      <p>
        <button id="again" onClick={() => signRef.current.clear()}>امسح الإمضا</button>{' '}
        <button id="code" onClick={() => codeRef.current.focus()}>اكتب الكود</button>
      </p>
    </main>
  )
}` },
                  { why: "اللفة لسه موجودة", code: R`import { forwardRef, useImperativeHandle, useRef } from 'react'

const SignBox = forwardRef(function SignBox({ label }, ref) {
  const canvasRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      clear() {
        const canvas = canvasRef.current
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
      },
    }
  }, [])

  function handlePointerMove(e) {
    if (e.buttons === 0) return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.getContext('2d').fillRect(e.clientX - box.left, e.clientY - box.top, 3, 3)
  }

  return (
    <p>
      {label}<br />
      <canvas ref={canvasRef} width={240} height={80} style={{ border: '1px solid' }} onPointerMove={handlePointerMove} />
    </p>
  )
})

const CodeInput = forwardRef(function CodeInput({ label }, ref) {
  return <label>{label} <input ref={ref} inputMode="numeric" /></label>
})

export default function App() {
  const signRef = useRef(null)
  const codeRef = useRef(null)

  return (
    <main>
      <SignBox label="امضي هنا" ref={signRef} />
      <CodeInput label="كود الحجز" ref={codeRef} />
      <p>
        <button id="again" onClick={() => signRef.current.clear()}>امسح الإمضا</button>{' '}
        <button id="code" onClick={() => codeRef.current.focus()}>اكتب الكود</button>
      </p>
    </main>
  )
}` }
                ],
                also: [R`import { useImperativeHandle, useRef } from 'react'

function SignBox({ label, ref }) {
  const canvasRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      clear() {
        const canvas = canvasRef.current
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
      },
    }
  }, [])

  function handlePointerMove(e) {
    if (e.buttons === 0) return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.getContext('2d').fillRect(e.clientX - box.left, e.clientY - box.top, 3, 3)
  }

  return (
    <p>
      {label}<br />
      <canvas ref={canvasRef} width={240} height={80} style={{ border: '1px solid' }} onPointerMove={handlePointerMove} />
    </p>
  )
}

function CodeInput({ label, ...props }) {
  return <label>{label} <input {...props} inputMode="numeric" /></label>
}

export default function App() {
  const signRef = useRef(null)
  const codeRef = useRef(null)

  return (
    <main>
      <SignBox label="امضي هنا" ref={signRef} />
      <CodeInput label="كود الحجز" ref={codeRef} />
      <p>
        <button id="again" onClick={() => signRef.current.clear()}>امسح الإمضا</button>{' '}
        <button id="code" onClick={() => codeRef.current.focus()}>اكتب الكود</button>
      </p>
    </main>
  )
}`,
                  R`import { useImperativeHandle, useRef } from 'react'

function SignBox({ label, ref }) {
  const canvasRef = useRef(null)

  function clear() {
    canvasRef.current.width = canvasRef.current.width
  }

  useImperativeHandle(ref, () => ({ clear }), [])

  function handlePointerMove(e) {
    if (e.buttons === 0) return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.getContext('2d').fillRect(e.clientX - box.left, e.clientY - box.top, 3, 3)
  }

  return (
    <p>
      {label}<br />
      <canvas ref={canvasRef} width={240} height={80} style={{ border: '1px solid' }} onPointerMove={handlePointerMove} />
    </p>
  )
}

function CodeInput({ label, ref }) {
  return <label>{label} <input ref={ref} inputMode="numeric" /></label>
}

export default function App() {
  const signRef = useRef(null)
  const codeRef = useRef(null)

  return (
    <main>
      <SignBox label="امضي هنا" ref={signRef} />
      <CodeInput label="كود الحجز" ref={codeRef} />
      <p>
        <button id="again" onClick={() => signRef.current.clear()}>امسح الإمضا</button>{' '}
        <button id="code" onClick={() => codeRef.current.focus()}>اكتب الكود</button>
      </p>
    </main>
  )
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useImperativeHandle, useRef } from 'react'

function SignBox({ label, ref }) {
  const canvasRef = useRef(null)

  useImperativeHandle(ref, () => {
    return {
      clear() {
        const canvas = canvasRef.current
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height)
      },
    }
  }, [])

  function handlePointerMove(e) {
    if (e.buttons === 0) return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.getContext('2d').fillRect(e.clientX - box.left, e.clientY - box.top, 3, 3)
  }

  return (
    <p>
      {label}<br />
      <canvas ref={canvasRef} width={240} height={80} style={{ border: '1px solid' }} onPointerMove={handlePointerMove} />
    </p>
  )
}

function CodeInput({ label, ref }) {
  return <label>{label} <input ref={ref} inputMode="numeric" /></label>
}

export default function App() {
  const signRef = useRef(null)
  const codeRef = useRef(null)

  return (
    <main>
      <SignBox label="امضي هنا" ref={signRef} />
      <CodeInput label="كود الحجز" ref={codeRef} />
      <p>
        <button id="again" onClick={() => signRef.current.clear()}>امسح الإمضا</button>{' '}
        <button id="code" onClick={() => codeRef.current.focus()}>اكتب الكود</button>
      </p>
    </main>
  )
}
~~~

- النقل نفسه سطرين لكل component: [[ref]] دخلت جوه الأقواس، واللفة وقوسها اتشالوا. و [[useImperativeHandle]] زي ما هي.
- «اكتب الكود» كانت بايظة قبل النقل: [[CodeInput]] استلمت الـ [[ref]] ومحطتهاش على حاجة.
- **الغلطة الشائعة:** تشيل [[forwardRef]] وتسيب [[({ label }, ref)]]. الـ component العادي مبياخدش argument تاني، فالـ ref بيبقى [[undefined]] من غير تحذير.` }
          ],
          sol: R`الـ [[ref]] جوه [[...props]]، فراحت للـ [[<input>]] مع أي حاجة تانية. ولما بقت [[{ label }]] بس، محدش عدّاها: [[TypeError: Cannot read properties of null (reading 'value')]].`,
          ref: [
            { t: "react.dev: useImperativeHandle", url: "https://react.dev/reference/react/useImperativeHandle" },
            { t: "react.dev: forwardRef", url: "https://react.dev/reference/react/forwardRef" },
            { t: "react.dev: ref as a prop", url: "https://react.dev/blog/2024/12/05/react-19#ref-as-a-prop" }
          ]
        },
        {
          cmd: "createPortal",
          title: "ارسم modal أو tooltip برا مكانه في الـ DOM",
          learn: R`تطلّع عنصر من كارت بيقصّه، أو تحطه في header مكتوب في ملف تاني، والـ state تفضل مكانها. وتعرف ليه الضغطة جواه لسه بتوصل للكارت.`,
          out: R`رسايل «اتحفظ» بتطلع فوق الصفحة من أي component، وزرار بيظهر في الـ header والـ state بتاعته في الصفحة.`,
          pre: [{ to: "react/انتشار الـ events", why: R`الضغطة بتطلع من الابن للأب` }, { to: "react/DOM refs", why: R`[[ref]] ممكن تبقى دالة بتاخد العنصر` }],
          desc: R`[[createPortal(jsx, node)]] بترسم الـ JSX جوه عنصر تاني في الصفحة، زي [[document.body]]. المكان في الـ DOM بس هو اللي بيتغيّر: الـ state والـ context والـ events لسه ماشيين على شجرة React، كأنه متحركش من مكانه في الكود.`,
          example: R`import { useState } from 'react'
import { createPortal } from 'react-dom'

const corner = { position: 'fixed', bottom: 8, insetInlineStart: 8, padding: 8, border: '2px solid', background: 'Canvas' }

export default function App() {
  const [saved, setSaved] = useState(false)

  return (
    <main style={{ height: 60, overflow: 'hidden', transform: 'translateY(2px)' }}>
      <button onClick={() => setSaved(true)}>احفظ ملف سلمى</button>
      {saved && createPortal(
        <div style={corner}>
          اتحفظ <button onClick={() => setSaved(false)}>تمام</button>
        </div>,
        document.body,
      )}
    </main>
  )
}`,
          try: R`احفظ وشوف الرسالة فين. وبعدها بدّل [[document.body]] بـ [[document.querySelector('main')]] وشغّل تاني: توقّع هتظهر فين، وليه.`,
          flag: "script",
          deep: {
            why: R`الرسالة تبع الزرار اللي طلّعها: نفس البيانات ونفس الـ state. وفي الشاشة لازم تبقى برّه الصندوق اللي بيقص. الـ portal بيفصل المكانين.`,
            how: R`[[createPortal]] بتخلّي React تحط العناصر جوه [[node]]، وبتفضل فاكرة مين أبوهم في الكود. فاللي React بتعمله ماشي مع الأب ده: الضغطة، والـ context، والشيل لما الأب يخرج. واللي المتصفح بيعمله ماشي مع المكان الجديد: الـ CSS، وترتيب زرار Tab، والفورم اللي العنصر جواه.`,
            when: R`لما المكان مش بتاع الـ component: عنصر في صفحة عاملها سيرفر، أو header في ملف تاني، أو رسايل فوق الصفحة كلها، أو جوه خريطة. للـ modal نفسه: [[<dialog>]]، الدرس الجاي.`,
            mistakes: R`تستغرب إن الضغطة وصلت للأب (قسم ٢). تبعت عنصر لسه متعملش: [[null]] (قسم ١ و ٣). تمسك المكان بـ [[useRef]]، فالمحتوى ميظهرش غير بعد رسمة تانية (قسم ٣). تعمل بيه modal وتنسى الكيبورد (قسم ٤).`
          },
          teach: R`## المشكلة: الـ modal اتقص

كارت حجز عليه [[overflow: hidden]] عشان الحواف المدوّرة، و [[transform]] عشان بيترفع سنة. وجواه تأكيد بـ [[position: fixed]]. دوس الزرار:

~~~react 200 App.jsx
import { useState } from 'react'

const card = { overflow: 'hidden', transform: 'translateY(-2px)', border: '1px solid', borderRadius: 12, padding: 12, width: 200, height: 40 }
const modal = { position: 'fixed', top: 30, insetInlineStart: 30, width: 260, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <div style={card}>
        سلمى، ٤ العصر <button onClick={() => setOpen(true)}>الغي</button>
        {open && (
          <div style={modal}>
            <p>متأكد؟</p>
            <button onClick={() => setOpen(false)}>ارجع</button>
          </div>
        )}
      </div>
    </main>
  )
}
~~~

[[position: fixed]] المفروض تتحسب من الشاشة. بس أب عليه [[transform]] بيخليها تتحسب منه هو، و [[overflow]] بتقص الباقي. و [[z-index: 9999]] مش هتنفع: المشكلة مش مين فوق، المشكلة هو جوه مين.

---

## ١. [[createPortal]]: مكان في React، ومكان في الـ DOM

الـ modal بيتلف، وباقي الكود زي ما هو:

~~~react 260 افتح، ودوس على الكلام App.jsx
import { useState } from 'react'
import { createPortal } from 'react-dom'

const card = { overflow: 'hidden', transform: 'translateY(-2px)', border: '1px solid', borderRadius: 12, padding: 12, width: 200, height: 40 }
const modal = { position: 'fixed', top: 60, insetInlineStart: 30, width: 260, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <div style={card} onClick={e => console.log('الكارت سمع: ' + e.target.textContent)}>
        سلمى، ٤ العصر <button onClick={() => setOpen(true)}>الغي</button>
        {open && createPortal(
          <div style={modal}>
            <p>متأكد؟</p>
            <button onClick={() => setOpen(false)}>ارجع</button>
          </div>,
          document.body,
        )}
      </div>
    </main>
  )
}
~~~

الـ modal بان كله. في Elements هو آخر حاجة في [[<body>]]، وفي الكود لسه جوه الكارت.

[[createPortal(children, domNode, key?)]] من [[react-dom]]:

- [[children]]: أي حاجة بتترسم.
- [[domNode]]: عنصر موجود فعلًا. بعتّله [[null]]؟ [[Target container is not a DOM element.]] وغيّرته لعنصر تاني؟ المحتوى بيتعمل من جديد، واللي اتكتب فيه بيروح.
- [[key]]: زي [[key]] في القوايم.

بترجّع حاجة تحطها في الـ JSX زي أي عنصر.

---

## ٢. الضغطة لسه بتوصل للكارت

~~~text الـ Console
الكارت سمع: الغي
الكارت سمع: متأكد؟
~~~

«متأكد؟» مش جوه الكارت في الـ DOM. بس الـ events في React بتطلع في شجرة React. لو الكارت بيفتح صفحة المريض، الدوسة على التأكيد هتفتحها.

طلّع الـ modal من الكارت: حط [[{open && …}]] بعد الـ [[</div>]]. ولو مش هينفع، وقّفها عنده: [[<div style={modal} onClick={e => e.stopPropagation()}>]].

### مين ماشي مع مين؟

| الحاجة | ماشية مع |
|---|---|
| [[onClick]] وباقي الـ events، والـ context، والـ state | مكانه في الكود: لسه ابن الكارت |
| CSS زي [[.card p]] | مكانه في الـ DOM: مش جوه [[.card]]، فمبياخدش اللون |
| زرار Tab | مكانه في الـ DOM: بييجي بعد كل اللي في الصفحة |
| زرار submit | مكانه في الـ DOM: مبيبعتش الفورم اللي حواليه في الكود |

القاعدة: اللي React بتعمله ماشي مع الكود، واللي المتصفح بيعمله ماشي مع الـ DOM.

---

## ٣. المكان في component تاني: امسكه بـ state

الـ header عند [[App]]، وزرار «اطبع» والعدّاد بتوعه جوه [[Patient]]:

~~~react 190 App.jsx
import { useState } from 'react'
import { createPortal } from 'react-dom'

function Patient({ name, slot }) {
  const [printed, setPrinted] = useState(0)

  return (
    <section>
      <h3>{name}</h3>
      <p>اتطبع {printed} مرة</p>
      {slot && createPortal(<button onClick={() => setPrinted(printed + 1)}>اطبع</button>, slot)}
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(null)

  return (
    <main>
      <header style={{ borderBottom: '1px solid', padding: 8 }}>عيادة النخيل <span ref={setSlot} /></header>
      <Patient name="سلمى حسن" slot={slot} />
    </main>
  )
}
~~~

الزرار فوق، والعدّاد تحت، ومفيش state اتنقلت لـ [[App]].

ليه [[useState]] مش [[useRef]]؟ في أول رسمة الـ [[<span>]] لسه متعملش، فالمكان [[null]] في الحالتين. [[ref={setSlot}]] بتنادي [[setSlot]] بالعنصر أول ما يتعمل، فـ React بترسم تاني، والزرار يظهر. الـ ref العادية بتتملي من غير ما حد يعرف، والزرار يستنى أي رسمة تانية.

و [[slot && …]] عشان أول رسمة دي.

---

## ٤. يبقى portal إمتى؟

- المكان مش بتاع React: صفحة عاملها سيرفر وفيها [[<div id="cart-count">]]، أو فقاعة جوه خريطة.
- المكان في component تاني: header أو شريط جانبي، زي قسم ٣.
- رسايل فوق الصفحة كلها، من أي component.
- مكتبة tooltips أو toasts بتعمل كده لوحدها. هتشوفه في Elements، ودلوقتي عارف ليه.

ومش portal:

- **modal بيسأل المستخدم**: الـ portal نقل الشكل بس. المؤشر لسه ورا، و [[Esc]] مبيعملش حاجة. [[<dialog>]] بيعمل الاتنين، ومن غير portal. الدرس الجاي.
- **قايمة أو tooltip بتاعك**: خاصية [[popover]] في HTML بتطلّعهم فوق أي قص، وبيتقفلوا بدوسة برّه.

---

## الخلاصة

- portal: مكان تاني في الـ DOM، ونفس المكان في الكود.
- React ماشية مع الكود: الـ context والـ events. والمتصفح مع الـ DOM: الـ CSS و Tab والفورم.
- المكان لازم يبقى موجود. في component تاني: [[ref={setSlot}]] مع [[useState]].

---

## للرجوع

### في الاختبار

[[container]] بتاع [[render]] مفيهوش اللي في الـ portal. [[screen]] بتدوّر في الـ [[<body>]] كله، فبتلاقيه. وبعد كل اختبار، [[cleanup]] بتشيله مع الـ component.

### فورم فوق فورم

[[<form>]] جوه [[<form>]] ممنوعة في HTML، والـ portal بيحلها في الـ DOM. بس الـ [[onSubmit]] بتاعة الجوّانية بتوصل للبرّانية في React. وقّفها في الجوّانية: [[e.stopPropagation()]].

### السيرفر

[[createPortal(…, document.body)]] في أول رسمة هناك بتقع بـ [[document is not defined]]. مع [[{open && createPortal(…)}]] و [[open]] بتبدأ [[false]] مبتوصلهاش.`,
          lines: [
            R`الـ state اللي بتقول الرسالة ظاهرة ولا لأ.`,
            R`الـ portal من [[react-dom]]، مش من [[react]].`,
            R`شكل الرسالة: ثابتة في ركن الشاشة.`,
            R`الشاشة اللي فيها الزرار والرسالة.`,
            R`لسه محدش حفظ حاجة، فبتبدأ [[false]].`,
            R`من هنا شكل الصفحة.`,
            R`صندوق بيقص أي حاجة تطلع برّه الـ 60.`,
            R`الدوسة بتظهر الرسالة، من نفس الـ component.`,
            R`[[saved]] بقت [[true]]؟ ارسم اللي جوه في مكان تاني.`,
            R`أول argument: الـ JSX اللي هيتعرض.`,
            R`زرار جوه الرسالة بيغيّر نفس الـ state.`,
            R`قفلة الرسالة، وهنا بينتهي أول argument.`,
            R`التاني: المكان في الصفحة. آخر الـ [[<body>]].`,
            R`قفلة القوس بتاع [[createPortal]].`,
            R`قفلة [[<main>]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**ماشي مع الكود ولا مع الـ DOM؟** ده الكود:

~~~jsx
<form
  className="card"
  onSubmit={save}
  onClick={open}
>
  {createPortal(
    <div id="box">
      <p>متأكد؟</p>
      <button>احفظ</button>
    </div>,
    document.body,
  )}
</form>
~~~

قول بيحصل إيه: (من قسم ٢)

1. دوسة على «متأكد؟»: [[open]] بتتنادى؟
2. CSS فيها [[.card p { color: red }]]: «متأكد؟» لونها أحمر؟
3. دوسة على «احفظ»: [[save]] بتتنادى؟
4. [[useContext]] جوه الـ [[<div id="box">]]، والـ provider حوالين الـ [[<form>]]: بيوصل؟
5. الـ [[<form>]] كلها خرجت من الشاشة: [[#box]] بيفضل في الـ [[<body>]]؟`,
              done: R`٥ إجابات. واتنين منهم المتصفح هو اللي بيقرر.`,
              sol: R`| | النتيجة | ليه |
|---|---|---|
| 1 | أيوه | الـ events بتاعة React بتطلع في الكود |
| 2 | لأ | الـ CSS بيبص على الـ DOM، و [[<p>]] مش جوه [[.card]] |
| 3 | لأ | الزرار مش جوه الفورم في الـ DOM، فالمتصفح مبيبعتهاش |
| 4 | أيوه | الـ context ماشي مع الكود |
| 5 | لأ | React بتشيل اللي رسمته، في أي مكان كان |

**الغلطة الشائعة:** ٣. الزرار باين جوه الـ [[<form>]] في ملفك، والدوسة مبتعملش حاجة، ومفيش خطأ. حط الـ [[<form>]] نفسها جوه الـ portal، أو اديه [[form="id"]].` },
            { lvl: "تطبيق", t: R`**بيمسح الموبايل، والملف بيتفتح.** الكارت كله بيتداس عشان يفتح ملف المريض. وكل دوسة في التأكيد بتتحسب فتح، مع إنه في [[<body>]]. (من قسم ٢)`,
              done: R`امسح الموبايل وأكّد: «0 مرة». ودوس على الاسم: «1 مرة».`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useState } from 'react'
import { createPortal } from 'react-dom'

const modal = { position: 'fixed', top: 90, insetInlineStart: 20, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [visits, setVisits] = useState(0)
  const [asking, setAsking] = useState(false)
  const [phone, setPhone] = useState(true)

  return (
    <main>
      <article onClick={() => setVisits(visits + 1)} style={{ border: '1px solid', padding: 8 }}>
        <h3>سلمى حسن</h3>
        {phone ? '0100' : 'من غير موبايل'}{' '}
        <button id="ask" onClick={() => setAsking(true)}>امسح الموبايل</button>
        {asking && createPortal(
          <div role="dialog" aria-label="تأكيد" style={modal}>
            <p>متأكد؟</p>
            <button id="yes" onClick={() => { setPhone(false); setAsking(false) }}>امسح</button>{' '}
            <button id="no" onClick={() => setAsking(false)}>ارجع</button>
          </div>,
          document.body,
        )}
      </article>
      <p>الملف اتفتح <output>{visits}</output> مرة</p>
    </main>
  )
}`,
                checks: [
                  { say: R`الدوسة على الكارت بتفتح الملف`, run: R`const n = () => +$('main output').textContent, dlg = () => $('[role=dialog]'); await click('main article h3'); return n() === 1` },
                  { say: R`«امسح الموبايل» بيسأل ومبيفتحش الملف`, run: R`const n = () => +$('main output').textContent, dlg = () => $('[role=dialog]'); const a = !dlg(); await click('#ask'); return a && !!dlg() && n() === 0` },
                  { say: R`التأكيد بيمسح ومبيفتحش الملف`, run: R`const n = () => +$('main output').textContent, dlg = () => $('[role=dialog]'); await click('#ask'); await click('#yes'); return n() === 0 && !dlg() && $('main').textContent.includes('من غير موبايل')` },
                  { say: R`ولا «ارجع»، ولا الكلام اللي جواه`, run: R`const n = () => +$('main output').textContent, dlg = () => $('[role=dialog]'); await click('#ask'); await click(dlg().querySelector('p')); const a = n(); await click('#no'); return a === 0 && n() === 0 && !dlg() && $('main').textContent.includes('0100')` },
                  { say: R`وبعدها الكارت لسه بيفتح`, run: R`const n = () => +$('main output').textContent, dlg = () => $('[role=dialog]'); await click('#ask'); await click('#no'); await click('main article h3'); return n() === 1` }
                ],
                bad: [
                  { why: "التأكيد طلع برّه، والزرار نفسه لسه بيفتح", code: R`import { useState } from 'react'
import { createPortal } from 'react-dom'

const modal = { position: 'fixed', top: 90, insetInlineStart: 20, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [visits, setVisits] = useState(0)
  const [asking, setAsking] = useState(false)
  const [phone, setPhone] = useState(true)

  return (
    <main>
      <article onClick={() => setVisits(visits + 1)} style={{ border: '1px solid', padding: 8 }}>
        <h3>سلمى حسن</h3>
        {phone ? '0100' : 'من غير موبايل'}{' '}
        <button id="ask" onClick={() => setAsking(true)}>امسح الموبايل</button>
      </article>
      <p>الملف اتفتح <output>{visits}</output> مرة</p>
      {asking && createPortal(
        <div role="dialog" aria-label="تأكيد" style={modal}>
          <p>متأكد؟</p>
          <button id="yes" onClick={() => { setPhone(false); setAsking(false) }}>امسح</button>{' '}
          <button id="no" onClick={() => setAsking(false)}>ارجع</button>
        </div>,
        document.body,
      )}
    </main>
  )
}` },
                  { why: "زراير التأكيد بس: الكلام اللي جواه لسه بيفتح", code: R`import { useState } from 'react'
import { createPortal } from 'react-dom'

const modal = { position: 'fixed', top: 90, insetInlineStart: 20, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [visits, setVisits] = useState(0)
  const [asking, setAsking] = useState(false)
  const [phone, setPhone] = useState(true)

  return (
    <main>
      <article onClick={() => setVisits(visits + 1)} style={{ border: '1px solid', padding: 8 }}>
        <h3>سلمى حسن</h3>
        {phone ? '0100' : 'من غير موبايل'}{' '}
        <button id="ask" onClick={e => { e.stopPropagation(); setAsking(true) }}>امسح الموبايل</button>
        {asking && createPortal(
          <div role="dialog" aria-label="تأكيد" style={modal}>
            <p>متأكد؟</p>
            <button id="yes" onClick={e => { e.stopPropagation(); setPhone(false); setAsking(false) }}>امسح</button>{' '}
            <button id="no" onClick={e => { e.stopPropagation(); setAsking(false) }}>ارجع</button>
          </div>,
          document.body,
        )}
      </article>
      <p>الملف اتفتح <output>{visits}</output> مرة</p>
    </main>
  )
}` },
                  { why: "الكارت مبقاش بيفتح خالص", code: R`import { useState } from 'react'
import { createPortal } from 'react-dom'

const modal = { position: 'fixed', top: 90, insetInlineStart: 20, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [visits, setVisits] = useState(0)
  const [asking, setAsking] = useState(false)
  const [phone, setPhone] = useState(true)

  return (
    <main>
      <article style={{ border: '1px solid', padding: 8 }}>
        <h3>سلمى حسن</h3>
        {phone ? '0100' : 'من غير موبايل'}{' '}
        <button id="ask" onClick={e => { e.stopPropagation(); setAsking(true) }}>امسح الموبايل</button>
      </article>
      <p>الملف اتفتح <output>{visits}</output> مرة</p>
      {asking && createPortal(
        <div role="dialog" aria-label="تأكيد" style={modal}>
          <p>متأكد؟</p>
          <button id="yes" onClick={() => { setPhone(false); setAsking(false) }}>امسح</button>{' '}
          <button id="no" onClick={() => setAsking(false)}>ارجع</button>
        </div>,
        document.body,
      )}
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
import { createPortal } from 'react-dom'

const modal = { position: 'fixed', top: 90, insetInlineStart: 20, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [visits, setVisits] = useState(0)
  const [asking, setAsking] = useState(false)
  const [phone, setPhone] = useState(true)

  return (
    <main>
      <article onClick={() => setVisits(visits + 1)} style={{ border: '1px solid', padding: 8 }}>
        <h3>سلمى حسن</h3>
        {phone ? '0100' : 'من غير موبايل'}{' '}
        <button id="ask" onClick={e => { e.stopPropagation(); setAsking(true) }}>امسح الموبايل</button>
        {asking && createPortal(
          <div role="dialog" aria-label="تأكيد" style={modal} onClick={e => e.stopPropagation()}>
            <p>متأكد؟</p>
            <button id="yes" onClick={() => { setPhone(false); setAsking(false) }}>امسح</button>{' '}
            <button id="no" onClick={() => setAsking(false)}>ارجع</button>
          </div>,
          document.body,
        )}
      </article>
      <p>الملف اتفتح <output>{visits}</output> مرة</p>
    </main>
  )
}`,
                  R`import { useState } from 'react'
import { createPortal } from 'react-dom'

const modal = { position: 'fixed', top: 90, insetInlineStart: 20, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [visits, setVisits] = useState(0)
  const [asking, setAsking] = useState(false)
  const [phone, setPhone] = useState(true)

  return (
    <main>
      <article onClick={e => { if (!e.target.closest('button')) setVisits(visits + 1) }} style={{ border: '1px solid', padding: 8 }}>
        <h3>سلمى حسن</h3>
        {phone ? '0100' : 'من غير موبايل'}{' '}
        <button id="ask" onClick={() => setAsking(true)}>امسح الموبايل</button>
      </article>
      <p>الملف اتفتح <output>{visits}</output> مرة</p>
      {asking && createPortal(
        <div role="dialog" aria-label="تأكيد" style={modal}>
          <p>متأكد؟</p>
          <button id="yes" onClick={() => { setPhone(false); setAsking(false) }}>امسح</button>{' '}
          <button id="no" onClick={() => setAsking(false)}>ارجع</button>
        </div>,
        document.body,
      )}
    </main>
  )
}`]
              },
              sol: R`~~~react 260 الحل App.jsx
import { useState } from 'react'
import { createPortal } from 'react-dom'

const modal = { position: 'fixed', top: 90, insetInlineStart: 20, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [visits, setVisits] = useState(0)
  const [asking, setAsking] = useState(false)
  const [phone, setPhone] = useState(true)

  return (
    <main>
      <article onClick={() => setVisits(visits + 1)} style={{ border: '1px solid', padding: 8 }}>
        <h3>سلمى حسن</h3>
        {phone ? '0100' : 'من غير موبايل'}{' '}
        <button id="ask" onClick={e => { e.stopPropagation(); setAsking(true) }}>امسح الموبايل</button>
      </article>
      <p>الملف اتفتح <output>{visits}</output> مرة</p>
      {asking && createPortal(
        <div role="dialog" aria-label="تأكيد" style={modal}>
          <p>متأكد؟</p>
          <button id="yes" onClick={() => { setPhone(false); setAsking(false) }}>امسح</button>{' '}
          <button id="no" onClick={() => setAsking(false)}>ارجع</button>
        </div>,
        document.body,
      )}
    </main>
  )
}
~~~

- [[createPortal]] طلع من الـ [[<article>]] في الـ JSX، فبقى ابن [[<main>]] عند React.
- الزرار جوه الكارت فعلًا، فمحتاج [[stopPropagation]] مهما عملت في التأكيد.
- **الغلطة الشائعة:** [[stopPropagation]] على كل زرار في التأكيد. الدوسة على الكلام أو الهامش بتعدّي، وبكرة زرار جديد ينساها.` },
            { lvl: "تطبيق", t: R`**العدد في header مش بتاعك.** الـ header كاتبه السيرفر، و [[<span id="cart-count">]] فاضي. الكود بيكتب فيه بإيده، و «فضّي» مبتشيلش الرقم. خلّي React هي اللي ترسم جواه: [[<b>]] فيها «2 في السلة»، ولما السلة تفضى ميبقاش فيه حاجة. (من قسم ١ و ٤)`,
              done: R`زوّد مرتين: «2 في السلة» فوق. فضّي: المكان فاضي. والـ header زي ما هو.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { cartCount } from './server-page'

export default function App() {
  const [items, setItems] = useState(0)

  useEffect(() => {
    if (items > 0) cartCount.textContent = items
  }, [items])

  return (
    <main>
      <button id="add" onClick={() => setItems(items + 1)}>زوّد تحليل</button>{' '}
      <button id="clear" onClick={() => setItems(0)}>فضّي</button>
    </main>
  )
}
//// server-page.js
// الجزء ده السيرفر كتبه قبل React: header فيه مكان فاضي
document.body.insertAdjacentHTML('afterbegin', '<header>معمل الواحة <span id="cart-count"></span></header>')

export const cartCount = document.querySelector('#cart-count')`,
                checks: [
                  { say: R`العدد بيظهر في الـ header`, run: R`const c = () => document.querySelector('#cart-count'); if (c().textContent.trim()) return false; await click('#add'); await click('#add'); return !!c().querySelector('b') && c().querySelector('b').textContent.replace(/\s+/g, ' ').trim() === '2 في السلة'` },
                  { say: R`«فضّي» بتشيله`, run: R`const c = () => document.querySelector('#cart-count'); await click('#add'); const a = !!c().querySelector('b'); await click('#clear'); return a && c().childNodes.length === 0` },
                  { say: R`ويرجع تاني من 1`, run: R`const c = () => document.querySelector('#cart-count'); await click('#add'); await click('#clear'); await click('#add'); return c().textContent.includes('1 في السلة') && c().querySelectorAll('b').length === 1` },
                  { say: R`الـ header زي ما السيرفر كتبه`, run: R`const c = () => document.querySelector('#cart-count'); await click('#add'); return $$('header').length === 1 && $('header').textContent.startsWith('معمل الواحة') && errors().length === 0` },
                  { say: R`React هي اللي بترسم`, run: R`return !/innerHTML *=|textContent *=|innerText *=|append\(|createElement\(/.test(src.split('server-page.js')[0])` },
                  { say: R`تطبيق React واحد: من غير [[createRoot]] تاني`, run: R`return !/createRoot/.test(src.split('server-page.js')[0])` }
                ],
                bad: [
                  { why: "[[createRoot]] تاني جوه الـ header", code: R`import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { cartCount } from './server-page'

let root = null

export default function App() {
  const [items, setItems] = useState(0)

  useEffect(() => {
    root ??= createRoot(cartCount)
    root.render(items > 0 ? <b>{items} في السلة</b> : null)
  }, [items])

  return (
    <main>
      <button id="add" onClick={() => setItems(items + 1)}>زوّد تحليل</button>{' '}
      <button id="clear" onClick={() => setItems(0)}>فضّي</button>
    </main>
  )
}
//// server-page.js
// الجزء ده السيرفر كتبه قبل React: header فيه مكان فاضي
document.body.insertAdjacentHTML('afterbegin', '<header>معمل الواحة <span id="cart-count"></span></header>')

export const cartCount = document.querySelector('#cart-count')` },
                  { why: "لسه بالإيد، بس بيفضّي", code: R`import { useEffect, useState } from 'react'
import { cartCount } from './server-page'

export default function App() {
  const [items, setItems] = useState(0)

  useEffect(() => {
    cartCount.innerHTML = items > 0 ? '<b>' + items + ' في السلة</b>' : ''
  }, [items])

  return (
    <main>
      <button id="add" onClick={() => setItems(items + 1)}>زوّد تحليل</button>{' '}
      <button id="clear" onClick={() => setItems(0)}>فضّي</button>
    </main>
  )
}
//// server-page.js
// الجزء ده السيرفر كتبه قبل React: header فيه مكان فاضي
document.body.insertAdjacentHTML('afterbegin', '<header>معمل الواحة <span id="cart-count"></span></header>')

export const cartCount = document.querySelector('#cart-count')` },
                  { why: "بيكتب صفر بدل ما يشيل", code: R`import { useState } from 'react'
import { createPortal } from 'react-dom'
import { cartCount } from './server-page'

export default function App() {
  const [items, setItems] = useState(0)

  return (
    <main>
      <button id="add" onClick={() => setItems(items + 1)}>زوّد تحليل</button>{' '}
      <button id="clear" onClick={() => setItems(0)}>فضّي</button>
      {createPortal(<b>{items} في السلة</b>, cartCount)}
    </main>
  )
}
//// server-page.js
// الجزء ده السيرفر كتبه قبل React: header فيه مكان فاضي
document.body.insertAdjacentHTML('afterbegin', '<header>معمل الواحة <span id="cart-count"></span></header>')

export const cartCount = document.querySelector('#cart-count')` },
                  { why: "في [[<body>]] مش في مكانه", code: R`import { useState } from 'react'
import { createPortal } from 'react-dom'
import { cartCount } from './server-page'

export default function App() {
  const [items, setItems] = useState(0)

  return (
    <main>
      <button id="add" onClick={() => setItems(items + 1)}>زوّد تحليل</button>{' '}
      <button id="clear" onClick={() => setItems(0)}>فضّي</button>
      {items > 0 && createPortal(<b>{items} في السلة</b>, document.body)}
    </main>
  )
}
//// server-page.js
// الجزء ده السيرفر كتبه قبل React: header فيه مكان فاضي
document.body.insertAdjacentHTML('afterbegin', '<header>معمل الواحة <span id="cart-count"></span></header>')

export const cartCount = document.querySelector('#cart-count')` }
                ],
                also: [R`import { useState } from 'react'
import { createPortal } from 'react-dom'
import { cartCount } from './server-page'

export default function App() {
  const [items, setItems] = useState(0)

  return (
    <main>
      <button id="add" onClick={() => setItems(items + 1)}>زوّد تحليل</button>{' '}
      <button id="clear" onClick={() => setItems(0)}>فضّي</button>
      {createPortal(items ? <b>{items} في السلة</b> : null, cartCount)}
    </main>
  )
}
//// server-page.js
// الجزء ده السيرفر كتبه قبل React: header فيه مكان فاضي
document.body.insertAdjacentHTML('afterbegin', '<header>معمل الواحة <span id="cart-count"></span></header>')

export const cartCount = document.querySelector('#cart-count')`,
                  R`import { useState } from 'react'
import { createPortal } from 'react-dom'
import './server-page'

function CartCount({ items }) {
  if (items === 0) return null
  return createPortal(<b>{items} في السلة</b>, document.getElementById('cart-count'))
}

export default function App() {
  const [items, setItems] = useState(0)

  return (
    <main>
      <button id="add" onClick={() => setItems(items + 1)}>زوّد تحليل</button>{' '}
      <button id="clear" onClick={() => setItems(0)}>فضّي</button>
      <CartCount items={items} />
    </main>
  )
}
//// server-page.js
// الجزء ده السيرفر كتبه قبل React: header فيه مكان فاضي
document.body.insertAdjacentHTML('afterbegin', '<header>معمل الواحة <span id="cart-count"></span></header>')

export const cartCount = document.querySelector('#cart-count')`]
              },
              sol: R`~~~react 180 الحل App.jsx
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { cartCount } from './server-page'

export default function App() {
  const [items, setItems] = useState(0)

  return (
    <main>
      <button id="add" onClick={() => setItems(items + 1)}>زوّد تحليل</button>{' '}
      <button id="clear" onClick={() => setItems(0)}>فضّي</button>
      {items > 0 && createPortal(<b>{items} في السلة</b>, cartCount)}
    </main>
  )
}
//// server-page.js
// الجزء ده السيرفر كتبه قبل React: header فيه مكان فاضي
document.body.insertAdjacentHTML('afterbegin', '<header>معمل الواحة <span id="cart-count"></span></header>')

export const cartCount = document.querySelector('#cart-count')
~~~

- الـ state في [[App]]، والرسم فوق. مفيش effect، ومفيش «افتكر تفضّيه».
- المكان لازم يبقى موجود قبل أول رسمة. [[getElementById]] على اسم غلط بيرجّع [[null]]، والرسالة [[Target container is not a DOM element.]]
- **الغلطة الشائعة:** [[createRoot]] تاني على الـ [[<span>]]. هيشتغل، بس بقى تطبيق لوحده: ولا state مشتركة، ولا context.` },
            { lvl: "تطبيق", t: R`**«نادي» مبيظهرش غير بعد أول دوسة على أي حاجة.** كل صفحة بتحط زرارها في الـ header، والمكان متمسك بـ [[useRef]]. خلّيه يظهر من أول ما الشاشة تفتح. (من قسم ٣)`,
              done: R`افتح: «نادي» فوق. دوسه: العدد 1. روح «الفواتير»: مكانه «ابعت» وبس.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'

function Queue({ slot }) {
  const [called, setCalled] = useState(0)

  return (
    <section>
      <h3>الطابور</h3>
      <p>اتنادى على <output>{called}</output></p>
      {slot && createPortal(<button onClick={() => setCalled(called + 1)}>نادي</button>, slot)}
    </section>
  )
}

function Bills({ slot }) {
  const [sent, setSent] = useState(false)

  return (
    <section>
      <h3>الفواتير</h3>
      <p>{sent ? 'اتبعتت' : 'لسه متبعتتش'}</p>
      {slot && createPortal(<button onClick={() => setSent(true)}>ابعت</button>, slot)}
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState('queue')
  const slotRef = useRef(null)

  return (
    <main>
      <header style={{ borderBottom: '1px solid', padding: 8 }}>
        <button id="queue" onClick={() => setPage('queue')}>الطابور</button>{' '}
        <button id="bills" onClick={() => setPage('bills')}>الفواتير</button>{' '}
        <span id="tools" ref={slotRef} />
      </header>
      {page === 'queue' ? <Queue slot={slotRef.current} /> : <Bills slot={slotRef.current} />}
    </main>
  )
}`,
                checks: [
                  { say: R`«نادي» في الـ header من أول رسمة`, run: R`const tools = () => $$('#tools button').map(b => b.textContent.trim()).join(), press = () => click('#tools button'); return tools() === 'نادي'` },
                  { say: R`والدوسة عليه بتغيّر العدد اللي في الصفحة`, run: R`const tools = () => $$('#tools button').map(b => b.textContent.trim()).join(), press = () => click('#tools button'); await press(); await press(); return text('main output').trim() === '2'` },
                  { say: R`صفحة الفواتير: زرارها هي بس`, run: R`const tools = () => $$('#tools button').map(b => b.textContent.trim()).join(), press = () => click('#tools button'); await click('#bills'); const a = tools(); await press(); return a === 'ابعت' && text('main section').includes('اتبعتت') && !text('main section').includes('لسه')` },
                  { say: R`وترجع: «نادي» تاني، من غير تكرار`, run: R`const tools = () => $$('#tools button').map(b => b.textContent.trim()).join(), press = () => click('#tools button'); await click('#bills'); await click('#queue'); await click('#bills'); await click('#queue'); return tools() === 'نادي' && errors().length === 0` }
                ],
                bad: [
                  { why: "بيدوّر على المكان وقت الرسم: لسه متعملش", code: R`import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'

function Queue({ slot }) {
  const [called, setCalled] = useState(0)

  return (
    <section>
      <h3>الطابور</h3>
      <p>اتنادى على <output>{called}</output></p>
      {slot && createPortal(<button onClick={() => setCalled(called + 1)}>نادي</button>, slot)}
    </section>
  )
}

function Bills({ slot }) {
  const [sent, setSent] = useState(false)

  return (
    <section>
      <h3>الفواتير</h3>
      <p>{sent ? 'اتبعتت' : 'لسه متبعتتش'}</p>
      {slot && createPortal(<button onClick={() => setSent(true)}>ابعت</button>, slot)}
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState('queue')
  const slotRef = useRef(null)

  return (
    <main>
      <header style={{ borderBottom: '1px solid', padding: 8 }}>
        <button id="queue" onClick={() => setPage('queue')}>الطابور</button>{' '}
        <button id="bills" onClick={() => setPage('bills')}>الفواتير</button>{' '}
        <span id="tools" ref={slotRef} />
      </header>
      {page === 'queue' ? <Queue slot={document.getElementById('tools')} /> : <Bills slot={document.getElementById('tools')} />}
    </main>
  )
}` },
                  { why: "شال السؤال على الـ [[null]]: خطأ من أول رسمة", code: R`import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'

function Queue({ slot }) {
  const [called, setCalled] = useState(0)

  return (
    <section>
      <h3>الطابور</h3>
      <p>اتنادى على <output>{called}</output></p>
      {createPortal(<button onClick={() => setCalled(called + 1)}>نادي</button>, slot)}
    </section>
  )
}

function Bills({ slot }) {
  const [sent, setSent] = useState(false)

  return (
    <section>
      <h3>الفواتير</h3>
      <p>{sent ? 'اتبعتت' : 'لسه متبعتتش'}</p>
      {createPortal(<button onClick={() => setSent(true)}>ابعت</button>, slot)}
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState('queue')
  const slotRef = useRef(null)

  return (
    <main>
      <header style={{ borderBottom: '1px solid', padding: 8 }}>
        <button id="queue" onClick={() => setPage('queue')}>الطابور</button>{' '}
        <button id="bills" onClick={() => setPage('bills')}>الفواتير</button>{' '}
        <span id="tools" ref={slotRef} />
      </header>
      {page === 'queue' ? <Queue slot={slotRef.current} /> : <Bills slot={slotRef.current} />}
    </main>
  )
}` },
                  { why: "في الـ [[<body>]] بدل الـ header", code: R`import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'

function Queue({ slot }) {
  const [called, setCalled] = useState(0)

  return (
    <section>
      <h3>الطابور</h3>
      <p>اتنادى على <output>{called}</output></p>
      {slot && createPortal(<button onClick={() => setCalled(called + 1)}>نادي</button>, slot)}
    </section>
  )
}

function Bills({ slot }) {
  const [sent, setSent] = useState(false)

  return (
    <section>
      <h3>الفواتير</h3>
      <p>{sent ? 'اتبعتت' : 'لسه متبعتتش'}</p>
      {slot && createPortal(<button onClick={() => setSent(true)}>ابعت</button>, slot)}
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState('queue')
  const slotRef = useRef(null)

  return (
    <main>
      <header style={{ borderBottom: '1px solid', padding: 8 }}>
        <button id="queue" onClick={() => setPage('queue')}>الطابور</button>{' '}
        <button id="bills" onClick={() => setPage('bills')}>الفواتير</button>{' '}
        <span id="tools" ref={slotRef} />
      </header>
      {page === 'queue' ? <Queue slot={document.body} /> : <Bills slot={document.body} />}
    </main>
  )
}` },
                  { why: "الزراير جوه الصفحة نفسها", code: R`import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'

function Queue({ slot }) {
  const [called, setCalled] = useState(0)

  return (
    <section>
      <h3>الطابور</h3>
      <p>اتنادى على <output>{called}</output></p>
      {(<button onClick={() => setCalled(called + 1)}>نادي</button>)}
    </section>
  )
}

function Bills({ slot }) {
  const [sent, setSent] = useState(false)

  return (
    <section>
      <h3>الفواتير</h3>
      <p>{sent ? 'اتبعتت' : 'لسه متبعتتش'}</p>
      {(<button onClick={() => setSent(true)}>ابعت</button>)}
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState('queue')
  const slotRef = useRef(null)

  return (
    <main>
      <header style={{ borderBottom: '1px solid', padding: 8 }}>
        <button id="queue" onClick={() => setPage('queue')}>الطابور</button>{' '}
        <button id="bills" onClick={() => setPage('bills')}>الفواتير</button>{' '}
        <span id="tools" ref={slotRef} />
      </header>
      {page === 'queue' ? <Queue slot={slotRef.current} /> : <Bills slot={slotRef.current} />}
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
import { createPortal } from 'react-dom'

function Queue({ slot }) {
  const [called, setCalled] = useState(0)

  return (
    <section>
      <h3>الطابور</h3>
      <p>اتنادى على <output>{called}</output></p>
      {slot && createPortal(<button onClick={() => setCalled(called + 1)}>نادي</button>, slot)}
    </section>
  )
}

function Bills({ slot }) {
  const [sent, setSent] = useState(false)

  return (
    <section>
      <h3>الفواتير</h3>
      <p>{sent ? 'اتبعتت' : 'لسه متبعتتش'}</p>
      {slot && createPortal(<button onClick={() => setSent(true)}>ابعت</button>, slot)}
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState('queue')
  const [toolsBox, setToolsBox] = useState()

  return (
    <main>
      <header style={{ borderBottom: '1px solid', padding: 8 }}>
        <button id="queue" onClick={() => setPage('queue')}>الطابور</button>{' '}
        <button id="bills" onClick={() => setPage('bills')}>الفواتير</button>{' '}
        <span id="tools" ref={el => setToolsBox(el)} />
      </header>
      {page === 'queue' ? <Queue slot={toolsBox} /> : <Bills slot={toolsBox} />}
    </main>
  )
}`,
                  R`import { useState } from 'react'
import { createPortal } from 'react-dom'

function Queue({ slot }) {
  const [called, setCalled] = useState(0)

  return (
    <section>
      <h3>الطابور</h3>
      <p>اتنادى على <output>{called}</output></p>
      {slot && createPortal(<button onClick={() => setCalled(called + 1)}>نادي</button>, slot)}
    </section>
  )
}

function Bills({ slot }) {
  const [sent, setSent] = useState(false)

  return (
    <section>
      <h3>الفواتير</h3>
      <p>{sent ? 'اتبعتت' : 'لسه متبعتتش'}</p>
      {slot && createPortal(<button onClick={() => setSent(true)}>ابعت</button>, slot)}
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState('queue')
  const [slot, setSlot] = useState(null)

  return (
    <main>
      <header style={{ borderBottom: '1px solid', padding: 8 }}>
        <button id="queue" onClick={() => setPage('queue')}>الطابور</button>{' '}
        <button id="bills" onClick={() => setPage('bills')}>الفواتير</button>{' '}
        <span id="tools" ref={setSlot} />
      </header>
      {slot && page === 'queue' && <Queue slot={slot} />}
      {slot && page === 'bills' && <Bills slot={slot} />}
    </main>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useState } from 'react'
import { createPortal } from 'react-dom'

function Queue({ slot }) {
  const [called, setCalled] = useState(0)

  return (
    <section>
      <h3>الطابور</h3>
      <p>اتنادى على <output>{called}</output></p>
      {slot && createPortal(<button onClick={() => setCalled(called + 1)}>نادي</button>, slot)}
    </section>
  )
}

function Bills({ slot }) {
  const [sent, setSent] = useState(false)

  return (
    <section>
      <h3>الفواتير</h3>
      <p>{sent ? 'اتبعتت' : 'لسه متبعتتش'}</p>
      {slot && createPortal(<button onClick={() => setSent(true)}>ابعت</button>, slot)}
    </section>
  )
}

export default function App() {
  const [page, setPage] = useState('queue')
  const [slot, setSlot] = useState(null)

  return (
    <main>
      <header style={{ borderBottom: '1px solid', padding: 8 }}>
        <button id="queue" onClick={() => setPage('queue')}>الطابور</button>{' '}
        <button id="bills" onClick={() => setPage('bills')}>الفواتير</button>{' '}
        <span id="tools" ref={setSlot} />
      </header>
      {page === 'queue' ? <Queue slot={slot} /> : <Bills slot={slot} />}
    </main>
  )
}
~~~

- سطرين بس اتغيّروا في [[App]]: الـ [[useState]]، و [[ref={setSlot}]].
- [[setSlot]] ثابتة بين الرسمات، فـ React بتناديها مرة لما الـ [[<span>]] يتعمل، ومرة بـ [[null]] لما يتشال. مفيش لفة رسم من غير آخر.
- كل صفحة بتشيل زرارها معاها لما تخرج: الـ portal ابنها هي.
- **الغلطة الشائعة:** تسيب [[slotRef.current]] وتقول «شغال بعد أول دوسة». الـ linter كان هيقولك: [[Cannot access refs during render]].` },
            { lvl: "تحدي", t: R`**رسايل من أي component.** [[App]] جاهز ومتلمسوش: كل مريض بينادي [[toast('اتحفظ …')]]، والصندوق اللي حواليهم بيقص. اكتب [[toast.jsx]]: الرسايل في [[<ul>]] آخر الـ [[<body>]]، وكل واحدة [[<li>]] جنبها «تمام» بيشيلها هي بس. (من قسم ١ و ٤)`,
              done: R`احفظ سلمى، وكريم، وسلمى تاني: ٣ رسايل برّه الصندوق. «تمام» على الأولى: الاتنين التانيين مكانهم.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { ToastProvider, useToast } from './toast'

const frame = { height: 90, overflow: 'hidden', transform: 'translateY(2px)', border: '1px solid', padding: 8 }

function Patient({ name }) {
  const toast = useToast()
  return <p>{name} <button className="save" onClick={() => toast('اتحفظ ملف ' + name)}>احفظ</button></p>
}

export default function App() {
  return (
    <main style={frame}>
      <ToastProvider>
        <Patient name="سلمى" />
        <Patient name="كريم" />
      </ToastProvider>
    </main>
  )
}
//// toast.jsx
export function useToast() {
  return text => console.log(text)
}

export function ToastProvider({ children }) {
  return children
}`,
                checks: [
                  { say: R`أول ما الصفحة تفتح: ولا رسالة`, run: R`const main = () => $('main'), save = i => click($$('main .save')[i]), items = () => [...document.querySelectorAll('li')].filter(l => /اتحفظ/.test(l.textContent)), said = () => items().map(l => l.textContent.replace('تمام', '').trim()).join(' / '); return items().length === 0 && $$('main .save').length === 2` },
                  { say: R`الرسالة بتظهر برّه الصندوق`, run: R`const main = () => $('main'), save = i => click($$('main .save')[i]), items = () => [...document.querySelectorAll('li')].filter(l => /اتحفظ/.test(l.textContent)), said = () => items().map(l => l.textContent.replace('تمام', '').trim()).join(' / '); await save(0); return said() === 'اتحفظ ملف سلمى' && !main().contains(items()[0])` },
                  { say: R`وكل حفظ رسالة، بالترتيب`, run: R`const main = () => $('main'), save = i => click($$('main .save')[i]), items = () => [...document.querySelectorAll('li')].filter(l => /اتحفظ/.test(l.textContent)), said = () => items().map(l => l.textContent.replace('تمام', '').trim()).join(' / '); await save(0); await save(1); await save(0); return said() === 'اتحفظ ملف سلمى / اتحفظ ملف كريم / اتحفظ ملف سلمى'` },
                  { say: R`«تمام» بيشيل رسالته بس، حتى لو فيه واحدة زيها`, run: R`const main = () => $('main'), save = i => click($$('main .save')[i]), items = () => [...document.querySelectorAll('li')].filter(l => /اتحفظ/.test(l.textContent)), said = () => items().map(l => l.textContent.replace('تمام', '').trim()).join(' / '); await save(0); await save(1); await save(0); if (items().length !== 3) return false; await click(items()[0].querySelector('button')); const a = said(); await click(items()[0].querySelector('button')); return a === 'اتحفظ ملف كريم / اتحفظ ملف سلمى' && said() === 'اتحفظ ملف سلمى'` },
                  { say: R`ورسالة جديدة بعد المسح شغالة`, run: R`const main = () => $('main'), save = i => click($$('main .save')[i]), items = () => [...document.querySelectorAll('li')].filter(l => /اتحفظ/.test(l.textContent)), said = () => items().map(l => l.textContent.replace('تمام', '').trim()).join(' / '); await save(0); await save(1); if (items().length !== 2) return false; await click(items()[0].querySelector('button')); await save(0); await click(items()[1].querySelector('button')); return said() === 'اتحفظ ملف كريم' && errors().length === 0` }
                ],
                bad: [
                  { why: "من غير portal: جوه الصندوق ومقصوصة", code: R`import { ToastProvider, useToast } from './toast'

const frame = { height: 90, overflow: 'hidden', transform: 'translateY(2px)', border: '1px solid', padding: 8 }

function Patient({ name }) {
  const toast = useToast()
  return <p>{name} <button className="save" onClick={() => toast('اتحفظ ملف ' + name)}>احفظ</button></p>
}

export default function App() {
  return (
    <main style={frame}>
      <ToastProvider>
        <Patient name="سلمى" />
        <Patient name="كريم" />
      </ToastProvider>
    </main>
  )
}
//// toast.jsx
import { createContext, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

const corner = { position: 'fixed', bottom: 8, insetInlineStart: 8, margin: 0, padding: 0, listStyle: 'none' }
const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  function toast(text) {
    setToasts(old => [...old, { id: old.length ? old.at(-1).id + 1 : 1, text }])
  }

  function close(id) {
    setToasts(old => old.filter(t => t.id !== id))
  }

  return (
    <ToastContext value={toast}>
      {children}
      {(
        <ul style={corner}>
          {toasts.map(t => <li key={t.id}>{t.text} <button type="button" onClick={() => close(t.id)}>تمام</button></li>)}
        </ul>
      )}
    </ToastContext>
  )
}` },
                  { why: "رسالة واحدة بس: الجديدة بتمسح القديمة", code: R`import { ToastProvider, useToast } from './toast'

const frame = { height: 90, overflow: 'hidden', transform: 'translateY(2px)', border: '1px solid', padding: 8 }

function Patient({ name }) {
  const toast = useToast()
  return <p>{name} <button className="save" onClick={() => toast('اتحفظ ملف ' + name)}>احفظ</button></p>
}

export default function App() {
  return (
    <main style={frame}>
      <ToastProvider>
        <Patient name="سلمى" />
        <Patient name="كريم" />
      </ToastProvider>
    </main>
  )
}
//// toast.jsx
import { createContext, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

const corner = { position: 'fixed', bottom: 8, insetInlineStart: 8, margin: 0, padding: 0, listStyle: 'none' }
const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  function toast(text) {
    setToasts(old => [{ id: 1, text }])
  }

  function close(id) {
    setToasts(old => old.filter(t => t.id !== id))
  }

  return (
    <ToastContext value={toast}>
      {children}
      {createPortal(
        <ul style={corner}>
          {toasts.map(t => <li key={t.id}>{t.text} <button type="button" onClick={() => close(t.id)}>تمام</button></li>)}
        </ul>,
        document.body,
      )}
    </ToastContext>
  )
}` },
                  { why: "بيشيل بالنص: الاتنين اللي زي بعض بيروحوا", code: R`import { ToastProvider, useToast } from './toast'

const frame = { height: 90, overflow: 'hidden', transform: 'translateY(2px)', border: '1px solid', padding: 8 }

function Patient({ name }) {
  const toast = useToast()
  return <p>{name} <button className="save" onClick={() => toast('اتحفظ ملف ' + name)}>احفظ</button></p>
}

export default function App() {
  return (
    <main style={frame}>
      <ToastProvider>
        <Patient name="سلمى" />
        <Patient name="كريم" />
      </ToastProvider>
    </main>
  )
}
//// toast.jsx
import { createContext, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

const corner = { position: 'fixed', bottom: 8, insetInlineStart: 8, margin: 0, padding: 0, listStyle: 'none' }
const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  function toast(text) {
    setToasts(old => [...old, { id: old.length ? old.at(-1).id + 1 : 1, text }])
  }

  function close(id) {
    setToasts(old => old.filter(t => t.text !== old.find(x => x.id === id).text))
  }

  return (
    <ToastContext value={toast}>
      {children}
      {createPortal(
        <ul style={corner}>
          {toasts.map(t => <li key={t.id}>{t.text} <button type="button" onClick={() => close(t.id)}>تمام</button></li>)}
        </ul>,
        document.body,
      )}
    </ToastContext>
  )
}` },
                  { why: "بيشيل آخر واحدة دايمًا", code: R`import { ToastProvider, useToast } from './toast'

const frame = { height: 90, overflow: 'hidden', transform: 'translateY(2px)', border: '1px solid', padding: 8 }

function Patient({ name }) {
  const toast = useToast()
  return <p>{name} <button className="save" onClick={() => toast('اتحفظ ملف ' + name)}>احفظ</button></p>
}

export default function App() {
  return (
    <main style={frame}>
      <ToastProvider>
        <Patient name="سلمى" />
        <Patient name="كريم" />
      </ToastProvider>
    </main>
  )
}
//// toast.jsx
import { createContext, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

const corner = { position: 'fixed', bottom: 8, insetInlineStart: 8, margin: 0, padding: 0, listStyle: 'none' }
const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  function toast(text) {
    setToasts(old => [...old, { id: old.length ? old.at(-1).id + 1 : 1, text }])
  }

  function close(id) {
    setToasts(old => old.slice(0, -1))
  }

  return (
    <ToastContext value={toast}>
      {children}
      {createPortal(
        <ul style={corner}>
          {toasts.map(t => <li key={t.id}>{t.text} <button type="button" onClick={() => close(t.id)}>تمام</button></li>)}
        </ul>,
        document.body,
      )}
    </ToastContext>
  )
}` },
                  { why: "الـ id هو العدد: بعد المسح بيتكرر، و «تمام» بيشيل اتنين", code: R`import { ToastProvider, useToast } from './toast'

const frame = { height: 90, overflow: 'hidden', transform: 'translateY(2px)', border: '1px solid', padding: 8 }

function Patient({ name }) {
  const toast = useToast()
  return <p>{name} <button className="save" onClick={() => toast('اتحفظ ملف ' + name)}>احفظ</button></p>
}

export default function App() {
  return (
    <main style={frame}>
      <ToastProvider>
        <Patient name="سلمى" />
        <Patient name="كريم" />
      </ToastProvider>
    </main>
  )
}
//// toast.jsx
import { createContext, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

const corner = { position: 'fixed', bottom: 8, insetInlineStart: 8, margin: 0, padding: 0, listStyle: 'none' }
const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  function toast(text) {
    setToasts(old => [...old, { id: old.length + 1, text }])
  }

  function close(id) {
    setToasts(old => old.filter(t => t.id !== id))
  }

  return (
    <ToastContext value={toast}>
      {children}
      {createPortal(
        <ul style={corner}>
          {toasts.map(t => <li key={t.id}>{t.text} <button type="button" onClick={() => close(t.id)}>تمام</button></li>)}
        </ul>,
        document.body,
      )}
    </ToastContext>
  )
}` }
                ],
                also: [R`import { ToastProvider, useToast } from './toast'

const frame = { height: 90, overflow: 'hidden', transform: 'translateY(2px)', border: '1px solid', padding: 8 }

function Patient({ name }) {
  const toast = useToast()
  return <p>{name} <button className="save" onClick={() => toast('اتحفظ ملف ' + name)}>احفظ</button></p>
}

export default function App() {
  return (
    <main style={frame}>
      <ToastProvider>
        <Patient name="سلمى" />
        <Patient name="كريم" />
      </ToastProvider>
    </main>
  )
}
//// toast.jsx
import { createContext, useContext, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const corner = { position: 'fixed', bottom: 8, insetInlineStart: 8, margin: 0, padding: 0, listStyle: 'none' }
const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(1)

  function toast(text) {
    const id = nextId.current++
    setToasts(old => [...old, { id, text }])
  }

  function close(id) {
    setToasts(old => old.filter(t => t.id !== id))
  }

  return (
    <ToastContext value={toast}>
      {children}
      {createPortal(
        <ul style={corner}>
          {toasts.map(t => <li key={t.id}>{t.text} <button type="button" onClick={() => close(t.id)}>تمام</button></li>)}
        </ul>,
        document.body,
      )}
    </ToastContext>
  )
}`,
                  R`import { ToastProvider, useToast } from './toast'

const frame = { height: 90, overflow: 'hidden', transform: 'translateY(2px)', border: '1px solid', padding: 8 }

function Patient({ name }) {
  const toast = useToast()
  return <p>{name} <button className="save" onClick={() => toast('اتحفظ ملف ' + name)}>احفظ</button></p>
}

export default function App() {
  return (
    <main style={frame}>
      <ToastProvider>
        <Patient name="سلمى" />
        <Patient name="كريم" />
      </ToastProvider>
    </main>
  )
}
//// toast.jsx
import { createContext, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

const corner = { position: 'fixed', bottom: 8, insetInlineStart: 8, margin: 0, padding: 0, listStyle: 'none' }
const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  function toast(text) {
    setToasts(old => [...old, { id: old.length ? old.at(-1).id + 1 : 1, text }])
  }

  function close(id) {
    setToasts(old => old.filter(t => t.id !== id))
  }

  return (
    <ToastContext value={toast}>
      {children}
      {toasts.length > 0 && createPortal(
        <ul style={corner}>
          {toasts.map(t => <li key={t.id}>{t.text} <button type="button" onClick={() => close(t.id)}>تمام</button></li>)}
        </ul>,
        document.body,
      )}
    </ToastContext>
  )
}`]
              },
              sol: R`~~~react 240 الحل App.jsx
import { ToastProvider, useToast } from './toast'

const frame = { height: 90, overflow: 'hidden', transform: 'translateY(2px)', border: '1px solid', padding: 8 }

function Patient({ name }) {
  const toast = useToast()
  return <p>{name} <button className="save" onClick={() => toast('اتحفظ ملف ' + name)}>احفظ</button></p>
}

export default function App() {
  return (
    <main style={frame}>
      <ToastProvider>
        <Patient name="سلمى" />
        <Patient name="كريم" />
      </ToastProvider>
    </main>
  )
}
//// toast.jsx
import { createContext, useContext, useState } from 'react'
import { createPortal } from 'react-dom'

const corner = { position: 'fixed', bottom: 8, insetInlineStart: 8, margin: 0, padding: 0, listStyle: 'none' }
const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  function toast(text) {
    setToasts(old => [...old, { id: old.length ? old.at(-1).id + 1 : 1, text }])
  }

  function close(id) {
    setToasts(old => old.filter(t => t.id !== id))
  }

  return (
    <ToastContext value={toast}>
      {children}
      {createPortal(
        <ul style={corner}>
          {toasts.map(t => <li key={t.id}>{t.text} <button type="button" onClick={() => close(t.id)}>تمام</button></li>)}
        </ul>,
        document.body,
      )}
    </ToastContext>
  )
}
~~~

- الـ context بيوصّل [[toast]] لأي component، والـ portal بيطلّع الرسمة. كل واحد بيحل نص المشكلة.
- الـ [[<ul>]] في [[<body>]] وابن [[ToastProvider]] في نفس الوقت، فـ [[close]] و [[toasts]] قدامها عادي.
- الـ id أكبر واحد موجود زائد واحد. [[old.length + 1]] بتكرر رقم بعد أول مسح، و «تمام» بيشيل اتنين.
- **الغلطة الشائعة:** [[old.filter(t => t.text !== …)]]. شغالة لحد ما نفس المريض يتحفظ مرتين.` },
            { lvl: "تطبيق", t: R`**اختبر اللي في الـ portal.** حط حل «بيمسح الموبايل، والملف بيتفتح» في [[react-lab/src/App.jsx]]. اكتب اختبارين: التأكيد مش جوه [[container]]، والدوسة على كلامه مبتفتحش الملف. وبعد «ارجع» مفيش حاجة فاضلة. (من «للرجوع» وقسم ٢)`,
              done: R`[[Tests  2 passed (2)]]. رجّع الـ portal جوه الـ [[<article>]]: التاني أحمر. وشيل [[createPortal]] وسيب اللي جواها: الأول أحمر.`,
              sol: R`~~~jsx src/App.test.jsx
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from './App'

it('التأكيد برّه الـ container، و «ارجع» بيشيله', async () => {
  const user = userEvent.setup()
  const { container } = render(<App />)

  await user.click(screen.getByRole('button', { name: 'امسح الموبايل' }))
  expect(container).not.toContainElement(screen.getByRole('dialog', { name: 'تأكيد' }))

  await user.click(screen.getByRole('button', { name: 'ارجع' }))
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

it('الدوسة على كلام التأكيد مبتفتحش الملف', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'امسح الموبايل' }))
  await user.click(within(screen.getByRole('dialog')).getByText('متأكد؟'))

  expect(screen.getByText(/الملف اتفتح/)).toHaveTextContent('الملف اتفتح 0 مرة')
})
~~~

- [[screen]] بتدوّر في الـ [[<body>]]، و [[container]] الـ [[<div>]] اللي React رسمت فيه بس. لو كتبت [[container.querySelector('[role=dialog]')]] هترجّع [[null]] والتأكيد قدامك.
- [[within(dialog)]] بتدوّر جوه العنصر ده، فـ «متأكد؟» في مكان تاني متلخبطكش.
- **الغلطة الشائعة:** تختبر بـ «ارجع» بس. الزرار ممكن يكون بيوقّف الضغطة، والكلام اللي جنبه لأ.` }
          ],
          sol: R`بتظهر جوه الصندوق الصغير، مش في ركن الشاشة: بقت ابن [[<main>]]، والـ [[transform]] اللي عليها خلّت [[position: fixed]] تتحسب منها. المكان اللي بتبعته هو اللي بيقرر. و [[document.querySelector('main')]] شغالة هنا عشان [[<main>]] كانت موجودة قبل الدوسة. في أول رسمة كانت هتبقى [[null]].`,
          ref: [
            { t: "react.dev: createPortal", url: "https://react.dev/reference/react-dom/createPortal" },
            { t: "react.dev: Rendering React components into non-React server markup", url: "https://react.dev/reference/react-dom/createPortal#rendering-react-components-into-non-react-server-markup" },
            { t: "MDN: popover", url: "https://developer.mozilla.org/en-US/docs/Web/API/Popover_API" }
          ]
        },
        {
          cmd: "dialog",
          title: "modal بيقفل بـ Esc ويرجّع المؤشر مكانه، من غير ما تكتبهم",
          learn: R`تعمل modal بالـ [[<dialog>]] بتاع المتصفح، فالكيبورد والمؤشر يشتغلوا لوحدهم. وتربطه بـ state من غير ما يختلفوا، وتقرر إمتى Esc يقفل.`,
          out: R`component اسمه [[Dialog]] بـ [[open]] و [[onClose]]: بيرجّع المؤشر للزرار اللي فتحه، ومبيضيّعش كلام مكتوب.`,
          pre: [{ to: "react/createPortal", why: R`الـ modal اللي هنبدأ منه` }, { to: "react/useEffect", why: R`الـ [[open]] بيتزامن مع المتصفح` }, { to: "react/ref كـ prop", why: R`مفتوح حالة، يعني prop مش أمر` }],
          desc: R`[[<dialog>]] عنصر من المتصفح. تفتحه بـ [[showModal()]] فيطلع فوق الصفحة كلها، ويقفل اللي وراه، ويحبس زرار Tab، ويسمع Esc، ولما يتقفل المؤشر يرجع للي فتحه. شغلك انت تربط الـ state بيه.`,
          example: R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}

export default function App() {
  const [asking, setAsking] = useState(false)

  return (
    <main>
      <button onClick={() => setAsking(true)}>الغي الحجز</button>
      <Dialog open={asking} onClose={() => setAsking(false)} label="تأكيد الإلغاء">
        <p>نلغي حجز سلمى؟</p>
        <button onClick={() => setAsking(false)}>ارجع</button>
        <button onClick={() => setAsking(false)}>الغي</button>
      </Dialog>
    </main>
  )
}`,
          try: R`افتحها ودوس [[Esc]]، وبعدها افتحها تاني. وبعدين شيل [[onClose={onClose}]] من الـ [[<dialog>]] وكرّر نفس الخطوتين. توقّع الأول.`,
          flag: "script",
          deep: {
            why: R`modal من [[<div>]] شكله صح، واللي بيستخدم الكيبورد بيتوه ورا. كتابة الحبس والرجوع و Esc بإيدك كود كتير وبيتنسي منه حاجة. المتصفح كاتبه ومجرّبه.`,
            how: R`[[showModal()]] بتحط الـ [[<dialog>]] في طبقة فوق الصفحة اسمها top layer، فمفيش [[overflow]] ولا [[z-index]] بيأثر عليه. الأب ماسك [[open]]، والـ effect بيترجمها لأمر: [[showModal()]] أو [[close()]]. وفي الاتجاه التاني المتصفح بيقفل لوحده مع Esc، وبيبعت [[close]]، فـ [[onClose]] ترجّع الـ state. الاتنين لازم يتفقوا، وإلا الزرار اللي بيفتحه يبطّل يفتح.`,
            when: R`سؤال لازم رد قبل ما يكمل، أو فورم فوق الصفحة. رسالة «اتحفظ» مش modal: متوقفش حد عشانها. وقايمة أو tooltip: [[popover]].`,
            mistakes: R`تنسى [[onClose]] فالـ state تفضل [[true]] بعد Esc (قسم ٢). [[{open && <Dialog />}]] فالمؤشر ميرجعش (قسم ١). تمنع Esc بـ [[preventDefault()]] وتفتكر إنه مقفول (قسم ٣). dialog جوه dialog، وقفلة الصغير تقفل الكبير (قسم ٤).`
          },
          teach: R`## المشكلة: باين فوق، والكيبورد ورا

التأكيد ده portal من الدرس اللي فات. افتحه، وسيب الماوس: دوس Tab كام مرة، وبعدها [[Esc]]:

~~~react 220 App.jsx
import { useState } from 'react'
import { createPortal } from 'react-dom'

const modal = { position: 'fixed', top: 80, insetInlineStart: 20, width: 220, padding: 12, background: 'Canvas', border: '2px solid' }

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      سلمى، ٤ العصر <button onClick={() => setOpen(true)}>الغي</button>
      <p><button>مريض جديد</button></p>
      {open && createPortal(
        <div role="dialog" aria-label="تأكيد الإلغاء" style={modal}>
          <p>متأكد؟</p>
          <button onClick={() => setOpen(false)}>ارجع</button>
        </div>,
        document.body,
      )}
    </main>
  )
}
~~~

جرّبناه هو و [[<dialog>]] اللي تحت، في Chrome 159:

| | [[<div>]] في portal | [[<dialog>]] بـ [[showModal()]] |
|---|---|---|
| أول ما يفتح، المؤشر فين؟ | لسه على «الغي» اللي ورا | على أول زرار جواه |
| زرار Tab | «مريض جديد» اللي ورا الأول، وبعده جواه | بين زرايره وشريط المتصفح |
| الصفحة اللي ورا | بتتداس | مبتتداسش، بس لسه بتتسكرول |
| [[Esc]] | ولا حاجة | بيقفل |
| بعد القفل، المؤشر فين؟ | ضاع: [[document.activeElement]] هو [[<body>]] | رجع للزرار اللي فتحه |

دليل W3C للـ modal بيطلب العمود التاني كله. تقدر تكتبه بإيدك على الـ [[<div>]]، والمتصفح كاتبه.

---

## ١. افتحه بأمر: [[showModal()]]

~~~react 260 افتح، وجرّب Tab و Esc App.jsx
import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <div style={{ overflow: 'hidden', transform: 'translateY(-2px)', height: 40 }}>
        <button onClick={() => setOpen(true)}>الغي</button> الـ state: {open ? 'مفتوح' : 'مقفول'}
        <Dialog open={open} onClose={() => setOpen(false)} label="تأكيد الإلغاء">
          <p>نلغي حجز سلمى؟</p>
          <button onClick={() => setOpen(false)}>ارجع</button> <button onClick={() => setOpen(false)}>الغي الحجز</button>
        </Dialog>
      </div>
      <p><button>مريض جديد</button></p>
    </main>
  )
}
~~~

جوه كارت بيقص، ومتقصّش، ومن غير portal. [[showModal()]] بتحطه في طبقة فوق الصفحة.

الأب ماسك [[open]]، والـ effect بيترجمها لأمر. و [[<dialog open>]] من غير [[showModal()]] بتظهر، بس من غير ولا حاجة من الجدول.

### سيبه مرسوم

[[{open && <Dialog open … />}]] بيشيل العنصر قبل ما المتصفح يقفله، فالمؤشر بيضيع على [[<body>]]. خلّي [[<Dialog>]] مرسوم على طول، و [[open]] هي اللي بتتغير. والـ state اللي جوه الفورم؟ حطها في component بيترسم مع [[open]] بس.

### المؤشر يبدأ فين؟

على أول حاجة ينفع يقف عليها. فلو أول زرار «امسح»، Enter بالغلط بيمسح. حط «ارجع» الأول، أو نادي [[focus()]] عليه بعد [[showModal()]]. و [[autoFocus]] مش هتغيّرها: React بتنفّذها أول ما العنصر يترسم، والـ dialog لسه مقفول.

---

## ٢. [[onClose]]: اتقفل خلاص

بتيجي بعد القفل، من Esc أو من [[close()]]. لازم تحدّث الـ state هنا، وإلا المتصفح قافله وانت فاكره مفتوح: الدوسة الجاية [[setOpen(true)]] على [[true]]، ومفيش حاجة بتحصل.

وهي **بتبلّغك، مش بتستأذنك**. [[open]] هنا مش زي [[value]] في درس «controlled ولا uncontrolled API»: لو الأب رفض ومغيّرش الـ state، الـ dialog اتقفل برضه. عايز تمنع القفل؟ قبلها.

---

## ٣. Esc: تسمعه، أو تقفله

فيه كلام متحفظش، و Esc هيضيّعه. اكتب حرف، ودوس Esc كذا مرة:

~~~react 250 اكتب حرف، ودوس Esc كذا مرة App.jsx
import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose = true, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return (
    <dialog ref={ref} aria-label={label} closedby={canClose ? 'closerequest' : 'none'} onClose={onClose}>
      {children}
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة جديدة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button onClick={() => setOpen(false)}>اقفل</button>
        <p>{note && 'فيه كلام: Esc واقف، و «اقفل» شغال'}</p>
      </Dialog>
    </main>
  )
}
~~~

[[closedby]] (كلها small letters) بتقول مين من حقه يقفل: [[closerequest]] يعني Esc وده العادي، و [[none]] يعني كودك بس، و [[any]] يعني Esc ودوسة برّه.

### [[onCancel]]: المستخدم طلب القفل

بتيجي مع Esc **قبل** القفل، و [[e.preventDefault()]] بيسيبه مفتوح. بس مش كل مرة:

| الـ dialog عليه | دوسات Esc ورا بعض |
|---|---|
| [[onCancel]] فيها [[preventDefault()]] | اتنين اتمنعوا، والتالتة **قفلته** |
| نفس الكلام، واتكتب فيه حرف الأول | واحدة اتمنعت، والتانية **قفلته** |
| [[closedby="none"]] | خمسة، ولسه مفتوح |

المتصفح بيدّيك فرصة، ولو المستخدم مصمم بيطلّعه. فـ [[onCancel]] للي عايز يعمل حاجة لما المستخدم يطلب القفل: يعرض «احفظ الأول». والمنع لـ [[closedby]].

### متصفح مفيهوش [[closedby]]

حسب MDN: موجودة من Chrome و Edge 134، و Firefox 141، و Safari 27.3. في الأقدم الكلمة كأنها مش مكتوبة: Esc بيقفل، و [[onClose]] بتيجي. فخلّي [[note]] عند الأب زي هنا: لما يفتحها تاني يلاقي كلامه.

---

## ٤. dialog جوه dialog

قفلت الصغير، والكبير اتقفل معاه. في المتصفح [[close]] مبتطلعش لحد. في React [[onClose]] و [[onCancel]] بيطلعوا للأب زي أي event. اسأل: ده بتاعي أنا؟

~~~jsx
onClose={e => { if (e.target === e.currentTarget) onClose() }}
~~~

[[currentTarget]] الـ dialog اللي عليه الـ handler، و [[target]] اللي اتقفل. [[Dialog]] بتستخدمه في كذا شاشة؟ حط السؤال ده من الأول.

---

## ٥. في الاختبار

[[jsdom]] (نسخة 31) مفيهاش [[showModal]]، فالاختبار بيقع بـ [[ref.current.showModal is not a function]]. زوّد الشكل البسيط في [[src/test/setup.ts]]:

~~~ts src/test/setup.ts
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}

HTMLDialogElement.prototype.close = function () {
  if (!this.open) return
  this.open = false
  this.dispatchEvent(new Event('close'))
}
~~~

كده تختبر إنه بيفتح ويقفل وبيرجّع الـ state. أما الحبس و Esc ورجوع المؤشر فدي شغل المتصفح: جرّبها بإيدك في Chrome.

---

## الخلاصة

- [[<dialog>]] مع [[showModal()]]، والعنصر مرسوم على طول.
- [[onClose]] بتحدّث الـ state، وبتسأل [[e.target === e.currentTarget]].
- تمنع Esc: [[closedby="none"]]. تعمل حاجة مع Esc: [[onCancel]].

---

## للرجوع

### الصفحة اللي ورا متتسكرولش

سطر في CSS بيقفل السكرول طول ما فيه modal مفتوح:

~~~css
html:has(dialog[open]) { overflow: hidden }
~~~

### يتقفل بدوسة برّه

[[<dialog closedby="any">]]: دوسة على الخلفية بتقفله وبتيجي [[onClose]]. متحطهاش على فورم فيها كلام.

### جوه فورم الصفحة

الـ [[<dialog>]] بيترفع في الشكل بس، ومكانه في الـ DOM زي ما هو. لو هو جوه [[<form>]]، أي زرار جواه من غير [[type="button"]] بيبعتها، وكمان [[<form>]] جواه بقت فورم جوه فورم. حط الـ [[<Dialog>]] برّه الـ [[<form>]].

### بالأنواع

~~~tsx src/Dialog.tsx
import { useEffect, useRef, type ReactNode, type SyntheticEvent } from 'react'

type DialogProps = { open: boolean; onClose: () => void; label: string; children: ReactNode }

export function Dialog({ open, onClose, label, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])

  function handleClose(e: SyntheticEvent<HTMLDialogElement>) {
    if (e.target === e.currentTarget) onClose()
  }

  return <dialog ref={ref} aria-label={label} onClose={handleClose}>{children}</dialog>
}
~~~

[[close]] و [[cancel]] ملهمش نوع خاص بيهم، فـ [[SyntheticEvent]] العام، وبين القوسين العنصر.`,
          lines: [
            R`الـ state للقرار، والـ ref للعنصر، والـ effect بينهم.`,
            R`الأب ماسك [[open]]، وعايز يعرف لما يتقفل.`,
            R`عنصر الـ [[<dialog>]] نفسه، عشان ننادي أوامره.`,
            R`بيشتغل بعد أول رسمة، وبعد كل تغيير في [[open]].`,
            R`بقت [[true]]: افتحه فوق الصفحة.`,
            R`بقت [[false]]: اقفله. وهو مقفول، مفيش حاجة بتحصل.`,
            R`[[open]] بس هي اللي الـ effect بيقراها.`,
            R`مرسوم على طول. والمتصفح مخبيه لحد [[showModal]].`,
            R`قفلة [[Dialog]].`,
            R`الشاشة اللي بتسأل، وماسكة مفتوح ولا مقفول.`,
            R`بنسأل دلوقتي ولا لأ.`,
            R`من هنا شكل الصفحة.`,
            R`العنصر اللي حوالين الكل.`,
            R`الزرار اللي المؤشر هيرجعله.`,
            R`أي قفل، حتى Esc، بيرجّع الـ state.`,
            R`السؤال نفسه، وفيه اسم صاحب الحجز.`,
            R`الأول، فالمؤشر بيبدأ عليه: الاختيار اللي مبيضرش.`,
            R`في الحقيقة هنا بيتبعت الإلغاء.`,
            R`قفلة الـ [[Dialog]]، واللي جواه وصله [[children]].`,
            R`قفلة [[<main>]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**حطه فين؟** لكل واحدة اختار: [[<dialog>]] بـ [[showModal()]]، أو [[popover]]، أو [[createPortal]]، أو مكانه عادي. (من المشكلة، ودرس «createPortal»)

1. «متأكد إنك عايز تمسح؟»
2. قايمة «تعديل / مسح» في آخر سطر من جدول عليه [[overflow: auto]].
3. رسالة الخطأ تحت خانة الموبايل.
4. عدد التنبيهات جوه header السيرفر كاتبه.
5. فورم «مريض جديد» فوق الجدول.`,
              done: R`٥ إجابات، و [[createPortal]] في واحدة بس.`,
              sol: R`| | الاختيار | ليه |
|---|---|---|
| 1 | [[<dialog>]] | لازم يرد قبل ما يكمل |
| 2 | [[popover]] | فوق القص، والصفحة لسه شغالة |
| 3 | مكانه | تبع الخانة، ومفيش حاجة بتقصّه |
| 4 | [[createPortal]] | المكان مش بتاع React |
| 5 | [[<dialog>]] | نفس ١، بفورم |

**الغلطة الشائعة:** 3 في portal «عشان تبان». الرسالة بتبعد عن الخانة في الـ DOM، وقارئ الشاشة بيقراها في آخر الصفحة.` },
            { lvl: "تطبيق", t: R`**حوّلها لـ [[<dialog>]].** التأكيد ده [[<div>]] في portal: Esc مبيقفلوش، والصفحة وراه بتتداس. غيّر [[Dialog.jsx]] بس، وسيب الـ [[<dialog>]] مرسوم وهو مقفول. (من قسم ١ و ٢)`,
              done: R`Esc بيقفله والكلمة بتبقى «مقفول»، ويفتح تاني. وبعد القفل المؤشر على «امسح المريض».`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <p><button id="open" onClick={() => setOpen(true)}>امسح المريض</button> {open ? 'مفتوح' : 'مقفول'}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="back" onClick={() => setOpen(false)}>ارجع</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { createPortal } from 'react-dom'

export function Dialog({ open, label, children }) {
  if (!open) return null
  return createPortal(
    <div role="dialog" aria-label={label} style={{ position: 'fixed', top: 60, insetInlineStart: 20, padding: 12, background: 'Canvas', border: '2px solid' }}>
      {children}
    </div>,
    document.body,
  )
}`,
                checks: [
                  { say: R`بيفتح فوق الصفحة بـ [[showModal()]]`, run: R`const state = () => $('main p').textContent.includes('مفتوح'), d = () => $('dialog'); const settle = () => wait(40); const a = !d() || !d().open; await click('#open'); await settle(); return a && !!d() && d().matches(':modal') && state() && d().getAttribute('aria-label') === 'تأكيد المسح'` },
                  { say: R`«ارجع» بيقفله`, run: R`const state = () => $('main p').textContent.includes('مفتوح'), d = () => $('dialog'); const settle = () => wait(40); await click('#open'); await settle(); await click('#back'); await settle(); return (!d() || !d().open) && !state()` },
                  { say: R`Esc بيقفله، والـ state بتعرف`, run: R`const state = () => $('main p').textContent.includes('مفتوح'), d = () => $('dialog'); const settle = () => wait(40); await click('#open'); await settle(); if (!d()) return false; d().requestClose(); await settle(); return (!d() || !d().open) && !state()` },
                  { say: R`وبيفتح تاني بعد Esc`, run: R`const state = () => $('main p').textContent.includes('مفتوح'), d = () => $('dialog'); const settle = () => wait(40); for (let i = 0; i < 2; i++) { await click('#open'); await settle(); if (!d() || !d().matches(':modal')) return false; d().requestClose(); await settle() } await click('#open'); await settle(); return d().matches(':modal') && state()` },
                  { say: R`والعنصر بيفضل مرسوم بعد القفل، عشان المؤشر يرجع للزرار`, run: R`const state = () => $('main p').textContent.includes('مفتوح'), d = () => $('dialog'); const settle = () => wait(40); await click('#open'); await settle(); const a = d(); await click('#back'); await settle(); return !!a && d() === a` }
                ],
                bad: [
                  { why: "من غير [[onClose]]: Esc بيقفله والـ state مش عارفة", code: R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <p><button id="open" onClick={() => setOpen(true)}>امسح المريض</button> {open ? 'مفتوح' : 'مقفول'}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="back" onClick={() => setOpen(false)}>ارجع</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label}>{children}</dialog>
}` },
                  { why: "[[<dialog open>]] من غير [[showModal()]]", code: R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <p><button id="open" onClick={() => setOpen(true)}>امسح المريض</button> {open ? 'مفتوح' : 'مقفول'}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="back" onClick={() => setOpen(false)}>ارجع</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  return <dialog open={open} ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` },
                  { why: "[[show()]]: بيظهر، والصفحة وراه شغالة", code: R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <p><button id="open" onClick={() => setOpen(true)}>امسح المريض</button> {open ? 'مفتوح' : 'مقفول'}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="back" onClick={() => setOpen(false)}>ارجع</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.show()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` },
                  { why: "بيتشال وهو مفتوح، فالمؤشر بيضيع", code: R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <p><button id="open" onClick={() => setOpen(true)}>امسح المريض</button> {open ? 'مفتوح' : 'مقفول'}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="back" onClick={() => setOpen(false)}>ارجع</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
  }, [open])

  if (!open) return null
  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` }
                ],
                also: [R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <p><button id="open" onClick={() => setOpen(true)}>امسح المريض</button> {open ? 'مفتوح' : 'مقفول'}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="back" onClick={() => setOpen(false)}>ارجع</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}`,
                  R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <p><button id="open" onClick={() => setOpen(true)}>امسح المريض</button> {open ? 'مفتوح' : 'مقفول'}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="back" onClick={() => setOpen(false)}>ارجع</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return createPortal(<dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>, document.body)
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <main>
      <p><button id="open" onClick={() => setOpen(true)}>امسح المريض</button> {open ? 'مفتوح' : 'مقفول'}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="back" onClick={() => setOpen(false)}>ارجع</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}
~~~

- [[App.jsx]] متلمسش: الـ props زي ما هي، والـ portal اختفى لأن [[showModal()]] بترفعه لوحدها.
- [[onClose]] كانت مبعوتة من الأول، و [[Dialog]] القديم سايبها.
- **الغلطة الشائعة:** [[if (!open) return null]] تفضل من الكود القديم. كل حاجة شغالة، غير إن المؤشر بيقع على [[<body>]] بعد القفل. واللي بيستخدم الكيبورد يبدأ الصفحة من الأول.` },
            { lvl: "تطبيق", t: R`**تفتحها تلاقي كلام اللي قبله.** اكتب «كريم»، ودوس Esc، وافتح تاني: لسه مكتوب. والمطلوب خانة فاضية كل مرة، بعد Esc وبعد «احفظ». وعنصر الـ [[<dialog>]] نفسه يفضل مرسوم. (من قسم ١)`,
              done: R`اكتب واقفل وافتح: فاضية، والمؤشر فيها. واحفظ «كريم»: اتزوّد في القايمة، والمؤشر رجع لـ «مريض جديد».`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import { Dialog } from './Dialog'

function PatientForm({ onSave }) {
  const [name, setName] = useState('')

  return (
    <>
      <input aria-label="اسم المريض" value={name} onChange={e => setName(e.target.value)} />{' '}
      <button id="save" onClick={() => onSave(name)}>احفظ</button>
    </>
  )
}

export default function App() {
  const [patients, setPatients] = useState(['سلمى'])
  const [open, setOpen] = useState(false)

  function handleSave(name) {
    setPatients([...patients, name])
    setOpen(false)
  }

  return (
    <main>
      <button id="new" onClick={() => setOpen(true)}>مريض جديد</button>
      <p>{patients.join('، ')}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="مريض جديد">
        <PatientForm onSave={handleSave} />
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}`,
                checks: [
                  { say: R`بعد Esc: خانة فاضية`, run: R`const d = () => $('dialog'), inp = () => $('dialog input'), open = async () => { await click('#new'); await wait(30) }, esc = async () => { d().requestClose(); await wait(40) }, list = () => text('main p').trim(); await open(); await type(inp(), 'كريم'); await esc(); await open(); return d().matches(':modal') && inp().value === '' && list() === 'سلمى'` },
                  { say: R`بعد «احفظ»: الاسم اتزوّد، والخانة فاضية`, run: R`const d = () => $('dialog'), inp = () => $('dialog input'), open = async () => { await click('#new'); await wait(30) }, esc = async () => { d().requestClose(); await wait(40) }, list = () => text('main p').trim(); await open(); await type(inp(), 'كريم'); await click('#save'); await wait(40); const a = list(), b = d().open; await open(); return a === 'سلمى، كريم' && !b && inp().value === ''` },
                  { say: R`واللي بيتكتب مبيضيعش وهي مفتوحة`, run: R`const d = () => $('dialog'), inp = () => $('dialog input'), open = async () => { await click('#new'); await wait(30) }, esc = async () => { d().requestClose(); await wait(40) }, list = () => text('main p').trim(); await open(); await type(inp(), 'كر'); await type(inp(), 'كريم'); return inp().value === 'كريم' && d().open` },
                  { say: R`والـ [[<dialog>]] هو هو قبل وبعد`, run: R`const d = () => $('dialog'), inp = () => $('dialog input'), open = async () => { await click('#new'); await wait(30) }, esc = async () => { d().requestClose(); await wait(40) }, list = () => text('main p').trim(); const was = d(); if (!was) return false; await open(); await esc(); await open(); await click('#save'); await wait(40); return d() === was && !was.open` }
                ],
                bad: [
                  { why: "الـ [[<dialog>]] نفسه بيتشال: المؤشر بيضيع بعد القفل", code: R`import { useState } from 'react'
import { Dialog } from './Dialog'

function PatientForm({ onSave }) {
  const [name, setName] = useState('')

  return (
    <>
      <input aria-label="اسم المريض" value={name} onChange={e => setName(e.target.value)} />{' '}
      <button id="save" onClick={() => onSave(name)}>احفظ</button>
    </>
  )
}

export default function App() {
  const [patients, setPatients] = useState(['سلمى'])
  const [open, setOpen] = useState(false)

  function handleSave(name) {
    setPatients([...patients, name])
    setOpen(false)
  }

  return (
    <main>
      <button id="new" onClick={() => setOpen(true)}>مريض جديد</button>
      <p>{patients.join('، ')}</p>
      {open && <Dialog open={open} onClose={() => setOpen(false)} label="مريض جديد">
        <PatientForm onSave={handleSave} />
      </Dialog>}
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` },
                  { why: "بيفضّي مع «احفظ» بس: Esc لأ", code: R`import { useState } from 'react'
import { Dialog } from './Dialog'

function PatientForm({ onSave }) {
  const [name, setName] = useState('')

  return (
    <>
      <input aria-label="اسم المريض" value={name} onChange={e => setName(e.target.value)} />{' '}
      <button id="save" onClick={() => { onSave(name); setName('') }}>احفظ</button>
    </>
  )
}

export default function App() {
  const [patients, setPatients] = useState(['سلمى'])
  const [open, setOpen] = useState(false)

  function handleSave(name) {
    setPatients([...patients, name])
    setOpen(false)
  }

  return (
    <main>
      <button id="new" onClick={() => setOpen(true)}>مريض جديد</button>
      <p>{patients.join('، ')}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="مريض جديد">
        <PatientForm onSave={handleSave} />
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` },
                  { why: "بيفضّي العنصر، والـ state لسه فيها الكلام", code: R`import { useState } from 'react'
import { Dialog } from './Dialog'

function PatientForm({ onSave }) {
  const [name, setName] = useState('')

  return (
    <>
      <input aria-label="اسم المريض" value={name} onChange={e => setName(e.target.value)} />{' '}
      <button id="save" onClick={() => onSave(name)}>احفظ</button>
    </>
  )
}

export default function App() {
  const [patients, setPatients] = useState(['سلمى'])
  const [open, setOpen] = useState(false)

  function handleSave(name) {
    setPatients([...patients, name])
    setOpen(false)
  }

  return (
    <main>
      <button id="new" onClick={() => setOpen(true)}>مريض جديد</button>
      <p>{patients.join('، ')}</p>
      <Dialog open={open} onClose={() => { setOpen(false); document.querySelector('dialog input').value = '' }} label="مريض جديد">
        <PatientForm onSave={handleSave} />
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` }
                ],
                also: [R`import { useState } from 'react'
import { Dialog } from './Dialog'

function PatientForm({ onSave }) {
  const [name, setName] = useState('')

  return (
    <>
      <input aria-label="اسم المريض" value={name} onChange={e => setName(e.target.value)} />{' '}
      <button id="save" onClick={() => onSave(name)}>احفظ</button>
    </>
  )
}

export default function App() {
  const [patients, setPatients] = useState(['سلمى'])
  const [open, setOpen] = useState(false)

  function handleSave(name) {
    setPatients([...patients, name])
    setOpen(false)
  }

  return (
    <main>
      <button id="new" onClick={() => setOpen(true)}>مريض جديد</button>
      <p>{patients.join('، ')}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="مريض جديد">
        <PatientForm key={String(open)} onSave={handleSave} />
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}`,
                  R`import { useState } from 'react'
import { Dialog } from './Dialog'

function PatientForm({ name, setName, onSave }) {
  return (
    <>
      <input aria-label="اسم المريض" value={name} onChange={e => setName(e.target.value)} />{' '}
      <button id="save" onClick={() => onSave(name)}>احفظ</button>
    </>
  )
}

export default function App() {
  const [patients, setPatients] = useState(['سلمى'])
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')

  function handleSave(name) {
    setPatients([...patients, name])
    setOpen(false)
  }

  return (
    <main>
      <button id="new" onClick={() => setOpen(true)}>مريض جديد</button>
      <p>{patients.join('، ')}</p>
      <Dialog open={open} onClose={() => { setOpen(false); setName('') }} label="مريض جديد">
        <PatientForm name={name} setName={setName} onSave={handleSave} />
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useState } from 'react'
import { Dialog } from './Dialog'

function PatientForm({ onSave }) {
  const [name, setName] = useState('')

  return (
    <>
      <input aria-label="اسم المريض" value={name} onChange={e => setName(e.target.value)} />{' '}
      <button id="save" onClick={() => onSave(name)}>احفظ</button>
    </>
  )
}

export default function App() {
  const [patients, setPatients] = useState(['سلمى'])
  const [open, setOpen] = useState(false)

  function handleSave(name) {
    setPatients([...patients, name])
    setOpen(false)
  }

  return (
    <main>
      <button id="new" onClick={() => setOpen(true)}>مريض جديد</button>
      <p>{patients.join('، ')}</p>
      <Dialog open={open} onClose={() => setOpen(false)} label="مريض جديد">
        {open && <PatientForm onSave={handleSave} />}
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}
~~~

- الفورم بتخرج مع القفل، فالـ state بتاعتها بتروح معاها. والـ [[<dialog>]] مكانه، فالمتصفح بيقفله بنفسه ويرجّع المؤشر.
- الفورم بتترسم قبل الـ effect، فلما [[showModal()]] تشتغل، الخانة موجودة والمؤشر بيقف فيها.
- **الغلطة الشائعة:** [[{open && <Dialog …>}]]. الخانة فاضية فعلًا، والمؤشر بعد القفل ضاع على [[<body>]].` },
            { lvl: "تطبيق", t: R`**Enter بالغلط بيمسح الملف.** المؤشر بيبدأ على «امسح» لأنه أول زرار. الترتيب ده مطلوب من المصمم ومبيتغيّرش. خلّي [[Dialog]] ياخد [[startRef]]: لو مبعوت، يبدأ من العنصر ده. و «مساعدة» من غيره تفضل زي ما هي. (من قسم ١)`,
              done: R`افتح «امسح الملف»: المؤشر على «ارجع»، كل مرة. و «مساعدة»: على «فهمت».`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [asking, setAsking] = useState(false)
  const [help, setHelp] = useState(false)

  return (
    <main>
      <button id="ask" onClick={() => setAsking(true)}>امسح الملف</button>{' '}
      <button id="help" onClick={() => setHelp(true)}>مساعدة</button>
      <Dialog open={asking} onClose={() => setAsking(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="yes" onClick={() => setAsking(false)}>امسح</button>{' '}
        <button id="back" onClick={() => setAsking(false)}>ارجع</button>
      </Dialog>
      <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
        <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}`,
                checks: [
                  { say: R`المؤشر على «ارجع» أول ما تفتح`, run: R`const at = () => document.activeElement?.id, open = async id => { await click(id); await wait(30) }; let late = false; $('#back').addEventListener('focus', () => { late = $('dialog').matches(':modal') }); await open('#ask'); return late && at() === 'back'` },
                  { say: R`وكل مرة، مش أول مرة بس`, run: R`const at = () => document.activeElement?.id, open = async id => { await click(id); await wait(30) }; await open('#ask'); await click('#back'); await wait(40); await open('#ask'); return at() === 'back'` },
                  { say: R`«مساعدة» من غير [[startRef]] بتفتح وتقفل عادي`, run: R`const at = () => document.activeElement?.id, open = async id => { await click(id); await wait(30) }; await open('#help'); const a = $$('dialog')[1].matches(':modal'); await click('#ok'); await wait(40); return a && !$$('dialog')[1].open && errors().length === 0` },
                  { say: R`ترتيب الزراير زي ما هو`, run: R`return $$('dialog')[0].querySelectorAll('button')[0].id === 'yes'` },
                  { say: R`ولسه بيقفل ويفتح`, run: R`const at = () => document.activeElement?.id, open = async id => { await click(id); await wait(30) }; await open('#ask'); $('dialog').requestClose(); await wait(40); const a = $('dialog').open; await open('#ask'); return !a && $('dialog').open` }
                ],
                bad: [
                  { why: "[[autoFocus]] على «ارجع»: بيتنفّذ والـ dialog لسه مقفول", code: R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [asking, setAsking] = useState(false)
  const [help, setHelp] = useState(false)

  return (
    <main>
      <button id="ask" onClick={() => setAsking(true)}>امسح الملف</button>{' '}
      <button id="help" onClick={() => setHelp(true)}>مساعدة</button>
      <Dialog open={asking} onClose={() => setAsking(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="yes" onClick={() => setAsking(false)}>امسح</button>{' '}
        <button id="back" autoFocus onClick={() => setAsking(false)}>ارجع</button>
      </Dialog>
      <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
        <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` },
                  { why: "[[focus()]] قبل [[showModal()]]: هي اللي بتنقله تاني", code: R`import { useRef, useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [asking, setAsking] = useState(false)
  const [help, setHelp] = useState(false)
  const backRef = useRef(null)

  return (
    <main>
      <button id="ask" onClick={() => setAsking(true)}>امسح الملف</button>{' '}
      <button id="help" onClick={() => setHelp(true)}>مساعدة</button>
      <Dialog open={asking} onClose={() => setAsking(false)} label="تأكيد المسح" startRef={backRef}>
        <p>نمسح ملف كريم؟</p>
        <button id="yes" onClick={() => setAsking(false)}>امسح</button>{' '}
        <button id="back" ref={backRef} onClick={() => setAsking(false)}>ارجع</button>
      </Dialog>
      <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
        <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, startRef, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) {
      startRef?.current.focus()
      ref.current.showModal()
    } else {
      ref.current.close()
    }
  }, [open, startRef])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` },
                  { why: "من غير [[?.]]: «مساعدة» بتقع", code: R`import { useRef, useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [asking, setAsking] = useState(false)
  const [help, setHelp] = useState(false)
  const backRef = useRef(null)

  return (
    <main>
      <button id="ask" onClick={() => setAsking(true)}>امسح الملف</button>{' '}
      <button id="help" onClick={() => setHelp(true)}>مساعدة</button>
      <Dialog open={asking} onClose={() => setAsking(false)} label="تأكيد المسح" startRef={backRef}>
        <p>نمسح ملف كريم؟</p>
        <button id="yes" onClick={() => setAsking(false)}>امسح</button>{' '}
        <button id="back" ref={backRef} onClick={() => setAsking(false)}>ارجع</button>
      </Dialog>
      <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
        <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, startRef, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) {
      ref.current.showModal()
      startRef.current.focus()
    } else {
      ref.current.close()
    }
  }, [open, startRef])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` },
                  { why: "الترتيب اتغيّر", code: R`import { useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [asking, setAsking] = useState(false)
  const [help, setHelp] = useState(false)

  return (
    <main>
      <button id="ask" onClick={() => setAsking(true)}>امسح الملف</button>{' '}
      <button id="help" onClick={() => setHelp(true)}>مساعدة</button>
      <Dialog open={asking} onClose={() => setAsking(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="back" onClick={() => setAsking(false)}>ارجع</button>{' '}
        <button id="yes" onClick={() => setAsking(false)}>امسح</button>
      </Dialog>
      <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
        <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [asking, setAsking] = useState(false)
  const [help, setHelp] = useState(false)
  const backRef = useRef(null)

  useEffect(() => {
    if (asking) backRef.current.focus()
  }, [asking])

  return (
    <main>
      <button id="ask" onClick={() => setAsking(true)}>امسح الملف</button>{' '}
      <button id="help" onClick={() => setHelp(true)}>مساعدة</button>
      <Dialog open={asking} onClose={() => setAsking(false)} label="تأكيد المسح">
        <p>نمسح ملف كريم؟</p>
        <button id="yes" onClick={() => setAsking(false)}>امسح</button>{' '}
        <button id="back" ref={backRef} onClick={() => setAsking(false)}>ارجع</button>
      </Dialog>
      <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
        <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}`,
                  R`import { useRef, useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [asking, setAsking] = useState(false)
  const [help, setHelp] = useState(false)
  const backRef = useRef(null)

  return (
    <main>
      <button id="ask" onClick={() => setAsking(true)}>امسح الملف</button>{' '}
      <button id="help" onClick={() => setHelp(true)}>مساعدة</button>
      <Dialog open={asking} onClose={() => setAsking(false)} label="تأكيد المسح" startRef={backRef}>
        <p>نمسح ملف كريم؟</p>
        <button id="yes" onClick={() => setAsking(false)}>امسح</button>{' '}
        <button id="back" ref={backRef} onClick={() => setAsking(false)}>ارجع</button>
      </Dialog>
      <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
        <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, startRef, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) {
      ref.current.showModal()
      if (startRef) startRef.current.focus()
    } else {
      ref.current.close()
    }
  }, [open, startRef])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useRef, useState } from 'react'
import { Dialog } from './Dialog'

export default function App() {
  const [asking, setAsking] = useState(false)
  const [help, setHelp] = useState(false)
  const backRef = useRef(null)

  return (
    <main>
      <button id="ask" onClick={() => setAsking(true)}>امسح الملف</button>{' '}
      <button id="help" onClick={() => setHelp(true)}>مساعدة</button>
      <Dialog open={asking} onClose={() => setAsking(false)} label="تأكيد المسح" startRef={backRef}>
        <p>نمسح ملف كريم؟</p>
        <button id="yes" onClick={() => setAsking(false)}>امسح</button>{' '}
        <button id="back" ref={backRef} onClick={() => setAsking(false)}>ارجع</button>
      </Dialog>
      <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
        <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
      </Dialog>
    </main>
  )
}
//// Dialog.jsx
import { useEffect, useRef } from 'react'

export function Dialog({ open, onClose, label, startRef, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) {
      ref.current.showModal()
      startRef?.current.focus()
    } else {
      ref.current.close()
    }
  }, [open, startRef])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}
~~~

- [[showModal()]] بتحط المؤشر على أول زرار. فـ [[focus()]] بعدها، مش قبلها.
- [[backRef]] ثابتة بين الرسمات، فوجودها في الـ dependencies مبيعيدش الـ effect.
- الأب بيبعت **ref**، مش اسم ولا id: [[Dialog]] مش عارف جواه إيه.
- **الغلطة الشائعة:** [[autoFocus]]. شكلها الحل، ومبتغيّرش حاجة هنا: React بتنفّذها والـ [[<dialog>]] لسه مقفول.` },
            { lvl: "تحدي", t: R`**متضيّعش الملحوظة.** اكتب ملحوظة ودوس Esc: اختفى كله. وافتح «أكتب إيه؟» واقفلها: الكبير قفل معاها. صلّح الاتنين: وفيه كلام مكتوب، Esc ميقفلش. (من قسم ٣ و ٤)`,
              done: R`بكلام: دوس Esc خمس مرات، ولسه مفتوح. و «احفظ» بيقفل. فاضية: Esc بيقفل. والمساعدة بتقفل لوحدها.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  return <dialog ref={ref} aria-label={label} onClose={onClose}>{children}</dialog>
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
          <p>الشكوى، ومن إمتى.</p>
          <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </main>
  )
}`,
                checks: [
                  { say: R`فاضية: Esc بيقفل، ويفتح تاني`, run: R`const big = () => $('dialog'), small = () => $$('dialog').find(d => d.textContent.includes('الشكوى') && !d.querySelector('input')), esc = async d => { d.requestClose(); await wait(40) }; await click('#open'); await wait(20); if (big().getAttribute('closedby') === 'none') return false; await esc(big()); const a = big().open; await click('#open'); await wait(20); return !a && big().open` },
                  { say: R`فيها كلام: Esc مبيقفلش، والكلام مكانه`, run: R`const big = () => $('dialog'), small = () => $$('dialog').find(d => d.textContent.includes('الشكوى') && !d.querySelector('input')), esc = async d => { d.requestClose(); await wait(40) }; await click('#open'); await wait(20); await type($('dialog input'), 'صداع'); if (big().getAttribute('closedby') !== 'none') await esc(big()); return big().open && $('dialog input').value === 'صداع'` },
                  { say: R`«احفظ» بيقفل`, run: R`const big = () => $('dialog'), small = () => $$('dialog').find(d => d.textContent.includes('الشكوى') && !d.querySelector('input')), esc = async d => { d.requestClose(); await wait(40) }; await click('#open'); await wait(20); await type($('dialog input'), 'صداع'); await click('#save'); await wait(40); return !big().open && $('dialog input').value === ''` },
                  { say: R`المساعدة بتقفل لوحدها، من الزرار ومن Esc`, run: R`const big = () => $('dialog'), small = () => $$('dialog').find(d => d.textContent.includes('الشكوى') && !d.querySelector('input')), esc = async d => { d.requestClose(); await wait(40) }; await click('#open'); await wait(20); await click('#help'); await wait(20); const a = small().open; await click('#ok'); await wait(40); const b = small().open || !big().open; await click('#help'); await wait(20); if (small().getAttribute('closedby') === 'none') return false; await esc(small()); return a && !b && !small().open && big().open` },
                  { say: R`والمساعدة بـ Esc بتقفل حتى وفيه كلام`, run: R`const big = () => $('dialog'), small = () => $$('dialog').find(d => d.textContent.includes('الشكوى') && !d.querySelector('input')), esc = async d => { d.requestClose(); await wait(40) }; await click('#open'); await wait(20); await type($('dialog input'), 'صداع'); await click('#help'); await wait(20); if (small().getAttribute('closedby') === 'none') return false; await esc(small()); return !small().open && big().open && $('dialog input').value === 'صداع'` }
                ],
                bad: [
                  { why: "الكبير لسه بيقفل مع الصغير", code: R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleClose(e) {
    onClose()
  }

  return (
    <dialog ref={ref} aria-label={label} closedby={canClose ? 'closerequest' : 'none'} onClose={handleClose}>
      {children}
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <Dialog open={help} onClose={() => setHelp(false)} canClose label="مساعدة">
          <p>الشكوى، ومن إمتى.</p>
          <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </main>
  )
}` },
                  { why: "[[onCancel]] من غير السؤال: Esc في الصغير بيتمنع عشان الكبير فيه كلام", code: R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleCancel(e) {
    if (!canClose) e.preventDefault()
  }

  function handleClose(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return <dialog ref={ref} aria-label={label} onCancel={handleCancel} onClose={handleClose}>{children}</dialog>
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <Dialog open={help} onClose={() => setHelp(false)} canClose label="مساعدة">
          <p>الشكوى، ومن إمتى.</p>
          <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </main>
  )
}` },
                  { why: "مقفول على طول، حتى وهي فاضية", code: R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleClose(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <dialog ref={ref} aria-label={label} closedby={'none'} onClose={handleClose}>
      {children}
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <Dialog open={help} onClose={() => setHelp(false)} canClose label="مساعدة">
          <p>الشكوى، ومن إمتى.</p>
          <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </main>
  )
}` },
                  { why: "بيمنع زرار Esc من الكيبورد: زرار الرجوع في الموبايل لسه بيقفل", code: R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleClose(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <dialog ref={ref} aria-label={label} onKeyDown={e => { if (e.key === 'Escape' && !canClose) e.preventDefault() }} onClose={handleClose}>
      {children}
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <Dialog open={help} onClose={() => setHelp(false)} canClose label="مساعدة">
          <p>الشكوى، ومن إمتى.</p>
          <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </main>
  )
}` },
                  { why: "المنع في [[onClose]]: فات الأوان، ده بعد القفل", code: R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleClose(e) {
    if (e.target === e.currentTarget && !canClose) return e.preventDefault()
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <dialog ref={ref} aria-label={label} onClose={handleClose}>
      {children}
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <Dialog open={help} onClose={() => setHelp(false)} canClose label="مساعدة">
          <p>الشكوى، ومن إمتى.</p>
          <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </main>
  )
}` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleCancel(e) {
    if (e.target === e.currentTarget && !canClose) e.preventDefault()
  }

  function handleClose(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return <dialog ref={ref} aria-label={label} onCancel={handleCancel} onClose={handleClose}>{children}</dialog>
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <Dialog open={help} onClose={() => setHelp(false)} canClose label="مساعدة">
          <p>الشكوى، ومن إمتى.</p>
          <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </main>
  )
}`,
                  R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, onCancel, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleCancel(e) {
    if (e.target === e.currentTarget) onCancel?.(e)
  }

  function handleClose(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return <dialog ref={ref} aria-label={label} onCancel={handleCancel} onClose={handleClose}>{children}</dialog>
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} onCancel={e => { if (note) e.preventDefault() }} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <Dialog open={help} onClose={() => setHelp(false)} label="مساعدة">
          <p>الشكوى، ومن إمتى.</p>
          <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </main>
  )
}`,
                  R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleClose(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <dialog ref={ref} aria-label={label} closedby={canClose ? 'closerequest' : 'none'} onClose={handleClose}>
      {children}
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
      </Dialog>
      <Dialog open={help} onClose={() => setHelp(false)} canClose label="مساعدة">
        <p>الشكوى، ومن إمتى.</p>
        <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
      </Dialog>
    </main>
  )
}`,
                  R`import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleCancel(e) {
    if (e.target === e.currentTarget && !canClose) e.preventDefault()
  }

  function handleClose(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return <dialog ref={ref} aria-label={label} onCancel={handleCancel} onClose={handleClose}>{children}</dialog>
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <div onClose={e => e.stopPropagation()} onCancel={e => e.stopPropagation()}>
          <Dialog open={help} onClose={() => setHelp(false)} canClose label="مساعدة">
            <p>الشكوى، ومن إمتى.</p>
            <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
          </Dialog>
        </div>
      </Dialog>
    </main>
  )
}`]
              },
              sol: R`~~~react 240 الحل App.jsx
import { useEffect, useRef, useState } from 'react'

function Dialog({ open, onClose, canClose, label, children }) {
  const ref = useRef(null)

  useEffect(() => {
    if (open) ref.current.showModal()
    else ref.current.close()
  }, [open])

  function handleClose(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <dialog ref={ref} aria-label={label} closedby={canClose ? 'closerequest' : 'none'} onClose={handleClose}>
      {children}
    </dialog>
  )
}

export default function App() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)
  const [note, setNote] = useState('')

  return (
    <main>
      <button id="open" onClick={() => setOpen(true)}>ملحوظة جديدة</button>
      <Dialog open={open} onClose={() => setOpen(false)} canClose={note === ''} label="ملحوظة">
        <input aria-label="الملحوظة" value={note} onChange={e => setNote(e.target.value)} />
        <button id="help" onClick={() => setHelp(true)}>أكتب إيه؟</button>
        <button id="save" onClick={() => { setNote(''); setOpen(false) }}>احفظ</button>
        <Dialog open={help} onClose={() => setHelp(false)} canClose label="مساعدة">
          <p>الشكوى، ومن إمتى.</p>
          <button id="ok" onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </main>
  )
}
~~~

- [[closedby="none"]]: المتصفح نفسه مبيقفلش، فاضل كودك بس. و [[closerequest]] ترجّع Esc لما الخانة تفضى.
- [[onClose]] بتطلع في React من الصغير للكبير. السؤال [[e.target === e.currentTarget]] معناه: ده بتاعي أنا؟ وممكن تحط المساعدة **جنب** الكبير في الـ JSX بدل ما هي جواه: مفيش أب تطلع له.
- [[note]] عند [[App]]، فلو متصفح قديم وقفلها، الكلام لسه موجود لما تفتح.
- **الغلطة الشائعة:** [[onCancel]] فيها [[preventDefault()]] وبس. الشروط هنا بتدوس Esc مرة، فهتعدّي. جرّبها بإيدك: اكتب حرف ودوس Esc مرتين، والتانية بتقفل.` },
            { lvl: "تطبيق", t: R`**اختبر الاتفاق بين الـ state والمتصفح.** [[Dialog.tsx]] بتاع «للرجوع» في [[react-lab/src]]، ومعاه [[setup.ts]] بتاع قسم ٥. اكتب اختبارين: المتصفح قفله لوحده (زي Esc)، والزرار لازم يفتحه تاني. وقفلة dialog صغير جواه متقفلوش. (من قسم ٢ و ٤ و ٥)`,
              done: R`[[Tests  2 passed (2)]]. شيل [[onClose={handleClose}]]: الأول أحمر. وشيل الـ [[if]] من [[handleClose]]: التاني أحمر.`,
              sol: R`~~~jsx src/Dialog.test.jsx
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { expect, it } from 'vitest'
import { Dialog } from './Dialog'

function Screen() {
  const [open, setOpen] = useState(false)
  const [help, setHelp] = useState(false)

  return (
    <>
      <button onClick={() => setOpen(true)}>ملحوظة</button>
      <Dialog open={open} onClose={() => setOpen(false)} label="الملحوظة">
        <button onClick={() => setHelp(true)}>مساعدة</button>
        <Dialog open={help} onClose={() => setHelp(false)} label="المساعدة">
          <button onClick={() => setHelp(false)}>فهمت</button>
        </Dialog>
      </Dialog>
    </>
  )
}

it('المتصفح قفله: الزرار بيفتحه تاني', async () => {
  const user = userEvent.setup()
  render(<Screen />)
  await user.click(screen.getByRole('button', { name: 'ملحوظة' }))

  act(() => screen.getByRole('dialog', { name: 'الملحوظة' }).close())
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'ملحوظة' }))
  expect(screen.getByRole('dialog', { name: 'الملحوظة' })).toBeVisible()
})

it('قفلة الصغير مبتقفلش الكبير', async () => {
  const user = userEvent.setup()
  render(<Screen />)
  await user.click(screen.getByRole('button', { name: 'ملحوظة' }))
  await user.click(screen.getByRole('button', { name: 'مساعدة' }))

  await user.click(screen.getByRole('button', { name: 'فهمت' }))

  expect(screen.queryByRole('dialog', { name: 'المساعدة' })).not.toBeInTheDocument()
  expect(screen.getByRole('dialog', { name: 'الملحوظة' })).toBeVisible()
})
~~~

- [[.close()]] من الاختبار مباشرة: بتقفل العنصر من غير ما الأب يعرف، وده اللي Esc بيعمله. و [[act]] عشان الـ state تتحدّث قبل السطر اللي بعده.
- نص الاختبار الأول في آخره: إنه اتقفل مش كفاية، لازم **يفتح تاني**.
- **الغلطة الشائعة:** [[user.keyboard('{Escape}')]]. في jsdom مفيش حاجة بتحصل، وهتفتكر العطل في كودك.` }
          ],
          sol: R`Esc بيقفلها، و [[onClose]] بترجّع [[asking]] لـ [[false]]، فبتفتح تاني عادي. من غير [[onClose]]: Esc بيقفلها، و [[asking]] لسه [[true]]، والزرار بيقول [[setAsking(true)]] على حاجة [[true]]. مفيش رسمة، ومفيش effect، ومش بتفتح تاني.`,
          ref: [
            { t: "MDN: <dialog>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" },
            { t: "MDN: closedby", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/closedBy" },
            { t: "react.dev: onCancel و onClose على <dialog>", url: "https://react.dev/reference/react-dom/components/common" },
            { t: "W3C APG: Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" }
          ]
        },
        {
          cmd: "ErrorBoundary",
          title: "خطأ في جزء ميوقّعش الصفحة كلها",
          learn: R`تحوّط جزء من الشاشة، فلو وقع يظهر مكانه كلام وزرار، والباقي يكمّل. وتعرف أنهي أخطاء بتوصله، وأنهي عليك انت.`,
          out: R`[[ErrorBoundary]] من ٢٠ سطر بـ «حاول تاني»، وجدول مين بيتمسك اتجرّب سطر سطر.`,
          pre: [{ to: "react/إمتى بيعيد الرسم", why: R`الخطأ بيحصل وقت الرسم` }, { to: "react/children", why: R`الـ boundary بيلف اللي جواه` }, { to: "js/class", why: R`الـ boundary لازم يبقى class` }],
          desc: R`لو component رمى خطأ وهو بيترسم، React بتشيل الشاشة كلها. الـ error boundary هو component بيلف جزء، وبيمسك الخطأ اللي طالع من جواه، ويعرض بديل مكانه. الباقي مبيحسش.`,
          example: R`import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

function Total({ invoice }) {
  return <p>الحساب: {invoice.total} جنيه</p>
}

export default function App() {
  return (
    <main>
      <p>سلمى حسن، دور 12</p>
      <ErrorBoundary fallback={<p>الحساب مش متاح دلوقتي.</p>}>
        <Total invoice={null} />
      </ErrorBoundary>
    </main>
  )
}`,
          try: R`انقل سطر [[<p>سلمى حسن، دور 12</p>]] جوه الـ [[<ErrorBoundary>]]. توقّع الأول: هيفضل باين؟ وبعدها رجّعه، وشيل الـ boundary خالص.`,
          flag: "script",
          deep: {
            why: R`React بتختار الصفحة البيضا على شاشة نصها غلط: مبلغ مش مظبوط أخطر من مبلغ مش ظاهر. الـ boundary هو المكان اللي بتقولها فيه: الكسر يقف هنا، واعرض ده.`,
            how: R`الخطأ بيطلع من الـ component اللي رمى، لحد أقرب boundary فوقه. React بتنادي [[getDerivedStateFromError]]، وتاخد الـ state الجديدة، وترسم الـ boundary بالبديل، وترمي كل اللي كان جواه بالـ state بتاعته. وحاجات تانية بتوصله: الـ effects، ودالة [[start]] من [[useTransition]]، و action الفورم. أما [[onClick]] والـ [[setTimeout]] فلأ: الشاشة ساعتها مرسومة وسليمة.`,
            when: R`حوالين كل صفحة، وحوالين الجزء اللي ممكن يقع لوحده: رسم بياني، ومحرر، وبيانات شكلها مش مضمون. مش حوالين كل زرار.`,
            mistakes: R`تستنى منه يمسك [[onClick]] (قسم ٣). [[try/catch]] حوالين [[<Child />]] (قسم ٣). boundary واحد فوق بس، فأي خطأ بيشيل كل حاجة (قسم ٢). «حاول تاني» والبيانات لسه غلط (قسم ٤). تعرض [[error.message]] للمستخدم: دي ليك انت.`
          },
          teach: R`## المشكلة: فاتورة ناقصة، والشاشة كلها راحت

~~~react 160 crash App.jsx
function Invoice({ invoice }) {
  return <p>الحساب: {invoice.total} جنيه</p>
}

export default function App() {
  const patient = { name: 'سلمى حسن', turn: 12, invoice: null }

  return (
    <main>
      <h3>{patient.name}، دور {patient.turn}</h3>
      <Invoice invoice={patient.invoice} />
    </main>
  )
}
~~~

الاسم والدور سليمين، وراحوا مع الفاتورة. أي خطأ وقت الرسم بيشيل **الشجرة كلها**. في الموقع الحقيقي المستخدم شايف صفحة بيضا.

---

## ١. boundary: class فيها تلات حاجات

مفيش hook بيعمل كده، فده الـ class الوحيد اللي هتكتبه:

~~~react 220 App.jsx
import { ErrorBoundary } from './ErrorBoundary'

function Invoice({ invoice }) {
  return <p>الحساب: {invoice.total} جنيه</p>
}

export default function App() {
  const patient = { name: 'سلمى حسن', turn: 12, invoice: null }

  return (
    <main>
      <h3>{patient.name}، دور {patient.turn}</h3>
      <ErrorBoundary fallback={<p role="alert">الحساب مش متاح. اسأل الاستقبال.</p>}>
        <Invoice invoice={patient.invoice} />
      </ErrorBoundary>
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

  componentDidCatch(error, info) {
    console.log('للسجل: ' + error.message + info.componentStack)
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
~~~

[[state]] و [[props]] هما اللي تعرفهم، بس من [[this]].

### [[static getDerivedStateFromError(error)]]

جزء جواه رمى، والخطأ بيوصلك [[error]] لو محتاجه. اللي بترجّعه هنا بيدخل الـ state، والرسمة اللي بعدها بتعرض البديل. دي بتحسب وبس: لا سجل ولا طلبات.

### [[componentDidCatch(error, info)]]

بعد ما البديل يظهر. هنا بتبعت الخطأ لسجل الأخطاء. و [[info.componentStack]] فيها اسم الـ component اللي وقع، وكل اللي فوقه. بس في الـ build الأسامي بتتصغّر لحروف زي [[at g]]، فالسجل الحقيقي محتاج source maps. اختيارية.

---

## ٢. تحطه فين؟

اسأل: لو الجزء ده وقع، فيه كلام مفيد أكتبه مكانه؟

- **التطبيق كله**: آخر حماية. «حصلت مشكلة، حدّث الصفحة».
- **كل صفحة**: القايمة الجانبية تفضل شغالة.
- **جزء ممكن يقع لوحده**: الفاتورة، والرسم البياني.
- **صورة جنب اسم؟** لأ. مفيش كلام يتكتب مكانها.

---

## ٣. بيمسك إيه، وعليك إيه؟

جرّب الأربعة. لو الصندوق وقع، دوس تشغيل تاني:

~~~react 250 App.jsx
import { Component, useState } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (!this.state.hasError) return this.props.children
    if (this.props.broken) throw new Error('البديل نفسه وقع')
    return <p>الـ boundary مسكه</p>
  }
}

function Buttons() {
  const [bad, setBad] = useState(false)
  if (bad) throw new Error('من الرسم')

  return (
    <p>
      <button onClick={() => setBad(true)}>الرسم</button>{' '}
      <button onClick={() => { throw new Error('من onClick') }}>onClick</button>{' '}
      <button onClick={() => setTimeout(() => { throw new Error('من setTimeout') }, 100)}>setTimeout</button>
    </p>
  )
}

export default function App() {
  return (
    <main>
      <ErrorBoundary><Buttons /></ErrorBoundary>
      <p>الـ boundary نفسه وقع، دوس «الرسم»:</p>
      <ErrorBoundary broken><Buttons /></ErrorBoundary>
    </main>
  )
}
~~~

ده اللي شفناه في React 19.3.1:

| الخطأ منين؟ | بيتمسك؟ |
|---|---|
| الرسم، و [[useReducer]]، و [[set(old => …)]] | ✓ |
| [[useEffect]]، والـ cleanup، و ref دالة | ✓ |
| [[start]] من [[useTransition]]، عادية أو [[async]] | ✓ |
| [[action]] على [[<form>]]، و [[useActionState]] | ✓ |
| [[onClick]] وكل الـ events | ✗ |
| [[setTimeout]]، و promise، و [[fetch]] في effect | ✗ |
| [[startTransition]] المستوردة من [[react]] مباشرة | ✗ |
| الـ boundary نفسه | ✗ اللي فوقه بيمسكه، ولو مفيش: صفحة بيضا |

[[start]] و [[action]] الاستثناء: كود بيشتغل بعد دوسة، وبيوصل. هتجربهم في درس «async transitions».

مع ✗ الشاشة مبتقعش. الخطأ بيروح للـ Console، والمستخدم مستني. دي عليك: [[try/catch]] جوه الدالة نفسها، و state فيها رسالة.

### [[try/catch]] حوالين [[<Child />]]

~~~jsx مبيمسكش
function Page() {
  try {
    return <Invoice invoice={null} />
  } catch {
    return <p>الحساب مش متاح.</p>
  }
}
~~~

[[<Invoice />]] بتوصف وبس. React بتناديها بعد ما [[Page]] تخلص، والـ [[try]] خلاص قفل. الـ linter عنده قاعدة [[react-hooks/error-boundaries]]:

~~~text ESLint
Error: Avoid constructing JSX within try/catch
~~~

---

## ٤. «حاول تاني»

~~~react 230 دوس حاول تاني، وبعدها صلّح البيانات App.jsx
import { Component, useState } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <p role="alert">
        الحساب مش متاح.{' '}
        <button type="button" onClick={() => this.setState({ hasError: false })}>حاول تاني</button>
      </p>
    )
  }
}

function Invoice({ invoice }) {
  return <p>الحساب: {invoice.total} جنيه</p>
}

export default function App() {
  const [invoice, setInvoice] = useState(null)

  return (
    <main>
      <ErrorBoundary><Invoice invoice={invoice} /></ErrorBoundary>
      <button onClick={() => setInvoice({ total: 450 })}>البيانات وصلت</button>
    </main>
  )
}
~~~

«حاول تاني» والبيانات لسه [[null]]: بيقع تاني. و «البيانات وصلت» لوحدها مبتعملش حاجة: الـ boundary لسه فاكر إن فيه خطأ. محتاج الاتنين.

لو المشكلة تبع مريض معين، خلّيه يبدأ من جديد مع اللي بعده: [[<ErrorBoundary key={patient.id}>]].

---

## ٥. في المشروع: [[react-error-boundary]]

نفس الـ class، بـ props جاهزة. [[npm i react-error-boundary]]، والكود ده في [[react-lab]]:

~~~jsx src/App.jsx
import { useState } from 'react'
import { ErrorBoundary, useErrorBoundary } from 'react-error-boundary'

function Fallback({ resetErrorBoundary }) {
  return <p role="alert">الجزء ده وقع. <button type="button" onClick={resetErrorBoundary}>حاول تاني</button></p>
}

function Report() {
  const { showBoundary } = useErrorBoundary()

  async function load() {
    try {
      const res = await fetch('/api/report-not-here.json')
      console.log(await res.json())
    } catch (error) {
      showBoundary(error)
    }
  }

  return <button onClick={load}>حمّل التقرير</button>
}

export default function App() {
  const [page, setPage] = useState('report')

  return (
    <main>
      <button onClick={() => setPage('report')}>التقرير</button>
      <button onClick={() => setPage('queue')}>الطابور</button>
      <ErrorBoundary FallbackComponent={Fallback} onError={e => console.log('للسجل: ' + e.message)} resetKeys={[page]}>
        {page === 'report' ? <Report /> : <p>12 مريض</p>}
      </ErrorBoundary>
    </main>
  )
}
~~~

- [[showBoundary(error)]]: بتودّي خطأ من [[onClick]] أو [[fetch]] للـ boundary بإيدك.
- [[resetKeys={[page]}]]: الصفحة اتغيّرت؟ ابدأ من جديد. من غيرها رسالة التقرير بتفضل فوق «الطابور».
- [[onError]]: مكان السجل.

ولما الصفحات تبقى في الـ URL، [[page]] هتبقى [[pathname]] من [[useLocation]] (درس «React Router»).

---

## الخلاصة

- خطأ في الرسم من غير boundary: صفحة بيضا.
- [[getDerivedStateFromError]] للبديل، و [[componentDidCatch]] للسجل.
- events و [[setTimeout]] والـ promises عليك، إلا [[start]] و [[action]].
- حطه في المكان اللي عندك كلام تكتبه فيه، ومعاه طريقة يرجع.

---

## للرجوع

### الـ Console لسه أحمر

مع إن الـ boundary مسكه. React بتكتب الخطأ، وبعده:

~~~text الـ Console في التطوير
The above error occurred in the <Invoice> component.

React will try to recreate this component tree from scratch using the error boundary you provided, ErrorBoundary.
~~~

ده طبيعي. لو عايز كل الأخطاء تعدّي من مكان واحد: [[createRoot(root, { onCaughtError, onUncaughtError })]].

### [[componentDidCatch]] في كود قديم

ممكن تلاقي [[setState]] جواها، من غير [[getDerivedStateFromError]]. لسه شغالة، والوثائق بتقول هتتشال. انقلها لـ [[getDerivedStateFromError]].

ولو عندك [[window.onerror]] بيجمع الأخطاء: الوثائق بتقول اللي الـ boundary مسكه بيوصله في التطوير. جرّبناها في 19.3.1: موصلش، لا في التطوير ولا في الـ build. ابعته من هنا.

### ليه [[hasError]] مش [[error]]؟

[[throw null]] ممكنة في JavaScript. لو البديل بيسأل [[if (this.state.error)]]، الـ [[null]] بتعدّي، ويرسم اللي وقع تاني، والصفحة بتبقى بيضا.

### مين حط الجزء ده هنا؟

[[componentStack]] بتقول الجزء اللي وقع جوه مين. و [[captureOwnerStack()]] من [[react]] بتقول مين كتبه في الـ JSX. الأخيرة في التطوير بس.

### على السيرفر

الوثائق بتقول الـ boundary مبيمسكش أخطاء الرسم على السيرفر.`,
          lines: [
            R`الـ boundary لازم يورث من [[Component]].`,
            R`class عادية، بتتستخدم زي أي component.`,
            R`مفيش خطأ لحد دلوقتي.`,
            R`React بتناديها لما حاجة جواها ترمي.`,
            R`دي بتبقى الـ state الجديدة.`,
            R`قفلة الدالة دي.`,
            R`الرسم في الـ class اسمه [[render]].`,
            R`وقع؟ البديل. ماوقعش؟ اللي جواه زي ما هو.`,
            R`قفلة [[render]].`,
            R`آخر الـ class.`,
            R`جزء بيثق في البيانات زيادة.`,
            R`[[invoice]] بـ [[null]]، فالسطر ده بيرمي.`,
            R`قفلة [[Total]].`,
            R`الشاشة: سطر سليم، وتحته جزء ممكن يقع.`,
            R`من هنا شكل الصفحة.`,
            R`العنصر اللي حوالين الكل.`,
            R`برّه الـ boundary: بيفضل باين.`,
            R`البديل بيتبعت prop، فيه كلام يفيد.`,
            R`هو اللي هيقع: مفيش فاتورة.`,
            R`لحد هنا بس الـ boundary بيحمي.`,
            R`قفلة [[<main>]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**مين هيتمسك؟** كل سطر جوه component، وفوقه [[<ErrorBoundary>]]. قول «البديل يظهر» أو «الشاشة زي ما هي»: (من قسم ٣)

1. [[const total = invoice.total]] في جسم الـ component، و [[invoice]] بـ [[null]].
2. [[onClick={() => { invoice.total }}]]
3. [[onClick={() => setItems(old => old.missing.length)}]]
4. [[useEffect(() => { invoice.total }, [])]]
5. [[useEffect(() => { fetch('/x').then(r => r.missing.length) }, [])]]
6. [[onClick={() => setInvoice(null)}]]، والرسم بيقرا [[invoice.total]].`,
              done: R`٦ إجابات. وتلاتة منهم فيهم [[onClick]]، واتنين من التلاتة بيتمسكوا.`,
              sol: R`| | النتيجة | ليه |
|---|---|---|
| 1 | البديل | وقت الرسم |
| 2 | زي ما هي | الخطأ جوه الـ event نفسه |
| 3 | البديل | الدالة اللي جوه [[setItems]] بتتنفّذ وقت الرسم |
| 4 | البديل | الـ effect بتشغّله React |
| 5 | زي ما هي | الـ [[then]] بيشتغل بعدين، برّه React |
| 6 | البديل | الـ event عدّى سليم، والرسمة اللي بعده وقعت |

**الغلطة الشائعة:** «من [[onClick]] يبقى مش بيتمسك». السؤال مش الدوسة، السؤال: الـ [[throw]] نفسه اتنفّذ فين؟` },
            { lvl: "تطبيق", t: R`**جزء واحد وقع، والعيادة كلها قفلت.** الدخل موصلش، والطابور والدكاترة سليمين. اكتب [[ErrorBoundary]] بـ prop اسمها [[fallback]]، وحوّط بيها [[App]]: أي جزء يقع لوحده، ومكانه [[role="alert"]]. (من قسم ١ و ٢)`,
              done: R`اسم العيادة، والطابور، والدكاترة ظاهرين، ورسالة واحدة مكان الدخل.`,
              work: { react: true, h: 270, file: "App.jsx",
                start: R`import { Doctors, Income, Queue } from './widgets'

export default function App({ queue = ['سلمى', 'كريم'], income = null, doctors = ['د. منى'] }) {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <Queue names={queue} />
      <Income income={income} />
      <Doctors names={doctors} />
    </main>
  )
}
//// ErrorBoundary.jsx
// اكتبه هنا
export function ErrorBoundary({ children }) {
  return children
}
//// widgets.jsx
export function Queue({ names }) {
  return <section id="queue"><h3>الطابور</h3>{names.join('، ')}</section>
}

export function Income({ income }) {
  return <section id="income"><h3>الدخل</h3>{income.today} جنيه</section>
}

export function Doctors({ names }) {
  return <section id="doctors"><h3>الدكاترة</h3>{names.join('، ')}</section>
}`,
                checks: [
                  { say: R`الدخل وقع، والباقي ظاهر`, run: R`const al = r => [...r.querySelectorAll('[role=alert]')]; const go = (q, i, d) => render(el('App', { queue: q, income: i, doctors: d })); const r = await go(['سلمى'], null, ['د. منى']); return al(r).length === 1 && al(r)[0].textContent.trim().length > 5 && !!r.querySelector('#queue') && !!r.querySelector('#doctors') && r.textContent.includes('عيادة النخيل')` },
                  { say: R`الطابور هو اللي وقع؟ نفس الكلام`, run: R`const al = r => [...r.querySelectorAll('[role=alert]')]; const go = (q, i, d) => render(el('App', { queue: q, income: i, doctors: d })); const r = await go(null, { today: 900 }, ['د. منى']); return al(r).length === 1 && r.textContent.includes('900') && !!r.querySelector('#doctors') && !r.querySelector('#queue')` },
                  { say: R`اتنين وقعوا: رسالتين، والتالت شغال`, run: R`const al = r => [...r.querySelectorAll('[role=alert]')]; const go = (q, i, d) => render(el('App', { queue: q, income: i, doctors: d })); const r = await go(['سلمى'], null, null); return al(r).length === 2 && !!r.querySelector('#queue')` },
                  { say: R`كله سليم: ولا رسالة`, run: R`const al = r => [...r.querySelectorAll('[role=alert]')]; const go = (q, i, d) => render(el('App', { queue: q, income: i, doctors: d })); const r = await go(['سلمى'], { today: 900 }, ['د. منى']); return al(r).length === 0 && r.querySelectorAll('section').length === 3` },
                  { say: R`[[fallback]] بيتعرض زي ما اتبعت`, run: R`const Bad = () => { throw new Error('x') }; const r = await render(el('main', {}, el('ErrorBoundary', { fallback: el('b', {}, 'بديل تاني') }, el(Bad)))); return r.querySelector('b')?.textContent === 'بديل تاني'` }
                ],
                bad: [
                  { why: "واحد حوالين الكل: التلاتة بيروحوا مع بعض", code: R`import { ErrorBoundary } from './ErrorBoundary'
import { Doctors, Income, Queue } from './widgets'

const down = <p role="alert">الجزء ده مش متاح دلوقتي.</p>

export default function App({ queue = ['سلمى', 'كريم'], income = null, doctors = ['د. منى'] }) {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <ErrorBoundary fallback={down}>
        <Queue names={queue} />
        <Income income={income} />
        <Doctors names={doctors} />
      </ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
//// widgets.jsx
export function Queue({ names }) {
  return <section id="queue"><h3>الطابور</h3>{names.join('، ')}</section>
}

export function Income({ income }) {
  return <section id="income"><h3>الدخل</h3>{income.today} جنيه</section>
}

export function Doctors({ names }) {
  return <section id="doctors"><h3>الدكاترة</h3>{names.join('، ')}</section>
}` },
                  { why: "حوالين الدخل بس: بكرة الطابور يقع", code: R`import { ErrorBoundary } from './ErrorBoundary'
import { Doctors, Income, Queue } from './widgets'

const down = <p role="alert">الجزء ده مش متاح دلوقتي.</p>

export default function App({ queue = ['سلمى', 'كريم'], income = null, doctors = ['د. منى'] }) {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <Queue names={queue} />
      <ErrorBoundary fallback={down}><Income income={income} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Doctors names={doctors} /></ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
//// widgets.jsx
export function Queue({ names }) {
  return <section id="queue"><h3>الطابور</h3>{names.join('، ')}</section>
}

export function Income({ income }) {
  return <section id="income"><h3>الدخل</h3>{income.today} جنيه</section>
}

export function Doctors({ names }) {
  return <section id="doctors"><h3>الدكاترة</h3>{names.join('، ')}</section>
}` },
                  { why: "[[try/catch]] مكان الـ boundary", code: R`import { ErrorBoundary } from './ErrorBoundary'
import { Doctors, Income, Queue } from './widgets'

const down = <p role="alert">الجزء ده مش متاح دلوقتي.</p>

export default function App({ queue = ['سلمى', 'كريم'], income = null, doctors = ['د. منى'] }) {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <ErrorBoundary fallback={down}><Queue names={queue} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Income income={income} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Doctors names={doctors} /></ErrorBoundary>
    </main>
  )
}
//// ErrorBoundary.jsx
export function ErrorBoundary({ children, fallback }) {
  try {
    return children
  } catch {
    return fallback
  }
}
//// widgets.jsx
export function Queue({ names }) {
  return <section id="queue"><h3>الطابور</h3>{names.join('، ')}</section>
}

export function Income({ income }) {
  return <section id="income"><h3>الدخل</h3>{income.today} جنيه</section>
}

export function Doctors({ names }) {
  return <section id="doctors"><h3>الدكاترة</h3>{names.join('، ')}</section>
}` },
                  { why: "[[componentDidCatch]] لوحدها، من غير state", code: R`import { ErrorBoundary } from './ErrorBoundary'
import { Doctors, Income, Queue } from './widgets'

const down = <p role="alert">الجزء ده مش متاح دلوقتي.</p>

export default function App({ queue = ['سلمى', 'كريم'], income = null, doctors = ['د. منى'] }) {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <ErrorBoundary fallback={down}><Queue names={queue} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Income income={income} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Doctors names={doctors} /></ErrorBoundary>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  componentDidCatch(error) {
    console.log(error.message)
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
//// widgets.jsx
export function Queue({ names }) {
  return <section id="queue"><h3>الطابور</h3>{names.join('، ')}</section>
}

export function Income({ income }) {
  return <section id="income"><h3>الدخل</h3>{income.today} جنيه</section>
}

export function Doctors({ names }) {
  return <section id="doctors"><h3>الدكاترة</h3>{names.join('، ')}</section>
}` },
                  { why: "الرسالة ثابتة جوه الـ boundary", code: R`import { ErrorBoundary } from './ErrorBoundary'
import { Doctors, Income, Queue } from './widgets'

const down = <p role="alert">الجزء ده مش متاح دلوقتي.</p>

export default function App({ queue = ['سلمى', 'كريم'], income = null, doctors = ['د. منى'] }) {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <ErrorBoundary fallback={down}><Queue names={queue} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Income income={income} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Doctors names={doctors} /></ErrorBoundary>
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

  render() {
    if (this.state.hasError) return <p role="alert">حصلت مشكلة.</p>
    return this.props.children
  }
}
//// widgets.jsx
export function Queue({ names }) {
  return <section id="queue"><h3>الطابور</h3>{names.join('، ')}</section>
}

export function Income({ income }) {
  return <section id="income"><h3>الدخل</h3>{income.today} جنيه</section>
}

export function Doctors({ names }) {
  return <section id="doctors"><h3>الدكاترة</h3>{names.join('، ')}</section>
}` }
                ],
                also: [R`import { ErrorBoundary } from './ErrorBoundary'
import { Doctors, Income, Queue } from './widgets'

const down = <p role="alert">الجزء ده مش متاح دلوقتي.</p>

export default function App({ queue = ['سلمى', 'كريم'], income = null, doctors = ['د. منى'] }) {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <ErrorBoundary fallback={down}><Queue names={queue} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Income income={income} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Doctors names={doctors} /></ErrorBoundary>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
//// widgets.jsx
export function Queue({ names }) {
  return <section id="queue"><h3>الطابور</h3>{names.join('، ')}</section>
}

export function Income({ income }) {
  return <section id="income"><h3>الدخل</h3>{income.today} جنيه</section>
}

export function Doctors({ names }) {
  return <section id="doctors"><h3>الدكاترة</h3>{names.join('، ')}</section>
}`,
                  R`import { ErrorBoundary } from './ErrorBoundary'
import { Doctors, Income, Queue } from './widgets'

const down = <p role="alert">الجزء ده مش متاح دلوقتي.</p>

export default function App({ queue = ['سلمى', 'كريم'], income = null, doctors = ['د. منى'] }) {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <ErrorBoundary fallback={down}><Queue names={queue} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Income income={income} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Doctors names={doctors} /></ErrorBoundary>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  componentDidCatch() {
    this.setState({ hasError: true })
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
//// widgets.jsx
export function Queue({ names }) {
  return <section id="queue"><h3>الطابور</h3>{names.join('، ')}</section>
}

export function Income({ income }) {
  return <section id="income"><h3>الدخل</h3>{income.today} جنيه</section>
}

export function Doctors({ names }) {
  return <section id="doctors"><h3>الدكاترة</h3>{names.join('، ')}</section>
}`]
              },
              sol: R`~~~react 270 الحل App.jsx
import { ErrorBoundary } from './ErrorBoundary'
import { Doctors, Income, Queue } from './widgets'

const down = <p role="alert">الجزء ده مش متاح دلوقتي.</p>

export default function App({ queue = ['سلمى', 'كريم'], income = null, doctors = ['د. منى'] }) {
  return (
    <main>
      <h2>عيادة النخيل</h2>
      <ErrorBoundary fallback={down}><Queue names={queue} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Income income={income} /></ErrorBoundary>
      <ErrorBoundary fallback={down}><Doctors names={doctors} /></ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
//// widgets.jsx
export function Queue({ names }) {
  return <section id="queue"><h3>الطابور</h3>{names.join('، ')}</section>
}

export function Income({ income }) {
  return <section id="income"><h3>الدخل</h3>{income.today} جنيه</section>
}

export function Doctors({ names }) {
  return <section id="doctors"><h3>الدكاترة</h3>{names.join('، ')}</section>
}
~~~

- البديل نفسه متكرر، فاتكتب مرة في [[down]]. لو الدخل عايز كلام تاني، ابعتله [[fallback]] لوحده.
- [[<h2>]] برّه الكل: اسم العيادة نص ثابت، مش هيقع.
- **الغلطة الشائعة:** boundary حوالين [[Income]] بس، عشان هو اللي وقع النهارده.` },
            { lvl: "تطبيق", t: R`**دوس «احجز» والاسم فاضي: مفيش حاجة بتحصل.** فيه [[ErrorBoundary]] حوالين الفورم، ومع كده المستخدم مش فاهم. خلّي الرسالة تظهر في [[role="status"]]، والفورم تفضل مكانها. (من قسم ٣)`,
              done: R`فاضي: «محصلش حجز. جرّب تاني.» اكتب اسم: «اتحجز». والخطأ بيتكتب في الـ Console.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { sendBooking } from './api'

function BookingForm() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleClick() {
    sendBooking(name)
    setMessage('اتحجز')
  }

  return (
    <section>
      <input aria-label="الاسم" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleClick}>احجز</button>
      <p role="status">{message}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <ErrorBoundary fallback={<p>الفورم وقعت</p>}><BookingForm /></ErrorBoundary>
    </main>
  )
}
//// api.js
export function sendBooking(name) {
  if (name.trim() === '') throw new Error('name is empty')
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}`,
                checks: [
                  { say: R`فاضي: رسالة، والفورم مكانها`, run: R`const say = () => ($('[role=status]') || { textContent: '؟' }).textContent.trim(), go = () => click('main button'); await go(); return say().length > 8 && !say().includes('اتحجز') && !!$('main input')` },
                  { say: R`رسالة تتفهم، مش كلام المبرمج`, run: R`const say = () => ($('[role=status]') || { textContent: '؟' }).textContent.trim(), go = () => click('main button'); await go(); return say().length > 0 && !/name is empty|Error/.test($('main').textContent)` },
                  { say: R`والخطأ اتمسك وراح للسجل`, run: R`const say = () => ($('[role=status]') || { textContent: '؟' }).textContent.trim(), go = () => click('main button'); await go(); return errors().every(e => !/^(Uncaught )?Error: name is empty/.test(e)) && (logs().join() + errors().join()).includes('name is empty')` },
                  { say: R`باسم: «اتحجز»`, run: R`const say = () => ($('[role=status]') || { textContent: '؟' }).textContent.trim(), go = () => click('main button'); await go(); await type($('main input'), 'سلمى'); await go(); return say() === 'اتحجز'` },
                  { say: R`وبيرجع يقول الغلط لو الاسم اتمسح`, run: R`const say = () => ($('[role=status]') || { textContent: '؟' }).textContent.trim(), go = () => click('main button'); await type($('main input'), 'سلمى'); await go(); await type($('main input'), ''); await go(); return say() !== 'اتحجز' && say().length > 8` }
                ],
                bad: [
                  { why: "الخطأ اتبلع: ولا رسالة ولا سجل", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { sendBooking } from './api'

function BookingForm() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleClick() {
    try {
      sendBooking(name)
      setMessage('اتحجز')
    } catch (error) {
      void error
    }
  }

  return (
    <section>
      <input aria-label="الاسم" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleClick}>احجز</button>
      <p role="status">{message}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <ErrorBoundary fallback={<p>الفورم وقعت</p>}><BookingForm /></ErrorBoundary>
    </main>
  )
}
//// api.js
export function sendBooking(name) {
  if (name.trim() === '') throw new Error('name is empty')
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}` },
                  { why: "رسالة المبرمج للمستخدم", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { sendBooking } from './api'

function BookingForm() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleClick() {
    try {
      sendBooking(name)
      setMessage('اتحجز')
    } catch (error) {
      console.log('للسجل: ' + error.message)
      setMessage(error.message)
    }
  }

  return (
    <section>
      <input aria-label="الاسم" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleClick}>احجز</button>
      <p role="status">{message}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <ErrorBoundary fallback={<p>الفورم وقعت</p>}><BookingForm /></ErrorBoundary>
    </main>
  )
}
//// api.js
export function sendBooking(name) {
  if (name.trim() === '') throw new Error('name is empty')
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}` },
                  { why: "بتوصّله للـ boundary: الفورم كلها بتختفي", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { sendBooking } from './api'

function BookingForm() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [failure, setFailure] = useState(null)
  if (failure) throw failure

  function handleClick() {
    try {
      sendBooking(name)
      setMessage('اتحجز')
    } catch (error) {
      console.log('للسجل: ' + error.message)
      setFailure(error)
    }
  }

  return (
    <section>
      <input aria-label="الاسم" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleClick}>احجز</button>
      <p role="status">{message}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <ErrorBoundary fallback={<p>الفورم وقعت</p>}><BookingForm /></ErrorBoundary>
    </main>
  )
}
//// api.js
export function sendBooking(name) {
  if (name.trim() === '') throw new Error('name is empty')
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}` }
                ],
                also: [R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { sendBooking } from './api'

function BookingForm() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleClick() {
    try {
      sendBooking(name)
    } catch (error) {
      console.error('booking', error.message)
      setMessage('الاسم ناقص، والحجز متبعتش')
      return
    }
    setMessage('اتحجز')
  }

  return (
    <section>
      <input aria-label="الاسم" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleClick}>احجز</button>
      <p role="status">{message}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <ErrorBoundary fallback={<p>الفورم وقعت</p>}><BookingForm /></ErrorBoundary>
    </main>
  )
}
//// api.js
export function sendBooking(name) {
  if (name.trim() === '') throw new Error('name is empty')
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}`,
                  R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { sendBooking } from './api'

function BookingForm() {
  const [name, setName] = useState('')
  const [status, setStatus] = useState(null)

  function handleClick() {
    try {
      sendBooking(name)
      setStatus('ok')
    } catch (error) {
      console.log('للسجل: ' + error.message)
      setStatus('failed')
    }
  }

  return (
    <section>
      <input aria-label="الاسم" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleClick}>احجز</button>
      <p role="status">{status === 'ok' && 'اتحجز'}{status === 'failed' && 'حصلت مشكلة، جرّب تاني'}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <ErrorBoundary fallback={<p>الفورم وقعت</p>}><BookingForm /></ErrorBoundary>
    </main>
  )
}
//// api.js
export function sendBooking(name) {
  if (name.trim() === '') throw new Error('name is empty')
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}`]
              },
              sol: R`~~~react 180 الحل App.jsx
import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'
import { sendBooking } from './api'

function BookingForm() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  function handleClick() {
    try {
      sendBooking(name)
      setMessage('اتحجز')
    } catch (error) {
      console.log('للسجل: ' + error.message)
      setMessage('محصلش حجز. جرّب تاني.')
    }
  }

  return (
    <section>
      <input aria-label="الاسم" value={name} onChange={e => setName(e.target.value)} />
      <button onClick={handleClick}>احجز</button>
      <p role="status">{message}</p>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <ErrorBoundary fallback={<p>الفورم وقعت</p>}><BookingForm /></ErrorBoundary>
    </main>
  )
}
//// api.js
export function sendBooking(name) {
  if (name.trim() === '') throw new Error('name is empty')
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
~~~

- الـ [[throw]] اتنفّذ جوه الـ event، فالـ boundary ملوش علاقة. وده أحسن: الفورم وفيها الكلام اللي اتكتب.
- المستخدم بياخد «يعمل إيه»، والسجل بياخد [[error.message]].
- **الغلطة الشائعة:** [[catch]] فاضية. الـ Console نضف، والعطل بقى مش باين لحد.` },
            { lvl: "تطبيق", t: R`**الخطأ لزق.** افتح «كريم»: فاتورته ناقصة، والرسالة ظهرت. افتح «منى»: فاتورتها سليمة، والرسالة لسه مكانها. (من قسم ٤)`,
              done: R`كريم رسالة، ومنى 450، وسلمى 300. و «اتدفع» عند سلمى بتفضل مع «حدّث»، ومتظهرش عند منى.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const patients = [
  { id: 1, name: 'سلمى', invoice: { total: 300 } },
  { id: 2, name: 'كريم', invoice: null },
  { id: 3, name: 'منى', invoice: { total: 450 } },
]

function Invoice({ invoice }) {
  const [paid, setPaid] = useState(false)
  return <p>{invoice.total} جنيه <button onClick={() => setPaid(true)}>{paid ? 'اتدفع' : 'ادفع'}</button></p>
}

export default function App() {
  const [id, setId] = useState(1)
  const [refreshes, setRefreshes] = useState(0)
  const patient = patients.find(p => p.id === id)

  return (
    <main>
      {patients.map(p => <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>)}
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <h3>{patient.name}</h3>
      <ErrorBoundary fallback={<p role="alert">الفاتورة مش متاحة</p>}>
        <Invoice invoice={patient.invoice} />
      </ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}`,
                checks: [
                  { say: R`كريم: رسالة، والزراير شغالة`, run: R`const go = n => click($$('main button').find(b => b.textContent.trim() === n)), t = () => $('main').textContent; await go('كريم'); return t().includes('مش متاحة') && $$('main button').length === 4` },
                  { say: R`منى بعد كريم: فاتورتها`, run: R`const go = n => click($$('main button').find(b => b.textContent.trim() === n)), t = () => $('main').textContent; await go('كريم'); await go('منى'); return t().includes('450') && !t().includes('مش متاحة')` },
                  { say: R`وترجع لكريم: الرسالة تاني، وسلمى بعدها سليمة`, run: R`const go = n => click($$('main button').find(b => b.textContent.trim() === n)), t = () => $('main').textContent; await go('كريم'); await go('منى'); await go('كريم'); const a = t().includes('مش متاحة'); await go('سلمى'); return a && t().includes('300')` },
                  { say: R`«اتدفع» بتاعة صاحبها بس، ومبتضيعش مع «حدّث»`, run: R`const go = n => click($$('main button').find(b => b.textContent.trim() === n)), t = () => $('main').textContent; await go('ادفع'); await click('#refresh'); await click('#refresh'); const a = t().includes('اتدفع') && t().includes('300'); await go('منى'); return a && t().includes('450') && !t().includes('اتدفع')` }
                ],
                bad: [
                  { why: "[[key]] من حالة الفاتورة: سلمى ومنى نفس الـ key، و «اتدفع» بتتنقل", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const patients = [
  { id: 1, name: 'سلمى', invoice: { total: 300 } },
  { id: 2, name: 'كريم', invoice: null },
  { id: 3, name: 'منى', invoice: { total: 450 } },
]

function Invoice({ invoice }) {
  const [paid, setPaid] = useState(false)
  return <p>{invoice.total} جنيه <button onClick={() => setPaid(true)}>{paid ? 'اتدفع' : 'ادفع'}</button></p>
}

export default function App() {
  const [id, setId] = useState(1)
  const [refreshes, setRefreshes] = useState(0)
  const patient = patients.find(p => p.id === id)

  return (
    <main>
      {patients.map(p => <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>)}
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <h3>{patient.name}</h3>
      <ErrorBoundary key={patient.invoice === null} fallback={<p role="alert">الفاتورة مش متاحة</p>}>
        <Invoice invoice={patient.invoice} />
      </ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}` },
                  { why: "الـ [[key]] على الابن: الـ boundary لسه فاكر الخطأ", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const patients = [
  { id: 1, name: 'سلمى', invoice: { total: 300 } },
  { id: 2, name: 'كريم', invoice: null },
  { id: 3, name: 'منى', invoice: { total: 450 } },
]

function Invoice({ invoice }) {
  const [paid, setPaid] = useState(false)
  return <p>{invoice.total} جنيه <button onClick={() => setPaid(true)}>{paid ? 'اتدفع' : 'ادفع'}</button></p>
}

export default function App() {
  const [id, setId] = useState(1)
  const [refreshes, setRefreshes] = useState(0)
  const patient = patients.find(p => p.id === id)

  return (
    <main>
      {patients.map(p => <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>)}
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <h3>{patient.name}</h3>
      <ErrorBoundary fallback={<p role="alert">الفاتورة مش متاحة</p>}>
        <Invoice key={patient.id} invoice={patient.invoice} />
      </ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}` },
                  { why: "[[key]] عشوائية: مع كل رسمة boundary جديد، و «اتدفع» بتضيع", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const patients = [
  { id: 1, name: 'سلمى', invoice: { total: 300 } },
  { id: 2, name: 'كريم', invoice: null },
  { id: 3, name: 'منى', invoice: { total: 450 } },
]

function Invoice({ invoice }) {
  const [paid, setPaid] = useState(false)
  return <p>{invoice.total} جنيه <button onClick={() => setPaid(true)}>{paid ? 'اتدفع' : 'ادفع'}</button></p>
}

export default function App() {
  const [id, setId] = useState(1)
  const [refreshes, setRefreshes] = useState(0)
  const patient = patients.find(p => p.id === id)

  return (
    <main>
      {patients.map(p => <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>)}
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <h3>{patient.name}</h3>
      <ErrorBoundary key={Math.random()} fallback={<p role="alert">الفاتورة مش متاحة</p>}>
        <Invoice invoice={patient.invoice} />
      </ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}` },
                  { why: "[[key]] ثابتة: زي ما تكون مش موجودة", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const patients = [
  { id: 1, name: 'سلمى', invoice: { total: 300 } },
  { id: 2, name: 'كريم', invoice: null },
  { id: 3, name: 'منى', invoice: { total: 450 } },
]

function Invoice({ invoice }) {
  const [paid, setPaid] = useState(false)
  return <p>{invoice.total} جنيه <button onClick={() => setPaid(true)}>{paid ? 'اتدفع' : 'ادفع'}</button></p>
}

export default function App() {
  const [id, setId] = useState(1)
  const [refreshes, setRefreshes] = useState(0)
  const patient = patients.find(p => p.id === id)

  return (
    <main>
      {patients.map(p => <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>)}
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <h3>{patient.name}</h3>
      <ErrorBoundary key={'x'} fallback={<p role="alert">الفاتورة مش متاحة</p>}>
        <Invoice invoice={patient.invoice} />
      </ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}` }
                ],
                also: [R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const patients = [
  { id: 1, name: 'سلمى', invoice: { total: 300 } },
  { id: 2, name: 'كريم', invoice: null },
  { id: 3, name: 'منى', invoice: { total: 450 } },
]

function Invoice({ invoice }) {
  const [paid, setPaid] = useState(false)
  return <p>{invoice.total} جنيه <button onClick={() => setPaid(true)}>{paid ? 'اتدفع' : 'ادفع'}</button></p>
}

export default function App() {
  const [id, setId] = useState(1)
  const [refreshes, setRefreshes] = useState(0)
  const patient = patients.find(p => p.id === id)

  return (
    <main>
      {patients.map(p => <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>)}
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <h3>{patient.name}</h3>
      <ErrorBoundary resetKey={patient.id} fallback={<p role="alert">الفاتورة مش متاحة</p>}>
        <Invoice key={patient.id} invoice={patient.invoice} />
      </ErrorBoundary>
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

  componentDidUpdate(before) {
    if (this.state.hasError && before.resetKey !== this.props.resetKey) this.setState({ hasError: false })
  }

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}`,
                  R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const patients = [
  { id: 1, name: 'سلمى', invoice: { total: 300 } },
  { id: 2, name: 'كريم', invoice: null },
  { id: 3, name: 'منى', invoice: { total: 450 } },
]

function Invoice({ invoice }) {
  const [paid, setPaid] = useState(false)
  return <p>{invoice.total} جنيه <button onClick={() => setPaid(true)}>{paid ? 'اتدفع' : 'ادفع'}</button></p>
}

export default function App() {
  const [id, setId] = useState(1)
  const [refreshes, setRefreshes] = useState(0)
  const patient = patients.find(p => p.id === id)

  return (
    <main>
      {patients.map(p => <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>)}
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <h3>{patient.name}</h3>
      <ErrorBoundary key={patient.name} fallback={<p role="alert">الفاتورة مش متاحة</p>}>
        <Invoice invoice={patient.invoice} />
      </ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

const patients = [
  { id: 1, name: 'سلمى', invoice: { total: 300 } },
  { id: 2, name: 'كريم', invoice: null },
  { id: 3, name: 'منى', invoice: { total: 450 } },
]

function Invoice({ invoice }) {
  const [paid, setPaid] = useState(false)
  return <p>{invoice.total} جنيه <button onClick={() => setPaid(true)}>{paid ? 'اتدفع' : 'ادفع'}</button></p>
}

export default function App() {
  const [id, setId] = useState(1)
  const [refreshes, setRefreshes] = useState(0)
  const patient = patients.find(p => p.id === id)

  return (
    <main>
      {patients.map(p => <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>)}
      <button id="refresh" onClick={() => setRefreshes(refreshes + 1)}>حدّث ({refreshes})</button>
      <h3>{patient.name}</h3>
      <ErrorBoundary key={patient.id} fallback={<p role="alert">الفاتورة مش متاحة</p>}>
        <Invoice invoice={patient.invoice} />
      </ErrorBoundary>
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

  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}
~~~

- الـ boundary عنده state، و React بتسيبها طول ما هو في نفس المكان. [[key]] جديدة: boundary جديد، من غير خطأ.
- وبالمرة «اتدفع» بتاعة سلمى مبقتش بتظهر عند منى.
- **الغلطة الشائعة:** الـ [[key]] على [[<Invoice>]]. اللي لازم ينسى هو الـ boundary، و [[Invoice]] مش مرسومة أصلًا.` },
            { lvl: "تحدي", t: R`**تلات محاولات وبس.** زوّد في [[ErrorBoundary.jsx]] زرار «حاول تاني» وجنبه الباقي: 3، وبعدها 2، وبعدها 1. وبعد التالتة: «كلّم الدعم» من غير زرار. ولو البيانات وصلت، المحاولة تنجح. (من قسم ٤)`,
              done: R`تلات دوسات: 2، 1، «كلّم الدعم». ومن الأول: حاول مرة، «البيانات وصلت»، حاول: الرسم ظهر.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

function Chart({ points }) {
  if (points === null) throw new Error('points is null')
  return <p>الرسم: {points.join(' - ')}</p>
}

export default function App() {
  const [points, setPoints] = useState(null)

  return (
    <main>
      <ErrorBoundary><Chart points={points} /></ErrorBoundary>
      <button id="fix" onClick={() => setPoints([4, 7, 5])}>البيانات وصلت</button>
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

  render() {
    if (!this.state.hasError) return this.props.children
    return <p role="alert">الجزء ده وقع.</p>
  }
}`,
                checks: [
                  { say: R`أول وقعة: زرار وعليه 3`, run: R`const btn = () => $('[role=alert] button'), al = () => $('[role=alert]')?.textContent || '', num = () => +(btn()?.textContent.match(/\d+/) || [NaN])[0]; return num() === 3` },
                  { say: R`كل محاولة بتنقّص واحدة`, run: R`const btn = () => $('[role=alert] button'), al = () => $('[role=alert]')?.textContent || '', num = () => +(btn()?.textContent.match(/\d+/) || [NaN])[0]; if (!btn()) return false; await click(btn()); const a = num(); await click(btn()); return a === 2 && num() === 1` },
                  { say: R`بعد التالتة: الدعم، من غير زرار`, run: R`const btn = () => $('[role=alert] button'), al = () => $('[role=alert]')?.textContent || '', num = () => +(btn()?.textContent.match(/\d+/) || [NaN])[0]; for (let i = 0; i < 3 && btn(); i++) await click(btn()); return !btn() && al().includes('الدعم')` },
                  { say: R`البيانات وصلت: المحاولة بتنجح`, run: R`const btn = () => $('[role=alert] button'), al = () => $('[role=alert]')?.textContent || '', num = () => +(btn()?.textContent.match(/\d+/) || [NaN])[0]; if (!btn()) return false; await click(btn()); await click('#fix'); const a = !!btn(); await click(btn()); return a && $('main').textContent.includes('4 - 7 - 5') && al() === ''` }
                ],
                bad: [
                  { why: "العدّاد في متغير برّه: كل الـ boundaries بيشاركوا فيه", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

function Chart({ points }) {
  if (points === null) throw new Error('points is null')
  return <p>الرسم: {points.join(' - ')}</p>
}

export default function App() {
  const [points, setPoints] = useState(null)
  const [also] = useState(null)

  return (
    <main>
      <ErrorBoundary><Chart points={points} /></ErrorBoundary>
      <i hidden><ErrorBoundary><Chart points={also} /></ErrorBoundary></i>
      <button id="fix" onClick={() => setPoints([4, 7, 5])}>البيانات وصلت</button>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

let shared = 0

export class ErrorBoundary extends Component {
  state = { hasError: false, tries: 0 }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  retry = () => {
    this.setState({ hasError: false, tries: ++shared })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    if (this.state.tries >= 3) return <p role="alert">لسه مش شغال. كلّم الدعم.</p>
    return (
      <p role="alert">
        الجزء ده وقع.{' '}
        <button type="button" onClick={this.retry}>حاول تاني ({3 - this.state.tries})</button>
      </p>
    )
  }
}` },
                  { why: "[[getDerivedStateFromError]] بتصفّر العدّاد", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

function Chart({ points }) {
  if (points === null) throw new Error('points is null')
  return <p>الرسم: {points.join(' - ')}</p>
}

export default function App() {
  const [points, setPoints] = useState(null)

  return (
    <main>
      <ErrorBoundary><Chart points={points} /></ErrorBoundary>
      <button id="fix" onClick={() => setPoints([4, 7, 5])}>البيانات وصلت</button>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false, tries: 0 }

  static getDerivedStateFromError() {
    return { hasError: true, tries: 0 }
  }

  retry = () => {
    this.setState({ hasError: false, tries: this.state.tries + 1 })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    if (this.state.tries >= 3) return <p role="alert">لسه مش شغال. كلّم الدعم.</p>
    return (
      <p role="alert">
        الجزء ده وقع.{' '}
        <button type="button" onClick={this.retry}>حاول تاني ({3 - this.state.tries})</button>
      </p>
    )
  }
}` },
                  { why: "بيعدّ، ومبيحاولش", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

function Chart({ points }) {
  if (points === null) throw new Error('points is null')
  return <p>الرسم: {points.join(' - ')}</p>
}

export default function App() {
  const [points, setPoints] = useState(null)

  return (
    <main>
      <ErrorBoundary><Chart points={points} /></ErrorBoundary>
      <button id="fix" onClick={() => setPoints([4, 7, 5])}>البيانات وصلت</button>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false, tries: 0 }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  retry = () => {
    this.setState({ tries: this.state.tries + 1 })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    if (this.state.tries >= 3) return <p role="alert">لسه مش شغال. كلّم الدعم.</p>
    return (
      <p role="alert">
        الجزء ده وقع.{' '}
        <button type="button" onClick={this.retry}>حاول تاني ({3 - this.state.tries})</button>
      </p>
    )
  }
}` },
                  { why: "زرار رابع", code: R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

function Chart({ points }) {
  if (points === null) throw new Error('points is null')
  return <p>الرسم: {points.join(' - ')}</p>
}

export default function App() {
  const [points, setPoints] = useState(null)

  return (
    <main>
      <ErrorBoundary><Chart points={points} /></ErrorBoundary>
      <button id="fix" onClick={() => setPoints([4, 7, 5])}>البيانات وصلت</button>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false, tries: 0 }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  retry = () => {
    this.setState({ hasError: false, tries: this.state.tries + 1 })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    if (this.state.tries > 3) return <p role="alert">لسه مش شغال. كلّم الدعم.</p>
    return (
      <p role="alert">
        الجزء ده وقع.{' '}
        <button type="button" onClick={this.retry}>حاول تاني ({3 - this.state.tries})</button>
      </p>
    )
  }
}` }
                ],
                also: [R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

function Chart({ points }) {
  if (points === null) throw new Error('points is null')
  return <p>الرسم: {points.join(' - ')}</p>
}

export default function App() {
  const [points, setPoints] = useState(null)

  return (
    <main>
      <ErrorBoundary><Chart points={points} /></ErrorBoundary>
      <button id="fix" onClick={() => setPoints([4, 7, 5])}>البيانات وصلت</button>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false, tries: 0 }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  retry() {
    this.setState(old => ({ hasError: false, tries: old.tries + 1 }))
  }

  render() {
    if (!this.state.hasError) return this.props.children
    if (this.state.tries >= 3) return <p role="alert">لسه مش شغال. كلّم الدعم.</p>
    return (
      <p role="alert">
        الجزء ده وقع.{' '}
        <button type="button" onClick={() => this.retry()}>حاول تاني ({3 - this.state.tries})</button>
      </p>
    )
  }
}`,
                  R`import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

function Chart({ points }) {
  if (points === null) throw new Error('points is null')
  return <p>الرسم: {points.join(' - ')}</p>
}

export default function App() {
  const [points, setPoints] = useState(null)

  return (
    <main>
      <ErrorBoundary><Chart points={points} /></ErrorBoundary>
      <button id="fix" onClick={() => setPoints([4, 7, 5])}>البيانات وصلت</button>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false, left: 3 }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  retry = () => {
    this.setState({ hasError: false, left: this.state.left - 1 })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    if (this.state.left === 0) return <p role="alert">لسه مش شغال. كلّم الدعم.</p>
    return (
      <p role="alert">
        الجزء ده وقع.{' '}
        <button type="button" onClick={this.retry}>حاول تاني ({this.state.left})</button>
      </p>
    )
  }
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useState } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

function Chart({ points }) {
  if (points === null) throw new Error('points is null')
  return <p>الرسم: {points.join(' - ')}</p>
}

export default function App() {
  const [points, setPoints] = useState(null)

  return (
    <main>
      <ErrorBoundary><Chart points={points} /></ErrorBoundary>
      <button id="fix" onClick={() => setPoints([4, 7, 5])}>البيانات وصلت</button>
    </main>
  )
}
//// ErrorBoundary.jsx
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { hasError: false, tries: 0 }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  retry = () => {
    this.setState({ hasError: false, tries: this.state.tries + 1 })
  }

  render() {
    if (!this.state.hasError) return this.props.children
    if (this.state.tries >= 3) return <p role="alert">لسه مش شغال. كلّم الدعم.</p>
    return (
      <p role="alert">
        الجزء ده وقع.{' '}
        <button type="button" onClick={this.retry}>حاول تاني ({3 - this.state.tries})</button>
      </p>
    )
  }
}
~~~

- [[getDerivedStateFromError]] بترجّع [[hasError]] بس. اللي مرجعتوش بيفضل زي ما هو، فالعدّاد مبيضيعش مع كل وقعة.
- [[retry = () => …]] دالة سهمية، فـ [[this]] جواها هو الـ boundary. لو كتبتها [[retry() {…}]] وبعتّها كده، [[this]] هتبقى [[undefined]].
- العدّاد لعمر الـ boundary كله، حتى لو المحاولة نجحت. شاشة مفتوحة طول اليوم ووقعت ٣ مرات متباعدة هتقول «كلّم الدعم» على طول. عايزه يبدأ من جديد؟ غيّر الـ [[key]] مع البيانات الجديدة، زي قسم ٤.
- [[type="button"]] في زرار الـ boundary: ممكن يتحط حوالين جزء من فورم، والدوسة كانت هتبعتها.
- **الغلطة الشائعة:** محاولات من غير حد. المستخدم بيدوس ٢٠ مرة، وكل مرة بتطلب من السيرفر الواقع.` },
            { lvl: "تطبيق", t: R`**اختبر الـ boundary.** [[ErrorBoundary.jsx]] بتاع قسم ١ في [[react-lab/src]]. اكتب اختبار بـ component بيرمي: البديل ظهر، واللي برّه لسه موجود. وامنع الـ [[console.error]] يملا الـ terminal. (من قسم ١)`,
              done: R`أخضر. وشيل [[return { hasError: true }]]: أحمر.`,
              sol: R`~~~jsx src/ErrorBoundary.test.jsx
import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { ErrorBoundary } from './ErrorBoundary'

function Broken() {
  throw new Error('broken on purpose')
}

it('البديل بيظهر، واللي برّه بيفضل', () => {
  const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})

  render(
    <main>
      <h1>عيادة النخيل</h1>
      <ErrorBoundary fallback={<p role="alert">مش متاح</p>}>
        <Broken />
      </ErrorBoundary>
    </main>,
  )

  expect(screen.getByRole('alert')).toHaveTextContent('مش متاح')
  expect(screen.getByRole('heading', { name: 'عيادة النخيل' })).toBeVisible()

  quiet.mockRestore()
})
~~~

- من غير الـ boundary، [[render]] نفسها بترمي [[broken on purpose]]، والاختبار بيقع من السطر ده.
- [[Broken]] component بيرمي دايمًا: أسهل من بيانات غلط، ومبيتأثرش بتعديل في [[Invoice]].
- **الغلطة الشائعة:** تنسى [[quiet.mockRestore()]]. أي [[console.error]] بعد كده في نفس الملف هيستخبى، والتحذيرات معاه.` }
          ],
          sol: R`جوه الـ boundary بيختفي مع الحساب: البديل بيحل محل **كل** اللي جواه، مش الجزء اللي وقع بس. وده ليه الـ boundary يبقى ضيّق حوالين الخطر. ومن غيره خالص الصفحة كلها بتروح.`,
          ref: [
            { t: "react.dev: Catching rendering errors with an Error Boundary", url: "https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary" },
            { t: "react.dev: error-boundaries lint", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/error-boundaries" },
            { t: "react-error-boundary", url: "https://github.com/bvaughn/react-error-boundary" }
          ]
        },
        {
          cmd: "Fragment ref",
          title: "ref على مجموعة عناصر من غير div زيادة: focus و scroll و observe",
          learn: R`تمسك كذا عنصر جنب بعض بـ ref واحدة، من غير ما تلفهم في [[<div>]] يكسر الشكل. وتقف على أول خانة فيهم، وتسكرول ليهم، وتعرف امتى ظهروا.`,
          out: R`فورم بخطوات، كل خطوة بتقف على أول خانة، والـ grid زي ما هي.`,
          pre: [{ to: "react/DOM refs", why: R`الـ ref على عنصر واحد الأول` }, { to: "react/children", why: R`[[<Fragment>]] من غير أثر في الـ DOM` }, { to: "js/IntersectionObserver", why: R`المراقبة نفسها متغيرتش` }],
          desc: R`[[<Fragment ref={ref}>]] من React 19.3 بتدّيك object اسمه [[FragmentInstance]]. مش عنصر: ده مجموعة أوامر بتتنفّذ على العناصر اللي جوه الـ Fragment، زي [[focus()]] و [[scrollIntoView()]]. ومفيش عنصر زيادة بيتحط في الصفحة.`,
          example: R`import { Fragment, useEffect, useRef, useState } from 'react'

const steps = [['الاسم', 'السن'], ['الموبايل', 'العنوان'], ['الشكوى', 'من إمتى؟']]

export default function App() {
  const [step, setStep] = useState(0)
  const stepRef = useRef(null)

  useEffect(() => {
    if (step > 0) stepRef.current.focus()
  }, [step])

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      <Fragment ref={stepRef} key={step}>
        {steps[step].map(name => <label key={name}>{name} <input size={8} /></label>)}
      </Fragment>
      <button type="button" disabled={step === 2} onClick={() => setStep(step + 1)}>اللي بعده</button>
    </form>
  )
}`,
          try: R`دوس «اللي بعده» واكتب على طول من غير ماوس. وبعدها غيّر [[focus()]] لـ [[focusLast()]]. وأخيرًا بدّل [[<Fragment …>]] بـ [[<div ref={stepRef} key={step}>]]: إيه حاجتين اتغيّروا؟`,
          flag: "script",
          deep: {
            why: R`قبل كده كان قدامك اتنين: [[<div>]] زيادة تكسر [[grid]] أو [[<table>]] وأي CSS بيقول «الابن المباشر»، أو ref لكل عنصر. وساعات العناصر دي [[children]] جايالك من حد تاني، ومش بتاخد ref أصلًا.`,
            how: R`React عارفة مين جوه الـ Fragment، حتى لو جايين من components تانية. فلما تنادي أمر على الـ ref، بتلف على العناصر دي وتنفّذه: [[focus]] بينزل لجوه لحد أول حاجة ينفع يقف عليها، والـ listeners والـ observers بيتركّبوا على أول مستوى. ولما عنصر يدخل أو يخرج، بتركّبهم له أو تشيلهم لوحدها.`,
            when: R`component بياخد [[children]] ومحتاج يقف عليهم أو يراقبهم، وعناصر لازم تفضل أبناء مباشرين. لو عندك أصلًا [[<form>]] أو [[<section>]] حواليهم، ref عادية عليها أبسط.`,
            mistakes: R`تعامله كأنه عنصر: مفيش [[style]] ولا [[className]] (قسم ١). تستنى [[addEventListener]] تتركّب على عنصر جوه عنصر (قسم ٢). تقرا [[ref.current]] جوه الـ cleanup (قسم ٣). تبعت options لـ [[scrollIntoView]] (قسم ٥).`
          },
          teach: R`## المشكلة: عايز أمسكهم، والـ [[<div>]] كسر الشكل

[[Pair]] بيرجّع خانتين في شبكة عمودين. وعايزين زرار يقف على أول خانة فيهم. الـ ref محتاجة عنصر، فلفّيناهم:

~~~react 200 علّم وشيل App.jsx
import { useRef, useState } from 'react'

function Pair() {
  return <><input placeholder="الموبايل" size={8} /><input placeholder="العنوان" size={8} /></>
}

export default function App() {
  const ref = useRef(null)
  const [wrap, setWrap] = useState(true)

  return (
    <main>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <input placeholder="الاسم" size={8} /><input placeholder="السن" size={8} />
        {wrap ? <div ref={ref}><Pair /></div> : <Pair />}
      </div>
      <label><input type="checkbox" checked={wrap} onChange={e => setWrap(e.target.checked)} /> ملفوفين في div</label>
    </main>
  )
}
~~~

الـ [[<div>]] بقت خانة واحدة في الشبكة، والاتنين اتزنقوا فيها. وفي [[<table>]] أسوأ: [[<div>]] جوه [[<tbody>]] مش HTML أصلًا.

---

## ١. [[ref]] على [[<Fragment>]]

~~~react 230 App.jsx
import { Fragment, useRef } from 'react'

function Pair() {
  return <><label>الموبايل <input size={8} /></label><label>العنوان <input size={8} /></label></>
}

export default function App() {
  const pairRef = useRef(null)

  return (
    <main>
      <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <label>الاسم <input size={8} /></label><label>السن <input size={8} /></label>
        <Fragment ref={pairRef}><Pair /></Fragment>
      </form>
      <button onClick={() => pairRef.current.focus()}>أول خانة</button>{' '}
      <button onClick={() => pairRef.current.focusLast()}>آخر خانة</button>{' '}
      <button onClick={() => pairRef.current.blur()}>سيبهم</button>{' '}
      <button onClick={() => console.log([...document.querySelector('form').children].map(x => x.tagName))}>مين في الـ form؟</button>
    </main>
  )
}
~~~

~~~text الـ Console
["LABEL","LABEL","LABEL","LABEL"]
~~~

أربعة جنب بعض، ومفيش عنصر زيادة.

- [[focus()]]: أول حاجة ينفع نقف عليها. ولو الخانة جوه [[<label>]] جوه [[<fieldset>]]، بينزل لحد ما يلاقيها.
- [[focusLast()]]: نفس الكلام، من الآخر.
- [[blur()]]: بيسيب الخانة لو المؤشر جوه المجموعة. برّه؟ مبيعملش حاجة.
- [[focus({ preventScroll: true })]]: نفس اللي العنصر العادي بياخده. بيقف من غير ما الصفحة تتحرك.

والاختصار [[<>]] مبيقبلش ref. لازم [[<Fragment>]] بالاسم. ومفيش غير [[key]] و [[ref]] و [[children]]. كتبت [[className]]؟ مش هتشتغل، والتحذير ده في التطوير بس. ولو حواليه عناصر تانية، زي هنا، مبيظهرش مع أول رسمة:

~~~text الـ Console
Invalid prop $__btclassName$__bt supplied to $__btReact.Fragment$__bt. React.Fragment can only have $__btkey$__bt, $__btref$__bt, and $__btchildren$__bt props.
~~~

---

## ٢. مين محسوب من المجموعة؟

~~~react 190 App.jsx
import { Fragment, useRef } from 'react'

function Wrapper() {
  return <div>B <span>C <input size={6} /></span></div>
}

export default function App() {
  const ref = useRef(null)

  function handleClick() {
    console.log('مستطيلات: ' + ref.current.getClientRects().length)
    ref.current.focus()
  }

  return (
    <main>
      <Fragment ref={ref}>
        <div>A</div>
        <Wrapper />
        <div>D</div>
      </Fragment>
      <button onClick={handleClick}>عدّ وقف</button>
    </main>
  )
}
~~~

~~~text الـ Console
مستطيلات: 3
~~~

[[<Wrapper>]] component، فـ React بتبص جواه وتلاقي B. و C جوه عنصر تاني، فمش محسوب. يعني A و B و D.

| بيشتغل على أول مستوى بس | بينزل لجوه |
|---|---|
| [[addEventListener]]، و [[observeUsing]]، و [[getClientRects]] | [[focus]]، و [[focusLast]]، و [[blur]] |

عشان كده المؤشر راح للخانة اللي في C، والعدد 3. [[getClientRects()]] بترجّع array فيها مكان ومقاس كل واحد.

---

## ٣. listener على كلهم: [[addEventListener]]

[[children]] جايالك من برّه، وعايز تعرف مين اتداس. من غير [[<div onClick>]] ومن غير ما تلمسهم:

~~~react 220 App.jsx
import { Fragment, useEffect, useRef, useState } from 'react'

function Tracked({ children }) {
  const ref = useRef(null)

  useEffect(() => {
    const group = ref.current
    const handleClick = e => console.log('اتداس: ' + e.currentTarget.textContent)
    group.addEventListener('click', handleClick)
    return () => group.removeEventListener('click', handleClick)
  }, [])

  return <Fragment ref={ref}>{children}</Fragment>
}

export default function App() {
  const [doctors, setDoctors] = useState(['سلمى', 'كريم'])

  return (
    <main>
      <Tracked>{doctors.map(d => <button key={d}>{d}</button>)}</Tracked>
      <p><button onClick={() => setDoctors([...doctors, 'منى'])} disabled={doctors.length > 2}>زوّد منى</button></p>
    </main>
  )
}
~~~

زوّد «منى» ودوس عليها: متسجّلة. الـ effect اشتغل مرة واحدة، والزرار الجديد أخد الـ listener لوحده.

[[group]] في متغير لسبب: وقت الـ cleanup بعد ما الـ component يخرج، [[ref.current]] بقت [[null]].

عندك عنصر حواليهم أصلًا؟ [[onClick]] عليه أسهل.

---

## ٤. ظهروا على الشاشة؟ [[observeUsing]]

نفس [[IntersectionObserver]]. الفرق إن [[observeUsing]] بتراقب المجموعة كلها. انزل بالـ scroll:

~~~react 200 انزل جوه المربع App.jsx
import { Fragment, useEffect, useRef } from 'react'

function SeenGroup({ onSeen, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const group = ref.current
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) onSeen(entry.target.id)
    })
    group.observeUsing(observer)
    return () => group.unobserveUsing(observer)
  }, [onSeen])

  return <Fragment ref={ref}>{children}</Fragment>
}

const report = id => console.log('ظهر: ' + id)

export default function App() {
  return (
    <main style={{ height: 120, overflow: 'auto' }}>
      <p style={{ height: 200 }}>انزل…</p>
      <SeenGroup onSeen={report}>
        <h4 id="offer">عرض التحاليل</h4>
        <div id="card">الكارت <b id="price">450 جنيه</b></div>
      </SeenGroup>
    </main>
  )
}
~~~

~~~text الـ Console بعد النزول
ظهر: offer
ظهر: card
~~~

[[price]] متذكرش: جوه [[card]]، مش أول مستوى. اطلع وانزل تاني: بيتكتبوا تاني، مرة مع كل ظهور. بتعدّ مشاهدات ومحتاج مرة واحدة؟ نادي [[observer.unobserve(entry.target)]] بعد [[onSeen]]. و [[ResizeObserver]] بيتبعت بنفس الطريقة. ولو اللي جوه الـ Fragment كلام بس، مفيش عنصر يتراقب، و React بتحذّر.

---

## ٥. روح للمجموعة: [[scrollIntoView]]

[[ref.current.scrollIntoView()]] بتجيب **أول** واحد لفوق. و [[scrollIntoView(false)]] بتجيب **آخر** واحد لتحت. boolean وبس. لو كتبت [[{ behavior: 'smooth' }]] زي العنصر العادي:

~~~text
FragmentInstance.scrollIntoView() does not support scrollIntoViewOptions. Use the alignToTop boolean instead.
~~~

محتاج حركة ناعمة؟ [[scroll-behavior: smooth]] في CSS على الصندوق.

والمجموعة الفاضية؟ مفيش عنصر يتجاب، فبتجيب أقرب واحد ليها: اللي بعدها، أو العنصر اللي حواليها.

---

## الخلاصة

- [[<Fragment ref>]]: أوامر على مجموعة، ومفيش عنصر زيادة.
- [[focus]] بينزل لجوه. listeners و observers و rects على أول مستوى بس.
- خد [[ref.current]] في متغير جوه الـ effect.
- فيه عنصر حواليهم؟ ref عادية عليه.

---

## للرجوع: باقي [[FragmentInstance]]

### [[dispatchEvent(event)]]

بتبعت event للي مركّبين بـ [[addEventListener]] على الـ Fragment، ولو [[bubbles: true]] بيطلع للعنصر اللي حواليهم. بترجّع [[false]] لو حد نادى [[preventDefault()]].

### [[getRootNode()]]

الـ [[document]] اللي المجموعة فيه، أو الـ [[ShadowRoot]] لو جوه web component. و [[getRootNode({ composed: true })]] بتطلع برّه الـ [[ShadowRoot]] لحد الـ [[document]]. ومن الوثائق: لو المجموعة ملهاش أب في الصفحة، بترجّع نفسها.

### [[compareDocumentPosition(node)]]

المجموعة قبل العنصر ده ولا بعده؟ بترجّع رقم زي بتاع المتصفح:

| الرقم | [[node]] فين؟ |
|---|---|
| [[2]] | قبل أول عنصر في المجموعة |
| [[4]] | بعد آخر عنصر في المجموعة |
| [[16]] | جوه المجموعة، أو جوه عنصر منها |
| [[32]] | React مش قادرة تحكم بالترتيب: [[node]] في portal تبعها، أو المجموعة فاضية (ساعتها 34 قبلها، و 36 بعدها) |

في 19.3.1 جرّبناها مع كل رسمة: اللي برّه المجموعة رسمة بيطلع صح ([[2]] و [[4]])، ورسمة بيطلع [[32]]. و [[16]] ثابتة على طول. اسألها «جوه ولا لأ؟»، ومتبنيش على الترتيب دلوقتي.

### observer واحد لكذا مجموعة

١٠٠ كارت، وكل واحد بـ [[IntersectionObserver]] لوحده؟ اعمل واحد برّه الـ component، وكل مجموعة تنادي [[observeUsing]] بيه. ولما ييجي [[entry]]، كل عنصر في أول مستوى عليه [[reactFragments]]: ‏[[Set]] فيها المجموعات اللي هو تبعها:

~~~jsx
const callbacks = new WeakMap()

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    for (const group of entry.target.reactFragments) callbacks.get(group)?.(entry)
  }
})
~~~

كل component بيعمل [[callbacks.set(group, onSeen)]] و [[group.observeUsing(observer)]] في الـ effect، وفي الـ cleanup [[unobserveUsing]] و [[delete]].

### حالات خاصة

- [[createPortal]] جوه الـ Fragment: المحتوى محسوب من المجموعة، حتى لو في [[<body>]].
- [[getClientRects]] عدّت النص المكتوب مباشرة جوه الـ Fragment كمان. الوثائق بتقول العناصر بس (React 19.3.1).
- جوه [[<Activity>]] متخبية، الـ listeners بتقف وبترجع لما تظهر. وفي 19.3.1 لو كانت متخبية من أول رسمة، بتتركّب وبتسمع عادي. درس «Activity».`,
          lines: [
            R`[[Fragment]] بالاسم، عشان ياخد ref.`,
            R`خانتين في كل خطوة.`,
            R`فورم حجز على تلات خطوات.`,
            R`رقم الخطوة اللي ظاهرة.`,
            R`بيمسك مجموعة، مش عنصر.`,
            R`بعد ما الخطوة الجديدة تترسم.`,
            R`أول مرة سيب المؤشر مكانه. بعدها، أول خانة.`,
            R`[[step]] اتغيرت، يبقى فيه خانات جديدة نقف عليها.`,
            R`من هنا شكل الصفحة.`,
            R`شبكة عمودين، وأبناءها المباشرين هما الخانات.`,
            R`[[key]] جديدة: خانات جديدة فاضية لكل خطوة.`,
            R`خانات الخطوة دي بس.`,
            R`لحد هنا المجموعة. الزرار اللي تحت برّاها.`,
            R`بيزوّد الخطوة، وبيقف في الآخر.`,
            R`قفلة الفورم، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**مين هيتأثر؟** [[group]] هي الـ ref على الـ Fragment ده، و [[<Row />]] بيرجّع [[<div id="b"><input id="c" /></div>]]: (من قسم ٢ و ٣)

~~~jsx
<Fragment ref={ref}>
  <h4 id="a">كشف</h4>
  <Row />
  ملحوظة
  <button id="d">احجز</button>
</Fragment>
~~~

1. [[group.focus()]]: المؤشر فين؟
2. [[group.focusLast()]]؟
3. listener بـ [[addEventListener('click')]]، ودوسة على [[c]]: بيتنادى؟ و [[currentTarget]] مين؟
4. [[observeUsing(observer)]]: بيراقب مين؟
5. [[group.style.color = 'red']]؟`,
              done: R`٥ إجابات. وواحدة منهم فيها عنصر مش على أول مستوى.`,
              sol: R`| | النتيجة | ليه |
|---|---|---|
| 1 | [[c]] | الـ [[<h4>]] مبيتوقفش عليه، و [[focus]] بتنزل جوه [[b]] |
| 2 | [[d]] | أول واحد من الآخر |
| 3 | أيوه، و [[currentTarget]] هو [[b]] | الـ listener على [[b]]، والدوسة طلعت له من [[c]] |
| 4 | [[a]] و [[b]] و [[d]] | أول مستوى من العناصر. النص والـ [[c]] لأ |
| 5 | خطأ: [[Cannot set properties of undefined (setting 'color')]] | مش عنصر، ومفيش [[style]] |

**الغلطة الشائعة:** في ٣، «لأ، عشان [[c]] مش أول مستوى». الـ listener مش عليه، بس الـ events بتطلع لفوق زي كل مرة.` },
            { lvl: "تطبيق", t: R`**زوّد مرافق، واكتب على طول.** كل مرافق خانتين في شبكة. لما تزوّد واحد، المؤشر يقف على اسمه. [[CompanionFields.jsx]] زميلك كاتبه وبيتستخدم في كذا شاشة، فمتلمسوش. من غير عنصر زيادة، وأول ما الصفحة تفتح المؤشر ميتحركش. (من قسم ١)`,
              done: R`دوس «زوّد مرافق» مرتين: المؤشر على «اسم المرافق 3». علّم «معايا تأمين»: المؤشر عليها. والشبكة عمودين زي ما هي.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { Fragment, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastId = companions.at(-1).id

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}`,
                checks: [
                  { say: R`الصفحة فتحت: المؤشر مكانه`, run: R`const ins = () => $$('form input:not([type=checkbox])'), at = () => ins().indexOf(document.activeElement), add = () => click('form button'); return ins().length === 2 && at() === -1` },
                  { say: R`بعد الزيادة: على اسم الجديد`, run: R`const ins = () => $$('form input:not([type=checkbox])'), at = () => ins().indexOf(document.activeElement), add = () => click('form button'); await add(); const a = at(); await add(); return a === 2 && at() === 4` },
                  { say: R`اللي اتكتب في الأول لسه موجود`, run: R`const ins = () => $$('form input:not([type=checkbox])'), at = () => ins().indexOf(document.activeElement), add = () => click('form button'); await type(ins()[0], 'كريم'); await add(); return ins()[0].value === 'كريم' && at() === 2` },
                  { say: R`مفيش عنصر زيادة: كله أبناء الفورم مباشرة`, run: R`const ins = () => $$('form input:not([type=checkbox])'), at = () => ins().indexOf(document.activeElement), add = () => click('form button'); await add(); return [...$('form').children].map(x => x.tagName).join() === 'LABEL,LABEL,LABEL,LABEL,BUTTON,LABEL'` },
                  { say: R`رسمة تانية ملهاش دعوة مبتنقلش المؤشر`, run: R`const ins = () => $$('form input:not([type=checkbox])'), at = () => ins().indexOf(document.activeElement), add = () => click('form button'); await add(); const box = $('form [type=checkbox]'); box.focus(); await click(box); return box.checked && document.activeElement === box` },
                  { say: R`[[CompanionFields.jsx]] زي ما هو، ومفيش تدوير في [[document]]`, run: R`return !/autoFocus|querySelector|getElementById/.test(src) && (src.split('CompanionFields.jsx')[1] || '').replace(/[\s;]/g, '') === "exportfunctionCompanionFields({id}){return(<><label>اسمالمرافق{id}<inputsize={8}/></label><label>الموبايل<inputsize={8}/></label></>)}"` }
                ],
                bad: [
                  { why: "ملفوفين في [[<div>]]", code: R`import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id

  useEffect(() => {
    if (lastId > 1) lastRef.current.focus()
  }, [lastId])

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <div key={c.id} ref={el => { if (el && c.id === lastId) lastRef.current = { focus: () => el.querySelector('input').focus() } }}>
          <CompanionFields id={c.id} />
        </div>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}` },
                  { why: "[[autoFocus]] في ملف زميلك: كل شاشة بتستخدمه هتتأثر", code: R`import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id


  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} autoFocus={id > 1} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}` },
                  { why: "بيدوّر على الخانة في الصفحة كلها", code: R`import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id

  useEffect(() => {
    if (lastId > 1) document.querySelectorAll('form label input:not([type=checkbox])')[lastId * 2 - 2].focus()
  }, [lastId])

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id} ref={c.id === lastId ? lastRef : null}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}` },
                  { why: "الـ effect من غير dependencies: أي رسمة بتسحب المؤشر", code: R`import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id

  useEffect(() => {
    if (lastId > 1) lastRef.current.focus()
  })

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id} ref={c.id === lastId ? lastRef : null}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}` },
                  { why: "بيقف على آخر خانة", code: R`import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id

  useEffect(() => {
    if (lastId > 1) lastRef.current.focusLast()
  }, [lastId])

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id} ref={c.id === lastId ? lastRef : null}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}` },
                  { why: "بيقف من أول ما الصفحة تفتح", code: R`import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id

  useEffect(() => {
    lastRef.current.focus()
  }, [lastId])

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id} ref={c.id === lastId ? lastRef : null}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}` },
                  { why: "الـ ref على أول مرافق", code: R`import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id

  useEffect(() => {
    if (lastId > 1) lastRef.current.focus()
  }, [lastId])

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id} ref={c.id === 1 ? lastRef : null}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}` },
                  { why: "بيقف جوه [[onClick]]، والجديد لسه متترسمش", code: R`import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id


  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id} ref={c.id === lastId ? lastRef : null}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => { setCompanions([...companions, { id: lastId + 1 }]); lastRef.current.focus() }}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}` }
                ],
                also: [R`import { Fragment, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id

  function handleAdd() {
    flushSync(() => setCompanions([...companions, { id: lastId + 1 }]))
    lastRef.current.focus()
  }

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id} ref={c.id === lastId ? lastRef : null}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={handleAdd}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}`,
                  R`import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id

  useEffect(() => {
    if (companions.length > 1) lastRef.current?.focus()
  }, [companions.length])

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id} ref={c.id === lastId ? lastRef : undefined}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { Fragment, useEffect, useRef, useState } from 'react'
import { CompanionFields } from './CompanionFields'

export default function App() {
  const [companions, setCompanions] = useState([{ id: 1 }])
  const [insured, setInsured] = useState(false)
  const lastRef = useRef(null)
  const lastId = companions.at(-1).id

  useEffect(() => {
    if (lastId > 1) lastRef.current.focus()
  }, [lastId])

  return (
    <form style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      {companions.map(c => (
        <Fragment key={c.id} ref={c.id === lastId ? lastRef : null}>
          <CompanionFields id={c.id} />
        </Fragment>
      ))}
      <button type="button" onClick={() => setCompanions([...companions, { id: lastId + 1 }])}>زوّد مرافق</button>
      <label><input type="checkbox" checked={insured} onChange={e => setInsured(e.target.checked)} /> معايا تأمين</label>
    </form>
  )
}
//// CompanionFields.jsx
export function CompanionFields({ id }) {
  return (
    <>
      <label>اسم المرافق {id} <input size={8} /></label>
      <label>الموبايل <input size={8} /></label>
    </>
  )
}
~~~

- [[ref]] على آخر Fragment بس. لما مرافق جديد ييجي، الـ ref بتتنقل له، والـ effect يقف على أول خانة فيه.
- [[[lastId]]]: من غيرها «معايا تأمين» كانت هترسم، والمؤشر يرجع لاسم المرافق.
- لو الخانات في ملفك انت، [[autoFocus]] على اسم أي مرافق جديد كلمة واحدة وتكفي. هنا هي عند زميلك، ومبتاخدش [[ref]] ولا [[autoFocus]].
- **الغلطة الشائعة:** [[focus()]] في [[onClick]] بعد الـ [[set]] على طول. الـ ref لسه على المرافق القديم.` },
            { lvl: "تطبيق", t: R`**دوسة واحدة، واتسجّلت مرتين.** دوس «كريم»، وبعدها «كريم» تاني. [[Tracked]] بيركّب listener مع كل رسمة ومبيشيلش القديم. وكمان دوس على كلمة «قلب»: اتسجّلت «قلب» بدل الدكتور. (من قسم ٣)`,
              done: R`كل دوسة مرة، باسم الدكتور كامل. و «وقّف» بيوقف التسجيل. و «اخفي» مبيرميش خطأ.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { Fragment, useEffect, useRef, useState } from 'react'

function Tracked({ onPick, children }) {
  const ref = useRef(null)

  useEffect(() => {
    ref.current.addEventListener('click', e => onPick(e.target.textContent))
  }, [onPick])

  return <Fragment ref={ref}>{children}</Fragment>
}

export default function App() {
  const [picks, setPicks] = useState([])
  const [shown, setShown] = useState(true)
  const [paused, setPaused] = useState(false)

  function handlePick(name) {
    if (!paused) setPicks([...picks, name])
  }

  return (
    <main>
      {shown && (
        <Tracked onPick={handlePick}>
          <button className="doc">سلمى <small>قلب</small></button>
          <button className="doc">كريم</button>
        </Tracked>
      )}
      <p>
        <button id="pause" onClick={() => setPaused(!paused)}>{paused ? 'كمّل' : 'وقّف'}</button>{' '}
        <button id="hide" onClick={() => setShown(!shown)}>اخفي / اعرض</button>
      </p>
      <output>{picks.join('، ')}</output>
    </main>
  )
}`,
                checks: [
                  { say: R`كل دوسة بتتسجّل مرة`, run: R`const docs = () => $$('main .doc'), out = () => $('main output').textContent; await click(docs()[1]); await click(docs()[1]); await click(docs()[1]); return out() === 'كريم، كريم، كريم'` },
                  { say: R`الدوسة على «قلب» بتاعة سلمى`, run: R`const docs = () => $$('main .doc'), out = () => $('main output').textContent; await click(docs()[0].querySelector('small')); return out() === 'سلمى قلب'` },
                  { say: R`«وقّف» و «كمّل»`, run: R`const docs = () => $$('main .doc'), out = () => $('main output').textContent; await click(docs()[1]); await click('#pause'); await click(docs()[1]); const a = out(); await click('#pause'); await click(docs()[1]); return a === 'كريم' && out() === 'كريم، كريم'` },
                  { say: R`«اخفي / اعرض» من غير خطأ، وبعدها شغال`, run: R`const docs = () => $$('main .doc'), out = () => $('main output').textContent; await click('#hide'); const a = docs().length; await click('#hide'); await click(docs()[1]); return a === 0 && errors().length === 0 && out() === 'كريم'` },
                  { say: R`مفيش عنصر زيادة حوالين الزراير`, run: R`const docs = () => $$('main .doc'), out = () => $('main output').textContent; return docs().every(d => d.parentElement === docs()[0].parentElement && d.parentElement.querySelector('output'))` }
                ],
                bad: [
                  { why: "cleanup بيقرا [[ref.current]] بعد ما بقت [[null]]", code: R`import { Fragment, useEffect, useRef, useState } from 'react'

function Tracked({ onPick, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const group = ref.current
    const handleClick = e => onPick(e.currentTarget.textContent)
    group.addEventListener('click', handleClick)
    return () => ref.current.removeEventListener('click', handleClick)
  }, [onPick])

  return <Fragment ref={ref}>{children}</Fragment>
}

export default function App() {
  const [picks, setPicks] = useState([])
  const [shown, setShown] = useState(true)
  const [paused, setPaused] = useState(false)

  function handlePick(name) {
    if (!paused) setPicks([...picks, name])
  }

  return (
    <main>
      {shown && (
        <Tracked onPick={handlePick}>
          <button className="doc">سلمى <small>قلب</small></button>
          <button className="doc">كريم</button>
        </Tracked>
      )}
      <p>
        <button id="pause" onClick={() => setPaused(!paused)}>{paused ? 'كمّل' : 'وقّف'}</button>{' '}
        <button id="hide" onClick={() => setShown(!shown)}>اخفي / اعرض</button>
      </p>
      <output>{picks.join('، ')}</output>
    </main>
  )
}` },
                  { why: "بيشيل دالة تانية، فالقديمة فاضلة", code: R`import { Fragment, useEffect, useRef, useState } from 'react'

function Tracked({ onPick, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const group = ref.current
    const handleClick = e => onPick(e.currentTarget.textContent)
    group.addEventListener('click', handleClick)
    return () => group.removeEventListener('click', e => onPick(e.currentTarget.textContent))
  }, [onPick])

  return <Fragment ref={ref}>{children}</Fragment>
}

export default function App() {
  const [picks, setPicks] = useState([])
  const [shown, setShown] = useState(true)
  const [paused, setPaused] = useState(false)

  function handlePick(name) {
    if (!paused) setPicks([...picks, name])
  }

  return (
    <main>
      {shown && (
        <Tracked onPick={handlePick}>
          <button className="doc">سلمى <small>قلب</small></button>
          <button className="doc">كريم</button>
        </Tracked>
      )}
      <p>
        <button id="pause" onClick={() => setPaused(!paused)}>{paused ? 'كمّل' : 'وقّف'}</button>{' '}
        <button id="hide" onClick={() => setShown(!shown)}>اخفي / اعرض</button>
      </p>
      <output>{picks.join('، ')}</output>
    </main>
  )
}` },
                  { why: "مرة واحدة بـ [[[]]]: [[onPick]] القديمة، والقايمة واقفة على اسم واحد", code: R`import { Fragment, useEffect, useRef, useState } from 'react'

function Tracked({ onPick, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const group = ref.current
    const handleClick = e => onPick(e.currentTarget.textContent)
    group.addEventListener('click', handleClick)
    return () => group.removeEventListener('click', handleClick)
  }, [])

  return <Fragment ref={ref}>{children}</Fragment>
}

export default function App() {
  const [picks, setPicks] = useState([])
  const [shown, setShown] = useState(true)
  const [paused, setPaused] = useState(false)

  function handlePick(name) {
    if (!paused) setPicks([...picks, name])
  }

  return (
    <main>
      {shown && (
        <Tracked onPick={handlePick}>
          <button className="doc">سلمى <small>قلب</small></button>
          <button className="doc">كريم</button>
        </Tracked>
      )}
      <p>
        <button id="pause" onClick={() => setPaused(!paused)}>{paused ? 'كمّل' : 'وقّف'}</button>{' '}
        <button id="hide" onClick={() => setShown(!shown)}>اخفي / اعرض</button>
      </p>
      <output>{picks.join('، ')}</output>
    </main>
  )
}` },
                  { why: "[[target]] بدل [[currentTarget]]", code: R`import { Fragment, useEffect, useRef, useState } from 'react'

function Tracked({ onPick, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const group = ref.current
    const handleClick = e => onPick(e.target.textContent)
    group.addEventListener('click', handleClick)
    return () => group.removeEventListener('click', handleClick)
  }, [onPick])

  return <Fragment ref={ref}>{children}</Fragment>
}

export default function App() {
  const [picks, setPicks] = useState([])
  const [shown, setShown] = useState(true)
  const [paused, setPaused] = useState(false)

  function handlePick(name) {
    if (!paused) setPicks([...picks, name])
  }

  return (
    <main>
      {shown && (
        <Tracked onPick={handlePick}>
          <button className="doc">سلمى <small>قلب</small></button>
          <button className="doc">كريم</button>
        </Tracked>
      )}
      <p>
        <button id="pause" onClick={() => setPaused(!paused)}>{paused ? 'كمّل' : 'وقّف'}</button>{' '}
        <button id="hide" onClick={() => setShown(!shown)}>اخفي / اعرض</button>
      </p>
      <output>{picks.join('، ')}</output>
    </main>
  )
}` },
                  { why: "[[<div onClick>]] حوالينهم", code: R`import { Fragment, useEffect, useRef, useState } from 'react'

function Tracked({ onPick, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const group = ref.current
    const handleClick = e => onPick(e.currentTarget.textContent)
    group.addEventListener('click', handleClick)
    return () => group.removeEventListener('click', handleClick)
  }, [onPick])

  return <div ref={ref}>{children}</div>
}

export default function App() {
  const [picks, setPicks] = useState([])
  const [shown, setShown] = useState(true)
  const [paused, setPaused] = useState(false)

  function handlePick(name) {
    if (!paused) setPicks([...picks, name])
  }

  return (
    <main>
      {shown && (
        <Tracked onPick={handlePick}>
          <button className="doc">سلمى <small>قلب</small></button>
          <button className="doc">كريم</button>
        </Tracked>
      )}
      <p>
        <button id="pause" onClick={() => setPaused(!paused)}>{paused ? 'كمّل' : 'وقّف'}</button>{' '}
        <button id="hide" onClick={() => setShown(!shown)}>اخفي / اعرض</button>
      </p>
      <output>{picks.join('، ')}</output>
    </main>
  )
}` }
                ],
                also: [R`import { Fragment, useEffect, useEffectEvent, useRef, useState } from 'react'

function Tracked({ onPick, children }) {
  const ref = useRef(null)
  const handle = useEffectEvent(e => onPick(e.currentTarget.textContent))

  useEffect(() => {
    const group = ref.current
    const handleClick = e => handle(e)
    group.addEventListener('click', handleClick)
    return () => group.removeEventListener('click', handleClick)
  }, [])

  return <Fragment ref={ref}>{children}</Fragment>
}

export default function App() {
  const [picks, setPicks] = useState([])
  const [shown, setShown] = useState(true)
  const [paused, setPaused] = useState(false)

  function handlePick(name) {
    if (!paused) setPicks([...picks, name])
  }

  return (
    <main>
      {shown && (
        <Tracked onPick={handlePick}>
          <button className="doc">سلمى <small>قلب</small></button>
          <button className="doc">كريم</button>
        </Tracked>
      )}
      <p>
        <button id="pause" onClick={() => setPaused(!paused)}>{paused ? 'كمّل' : 'وقّف'}</button>{' '}
        <button id="hide" onClick={() => setShown(!shown)}>اخفي / اعرض</button>
      </p>
      <output>{picks.join('، ')}</output>
    </main>
  )
}`,
                  R`import { Fragment, useCallback, useState } from 'react'

function Tracked({ onPick, children }) {
  const ref = useCallback(group => {
    const handleClick = e => onPick(e.currentTarget.textContent)
    group.addEventListener('click', handleClick)
    return () => group.removeEventListener('click', handleClick)
  }, [onPick])

  return <Fragment ref={ref}>{children}</Fragment>
}

export default function App() {
  const [picks, setPicks] = useState([])
  const [shown, setShown] = useState(true)
  const [paused, setPaused] = useState(false)

  function handlePick(name) {
    if (!paused) setPicks([...picks, name])
  }

  return (
    <main>
      {shown && (
        <Tracked onPick={handlePick}>
          <button className="doc">سلمى <small>قلب</small></button>
          <button className="doc">كريم</button>
        </Tracked>
      )}
      <p>
        <button id="pause" onClick={() => setPaused(!paused)}>{paused ? 'كمّل' : 'وقّف'}</button>{' '}
        <button id="hide" onClick={() => setShown(!shown)}>اخفي / اعرض</button>
      </p>
      <output>{picks.join('، ')}</output>
    </main>
  )
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { Fragment, useEffect, useRef, useState } from 'react'

function Tracked({ onPick, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const group = ref.current
    const handleClick = e => onPick(e.currentTarget.textContent)
    group.addEventListener('click', handleClick)
    return () => group.removeEventListener('click', handleClick)
  }, [onPick])

  return <Fragment ref={ref}>{children}</Fragment>
}

export default function App() {
  const [picks, setPicks] = useState([])
  const [shown, setShown] = useState(true)
  const [paused, setPaused] = useState(false)

  function handlePick(name) {
    if (!paused) setPicks([...picks, name])
  }

  return (
    <main>
      {shown && (
        <Tracked onPick={handlePick}>
          <button className="doc">سلمى <small>قلب</small></button>
          <button className="doc">كريم</button>
        </Tracked>
      )}
      <p>
        <button id="pause" onClick={() => setPaused(!paused)}>{paused ? 'كمّل' : 'وقّف'}</button>{' '}
        <button id="hide" onClick={() => setShown(!shown)}>اخفي / اعرض</button>
      </p>
      <output>{picks.join('، ')}</output>
    </main>
  )
}
~~~

- نفس الدالة في الاتنين، ونفس الـ [[group]]. [[handleClick]] بتتعمل جوه الـ effect، فكل دورة بتشيل بتاعتها.
- [[onPick]] جديدة مع كل رسمة، فالـ effect بيعيد. هنا رخيص. لو مش رخيص: [[useEffectEvent]].
- **الغلطة الشائعة:** [[ref.current]] جوه الـ cleanup. بتعدّي طول ما المجموعة موجودة، وتقع أول ما تختفي.` },
            { lvl: "تطبيق", t: R`**روح للفاتورة الناقصة.** كل فاتورة سطرين في [[<table>]]، ومفيش عنصر HTML يلفهم جوه [[<tbody>]] واحدة. خلّي الزرار يجيب أول ناقصة لفوق المربع، ويقف على خانة الملحوظة بتاعتها. (من قسم ١ و ٥)`,
              done: R`«فاتورة 9» أول سطر باين في المربع، والمؤشر في الملحوظة اللي تحتها.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { Fragment } from 'react'
import { bills } from './bills'

export default function App() {
  function handleClick() {
    // روح لأول واحدة ناقصة، واقف على الملحوظة بتاعتها
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment key={b.id}>
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))`,
                checks: [
                  { say: R`المؤشر على ملحوظة فاتورة 9`, run: R`const box = () => $('#box'), row = $('#bill-9'), top = () => Math.abs(row.getBoundingClientRect().top - box().getBoundingClientRect().top); await click('#go'); return document.activeElement === row.nextElementSibling.querySelector('input')` },
                  { say: R`وفاتورة 9 فوق في المربع`, run: R`const box = () => $('#box'), row = $('#bill-9'), top = () => Math.abs(row.getBoundingClientRect().top - box().getBoundingClientRect().top); await click('#go'); await wait(50); return top() < 6 && box().scrollTop > 0` },
                  { say: R`وبترجع لها من أي مكان`, run: R`const box = () => $('#box'), row = $('#bill-9'), top = () => Math.abs(row.getBoundingClientRect().top - box().getBoundingClientRect().top); await click('#go'); box().scrollTop = 0; await wait(20); await click('#go'); await wait(50); return top() < 6 && document.activeElement === row.nextElementSibling.querySelector('input')` },
                  { say: R`فاتورة تانية ناقصة؟ بيروح لها هي`, run: R`const list = exports('bills').bills, was = list.map(b => b.paid); list.forEach(b => { b.paid = b.id !== 6 }); try { const r = await render('App'), row = r.querySelector('#bill-6'); if (!row) return false; await click(r.querySelector('#go')); return document.activeElement === row.nextElementSibling.querySelector('input') } finally { list.forEach((b, i) => { b.paid = was[i] }) }` },
                  { say: R`من غير ما تدوّر في [[document]]`, run: R`return !/getElementById|querySelector/.test(src)` },
                  { say: R`الجدول زي ما هو: [[<tbody>]] واحدة، وكل السطور جواها`, run: R`const b = $$('tbody'); return b.length === 1 && [...b[0].children].length === 28 && [...b[0].children].every(x => x.tagName === 'TR')` }
                ],
                bad: [
                  { why: "رقم 9 مكتوب بالإيد", code: R`import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const rowsRef = useRef(new Map())

  function handleClick() {
    const group = rowsRef.current.get(9)
    group.scrollIntoView()
    group.focus({ preventScroll: true })
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment
                key={b.id}
                ref={group => {
                  rowsRef.current.set(b.id, group)
                  return () => rowsRef.current.delete(b.id)
                }}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))` },
                  { why: "بيدوّر بالـ id في الصفحة كلها", code: R`import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const rowsRef = useRef(new Map())

  function handleClick() {
    const row = document.getElementById('bill-' + bills.find(b => !b.paid).id)
    row.scrollIntoView()
    row.nextElementSibling.querySelector('input').focus({ preventScroll: true })
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment
                key={b.id}
                ref={group => {
                  rowsRef.current.set(b.id, group)
                  return () => rowsRef.current.delete(b.id)
                }}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))` },
                  { why: "بيروح ومبيقفش", code: R`import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const rowsRef = useRef(new Map())

  function handleClick() {
    const group = rowsRef.current.get(bills.find(b => !b.paid).id)
    group.scrollIntoView()
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment
                key={b.id}
                ref={group => {
                  rowsRef.current.set(b.id, group)
                  return () => rowsRef.current.delete(b.id)
                }}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))` },
                  { why: "بيقف بس: السطر الأول ممكن يفضل متغطي", code: R`import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const rowsRef = useRef(new Map())

  function handleClick() {
    const group = rowsRef.current.get(bills.find(b => !b.paid).id)
    group.focus({ preventScroll: true })
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment
                key={b.id}
                ref={group => {
                  rowsRef.current.set(b.id, group)
                  return () => rowsRef.current.delete(b.id)
                }}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))` },
                  { why: "[[scrollIntoView(false)]]: بتيجي تحت", code: R`import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const rowsRef = useRef(new Map())

  function handleClick() {
    const group = rowsRef.current.get(bills.find(b => !b.paid).id)
    group.scrollIntoView(false)
    group.focus({ preventScroll: true })
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment
                key={b.id}
                ref={group => {
                  rowsRef.current.set(b.id, group)
                  return () => rowsRef.current.delete(b.id)
                }}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))` },
                  { why: "options زي العنصر العادي: خطأ", code: R`import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const rowsRef = useRef(new Map())

  function handleClick() {
    const group = rowsRef.current.get(bills.find(b => !b.paid).id)
    group.scrollIntoView({ block: 'start' })
    group.focus({ preventScroll: true })
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment
                key={b.id}
                ref={group => {
                  rowsRef.current.set(b.id, group)
                  return () => rowsRef.current.delete(b.id)
                }}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))` },
                  { why: "[[<tbody>]] لكل فاتورة: المطلوب واحدة", code: R`import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const rowsRef = useRef(new Map())

  function handleClick() {
    const group = rowsRef.current.get(bills.find(b => !b.paid).id)
    group.scrollIntoView()
    group.focus({ preventScroll: true })
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <tbody
                key={b.id}
                ref={group => {
                  rowsRef.current.set(b.id, group)
                  return () => rowsRef.current.delete(b.id)
                }}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </tbody>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))` }
                ],
                also: [R`import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const firstRef = useRef(null)
  const first = bills.find(b => !b.paid)

  function handleClick() {
    const group = firstRef.current
    group.scrollIntoView()
    group.focus({ preventScroll: true })
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment
                key={b.id}
                ref={b === first ? firstRef : null}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))`,
                  R`import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const rowsRef = useRef(new Map())

  function handleClick() {
    const group = rowsRef.current.get(bills.find(b => !b.paid).id)
    group.focus()
    group.scrollIntoView(true)
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment
                key={b.id}
                ref={group => {
                  rowsRef.current.set(b.id, group)
                  return () => rowsRef.current.delete(b.id)
                }}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { Fragment, useRef } from 'react'
import { bills } from './bills'

export default function App() {
  const rowsRef = useRef(new Map())

  function handleClick() {
    const group = rowsRef.current.get(bills.find(b => !b.paid).id)
    group.scrollIntoView()
    group.focus({ preventScroll: true })
  }

  return (
    <main>
      <button id="go" onClick={handleClick}>أول فاتورة ناقصة</button>
      <div id="box" style={{ height: 130, overflow: 'auto', position: 'relative' }}>
        <table>
          <tbody>
            {bills.map(b => (
              <Fragment
                key={b.id}
                ref={group => {
                  rowsRef.current.set(b.id, group)
                  return () => rowsRef.current.delete(b.id)
                }}
              >
                <tr id={'bill-' + b.id}><th>فاتورة {b.id}</th><td>{b.paid ? 'اتدفعت' : 'ناقصة'}</td></tr>
                <tr><td colSpan={2}>ملحوظة <input size={10} /></td></tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}
//// bills.js
export const bills = Array.from({ length: 14 }, (_, i) => ({ id: i + 1, paid: i !== 8 && i !== 11 }))
~~~

- [[Map]] من درس «DOM refs»، بس اللي جواها مجموعات بدل عناصر.
- [[preventScroll: true]]: [[focus]] لوحدها بتسكرول هي كمان، وممكن توقف في مكان غير اللي [[scrollIntoView]] اختاره.
- [[<tbody>]] لكل فاتورة صح في HTML، ولو شكلك يسمح بيها خد ref عادية عليها. هنا الجدول المفروض يفضل زي ما هو.
- **الغلطة الشائعة:** [[{ behavior: 'smooth' }]] من كود عنصر عادي. الـ Fragment بترمي خطأ.` },
            { lvl: "سريع", t: R`**ref على إيه؟** لكل واحدة: ref على عنصر موجود، ولا [[<Fragment ref>]]، ولا مش محتاج ref؟ (من الخلاصة)

1. فورم [[<form>]]، والمؤشر يروح لأول خانة فيها.
2. component مشترك بياخد [[children]] أي حاجة، ويعرف امتى ظهرت على الشاشة.
3. لون سطر يتغيّر لما الماوس فوقه.
4. مجموعة أزرار [[<li>]] جوه [[<ul>]] مكتوبة في ملف تاني، وعايز آخر واحد يتوقف عليه.`,
              done: R`٤ إجابات، واتنين منهم [[<Fragment ref>]].`,
              sol: R`| | الاختيار | ليه |
|---|---|---|
| 1 | ref على الـ [[<form>]] | العنصر موجود: [[formRef.current.elements[0].focus()]] |
| 2 | [[<Fragment ref>]] | مش عارف جواها إيه، ولا ينفع تزوّد [[<div>]] |
| 3 | ولا حاجة | [[:hover]] في CSS |
| 4 | [[<Fragment ref>]] و [[focusLast()]] | أبناء [[<ul>]] لازم يفضلوا [[<li>]] |

**الغلطة الشائعة:** Fragment ref لكل حاجة عشان جديدة. لو فيه عنصر حواليهم، اللي بعدك هيفهم الـ ref العادية أسرع.` }
          ],
          sol: R`[[focusLast()]] بتقف على التانية. ومع [[<div>]]: الخانتين اتزنقوا في عمود واحد، والمؤشر مبقاش بيروح: [[focus()]] على [[<div>]] مبتدوّرش جواه، و [[focusLast]] مش موجودة أصلًا فبترمي خطأ.`,
          ref: [
            { t: "react.dev: Fragment, FragmentInstance", url: "https://react.dev/reference/react/Fragment#fragmentinstance" },
            { t: "react.dev: Which children does a Fragment ref target?", url: "https://react.dev/reference/react/Fragment#which-children-does-a-fragment-ref-target" },
            { t: "MDN: IntersectionObserver", url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API" }
          ]
        },
        {
          cmd: "dangerouslySetInnerHTML",
          title: "اعرض HTML جاي من CMS أو محرر نصوص من غير ما تفتح ثغرة XSS",
          learn: R`تعرض مقال جاي HTML من محرر نصوص بعد ما تنضّفه، وتقفل الباب بـ Trusted Types لو حد نسي. وتعرف امتى متحتاجش HTML أصلًا.`,
          out: R`[[ArticleBody]] بـ DOMPurify في مشروعك، وصفحة المتصفح نفسه بيرفض فيها أي HTML متنضّفش.`,
          pre: [{ to: "js/innerHTML هي الباب", why: R`نفس الثغرة من غير React` }, { to: "react/useMemo و useCallback", why: R`التنضيف مرة لكل نص` }],
          desc: R`React بتعرض أي نص على إنه نص، فـ [[<h2>]] جوه مقال بتبان حروف. [[dangerouslySetInnerHTML]] بتدخّله للمتصفح HTML زي ما هو، بكل اللي فيه. فقبلها لازم تنضيف بمكتبة زي DOMPurify.`,
          example: R`import { useState } from 'react'

const notes = ['السكر <fasting> 110', '<b>حساسية</b> من البنسلين']

function toMarkup(html) {
  return { __html: html }
}

export default function App() {
  const [raw, setRaw] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={raw} onChange={e => setRaw(e.target.checked)} /> اعرضه HTML</label>
      {notes.map(n => (raw ? <p key={n} dangerouslySetInnerHTML={toMarkup(n)} /> : <p key={n}>{n}</p>))}
    </main>
  )
}`,
          try: R`علّم على المربع وشوف **الاتنين** حصل فيهم إيه: التانية بقت أحسن، والأولى؟`,
          flag: "script",
          deep: {
            why: R`المقالات، ووصف المنتجات، والملحوظات من محرر نصوص بتتخزّن HTML. أي حد يقدر يكتب هناك، أو يسرق حساب حد بيكتب هناك، كوده هيشتغل في متصفح كل واحد فتح الصفحة. اسمها XSS.`,
            how: R`مع [[{note}]]، React بتعمل نص، فالمتصفح مبيدوّرش فيه على علامات. ومع [[dangerouslySetInnerHTML]] بتحط القيمة في [[element.innerHTML]] من غير ما تبص فيها، والمتصفح بيقراها ويركّب أي [[onerror]] أو رابط [[javascript:]] لقاه. DOMPurify بيقراها قبله، ويسيب اللي في قايمة المسموح بس، ويرجّع string جديدة نضيفة تحطها مكانها.`,
            when: R`لما المصدر HTML فعلًا ومش هتعرف تغيّره. النص العادي [[{note}]]. و Markdown ليه مكتبات بتطلّع elements.`,
            mistakes: R`تشيل [[<script>]] بـ regex: اللي بيشتغل هو [[onerror]] (قسم ١). تثق في المحتوى عشان «الأدمن بس اللي بيكتب». تنضّفه وترجّع تعدّل في الـ string بعدها. تنضّف وقت الحفظ بس، والقديم لسه في الداتابيز.`
          },
          teach: R`## المشكلة: ملحوظة غيّرت اسم المريض

الدكتور بيكتب الملحوظة في محرر نصوص، فبتوصل HTML. حد كتب في آخرها حاجة:

~~~react 200 App.jsx
const note = 'يعيد <b>الأشعة</b> بعد شهر. ' +
  '<img src="" onerror="document.querySelector(\'h3\').textContent = \'مريض تاني خالص\'">'

export default function App() {
  return (
    <main>
      <h3>سلمى حسن</h3>
      <p>{note}</p>
      <hr />
      <p dangerouslySetInnerHTML={{ __html: note }} />
    </main>
  )
}
~~~

فوق الخط: نص، والعلامات باينة حروف. وتحته: [[<b>]] شغالة، والسطر المدسوس شغال هو كمان، وغيّر العنوان. نفس السطر كان يقدر يعمل أي حاجة صفحتك بتقدر تعملها، وباسم اللي فاتحها.

---

## ١. إيه اللي بيشتغل؟

حطينا كل واحدة من دول جوه [[__html]]، في Chrome 159:

| اللي جوه الـ HTML | اشتغل؟ |
|---|---|
| [[<script>…</script>]] | لأ. المتصفح مبيشغّلش scripts جاية من [[innerHTML]] |
| [[<img src="" onerror="…">]] | أيوه، من غير ما حد يلمس حاجة |
| [[<a href="javascript:…">]] | أيوه، مع الدوسة |
| [[<iframe srcdoc="<script>…">]] | أيوه |

يعني اللي بيشيل [[<script>]] بـ [[replace]] شال الوحيدة اللي مكانتش بتشتغل. فيه عشرات الطرق غير دول، ومحدش بيعدّهم بإيده.

---

## ٢. نضّفه: DOMPurify

في [[react-lab]]:

~~~bash
npm i dompurify
~~~

~~~jsx src/ArticleBody.jsx
import DOMPurify from 'dompurify'
import { useMemo } from 'react'

const allowed = {
  USE_PROFILES: { html: true },
  FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select', 'option'],
  FORBID_ATTR: ['style'],
}

function toMarkup(html) {
  return { __html: DOMPurify.sanitize(html, allowed) }
}

export function ArticleBody({ html }) {
  const markup = useMemo(() => toMarkup(html), [html])
  return <div dangerouslySetInnerHTML={markup} />
}
~~~

~~~text داخل، وطالع
<h2>كشف</h2><img src="x" onerror="…">      →  <h2>كشف</h2><img src="x">
<a href="javascript:…">هنا</a>             →  <a>هنا</a>
<script>…</script><p style="color:red">أ    →  <p>أ</p>
~~~

- DOMPurify بيشتغل بقايمة **المسموح**، مش الممنوع. أي حاجة مش عارفها بتتشال.
- لوحده بيسيب [[<style>]] و [[style="…"]] وخانات الفورم. مش بتشغّل كود، بس [[<style>]] تقدر تخبّي الصفحة، وخانة مزيّفة تقدر تطلب الباسورد. فمنعناهم.
- منع [[<form>]] لوحدها مش كفاية. الممنوع علامته بتتشال، و**اللي جواه بيفضل**: الخانة كانت هتبان من غير الفورم. فمنعنا كل واحدة بالاسم.
- [[{ __html }]] بتتعمل في [[toMarkup]]، جنب التنضيف. فأي [[__html]] في الكود تلاقي جنبها [[sanitize]]. لو اتكتبت في الـ JSX، حد هيبعت فيها string من أي مكان.
- آخر خطوة. لو زوّدت على الـ string بعد التنضيف، فتحت الباب تاني.

والسيرفر ينضّف هو كمان وقت الحفظ. بس متشيلش التنضيف ده: القديم في الداتابيز لسه زي ما هو.

---

## ٣. لو حد نسي: Trusted Types

زميلك كتب [[__html: comment.body]] ونسي. عايز المتصفح نفسه يرفض. سطر في [[<head>]] بتاع [[index.html]]:

~~~html index.html
<meta http-equiv="Content-Security-Policy" content="require-trusted-types-for 'script'" />
~~~

من دلوقتي [[innerHTML]] مبتقبلش string خالص. حتى [[ArticleBody]] النضيفة بتقع:

~~~text الـ Console
Failed to set the 'innerHTML' property on 'Element': This document requires 'TrustedHTML' assignment.
~~~

DOMPurify بيعرف يرجّع النوع ده. سطر في [[allowed]]:

~~~jsx src/ArticleBody.jsx
  RETURN_TRUSTED_TYPE: true,
~~~

[[ArticleBody]] رجعت، واللي نسي بيقع قدامك في التطوير، مش عند الناس. و [[useMemo]] بقت لازمة: [[sanitize]] بقت بترجّع object، وكل رسمة object جديد، فمن غيرها React بتكتب المقال من الأول، والفيديو اللي شغال جواه بيقف.

React بتعدّي القيمة زي ما هي من 19.3. قبلها كانت بتحوّلها string، فالمتصفح كان بيرفضها.

جرّبت؟ شيل سطر الـ [[<meta>]]. في موقع حقيقي بيتبعت header من السيرفر، ولازم كل مكتبة عندك تكون جاهزة له.

---

## ٤. محتاج HTML أصلًا؟

- **نص بسطور**: [[{note}]] و [[white-space: pre-line]] في CSS.
- **كلمة متعلّمة جوه نص**: [[split]]، و [[<mark>]] في JSX.
- **Markdown**: مكتبة [[react-markdown]] بتطلّع elements، من غير [[innerHTML]].
- **محرر انت اللي مختاره**: خزّن JSON، وارسمه components.

---

## الخلاصة

- [[{text}]] آمنة. [[dangerouslySetInnerHTML]] بتشغّل اللي جواها.
- [[sanitize]] آخر خطوة، و [[__html]] جنبها.
- [[require-trusted-types-for]] بيمسك اللي نسي.

---

## للرجوع

### الشكل

object فيه [[__html]] بس، والقيمة string أو [[TrustedHTML]]. لو بعت string على طول:

~~~text
$__btprops.dangerouslySetInnerHTML$__bt must be in the form $__bt{__html: ...}$__bt. Please visit https://react.dev/link/dangerously-set-inner-html for more information.
~~~

والعنصر ده ميبقاش ليه [[children]]:

~~~text
Can only set one of $__btchildren$__bt or $__btprops.dangerouslySetInnerHTML$__bt.
~~~

### المتصفح بينضّف لوحده

[[element.setHTML(html)]] في Chrome 159 بتنضّف من غير مكتبة. مش في كل المتصفحات، راجع MDN قبل ما تستغنى عن DOMPurify.

### أبواب تانية لنفس الثغرة

[[ref.current.innerHTML = …]]، و [[<iframe srcDoc={…}>]]. نفس القاعدة: نضيف الأول.`,
          lines: [
            R`هنحتاج مربع يبدّل بين الطريقتين.`,
            R`واحدة فيها علامتين عاديين، وواحدة HTML بجد.`,
            R`بتلف النص في الشكل اللي React عايزاه.`,
            R`مفتاحها لازم يبقى [[__html]]. وهنا من غير تنضيف: نصوص انت كاتبها.`,
            R`قفلة [[toMarkup]].`,
            R`الشاشة: نفس الملحوظتين، بالطريقتين.`,
            R`نص ولا HTML؟ بنبدأ بالنص.`,
            R`من هنا شكل الصفحة.`,
            R`العنصر اللي حوالين الكل.`,
            R`المربع بيبدّل بين النص والـ HTML.`,
            R`نفس الملحوظة: مرة للمتصفح يفسّرها، ومرة حروف.`,
            R`قفلة [[<main>]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة القوس بتاع [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**آمن ولا لأ؟** المتغيرات كلها كاتبها مستخدم. ولو لأ، إيه الحل؟ (من قسم ١ و ٢ و ٤)

1. [[<p>{comment}</p>]]
2. [[<p dangerouslySetInnerHTML={{ __html: comment.replace(/<script.*?<\/script>/g, '') }} />]]
3. [[<div dangerouslySetInnerHTML={toMarkup(article)} />]]، و [[toMarkup]] بتاعة قسم ٢.
4. [[{ __html: DOMPurify.sanitize(article) + '<p>' + author + '</p>' }]]
5. [[<input value={comment} />]]`,
              done: R`٥ إجابات، واتنين منهم «لأ».`,
              sol: R`| | آمن؟ | ليه، والحل |
|---|---|---|
| 1 | أيوه | React بتعرضه نص |
| 2 | لأ | [[onerror]] لسه موجود. لو تعليق عادي: [[{comment}]] |
| 3 | أيوه | متنضّف، وآخر خطوة |
| 4 | لأ | [[author]] دخل بعد التنضيف. حطه في JSX جنب المقال: [[<p>{author}</p>]] |
| 5 | أيوه | قيمة خانة، مش HTML |

**الغلطة الشائعة:** تشوف [[DOMPurify]] في السطر فتقول آمن. بص على اللي بعد القوس.` },
            { lvl: "تطبيق", t: R`**لوّن كلمة البحث من غير HTML.** [[Highlight]] بتبني string وتحطها في [[dangerouslySetInnerHTML]]. وفيه مريض «اسمه» فيه [[onerror]]، وبيشتغل أول ما الصفحة تفتح. اعملها بـ JSX. (من قسم ٤)`,
              done: R`اكتب «سلم»: متعلّمة في سلمى وسلمان. واسم المريض التالت باين حروف زي ما اتكتب، ومفيش كود بيشتغل.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

const names = ['سلمى حسن', 'كريم سلمان', 'منى <img src="" onerror="document.title = \'اتغيّر\'">']

function Highlight({ text, word }) {
  const html = word === '' ? text : text.replaceAll(word, '<mark>' + word + '</mark>')
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

export default function App() {
  const [word, setWord] = useState('')

  return (
    <main>
      <input aria-label="دوّر" value={word} onChange={e => setWord(e.target.value)} />
      <ul>
        {names.map(n => <li key={n}><Highlight text={n} word={word} /></li>)}
      </ul>
    </main>
  )
}`,
                checks: [
                  { say: R`الاسم الغريب بيتعرض حروف، ومفيش عنصر اتعمل منه`, run: R`const li = () => $$('main li').map(x => x.textContent), marks = () => $$('main mark').map(x => x.textContent); return $$('main li img').length === 0 && li()[2].includes('onerror=') && li()[0] === 'سلمى حسن'` },
                  { say: R`كلمة البحث متعلّمة`, run: R`const li = () => $$('main li').map(x => x.textContent), marks = () => $$('main mark').map(x => x.textContent); await type($('main input'), 'سلم'); return marks().join() === 'سلم,سلم' && li()[1] === 'كريم سلمان'` },
                  { say: R`وكل مرة تظهر فيها في نفس الاسم`, run: R`const r = await render(el('main', {}, el('Highlight', { text: 'حسن حسن علي', word: 'حسن' }))); return r.querySelectorAll('mark').length === 2 && r.textContent === 'حسن حسن علي'` },
                  { say: R`حروف خاصة في البحث: الاسم مبيبوظش`, run: R`const li = () => $$('main li').map(x => x.textContent), marks = () => $$('main mark').map(x => x.textContent); await type($('main input'), '<'); const a = marks().join() === '<' && $$('main li img').length === 0; await type($('main input'), '('); return a && marks().length === 0 && li()[0] === 'سلمى حسن' && errors().length === 0` },
                  { say: R`ومن غير [[innerHTML]] خالص`, run: R`return !/innerHTML/i.test(src)` },
                  { say: R`والبحث فاضي: ولا علامة`, run: R`const li = () => $$('main li').map(x => x.textContent), marks = () => $$('main mark').map(x => x.textContent); await type($('main input'), 'سلم'); await type($('main input'), ''); return marks().length === 0 && li()[0] === 'سلمى حسن'` }
                ],
                bad: [
                  { why: "بيشيل [[<script>]] بس", code: R`import { useState } from 'react'

const names = ['سلمى حسن', 'كريم سلمان', 'منى <img src="" onerror="document.title = \'اتغيّر\'">']

function Highlight({ text, word }) {
  const html = word === '' ? text.replace(/<script.*?>/g, '') : text.replaceAll(word, '<mark>' + word + '</mark>')
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

export default function App() {
  const [word, setWord] = useState('')

  return (
    <main>
      <input aria-label="دوّر" value={word} onChange={e => setWord(e.target.value)} />
      <ul>
        {names.map(n => <li key={n}><Highlight text={n} word={word} /></li>)}
      </ul>
    </main>
  )
}` },
                  { why: "بيبدّل [[<]] في الاسم، وكلمة البحث نفسها لسه بتدخل", code: R`import { useState } from 'react'

const names = ['سلمى حسن', 'كريم سلمان', 'منى <img src="" onerror="document.title = \'اتغيّر\'">']

function Highlight({ text, word }) {
  const safe = text.replaceAll('<', '&lt;')
  const html = word === '' ? safe : safe.replaceAll(word, '<mark>' + word + '</mark>')
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

export default function App() {
  const [word, setWord] = useState('')

  return (
    <main>
      <input aria-label="دوّر" value={word} onChange={e => setWord(e.target.value)} />
      <ul>
        {names.map(n => <li key={n}><Highlight text={n} word={word} /></li>)}
      </ul>
    </main>
  )
}` },
                  { why: "لسه [[innerHTML]]، وبيهرّب الاتنين بإيده: شغالة النهارده", code: R`import { useState } from 'react'

const names = ['سلمى حسن', 'كريم سلمان', 'منى <img src="" onerror="document.title = \'اتغيّر\'">']

function Highlight({ text, word }) {
  const safe = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  const html = word === '' ? safe(text) : safe(text).replaceAll(safe(word), '<mark>' + safe(word) + '</mark>')
  return <span dangerouslySetInnerHTML={{ __html: html }} />
}

export default function App() {
  const [word, setWord] = useState('')

  return (
    <main>
      <input aria-label="دوّر" value={word} onChange={e => setWord(e.target.value)} />
      <ul>
        {names.map(n => <li key={n}><Highlight text={n} word={word} /></li>)}
      </ul>
    </main>
  )
}` },
                  { why: "regex من كلام المستخدم: قوس واحد بيوقّعها", code: R`import { useState } from 'react'

const names = ['سلمى حسن', 'كريم سلمان', 'منى <img src="" onerror="document.title = \'اتغيّر\'">']

function Highlight({ text, word }) {
  if (word === '') return text
  const parts = text.split(new RegExp(word))
  return parts.map((part, i) => (
    <span key={i}>{i > 0 && <mark>{word}</mark>}{part}</span>
  ))
}

export default function App() {
  const [word, setWord] = useState('')

  return (
    <main>
      <input aria-label="دوّر" value={word} onChange={e => setWord(e.target.value)} />
      <ul>
        {names.map(n => <li key={n}><Highlight text={n} word={word} /></li>)}
      </ul>
    </main>
  )
}` },
                  { why: "أول مرة بس في الاسم", code: R`import { useState } from 'react'

const names = ['سلمى حسن', 'كريم سلمان', 'منى <img src="" onerror="document.title = \'اتغيّر\'">']

function Highlight({ text, word }) {
  if (word === '') return text
  const at = text.indexOf(word)
  const parts = at === -1 ? [text] : [text.slice(0, at), text.slice(at + word.length)]
  return parts.map((part, i) => (
    <span key={i}>{i > 0 && <mark>{word}</mark>}{part}</span>
  ))
}

export default function App() {
  const [word, setWord] = useState('')

  return (
    <main>
      <input aria-label="دوّر" value={word} onChange={e => setWord(e.target.value)} />
      <ul>
        {names.map(n => <li key={n}><Highlight text={n} word={word} /></li>)}
      </ul>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const names = ['سلمى حسن', 'كريم سلمان', 'منى <img src="" onerror="document.title = \'اتغيّر\'">']

function Highlight({ text, word }) {
  const out = []
  let rest = text
  while (word && rest.includes(word)) {
    const at = rest.indexOf(word)
    out.push(rest.slice(0, at), <mark key={out.length}>{word}</mark>)
    rest = rest.slice(at + word.length)
  }
  return <>{out}{rest}</>
}

export default function App() {
  const [word, setWord] = useState('')

  return (
    <main>
      <input aria-label="دوّر" value={word} onChange={e => setWord(e.target.value)} />
      <ul>
        {names.map(n => <li key={n}><Highlight text={n} word={word} /></li>)}
      </ul>
    </main>
  )
}`,
                  R`import { Fragment, useState } from 'react'

const names = ['سلمى حسن', 'كريم سلمان', 'منى <img src="" onerror="document.title = \'اتغيّر\'">']

function Highlight({ text, word }) {
  if (word === '') return text
  const parts = text.split(word)
  return parts.map((part, i) => (
    <Fragment key={i}>{i > 0 && <mark>{word}</mark>}{part}</Fragment>
  ))
}

export default function App() {
  const [word, setWord] = useState('')

  return (
    <main>
      <input aria-label="دوّر" value={word} onChange={e => setWord(e.target.value)} />
      <ul>
        {names.map(n => <li key={n}><Highlight text={n} word={word} /></li>)}
      </ul>
    </main>
  )
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useState } from 'react'

const names = ['سلمى حسن', 'كريم سلمان', 'منى <img src="" onerror="document.title = \'اتغيّر\'">']

function Highlight({ text, word }) {
  if (word === '') return text
  const parts = text.split(word)
  return parts.map((part, i) => (
    <span key={i}>{i > 0 && <mark>{word}</mark>}{part}</span>
  ))
}

export default function App() {
  const [word, setWord] = useState('')

  return (
    <main>
      <input aria-label="دوّر" value={word} onChange={e => setWord(e.target.value)} />
      <ul>
        {names.map(n => <li key={n}><Highlight text={n} word={word} /></li>)}
      </ul>
    </main>
  )
}
~~~

- [[split]] بترجّع اللي بين الكلمات، فقبل كل جزء غير الأول فيه [[<mark>]].
- [[split('')]] بتقطّع حرف حرف، عشان كده السؤال على الفاضي الأول.
- **الغلطة الشائعة:** تفضل على [[innerHTML]] وتهرّب [[<]] بإيدك. بتنسى واحدة، وكل واحد بييجي بعدك لازم يفتكرها.` },
            { lvl: "تحدي", t: R`**مقال JSON، من غير HTML.** المحرر بيخزّن المقال قايمة أجزاء. دلوقتي بتتلزق string. ارسمها components: [[heading]] في [[<h3>]]، و [[text]] في [[<p>]]، و [[link]] في [[<a>]] بس لو الرابط [[http]] أو [[https]]، وإلا كلامه من غير رابط. ونوع مش معروف: ولا حاجة. (من قسم ٤)`,
              done: R`«العنوان» رابط، و «هدية» كلام. و «<مسموحة>» باينة بالعلامات. ومفيش «فيديو».`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`const article = [
  { type: 'heading', text: 'قبل التحليل' },
  { type: 'text', text: 'صيام 8 ساعات. المية <مسموحة>.' },
  { type: 'link', text: 'العنوان', url: 'https://maps.example.com/lab' },
  { type: 'link', text: 'هدية', url: 'javascript:document.title="اتغيّر"' },
  { type: 'video', text: 'فيديو' },
]

function toHtml(b) {
  if (b.type === 'heading') return '<h3>' + b.text + '</h3>'
  if (b.type === 'link') return '<p><a href="' + b.url + '">' + b.text + '</a></p>'
  return '<p>' + b.text + '</p>'
}

export default function App({ blocks = article }) {
  return <main dangerouslySetInnerHTML={{ __html: blocks.map(toHtml).join('') }} />
}`,
                checks: [
                  { say: R`العنوان والنص، والعلامات باينة حروف`, run: R`return $$('main h3').length === 1 && $('main h3').textContent === 'قبل التحليل' && text().includes('<مسموحة>')` },
                  { say: R`رابط الخريطة شغال، و «هدية» مش رابط`, run: R`const a = $$('main a'); return a.length === 1 && a[0].textContent === 'العنوان' && a[0].href === 'https://maps.example.com/lab' && text().includes('هدية')` },
                  { say: R`حيل في الرابط: حروف كبيرة ومسافات، ورابط بايظ`, run: R`const go = b => render(el('App', { blocks: b })); const r = await go([{ type: 'link', text: 'أ', url: ' JavaScript:void(0)' }, { type: 'link', text: 'ب', url: 'data:text/html,x' }, { type: 'link', text: 'ج', url: 'مش رابط' }, { type: 'link', text: 'د', url: 'http://a.example.com/' }]); return [...r.querySelectorAll('a')].map(a => a.textContent).join() === 'د' && ['أ', 'ب', 'ج'].every(x => r.textContent.includes(x))` },
                  { say: R`نوع مش معروف: ولا حاجة`, run: R`const go = b => render(el('App', { blocks: b })); const r = await go([{ type: 'video', text: 'فيديو' }, { type: 'text', text: 'كلام' }]); return !r.textContent.includes('فيديو') && r.textContent.includes('كلام')` },
                  { say: R`ومفيش HTML بيدخل من النص`, run: R`const go = b => render(el('App', { blocks: b })); const r = await go([{ type: 'text', text: '<img src="" onerror="1">' }, { type: 'heading', text: '<b>أ</b>' }]); return !r.querySelector('img, b') && r.textContent.includes('<b>أ</b>')` }
                ],
                bad: [
                  { why: "[[startsWith('javascript:')]]: بيمنع واحدة، والباقي بيعدّي", code: R`const article = [
  { type: 'heading', text: 'قبل التحليل' },
  { type: 'text', text: 'صيام 8 ساعات. المية <مسموحة>.' },
  { type: 'link', text: 'العنوان', url: 'https://maps.example.com/lab' },
  { type: 'link', text: 'هدية', url: 'javascript:document.title="اتغيّر"' },
  { type: 'video', text: 'فيديو' },
]

function safeUrl(url) {
  return !url.startsWith('javascript:')
}

function Block({ block }) {
  if (block.type === 'heading') return <h3>{block.text}</h3>
  if (block.type === 'text') return <p>{block.text}</p>
  if (block.type === 'link') {
    return <p>{safeUrl(block.url) ? <a href={block.url}>{block.text}</a> : block.text}</p>
  }
  return null
}

export default function App({ blocks = article }) {
  return <main>{blocks.map((b, i) => <Block key={i} block={b} />)}</main>
}` },
                  { why: "من غير فحص الرابط", code: R`const article = [
  { type: 'heading', text: 'قبل التحليل' },
  { type: 'text', text: 'صيام 8 ساعات. المية <مسموحة>.' },
  { type: 'link', text: 'العنوان', url: 'https://maps.example.com/lab' },
  { type: 'link', text: 'هدية', url: 'javascript:document.title="اتغيّر"' },
  { type: 'video', text: 'فيديو' },
]

function safeUrl(url) {
  try {
    const { protocol } = new URL(url)
    return protocol === 'https:' || protocol === 'http:'
  } catch {
    return false
  }
}

function Block({ block }) {
  if (block.type === 'heading') return <h3>{block.text}</h3>
  if (block.type === 'text') return <p>{block.text}</p>
  if (block.type === 'link') {
    return <p>{<a href={block.url}>{block.text}</a>}</p>
  }
  return null
}

export default function App({ blocks = article }) {
  return <main>{blocks.map((b, i) => <Block key={i} block={b} />)}</main>
}` },
                  { why: "النوع الغريب بيتعرض نص", code: R`const article = [
  { type: 'heading', text: 'قبل التحليل' },
  { type: 'text', text: 'صيام 8 ساعات. المية <مسموحة>.' },
  { type: 'link', text: 'العنوان', url: 'https://maps.example.com/lab' },
  { type: 'link', text: 'هدية', url: 'javascript:document.title="اتغيّر"' },
  { type: 'video', text: 'فيديو' },
]

function safeUrl(url) {
  try {
    const { protocol } = new URL(url)
    return protocol === 'https:' || protocol === 'http:'
  } catch {
    return false
  }
}

function Block({ block }) {
  if (block.type === 'heading') return <h3>{block.text}</h3>
  if (block.type === 'text') return <p>{block.text}</p>
  if (block.type === 'link') {
    return <p>{safeUrl(block.url) ? <a href={block.url}>{block.text}</a> : block.text}</p>
  }
  return <p>{block.text}</p>
}

export default function App({ blocks = article }) {
  return <main>{blocks.map((b, i) => <Block key={i} block={b} />)}</main>
}` },
                  { why: "رابط بايظ بيوقّع المقال", code: R`const article = [
  { type: 'heading', text: 'قبل التحليل' },
  { type: 'text', text: 'صيام 8 ساعات. المية <مسموحة>.' },
  { type: 'link', text: 'العنوان', url: 'https://maps.example.com/lab' },
  { type: 'link', text: 'هدية', url: 'javascript:document.title="اتغيّر"' },
  { type: 'video', text: 'فيديو' },
]

function safeUrl(url) {
  const { protocol } = new URL(url)
  return protocol === 'https:' || protocol === 'http:'
}

function Block({ block }) {
  if (block.type === 'heading') return <h3>{block.text}</h3>
  if (block.type === 'text') return <p>{block.text}</p>
  if (block.type === 'link') {
    return <p>{safeUrl(block.url) ? <a href={block.url}>{block.text}</a> : block.text}</p>
  }
  return null
}

export default function App({ blocks = article }) {
  return <main>{blocks.map((b, i) => <Block key={i} block={b} />)}</main>
}` }
                ],
                also: [R`const article = [
  { type: 'heading', text: 'قبل التحليل' },
  { type: 'text', text: 'صيام 8 ساعات. المية <مسموحة>.' },
  { type: 'link', text: 'العنوان', url: 'https://maps.example.com/lab' },
  { type: 'link', text: 'هدية', url: 'javascript:document.title="اتغيّر"' },
  { type: 'video', text: 'فيديو' },
]

function safeUrl(url) {
  return /^https?:\/\//i.test(url)
}

function Block({ block }) {
  if (block.type === 'heading') return <h3>{block.text}</h3>
  if (block.type === 'text') return <p>{block.text}</p>
  if (block.type === 'link') {
    return <p>{safeUrl(block.url) ? <a href={block.url}>{block.text}</a> : block.text}</p>
  }
  return null
}

export default function App({ blocks = article }) {
  return <main>{blocks.map((b, i) => <Block key={i} block={b} />)}</main>
}`,
                  R`const article = [
  { type: 'heading', text: 'قبل التحليل' },
  { type: 'text', text: 'صيام 8 ساعات. المية <مسموحة>.' },
  { type: 'link', text: 'العنوان', url: 'https://maps.example.com/lab' },
  { type: 'link', text: 'هدية', url: 'javascript:document.title="اتغيّر"' },
  { type: 'video', text: 'فيديو' },
]

function safeUrl(url) {
  try {
    const { protocol } = new URL(url)
    return protocol === 'https:' || protocol === 'http:'
  } catch {
    return false
  }
}

const views = {
  heading: b => <h3>{b.text}</h3>,
  text: b => <p>{b.text}</p>,
  link: b => <p>{safeUrl(b.url) ? <a href={b.url}>{b.text}</a> : <span>{b.text}</span>}</p>,
}

function Block({ block }) {
  return views[block.type]?.(block)
}

export default function App({ blocks = article }) {
  return <main>{blocks.map((b, i) => <Block key={i} block={b} />)}</main>
}`]
              },
              sol: R`~~~react 240 الحل App.jsx
const article = [
  { type: 'heading', text: 'قبل التحليل' },
  { type: 'text', text: 'صيام 8 ساعات. المية <مسموحة>.' },
  { type: 'link', text: 'العنوان', url: 'https://maps.example.com/lab' },
  { type: 'link', text: 'هدية', url: 'javascript:document.title="اتغيّر"' },
  { type: 'video', text: 'فيديو' },
]

function safeUrl(url) {
  try {
    const { protocol } = new URL(url)
    return protocol === 'https:' || protocol === 'http:'
  } catch {
    return false
  }
}

function Block({ block }) {
  if (block.type === 'heading') return <h3>{block.text}</h3>
  if (block.type === 'text') return <p>{block.text}</p>
  if (block.type === 'link') {
    return <p>{safeUrl(block.url) ? <a href={block.url}>{block.text}</a> : block.text}</p>
  }
  return null
}

export default function App({ blocks = article }) {
  return <main>{blocks.map((b, i) => <Block key={i} block={b} />)}</main>
}
~~~

- البيانات بتقول «إيه»، والـ components بتقول «إزاي». مفيش مكان يدخل منه HTML.
- الرابط هو الباب اللي فاضل حتى في JSX، فقايمة **مسموح**: [[http]] و [[https]].
- [[new URL]] بتنضّف المسافات والحروف الكبيرة زي المتصفح. فاللي بيعدّي منها هو اللي المتصفح هيفتحه.
- React 19 بتمسك [[javascript:]] في [[href]] لوحدها، وبتبدّله بخطأ: [[React has blocked a javascript: URL as a security precaution.]] دي شبكة أمان. القايمة أحسن: القارئ بيشوف كلام، مش رابط بيدوس عليه وميفتحش.
- **الغلطة الشائعة:** تمنع [[javascript:]] بالاسم. فيه [[data:]]، ومسافة قبلها، وحروف كبيرة.` },
            { lvl: "تطبيق", t: R`**اختبر التنضيف.** [[ArticleBody.jsx]] بتاع قسم ٢ في [[react-lab/src]] (من غير [[RETURN_TRUSTED_TYPE]]). اختبار يبعت مقال فيه التنسيق المسموح، ومعاه [[onerror]]، ورابط [[javascript:]]، و [[<form>]] فيها خانة باسورد، ويتأكد مين فضل ومين راح. (من قسم ٢)`,
              done: R`أخضر. وبدّل [[DOMPurify.sanitize(html, allowed)]] بـ [[html]]: أحمر. وشيل [[allowed]] بس: أحمر برضه.`,
              sol: R`~~~jsx src/ArticleBody.test.jsx
import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { ArticleBody } from './ArticleBody'

const dirty = $__bt
  <h2>قبل التحليل</h2>
  <p>صيام <strong>8 ساعات</strong></p>
  <img alt="المعمل" src="lab.png" onerror="document.title = 'اتغيّر'">
  <a href="javascript:document.title = 'اتغيّر'">هدية</a>
  <form><input type="password"><button>ادخل</button></form>
$__bt

it('التنسيق بيفضل، واللي بيشغّل كود بيروح', () => {
  const { container } = render(<ArticleBody html={dirty} />)

  expect(screen.getByRole('heading', { name: 'قبل التحليل' })).toBeVisible()
  expect(screen.getByText('8 ساعات').tagName).toBe('STRONG')
  expect(screen.getByAltText('المعمل')).not.toHaveAttribute('onerror')
  expect(screen.getByText('هدية')).not.toHaveAttribute('href')
  expect(container.querySelector('form, input, button')).toBeNull()
})
~~~

- نص الاختبار عن اللي **فضل**. من غيره، [[sanitize]] بترجّع string فاضية كانت هتعدّي.
- آخر سطر بيمسك نسيان [[allowed]]: DOMPurify لوحدها بتسيب التلاتة. وبيمسك قايمة فيها [[form]] بس: الخانة والزرار بيفضلوا.
- **الغلطة الشائعة:** تختبر إن [[<script>]] اتشال. هو أصلًا مكانش هيشتغل.` },
            { lvl: "سريع", t: R`**كل روابط المقال في تاب جديد.** DOMPurify بتشيل [[target]] من الروابط. زوّد في [[ArticleBody.jsx]] hook بتاعها اسمه [[afterSanitizeAttributes]]، يحط [[target="_blank"]] و [[rel="noopener noreferrer"]] على كل [[<a>]] ليه [[href]]. (من قسم ٢)`,
              done: R`[[<a href="https://lab.example.com">]] خرج ومعاه الاتنين. و [[<a href="javascript:1">]] خرج [[<a>]] من غير حاجة.`,
              sol: R`~~~jsx src/ArticleBody.jsx، تحت allowed
DOMPurify.addHook('afterSanitizeAttributes', node => {
  if (node.tagName !== 'A' || !node.hasAttribute('href')) return
  node.setAttribute('target', '_blank')
  node.setAttribute('rel', 'noopener noreferrer')
})
~~~

~~~text الناتج
<a href="https://lab.example.com" target="_blank" rel="noopener noreferrer">المعمل</a>
<a>هدية</a>
~~~

- بيشتغل بعد ما العنصر اتنضّف، فـ [[href]] اللي موجود وقتها هو السليم.
- برّه الـ component: الـ hook بيتسجّل على DOMPurify كلها. لو كتبته جوّه، كل رسمة هتزوّد واحد.
- **الغلطة الشائعة:** تعملها بـ [[replaceAll('<a ', '<a target="_blank" ')]] بعد التنضيف. دي آخر خطوة، وبقت string متعدّلة.` }
          ],
          sol: R`التانية «حساسية» بقت غامقة. والأولى خسرت كلمة «fasting» (صايم): المتصفح افتكرها عنصر، [[<fasting>]]. يعني نص عادي اتعرض HTML ضاع منه معلومة، من غير أي هجوم.`,
          ref: [
            { t: "react.dev: Dangerously setting the inner HTML", url: "https://react.dev/reference/react-dom/components/common#dangerously-setting-the-inner-html" },
            { t: "React 19.3: Trusted Types support", url: "https://react.dev/blog/2026/09/09/react-19-3#trusted-types-support" },
            { t: "DOMPurify", url: "https://github.com/cure53/DOMPurify" },
            { t: "MDN: Trusted Types API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API" }
          ]
        }
      ]
    }
]);
