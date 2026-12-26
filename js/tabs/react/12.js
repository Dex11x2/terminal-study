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
            R`أدوات التخطّي والتأخير والـ state.`,
            R`20 ألف اسم من القسم الأول.`,
            R`القايمة متترسمش لو [[query]] زي ما هي.`,
            R`بتعدّي على الـ 20 ألف اسم.`,
            R`الشكل: العدد، وتحته القايمة.`,
            R`بيجمع العنصرين من غير [[<div>]] زيادة.`,
            R`العدد كله، حتى اللي مش معروض.`,
            R`أول 300، و React بتقدر تقف بينهم.`,
            R`آخر الـ fragment، ومبيظهرش في الصفحة.`,
            R`آخر الـ return.`,
            R`آخر [[Results]].`,
            R`صف مريض، وبيتنادى 300 مرة.`,
            R`الجزء الغالي: منسّق جديد لكل صف.`,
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
            R`آخر العنصر اللي حوالين الكل.`,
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
          desc: R`الدالة اللي جوه [[startTransition]] ممكن تستنى السيرفر، و [[isPending]] تفضل [[true]] لحد ما تخلص. بس فيه ٣ حاجات بتتنسي: الـ [[set]] اللي بعد [[await]]، والخطأ بيروح فين، ورد قديم وصل بعد الجديد. هتشوف كل واحدة بوقتها، وتقفلها.`,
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
            why: R`handler عادي محتاج [[isBusy]] و [[try/finally]] بإيدك، ولو نسيت [[finally]] الزرار بيفضل «بيأكد» للأبد. وخطأه مش بيوصل لأي boundary. الـ action بتجيب الاتنين جاهزين، والتمن: اللي جواها بيظهر مرة واحدة في الآخر.`,
            how: R`React بتقلب علامة، وتنادي دالتك، وترجّع العلامة. أي [[set]] حصل والعلامة مقلوبة بيتسجّل transition. عند أول [[await]] الدالة بترجع promise: العلامة رجعت، و React ماسكة الـ promise لحد ما تخلص. فـ [[isPending]] ماشية مع الـ promise، والـ [[set]] ماشي مع العلامة: حاجتين مختلفتين.`,
            when: R`زرار لوحده بيبعت حاجة: تأكيد، وحذف. فيه خانات؟ «form actions». النتيجة في state، أو الضغطات بالترتيب؟ «useActionState». **و handler عادي بـ [[useState]] و [[try/catch/finally]] أحسن** لما كذا طلب شغالين سوا وكل واحد لازم يظهر أول ما يخلص (رفع صور)، أو عايز تعرض خطوة في النص.`,
            mistakes: R`[[.then]] من غير [[return]] ولا [[await]] (المشكلة فوق). [[set]] بعد [[await]] من غير لفّة تانية (قسم ١). ترمي خطأ متوقع فالجزء كله يتشال (قسم ٣). تفتكر إن React بترتّب الردود (قسم ٤).`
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
            R`[[startTransition]] للأب، و [[useTransition]] للزرار نفسه`,
            R`الطلب في ملف لوحده`,
            R`[[action]] الدالة، و [[children]] الكلام اللي عليه`,
            R`رسالة الزرار ده بس، مش كل الزراير`,
            R`كل زرار عنده [[isPending]] بتاعته`,
            R`بتشتغل مع كل دوسة`,
            R`شغال؟ الدوسة دي ملهاش أثر`,
            R`الرسالة القديمة تختفي مع الدوسة، برّه الـ transition`,
            R`ابدأ transition، و [[async]] عشان تستنى`,
            R`استنى الأب. رجّع كلام؟ يبقى رفض`,
            R`بعد [[await]]، فلازم لفّة جديدة`,
            R`هنا [[isPending]] بتخلص`,
            R`آخر [[handleClick]]`,
            R`الشكل: زرار، وتحته رسالته`,
            R`صندوق للاتنين مع بعض`,
            R`«مشغول» لقارئ الشاشة، والمؤشر مكانه`,
            R`الكلام بيتغير طول الانتظار`,
            R`آخر الزرار، ومفيهوش [[disabled]] خالص`,
            R`موجود من الأول، فالرسالة بتتقري`,
            R`آخر الصندوق والرسالة اللي جواه`,
            R`آخر الـ JSX`,
            R`آخر [[ActionButton]]`,
            R`الأب ميعرفش حاجة عن الانتظار`,
            R`الحالة اللي السيرفر أكّدها`,
            R`آخرها [[Action]]: هتتنادى جوه transition`,
            R`الفشل متوقع هنا، فهنمسكه`,
            R`لو السيرفر رفض، السطر ده بيرمي`,
            R`الحالة من رد السيرفر، وجوه لفّة`,
            R`السيرفر رفض، والرسالة في [[reason]]`,
            R`رجّع الكلام، والزرار يعرضه`,
            R`آخر [[catch]]`,
            R`آخر الـ action`,
            R`الشكل: الحالة، والزرار`,
            R`العنصر اللي حوالين الكل`,
            R`بتتغير مرة واحدة، مع الزرار`,
            R`بنبعت الدالة نفسها، من غير أقواس`,
            R`آخر العنصر اللي حوالين الكل`,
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
          sol: R`لأ، بتفضل لحد ما الرد الجديد يوصل. [[setError('')]] جوه الـ action، يعني transition، والـ transition بتظهر لما الـ action تخلص. وفيه أسوأ: لو السيرفر رفض تاني بنفس الكلام، مفيش حاجة هتتغير في الصفحة خالص. عشان كده السطر مكانه قبل [[startButton]].`,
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
          desc: R`في React 19 الـ [[<form>]] بياخد دالة في [[action]]. React بتمنع إعادة التحميل، وتنادي دالتك بـ [[FormData]]، وتعرف الزرار إن فيه إرسال، وتفضّي الخانات في الآخر. الأخيرة دي هي اللي بتفاجئ: بتحصل حتى لو السيرفر رفض.`,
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
            why: R`كل فورم كان محتاج نفس الخمس سطور: [[preventDefault]]، و [[isBusy]]، و [[try/finally]]، و [[FormData]]، و [[reset]]. وكل سطر منهم بيتنسي في فورم. ولما الزرار في component لوحده، لازم تبعتله [[isBusy]] كـ prop.`,
            how: R`React بتسمع [[submit]]. لو [[action]] دالة: بتمنع إرسال المتصفح، وتلم الخانات في [[FormData]]، وتنادي الدالة جوه transition، وتسجّل على الفورم إنه «بيتبعت»، وده اللي [[useFormStatus]] بيقراه. لما الـ promise تخلص من غير خطأ، React بترسم الـ state الجديدة **الأول**، وبعدها تنادي [[form.reset()]]. عشان كده [[defaultValue]] الجديدة بتلحق.`,
            when: R`أي فورم بيبعت حاجة والخانات فيه [[uncontrolled]]. خانة محتاج قيمتها وهي بتتكتب؟ خلّيها هي بس controlled. عايز نتيجة الـ action في state جاهزة؟ «useActionState». فورم كبير برسالة تحت كل خانة وانت بتكتب؟ «react-hook-form + zod».`,
            mistakes: R`[[useFormStatus]] في نفس الـ component بتاع الفورم (قسم ٢). تفتكر إن رسالة الخطأ هتحمي اللي اتكتب (قسم ٣). [[defaultValue]] على [[<select>]] وتفتكرها كفاية (قسم ٤). زرار «امسح» أو «رجوع» من غير [[type="button"]]، فبيبعت الفورم.`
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
            R`[[startTransition]] للـ [[set]] اللي بعد الـ [[await]]`,
            R`من [[react-dom]]: ده خاص بالفورم بس`,
            R`بيرجّع [[{}]] لو نجح، أو [[{ error }]]`,
            R`زرار لوحده، عشان يبقى **جوه** الفورم`,
            R`الفورم اللي فوقي بيتبعت؟`,
            R`الشكل: زرار حالته من الفورم`,
            R`مشغول؟ مفيش submit تاني، والمؤشر مكانه`,
            R`الكلام بيتغير طول الإرسال`,
            R`من غير [[type]]، يعني بيبعت الفورم`,
            R`آخر الـ JSX`,
            R`آخر [[SaveButton]]`,
            R`الفورم: الخانات، والدالة، والرسالة`,
            R`اللي الخانات هترجعله بعد الـ reset`,
            R`رد السيرفر: [[error]] أو [[done]]`,
            R`React بتناديها ومعاها الخانات`,
            R`object عادي فيه [[name]] و [[note]]`,
            R`طول ده الزرار بيقول «بيتبعت…»`,
            R`إحنا بعد [[await]]، فلازم لفّة`,
            R`رفض: رسالته. نجح: قول اتسجل لمين`,
            R`خطأ: سيب المكتوب. نجاح: فضّي`,
            R`آخر اللفّة`,
            R`هنا React بتصفّر الخانات`,
            R`الشكل: خانتين، وزرار، ورسالة`,
            R`امسح الرد القديم مع الدوسة، قبل الإرسال`,
            R`[[name]] للـ [[FormData]]، و [[defaultValue]] للي هيرجع بعد الـ reset`,
            R`نفس الكلام، حتى في [[textarea]]`,
            R`جوه الفورم، فـ [[useFormStatus]] شايفه`,
            R`موجود من الأول، فالرسالة بتتقري`,
            R`والنجاح كمان لازم يتقال`,
            R`آخر الفورم والخانات اللي جواه`,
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
          desc: R`في الدرس اللي فات كل فورم كان محتاج [[typed]] و [[error]] ولفّة [[startTransition]]. [[useActionState]] بتخلّيهم حاجة واحدة: اللي الدالة **ترجّعه** هو الـ state الجديدة. ومعاها [[isPending]]، وطابور: كل ضغطة بتستنى اللي قبلها وتاخد نتيجتها.`,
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
            why: R`نتيجة الإرسال حاجة واحدة، وكنا بنفرّقها على كذا [[useState]] ونفتكر نظبطهم كلهم في كل فرع. هنا كل فرع بيرجّع object كامل، ومفيش [[set]] بعد [[await]] عشان نلفّها.`,
            how: R`الدالة اللي بترجع من الـ hook بتحط اللي بعته في طابور. React بتشغّل أول واحد بالـ state الحالية، وتستنى الـ promise، وتشغّل اللي بعده **باللي رجع**. والشاشة بتترسم مرة واحدة لما الطابور يفضى، لأن الكل transition. و [[isPending]] بتفضل [[true]] من أول ضغطة لحد آخر رد.`,
            when: R`فورم بيرجّع أخطاء من السيرفر، أو ضغطات كل واحدة مبنية على اللي قبلها. طلبات مستقلة، وكل واحد يظهر أول ما يخلص؟ [[useState]] و handler عادي. منطق شاشة من غير سيرفر؟ [[useReducer]] (قسم ٥).`,
            mistakes: R`[[formData]] أول argument (قسم ١). فرع من غير [[return]]: الـ state بقت [[undefined]] والرسمة اللي بعدها بتقع. تناديها من [[onClick]] من غير [[startTransition]] (قسم ٣). [[throw]] لخطأ متوقع، فباقي الطابور بيتلغي (قسم ٤).`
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
            R`من [[react]] نفسها، مش من [[react-dom]]`,
            R`بيرجّع [[{}]]، أو [[{ errors }]] باسم كل خانة`,
            R`شكل الـ state كله، وكل فرع هيبدأ منه`,
            R`[[previous]] الأول، و [[formData]] بقت التاني`,
            R`الخانات زي ما اتكتبوا`,
            R`السيرفر بيفحص كل الخانات سوا، وهو الحكم`,
            R`رفض: رجّع اللي اتكتب، والأخطاء على خاناتها`,
            R`نجح: كله فاضي، ومعاه رسالة`,
            R`آخر الـ action`,
            R`الفورم: من غير [[useState]] ولا [[set]] خالص`,
            R`آخر اللي رجع، والدالة، والانتظار`,
            R`أخطاء كل الخانات في اسم أقصر`,
            R`الفورم نفسه، عشان ندوّر جواه`,
            R`بعد كل رسمة الأخطاء اتغيرت فيها`,
            R`المؤشر على أول خانة غلط، لو فيه`,
            R`كل رد object جديد، فبتشتغل مع كل رفض`,
            R`الشكل: كله جاي من [[state]] و [[isPending]]`,
            R`الفورم بيعمل اللفّة لوحده`,
            R`مربوط بالخانة عن طريق الـ [[id]]`,
            R`الـ reset بيرجع للي في الـ state`,
            R`غلط ولا لأ؟ ورسالتها فين؟`,
            R`الرسالة تحت خانتها، وفاضية لو مفيش`,
            R`نفس الربط لخانة الموبايل`,
            R`بترجع من نفس الـ state`,
            R`قارئ الشاشة بيقرا الرسالة معاها`,
            R`فاضية طول ما الرقم سليم`,
            R`مشغول؟ الـ click بيتلغي، والمؤشر مكانه`,
            R`الكلام بيتغير طول الطابور`,
            R`من غير [[type]]، يعني بيبعت الفورم`,
            R`بتستخبى لما إرسال جديد يبدأ`,
            R`آخر الفورم والرسايل اللي جواه`,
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
            why: R`من غيره بتغيّر الـ state الحقيقية الأول، وتحتفظ بنسخة قديمة، وترجّعها في [[catch]]. ولو الأب جاب بيانات جديدة في النص، النسخة القديمة بتمسحها. هنا الحقيقي مبيتلمسش غير بعد رد السيرفر.`,
            how: R`React ماسكة قيمتين: الحقيقية اللي بتبعتها، وطابور تعديلات مؤقتة مربوطة بالـ action. في كل رسمة بتاخد الحقيقية وتطبّق عليها الطابور. الـ action خلصت؟ التعديلات بتاعتها بتتشال، وفي **نفس الرسمة** الـ state الحقيقية الجديدة بتظهر، فمفيش رعشة. ولو الحقيقية متغيرتش، القديم هو اللي بيظهر.`,
            when: R`إعجاب، وإلغاء، وترتيب، وإضافة ملحوظة: حاجات بتنجح غالبًا، والرجوع فيها سهل. بيانات من TanStack Query معروضة في كذا مكان؟ ليها طريقتها: «optimistic update». والدفع لأ (قسم ٥).`,
            mistakes: R`تنسى تغيّر الـ state الحقيقية بعد النجاح. تناديها برّه transition. [[key]] بالرقم المؤقت (قسم ٢). [[set]] بعد [[await]] من غير لفّة، فالصف يظهر مرتين (قسم ٤). ترجّع الصف في سكوت من غير رسالة.`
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
            R`محتاجين اللفّة بس، من غير [[isPending]]`,
            R`الطلب: بيرمي لو السيرفر رفض`,
            R`بتشيل حجز: للمؤقت وللحقيقي`,
            R`القايمة، و [[first]] أول بيانات`,
            R`الحقيقي: اللي السيرفر أكّده بس`,
            R`[[shown]] للرسم، و [[hide]] للتعديل المؤقت`,
            R`الحجوزات اللي السيرفر رفض إلغاءها`,
            R`المستخدم داس «إلغاء» على حجز`,
            R`شيل رسالة الحجز ده بس، وفورًا`,
            R`المؤقت بيعيش لحد آخر الدالة`,
            R`الأول: الصف يختفي في نفس اللحظة`,
            R`الفشل متوقع هنا، فهنمسكه`,
            R`استنى السيرفر، والصف مختفي`,
            R`نجح: شيله من الحقيقي، جوه لفّة`,
            R`رفض، ومفيش سطر بيرجّع الصف`,
            R`قايمة: اتنين اترفضوا؟ الاسمين يظهروا`,
            R`آخر [[catch]]`,
            R`هنا التعديل المؤقت بيتشال`,
            R`آخر [[handleCancel]]`,
            R`الشكل: القايمة، وتحتها مكان الرسالة`,
            R`صندوق للقايمة والرسالة مع بعض`,
            R`القايمة، من النسخة المؤقتة`,
            R`[[shown]] مش [[bookings]]، عشان يختفي بدري`,
            R`[[key]] ثابت، فالصف الراجع هو هو`,
            R`كل زرار بيبعت حجزه`,
            R`آخر الصف: الاسم وجنبه زراره`,
            R`آخر الـ [[map]]`,
            R`آخر قايمة الحجوزات كلها`,
            R`موجود من الأول، وفيه كل اسم رجع`,
            R`آخر الصندوق والرسالة اللي جواه`,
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
