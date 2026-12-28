// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "Transitions و Actions: الإرسال على طريقة React 19",
      l: 1,
      n: "هتبعت للسيرفر من غير ما الشاشة تهنّج أو تكدب: زرار بيستنى بجد، وفورم مبيضيّعش اللي اتكتب، وقايمة بتسبق السيرفر وترجع لو رفض.",
      pre: [{ to: "react/race condition", why: R`ردين بترتيب مقلوب` }, { to: "react/uncontrolled و FormData", why: R`الفورم هنا شغال بيها` }, { to: "react/useReducer", why: R`هنقارنها بـ [[useActionState]]` }, { to: "react/ErrorBoundary", why: R`بيمسك الـ action اللي وقعت` }],
      goal: [
        R`تخلي الكتابة سريعة جنب قايمة تقيلة، وتعرف بالقياس إمتى متحتاجش تأجيل.`,
        R`تعمل زرار وفورم بيقولوا «لحظة…» لحد ما السيرفر يخلص فعلًا، ودوستين = طلب واحد.`,
        R`ترجّع أخطاء السيرفر كل واحد لخانته، واللي اتكتب مكانه.`,
        R`تعرف كذا طلب ورا بعض بيخلصوا بأنهي ترتيب، ومين بيكسب.`,
        R`تسبق السيرفر في الإلغاء والإضافة، وتعرف إمتى ده ميتعملش.`
      ],
      projects: [
        { lvl: "صغير", dir: "confirm-button", t: R`زرار «أكّد» بيعرف لوحده`,
          what: R`٣ حجوزات، وكل واحد له زرار «أكّد». الرد بياخد من 0.4 لـ 0.9 ثانية، والسيرفر بيرفض واحد منهم.
• [[ActionButton]] بياخد دالة في [[action]]، ويقول «بيتسجّل…» لحد ما تخلص.
• الدوسة التانية وهو مشغول ملهاش أثر، والمؤشر يفضل عليه.
• اللي اترفض، رسالته تظهر جنبه وتفضل، حتى لو التانيين نجحوا بعده.
• الصعب: ينفع في أي صفحة، فميعرفش حاجة عن الحجوزات.
من درس «async transitions».`,
          done: R`بالكيبورد: Enter على «أكّد»، والمؤشر مكانه لحد «الغي التأكيد». وأكّد التلاتة ورا بعض بـ Tab و Enter: كل زرار بيبدأ لوحده، وبيرجعوا سوا مع أبطأ واحد، ورسالة منى ظاهرة جنبها.`,
          ext: R`«أكّد الكل» فوق القايمة، بنفس [[ActionButton]]. الطلبات تتبعت ورا بعض ولا سوا؟ ولو واحد اترفض، الباقي يكمّل؟ وخلّي [[saveConfirmed]] ترمي (النت قطع): الصفحة كلها بتختفي، لأن مفيش boundary. الـ [[catch]] مكانه الزرار ولا [[App]]؟`,
          ready: R`السيرفر الوهمي:

~~~ts src/api.ts
export type Booking = { id: number; name: string; time: string; isConfirmed: boolean }

export const firstBookings: Booking[] = [
  { id: 1, name: 'سلمى حسن', time: '5:00', isConfirmed: false },
  { id: 2, name: 'كريم علي', time: '5:30', isConfirmed: false },
  { id: 3, name: 'منى فؤاد', time: '6:00', isConfirmed: false },
]

const delays: Record<number, number> = { 1: 900, 2: 400, 3: 700 }

/** سيرفر وهمي: بيرفض حجز 3، وكل حجز ليه وقت ثابت */
export async function saveConfirmed(id: number): Promise<{ error?: string }> {
  await new Promise((done) => setTimeout(done, delays[id]))
  return id === 3 ? { error: 'منى فؤاد لغت الحجز من التطبيق' } : {}
}
~~~`,
          sol: R`**الشكل النهائي.** أكّد التلاتة بسرعة:

~~~react 420 App.tsx
import { startTransition, useState } from 'react'
import ActionButton from './ActionButton'
import { firstBookings, saveConfirmed, type Booking } from './api'
import './App.css'

export default function App() {
  const [bookings, setBookings] = useState(firstBookings)

  async function toggleAction(booking: Booking) {
    const { error } = await saveConfirmed(booking.id)
    if (error) return error
    startTransition(() => {
      setBookings((list) => list.map((b) => (b.id === booking.id ? { ...b, isConfirmed: !booking.isConfirmed } : b)))
    })
  }

  return (
    <main className="page">
      <h1>حجوزات النهارده</h1>
      <ul className="list">
        {bookings.map((b) => (
          <li key={b.id}>
            <strong>{b.name}</strong> <span>{b.time}</span> {b.isConfirmed && <span className="ok">مؤكد</span>}
            <ActionButton
              action={() => toggleAction(b)}
              pendingText="بيتسجّل…"
              aria-describedby={'who-' + b.id}
              className={b.isConfirmed ? undefined : 'strong'}
            >
              {b.isConfirmed ? 'الغي التأكيد' : 'أكّد'}
            </ActionButton>
            <span id={'who-' + b.id} hidden>
              حجز {b.name}
            </span>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// ActionButton.tsx
import { useState, useTransition, type ComponentProps } from 'react'

type ActionButtonProps = Omit<ComponentProps<'button'>, 'onClick' | 'type'> & {
  /** بترجّع رسالة لو اترفضت، ومن غير حاجة لو نجحت */
  action: () => string | void | Promise<string | void>
  pendingText?: string
}

export default function ActionButton({ action, pendingText = 'لحظة…', children, ...props }: ActionButtonProps) {
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (isPending) return
    setError('')
    startTransition(async () => {
      const message = await action()
      startTransition(() => setError(message ?? ''))
    })
  }

  return (
    <>
      <button {...props} type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? pendingText : children}
      </button>
      <p role="alert">{error}</p>
    </>
  )
}
//// api.ts helper
export type Booking = { id: number; name: string; time: string; isConfirmed: boolean }

export const firstBookings: Booking[] = [
  { id: 1, name: 'سلمى حسن', time: '5:00', isConfirmed: false },
  { id: 2, name: 'كريم علي', time: '5:30', isConfirmed: false },
  { id: 3, name: 'منى فؤاد', time: '6:00', isConfirmed: false },
]

const delays: Record<number, number> = { 1: 900, 2: 400, 3: 700 }

/** سيرفر وهمي: بيرفض حجز 3، وكل حجز ليه وقت ثابت */
export async function saveConfirmed(id: number): Promise<{ error?: string }> {
  await new Promise((done) => setTimeout(done, delays[id]))
  return id === 3 ? { error: 'منى فؤاد لغت الحجز من التطبيق' } : {}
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
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.list li { display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; border: 1px solid #e2d6b8; border-radius: 12px; padding: 10px 14px; background: #faf6ec; }
.page [role='status'] { min-height: 26px; margin: 10px 0 0; color: #2f6b3a; font-weight: 700; }
.page [role='alert'] { min-height: 26px; margin: 10px 0 0; color: #b3261e; font-weight: 700; }
.page [aria-disabled='true'] { opacity: 0.6; cursor: progress; }
.list button { margin-inline-start: auto; min-width: 116px; }
.page .list [role='alert'] { flex-basis: 100%; min-height: 0; margin: 0; }
.ok { color: #2f6b3a; font-weight: 700; }
~~~

**ليه كده:**

- **[[Omit<ComponentProps<'button'>, 'onClick' | 'type'>]]:** أي prop بتاعة زرار تعدّي، إلا الاتنين اللي [[ActionButton]] ماسكهم.
- **[[{...props}]] الأول:** محدش من برّه يقدر يلغي [[aria-disabled]] ولا [[onClick]] بالغلط.
- **[[await action()]]:** الدالة العادية والـ [[async]] سوا. ولو رجّعت كلام، يبقى رسالة رفض.
- **الرسالة جوه الزرار، مش [[error]] واحدة في [[App]]:** الـ actions الشغالة بتخلص سوا في رسمة واحدة. جرّبنا الواحدة: نجاح سلمى مسح رفض منى **قبل** ما يظهر ولا لحظة.
- **[[setError('')]] قبل [[startTransition]]:** الرسالة القديمة تختفي مع الدوسة. ولو نفس الرفض جه تاني، بتظهر من جديد وقارئ الشاشة بيقولها.
- **الزرار مبيختفيش بعد التأكيد،** بيتحول لـ«الغي التأكيد». لو اختفى، المؤشر كان هيضيع.
- **[[aria-describedby]] على اسم صاحب الحجز:** ٣ زراير اسمهم «أكّد»، وقارئ الشاشة بيقول «أكّد، حجز سلمى حسن».
- **[[setBookings]] في لفّة:** بعد [[await]]، وبتظهر مع رجوع الزرار.

**الغلطات اللي هتقابلك:** [[disabled={isPending}]]: المؤشر بيروح لـ [[body]] ومبيرجعش. و [[isPending]] واحدة في [[App]] للتلاتة: كلهم بيقولوا «بيتسجّل…» مع أول دوسة.

**اتجرّب** في Chrome: Enter مرتين بعت طلب واحد والمؤشر مكانه، ودوبل كليك طلب واحد. و Tab و Enter على التلاتة: سلمى وكريم اتأكدوا، ومنى رسالتها فضلت. نفس الكلام لما منى اتداست الأول وبعدها سلمى، أو كريم. وعلى 320 من غير scroll بالعرض.` },
        { lvl: "صغير", dir: "doctor-quarter", t: R`جدول ٩٠ يوم من غير تهنيج`,
          what: R`٤ دكاترة، وكل واحد له جدول ٩٠ يوم × ٢٤ ميعاد = 2160 خانة. الدوسة على دكتور بتهنّج الصفحة لحد ما الجدول يترسم.
• الزرار يتلوّن مع الدوسة على طول.
• الجدول القديم يفضل مكانه، باهت، لحد ما الجديد يجهز.
• المستخدم غيّر رأيه؟ الجدول اللي في النص ميظهرش.
من درس «useTransition و useDeferredValue».`,
          done: R`سامي وبعدها نادية على طول: جدول سامي مظهرش خالص. وقيس INP قبل وبعد، والمعالج مبطّأ ٤ مرات.`,
          ext: R`صف «النهارده» بلون مختلف، وزرار بيوصّلك له. الزرار ده شغله تقيل ولا خفيف؟ محتاج transition؟`,
          ready: R`البيانات:

~~~ts src/schedule.ts
export const doctors = ['د. هالة', 'د. سامي', 'د. نادية', 'د. عمر']
export const days = Array.from({ length: 90 }, (_, i) => i + 1)
export const slots = Array.from({ length: 24 }, (_, i) => 10 + Math.floor(i / 2) + (i % 2 ? ':30' : ':00'))

/** محجوز ولا لأ: حساب ثابت، فنفس الدكتور بيطلع نفس الجدول كل مرة */
export function isBooked(doctor: string, day: number, slot: number) {
  return (day * 7 + slot * 3 + doctors.indexOf(doctor) * 5) % 4 === 0
}
~~~`,
          sol: R`**الشكل النهائي.** دوس على اتنين ورا بعض:

~~~react 500 App.tsx
import { useState, useTransition } from 'react'
import Quarter from './Quarter'
import { doctors } from './schedule'
import './App.css'

export default function App() {
  const [picked, setPicked] = useState(doctors[0])
  const [shown, setShown] = useState(doctors[0])
  const [isPending, startTransition] = useTransition()

  function handlePick(doctor: string) {
    setPicked(doctor)
    startTransition(() => setShown(doctor))
  }

  return (
    <main className="page">
      <h1>جدول ٩٠ يوم</h1>
      <div className="tools">
        {doctors.map((doctor) => (
          <button key={doctor} type="button" aria-pressed={doctor === picked} onClick={() => handlePick(doctor)}>
            {doctor}
          </button>
        ))}
      </div>
      <p role="status">{isPending ? 'بيفتح جدول ' + picked + '…' : 'ده جدول ' + shown}</p>
      <div className="scroll" tabIndex={0} role="region" aria-label="الجدول" aria-busy={isPending}>
        <Quarter doctor={shown} />
      </div>
    </main>
  )
}
//// Quarter.tsx
import { memo } from 'react'
import { days, isBooked, slots } from './schedule'

const Day = memo(function Day({ doctor, day }: { doctor: string; day: number }) {
  return (
    <tr>
      <th scope="row">{day}</th>
      {slots.map((time, slot) => {
        const booked = isBooked(doctor, day, slot)
        return (
          <td key={time} className={booked ? 'booked' : undefined} title={'يوم ' + day + '، ' + time}>
            {booked ? 'محجوز' : 'فاضي'}
          </td>
        )
      })}
    </tr>
  )
})

export default memo(function Quarter({ doctor }: { doctor: string }) {
  return (
    <table className="quarter">
      <caption>جدول {doctor}، 90 يوم</caption>
      <tbody>
        {days.map((day) => (
          <Day key={day} doctor={doctor} day={day} />
        ))}
      </tbody>
    </table>
  )
})
//// schedule.ts helper
export const doctors = ['د. هالة', 'د. سامي', 'د. نادية', 'د. عمر']
export const days = Array.from({ length: 90 }, (_, i) => i + 1)
export const slots = Array.from({ length: 24 }, (_, i) => 10 + Math.floor(i / 2) + (i % 2 ? ':30' : ':00'))

/** محجوز ولا لأ: حساب ثابت، فنفس الدكتور بيطلع نفس الجدول كل مرة */
export function isBooked(doctor: string, day: number, slot: number) {
  return (day * 7 + slot * 3 + doctors.indexOf(doctor) * 5) % 4 === 0
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 900px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page h2 { font-size: 19px; margin: 0; }
.page button, .page input, .page select { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.list li { display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; border: 1px solid #e2d6b8; border-radius: 12px; padding: 10px 14px; background: #faf6ec; }
.page [role='status'] { min-height: 26px; margin: 10px 0 0; color: #2f6b3a; font-weight: 700; }
.page [role='alert'] { min-height: 26px; margin: 10px 0 0; color: #b3261e; font-weight: 700; }
.page [aria-disabled='true'] { opacity: 0.6; cursor: progress; }
.tools { display: flex; flex-wrap: wrap; gap: 8px; }
.page [aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #fff; }
.scroll { height: 300px; overflow: auto; border: 1px solid #e2d6b8; border-radius: 12px; margin-top: 10px; }
.scroll[aria-busy='true'] { opacity: 0.55; }
.quarter { border-collapse: collapse; font-size: 13px; }
.quarter caption { text-align: start; padding: 8px 12px; font-weight: 700; }
.quarter th, .quarter td { border: 1px solid #eee4cd; padding: 3px 8px; white-space: nowrap; }
.quarter .booked { background: #ffe2a6; }
~~~

**ليه كده:**

- **اتنين state:** [[picked]] للزرار، وبتتغير فورًا. و [[shown]] للجدول، جوه [[startTransition]]. لو واحدة بس، الزرار هيستنى الجدول.
- **[[Day]] component لكل صف:** React بتقدر تقف بين component والتاني. لو الـ 2160 خانة في component واحد، مفيش مكان تقف فيه.
- **[[memo]] على [[Quarter]]:** الرسمة المستعجلة (الزرار و«بيفتح…») بتعدّي الجدول.
- **[[key={day}]]:** نفس الصفوف، والكلام بس بيتغير.
- **القديم باهت و [[aria-busy]]:** المستخدم عارف إن اللي قدامه لسه مش اللي طلبه.

**قسناها** (build، و React 19.3.1، و Chrome 159، والمعالج مبطّأ ٤ مرات، والوسط من ٥ مرات): 392ms من غير [[startTransition]]، و 112ms معاها.

**الغلطات اللي هتقابلك:** [[setPicked]] جوه اللفّة: الزرار بيتلوّن متأخر. وتقيس في [[npm run dev]]: الأرقام مش أرقام المستخدم.

**اتجرّب** في Chrome: سامي وبعدها نادية، والسطر قال «بيفتح جدول د. سامي…» وبعدها «بيفتح جدول د. نادية…» وبعدها «ده جدول د. نادية». وعلى 320 الجدول ليه scroll لوحده والصفحة لأ.` },
        { lvl: "متوسط", dir: "booking-form", t: R`فورم الحجز: السيرفر هو الحكم`,
          what: R`فورم فيه اسم وموبايل وخدمة وميعاد وملحوظة، وزرارين: «احجز» و«احفظ مسودة». السيرفر بيفحص كل خانة ويرجّع خطأ لكل واحدة، والميعاد ممكن يطلع متاخد.
• كل خطأ تحت خانته، والمؤشر على أول خانة غلط.
• **كل** خانة تفضل زي ما المستخدم سابها، والقوايم معاهم.
• «احفظ مسودة» بتشتغل والفورم ناقص.
من درسي «form actions» و«useActionState».`,
          done: R`اختار «متابعة» و 5:30 وابعت: الميعاد غلط، والخدمة لسه «متابعة». غيّر لـ 6:00: رقم حجز وفورم فاضي. و ٤ اختبارات خضرا.`,
          ext: R`النت قطع في نص الإرسال: [[sendBooking]] ترمي. الرسالة موجودة في الكود، بس محدش جرّبها. اكتب اختبار بيخليها ترمي مرة.`,
          ready: R`السيرفر الوهمي، بيفحص لوحده:

~~~ts src/api.ts
export const services = ['كشف', 'استشارة', 'متابعة']
export const times = ['5:00', '5:30', '6:00']

export type Typed = { name: string; phone: string; service: string; time: string; note: string }
export type Errors = Partial<Record<keyof Typed, string>>
export type Reply = { ok: true; number: number } | { ok: false; errors: Errors }

const taken = ['5:30']
let last = 40

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/** السيرفر بيفحص كل حاجة بنفسه، كأن مفيش صفحة قبله */
export async function sendBooking(typed: Typed): Promise<Reply> {
  await wait(600)
  const errors: Errors = {}
  if (typed.name.trim().length < 3) errors.name = 'الاسم ٣ حروف على الأقل'
  if (!/^01\d{9}$/.test(typed.phone)) errors.phone = '11 رقم، وأوله 01'
  if (!services.includes(typed.service)) errors.service = 'اختار خدمة من القايمة'
  if (taken.includes(typed.time)) errors.time = 'ميعاد ' + typed.time + ' لسه متاخد. اختار غيره'
  if (Object.keys(errors).length > 0) return { ok: false, errors }
  last += 1
  return { ok: true, number: last }
}

/** المسودة ممكن تكون ناقصة، فمفيش فحص */
export async function saveDraft(typed: Typed): Promise<void> {
  await wait(300)
  console.log('مسودة عند السيرفر:', typed.name || '(من غير اسم)')
}
~~~`,
          sol: R`**الشكل النهائي.** ابعته فاضي، وبعدها جرّب 5:30:

~~~react 770 App.tsx
import { useActionState, useEffect, useRef } from 'react'
import { services, times } from './api'
import { bookingAction, firstState } from './booking-action'
import Field from './Field'
import SubmitButton from './SubmitButton'
import './App.css'

export default function App() {
  const [{ typed, errors, message }, submitAction, isPending] = useActionState(bookingAction, firstState)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [errors])

  return (
    <main className="page">
      <h1>احجز ميعاد</h1>
      <form ref={formRef} action={submitAction} className="form">
        <Field label="الاسم" name="name" error={errors.name}>
          {(control) => <input {...control} defaultValue={typed.name} autoComplete="name" />}
        </Field>
        <Field label="الموبايل" name="phone" error={errors.phone}>
          {(control) => <input {...control} defaultValue={typed.phone} type="tel" autoComplete="tel" dir="ltr" />}
        </Field>
        <Field label="الخدمة" name="service" error={errors.service}>
          {(control) => (
            <select {...control} key={typed.service} defaultValue={typed.service}>
              {services.map((service) => (
                <option key={service}>{service}</option>
              ))}
            </select>
          )}
        </Field>
        <Field label="الميعاد" name="time" error={errors.time}>
          {(control) => (
            <select {...control} key={typed.time} defaultValue={typed.time}>
              {times.map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          )}
        </Field>
        <Field label="ملحوظة" name="note" error={errors.note}>
          {(control) => <textarea {...control} rows={2} defaultValue={typed.note} />}
        </Field>
        <div className="tools">
          <SubmitButton name="intent" value="send" className="strong" pendingText="بيحجز…">
            احجز
          </SubmitButton>
          <SubmitButton name="intent" value="draft" pendingText="بيحفظ…">
            احفظ مسودة
          </SubmitButton>
        </div>
        <p role="status">{isPending ? '' : message}</p>
      </form>
    </main>
  )
}
//// booking-action.ts
import { saveDraft, sendBooking, services, times, type Errors, type Typed } from './api'

export type FormState = { typed: Typed; errors: Errors; message: string }

const empty: Typed = { name: '', phone: '', service: services[0], time: times[0], note: '' }
export const firstState: FormState = { typed: empty, errors: {}, message: '' }

function read(formData: FormData): Typed {
  const get = (name: keyof Typed) => String(formData.get(name) ?? '').trim()
  return { name: get('name'), phone: get('phone'), service: get('service'), time: get('time'), note: get('note') }
}

export async function bookingAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const typed = read(formData)
  try {
    if (formData.get('intent') === 'draft') {
      await saveDraft(typed)
      return { typed, errors: {}, message: 'المسودة اتحفظت. كمّلها وابعتها' }
    }
    const reply = await sendBooking(typed)
    if (!reply.ok) return { typed, errors: reply.errors, message: '' }
    return { ...firstState, message: 'اتحجز باسم ' + typed.name + '، ورقمك ' + reply.number }
    // هنا أي رمي = نت قاطع. في مشروعك افحص نوع الخطأ، وارمي الباقي للـ boundary
  } catch {
    return { typed, errors: {}, message: 'النت قطع. اللي كتبته مكانه، ابعت تاني' }
  }
}
//// Field.tsx
import { useId, type ReactNode } from 'react'

type Control = { id: string; name: string; 'aria-invalid': boolean; 'aria-describedby': string }
type FieldProps = { label: string; name: string; error?: string; children: (control: Control) => ReactNode }

export default function Field({ label, name, error, children }: FieldProps) {
  const id = useId()

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, name, 'aria-invalid': error !== undefined, 'aria-describedby': id + '-error' })}
      <span id={id + '-error'}>{error}</span>
    </div>
  )
}
//// SubmitButton.tsx
import type { ComponentProps, MouseEvent } from 'react'
import { useFormStatus } from 'react-dom'

type SubmitButtonProps = Omit<ComponentProps<'button'>, 'type' | 'onClick'> & { pendingText: string }

export default function SubmitButton({ pendingText, children, ...props }: SubmitButtonProps) {
  const { pending, data } = useFormStatus()
  const isMine = pending && data.get('intent') === props.value

  function handleClick(e: MouseEvent) {
    if (pending) e.preventDefault()
  }

  return (
    <button {...props} type="submit" aria-disabled={pending} onClick={handleClick}>
      {isMine ? pendingText : children}
    </button>
  )
}
//// api.ts helper
export const services = ['كشف', 'استشارة', 'متابعة']
export const times = ['5:00', '5:30', '6:00']

export type Typed = { name: string; phone: string; service: string; time: string; note: string }
export type Errors = Partial<Record<keyof Typed, string>>
export type Reply = { ok: true; number: number } | { ok: false; errors: Errors }

const taken = ['5:30']
let last = 40

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

/** السيرفر بيفحص كل حاجة بنفسه، كأن مفيش صفحة قبله */
export async function sendBooking(typed: Typed): Promise<Reply> {
  await wait(600)
  const errors: Errors = {}
  if (typed.name.trim().length < 3) errors.name = 'الاسم ٣ حروف على الأقل'
  if (!/^01\d{9}$/.test(typed.phone)) errors.phone = '11 رقم، وأوله 01'
  if (!services.includes(typed.service)) errors.service = 'اختار خدمة من القايمة'
  if (taken.includes(typed.time)) errors.time = 'ميعاد ' + typed.time + ' لسه متاخد. اختار غيره'
  if (Object.keys(errors).length > 0) return { ok: false, errors }
  last += 1
  return { ok: true, number: last }
}

/** المسودة ممكن تكون ناقصة، فمفيش فحص */
export async function saveDraft(typed: Typed): Promise<void> {
  await wait(300)
  console.log('مسودة عند السيرفر:', typed.name || '(من غير اسم)')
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
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.list li { display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; border: 1px solid #e2d6b8; border-radius: 12px; padding: 10px 14px; background: #faf6ec; }
.page [role='status'] { min-height: 26px; margin: 10px 0 0; color: #2f6b3a; font-weight: 700; }
.page [role='alert'] { min-height: 26px; margin: 10px 0 0; color: #b3261e; font-weight: 700; }
.page [aria-disabled='true'] { opacity: 0.6; cursor: progress; }
.form { display: grid; gap: 10px; }
.field { display: grid; gap: 4px; }
.field label { font-weight: 700; }
.field span { min-height: 22px; font-size: 14px; color: #b3261e; }
.page textarea { font: inherit; color: inherit; box-sizing: border-box; width: 100%; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; }
.page .field input, .page .field select { width: 100%; }
.page [aria-invalid='true'] { border-color: #b3261e; }
.tools { display: flex; flex-wrap: wrap; gap: 10px; }
~~~

**الاختبارات.** جهّز Vitest زي قسم ١ من درس «Vitest + Testing Library»:

~~~tsx src/App.test.tsx
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import * as api from './api'
import App from './App'

const send = vi.spyOn(api, 'sendBooking')
afterEach(() => send.mockClear())

const field = (name: string) => screen.getByLabelText(name)

async function fill(name: string, phone: string, time: string) {
  const user = userEvent.setup()
  render(<App />)
  await user.type(field('الاسم'), name)
  await user.type(field('الموبايل'), phone)
  await user.selectOptions(field('الميعاد'), time)
  return user
}

it('كل خطأ على خانته، والمؤشر على أول واحدة', async () => {
  const user = await fill('سل', '0100', '6:00')

  await user.click(screen.getByRole('button', { name: 'احجز' }))

  await waitFor(() => expect(field('الاسم')).toHaveAccessibleDescription('الاسم ٣ حروف على الأقل'))
  expect(field('الموبايل')).toHaveAccessibleDescription('11 رقم، وأوله 01')
  expect(field('الاسم')).toHaveFocus()
})

it('السيرفر رفض الميعاد: كل اللي اتكتب مكانه', async () => {
  const user = await fill('سلمى حسن', '01012345678', '5:30')

  await user.click(screen.getByRole('button', { name: 'احجز' }))

  await waitFor(() => expect(field('الميعاد')).toBeInvalid())
  expect(field('الاسم')).toHaveValue('سلمى حسن')
  expect(field('الميعاد')).toHaveValue('5:30')
})

it('نجح: رقم الحجز، والفورم فاضي، وطلب واحد من دوستين', async () => {
  const user = await fill('سلمى حسن', '01012345678', '6:00')

  await user.dblClick(screen.getByRole('button', { name: 'احجز' }))

  expect(await screen.findByText(/^اتحجز باسم سلمى حسن/)).toBeVisible()
  expect(field('الاسم')).toHaveValue('')
  expect(field('الميعاد')).toHaveValue('5:00')
  expect(send).toHaveBeenCalledTimes(1)
})

it('المسودة بتتحفظ ناقصة، ومبتتبعتش', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(field('الاسم'), 'من')

  await user.click(screen.getByRole('button', { name: 'احفظ مسودة' }))

  expect(await screen.findByText(/^المسودة اتحفظت/)).toBeVisible()
  expect(field('الاسم')).toHaveValue('من')
  expect(send).not.toHaveBeenCalled()
})
~~~

~~~powershell
npm test -- --run
~~~

لازم تشوف [[4 passed]].

**ليه كده:**

- **[[bookingAction]] في ملف لوحده:** دالة عادية بتاخد [[FormData]] وترجّع [[FormState]]. تتقري وتتختبر من غير الصفحة.
- **[[intent]] على الزرارين، و action واحدة:** المسودة والحجز بيشاركوا نفس الـ state، فرسالة واحدة وأخطاء واحدة. لو كل زرار له [[formAction]] و [[useActionState]] لوحده، هتقرر كل مرة تعرض أنهي.
- **[[data.get('intent')]] في [[SubmitButton]]:** «بيحفظ…» تظهر على الزرار اللي اتداس بس، والتاني يفضل كلامه.
- **[[key]] على الـ [[<select>]]:** من غيرها الـ reset بيرجّع «كشف» و 5:00، والإرسال الجاي يبعتهم.
- **الـ effect على [[errors]]:** كل رد بيعمل object جديد، فالمؤشر بيروح لأول خانة غلط حتى لو نفس الغلطة.
- **مفيش [[required]]:** الرسايل كلها من مكان واحد، السيرفر. لو عايزها للسرعة، زوّد [[formNoValidate]] على المسودة.

**الغلطات اللي هتقابلك:** [[errors]] من غير [[typed]]: الرسالة صح والفورم فاضي. و [[disabled]] على الزرارين: المؤشر بيضيع، والدوبل كليك مش محتاجها. و«ابعت تاني» بعد النت ما قطع: الحجز ممكن يكون اتسجل والرد بس هو اللي ضاع، فيتحجز مرتين. الحل رقم ثابت مع كل طلب، وده مشروع «ملاحظات بتستنى النت».

**اتجرّب.** ٤ من ٤. وفي Chrome: فاضي طلع خطأين والمؤشر في الاسم، و 5:30 سابت الخمس خانات زي ما هما والمؤشر على الميعاد، والمسودة كمان. وعلى 320 باسم من ٤٠ حرف من غير scroll.` },
        { lvl: "متوسط", dir: "visit-cost", t: R`حساب الزيارة: الرقم فورًا، والمبلغ من السيرفر`,
          what: R`٣ خدمات، وكل واحدة بـ + و −. السيرفر بيرد كل مرة بسرعة مختلفة، وبيرفض أكتر من ٣ من نفس الخدمة.
• العدد يتغير مع الدوسة.
• الإجمالي **من السيرفر بس**، لأن فيه خصم الصفحة متعرفهوش.
• ٣ دوسات سريعة يوصلوا بالترتيب.
• اللي اترفض يرجع لوحده، ومعاه رسالته.
• النت قطع؟ العدد يرجع ومعاه رسالة، والصفحة تفضل شغالة.
من درسي «useActionState» و«useOptimistic».`,
          done: R`+++ على «تنضيف»: 3 فورًا، وبعد أقل من ثانية 900. وواحدة «أشعة»: 990 مش 1100. والرابعة: بقت 4 لحظة، ورجعت 3. و ٤ اختبارات خضرا.`,
          ext: R`١٠ دوسات = ١٠ طلبات ورا بعض. ابعت آخر رقم بس لكل خدمة: [[AbortController]] ينفع هنا؟ فكّر في اللي السيرفر حفظه قبل الإلغاء.`,
          ready: R`السيرفر الوهمي:

~~~ts src/api.ts
export type Counts = Record<string, number>
export type Reply = { counts: Counts; total: number; error: string }

export const services = [
  { id: 'cleaning', name: 'تنضيف' },
  { id: 'filling', name: 'حشو' },
  { id: 'xray', name: 'أشعة' },
]

const prices: Counts = { cleaning: 300, filling: 450, xray: 200 }
const delays = [500, 250, 100]
let calls = 0
let saved: Counts = {}

/** السيرفر: ٣ من كل خدمة بالكتير، وخصم 10% لو الإجمالي 1000 أو أكتر */
export async function saveCount(id: string, count: number): Promise<Reply> {
  const ms = delays[calls % delays.length]
  calls += 1
  await new Promise((done) => setTimeout(done, ms))
  const isTooMany = count > 3
  if (!isTooMany) saved = { ...saved, [id]: count }
  const sum = Object.entries(saved).reduce((total, [key, n]) => total + prices[key] * n, 0)
  return { counts: saved, total: sum >= 1000 ? sum * 0.9 : sum, error: isTooMany ? '٣ في الزيارة بالكتير' : '' }
}

export function resetServer() {
  saved = {}
  calls = 0
}
~~~`,
          sol: R`**الشكل النهائي.** زوّد «تنضيف» ٤ مرات بسرعة:

~~~react 460 App.tsx
import { startTransition, useActionState, useOptimistic } from 'react'
import { saveCount, services, type Counts } from './api'
import Stepper from './Stepper'
import './App.css'

type Change = { id: string; count: number }
type Visit = { counts: Counts; total: number; errors: Record<string, string> }

async function changeAction(visit: Visit, { id, count }: Change): Promise<Visit> {
  try {
    const { counts, total, error } = await saveCount(id, count)
    return { counts, total, errors: { ...visit.errors, [id]: error && error + '. ' + count + ' مش هينفع' } }
  } catch {
    return { ...visit, errors: { ...visit.errors, [id]: 'النت قطع. جرّب تاني' } }
  }
}

export default function App() {
  const [visit, sendChange, isPending] = useActionState(changeAction, { counts: {}, total: 0, errors: {} })
  const [counts, showCount] = useOptimistic(visit.counts, (old, { id, count }: Change) => ({ ...old, [id]: count }))

  function handleChange(change: Change) {
    startTransition(() => {
      showCount(change)
      sendChange(change)
    })
  }

  return (
    <main className="page">
      <h1>حساب الزيارة</h1>
      <ul className="list">
        {services.map(({ id, name }) => (
          <li key={id}>
            <strong>{name}</strong>
            <Stepper label={name} count={counts[id] ?? 0} onChange={(count) => handleChange({ id, count })} />
            <p role="alert">{counts[id] === visit.counts[id] ? visit.errors[id] : ''}</p>
          </li>
        ))}
      </ul>
      <p role="status">{isPending ? 'بيحسب…' : 'الإجمالي: ' + visit.total + ' جنيه'}</p>
    </main>
  )
}
//// Stepper.tsx
type StepperProps = { label: string; count: number; onChange: (count: number) => void }

export default function Stepper({ label, count, onChange }: StepperProps) {
  return (
    <div className="stepper">
      <button
        type="button"
        aria-label={'نقّص ' + label}
        aria-disabled={count === 0}
        onClick={() => count > 0 && onChange(count - 1)}
      >
        −
      </button>
      <output aria-label={'عدد ' + label}>{count}</output>
      <button type="button" aria-label={'زوّد ' + label} onClick={() => onChange(count + 1)}>
        +
      </button>
    </div>
  )
}
//// api.ts helper
export type Counts = Record<string, number>
export type Reply = { counts: Counts; total: number; error: string }

export const services = [
  { id: 'cleaning', name: 'تنضيف' },
  { id: 'filling', name: 'حشو' },
  { id: 'xray', name: 'أشعة' },
]

const prices: Counts = { cleaning: 300, filling: 450, xray: 200 }
const delays = [500, 250, 100]
let calls = 0
let saved: Counts = {}

/** السيرفر: ٣ من كل خدمة بالكتير، وخصم 10% لو الإجمالي 1000 أو أكتر */
export async function saveCount(id: string, count: number): Promise<Reply> {
  const ms = delays[calls % delays.length]
  calls += 1
  await new Promise((done) => setTimeout(done, ms))
  const isTooMany = count > 3
  if (!isTooMany) saved = { ...saved, [id]: count }
  const sum = Object.entries(saved).reduce((total, [key, n]) => total + prices[key] * n, 0)
  return { counts: saved, total: sum >= 1000 ? sum * 0.9 : sum, error: isTooMany ? '٣ في الزيارة بالكتير' : '' }
}

export function resetServer() {
  saved = {}
  calls = 0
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
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.list li { display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; border: 1px solid #e2d6b8; border-radius: 12px; padding: 10px 14px; background: #faf6ec; }
.page [role='status'] { min-height: 26px; margin: 10px 0 0; color: #2f6b3a; font-weight: 700; }
.page [role='alert'] { min-height: 26px; margin: 10px 0 0; color: #b3261e; font-weight: 700; }
.page [aria-disabled='true'] { opacity: 0.6; cursor: progress; }
.stepper { display: flex; align-items: center; gap: 8px; margin-inline-start: auto; }
.stepper output { min-width: 28px; text-align: center; font-weight: 800; }
.stepper [aria-disabled='true'] { opacity: 0.45; cursor: not-allowed; }
.page .list [role='alert'] { flex-basis: 100%; min-height: 0; margin: 0; }
~~~

**الاختبارات:**

~~~tsx src/App.test.tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'
import * as api from './api'
import App from './App'

beforeEach(api.resetServer)

const plus = (name: string) => screen.getByRole('button', { name: 'زوّد ' + name })
const count = (name: string) => screen.getByLabelText('عدد ' + name)

it('الرقم مع الدوسة، والإجمالي من السيرفر بعد آخر رد', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.tripleClick(plus('تنضيف'))
  expect(count('تنضيف')).toHaveTextContent('3')
  expect(screen.getByText('بيحسب…')).toBeVisible()
  await user.click(plus('أشعة'))

  expect(await screen.findByText('الإجمالي: 990 جنيه', {}, { timeout: 3000 })).toBeVisible()
  expect(count('تنضيف')).toHaveTextContent('3')
})

it('الرابعة اترفضت: الرقم رجع 3، والرسالة تحت الخدمة', async () => {
  const user = userEvent.setup()
  render(<App />)

  for (let i = 0; i < 4; i++) await user.click(plus('حشو'))
  expect(count('حشو')).toHaveTextContent('4')

  expect(await screen.findByText('الإجمالي: 1215 جنيه', {}, { timeout: 3000 })).toBeVisible()
  expect(count('حشو')).toHaveTextContent('3')
  expect(screen.getByText(/^٣ في الزيارة بالكتير/)).toBeVisible()
})

it('من 0 مينفعش تنقّص', async () => {
  const user = userEvent.setup()
  render(<App />)

  await user.click(screen.getByRole('button', { name: 'نقّص أشعة' }))

  expect(count('أشعة')).toHaveTextContent('0')
  expect(screen.getByText('الإجمالي: 0 جنيه')).toBeVisible()
})

it('النت قطع: الرقم رجع، والصفحة شغالة', async () => {
  const user = userEvent.setup()
  vi.spyOn(api, 'saveCount').mockRejectedValueOnce(new Error('offline'))
  render(<App />)

  await user.click(plus('أشعة'))
  expect(await screen.findByText('النت قطع. جرّب تاني')).toBeVisible()
  expect(count('أشعة')).toHaveTextContent('0')

  await user.click(plus('أشعة'))
  expect(await screen.findByText('الإجمالي: 200 جنيه', {}, { timeout: 3000 })).toBeVisible()
  expect(screen.queryByText('النت قطع. جرّب تاني')).toBeNull()
})
~~~

لازم تشوف [[4 passed]].

**ليه كده:**

- **الطابور من [[useActionState]]:** الطلب التاني بيبدأ بعد رد الأول، فالسيرفر عمره ما يستلم 3 قبل 2. ولو رد 2 اتأخر، مش هيكتب فوق 3.
- **[[showCount]] و [[sendChange]] في نفس اللفّة:** الأولى للشاشة، والتانية للطابور.
- **الـ reducer في [[useOptimistic]]:** خدمتين بيتغيروا ورا بعض، وكل تعديل بيتحط فوق آخر حقيقي.
- **الإجمالي مش متفائل:** لو حسبناه هنا كنا هنقول 1100، والسيرفر عنده خصم. «بيحسب…» أصدق.
- **[[errors]] لكل خدمة:** نجاح «أشعة» ميمسحش رسالة «تنضيف».
- **[[try/catch]] جوه [[changeAction]]:** من غيرها، طلب واحد فشل = الصفحة كلها اختفت، لأن مفيش boundary. وباقي الطابور بيكمّل.
- **[[counts[id] === visit.counts[id]]]:** المؤقت غير الحقيقي؟ يبقى لسه مستني، والرسالة القديمة تستخبى.
- **[[aria-disabled]] على −:** الزرار وصل 0 والمؤشر لسه عليه.

**الغلطات اللي هتقابلك:** [[useTransition]] لكل دوسة من غير طابور: الردود بتتلخبط. وتبعت «زوّد واحد» بدل الرقم: طلب اتكرر = عدد غلط.

**اتجرّب.** ٤ من ٤. وفي Chrome: ٣ دوسات، والعدد 3 فورًا، والإجمالي 900 بعد 0.9 ثانية. والرابعة رجعت 3 بالرسالة، ومرة كمان: الرسالة اختفت مع الدوسة ورجعت. و− شالتها.` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: طابور بيسبق السيرفر، وسيرفر بيضيّع الرد`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. لحد دلوقتي طابور الاستقبال بيتغيّر عندك بس. المرة دي «احجز» و«أجّل» و«الغي» بيتبعتوا لسيرفر بطيء، وكل رابع رد منه بيضيع.
• **السيرفر انت اللي بتكتبه،** في [[src/server.ts]]: بياخد إضافة أو تأجيل أو إلغاء، وبيرد بعد 600ms. بينفّذ الأول، وبعدها كل رابع رد يضيع، من أي نوع. نفس الحجز لو اتبعت تاني ياخد نفس الرقم، وعملية من يوم خلص تترفض.
• **الشاشة متستناش:** التغيير يظهر مع الدوسة، في الطابور وفي عدد التاب سوا.
• **اللي لسه متأكدش باين:** سطر متقطّع، والحجز الجديد من غير رقم لحد ما السيرفر يدّيه واحد.
• **الرد ضاع؟** الملغي والمتأجل يرجعوا مكانهم، ورسالة في نفس السطر. والحجز الجديد سطره يفضل مكانه بين اللي قبله واللي بعده، ومعاه «ابعت».
• **بالترتيب:** تأجيلين ورا بعض يوصلوا ورا بعض، مهما كان الرد بطيء.
• **الصفحة ثابتة والمؤشر مكانه:** ولا سطر يطول أو يقصر لما الرد يوصل.
• **الزائر بيشوف المؤكد بس:** «قدّامك كام» في الموقع مبيتغيرش قبل السيرفر.`,
          done: R`اعمل refresh وافتح شاشة الاستقبال. احجز لطارق: سطره ظهر بـ «#…»، وبعدها خد 27. الغي كريم، وأجّل سلمى. احجز لمنى: ده الطلب الرابع، فسطرها فضل من غير رقم، ومكتوب «مفيش رد على الحجز». دوس «ابعت»: خدت 28. أجّل سلمى مرتين ورا بعض بـ Enter: بقت الأخيرة، والمؤشر لسه على زرارها. والغي هبة: اختفت، وبعد لحظة رجعت مكانها ومعاها «مفيش رد على الإلغاء». الغيها تاني: مشيت. دلوقتي احجز لأي حد وابدأ يوم جديد قبل ما الرد يوصل: اليوم فاضي، وفاضل فاضي. و [[npm run check]] أخضر.`,
          ext: R`«وصل» و«عدّل» لسه عندك بس. ابعتهم بنفس [[run]]: نوعين جداد في [[Op]]، وسطرين في [[applyOp]]. وجرّب حالة: «وصل» ردها ضاع، وصاحبها اتنادى خلاص. الرسالة تتكتب فين؟ أو علامة على تاب الفرع لو فيه رد ضاع وانت في فرع تاني: [[view]] بترجّع [[lost]] جاهزة، والتاب عرضه ميتغيرش.`,
          ready: R`الأول branch للشغل:

~~~powershell
git switch -c desk-ops
~~~

الـ CSS جاهز. السطور دي في آخر الملف بعد سطر فاضي، والباقي زي ما هو:

~~~css src/App.css (في الآخر، بعد سطر فاضي)
.queue b, .visit b { min-width: 34px; }
.queue small { min-height: 1.6em; white-space: nowrap; }
.queue .error { color: #b3261e; text-align: start; }
.queue .button { min-width: 66px; }
.filters [role='status'] { min-width: 230px; text-align: end; }
.queue .unsaved, .visit.unsaved { border: 1px dashed var(--clay); }
~~~

وبعدها نافذتين terminal في فولدر [[dork]]، وسيبهم شغالين:

~~~powershell
npm run api
~~~

~~~powershell
npm run dev
~~~

الموقع زي ما كان، بس سطور الطابور أطول شوية: آخر سطر جوه كل واحد محجوز لرسالة. الشاشة شغالة بعد كل خطوة، والجديد كله بيظهر في آخر قسم ٥.`,
          sol: R`**الشكل النهائي.** دوس «شاشة الاستقبال»، والغي وأجّل واحجز بسرعة. كل رابع رد بيضيع. الصندوق مفيهوش سيرفر مواعيد، فالبحث والشات بديل:

~~~reactview 900 App.tsx
import { useState } from 'react'
import Footer from './components/Footer'
import Header, { type Page } from './components/Header'
import Landing from './components/Landing'
import Reception from './components/Reception'
import StatesPage from './components/StatesPage'
import UiPage from './components/UiPage'
import { firstDesks, type DeskData } from './queue'
import './ui/ui.css'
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
          <Reception isShown={page === 'desk'} desks={desks} onDeskChange={handleDeskChange} />
        </div>
        {page === 'states' && <StatesPage />}
        {page === 'ui' && <UiPage />}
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
import { useRef, useState } from 'react'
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
}

export default function Desk(props: DeskProps) {
  const { branchId, services, hours, saved, desk, sending, lost, onChange, onRun } = props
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

export default function Footer({ onOpen }: { onOpen: (page: Page) => void }) {
  return (
    <footer className="bottom">
      <p>دورك مشروع تعليمي. العيادات والصالونات والأسعار هنا مخترعة.</p>
      <Button onClick={() => onOpen('states')}>حالات الفورم</Button>{' '}
      <Button onClick={() => onOpen('ui')}>معرض المكونات</Button>
    </footer>
  )
}
//// components/Header.tsx
import Button from '../ui/Button'
import Logo from './Logo'

export type Page = 'site' | 'desk' | 'states' | 'ui'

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
        <Button onClick={() => onOpen(isSite ? 'desk' : 'site')}>{isSite ? 'شاشة الاستقبال' : 'ارجع للموقع'}</Button>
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
              />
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

type Props = { title: string; children: ReactNode }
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
    this.setState(({ tries }) => ({ hasError: false, tries: tries + 1 }))
  }

  render() {
    const { title, children } = this.props
    const { hasError, tries } = this.state

    return (
      <div ref={this.boxRef} className="boundary" tabIndex={-1}>
        {hasError ? (
          <div className="broken">
            <p role="alert">
              «{title}» وقف. باقي الصفحة شغال.{tries > 0 && ' محاولات فشلت: ' + tries}
            </p>
            <Button onClick={this.handleRetry}>حاول تاني</Button>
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

## ١. العملية ليها شكل

**المشكلة:** «الغي» كانت سطر [[filter]] على الطابور. دلوقتي نفس الإلغاء هيتعمل ٣ مرات: على الشاشة قبل الرد، وعلى السيرفر، وعلى الطابور الحقيقي بعد الرد. فلازم يبقى حاجة تتبعت وتتخزن، مش سطر جوه handler.

الأول الطابور نفسه محتاج ٥ حاجات:

~~~ts src/queue.ts (اللي اتغير)
// في type Booking، مكان سطر number
  id?: string // للي اتحجز من الاستقبال: سطره بيظهر قبل ما رقمه يوصل
  number: number // 0: السيرفر لسه مردّش برقم
  ahead?: (string | number)[] // مين كان قدّامه على الشاشة ساعة ما اتحجز

// فوق تعليق «اللي جوه الأول»، وبعده سطر فاضي
export function rowKey({ id, number }: Booking) {
  return id ?? number
}

// مكان callNext كلها
// من غير رقم: أول واحد وصل
export function callNext(desk: DeskData, number = desk.queue.find((b) => b.hasArrived)?.number): DeskData {
  const next = desk.queue.find((b) => b.number === number)
  if (!next) return desk
  return { ...desk, current: next, queue: desk.queue.filter((b) => b !== next) }
}

// تحت delay، بعد سطر فاضي
// «بعد 26»، مش «خطوة لتحت»: لو اتطبقت مرتين، نفس النتيجة
export function placeAfter(queue: Booking[], number: number, after: number) {
  const booking = queue.find((b) => b.number === number)
  if (!booking || !queue.some((b) => b.number === after)) return queue // واحد منهم مشي
  return queue.filter((b) => b !== booking).flatMap((b) => (b.number === after ? [b, booking] : [b]))
}
~~~

- **[[id]] من عندنا، والرقم من السيرفر:** الحجز بيظهر قبل ما يبقى له رقم، و React محتاجة [[key]] من أول رسمة. الـ [[id]] بيفضل في الحجز بعد ما الرقم يوصل، فالسطر هو هو، والمؤشر اللي عليه مبيضيعش.
- **[[id]] مش إجباري:** حجوزات الموقع والبيانات الأولى بتيجي برقمها، والرقم مفتاح كفاية.
- **[[ahead]]:** مين كان قدّامه على الشاشة. لو رده ضاع واللي بعده اتسجّل، دي اللي بترجّعه مكانه.
- **[[placeAfter]] بدل [[delay]]:** «انزل خطوة» بتعتمد على مكانك ساعتها. اتبعتت مرتين؟ نزل خطوتين. «بعد 26» نتيجة، مش حركة: مرة أو عشرة، نفس المكان. [[delay]] هتتمسح في قسم ٥، لما محدش يبقى بيستعملها.
- **[[callNext]] بقت تاخد رقم:** هتعرف ليه في قسم ٥.

~~~ts src/ops.ts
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
~~~

- **الاسم [[booking]] بعد الـ [[&]]:** كل عملية معاها فرعها ويومها وحجزها، و [[after]] للتأجيل بس.
- **الإضافة مش «في الآخر»:** قدّام أول واحد مكنش في [[ahead]]، يعني أول واحد جه بعده. ليه مش «بعد هبة»؟ هبة ممكن تتلغي أو تتأجل قبل «ابعت»، ومكانه يضيع معاها.
- **[[day]]:** بعت حجز، وبدأت يوم جديد، والرد وصل. من غير الشرط ده طارق بتاع امبارح يدخل طابور النهارده.
- **[[isSameRow]] بتسأل عن الفرع واليوم:** بعد يوم جديد في فرعين، الاتنين عندهم رقم 1.

## ٢. السيرفر اللي بيضيّع الرد

~~~ts src/server.ts (اللي اتغير)
// تحت import بتاع Draft
import type { Op } from './ops'

// في آخر الملف، بعد سطر فاضي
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
~~~

- **[[isLost]] بعد الشغل، مش قبله:** السيرفر حجز فعلًا، والرد هو اللي وقع. ده أصعب نوع، لأن الشاشة **متقدرش تعرف** الشغل اتعمل ولا لأ. عشان كده الرسالة «مفيش رد»، مش «اترفض».
- **[[numbers[id] ??=]]:** نفس الحجز اتبعت تاني؟ نفس الرقم. من غيرها «ابعت» كانت هتاخد لمنى رقمين، وواحد فيهم هيفضل محجوز لحد مش موجود.
- **«اليوم ده خلص» قبل أي شغل:** عملية كانت مستنية دورها، واليوم اتغيّر. من غير الشرط كانت تاخد رقم 1 من اليوم الجديد.
- **عدّاد، مش [[Math.random]]:** الرابع دايمًا، فتقدر تجرّب الحالة وانت قاصد، والاختبار يعيدها.

**شغّل وشوف:** نفس الشاشة. محدش بينادي [[sendOp]] لسه.

## ٣. قايمة اللي في السكة

~~~ts src/useDeskOps.ts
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
~~~

- **[[useActionState]] بتعمل حاجتين:** بتشغّل العمليات **ورا بعض**، والـ state بتاعتها هي الردود اللي ضاعت. تأجيل سلمى مرتين؟ التاني مبيتبعتش قبل ما الأول يخلص، فميقدرش يسبقه.
- **[[useOptimistic]] شايلة العمليات، مش الطابور:** القايمة دي لوحدها بتقول الشاشة شكلها إيه ([[reduce]])، ومين سطره متقطّع، وفيه حاجة بتتسجّل ولا لأ. ولما الكل يخلص بترجع [[nothing]] لوحدها.
- **«وصل» والرد في السكة:** بتغيّر الطابور الحقيقي على طول، والعمليات بتتحط فوقه من جديد مع كل رسمة. عشان كده [[applyOp]] بتشتغل على الطابور اللي ييجي لها، مش على نسخة محفوظة.
- **[[try/catch]] جوه الـ action:** لو رمت، الخطأ بيطلع عند [[Reception]]، والـ [[ErrorBoundary]] بتاعتنا جواها مش فوقها. جرّبناها: الصفحة كلها فضيت.
- **[[startTransition]] بعد [[await]]:** الطابور الحقيقي يتغير، والمتقطّع يختفي، في نفس الرسمة. من غيرها طارق يظهر مرتين.
- **[[lost]] من غير اللي بيتبعت تاني:** الرسالة القديمة تختفي مع الدوسة، ولو ضاع تاني تظهر من جديد، وقارئ الشاشة يقولها.

**ليه مش زي ردود الشات؟** هناك [[Chat]] بتعمل نفس الفكرة بـ [[useState]]: كل رد لوحده، ومفيش بينهم ترتيب، فكل واحد يظهر أول ما يخلص. هنا الترتيب هو الطابور نفسه. 

**والتمن: مفيش رد بيوصل للطابور الحقيقي قبل آخر عملية شغالة.** React بتخلّص الـ actions الشغالة سوا، والوثائق بتقول إن ده ممكن يتغيّر (درس «async transitions»، «مين بيستنى مين؟»). يعني هنا:

- ٤ حجوزات ورا بعض: أرقامهم بتظهر سوا، بعد 2.5 ثانية.
- الفرعين طابور عمليات واحد: صالون ورد بيستنى عيادة النخيل، و«قدّامك» في الموقع بتستناهم.
- طلب مردّش خالص؟ اللي بعده مبيتبعتش، والردود اللي **قبله** كمان متظهرش، مع إن السيرفر سجّلها. هنا كل طلب ليه رد أو خطأ بعد 600ms، والسيرفر الحقيقي محتاج مهلة (آخر قسم).

لو الرقم لازم يوصل في لحظته، ارجع لطريقة الشات.

**وليه الفورم لسه [[onSubmit]]؟** [[<form action>]] كانت هتستنى الرد وبعدها تفضّي الخانات، والموظف بيكتب اللي بعده. هنا بتفضى مع الدوسة، ولو الرد ضاع الاسم موجود في السطر.

**وحجز الموقع زي ما هو:** الزائر جاي عشان رقمه، فمفيش حاجة تتعرض قبل الرد. [[isSending]] هناك هي الصح.

## ٤. السطر، والكارت

~~~tsx src/components/BookingRow.tsx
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
~~~

- **«ابعت» بتبعت نفس العملية اللي ردها ضاع:** حجز أو إلغاء، واسم الزرار لقارئ الشاشة بيقول أنهي. لو كانت بتحجز دايمًا، «مفيش رد على الإلغاء» وجنبها «ابعت» كانت هتحجز لواحد مشي.
- **مكان «عدّل»، بنفس الـ [[<Button>]]:** React بتغيّر كلامه بس، فالمؤشر مكانه بعد الرد. وليه مش مكان «وصل»؟ دوسة تانية متأخرة كانت هتعلّم إنه وصل. هنا بتفتح رسالة تتقفل.
- **الرسالة مكان الموبايل:** السطر ده محجوز في الـ CSS حتى لو فاضي. لو الرسالة زوّدت سطر، كل اللي تحت هيتزحلق وانت بتدوس. الرقم لسه في «عدّل»، والرسالة بتمشي مع أول تأجيل أو إلغاء.
- **«وصل» و«أجّل» و«عدّل» مقفولين من غير رقم،** لأن السيرفر بيعرف الحجز بيه. و«الغي» لأ: صاحب الحجز مشي قبل الرد؟ لازم السيرفر يعرف، يمكن الحجز وصله.

TypeScript هيعترض على [[Desk]] لحد قسم ٥، وعلى اختبار السطر واختبار الطابور لحد قسم ٦. وفي اللوحة، حجز من غير رقم أو بيتلغي ميتنقلش. الملفين دول ورا بعض، وهيعترض على [[DayBoard]] لحد التاني:

~~~tsx src/components/VisitCard.tsx (اللي اتغير)
// في type VisitCardProps، تحت isInside
  isUnsaved: boolean // من غير رقم، أو بيتلغي

// مكان سطر export default function
export default function VisitCard(props: VisitCardProps) {
  const { booking, isInside, isUnsaved, isMoving, onDragStart, onDragEnd, onPick } = props

// مكان className و draggable
      className={'visit' + (isMoving ? ' moving' : '') + (isUnsaved ? ' unsaved' : '')}
      draggable={!isInside && !isUnsaved}

// مكان سطر <b>
      <b>#{number === 0 ? '…' : number}</b>

// في <Button>، فوق onClick
          isBlocked={isUnsaved}
~~~

~~~tsx src/components/DayBoard.tsx (اللي اتغير)
// مكان import بتاع queue
import { lineOf, rowKey, type Booking, type DeskData } from '../queue'

// في type DayBoardProps، تحت desk
  held?: Booking[] // بيتلغوا: ساعتهم لسه محجوزة، ومبيتنقلوش

// مكان سطر export default function
export default function DayBoard({ branchId, hours, desk, held = [], onChange }: DayBoardProps) {

// مكان سطر const booking
  const booking = desk.queue.find((b) => b.number === picked?.number && !held.includes(b))

// في <VisitCard>، مكان key
                    key={rowKey(b)}

// في <VisitCard>، تحت isInside
                    isUnsaved={b.number === 0 || held.includes(b)}
~~~

## ٥. التوصيل

[[Reception]] الأول. الـ hook هنا مش في [[Desk]]، عشان عدد التاب ورسالة «يوم جديد» يقولوا نفس رقم الطابور:

~~~tsx src/components/Reception.tsx
import { useState } from 'react'
import { hoursOf } from '../board'
import { branches, deskServices } from '../data'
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
              />
            </ErrorBoundary>
          </TabPanel>
        ))}
      </Tabs>

      {hasSlotsServer && <Chat branchId={openBranch.id} branchName={openBranch.name} isShown={isShown} />}

      <BranchNotes branchId={openBranch.id} name={openBranch.name} />
    </div>
  )
}
~~~

TypeScript هيعترض هنا كمان، لحد الملف اللي تحت. وبعدها [[Desk]]، الملف كله. الجديد: الـ props، والسطور اللي تحت [[shown]]، والـ handlers، والطابور نفسه:

~~~tsx src/components/Desk.tsx
import { useRef, useState } from 'react'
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
}

export default function Desk(props: DeskProps) {
  const { branchId, services, hours, saved, desk, sending, lost, onChange, onRun } = props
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
~~~

- **[[callNext(old, arrived[0].number)]]:** أجّلت سلمى، فكريم بقى الأول على **الشاشة**. في الطابور الحقيقي سلمى لسه الأولى، لأن الرد موصلش. «نادي أول واحد» كانت هتنده سلمى، والشاشة بتقول كريم. فبنبعت الرقم اللي الموظف شايفه.
- **[[unsent]] باين ومبيتعدّش:** حجز رده ضاع، ومحدش يعرف هو اتسجّل ولا لأ. [[all]] بتحطه مكانه بنفس [[applyOp]]، وهو باين في كل القوايم عشان ميتنسيش ورا فلتر. و«يوم جديد» بيمسحه، والرسالة هناك مبتعدّوش هي كمان.
- **المؤشر بعد «ابعت»:** السطر بيمشي في حالتين: الإلغاء اتبعت، أو القايمة على «وصلوا» والحجز رجع للطابور. فالمؤشر يروح على العدد، بعد ما [[flushSync]] تكتب فيه الجديد.
- **[[held]]:** سلمى بتتلغي وميعادها ١٠. لو اللوحة فضّت ١٠ على طول وحطيت كريم فيها، والإلغاء ردّه ضاع، يبقى فيه اتنين في نفس الساعة. الميعاد بيفضى لما السيرفر يوافق، ولحد ساعتها كارتها متقطّع و«انقل» مقفولة.
- **[[flushSync]] لسه شغالة:** تغيير [[useOptimistic]] بيترسم زي أي دوسة، مش زي transition. ومن غيرها في [[handleCancel]] المؤشر بيضيع: الرسالة لسه مفتوحة ساعة [[focus()]]، والمتصفح مبينقلش المؤشر وراها.
- **[[canDelay]] بتبص على اللي بعده:** ملوش رقم؟ «بعد مين» ملهاش إجابة.

دلوقتي محدش بينادي [[delay]]: امسحها هي والسطر الفاضي اللي بعدها من [[src/queue.ts]].

**شغّل وشوف:** اعمل اللي في «خلصت لما» كله.

## ٦. الاختبارات

العمليات من غير صفحة:

~~~ts src/ops.test.ts
import { expect, it } from 'vitest'
import { applyOp, isSameRow, type Op } from './ops'
import type { Booking, DeskData } from './queue'

function person(number: number, id?: string): Booking {
  return { id, number, service: 'كشف', hour: null, hasArrived: false, patient: { name: 'رقم ' + number, phone: '' } }
}

const at = { branchId: 'nakheel', day: 2 }
const desk: DeskData = { day: 2, current: null, queue: [person(4), person(5), person(6)] }
const numbers = (d: DeskData) => d.queue.map((b) => b.number)

it('إضافة وتأجيل وإلغاء ورا بعض، والأصل زي ما هو', () => {
  const ops: Op[] = [
    { ...at, type: 'booked', booking: person(0, 'a') },
    { ...at, type: 'delayed', booking: person(4), after: 6 },
    { ...at, type: 'canceled', booking: person(5) },
  ]

  expect(numbers(ops.reduce(applyOp, desk))).toEqual([6, 4, 0])
  expect(numbers(desk)).toEqual([4, 5, 6])
})

it('حجز اتقبل متأخر: قدّام أول واحد جه بعده، مهما حصل للي قبله', () => {
  const add = (queue: Booking[], ahead: number[]) =>
    numbers(applyOp({ ...desk, queue }, { ...at, type: 'booked', booking: { ...person(7, 'a'), ahead } }))

  expect(add([person(5), person(6), person(8)], [5, 6])).toEqual([5, 6, 7, 8])
  expect(add([person(5), person(8)], [5, 6])).toEqual([5, 7, 8]) // 6 اتلغت
  expect(add([person(5), person(8), person(6)], [5, 6])).toEqual([5, 7, 8, 6]) // 6 اتأجلت بعد 8
  expect(add([person(8)], [])).toEqual([7, 8]) // كان أول واحد في اليوم
  expect(add([person(5)], [5])).toEqual([5, 7])
})

it('حجزين من غير رقم: الإلغاء بيشيل بتاعه بالـ id', () => {
  const two = { ...desk, queue: [person(0, 'a'), person(0, 'b')] }

  expect(applyOp(two, { ...at, type: 'canceled', booking: person(0, 'a') }).queue).toEqual([person(0, 'b')])
})

it('أول تأجيل رده ضاع والتاني اتقبل: مكانه زي ما الشاشة قالت', () => {
  expect(numbers(applyOp(desk, { ...at, type: 'delayed', booking: person(4), after: 6 }))).toEqual([5, 6, 4])
})

it('رد وصل بعد يوم جديد: نفس الـ desk', () => {
  const old = { branchId: 'nakheel', day: 1 }

  expect(applyOp(desk, { ...old, type: 'booked', booking: person(7, 'a') })).toBe(desk)
  expect(applyOp(desk, { ...old, type: 'canceled', booking: person(4) })).toBe(desk)
})

it('نفس الرقم في فرع تاني أو يوم تاني: مش نفس السطر', () => {
  const op: Op = { ...at, type: 'canceled', booking: person(4) }

  expect(isSameRow(op, { ...op, type: 'delayed', after: 5 })).toBe(true)
  expect(isSameRow(op, { ...op, branchId: 'ward' })).toBe(false)
  expect(isSameRow(op, { ...op, day: 3 })).toBe(false)
  expect(isSameRow(op, { ...op, booking: person(5) })).toBe(false)
})
~~~

والسيرفر. العدّاد عايش طول الملف، فاختبار واحد بيعدّ ٩ طلبات:

~~~ts src/server.test.ts
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { Op } from './ops'
import { restartNumbers, sendOp } from './server'

beforeEach(() => void vi.useFakeTimers())
afterEach(() => void vi.useRealTimers())

// اختبار واحد عن قصد: عدّاد الطلبات عايش طول الملف
it('كل رابع رد بيضيع، والحجز اللي اتبعت تاني بياخد رقمه القديم', async () => {
  const patient = { name: 'منة', phone: '' }
  const op = (type: 'booked' | 'canceled', id: string, day = 0): Op => ({
    ...{ type, branchId: 'ward', day },
    booking: { id, number: 0, service: 'صبغة', hour: null, hasArrived: false, patient },
  })
  async function send(o: Op) {
    const answer = sendOp(o).then(
      (booking) => booking.number,
      (error: Error) => error.message,
    )
    await vi.runAllTimersAsync()
    return answer
  }

  expect(await send(op('booked', 'a'))).toBe(13)
  expect(await send(op('canceled', 'a'))).toBe(13)
  expect(await send(op('booked', 'b'))).toBe(14)
  expect(await send(op('booked', 'c'))).toBe('الرد ضاع')
  expect(await send(op('booked', 'f'))).toBe(16) // 15 اتحجز لـ c، مع إن رده ضاع
  expect(await send(op('booked', 'c'))).toBe(15)

  restartNumbers('ward')
  expect(await send(op('booked', 'd'))).toBe('اليوم ده خلص')
  expect(await send(op('booked', 'e', 1))).toBe('الرد ضاع')
  expect(await send(op('booked', 'd', 1))).toBe(2)
})
~~~

النسخة البسيطة من [[<dialog>]] اللي عندك كانت بتسيب المؤشر يروح ورا رسالة مفتوحة، والمتصفح لأ. فاختبار «المؤشر على العدد» كان أخضر حتى من غير [[flushSync]]:

~~~ts src/test/setup.ts (اللي اتغير)
// مكان التعليق اللي فوق showModal
// jsdom 31 مفيهاش الاتنين دول: الشكل البسيط منهم. Esc ورجوع المؤشر شغل المتصفح

// فوق afterEach، وبعده سطر فاضي
// رسالة مفتوحة؟ المتصفح مبينقلش المؤشر على حاجة وراها
const { focus } = HTMLElement.prototype
HTMLElement.prototype.focus = function (options) {
  const dialog = [...document.querySelectorAll('dialog')].find((d) => d.open)
  if (!dialog || dialog.contains(this)) focus.call(this, options)
}
~~~

وأهم ملف: سيرفر بيرد لما الاختبار يقول، فتقدر تبص على الشاشة **قبل** الرد. و [[<output>]] بتوري الطابور الحقيقي:

~~~tsx src/useDeskOps.test.tsx
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { beforeEach, expect, it, vi } from 'vitest'
import { openChat } from './chat'
import Reception from './components/Reception'
import type { Op } from './ops'
import { firstDesks, type Booking, type DeskData } from './queue'

vi.mock('./chat')

beforeEach(() => {
  vi.mocked(openChat).mockReturnValue(() => {})
})

// سيرفر بيستنى: الرد بيوصل لما الاختبار يقول، ومش قبل كده
function show(first: Record<string, DeskData> = firstDesks) {
  const asked: { op: Op; resolve: (booking: Booking) => void; reject: () => void }[] = []
  const send = (op: Op) => new Promise<Booking>((resolve, reject) => void asked.push({ op, resolve, reject }))

  function Page() {
    const [desks, setDesks] = useState(first)
    const change = (id: string, update: (desk: DeskData) => DeskData) =>
      setDesks((all) => ({ ...all, [id]: update(all[id]) }))
    return (
      <>
        <Reception isShown desks={desks} onDeskChange={change} send={send} />
        <output>{desks.nakheel.queue.map((b) => b.number).join()}</output>
      </>
    )
  }
  render(<Page />)

  const last = () => asked[asked.length - 1]
  return {
    asked,
    accept: (number = 0) =>
      act(async () => last().resolve({ ...last().op.booking, number: number || last().op.booking.number })),
    lose: () => act(async () => last().reject()),
  }
}

const saved = () => screen.getByText((_, el) => el?.tagName === 'OUTPUT').textContent
const button = (name: string) => screen.getByRole('button', { name })
const items = () => screen.getAllByRole('listitem')
const rows = () => items().map((li) => within(li).getByText(/^#/).textContent)
const count = () => within(screen.getByRole('tabpanel')).getByText(/^في الطابور/)
const cards = (draggable: boolean) => screen.queryAllByText((_, el) => el?.getAttribute('draggable') === $__bt$__{draggable}$__bt)
const hour = (title: string) => screen.getByRole('row', { name: new RegExp('^' + title) })
const openTab = (name: string) => screen.getByRole('tab', { name: new RegExp('^' + name) })

const names = () => items().map((li) => within(li).getByText((_, el) => el?.tagName === 'BDI').textContent)
const book = (name: string) => userEvent.type(screen.getByRole('textbox', { name: 'الاسم' }), name + '{Enter}')

async function cancel(name: string) {
  await userEvent.click(button('الغي ' + name))
  await userEvent.click(button('الغي الحجز'))
}

it('إضافة: السطر والعدد قبل الرد، والرقم بعده في نفس السطر', async () => {
  const { accept } = show()

  await book('طارق')
  expect(rows()).toEqual(['#24', '#25', '#26', '#…'])
  expect(count()).toHaveTextContent('في الطابور: 4 أفراد، وبيتسجّل…')
  expect(openTab('عيادة النخيل')).toHaveTextContent('(4)')
  expect(hour('من غير ميعاد')).toHaveTextContent('#…طارق')
  expect(button('انقل طارق')).toHaveAttribute('aria-disabled', 'true')
  expect(cards(false).map((el) => el.className)).toEqual(['visit unsaved'])
  expect(button('أجّل هبة')).toHaveAttribute('aria-disabled', 'true') // اللي بعدها لسه ملوش رقم
  expect(saved()).toBe('24,25,26')

  await userEvent.click(button('وصل طارق'))
  expect(button('وصل طارق')).toHaveAttribute('aria-pressed', 'false')
  await accept(31)

  expect(rows()).toEqual(['#24', '#25', '#26', '#31'])
  expect(count()).toHaveTextContent(/^في الطابور: 4 أفراد$/)
  expect(button('وصل طارق')).toHaveFocus()
  expect(saved()).toBe('24,25,26,31')
})

it('حجزين ورا بعض: الاتنين باينين، ورد الأول مبيكررش صاحبه', async () => {
  const { asked, accept } = show()
  await book('طارق')
  await book('منى')
  expect(rows()).toEqual(['#24', '#25', '#26', '#…', '#…'])

  await userEvent.click(button('انقل طارق'))
  await accept(27)
  expect(rows()).toEqual(['#24', '#25', '#26', '#…', '#…']) // الأرقام بتظهر سوا، بعد آخر رد
  expect(asked[1].op.booking.id).not.toBe(asked[0].op.booking.id)
  await accept(28)
  expect(rows()).toEqual(['#24', '#25', '#26', '#27', '#28'])
  expect(button('انقل طارق')).toHaveFocus() // نفس الكارت، بعد ما خد رقمه
})

it('رد الإلغاء ضاع: السطر بيرجع مكانه برسالة، والمحاولة التانية بتمسحها من أول الدوسة', async () => {
  const { accept, lose } = show()

  await cancel('كريم')
  expect(rows()).toEqual(['#24', '#26'])
  expect(count()).toHaveFocus()
  expect(count()).toHaveTextContent('في الطابور: اتنين، وبيتسجّل…')
  await lose()
  expect(rows()).toEqual(['#24', '#25', '#26'])
  expect(within(items()[1]).getByRole('alert')).toHaveTextContent('مفيش رد على الإلغاء')
  expect(count()).toHaveTextContent(/^في الطابور: 3 أفراد$/)
  expect(count()).toHaveFocus()

  await userEvent.click(button('أجّل كريم'))
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  await lose()
  expect(screen.getByRole('alert')).toHaveTextContent('مفيش رد على التأجيل')

  await cancel('كريم')
  await accept()
  expect(rows()).toEqual(['#24', '#26'])
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(saved()).toBe('24,26')
})

it('رد الحجز ضاع: السطر مكانه من غير رقم، وبيتبعت بنفس الـ id', async () => {
  const { asked, accept, lose } = show({ ...firstDesks, nakheel: { day: 0, current: null, queue: [] } })
  await userEvent.type(screen.getByRole('textbox', { name: /الموبايل/ }), '0100 000 0009')
  await book('طارق')
  await lose()
  expect(rows()).toEqual(['#…'])
  expect(count()).toHaveTextContent('في الطابور: محدش')
  expect(within(screen.getByRole('tabpanel')).queryByText(/مفيش حجوزات/)).not.toBeInTheDocument()
  expect(hour('من غير ميعاد')).toHaveTextContent('طارق') // اللوحة متتحركش

  await userEvent.click(button('ابعت حجز طارق تاني'))
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(button('عدّل طارق')).toHaveFocus()
  expect(asked[1].op).toEqual(asked[0].op)
  expect(asked[1].op.booking.patient.phone).not.toBe('')
  await accept(27)
  expect(rows()).toEqual(['#27'])
  expect(saved()).toBe('27')
})

it('رد الحجز ضاع وصاحبه مشي: الإلغاء بيتبعت، ولو ضاع هو كمان السطر بيرجع', async () => {
  const { asked, accept, lose } = show()
  await book('طارق')
  await lose()

  await userEvent.click(button('الغي طارق'))
  expect(screen.getByRole('dialog', { name: 'نلغي حجز طارق؟' })).not.toHaveTextContent('رقم 0')
  await userEvent.click(button('الغي الحجز'))
  expect(rows()).toEqual(['#24', '#25', '#26'])
  expect(asked[1].op).toMatchObject({ type: 'canceled', booking: { id: asked[0].op.booking.id } })
  await lose()
  expect(rows()).toEqual(['#24', '#25', '#26', '#…'])
  expect(screen.getByRole('alert')).toHaveTextContent('مفيش رد على الإلغاء')

  await userEvent.click(button('ابعت إلغاء حجز طارق تاني')) // الإلغاء هو اللي بيتبعت، مش الحجز
  expect(asked[2].op).toEqual(asked[1].op)
  expect(rows()).toEqual(['#24', '#25', '#26'])
  expect(count()).toHaveFocus()
  await accept()
  expect(rows()).toEqual(['#24', '#25', '#26'])
  expect(saved()).toBe('24,25,26')
})

it('تأجيلين ورا بعض: طلب ورا التاني، والرد الأول ضاع، والمكان زي ما الشاشة قالت', async () => {
  const { asked, accept, lose } = show()

  await userEvent.click(button('أجّل سلمى'))
  await userEvent.click(button('أجّل سلمى'))
  expect(rows()).toEqual(['#25', '#26', '#24'])
  expect(button('أجّل سلمى')).toHaveFocus()
  expect(items().map((li) => li.className.includes('unsaved'))).toEqual([false, false, true])
  expect(asked).toHaveLength(1)
  await lose()
  expect(asked.map(({ op }) => op)).toMatchObject([{ after: 25 }, { after: 26 }])
  await accept()

  expect(rows()).toEqual(['#25', '#26', '#24'])
  expect(items()[2]).not.toHaveClass('unsaved')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(saved()).toBe('25,26,24')
})

it('النداء للي الشاشة بتقول عليه، والتأجيل لسه في السكة', async () => {
  const { accept } = show()
  await userEvent.click(button('وصل كريم'))
  await userEvent.click(button('أجّل سلمى'))
  expect(rows()).toEqual(['#25', '#24', '#26'])

  await userEvent.click(button('نادي اللي بعده'))
  expect(screen.getByRole('complementary')).toHaveTextContent('كريم')
  await accept()

  expect(screen.getByRole('complementary')).toHaveTextContent('كريم')
  expect(rows()).toEqual(['#24', '#26'])
})

it('اللي بيتلغي مبيتناداش، وميعاده مبيفضاش قبل الرد', async () => {
  const { accept } = show()
  await userEvent.click(button('انقل سلمى'))
  await cancel('سلمى')
  expect(screen.getByText('الحجز ده اتنادى أو اتلغى.')).toBeInTheDocument()
  expect(hour('10 الصبح')).toHaveTextContent('سلمى')
  expect(button('انقل سلمى')).toHaveAttribute('aria-disabled', 'true')
  expect(cards(false).map((el) => el.className)).toEqual(['visit unsaved'])
  await userEvent.click(button('انقل كريم'))
  expect(screen.queryByRole('button', { name: 'حط كريم في «10 الصبح»' })).not.toBeInTheDocument()

  await userEvent.click(button('نادي اللي بعده'))
  expect(screen.getByRole('complementary')).toHaveTextContent('هبة')
  await accept()

  expect(button('حط كريم في «10 الصبح»')).toBeInTheDocument()
  expect(rows()).toEqual(['#25'])
})

it('يوم جديد وفيه رد في السكة: مبيدخلش اليوم الجديد', async () => {
  const { accept } = show()
  await book('طارق')
  await userEvent.click(button('ابدأ يوم جديد'))
  expect(screen.getByRole('dialog', { name: /يوم جديد/ })).toHaveTextContent('4 أفراد')
  await userEvent.click(button('امسح وابدأ'))
  expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  expect(count()).toHaveTextContent(/^في الطابور: محدش$/)

  await accept(27)
  expect(saved()).toBe('')
})

it('رد ضاع من يوم خلص: مفيش رسالة في اليوم الجديد', async () => {
  const { lose } = show()
  await book('طارق')
  await userEvent.click(button('ابدأ يوم جديد'))
  await userEvent.click(button('امسح وابدأ'))
  await lose()

  expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

it('فرعين فيهم نفس الرقم: اللي في السكة والرسالة في فرعهم بس', async () => {
  const desk = (name: string) => ({
    day: 1,
    current: null,
    queue: [{ number: 1, service: 'كشف', hour: null, hasArrived: false, patient: { name, phone: '' } }],
  })
  const { asked, lose } = show({ ...firstDesks, nakheel: desk('كريم'), ward: desk('منة') })
  await cancel('كريم')
  await userEvent.click(openTab('صالون ورد'))
  expect(rows()).toEqual(['#1'])
  expect(count()).toHaveTextContent(/^في الطابور: واحد$/)

  await cancel('منة')
  await lose()
  expect(asked.map(({ op }) => op.branchId)).toEqual(['nakheel', 'ward'])
  await lose()

  expect(within(items()[0]).getByRole('alert')).toBeInTheDocument()
  await userEvent.click(openTab('عيادة النخيل'))
  expect(within(items()[0]).getByRole('alert')).toBeInTheDocument()
})

it('حجز رده ضاع، واللي بعده اتسجّل: سطره مكانه قبل «ابعت» وبعدها', async () => {
  const { accept, lose } = show()
  await book('طارق')
  await book('منى')
  await lose()
  await accept(28)
  expect(rows()).toEqual(['#24', '#25', '#26', '#…', '#28'])
  expect(items()[3]).toHaveClass('unsaved')
  expect(within(items()[3]).getByRole('alert')).toHaveTextContent('مفيش رد على الحجز')
  expect(button('أجّل طارق')).toHaveAttribute('aria-disabled', 'true')

  await cancel('هبة') // اللي قدّامه على طول
  await accept()
  expect(rows()).toEqual(['#24', '#25', '#…', '#28'])
  await userEvent.click(button('ابعت حجز طارق تاني'))
  expect(rows()).toEqual(['#24', '#25', '#…', '#28'])
  await accept(27)
  expect(rows()).toEqual(['#24', '#25', '#27', '#28'])
  expect(saved()).toBe('24,25,27,28')
})

it('حجزين ردهم ضاع: «ابعت» لأي واحد مبتبدّلش السطرين', async () => {
  const { accept, lose } = show({ ...firstDesks, nakheel: { day: 0, current: null, queue: [] } })
  await book('طارق')
  await lose()
  await book('منى')
  await lose()
  expect(names()).toEqual(['طارق', 'منى'])

  await userEvent.click(button('ابعت حجز طارق تاني'))
  expect(names()).toEqual(['طارق', 'منى'])
  await lose()
  expect(names()).toEqual(['طارق', 'منى'])
  await userEvent.click(button('ابعت حجز منى تاني'))
  expect(names()).toEqual(['طارق', 'منى'])
  await accept(2)
  expect(names()).toEqual(['طارق', 'منى'])
})

it('حجز رده ضاع باين في كل القوايم، و«ابعت» من «وصلوا» مبتضيّعش المؤشر', async () => {
  const { accept, lose } = show({ ...firstDesks, nakheel: { day: 0, current: null, queue: [] } })
  await book('طارق')
  await lose()
  await userEvent.click(button('وصلوا (0)'))
  expect(names()).toEqual(['طارق'])
  expect(screen.queryByText(/مفيش حد في القايمة/)).not.toBeInTheDocument()
  await userEvent.click(openTab('صالون ورد'))
  expect(names()).toEqual(['نهى', 'منة'])
  await userEvent.click(openTab('عيادة النخيل'))

  let read = '' // العدد كان مكتوب إيه لحظة ما المؤشر وصله
  count().addEventListener('focus', () => (read = count().textContent))
  await userEvent.click(button('ابعت حجز طارق تاني'))
  expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  expect(count()).toHaveFocus()
  expect(read).toMatch(/وبيتسجّل…$/)
  await accept(1)
})
~~~

**كل اختبار هنا بيرد على كل طلب قبل ما يخلص.** action لسه مفتوحة بتوقّف الـ actions بتاعة الاختبار اللي بعده، فيقع هو وهو سليم.

والاختبارات القديمة:

~~~ts src/queue.test.ts (اللي اتغير)
// مكان سطر import بتاع queue
import { aheadOf, callNext, peopleText, placeAfter, type Booking, type DeskData } from './queue'

// مكان اختبار «أجّل»
it('نداء برقم: هو اللي بيدخل، حتى لو فيه حد وصل قبله', () => {
  const next = callNext(desk, 6)

  expect(next.current?.number).toBe(6)
  expect(numbers(next.queue)).toEqual([4, 5])
  expect(callNext(desk, 9)).toBe(desk)
})

it('«بعد 5»: بينزل بعده، ولو اتطبقت مرتين نفس النتيجة', () => {
  const once = placeAfter(desk.queue, 4, 5)

  expect(numbers(once)).toEqual([5, 4, 6])
  expect(numbers(placeAfter(once, 4, 5))).toEqual([5, 4, 6])
  expect(numbers(placeAfter(desk.queue, 6, 4))).toEqual([4, 6, 5])
})

it('واحد منهم مشي: الطابور زي ما هو', () => {
  expect(placeAfter(desk.queue, 9, 5)).toBe(desk.queue)
  expect(placeAfter(desk.queue, 4, 9)).toBe(desk.queue)
})
~~~

~~~tsx src/components/BookingRow.test.tsx (اللي اتغير)
// تحت import بتاع vitest
import type { Op } from '../ops'

// مكان أول سطرين في showRow
function showRow(canDelay = true, number = 25, lost?: Op['type']) {
  const calls = { onArrive: vi.fn(), onDelay: vi.fn(), onEdit: vi.fn(), onCancel: vi.fn(), onResend: vi.fn() }

// مكان booking و الـ props اللي تحتها في <BookingRow>
      booking={{ number, service: 'كشف', hour: null, hasArrived: false, patient }}
      {...{ canDelay, lost, isSending: false, ...calls }}

// في آخر الملف، بعد سطر فاضي
it('لسه ملوش رقم: كل زرايره مقفولة', async () => {
  const user = userEvent.setup()
  const calls = showRow(false, 0)

  for (const button of screen.getAllByRole('button')) await user.click(button)

  expect(screen.getByRole('listitem')).toHaveTextContent('#…كريم')
  for (const fn of Object.values(calls)) expect(fn).not.toHaveBeenCalled()
})

it('رد الحجز ضاع: يتبعت تاني أو يتلغي، والباقي مقفول', async () => {
  const user = userEvent.setup()
  const calls = showRow(false, 0, 'booked')
  expect(screen.getByRole('alert')).toHaveTextContent('مفيش رد على الحجز')

  for (const button of screen.getAllByRole('button')) await user.click(button)

  expect(screen.getByRole('button', { name: 'ابعت حجز كريم تاني' })).toBeInTheDocument()
  expect(Object.values(calls).map((fn) => fn.mock.calls.length)).toEqual([0, 0, 0, 1, 1])
})

it('رد الإلغاء ضاع: الحجز لسه بزرايره، والموبايل مكانه الرسالة', async () => {
  const user = userEvent.setup()
  const calls = showRow(true, 25, 'canceled')

  for (const button of screen.getAllByRole('button')) await user.click(button)

  expect(Object.values(calls).map((fn) => fn.mock.calls.length)).toEqual([1, 1, 1, 1, 0])
  expect(screen.getByRole('alert')).toHaveTextContent('مفيش رد على الإلغاء')
  expect(screen.queryByText('0100 000 0002')).not.toBeInTheDocument()
})
~~~

~~~tsx src/components/Reception.test.tsx (اللي اتغير)
// مكان import بتاع queue
import type { Op } from '../ops'
import { firstDesks, type Booking, type DeskData } from '../queue'

// مكان سطر function Page
// بيرد في ساعتها، وكل حجز جديد ياخد 27
const accept = async ({ booking }: Op) => ({ ...booking, number: booking.number || 27 })

type PageProps = { first?: Record<string, DeskData>; send?: (op: Op) => Promise<Booking> }

function Page({ first = firstDesks, send = accept }: PageProps) {

// في Page، مكان سطر return
  return <Reception isShown desks={desks} onDeskChange={change} send={send} />

// مكان سطر «في الطابور: اتنين»
  expect(await panel().findByText('في الطابور: اتنين')).toHaveFocus()
~~~

~~~tsx src/App.test.tsx (اللي اتغير)
// مكان import بتاع testing-library/react
import { render, screen, waitFor } from '@testing-library/react'

// مكان سطر «قدّامك 2»
  // الزائر بيشوف اللي السيرفر وافق عليه بس، فبنستنى رد الإلغاء
  await waitFor(
    () => expect(screen.getByRole('complementary', { name: 'تذكرة رقم 27' })).toHaveTextContent('قدّامك 2'),
    { timeout: 3000 },
  )

// مكان سطر «مبقاش في الطابور»
  await screen.findByText('رقم 27 مبقاش في الطابور: دوره عدّى أو اتلغى.', {}, { timeout: 3000 })
~~~

الاتنين الأخيرين كانوا بيعدّوا على طول. دلوقتي الموقع بيستنى السيرفر، والاختبار كمان.

~~~powershell
npx vitest run
npm run check
~~~

لازم تشوف [[210 passed]]: ١٨٣ من اللي عندك، و ٢٧ جداد. واختبار «أجّل» القديم مشي مع [[delay]].

## الملفات

~~~text dork
src/ops.test.ts                      جديد
src/ops.ts                           جديد
src/server.test.ts                   جديد
src/useDeskOps.test.tsx              جديد
src/useDeskOps.ts                    جديد
src/App.css                          اتغير
src/App.test.tsx                     اتغير
src/components/BookingRow.test.tsx   اتغير
src/components/BookingRow.tsx        اتغير
src/components/DayBoard.tsx          اتغير
src/components/Desk.tsx              اتغير
src/components/Reception.test.tsx    اتغير
src/components/Reception.tsx         اتغير
src/components/VisitCard.tsx         اتغير
src/queue.test.ts                    اتغير
src/queue.ts                         اتغير
src/server.ts                        اتغير
src/test/setup.ts                    اتغير
~~~

وباقي الملفات زي ما هي.

## اتجرّب

**٨٤ كسرة، سطر في كل مرة،** والاختبارات مسكتهم كلهم. أهمهم:

| الكسرة | وقع |
|---|---|
| شرط [[op.day]] اتشال من [[applyOp]] | «يوم جديد وفيه رد في السكة» |
| [[isSameRow]] مبتسألش عن الفرع | «فرعين فيهم نفس الرقم» |
| [[callNext]] من غير رقم | «النداء للي الشاشة بتقول عليه» |
| [[onDeskChange]] بعد [[await]] من غير [[startTransition]] | «حجزين ورا بعض»: طارق مرتين |
| [[key]] بالرقم مش بالـ [[id]] | نفسه: المؤشر ضاع لما الرقم وصل |
| [[numbers[id] =]] بدل [[??=]]، أو الرد يضيع قبل الشغل | «كل رابع رد بيضيع» |
| الإضافة في الآخر دايمًا | «حجز رده ضاع، واللي بعده اتسجّل» |
| عملية نجحت مسحت رسايل الباقي | نفسه: رسالة طارق راحت |
| «ابعت» بتحجز دايمًا | «رد الحجز ضاع وصاحبه مشي» |
| [[held]] اتشالت من اللوحة | «ميعاده مبيفضاش قبل الرد» |
| عدد التاب من [[desks]] مش من [[view]] | «إضافة: السطر والعدد قبل الرد» |
| الـ [[catch]] بترمي بدل ما ترجّع القايمة | «رد الإلغاء ضاع» |
| [[flushSync]] اتشالت من [[handleCancel]]، والسطرين اللي جواها فضلوا | «الإلغاء بيسأل الأول» |

**بس الـ CSS بره الاختبارات،** لأن jsdom مبيحسبش أماكن. وفي الأول كان عندنا غلطة منها: «#…» أضيق من «#27»، فالكارت في اللوحة كان بيطول لما الرقم يوصل، وكل الساعات تنزل ١٨ بكسل على 390.

**وده اللي شفناه في Chrome، بماوس وكيبورد بيحرّكهم سكريبت، في التطوير مع StrictMode وفي الـ build:**

- **مكان كل سطر وكل ساعة قبل الرد وبعده،** باسم ٤٠ حرف، على 1240 و 390 و 320: مفيش حاجة اتحركت، إلا في ٣ حالات لازم الشاشة تتغير فيها: إلغاء ردّه ضاع (السطر بيرجع واللي تحته بينزل)، وتأجيل ردّه ضاع (السطرين بيرجعوا يبدّلوا)، وإلغاء حجز له ميعاد (كارته بيمشي مع الرد، فالساعات اللي تحته بتطلع: ٧ بكسل على 1240، و ٣٦ على 390).
- **مفيش رسمة في النص غلط:** سجّلنا كل رسمة. المتقطّع والرقم الحقيقي مبيظهروش سوا، والملغي مبيرجعش لحظة قبل ما يمشي.
- **٤ حجوزات ورا بعض:** ظهروا في لحظتهم، والأرقام سوا بعد 2.5 ثانية. الرابع رده ضاع، والتلاتة خدوا أرقامهم.
- **الرابع رده ضاع والخامس خد 31:** الرابع فضل بينهم، قبل «ابعت» وبعدها، حتى لما اللي قدّامه على طول اتلغى. خد 30.
- **«ابعت» والقايمة على «وصلوا»، و«ابعت» لإلغاء ضاع:** السطر مشي والمؤشر على العدد.
- **دوسة تانية متأخرة على «ابعت»:** فتحت «عدّل»، ومحدش اتعلّم إنه وصل.
- **أجّل سلمى وبعدها «نادي اللي بعده» قبل الرد:** كريم دخل، وفضل هو بعد الرد.
- **كريم بيتسحب ورد حجز طارق وصل في النص:** ولا صف اتحرك، وكريم نزل في الساعة اللي اخترناها.
- **تأجيل مرتين بـ Enter، و Enter مدوسة في الفورم:** المؤشر مكانه، والمدوسة حجزت مرة واحدة.
- **الفرع التاني مفتوح والرد وصل:** مفيش حاجة اتغيرت فيه، والتاني عدده مظبوط.
- **الموقع:** «قدّامك 3» فضلت ٣ بعد الإلغاء، وبقت 2 مع الرد. ولو وراه ٦ حجوزات في السكة، بتستنى آخرهم.

قارئ شاشة حقيقي متجرّبش: اللي اتجرّب إن الرسالة بتتحط من جديد كل مرة، بـ [[role="alert"]].

## لما يبقى فيه سيرفر حقيقي

- **الشاشة تتأكد بنفسها:** بعد رد ضاع، اسأل السيرفر «الطابور شكله إيه؟» بدل ما الموظف يخمّن. ده موضوع وحدة جاية.
- **سيرفر مبيردّش خالص:** العمليات ورا بعض، فواحدة معلّقة بتوقّف اللي بعدها، وبتخبّي الردود اللي قبلها. حط [[AbortSignal.timeout]] زي [[slots.ts]].
- **الـ [[id]] يتخزّن في قاعدة البيانات بقيد unique:** الذاكرة هنا بتروح مع refresh.
- **اتنين موظفين:** «بعد 26» و 26 اتلغت من شاشة تانية. هنا بنسيبه مكانه، والسيرفر لازم يقرر ويبعت الترتيب للاتنين.
- **الصفحة اتقفلت والعمليات في السكة:** بتضيع. الفكرة الأخيرة في المشاريع بتحلها.

**الغلطات اللي هتقابلك:** [[crypto.randomUUID()]] جوه [[send]] مش في [[handleBook]]: كل محاولة [[id]] جديد، ورقمين لنفس الشخص. و [[setLost([])]] مع كل دوسة: بتمسح رسالة واحد تاني لسه محدش قراها. و [[useOptimistic]] في [[Desk]] بس: الطابور بيقول ٣، والتاب فوقه بيقول ٤.

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "offline-notes", t: R`ملاحظات بتستنى النت`,
          what: R`الدكتور بيكتب ملاحظات في أوضة النت فيها بيقطع.
• الملحوظة تظهر فورًا، وعليها «مستنية».
• لما النت يرجع، تتبعت لوحدها بالترتيب.
• الصعب: السيرفر ساعات بيحفظ والرد بيضيع، فالمحاولة التانية متعملش ملحوظة مكررة.
قبل ما تكتب، جاوب: ليه [[useOptimistic]] مش الأداة هنا؟`,
          done: R`اقفل «النت شغال»، وضيف ٣. افتحه: اتحفظوا واحدة واحدة بالترتيب. وفي الـ Console السيرفر بيطبع اللي عنده بعد كل طلب: آخر سطر فيه ٣ ملاحظات مش ٤، مع إن الطلبات ٤.`,
          ext: R`القايمة تعيش بعد refresh: [[localStorage]] للمستني بس. لو الـ [[key]] كان [['note-1']] و [['note-2']] بالعدّ، إيه اللي هيضيع بعد الـ refresh؟ ولو الصفحة اتفتحت في تابين، مين يبعت؟`,
          ready: R`الشبكة الوهمية:

~~~ts src/network.ts
export const network = { isUp: true }
export const saved = new Map<string, string>()

let calls = 0

/** سيرفر وهمي. كل تالت طلب بيتحفظ، والرد بتاعه بيضيع في السكة */
export async function saveNote(key: string, text: string): Promise<void> {
  await new Promise((done) => setTimeout(done, 500))
  if (!network.isUp) throw new Error('مفيش نت')
  calls += 1
  saved.set(key, text)
  console.log('عند السيرفر ' + saved.size + ':', [...saved.values()].join('، '))
  if (calls % 3 === 0) throw new Error('الرد ضاع')
}

/** زرار التجربة بيقفل الشبكة ويفتحها، ويطلّع نفس حدث المتصفح */
export function setNetwork(isUp: boolean) {
  network.isUp = isUp
  window.dispatchEvent(new Event(isUp ? 'online' : 'offline'))
}
~~~`,
          sol: R`**الشكل النهائي.** اقفل النت، وضيف كذا واحدة، وافتحه:

~~~react 440 App.tsx
import { useState, type SubmitEvent } from 'react'
import { setNetwork } from './network'
import { useOutbox } from './useOutbox'
import './App.css'

export default function App() {
  const { notes, isSending, add, retry } = useOutbox()
  const [isUp, setIsUp] = useState(true)
  const waiting = notes.filter((note) => !note.isSent).length
  const why = !isUp ? 'هتتبعت لما النت يرجع' : isSending ? 'بتتبعت…' : 'متبعتتش'

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const text = String(new FormData(form).get('text')).trim()
    if (!text) return
    add(text)
    form.reset()
  }

  function handleNetwork(next: boolean) {
    setIsUp(next)
    setNetwork(next)
  }

  return (
    <main className="page">
      <h1>ملاحظات الزيارة</h1>
      <label className="net">
        <input type="checkbox" checked={isUp} onChange={(e) => handleNetwork(e.target.checked)} /> النت شغال
      </label>
      <form className="tools" onSubmit={handleSubmit}>
        <input name="text" aria-label="ملحوظة جديدة" autoComplete="off" />
        <button className="strong">ضيف</button>
      </form>
      <p role="status">{waiting === 0 ? 'كله عند السيرفر' : waiting + ' مستنية (' + why + ')'}</p>
      {waiting > 0 && !isSending && isUp && (
        <button type="button" onClick={retry}>
          حاول دلوقتي
        </button>
      )}
      <ul className="list">
        {notes.map((note) => (
          <li key={note.key}>
            <span>{note.text}</span> <small>{note.isSent ? 'اتحفظت' : 'مستنية'}</small>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// useOutbox.ts
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { saveNote } from './network'

export type Note = { key: string; text: string; isSent: boolean }

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

export function useOutbox() {
  const [notes, setNotes] = useState<Note[]>([])
  const [isSending, setIsSending] = useState(false)
  const waitingRef = useRef<Note[]>([])
  const isBusyRef = useRef(false)
  const failuresRef = useRef(0)

  async function flush() {
    failuresRef.current = 0
    if (isBusyRef.current) return
    isBusyRef.current = true
    setIsSending(true)
    while (waitingRef.current.length > 0 && failuresRef.current < 2) {
      const note = waitingRef.current[0]
      try {
        await saveNote(note.key, note.text)
        waitingRef.current = waitingRef.current.slice(1)
        setNotes((list) => list.map((n) => (n.key === note.key ? { ...n, isSent: true } : n)))
        failuresRef.current = 0
      } catch {
        failuresRef.current += 1
        await wait(300)
      }
    }
    isBusyRef.current = false
    setIsSending(false)
  }

  const onOnline = useEffectEvent(() => void flush())

  useEffect(() => {
    const handleOnline = () => onOnline()
    window.addEventListener('online', handleOnline)
    return () => window.removeEventListener('online', handleOnline)
  }, [])

  function add(text: string) {
    const note: Note = { key: crypto.randomUUID(), text, isSent: false }
    waitingRef.current = [...waitingRef.current, note]
    setNotes((list) => [...list, note])
    void flush()
  }

  return { notes, isSending, add, retry: () => void flush() }
}
//// network.ts helper
export const network = { isUp: true }
export const saved = new Map<string, string>()

let calls = 0

/** سيرفر وهمي. كل تالت طلب بيتحفظ، والرد بتاعه بيضيع في السكة */
export async function saveNote(key: string, text: string): Promise<void> {
  await new Promise((done) => setTimeout(done, 500))
  if (!network.isUp) throw new Error('مفيش نت')
  calls += 1
  saved.set(key, text)
  console.log('عند السيرفر ' + saved.size + ':', [...saved.values()].join('، '))
  if (calls % 3 === 0) throw new Error('الرد ضاع')
}

/** زرار التجربة بيقفل الشبكة ويفتحها، ويطلّع نفس حدث المتصفح */
export function setNetwork(isUp: boolean) {
  network.isUp = isUp
  window.dispatchEvent(new Event(isUp ? 'online' : 'offline'))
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
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.list li { display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; border: 1px solid #e2d6b8; border-radius: 12px; padding: 10px 14px; background: #faf6ec; }
.page [role='status'] { min-height: 26px; margin: 10px 0 0; color: #2f6b3a; font-weight: 700; }
.page [role='alert'] { min-height: 26px; margin: 10px 0 0; color: #b3261e; font-weight: 700; }
.page [aria-disabled='true'] { opacity: 0.6; cursor: progress; }
.tools { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 0; }
.tools input { flex: 1 1 200px; min-width: 0; }
.net { display: inline-flex; gap: 8px; align-items: center; }
.list { margin-top: 10px; }
.list small { margin-inline-start: auto; font-weight: 700; }
~~~

**ليه مش [[useOptimistic]]؟** القيمة المتفائلة عمرها عمر الـ action. هنا الانتظار ممكن يبقى ساعة، والمستني لازم يبقى حقيقي: state، ومنها لـ [[localStorage]].

**ليه كده:**

- **[[key]] من عندنا، وبيتبعت مع الملحوظة:** الرد ضاع؟ المحاولة التانية بنفس الـ [[key]]، والسيرفر بيكتب فوق نفس السطر. ده اسمه idempotency key.
- **[[crypto.randomUUID()]] مش رقم بالعدّ:** الـ [[key]] لازم ميتكررش أبدًا، لا بعد refresh ولا من جهاز تاني. وإلا السيرفر هيكتب ملحوظة جديدة فوق قديمة.
- **[[waitingRef]] هو الطابور:** الـ [[while]] شغالة وقت طويل، ومحتاجة تشوف اللي اتضاف وهي ماشية. الـ state عندها متجمّدة.
- **[[isBusyRef]]:** «online» ممكن يوصل وإحنا بنبعت. من غيرها طابورين بيبعتوا نفس الملحوظة.
- **[[setNotes]] بعد [[await]] من غير لفّة، بقصد:** مفيش transition هنا، وعايزين كل ملحوظة تتحول لـ«اتحفظت» لوحدها.
- **محاولتين وبس:** النت ممكن يبان شغال وهو لأ. بعدها زرار «حاول دلوقتي».
- **[[failuresRef]] بترجع 0 في أول [[flush]]، قبل [[isBusyRef]]:** النت ممكن يرجع واللفة لسه بتخلّص آخر محاولة فاشلة. العدّاد اتصفّر، فاللفة الشغالة بتكمّل. لو العدّاد متغيّر عادي جوه [[flush]]، «online» اللي وصل في اللحظة دي بيضيع، والملحوظة تفضل مستنية والنت شغال.

**الغلطات اللي هتقابلك:** تجرّب ترجّع النت بعد ثواني بس. جرّبه بعد ثانية ونص من الإضافة: دي اللحظة اللي بتكشف الطابور الناقص. وتعتمد على [[navigator.onLine]] لوحدها: [[true]] معناها فيه شبكة، مش إن السيرفر بيرد. و [[Promise.all]] على المستني: الترتيب ضاع.

**اتجرّب** في Chrome: ٣ ملاحظات والنت مقفول، ولما اتفتح اتحفظوا بالترتيب. الطلب التالت حفظ ورده ضاع، فاتبعت تاني بنفس الـ [[key]]، والسيرفر عنده نسخة واحدة. ورجّعنا النت بعد 0.6 لحد 1.8 ثانية من الإضافة، ١١ توقيت: كلهم اتبعتوا لوحدهم.` }
      ],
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
            why: R`الـ JavaScript والرسم على نفس الخيط. قايمة بتاخد نص ثانية يعني نص ثانية الصفحة مبتسمعش حد: لا حرف ولا دوسة.`,
            how: R`الرسمة العاجلة بتجري لآخرها من غير وقفة. الرسمة المتأخرة بتقف كل كام مللي ثانية بعد أي component، وتشوف: فيه حاجة مستنية؟ لو المستخدم كتب، بترمي اللي رسمته وتبدأ بالقيمة الجديدة. بس loop طويلة جوه component واحد مبتتقاطعش. وتركيب العناصر في الصفحة في الآخر بيحصل مرة واحدة، من غير وقفة.`,
            when: R`بعد ما تقيس وتصغّر الشغل. القيمة جاية لك من برّه (prop أو hook)؟ [[useDeferredValue]]. الـ [[set]] في إيدك، أو محتاج [[isPending]]؟ [[useTransition]]. القايمة طويلة بجد؟ ارسم اللي باين بس: درس «TanStack Virtual».`,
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
            R`أدوات التخطّي والتأخير والـ state.`,
            R`20 ألف اسم من القسم الأول.`,
            R`القايمة متترسمش لو [[query]] زي ما هي.`,
            R`بتعدّي على الـ 20 ألف اسم.`,
            R`الشكل: العدد، وتحته القايمة.`,
            R`بيجمع العنصرين من غير [[<div>]] زيادة.`,
            R`العدد كله، حتى اللي مش معروض.`,
            R`أول 300، و React بتقدر تقف بينهم.`,
            R`آخر الـ fragment، ومبيظهرش.`,
            R`آخر الـ return.`,
            R`آخر [[Results]].`,
            R`صف مريض، وبيتنادى 300 مرة.`,
            R`الغالي: منسّق جديد لكل صف.`,
            R`الاسم والتاريخ، وده كل الصف.`,
            R`آخر [[Row]].`,
            R`الأب: عنده الخانة والقايمة.`,
            R`المكتوب في الخانة، وبيتغير فورًا.`,
            R`نفس القيمة، بس بتوصل متأخرة.`,
            R`مختلفين؟ القايمة لسه بتلحق.`,
            R`الشكل: الخانة، وتحتها صندوق القايمة.`,
            R`العنصر اللي حوالين الكل.`,
            R`الخانة بتاخد القيمة الفورية.`,
            R`القديم بيبهت، وقارئ الشاشة يعرف.`,
            R`القايمة بتاخد القيمة المتأخرة.`,
            R`آخر الصندوق اللي بيبهت.`,
            R`آخر الشاشة اللي بتترسم.`,
            R`آخر الـ return.`,
            R`آخر الشاشة.`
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
              done: R`الحرف بيظهر قبل ما القايمة تتغير، والصفوف بتترسم مرة واحدة لكل حرف، والقايمة بتوصل لآخر حرف.`,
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
                  { say: R`أول ما الحرف يظهر، القايمة لسه القديمة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.seen), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); put('سم'); await tick(); return field().value === 'سم' && rows().length === 60` },
                  { say: R`وبعدها بتلحقه لوحدها، من غير [[setTimeout]]`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.seen), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); const real = window.setTimeout; window.setTimeout = () => 0; try { put('سم'); return await until(() => all('سمير')) } finally { window.setTimeout = real }` },
                  { say: R`الصفوف بتترسم مرة واحدة لكل حرف، مش مرتين`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.seen), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); const before = renders('SlowRow'); put('كر'); if (!await until(() => all('كريم'))) return false; return renders('SlowRow') - before <= 20` },
                  { say: R`[[#box]] مشغولة وهي قديمة، وبتهدى لما تلحق`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.seen), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); if ($('#box')?.getAttribute('aria-busy') === 'true') return false; put('سل'); await tick(); if ($('#box')?.getAttribute('aria-busy') !== 'true') return false; return await until(() => all('سلمى') && $('#box').getAttribute('aria-busy') !== 'true')` },
                  { say: R`٣ حروف بسرعة: القايمة بتاعة آخر واحد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.seen), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); for (const v of ['س', 'سل', 'سلم']) { put(v); await tick(); if (field().value !== v) return false } return await until(() => all('سلمى'))` }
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
                  { say: R`بعد الدوسة على «كل الزيارات»: القديم لسه ظاهر، ومكتوب «بيفتح…»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }, panel = () => $('#panel').seen, status = () => $('main [role=status]')?.seen.trim() || '', hit = id => $('#' + id).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); if (status()) return false; hit('visits'); await tick(); return panel().includes('5 حجوزات') && status().includes('بيفتح')` },
                  { say: R`الزيارات بتفتح، والسطر بيفضى`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }, panel = () => $('#panel').seen, status = () => $('main [role=status]')?.seen.trim() || '', hit = id => $('#' + id).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); hit('visits'); return await until(() => panel().includes('زيارة 150') && !status() && !panel().includes('حجوزات'), 2500)` },
                  { say: R`«الأطباء» بعدها على طول: الزيارات مظهرتش خالص`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }, panel = () => $('#panel').seen, status = () => $('main [role=status]')?.seen.trim() || '', hit = id => $('#' + id).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); let seen = false; const o = new MutationObserver(() => { if (panel().includes('زيارة')) seen = true }); o.observe($('main'), { childList: true, subtree: true, characterData: true }); hit('visits'); await tick(); hit('doctors'); const ok = await until(() => panel().includes('هالة') && !status()); o.disconnect(); return ok && !seen` }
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
            { lvl: "تطبيق", t: R`**الحروف بتختفي:** حد قرا إن [[startTransition]] بتخلي البحث أخف، فلفّ بيها [[setQuery]] بتاعة الخانة. دلوقتي الحرف بيختفي بعد ما يتكتب. صلّحها، والقايمة تفضل مش مستعجلة، من غير [[setTimeout]]، و«امسح» تفضّي الخانة. (من قسم ٤)`,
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
                  { say: R`الحرف ثابت في الخانة من أول لحظة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.seen), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); for (const v of ['س', 'سم', 'سمي']) { put(v); await tick(); if (field().value !== v) return false } return true` },
                  { say: R`والقايمة لسه القديمة ساعتها`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.seen), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); put('كر'); await tick(); return rows().length === 60` },
                  { say: R`القايمة بتوصل لآخر حرف، من غير [[setTimeout]]`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.seen), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); const real = window.setTimeout; window.setTimeout = () => 0; try { put('س'); await tick(); put('سل'); return await until(() => all('سلمى')) } finally { window.setTimeout = real }` },
                  { say: R`«امسح» بتفضّي الخانة وترجّع القايمة كلها`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const rows = () => $$('main li').map(x => x.seen), all = p => rows().length === 20 && rows().every(x => x.startsWith(p)); put('كر'); if (!await until(() => all('كريم'))) return false; await click('main button'); return await until(() => field().value === '' && rows().length === 60)` }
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
}` },
                  { why: "setTimeout مكان startTransition: لما بيخلص، القايمة بتترسم مرة واحدة وتوقّف الصفحة", code: R`import { memo, useState, useTransition } from 'react'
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
    setTimeout(() => setQuery(next), 300)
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
- [[setTimeout]] مكان [[startTransition]]؟ الحرف بيثبت، بس لما الوقت يخلص الستين صف بيترسموا في مرة واحدة: قسنا «امسح»، والصفحة وقفت حوالي 65ms. مع [[startTransition]] مفيش وقفة فوق 50ms.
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
                  { say: R`الكتابة شغالة، و«فاضل» بينقص`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; if (!$('#left').seen.includes('40')) return false; put('كشف'); return await until(() => field().value === 'كشف' && $('#left').seen.includes('37'))` },
                  { say: R`التقرير مترسمش مع الكتابة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const before = renders('Report'); if (!before) return false; for (const v of ['ك', 'كش', 'كشف']) { put(v); if (!await until(() => $('#left').seen.includes(40 - v.length))) return false } await wait(40); return field().value === 'كشف' && renders('Report') === before && $('#report').seen.includes('412')` },
                  { say: R`ولا [[App]]`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const field = () => $('main input'), put = v => { const i = field(); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, v); i.dispatchEvent(new Event('input', { bubbles: true })) }, tick = async () => { for (let i = 0; i < 5; i++) await Promise.resolve() }; const before = renders('App'); for (const v of ['ك', 'كش']) { put(v); if (!await until(() => $('#left').seen.includes(40 - v.length))) return false } await wait(40); return field().value === 'كش' && $('#left').seen.includes('38') && renders('App') === before` }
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
          desc: R`الدالة اللي جوه [[startTransition]] ممكن تستنى السيرفر، و [[isPending]] تفضل [[true]] لحد ما تخلص. بس فيه ٣ حاجات بتتنسي: الـ [[set]] اللي بعد [[await]]، والخطأ بيروح فين، ورد قديم وصل بعد الجديد.`,
          example: R`import { startTransition, useState, useTransition } from 'react'
import { confirmBooking } from './api'

function ActionButton({ action, children }) {
  const [error, setError] = useState('')
  const [isPending, startButton] = useTransition()

  function handleClick() {
    if (isPending) return
    setError('')
    startButton(async () => {
      const message = await action()
      startButton(() => setError(message))
    })
  }

  return (
    <div>
      <button type="button" aria-disabled={isPending} onClick={handleClick}>
        {isPending ? 'لحظة…' : children}
      </button>
      <p role="alert">{error}</p>
    </div>
  )
}

export default function Booking() {
  const [status, setStatus] = useState('مستني تأكيد')

  async function confirmAction() {
    try {
      const next = await confirmBooking(12)
      startTransition(() => setStatus(next))
    } catch (reason) {
      return reason.message
    }
  }

  return (
    <main>
      <p>حجز سلمى: {status}</p>
      <ActionButton action={confirmAction}>أكّد الحجز</ActionButton>
    </main>
  )
}`,
          try: R`انقل [[setError('')]] سطر لتحت، يبقى أول سطر جوه [[startButton]]، وشغّلها على سيرفر بيفشل أول مرة. الرسالة القديمة هتختفي أول ما تدوس تاني؟ توقّع قبل ما تجرّب.`,
          flag: "script",
          deep: {
            why: R`handler عادي محتاج [[isBusy]] و [[try/finally]] بإيدك، وخطأه مش بيوصل لأي boundary. الـ action بتجيب الاتنين، والتمن: اللي جواها بيظهر مرة واحدة في الآخر.`,
            how: R`React بتقلب علامة، وتنادي دالتك، وترجّعها. أي [[set]] والعلامة مقلوبة بيتسجّل transition. عند أول [[await]] الدالة بترجع promise: العلامة رجعت، و React ماسكة الـ promise لحد ما تخلص. فـ [[isPending]] ماشية مع الـ promise، والـ [[set]] ماشي مع العلامة. كل غلطات الدرس من هنا.`,
            when: R`زرار لوحده بيبعت حاجة. فيه خانات؟ «form actions». النتيجة في state، أو الضغطات بالترتيب؟ «useActionState». **و handler عادي بـ [[useState]] و [[try/catch/finally]] أحسن** لما كل طلب لازم يظهر أول ما يخلص (رفع صور)، أو عايز تعرض خطوة في النص.`,
            mistakes: R`[[.then]] من غير [[return]] ولا [[await]] (المشكلة فوق). ترمي خطأ متوقع فالجزء كله يتشال (قسم ٣).`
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
- الأب مبيعرفش حاجة عن [[isPending]]. كل زرار بيبدأ لوحده، بس اللي شغالين مع بعض **بيرجعوا سوا**، مع أبطأ واحد: دوس «أكّد» وبعدها «امسح»، و«امسح» هتستنى الثانية كلها. الجدول في «مين بيستنى مين؟» تحت.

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

مثال الدرس بيعمل الأول كامل: الأب **يرجّع** الرسالة، والزرار يعرضها تحته. الرسالة جوه الزرار مش في الأب، عشان نجاح زرار ميمسحش رفض زرار تاني خلص معاه.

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
- الـ actions الشغالة بتخلص سوا. كل طلب لازم يظهر لوحده؟ handler عادي.

---

## للرجوع: التفاصيل

### [[startTransition(action)]] المستوردة من [[react]]

نفس اللي بترجع من الـ hook، بس من غير [[isPending]]. بتنفع في مكانين: component مش محتاج يعرض انتظار (زي [[confirmAction]] في مثال الدرس)، وكود برّه React خالص.

### عايز transition من ملف مش component

[[useTransition()]] في ملف عادي بترمي، والكلام بيختلف حسب إمتى اتنادت:

~~~text
Invalid hook call. Hooks can only be called inside of the body of a function component.
TypeError: Cannot read properties of null (reading 'useTransition')
~~~

الأولى من جوه [[onClick]]، بعد ما الصفحة اترسمت. والتانية وقت الـ [[import]]، قبل أول رسمة. الحل واحد: استورد [[startTransition]] من [[react]]:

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
            R`واحدة للأب، وواحدة للزرار`,
            R`الطلب في ملف لوحده`,
            R`[[action]] الدالة، و [[children]] الكلام اللي عليه`,
            R`رسالة الزرار ده بس، مش كل الزراير`,
            R`كل زرار عنده [[isPending]] بتاعته`,
            R`بتشتغل مع كل دوسة`,
            R`الدوسة التانية ملهاش أثر`,
            R`برّه الـ transition، فبتختفي فورًا`,
            R`[[async]] عشان تستنى رد الأب`,
            R`رجّع كلام؟ يبقى السيرفر رفض`,
            R`بعد [[await]]، فلازم لفّة جديدة`,
            R`هنا [[isPending]] بتخلص`,
            R`آخر [[handleClick]]`,
            R`الشكل: زرار، وتحته رسالته`,
            R`صندوق للاتنين مع بعض`,
            R`مشغول، والمؤشر يفضل مكانه`,
            R`الكلام بيتغير طول الانتظار`,
            R`آخر الزرار والكلام بتاعه`,
            R`موجود من الأول، فالرسالة بتتقري`,
            R`آخر صندوق الزرار ورسالته`,
            R`آخر الـ JSX`,
            R`آخر [[ActionButton]]`,
            R`الأب ميعرفش حاجة عن [[isPending]] ولا الانتظار`,
            R`الحالة اللي السيرفر أكّدها`,
            R`الاسم: هتتنادى جوه transition`,
            R`الفشل متوقع هنا، فهنمسكه`,
            R`السيرفر رفض؟ السطر ده بيرمي`,
            R`الحالة الجديدة، وجوه لفّة`,
            R`السيرفر رفض، والرسالة في [[reason]]`,
            R`رجّع الكلام، والزرار يعرضه`,
            R`آخر [[catch]]`,
            R`آخر الـ action`,
            R`الشكل: الحالة، وتحتها الزرار`,
            R`العنصر اللي حوالين الكل`,
            R`بتتغير مرة واحدة، مع الزرار`,
            R`بنبعت الدالة نفسها، من غير أقواس`,
            R`آخر الشاشة اللي بتترسم`,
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
                  { say: R`«لحظة…» لحد ما الـ action تخلص، وبعدها الكلام الأصلي`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const make = async () => { let calls = 0, open; const action = () => { calls++; return new Promise(done => { open = done }) }; const box = await render(el('ActionButton', { action }, 'احجز')); const b = () => box.querySelector('button'); return { b, calls: () => calls, finish: () => open?.(), busy: () => b().seen.includes('لحظة') } }; const x = await make(); await click(x.b()); if (!await until(x.busy)) return false; x.finish(); return await until(() => !x.busy() && x.b().seen.includes('احجز'))` },
                  { say: R`دوسة تانية وهو مشغول: نداء واحد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const make = async () => { let calls = 0, open; const action = () => { calls++; return new Promise(done => { open = done }) }; const box = await render(el('ActionButton', { action }, 'احجز')); const b = () => box.querySelector('button'); return { b, calls: () => calls, finish: () => open?.(), busy: () => b().seen.includes('لحظة') } }; const x = await make(); await click(x.b()); if (!await until(x.busy)) return false; await click(x.b()); x.finish(); if (!await until(() => !x.busy())) return false; if (x.calls() !== 1) return false; await click(x.b()); return await until(() => x.calls() === 2)` },
                  { say: R`وهو مشغول المؤشر فاضل عليه، وقارئ الشاشة عارف`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const make = async () => { let calls = 0, open; const action = () => { calls++; return new Promise(done => { open = done }) }; const box = await render(el('ActionButton', { action }, 'احجز')); const b = () => box.querySelector('button'); return { b, calls: () => calls, finish: () => open?.(), busy: () => b().seen.includes('لحظة') } }; const x = await make(); x.b().focus(); await click(x.b()); if (!await until(x.busy)) return false; return document.activeElement === x.b() && !x.b().disabled && x.b().getAttribute('aria-disabled') === 'true'` },
                  { say: R`وبعد الشغل مبيقولش مشغول`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const make = async () => { let calls = 0, open; const action = () => { calls++; return new Promise(done => { open = done }) }; const box = await render(el('ActionButton', { action }, 'احجز')); const b = () => box.querySelector('button'); return { b, calls: () => calls, finish: () => open?.(), busy: () => b().seen.includes('لحظة') } }; const x = await make(); if (x.b().getAttribute('aria-disabled') === 'true') return false; await click(x.b()); if (!await until(x.busy)) return false; x.finish(); return await until(() => !x.busy() && x.b().getAttribute('aria-disabled') !== 'true')` },
                  { say: R`دالة عادية بتشتغل، والزرار بيرجع`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); let n = 0; const box = await render(el('ActionButton', { action: () => { n++ } }, 'امسح')); const b = () => box.querySelector('button'); await click(b()); if (!await until(() => n === 1 && b().seen === 'امسح' && b().getAttribute('aria-disabled') !== 'true')) return false; await click(b()); return await until(() => n === 2) && exports('ActionButton') && $('main button').seen.includes('ابعت')` }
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
                  { say: R`في نص الخطوة الأولى: مشغول، ولسه مستني`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const status = () => $('#status').seen, b = () => $('main button'), busy = () => b().seen.includes('بيأكد'); await remount(); await click(b()); await pass(200); return await until(busy) && status().includes('مستني') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بين الخطوتين: لسه مشغول، و«مؤكد» مظهرتش`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const status = () => $('#status').seen, b = () => $('main button'), busy = () => b().seen.includes('بيأكد'); await remount(); await click(b()); await pass(450); await wait(30); return busy() && status().includes('مستني') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بعد الخطوتين: مؤكد، والزرار رجع`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const status = () => $('#status').seen, b = () => $('main button'), busy = () => b().seen.includes('بيأكد'); await remount(); await click(b()); await pass(450); await pass(850); return await until(() => status().includes('مؤكد، رقم 12') && !busy()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الرسالة اتبعتت مرة واحدة، وبعد التأكيد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const status = () => $('#status').seen, b = () => $('main button'), busy = () => b().seen.includes('بيأكد'); await remount(); const m = exports('api'), real = { ...m }, seen = []; m.confirmBooking = id => { seen.push('confirm'); return real.confirmBooking(id) }; m.sendSms = id => { seen.push('sms' + id); return real.sendSms(id) }; try { await click(b()); await pass(300); if (seen.join() !== 'confirm') return false; await pass(200); await pass(900); return await until(() => seen.join() === 'confirm,sms12') } finally { Object.assign(m, real) } } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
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
                  { say: R`دوسة واحدة: الميعاد بيظهر`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const said = () => $('#slot').seen, b = $$('main button'), wrong = []; await remount(); const c = $$('main button'); await click(c[0]); if (!await until(() => said().includes('بيسأل'))) return false; await pass(950); return await until(() => said().includes('5:30')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`هالة البطيئة وبعدها سامي: ميعاد سامي`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const said = () => $('#slot').seen, b = $$('main button'), wrong = []; await remount(); const c = $$('main button'); await click(c[0]); await click(c[1]); await pass(350); await pass(650); if (!await until(() => !said().includes('بيسأل'))) return false; return said().includes('سامي') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`سامي السريع وبعده هالة: ميعاد هالة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const said = () => $('#slot').seen, b = $$('main button'), wrong = []; await remount(); const c = $$('main button'); await click(c[1]); await click(c[0]); await pass(350); await pass(650); if (!await until(() => !said().includes('بيسأل'))) return false; return said().includes('هالة') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`هالة، سامي، هالة: ميعاد هالة، ومن آخر سؤال`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const said = () => $('#slot').seen, b = $$('main button'), wrong = []; await remount(); const { slots } = exports('api'), was = { ...slots['هالة'] }; try { const c = $$('main button'); slots['هالة'].time = '1:11'; await click(c[0]); await click(c[1]); Object.assign(slots['هالة'], { time: '2:22', ms: 100 }); await click(c[0]); await pass(150); await pass(250); await pass(650); if (!await until(() => !said().includes('بيسأل'))) return false; return said().includes('2:22') } finally { Object.assign(slots['هالة'], was) } } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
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
                  { say: R`409: رسالة السيرفر في [[role="alert"]]، والزرار لسه موجود`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const set = (...list) => { const { answers } = exports('api'); answers.length = 0; answers.push(...list) }, busy = { status: 409, message: 'سبقك مريض تاني' }, yes = { text: '9:15 بتاعك' }, b = () => $('main section button'), said = () => $$('main section [role=alert]').map(x => x.seen).join('').trim(); await remount(); set(busy); await click(b()); await pass(350); return await until(() => said().includes('سبقك مريض تاني') && b() && b().seen.includes('احجزه') && !$('#broken')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`نجحت بعدها: الميعاد اتغير والرسالة اختفت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const set = (...list) => { const { answers } = exports('api'); answers.length = 0; answers.push(...list) }, busy = { status: 409, message: 'سبقك مريض تاني' }, yes = { text: '9:15 بتاعك' }, b = () => $('main section button'), said = () => $$('main section [role=alert]').map(x => x.seen).join('').trim(); await remount(); set(busy, yes); await click(b()); await pass(350); if (!await until(() => said().includes('سبقك') && b().seen.includes('احجزه'))) return false; await click(b()); await pass(350); return await until(() => $('#text')?.seen.includes('9:15 بتاعك') && said() === '') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`500: الـ boundary هو اللي بيعرض البديل`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const set = (...list) => { const { answers } = exports('api'); answers.length = 0; answers.push(...list) }, busy = { status: 409, message: 'سبقك مريض تاني' }, yes = { text: '9:15 بتاعك' }, b = () => $('main section button'), said = () => $$('main section [role=alert]').map(x => x.seen).join('').trim(); await remount(); set({ status: 500, message: 'وقع' }); await click(b()); await pass(350); return await until(() => !!$('#broken')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`خطأ من غير [[status]] خالص، زي باج: الـ boundary برضه`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const set = (...list) => { const { answers } = exports('api'); answers.length = 0; answers.push(...list) }, busy = { status: 409, message: 'سبقك مريض تاني' }, yes = { text: '9:15 بتاعك' }, b = () => $('main section button'), said = () => $$('main section [role=alert]').map(x => x.seen).join('').trim(); await remount(); set({ message: 'x is not a function' }); await click(b()); await pass(350); return await until(() => !!$('#broken')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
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
    setError('')
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => setText(next))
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
        startTransition(() => setText(next))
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
    setError('')
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => setText(next))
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
    setError('')
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => setText(next))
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
    setError('')
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => setText(next))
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
    setError('')
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => setText(next))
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
    setError('')
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => setText(next))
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
    setError('')
    startHold(async () => {
      try {
        const next = await holdSlot()
        startTransition(() => setText(next))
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
- [[setError('')]] **قبل** [[startHold]]: لو 409 جه مرتين ورا بعض، الرسالة بتختفي وترجع، فالمستخدم عارف إن دوسته التانية وصلت.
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
          sol: R`لأ، بتفضل لحد ما الرد الجديد يوصل، لأنها بقت transition. ولو السيرفر رفض تاني بنفس الكلام، مفيش حاجة هتتغير في الصفحة خالص. فالسطر مكانه قبل [[startButton]].`,
          ref: [
            { t: "react.dev: useTransition", url: "https://react.dev/reference/react/useTransition" },
            { t: "react.dev: startTransition", url: "https://react.dev/reference/react/startTransition" },
            { t: "React 19.3: Changelog", url: "https://react.dev/blog/2026/09/09/react-19-3#changelog" }
          ]
        },
        {
          cmd: "form actions",
          title: "action على الفورم: إرسال، وانتظار، وإمتى الخانات بتفضى",
          learn: R`تبعت فورم من غير [[preventDefault]] ولا [[isBusy]]، والزرار يعرف لوحده إنه بيتبعت، واللي المستخدم كتبه ميضيعش لما السيرفر يرفض.`,
          out: R`فورم كشف بزرارين: «سجّل» و«مسودة»، بيحتفظ بالكلام مع الخطأ، ويفضى مع النجاح.`,
          pre: [{ to: "react/async transitions", why: R`الدالة هنا بتشتغل جوه transition` }, { to: "react/uncontrolled و FormData", why: R`الخانات ليها [[name]] و [[defaultValue]]` }, { to: "react/ErrorBoundary", why: R`لو الدالة رمت` }],
          desc: R`في React 19 الـ [[<form>]] بياخد دالة في [[action]]. React بتمنع إعادة التحميل، وتنادي دالتك بـ [[FormData]]، وتعرف الزرار إن فيه إرسال، وتفضّي الخانات في الآخر. والأخيرة بتحصل حتى لو السيرفر رفض.`,
          example: R`import { startTransition, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { saveVisit } from './api'

function SaveButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيتبعت…' : 'سجّل الكشف'}
    </button>
  )
}

export default function VisitForm() {
  const [typed, setTyped] = useState({ name: '', note: '' })
  const [reply, setReply] = useState({})

  async function saveAction(formData) {
    const visit = Object.fromEntries(formData)
    const result = await saveVisit(visit)
    startTransition(() => {
      setReply(result.error ? result : { done: 'اتسجل كشف ' + visit.name })
      setTyped(result.error ? visit : { name: '', note: '' })
    })
  }

  return (
    <form action={saveAction} onSubmit={() => setReply({})}>
      <label>المريض <input name="name" defaultValue={typed.name} /></label>
      <label>ملحوظة <textarea name="note" defaultValue={typed.note} /></label>
      <SaveButton />
      <p role="alert">{reply.error}</p>
      <p role="status">{reply.done}</p>
    </form>
  )
}`,
          try: R`خلّي [[saveVisit]] ترمي بدل ما ترجّع [[{ error }]]، والفورم جوه [[ErrorBoundary]]. اللي اتكتب راح فين؟ وبعد «حاول تاني»؟`,
          flag: "script",
          deep: {
            why: R`كل فورم كان محتاج نفس الخمس حاجات: [[preventDefault]]، و [[isBusy]]، و [[try/finally]]، و [[FormData]]، و [[reset]]. وزرار في component لوحده لازم تبعتله [[isBusy]] كـ prop.`,
            how: R`React بتسمع [[submit]]. لو [[action]] دالة: بتمنع إرسال المتصفح، وتلم الخانات في [[FormData]]، وتنادي الدالة جوه transition، وتسجّل على الفورم إنه «بيتبعت»، وده اللي [[useFormStatus]] بيقراه. لما الـ promise تخلص من غير خطأ، React بترسم الـ state الجديدة **الأول**، وبعدها تنادي [[form.reset()]]. عشان كده [[defaultValue]] الجديدة بتلحق.`,
            when: R`فورم خاناته [[uncontrolled]]. خانة محتاج قيمتها وهي بتتكتب؟ خلّيها هي بس controlled. عايز النتيجة في state جاهزة؟ «useActionState». فورم كبير برسالة تحت كل خانة وانت بتكتب؟ «react-hook-form + zod».`,
            mistakes: R`[[useFormStatus]] في نفس الـ component بتاع الفورم (قسم ٢). [[defaultValue]] على [[<select>]] وتفتكرها كفاية (قسم ٤). زرار «امسح» أو «رجوع» من غير [[type="button"]]، فبيبعت الفورم.`
          },
          teach: R`## المشكلة: خمس سطور حوالين كل إرسال

ده فورم من اللي كتبناه قبل كده:

~~~jsx
async function handleSubmit(e) {
  e.preventDefault()                         // 1
  const form = e.currentTarget
  setIsBusy(true)                            // 2
  try {
    await saveVisit(new FormData(form))      // 3
    form.reset()                             // 4
  } finally {
    setIsBusy(false)                         // 5
  }
}
~~~

سطر واحد بس بتاعنا: [[saveVisit]]. الباقي بيتكرر في كل فورم.

---

## ١. [[action]] بتاخد دالة

~~~react 190 App.jsx
import { saveVisit } from './api'

export default function App() {
  async function saveAction(formData) {
    console.log('الدالة استلمت:', formData.get('name'))
    await saveVisit()
    console.log('خلصت')
  }

  return (
    <form action={saveAction} onReset={() => console.log('الخانات اتصفّرت')}>
      <label>المريض <input name="name" /></label>{' '}
      <button>سجّل الكشف</button>
    </form>
  )
}
//// api.js
export const saveVisit = () => new Promise(done => setTimeout(done, 1000))
~~~

اكتب اسم وابعت. الصفحة متحمّلتش من جديد، والخانة فضيت بعد ثانية. React عملت:

1. منعت إرسال المتصفح.
2. نادت الدالة بـ [[FormData]] فيها كل خانة ليها [[name]].
3. شغّلتها جوه transition، زي [[ActionButton]] في الدرس اللي فات. فكل كلامه عن [[await]] والأخطاء ماشي هنا.
4. صفّرت الخانات لما خلصت.

---

## ٢. الزرار يعرف لوحده: [[useFormStatus]]

الـ hook ده من [[react-dom]]، وبيقول الفورم **اللي فوقه** بيتبعت ولا لأ. ابعت، وشوف السطرين:

~~~react 230 App.jsx
import { useFormStatus } from 'react-dom'
import { saveVisit } from './api'

function SaveButton() {
  const { pending, data } = useFormStatus()
  return (
    <>
      <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
        {pending ? 'بيتبعت…' : 'سجّل الكشف'}
      </button>
      <p>في الابن: {String(pending)} {pending && '(بيسجّل ' + data.get('name') + ')'}</p>
    </>
  )
}

export default function App() {
  const { pending } = useFormStatus()

  return (
    <form action={saveVisit}>
      <label>المريض <input name="name" defaultValue="سلمى" /></label>{' '}
      <SaveButton />
      <p>في نفس الـ component: {String(pending)}</p>
    </form>
  )
}
//// api.js
export const saveVisit = () => new Promise(done => setTimeout(done, 2000))
~~~

[[App]] بترسم الفورم، فالفورم **تحتها**. هتفضل [[false]] للأبد، ومن غير أي تحذير. الحل: component صغير جوه الفورم.

و [[data]] هي الـ [[FormData]] اللي بتتبعت دلوقتي.

### الدوسة التانية

React مبتمنعهاش: ٣ دوسات سريعة وصلوا السيرفر ٣ طلبات. و [[disabled={pending}]] بتمنع، بس بترمي المؤشر من على الزرار (جرّبناها في الدرس اللي فات). فإحنا بـ [[aria-disabled]]، ومعاها [[preventDefault]] على الـ [[click]]: من غير click مفيش submit. وده بيغطي Enter كمان، لأن Enter في خانة بيدوس على زرار الإرسال.

---

## ٣. الخانات بتتصفّر إمتى؟

السيرفر رفض، والدالة رجّعت رسالة خطأ. اكتب حاجة في كل خانة وابعتها:

~~~react 270 App.jsx
import { Component } from 'react'

const wait = () => new Promise(done => setTimeout(done, 300))

const actions = {
  'خلصت عادي': async () => { await wait() },
  'رجّعت خطأ': async () => { await wait(); return { error: 'الميعاد محجوز' } },
  'رمت': async () => { await wait(); throw new Error('الميعاد محجوز') },
}

class Boundary extends Component {
  state = { hasError: false }
  static getDerivedStateFromError() { return { hasError: true } }
  render() { return this.state.hasError ? <p>الـ boundary مكان الفورم</p> : this.props.children }
}

export default function App() {
  return Object.entries(actions).map(([name, action]) => (
    <Boundary key={name}>
      <form action={action} onReset={() => console.log(name + ': الخانة اتصفّرت')}>
        <input name="note" aria-label={name} /> <button>{name}</button>
      </form>
    </Boundary>
  ))
}
~~~

| الدالة | الخانة |
|---|---|
| خلصت عادي | اتصفّرت |
| رجّعت [[{ error }]]، أو مسكت الخطأ بـ [[catch]] | **اتصفّرت برضه** |
| رمت | متصفّرتش، بس الفورم كله اتشال والـ boundary مكانه |
| كتبت حاجة جديدة **والإرسال شغال** | اتمسحت مع الرد |

«نجحت» عند React معناها «مرمتش». هي متعرفش إن اللي راجع ده خطأ. فالمستخدم شايف «الميعاد محجوز» جنب خانات فاضية.

---

## ٤. سيب اللي اتكتب

الـ reset بترجّع كل خانة لـ [[defaultValue]]. فخلّي [[defaultValue]] هي اللي اتكتب. رقم الحجز لازم يبدأ بـ B:

~~~react 260 App.jsx
import { startTransition, useState } from 'react'
import { saveVisit } from './api'

const empty = { code: '', kind: 'كشف' }

export default function App() {
  const [typed, setTyped] = useState(empty)
  const [error, setError] = useState('')

  async function saveAction(formData) {
    const visit = Object.fromEntries(formData)
    const result = await saveVisit(visit)
    startTransition(() => {
      setError(result.error ?? '')
      setTyped(result.error ? visit : empty)
    })
  }

  return (
    <form action={saveAction} onSubmit={() => setError('')}>
      <label>رقم الحجز <input name="code" defaultValue={typed.code} /></label>{' '}
      <label>النوع{' '}
        <select name="kind" key={typed.kind} defaultValue={typed.kind}>
          <option>كشف</option>
          <option>استشارة</option>
        </select>
      </label>{' '}
      <button>سجّل</button>
      <p role="alert">{error}</p>
    </form>
  )
}
//// api.js
export async function saveVisit(visit) {
  await new Promise(done => setTimeout(done, 400))
  return visit.code.startsWith('B') ? {} : { error: 'الرقم لازم يبدأ بـ B' }
}
~~~

React بترسم الـ state الجديدة، **وبعدها** تصفّر. فالخطأ بيرجّع نفس الكلام، والنجاح بيفضّي.

و [[onSubmit]] بتشيل الرسالة القديمة مع الدوسة. من غيرها، نفس الرفض مرتين مبيغيّرش حاجة في الصفحة: لا العين تلاحظ، ولا قارئ الشاشة يقول.

### [[<select>]] محتاجة [[key]]

شيل [[key]] من الصندوق، واختار «استشارة» مع رقم غلط: القايمة بترجع «كشف». جرّبنا [[input]] و [[textarea]] و checkbox و radio، وكلهم حافظوا على قيمتهم إلا دي. [[key={typed.kind}]] بتعمل قايمة جديدة بالقيمة الصح.

### وخانة الملف؟

[[type="file"]] بتفضى حتى لو السيرفر رفض، والمتصفح مبيسمحش بـ [[defaultValue]] ترجّعها. فورم فيه صورة أو أشعة؟ ابعته بـ [[onSubmit]] («تتحكم في الـ reset» تحت)، والملف بيفضل.

---

## ٥. زرارين: [[formAction]]

[[formAction]] على زرار بتشتغل **بدل** [[action]] بتاعة الفورم:

~~~react 210 App.jsx
import { useState } from 'react'

export default function App() {
  const [log, setLog] = useState('')
  const sendAction = formData => setLog('اتبعت للدكتور: ' + formData.get('note'))
  const draftAction = formData => setLog('مسودة: ' + formData.get('note'))

  return (
    <form action={sendAction}>
      <label>ملحوظة <input name="note" required defaultValue="حساسية" /></label>{' '}
      <button>ابعت</button>{' '}
      <button formAction={draftAction} formNoValidate>مسودة</button>
      <p role="status">{log}</p>
    </form>
  )
}
~~~

- Enter بيدوس على **أول** زرار إرسال في الفورم. فحط المهم الأول.
- [[formAction]] شغالة بنفس الشكل على [[<input type="submit">]] و [[<input type="image">]].
- المسودة ممكن تبقى ناقصة، فـ [[formNoValidate]] بتعدّي [[required]].

---

## ٦. [[onSubmit]] مع [[action]]

مسموحين سوا. طبعنا سطر في كل واحدة: [[onClick]]، وبعدها [[onSubmit]]، وبعدها [[action]]. ولو [[onSubmit]] نادت [[preventDefault()]]، الـ [[action]] مبتشتغلش. فمكانها سؤال قبل الإرسال:

~~~jsx
<form action={cancelAction} onSubmit={e => {
  if (!confirm('تلغي الحجز؟')) e.preventDefault()
}}>
~~~

---

## الخلاصة

- [[action={fn}]]: الدالة بتاخد [[FormData]]، وبتشتغل جوه transition.
- [[useFormStatus]]: في component **جوه** الفورم.
- الـ reset: أي نهاية من غير throw. رجّع اللي اتكتب في [[defaultValue]].
- الدوسة التانية: امنعها بإيدك.

---

## للرجوع: التفاصيل

### [[action]] و [[formAction]]

| القيمة | بيحصل إيه |
|---|---|
| نص (رابط) | فورم HTML عادي: المتصفح بيبعت ويفتح الرابط |
| دالة | كل اللي فوق. متكتبش [[method]] معاها: React بتطبع إنها هتتجاهلها |

### خانات controlled جوه [[action]]

الوثائق بتقول التصفير للـ uncontrolled بس. جرّبنا كل نوع في 19.3.1: [[input]] و [[textarea]] فضلوا على الـ state. بس checkbox و radio **رجعوا لأول حالة على الشاشة**، و [[<select value>]] رجعت لأول اختيار، **والـ state زي ما هي**. المستخدم شايف «كشف»، والكود عنده «استشارة». لو الفورم كله controlled، وقّف الـ reset وفضّي الـ state بنفسك:

~~~jsx
<form action={saveAction} onReset={e => e.preventDefault()}>
~~~

### بيانات زيادة مع الفورم

| الطريقة | بتوصل إزاي |
|---|---|
| [[<input type="hidden" name="id" value={7} />]] | نص: [["7"]] |
| [[saveVisit.bind(null, 7)]] | أول argument قبل [[formData]]، ولسه رقم |
| دالة جوه الـ component بتقرا الـ prop | زي ما هي |
| [[name]] و [[value]] على الزرار نفسه | في [[formData]]، للزرار اللي اتداس بس |

الأربعة جايين من المتصفح، والمستخدم يقدر يغيّرهم. السيرفر لازم يتأكد إن الحجز 7 بتاعه.

### تتحكم في الـ reset

- **مش عايزه خالص:** [[onSubmit]]، والكود تحت على طول.
- **دلوقتي حالًا:** [[form.reset()]].
- **الفورم والـ state سوا:** غيّر [[key]] بتاع الـ component.

### بيتبعت بـ [[onSubmit]]، والزرار لسه يعرف

~~~jsx
function handleSubmit(e) {
  e.preventDefault()
  const formData = new FormData(e.currentTarget)
  startTransition(async () => {
    await saveVisit(formData)
  })
}

return <form onSubmit={handleSubmit}>… <SaveButton /></form>
~~~

[[SaveButton]] بتاعة مثال الدرس زي ما هي: [[useFormStatus]] بترجّع [[pending: true]] لحد ما الرد يوصل، لأن [[startTransition]] اتنادت جوه الـ submit. والخانات مبتتصفّرش، لا مع النجاح ولا مع الخطأ. عايزها تفضى؟ اللي بعده.

### [[requestFormReset(form)]]

من [[react-dom]]. بترجّع الـ reset لو بتبعت بـ [[onSubmit]] بنفسك:

~~~jsx
function handleSubmit(e) {
  e.preventDefault()
  const form = e.currentTarget
  const formData = new FormData(form)
  startTransition(async () => {
    requestFormReset(form)          // قبل أي await
    await saveVisit(formData)
  })
}
~~~

مكتوبة في الأول، والخانات بتفضى **في الآخر**، لما الـ action تخلص. بعد [[await]] أو برّه transition بتصفّر فورًا، ومعاها تحذير:

~~~text
requestFormReset was called outside a transition or action. To fix, move to an action, or wrap with startTransition.
~~~

ولازم تاخد [[<form>]] رسمتها React. [[div]]، أو فورم معمول بـ [[document.createElement]]، بيرمي:

~~~text
Invalid form element. requestFormReset must be passed a form that was rendered by React.
~~~

وخانات [[value]] (الـ controlled) مبتفضاش بيها: جرّبنا واحدة جنب [[uncontrolled]]، وفضلت بكلامها. دي بتفضّيها بـ [[set]] بنفسك.

### [[useFormStatus()]] بترجّع إيه؟

| | وهو بيتبعت | غير كده |
|---|---|---|
| [[pending]] | [[true]] | [[false]] |
| [[data]] | الـ [[FormData]] | [[null]] |
| [[method]] | [['get']] | [[null]] |
| [[action]] | الدالة اللي على الفورم، أو [[null]] مع [[onSubmit]] | [[null]] |

الوثائق بتقول [[POST]] مع الدوال، واللي طلع معانا في 19.3.1 [['get']]. متبنيش عليها حاجة.

### قبل ما الـ JavaScript يحمّل

في صفحة Vite، الفورم من غير JavaScript مبيعملش حاجة. فورم بيتبعت قبل ما الصفحة تصحى محتاج framework فيه سيرفر: درس «Server Functions».`,
          lines: [
            R`اللفّة للـ [[set]] اللي بعد [[await]]`,
            R`ده من [[react-dom]]، مش من [[react]]`,
            R`بيرجّع [[{}]] لو نجح، أو [[{ error }]]`,
            R`زرار لوحده، عشان يبقى **جوه** الفورم`,
            R`الفورم اللي فوقي بيتبعت؟`,
            R`الشكل: زرار حالته من الفورم`,
            R`مشغول؟ مفيش submit تاني`,
            R`الكلام بيتغير طول الإرسال`,
            R`من غير [[type]]: بيبعت`,
            R`آخر الـ JSX`,
            R`آخر [[SaveButton]]`,
            R`الفورم كله، ومعاه الدالة`,
            R`اللي الخانات هترجعله بعد الـ reset`,
            R`آخر رد من السيرفر`,
            R`React بتناديها ومعاها الخانات`,
            R`object عادي فيه [[name]] و [[note]]`,
            R`طول ده الزرار بيقول «بيتبعت…»`,
            R`بعد [[await]]، فلازم لفّة`,
            R`رفض: رسالته. نجح: الاسم`,
            R`خطأ: سيب المكتوب. نجاح: فضّي`,
            R`آخر اللفّة`,
            R`هنا React بتصفّر الخانات`,
            R`الشكل: خانتين، وزرار، ورسالة`,
            R`امسح الرد القديم قبل الإرسال`,
            R`[[defaultValue]] هي اللي بترجع بعد الـ reset`,
            R`نفس الكلام، حتى في [[textarea]]`,
            R`جوه الفورم، فـ [[useFormStatus]] شايفه`,
            R`موجود من الأول، فالرسالة بتتقري`,
            R`والنجاح كمان لازم يتقال`,
            R`آخر الفورم بكل خاناته`,
            R`آخر الـ JSX`,
            R`آخر [[VisitForm]]`
          ],
          practice: [
            { lvl: "سريع", t: R`**الخانة فيها إيه؟** المستخدم كتب «سلمى» وبعت، والدالة خلصت. الخانة فيها إيه دلوقتي؟ (من أقسام ٣ و ٤ و«للرجوع»)

1. [[<input name="n" />]]، والدالة رجّعت [[{ error: 'الاسم ناقص' }]].
2. [[<input name="n" />]]، والدالة مسكت الخطأ بـ [[catch]] وعملت [[setError]].
3. [[<input name="n" />]]، والدالة رمت، وفيه [[ErrorBoundary]] حوالين الفورم.
4. [[<input name="n" value={name} onChange={…} />]]، والدالة خلصت عادي.
5. [[<input name="n" defaultValue="منى" />]]، والدالة خلصت عادي.
6. [[<input name="n" />]]، والإرسال بـ [[onSubmit]] فيها [[preventDefault()]] و [[startTransition]].`,
              done: R`٦ إجابات، واتنين بس منهم «فاضية».`,
              sol: R`| | الخانة | ليه |
|---|---|---|
| 1 | فاضية | رجوع قيمة = خلصت من غير throw |
| 2 | فاضية | الخطأ اتمسك، فـ React مشافتوش |
| 3 | مفيش خانة | الـ boundary شال الفورم. الـ reset محصلش، بس الكلام راح برضه |
| 4 | سلمى | controlled: الـ reset ملوش دعوة بيها، والـ state زي ما هي |
| 5 | منى | الـ reset بترجّع لـ [[defaultValue]]، مش لفاضي |
| 6 | سلمى | الـ [[action]] مش مستخدمة، فمفيش reset |

**الغلطة الشائعة:** 1 و 2: «السيرفر رفض، يبقى أكيد الخانة مستنية». React بتبص على حاجة واحدة: رمت ولا لأ.` },
            { lvl: "تطبيق", t: R`**«بيتبعت…» عمرها ما ظهرت:** الفورم بيستنى السيرفر 0.6 ثانية، والزرار ولا كأنه. خلّيه يقول «بيتبعت…» لحد ما الرد يوصل، ودوستين = طلب واحد، والمؤشر يفضل عليه. (من قسم ٢)`,
              done: R`الزرار بيتغير مع الإرسال وبيرجع، والسيرفر وصله طلب واحد.`,
              work: { react: true, h: 140, file: "App.jsx",
                start: R`import { useFormStatus } from 'react-dom'
import { sendNote } from './api'

export default function App() {
  const { pending } = useFormStatus()

  async function sendAction(formData) {
    await sendNote(formData.get('note'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>ملحوظة <input name="note" defaultValue="صايم" /></label>{' '}
        <button disabled={pending}>{pending ? 'بيتبعت…' : 'ابعت'}</button>
      </form>
    </main>
  )
}
//// api.js
export const sent = []

export function sendNote(note) {
  sent.push(note)
  return new Promise(done => setTimeout(done, 600))
}`,
                checks: [
                  { say: R`«بيتبعت…» طول الإرسال، وبعدها «ابعت»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const b = () => $('main form button'), busy = () => b().seen.includes('بيتبعت'); await remount(); const { sent } = exports('api'); sent.length = 0; if (busy()) return false; await click(b()); if (!await until(busy)) return false; await pass(500); if (!busy()) return false; await pass(200); return await until(() => !busy() && b().seen.includes('ابعت')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`٣ دوسات بسرعة: طلب واحد، وفيه الملحوظة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const b = () => $('main form button'), busy = () => b().seen.includes('بيتبعت'); await remount(); const { sent } = exports('api'); sent.length = 0; await click(b()); await until(busy, 300); await click(b()); await click(b()); await pass(700); await pass(700); await pass(700); return sent.join() === 'صايم' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`المؤشر فاضل على الزرار وهو مشغول`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const b = () => $('main form button'), busy = () => b().seen.includes('بيتبعت'); await remount(); const { sent } = exports('api'); sent.length = 0; b().focus(); await click(b()); if (!await until(busy)) return false; return document.activeElement === b() && !b().disabled && b().getAttribute('aria-disabled') === 'true' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وبعد الرد ينفع تبعت تاني`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const b = () => $('main form button'), busy = () => b().seen.includes('بيتبعت'); await remount(); const { sent } = exports('api'); sent.length = 0; await click(b()); if (!await until(busy)) return false; await pass(700); if (!await until(() => !busy() && b().getAttribute('aria-disabled') !== 'true')) return false; await click(b()); return await until(() => sent.length === 2) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "component جديد، بس الـ hook لسه في App وبيتبعت prop", code: R`import { useFormStatus } from 'react-dom'
import { sendNote } from './api'

function SendButton({ pending }) {
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيتبعت…' : 'ابعت'}
    </button>
  )
}

export default function App() {
  const { pending } = useFormStatus()

  async function sendAction(formData) {
    await sendNote(formData.get('note'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>ملحوظة <input name="note" defaultValue="صايم" /></label>{' '}
        <SendButton pending={pending} />
      </form>
    </main>
  )
}
//// api.js
export const sent = []

export function sendNote(note) {
  sent.push(note)
  return new Promise(done => setTimeout(done, 600))
}` },
                  { why: "disabled: المؤشر بيضيع", code: R`import { useFormStatus } from 'react-dom'
import { sendNote } from './api'

function SendButton() {
  const { pending } = useFormStatus()
  return (
    <button disabled={pending}>
      {pending ? 'بيتبعت…' : 'ابعت'}
    </button>
  )
}

export default function App() {
  async function sendAction(formData) {
    await sendNote(formData.get('note'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>ملحوظة <input name="note" defaultValue="صايم" /></label>{' '}
        <SendButton />
      </form>
    </main>
  )
}
//// api.js
export const sent = []

export function sendNote(note) {
  sent.push(note)
  return new Promise(done => setTimeout(done, 600))
}` },
                  { why: "aria-disabled من غير منع", code: R`import { useFormStatus } from 'react-dom'
import { sendNote } from './api'

function SendButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending}>
      {pending ? 'بيتبعت…' : 'ابعت'}
    </button>
  )
}

export default function App() {
  async function sendAction(formData) {
    await sendNote(formData.get('note'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>ملحوظة <input name="note" defaultValue="صايم" /></label>{' '}
        <SendButton />
      </form>
    </main>
  )
}
//// api.js
export const sent = []

export function sendNote(note) {
  sent.push(note)
  return new Promise(done => setTimeout(done, 600))
}` },
                  { why: "الزرار برّه الفورم", code: R`import { useFormStatus } from 'react-dom'
import { sendNote } from './api'

function SendButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيتبعت…' : 'ابعت'}
    </button>
  )
}

export default function App() {
  async function sendAction(formData) {
    await sendNote(formData.get('note'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>ملحوظة <input name="note" defaultValue="صايم" /></label>{' '}
      </form>
      <SendButton />
    </main>
  )
}
//// api.js
export const sent = []

export function sendNote(note) {
  sent.push(note)
  return new Promise(done => setTimeout(done, 600))
}` },
                  { why: "الدالة مش مستنية الطلب", code: R`import { useFormStatus } from 'react-dom'
import { sendNote } from './api'

function SendButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيتبعت…' : 'ابعت'}
    </button>
  )
}

export default function App() {
  async function sendAction(formData) {
    sendNote(formData.get('note'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>ملحوظة <input name="note" defaultValue="صايم" /></label>{' '}
        <SendButton />
      </form>
    </main>
  )
}
//// api.js
export const sent = []

export function sendNote(note) {
  sent.push(note)
  return new Promise(done => setTimeout(done, 600))
}` }
                ],
                also: [R`import { useTransition } from 'react'
import { sendNote } from './api'

function SendButton({ pending }) {
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيتبعت…' : 'ابعت'}
    </button>
  )
}

export default function App() {
  const [isPending, startSend] = useTransition()

  function handleSubmit(e) {
    e.preventDefault()
    const note = new FormData(e.currentTarget).get('note')
    startSend(async () => {
      await sendNote(note)
    })
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <label>ملحوظة <input name="note" defaultValue="صايم" /></label>{' '}
        <SendButton pending={isPending} />
      </form>
    </main>
  )
}
//// api.js
export const sent = []

export function sendNote(note) {
  sent.push(note)
  return new Promise(done => setTimeout(done, 600))
}`,
                  R`import { useFormStatus } from 'react-dom'
import { sendNote } from './api'

function SendButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => { if (pending) e.preventDefault() }} type="submit">
      {pending ? 'بيتبعت…' : 'ابعت'}
    </button>
  )
}

export default function App() {
  async function sendAction(formData) {
    await sendNote(formData.get('note'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>ملحوظة <input name="note" defaultValue="صايم" /></label>{' '}
        <SendButton />
      </form>
    </main>
  )
}
//// api.js
export const sent = []

export function sendNote(note) {
  sent.push(note)
  return new Promise(done => setTimeout(done, 600))
}`]
              },
              sol: R`~~~react 140 الحل App.jsx
import { useFormStatus } from 'react-dom'
import { sendNote } from './api'

function SendButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيتبعت…' : 'ابعت'}
    </button>
  )
}

export default function App() {
  async function sendAction(formData) {
    await sendNote(formData.get('note'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>ملحوظة <input name="note" defaultValue="صايم" /></label>{' '}
        <SendButton />
      </form>
    </main>
  )
}
//// api.js
export const sent = []

export function sendNote(note) {
  sent.push(note)
  return new Promise(done => setTimeout(done, 600))
}
~~~

- [[useFormStatus]] بتبص على الفورم اللي **فوقها**. [[App]] هي اللي بترسم الفورم، فمفيش فورم فوقها، و [[pending]] كانت [[false]] على طول من غير تحذير.
- [[aria-disabled]] و [[preventDefault]] على الـ click: مفيش submit تاني، ولا من Enter.
- **الغلطة الشائعة:** تعمل الـ component الجديد، وتسيب الـ hook في [[App]] وتبعت [[pending]] كـ prop. نفس المشكلة، مكان أبعد.` },
            { lvl: "تطبيق", t: R`**الميعاد اتحجز، والكلام اتمسح:** لو 5:30 محجوز، الرسالة بتظهر جنب فورم فاضي. خلّي **كل** خانة تفضل زي ما المستخدم سابها لما السيرفر يرفض، وتفضى لما الحجز ينجح. (من قسم ٤)`,
              done: R`«سلمى» و«معاها أشعة» و 5:30، وابعت: التلاتة مكانهم. غيّر لـ 6:00 وابعت: الفورم رجع زي أول مرة.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { startTransition, useState } from 'react'
import { bookSlot } from './api'

export default function App() {
  const [reply, setReply] = useState({})

  async function bookAction(formData) {
    const booking = Object.fromEntries(formData)
    const result = await bookSlot(booking)
    startTransition(() => {
      setReply(result.error ? result : { done: 'اتحجز ميعاد ' + booking.time })
    })
  }

  return (
    <main>
      <form action={bookAction} onSubmit={() => setReply({})}>
        <p><label>المريض <input name="name" /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time">
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}`,
                checks: [
                  { say: R`السيرفر رفض: الرسالة ظهرت، والاسم والملحوظة مكانهم`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const put = (n, v) => { const P = { INPUT: HTMLInputElement, TEXTAREA: HTMLTextAreaElement, SELECT: HTMLSelectElement }[n.tagName].prototype; Object.getOwnPropertyDescriptor(P, 'value').set.call(n, v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) }, F = n => $('main [name=' + n + ']'); await remount(); const { taken, got } = exports('api'); const send = async (n, t, w) => { put(F('name'), n); put(F('note'), t); put(F('time'), w); await click('main form button'); await pass(350); return until(() => got.length > 0) }, err = () => $('main [role=alert]')?.seen.trim() || ''; await send('سلمى', 'معاها أشعة', '5:30'); return await until(() => err().includes('5:30')) && await until(() => F('name').value === 'سلمى' && F('note').value === 'معاها أشعة') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`والميعاد المختار كمان`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const put = (n, v) => { const P = { INPUT: HTMLInputElement, TEXTAREA: HTMLTextAreaElement, SELECT: HTMLSelectElement }[n.tagName].prototype; Object.getOwnPropertyDescriptor(P, 'value').set.call(n, v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) }, F = n => $('main [name=' + n + ']'); await remount(); const { taken, got } = exports('api'); const send = async (n, t, w) => { put(F('name'), n); put(F('note'), t); put(F('time'), w); await click('main form button'); await pass(350); return until(() => got.length > 0) }, err = () => $('main [role=alert]')?.seen.trim() || ''; taken.push('6:00'); await send('منى', '', '6:00'); if (!await until(() => err().includes('6:00'))) return false; await wait(30); return F('time').value === '6:00' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الإرسال التاني بيبعت اللي ظاهر على الشاشة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const put = (n, v) => { const P = { INPUT: HTMLInputElement, TEXTAREA: HTMLTextAreaElement, SELECT: HTMLSelectElement }[n.tagName].prototype; Object.getOwnPropertyDescriptor(P, 'value').set.call(n, v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) }, F = n => $('main [name=' + n + ']'); await remount(); const { taken, got } = exports('api'); const send = async (n, t, w) => { put(F('name'), n); put(F('note'), t); put(F('time'), w); await click('main form button'); await pass(350); return until(() => got.length > 0) }, err = () => $('main [role=alert]')?.seen.trim() || ''; await send('كريم', 'متابعة', '5:30'); if (!await until(() => err().includes('5:30'))) return false; await wait(30); await click('main form button'); await pass(350); return await until(() => got.length === 2) && got[1].name === 'كريم' && got[1].note === 'متابعة' && got[1].time === '5:30' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`نجح: الرسالة اختفت، والخانات زي أول مرة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const put = (n, v) => { const P = { INPUT: HTMLInputElement, TEXTAREA: HTMLTextAreaElement, SELECT: HTMLSelectElement }[n.tagName].prototype; Object.getOwnPropertyDescriptor(P, 'value').set.call(n, v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) }, F = n => $('main [name=' + n + ']'); await remount(); const { taken, got } = exports('api'); const send = async (n, t, w) => { put(F('name'), n); put(F('note'), t); put(F('time'), w); await click('main form button'); await pass(350); return until(() => got.length > 0) }, err = () => $('main [role=alert]')?.seen.trim() || ''; await send('كريم', 'متابعة', '5:30'); if (!await until(() => err().includes('5:30'))) return false; await wait(30); put(F('time'), '6:00'); await click('main form button'); await pass(350); return await until(() => got.length === 2 && err() === '' && F('name').value === '' && F('note').value === '' && F('time').value === '5:00') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "القايمة من غير key: بترجع 5:00", code: R`import { startTransition, useState } from 'react'
import { bookSlot } from './api'

const empty = { name: '', note: '', time: '5:00' }

export default function App() {
  const [typed, setTyped] = useState(empty)
  const [reply, setReply] = useState({})

  async function bookAction(formData) {
    const booking = Object.fromEntries(formData)
    const result = await bookSlot(booking)
    startTransition(() => {
      setReply(result.error ? result : { done: 'اتحجز ميعاد ' + booking.time })
      setTyped(result.error ? booking : empty)
    })
  }

  return (
    <main>
      <form action={bookAction} onSubmit={() => setReply({})}>
        <p><label>المريض <input name="name" defaultValue={typed.name} /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" defaultValue={typed.note} /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time" defaultValue={typed.time}>
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}` },
                  { why: "controlled: القايمة على الشاشة رجعت 5:00، والـ state لسه 5:30", code: R`import { startTransition, useState } from 'react'
import { bookSlot } from './api'

const empty = { name: '', note: '', time: '5:00' }

export default function App() {
  const [typed, setTyped] = useState(empty)
  const change = e => setTyped({ ...typed, [e.target.name]: e.target.value })
  const [reply, setReply] = useState({})

  async function bookAction(formData) {
    const booking = Object.fromEntries(formData)
    const result = await bookSlot(booking)
    startTransition(() => {
      setReply(result.error ? result : { done: 'اتحجز ميعاد ' + booking.time })
      if (!result.error) setTyped(empty)
    })
  }

  return (
    <main>
      <form action={bookAction} onSubmit={() => setReply({})}>
        <p><label>المريض <input name="name" value={typed.name} onChange={change} /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" value={typed.note} onChange={change} /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time" value={typed.time} onChange={change}>
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}` },
                  { why: "الملحوظة اتنست", code: R`import { startTransition, useState } from 'react'
import { bookSlot } from './api'

const empty = { name: '', note: '', time: '5:00' }

export default function App() {
  const [typed, setTyped] = useState(empty)
  const [reply, setReply] = useState({})

  async function bookAction(formData) {
    const booking = Object.fromEntries(formData)
    const result = await bookSlot(booking)
    startTransition(() => {
      setReply(result.error ? result : { done: 'اتحجز ميعاد ' + booking.time })
      setTyped(result.error ? booking : empty)
    })
  }

  return (
    <main>
      <form action={bookAction} onSubmit={() => setReply({})}>
        <p><label>المريض <input name="name" defaultValue={typed.name} /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time" key={typed.time} defaultValue={typed.time}>
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}` },
                  { why: "الكلام بيفضل بعد النجاح كمان", code: R`import { startTransition, useState } from 'react'
import { bookSlot } from './api'

const empty = { name: '', note: '', time: '5:00' }

export default function App() {
  const [typed, setTyped] = useState(empty)
  const [reply, setReply] = useState({})

  async function bookAction(formData) {
    const booking = Object.fromEntries(formData)
    const result = await bookSlot(booking)
    startTransition(() => {
      setReply(result.error ? result : { done: 'اتحجز ميعاد ' + booking.time })
      setTyped(booking)
    })
  }

  return (
    <main>
      <form action={bookAction} onSubmit={() => setReply({})}>
        <p><label>المريض <input name="name" defaultValue={typed.name} /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" defaultValue={typed.note} /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time" key={typed.time} defaultValue={typed.time}>
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}` },
                  { why: "الدالة بترمي بدل ما ترجّع", code: R`import { startTransition, useState } from 'react'
import { bookSlot } from './api'

const empty = { name: '', note: '', time: '5:00' }

export default function App() {
  const [typed, setTyped] = useState(empty)
  const [reply, setReply] = useState({})

  async function bookAction(formData) {
    const booking = Object.fromEntries(formData)
    const result = await bookSlot(booking)
    if (result.error) throw new Error(result.error)
    startTransition(() => {
      setReply(result.error ? result : { done: 'اتحجز ميعاد ' + booking.time })
      setTyped(result.error ? booking : empty)
    })
  }

  return (
    <main>
      <form action={bookAction} onSubmit={() => setReply({})}>
        <p><label>المريض <input name="name" defaultValue={typed.name} /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" defaultValue={typed.note} /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time" key={typed.time} defaultValue={typed.time}>
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}` },
                  { why: "الرسالة مبتتمسحش", code: R`import { startTransition, useState } from 'react'
import { bookSlot } from './api'

const empty = { name: '', note: '', time: '5:00' }

export default function App() {
  const [typed, setTyped] = useState(empty)
  const [reply, setReply] = useState({})

  async function bookAction(formData) {
    const booking = Object.fromEntries(formData)
    const result = await bookSlot(booking)
    startTransition(() => {
      setReply({ ...reply, ...result })
      setTyped(result.error ? booking : empty)
    })
  }

  return (
    <main>
      <form action={bookAction}>
        <p><label>المريض <input name="name" defaultValue={typed.name} /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" defaultValue={typed.note} /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time" key={typed.time} defaultValue={typed.time}>
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}` }
                ],
                also: [R`import { startTransition, useState } from 'react'
import { bookSlot } from './api'

const empty = { name: '', note: '', time: '5:00' }

export default function App() {
  const [typed, setTyped] = useState(empty)
  const change = e => setTyped({ ...typed, [e.target.name]: e.target.value })
  const [reply, setReply] = useState({})

  async function bookAction(formData) {
    const booking = Object.fromEntries(formData)
    const result = await bookSlot(booking)
    startTransition(() => {
      setReply(result.error ? result : { done: 'اتحجز ميعاد ' + booking.time })
      if (!result.error) setTyped(empty)
    })
  }

  return (
    <main>
      <form action={bookAction} onReset={e => e.preventDefault()} onSubmit={() => setReply({})}>
        <p><label>المريض <input name="name" value={typed.name} onChange={change} /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" value={typed.note} onChange={change} /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time" value={typed.time} onChange={change}>
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}`,
                  R`import { useTransition, useState } from 'react'
import { bookSlot } from './api'

const empty = { name: '', note: '', time: '5:00' }

export default function App() {
  const typed = empty
  const [reply, setReply] = useState({})

  const [, startBook] = useTransition()

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    startBook(async () => {
      const result = await bookSlot(Object.fromEntries(new FormData(form)))
      setReply(result)
      if (!result.error) form.reset()
    })
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <p><label>المريض <input name="name" defaultValue={typed.name} /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" defaultValue={typed.note} /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time" defaultValue={typed.time}>
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}`]
              },
              sol: R`~~~react 260 الحل App.jsx
import { startTransition, useState } from 'react'
import { bookSlot } from './api'

const empty = { name: '', note: '', time: '5:00' }

export default function App() {
  const [typed, setTyped] = useState(empty)
  const [reply, setReply] = useState({})

  async function bookAction(formData) {
    const booking = Object.fromEntries(formData)
    const result = await bookSlot(booking)
    startTransition(() => {
      setReply(result.error ? result : { done: 'اتحجز ميعاد ' + booking.time })
      setTyped(result.error ? booking : empty)
    })
  }

  return (
    <main>
      <form action={bookAction} onSubmit={() => setReply({})}>
        <p><label>المريض <input name="name" defaultValue={typed.name} /></label></p>
        <p><label>ملحوظة <textarea name="note" rows="2" defaultValue={typed.note} /></label></p>
        <p>
          <label>الميعاد{' '}
            <select name="time" key={typed.time} defaultValue={typed.time}>
              <option>5:00</option>
              <option>5:30</option>
              <option>6:00</option>
            </select>
          </label>{' '}
          <button>احجز</button>
        </p>
        <p role="alert">{reply.error}</p>
        <p role="status">{reply.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const taken = ['5:30']
export const got = []

export async function bookSlot(booking) {
  got.push(booking)
  await new Promise(done => setTimeout(done, 300))
  return taken.includes(booking.time) ? { error: 'ميعاد ' + booking.time + ' اتحجز' } : {}
}
~~~

- React بترسم [[typed]] الجديدة، وبعدها تنادي [[form.reset()]]. كل خانة رجعت لـ [[defaultValue]]، وهي اللي اتكتب.
- [[<select>]] لوحدها مبتسمعش [[defaultValue]] الجديدة. [[key]] بتعمل واحدة جديدة بالقيمة الصح.
- خطر القايمة إنها **بتبعت** الغلط: المستخدم اختار 5:30، والفورم رجّعها 5:00 في سكوت، والإرسال التاني حجز 5:00.
- [[onSubmit]] مع [[startTransition]] و [[form.reset()]] عند النجاح بس: حل سليم برضه، ومن غير [[typed]] خالص.
- وخانات [[value]]؟ القايمة بترجع 5:00 على الشاشة والـ state لسه 5:30. لو كلها controlled، وقّف الـ reset: [[onReset={e => e.preventDefault()}]].
- **الغلطة الشائعة:** تجرّب بخانة نص واحدة وتقول «تمام». جرّب بكل نوع خانة عندك.` },
            { lvl: "تطبيق", t: R`**«مسودة» بعتت الروشتة:** الزرارين بيعملوا نفس الحاجة. خلّي «مسودة» تحفظ بـ [[status]] اسمها [['draft']]، وتشتغل حتى والخانة فاضية. و«ابعت للصيدلية» تفضل زي ما هي، وEnter يبعت. (من قسم ٥)`,
              done: R`«مسودة» على خانة فاضية: «اتحفظت مسودة». «ابعت» على خانة فاضية: المتصفح بيوقفها.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'
import { savePrescription } from './api'

export default function App() {
  const [message, setMessage] = useState('')

  async function sendAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'sent'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>الدوا <input name="drug" required /></label>{' '}
        <button>ابعت للصيدلية</button>{' '}
        <button>مسودة</button>
      </form>
      <p role="status">{message}</p>
    </main>
  )
}
//// api.js
export const saved = []

export async function savePrescription(drug, status) {
  saved.push({ drug, status })
  return status === 'sent' ? 'اتبعتت للصيدلية' : 'اتحفظت مسودة'
}`,
                checks: [
                  { say: R`«مسودة» بتحفظ اللي اتكتب، مسودة، ومبتبعتش`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const put = (n, v) => { const P = { INPUT: HTMLInputElement, TEXTAREA: HTMLTextAreaElement, SELECT: HTMLSelectElement }[n.tagName].prototype; Object.getOwnPropertyDescriptor(P, 'value').set.call(n, v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) }, F = n => $('main [name=' + n + ']'); await remount(); const { saved } = exports('api'); saved.length = 0; document.addEventListener('invalid', e => e.preventDefault(), true); const btn = t => $$('main button').find(x => x.seen.includes(t)), log = () => JSON.stringify(saved); put(F('drug'), 'باراسيتامول'); await click(btn('مسودة')); return await until(() => log() === '[{"drug":"باراسيتامول","status":"draft"}]' && $('main [role=status]').seen.includes('مسودة'))` },
                  { say: R`«مسودة» على خانة فاضية بتتحفظ`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const put = (n, v) => { const P = { INPUT: HTMLInputElement, TEXTAREA: HTMLTextAreaElement, SELECT: HTMLSelectElement }[n.tagName].prototype; Object.getOwnPropertyDescriptor(P, 'value').set.call(n, v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) }, F = n => $('main [name=' + n + ']'); await remount(); const { saved } = exports('api'); saved.length = 0; document.addEventListener('invalid', e => e.preventDefault(), true); const btn = t => $$('main button').find(x => x.seen.includes(t)), log = () => JSON.stringify(saved); await click(btn('مسودة')); return await until(() => log() === '[{"drug":"","status":"draft"}]')` },
                  { say: R`«ابعت» بتبعت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const put = (n, v) => { const P = { INPUT: HTMLInputElement, TEXTAREA: HTMLTextAreaElement, SELECT: HTMLSelectElement }[n.tagName].prototype; Object.getOwnPropertyDescriptor(P, 'value').set.call(n, v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) }, F = n => $('main [name=' + n + ']'); await remount(); const { saved } = exports('api'); saved.length = 0; document.addEventListener('invalid', e => e.preventDefault(), true); const btn = t => $$('main button').find(x => x.seen.includes(t)), log = () => JSON.stringify(saved); put(F('drug'), 'فيتامين د'); await click(btn('ابعت')); return await until(() => log() === '[{"drug":"فيتامين د","status":"sent"}]')` },
                  { say: R`«ابعت» على خانة فاضية: المتصفح بيوقفها`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const put = (n, v) => { const P = { INPUT: HTMLInputElement, TEXTAREA: HTMLTextAreaElement, SELECT: HTMLSelectElement }[n.tagName].prototype; Object.getOwnPropertyDescriptor(P, 'value').set.call(n, v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) }, F = n => $('main [name=' + n + ']'); await remount(); const { saved } = exports('api'); saved.length = 0; document.addEventListener('invalid', e => e.preventDefault(), true); const btn = t => $$('main button').find(x => x.seen.includes(t)), log = () => JSON.stringify(saved); await click(btn('ابعت')); await click(btn('مسودة')); return await until(() => saved.length > 0) && log() === '[{"drug":"","status":"draft"}]'` },
                  { say: R`أول زرار إرسال، وهو بتاع Enter، هو «ابعت»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const put = (n, v) => { const P = { INPUT: HTMLInputElement, TEXTAREA: HTMLTextAreaElement, SELECT: HTMLSelectElement }[n.tagName].prototype; Object.getOwnPropertyDescriptor(P, 'value').set.call(n, v); n.dispatchEvent(new Event(n.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true })) }, F = n => $('main [name=' + n + ']'); await remount(); const { saved } = exports('api'); saved.length = 0; document.addEventListener('invalid', e => e.preventDefault(), true); const btn = t => $$('main button').find(x => x.seen.includes(t)), log = () => JSON.stringify(saved); const f = F('drug').form, first = [...f.elements].find(x => x.type === 'submit'); return first === btn('ابعت') && btn('مسودة').form === f` }
                ],
                bad: [
                  { why: "من غير formNoValidate: المسودة الفاضية بتقف", code: R`import { useState } from 'react'
import { savePrescription } from './api'

export default function App() {
  const [message, setMessage] = useState('')

  async function sendAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'sent'))
  }

  async function draftAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'draft'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>الدوا <input name="drug" required /></label>{' '}
        <button>ابعت للصيدلية</button>{' '}
        <button formAction={draftAction}>مسودة</button>
      </form>
      <p role="status">{message}</p>
    </main>
  )
}
//// api.js
export const saved = []

export async function savePrescription(drug, status) {
  saved.push({ drug, status })
  return status === 'sent' ? 'اتبعتت للصيدلية' : 'اتحفظت مسودة'
}` },
                  { why: "شال required بدل ما يستثني المسودة", code: R`import { useState } from 'react'
import { savePrescription } from './api'

export default function App() {
  const [message, setMessage] = useState('')

  async function sendAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'sent'))
  }

  async function draftAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'draft'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>الدوا <input name="drug" /></label>{' '}
        <button>ابعت للصيدلية</button>{' '}
        <button formAction={draftAction}>مسودة</button>
      </form>
      <p role="status">{message}</p>
    </main>
  )
}
//// api.js
export const saved = []

export async function savePrescription(drug, status) {
  saved.push({ drug, status })
  return status === 'sent' ? 'اتبعتت للصيدلية' : 'اتحفظت مسودة'
}` },
                  { why: "noValidate على الفورم كله: «ابعت» الفاضية عدّت", code: R`import { useState } from 'react'
import { savePrescription } from './api'

export default function App() {
  const [message, setMessage] = useState('')

  async function sendAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'sent'))
  }

  async function draftAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'draft'))
  }

  return (
    <main>
      <form action={sendAction} noValidate>
        <label>الدوا <input name="drug" required /></label>{' '}
        <button>ابعت للصيدلية</button>{' '}
        <button formAction={draftAction} formNoValidate>مسودة</button>
      </form>
      <p role="status">{message}</p>
    </main>
  )
}
//// api.js
export const saved = []

export async function savePrescription(drug, status) {
  saved.push({ drug, status })
  return status === 'sent' ? 'اتبعتت للصيدلية' : 'اتحفظت مسودة'
}` },
                  { why: "onClick على المسودة من غير منع الإرسال: بتتحفظ وتتبعت", code: R`import { useState } from 'react'
import { savePrescription } from './api'

export default function App() {
  const [message, setMessage] = useState('')

  async function sendAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'sent'))
  }

  async function draftAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'draft'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>الدوا <input name="drug" required /></label>{' '}
        <button>ابعت للصيدلية</button>{' '}
        <button onClick={e => draftAction(new FormData(e.currentTarget.form))}>مسودة</button>
      </form>
      <p role="status">{message}</p>
    </main>
  )
}
//// api.js
export const saved = []

export async function savePrescription(drug, status) {
  saved.push({ drug, status })
  return status === 'sent' ? 'اتبعتت للصيدلية' : 'اتحفظت مسودة'
}` },
                  { why: "المسودة الأول: Enter بقى يحفظ مسودة", code: R`import { useState } from 'react'
import { savePrescription } from './api'

export default function App() {
  const [message, setMessage] = useState('')

  async function sendAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'sent'))
  }

  async function draftAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'draft'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>الدوا <input name="drug" required /></label>{' '}
        <button formAction={draftAction} formNoValidate>مسودة</button>{' '}
        <button>ابعت للصيدلية</button>
      </form>
      <p role="status">{message}</p>
    </main>
  )
}
//// api.js
export const saved = []

export async function savePrescription(drug, status) {
  saved.push({ drug, status })
  return status === 'sent' ? 'اتبعتت للصيدلية' : 'اتحفظت مسودة'
}` }
                ],
                also: [R`import { useState } from 'react'
import { savePrescription } from './api'

export default function App() {
  const [message, setMessage] = useState('')

  async function saveAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), formData.get('status')))
  }

  return (
    <main>
      <form action={saveAction}>
        <label>الدوا <input name="drug" required /></label>{' '}
        <button name="status" value="sent">ابعت للصيدلية</button>{' '}
        <button name="status" value="draft" formNoValidate>مسودة</button>
      </form>
      <p role="status">{message}</p>
    </main>
  )
}
//// api.js
export const saved = []

export async function savePrescription(drug, status) {
  saved.push({ drug, status })
  return status === 'sent' ? 'اتبعتت للصيدلية' : 'اتحفظت مسودة'
}`,
                  R`import { useState } from 'react'
import { savePrescription } from './api'

export default function App() {
  const [message, setMessage] = useState('')

  async function sendAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'sent'))
  }

  async function draftAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'draft'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>الدوا <input name="drug" required /></label>{' '}
        <button>ابعت للصيدلية</button>{' '}
        <button type="button" onClick={e => draftAction(new FormData(e.currentTarget.form))}>مسودة</button>
      </form>
      <p role="status">{message}</p>
    </main>
  )
}
//// api.js
export const saved = []

export async function savePrescription(drug, status) {
  saved.push({ drug, status })
  return status === 'sent' ? 'اتبعتت للصيدلية' : 'اتحفظت مسودة'
}`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useState } from 'react'
import { savePrescription } from './api'

export default function App() {
  const [message, setMessage] = useState('')

  async function sendAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'sent'))
  }

  async function draftAction(formData) {
    setMessage(await savePrescription(formData.get('drug'), 'draft'))
  }

  return (
    <main>
      <form action={sendAction}>
        <label>الدوا <input name="drug" required /></label>{' '}
        <button>ابعت للصيدلية</button>{' '}
        <button formAction={draftAction} formNoValidate>مسودة</button>
      </form>
      <p role="status">{message}</p>
    </main>
  )
}
//// api.js
export const saved = []

export async function savePrescription(drug, status) {
  saved.push({ drug, status })
  return status === 'sent' ? 'اتبعتت للصيدلية' : 'اتحفظت مسودة'
}
~~~

- [[formAction]] على الزرار بتشتغل بدل [[action]] بتاعة الفورم، وبنفس الـ [[FormData]].
- [[formNoValidate]] بتعدّي الفحص للزرار ده بس. [[noValidate]] على الفورم بتعدّيه للكل.
- حل تاني سليم: [[name="status" value="draft"]] على الزرار، ودالة واحدة بتقرا [[formData.get('status')]].
- **الغلطة الشائعة:** [[onClick]] على زرار إرسال. الـ click اشتغلت، وبعدها الفورم اتبعت برضه.` },
            { lvl: "تطبيق", t: R`**«إلغاء» مبيلغيش:** الزرار بيقول «بيلغي…» وبيرجع، والحجز مكانه، ومفيش خطأ. لاقي السبب وصلّحه، والسيرفر لازم يوصله الرقم رقم. (من «للرجوع»)`,
              done: R`الحجز اللي اتداس عليه بيختفي لوحده، و [[cancelled]] عند السيرفر فيها [[7]] مش [["7"]].`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { startTransition, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { cancelBooking } from './api'

function CancelButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيلغي…' : 'إلغاء'}
    </button>
  )
}

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 7, name: 'سلمى' },
    { id: 8, name: 'كريم' },
    { id: 9, name: 'منى' },
  ])

  async function cancelAction(formData) {
    const id = formData.get('id')
    await cancelBooking(id)
    startTransition(() => setBookings(old => old.filter(booking => booking.id !== id)))
  }

  return (
    <main>
      <ul>
        {bookings.map(booking => (
          <li key={booking.id}>
            <form action={cancelAction}>
              <input type="hidden" name="id" value={booking.id} />
              {booking.name} <CancelButton />
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// api.js
export const cancelled = []

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 400))
  cancelled.push(id)
}`,
                checks: [
                  { say: R`إلغاء سلمى: اختفت لوحدها`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { cancelled } = exports('api'); cancelled.length = 0; const rows = () => $$('main li').map(x => x.seen), hit = n => click($$('main li').find(x => x.seen.includes(n)).querySelector('button')); await hit('سلمى'); await pass(450); return await until(() => rows().length === 2 && !rows().join().includes('سلمى')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`السيرفر وصله [[7]] رقم`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { cancelled } = exports('api'); cancelled.length = 0; const rows = () => $$('main li').map(x => x.seen), hit = n => click($$('main li').find(x => x.seen.includes(n)).querySelector('button')); await hit('سلمى'); await pass(450); return await until(() => cancelled.length === 1) && cancelled[0] === 7 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«بيلغي…» على صفها بس`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { cancelled } = exports('api'); cancelled.length = 0; const rows = () => $$('main li').map(x => x.seen), hit = n => click($$('main li').find(x => x.seen.includes(n)).querySelector('button')); await hit('كريم'); if (!await until(() => rows().some(x => x.includes('بيلغي')))) return false; const r = rows().filter(x => x.includes('بيلغي')); return r.length === 1 && r[0].includes('كريم') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`اتنين بسرعة: الاتنين اختفوا، ومنى فاضلة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { cancelled } = exports('api'); cancelled.length = 0; const rows = () => $$('main li').map(x => x.seen), hit = n => click($$('main li').find(x => x.seen.includes(n)).querySelector('button')); await hit('سلمى'); await hit('كريم'); await pass(450); await pass(450); return await until(() => rows().length === 1 && rows()[0].includes('منى')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "مقارنة بـ != : الصف اختفى، والسيرفر لسه وصله نص", code: R`import { startTransition, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { cancelBooking } from './api'

function CancelButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيلغي…' : 'إلغاء'}
    </button>
  )
}

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 7, name: 'سلمى' },
    { id: 8, name: 'كريم' },
    { id: 9, name: 'منى' },
  ])

  async function cancelAction(formData) {
    const id = formData.get('id')
    await cancelBooking(id)
    startTransition(() => setBookings(old => old.filter(booking => booking.id != id)))
  }

  return (
    <main>
      <ul>
        {bookings.map(booking => (
          <li key={booking.id}>
            <form action={cancelAction}>
              <input type="hidden" name="id" value={booking.id} />
              {booking.name} <CancelButton />
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// api.js
export const cancelled = []

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 400))
  cancelled.push(id)
}` },
                  { why: "bind، بس الدالة لسه مستنية formData الأول", code: R`import { startTransition, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { cancelBooking } from './api'

function CancelButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيلغي…' : 'إلغاء'}
    </button>
  )
}

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 7, name: 'سلمى' },
    { id: 8, name: 'كريم' },
    { id: 9, name: 'منى' },
  ])

  async function cancelAction(formData, id) {
    await cancelBooking(id)
    startTransition(() => setBookings(old => old.filter(booking => booking.id !== id)))
  }

  return (
    <main>
      <ul>
        {bookings.map(booking => (
          <li key={booking.id}>
            <form action={cancelAction.bind(null, booking.id)}>
              {booking.name} <CancelButton />
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// api.js
export const cancelled = []

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 400))
  cancelled.push(id)
}` },
                  { why: "الدالة اتنادت وقت الرسم", code: R`import { startTransition, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { cancelBooking } from './api'

function CancelButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيلغي…' : 'إلغاء'}
    </button>
  )
}

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 7, name: 'سلمى' },
    { id: 8, name: 'كريم' },
    { id: 9, name: 'منى' },
  ])

  async function cancelAction(id) {
    await cancelBooking(id)
    startTransition(() => setBookings(old => old.filter(booking => booking.id !== id)))
  }

  return (
    <main>
      <ul>
        {bookings.map(booking => (
          <li key={booking.id}>
            <form action={cancelAction(booking.id)}>
              {booking.name} <CancelButton />
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// api.js
export const cancelled = []

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 400))
  cancelled.push(id)
}` },
                  { why: "filter على النسخة القديمة: اتنين بسرعة بيرجّعوا واحد", code: R`import { startTransition, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { cancelBooking } from './api'

function CancelButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيلغي…' : 'إلغاء'}
    </button>
  )
}

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 7, name: 'سلمى' },
    { id: 8, name: 'كريم' },
    { id: 9, name: 'منى' },
  ])

  async function cancelAction(id) {
    await cancelBooking(id)
    startTransition(() => setBookings(bookings.filter(booking => booking.id !== id)))
  }

  return (
    <main>
      <ul>
        {bookings.map(booking => (
          <li key={booking.id}>
            <form action={cancelAction.bind(null, booking.id)}>
              {booking.name} <CancelButton />
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// api.js
export const cancelled = []

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 400))
  cancelled.push(id)
}` }
                ],
                also: [R`import { startTransition, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { cancelBooking } from './api'

function CancelButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيلغي…' : 'إلغاء'}
    </button>
  )
}

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 7, name: 'سلمى' },
    { id: 8, name: 'كريم' },
    { id: 9, name: 'منى' },
  ])

  async function cancelAction(id) {
    await cancelBooking(id)
    startTransition(() => setBookings(old => old.filter(booking => booking.id !== id)))
  }

  return (
    <main>
      <ul>
        {bookings.map(booking => (
          <li key={booking.id}>
            <form action={() => cancelAction(booking.id)}>
              {booking.name} <CancelButton />
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// api.js
export const cancelled = []

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 400))
  cancelled.push(id)
}`,
                  R`import { startTransition, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { cancelBooking } from './api'

function CancelButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيلغي…' : 'إلغاء'}
    </button>
  )
}

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 7, name: 'سلمى' },
    { id: 8, name: 'كريم' },
    { id: 9, name: 'منى' },
  ])

  async function cancelAction(formData) {
    const id = Number(formData.get('id'))
    await cancelBooking(id)
    startTransition(() => setBookings(old => old.filter(booking => booking.id !== id)))
  }

  return (
    <main>
      <ul>
        {bookings.map(booking => (
          <li key={booking.id}>
            <form action={cancelAction}>
              <input type="hidden" name="id" value={booking.id} />
              {booking.name} <CancelButton />
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// api.js
export const cancelled = []

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 400))
  cancelled.push(id)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { startTransition, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { cancelBooking } from './api'

function CancelButton() {
  const { pending } = useFormStatus()
  return (
    <button aria-disabled={pending} onClick={e => pending && e.preventDefault()}>
      {pending ? 'بيلغي…' : 'إلغاء'}
    </button>
  )
}

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 7, name: 'سلمى' },
    { id: 8, name: 'كريم' },
    { id: 9, name: 'منى' },
  ])

  async function cancelAction(id) {
    await cancelBooking(id)
    startTransition(() => setBookings(old => old.filter(booking => booking.id !== id)))
  }

  return (
    <main>
      <ul>
        {bookings.map(booking => (
          <li key={booking.id}>
            <form action={cancelAction.bind(null, booking.id)}>
              {booking.name} <CancelButton />
            </form>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// api.js
export const cancelled = []

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 400))
  cancelled.push(id)
}
~~~

- كل حاجة خارجة من [[FormData]] نص: [["7"]]. و [[7 !== "7"]] دايمًا صح، فالـ filter مشالش حد.
- [[bind(null, booking.id)]] بتحط الرقم أول argument، وبيفضل رقم. [[() => cancelAction(booking.id)]] نفس النتيجة هنا.
- أو سيب الخانة المخفية واكتب [[Number(formData.get('id'))]].
- كل صف فورم لوحده، فـ [[useFormStatus]] عارف مين اللي بيتلغي.
- **الغلطة الشائعة:** [[!=]] مكان [[!==]]. الشاشة اتصلحت، والسيرفر لسه بيستلم نص.` },
            { lvl: "تحدي", t: R`**المؤشر راح فين؟** في [[react-lab]]، قارن [[disabled]] بـ [[aria-disabled]] بالكيبورد. (من قسم ٢)

1. فورم فيه خانة وزرار إرسال، والدالة بتستنى ثانيتين. الزرار فيه [[disabled={pending}]].
2. [[npm run dev]]، وافتح الـ Console واكتب السطر اللي تحت.
3. دوس في الصفحة، وروح للزرار بـ Tab، ودوس Enter، واستنى الرد.
4. نفس الكلام بـ [[aria-disabled]] و [[preventDefault]].

~~~js
setInterval(() => console.log(document.activeElement.tagName), 500)
~~~`,
              done: R`سطرين من الـ Console لكل نسخة: وهو بيتبعت، وبعد الرد.`,
              sol: R`اللي طلع معانا (React 19.3.1، و Chrome 159):

| | قبل | وهو بيتبعت | بعد الرد |
|---|---|---|---|
| [[disabled]] | BUTTON | BODY | BODY |
| [[aria-disabled]] | BUTTON | BUTTON | BUTTON |

- عنصر [[disabled]] مينفعش يبقى عليه المؤشر، فـ Chrome بيشيله. ولما الزرار يرجع شغال، محدش بيرجّع المؤشر.
- قارئ الشاشة بيقرا من مكان المؤشر. على [[body]] هو تايه، ومسمعش «اتسجل».
- **الغلطة الشائعة:** تجرّب بالماوس بس. بالماوس النسختين شكلهم واحد.` }
          ],
          sol: R`الـ throw مبيصفّرش الخانات، بس الـ boundary بيشيل الفورم كله وفيه اللي اتكتب. «حاول تاني» بيرسم فورم جديد فاضي. فالخطأ المتوقع يرجع كقيمة، والـ throw للي مش متوقع.`,
          ref: [
            { t: "react.dev: <form>", url: "https://react.dev/reference/react-dom/components/form" },
            { t: "react.dev: useFormStatus", url: "https://react.dev/reference/react-dom/hooks/useFormStatus" },
            { t: "react.dev: requestFormReset", url: "https://react.dev/reference/react-dom/requestFormReset" }
          ]
        },
        {
          cmd: "useActionState",
          title: "نتيجة الـ action، وانتظارها، وطابور الضغطات في hook واحد",
          learn: R`تمسك رد السيرفر في state واحدة: خطأ كل خانة، واللي اتكتب، ورسالة النجاح. وتعرف ليه ٣ ضغطات سريعة بيتنفذوا واحدة واحدة، وإمتى ده بيضايق.`,
          out: R`فورم حجز كل خطأ فيه تحت خانته والمؤشر بيروحله، وجدول تختار بيه بين [[useReducer]] و [[useActionState]].`,
          pre: [{ to: "react/form actions", why: R`الـ reset، و [[defaultValue]] من الـ state` }, { to: "react/async transitions", why: R`[[isPending]]، ومين بيمسك الخطأ` }, { to: "react/useReducer", why: R`state جديدة من القديمة وحدث` }],
          desc: R`في «form actions» كان عندك [[typed]] و [[error]] ولفّة [[startTransition]]. [[useActionState]] بتخلّيهم حاجة واحدة: اللي الدالة **ترجّعه** هو الـ state الجديدة. ومعاها [[isPending]]، وطابور: كل ضغطة بتستنى اللي قبلها وتاخد نتيجتها.`,
          example: R`import { useActionState, useEffect, useRef } from 'react'
import { bookSlot } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function bookAction(previous, formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await bookSlot(typed)
  if (errors) return { ...empty, ...typed, errors }
  return { ...empty, done: 'اتحجز باسم ' + typed.name }
}

export default function BookingForm() {
  const [state, sendBooking, isPending] = useActionState(bookAction, empty)
  const { errors } = state
  const formRef = useRef(null)

  useEffect(() => {
    formRef.current.querySelector('[aria-invalid="true"]')?.focus()
  }, [errors])

  return (
    <form ref={formRef} action={sendBooking}>
      <label htmlFor="name">المريض</label>
      <input id="name" name="name" defaultValue={state.name}
        aria-invalid={!!errors.name} aria-describedby="name-error" />
      <p id="name-error">{errors.name}</p>
      <label htmlFor="phone">الموبايل</label>
      <input id="phone" name="phone" defaultValue={state.phone}
        aria-invalid={!!errors.phone} aria-describedby="phone-error" />
      <p id="phone-error">{errors.phone}</p>
      <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
        {isPending ? 'بيحجز…' : 'احجز'}
      </button>
      <p role="status">{isPending ? '' : state.done}</p>
    </form>
  )
}`,
          try: R`شيل [[...typed]] من سطر [[if (errors)]] وابعت رقم ناقص: إيه اللي ضاع؟ وبعدها رجّعها، وشيل [[...empty]] من آخر [[return]] وابعت صح.`,
          flag: "script",
          deep: {
            why: R`كذا [[useState]] لنتيجة واحدة، وكل فرع لازم يفتكر يظبطهم كلهم. هنا الفرع بيرجّع object كامل.`,
            how: R`الدالة اللي بترجع من الـ hook بتحط اللي بعته في طابور. React بتشغّل أول واحد بالـ state الحالية، وتستنى الـ promise، وتشغّل اللي بعده **باللي رجع**. والشاشة بتترسم مرة واحدة لما الطابور يفضى، لأن الكل transition. و [[isPending]] بتفضل [[true]] من أول ضغطة لحد آخر رد.`,
            when: R`أخطاء من السيرفر، أو ضغطات كل واحدة مبنية على اللي قبلها. طلبات مستقلة وكل واحد يظهر أول ما يخلص؟ [[useState]] و handler عادي. منطق شاشة من غير سيرفر؟ [[useReducer]] (قسم ٥).`,
            mistakes: R`فرع من غير [[return]]: الـ state بقت [[undefined]] والرسمة اللي بعدها بتقع. تناديها من [[onClick]] من غير [[startTransition]] (قسم ٣). [[throw]] لخطأ متوقع، فباقي الطابور بيتلغي (قسم ٤).`
          },
          teach: R`## المشكلة: تلات حتت لحاجة واحدة

~~~jsx
const [typed, setTyped] = useState(empty)
const [error, setError] = useState('')

async function saveAction(formData) {
  const visit = Object.fromEntries(formData)
  const result = await saveVisit(visit)
  startTransition(() => {
    setError(result.error ?? '')
    setTyped(result.error ? visit : empty)
  })
}
~~~

[[typed]] و [[error]] بيتغيروا سوا دايمًا، وكل فرع لازم يفتكر الاتنين واللفّة. وهما في الحقيقة حاجة واحدة: **آخر الإرسال ده قال إيه**.

---

## ١. اللي بترجّعه هو الـ state

~~~react 270 App.jsx
import { useActionState, useEffect, useRef } from 'react'
import { bookSlot } from './api'

const empty = { phone: '', error: '', done: '' }

async function bookAction(previous, formData) {
  const phone = formData.get('phone')
  if (!/^01\d{9}$/.test(phone)) return { ...empty, phone, error: '11 رقم، وأوله 01' }
  const result = await bookSlot(phone)
  if (result.error) return { ...empty, phone, error: result.error }
  return { ...empty, done: 'اتحجز، رقمك ' + result.number }
}

export default function App() {
  const [state, sendBooking, isPending] = useActionState(bookAction, empty)
  const phoneRef = useRef(null)

  useEffect(() => {
    if (state.error) phoneRef.current.focus()
  }, [state])

  return (
    <form action={sendBooking}>
      <label htmlFor="phone">الموبايل </label>
      <input id="phone" name="phone" ref={phoneRef} defaultValue={state.phone}
        aria-invalid={!!state.error} aria-describedby="phone-error" />
      <p id="phone-error">{state.error}</p>
      <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
        {isPending ? 'بيحجز…' : 'احجز'}
      </button>
      <p role="status">{isPending ? '' : state.done}</p>
    </form>
  )
}
//// api.js
export async function bookSlot(phone) {
  await new Promise(done => setTimeout(done, 700))
  return phone.endsWith('0') ? { error: 'الرقم ده عنده حجز النهارده' } : { number: 14 }
}
~~~

جرّب ٣ أرقام: [[0100]]، وبعدها [[01012345670]]، وبعدها [[01012345678]].

- **[[previous]]** أول argument: آخر حاجة رجعت. [[formData]] بقت **التاني**. لو كتبت [[bookAction(formData)]] هتلاقي [[formData.get is not a function]].
- **كل فرع بيرجّع object كامل.** [[...empty]] بتمسح القديم، وبعدها حط الجديد.
- **الـ reset لسه بيحصل** (الدرس اللي فات)، و [[defaultValue={state.phone}]] هي اللي بترجّع الرقم.
- **الرد في الآخر هو الحكم.** فحص المتصفح بيسرّع بس. السيرفر لازم يفحص كل حاجة تاني.

### الخطأ على خانته

[[aria-describedby]] بتخلي قارئ الشاشة يقول الرسالة مع الخانة، زي ما عملنا في درس «useId». والمؤشر بيروح للخانة الغلط من [[useEffect]]. اعتمادها [[state]] كلها مش [[state.error]]: نفس الغلطة مرتين بترجّع object جديد، فالمؤشر بيروح تاني.

---

## ٢. ٣ ضغطات = طابور

كل ضغطة محتاجة نتيجة اللي قبلها، فـ React بتشغّلهم واحدة واحدة. السيرفر هنا بيسرع كل مرة: 0.6، وبعدها 0.3، وبعدها 0.1. دوس ٣ مرات بسرعة:

~~~react 190 App.jsx
import { startTransition, useActionState } from 'react'
import { addPerson } from './api'
import { at } from './clock'

async function addAction(people) {
  at('بدأت، ومعاها ' + people)
  const next = await addPerson(people)
  at('خلصت: ' + next)
  return next
}

export default function App() {
  const [people, add, isPending] = useActionState(addAction, 0)

  return (
    <main>
      <button onClick={() => { at('دوسة'); startTransition(() => add()) }}>زوّد فرد</button>
      <p>{people} أفراد {isPending && '(بيحسب…)'}</p>
    </main>
  )
}
//// api.js
const delays = [600, 300, 100]
let calls = 0

export async function addPerson(people) {
  const ms = delays[calls++ % 3]
  await new Promise(done => setTimeout(done, ms))
  return people + 1
}
//// clock.js helper
let start = -Infinity

export function at(text) {
  const now = performance.now()
  if (now - start > 3000) start = now
  console.log(((now - start) / 1000).toFixed(1) + 's  ' + text)
}
~~~

~~~text
0.0s  دوسة
0.0s  بدأت، ومعاها 0
0.1s  دوسة
0.2s  دوسة
0.6s  خلصت: 1
0.6s  بدأت، ومعاها 1
0.9s  خلصت: 2
0.9s  بدأت، ومعاها 2
1.0s  خلصت: 3
~~~

الرد السريع مسبقش البطيء، والنهاية 3 صح. قارنها بـ «الردود بالمقلوب» في «async transitions».

التمن وقت: ٣ × وقت الطلب، والشاشة فضلت على 0 لحد ما الطابور كله خلص. 1 و 2 **مترسموش خالص**. عايز الرقم يتغير مع الدوسة؟ «useOptimistic».

---

## ٣. من زرار مش فورم

الفورم و [[ActionButton]] بيلفّوا لوحدهم. من [[onClick]] اللفّة عليك. وممكن تبعت أي قيمة، زي [[dispatch]] بتاعة [[useReducer]]:

~~~react 220 App.jsx
import { startTransition, useActionState } from 'react'
import { priceOf } from './api'

async function billAction(bill, action) {
  switch (action.type) {
    case 'added':
      return { ...bill, total: bill.total + (await priceOf(action.service)) }
    case 'cleared':
      return { total: 0 }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export default function App() {
  const [bill, send, isPending] = useActionState(billAction, { total: 0 })

  return (
    <main>
      <button onClick={() => startTransition(() => send({ type: 'added', service: 'كشف' }))}>كشف</button>{' '}
      <button onClick={() => send({ type: 'added', service: 'أشعة' })}>أشعة، من غير لفّة</button>{' '}
      <button onClick={() => startTransition(() => send({ type: 'cleared' }))}>فضّي</button>
      <p>الحساب: {bill.total} {isPending && '(بيحسب…)'}</p>
    </main>
  )
}
//// api.js
const prices = { 'كشف': 200, 'أشعة': 350 }

export async function priceOf(service) {
  await new Promise(done => setTimeout(done, 1000))
  return prices[service]
}
~~~

«أشعة» بتزوّد الحساب، بس «بيحسب…» مبتظهرش، والـ Console فيه:

~~~text
An async function with useActionState was called outside of a transition. This is likely not what you intended (for example, isPending will not update correctly). Either call the returned function inside startTransition, or pass it to an $__btaction$__bt or $__btformAction$__bt prop.
~~~

الرسالة بتطلع للدالة الـ [[async]] بس. العادية ساكتة.

---

## ٤. رجّع الخطأ، ولا ارميه؟

الأول بيرجّع الخطأ، والتاني بيرميه. دوس كل واحد ٤ مرات بسرعة. المرة التانية بتفشل:

~~~react 280 App.jsx
import { Component, startTransition, useActionState } from 'react'
import { makeServer } from './api'

class Boundary extends Component {
  state = { hasError: false }
  static getDerivedStateFromError() { return { hasError: true } }
  render() { return this.state.hasError ? <p>وقع، والـ boundary مكانه</p> : this.props.children }
}

const forReturn = makeServer('رجّع')
const forThrow = makeServer('ارمي')

async function returnAction(state) {
  try {
    await forReturn()
    return { ...state, done: state.done + 1 }
  } catch (reason) {
    return { ...state, errors: [...state.errors, reason.message] }
  }
}

async function throwAction(state) {
  await forThrow()
  return { ...state, done: state.done + 1 }
}

function Counter({ label, action }) {
  const [state, run] = useActionState(action, { done: 0, errors: [] })
  return (
    <p>
      <button onClick={() => startTransition(() => run())}>{label}</button>{' '}
      نجح {state.done} <span role="alert">{state.errors.join('، ')}</span>
    </p>
  )
}

export default function App() {
  return (
    <main>
      <Boundary><Counter label="رجّع" action={returnAction} /></Boundary>
      <Boundary><Counter label="ارمي" action={throwAction} /></Boundary>
    </main>
  )
}
//// api.js
export function makeServer(name) {
  let calls = 0
  return async () => {
    calls += 1
    const turn = calls
    console.log(name + ': طلب ' + turn + ' وصل السيرفر')
    await new Promise(done => setTimeout(done, 200))
    if (turn === 2) throw new Error('الطلب 2 اترفض')
  }
}
~~~

| | وصل السيرفر | الشاشة |
|---|---|---|
| رجّع | 1، 2، 3، 4 | نجح 3، و«الطلب 2 اترفض» |
| ارمي | 1، 2 | «وقع، والـ boundary مكانه» |

مع الرمي، 3 و 4 **موصلوش السيرفر أصلًا**، والـ boundary شال العدّاد. وفيه أسوأ: الطلب 1 نجح عند السيرفر، ولو حطيت في الـ boundary زرار «حاول تاني» (درس «ErrorBoundary»)، العدّاد هيبدأ من 0.

- **متوقع** (محجوز، ونت قطع): [[try/catch]] ورجّعه.
- **مش متوقع** (باج): ارمي.

وليه [[errors]] قايمة مش رسالة واحدة؟ لأن اللي في نص الطابور مبيترسمش. رسالة الطلب 2 كان الطلب 3 هيمسحها قبل ما حد يشوفها.

---

## ٥. [[useReducer]] ولا [[useActionState]]؟

| | [[useReducer]] | [[useActionState]] |
|---|---|---|
| الدالة | نقية، ومن غير [[await]] | [[async]] وتكلم السيرفر |
| بتشتغل إمتى | وقت الرسم، ومرتين في Strict Mode | مرة واحدة، برّه الرسم |
| ضغطات ورا بعض | كلها في نفس اللحظة | طابور، كل واحدة بتستنى |
| مين يناديها | أي handler | فورم، أو جوه [[startTransition]] |
| الشاشة بتتغير | فورًا | لما الطابور يخلص |
| مثال | تابات، وفلاتر، وخطوات فورم | حجز، وحفظ، ودفع |

وفيه اختيار تالت: **handler عادي** بـ [[useState]] و [[try/catch/finally]]. اختاره لما الطلبات ملهاش دعوة ببعض وكل واحد لازم يظهر أول ما يخلص، زي رفع كذا صورة. هنا الطابور هيرفعهم واحدة واحدة، و [[useTransition]] هتعرضهم كلهم مع أبطأ واحدة.

---

## الخلاصة

- [[const [state, send, isPending] = useActionState(action, first)]].
- [[action(previous, value)]]: اللي ترجّعه هو الـ state. كل فرع يرجّع object كامل.
- طابور بالترتيب: صح دايمًا، وبطيء أحيانًا.
- المتوقع يرجع، والباج يترمي.

---

## للرجوع: التفاصيل

### [[useActionState(action, first, permalink?)]]

- [[first]]: لأول رسمة بس. لو اتغيرت بعدها React مبتبصّش عليها.
- [[send]]: نفس الدالة في كل رسمة، فينفع تتساب من اعتماديات [[useEffect]].
- [[permalink]]: رابط، لفورم بيتبعت قبل ما الـ JavaScript يحمّل. محتاج سيرفر: «Server Functions».
- الوثائق بتسمّي الدالة [[reducerAction]]: reducer لأنها بتاخد القديم وترجّع الجديد، و Action لأنها جوه transition ومسموح لها تكلم السيرفر.
- الـ component اتشال؟ الطابور بيكمّل عند السيرفر للآخر.
- **[[set]] تانية جوه الدالة بعد [[await]]:** محتاجة [[startTransition]] زي أي action. من غيرها بتظهر لوحدها في النص، قبل النتيجة.
- **TypeScript:** نوع اللي بترجّعه لازم يبقى نفس نوع [[first]]. الدالة بتاخد [[Reply]] وأول state [[null]]؟ بيطلع [[error TS2769]]. اكتبها في الدالة: [[previous: Reply | null]].
- **مع Server Functions** (من الوثائق): [[first]] واللي بتبعته لازم يعدّوا على الشبكة: نص، ورقم، و array، و object عادي. دالة أو class لأ.

### الطابور بطيء: الغي القديم

لو بتسأل بس، ومش بتغيّر حاجة على السيرفر، القديم ملوش لازمة. [[AbortController]] بيخلّصه فورًا، فالجديد يبدأ:

~~~react 170 App.jsx
import { startTransition, useActionState, useRef } from 'react'
import { askPrice } from './api'

async function priceAction(old, { people, signal }) {
  try {
    return { people, total: await askPrice(people, signal) }
  } catch (reason) {
    if (signal.aborted) return old
    throw reason
  }
}

export default function App() {
  const [price, ask, isPending] = useActionState(priceAction, { people: 0, total: 0 })
  const lastRef = useRef(null)

  function pick(people) {
    lastRef.current?.abort()
    const control = new AbortController()
    lastRef.current = control
    startTransition(() => ask({ people, signal: control.signal }))
  }

  return (
    <main>
      {[1, 2, 3].map(n => <button key={n} onClick={() => pick(n)}>{n}</button>)}
      <p>{isPending ? 'بيحسب…' : price.people + ' أفراد: ' + price.total}</p>
    </main>
  )
}
//// api.js
export function askPrice(people, signal) {
  return new Promise((done, fail) => {
    const timer = setTimeout(() => done(people * 100), 1000)
    signal.addEventListener('abort', () => {
      clearTimeout(timer)
      fail(signal.reason)
    })
  })
}
~~~

٣ دوسات ورا بعض: السعر ظهر بعد ثانية من **آخر** دوسة. شيل سطر [[abort()]]، وكل دوسة بتزوّد ثانية: دوستين خدوا 2.0 ثانية.

حجز أو دفع؟ متلغيش. إلغاء الطلب مبيرجّعش اللي السيرفر عمله.

### ادّيها لـ component فيه [[action]] prop

[[<ActionButton action={send}>]]: الزرار بيلفّ لوحده، فمفيش [[startTransition]] عندك. ده الفرق بين prop اسمها [[action]] و prop اسمها [[onClick]]. والـ component يقدر كمان يعرض النتيجة قبل السيرفر: [[Stepper]] في «useOptimistic»، قسم «مع [[useActionState]]»، بياخد [[changeAction={save}]] ويغيّر الرقم مع الدوسة. شغّله هناك.

### ترجّع الـ state للأول

مفيش [[reset]] جاهز. قيمة متفق عليها، والدالة ترجّع الأول:

~~~jsx
async function addAction(state, value) {
  if (value === null) return first
  // …
}

<button onClick={() => startTransition(() => send(null))}>من الأول</button>
~~~

نسيت [[startTransition]]؟ الـ state بترجع، ومعاها رسالة قسم ٣ في الـ Console.

في فورم [[null]] مبتوصلش أبدًا: التاني دايمًا [[FormData]]. حط زرار [[<button name="intent" value="reset">]]، وافحص [[formData.get('intent')]]. وفي الحالتين، [[key]] جديدة على الـ component بترجّع كل حاجة للأول.

### رسايل تانية

| الرسالة | السبب |
|---|---|
| [[Cannot update action state while rendering.]] | ناديت [[send()]] وقت الرسم. مكانها handler |
| [[Cannot read properties of null (reading 'get')]] | [[formData]] أول argument، والـ state الأولى [[null]] |
| [[Cannot read properties of undefined]] بعد إرسال | فرع من غير [[return]] |`,
          lines: [
            R`كلهم من [[react]]، مش من [[react-dom]]`,
            R`نجح: بيرجّع [[{}]]. رفض: [[{ errors }]]`,
            R`كل فرع هيبدأ منه`,
            R`[[previous]] الأول، و [[formData]] بقت التاني`,
            R`الخانات زي ما اتكتبوا`,
            R`السيرفر هو اللي بيفحص`,
            R`رفض: المكتوب، ومعاه الأخطاء`,
            R`نجح: فاضي، ومعاه رسالة`,
            R`آخر الـ action`,
            R`الفورم، من غير [[useState]] ولا [[set]]`,
            R`آخر اللي رجع، والدالة، والانتظار`,
            R`اسم أقصر لأخطاء الخانات`,
            R`الفورم نفسه، عشان ندوّر جواه`,
            R`بعد كل رسمة الأخطاء اتغيرت فيها`,
            R`المؤشر على أول خانة غلط، لو فيه`,
            R`كل رد object جديد`,
            R`الشكل كله من [[state]] و [[isPending]]`,
            R`الفورم بيعمل اللفّة لوحده`,
            R`مربوط بالخانة عن طريق الـ [[id]]`,
            R`الـ reset بيرجع للي في الـ state`,
            R`غلط ولا لأ؟ ورسالتها فين؟`,
            R`رسالة الخانة، تحتها على طول`,
            R`نفس الربط لخانة الموبايل`,
            R`بترجع من نفس الـ state`,
            R`قارئ الشاشة بيقرا الرسالة معاها`,
            R`فاضية طول ما الرقم سليم`,
            R`مشغول؟ الـ click بيتلغي`,
            R`الكلام بيتغير طول الطابور`,
            R`من غير [[type]]: بيبعت`,
            R`بتستخبى مع كل إرسال جديد`,
            R`آخر الفورم بكل خاناته`,
            R`آخر الـ JSX`,
            R`آخر الـ component`
          ],
          practice: [
            { lvl: "سريع", t: R`**طابور من ٤:** الدالة دي على زرار، والسيرفر بيرد بعد 0.2 ثانية، والطلب التاني بيترفض. دوست ٤ مرات ورا بعض في لحظتها. (من أقسام ٢ و ٤)

~~~jsx
const [state, add, isPending] = useActionState(async (old) => {
  const result = await addPerson()
  if (result.error) return { ...old, error: result.error }
  return { count: old.count + 1, error: '' }
}, { count: 0, error: '' })
~~~

1. الشاشة فيها إيه بعد 0.5 ثانية؟
2. النهاية بعد كام ثانية؟ و [[count]] بكام؟
3. المستخدم شاف رسالة الرفض إمتى؟`,
              done: R`٣ إجابات، والتالتة بتقول إيه اللي محتاج يتغير في الكود.`,
              sol: R`شغّلناها:

1. 0، و [[isPending]] بـ [[true]]. نتيجة 1 و 2 رجعت، بس مترسمتش.
2. 0.8 ثانية (٤ × 0.2)، و [[count]] بـ 3.
3. **مشافهاش خالص.** الطلب 3 نجح ورجّع [[error: '']]، والرسمة الوحيدة جت بعد 4.

الحل: الأخطاء تتجمع في قايمة، [[errors: [...old.errors, result.error]]]، والنجاح ميمسحهاش.

**الغلطة الشائعة:** تجرّب بدوسة واحدة، تشوف الرسالة، وتقول «شغالة».` },
            { lvl: "تطبيق", t: R`**فورم فيه ٣ أعطال:** ابعته زي ما هو ويقع. صلّحه لحد ما كل الشروط تمشي: الرسالة مربوطة بخانتها، واللي اتكتب بيفضل مع الخطأ، والنجاح بيفضّي وميكسرش الصفحة. [[api.js]] هي السيرفر، متلمسهاش. (من قسم ١)`,
              done: R`فاضي وابعت: رسالتين. اسم صح ورقم ناقص: رسالة واحدة والاتنين مكانهم. صح: «اتفتح ملف» والخانات فاضية.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await saveCard(typed)
  if (errors) return { ...empty, errors }
  return { done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name} />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone} />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}`,
                checks: [
                  { say: R`فاضي: كل خانة معاها رسالتها، مربوطة بـ [[aria-describedby]]`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const put = (n, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(n, v); n.dispatchEvent(new Event('input', { bubbles: true })) }; const N = () => $('#name'), P = () => $('#phone'), said = i => { const n = $('#' + (i.getAttribute('aria-describedby') || 'zz').split(' ')[0]); return n ? n.seen.trim() : '' }, fill = async (a, b) => { put(N(), a); put(P(), b); await click('main form button') }; await fill('', ''); return await until(() => said(N()) === 'اكتب الاسم' && said(P()).includes('11 رقم') && N().getAttribute('aria-invalid') === 'true' && P().getAttribute('aria-invalid') === 'true')` },
                  { say: R`اسم صح ورقم ناقص: رسالة واحدة، والكلام مكانه`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const put = (n, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(n, v); n.dispatchEvent(new Event('input', { bubbles: true })) }; const N = () => $('#name'), P = () => $('#phone'), said = i => { const n = $('#' + (i.getAttribute('aria-describedby') || 'zz').split(' ')[0]); return n ? n.seen.trim() : '' }, fill = async (a, b) => { put(N(), a); put(P(), b); await click('main form button') }; await fill('سلمى', '0100'); if (!await until(() => said(P()).includes('11 رقم'))) return false; return await until(() => N().value === 'سلمى' && P().value === '0100') && said(N()) === '' && N().getAttribute('aria-invalid') !== 'true'` },
                  { say: R`القاعدة من السيرفر، مش مكتوبة في الصفحة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const put = (n, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(n, v); n.dispatchEvent(new Event('input', { bubbles: true })) }; const N = () => $('#name'), P = () => $('#phone'), said = i => { const n = $('#' + (i.getAttribute('aria-describedby') || 'zz').split(' ')[0]); return n ? n.seen.trim() : '' }, fill = async (a, b) => { put(N(), a); put(P(), b); await click('main form button') }; await remount(); exports('api').rules.name = v => v.length > 9 ? 'الاسم طويل' : ''; await fill('عبد الرحمن محمود', '01012345678'); return await until(() => said(N()) === 'الاسم طويل' && N().value === 'عبد الرحمن محمود')` },
                  { say: R`صح: «اتفتح ملف»، والخانات والرسايل فضيت، والصفحة شغالة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const put = (n, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(n, v); n.dispatchEvent(new Event('input', { bubbles: true })) }; const N = () => $('#name'), P = () => $('#phone'), said = i => { const n = $('#' + (i.getAttribute('aria-describedby') || 'zz').split(' ')[0]); return n ? n.seen.trim() : '' }, fill = async (a, b) => { put(N(), a); put(P(), b); await click('main form button') }; await fill('', '01'); if (!await until(() => said(N()) === 'اكتب الاسم')) return false; await fill('منى', '01012345678'); return await until(() => $('main [role=status]')?.seen.includes('اتفتح ملف منى') && N().value === '' && P().value === '' && said(N()) === '' && said(P()) === '')` }
                ],
                bad: [
                  { why: "صلّح ترتيب الـ arguments بس", code: R`import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(previous, formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await saveCard(typed)
  if (errors) return { ...empty, errors }
  return { done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name} />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone} />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}` },
                  { why: "الخطأ من غير اللي اتكتب", code: R`import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(previous, formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await saveCard(typed)
  if (errors) return { ...empty, errors }
  return { ...empty, done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name}
            aria-invalid={!!state.errors.name} aria-describedby="name-error" />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone}
            aria-invalid={!!state.errors.phone} aria-describedby="phone-error" />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}` },
                  { why: "النجاح من غير [[...empty]]: الصفحة بتقع بعد الحفظ", code: R`import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(previous, formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await saveCard(typed)
  if (errors) return { ...empty, ...typed, errors }
  return { done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name}
            aria-invalid={!!state.errors.name} aria-describedby="name-error" />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone}
            aria-invalid={!!state.errors.phone} aria-describedby="phone-error" />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}` },
                  { why: "النجاح بيبني على القديم: الأخطاء فاضلة", code: R`import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(previous, formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await saveCard(typed)
  if (errors) return { ...empty, ...typed, errors }
  return { ...previous, done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name}
            aria-invalid={!!state.errors.name} aria-describedby="name-error" />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone}
            aria-invalid={!!state.errors.phone} aria-describedby="phone-error" />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}` },
                  { why: "الرسايل مش مربوطة بالخانات", code: R`import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(previous, formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await saveCard(typed)
  if (errors) return { ...empty, ...typed, errors }
  return { ...empty, done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name}
            aria-invalid={!!state.errors.name} />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone}
            aria-invalid={!!state.errors.phone} />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}` },
                  { why: "الخطأ بيترمي", code: R`import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(previous, formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await saveCard(typed)
  if (errors) throw new Error('بيانات غلط')
  return { ...empty, done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name}
            aria-invalid={!!state.errors.name} aria-describedby="name-error" />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone}
            aria-invalid={!!state.errors.phone} aria-describedby="phone-error" />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}` }
                ],
                also: [R`import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(_, formData) {
  const typed = { name: formData.get('name'), phone: formData.get('phone') }
  const { errors } = await saveCard(typed)
  if (errors) return { ...empty, ...typed, errors }
  return { ...empty, done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name}
            aria-invalid={!!state.errors.name} aria-describedby="name-error" />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone}
            aria-invalid={!!state.errors.phone} aria-describedby="phone-error" />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}`,
                  R`import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(previous, formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await saveCard(typed)
  if (errors) return { ...previous, ...typed, errors, done: '' }
  return { ...empty, done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name}
            aria-invalid={!!state.errors.name} aria-describedby="name-error" />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone}
            aria-invalid={!!state.errors.phone} aria-describedby="phone-error" />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useActionState } from 'react'
import { saveCard } from './api'

const empty = { name: '', phone: '', errors: {}, done: '' }

async function cardAction(previous, formData) {
  const typed = Object.fromEntries(formData)
  const { errors } = await saveCard(typed)
  if (errors) return { ...empty, ...typed, errors }
  return { ...empty, done: 'اتفتح ملف ' + typed.name }
}

export default function App() {
  const [state, sendCard, isPending] = useActionState(cardAction, empty)

  return (
    <main>
      <form action={sendCard}>
        <p>
          <label htmlFor="name">المريض </label>
          <input id="name" name="name" defaultValue={state.name}
            aria-invalid={!!state.errors.name} aria-describedby="name-error" />{' '}
          <span id="name-error">{state.errors.name}</span>
        </p>
        <p>
          <label htmlFor="phone">الموبايل </label>
          <input id="phone" name="phone" defaultValue={state.phone}
            aria-invalid={!!state.errors.phone} aria-describedby="phone-error" />{' '}
          <span id="phone-error">{state.errors.phone}</span>
        </p>
        <button aria-disabled={isPending} onClick={e => isPending && e.preventDefault()}>
          {isPending ? 'بيفتح…' : 'افتح ملف'}
        </button>
        <p role="status">{state.done}</p>
      </form>
    </main>
  )
}
//// api.js
export const rules = {
  name: value => (value.trim() ? '' : 'اكتب الاسم'),
  phone: value => (/^01\d{9}$/.test(value) ? '' : '11 رقم، وأوله 01'),
}

export async function saveCard(card) {
  await new Promise(done => setTimeout(done, 100))
  const errors = {}
  for (const field in rules) {
    const error = rules[field](card[field])
    if (error) errors[field] = error
  }
  return Object.keys(errors).length > 0 ? { errors } : {}
}
~~~

الأعطال التلاتة:

1. [[cardAction(formData)]]: أول argument هو الـ state القديمة، فـ [[Object.fromEntries]] مسكت الحاجة الغلط.
2. الخطأ رجع من غير [[...typed]]: الـ reset رجّع الخانات لفاضي.
3. النجاح رجع من غير [[errors]]: الرسمة وقعت على [[state.errors.name]]، **بعد** ما الملف اتفتح عند السيرفر.

**والزرار بيمنع الدوسة التانية بنفسه.** الطابور بينفّذ الاتنين ورا بعض، مبيمنعش واحدة: من غير السطر ده، دوبل كليك فتح ملفين لمنى.

**الغلطة الشائعة:** تنسى خانة في فرع واحد. ابدأ كل فرع بـ [[...empty]].` },
            { lvl: "تطبيق", t: R`**٣ دوسات زوّدوا فرد واحد:** كل دوسة بتقرا [[people]] القديمة، فالسيرفر بيستلم 0 و 0 و 0. خلّي كل دوسة تستنى اللي قبلها وتاخد نتيجتها، من غير ما تقفل الزرار. (من أقسام ٢ و ٣)`,
              done: R`٣ دوسات سريعة: السيرفر استلم 0، 1، 2، والشاشة «3 أفراد»، و«بيحسب…» طول المدة.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'
import { addPerson } from './api'

export default function App() {
  const [people, setPeople] = useState(0)
  const [error, setError] = useState('')
  const [isPending, setIsPending] = useState(false)

  async function add() {
    setIsPending(true)
    const result = await addPerson(people)
    setIsPending(false)
    if (result.error) setError(result.error)
    else setPeople(result.people)
  }

  return (
    <main>
      <button type="button" onClick={add}>زوّد فرد</button>{' '}
      <span id="people">{people} أفراد</span> <span id="busy">{isPending ? 'بيحسب…' : ''}</span>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const limit = { max: 4 }
export const asked = []

export async function addPerson(people) {
  asked.push(people)
  await new Promise(done => setTimeout(done, asked.length % 2 ? 400 : 100))
  if (people >= limit.max) return { error: 'العربية فيها ' + limit.max + ' بس' }
  return { people: people + 1 }
}`,
                checks: [
                  { say: R`٣ دوسات بسرعة: 3 أفراد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { asked, limit } = exports('api'); asked.length = 0; const b = () => $('main button'), people = () => $('#people').seen.trim(), busy = () => $('#busy').seen.trim() !== '', err = () => $('main [role=alert]').seen.trim(); for (let i = 0; i < 3; i++) await click(b()); for (let i = 0; i < 4; i++) await pass(420); return await until(() => people() === '3 أفراد' && !busy()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`السيرفر استلم 0 وبعدها 1 وبعدها 2`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { asked, limit } = exports('api'); asked.length = 0; const b = () => $('main button'), people = () => $('#people').seen.trim(), busy = () => $('#busy').seen.trim() !== '', err = () => $('main [role=alert]').seen.trim(); for (let i = 0; i < 3; i++) await click(b()); for (let i = 0; i < 4; i++) await pass(420); return await until(() => asked.join() === '0,1,2') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«بيحسب…» من أول دوسة لآخر رد`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { asked, limit } = exports('api'); asked.length = 0; const b = () => $('main button'), people = () => $('#people').seen.trim(), busy = () => $('#busy').seen.trim() !== '', err = () => $('main [role=alert]').seen.trim(); if (busy()) return false; await click(b()); await click(b()); if (!await until(busy)) return false; await pass(420); await wait(20); if (!busy()) return false; await pass(420); await pass(420); return await until(() => !busy()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`العدد الأقصى: رسالة السيرفر ظهرت، والعدد زي ما هو`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { asked, limit } = exports('api'); asked.length = 0; const b = () => $('main button'), people = () => $('#people').seen.trim(), busy = () => $('#busy').seen.trim() !== '', err = () => $('main [role=alert]').seen.trim(); limit.max = 2; for (let i = 0; i < 3; i++) await click(b()); for (let i = 0; i < 4; i++) await pass(420); return await until(() => err().includes('2 بس') && people() === '2 أفراد') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "من غير startTransition: «بيحسب…» مبتظهرش", code: R`import { startTransition, useActionState } from 'react'
import { addPerson } from './api'

const first = { people: 0, error: '' }

async function addAction(state) {
  const result = await addPerson(state.people)
  return result.error ? { ...state, error: result.error } : { people: result.people, error: '' }
}

export default function App() {
  const [state, add, isPending] = useActionState(addAction, first)

  return (
    <main>
      <button type="button" onClick={() => add()}>زوّد فرد</button>{' '}
      <span id="people">{state.people} أفراد</span> <span id="busy">{isPending ? 'بيحسب…' : ''}</span>
      <p role="alert">{state.error}</p>
    </main>
  )
}
//// api.js
export const limit = { max: 4 }
export const asked = []

export async function addPerson(people) {
  asked.push(people)
  await new Promise(done => setTimeout(done, asked.length % 2 ? 400 : 100))
  if (people >= limit.max) return { error: 'العربية فيها ' + limit.max + ' بس' }
  return { people: people + 1 }
}` },
                  { why: "قفل الزرار: الدوسات بتضيع", code: R`import { startTransition, useActionState } from 'react'
import { addPerson } from './api'

const first = { people: 0, error: '' }

async function addAction(state) {
  const result = await addPerson(state.people)
  return result.error ? { ...state, error: result.error } : { people: result.people, error: '' }
}

export default function App() {
  const [state, add, isPending] = useActionState(addAction, first)

  return (
    <main>
      <button type="button" disabled={isPending} onClick={() => startTransition(() => add())}>زوّد فرد</button>{' '}
      <span id="people">{state.people} أفراد</span> <span id="busy">{isPending ? 'بيحسب…' : ''}</span>
      <p role="alert">{state.error}</p>
    </main>
  )
}
//// api.js
export const limit = { max: 4 }
export const asked = []

export async function addPerson(people) {
  asked.push(people)
  await new Promise(done => setTimeout(done, asked.length % 2 ? 400 : 100))
  if (people >= limit.max) return { error: 'العربية فيها ' + limit.max + ' بس' }
  return { people: people + 1 }
}` },
                  { why: "setPeople(p => p + 1): العدد 3، والسيرفر لسه استلم 0 و 0 و 0", code: R`import { useState } from 'react'
import { addPerson } from './api'

export default function App() {
  const [people, setPeople] = useState(0)
  const [error, setError] = useState('')
  const [isPending, setIsPending] = useState(false)

  async function add() {
    setIsPending(true)
    const result = await addPerson(people)
    setIsPending(false)
    if (result.error) setError(result.error)
    else setPeople(p => p + 1)
  }

  return (
    <main>
      <button type="button" onClick={add}>زوّد فرد</button>{' '}
      <span id="people">{people} أفراد</span> <span id="busy">{isPending ? 'بيحسب…' : ''}</span>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const limit = { max: 4 }
export const asked = []

export async function addPerson(people) {
  asked.push(people)
  await new Promise(done => setTimeout(done, asked.length % 2 ? 400 : 100))
  if (people >= limit.max) return { error: 'العربية فيها ' + limit.max + ' بس' }
  return { people: people + 1 }
}` },
                  { why: "الرسالة مع مسح العدد", code: R`import { startTransition, useActionState } from 'react'
import { addPerson } from './api'

const first = { people: 0, error: '' }

async function addAction(state) {
  const result = await addPerson(state.people)
  return result.error ? { ...first, error: result.error } : { people: result.people, error: '' }
}

export default function App() {
  const [state, add, isPending] = useActionState(addAction, first)

  return (
    <main>
      <button type="button" onClick={() => startTransition(() => add())}>زوّد فرد</button>{' '}
      <span id="people">{state.people} أفراد</span> <span id="busy">{isPending ? 'بيحسب…' : ''}</span>
      <p role="alert">{state.error}</p>
    </main>
  )
}
//// api.js
export const limit = { max: 4 }
export const asked = []

export async function addPerson(people) {
  asked.push(people)
  await new Promise(done => setTimeout(done, asked.length % 2 ? 400 : 100))
  if (people >= limit.max) return { error: 'العربية فيها ' + limit.max + ' بس' }
  return { people: people + 1 }
}` },
                  { why: "useTransition من غير طابور", code: R`import { startTransition, useState, useTransition } from 'react'
import { addPerson } from './api'

export default function App() {
  const [people, setPeople] = useState(0)
  const [error, setError] = useState('')
  const [isPending, start] = useTransition()

  function add() {
    start(async () => {
      const result = await addPerson(people)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setPeople(result.people)
      })
    })
  }

  return (
    <main>
      <button type="button" onClick={add}>زوّد فرد</button>{' '}
      <span id="people">{people} أفراد</span> <span id="busy">{isPending ? 'بيحسب…' : ''}</span>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const limit = { max: 4 }
export const asked = []

export async function addPerson(people) {
  asked.push(people)
  await new Promise(done => setTimeout(done, asked.length % 2 ? 400 : 100))
  if (people >= limit.max) return { error: 'العربية فيها ' + limit.max + ' بس' }
  return { people: people + 1 }
}` }
                ],
                also: [R`import { startTransition, useActionState } from 'react'
import { addPerson } from './api'

const first = { people: 0, error: '' }

async function addAction(state) {
  const { people = state.people, error = '' } = await addPerson(state.people)
  return { people, error }
}

export default function App() {
  const [state, add, isPending] = useActionState(addAction, first)

  return (
    <main>
      <button type="button" onClick={() => startTransition(() => add())}>زوّد فرد</button>{' '}
      <span id="people">{state.people} أفراد</span> <span id="busy">{isPending ? 'بيحسب…' : ''}</span>
      <p role="alert">{state.error}</p>
    </main>
  )
}
//// api.js
export const limit = { max: 4 }
export const asked = []

export async function addPerson(people) {
  asked.push(people)
  await new Promise(done => setTimeout(done, asked.length % 2 ? 400 : 100))
  if (people >= limit.max) return { error: 'العربية فيها ' + limit.max + ' بس' }
  return { people: people + 1 }
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { startTransition, useActionState } from 'react'
import { addPerson } from './api'

const first = { people: 0, error: '' }

async function addAction(state) {
  const result = await addPerson(state.people)
  return result.error ? { ...state, error: result.error } : { people: result.people, error: '' }
}

export default function App() {
  const [state, add, isPending] = useActionState(addAction, first)

  return (
    <main>
      <button type="button" onClick={() => startTransition(() => add())}>زوّد فرد</button>{' '}
      <span id="people">{state.people} أفراد</span> <span id="busy">{isPending ? 'بيحسب…' : ''}</span>
      <p role="alert">{state.error}</p>
    </main>
  )
}
//// api.js
export const limit = { max: 4 }
export const asked = []

export async function addPerson(people) {
  asked.push(people)
  await new Promise(done => setTimeout(done, asked.length % 2 ? 400 : 100))
  if (people >= limit.max) return { error: 'العربية فيها ' + limit.max + ' بس' }
  return { people: people + 1 }
}
~~~

- الدالة بتاخد [[state]] من React، مش من الرسمة. فالدوسة التانية معاها نتيجة الأولى حتى لو الشاشة لسه مترسمتش.
- [[startTransition]] من [[onClick]]، وإلا [[isPending]] مبتتغيرش.
- [[setPeople(p => p + 1)]] بيصلّح **الشاشة** بس: السيرفر لسه استلم 0 تلات مرات.
- **الغلطة الشائعة:** [[disabled={isPending}]]. الأرقام اتظبطت، والمستخدم بقى يستنى بين كل دوسة والتانية.` },
            { lvl: "تطبيق", t: R`**كريم وقّف التذكيرات كلها:** دوس على الأربعة ورا بعض. كريم ملوش رقم، والسيرفر بيرمي خطأ [[status]] بتاعه 422، فمنى وعمر موصلهمش حاجة. خلّي 422 رسالة في القايمة والباقي يكمّل. وأي خطأ تاني يروح للـ boundary. (من قسم ٤)`,
              done: R`«اتبعت 3»، و«كريم: مفيش رقم موبايل» ظاهرة، ومنى وعمر وصلوا السيرفر.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { startTransition, useActionState } from 'react'
import { Boundary } from './Boundary'
import { sendReminder } from './api'

const first = { sent: 0, errors: [] }

async function remindAction(state, name) {
  await sendReminder(name)
  return { ...state, sent: state.sent + 1 }
}

function Reminders() {
  const [state, remind, isPending] = useActionState(remindAction, first)

  return (
    <section>
      {['سلمى', 'كريم', 'منى', 'عمر'].map(name => (
        <button type="button" key={name} onClick={() => startTransition(() => remind(name))}>{name}</button>
      ))}
      <p id="sent">اتبعت {state.sent} {isPending && '(بيبعت…)'}</p>
      <ul role="alert">{state.errors.map(error => <li key={error}>{error}</li>)}</ul>
    </section>
  )
}

export default function App() {
  return <main><Boundary><Reminders /></Boundary></main>
}
//// api.js
export const people = {
  'سلمى': {},
  'كريم': { status: 422, message: 'كريم: مفيش رقم موبايل' },
  'منى': {},
  'عمر': {},
}
export const reached = []

export async function sendReminder(name) {
  reached.push(name)
  await new Promise(done => setTimeout(done, 100))
  const { status, message } = people[name]
  if (status) throw Object.assign(new Error(message), { status })
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">التذكيرات وقعت</p> : this.props.children
  }
}`,
                checks: [
                  { say: R`الأربعة وصلوا السيرفر بالترتيب، واتبعت 3`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { people, reached } = exports('api'); reached.length = 0; const hit = async n => click($$('main section button').find(x => x.seen.includes(n))), sent = () => $('#sent')?.seen || '', errs = () => $$('main ul[role=alert] li').map(x => x.seen), all = async () => { for (const n of ['سلمى', 'كريم', 'منى', 'عمر']) await hit(n); for (let i = 0; i < 5; i++) await pass(110) }; await all(); return await until(() => reached.join() === 'سلمى,كريم,منى,عمر' && sent().includes('اتبعت 3') && !sent().includes('بيبعت')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`رسالة كريم ظاهرة في الآخر`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { people, reached } = exports('api'); reached.length = 0; const hit = async n => click($$('main section button').find(x => x.seen.includes(n))), sent = () => $('#sent')?.seen || '', errs = () => $$('main ul[role=alert] li').map(x => x.seen), all = async () => { for (const n of ['سلمى', 'كريم', 'منى', 'عمر']) await hit(n); for (let i = 0; i < 5; i++) await pass(110) }; await all(); return await until(() => errs().join() === 'كريم: مفيش رقم موبايل') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`اتنين فشلوا: الرسالتين موجودين`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { people, reached } = exports('api'); reached.length = 0; const hit = async n => click($$('main section button').find(x => x.seen.includes(n))), sent = () => $('#sent')?.seen || '', errs = () => $$('main ul[role=alert] li').map(x => x.seen), all = async () => { for (const n of ['سلمى', 'كريم', 'منى', 'عمر']) await hit(n); for (let i = 0; i < 5; i++) await pass(110) }; people['سلمى'] = { status: 422, message: 'سلمى: الرقم ناقص' }; await all(); return await until(() => errs().length === 2 && errs()[0].includes('سلمى') && errs()[1].includes('كريم') && sent().includes('اتبعت 2')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`خطأ مش متوقع: الـ boundary`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { people, reached } = exports('api'); reached.length = 0; const hit = async n => click($$('main section button').find(x => x.seen.includes(n))), sent = () => $('#sent')?.seen || '', errs = () => $$('main ul[role=alert] li').map(x => x.seen), all = async () => { for (const n of ['سلمى', 'كريم', 'منى', 'عمر']) await hit(n); for (let i = 0; i < 5; i++) await pass(110) }; people['منى'] = { status: 500, message: 'السيرفر وقع' }; await hit('منى'); await pass(120); return await until(() => !!$('#broken')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "رسالة واحدة: كريم اتمسح", code: R`import { startTransition, useActionState } from 'react'
import { Boundary } from './Boundary'
import { sendReminder } from './api'

const first = { sent: 0, errors: [] }


async function remindAction(state, name) {
  try {
    await sendReminder(name)
    return { errors: [], sent: state.sent + 1 }
  } catch (reason) {
    if (reason.status !== 422) throw reason
    return { ...state, errors: [...state.errors, reason.message] }
  }
}

function Reminders() {
  const [state, remind, isPending] = useActionState(remindAction, first)

  return (
    <section>
      {['سلمى', 'كريم', 'منى', 'عمر'].map(name => (
        <button type="button" key={name} onClick={() => startTransition(() => remind(name))}>{name}</button>
      ))}
      <p id="sent">اتبعت {state.sent} {isPending && '(بيبعت…)'}</p>
      <ul role="alert">{state.errors.map(error => <li key={error}>{error}</li>)}</ul>
    </section>
  )
}

export default function App() {
  return <main><Boundary><Reminders /></Boundary></main>
}
//// api.js
export const people = {
  'سلمى': {},
  'كريم': { status: 422, message: 'كريم: مفيش رقم موبايل' },
  'منى': {},
  'عمر': {},
}
export const reached = []

export async function sendReminder(name) {
  reached.push(name)
  await new Promise(done => setTimeout(done, 100))
  const { status, message } = people[name]
  if (status) throw Object.assign(new Error(message), { status })
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">التذكيرات وقعت</p> : this.props.children
  }
}` },
                  { why: "catch بيبلع كل حاجة", code: R`import { startTransition, useActionState } from 'react'
import { Boundary } from './Boundary'
import { sendReminder } from './api'

const first = { sent: 0, errors: [] }

async function remindAction(state, name) {
  try {
    await sendReminder(name)
    return { ...state, sent: state.sent + 1 }
  } catch (reason) {
    return { ...state, errors: [...state.errors, reason.message] }
  }
}

function Reminders() {
  const [state, remind, isPending] = useActionState(remindAction, first)

  return (
    <section>
      {['سلمى', 'كريم', 'منى', 'عمر'].map(name => (
        <button type="button" key={name} onClick={() => startTransition(() => remind(name))}>{name}</button>
      ))}
      <p id="sent">اتبعت {state.sent} {isPending && '(بيبعت…)'}</p>
      <ul role="alert">{state.errors.map(error => <li key={error}>{error}</li>)}</ul>
    </section>
  )
}

export default function App() {
  return <main><Boundary><Reminders /></Boundary></main>
}
//// api.js
export const people = {
  'سلمى': {},
  'كريم': { status: 422, message: 'كريم: مفيش رقم موبايل' },
  'منى': {},
  'عمر': {},
}
export const reached = []

export async function sendReminder(name) {
  reached.push(name)
  await new Promise(done => setTimeout(done, 100))
  const { status, message } = people[name]
  if (status) throw Object.assign(new Error(message), { status })
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">التذكيرات وقعت</p> : this.props.children
  }
}` },
                  { why: "بيعدّ الفاشل كأنه اتبعت", code: R`import { startTransition, useActionState } from 'react'
import { Boundary } from './Boundary'
import { sendReminder } from './api'

const first = { sent: 0, errors: [] }

async function remindAction(state, name) {
  try {
    await sendReminder(name)
    return { ...state, sent: state.sent + 1 }
  } catch (reason) {
    if (reason.status !== 422) throw reason
    return { sent: state.sent + 1, errors: [...state.errors, reason.message] }
  }
}

function Reminders() {
  const [state, remind, isPending] = useActionState(remindAction, first)

  return (
    <section>
      {['سلمى', 'كريم', 'منى', 'عمر'].map(name => (
        <button type="button" key={name} onClick={() => startTransition(() => remind(name))}>{name}</button>
      ))}
      <p id="sent">اتبعت {state.sent} {isPending && '(بيبعت…)'}</p>
      <ul role="alert">{state.errors.map(error => <li key={error}>{error}</li>)}</ul>
    </section>
  )
}

export default function App() {
  return <main><Boundary><Reminders /></Boundary></main>
}
//// api.js
export const people = {
  'سلمى': {},
  'كريم': { status: 422, message: 'كريم: مفيش رقم موبايل' },
  'منى': {},
  'عمر': {},
}
export const reached = []

export async function sendReminder(name) {
  reached.push(name)
  await new Promise(done => setTimeout(done, 100))
  const { status, message } = people[name]
  if (status) throw Object.assign(new Error(message), { status })
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">التذكيرات وقعت</p> : this.props.children
  }
}` },
                  { why: "آخر خطأ بس", code: R`import { startTransition, useActionState } from 'react'
import { Boundary } from './Boundary'
import { sendReminder } from './api'

const first = { sent: 0, errors: [] }

async function remindAction(state, name) {
  try {
    await sendReminder(name)
    return { ...state, sent: state.sent + 1 }
  } catch (reason) {
    if (reason.status !== 422) throw reason
    return { ...state, errors: [reason.message] }
  }
}

function Reminders() {
  const [state, remind, isPending] = useActionState(remindAction, first)

  return (
    <section>
      {['سلمى', 'كريم', 'منى', 'عمر'].map(name => (
        <button type="button" key={name} onClick={() => startTransition(() => remind(name))}>{name}</button>
      ))}
      <p id="sent">اتبعت {state.sent} {isPending && '(بيبعت…)'}</p>
      <ul role="alert">{state.errors.map(error => <li key={error}>{error}</li>)}</ul>
    </section>
  )
}

export default function App() {
  return <main><Boundary><Reminders /></Boundary></main>
}
//// api.js
export const people = {
  'سلمى': {},
  'كريم': { status: 422, message: 'كريم: مفيش رقم موبايل' },
  'منى': {},
  'عمر': {},
}
export const reached = []

export async function sendReminder(name) {
  reached.push(name)
  await new Promise(done => setTimeout(done, 100))
  const { status, message } = people[name]
  if (status) throw Object.assign(new Error(message), { status })
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">التذكيرات وقعت</p> : this.props.children
  }
}` },
                  { why: "الخطأ اتبلع من غير رسالة", code: R`import { startTransition, useActionState } from 'react'
import { Boundary } from './Boundary'
import { sendReminder } from './api'

const first = { sent: 0, errors: [] }

async function remindAction(state, name) {
  try {
    await sendReminder(name)
    return { ...state, sent: state.sent + 1 }
  } catch (reason) {
    if (reason.status !== 422) throw reason
    return state
  }
}

function Reminders() {
  const [state, remind, isPending] = useActionState(remindAction, first)

  return (
    <section>
      {['سلمى', 'كريم', 'منى', 'عمر'].map(name => (
        <button type="button" key={name} onClick={() => startTransition(() => remind(name))}>{name}</button>
      ))}
      <p id="sent">اتبعت {state.sent} {isPending && '(بيبعت…)'}</p>
      <ul role="alert">{state.errors.map(error => <li key={error}>{error}</li>)}</ul>
    </section>
  )
}

export default function App() {
  return <main><Boundary><Reminders /></Boundary></main>
}
//// api.js
export const people = {
  'سلمى': {},
  'كريم': { status: 422, message: 'كريم: مفيش رقم موبايل' },
  'منى': {},
  'عمر': {},
}
export const reached = []

export async function sendReminder(name) {
  reached.push(name)
  await new Promise(done => setTimeout(done, 100))
  const { status, message } = people[name]
  if (status) throw Object.assign(new Error(message), { status })
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">التذكيرات وقعت</p> : this.props.children
  }
}` }
                ],
                also: [R`import { startTransition, useActionState } from 'react'
import { Boundary } from './Boundary'
import { sendReminder } from './api'

const first = { sent: 0, errors: [] }

async function remindAction(state, name) {
  const failed = await sendReminder(name).then(() => null, reason => reason)
  if (!failed) return { ...state, sent: state.sent + 1 }
  if (failed.status === 422) return { ...state, errors: state.errors.concat(failed.message) }
  throw failed
}

function Reminders() {
  const [state, remind, isPending] = useActionState(remindAction, first)

  return (
    <section>
      {['سلمى', 'كريم', 'منى', 'عمر'].map(name => (
        <button type="button" key={name} onClick={() => startTransition(() => remind(name))}>{name}</button>
      ))}
      <p id="sent">اتبعت {state.sent} {isPending && '(بيبعت…)'}</p>
      <ul role="alert">{state.errors.map(error => <li key={error}>{error}</li>)}</ul>
    </section>
  )
}

export default function App() {
  return <main><Boundary><Reminders /></Boundary></main>
}
//// api.js
export const people = {
  'سلمى': {},
  'كريم': { status: 422, message: 'كريم: مفيش رقم موبايل' },
  'منى': {},
  'عمر': {},
}
export const reached = []

export async function sendReminder(name) {
  reached.push(name)
  await new Promise(done => setTimeout(done, 100))
  const { status, message } = people[name]
  if (status) throw Object.assign(new Error(message), { status })
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">التذكيرات وقعت</p> : this.props.children
  }
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { startTransition, useActionState } from 'react'
import { Boundary } from './Boundary'
import { sendReminder } from './api'

const first = { sent: 0, errors: [] }

async function remindAction(state, name) {
  try {
    await sendReminder(name)
    return { ...state, sent: state.sent + 1 }
  } catch (reason) {
    if (reason.status !== 422) throw reason
    return { ...state, errors: [...state.errors, reason.message] }
  }
}

function Reminders() {
  const [state, remind, isPending] = useActionState(remindAction, first)

  return (
    <section>
      {['سلمى', 'كريم', 'منى', 'عمر'].map(name => (
        <button type="button" key={name} onClick={() => startTransition(() => remind(name))}>{name}</button>
      ))}
      <p id="sent">اتبعت {state.sent} {isPending && '(بيبعت…)'}</p>
      <ul role="alert">{state.errors.map(error => <li key={error}>{error}</li>)}</ul>
    </section>
  )
}

export default function App() {
  return <main><Boundary><Reminders /></Boundary></main>
}
//// api.js
export const people = {
  'سلمى': {},
  'كريم': { status: 422, message: 'كريم: مفيش رقم موبايل' },
  'منى': {},
  'عمر': {},
}
export const reached = []

export async function sendReminder(name) {
  reached.push(name)
  await new Promise(done => setTimeout(done, 100))
  const { status, message } = people[name]
  if (status) throw Object.assign(new Error(message), { status })
}
//// Boundary.jsx helper
import { Component } from 'react'

export class Boundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? <p id="broken" role="alert">التذكيرات وقعت</p> : this.props.children
  }
}
~~~

- [[throw]] بيلغي كل اللي في الطابور بعده. منى وعمر موصلوش السيرفر، ومفيش رسالة قالت كده.
- الأخطاء بتتجمع في [[errors]]، لأن الشاشة بتترسم مرة واحدة في الآخر.
- 422 متوقع. 500 مش متوقع، فـ [[throw reason]].
- **الغلطة الشائعة:** [[error: '']] في فرع النجاح. منى نجحت بعد كريم، ومسحت رسالته.` },
            { lvl: "تطبيق", t: R`**بيغيّر رأيه ٣ مرات:** السعر بيرد بعد نص ثانية. دوسة على «كشف» و«أشعة» و«تحليل» ورا بعض، والمستخدم بيستنى ثانية ونص. خلّيه يستنى آخر واحدة بس، والقديم يتلغي عند السيرفر. (من «للرجوع»)`,
              done: R`٣ دوسات: السعر بعد نص ثانية من آخر واحدة، و [[stopped]] فيها «كشف» و«أشعة».`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { startTransition, useActionState } from 'react'
import { askPrice } from './api'

async function priceAction(old, service) {
  return await askPrice(service)
}

export default function App() {
  const [price, ask, isPending] = useActionState(priceAction, 'اختار خدمة')

  function pick(service) {
    startTransition(() => ask(service))
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(service => (
        <button type="button" key={service} onClick={() => pick(service)}>{service}</button>
      ))}
      <p id="price">{isPending ? 'بيحسب…' : price}</p>
    </main>
  )
}
//// api.js
export const prices = { 'كشف': 200, 'أشعة': 350, 'تحليل': 120 }
export const stopped = []

export function askPrice(service, signal) {
  return new Promise((done, fail) => {
    const timer = setTimeout(() => done(service + ': ' + prices[service]), 500)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      stopped.push(service)
      fail(signal.reason)
    })
  })
}`,
                checks: [
                  { say: R`دوسة واحدة: السعر بعد نص ثانية، ومفيش حاجة اتلغت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { stopped } = exports('api'); stopped.length = 0; const b = $$('main button'), price = () => $('#price').seen; await click(b[1]); if (!await until(() => price().includes('بيحسب'))) return false; await pass(520); return await until(() => price() === 'أشعة: 350') && stopped.length === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`٣ دوسات: سعر آخر واحدة بعد نص ثانية بس`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { stopped } = exports('api'); stopped.length = 0; const b = $$('main button'), price = () => $('#price').seen; for (const x of b) await click(x); await pass(520); return await until(() => price() === 'تحليل: 120') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`القديمين اتلغوا عند السيرفر`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { stopped } = exports('api'); stopped.length = 0; const b = $$('main button'), price = () => $('#price').seen; for (const x of b) await click(x); await pass(520); return await until(() => stopped.join() === 'كشف,أشعة') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بعد ما خلصت: دوسة جديدة شغالة عادي`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { stopped } = exports('api'); stopped.length = 0; const b = $$('main button'), price = () => $('#price').seen; await click(b[0]); await click(b[2]); await pass(520); if (!await until(() => price() === 'تحليل: 120')) return false; await click(b[0]); await pass(520); return await until(() => price() === 'كشف: 200') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "الإلغاء من غير catch: الـ boundary أو الصفحة بتقع", code: R`import { startTransition, useActionState, useRef } from 'react'
import { askPrice } from './api'

async function priceAction(old, { service, signal }) {
  return await askPrice(service, signal)
}

export default function App() {
  const [price, ask, isPending] = useActionState(priceAction, 'اختار خدمة')
  const lastRef = useRef(null)

  function pick(service) {
    lastRef.current?.abort()
    const control = new AbortController()
    lastRef.current = control
    startTransition(() => ask({ service, signal: control.signal }))
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(service => (
        <button type="button" key={service} onClick={() => pick(service)}>{service}</button>
      ))}
      <p id="price">{isPending ? 'بيحسب…' : price}</p>
    </main>
  )
}
//// api.js
export const prices = { 'كشف': 200, 'أشعة': 350, 'تحليل': 120 }
export const stopped = []

export function askPrice(service, signal) {
  return new Promise((done, fail) => {
    const timer = setTimeout(() => done(service + ': ' + prices[service]), 500)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      stopped.push(service)
      fail(signal.reason)
    })
  })
}` },
                  { why: "controller واحد للأبد: بعد أول إلغاء كله ملغي", code: R`import { startTransition, useActionState, useRef } from 'react'
import { askPrice } from './api'

async function priceAction(old, { service, signal }) {
  try {
    return await askPrice(service, signal)
  } catch (reason) {
    if (signal.aborted) return old
    throw reason
  }
}

export default function App() {
  const [price, ask, isPending] = useActionState(priceAction, 'اختار خدمة')
  const lastRef = useRef(new AbortController())

  function pick(service) {
    const control = lastRef.current
    if (isPending) control.abort()
    startTransition(() => ask({ service, signal: control.signal }))
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(service => (
        <button type="button" key={service} onClick={() => pick(service)}>{service}</button>
      ))}
      <p id="price">{isPending ? 'بيحسب…' : price}</p>
    </main>
  )
}
//// api.js
export const prices = { 'كشف': 200, 'أشعة': 350, 'تحليل': 120 }
export const stopped = []

export function askPrice(service, signal) {
  return new Promise((done, fail) => {
    const timer = setTimeout(() => done(service + ': ' + prices[service]), 500)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      stopped.push(service)
      fail(signal.reason)
    })
  })
}` },
                  { why: "الـ signal موصلتش للطلب", code: R`import { startTransition, useActionState, useRef } from 'react'
import { askPrice } from './api'

async function priceAction(old, { service, signal }) {
  try {
    return await askPrice(service)
  } catch (reason) {
    if (signal.aborted) return old
    throw reason
  }
}

export default function App() {
  const [price, ask, isPending] = useActionState(priceAction, 'اختار خدمة')
  const lastRef = useRef(null)

  function pick(service) {
    lastRef.current?.abort()
    const control = new AbortController()
    lastRef.current = control
    startTransition(() => ask({ service, signal: control.signal }))
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(service => (
        <button type="button" key={service} onClick={() => pick(service)}>{service}</button>
      ))}
      <p id="price">{isPending ? 'بيحسب…' : price}</p>
    </main>
  )
}
//// api.js
export const prices = { 'كشف': 200, 'أشعة': 350, 'تحليل': 120 }
export const stopped = []

export function askPrice(service, signal) {
  return new Promise((done, fail) => {
    const timer = setTimeout(() => done(service + ': ' + prices[service]), 500)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      stopped.push(service)
      fail(signal.reason)
    })
  })
}` },
                  { why: "بيلغي الجديد مش القديم", code: R`import { startTransition, useActionState, useRef } from 'react'
import { askPrice } from './api'

async function priceAction(old, { service, signal }) {
  try {
    return await askPrice(service, signal)
  } catch (reason) {
    if (signal.aborted) return old
    throw reason
  }
}

export default function App() {
  const [price, ask, isPending] = useActionState(priceAction, 'اختار خدمة')
  const lastRef = useRef(null)

  function pick(service) {
    const control = new AbortController()
    lastRef.current = control
    if (isPending) lastRef.current.abort()
    startTransition(() => ask({ service, signal: control.signal }))
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(service => (
        <button type="button" key={service} onClick={() => pick(service)}>{service}</button>
      ))}
      <p id="price">{isPending ? 'بيحسب…' : price}</p>
    </main>
  )
}
//// api.js
export const prices = { 'كشف': 200, 'أشعة': 350, 'تحليل': 120 }
export const stopped = []

export function askPrice(service, signal) {
  return new Promise((done, fail) => {
    const timer = setTimeout(() => done(service + ': ' + prices[service]), 500)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      stopped.push(service)
      fail(signal.reason)
    })
  })
}` }
                ],
                also: [R`import { startTransition, useActionState, useRef } from 'react'
import { askPrice } from './api'

async function priceAction(old, { service, signal }) {
  try {
    return await askPrice(service, signal)
  } catch (reason) {
    if (reason.name === 'AbortError') return old
    throw reason
  }
}

export default function App() {
  const [price, ask, isPending] = useActionState(priceAction, 'اختار خدمة')
  const lastRef = useRef(null)

  function pick(service) {
    lastRef.current?.abort()
    const control = new AbortController()
    lastRef.current = control
    startTransition(() => ask({ service, signal: control.signal }))
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(service => (
        <button type="button" key={service} onClick={() => pick(service)}>{service}</button>
      ))}
      <p id="price">{isPending ? 'بيحسب…' : price}</p>
    </main>
  )
}
//// api.js
export const prices = { 'كشف': 200, 'أشعة': 350, 'تحليل': 120 }
export const stopped = []

export function askPrice(service, signal) {
  return new Promise((done, fail) => {
    const timer = setTimeout(() => done(service + ': ' + prices[service]), 500)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      stopped.push(service)
      fail(signal.reason)
    })
  })
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { startTransition, useActionState, useRef } from 'react'
import { askPrice } from './api'

async function priceAction(old, { service, signal }) {
  try {
    return await askPrice(service, signal)
  } catch (reason) {
    if (signal.aborted) return old
    throw reason
  }
}

export default function App() {
  const [price, ask, isPending] = useActionState(priceAction, 'اختار خدمة')
  const lastRef = useRef(null)

  function pick(service) {
    lastRef.current?.abort()
    const control = new AbortController()
    lastRef.current = control
    startTransition(() => ask({ service, signal: control.signal }))
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(service => (
        <button type="button" key={service} onClick={() => pick(service)}>{service}</button>
      ))}
      <p id="price">{isPending ? 'بيحسب…' : price}</p>
    </main>
  )
}
//// api.js
export const prices = { 'كشف': 200, 'أشعة': 350, 'تحليل': 120 }
export const stopped = []

export function askPrice(service, signal) {
  return new Promise((done, fail) => {
    const timer = setTimeout(() => done(service + ': ' + prices[service]), 500)
    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      stopped.push(service)
      fail(signal.reason)
    })
  })
}
~~~

- [[abort()]] بيخلّي الطلب القديم يفشل فورًا، فالطابور بيمشي.
- الفشل ده مقصود، فبنرجّع القديم: [[if (signal.aborted) return old]]. أي فشل تاني بيترمي.
- [[AbortController]] بيتستخدم مرة واحدة، فكل دوسة ليها واحد جديد.
- **الغلطة الشائعة:** تعمل كده على «احجز» أو «ادفع». الطلب وصل السيرفر واتنفذ، والإلغاء سكّت الرد بس.` },
            { lvl: "سريع", t: R`**أنهي أداة؟** اختار لكل حالة: [[useState]]، أو [[useReducer]]، أو [[useTransition]]، أو [[useActionState]]. (من قسم ٥)

1. فورم حجز، والسيرفر ممكن يرجّع خطأ على كل خانة.
2. خطوات فورم: «التالي» و«السابق»، ومفيش سيرفر.
3. زرار «انسخ الرابط» بيسجّل النسخ عند السيرفر، ومش محتاج يعرض نتيجة.
4. «زوّد» و«نقّص» على عدد، وكل طلب مبني على رد اللي قبله.
5. ٥ صور بتترفع مع بعض، وكل واحدة تقول «تمام» أول ما هي تخلص.
6. قايمة مفتوحة ولا مقفولة.`,
              done: R`٦ إجابات، والخامسة معاها سبب.`,
              sol: R`| | الأداة | ليه |
|---|---|---|
| 1 | [[useActionState]] | نتيجة الإرسال هي الـ state |
| 2 | [[useReducer]] | قواعد انتقال من غير سيرفر |
| 3 | [[useTransition]] | محتاج [[isPending]] بس |
| 4 | [[useActionState]] | الطابور هو المطلوب هنا |
| 5 | [[useState]] لكل صورة، و handler عادي [[async]] فيه [[try/catch]] | الـ actions الشغالة بتخلص سوا، فكله هيفضل «بيترفع» لحد أبطأ صورة |
| 6 | [[useState]] | [[true]] و [[false]] |

جرّبنا الخامسة: صور بتاخد 0.3 و 0.6 و 0.9 و 1.2 و 2 ثانية. [[useTransition]] لكل واحدة: الخمسة خلصوا على الشاشة عند 2.0. و [[useState]]: كل واحدة في وقتها.

**الغلطة الشائعة:** 5 بـ [[useActionState]] واحدة. ده طابور: 0.3 + 0.6 + 0.9 + 1.2 + 2 = 5 ثواني بدل 2، ومحدش عارف ليه.` }
          ],
          sol: R`من غير [[...typed]]: الرسالة ظهرت، والاسم والرقم الاتنين اتمسحوا، لأن [[defaultValue]] بقت فاضية والـ reset رجّعلها. ومن غير [[...empty]] في النجاح: [[errors]] بقت [[undefined]]، والرسمة وقعت على [[errors.name]] بعد ما الحجز نجح فعلًا.`,
          ref: [
            { t: "react.dev: useActionState", url: "https://react.dev/reference/react/useActionState" }
          ]
        },
        {
          cmd: "useOptimistic",
          title: "الشاشة تسبق السيرفر، وترجع لوحدها لو فشل",
          learn: R`تخلّي «إلغاء» و«إضافة» يظهروا مع الدوسة، ولو السيرفر رفض الصف يرجع مكانه برسالة، من غير ما تكتب كود رجوع. وتعرف إمتى ده يبقى كدب على المستخدم.`,
          out: R`قايمة حجوزات بتلغي وتضيف في لحظتها، وأوقات مكتوبة للي حصل لما السيرفر رفض.`,
          pre: [{ to: "react/async transitions", why: R`لفّة بعد [[await]]، والـ actions اللي بتخلص سوا` }, { to: "react/useActionState", why: R`الطابور، والشاشة اللي مستنياه` }, { to: "react/useReducer", why: R`دالة بتاخد القديم والحدث` }],
          desc: R`الإلغاء بينجح في الغالب، والمستخدم بيستنى السيرفر كل مرة. [[useOptimistic]] بتعرض النتيجة المتوقعة **طول ما الـ action شغالة**، وبعدها ترجع للـ state الحقيقية. نجح السيرفر وغيّرتها؟ مفيش فرق على الشاشة. فشل؟ القديم رجع لوحده.`,
          example: R`import { startTransition, useOptimistic, useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function Bookings({ first }) {
  const [bookings, setBookings] = useState(first)
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])

  function handleCancel(booking) {
    setFailed(old => without(old, booking.id))
    startTransition(async () => {
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
        startTransition(() => setBookings(old => without(old, booking.id)))
      } catch {
        startTransition(() => setFailed(old => [...old, booking]))
      }
    })
  }

  return (
    <section>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'متلغاش، ورجع مكانه: ' + failed.map(b => b.name).join('، ')}</p>
    </section>
  )
}`,
          try: R`شيل سطر [[setBookings]] وخلّي السيرفر ينجح. الصف هيختفي، وبعدها؟ وليه من غير أي رسالة خطأ؟`,
          flag: "script",
          deep: {
            why: R`من غيره بتحتفظ بنسخة قديمة وترجّعها في [[catch]]. ولو بيانات جديدة وصلت في النص، النسخة القديمة بتمسحها. هنا الحقيقي مبيتلمسش غير بعد الرد.`,
            how: R`React ماسكة قيمتين: الحقيقية اللي بتبعتها، وطابور تعديلات مؤقتة مربوطة بالـ action. في كل رسمة بتاخد الحقيقية وتطبّق عليها الطابور. الـ action خلصت؟ التعديلات بتاعتها بتتشال، وفي **نفس الرسمة** الـ state الحقيقية الجديدة بتظهر، فمفيش رعشة. ولو الحقيقية متغيرتش، القديم هو اللي بيظهر.`,
            when: R`حاجات بتنجح غالبًا والرجوع فيها سهل: إلغاء، وترتيب، وإعجاب. بيانات من TanStack Query معروضة في كذا مكان؟ ليها طريقتها: «optimistic update». والدفع لأ (قسم ٥).`,
            mistakes: R`تناديها برّه transition. [[key]] بالرقم المؤقت (قسم ٢). [[set]] بعد [[await]] من غير لفّة، فالصف يظهر مرتين (قسم ٤). ترجّع الصف في سكوت من غير رسالة.`
          },
          teach: R`## المشكلة: ثانية بين الدوسة والنتيجة

[[isPending]] بتقول «لحظة…» وده صادق، بس في إلغاء عشر حجوزات ورا بعض المستخدم بيستنى عشر مرات. وهو عارف النتيجة: الصف هيختفي.

---

## ١. الشاشة الأول، والسيرفر بعدها

الغي «سلمى» وبعدها «كريم». السيرفر بيرفض إلغاء كريم:

~~~react 230 App.jsx
import { startTransition, useOptimistic, useState } from 'react'
import { cancelBooking } from './api'
import { at, press } from './clock'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])
  at('الشاشة: ' + shown.map(booking => booking.name).join('، '))

  function handleCancel(booking) {
    press('إلغاء ' + booking.name)
    setFailed(old => without(old, booking.id))
    startTransition(async () => {
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
        startTransition(() => setBookings(old => without(old, booking.id)))
      } catch {
        startTransition(() => setFailed(old => [...old, booking]))
      }
    })
  }

  return (
    <main>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'متلغاش، ورجع مكانه: ' + failed.map(b => b.name).join('، ')}</p>
    </main>
  )
}
//// api.js
export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 1000))
  if (id === 2) throw new Error('الدكتور بدأ الكشف')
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
دوسة: إلغاء سلمى
0.0s  الشاشة: كريم، منى
1.0s  الشاشة: كريم، منى

دوسة: إلغاء كريم
0.0s  الشاشة: منى
1.0s  الشاشة: كريم، منى
~~~

- **[[useOptimistic(bookings, without)]]:** الحقيقي، ودالة بتقول التعديل المؤقت شكله إيه.
- **[[hide(booking.id)]]:** أول سطر في الـ action، قبل [[await]]. الرقم بيروح للدالة تاني argument.
- **[[setBookings]] بعد النجاح:** من غيرها الصف بيرجع، حتى والسيرفر نجح.

### مين رجّع كريم؟

محدش. [[bookings]] عمرها ما اتغيرت. [[hide]] كانت طبقة فوقها، ولما الـ action خلصت اتشالت، فبان اللي تحتها.

### الرسالة والمؤشر

صف اختفى ورجع في سكوت يخلّي المستخدم يشك في نفسه. الرسالة تقول **أنهي** حجز، و [[role="alert"]] موجودة من الأول فقارئ الشاشة يقراها.

و [[failed]] قايمة مش نص واحد: لو إلغائين اترفضوا سوا، النص الواحد بيعرض آخر اسم بس. وكل دوسة بتشيل رسالة حجزها هي، مش القايمة كلها.

والزرار اللي اتداس اختفى مع صفه، فالمؤشر راح لـ [[body]]. انقله قبل [[hide]] لحاجة فاضلة، زي عنوان القايمة: [[<h3 ref={titleRef} tabIndex={-1}>]] و [[titleRef.current.focus()]].

---

## ٢. إضافة: صف من غير رقم

الصف الجديد لسه السيرفر مداهوش رقم. ضيف ملحوظة، وكمّل كتابة اللي بعدها من غير ما تستنى. وبعدها ضيف حرفين بس:

~~~react 260 App.jsx
import { startTransition, useOptimistic, useRef, useState } from 'react'
import { saveNote } from './api'

export default function App() {
  const [notes, setNotes] = useState([{ id: 41, key: 'a', text: 'حساسية بنج' }])
  const [shown, addNote] = useOptimistic(notes, (old, note) => [...old, { ...note, isSending: true }])
  const countRef = useRef(0)

  function handleSubmit(e) {
    e.preventDefault()
    const text = new FormData(e.currentTarget).get('text')
    e.currentTarget.reset()
    countRef.current += 1
    const note = { key: 'new-' + countRef.current, text }
    startTransition(async () => {
      addNote(note)
      const result = await saveNote(text)
      startTransition(() => setNotes(old => [...old, { ...note, ...result }]))
    })
  }

  return (
    <main>
      <ul>
        {shown.map(note => (
          <li key={note.key}>
            {note.text} <small role="status">{note.isSending ? 'بتتبعت…' : note.error ?? '#' + note.id}</small>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input name="text" aria-label="ملحوظة" required /> <button>ضيف</button>
      </form>
    </main>
  )
}
//// api.js
let lastId = 41

export async function saveNote(text) {
  await new Promise(done => setTimeout(done, 1200))
  if (text.length < 3) return { error: 'قصيرة، متحفظتش' }
  lastId += 1
  return { id: lastId }
}
~~~

- **[[onSubmit]] مش [[action]]، بقصد.** الـ reset بتاع [[action]] بييجي **بعد الرد** («form actions»). جرّبناها هنا: الخانة فضلت مليانة فـ Enter تانية حفظت الملحوظة مرتين، واللي اتكتب وقت الانتظار اتمسح. [[reset()]] مع الدوسة بتحل الاتنين.
- **[[isSending]]** جاية من الدالة المؤقتة بس، فبتختفي مع النسخة الحقيقية.
- **[[key]] مننا، مش من السيرفر.** جرّبنا الـ [[key]] برقم مؤقت وبعده رقم السيرفر: React شافته صف تاني، فمسحته وعملت غيره، واللي كان بيكتب جوه الصف ضاع. الـ [[key]] بيتحط مرة، ويتحفظ مع الصف الحقيقي.
- **السيرفر رفض؟** الصف بيفضل، ومعاه السبب. الخانة فضيت، فلو شلنا الصف الكلام يضيع.

---

## ٣. قيمة جاهزة، ولا دالة، ولا reducer؟

تلات قوايم، وكل واحدة بتضيف «منى» بطريقة. في نص الانتظار، الاستقبال ضاف «عمر» في الحقيقي:

~~~react 230 App.jsx
import { startTransition, useOptimistic, useState } from 'react'

const wait = ms => new Promise(done => setTimeout(done, ms))

export default function App() {
  const [names, setNames] = useState(['سلمى'])
  const [byValue, setByValue] = useOptimistic(names)
  const [byUpdater, setByUpdater] = useOptimistic(names)
  const [byReducer, addName] = useOptimistic(names, (old, name) => [...old, name])

  function handleAdd() {
    setTimeout(() => setNames(old => [...old, 'عمر']), 700)
    startTransition(async () => {
      setByValue([...names, 'منى'])
      setByUpdater(old => [...old, 'منى'])
      addName('منى')
      await wait(2000)
    })
  }

  return (
    <main>
      <button onClick={handleAdd}>ضيف منى</button>
      <p>قيمة: {byValue.join('، ')}</p>
      <p>دالة: {byUpdater.join('، ')}</p>
      <p>reducer: {byReducer.join('، ')}</p>
    </main>
  )
}
~~~

| | مع الدوسة | بعد ما عمر اتضاف | الـ action خلصت |
|---|---|---|---|
| قيمة | سلمى، منى | سلمى، منى | سلمى، عمر |
| دالة | سلمى، منى | سلمى، **عمر**، منى | سلمى، عمر |
| reducer | سلمى، منى | سلمى، **عمر**، منى | سلمى، عمر |

القيمة الجاهزة اتحسبت مع الدوسة، فمتعرفش عمر. الدالة والـ reducer بيتحسبوا **من جديد في كل رسمة** على آخر حقيقي.

الوثائق بتقول الدالة مش هتشوف عمر. شغّلناها على 19.2.9 و 19.3.1، تطوير و build، وشافته في الأربعة. فالاختيار بينهم شكل كود:

- **قيمة:** حاجة ملهاش قديم، زي اسم جديد.
- **دالة:** سطر واحد: [[setLiked(old => !old)]].
- **reducer:** التعديل محتاج بيانات، أو كذا نوع، أو كذا قيمة بيتغيروا سوا:

~~~jsx
const [shown, change] = useOptimistic(bill, (old, action) => {
  if (action.type === 'added') return { count: old.count + 1, total: old.total + action.price }
  return { count: old.count - 1, total: old.total - action.price }
})
~~~

---

## ٤. كذا action في نفس الوقت

الـ actions الشغالة بتخلص سوا (جدول «مين بيستنى مين؟» في «async transitions»). هنا ده بيبان: لو إلغاء كريم فشل بعد 0.3 ثانية، وإلغاء منى لسه شغال لحد 1.5، كريم ورسالته بيظهروا بعد **1.5**.

ولو نسيت اللفّة بعد [[await]]، الـ state الحقيقية بتظهر فورًا، والمؤقتة لسه مكانها. ضيف اتنين ورا بعض: أول واحد يخلص هيبان **مرتين** لحد ما التاني يخلص.

---

## ٥. إمتى لأ؟

اسأل: لو كدبت على المستخدم ثانية وطلعت غلط، هيخسر إيه؟

| الحالة | |
|---|---|
| إعجاب، وترتيب، وإلغاء ليه رجوع | آه |
| الدفع | لأ. «اتدفع» وبعدها «متدفعش» أسوأ من ثانية انتظار |
| آخر ميعاد فاضي | لأ. حد تاني ممكن سبقه، والمستخدم قفل الصفحة وهو فاكره حجز |
| النتيجة من السيرفر: رقم، أو سعر | لأ. متخترعش رقم. «بيحسب…» |

في اللي «لأ»: [[isPending]] و«بيتأكد…».

---

## الخلاصة

- [[hide(…)]] جوه transition، قبل [[await]].
- بعد النجاح غيّر الـ state الحقيقية، جوه لفّة.
- الفشل: الرجوع ببلاش، والرسالة عليك.
- [[key]] ثابت من أول لحظة.

---

## للرجوع: التفاصيل

### [[useOptimistic(value, reducer?)]]

بيرجّع حاجتين: [[shown]] و [[setShown]]. [[shown]] هي [[value]] طول ما مفيش action. الـ [[reducer]] نقي (بيتنادى وقت الرسم): بياخد الحالي واللي بعته، ويرجّع الجديد. وممكن تنادي [[setShown]] كذا مرة في نفس الـ action، حتى بعد [[await]].

### رسالتين هيقابلوك

| الرسالة | السبب |
|---|---|
| [[An optimistic state update occurred outside a transition or action. To fix, move the update to an action, or wrap with startTransition.]] | ناديتها من handler، ومفيش transition شغالة. القيمة بتظهر لحظة وترجع. ولو [[startTransition]] جت بعدها بسطر، القيمة بتفضل، والتحذير هو العلامة الوحيدة |
| [[Cannot update optimistic state while rendering.]] | ناديتها وقت الرسم |

### لسه بيتبعت؟ إزاي تعرف

| | إمتى |
|---|---|
| [[isPending]] من [[useTransition]] أو [[useActionState]] | الزرار كله |
| علامة على الصف نفسه، زي [[isSending]] | قايمة، وكل صف لوحده |
| [[const isBusy = shown !== value]] | قيمة واحدة، زي عدد أو اسم. بعت نفس القيمة؟ بتقول «لأ» وهو لسه بيتبعت |
| [[const [isBusy, setIsBusy] = useOptimistic(false)]] | زرار بياخد [[action]] من برّه |

الأخيرة شغالة. دوبل كليك، والتذكير بيتبعت مرة:

~~~react 110 App.jsx
import { startTransition, useOptimistic, useState } from 'react'

function ActionButton({ action, children }) {
  const [isBusy, setIsBusy] = useOptimistic(false)

  function handleClick() {
    if (isBusy) return
    startTransition(async () => {
      setIsBusy(true)
      await action()
    })
  }

  return <button aria-disabled={isBusy} onClick={handleClick}>{isBusy ? 'لحظة…' : children}</button>
}

export default function App() {
  const [count, setCount] = useState(0)

  async function sendAction() {
    await new Promise(done => setTimeout(done, 1000))
    startTransition(() => setCount(old => old + 1))
  }

  return <main><ActionButton action={sendAction}>ابعت تذكير</ActionButton> اتبعت {count}</main>
}
~~~

[[setIsBusy(true)]] أول سطر في الـ transition، ومفيش سطر بيرجّعها [[false]]: بترجع لوحدها لما الـ [[action]] تخلص. نفس نتيجة [[useTransition]] في «async transitions»، والوثائق بتقول اختار اللي يريحك.

### [[action]] على الفورم: من غير [[startTransition]]

ده شكل الوثائق. React بتنادي [[noteAction]] جوه transition، فـ [[addNote]] مش محتاجة لفّة. ونفس الكلام لأي prop اسمها آخره [[Action]]، زي [[addAction]] اللي جاية من الأب:

~~~jsx Notes.jsx
export function Notes({ notes, addAction }) {
  const [shown, addNote] = useOptimistic(notes, (old, text) => [...old, { text, isSending: true }])
  const formRef = useRef(null)

  async function noteAction(formData) {
    addNote(formData.get('text'))
    formRef.current.reset()          // فضّي دلوقتي، متستناش الرد
    await addAction(formData)
  }

  return <form ref={formRef} action={noteAction}>…</form>
}
~~~

[[reset()]] بإيدك بتفضّي الخانة مع الدوسة. بس React لسه بتعمل reset بتاعها في الآخر: كتبنا ملحوظة تانية وقت الانتظار، واتمسحت مع الرد. عشان كده قسم ٢ بـ [[onSubmit]].

### مع [[useActionState]]

الطابور صح وبطيء، والرقم المؤقت بيغطيه. [[Stepper]] بياخد [[changeAction]] وميعرفش إن وراها [[useActionState]]. دوس + تلات مرات:

~~~react 160 App.jsx
import { startTransition, useActionState, useOptimistic } from 'react'
import { savePeople } from './api'

function Stepper({ count, changeAction }) {
  const [shown, showCount] = useOptimistic(count)

  function change(next) {
    startTransition(async () => {
      showCount(next)
      await changeAction(next)
    })
  }

  return (
    <>
      <button aria-label="نقّص" onClick={() => change(shown - 1)}>-</button>{' '}
      {shown}{' '}
      <button aria-label="زوّد" onClick={() => change(shown + 1)}>+</button>
    </>
  )
}

export default function App() {
  const [bill, save, isPending] = useActionState(savePeople, { people: 1, total: 200 })

  return (
    <main>
      <Stepper count={bill.people} changeAction={save} />
      <p role="status">{isPending ? 'بيحسب…' : bill.total + ' جنيه'}</p>
    </main>
  )
}
//// api.js
export async function savePeople(old, people) {
  await new Promise(done => setTimeout(done, 700))
  return { people, total: people * 200 }
}
~~~

الرقم بقى 4 مع آخر دوسة، والمبلغ 800 جه بعد 2.1 ثانية: ٣ طلبات × 0.7، واحد ورا التاني.`,
          lines: [
            R`اللفّة بس، من غير [[isPending]]`,
            R`الطلب: بيرمي لو السيرفر رفض`,
            R`بتشيل حجز: للمؤقت وللحقيقي`,
            R`القايمة، و [[first]] أول بيانات`,
            R`الحقيقي: اللي السيرفر أكّده بس`,
            R`[[shown]] للرسم، و [[hide]] للتعديل المؤقت`,
            R`الحجوزات اللي السيرفر رفض إلغاءها`,
            R`داس «إلغاء» على حجز`,
            R`شيل رسالة الحجز ده بس، وفورًا`,
            R`المؤقت بيعيش لحد آخر الدالة`,
            R`الصف يختفي في نفس اللحظة`,
            R`الفشل متوقع هنا، فهنمسكه`,
            R`استنى السيرفر، والصف مختفي`,
            R`نجح: شيله من الحقيقي، جوه لفّة`,
            R`مفيش سطر بيرجّع الصف بإيدنا`,
            R`قايمة: اتنين اترفضوا؟ الاسمين يظهروا`,
            R`آخر [[catch]]`,
            R`هنا التعديل المؤقت بيتشال`,
            R`آخر [[handleCancel]]`,
            R`القايمة، وتحتها مكان الرسالة`,
            R`صندوق للقايمة والرسالة سوا`,
            R`القايمة، من النسخة المؤقتة`,
            R`[[shown]] مش [[bookings]]، عشان يختفي بدري`,
            R`[[key]] ثابت، فالصف الراجع هو هو`,
            R`كل زرار بيبعت حجزه`,
            R`آخر الصف: الاسم وزراره`,
            R`آخر الـ [[map]]`,
            R`آخر القايمة بكل صفوفها`,
            R`موجود من الأول، وفيه كل اسم رجع`,
            R`آخر صندوق القايمة والرسالة`,
            R`آخر الـ JSX`,
            R`آخر [[Bookings]]`
          ],
          practice: [
            { lvl: "سريع", t: R`**الشاشة بتقول إيه؟** [[likes]] الحقيقية بـ 10، والسيرفر بيرد بعد ثانية. لكل حالة: الرقم بعد 0.5 ثانية، وبعد 1.5. (من أقسام ١ و ٣ و٤)

~~~jsx
import { startTransition, useOptimistic, useState } from 'react'

const [likes, setLikes] = useState(10)
const [shown, setShown] = useOptimistic(likes)

function handleClick() {
  startTransition(async () => {
    setShown(old => old + 1)
    await sendLike()
    // هنا
  })
}
~~~

1. مكان «هنا»: [[startTransition(() => setLikes(n => n + 1))]].
2. مكان «هنا» فاضي، والسيرفر نجح.
3. زي 1، بس [[sendLike()]] رمت، وفيه boundary حوالين الصفحة.
4. زي 1، بس السطر الأول [[handleClick]] ناديته من غير [[startTransition]]: [[setShown(old => old + 1)]] لوحدها.
5. زي 1، ودوستين ورا بعض.`,
              done: R`٥ أسطر، وكل سطر فيه رقمين.`,
              sol: R`شغّلناهم:

| | 0.5s | 1.5s | ليه |
|---|---|---|---|
| 1 | 11 | 11 | المؤقت اتشال والحقيقي زاد في نفس الرسمة |
| 2 | 11 | 10 | محدش غيّر الحقيقي، والسيرفر عنده 11 |
| 3 | 11 | 10 | [[startTransition]] المستوردة: الخطأ في الـ Console بس، والـ boundary مشافوش. الرقم رجع من غير ولا كلمة |
| 4 | 10 | 10 | ظهر 11 لحظة ورجع، وفي الـ Console تحذير |
| 5 | 12 | 12 | الدالة بتتطبّق مرتين فوق بعض |

**الغلطة الشائعة:** 2. كل حاجة نجحت، والشاشة رجعت لورا. دوّر على الـ [[set]] الحقيقية قبل ما تشك في السيرفر.` },
            { lvl: "تطبيق", t: R`**«وصلت» بتستنى السيرفر:** زرار الاستقبال بيتغير بعد 0.7 ثانية. خلّيه يتغير مع الدوسة، ولو السيرفر رفض يرجع زي ما كان ومعاه رسالته. (من قسم ١)`,
              done: R`الدوسة: «وصلت» فورًا. نجح: فضلت. رفض: «لسه» ورسالة السيرفر.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { startTransition, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [error, setError] = useState('')

  function handleClick() {
    const next = !hasArrived
    setError('')
    startTransition(async () => {
      const result = await saveArrival(next)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setHasArrived(next)
      })
    })
  }

  return (
    <main>
      <button type="button" aria-pressed={hasArrived} onClick={handleClick}>
        سلمى: {hasArrived ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}`,
                checks: [
                  { say: R`الزرار بيتغير قبل رد السيرفر`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { server } = exports('api'); server.error = ''; server.saved.length = 0; const b = () => $('main button'), on = () => b().getAttribute('aria-pressed') === 'true' && b().seen.includes('وصلت'), err = () => $('main [role=alert]')?.seen.trim() || ''; if (on()) return false; await click(b()); if (!await until(on)) return false; await pass(300); await wait(40); return on() && server.saved.length === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`نجح: فاضلة «وصلت»، والسيرفر اتسجل عنده`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { server } = exports('api'); server.error = ''; server.saved.length = 0; const b = () => $('main button'), on = () => b().getAttribute('aria-pressed') === 'true' && b().seen.includes('وصلت'), err = () => $('main [role=alert]')?.seen.trim() || ''; await click(b()); await pass(720); await wait(40); return on() && server.saved.join() === 'true' && err() === '' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`رفض: رجعت «لسه»، ومعاها رسالة السيرفر`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { server } = exports('api'); server.error = ''; server.saved.length = 0; const b = () => $('main button'), on = () => b().getAttribute('aria-pressed') === 'true' && b().seen.includes('وصلت'), err = () => $('main [role=alert]')?.seen.trim() || ''; server.error = 'سلمى مش في حجوزات النهارده'; await click(b()); if (!await until(on)) return false; await pass(720); return await until(() => !on() && err().includes('مش في حجوزات')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`دوسة جديدة بعد الرفض: الرسالة اختفت، وشغالة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { server } = exports('api'); server.error = ''; server.saved.length = 0; const b = () => $('main button'), on = () => b().getAttribute('aria-pressed') === 'true' && b().seen.includes('وصلت'), err = () => $('main [role=alert]')?.seen.trim() || ''; server.error = 'رفض'; await click(b()); await pass(720); if (!await until(() => err() === 'رفض')) return false; server.error = ''; await click(b()); if (!await until(() => on() && err() === '')) return false; await pass(720); await wait(40); return on() && err() === '' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`التعديل المؤقت جوه transition: مفيش تحذير في الـ Console`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { server } = exports('api'); server.error = ''; server.saved.length = 0; const b = () => $('main button'), on = () => b().getAttribute('aria-pressed') === 'true' && b().seen.includes('وصلت'), err = () => $('main [role=alert]')?.seen.trim() || ''; const real = console.error, said = []; console.error = (...a) => { said.push(a.map(String).join(' ')); real(...a) }; try { await click(b()); if (!await until(on)) return false; await pass(720); await wait(20) } finally { console.error = real } return !said.some(x => x.includes('optimistic state update')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`ومن «وصلت» لـ«لسه» كمان`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { server } = exports('api'); server.error = ''; server.saved.length = 0; const b = () => $('main button'), on = () => b().getAttribute('aria-pressed') === 'true' && b().seen.includes('وصلت'), err = () => $('main [role=alert]')?.seen.trim() || ''; await click(b()); await pass(720); if (!await until(on)) return false; await wait(40); await click(b()); if (!await until(() => !on())) return false; await pass(720); await wait(40); return !on() && server.saved.join() === 'true,false' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "الحقيقي متغيّرش بعد النجاح", code: R`import { startTransition, useOptimistic, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [shown, setShown] = useOptimistic(hasArrived)
  const [error, setError] = useState('')

  function handleClick() {
    const next = !shown
    setError('')
    startTransition(async () => {
      setShown(next)
      const result = await saveArrival(next)
      startTransition(() => {
        if (result.error) setError(result.error)
      })
    })
  }

  return (
    <main>
      <button type="button" aria-pressed={shown} onClick={handleClick}>
        سلمى: {shown ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}` },
                  { why: "من غير transition خالص: بتظهر لحظة وترجع", code: R`import { startTransition, useOptimistic, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [shown, setShown] = useOptimistic(hasArrived)
  const [error, setError] = useState('')

  async function handleClick() {
    const next = !shown
    setError('')
    setShown(next)
    const result = await saveArrival(next)
    if (result.error) setError(result.error)
    else setHasArrived(next)
  }

  return (
    <main>
      <button type="button" aria-pressed={shown} onClick={handleClick}>
        سلمى: {shown ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}` },
                  { why: "بعد الـ await: مفيش سرعة", code: R`import { startTransition, useOptimistic, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [shown, setShown] = useOptimistic(hasArrived)
  const [error, setError] = useState('')

  function handleClick() {
    const next = !shown
    setError('')
    startTransition(async () => {
      const result = await saveArrival(next)
      setShown(next)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setHasArrived(next)
      })
    })
  }

  return (
    <main>
      <button type="button" aria-pressed={shown} onClick={handleClick}>
        سلمى: {shown ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}` },
                  { why: "الرفض في سكوت", code: R`import { startTransition, useOptimistic, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [shown, setShown] = useOptimistic(hasArrived)
  const [error, setError] = useState('')

  function handleClick() {
    const next = !shown
    setError('')
    startTransition(async () => {
      setShown(next)
      const result = await saveArrival(next)
      startTransition(() => {
        if (!result.error) setHasArrived(next)
      })
    })
  }

  return (
    <main>
      <button type="button" aria-pressed={shown} onClick={handleClick}>
        سلمى: {shown ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}` },
                  { why: "setShown قبل startTransition: القيمة فضلت، والتحذير في الـ Console", code: R`import { startTransition, useOptimistic, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [shown, setShown] = useOptimistic(hasArrived)
  const [error, setError] = useState('')

  function handleClick() {
    const next = !shown
    setError('')
    setShown(next)
    startTransition(async () => {
      const result = await saveArrival(next)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setHasArrived(next)
      })
    })
  }

  return (
    <main>
      <button type="button" aria-pressed={shown} onClick={handleClick}>
        سلمى: {shown ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}` },
                  { why: "غيّر الحقيقي قبل السيرفر، ومرجعش", code: R`import { startTransition, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [error, setError] = useState('')

  function handleClick() {
    const next = !hasArrived
    setError('')
    setHasArrived(next)
    startTransition(async () => {
      const result = await saveArrival(next)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setHasArrived(next)
      })
    })
  }

  return (
    <main>
      <button type="button" aria-pressed={hasArrived} onClick={handleClick}>
        سلمى: {hasArrived ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}` }
                ],
                also: [R`import { startTransition, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [error, setError] = useState('')

  function handleClick() {
    const next = !hasArrived
    setError('')
    setHasArrived(next)
    startTransition(async () => {
      const result = await saveArrival(next)
      startTransition(() => {
        if (result.error) { setError(result.error); setHasArrived(!next) }
        else setHasArrived(next)
      })
    })
  }

  return (
    <main>
      <button type="button" aria-pressed={hasArrived} onClick={handleClick}>
        سلمى: {hasArrived ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}`,
                  R`import { startTransition, useOptimistic, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [shown, setShown] = useOptimistic(hasArrived)
  const [error, setError] = useState('')

  function handleClick() {
    const next = !shown
    setError('')
    startTransition(async () => {
      setShown(old => !old)
      const result = await saveArrival(next)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setHasArrived(next)
      })
    })
  }

  return (
    <main>
      <button type="button" aria-pressed={shown} onClick={handleClick}>
        سلمى: {shown ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { startTransition, useOptimistic, useState } from 'react'
import { saveArrival } from './api'

export default function App() {
  const [hasArrived, setHasArrived] = useState(false)
  const [shown, setShown] = useOptimistic(hasArrived)
  const [error, setError] = useState('')

  function handleClick() {
    const next = !shown
    setError('')
    startTransition(async () => {
      setShown(next)
      const result = await saveArrival(next)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setHasArrived(next)
      })
    })
  }

  return (
    <main>
      <button type="button" aria-pressed={shown} onClick={handleClick}>
        سلمى: {shown ? 'وصلت' : 'لسه'}
      </button>
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const server = { error: '', saved: [] }

export async function saveArrival(value) {
  const { error } = server
  await new Promise(done => setTimeout(done, 700))
  if (error) return { error }
  server.saved.push(value)
  return {}
}
~~~

- [[setShown(next)]] أول سطر في الـ action. الشاشة سبقت.
- مفيش سطر بيرجّع «لسه»: [[hasArrived]] متغيرتش أصلًا.
- تغيير الحقيقي وترجيعه في الفشل بيعدّي هنا. بيتكسر لما حد تاني يغيّر نفس القيمة وانت مستني.
- **الغلطة الشائعة:** [[setShown]] في handler من غير [[startTransition]] خالص. بتظهر لحظة وترجع، وفي الـ Console تحذير. ولو سبقت [[startTransition]] بسطر؟ جرّبناها: الشاشة مظبوطة، والتحذير لسه.` },
            { lvl: "تطبيق", t: R`**اللي كتبته في الصف طار:** ضيف مهمة، وقبل ما تتحفظ اكتب مين هيعملها في الخانة اللي جنبها. أول ما السيرفر يرد، الكلام بيختفي. لاقي السبب، وصلّحه. (من قسم ٢)`,
              done: R`الصف نفسه بيفضل، واللي اتكتب فيه، و«بتتبعت…» بتتحول لرقم.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useOptimistic, useRef, useState, startTransition } from 'react'
import { saveTask } from './api'

export default function App() {
  const [tasks, setTasks] = useState([{ id: 7, text: 'كلّم المعمل' }])
  const [shown, addTask] = useOptimistic(tasks, (old, task) => [...old, { ...task, isSending: true }])
  const countRef = useRef(0)

  function handleSubmit(e) {
    e.preventDefault()
    const text = new FormData(e.currentTarget).get('text')
    e.currentTarget.reset()
    countRef.current += 1
    const task = { id: 'temp-' + countRef.current, text }
    startTransition(async () => {
      addTask(task)
      const id = await saveTask(text)
      startTransition(() => setTasks(old => [...old, { ...task, id }]))
    })
  }

  return (
    <main>
      <ul>
        {shown.map(task => (
          <li key={task.id}>
            {task.text} <input aria-label={'مين هيعمل ' + task.text} size="8" />{' '}
            <small>{task.isSending ? 'بتتبعت…' : '#' + task.id}</small>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input name="text" aria-label="مهمة جديدة" required /> <button>ضيف</button>
      </form>
    </main>
  )
}
//// api.js
let lastId = 7

export async function saveTask() {
  await new Promise(done => setTimeout(done, 900))
  lastId += 1
  return lastId
}`,
                checks: [
                  { say: R`الصف بيظهر مع الدوسة، وعليه «بتتبعت…»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const put = (n, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(n, v); n.dispatchEvent(new Event('input', { bubbles: true })) }; await remount(); const li = () => $$('main li'), add = async t => { put($('main form input'), t); await click('main form button') }; await add('جهّز الأوضة'); return await until(() => li().length === 2 && li()[1].seen.includes('جهّز الأوضة') && li()[1].seen.includes('بتتبعت')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بعد الرد: رقم السيرفر مكان «بتتبعت…»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const put = (n, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(n, v); n.dispatchEvent(new Event('input', { bubbles: true })) }; await remount(); const li = () => $$('main li'), add = async t => { put($('main form input'), t); await click('main form button') }; await add('جهّز الأوضة'); await pass(920); return await until(() => li().length === 2 && li()[1].seen.includes('#8') && !li()[1].seen.includes('بتتبعت')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`اللي اتكتب في الصف وهو بيتبعت لسه موجود، والمؤشر فيه`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const put = (n, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(n, v); n.dispatchEvent(new Event('input', { bubbles: true })) }; await remount(); const li = () => $$('main li'), add = async t => { put($('main form input'), t); await click('main form button') }; await add('جهّز الأوضة'); if (!await until(() => li().length === 2)) return false; const n = li()[1].querySelector('input'); n.focus(); put(n, 'هبة'); await pass(920); if (!await until(() => li()[1].seen.includes('#8'))) return false; const now = li()[1].querySelector('input'); return now.value === 'هبة' && document.activeElement === now } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`مهمتين ورا بعض: صفين، وكل واحد كلامه معاه`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const put = (n, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(n, v); n.dispatchEvent(new Event('input', { bubbles: true })) }; await remount(); const li = () => $$('main li'), add = async t => { put($('main form input'), t); await click('main form button') }; await add('أ'); await add('ب'); if (!await until(() => li().length === 3)) return false; put(li()[2].querySelector('input'), 'سامي'); await pass(920); await pass(920); return await until(() => li().length === 3 && !$('main ul').seen.includes('بتتبعت') && li()[2].querySelector('input').value === 'سامي' && li()[1].querySelector('input').value === '') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "شال السرعة كلها: الصف بيظهر بعد الرد", code: R`import { useOptimistic, useRef, useState, startTransition } from 'react'
import { saveTask } from './api'

export default function App() {
  const [tasks, setTasks] = useState([{ id: 7, key: 'first', text: 'كلّم المعمل' }])
  const [shown, addTask] = useOptimistic(tasks, (old, task) => [...old, { ...task, isSending: true }])
  const countRef = useRef(0)

  function handleSubmit(e) {
    e.preventDefault()
    const text = new FormData(e.currentTarget).get('text')
    e.currentTarget.reset()
    countRef.current += 1
    const task = { key: 'new-' + countRef.current, text }
    startTransition(async () => {
      const id = await saveTask(text)
      startTransition(() => setTasks(old => [...old, { ...task, id }]))
    })
  }

  return (
    <main>
      <ul>
        {shown.map(task => (
          <li key={task.key}>
            {task.text} <input aria-label={'مين هيعمل ' + task.text} size="8" />{' '}
            <small>{task.isSending ? 'بتتبعت…' : '#' + task.id}</small>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input name="text" aria-label="مهمة جديدة" required /> <button>ضيف</button>
      </form>
    </main>
  )
}
//// api.js
let lastId = 7

export async function saveTask() {
  await new Promise(done => setTimeout(done, 900))
  lastId += 1
  return lastId
}` },
                  { why: "key بيتعمل وقت الرسم: كل رسمة صف جديد", code: R`import { useOptimistic, useRef, useState, startTransition } from 'react'
import { saveTask } from './api'

export default function App() {
  const [tasks, setTasks] = useState([{ id: 7, key: 'first', text: 'كلّم المعمل' }])
  const [shown, addTask] = useOptimistic(tasks, (old, task) => [...old, { ...task, isSending: true }])
  const countRef = useRef(0)

  function handleSubmit(e) {
    e.preventDefault()
    const text = new FormData(e.currentTarget).get('text')
    e.currentTarget.reset()
    countRef.current += 1
    const task = { key: 'new-' + countRef.current, text }
    startTransition(async () => {
      addTask(task)
      const id = await saveTask(text)
      startTransition(() => setTasks(old => [...old, { ...task, id }]))
    })
  }

  return (
    <main>
      <ul>
        {shown.map(task => (
          <li key={Math.random()}>
            {task.text} <input aria-label={'مين هيعمل ' + task.text} size="8" />{' '}
            <small>{task.isSending ? 'بتتبعت…' : '#' + task.id}</small>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input name="text" aria-label="مهمة جديدة" required /> <button>ضيف</button>
      </form>
    </main>
  )
}
//// api.js
let lastId = 7

export async function saveTask() {
  await new Promise(done => setTimeout(done, 900))
  lastId += 1
  return lastId
}` },
                  { why: "الـ key متحفظتش مع الصف الحقيقي", code: R`import { useOptimistic, useRef, useState, startTransition } from 'react'
import { saveTask } from './api'

export default function App() {
  const [tasks, setTasks] = useState([{ id: 7, key: 'first', text: 'كلّم المعمل' }])
  const [shown, addTask] = useOptimistic(tasks, (old, task) => [...old, { ...task, isSending: true }])
  const countRef = useRef(0)

  function handleSubmit(e) {
    e.preventDefault()
    const text = new FormData(e.currentTarget).get('text')
    e.currentTarget.reset()
    countRef.current += 1
    const task = { key: 'new-' + countRef.current, text }
    startTransition(async () => {
      addTask(task)
      const id = await saveTask(text)
      startTransition(() => setTasks(old => [...old, { text: task.text, key: id, id }]))
    })
  }

  return (
    <main>
      <ul>
        {shown.map(task => (
          <li key={task.key}>
            {task.text} <input aria-label={'مين هيعمل ' + task.text} size="8" />{' '}
            <small>{task.isSending ? 'بتتبعت…' : '#' + task.id}</small>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input name="text" aria-label="مهمة جديدة" required /> <button>ضيف</button>
      </form>
    </main>
  )
}
//// api.js
let lastId = 7

export async function saveTask() {
  await new Promise(done => setTimeout(done, 900))
  lastId += 1
  return lastId
}` }
                ],
                also: [R`import { useOptimistic, useRef, useState, startTransition } from 'react'
import { saveTask } from './api'

export default function App() {
  const [tasks, setTasks] = useState([{ id: 7, key: 'first', text: 'كلّم المعمل' }])
  const [shown, addTask] = useOptimistic(tasks, (old, task) => [...old, { ...task, isSending: true }])
  const countRef = useRef(0)

  function handleSubmit(e) {
    e.preventDefault()
    const text = new FormData(e.currentTarget).get('text')
    e.currentTarget.reset()
    countRef.current += 1
    const task = { key: 'new-' + countRef.current, text }
    startTransition(async () => {
      addTask(task)
      const id = await saveTask(text)
      startTransition(() => setTasks(old => [...old, { ...task, id }]))
    })
  }

  return (
    <main>
      <ul>
        {shown.map((task, i) => (
          <li key={i}>
            {task.text} <input aria-label={'مين هيعمل ' + task.text} size="8" />{' '}
            <small>{task.isSending ? 'بتتبعت…' : '#' + task.id}</small>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input name="text" aria-label="مهمة جديدة" required /> <button>ضيف</button>
      </form>
    </main>
  )
}
//// api.js
let lastId = 7

export async function saveTask() {
  await new Promise(done => setTimeout(done, 900))
  lastId += 1
  return lastId
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useOptimistic, useRef, useState, startTransition } from 'react'
import { saveTask } from './api'

export default function App() {
  const [tasks, setTasks] = useState([{ id: 7, key: 'first', text: 'كلّم المعمل' }])
  const [shown, addTask] = useOptimistic(tasks, (old, task) => [...old, { ...task, isSending: true }])
  const countRef = useRef(0)

  function handleSubmit(e) {
    e.preventDefault()
    const text = new FormData(e.currentTarget).get('text')
    e.currentTarget.reset()
    countRef.current += 1
    const task = { key: 'new-' + countRef.current, text }
    startTransition(async () => {
      addTask(task)
      const id = await saveTask(text)
      startTransition(() => setTasks(old => [...old, { ...task, id }]))
    })
  }

  return (
    <main>
      <ul>
        {shown.map(task => (
          <li key={task.key}>
            {task.text} <input aria-label={'مين هيعمل ' + task.text} size="8" />{' '}
            <small>{task.isSending ? 'بتتبعت…' : '#' + task.id}</small>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input name="text" aria-label="مهمة جديدة" required /> <button>ضيف</button>
      </form>
    </main>
  )
}
//// api.js
let lastId = 7

export async function saveTask() {
  await new Promise(done => setTimeout(done, 900))
  lastId += 1
  return lastId
}
~~~

- [[key]] كانت [['temp-1']] وبقت [[8]]. عند React ده صف اتمسح وصف جديد اتعمل، فالخانة اتعملت من الأول.
- الـ [[key]] بتاعنا اتحط مرة، واتحفظ في [[{ ...task, id }]]. الرقم بتاع السيرفر معلومة عادية في الصف.
- رقم الصف [[i]] بيعدّي هنا لأننا بنضيف في الآخر بس. لو فيه حذف أو ترتيب، بيبوظ زي ما شفنا في درس الـ [[key]].
- **الغلطة الشائعة:** تجرّب بصف مفيهوش خانة ولا مؤشر، فمتشوفش إنه اتبدّل.` },
            { lvl: "تطبيق", t: R`**«كشف» اتحسب مرتين:** دوس «كشف» وبعدها «أشعة» على طول، وراقب الفاتورة. ولما الكل يخلص بتتظبط لوحدها. لاقي السطر، وصلّحه. (من قسم ٤)`,
              done: R`كل خدمة ظاهرة مرة واحدة، من أول الدوسة لآخر رد.`,
              work: { react: true, h: 140, file: "App.jsx",
                start: R`import { startTransition, useOptimistic, useState } from 'react'
import { saveService } from './api'

export default function App() {
  const [services, setServices] = useState([])
  const [shown, addService] = useOptimistic(services, (old, name) => [...old, name])
  const [errors, setErrors] = useState([])

  function handleAdd(name) {
    startTransition(async () => {
      addService(name)
      const result = await saveService(name)
      if (result.error) setErrors(old => [...old, result.error])
      else setServices(old => [...old, name])
    })
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(name => (
        <button type="button" key={name} onClick={() => handleAdd(name)}>{name}</button>
      ))}
      <p id="bill">الفاتورة: {shown.join('، ')}</p>
      <p role="alert">{errors.join('، ')}</p>
    </main>
  )
}
//// api.js
export const services = {
  'كشف': { ms: 200 },
  'أشعة': { ms: 900 },
  'تحليل': { ms: 500 },
}

export async function saveService(name) {
  const { ms, error } = services[name]
  await new Promise(done => setTimeout(done, ms))
  return error ? { error } : {}
}`,
                checks: [
                  { say: R`الخدمتين ظاهرين مع الدوسة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { services } = exports('api'), b = $$('main button'), bill = () => $('#bill').seen.replace('الفاتورة:', '').split('،').map(x => x.trim()).filter(Boolean), has = (...n) => bill().length === n.length && n.every(x => bill().includes(x)); await click(b[0]); await click(b[1]); return await until(() => has('كشف', 'أشعة')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`بعد أول رد، والتاني لسه شغال: مفيش تكرار`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { services } = exports('api'), b = $$('main button'), bill = () => $('#bill').seen.replace('الفاتورة:', '').split('،').map(x => x.trim()).filter(Boolean), has = (...n) => bill().length === n.length && n.every(x => bill().includes(x)); await click(b[0]); await click(b[1]); if (!await until(() => has('كشف', 'أشعة'))) return false; await pass(250); await wait(40); return has('كشف', 'أشعة') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`تلاتة، وكل واحد بيخلص في وقت: مفيش لحظة فيها تكرار`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { services } = exports('api'), b = $$('main button'), bill = () => $('#bill').seen.replace('الفاتورة:', '').split('،').map(x => x.trim()).filter(Boolean), has = (...n) => bill().length === n.length && n.every(x => bill().includes(x)); let bad = false; const look = () => { const x = bill(); if (new Set(x).size !== x.length) bad = true }; const o = new MutationObserver(look); o.observe($('main'), { childList: true, subtree: true, characterData: true }); for (const x of b) await click(x); for (const ms of [250, 300, 400]) { await pass(ms); await wait(20) } const ok = await until(() => has('كشف', 'أشعة', 'تحليل')); o.disconnect(); return ok && !bad } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`واحدة اترفضت: شالت نفسها، والباقي فاضل، والرسالة ظهرت`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { services } = exports('api'), b = $$('main button'), bill = () => $('#bill').seen.replace('الفاتورة:', '').split('،').map(x => x.trim()).filter(Boolean), has = (...n) => bill().length === n.length && n.every(x => bill().includes(x)); services['أشعة'].error = 'الجهاز عطلان'; try { await click(b[0]); await click(b[1]); if (!await until(() => has('كشف', 'أشعة'))) return false; await pass(250); await pass(700); return await until(() => has('كشف') && $('main [role=alert]').seen.includes('عطلان')) } finally { delete services['أشعة'].error } } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "شيل useOptimistic: مفيش تكرار ولا سرعة", code: R`import { startTransition, useOptimistic, useState } from 'react'
import { saveService } from './api'

export default function App() {
  const [services, setServices] = useState([])
  const [shown, addService] = useOptimistic(services, (old, name) => [...old, name])
  const [errors, setErrors] = useState([])

  function handleAdd(name) {
    startTransition(async () => {
      addService(name)
      const result = await saveService(name)
      startTransition(() => {
        if (result.error) setErrors(old => [...old, result.error])
        else setServices(old => [...old, name])
      })
    })
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(name => (
        <button type="button" key={name} onClick={() => handleAdd(name)}>{name}</button>
      ))}
      <p id="bill">الفاتورة: {services.join('، ')}</p>
      <p role="alert">{errors.join('، ')}</p>
    </main>
  )
}
//// api.js
export const services = {
  'كشف': { ms: 200 },
  'أشعة': { ms: 900 },
  'تحليل': { ms: 500 },
}

export async function saveService(name) {
  const { ms, error } = services[name]
  await new Promise(done => setTimeout(done, ms))
  return error ? { error } : {}
}` },
                  { why: "Set على الشاشة، والحقيقي اتنسى", code: R`import { startTransition, useOptimistic, useState } from 'react'
import { saveService } from './api'

export default function App() {
  const [services, setServices] = useState([])
  const [shown, addService] = useOptimistic(services, (old, name) => old.includes(name) ? old : [...old, name])
  const [errors, setErrors] = useState([])

  function handleAdd(name) {
    startTransition(async () => {
      addService(name)
      const result = await saveService(name)
      startTransition(() => {
        if (result.error) setErrors(old => [...old, result.error])
        else setErrors([])
      })
    })
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(name => (
        <button type="button" key={name} onClick={() => handleAdd(name)}>{name}</button>
      ))}
      <p id="bill">الفاتورة: {shown.join('، ')}</p>
      <p role="alert">{errors.join('، ')}</p>
    </main>
  )
}
//// api.js
export const services = {
  'كشف': { ms: 200 },
  'أشعة': { ms: 900 },
  'تحليل': { ms: 500 },
}

export async function saveService(name) {
  const { ms, error } = services[name]
  await new Promise(done => setTimeout(done, ms))
  return error ? { error } : {}
}` },
                  { why: "لفّ الرسالة بس", code: R`import { startTransition, useOptimistic, useState } from 'react'
import { saveService } from './api'

export default function App() {
  const [services, setServices] = useState([])
  const [shown, addService] = useOptimistic(services, (old, name) => [...old, name])
  const [errors, setErrors] = useState([])

  function handleAdd(name) {
    startTransition(async () => {
      addService(name)
      const result = await saveService(name)
      if (result.error) startTransition(() => setErrors(old => [...old, result.error]))
      else setServices(old => [...old, name])
    })
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(name => (
        <button type="button" key={name} onClick={() => handleAdd(name)}>{name}</button>
      ))}
      <p id="bill">الفاتورة: {shown.join('، ')}</p>
      <p role="alert">{errors.join('، ')}</p>
    </main>
  )
}
//// api.js
export const services = {
  'كشف': { ms: 200 },
  'أشعة': { ms: 900 },
  'تحليل': { ms: 500 },
}

export async function saveService(name) {
  const { ms, error } = services[name]
  await new Promise(done => setTimeout(done, ms))
  return error ? { error } : {}
}` }
                ],
                also: [R`import { startTransition, useOptimistic, useState } from 'react'
import { saveService } from './api'

export default function App() {
  const [services, setServices] = useState([])
  const [shown, addService] = useOptimistic(services, (old, name) => [...old, name])
  const [errors, setErrors] = useState([])

  function handleAdd(name) {
    startTransition(async () => {
      addService(name)
      const result = await saveService(name)
      if (result.error) startTransition(() => setErrors(old => [...old, result.error]))
      else startTransition(() => setServices(old => [...old, name]))
    })
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(name => (
        <button type="button" key={name} onClick={() => handleAdd(name)}>{name}</button>
      ))}
      <p id="bill">الفاتورة: {shown.join('، ')}</p>
      <p role="alert">{errors.join('، ')}</p>
    </main>
  )
}
//// api.js
export const services = {
  'كشف': { ms: 200 },
  'أشعة': { ms: 900 },
  'تحليل': { ms: 500 },
}

export async function saveService(name) {
  const { ms, error } = services[name]
  await new Promise(done => setTimeout(done, ms))
  return error ? { error } : {}
}`]
              },
              sol: R`~~~react 140 الحل App.jsx
import { startTransition, useOptimistic, useState } from 'react'
import { saveService } from './api'

export default function App() {
  const [services, setServices] = useState([])
  const [shown, addService] = useOptimistic(services, (old, name) => [...old, name])
  const [errors, setErrors] = useState([])

  function handleAdd(name) {
    startTransition(async () => {
      addService(name)
      const result = await saveService(name)
      startTransition(() => {
        if (result.error) setErrors(old => [...old, result.error])
        else setServices(old => [...old, name])
      })
    })
  }

  return (
    <main>
      {['كشف', 'أشعة', 'تحليل'].map(name => (
        <button type="button" key={name} onClick={() => handleAdd(name)}>{name}</button>
      ))}
      <p id="bill">الفاتورة: {shown.join('، ')}</p>
      <p role="alert">{errors.join('، ')}</p>
    </main>
  )
}
//// api.js
export const services = {
  'كشف': { ms: 200 },
  'أشعة': { ms: 900 },
  'تحليل': { ms: 500 },
}

export async function saveService(name) {
  const { ms, error } = services[name]
  await new Promise(done => setTimeout(done, ms))
  return error ? { error } : {}
}
~~~

- [[setServices]] بعد [[await]] من غير لفّة = [[set]] عادية، فالحقيقي بقى فيه «كشف» فورًا. والمؤقت لسه فوقه، لأن «أشعة» لسه شغالة والاتنين بيخلصوا سوا.
- ملفوفة: الحقيقي بيستنى لحد ما المؤقت يتشال. رسمة واحدة.
- **الغلطة الشائعة:** تشيل التكرار من الشاشة بـ [[Set]]. لو المريض عمل كشفين بجد، واحد هيختفي من الفاتورة.` },
            { lvl: "تطبيق", t: R`**«اتدفع»، وهو متدفعش:** حد خلّى الدفع متفائل. الشاشة بتقول «اتدفع»، والبنك ممكن يرفض بعد 0.8 ثانية. خلّيها متقولش «اتدفع» غير لما البنك يأكد، وطول الانتظار «بيتأكد من البنك…»، ودوستين = عملية واحدة. (من قسم ٥)`,
              done: R`الدوسة: «بيتأكد من البنك…». وافق: «اتدفع». رفض: رسالة البنك، والزرار موجود.`,
              work: { react: true, h: 140, file: "App.jsx",
                start: R`import { startTransition, useOptimistic, useState } from 'react'
import { pay } from './api'

export default function App() {
  const [isPaid, setIsPaid] = useState(false)
  const [error, setError] = useState('')
  const [shown, showPaid] = useOptimistic(isPaid)

  function handlePay() {
    setError('')
    startTransition(async () => {
      showPaid(true)
      const result = await pay(250)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setIsPaid(true)
      })
    })
  }

  return (
    <main>
      <p id="state">{shown ? 'اتدفع 250 جنيه' : 'مطلوب 250 جنيه'}</p>
      {!shown && <button type="button" onClick={handlePay}>ادفع</button>}
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const bank = { error: '', calls: 0 }

export async function pay() {
  bank.calls += 1
  const { error } = bank
  await new Promise(done => setTimeout(done, 800))
  return error ? { error } : {}
}`,
                checks: [
                  { say: R`مستني البنك: «بيتأكد…»، ومفيش «اتدفع»`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { bank } = exports('api'); bank.error = ''; bank.calls = 0; const said = () => $('#state').seen, b = () => $('main button'), err = () => $('main [role=alert]')?.seen.trim() || ''; await click(b()); return await until(() => said().includes('بيتأكد')) && !said().includes('اتدفع') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`البنك وافق: «اتدفع»، والزرار اختفى`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { bank } = exports('api'); bank.error = ''; bank.calls = 0; const said = () => $('#state').seen, b = () => $('main button'), err = () => $('main [role=alert]')?.seen.trim() || ''; await click(b()); await pass(820); return await until(() => said().includes('اتدفع') && !b()) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`البنك رفض: «اتدفع» مظهرتش ولا لحظة، والرسالة ظهرت، والزرار موجود`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { bank } = exports('api'); bank.error = ''; bank.calls = 0; const said = () => $('#state').seen, b = () => $('main button'), err = () => $('main [role=alert]')?.seen.trim() || ''; bank.error = 'الرصيد مش كفاية'; let lied = false; const o = new MutationObserver(() => { if (said().includes('اتدفع')) lied = true }); o.observe($('main'), { childList: true, subtree: true, characterData: true }); await click(b()); await pass(820); const ok = await until(() => err().includes('الرصيد') && !!b() && said().includes('مطلوب')); o.disconnect(); return ok && !lied } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`دوستين بسرعة: عملية واحدة عند البنك`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const { bank } = exports('api'); bank.error = ''; bank.calls = 0; const said = () => $('#state').seen, b = () => $('main button'), err = () => $('main [role=alert]')?.seen.trim() || ''; await click(b()); if (!await until(() => said().includes('بيتأكد')) || !b()) return false; await click(b()); await pass(820); await pass(820); return await until(() => said().includes('اتدفع')) && bank.calls === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "شال المؤقت بس: مفيش «بيتأكد…»", code: R`import { startTransition, useState, useTransition } from 'react'
import { pay } from './api'

export default function App() {
  const [isPaid, setIsPaid] = useState(false)
  const [error, setError] = useState('')
  const [isPending, startPay] = useTransition()

  function handlePay() {
    if (isPending) return
    setError('')
    startPay(async () => {
      const result = await pay(250)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setIsPaid(true)
      })
    })
  }

  return (
    <main>
      <p id="state">{isPaid ? 'اتدفع 250 جنيه' : 'مطلوب 250 جنيه'}</p>
      {!isPaid && <button type="button" aria-disabled={isPending} onClick={handlePay}>ادفع</button>}
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const bank = { error: '', calls: 0 }

export async function pay() {
  bank.calls += 1
  const { error } = bank
  await new Promise(done => setTimeout(done, 800))
  return error ? { error } : {}
}` },
                  { why: "مفيش منع للدوسة التانية", code: R`import { startTransition, useState, useTransition } from 'react'
import { pay } from './api'

export default function App() {
  const [isPaid, setIsPaid] = useState(false)
  const [error, setError] = useState('')
  const [isPending, startPay] = useTransition()

  function handlePay() {
    setError('')
    startPay(async () => {
      const result = await pay(250)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setIsPaid(true)
      })
    })
  }

  return (
    <main>
      <p id="state">{isPaid ? 'اتدفع 250 جنيه' : isPending ? 'بيتأكد من البنك…' : 'مطلوب 250 جنيه'}</p>
      {!isPaid && <button type="button" aria-disabled={isPending} onClick={handlePay}>ادفع</button>}
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const bank = { error: '', calls: 0 }

export async function pay() {
  bank.calls += 1
  const { error } = bank
  await new Promise(done => setTimeout(done, 800))
  return error ? { error } : {}
}` },
                  { why: "الزرار اختفى مع الرفض", code: R`import { startTransition, useState, useTransition } from 'react'
import { pay } from './api'

export default function App() {
  const [isPaid, setIsPaid] = useState(false)
  const [error, setError] = useState('')
  const [isPending, startPay] = useTransition()

  function handlePay() {
    if (isPending) return
    setError('')
    startPay(async () => {
      const result = await pay(250)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setIsPaid(true)
      })
    })
  }

  return (
    <main>
      <p id="state">{isPaid ? 'اتدفع 250 جنيه' : isPending ? 'بيتأكد من البنك…' : 'مطلوب 250 جنيه'}</p>
      {!isPaid && !error && <button type="button" aria-disabled={isPending} onClick={handlePay}>ادفع</button>}
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const bank = { error: '', calls: 0 }

export async function pay() {
  bank.calls += 1
  const { error } = bank
  await new Promise(done => setTimeout(done, 800))
  return error ? { error } : {}
}` },
                  { why: "غيّر الكلام والمؤقت لسه: الرفض بيقول «اتدفع»", code: R`import { startTransition, useOptimistic, useState } from 'react'
import { pay } from './api'

export default function App() {
  const [isPaid, setIsPaid] = useState(false)
  const [error, setError] = useState('')
  const [shown, showPaid] = useOptimistic(isPaid)

  function handlePay() {
    setError('')
    startTransition(async () => {
      showPaid(true)
      const result = await pay(250)
      startTransition(() => {
        if (result.error) { setError(result.error); setIsPaid(true) }
        else setIsPaid(true)
      })
    })
  }

  return (
    <main>
      <p id="state">{shown ? 'اتدفع 250 جنيه' : 'مطلوب 250 جنيه'}</p>
      {!shown && <button type="button" onClick={handlePay}>ادفع</button>}
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const bank = { error: '', calls: 0 }

export async function pay() {
  bank.calls += 1
  const { error } = bank
  await new Promise(done => setTimeout(done, 800))
  return error ? { error } : {}
}` }
                ],
                also: [R`import { startTransition, useOptimistic, useState } from 'react'
import { pay } from './api'

export default function App() {
  const [isPaid, setIsPaid] = useState(false)
  const [error, setError] = useState('')
  const [shown, showWaiting] = useOptimistic(false)

  function handlePay() {
    if (shown) return
    setError('')
    startTransition(async () => {
      showWaiting(true)
      const result = await pay(250)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setIsPaid(true)
      })
    })
  }

  return (
    <main>
      <p id="state">{isPaid ? 'اتدفع 250 جنيه' : shown ? 'بيتأكد من البنك…' : 'مطلوب 250 جنيه'}</p>
      {!isPaid && <button type="button" onClick={handlePay}>ادفع</button>}
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const bank = { error: '', calls: 0 }

export async function pay() {
  bank.calls += 1
  const { error } = bank
  await new Promise(done => setTimeout(done, 800))
  return error ? { error } : {}
}`]
              },
              sol: R`~~~react 140 الحل App.jsx
import { startTransition, useState, useTransition } from 'react'
import { pay } from './api'

export default function App() {
  const [isPaid, setIsPaid] = useState(false)
  const [error, setError] = useState('')
  const [isPending, startPay] = useTransition()

  function handlePay() {
    if (isPending) return
    setError('')
    startPay(async () => {
      const result = await pay(250)
      startTransition(() => {
        if (result.error) setError(result.error)
        else setIsPaid(true)
      })
    })
  }

  return (
    <main>
      <p id="state">{isPaid ? 'اتدفع 250 جنيه' : isPending ? 'بيتأكد من البنك…' : 'مطلوب 250 جنيه'}</p>
      {!isPaid && <button type="button" aria-disabled={isPending} onClick={handlePay}>ادفع</button>}
      <p role="alert">{error}</p>
    </main>
  )
}
//// api.js
export const bank = { error: '', calls: 0 }

export async function pay() {
  bank.calls += 1
  const { error } = bank
  await new Promise(done => setTimeout(done, 800))
  return error ? { error } : {}
}
~~~

- [[useOptimistic]] مناسبة لما الغلط يتصلح في سكوت. هنا المستخدم هياخد شنطته ويمشي.
- [[isPending]] بتقول الحقيقة: «لسه».
- [[useOptimistic(false)]] كعلامة «بيتأكد» سليمة برضه: مش بتدّعي إن الدفع حصل.
- الدوسة التانية على الدفع أغلى دوسة في التطبيق. المنع في الشاشة أول خط، والسيرفر لازم يمنعها كمان.
- **الغلطة الشائعة:** «البنك بيوافق غالبًا». المرة الواحدة اللي رفض فيها، الشاشة قالت «اتدفع».` },
            { lvl: "تحدي", t: R`**قايمة إلغاء كاملة:** الكود ده بيشيل الصف بدري وبيرجّعه، بس فيه ٣ مشاكل. الغي «كريم» و«منى» ورا بعض بسرعة: السيرفر رفض كريم، ومنى رجعت معاه. ومفيش رسالة. والمؤشر ضاع. صلّح التلاتة. (من قسم ١)`,
              done: R`كريم رجع لوحده ومعاه رسالة فيها اسمه، ومنى فضلت ملغية، والمؤشر على العنوان. ولو الاتنين اترفضوا، الاسمين في الرسالة.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])

  async function handleCancel(booking) {
    const before = bookings
    setBookings(without(bookings, booking.id))
    try {
      await cancelBooking(booking.id)
    } catch {
      setBookings(before)
    }
  }

  return (
    <main>
      <h3>حجوزات النهارده: {bookings.length}</h3>
      <ul>
        {bookings.map(booking => (
          <li key={booking.id}>
            {booking.name} <button type="button" onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// api.js
export const refused = [2]

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 600))
  if (refused.includes(id)) throw new Error('refused')
}`,
                checks: [
                  { say: R`الصف بيختفي مع الدوسة، والعدد بينقص`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const rows = () => $$('main li').map(x => x.seen), names = () => rows().map(x => x.split(' ')[0]).join(), btn = n => $$('main li').find(x => x.seen.includes(n)).querySelector('button'), err = () => $('main [role=alert]')?.seen.trim() || ''; await click(btn('سلمى')); return await until(() => names() === 'كريم,منى' && $('main h3').seen.includes('2')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`كريم ومنى بسرعة: كريم رجع مكانه، ومنى لأ`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const rows = () => $$('main li').map(x => x.seen), names = () => rows().map(x => x.split(' ')[0]).join(), btn = n => $$('main li').find(x => x.seen.includes(n)).querySelector('button'), err = () => $('main [role=alert]')?.seen.trim() || ''; await click(btn('كريم')); await click(btn('منى')); if (!await until(() => names() === 'سلمى')) return false; await pass(620); await pass(620); await wait(40); return await until(() => names() === 'سلمى,كريم') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`سلمى ومنى بسرعة: الاتنين اتلغوا، وفاضل كريم`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const rows = () => $$('main li').map(x => x.seen), names = () => rows().map(x => x.split(' ')[0]).join(), btn = n => $$('main li').find(x => x.seen.includes(n)).querySelector('button'), err = () => $('main [role=alert]')?.seen.trim() || ''; await click(btn('سلمى')); await click(btn('منى')); if (!await until(() => names() === 'كريم')) return false; await pass(620); await pass(620); await wait(40); return names() === 'كريم' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`كريم ومنى اترفضوا سوا: الاسمين في الرسالة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const rows = () => $$('main li').map(x => x.seen), names = () => rows().map(x => x.split(' ')[0]).join(), btn = n => $$('main li').find(x => x.seen.includes(n)).querySelector('button'), err = () => $('main [role=alert]')?.seen.trim() || ''; const { refused } = exports('api'); refused.push(3); try { await click(btn('كريم')); await click(btn('منى')); await pass(620); await pass(620); return await until(() => names() === 'سلمى,كريم,منى' && err().includes('كريم') && err().includes('منى')) } finally { refused.pop() } } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الرسالة في [[role="alert"]] وفيها اسم كريم`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const rows = () => $$('main li').map(x => x.seen), names = () => rows().map(x => x.split(' ')[0]).join(), btn = n => $$('main li').find(x => x.seen.includes(n)).querySelector('button'), err = () => $('main [role=alert]')?.seen.trim() || ''; if (!$('main [role=alert]')) return false; await click(btn('كريم')); await pass(620); return await until(() => err().includes('كريم') && names().includes('كريم')) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`المؤشر على عنوان القايمة بعد الدوسة`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const rows = () => $$('main li').map(x => x.seen), names = () => rows().map(x => x.split(' ')[0]).join(), btn = n => $$('main li').find(x => x.seen.includes(n)).querySelector('button'), err = () => $('main [role=alert]')?.seen.trim() || ''; const x = btn('سلمى'); x.focus(); await click(x); await until(() => names() === 'كريم,منى'); return document.activeElement === $('main h3') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`نجح: مفيش رسالة، والصف مرجعش`, run: R`Object.defineProperty(Element.prototype, 'seen', { configurable: true, get() { return this.checkVisibility({ visibilityProperty: true }) ? [...this.childNodes].map(n => n.nodeType === 3 ? n.data : n.seen ?? '').join('') : '' } }); const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await remount(); const rows = () => $$('main li').map(x => x.seen), names = () => rows().map(x => x.split(' ')[0]).join(), btn = n => $$('main li').find(x => x.seen.includes(n)).querySelector('button'), err = () => $('main [role=alert]')?.seen.trim() || ''; await click(btn('سلمى')); await pass(620); await wait(40); return names() === 'كريم,منى' && err() === '' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "المؤشر اتنسى", code: R`import { startTransition, useOptimistic, useRef, useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])
  const titleRef = useRef(null)

  function handleCancel(booking) {
    setFailed(old => without(old, booking.id))
    startTransition(async () => {
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
        startTransition(() => setBookings(old => without(old, booking.id)))
      } catch {
        startTransition(() => setFailed(old => [...old, booking]))
      }
    })
  }

  return (
    <main>
      <h3 ref={titleRef} tabIndex={-1}>حجوزات النهارده: {shown.length}</h3>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button type="button" onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'متلغاش، ورجع مكانه: ' + failed.map(booking => booking.name).join('، ')}</p>
    </main>
  )
}
//// api.js
export const refused = [2]

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 600))
  if (refused.includes(id)) throw new Error('refused')
}` },
                  { why: "عنوان من غير tabIndex: focus مبيعملش حاجة", code: R`import { startTransition, useOptimistic, useRef, useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])
  const titleRef = useRef(null)

  function handleCancel(booking) {
    setFailed(old => without(old, booking.id))
    titleRef.current.focus()
    startTransition(async () => {
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
        startTransition(() => setBookings(old => without(old, booking.id)))
      } catch {
        startTransition(() => setFailed(old => [...old, booking]))
      }
    })
  }

  return (
    <main>
      <h3 ref={titleRef}>حجوزات النهارده: {shown.length}</h3>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button type="button" onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'متلغاش، ورجع مكانه: ' + failed.map(booking => booking.name).join('، ')}</p>
    </main>
  )
}
//// api.js
export const refused = [2]

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 600))
  if (refused.includes(id)) throw new Error('refused')
}` },
                  { why: "useOptimistic من غير تغيير الحقيقي", code: R`import { startTransition, useOptimistic, useRef, useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])
  const titleRef = useRef(null)

  function handleCancel(booking) {
    setFailed(old => without(old, booking.id))
    titleRef.current.focus()
    startTransition(async () => {
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
      } catch {
        startTransition(() => setFailed(old => [...old, booking]))
      }
    })
  }

  return (
    <main>
      <h3 ref={titleRef} tabIndex={-1}>حجوزات النهارده: {shown.length}</h3>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button type="button" onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'متلغاش، ورجع مكانه: ' + failed.map(booking => booking.name).join('، ')}</p>
    </main>
  )
}
//// api.js
export const refused = [2]

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 600))
  if (refused.includes(id)) throw new Error('refused')
}` },
                  { why: "رسالة من غير اسم", code: R`import { startTransition, useOptimistic, useRef, useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])
  const titleRef = useRef(null)

  function handleCancel(booking) {
    setFailed(old => without(old, booking.id))
    titleRef.current.focus()
    startTransition(async () => {
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
        startTransition(() => setBookings(old => without(old, booking.id)))
      } catch {
        startTransition(() => setFailed(old => [...old, booking]))
      }
    })
  }

  return (
    <main>
      <h3 ref={titleRef} tabIndex={-1}>حجوزات النهارده: {shown.length}</h3>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button type="button" onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'حصل خطأ'}</p>
    </main>
  )
}
//// api.js
export const refused = [2]

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 600))
  if (refused.includes(id)) throw new Error('refused')
}` },
                  { why: "رسالة واحدة للكل: اللي اترفض الأول بيتمسح", code: R`import { startTransition, useOptimistic, useRef, useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])
  const titleRef = useRef(null)

  function handleCancel(booking) {
    setFailed(old => without(old, booking.id))
    titleRef.current.focus()
    startTransition(async () => {
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
        startTransition(() => setBookings(old => without(old, booking.id)))
      } catch {
        startTransition(() => setFailed([booking]))
      }
    })
  }

  return (
    <main>
      <h3 ref={titleRef} tabIndex={-1}>حجوزات النهارده: {shown.length}</h3>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button type="button" onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'متلغاش، ورجع مكانه: ' + failed.map(booking => booking.name).join('، ')}</p>
    </main>
  )
}
//// api.js
export const refused = [2]

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 600))
  if (refused.includes(id)) throw new Error('refused')
}` },
                  { why: "الحقيقي بيتحسب من نسخة قديمة: سلمى أو منى بترجع", code: R`import { startTransition, useOptimistic, useRef, useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])
  const titleRef = useRef(null)

  function handleCancel(booking) {
    setFailed(old => without(old, booking.id))
    titleRef.current.focus()
    startTransition(async () => {
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
        startTransition(() => setBookings(without(bookings, booking.id)))
      } catch {
        startTransition(() => setFailed(old => [...old, booking]))
      }
    })
  }

  return (
    <main>
      <h3 ref={titleRef} tabIndex={-1}>حجوزات النهارده: {shown.length}</h3>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button type="button" onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'متلغاش، ورجع مكانه: ' + failed.map(booking => booking.name).join('، ')}</p>
    </main>
  )
}
//// api.js
export const refused = [2]

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 600))
  if (refused.includes(id)) throw new Error('refused')
}` }
                ],
                also: [R`import { startTransition, useOptimistic, useRef, useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])
  const titleRef = useRef(null)

  function handleCancel(booking) {
    setFailed(old => without(old, booking.id))
    startTransition(async () => {
      titleRef.current.focus()
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
        startTransition(() => setBookings(old => without(old, booking.id)))
      } catch {
        startTransition(() => setFailed(old => [...old, booking]))
      }
    })
  }

  return (
    <main>
      <h3 ref={titleRef} tabIndex={-1}>حجوزات النهارده: {shown.length}</h3>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button type="button" onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'متلغاش، ورجع مكانه: ' + failed.map(booking => booking.name).join('، ')}</p>
    </main>
  )
}
//// api.js
export const refused = [2]

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 600))
  if (refused.includes(id)) throw new Error('refused')
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { startTransition, useOptimistic, useRef, useState } from 'react'
import { cancelBooking } from './api'

const without = (bookings, id) => bookings.filter(booking => booking.id !== id)

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى' },
    { id: 2, name: 'كريم' },
    { id: 3, name: 'منى' },
  ])
  const [shown, hide] = useOptimistic(bookings, without)
  const [failed, setFailed] = useState([])
  const titleRef = useRef(null)

  function handleCancel(booking) {
    setFailed(old => without(old, booking.id))
    titleRef.current.focus()
    startTransition(async () => {
      hide(booking.id)
      try {
        await cancelBooking(booking.id)
        startTransition(() => setBookings(old => without(old, booking.id)))
      } catch {
        startTransition(() => setFailed(old => [...old, booking]))
      }
    })
  }

  return (
    <main>
      <h3 ref={titleRef} tabIndex={-1}>حجوزات النهارده: {shown.length}</h3>
      <ul>
        {shown.map(booking => (
          <li key={booking.id}>
            {booking.name} <button type="button" onClick={() => handleCancel(booking)}>إلغاء</button>
          </li>
        ))}
      </ul>
      <p role="alert">{failed.length > 0 && 'متلغاش، ورجع مكانه: ' + failed.map(booking => booking.name).join('، ')}</p>
    </main>
  )
}
//// api.js
export const refused = [2]

export async function cancelBooking(id) {
  await new Promise(done => setTimeout(done, 600))
  if (refused.includes(id)) throw new Error('refused')
}
~~~

- [[before]] كانت نسخة من لحظة الدوسة. رجوع كريم رجّع النسخة كلها، ومنى جواها. [[useOptimistic]] مبيحتفظش بنسخة: كل action بتشيل تعديلها هي بس.
- الرسالة بالاسم، لأن المستخدم داس على اتنين. و [[failed]] قايمة مش نص: لو الاتنين اترفضوا، الرسمة واحدة في الآخر، والنص الواحد كان هيشيل آخر اسم بس.
- [[tabIndex={-1}]] بتخلي العنوان يقبل [[focus()]] من غير ما يدخل في ترتيب Tab.
- **الغلطة الشائعة:** تجرّب إلغاء واحد بس. مشكلة النسخة القديمة مبتظهرش غير مع اتنين.` }
          ],
          sol: R`الصف اختفى، ورجع بعد رد السيرفر، ومفيش رسالة لأن مفيش فشل. الطبقة المؤقتة اتشالت، و [[bookings]] لسه فيها الحجز لأن محدش شاله. والحجز عند السيرفر ملغي: الشاشة دلوقتي كدابة لحد ما تتحدّث.`,
          ref: [
            { t: "react.dev: useOptimistic", url: "https://react.dev/reference/react/useOptimistic" }
          ]
        }
      ]
    }
]);
