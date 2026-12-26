// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الفورمات: كل خانة وكل حالة",
      l: 1,
      n: "هتبني فورم حجز كامل: كل خانة controlled أو uncontrolled عن قصد، و labels مربوطة، وحالات الشاشة مكتوبة قبل الكود.",
      pre: [{ to: "react/events", why: R`[[onChange]] و [[onSubmit]] و [[preventDefault]]` }, { to: "react/useState", why: R`الشاشة بتترسم من الـ state` }, { to: "css/form و label", why: R`الخانات و [[<label>]] و [[required]] من غير React` }],
      goal: [
        R`تقرر كل خانة controlled ولا uncontrolled، وتقول السبب.`,
        R`تلم فورم كامل بـ [[FormData]] من غير [[useState]] لكل خانة.`,
        R`تربط كل خانة باسمها ووصفها ورسالتها، وتتأكد إن قارئ الشاشة بيسمعهم.`,
        R`تعدّ حالات الشاشة وترسمهم كلهم قبل ما تكتب handler.`,
        R`تعرف ليه خانة مبتكتبش، أو بتبدأ فاضية، أو مبتتبعتش، من أول نظرة.`
      ],
      projects: [
        { lvl: "صغير", dir: "booking-search", t: R`خانة بحث بتلاقي «أحمد» لو كتبتها «احمد»`,
          what: R`٦ حجوزات، وفوقهم خانة: كل حرف بيفلتر القايمة، بالاسم أو الموبايل أو الخدمة أو الفرع. الناس بتكتب من غير همزة وبأرقام عربي، فالبحث لازم يتساهل: «احمد» و«مني» و«٠١٢٢» كلهم بيلاقوا. وكلمتين مع بعض («أحمد كشف») يعني الاتنين موجودين. وفيه عدد النتايج، وزرار «امسح البحث». من درس «controlled input».`,
          done: R`«احمد» بيطلع حجزين، و«احمد كشف» حجز واحد، و«٠١٢٢» مُنى عادل. و«زياد» بيقول مفيش. وبعد المسح الستة رجعوا.`,
          sol: R`~~~react 440 App.tsx
import { useState } from 'react'
import { matches } from './search'
import './App.css'

const bookings = [
  { id: 1, name: 'أحمد سمير', phone: '0100 000 0001', service: 'كشف', branch: 'النخيل' },
  { id: 2, name: 'منى الصاوي', phone: '0100 000 0002', service: 'تنضيف', branch: 'النخيل' },
  { id: 3, name: 'هبة إبراهيم', phone: '0100 000 0013', service: 'كشف', branch: 'الميدان' },
  { id: 4, name: 'كريم فؤاد', phone: '0111 000 0004', service: 'متابعة', branch: 'الميدان' },
  { id: 5, name: 'سلمى أحمد', phone: '0111 000 0005', service: 'تنضيف', branch: 'النخيل' },
  { id: 6, name: 'مُنى عادل', phone: '0122 000 0006', service: 'كشف', branch: 'الكورنيش' },
]

function countText(count: number) {
  if (count === 0) return 'مفيش حجوزات بالكلام ده'
  if (count === 1) return 'حجز واحد'
  if (count === 2) return 'حجزين'
  return count + (count <= 10 ? ' حجوزات' : ' حجز')
}

export default function App() {
  const [query, setQuery] = useState('')
  const shown = bookings.filter((b) => matches([b.name, b.phone, b.service, b.branch], query))

  return (
    <main className="page">
      <h1>حجوزات النهارده</h1>
      <div className="search">
        <label>
          دوّر بالاسم أو الموبايل أو الخدمة
          <input type="text" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <button onClick={() => setQuery('')}>امسح البحث</button>
      </div>
      <p role="status">{countText(shown.length)}</p>
      <ul>
        {shown.map((b) => (
          <li key={b.id}>
            <h2>{b.name}</h2>
            <p>
              {b.service}، {b.branch}
            </p>
            <p dir="ltr">{b.phone}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// search.ts
function simplify(text: string) {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g, '') // التشكيل
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
}

export function matches(fields: string[], query: string) {
  const text = simplify(fields.join(' '))
  const digits = text.replace(/\D/g, '')
  const wanted = simplify(query)
  if (/^[\d\s]+$/.test(wanted)) return digits.includes(wanted.replace(/\s/g, ''))
  return wanted
    .split(' ')
    .filter((word) => word !== '')
    .every((word) => text.includes(word))
}
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 760px; margin: 0 auto; padding: 24px 20px; display: grid; gap: 16px; }
.page h1, .page h2, .page p { margin: 0; }
.page h1 { font-size: 24px; }
.page h2 { font-size: 18px; }
.search { display: flex; flex-wrap: wrap; align-items: end; gap: 10px; }
.search label { flex: 1; min-width: min(240px, 100%); display: grid; gap: 6px; }
.page input, .page button { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 8px 14px; background: #fff; }
.page input { width: 100%; }
.page button { cursor: pointer; }
.page button:hover { background: #fdf3da; }
.page button:disabled { opacity: 0.5; cursor: not-allowed; }
.page input:focus-visible, .page button:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page [role='status'] { color: #47606a; }
.page ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(210px, 100%), 1fr)); gap: 12px; }
.page li { background: #fff; border: 1px solid #e6dcc8; border-radius: 14px; padding: 14px 16px; display: grid; gap: 4px; }
.page li [dir='ltr'] { text-align: end; color: #47606a; }
~~~

**هتشوف إيه:**

~~~text كتبت إيه، وطلع كام
احمد           2   أحمد سمير، سلمى أحمد
احمد كشف       1   أحمد سمير
مني            2   منى الصاوي، مُنى عادل
٠١٢٢           1   مُنى عادل
01000000013    1   هبة إبراهيم (رقمها متسجّل بمسافات)
زياد           0   مفيش حجوزات بالكلام ده
~~~

**ليه كده:**

- **الـ state هي [[query]] بس.** [[shown]] بتتحسب منها في كل رسمة. لو خزّنتها، هيبقى عندك قايمتين لازم تفتكر تظبطهم مع بعض.
- **[[value]] و [[onChange]] مكتوبين هنا عن قصد:** الشاشة محتاجة كل حرف أول ما يتكتب. ده جواب السؤال بتاع درس «controlled ولا uncontrolled؟».
- **[[simplify]] بتعدّي على الاتنين:** اللي في البيانات، واللي اتكتب. لو بسّطت واحد بس، «أحمد» الصح مش هتلاقي نفسها.
- **الأرقام لوحدها ليها سكة:** بنشيل كل المسافات قبل المقارنة، لأن الرقم متسجّل [[0100 000 0013]].
- [[role="status"]] على العدد: قارئ الشاشة بيقوله بعد ما القايمة تتغير، من غير ما المستخدم يسيب الخانة.
- **«امسح البحث» مفتوح على طول،** حتى والخانة فاضية. لو قفلته بعد المسح، اللي داسه بالكيبورد بيضيع منه مكانه: زرار مقفول ميقدرش يفضل عليه الـ focus.

**الغلطات اللي هتقابلك:** تغيّر الـ [[value]] نفسها ([[setQuery(simplify(…))]]) فالمستخدم يشوف كلامه بيتبدّل وهو بيكتب. وتقارن بـ [[===]] بدل [[includes]]. وتنسى حالة الصفر، فالصفحة تبقى بيضا ومحدش عارف ليه.

**اتجرّب:** ١٣ بحث في Chrome، منهم مسافة لوحدها (بترجّع الستة) وكلمة من ٤٠ حرف. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "صغير", dir: "star-survey", t: R`استبيان نجوم بعد الزيارة، من غير ولا state للنجوم`,
          what: R`٣ أسئلة (النضافة، والميعاد، والاستقبال)، كل واحد ٥ نجوم، وخانة كلام مش لازمة. النجوم radio حقيقية: بتشتغل بالأسهم، والمتصفح نفسه بيرفض الإرسال لو سؤال ناقص. وبعد الإرسال: المتوسط، والكلام، و«قيّم زيارة تانية». الفورم كله uncontrolled. من درس «uncontrolled و FormData».`,
          done: R`اخترت 5 و 3 و 5: المتوسط 4.3. و«ابعت» من غير اختيار بتوقفك عند أول سؤال. واخترت بالأسهم من غير ماوس. و«قيّم زيارة تانية» بترجّع فورم فاضي.`,
          sol: R`~~~react 560 App.tsx
import { useState, type SubmitEvent } from 'react'
import StarField from './StarField'
import './App.css'

const questions = [
  { name: 'clean', title: 'النضافة' },
  { name: 'time', title: 'الالتزام بالميعاد' },
  { name: 'staff', title: 'معاملة الاستقبال' },
]

type Answer = { average: number; note: string }

export default function App() {
  const [answer, setAnswer] = useState<Answer | null>(null)
  const [isAgain, setIsAgain] = useState(false)

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const stars = questions.map((q) => Number(data.get(q.name)))
    const sum = stars.reduce((total, n) => total + n, 0)
    setAnswer({ average: sum / stars.length, note: String(data.get('note')).trim() })
  }

  function handleAgain() {
    setAnswer(null)
    setIsAgain(true)
  }

  if (answer !== null) {
    return (
      <main className="page">
        <h1>شكرًا، رأيك وصل</h1>
        <p>متوسط تقييمك {answer.average.toFixed(1)} من 5.</p>
        {answer.note !== '' && <blockquote>{answer.note}</blockquote>}
        <button autoFocus onClick={handleAgain}>
          قيّم زيارة تانية
        </button>
      </main>
    )
  }

  return (
    <main className="page">
      <h1>إزاي كانت زيارتك؟</h1>
      <form onSubmit={handleSubmit}>
        {questions.map((q, i) => (
          <StarField key={q.name} name={q.name} title={q.title} autoFocus={isAgain && i === 0} />
        ))}
        <label>
          حاجة تانية تحب تقولها؟ (مش لازم)
          <textarea name="note" rows={3} maxLength={300} />
        </label>
        <button className="main">ابعت</button>
      </form>
    </main>
  )
}
//// StarField.tsx
const stars = [1, 2, 3, 4, 5]
const words = ['وحش جدًا', 'وحش', 'مقبول', 'كويس', 'ممتاز']

type StarFieldProps = { name: string; title: string; autoFocus: boolean }

export default function StarField({ name, title, autoFocus }: StarFieldProps) {
  return (
    <fieldset className="stars">
      <legend>{title}</legend>
      <div>
        {stars.map((n) => (
          <label key={n}>
            <input
              type="radio"
              name={name}
              value={n}
              required
              autoFocus={autoFocus && n === 1}
              aria-label={n + ' من 5، ' + words[n - 1]}
            />
            <span aria-hidden="true">★</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 480px; margin: 0 auto; padding: 24px 20px; display: grid; gap: 18px; justify-items: start; }
.page h1, .page p, .page blockquote { margin: 0; }
.page h1 { font-size: 24px; }
.page blockquote { border-inline-start: 4px solid #ffc247; padding-inline-start: 14px; }
.page form { display: grid; gap: 18px; width: 100%; }
.page form > label { display: grid; gap: 6px; }
.page textarea, .page button { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 8px 14px; background: #fff; }
.page textarea { width: 100%; resize: vertical; }
.page button { cursor: pointer; justify-self: start; }
.page button:hover { background: #fdf3da; }
.page .main { background: #ffc247; border-color: #ffc247; font-weight: 800; padding-inline: 32px; }
.page textarea:focus-visible, .page button:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }

.stars { margin: 0; border: 1px solid #e6dcc8; border-radius: 14px; padding: 10px 16px 14px; background: #fff; min-width: 0; }
.stars legend { font-weight: 700; padding: 0 6px; }
.stars div { display: flex; }
.stars label { position: relative; cursor: pointer; }
.stars input { position: absolute; inset: 0; margin: 0; opacity: 0; cursor: pointer; }
.stars span { display: block; font-size: 38px; line-height: 1; padding: 4px 3px; color: #b85a12; }
.stars label:has(:checked) ~ label span { color: transparent; -webkit-text-stroke: 1.5px #857650; }
.stars div:not(:has(:checked)) span { color: transparent; -webkit-text-stroke: 1.5px #857650; }
.stars input:focus-visible + span { outline: 3px solid #17323a; border-radius: 8px; }
~~~

**هتشوف إيه:** الوقوف على نجمة واختيارها بيلوّن كل اللي قبلها.

**ليه كده:**

- **مفيش [[useState]] للنجوم.** الشاشة مش محتاجة القيمة قبل الإرسال، والتلوين شغل CSS: [[label:has(:checked) ~ label]] يعني «أي نجمة بعد المختارة»، ودي بتفضل فاضية.
- **radio بنفس الـ [[name]] مجموعة واحدة:** اختيار واحد، والأسهم، و [[required]] على المجموعة، كلهم ببلاش. نجوم بـ [[<button>]] كانت هتحتاج تكتبهم بإيدك.
- **[[opacity: 0]] مش [[display: none]]:** الخانة لسه موجودة، فالـ focus بيوصلها والمتصفح يقدر يقف عندها ويقول رسالته.
- **[[aria-label="4 من 5، كويس"]]** على كل خانة، والنجمة نفسها [[aria-hidden]]. و [[<legend>]] بيقول السؤال.
- **«قيّم زيارة تانية» مبتفضّيش حاجة:** الفورم اتشال لما الشكر ظهر، ولما يرجع بيبقى فورم جديد. زي [[key]] في الوحدة اللي فاتت.
- **[[isAgain]] عشان الكيبورد:** الزرار اللي داسه اختفى، فأول نجمة بتاخد [[autoFocus]]. وأول ما الصفحة تفتح لأ: محدش طلب ينط فوق العنوان.

**الغلطات اللي هتقابلك:** تنسى إن [[data.get('clean')]] نص، فـ [[5 + 3]] تبقى [["53"]]: من هنا [[Number(…)]]. وتقرا [[e.currentTarget]] بعد [[await]]، فتلاقيه [[null]].

**اتجرّب:** في Chrome بالماوس وبالأسهم، وأسماء الخانات من accessibility tree. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "متوسط", dir: "visit-booking", t: R`فورم حجز: الخدمات بتتغير مع الفرع، والسعر بيظهر لوحده`,
          what: R`قايمة فروع، وقايمة خدمات بتتبع الفرع المختار، واسم، وملحوظة ليها ١٢٠ حرف بعدّاد. وتحتهم ملخص حي: الخدمة والفرع والسعر والمدة. وتحت الفورم حجوزاتك والمجموع. قبل ما تكتب، قرر لكل خانة: controlled ولا لأ؟ وليه؟ من دروس «select» و«controlled ولا uncontrolled؟» و«useId».`,
          done: R`اخترت تنضيف في النخيل: 450 جنيه. غيّرت الفرع لورد: الخدمة رجعت «اختار الخدمة» والملخص فضي. والحرف ١٢١ بيقفل «احجز» ويقولك تشيل كام. ودبل كليك بيحجز مرة واحدة.`,
          sol: R`~~~react 700 App.tsx
import { useState } from 'react'
import BookingForm, { type Booking } from './BookingForm'
import './App.css'

export default function App() {
  const [bookings, setBookings] = useState<(Booking & { id: number })[]>([])
  const total = bookings.reduce((sum, b) => sum + b.price, 0)

  return (
    <main className="page">
      <h1>احجز زيارتك</h1>
      <BookingForm onBook={(booking) => setBookings([...bookings, { ...booking, id: bookings.length + 1 }])} />
      <section className="card" aria-labelledby="mine">
        <h2 id="mine">حجوزاتك</h2>
        {bookings.length === 0 && <p className="soft">لسه مفيش. اختار فرع وخدمة وابدأ.</p>}
        <ol>
          {bookings.map((b) => (
            <li key={b.id}>
              {b.service} في {b.branch}، باسم {b.name}
              {b.note !== '' && <small>{b.note}</small>}
            </li>
          ))}
        </ol>
        {bookings.length > 0 && <p>المجموع {total} جنيه، وبتدفع هناك.</p>}
      </section>
    </main>
  )
}
//// BookingForm.tsx
import { useId, useState, type ChangeEvent, type SubmitEvent } from 'react'
import { branches } from './data'

const MAX_NOTE = 120

export type Booking = { branch: string; service: string; price: number; name: string; note: string }

export default function BookingForm({ onBook }: { onBook: (booking: Booking) => void }) {
  const noteId = useId()
  const [branchId, setBranchId] = useState('')
  const [serviceId, setServiceId] = useState('')
  const [note, setNote] = useState('')

  const branch = branches.find((b) => b.id === branchId)
  const service = branch?.services.find((s) => s.id === serviceId)
  const left = MAX_NOTE - note.length

  function handleBranch(e: ChangeEvent<HTMLSelectElement>) {
    setBranchId(e.target.value)
    setServiceId('')
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!branch || !service) return
    const form = e.currentTarget
    const name = String(new FormData(form).get('name')).trim()
    onBook({ branch: branch.name, service: service.name, price: service.price, name, note: note.trim() })
    form.reset()
    setServiceId('')
    setNote('')
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <label>
        الفرع
        <select required value={branchId} onChange={handleBranch}>
          <option value="" disabled>
            اختار الفرع
          </option>
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}، {b.area}
            </option>
          ))}
        </select>
      </label>
      <label>
        الخدمة
        <select required disabled={!branch} value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
          <option value="" disabled>
            {branch ? 'اختار الخدمة' : 'اختار الفرع الأول'}
          </option>
          {branch?.services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        الاسم
        <input name="name" required pattern=".*\S.*" title="اكتب اسمك" autoComplete="name" />
      </label>
      <label>
        ملحوظة (مش لازم)
        <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} aria-describedby={noteId} />
      </label>
      <p id={noteId} className={left < 0 ? 'error' : 'soft'}>
        {left < 0 ? 'شيل ' + -left + ' من الملحوظة' : 'فاضل ' + left + ' حرف'}
      </p>
      <p className="summary" role="status">
        {service && branch
          ? service.name + ' في ' + branch.name + ': ' + service.price + ' جنيه، حوالي ' + service.minutes + ' دقيقة'
          : 'اختار الفرع والخدمة، والسعر هيظهر هنا.'}
      </p>
      <button className="main" disabled={left < 0}>
        احجز
      </button>
    </form>
  )
}
//// data.ts
export type Service = { id: string; name: string; price: number; minutes: number }
export type Branch = { id: string; name: string; area: string; services: Service[] }

export const branches: Branch[] = [
  {
    id: 'nakheel',
    name: 'عيادة النخيل',
    area: 'المعادي',
    services: [
      { id: 'check', name: 'كشف', price: 300, minutes: 20 },
      { id: 'clean', name: 'تنضيف', price: 450, minutes: 40 },
    ],
  },
  {
    id: 'ward',
    name: 'صالون ورد',
    area: 'سموحة',
    services: [
      { id: 'cut', name: 'قص وتصفيف', price: 250, minutes: 45 },
      { id: 'color', name: 'صبغة', price: 700, minutes: 120 },
      { id: 'wash', name: 'غسيل وسشوار', price: 120, minutes: 30 },
    ],
  },
]
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 860px; margin: 0 auto; padding: 24px 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 18px; align-items: start; }
.page h1, .page h2, .page p, .page ol { margin: 0; }
.page h1 { font-size: 24px; grid-column: 1 / -1; }
.page h2 { font-size: 19px; }
.card { background: #fff; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 20px; display: grid; gap: 14px; }
.card label { display: grid; gap: 6px; }
.card input, .card select, .card textarea, .card button { font: inherit; color: inherit; box-sizing: border-box; width: 100%; border: 1px solid #b9a77f; border-radius: 10px; padding: 8px 12px; background: #fff; }
.card textarea { resize: vertical; }
.card select:disabled { background: #f3f1ea; color: #5c6b70; }
.card .main { width: auto; justify-self: start; background: #ffc247; border-color: #ffc247; font-weight: 800; padding-inline: 32px; cursor: pointer; }
.card button:disabled { opacity: 0.5; cursor: not-allowed; }
.card :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.summary { background: #fdf3da; border-radius: 10px; padding: 10px 14px; font-weight: 700; }
.soft { color: #47606a; }
.error { color: #b3261e; font-weight: 700; }
.card ol { padding-inline-start: 22px; display: grid; gap: 8px; }
.card small { display: block; color: #47606a; }
~~~

~~~text مين controlled، وليه
الفرع       controlled      الخدمات والملخص محتاجينه حالًا
الخدمة      controlled      السعر محتاجها، والفرع بيصفّرها
الملحوظة    controlled      العدّاد
الاسم       uncontrolled    محدش محتاجه قبل «احجز»
~~~

**ليه كده:**

- **بنخزّن الـ id، وبنجيب الباقي منه.** [[branch]] و [[service]] و [[left]] كلهم سطور حساب، فمستحيل السعر يبقى بتاع خدمة تانية.
- **[[setServiceId('')]] مع كل تغيير فرع:** من غيرها [[serviceId]] بيفضل [['clean']]، وده مش موجود في قايمة ورد. القايمة هتعرض أول اختيار مفتوح، والـ state بتقول حاجة تانية.
- **[[form.reset()]] بيفضّي الاسم بس،** لأنه الوحيد اللي عند المتصفح. التانيين بـ set. والفرع سايبينه: غالبًا اللي بيحجز تاني بيحجز من نفس المكان.
- **العدّاد مربوط بالخانة** بـ [[aria-describedby]] و [[useId]]، والملخص [[role="status"]].
- **من غير [[maxLength]]:** الناس بتلزق كلام طويل، و [[maxLength]] كانت هتقصّه من غير ما تقول.
- **نوع جديد في TypeScript:** [[ChangeEvent<HTMLSelectElement>]] هو نوع الـ [[e]] بتاع [[onChange]] على قايمة. الدالة مكتوبة لوحدها برّه الـ JSX، ومن غير النوع TypeScript بيرفضها: مش عارف [[e]] دي إيه.

**الغلطات اللي هتقابلك:** [[required]] على [[<select>]] من غير اختيار أول [[value=""]]: المتصفح شايف فيه اختيار، فمش هيوقفك. وتخزّن [[price]] في state. واسم كله مسافات بيعدّي من [[required]]: من هنا [[pattern=".*\S.*"]].

**اتجرّب:** سيناريو «خلصت لما» كامل في Chrome، واسم من ٤٠ حرف. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "متوسط", dir: "first-visit", t: R`ورقة أول زيارة: تكتبها، تراجعها، وترجع تعدّل`,
          what: R`فورم زي الورقة اللي بتتملي في العيادة: اسم، وتاريخ ميلاد، وسبب، و«بتدخّن؟»، وأمراض (كذا اختيار)، وأدوية. كله uncontrolled. الناقص بيتقال بالعربي تحت خانته، والـ focus بيروح لأول واحدة. وبعد الحفظ: صفحة مراجعة وزرار «عدّل» بيرجّع الفورم **بإجاباتك**. وزرار بيرجّع كل حاجة للمحفوظ. من دروس «uncontrolled و FormData» و«خصائص input و textarea» و«useId».`,
          done: R`«احفظ» على الفاضي: ٤ رسايل، والمؤشر في الاسم. وتاريخ في المستقبل بيترفض برسالة تانية. واخترت مرضين، وحفظت، ودوست «عدّل»: الاتنين متعلّمين. وغيّرت الاسم ودوست «ارجع للمحفوظ»: رجع.`,
          sol: R`~~~react 720 App.tsx
import { useState } from 'react'
import VisitForm, { type Answers } from './VisitForm'
import './App.css'

const reasons: Record<string, string> = { pain: 'وجع', check: 'كشف عادي', clean: 'تنضيف' }

export default function App() {
  const [answers, setAnswers] = useState<Answers | null>(null)
  const [isEditing, setIsEditing] = useState(true)

  function handleSave(next: Answers) {
    setAnswers(next)
    setIsEditing(false)
  }

  if (isEditing || answers === null) {
    return (
      <main className="page">
        <h1>قبل زيارتك الأولى</h1>
        <p className="soft">3 دقايق في البيت، بدل ورقة في الصالة. اللي مكتوب جنبه «مش لازم» عدّيه لو عايز.</p>
        <VisitForm saved={answers} onSave={handleSave} />
      </main>
    )
  }

  return (
    <main className="page">
      <h1>راجع إجاباتك</h1>
      <dl>
        <dt>الاسم</dt>
        <dd>{answers.name}</dd>
        <dt>تاريخ الميلاد</dt>
        <dd>{answers.birthday}</dd>
        <dt>سبب الزيارة</dt>
        <dd>{reasons[answers.reason]}</dd>
        <dt>عندك</dt>
        <dd>{answers.conditions.join('، ') || 'ولا حاجة'}</dd>
        <dt>أدوية بتاخدها</dt>
        <dd>{answers.medicines || 'ولا حاجة'}</dd>
        <dt>مدخّن</dt>
        <dd>{answers.smoker === 'yes' ? 'آه' : 'لأ'}</dd>
      </dl>
      <button autoFocus onClick={() => setIsEditing(true)}>
        عدّل
      </button>
    </main>
  )
}
//// VisitForm.tsx
import { useId, useState, type InvalidEvent, type SubmitEvent } from 'react'

const conditions = ['حساسية من البنج', 'سكر', 'ضغط', 'سيولة في الدم']
const FIELDS = 'input:invalid, select:invalid, textarea:invalid'

export type Answers = {
  name: string
  birthday: string
  reason: string
  smoker: string
  conditions: string[]
  medicines: string
}

type VisitFormProps = { saved: Answers | null; onSave: (answers: Answers) => void }

function messageFor(field: HTMLInputElement) {
  if (field.validity.valueMissing) return field.type === 'radio' ? 'اختار إجابة' : 'الخانة دي لازمة'
  if (field.validity.rangeOverflow) return 'التاريخ ده لسه مجاش'
  return 'راجع المكتوب هنا'
}

export default function VisitForm({ saved, onSave }: VisitFormProps) {
  const id = useId()
  const [today] = useState(() => new Date().toLocaleDateString('en-CA'))
  const [errors, setErrors] = useState<Record<string, string>>({})

  function handleInvalid(e: InvalidEvent<HTMLFormElement>) {
    e.preventDefault()
    const field = e.target as HTMLInputElement
    setErrors((old) => ({ ...old, [field.name]: messageFor(field) }))
    if (field === e.currentTarget.querySelector(FIELDS)) field.focus()
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const text = (name: string) => String(data.get(name)).trim()
    onSave({
      name: text('name'),
      birthday: text('birthday'),
      reason: text('reason'),
      smoker: text('smoker'),
      conditions: data.getAll('conditions').map(String),
      medicines: text('medicines'),
    })
  }

  function errorProps(name: string) {
    return { 'aria-invalid': !!errors[name], 'aria-describedby': id + name }
  }

  function errorText(name: string) {
    return (
      <p className="error" id={id + name}>
        {errors[name]}
      </p>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      onInvalid={handleInvalid}
      onReset={() => setErrors({})}
      onChange={(e) => {
        const { name } = e.target as unknown as HTMLInputElement
        setErrors((old) => ({ ...old, [name]: '' }))
      }}
    >
      <div>
        <label>
          الاسم زي البطاقة
          <input
            name="name"
            required
            pattern=".*\S.*"
            autoComplete="name"
            autoFocus={saved !== null}
            defaultValue={saved?.name}
            {...errorProps('name')}
          />
        </label>
        {errorText('name')}
      </div>
      <div>
        <label>
          تاريخ الميلاد
          <input
            name="birthday"
            type="date"
            required
            max={today}
            defaultValue={saved?.birthday}
            {...errorProps('birthday')}
          />
        </label>
        {errorText('birthday')}
      </div>
      <div>
        <label>
          سبب الزيارة
          <select name="reason" required defaultValue={saved?.reason ?? ''} {...errorProps('reason')}>
            <option value="" disabled>
              اختار السبب
            </option>
            <option value="pain">وجع</option>
            <option value="check">كشف عادي</option>
            <option value="clean">تنضيف</option>
          </select>
        </label>
        {errorText('reason')}
      </div>
      <fieldset aria-describedby={id + 'smoker'}>
        <legend>بتدخّن؟</legend>
        <label>
          <input type="radio" name="smoker" value="yes" required defaultChecked={saved?.smoker === 'yes'} /> آه
        </label>
        <label>
          <input type="radio" name="smoker" value="no" defaultChecked={saved?.smoker === 'no'} /> لأ
        </label>
        {errorText('smoker')}
      </fieldset>
      <fieldset>
        <legend>عندك حاجة من دول؟ (مش لازم)</legend>
        {conditions.map((c) => (
          <label key={c}>
            <input type="checkbox" name="conditions" value={c} defaultChecked={saved?.conditions.includes(c)} /> {c}
          </label>
        ))}
      </fieldset>
      <label>
        أدوية بتاخدها (مش لازم)
        <textarea name="medicines" rows={2} defaultValue={saved?.medicines} />
      </label>
      <div className="actions">
        <button className="main">احفظ</button>
        <button type="reset">{saved ? 'ارجع للمحفوظ' : 'امسح الكل'}</button>
      </div>
    </form>
  )
}
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 520px; margin: 0 auto; padding: 24px 20px; display: grid; gap: 16px; }
.page h1, .page p, .page dl, .page dd { margin: 0; }
.page h1 { font-size: 24px; }
.soft { color: #47606a; }
.page form { display: grid; gap: 16px; }
.page form > label, .page form > div > label { display: grid; gap: 6px; }
.page input:not([type='radio'], [type='checkbox']), .page select, .page textarea, .page button { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 8px 12px; background: #fff; }
.page input:not([type='radio'], [type='checkbox']), .page select, .page textarea { width: 100%; }
.page textarea { resize: vertical; }
.page [aria-invalid='true'] { border-color: #b3261e; }
.page fieldset { margin: 0; min-width: 0; border: 1px solid #e6dcc8; border-radius: 14px; background: #fff; padding: 8px 16px 14px; display: flex; flex-wrap: wrap; gap: 8px 20px; }
.page legend { font-weight: 700; padding: 0 6px; }
.page fieldset label { display: flex; align-items: center; gap: 6px; min-height: 32px; }
.page fieldset input { width: 18px; height: 18px; accent-color: #b85a12; }
.page .error { color: #b3261e; font-weight: 700; }
.page .error:empty { display: none; }
.page fieldset .error { flex-basis: 100%; }
.actions { display: flex; flex-wrap: wrap; gap: 10px; }
.page button { cursor: pointer; justify-self: start; }
.page button:hover { background: #fdf3da; }
.page .main { background: #ffc247; border-color: #ffc247; font-weight: 800; padding-inline: 32px; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page dl { background: #fff; border: 1px solid #e6dcc8; border-radius: 14px; padding: 16px; display: grid; gap: 4px; }
.page dt { color: #47606a; font-size: 14px; }
.page dd { font-weight: 700; margin-bottom: 8px; }
~~~

**هتشوف إيه:** الرسالة بتروح أول ما تبدأ تصلّح الخانة، من غير ما الباقي يتغير.

**ليه كده:**

- **المتصفح هو اللي بيفحص، وانت بتتكلم:** [[required]] و [[max]] و [[pattern]] في الـ HTML، و [[onInvalid]] على الفورم كله بياخد الخانة من [[e.target]] ويسأل [[validity]] عن السبب. و [[preventDefault]] بيمنع رسالة المتصفح.
- **الـ state الوحيدة هنا [[errors]].** والإجابات عند المتصفح لحد «احفظ».
- **[[setErrors((old) => …)]]:** ٤ خانات ناقصة يعني ٤ events في نفس الدوسة. لو كتبت [[{ ...errors, … }]]، آخر واحدة بس هتفضل.
- **[[getAll('conditions')]]** للاختيارات، و [[get]] كانت هترجّع أول واحد بس.
- **«عدّل» بترجّع الإجابات بـ [[defaultValue]] و [[defaultChecked]]:** الفورم بيتولد من جديد، وبياخدهم كقيمة أولى. وده نفس اللي [[type="reset"]] بيرجعله: عشان كده «ارجع للمحفوظ» مفيهوش كود.
- **[[autoFocus={saved !== null}]] على الاسم:** زرار «عدّل» اختفى مع المراجعة، فالكيبورد بيكمّل من أول خانة. وأول فتحة للصفحة من غير focus.

**TypeScript جديد هنا:**

- [[InvalidEvent<HTMLFormElement>]]: نوع الـ [[e]] بتاع [[onInvalid]] على فورم.
- [[e.target as HTMLInputElement]]: الـ handler على الفورم كله، فـ TypeScript مش عارف مين جواه اللي غلط. [[as]] يعني «خد كلامي: دي خانة». مبيتفحصش وقت التشغيل.
- [[as unknown as]] في [[onChange]]: هناك هو متأكد إن [[target]] فورم، ومبيقبلش تحويل بعيد مرة واحدة، فبنعدّي على [[unknown]] («مش معروف») في النص.

**الغلطات اللي هتقابلك:** [[aria-describedby]] على رسالة الـ radio: مكانها الـ [[<fieldset>]] مش كل خانة، وإلا هتتقال مرتين. وتكتب [[new Date()]] جوه الرسم مع [[max]]: هنا بتتقري مرة بـ [[useState(() => …)]]. و [[toISOString()]] بتوقيت لندن، فبعد نص الليل عندنا بتديك امبارح.

**اتجرّب:** في Chrome، والوصف والغلط من accessibility tree: [[«الاسم زي البطاقة»، وصف «الخانة دي لازمة»، غلط]]. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: فورم الحجز بكل حالاته، وصفحة بتعرضهم جنب بعض`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. الموقع بيقول «احجز دورك» ومفيش مكان تحجز منه. دلوقتي فيه: فرع (اللي اتملى مقفول)، وخدمة بتتبعه، واسم، وموبايل، وملحوظة. والفورم بيعدّي على ٥ حالات: فاضي، وناقص، وبيتبعت، وغلط (أول محاولة النت بيقطع)، وتم برقم وتذكرة. وزرار في آخر الصفحة، «حالات الفورم»، بيفتح صفحة فيها الخمسة جنب بعض. وفورم الاستقبال بياخد نفس الخانات. من كل دروس الوحدة.`,
          done: R`[[npm run check]] بيعدّي. «احجز» على الفاضي بيحطك في أول خانة ناقصة. و [[+20 100 000 0009]] و [[٠١٠٠ ٠٠٠ ٠٠٠٩]] مقبولين. وأول إرسال بيفشل وكلامك مكانه، والتاني بيديك تذكرة 27. و«حجز تاني» سايب اسمك ورقمك. وصفحة الحالات مفيهاش سطر رسم جديد: نفس [[BookingPanel]] خمس مرات.`,
          ext: R`زوّد للمعرض حالة سادسة: اسم من ٤٠ حرف، وشوف التذكرة بتستحمله ولا لأ. أو خلّي حجز الموقع يظهر عند الاستقبال: هتكتشف إن الطابور جوه [[Desk]] ومفيش طريق ليه. ده أول موضوع في الوحدة الجاية.`,
          sol: R`**الشكل النهائي شغال.** انزل لـ«احجز دورك»، وبعدها دوس «حالات الفورم» في آخر الصفحة:

~~~reactview 900 App.tsx
import { useState } from 'react'
import Footer from './components/Footer'
import Header, { type Page } from './components/Header'
import Landing from './components/Landing'
import Reception from './components/Reception'
import StatesPage from './components/StatesPage'
import './App.css'

export default function App() {
  const [page, setPage] = useState<Page>('site')

  function handleOpen(next: Page) {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="page">
      <Header page={page} onOpen={handleOpen} />
      <main>
        <div hidden={page !== 'site'}>
          <Landing />
        </div>
        <div hidden={page !== 'desk'}>
          <Reception />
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
//// booking.ts
export type Draft = { branchId: string; service: string; name: string; phone: string; note: string }
export type Answer = { number: number; ahead: number }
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
      setHasTried(true)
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
import { useId, type SubmitEvent } from 'react'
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
}

export default function BookingPanel(props: BookingPanelProps) {
  const { draft, hasTried, status, answer, onChange, onSubmit, onAgain } = props
  const id = useId()
  const branch = branches.find((b) => b.id === draft.branchId)
  const errors = hasTried ? findErrors(draft) : {}

  if (answer) {
    return (
      <div className="booking-form booked">
        <Ticket number={answer.number} ahead={answer.ahead} place={branch?.name ?? ''} service={draft.service} />
        <p id={id}>
          حجزك تم يا {draft.name.trim()}. رقمك {answer.number}، وقدّامك {answer.ahead}.
        </p>
        <button className="button" autoFocus aria-describedby={id} onClick={onAgain}>
          حجز تاني
        </button>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={onSubmit} noValidate>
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
          <button className="button strong" disabled={draft.name.trim() === ''}>
            احفظ
          </button>
          <button type="button" className="button" onClick={() => setDraft(null)}>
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
      <button className="button" aria-pressed={hasArrived} onClick={onArrive}>
        وصل
      </button>
      <button className="button" disabled={!canDelay} onClick={(e) => e.detail < 2 && onDelay()}>
        أجّل
      </button>
      <button className="button" onClick={() => setDraft(patient)}>
        عدّل
      </button>
      <button className="button" onClick={(e) => e.detail < 2 && onCancel()}>
        الغي
      </button>
    </li>
  )
}
//// components/BookVisit.tsx
import { useState, type SubmitEvent } from 'react'
import { cleanPhone, emptyDraft, findErrors, focusField, type Answer, type Draft, type Status } from '../booking'
import { sendBooking } from '../server'
import BookingPanel from './BookingPanel'

export default function BookVisit() {
  const [draft, setDraft] = useState(emptyDraft)
  const [hasTried, setHasTried] = useState(false)
  const [status, setStatus] = useState<Status>('typing')
  const [answer, setAnswer] = useState<Answer | null>(null)

  function handleChange(changes: Partial<Draft>) {
    setDraft((old) => ({ ...old, ...changes }))
    setStatus('typing')
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const [firstWrong] = Object.keys(findErrors(draft))
    if (firstWrong) {
      setHasTried(true)
      focusField(e.currentTarget, firstWrong)
      return
    }

    setStatus('sending')
    try {
      setAnswer(await sendBooking({ ...draft, phone: cleanPhone(draft.phone) }))
      setStatus('typing')
    } catch {
      setStatus('failed')
    }
  }

  function handleAgain() {
    setDraft({ ...emptyDraft, name: draft.name, phone: draft.phone })
    setHasTried(false)
    setAnswer(null)
  }

  return (
    <BookingPanel
      draft={draft}
      hasTried={hasTried}
      status={status}
      answer={answer}
      onChange={handleChange}
      onSubmit={handleSubmit}
      onAgain={handleAgain}
    />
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
//// components/Desk.tsx
import { useState } from 'react'
import { timeText } from '../format'
import { delay, nextNumberAfter, peopleText, type Booking } from '../queue'
import BookingForm from './BookingForm'
import BookingRow from './BookingRow'
import NewDay from './NewDay'
import Ticket from './Ticket'

const filters = [
  { id: 'all', label: 'الكل' },
  { id: 'arrived', label: 'وصلوا' },
  { id: 'missing', label: 'لسه' },
]

type DeskProps = { branchName: string; services: string[]; firstQueue: Booking[]; onNewDay: () => void }

export default function Desk({ branchName, services, firstQueue, onNewDay }: DeskProps) {
  const [queue, setQueue] = useState(firstQueue)
  const [nextNumber, setNextNumber] = useState(() => nextNumberAfter(firstQueue))
  const [current, setCurrent] = useState<Booking | null>(null)
  const [filter, setFilter] = useState('all')
  const [startedAt] = useState(() => new Date())

  const arrived = queue.filter((b) => b.hasArrived)
  const missing = queue.filter((b) => !b.hasArrived)
  const lists = [queue, arrived, missing]
  const shown = lists[filters.findIndex((f) => f.id === filter)]

  function handleBook(service: string, name: string, phone: string) {
    setQueue([...queue, { number: nextNumber, service, hasArrived: false, patient: { name, phone } }])
    setNextNumber(nextNumber + 1)
  }

  function handleCallNext() {
    const next = arrived[0]
    setCurrent(next)
    setQueue(queue.filter((b) => b.number !== next.number))
  }

  function handleArrive(number: number) {
    setQueue(queue.map((b) => (b.number === number ? { ...b, hasArrived: !b.hasArrived } : b)))
  }

  function handleSavePatient(number: number, name: string, phone: string) {
    setQueue(queue.map((b) => (b.number === number ? { ...b, patient: { ...b.patient, name, phone } } : b)))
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
            onClick={(e) => e.detail < 2 && handleCallNext()}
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
            onDelay={() => setQueue(delay(queue, b.number))}
            onCancel={() => setQueue(queue.filter((x) => x.number !== b.number))}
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
import BookVisit from './BookVisit'
import BranchCard from './BranchCard'
import Section from './Section'
import ServiceCard from './ServiceCard'
import Step from './Step'
import Ticket from './Ticket'

export default function Landing() {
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
        <BookVisit />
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
import { firstQueues } from '../queue'
import BranchNotes from './BranchNotes'
import Desk from './Desk'

export default function Reception() {
  const [openId, setOpenId] = useState(branches[0].id)
  const [days, setDays] = useState<Record<string, number>>({})
  const openBranch = branches.find((b) => b.id === openId) ?? branches[0]

  function handleNewDay(id: string) {
    setDays({ ...days, [id]: (days[id] ?? 0) + 1 })
  }

  return (
    <div className="reception">
      <nav className="filters" aria-label="الفروع">
        {branches.map((b) => (
          <button key={b.id} className="button" aria-pressed={b.id === openId} onClick={() => setOpenId(b.id)}>
            {b.name}
          </button>
        ))}
      </nav>

      {branches.map((b) => {
        const day = days[b.id] ?? 0
        return (
          <div key={b.id} hidden={b.id !== openId}>
            <Desk
              key={day}
              branchName={b.name}
              services={deskServices[b.id]}
              firstQueue={day === 0 ? firstQueues[b.id] : []}
              onNewDay={() => handleNewDay(b.id)}
            />
          </div>
        )
      })}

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
]

function ignore() {}

export default function StatesPage() {
  return (
    <section className="states">
      <h1>حالات فورم الحجز</h1>
      <p className="section-note">نفس الـ component، 5 مرات. الصفحة دي للفريق، والفورمات فيها للفرجة بس.</p>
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
//// queue.ts
export type Booking = {
  number: number
  service: string
  hasArrived: boolean
  patient: { name: string; phone: string }
}

export const firstQueues: Record<string, Booking[]> = {
  nakheel: [
    { number: 24, service: 'كشف', hasArrived: true, patient: { name: 'سلمى', phone: '0100 000 0001' } },
    { number: 25, service: 'متابعة', hasArrived: false, patient: { name: 'كريم', phone: '' } },
    { number: 26, service: 'تنضيف', hasArrived: true, patient: { name: 'هبة', phone: '0100 000 0003' } },
  ],
  ward: [
    { number: 11, service: 'صبغة', hasArrived: true, patient: { name: 'نهى', phone: '0100 000 0011' } },
    { number: 12, service: 'قص وتصفيف', hasArrived: false, patient: { name: 'منة', phone: '' } },
  ],
  khatwa: [],
}

export function nextNumberAfter(queue: Booking[]) {
  return Math.max(0, ...queue.map((b) => b.number)) + 1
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
import type { Answer, Draft } from './booking'
import { firstQueues, nextNumberAfter } from './queue'

// سيرفر وهمي: بيرد بعد شوية، وأول محاولة بتفشل عن قصد
let tries = 0
const sent: Record<string, number> = {}

export async function sendBooking({ branchId }: Draft): Promise<Answer> {
  await new Promise((resolve) => setTimeout(resolve, 900))
  tries += 1
  if (tries === 1) throw new Error('النت قطع')

  const queue = firstQueues[branchId]
  const before = sent[branchId] ?? 0
  sent[branchId] = before + 1
  return { number: nextNumberAfter(queue) + before, ahead: queue.length + before }
}
~~~

**اللي جديد واللي اتغير:**

~~~text dork/src
App.tsx                       page بدل isDeskOpen
App.css                       سطور في الآخر
booking.ts                    جديد: شكل الحجز، وفحصه
server.ts                     جديد: سيرفر وهمي
components/BookingPanel.tsx   جديد: الرسم بس
components/BookVisit.tsx      جديد: الـ state والإرسال
components/TextField.tsx      جديد: خانة واسمها ورسالتها
components/SelectField.tsx    جديد: نفس الفكرة لقايمة
components/StatesPage.tsx     جديد: المعرض
components/Header.tsx         لينك «احجز»، والصفحة المفتوحة
components/Footer.tsx         زرار «حالات الفورم»
components/Landing.tsx        قسم «احجز دورك»
components/BookingForm.tsx    بيستخدم TextField
~~~

~~~ts src/booking.ts
export type Draft = { branchId: string; service: string; name: string; phone: string; note: string }
export type Answer = { number: number; ahead: number }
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
~~~

~~~ts src/server.ts
import type { Answer, Draft } from './booking'
import { firstQueues, nextNumberAfter } from './queue'

// سيرفر وهمي: بيرد بعد شوية، وأول محاولة بتفشل عن قصد
let tries = 0
const sent: Record<string, number> = {}

export async function sendBooking({ branchId }: Draft): Promise<Answer> {
  await new Promise((resolve) => setTimeout(resolve, 900))
  tries += 1
  if (tries === 1) throw new Error('النت قطع')

  const queue = firstQueues[branchId]
  const before = sent[branchId] ?? 0
  sent[branchId] = before + 1
  return { number: nextNumberAfter(queue) + before, ahead: queue.length + before }
}
~~~

~~~tsx src/App.tsx
import { useState } from 'react'
import Footer from './components/Footer'
import Header, { type Page } from './components/Header'
import Landing from './components/Landing'
import Reception from './components/Reception'
import StatesPage from './components/StatesPage'
import './App.css'

export default function App() {
  const [page, setPage] = useState<Page>('site')

  function handleOpen(next: Page) {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <div className="page">
      <Header page={page} onOpen={handleOpen} />
      <main>
        <div hidden={page !== 'site'}>
          <Landing />
        </div>
        <div hidden={page !== 'desk'}>
          <Reception />
        </div>
        {page === 'states' && <StatesPage />}
      </main>
      <Footer onOpen={handleOpen} />
    </div>
  )
}
~~~

~~~tsx src/components/BookingForm.tsx
import { useState, type SubmitEvent } from 'react'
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
      setHasTried(true)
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
~~~

~~~tsx src/components/BookingPanel.tsx
import { useId, type SubmitEvent } from 'react'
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
}

export default function BookingPanel(props: BookingPanelProps) {
  const { draft, hasTried, status, answer, onChange, onSubmit, onAgain } = props
  const id = useId()
  const branch = branches.find((b) => b.id === draft.branchId)
  const errors = hasTried ? findErrors(draft) : {}

  if (answer) {
    return (
      <div className="booking-form booked">
        <Ticket number={answer.number} ahead={answer.ahead} place={branch?.name ?? ''} service={draft.service} />
        <p id={id}>
          حجزك تم يا {draft.name.trim()}. رقمك {answer.number}، وقدّامك {answer.ahead}.
        </p>
        <button className="button" autoFocus aria-describedby={id} onClick={onAgain}>
          حجز تاني
        </button>
      </div>
    )
  }

  return (
    <form className="booking-form" onSubmit={onSubmit} noValidate>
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
~~~

~~~tsx src/components/BookVisit.tsx
import { useState, type SubmitEvent } from 'react'
import { cleanPhone, emptyDraft, findErrors, focusField, type Answer, type Draft, type Status } from '../booking'
import { sendBooking } from '../server'
import BookingPanel from './BookingPanel'

export default function BookVisit() {
  const [draft, setDraft] = useState(emptyDraft)
  const [hasTried, setHasTried] = useState(false)
  const [status, setStatus] = useState<Status>('typing')
  const [answer, setAnswer] = useState<Answer | null>(null)

  function handleChange(changes: Partial<Draft>) {
    setDraft((old) => ({ ...old, ...changes }))
    setStatus('typing')
  }

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const [firstWrong] = Object.keys(findErrors(draft))
    if (firstWrong) {
      setHasTried(true)
      focusField(e.currentTarget, firstWrong)
      return
    }

    setStatus('sending')
    try {
      setAnswer(await sendBooking({ ...draft, phone: cleanPhone(draft.phone) }))
      setStatus('typing')
    } catch {
      setStatus('failed')
    }
  }

  function handleAgain() {
    setDraft({ ...emptyDraft, name: draft.name, phone: draft.phone })
    setHasTried(false)
    setAnswer(null)
  }

  return (
    <BookingPanel
      draft={draft}
      hasTried={hasTried}
      status={status}
      answer={answer}
      onChange={handleChange}
      onSubmit={handleSubmit}
      onAgain={handleAgain}
    />
  )
}
~~~

~~~tsx src/components/Footer.tsx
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
~~~

~~~tsx src/components/Header.tsx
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
~~~

~~~tsx src/components/Landing.tsx
import { branches, services } from '../data'
import BookVisit from './BookVisit'
import BranchCard from './BranchCard'
import Section from './Section'
import ServiceCard from './ServiceCard'
import Step from './Step'
import Ticket from './Ticket'

export default function Landing() {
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
        <BookVisit />
      </Section>
    </>
  )
}
~~~

~~~tsx src/components/SelectField.tsx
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
~~~

~~~tsx src/components/StatesPage.tsx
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
]

function ignore() {}

export default function StatesPage() {
  return (
    <section className="states">
      <h1>حالات فورم الحجز</h1>
      <p className="section-note">نفس الـ component، 5 مرات. الصفحة دي للفريق، والفورمات فيها للفرجة بس.</p>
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
~~~

~~~tsx src/components/TextField.tsx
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
~~~

وفي آخر [[src/App.css]] زوّد السطور دي، واللي فوقها زي ما هو:

~~~css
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
~~~

**ترتيب البناء:** من الحالات للكود، زي درس «visual states».

1. [[booking.ts]]، و [[TextField]] و [[SelectField]].
2. [[BookingPanel]] و [[StatesPage]]، من غير أي [[useState]]. ظبط شكل الخمسة هنا.
3. [[BookVisit]]: الـ state والـ handlers. و [[server.ts]].
4. [[App]] و [[Header]] و [[Footer]] و [[Landing]].
5. [[BookingForm]] بتاع الاستقبال، وآخر حاجة [[npm run check]].

**TypeScript و DOM لأول مرة في الكورس:**

- [[Partial<Draft>]] في [[booking.ts]]: نفس مفاتيح [[Draft]]، وكل واحد فيهم ممكن ميبقاش موجود. مناسبة للأخطاء، ولتغيير خانة واحدة.
- [[form.elements.namedItem(name)]]: خانة الفورم اللي الـ [[name]] بتاعها كده.
- [[field instanceof HTMLElement]]: ممكن ترجّع [[null]] أو مجموعة radio. السطر ده بيتأكد إنه عنصر واحد، وساعتها TypeScript بيسمح بـ [[focus()]].

**ليه كده:**

- **[[BookingPanel]] بترسم بس، و [[BookVisit]] ماسكة الـ state.** ده اللي خلّى المعرض ممكن: بتبعتلها props، فتشوف «النت قطع» من غير ما تقطع النت.
- **«تم» مش كلمة في [[status]]:** هي وجود [[answer]]. كده مستحيل الشاشة تقول «تم» من غير رقم. و«فاضي» و«ناقص» محسوبين من [[draft]] و [[hasTried]].
- **«احجز» مفتوح على الفاضي،** عكس صندوق الدرس. هناك خانة واحدة والناقص واضح. هنا ٥، وزرار مقفول مبيقولش ليه. فالدوسة بتقولك، وبتحطك في المكان.
- **[[key={status}]] و [[autoFocus]] على الزرار:** وقت الإرسال كل الخانات مقفولة، والـ focus بيضيع. زرار جديد في حالة الفشل بيرجّعه، فـ Enter بيبعت تاني.
- **[[inert]] في المعرض:** اللي جواه مبيتدوسش ومبياخدش focus. من غيره [[autoFocus]] بتاع «غلط» و«تم» كان هيخطف الصفحة.
- **[[useId]] جوه الخانة نفسها:** فيه ٥ فورمات في المعرض، و ٣ في الاستقبال، وواحد في الموقع، ومفيش id اتكرر.
- **[[Landing]] بقت [[hidden]]** بدل ما تتشال، زي [[Reception]]: تروح للاستقبال وترجع، وكلامك مكانه.

**المعرض مسك غلطة عندنا:** في الكارت الضيّق رقم التذكرة اتكسر سطرين، 2 وتحتها 7. الـ padding كان واخد نص العرض. في الموقع نفسه عمرنا ما كنا هنشوفها غير على موبايل صغير.

**الغلطات اللي هتقابلك:** تفحص الرقم زي ما اتكتب، فـ [[+20]] والأرقام العربي يترفضوا: نضّف الأول بـ [[cleanPhone]]. وتسيب [[service]] لما الفرع يتغير. وتكتب [[setDraft({ ...draft, … })]]: لو المتصفح ملى خانتين مرة واحدة، واحدة هتضيع.

~~~text اتقاس (Chrome)
npm run check           0 مشاكل، 42 module، JavaScript 75 kB بعد gzip
Enter بعد الفشل         بيبعت تاني، والـ focus بعدها على «حجز تاني»
قارئ الشاشة عند «تم»    «حجز تاني»، وبعدها «حجزك تم يا منى. رقمك 27…»
دبل كليك على «احجز»     إرسال واحد، في الموقع وفي الاستقبال
id متكرر في الصفحة      0
الـ Console             نضيف في السيناريو كله، وفي الـ build كمان
عرض من 320 لـ 1536      مفيش scroll أفقي، حتى باسم من 40 حرف
~~~

**الناقص عن قصد:** الحجز لسه مش بيوصل لشاشة الاستقبال، والسيرفر وهمي.

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "form-builder", t: R`فورم بيتبني من وصف JSON`,
          what: R`خانة كبيرة فيها وصف: قايمة خانات بالاسم والنوع والاختيارات. وجنبها الفورم نفسه بيتبني منها وانت بتكتب. الوصف ممكن يقول إن خانة تظهر بس لو خانة تانية ليها قيمة معينة ([[showIf]]). و«ابعت» بيوريك اللي هيتبعت. والوصف الغلط ميوقّعش الصفحة: بيقول الغلطة في أنهي خانة. كده كل عيادة تعدّل فورمها من غير مبرمج. من كل دروس الوحدة.`,
          done: R`غيّرت [[label]] في الوصف والفورم اتغيّر قدامك. و«متابعة» بتظّهر «دكتورك المرة اللي فاتت»، ولو رجعت «كشف» مبيتبعتش. ومسحت قوس: رسالة، والصفحة شغالة. ولما رجّعته، اللي كنت كاتبه في الفورم لسه مكانه.`,
          ext: R`زوّد نوع [[date]]. أو ترتيب الخانات بزراير بدل الـ JSON. أو احفظ الوصف في [[localStorage]]. وبعد ما تخلص، شوف JSON Schema: لغة معروفة لوصف البيانات، وفيه مكتبات React بترسم منها فورمات.`,
          sol: R`نسخة نموذجية: الوصف وفحصه في ملف، والخانة في ملف.

~~~react 760 App.tsx
import { useState, type SubmitEvent } from 'react'
import FieldRow from './FieldRow'
import { cleanValue, example, readFields } from './fields'
import './App.css'

export default function App() {
  const [json, setJson] = useState(example)
  const [values, setValues] = useState<Record<string, string>>({})
  const [sent, setSent] = useState('')

  const { fields, error } = readFields(json)
  const answers: Record<string, string> = {}
  const shown = fields.filter((f) => {
    if (f.showIf && answers[f.showIf.name] !== f.showIf.is) return false
    answers[f.name] = cleanValue(f, values[f.name])
    return true
  })

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(JSON.stringify(answers, null, 2))
  }

  return (
    <main className="page">
      <h1>فورم من وصف</h1>
      <section>
        <label>
          الوصف (JSON)
          <textarea
            className="code"
            dir="ltr"
            rows={14}
            spellCheck={false}
            value={json}
            onChange={(e) => setJson(e.target.value)}
            aria-invalid={error !== ''}
            aria-describedby="json-error"
          />
        </label>
        <p id="json-error" className="error" role="status">
          {error}
        </p>
      </section>
      <section>
        <h2>الفورم</h2>
        {shown.length === 0 && <p>مفيش خانات.</p>}
        {shown.length > 0 && (
          <form onSubmit={handleSubmit}>
            {shown.map((f) => (
              <FieldRow
                key={f.name + f.type}
                field={f}
                value={answers[f.name]}
                onChange={(value) => setValues({ ...values, [f.name]: value })}
              />
            ))}
            <button>ابعت</button>
          </form>
        )}
        {sent !== '' && (
          <pre dir="ltr" aria-label="اللي اتبعت">
            {sent}
          </pre>
        )}
      </section>
    </main>
  )
}
//// FieldRow.tsx
import { useId } from 'react'
import type { Field } from './fields'

type FieldRowProps = { field: Field; value: string; onChange: (value: string) => void }

export default function FieldRow({ field, value, onChange }: FieldRowProps) {
  const id = useId()
  const { label, type, hint, required = false, options = [] } = field
  const text = label + (required ? '' : ' (مش لازم)')

  if (type === 'radio') {
    return (
      <fieldset aria-describedby={id}>
        <legend>{text}</legend>
        {options.map((o) => (
          <label key={o}>
            <input
              type="radio"
              name={id + 'choice'}
              required={required}
              checked={value === o}
              onChange={() => onChange(o)}
            />{' '}
            {o}
          </label>
        ))}
        <small id={id}>{hint}</small>
      </fieldset>
    )
  }

  if (type === 'checkbox') {
    return (
      <div>
        <label className="check">
          <input
            type="checkbox"
            required={required}
            checked={value === 'آه'}
            onChange={(e) => onChange(e.target.checked ? 'آه' : '')}
            aria-describedby={id}
          />{' '}
          {text}
        </label>
        <small id={id}>{hint}</small>
      </div>
    )
  }

  const shared = { required, value, 'aria-describedby': id }
  return (
    <div>
      <label>
        {text}
        {type === 'textarea' && <textarea rows={2} {...shared} onChange={(e) => onChange(e.target.value)} />}
        {type === 'select' && (
          <select {...shared} onChange={(e) => onChange(e.target.value)}>
            <option value="">اختار</option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        )}
        {(type === 'text' || type === 'tel') && (
          <input type={type} {...shared} onChange={(e) => onChange(e.target.value)} />
        )}
      </label>
      <small id={id}>{hint}</small>
    </div>
  )
}
//// fields.ts
export type Field = {
  name: string
  label: string
  type: 'text' | 'tel' | 'textarea' | 'select' | 'radio' | 'checkbox'
  hint?: string
  required?: boolean
  options?: string[]
  showIf?: { name: string; is: string }
}

const types = ['text', 'tel', 'textarea', 'select', 'radio', 'checkbox']

const isText = (x: unknown) => typeof x === 'string' && x !== ''

export const example = $__bt[
  { "name": "name", "label": "الاسم", "type": "text", "required": true },
  { "name": "phone", "label": "الموبايل", "type": "tel", "hint": "هنبعت عليه رقم الدور" },
  { "name": "kind", "label": "نوع الزيارة", "type": "radio", "required": true, "options": ["كشف", "متابعة"] },
  { "name": "doctor", "label": "دكتورك المرة اللي فاتت", "type": "select",
    "options": ["د. منى", "د. كريم"], "showIf": { "name": "kind", "is": "متابعة" } },
  { "name": "note", "label": "ملحوظة", "type": "textarea" }
]$__bt

export function readFields(json: string): { fields: Field[]; error: string } {
  let list: Field[]
  try {
    list = JSON.parse(json)
  } catch (error) {
    return { fields: [], error: 'الـ JSON مش سليم: ' + (error as Error).message }
  }
  if (!Array.isArray(list)) return { fields: [], error: 'لازم يبدأ بـ [ وجواه الخانات' }

  const names = new Set<string>()
  for (const [i, field] of list.entries()) {
    const where = 'الخانة ' + (i + 1) + ': '
    if (!isText(field?.name) || !isText(field.label)) return { fields: [], error: where + 'ناقصها name أو label' }
    if (field.hint !== undefined && !isText(field.hint)) return { fields: [], error: where + 'الـ hint لازم نص' }
    if (field.name in {}) return { fields: [], error: where + 'الاسم ' + field.name + ' محجوز في JavaScript' }
    if (names.has(field.name)) return { fields: [], error: where + 'الاسم ' + field.name + ' متكرر' }
    if (!types.includes(field.type)) return { fields: [], error: where + 'النوع ' + field.type + ' مش معروف' }
    if (['select', 'radio'].includes(field.type)) {
      const isList = Array.isArray(field.options) && field.options.length > 0 && field.options.every(isText)
      if (!isList) return { fields: [], error: where + 'محتاجة options: قايمة نصوص' }
      if (new Set(field.options).size !== field.options?.length)
        return { fields: [], error: where + 'فيها اختيار متكرر' }
    }
    if (field.showIf !== undefined) {
      if (!isText(field.showIf?.name) || !isText(field.showIf.is))
        return { fields: [], error: where + 'الـ showIf محتاج name و is' }
      if (!names.has(field.showIf.name))
        return {
          fields: [],
          error: where + 'الـ showIf بيشاور على ' + field.showIf.name + '، ومفيش خانة فوقها بالاسم ده',
        }
    }
    names.add(field.name)
  }
  return { fields: list, error: '' }
}

// القيمة اللي الخانة تقدر تعرضها فعلًا: اختيار اتمسح من الوصف يبقى فاضي
export function cleanValue(field: Field, value = '') {
  if (field.type === 'select' || field.type === 'radio') return field.options?.includes(value) ? value : ''
  if (field.type === 'checkbox') return value === 'آه' ? value : ''
  return value
}
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 960px; margin: 0 auto; padding: 24px 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 20px; align-items: start; }
.page h1, .page h2, .page p, .page pre { margin: 0; }
.page h1 { font-size: 24px; grid-column: 1 / -1; }
.page h2 { font-size: 19px; }
.page section, .page form { display: grid; gap: 14px; min-width: 0; }
.page label { display: grid; gap: 6px; }
.page input:not([type='radio'], [type='checkbox']), .page select, .page textarea, .page button { font: inherit; color: inherit; box-sizing: border-box; width: 100%; border: 1px solid #b9a77f; border-radius: 10px; padding: 8px 12px; background: #fff; }
.page textarea { resize: vertical; }
.page .code { font: 14px/1.6 ui-monospace, Consolas, monospace; }
.page [aria-invalid='true'] { border-color: #b3261e; }
.page fieldset { margin: 0; min-width: 0; border: 1px solid #e6dcc8; border-radius: 14px; background: #fff; padding: 8px 16px 14px; display: flex; flex-wrap: wrap; gap: 8px 20px; }
.page fieldset label, .page .check { display: flex; align-items: center; gap: 6px; }
.page fieldset small { flex-basis: 100%; }
.page small { color: #47606a; }
.page small:empty { display: none; }
.page .error { color: #b3261e; font-weight: 700; }
.page button { width: auto; justify-self: start; background: #ffc247; border-color: #ffc247; font-weight: 800; padding-inline: 32px; cursor: pointer; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page pre { background: #17323a; color: #fff8e8; border-radius: 10px; padding: 14px; white-space: pre-wrap; }
~~~

~~~text جرّب الأوصاف دي
[{                                            الـ JSON مش سليم: …
{}                                            لازم يبدأ بـ [ وجواه الخانات
[{ "name": "a" }]                             الخانة 1: ناقصها name أو label
"type": "date"                                الخانة 1: النوع date مش معروف
"type": "radio" من غير options                الخانة 1: محتاجة options: قايمة نصوص
خانتين بنفس الـ name                          الخانة 2: الاسم a متكرر
"options": ["كشف", "كشف"]                    الخانة 1: فيها اختيار متكرر
"showIf": "kind"                              الخانة 2: الـ showIf محتاج name و is
showIf على خانة تحتها أو مش موجودة            الخانة 1: الـ showIf بيشاور على a، ومفيش…
~~~

**ليه كده:**

- **الـ state النص نفسه، مش الخانات.** وانت بتكتب، الـ JSON بيبقى مكسور معظم الوقت. لو خزّنت الخانات بس، الخانة مش هتقبل حرف واحد يكسرها. [[fields]] و [[error]] محسوبين من النص.
- **[[values]] object واحد بمفتاح لكل اسم:** محدش عارف الخانات مقدمًا، فمفيش [[useState]] لكل واحدة. وعشان كده القيم فضلت لما الوصف اتكسر ورجع.
- **[[shown]] و [[answers]] بيتحسبوا مع بعض، من فوق لتحت:** اللي بيترسم هو اللي بيتبعت. الخانة المستخبية مبتدخلش [[answers]]، فاللي معتمد عليها بيستخبى معاها. وعشان كده الشرط لازم يشاور على خانة فوقها.
- **[[cleanValue]]:** غيّرت «د. منى» لـ«د. منار» في الوصف بعد ما اتختارت؟ القيمة القديمة مبقتش اختيار، فبتتحسب فاضية على الشاشة وفي الإرسال. من غيرها القايمة كانت هتقول «اختار»، و«ابعت» يبعت «د. منى»: نفس باج درس «select».
- **كل خانة controlled:** [[showIf]] محتاج القيمة في نفس اللحظة.
- **[[readFields]] بتفحص الاسم والنوع والاختيارات والشرط:** الـ JSON جاي من إنسان. [[label]] لو object مثلًا، React كانت هتوقّع الصفحة كلها. اللي مبتمسكوش: كلمة [[is]] مكتوبة غلط، والخانة مش هتظهر أبدًا.
- [[isText = (x: unknown)]]: [[unknown]] يعني «مش عارف نوعه»، فـ TypeScript بيجبرك تسأل بـ [[typeof]] قبل ما تستخدمه.

**الغلطات اللي هتقابلك:** تفلتر الخانات وقت الرسم وتنسى الإرسال، فـ«د. منى» توصل مع حجز «كشف». وتقفل زرار «ابعت» لما الوصف غلط: الفورم أصلًا مش مرسوم. و TypeScript مش هتساعدك: [[JSON.parse]] بيرجّع [[any]]، والنوع [[Field[]]] وعد منك انت.

**اتجرّب:** ٢٥ وصف في Chrome، منهم ١٩ غلط، والصفحة مقعتش. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` }
      ],
      items: [
        {
          cmd: "controlled input",
          title: "خلي قيمة الخانة في إيد React",
          learn: R`تخلّي أي خانة (نص، و checkbox، و radio) تعرض اللي في الـ state وتحدّثه، وتصلّح خانة مبتكتبش، وتوقف تحذير «uncontrolled to be controlled»، وتخدم فورم كامل بدالة واحدة.`,
          out: R`شاشة تعديل حجز: كل خانة فيها شغالة، ودالة واحدة ماسكاهم.`,
          pre: [{ to: "react/events", why: R`[[onChange]] و [[e.target.value]]` }, { to: "react/immutable updates", why: R`[[...form]] عشان باقي الخانات متضيعش` }],
          desc: R`الـ controlled input خانة قيمتها جاية من الـ state، وكل تغيير فيها بيرجع للـ state. كتبت واحدة في «events» من غير ما نقف عندها. هنا هتعرف القاعدة اللي وراها، وإزاي بتتطبق على الـ checkbox والـ radio، وليه خانة بتتجمد وترفض الكتابة.`,
          example: R`import { useState } from 'react'

export default function SignupForm() {
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(false)

  return (
    <form>
      <label>الإيميل <input type="email" value={email} onChange={e => setEmail(e.target.value)} /></label>
      <label><input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} /> موافق على الشروط</label>
      <button disabled={!email.includes('@') || !agreed}>سجّل</button>
      <button type="button" onClick={() => { setEmail(''); setAgreed(false) }}>فضّي</button>
    </form>
  )
}`,
          try: R`في صندوق قسم ١ خلّي السطر [[setName(e.target.value.trim())]]، واكتب «منى علي» حرف حرف. المسافة راحت فين؟`,
          flag: "script",
          deep: {
            why: R`لما القيمة في الـ state، أي حتة في الـ component تقدر تستخدمها وانت بتكتب: تقفل زرار، أو تعدّ الحروف، أو تفلتر قايمة، أو تفضّي الفورم بسطر.`,
            how: R`مع كل حرف المتصفح بيغيّر الخانة وينادي [[onChange]]. بعد ما دالتك تخلص، React بتقارن اللي في الخانة بالـ [[value]] بتاعة آخر رسمة، ولو مختلفين بترجّع الـ [[value]]. فلو الـ state متغيرتش، الحرف بيتشال قبل ما تشوفه. والـ checkbox والـ radio زيها، بس المقارنة على [[checked]].`,
            when: R`لما الشاشة محتاجة القيمة وانت بتكتب. ولو محتاجها وقت الإرسال بس، الدرس الجاي فيه طريقة أقصر.`,
            mistakes: R`[[value]] من غير [[onChange]] (قسم ٣). و [[value]] على checkbox بدل [[checked]] (قسم ٢). وقيمة بدأت [[undefined]] (قسم ٤). وتنضيف جوه [[onChange]] (التجربة تحت): مكانه وقت الإرسال. وتعتمد على الفحص اللي في الصفحة بس: السيرفر لازم يفحص تاني.`
          },
          teach: R`## المشكلة: خانات مبتردش عليك

شاشة تعديل حجز. البيانات وصلت وظهرت في مكانها. جرّب تغيّر الاسم، أو تعلّم «وصلت»، أو تكتب في الملحوظة:

~~~react 190 حاول تغيّر أي حاجة App.jsx
const booking = { name: 'سلمى', hasArrived: false, note: 'أول زيارة' }

export default function App() {
  return (
    <main>
      <p><label>الاسم <input value={booking.name} /></label></p>
      <p><label><input type="checkbox" checked={booking.hasArrived} /> وصلت</label></p>
      <p><label>ملحوظة <textarea value={booking.note} /></label></p>
    </main>
  )
}
~~~

ولا خانة اتحركت. الخانات مش مقفولة، و React هي اللي بترجّع القيمة القديمة بعد كل حرف. اقرا التحذير الأول، وتعالى نشوف هي بتعمل كده ليه.

---

## ١. [[value]] أمر، مش قيمة أولى

[[value={name}]] معناها: «الخانة دي مكتوب فيها [[name]]، دلوقتي ودايمًا». فلو عايزها تتغير، غيّر [[name]] نفسها:

~~~react 160 اكتب ٤ حروف، وعدّ الرسمات App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  console.log('رسمة والاسم', JSON.stringify(name))
  return (
    <main>
      <label>الاسم <input value={name} onChange={e => setName(e.target.value)} /></label>
      <p>{name === '' ? 'لسه مكتبتش' : 'أهلًا ' + name + '، اسمك ' + name.length + ' حروف'}</p>
      <button onClick={() => setName('زائر')}>من غير اسم</button>
    </main>
  )
}
~~~

الدايرة بتلف مع كل حرف:

1. المتصفح بيكتب الحرف، و [[onChange]] بتتنادى.
2. [[setName]] بتحفظ النص كله ([[e.target.value]]).
3. رسمة جديدة، و [[value={name}]] بتقول نفس اللي في الخانة، فالحرف بيثبت.

خانة زي دي اسمها **controlled**: الـ state ماسكاها. فكرة واحدة بتدّيك ٣ حاجات: السطر اللي تحت بيتغير وانت بتكتب، والزرار بيكتب في الخانة من غير ما يلمسها، و ٤ حروف يعني ٤ رسمات زيادة. الرسمات دي مش مشكلة في فورم عادي.

---

## ٢. كل نوع بيتمسك من مكان

[[<input>]] من غير [[type]] خانة نص. والنوع هو اللي بيغيّر شكلها، وبيغيّر كمان الـ prop اللي بتمسكها منها:

~~~react 210 نص و checkbox و radio App.jsx
import { useState } from 'react'

export default function App() {
  const [phone, setPhone] = useState('')
  const [isFirst, setIsFirst] = useState(false)
  const [service, setService] = useState('check')

  return (
    <main>
      <p><label>الموبايل <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} /></label></p>
      <p><label><input type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} /> أول زيارة</label></p>
      <p>
        <label><input type="radio" name="service" value="check" checked={service === 'check'} onChange={e => setService(e.target.value)} /> كشف</label>{' '}
        <label><input type="radio" name="service" value="clean" checked={service === 'clean'} onChange={e => setService(e.target.value)} /> تنضيف</label>
      </p>
      <p>{phone || 'من غير رقم'}، {isFirst ? 'أول زيارة' : 'جه قبل كده'}، {service}</p>
    </main>
  )
}
~~~

| النوع | بتمسكه بـ | وبتقرا من |
|---|---|---|
| نص وإخواته، و [[<textarea>]] | [[value]]: نص | [[e.target.value]] |
| checkbox | [[checked]]: آه أو لأ | [[e.target.checked]] |
| radio | [[checked]] على كل واحد، بسؤال «أنا المختار؟» | [[e.target.value]] |

في الـ radio الاتنين موجودين، وكل واحد له شغلة: [[checked]] بيقول متعلّم ولا لأ، و [[value]] هي **الاسم** اللي هيتحفظ لو اتعلّم. و [[name]] واحدة بتخلّيهم مجموعة، فالأسهم في الكيبورد بتنقّل بينهم.

---

## ٣. الخانة مبتكتبش: اسأل نفسك عايز إيه

### خانة نص، أو textarea

في الوثائق اسمها «My text input doesn't update when I type into it»، وللـ textarea نفس العنوان. ودي رسالتها:

~~~text الـ Console
You provided a $__btvalue$__bt prop to a form field
without an $__btonChange$__bt handler.
This will render a read-only field.
If the field should be mutable use $__btdefaultValue$__bt.
Otherwise, set either $__btonChange$__bt or $__btreadOnly$__bt.
~~~

الرسالة فيها التلات تصليحات، وكل واحد معناه مختلف:

| عايز | اكتب |
|---|---|
| تتعدّل، والشاشة تعرف | [[value]] ومعاها [[onChange]] |
| قيمة أولى بس، والباقي على المتصفح | [[defaultValue]] بدل [[value]] (الدرس الجاي) |
| للقراية فعلًا | [[value]] ومعاها [[readOnly]] |

### الـ checkbox مبيتعلّمش

نفس الرسالة بكلمتين مختلفتين: [[checked]] بدل [[value]]، و [[defaultChecked]] بدل [[defaultValue]]. والتصليحات هي هي. لو كتبت [[onChange]] ولسه مش مظبوط، بص انت بتقرا إيه: [[e.target.value]] في الـ checkbox هي النص [['on']] دايمًا، فبيتعلّم مرة وميرجعش.

---

## ٤. القيمة بدأت [[undefined]]

البيانات ساعات بتوصل متأخر، أو بتوصل ناقصة. دوس «سلمى»، وبعدها «كريم» (الرقم عنده مش متسجّل):

~~~react 170 سلمى، وبعدها كريم App.jsx
import { useState } from 'react'

export default function App() {
  const [booking, setBooking] = useState({})
  return (
    <main>
      <p>
        <button onClick={() => setBooking({ name: 'سلمى', phone: '0100 000 0001' })}>سلمى</button>{' '}
        <button onClick={() => setBooking({ name: 'كريم' })}>كريم</button>
      </p>
      <label>
        موبايل {booking.name}{' '}
        <input type="tel" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} />
      </label>
    </main>
  )
}
~~~

رقم سلمى فضل قدام كريم. [[value={undefined}]] عند React معناها «مش ماسكاها»، فبتسيب اللي مكتوب زي ما هو. وده اللي التحذيرين بيقولوه: مرة [[uncontrolled input to be controlled]] ومرة العكس.

التصليح: القيمة نص من أول رسمة لآخر رسمة، [[value={booking.phone ?? ''}]]. العلامة [[??]] بتاخد اللي بعدها لو اللي قبلها [[null]] أو [[undefined]]. صلّح الصندوق وجرّب.

الـ [[<textarea>]] فيها نفس الباج، ونفس التصليح. بس متستناش الـ Console يقولك: الـ docs بتقول إن نفس التحذير بيطلع، ولما جرّبناها على React 19.3 الكلام القديم فضل ومطلعش حاجة.

---

## ٥. دالة واحدة لكل الخانات

٦ خانات مش محتاجين ٦ دوال. ادّي كل خانة [[name]] زي اسم خانتها في الـ object، والدالة تسأل: مين اللي اتغير؟

~~~react 220 غيّر أي خانة App.jsx
import { useState } from 'react'

export default function App() {
  const [form, setForm] = useState({ name: '', note: '', isFirst: false })

  function handleChange(e) {
    const { name, type, value, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  return (
    <main>
      <p><label>الاسم <input name="name" value={form.name} onChange={handleChange} /></label></p>
      <p><label>ملحوظة <textarea name="note" value={form.note} onChange={handleChange} /></label></p>
      <p><label><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /> أول زيارة</label></p>
      <code>{JSON.stringify(form)}</code>
    </main>
  )
}
~~~

[[[name]: …]] جوه object معناها «المفتاح اسمه اللي في المتغير [[name]]». فخانة [[name="note"]] بتكتب في [[form.note]]. لو الاسمين مش زي بعض، هيتضاف مفتاح جديد والخانة هتفضل متجمدة من غير أي رسالة.

---

## الخلاصة

| الحالة | اللي تكتبه أو تدوّر عليه |
|---|---|
| خانة controlled | [[value]] أو [[checked]] من الـ state، ومعاها [[onChange]] بيحدّثها |
| الخانة متجمدة | ناقصها [[onChange]]، أو الـ set بيحفظ حاجة غير اللي اتكتب |
| القيمة ممكن متبقاش موجودة | [[value={x ?? ''}]]، و [[checked={x ?? false}]] |
| خانات كتير | object واحد، و [[name]] لكل خانة، و [[[e.target.name]]] |

---

## للرجوع: أنواع [[<input>]] وخصائصه

النوع كله بيتكتب زي HTML (درس «أنواع input كلها» في كورس CSS)، والفرق في React إن الأسامي المركّبة camelCase.

| [[type]] | في React |
|---|---|
| [[text]] و [[search]] و [[email]] و [[tel]] و [[url]] و [[password]] | [[value]] نص |
| [[number]] و [[range]] | [[value]] **نص برضه**: حوّله بـ [[Number()]]. وفي نص الكتابة ([[1e]]) بيبقى فاضي |
| [[date]] و [[time]] و [[color]] | [[value]] نص بشكل ثابت: [['2027-03-14']] و [['15:30']] و [['#ffc247']] |
| [[file]] | uncontrolled دايمًا: المتصفح مبيخلّيش الكود يكتب فيها مسار |

| الخاصية | بتعمل إيه |
|---|---|
| [[min]] و [[max]] و [[step]] | حدود الرقم أو التاريخ |
| [[minLength]] و [[maxLength]] و [[pattern]] و [[required]] | فحص المتصفح وقت الإرسال، و [[maxLength]] بتوقّف الكتابة كمان |
| [[placeholder]] | مثال باهت بيختفي مع أول حرف، ومش بديل للـ label |
| [[autoComplete]] | [["tel"]] أو [["name"]]: المتصفح يملا اللي حافظه |
| [[list]] | [[id]] بتاع [[<datalist>]] فيه اقتراحات |
| [[accept]] | أنواع الملفات في [[type="file"]] |
| [[formAction]] | على زرار إرسال: وجهة غير بتاعة الفورم |`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`component لفورم التسجيل، وفيه خانتين.`,
            R`الإيميل بيبدأ نص فاضي، مش [[undefined]].`,
            R`والموافقة بتبدأ [[false]]، يعني مش متعلّم عليها.`,
            R`من هنا وصف اللي هيظهر على الشاشة.`,
            R`الفورم بيلم الخانات والزراير.`,
            R`الخانة بتعرض الـ state، وكل حرف بيحدّثها.`,
            R`الـ checkbox بيتمسك من [[checked]]، وبيتقري من [[e.target.checked]].`,
            R`مقفول لحد ما الشرطين يتحققوا، والحساب مع كل رسمة.`,
            R`زرار عادي بيرجّع الاتنين لأول قيمة، فالخانات بتفضى.`,
            R`نهاية الفورم وكل اللي جواه.`,
            R`قفلة القوس.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** خمس خانات في نفس الصفحة، و [[name]] state قيمتها [['كريم']]. لكل واحدة: فيها إيه أول ما الصفحة تفتح؟ وهتكتب فيها عادي؟ وفيه تحذير؟ اكتب ٥ سطور قبل ما تفتح الحل. (من قسم ١ و ٣)

~~~jsx
<input value={name} onChange={e => setName(e.target.value)} />
<input value={name} />
<input value={name} readOnly />
<input value={name} onChange={() => console.log('حرف')} />
<input value={name} onChange={e => setName(e.target.value.slice(0, 5))} />
~~~`,
              done: R`٥ إجابات، وكل «مبتكتبش» جنبها السبب.`,
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('كريم')
  return (
    <main>
      <p>١ <input value={name} onChange={e => setName(e.target.value)} /></p>
      <p>٢ <input value={name} /></p>
      <p>٣ <input value={name} readOnly /></p>
      <p>٤ <input value={name} onChange={() => console.log('حرف')} /></p>
      <p>٥ <input value={name} onChange={e => setName(e.target.value.slice(0, 5))} /></p>
    </main>
  )
}
~~~

الخمسة بيبدأوا «كريم»، ولما تكتب في الأولى كلهم بيتغيروا معاها: state واحدة.

| الخانة | بتكتب؟ | ليه |
|---|---|---|
| ١ | آه | الدايرة كاملة |
| ٢ | لأ، **وفيه تحذير** | مفيش [[onChange]] |
| ٣ | لأ | قلت لـ React إنها للقراية |
| ٤ | لأ | فيه [[onChange]]، ومبتحدّثش الـ state |
| ٥ | لحد ٥ حروف | الحرف السادس مبيدخلش الـ state |

**الغلطة الشائعة:** رقم ٤. React بتتأكد إن الدالة موجودة، ومبتعرفش هي بتعمل إيه. فخانة متجمدة من غير تحذير معناها: بص جوه الـ [[onChange]].` },
            { lvl: "سريع", t: R`**صلّح الشاشة:** الاسم مبيتكتبش، و«أول زيارة» بيتعلّم ومبيرجعش. و«فضّي» لازم يفضل شغال على الاتنين. (من قسم ٢ و ٣)`,
              done: R`الاسم بيتكتب، والـ checkbox بيتعلّم ويرجع، والسطر اللي تحت بيمشي معاهم، و«فضّي» بيرجّع كله، والـ Console من غير أحمر.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)

  return (
    <main>
      <p><label>الاسم <input id="name" value={name} /></label></p>
      <p><label><input id="first" type="checkbox" value={isFirst} onChange={e => setIsFirst(e.target.value)} /> أول زيارة</label></p>
      <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p>
      <button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button>
    </main>
  )
}`,
                checks: [
                  { say: R`الاسم بيبدأ «كريم»، وبيتكتب حرف حرف، وبمسافة: «منى علي»`, run: R`if (!$('#name') || $('#name').value !== 'كريم') return false; await type('#name', 'منى علي'); return $('#name').value === 'منى علي' && text('#out').startsWith('منى علي')` },
                  { say: R`دوسة على «أول زيارة» بتعلّمها، والتانية بترجّعها`, run: R`const box = $('#first'); if (!box || !$('#out')) return false; await click(box); const on = $('#first').checked && text('#out').includes('أول زيارة'); await click('#first'); return on && !$('#first').checked && text('#out').includes('جه قبل كده')` },
                  { say: R`«فضّي» بيفضّي الخانة، وبيشيل علامة الـ checkbox من على الشاشة كمان`, run: R`if (!$('#name') || !$('#first') || !$('button')) return false; await type('#name', 'منى'); await click('#first'); await click('button'); return $('#name').value === '' && !$('#first').checked && text('#out').includes('جه قبل كده')` },
                  { say: R`الـ Console من غير أحمر، والخانتين لسه مكانهم`, run: R`if (!$('#name') || !$('#first')) return false; await type('#name', 'منى'); await click('#first'); await click('button'); return logs('error').length === 0` }
                ],
                bad: [
                  { why: "checked موجودة، ولسه بيقرا e.target.value: النص on بيفضل آه", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" value={name} onChange={e => setName(e.target.value)} /><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.value)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` },
                  { why: "الـ checkbox من غير checked: الـ state صح، والعلامة بتفضل بعد «فضّي»", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" value={name} onChange={e => setName(e.target.value)} /><input id="first" type="checkbox" onChange={e => setIsFirst(e.target.checked)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` },
                  { why: "readOnly سكّتت التحذير، والخانة لسه متجمدة", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" value={name} readOnly /><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` },
                  { why: "defaultValue مع onChange: شكلها شغالة، و«فضّي» مبيوصلهاش", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" defaultValue={name} onChange={e => setName(e.target.value)} /><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` },
                  { why: "trim جوه onChange: المسافة مبتتكتبش", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)
  return <main><input id="name" value={name} onChange={e => setName(e.target.value.trim())} /><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} />
    <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
function Out({ name, isFirst }) { return <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p> }
export default function App() {
  const [form, setForm] = useState({ name: 'كريم', isFirst: false })
  return <main><input id="name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /><input id="first" type="checkbox" checked={form.isFirst} onChange={() => setForm(f => ({ ...f, isFirst: !f.isFirst }))} />
    <Out {...form} /><button onClick={() => setForm({ name: '', isFirst: false })}>فضّي</button></main>
}`] },
              sol: R`~~~react 190 App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('كريم')
  const [isFirst, setIsFirst] = useState(false)

  return (
    <main>
      <p><label>الاسم <input id="name" value={name} onChange={e => setName(e.target.value)} /></label></p>
      <p><label><input id="first" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} /> أول زيارة</label></p>
      <p id="out">{name}: {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p>
      <button onClick={() => { setName(''); setIsFirst(false) }}>فضّي</button>
    </main>
  )
}
~~~

- الاسم كان ناقصه [[onChange]] بس.
- الـ checkbox كان فيه غلطتين: [[value]] بدل [[checked]]، و [[e.target.value]] بدل [[e.target.checked]]. النص [['on']] بيتحسب «آه» كل مرة.
- **نص الحل:** تصلّح القراية وتسيب [[checked]] ناقصة. الكتابة هتبان شغالة، و«فضّي» هيغيّر السطر ويسيب العلامة على الشاشة.` },
            { lvl: "تطبيق", t: R`**الرقم اللي بيلزق:** «زوّد فرد» شغال أول ما الصفحة تفتح. اكتب 3 في الخانة ودوسه: بقى 31. صلّحه، وخلّي الخانة تتمسح من غير ما الإجمالي يبقى NaN. (من «للرجوع»: [[number]] بيرجّع نص)`,
              done: R`كتبت 3 ودوست: 4 أفراد و 200 جنيه. ومسحت الخانة: الإجمالي 0.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(2)

  return (
    <main>
      <label>عدد الأفراد <input id="count" type="number" min="1" value={count} onChange={e => setCount(e.target.value)} /></label>{' '}
      <button onClick={() => setCount(count + 1)}>زوّد فرد</button>
      <p id="total">الإجمالي: {count * 50} جنيه</p>
    </main>
  )
}`,
                checks: [
                  { say: R`أول ما تفتح: [[2]] و [[100]] جنيه، ودوسة تخلّيهم [[3]] و [[150]]`, run: R`if (!$('#count') || !$('#total')) return false; if (Number($('#count').value) !== 2 || !/\b100\b/.test(text('#total'))) return false; await click('button'); return Number($('#count').value) === 3 && /\b150\b/.test(text('#total'))` },
                  { say: R`كتبت [[3]] ودوست: [[4]] و [[200]] جنيه، ودوسة كمان: [[5]]`, run: R`if (!$('#count') || !$('#total')) return false; await type('#count', '3'); await click('button'); if (Number($('#count').value) !== 4 || !/\b200\b/.test(text('#total'))) return false; await click('button'); return Number($('#count').value) === 5` },
                  { say: R`مسحت الخانة: فضيت، والإجمالي [[0]] مش NaN، والـ Console من غير أحمر`, run: R`if (!$('#count') || !$('#total')) return false; await type('#count', ''); return ['', '0'].includes($('#count').value) && /(^|\D)0 جنيه/.test(text('#total')) && logs('error').length === 0` }
                ],
                bad: [
                  { why: "updater من غير تحويل: لسه بيلزق", code: R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} onChange={e => setCount(e.target.value)} /><button onClick={() => setCount(c => c + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}` },
                  { why: "parseInt على خانة فاضية: NaN", code: R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} onChange={e => setCount(parseInt(e.target.value))} /><button onClick={() => setCount(count + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}` },
                  { why: "الفاضي مرفوض: الخانة مبتتمسحش", code: R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} onChange={e => { if (e.target.value !== '') setCount(Number(e.target.value)) }} /><button onClick={() => setCount(count + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}` },
                  { why: "onChange اتشال: الزرار شغال، والخانة متجمدة", code: R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} readOnly /><button onClick={() => setCount(count + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [count, setCount] = useState(2)
  return <main><input id="count" type="number" min="1" value={count} onChange={e => setCount(Number(e.target.value))} /><button onClick={() => setCount(count + 1)}>زوّد فرد</button><p id="total">الإجمالي: {count * 50} جنيه</p></main>
}`, R`import { useState } from 'react'
export default function App() {
  const [text, setText] = useState('2')
  const people = Number(text)
  return <main><input id="count" type="number" min="1" value={text} onChange={e => setText(e.target.value)} /><button onClick={() => setText(String(people + 1))}>زوّد فرد</button><p id="total">الإجمالي: {people * 50} جنيه</p></main>
}`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState('2')
  const people = Number(count)

  return (
    <main>
      <label>عدد الأفراد <input id="count" type="number" min="1" value={count} onChange={e => setCount(e.target.value)} /></label>{' '}
      <button onClick={() => setCount(String(people + 1))}>زوّد فرد</button>
      <p id="total">الإجمالي: {people * 50} جنيه</p>
    </main>
  )
}
~~~

- [[e.target.value]] نص حتى في [[type="number"]]. و [['3' + 1]] بتلزّق: [['31']]. أما [['3' * 50]] فبتتحسب، عشان كده الإجمالي كان بيبان سليم لحد ما تدوس.
- الـ state هنا نص، زي اللي في الخانة بالظبط، والرقم بيتحسب منه. [[Number('')]] صفر، فالفاضي مبيبقاش NaN.
- لو عملت [[parseInt(e.target.value)]] الفاضي بيبقى [[NaN]]، و React بتكتب تحذير أحمر.` },
            { lvl: "تطبيق", t: R`**اختار الخدمة:** ارسم radio لكل خدمة في [[services]]، والسعر تحتهم بتاع المختارة. أول خدمة متعلّمة لوحدها، و«ارجع للأول» بيرجّع لها. (من قسم ٢، ودرس «map في JSX»)`,
              done: R`زوّدت خدمة رابعة في [[services.js]] فظهرت، واختيار واحدة بيشيل اللي قبلها، و«ارجع للأول» بيرجّع العلامة والسعر.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)

  return (
    <main>
      <h3>الخدمة</h3>
      <p id="price">السعر: {service.price} جنيه</p>
      <button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]`,
                checks: [
                  { say: R`radio لكل خدمة، واسمها جنبها جوه [[<label>]]، والأولى بس متعلّمة`, run: R`const all = $$('input[type=radio]'), names = exports('services').services.map(s => s.name); return all.length === names.length && all.every((r, i) => r.labels.length > 0 && r.labels[0].textContent.includes(names[i])) && all.map(r => r.checked).join() === 'true,false,false'` },
                  { say: R`اخترت التالتة: السعر [[100]] جنيه، وهي بس المتعلّمة`, run: R`const all = $$('input[type=radio]'); if (all.length < 3) return false; await click(all[1]); if (!/\b450\b/.test(text('#price'))) return false; await click(all[2]); return /\b100\b/.test(text('#price')) && $$('input[type=radio]').map(r => r.checked).join() === 'false,false,true'` },
                  { say: R`«ارجع للأول» بينقل العلامة والسعر`, run: R`const all = $$('input[type=radio]'); if (all.length < 3) return false; await click(all[2]); await click('button'); return /\b300\b/.test(text('#price')) && $$('input[type=radio]').map(r => r.checked).join() === 'true,false,false'` },
                  { say: R`كلهم مجموعة واحدة: نفس الـ [[name]]`, run: R`const all = $$('input[type=radio]'); return all.length === 3 && !!all[0].name && all.every(r => r.name === all[0].name)` },
                  { say: R`خدمة رابعة في [[services.js]] بتظهر وبتتختار، والـ Console من غير أحمر`, run: R`exports('services').services.push({ id: 'xray', name: 'أشعة', price: 220 }); const app = await render('App'); const all = [...app.querySelectorAll('input[type=radio]')]; if (all.length !== 4) return false; await click(all[3]); return /\b220\b/.test(app.querySelector('#price').textContent) && logs('error').length === 0` }
                ],
                bad: [
                  { why: "من غير value: بيقرا النص on، والصفحة بتقع", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)
  return <main>{services.map(s => <label key={s.id}><input type="radio" name="service" checked={s.id === serviceId} onChange={e => setServiceId(e.target.value)} /> {s.name}</label>)}<p id="price">السعر: {service.price} جنيه</p><button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]` },
                  { why: "defaultChecked: السعر بيرجع والعلامة لأ", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)
  return <main>{services.map((s, i) => <label key={s.id}><input type="radio" name="service" value={s.id} defaultChecked={i === 0} onChange={e => setServiceId(e.target.value)} /> {s.name}</label>)}<p id="price">السعر: {service.price} جنيه</p><button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]` },
                  { why: "من غير name: React ماسكة العلامة، والأسهم مش بتنقّل", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)
  return <main>{services.map(s => <label key={s.id}><input type="radio" value={s.id} checked={s.id === serviceId} onChange={e => setServiceId(e.target.value)} /> {s.name}</label>)}<p id="price">السعر: {service.price} جنيه</p><button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]` },
                  { why: "التلاتة مكتوبين بالإيد: الخدمة الرابعة مبتظهرش", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)
  const pick = e => setServiceId(e.target.value)
  return <main>
    <label><input type="radio" name="s" value="check" checked={serviceId === 'check'} onChange={pick} /> كشف</label>
    <label><input type="radio" name="s" value="clean" checked={serviceId === 'clean'} onChange={pick} /> تنضيف</label>
    <label><input type="radio" name="s" value="follow" checked={serviceId === 'follow'} onChange={pick} /> متابعة</label>
    <p id="price">السعر: {service.price} جنيه</p><button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]` }
                ],
                also: [R`import { useState } from 'react'
import { services } from './services'
const Choice = ({ service, isOn, onPick }) => <p><input id={service.id} type="radio" name="service" checked={isOn} onChange={onPick} /> <label htmlFor={service.id}>{service.name}</label></p>
export default function App() {
  const [index, setIndex] = useState(0)
  return <main>{services.map((s, i) => <Choice key={s.id} service={s} isOn={i === index} onPick={() => setIndex(i)} />)}<p id="price">السعر: {services[index].price} جنيه</p><button onClick={() => setIndex(0)}>ارجع للأول</button></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]`] },
              sol: R`~~~react 210 App.jsx
import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [serviceId, setServiceId] = useState(services[0].id)
  const service = services.find(s => s.id === serviceId)

  return (
    <main>
      <h3>الخدمة</h3>
      {services.map(s => (
        <label key={s.id}>
          <input
            type="radio"
            name="service"
            value={s.id}
            checked={s.id === serviceId}
            onChange={e => setServiceId(e.target.value)}
          />{' '}
          {s.name}{' '}
        </label>
      ))}
      <p id="price">السعر: {service.price} جنيه</p>
      <button onClick={() => setServiceId(services[0].id)}>ارجع للأول</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 }
]
~~~

- كل radio بيسأل نفسه [[s.id === serviceId]]، فواحد بس ممكن يرد بآه.
- [[value={s.id}]] هي اللي بترجع في [[e.target.value]]. من غيرها بيرجع النص [['on']]، و [[find]] مش هتلاقي خدمة بالاسم ده، فالصفحة تقع.
- **[[name]]:** من غيرها الاختيار هيشتغل بالماوس، لأن React ماسكة العلامة. اللي بيستخدم الكيبورد هو اللي هيتعطّل: الأسهم مش هتتنقّل بين الاختيارات.` },
            { lvl: "تطبيق", t: R`**رقم حد تاني:** «حجز 24» فيه موبايل، و«حجز 25» مفيهوش، و«حجز 26» موبايله [[null]]. افتح 24 وبعده 25: رقم سلمى لسه في الخانة، ولو حفظت هيتسجّل لكريم. صلّح الشاشة، وسيب [[bookings.js]] زي ما هو: ده اللي السيرفر بيبعته. (من قسم ٤)`,
              done: R`أي حجز من غير رقم خانته فاضية وبتتكتب، والـ Console من غير أحمر من أول ما الصفحة تفتح.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'
import { bookings } from './bookings'

export default function App() {
  const [booking, setBooking] = useState({})

  return (
    <main>
      <p>
        {bookings.map(b => (
          <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>
        ))}
      </p>
      <p><label>الاسم <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /></label></p>
      <p><label>الموبايل <input id="phone" type="tel" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></label></p>
    </main>
  )
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]`,
                checks: [
                  { say: R`فتحت 24: «سلمى» ورقمها`, run: R`const b = $$('button'); if (b.length < 3 || !$('#name') || !$('#phone')) return false; await click(b[0]); return $('#name').value === 'سلمى' && $('#phone').value === '0100 000 0001'` },
                  { say: R`وبعدها 25: «كريم»، وخانة الموبايل فاضية. و 26 زيها`, run: R`const b = $$('button'); if (b.length < 3 || !$('#phone')) return false; await click(b[0]); await click(b[1]); const karim = $('#name').value === 'كريم' && $('#phone').value === ''; await click(b[0]); await click(b[2]); return karim && $('#name').value === 'هبة' && $('#phone').value === ''` },
                  { say: R`كتبت رقم لكريم فثبت، واسمه فضل. وفتحت 24 بعده: رقم سلمى، مش اللي كتبته`, run: R`const b = $$('button'); if (b.length < 3 || !$('#phone')) return false; await click(b[1]); await type('#phone', '0111 222'); const kept = $('#phone').value === '0111 222' && $('#name').value === 'كريم'; await click($$('button')[0]); return kept && $('#phone').value === '0100 000 0001'` },
                  { say: R`الـ Console من غير أحمر، من أول الصفحة ولحد ما تفتح التلاتة وتكتب`, run: R`const b = $$('button'); if (b.length < 3 || !$('#phone')) return false; await click(b[0]); await click(b[1]); await type('#phone', '01'); await click(b[2]); await type('#name', 'هبة علي'); return logs('error').length === 0` },
                  { say: R`[[bookings.js]] زي ما هو حتى بعد ما كتبت في الاتنين: 25 من غير موبايل، و 26 [[null]]`, run: R`const b = $$('button'); if (b.length < 3 || !$('#phone')) return false; await click(b[1]); await type('#phone', '01'); await click(b[2]); await type('#phone', '02'); const all = exports('bookings').bookings; return all.length === 3 && all[1].phone === undefined && all[2].phone === null` }
                ],
                bad: [
                  { why: "الكتابة جوه الحجز نفسه: الرقم اتسجّل في bookings.js قبل أي حفظ", code: R`import { useState } from 'react'
import { bookings } from './bookings'

export default function App() {
  const [booking, setBooking] = useState({})

  return (
    <main>
      <p>
        {bookings.map(b => (
          <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>
        ))}
      </p>
      <p><label>الاسم <input id="name" value={booking.name ?? ''} onChange={e => setBooking({ ...booking, name: e.target.value })} /></label></p>
      <p><label>الموبايل <input id="phone" type="tel" value={booking.phone ?? ''} onChange={e => { booking.phone = e.target.value; setBooking({ ...booking }) }} /></label></p>
    </main>
  )
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]` },
                  { why: "قيمة ابتدائية بس: 25 لسه undefined", code: R`import { useState } from 'react'
import { bookings } from './bookings'
export default function App() {
  const [booking, setBooking] = useState({ name: '', phone: '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]` },
                  { why: "key للخانة: بتفضى، وبتفضل uncontrolled لحد أول حرف", code: R`import { useState } from 'react'
import { bookings } from './bookings'
export default function App() {
  const [booking, setBooking] = useState({ name: '', phone: '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" key={booking.id} value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]` },
                  { why: "البيانات نفسها اتغيّرت بالإيد", code: R`import { useState } from 'react'
import { bookings } from './bookings'
export default function App() {
  const [booking, setBooking] = useState({ name: '', phone: '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم', phone: '' },
  { id: 26, name: 'هبة', phone: '' }
]` },
                  { why: "String(phone): الخانة فيها كلمة undefined", code: R`import { useState } from 'react'
import { bookings } from './bookings'
export default function App() {
  const [booking, setBooking] = useState({ name: '', phone: '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" value={String(booking.phone)} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]` }
                ],
                also: [R`import { useState } from 'react'
import { bookings } from './bookings'
const blank = { name: '', phone: '' }
export default function App() {
  const [booking, setBooking] = useState(blank)
  const open = b => setBooking({ ...b, phone: b.phone || '' })
  return <main>{bookings.map(b => <button key={b.id} onClick={() => open(b)}>حجز {b.id}</button>)}
    <input id="name" value={booking.name} onChange={e => setBooking({ ...booking, name: e.target.value })} /><input id="phone" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></main>
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'
import { bookings } from './bookings'

export default function App() {
  const [booking, setBooking] = useState({})

  return (
    <main>
      <p>
        {bookings.map(b => (
          <button key={b.id} onClick={() => setBooking(b)}>حجز {b.id}</button>
        ))}
      </p>
      <p><label>الاسم <input id="name" value={booking.name ?? ''} onChange={e => setBooking({ ...booking, name: e.target.value })} /></label></p>
      <p><label>الموبايل <input id="phone" type="tel" value={booking.phone ?? ''} onChange={e => setBooking({ ...booking, phone: e.target.value })} /></label></p>
    </main>
  )
}
//// bookings.js
export const bookings = [
  { id: 24, name: 'سلمى', phone: '0100 000 0001' },
  { id: 25, name: 'كريم' },
  { id: 26, name: 'هبة', phone: null }
]
~~~

- [[?? '']] بتغطي الاتنين: الناقص ([[undefined]]) والـ [[null]]. فالخانة دايمًا بتاخد نص، ودايمًا controlled.
- **التصليح اللي شكله كفاية:** تبدأ الـ state بـ [[{ name: '', phone: '' }]]. ده بيسكّت أول تحذير بس. حجز 25 بيستبدل الـ object كله، فالرقم بيرجع [[undefined]]، ورقم سلمى بيفضل.
- **[[key]] على الخانة:** بتفضّيها، والـ [[value]] لسه [[undefined]]، فالتحذير بيطلع مع أول حرف.` },
            { lvl: "تحدي", t: R`**٤ دوال في واحدة:** الشاشة شغالة، بس كل خانة ليها state ودالة. خلّيها object واحد ودالة واحدة، و«فضّي» يرجّع لـ [[emptyForm]]. (من قسم ٥)`,
              done: R`[[useState]] مرة واحدة، وتغيير خانة مبيمسحش التانيين، و«فضّي» شغال حتى بعد كذا تعديل.`,
              work: { react: true, h: 270, file: "App.jsx",
                start: R`import { useState } from 'react'

const emptyForm = { name: '', phone: '', note: '', isFirst: false }

export default function App() {
  const [name, setName] = useState(emptyForm.name)
  const [phone, setPhone] = useState(emptyForm.phone)
  const [note, setNote] = useState(emptyForm.note)
  const [isFirst, setIsFirst] = useState(emptyForm.isFirst)

  function handleClear() {
    setName('')
    setPhone('')
    setNote('')
    setIsFirst(false)
  }

  return (
    <main>
      <p><label>الاسم <input name="name" value={name} onChange={e => setName(e.target.value)} /></label></p>
      <p><label>الموبايل <input name="phone" value={phone} onChange={e => setPhone(e.target.value)} /></label></p>
      <p><label>ملحوظة <textarea name="note" value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p><label><input name="isFirst" type="checkbox" checked={isFirst} onChange={e => setIsFirst(e.target.checked)} /> أول زيارة</label></p>
      <p id="out">{name} | {phone} | {note} | {isFirst ? 'أول زيارة' : 'جه قبل كده'}</p>
      <button onClick={handleClear}>فضّي</button>
    </main>
  )
}`,
                checks: [
                  { say: R`غيّرت الأربعة ورا بعض: كلهم ظاهرين في السطر`, run: R`const all = ['[name=name]', '[name=phone]', '[name=note]', '[name=isFirst]']; if (all.some(s => !$(s))) return false; await type(all[0], 'منى علي'); await type(all[1], '0100'); await type(all[2], 'حساسية بنج'); await click(all[3]); const t = text('#out'); return ['منى علي', '0100', 'حساسية بنج', 'أول زيارة'].every(x => t.includes(x))` },
                  { say: R`الـ checkbox بيتعلّم ويرجع، والنصوص متتأثرش`, run: R`if (!$('[name=isFirst]') || !$('[name=name]')) return false; await type('[name=name]', 'منى'); await click('[name=isFirst]'); await click('[name=isFirst]'); return !$('[name=isFirst]').checked && text('#out').includes('جه قبل كده') && $('[name=name]').value === 'منى'` },
                  { say: R`«فضّي» بيرجّع الأربعة، حتى لو كتبت وفضّيت مرتين`, run: R`for (let i = 0; i < 2; i++) { if (!$('[name=note]')) return false; await type('[name=note]', 'كلام'); await type('[name=phone]', '01'); await click('[name=isFirst]'); await click('button'); if ($('[name=note]').value !== '' || $('[name=phone]').value !== '' || $('[name=isFirst]').checked) return false } return true` },
                  { say: R`[[useState]] اتنادت مرة واحدة، والـ Console من غير أحمر`, run: R`if (!$('[name=name]')) return false; await type('[name=name]', 'م'); return (src.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '').match(/useState\s*\(/g) || []).length === 1 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "من غير ...form: تغيير خانة بيمسح التانيين", code: R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState(emptyForm)
  function handleChange(e) { const { name, type, value, checked } = e.target; setForm({ [name]: type === 'checkbox' ? checked : value }) }
  return <main><input name="name" value={form.name ?? ''} onChange={handleChange} /><input name="phone" value={form.phone ?? ''} onChange={handleChange} /><textarea name="note" value={form.note ?? ''} onChange={handleChange} /><input name="isFirst" type="checkbox" checked={form.isFirst ?? false} onChange={handleChange} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm(emptyForm)}>فضّي</button></main>
}` },
                  { why: "value لكل الأنواع: الـ checkbox بيحفظ on", code: R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState(emptyForm)
  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  return <main><input name="name" value={form.name} onChange={handleChange} /><input name="phone" value={form.phone} onChange={handleChange} /><textarea name="note" value={form.note} onChange={handleChange} /><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm(emptyForm)}>فضّي</button></main>
}` },
                  { why: "كتابة جوه الـ object القديم: emptyForm نفسه اتوسّخ، فـ «فضّي» بيرجّع الكلام", code: R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState(emptyForm)
  function handleChange(e) { const { name, type, value, checked } = e.target; form[name] = type === 'checkbox' ? checked : value; setForm({ ...form }) }
  return <main><input name="name" value={form.name} onChange={handleChange} /><input name="phone" value={form.phone} onChange={handleChange} /><textarea name="note" value={form.note} onChange={handleChange} /><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm(emptyForm)}>فضّي</button></main>
}` },
                  { why: "name ناقصة على الملحوظة: متجمدة ومن غير رسالة", code: R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState(emptyForm)
  function handleChange(e) { const { name, type, value, checked } = e.target; setForm({ ...form, [name]: type === 'checkbox' ? checked : value }) }
  return <main><input name="name" value={form.name} onChange={handleChange} /><input name="phone" value={form.phone} onChange={handleChange} /><textarea name="notes" value={form.note} onChange={handleChange} /><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm(emptyForm)}>فضّي</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const emptyForm = { name: '', phone: '', note: '', isFirst: false }
export default function App() {
  const [form, setForm] = useState({ ...emptyForm })
  const set = (key, value) => setForm(f => ({ ...f, [key]: value }))
  const bind = key => ({ name: key, value: form[key], onChange: e => set(key, e.target.value) })
  return <main><input {...bind('name')} /><input {...bind('phone')} /><textarea {...bind('note')} /><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={e => set('isFirst', e.target.checked)} /><p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p><button onClick={() => setForm({ ...emptyForm })}>فضّي</button></main>
}`] },
              sol: R`~~~react 270 App.jsx
import { useState } from 'react'

const emptyForm = { name: '', phone: '', note: '', isFirst: false }

export default function App() {
  const [form, setForm] = useState(emptyForm)

  function handleChange(e) {
    const { name, type, value, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
  }

  return (
    <main>
      <p><label>الاسم <input name="name" value={form.name} onChange={handleChange} /></label></p>
      <p><label>الموبايل <input name="phone" value={form.phone} onChange={handleChange} /></label></p>
      <p><label>ملحوظة <textarea name="note" value={form.note} onChange={handleChange} /></label></p>
      <p><label><input name="isFirst" type="checkbox" checked={form.isFirst} onChange={handleChange} /> أول زيارة</label></p>
      <p id="out">{form.name} | {form.phone} | {form.note} | {form.isFirst ? 'أول زيارة' : 'جه قبل كده'}</p>
      <button onClick={() => setForm(emptyForm)}>فضّي</button>
    </main>
  )
}
~~~

- «فضّي» بقى سطر، ومش هينسى خانة تتزوّد بعدين.
- **[[form[name] = value]] وبعدها [[setForm({ ...form })]]** شكلها شغالة. بس أول رسمة [[form]] هي [[emptyForm]] نفسها، فكتبت في النسخة «الفاضية»، و«فضّي» بيرجّع كلامك.
- الـ checkbox محتاج [[checked]]، فالدالة بتسأل عن [[type]].` }
          ],
          sol: R`القيمة بقت «منىعلي». المسافة بتتكتب في آخر النص، و [[trim]] بتشيلها قبل ما تتحفظ، فالـ state مبيتغيرش، و React بترجّع الخانة «منى». خزّن اللي اتكتب زي ما هو، ونضّفه لما تبعت: [[onBook(name.trim())]].`,
          ref: [{ t: "React: <input>", url: "https://react.dev/reference/react-dom/components/input" }, { t: "React: Updating Objects in State (a single event handler)", url: "https://react.dev/learn/updating-objects-in-state#using-a-single-event-handler-for-multiple-fields" }, { t: "MDN: input types", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input" }]
        },
        {
          cmd: "uncontrolled و FormData",
          title: "سيب المتصفح يمسك قيم الفورم واقراها وقت الإرسال",
          learn: R`تعمل فورم من غير ولا state للخانات، وتلمّ كل اللي فيه مرة واحدة، وتبدأه بقيم محفوظة وترجع لها، وتفرّق بين زرار بيبعت وزرار بيمسح، وتقول انت رسالة الخانة الناقصة.`,
          out: R`فورم من ٦ خانات بيتكتب فيه من غير ولا رسمة، وبيوصّل object جاهز.`,
          pre: [{ to: "react/controlled input", why: R`الطريقة التانية، وتمنها رسمة لكل حرف` }, { to: "js/FormData و URLSearchParams", why: R`بيلمّ خانات الفورم بالـ [[name]]` }, { to: "react/events", why: R`[[onSubmit]] و [[preventDefault]]` }],
          desc: R`الـ uncontrolled input خانة المتصفح هو اللي ماسك قيمتها، زي أي صفحة HTML. انت بتدّيها قيمة أولى بـ [[defaultValue]] لو عايز، وبتقرا الفورم كله مرة واحدة وقت الإرسال بـ [[new FormData(form)]]. أغلب الفورمات مش محتاجة أكتر من كده.`,
          example: R`export default function ContactForm({ onSend }) {
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    await onSend(Object.fromEntries(new FormData(form)))
    form.reset()
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>الإيميل <input name="email" type="email" required /></label>
      <label>الرسالة <textarea name="message" required minLength={10} /></label>
      <button>ابعت</button>
    </form>
  )
}`,
          try: R`في صندوق قسم ١ امسح [[name="note"]] واكتب ملحوظة وابعت: إيه اللي وصل؟ رجّعها، وامسح [[type="button"]] من «عادي» في صندوق قسم ٣ ودوسه.`,
          flag: "script",
          deep: {
            why: R`المتصفح بيعرف يمسك القيم ويفحصها من قبل React. لما الشاشة مش محتاجة القيمة غير وقت الإرسال، الـ state لكل خانة كود زيادة ورسمات زيادة من غير فايدة.`,
            how: R`React بتحط القيمة الأولى لما الخانة تتعمل، وبعدها مبتكتبش فوق كلام المستخدم. و [[FormData]] بتلف على كل خانة ليها [[name]] وتاخد اللي فيها دلوقتي. ولما تنادي [[reset()]]، المتصفح بيرجّع كل خانة لقيمتها الأولى، من غير ما React ترسم حاجة. عشان كده مفيش رسمة واحدة بين أول حرف والإرسال.`,
            when: R`فورم بيتبعت مرة: تواصل، أو تسجيل دخول، أو إعدادات بزرار «احفظ». ولما عدد الخانات يكبر.`,
            mistakes: R`خانة من غير [[name]]: مبتوصلش ومن غير رسالة (قسم ١). و [[e.currentTarget]] بعد [[await]] (قسم ١). وزرار «امسح» من غير [[type]] (قسم ٣). و [[e.preventDefault()]] في [[onInvalid]] من غير ما تقول إيه الناقص (قسم ٤). و [[value]] و [[defaultValue]] على نفس الخانة.`
          },
          teach: R`## المشكلة: ٤ حروف، و ٤ رسمات محدش طلبهم

نفس الفورم مرتين. فوق controlled، وتحت من غير [[value]] ولا [[onChange]]. اكتب «كريم» في أول خانة من كل واحد، وعدّ السطور:

~~~react 250 اكتب كريم فوق، وبعدها تحت App.jsx
import { useState } from 'react'

const fields = ['الاسم', 'الموبايل', 'المدينة', 'الشغل', 'الدكتور', 'ملحوظة']

function Controlled() {
  const [form, setForm] = useState({})
  console.log('رسمة: controlled')
  return (
    <form>
      {fields.map(f => (
        <input key={f} placeholder={f} size="8" value={form[f] ?? ''} onChange={e => setForm({ ...form, [f]: e.target.value })} />
      ))}
    </form>
  )
}

function Uncontrolled() {
  console.log('رسمة: uncontrolled')
  return <form>{fields.map(f => <input key={f} name={f} placeholder={f} size="8" />)}</form>
}

export default function App() {
  return <main><h4>controlled</h4><Controlled /><h4>uncontrolled</h4><Uncontrolled /></main>
}
~~~

فوق ٤ رسمات، وتحت صفر، والحروف اتكتبت في الاتنين عادي. الشاشة هنا مبتستخدمش القيم وانت بتكتب، فالرسمات والـ [[onChange]] دفعناهم من غير ما ناخد حاجة.

---

## ١. سيبه للمتصفح، ولمّه مرة واحدة

~~~react 260 املا وابعت App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    console.log(JSON.stringify(data))
    form.reset()
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" /></label></p>
      <p>
        <label><input type="radio" name="service" value="check" defaultChecked /> كشف</label>{' '}
        <label><input type="radio" name="service" value="clean" /> تنضيف</label>
      </p>
      <p><label>ملحوظة <textarea name="note" /></label></p>
      <p><label><input type="checkbox" name="first" /> أول زيارة</label></p>
      <button type="submit">احجز</button>
    </form>
  )
}
~~~

~~~text الـ Console (اسم وملحوظة، والـ checkbox متعلّم)
{"name":"كريم","service":"check",
"note":"تليفون الصبح",
"first":"on"}
~~~

- **[[name]] هي المفتاح.** خانة من غيرها مش هتوصل، ومن غير أي رسالة.
- [[new FormData(form)]] بتاخد اللي مكتوب دلوقتي، و [[Object.fromEntries]] بتحوّله object عادي.
- الـ checkbox المتعلّم بيوصل [["on"]]، واللي مش متعلّم **مبيوصلش خالص**. اسأل عنه بـ [[data.first === 'on']].
- [[form.reset()]] بترجّع كل خانة لقيمتها الأولى.

### [[e.currentTarget]] قبل أي [[await]]

[[currentTarget]] هو العنصر اللي عليه الـ handler: الفورم. حفظناه في متغير لأنه بيبقى [[null]] أول ما الجزء اللي قبل [[await]] يخلص:

~~~text الـ Console (لو كتبت e.currentTarget.reset() بعد await)
TypeError: Cannot read
properties of null
(reading 'reset')
~~~

> من React 19 الطريقة المفضّلة للإرسال اسمها [[action]]، وبتعمل [[reset]] لوحدها. درس «form actions» بيشرحها، وهي مبنية على [[FormData]] دي. و [[onSubmit]] شغالة في كل النسخ. ولو الاتنين على نفس الفورم، [[action]] بتشتغل بعد [[onSubmit]]، إلا لو ناديت [[preventDefault()]].

---

## ٢. قيمة أولى: [[defaultValue]] و [[defaultChecked]]

شاشة إعدادات بتبدأ باللي محفوظ. اكتب اسم تاني، ودوس «السيرفر بعت كريم» وراقب الخانة. وبعدها دوس «ارجع للمحفوظ»:

~~~react 190 جرّب بالترتيب App.jsx
import { useState } from 'react'

export default function App() {
  const [saved, setSaved] = useState({ name: 'سلمى', sms: true })
  return (
    <form onReset={() => console.log('الفورم رجع لأوله')}>
      <p><label>الاسم <input name="name" defaultValue={saved.name} /></label></p>
      <p><label><input type="checkbox" name="sms" defaultChecked={saved.sms} /> ابعتلي رسالة</label></p>
      <button type="reset">ارجع للمحفوظ</button>{' '}
      <button type="button" onClick={() => setSaved({ name: 'كريم', sms: false })}>السيرفر بعت كريم</button>
    </form>
  )
}
~~~

- النص بياخد [[defaultValue]]، والـ checkbox والـ radio بياخدوا [[defaultChecked]].
- لما القيمة الأولى اتغيرت، **الخانة متحركتش**: React مبتكتبش فوق كلام المستخدم. بس نقطة الرجوع اتغيرت، فالـ reset بعدها جاب «كريم».
- بعد الـ reset الحال بيتقلب: طول ما المستخدم مكتبش من جديد، الخانة بتمشي مع أي [[defaultValue]] جديدة. فمتبنيش على ولا واحدة من الاتنين. عايزها تتغير فورًا؟ يا إما controlled، يا إما [[key]] جديدة للفورم.

---

## ٣. الزرار جوه الفورم: إرسال، أو مسح، أو عادي

أي [[<button>]] جوه فورم من غير [[type]] بيبعته. حتى لو مكتوب عليه «امسح». دوس التلاتة:

~~~react 150 دوس التلاتة App.jsx
export default function App() {
  return (
    <form
      onSubmit={e => { e.preventDefault(); console.log('الفورم اتبعت') }}
      onReset={() => console.log('الفورم اتمسح')}
    >
      <p><input name="name" placeholder="الاسم" /></p>
      <button>من غير type</button>{' '}
      <button type="reset">امسح</button>{' '}
      <button type="button" onClick={() => console.log('ضغطة وبس')}>عادي</button>
    </form>
  )
}
~~~

| [[type]] | بيعمل إيه | بتسمعه بـ |
|---|---|---|
| [[submit]] (الافتراضي) | يبعت | [[onSubmit]] على الفورم |
| [[reset]] | يرجّع القيم الأولى | [[onReset]] على الفورم |
| [[button]] | ولا حاجة لوحده | [[onClick]] عليه |

لو عملت [[<Button>]] من عندك، اكتب جواه [[type="button"]]، وخلّي اللي عايز إرسال يطلبه.

---

## ٤. الفحص على المتصفح، والكلام عليك: [[onInvalid]]

[[required]] و [[type="email"]] و [[minLength]] بيمنعوا الإرسال، و [[onSubmit]] مبتتناديش. بس الرسالة بلغة المتصفح وشكله. ابعت الفورم فاضي:

~~~react 250 ابعته فاضي App.jsx
import { useState } from 'react'

export default function App() {
  const [errors, setErrors] = useState({})

  function handleInvalid(e) {
    e.preventDefault()
    const { name, validity } = e.target
    setErrors(old => ({ ...old, [name]: validity.valueMissing ? 'الخانة دي لازمة' : 'راجع المكتوب هنا' }))
  }

  return (
    <form
      onSubmit={e => { e.preventDefault(); console.log('اتبعت') }}
      onInvalid={handleInvalid}
      onChange={e => setErrors({ ...errors, [e.target.name]: undefined })}
    >
      <p><label>الإيميل <input name="email" type="email" required /></label> {errors.email}</p>
      <p><label>الفرع <select name="branch" required><option value="">اختار</option><option>النخيل</option></select></label> {errors.branch}</p>
      <p><label>السبب <textarea name="reason" required /></label> {errors.reason}</p>
      <button>ابعت</button>
    </form>
  )
}
~~~

[[onInvalid]] بتتنادى مرة **لكل خانة غلط**، input أو select أو textarea. وفي React بتطلع لفوق، فدالة واحدة على الفورم سمعت التلاتة (في DOM العادي الحدث ده مبيطلعش). عشان كده [[setErrors]] بتاخد دالة: ٣ تحديثات ورا بعض، وكل واحد بيبني على اللي قبله.

[[preventDefault]] هنا شالت فقاعة المتصفح، وشالت معاها حاجة مفيدة: المتصفح كان بينقل الـ focus لأول خانة غلط. فلو الفورم قصير ورسالة المتصفح كفاية، سيبها له.

---

## الخلاصة

| عايز | تكتب |
|---|---|
| كل القيم وقت الإرسال | [[Object.fromEntries(new FormData(form))]] |
| الخانة توصل | [[name]] عليها |
| قيمة أولى | [[defaultValue]]، أو [[defaultChecked]] |
| ترجّع الفورم لأوله | [[form.reset()]]، أو [[<button type="reset">]] |
| زرار مش للإرسال | [[type="button"]] |
| رسالتك انت | [[onInvalid]] على الفورم |

---

## للرجوع: [[FormData]] بالتفصيل

| محتاج | تكتب |
|---|---|
| خانة واحدة | [[data.get('name')]]، ولو مش موجودة [[null]] |
| كذا قيمة بنفس الاسم (checkboxes) | [[data.getAll('days')]]. و [[Object.fromEntries]] بتسيب آخر واحدة بس |
| موجودة ولا لأ | [[data.has('first')]] |
| اللي مبيدخلش | خانة من غير [[name]]، أو [[disabled]]، أو checkbox مش متعلّم |

في TypeScript [[data.get('name')]] نوعها نص، أو ملف، أو [[null]]. لو متأكد إنها نص: [[String(data.get('name'))]].`,
          lines: [
            R`فورم، والأب بيقوله يبعت إزاي.`,
            R`[[async]] عشان نقدر نستنى الإرسال بـ [[await]].`,
            R`المتصفح ميعيدش تحميل الصفحة.`,
            R`الفورم في متغير قبل [[await]].`,
            R`كل خانة ليها [[name]] في object، وابعته واستنى.`,
            R`وصل: رجّع الخانات لأولها.`,
            R`قفلة الدالة.`,
            R`من هنا وصف اللي هيظهر على الشاشة.`,
            R`الإرسال بيتسمع على الفورم.`,
            R`المتصفح بيمنع الفاضي واللي مش إيميل.`,
            R`و ١٠ حروف على الأقل.`,
            R`زرار من غير [[type]] بيبعت.`,
            R`نهاية الفورم وكل اللي جواه.`,
            R`قفلة القوس.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** المستخدم فتح الفورم وداس «ابعت» من غير ما يلمس حاجة. إيه اللي هيتطبع في السطرين؟ (من قسم ١ وللرجوع)

~~~jsx
<form onSubmit={handleSubmit}>
  <input name="name" defaultValue="منى" />
  <input placeholder="الموبايل" defaultValue="0100" />
  <input name="branch" defaultValue="النخيل" disabled />
  <input type="checkbox" name="days" value="sat" defaultChecked />
  <input type="checkbox" name="days" value="sun" defaultChecked />
  <input type="checkbox" name="sms" />
  <button>ابعت</button>
</form>

console.log(JSON.stringify(Object.fromEntries(data)))
console.log(data.getAll('days').join(), data.has('sms'))
~~~`,
              done: R`كتبت السطرين، وجنب كل خانة ناقصة السبب.`,
              sol: R`~~~react 190 App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    console.log(JSON.stringify(Object.fromEntries(data)))
    console.log(data.getAll('days').join(), data.has('sms'))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><input name="name" defaultValue="منى" /> <input placeholder="الموبايل" defaultValue="0100" /></p>
      <p><input name="branch" defaultValue="النخيل" disabled /></p>
      <p>
        <label><input type="checkbox" name="days" value="sat" defaultChecked /> السبت</label>{' '}
        <label><input type="checkbox" name="days" value="sun" defaultChecked /> الحد</label>{' '}
        <label><input type="checkbox" name="sms" /> رسالة</label>
      </p>
      <button>ابعت</button>
    </form>
  )
}
~~~

~~~text الـ Console
{"name":"منى","days":"sun"}
sat,sun false
~~~

- الموبايل ملوش [[name]]. و [[branch]] عليها [[disabled]]. و [[sms]] مش متعلّم. التلاتة برّه.
- [[days]] موجودة مرتين، و [[Object.fromEntries]] سابت الأخيرة: المفتاح في الـ object واحد. [[getAll]] بترجّع الاتنين.
- **الغلطة الشائعة:** تفتكر إن السبت «مش متعلّم». هو متعلّم ووصل، وضاع في التحويل.` },
            { lvl: "سريع", t: R`**صلّح ٣ شكاوي:** «دوست احجز فالصفحة رجعت من الأول»، و«الموبايل بيوصل فاضي»، و«امسح بيبعت حجز فاضي بدل ما يمسح». (من قسم ١ و ٣)`,
              done: R`حجزين ورا بعض ظاهرين باسمهم ورقمهم، و«امسح» بيفضّي الخانتين ومبيزوّدش سطر.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [bookings, setBookings] = useState([])

  function handleSubmit(e) {
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setBookings([...bookings, data])
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <p><label>الاسم <input id="name" name="name" /></label></p>
        <p><label>الموبايل <input id="phone" /></label></p>
        <button id="send">احجز</button>{' '}
        <button id="clear">امسح</button>
      </form>
      <ol>
        {bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}
      </ol>
    </main>
  )
}`,
                checks: [
                  { say: R`حجزت «منى» فظهرت، والصفحة مرجعتش من الأول`, run: R`if (!$('#name') || !$('#send')) return false; await type('#name', 'منى'); await click('#send'); await wait(30); return $$('li').length === 1 && text('li').includes('منى')` },
                  { say: R`الموبايل بيظهر جنب الاسم`, run: R`if (!$('#phone') || !$('#send')) return false; await type('#name', 'منى'); await type('#phone', '0100 5'); await click('#send'); await wait(30); return $$('li').length === 1 && text('li').includes('0100 5')` },
                  { say: R`«امسح» بيفضّي الخانتين من غير ما يحجز، وقبله حجز واحد لسه مكانه`, run: R`if (!$('#clear') || !$('#phone')) return false; await type('#name', 'منى'); await click('#send'); await wait(30); await type('#name', 'كريم'); await type('#phone', '01'); await click('#clear'); await wait(30); return $('#name').value === '' && $('#phone').value === '' && $$('li').length === 1` },
                  { say: R`Enter جوه الخانة بيحجز برضه، والحجزين تحت بعض`, run: R`if (!$('#name') || !$('#send')) return false; await type('#name', 'منى'); await press('#name', 'Enter'); await wait(30); await type('#name', 'كريم'); await press('#name', 'Enter'); await wait(30); return $$('li').length === 2 && text('ol').includes('منى') && text('ol').includes('كريم')` }
                ],
                bad: [
                  { why: "امسح type=button من غير ما يعمل حاجة", code: R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function handleSubmit(e) { e.preventDefault(); setBookings([...bookings, Object.fromEntries(new FormData(e.currentTarget))]) }
  return <main><form onSubmit={handleSubmit}><input id="name" name="name" /><input id="phone" name="phone" /><button id="send">احجز</button><button id="clear" type="button">امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}` },
                  { why: "الإرسال اتنقل لـ onClick، والفورم من غير onSubmit: الصفحة بتعيد تحميل", code: R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function handleClick(e) { setBookings([...bookings, Object.fromEntries(new FormData(e.currentTarget.form))]) }
  return <main><form><input id="name" name="name" /><input id="phone" name="phone" /><button id="send" onClick={handleClick}>احجز</button><button id="clear" type="reset">امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}` },
                  { why: "الموبايل لسه من غير name", code: R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function handleSubmit(e) { e.preventDefault(); setBookings([...bookings, Object.fromEntries(new FormData(e.currentTarget))]) }
  return <main><form onSubmit={handleSubmit}><input id="name" name="name" /><input id="phone" /><button id="send">احجز</button><button id="clear" type="reset">امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}` },
                  { why: "احجز type=button و onClick: Enter مبقاش يحجز", code: R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function book(form) { setBookings([...bookings, Object.fromEntries(new FormData(form))]) }
  return <main><form onSubmit={e => e.preventDefault()}><input id="name" name="name" /><input id="phone" name="phone" /><button id="send" type="button" onClick={e => book(e.currentTarget.form)}>احجز</button><button id="clear" type="reset">امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [bookings, setBookings] = useState([])
  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    setBookings(old => [...old, { name: data.get('name'), phone: data.get('phone') }])
    e.target.reset()
  }
  return <main><form onSubmit={handleSubmit}><input id="name" name="name" /><input id="phone" name="phone" /><button id="send" type="submit">احجز</button><button id="clear" type="button" onClick={e => e.currentTarget.form.reset()}>امسح</button></form><ol>{bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}</ol></main>
}`] },
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

export default function App() {
  const [bookings, setBookings] = useState([])

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setBookings([...bookings, data])
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <p><label>الاسم <input id="name" name="name" /></label></p>
        <p><label>الموبايل <input id="phone" name="phone" /></label></p>
        <button id="send">احجز</button>{' '}
        <button id="clear" type="reset">امسح</button>
      </form>
      <ol>
        {bookings.map((b, i) => <li key={i}>{b.name}: {b.phone || 'من غير رقم'}</li>)}
      </ol>
    </main>
  )
}
~~~

- [[e.preventDefault()]] أول سطر: من غيره المتصفح بيبعت الفورم بنفسه، والـ state تروح.
- الموبايل عليه [[id]] ومن غير [[name]]. الـ [[id]] للـ label والـ CSS، والـ [[name]] للبيانات.
- «امسح» كان زرار إرسال زي أخوه. [[type="reset"]] بيخلّي المتصفح يمسح، ومن غير ولا سطر JavaScript.
- **الغلطة:** تنقل الحجز لـ [[onClick]] وتسيب الفورم من غير [[onSubmit]]: الصفحة لسه بتعيد تحميل.` },
            { lvl: "تطبيق", t: R`**استبيان بعد الزيارة:** فورم uncontrolled فيه: رأيك (textarea، [[name="note"]])، و ٣ checkboxes اسمهم [[liked]] (قيمهم: النضافة، والدقة، والمعاملة). لما يتبعت، اكتب تحته في [[#out]] اللي عجبه كله مفصول بـ «، »، أو «ولا حاجة»، وبعده رأيه. والفورم يفضى. (من قسم ١ وللرجوع)`,
              done: R`اخترت اتنين فالاتنين ظهروا، والكتابة مبترسمش [[App]] ولا مرة.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useState } from 'react'

const options = ['النضافة', 'الدقة', 'المعاملة']

export default function App() {
  const [answer, setAnswer] = useState(null)

  return (
    <main>
      <form>
        <button>ابعت</button>
      </form>
      {answer !== null && <p id="out">عجبه: …</p>}
    </main>
  )
}`,
                checks: [
                  { say: R`٣ checkboxes باسم [[liked]]، وكل واحد عنده label، و textarea باسم [[note]]`, run: R`const all = $$('input[type=checkbox][name=liked]'); return all.length === 3 && all.every(c => c.labels.length > 0 && c.labels[0].textContent.trim() !== '') && !!$('textarea[name=note]')` },
                  { say: R`علّمت الأولى والتالتة وكتبت رأيك: ظهروا «النضافة، المعاملة» والرأي، والتانية لأ`, run: R`const all = $$('input[name=liked]'); if (all.length < 3 || !$('textarea')) return false; await click(all[0]); await click(all[2]); await type('textarea', 'شكرًا ليكم'); await click('button'); await wait(30); const t = $('#out') ? text('#out') : ''; return /النضافة\s*،\s*المعاملة/.test(t) && !t.includes('الدقة') && t.includes('شكرًا ليكم')` },
                  { say: R`من غير ولا اختيار: «ولا حاجة»`, run: R`if (!$('textarea')) return false; await type('textarea', 'عادي'); await click('button'); await wait(30); return !!$('#out') && text('#out').includes('ولا حاجة') && text('#out').includes('عادي')` },
                  { say: R`بعد الإرسال الفورم فاضي ومفيش حاجة متعلّمة`, run: R`const all = $$('input[name=liked]'); if (all.length < 3 || !$('textarea')) return false; await click(all[1]); await type('textarea', 'تمام'); await click('button'); await wait(30); return !!$('#out') && $('textarea').value === '' && $$('input[name=liked]').every(c => !c.checked)` },
                  { say: R`الكتابة والاختيار من غير ولا رسمة لـ [[App]]`, run: R`const all = $$('input[name=liked]'); if (all.length < 3 || !$('textarea')) return false; const before = renders('App'); await type('textarea', 'كلام'); await click(all[0]); return renders('App') === before` }
                ],
                bad: [
                  { why: "join من غير الفاصلة: الكلمتين لازقين", code: R`import { useState } from 'react'

const options = ['النضافة', 'الدقة', 'المعاملة']

export default function App() {
  const [answer, setAnswer] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setAnswer({ liked: data.getAll('liked'), note: data.get('note') })
    form.reset()
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <p>
          {options.map(o => (
            <label key={o}><input type="checkbox" name="liked" value={o} /> {o} </label>
          ))}
        </p>
        <p><label>رأيك <textarea name="note" /></label></p>
        <button>ابعت</button>
      </form>
      {answer !== null && <p id="out">عجبه: {answer.liked.join('') || 'ولا حاجة'}. {answer.note}</p>}
    </main>
  )
}` },
                  { why: "Object.fromEntries: آخر اختيار بس اللي بيوصل", code: R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [answer, setAnswer] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setAnswer(Object.fromEntries(new FormData(e.currentTarget))); e.currentTarget.reset() }
  return <main><form onSubmit={handleSubmit}>{options.map(o => <label key={o}><input type="checkbox" name="liked" value={o} /> {o}</label>)}<textarea name="note" /><button>ابعت</button></form>{answer !== null && <p id="out">عجبه: {answer.liked ?? 'ولا حاجة'}. {answer.note}</p>}</main>
}` },
                  { why: "من غير value: كلهم بيوصلوا on", code: R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [answer, setAnswer] = useState(null)
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setAnswer({ liked: d.getAll('liked'), note: d.get('note') }); e.currentTarget.reset() }
  return <main><form onSubmit={handleSubmit}>{options.map(o => <label key={o}><input type="checkbox" name="liked" /> {o}</label>)}<textarea name="note" /><button>ابعت</button></form>{answer !== null && <p id="out">عجبه: {answer.liked.join('، ') || 'ولا حاجة'}. {answer.note}</p>}</main>
}` },
                  { why: "الملحوظة state: رسمة مع كل حرف", code: R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [answer, setAnswer] = useState(null)
  const [note, setNote] = useState('')
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setAnswer({ liked: d.getAll('liked'), note }); setNote(''); e.currentTarget.reset() }
  return <main><form onSubmit={handleSubmit}>{options.map(o => <label key={o}><input type="checkbox" name="liked" value={o} /> {o}</label>)}<textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><button>ابعت</button></form>{answer !== null && <p id="out">عجبه: {answer.liked.join('، ') || 'ولا حاجة'}. {answer.note}</p>}</main>
}` },
                  { why: "array فاضية بتتحسب آه: «ولا حاجة» مبتظهرش", code: R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [answer, setAnswer] = useState(null)
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setAnswer({ liked: d.getAll('liked'), note: d.get('note') }); e.currentTarget.reset() }
  return <main><form onSubmit={handleSubmit}>{options.map(o => <label key={o}><input type="checkbox" name="liked" value={o} /> {o}</label>)}<textarea name="note" /><button>ابعت</button></form>{answer !== null && <p id="out">عجبه: {answer.liked ? answer.liked.join('، ') : 'ولا حاجة'}. {answer.note}</p>}</main>
}` }
                ],
                also: [R`import { useState } from 'react'
const options = ['النضافة', 'الدقة', 'المعاملة']
export default function App() {
  const [line, setLine] = useState(null)
  return (
    <main>
      <form onSubmit={e => {
        e.preventDefault()
        const form = e.currentTarget, data = new FormData(form), picked = data.getAll('liked')
        setLine('عجبه: ' + (picked.length === 0 ? 'ولا حاجة' : picked.join('، ')) + ' / ' + data.get('note'))
        form.reset()
      }}>
        {options.map((o, i) => <p key={o}><input id={'o' + i} type="checkbox" name="liked" value={o} /><label htmlFor={'o' + i}>{o}</label></p>)}
        <textarea name="note" />
        <button type="submit">ابعت</button>
      </form>
      {line && <p id="out">{line}</p>}
    </main>
  )
}`] },
              sol: R`~~~react 260 App.jsx
import { useState } from 'react'

const options = ['النضافة', 'الدقة', 'المعاملة']

export default function App() {
  const [answer, setAnswer] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setAnswer({ liked: data.getAll('liked'), note: data.get('note') })
    form.reset()
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <p>
          {options.map(o => (
            <label key={o}><input type="checkbox" name="liked" value={o} /> {o} </label>
          ))}
        </p>
        <p><label>رأيك <textarea name="note" /></label></p>
        <button>ابعت</button>
      </form>
      {answer !== null && <p id="out">عجبه: {answer.liked.join('، ') || 'ولا حاجة'}. {answer.note}</p>}
    </main>
  )
}
~~~

- الـ state هنا للإجابة **بعد** الإرسال، مش للخانات.
- [[getAll('liked')]] بترجّع array بكل المتعلّم. [[Object.fromEntries]] كانت هتسيب آخر واحد بس.
- [[value={o}]] على كل checkbox. من غيرها كلهم بيوصلوا [["on"]].
- مفيش اختيار يعني array فاضية، ودي بتتحسب «آه». [[join]] عليها بترجّع نص فاضي، والفاضي «لأ»، فـ [[||]] بتكمّل بـ «ولا حاجة».` },
            { lvl: "تطبيق", t: R`**السيرفر بطيء، وبيغلط:** [[sendNote]] بتاخد ٣٠٠ms، وبترفض أول مرة. الشاشة بتقول «جرّب تاني» حتى لما الملحوظة توصل، والخانة مبتفضاش، وضغطتين ورا بعض بيبعتوا مرتين. صلّح التلاتة، ولو الإرسال فشل فعلًا الكلام ميضيعش. (من قسم ١، ودرس «try و catch و finally» في كورس JavaScript)`,
              done: R`أول إرسال: رسالة والكلام مكانه. التاني: «وصلت» والخانة فاضية. والزرار مقفول طول ما بيبعت.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'
import { sendNote } from './server'

export default function App() {
  const [message, setMessage] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const note = new FormData(e.currentTarget).get('note')
    try {
      await sendNote(note)
      e.currentTarget.reset()
      setMessage('وصلت')
    } catch {
      setMessage('النت قطع. جرّب تاني')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>ملحوظة <textarea name="note" required /></label></p>
      <button>ابعت</button>
      <p role="status">{message}</p>
    </form>
  )
}
//// server.js
export const inbox = []
export let calls = 0

export function sendNote(note) {
  calls += 1
  const isFirst = calls === 1
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isFirst) return reject(new Error('offline'))
      inbox.push(note)
      resolve()
    }, 300)
  })
}`,
                checks: [
                  { say: R`أول إرسال فشل: «جرّب تاني»، والكلام لسه في الخانة`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); if (!$('textarea')) return false; await type('textarea', 'حساسية بنج'); await click('button'); return await until(() => ar(text('[role=status]')).includes('جرب تاني')) && $('textarea').value === 'حساسية بنج'` },
                  { say: R`التاني وصل: «وصلت»، والخانة فضيت، والكلام عند السيرفر`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); if (!$('textarea')) return false; await type('textarea', 'حساسية بنج'); await click('button'); await until(() => ar(text('[role=status]')).includes('جرب تاني')); await click('button'); const ok = await until(() => text('[role=status]').includes('وصلت')); await wait(30); return ok && $('textarea').value === '' && exports('server').inbox.join() === 'حساسية بنج'` },
                  { say: R`٣ ضغطات ورا بعض: إرسال واحد، والزرار بيرجع يشتغل بعده`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); if (!$('textarea')) return false; await type('textarea', 'كلام'); await click('button'); await click('button'); await click('button'); if (exports('server').calls !== 1) return false; await until(() => ar(text('[role=status]')).includes('جرب تاني')); await wait(30); return !!$('button') && !$('button').matches(':disabled')` },
                  { say: R`بعد إرسال نجح مفيش «جرّب تاني»، والملحوظة عند السيرفر مرة واحدة`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); if (!$('textarea')) return false; await type('textarea', 'كلام'); await click('button'); await until(() => ar(text('[role=status]')).includes('جرب تاني')); await click('button'); await wait(450); return !ar(text('[role=status]')).includes('جرب') && exports('server').inbox.length === 1 && errors('event').length === 0` }
                ],
                bad: [
                  { why: "reset قبل await: الفشل بيضيّع الكلام", code: R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget, note = new FormData(form).get('note')
    form.reset()
    setIsSending(true)
    try { await sendNote(note); setMessage('وصلت') } catch { setMessage('النت قطع. جرّب تاني') }
    setIsSending(false)
  }
  return <form onSubmit={handleSubmit}><textarea name="note" /><button disabled={isSending}>ابعت</button><p role="status">{message}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }` },
                  { why: "الفورم اتحفظ، والزرار مفتوح: ٣ إرسالات", code: R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [message, setMessage] = useState('')
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    try { await sendNote(new FormData(form).get('note')); form.reset(); setMessage('وصلت') } catch { setMessage('النت قطع. جرّب تاني') }
  }
  return <form onSubmit={handleSubmit}><textarea name="note" /><button>ابعت</button><p role="status">{message}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }` },
                  { why: "الزرار بيرجع يشتغل بعد النجاح بس: بعد الفشل بيفضل مقفول", code: R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setIsSending(true)
    try { await sendNote(new FormData(form).get('note')); form.reset(); setMessage('وصلت'); setIsSending(false) } catch { setMessage('النت قطع. جرّب تاني') }
  }
  return <form onSubmit={handleSubmit}><textarea name="note" /><button disabled={isSending}>ابعت</button><p role="status">{message}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }` },
                  { why: "disabled على الـ textarea قبل ما القيمة تتقري: بيوصل null", code: R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setIsSending(true)
    await null
    try { await sendNote(new FormData(form).get('note')); form.reset(); setMessage('وصلت') } catch { setMessage('النت قطع. جرّب تاني') }
    setIsSending(false)
  }
  return <form onSubmit={handleSubmit}><textarea name="note" disabled={isSending} /><button disabled={isSending}>ابعت</button><p role="status">{message}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }` }
                ],
                also: [R`import { useState } from 'react'
import { sendNote } from './server'

export default function App() {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const note = new FormData(form).get('note')
    setIsSending(true)
    try {
      await sendNote(note)
      form.reset()
      setMessage('وصلت')
    } catch {
      setMessage('النت قطع. جرب تاني')
    }
    setIsSending(false)
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>ملحوظة <textarea name="note" required /></label></p>
      <button disabled={isSending}>{isSending ? 'بنبعت…' : 'ابعت'}</button>
      <p role="status">{message}</p>
    </form>
  )
}
//// server.js
export const inbox = []
export let calls = 0

export function sendNote(note) {
  calls += 1
  const isFirst = calls === 1
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isFirst) return reject(new Error('offline'))
      inbox.push(note)
      resolve()
    }, 300)
  })
}`, R`import { useState } from 'react'
import { sendNote } from './server'
export default function App() {
  const [status, setStatus] = useState('idle')
  async function handleSubmit(e) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.target, note = new FormData(form).get('note')
    setStatus('sending')
    try { await sendNote(note); setStatus('sent'); form.reset() } catch { setStatus('failed') }
  }
  const words = { idle: '', sending: 'بنبعت…', sent: 'وصلت', failed: 'النت قطع. جرّب تاني' }
  return <form onSubmit={handleSubmit}><textarea name="note" readOnly={status === 'sending'} /><button>ابعت</button><p role="status">{words[status]}</p></form>
}
//// server.js
export const inbox = []
export let calls = 0
export function sendNote(note) { calls += 1; const isFirst = calls === 1; return new Promise((resolve, reject) => { setTimeout(() => { if (isFirst) return reject(new Error('offline')); inbox.push(note); resolve() }, 300) }) }`] },
              sol: R`~~~react 180 App.jsx
import { useState } from 'react'
import { sendNote } from './server'

export default function App() {
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const note = new FormData(form).get('note')
    setIsSending(true)
    setMessage('')
    try {
      await sendNote(note)
      form.reset()
      setMessage('وصلت')
    } catch {
      setMessage('النت قطع. جرّب تاني')
    }
    setIsSending(false)
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>ملحوظة <textarea name="note" required /></label></p>
      <button disabled={isSending}>{isSending ? 'بنبعت…' : 'ابعت'}</button>
      <p role="status">{message}</p>
    </form>
  )
}
//// server.js
export const inbox = []
export let calls = 0

export function sendNote(note) {
  calls += 1
  const isFirst = calls === 1
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isFirst) return reject(new Error('offline'))
      inbox.push(note)
      resolve()
    }, 300)
  })
}
~~~

- الباج الأصلي أخبث من شكله: الإرسال **نجح**، وبعده [[e.currentTarget.reset()]] رمت TypeError، والـ [[catch]] بلعه وقال «جرّب تاني». فالمستخدم بعت نفس الملحوظة تاني.
- [[form.reset()]] بعد [[await]]: لو فشل، السطر مبيتنفذش والكلام بيفضل.
- [[setIsSending(false)]] برّه [[try]]، فالزرار بيرجع في الحالتين. و [[setMessage('')]] مع كل محاولة، من غيرها «النت قطع» بتفضل جنب «بنبعت…».
- [[disabled]] على الزرار بيوقف Enter كمان: المتصفح مبيبعتش بزرار مقفول.` },
            { lvl: "تحدي", t: R`**ارجع لآخر حفظ:** إعدادات الفرع بتبدأ من [[saved]]. «احفظ» بيحدّث [[saved]] (والسطر اللي تحت)، و«ارجع للمحفوظ» بيرجّع الخانات **لآخر حفظ**، مش لأول مرة. من غير [[value]] ولا [[onChange]]، ومن غير state للخانات. وكل رجوع يكتب «رجعت» في الـ Console. (من قسم ٢ و ٣)`,
              done: R`غيّرت وحفظت، وغيّرت تاني ورجعت: طلع اللي اتحفظ، مش القيمة الأصلية.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })

  return (
    <form>
      <p><label>تليفون الفرع <input id="phone" name="phone" type="tel" /></label></p>
      <p><label><input id="sms" type="checkbox" name="sms" /> رسالة قبل الدور</label></p>
      <button id="save">احفظ</button>{' '}
      <button id="back">ارجع للمحفوظ</button>
      <p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p>
    </form>
  )
}`,
                checks: [
                  { say: R`الخانتين بيبدأوا من المحفوظ، وبيتغيروا عادي`, run: R`if (!$('#phone') || !$('#sms')) return false; const first = $('#phone').value === '0100 000 0009' && $('#sms').checked; await type('#phone', '0111'); await click('#sms'); return first && $('#phone').value === '0111' && !$('#sms').checked` },
                  { say: R`«احفظ» بيحدّث السطر، بالعلامة ومن غيرها، والمكتوب بيفضل في الخانة`, run: R`if (!$('#phone') || !$('#save') || !$('#out')) return false; await type('#phone', '0111'); await click('#save'); await wait(30); if (!text('#out').includes('برسالة')) return false; await type('#phone', '0111 1'); await click('#sms'); await click('#save'); await wait(30); return text('#out').includes('0111 1') && text('#out').includes('من غير رسالة') && $('#phone').value === '0111 1' && !$('#sms').checked` },
                  { say: R`غيّرت من غير حفظ ورجعت: الأصل. و«رجعت» في الـ Console`, run: R`if (!$('#phone') || !$('#back')) return false; await type('#phone', '0122'); await click('#sms'); await click('#back'); await wait(30); return $('#phone').value === '0100 000 0009' && $('#sms').checked && logs().filter(l => l.includes('رجعت')).length === 1 && text('#out').includes('0100 000 0009')` },
                  { say: R`حفظت، وغيّرت، ورجعت: **آخر حفظ**`, run: R`if (!$('#phone') || !$('#save') || !$('#back')) return false; await type('#phone', '0111 1'); await click('#sms'); await click('#save'); await wait(30); await type('#phone', '0122'); await click('#sms'); await click('#back'); await wait(30); return $('#phone').value === '0111 1' && !$('#sms').checked` },
                  { say: R`الكتابة من غير ولا رسمة، والـ Console من غير أحمر`, run: R`if (!$('#phone') || $('#phone').value === '') return false; const before = renders('App'); await type('#phone', '0155'); return renders('App') === before && logs('error').length === 0` }
                ],
                bad: [
                  { why: "القيمة الأولى مكتوبة بالإيد: الرجوع لأول مرة، مش لآخر حفظ", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setSaved({ phone: d.get('phone'), sms: d.has('sms') }) }
  return <form onSubmit={handleSubmit} onReset={() => console.log('رجعت')}><input id="phone" name="phone" defaultValue="0100 000 0009" /><input id="sms" type="checkbox" name="sms" defaultChecked /><button id="save">احفظ</button><button id="back" type="reset">ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}` },
                  { why: "d.get('sms') بترجّع on أو null، و fromEntries بتسيبها ناقصة: القراية صح والـ checkbox من غير defaultChecked", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  function handleSubmit(e) { e.preventDefault(); setSaved(Object.fromEntries(new FormData(e.currentTarget))) }
  return <form onSubmit={handleSubmit} onReset={() => console.log('رجعت')}><input id="phone" name="phone" defaultValue={saved.phone} /><input id="sms" type="checkbox" name="sms" /><button id="save">احفظ</button><button id="back" type="reset">ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}` },
                  { why: "controlled: شغال، وبيرسم مع كل حرف", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  const [form, setForm] = useState(saved)
  return <form onSubmit={e => { e.preventDefault(); setSaved(form) }}><input id="phone" name="phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /><input id="sms" type="checkbox" checked={form.sms} onChange={e => setForm({ ...form, sms: e.target.checked })} /><button id="save">احفظ</button><button id="back" type="button" onClick={() => { console.log('رجعت'); setForm(saved) }}>ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}` },
                  { why: "«ارجع» من غير type: بيحفظ بدل ما يرجّع", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  function handleSubmit(e) { e.preventDefault(); const d = new FormData(e.currentTarget); setSaved({ phone: d.get('phone'), sms: d.has('sms') }) }
  return <form onSubmit={handleSubmit}><input id="phone" name="phone" defaultValue={saved.phone} /><input id="sms" type="checkbox" name="sms" defaultChecked={saved.sms} /><button id="save">احفظ</button><button id="back" onClick={() => console.log('رجعت')}>ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })
  const save = e => { e.preventDefault(); const f = e.target; setSaved({ phone: f.phone.value, sms: f.sms.checked }) }
  return <form onSubmit={save}><input id="phone" name="phone" defaultValue={saved.phone} /><input id="sms" type="checkbox" name="sms" defaultChecked={saved.sms} /><button id="save" type="submit">احفظ</button><button id="back" type="button" onClick={e => { e.currentTarget.form.reset(); console.log('رجعت') }}>ارجع للمحفوظ</button><p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p></form>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

export default function App() {
  const [saved, setSaved] = useState({ phone: '0100 000 0009', sms: true })

  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setSaved({ phone: data.get('phone'), sms: data.has('sms') })
  }

  return (
    <form onSubmit={handleSubmit} onReset={() => console.log('رجعت')}>
      <p><label>تليفون الفرع <input id="phone" name="phone" type="tel" defaultValue={saved.phone} /></label></p>
      <p><label><input id="sms" type="checkbox" name="sms" defaultChecked={saved.sms} /> رسالة قبل الدور</label></p>
      <button id="save">احفظ</button>{' '}
      <button id="back" type="reset">ارجع للمحفوظ</button>
      <p id="out">{saved.phone}، {saved.sms ? 'برسالة' : 'من غير رسالة'}</p>
    </form>
  )
}
~~~

- الحفظ غيّر [[saved]]، فـ [[defaultValue]] اتغيرت. الخانة سابت كلام المستخدم مكانه، ونقطة الرجوع اتحركت. ده اللي «ارجع» محتاجه بالظبط.
- الـ checkbox المقفول مبيوصلش، فـ [[data.has('sms')]] بترجّع آه أو لأ من غير حسابات.
- كل ده بـ state واحدة، وهي المحفوظ. الخانات عند المتصفح.` }
          ],
          sol: R`من غير [[name]] الملحوظة اختفت من الـ object، والخانة شكلها سليم على الشاشة. و«عادي» من غير [[type="button"]] طبع سطرين: «ضغطة وبس» وبعدها «الفورم اتبعت»، لأنه بقى زرار إرسال.`,
          ref: [{ t: "React: Reading the input values when submitting a form", url: "https://react.dev/reference/react-dom/components/input#reading-the-input-values-when-submitting-a-form" }, { t: "React: <form>, submission with an event handler", url: "https://react.dev/reference/react-dom/components/form#handle-form-submission-with-an-event-handler" }, { t: "React: Common props (onReset)", url: "https://react.dev/reference/react-dom/components/common" }, { t: "MDN: FormData", url: "https://developer.mozilla.org/en-US/docs/Web/API/FormData" }]
        },
        {
          cmd: "controlled ولا uncontrolled؟",
          title: "الفرق بين controlled و uncontrolled components، وتختار إمتى؟",
          learn: R`تسأل سؤال واحد قدام كل خانة: الشاشة محتاجة القيمة إمتى؟ وتخلط الطريقتين في فورم واحد عن قصد، وتصفّر كل نوع بطريقته، وتتعامل مع خانة الملف.`,
          out: R`فورم فيه خانة بتعدّ حروفها، والباقي من غير ولا رسمة، وبيفضى كله بزرار واحد.`,
          pre: [{ to: "react/controlled input", why: R`الطريقة الأولى` }, { to: "react/uncontrolled و FormData", why: R`الطريقة التانية` }, { to: "react/reconciliation", why: R`[[key]] جديدة بتعمل عنصر جديد` }],
          desc: R`Controlled يعني قيمة الخانة في الـ state، و React بتكتبها. Uncontrolled يعني المتصفح ماسكها، وانت بتقراها لما تحتاجها. الاتنين صح، والاختيار لكل خانة لوحدها. الدرس ده بيقارنهم على نفس الشغلانة: التصفير، وعدد الرسمات، والملفات. وده كمان سؤال مقابلات ثابت.`,
          example: R`<input name="phone" defaultValue={saved.phone} />
<textarea name="note" value={note} onChange={e => setNote(e.target.value)} />
<input name="photo" type="file" />`,
          try: R`في صندوق قسم ٣ امسح [[setNote('')]] من [[handleSubmit]]، واكتب ملحوظة واحجز: إيه اللي فضي وإيه اللي فضل؟`,
          flag: "script",
          deep: {
            why: R`السؤال بيبان إنه عن الأداء، وهو عن مكان الحقيقة: لو القيمة في مكانين، حد فيهم هيبقى قديم.`,
            how: R`خانة ليها [[value]]: React بتكتب الـ state جواها مع كل رسمة. وخانة من غيرها: React بتبدأها بـ [[defaultValue]]، ومبتكتبش فوق اللي المستخدم كتبه. فالسؤال «مين ماسك القيمة» جوابه بيبان في الـ JSX من غير ما تشغّل حاجة: [[value]] يعني انت، و [[name]] لوحده يعني المتصفح.`,
            when: R`في المقابلة ابدأ بالسؤال «الشاشة محتاجة القيمة إمتى؟»، وبعده مثال لكل ناحية، وبعده خانة الملف. لو سألوك «ليه react-hook-form رسماتها أقل؟»: لأن خاناتها uncontrolled في الأصل.`,
            mistakes: R`«uncontrolled غلط» أو «controlled بطيء دايمًا»: الجملتين غلط (قسم ١ و ٢). ونسخة من [[defaultValue]] مستني تتحرك لوحدها (المشكلة). وخانة ملف بـ [[value]] من الـ state (قسم ٤).`
          },
          teach: R`## المشكلة: زرار «صفّر» سمّع في خانة، وساب التانية

الأب عنده زرار بيفضّي كل حاجة. اكتب أي اسم في التلات خانات، ودوس «صفّر»:

~~~react 220 اكتب في التلاتة وصفّر App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('سلمى')
  const [first, setFirst] = useState('سلمى')
  const [round, setRound] = useState(0)

  function reset() {
    setName('')
    setFirst('')
    setRound(round + 1)
  }

  return (
    <main>
      <p><label>controlled <input value={name} onChange={e => setName(e.target.value)} /></label></p>
      <p><label>uncontrolled <input defaultValue={first} /></label></p>
      <p><label>uncontrolled و key <input key={round} defaultValue={first} /></label></p>
      <button onClick={reset}>صفّر</button>
    </main>
  )
}
~~~

الأولى فضيت، والتالتة فضيت، والتانية **لسه فيها كلامك**. الـ state الأولانية هي الخانة نفسها. أما [[defaultValue]] فقيمة أولى، والخانة التانية عدّت المرحلة دي. التالتة اتصفّرت لأن [[key]] جديدة يعني خانة جديدة، والجديدة بتبدأ من [[defaultValue]].

---

## ١. السؤال: الشاشة محتاجة القيمة إمتى؟

| الشاشة محتاجاها | مثال | اختار |
|---|---|---|
| **مع كل حرف** | عدّاد حروف، بحث بيفلتر، زرار بيفتح لما تكمّل | controlled |
| **وخانة بتغيّر خانة** | الفرع بيحدد الدكاترة | controlled للي بيأثر |
| **وقت الإرسال بس** | تواصل، دخول، إعدادات | uncontrolled |
| **ملف** | صورة الأشعة | uncontrolled، وملوش غيره |

الطريقة صفة **للخانة**، مش للفورم. اسأل عن كل خانة لوحدها.

---

## ٢. التمن: ١٠ حروف بكام رسمة؟

تحت فيه طريقة تالتة: خانة controlled، بس الـ state بتاعتها في component صغير لوحدها. اكتب ١٠ حروف في كل واحدة وراقب مين بيترسم:

~~~react 210 ١٠ حروف في كل خانة App.jsx
import { useState } from 'react'

const names = Array.from({ length: 200 }, (_, i) => 'حجز ' + (i + 1))

function NoteField() {
  const [note, setNote] = useState('')
  console.log('رسمة: NoteField')
  return <input placeholder="في component لوحدها" value={note} onChange={e => setNote(e.target.value)} />
}

export default function App() {
  const [note, setNote] = useState('')
  console.log('رسمة: App والـ 200 سطر')
  return (
    <main>
      <p><input placeholder="controlled في App" value={note} onChange={e => setNote(e.target.value)} /></p>
      <p><NoteField /></p>
      <p><input placeholder="uncontrolled" name="note" /></p>
      <details><summary>الحجوزات</summary>{names.map(n => <p key={n}>{n}</p>)}</details>
    </main>
  )
}
~~~

| الخانة | رسمات لـ ١٠ حروف | اللي بيترسم |
|---|---|---|
| controlled في [[App]] | 10 | الشاشة كلها |
| controlled في component صغير | 10 | الخانة بس |
| uncontrolled | 0 | ولا حاجة |

الخانة الأولى بتطبع سطر [[NoteField]] كمان مع كل حرف: الابن بيترسم مع أبوه.

في فورم عادي، العشر رسمات دول محدش بيحس بيهم. التمن بيبان لما الـ state تكون فوق شاشة تقيلة، وساعتها **انقل الـ state لتحت** قبل ما تغيّر الطريقة.

---

## ٣. الاتنين في نفس الفورم

الملحوظة ليها عدّاد، فهي controlled. الاسم والموبايل محدش محتاجهم قبل الإرسال، فسيبهم للمتصفح:

~~~react 270 املا واحجز App.jsx
import { useState } from 'react'

const MAX = 40

export default function App() {
  const [note, setNote] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    console.log(JSON.stringify(Object.fromEntries(new FormData(form))))
    form.reset()
    setNote('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" required /></label></p>
      <p><label>الموبايل <input name="phone" type="tel" /></label></p>
      <p><label>ملحوظة <textarea name="note" value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>{note.length} من {MAX}</p>
      <button disabled={note.length > MAX}>احجز</button>
    </form>
  )
}
~~~

~~~text الـ Console
{"name":"كريم","phone":"0100",
"note":"تليفون الصبح"}
~~~

- الخانة الـ controlled اللي ليها [[name]] بتوصل في [[FormData]] زي أخواتها: القيمة في الـ DOM برضه.
- **التصفير نصين:** [[form.reset()]] للي عند المتصفح، و [[setNote('')]] للي عندك. انسى واحد، ونص الفورم هيفضل مليان.
- اللي ممنوع هو الخلط على **نفس الخانة**: [[value]] و [[defaultValue]] سوا، أو تبدأ من غير قيمة وبعدين تاخد واحدة.

---

## ٤. الملف: uncontrolled وبس

اختار أي صورة، وبعدها دوس «شيله»:

~~~react 200 اختار ملف وشيله App.jsx
import { useState } from 'react'

export default function App() {
  const [file, setFile] = useState(null)
  return (
    <form onReset={() => setFile(null)}>
      <p><label>الأشعة <input type="file" name="photo" onChange={e => {
        console.log(e.target.value)
        setFile(e.target.files[0] ?? null)
      }} /></label></p>
      <p>{file ? file.name + '، ' + Math.ceil(file.size / 1024) + 'KB' : 'مفيش ملف'}</p>
      <button type="reset">شيله</button>
    </form>
  )
}
~~~

~~~text الـ Console
C:\fakepath\xray.png
~~~

[[e.target.value]] مسار مزيّف: المتصفح مش هيقول للموقع الملف فين على جهازك. الملف نفسه في [[e.target.files]]. ومحدش يقدر يكتب فيها مسار من الكود (إلا إنه يفضّيها)، لأن موقع يكتب المسار ويبعت الفورم هيسرق ملفات. لو كتبت [[value={file.name}]]:

~~~text الـ Console
Failed to set the 'value'
property on 'HTMLInputElement':
This input element accepts a
filename, which may only be
programmatically set to
the empty string.
~~~

الـ state هنا **نسخة للعرض**، والخانة هي الأصل. عشان كده [[onReset]] بتفضّي النسخة كمان.

---

## الخلاصة

| | controlled | uncontrolled |
|---|---|---|
| **القيمة عند** | الـ state | المتصفح |
| **القيمة الأولى** | [[useState('سلمى')]] | [[defaultValue]] |
| **القراية** | المتغير، في أي وقت | [[FormData]] وقت الإرسال |
| **التصفير** | [[setName('')]] | [[form.reset()]] أو [[key]] جديدة |
| **١٠ حروف** | ١٠ رسمات | صفر |

القراية من خانة uncontrolled قبل الإرسال ليها أداة اسمها ref، ودرسها «useRef».`,
          lines: [
            R`uncontrolled: بتبدأ بالمحفوظ، وبتتقري وقت الإرسال.`,
            R`controlled عشان الشاشة بتعدّ حروفها، و [[name]] بيوصّلها مع الباقي.`,
            R`الملف: المستخدم بيختاره، والكود ميقدرش يكتب مساره.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اختار وقول ليه:** ٧ خانات. جنب كل واحدة اكتب controlled أو uncontrolled، وجملة سبب. (من قسم ١ و ٤)

1. إيميل وباسورد في صفحة دخول.
2. خانة بحث فوق جدول الحجوزات، والجدول بيتفلتر وانت بتكتب.
3. باسورد جديد، وتحته شريط «ضعيف، متوسط، قوي».
4. صورة البطاقة.
5. ٩ خانات بيانات العيادة، وزرار «احفظ».
6. كود خصم، وزرار «طبّق» مقفول لحد ما يبقى ٦ حروف.
7. «سبب الإلغاء»، والسبب بيتبعت مع زرار «الغي الحجز».`,
              done: R`كل خانة جنبها سبب بيقول الشاشة محتاجة القيمة إمتى.`,
              sol: R`| الخانة | الاختيار | الشاشة محتاجاها إمتى |
|---|---|---|
| 1 | uncontrolled | وقت الإرسال بس |
| 2 | controlled | مع كل حرف: الجدول بيتغير |
| 3 | controlled | مع كل حرف: الشريط |
| 4 | uncontrolled | ملف، وملوش غيره |
| 5 | uncontrolled | وقت «احفظ»، والقيم الأولى بـ [[defaultValue]] |
| 6 | controlled | مع كل حرف: الزرار |
| 7 | uncontrolled | وقت الضغطة |

- في 1 الـ controlled شغال برضه، ومش غلط. بس هتكتب state و [[onChange]] لقيم محدش بيبص عليها.
- في 6 ممكن تستغنى عن الـ state بـ [[minLength={6}]]، والمتصفح يمنع الإرسال. الفرق إن الزرار هيفضل مفتوح.
- **الغلطة:** تختار للفورم كله. في 5 لو خانة واحدة بقى ليها عدّاد، هي لوحدها اللي بتبقى controlled.` },
            { lvl: "تطبيق", t: R`**خانة واحدة بس تستاهل state:** الفورم ده كله controlled، وكل حرف في أي خانة بيرسم [[App]]. الشاشة محتاجة عدد حروف الملحوظة بس. خلّي الباقي عند المتصفح، والإرسال يفضّي **الأربعة**. (من قسم ٣)`,
              done: R`الكتابة في الاسم والموبايل والفرع من غير رسمات، والعدّاد شغال، وبعد «احجز» الأربعة رجعوا لأولهم والعدّاد 0.`,
              work: { react: true, h: 300, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [form, setForm] = useState({ name: '', phone: '', branch: 'النخيل', note: '' })
  const [last, setLast] = useState(null)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    setLast(form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" value={form.name} onChange={handleChange} /></label></p>
      <p><label>الموبايل <input name="phone" value={form.phone} onChange={handleChange} /></label></p>
      <p><label>الفرع <input name="branch" value={form.branch} onChange={handleChange} /></label></p>
      <p><label>ملحوظة <textarea name="note" value={form.note} onChange={handleChange} /></label></p>
      <p id="count">{form.note.length} حرف</p>
      <button>احجز</button>
      {last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}
    </form>
  )
}`,
                checks: [
                  { say: R`الكتابة في الاسم والموبايل والفرع من غير ولا رسمة لـ [[App]]، وبعد الحجز كمان`, run: R`const all = ['name', 'phone', 'branch'].map(n => $('[name=' + n + ']')); if (all.some(x => !x)) return false; const before = renders('App'); for (const x of all) await type(x, 'سلمى'); if (renders('App') !== before || !all.every(x => x.value === 'سلمى')) return false; await click('button'); await wait(20); const after = renders('App'); await type('[name=name]', 'كريم'); return renders('App') === after` },
                  { say: R`العدّاد بيمشي مع الملحوظة، والمسافة حرف`, run: R`if (!$('[name=note]') || !$('#count')) return false; const n = k => new RegExp('(^|\\D)' + k + '(\\D|$)').test(text('#count')); const first = n(0); await type('[name=note]', 'بعد 5'); const five = n(5) && $('[name=note]').value === 'بعد 5'; await type('[name=note]', 'لأ '); return first && five && n(3)` },
                  { say: R`«احجز» بيوصّل الأربعة`, run: R`if (!$('[name=name]') || !$('[name=note]')) return false; await type('[name=name]', 'منى'); await type('[name=phone]', '0100'); await type('[name=branch]', 'الميدان'); await type('[name=note]', 'الصبح'); await click('button'); await wait(30); const t = $('#last') ? text('#last') : ''; return ['منى', '0100', 'الميدان', 'الصبح'].every(x => t.includes(x))` },
                  { say: R`وبعده الأربعة رجعوا لأولهم: الفرع «النخيل»، والباقي فاضي، والعدّاد 0`, run: R`if (!$('[name=name]') || !$('[name=note]')) return false; await type('[name=name]', 'منى'); await type('[name=phone]', '0100'); await type('[name=branch]', 'الميدان'); await type('[name=note]', 'الصبح'); await click('button'); await wait(30); return !!$('#last') && $('[name=name]').value === '' && $('[name=phone]').value === '' && $('[name=branch]').value === 'النخيل' && $('[name=note]').value === '' && /(^|\D)0(\D|$)/.test(text('#count'))` }
                ],
                bad: [
                  { why: "form.reset من غير setNote: الملحوظة فضلت", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); e.currentTarget.reset() }
  return <form onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" defaultValue="النخيل" /><textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p><button>احجز</button>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</form>
}` },
                  { why: "setNote من غير form.reset: الباقي فضل", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); setNote('') }
  return <form onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" defaultValue="النخيل" /><textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p><button>احجز</button>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</form>
}` },
                  { why: "الملحوظة من غير name: مبتوصلش", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); e.currentTarget.reset(); setNote('') }
  return <form onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" defaultValue="النخيل" /><textarea value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p><button>احجز</button>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</form>
}` },
                  { why: "الفرع بـ value ثابتة: متجمد", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); e.currentTarget.reset(); setNote('') }
  return <form onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" value="النخيل" onChange={() => {}} /><textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p><button>احجز</button>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</form>
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setLast(Object.fromEntries(new FormData(form)))
    form.reset()
    setNote('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" /></label></p>
      <p><label>الموبايل <input name="phone" /></label></p>
      <p><label>الفرع <input name="branch" defaultValue="النخيل" /></label></p>
      <p><label>ملحوظة <textarea name="note" value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p id="count">عدد الحروف: {note.length}</p>
      <button>احجز</button>
      {last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}
    </form>
  )
}`, R`import { useState } from 'react'
function Note() {
  const [note, setNote] = useState('')
  return <><textarea name="note" value={note} onChange={e => setNote(e.target.value)} /><p id="count">{note.length} حرف</p></>
}
export default function App() {
  const [last, setLast] = useState(null)
  const [round, setRound] = useState(0)
  function handleSubmit(e) { e.preventDefault(); setLast(Object.fromEntries(new FormData(e.currentTarget))); setRound(r => r + 1) }
  return <main><form key={round} onSubmit={handleSubmit}><input name="name" /><input name="phone" /><input name="branch" defaultValue="النخيل" /><Note /><button>احجز</button></form>{last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}</main>
}`] },
              sol: R`~~~react 300 App.jsx
import { useState } from 'react'

export default function App() {
  const [note, setNote] = useState('')
  const [last, setLast] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setLast(Object.fromEntries(new FormData(form)))
    form.reset()
    setNote('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" /></label></p>
      <p><label>الموبايل <input name="phone" /></label></p>
      <p><label>الفرع <input name="branch" defaultValue="النخيل" /></label></p>
      <p><label>ملحوظة <textarea name="note" value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p id="count">{note.length} حرف</p>
      <button>احجز</button>
      {last && <p id="last">{last.name}، {last.phone}، {last.branch}، {last.note}</p>}
    </form>
  )
}
~~~

- الـ state بقت سؤال واحد: «الملحوظة فيها كام حرف؟». و [[handleChange]] راحت خالص.
- [[form.reset()]] بترجّع الفرع لـ «النخيل» لوحدها، لأنه [[defaultValue]].
- **الغلطتين:** تنسى [[setNote('')]] فالملحوظة تفضل، أو تنسى [[form.reset()]] فالتلاتة يفضلوا. فورم مخلوط يعني تصفير مخلوط.
- فيه حل تاني: [[key]] للفورم كله تزيد مع كل حجز، فكله يتعمل من جديد بالـ state اللي جواه.` },
            { lvl: "تطبيق", t: R`**ملف عميل بيوري بيانات غيره:** الموظف بيدوس على اسم العميل، والفورم المفروض يتملي ببياناته. دوس على كريم: الخانات لسه بتاعة سلمى، ولو حفظ هيكتب بياناتها فوقه. صلّحها **من غير** [[value]] ومن غير state زيادة. (من المشكلة)`,
              done: R`كل عميل بيفتح ببياناته، وكلام مكتوب من غير حفظ مبيروحش لعميل تاني، والمحفوظ بيرجع لما ترجعله.`,
              work: { react: true, h: 250, file: "App.jsx",
                start: R`import { useState } from 'react'
import { firstClients } from './clients'

export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setClients(clients.map(c => (c.id === id ? { ...c, ...data } : c)))
  }

  return (
    <main>
      {clients.map(c => (
        <button key={c.id} className="client" aria-pressed={c.id === id} onClick={() => setId(c.id)}>
          {c.name}
        </button>
      ))}
      <form onSubmit={handleSubmit}>
        <p><label>الموبايل <input name="phone" defaultValue={client.phone} /></label></p>
        <p><label>ملحوظة <input name="note" defaultValue={client.note} /></label></p>
        <button id="save">احفظ</button>
      </form>
    </main>
  )
}
//// clients.js
export const firstClients = [
  { id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' },
  { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' },
  { id: 12, name: 'منى', phone: '0111', note: '' }
]`,
                checks: [
                  { say: R`دوست على كريم: موبايله وملحوظته ظهروا، وبعده منى`, run: R`const b = () => $$('.client'); if (b().length < 3 || !$('[name=phone]')) return false; await click(b()[1]); const a = $('[name=phone]').value === '0111' && $('[name=note]').value === 'حساسية بنج'; await click(b()[2]); return a && $('[name=phone]').value === '0111' && $('[name=note]').value === ''` },
                  { say: R`كتبت لسلمى من غير حفظ ورحت لكريم: كلامها مراحش معاك`, run: R`const b = () => $$('.client'); if (b().length < 3 || !$('[name=note]')) return false; await type('[name=note]', 'كلام سلمى'); await click(b()[1]); return $('[name=note]').value === 'حساسية بنج'` },
                  { say: R`حفظت لكريم ورجعتله: المحفوظ موجود، وسلمى زي ما هي`, run: R`const b = () => $$('.client'); if (b().length < 3 || !$('#save')) return false; await click(b()[1]); await type('[name=phone]', '0155'); await type('[name=note]', 'بليل'); await click('#save'); await wait(20); await click(b()[0]); const s = $('[name=phone]').value === '0100' && $('[name=note]').value === 'الصبح بس'; await click(b()[1]); return s && $('[name=phone]').value === '0155' && $('[name=note]').value === 'بليل'` },
                  { say: R`الكتابة من غير ولا رسمة، والخانة مبتتعملش من جديد وانت بتكتب ولا بعد الحفظ`, run: R`const el = $('[name=phone]'); if (!el || $$('.client').length < 3) return false; await click($$('.client')[1]); const now = $('[name=phone]'), before = renders('App'); await type(now, '01'); if (renders('App') !== before || $('[name=phone]') !== now || now.value !== '01') return false; await type('[name=note]', 'بليل'); await click('#save'); await wait(20); return $('[name=phone]') === now` }
                ],
                bad: [
                  { why: "key على خانة واحدة: التانية لسه بتاعة سلمى", code: R`import { useState } from 'react'
import { firstClients } from './clients'
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)
  function handleSubmit(e) { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)); setClients(clients.map(c => (c.id === id ? { ...c, ...data } : c))) }
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => setId(c.id)}>{c.name}</button>)}<form onSubmit={handleSubmit}><input key={id} name="phone" defaultValue={client.phone} /><input name="note" defaultValue={client.note} /><button id="save">احفظ</button></form></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]` },
                  { why: "نسخة state للخانات: شغالة، وبترسم مع كل حرف", code: R`import { useState } from 'react'
import { firstClients } from './clients'
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const [form, setForm] = useState(clients[0])
  function pick(c) { setId(c.id); setForm(c) }
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => pick(c)}>{c.name}</button>)}<form onSubmit={e => { e.preventDefault(); setClients(clients.map(c => (c.id === id ? form : c))) }}><input name="phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /><input name="note" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} /><button id="save">احفظ</button></form></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]` },
                  { why: "الـ key هي الموبايل: كريم ومنى نفس الرقم، فالفورم متغيرش", code: R`import { useState } from 'react'
import { firstClients } from './clients'
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)
  function handleSubmit(e) { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)); setClients(clients.map(c => (c.id === id ? { ...c, ...data } : c))) }
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => setId(c.id)}>{c.name}</button>)}<form key={client.phone} onSubmit={handleSubmit}><input name="phone" defaultValue={client.phone} /><input name="note" defaultValue={client.note} /><button id="save">احفظ</button></form></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]` },
                  { why: "value من client من غير onChange: الخانة متجمدة", code: R`import { useState } from 'react'
import { firstClients } from './clients'
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => setId(c.id)}>{c.name}</button>)}<form onSubmit={e => { e.preventDefault(); setClients(clients) }}><input name="phone" value={client.phone} /><input name="note" value={client.note} /><button id="save">احفظ</button></form></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]` }
                ],
                also: [R`import { useState } from 'react'
import { firstClients } from './clients'
function ClientForm({ client, onSave }) {
  return <form onSubmit={e => { e.preventDefault(); onSave(Object.fromEntries(new FormData(e.target))) }}><input name="phone" defaultValue={client.phone} /><input name="note" defaultValue={client.note} /><button id="save">احفظ</button></form>
}
export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  return <main>{clients.map(c => <button key={c.id} className="client" onClick={() => setId(c.id)}>{c.name}</button>)}<ClientForm key={'c' + id} client={clients.find(c => c.id === id)} onSave={data => setClients(old => old.map(c => (c.id === id ? { ...c, ...data } : c)))} /></main>
}
//// clients.js
export const firstClients = [{ id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' }, { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' }, { id: 12, name: 'منى', phone: '0111', note: '' }]`] },
              sol: R`~~~react 250 App.jsx
import { useState } from 'react'
import { firstClients } from './clients'

export default function App() {
  const [clients, setClients] = useState(firstClients)
  const [id, setId] = useState(clients[0].id)
  const client = clients.find(c => c.id === id)

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setClients(clients.map(c => (c.id === id ? { ...c, ...data } : c)))
  }

  return (
    <main>
      {clients.map(c => (
        <button key={c.id} className="client" aria-pressed={c.id === id} onClick={() => setId(c.id)}>
          {c.name}
        </button>
      ))}
      <form key={id} onSubmit={handleSubmit}>
        <p><label>الموبايل <input name="phone" defaultValue={client.phone} /></label></p>
        <p><label>ملحوظة <input name="note" defaultValue={client.note} /></label></p>
        <button id="save">احفظ</button>
      </form>
    </main>
  )
}
//// clients.js
export const firstClients = [
  { id: 7, name: 'سلمى', phone: '0100', note: 'الصبح بس' },
  { id: 9, name: 'كريم', phone: '0111', note: 'حساسية بنج' },
  { id: 12, name: 'منى', phone: '0111', note: '' }
]
~~~

- التصليح كلمة واحدة: [[key={id}]] على الفورم. عميل جديد يعني فورم جديد، وكل خانة بتبدأ من [[defaultValue]] بتاعته.
- الـ [[key]] هنا هوية: «الفورم ده بتاع مين؟». [[id]] مبيتغيرش بالحفظ، فالخانات مبتتعملش من جديد وانت شغال.
- **الغلطة:** [[key={client.phone}]]. كريم ومنى أخوات بنفس الرقم، فالفورم مش هيتغير بينهم، وملحوظة كريم هتفضل لمنى.
- التمن: الكلام اللي متحفظش بيضيع لما تبدّل. لو ده يضايق، اسأل قبل ما تبدّل.` },
            { lvl: "تحدي", t: R`**«شيله» مبيشيلش:** خانة ملف بتوري اسمه. «شيله» بيمسح الاسم من الشاشة، والملف لسه في الخانة وبيتبعت. وملف فوق 100KB المفروض يترفض برسالة فيها «كبير» ومن غير ما يفضل في الخانة. صلّح الاتنين. (من قسم ٤)

الشرط بيحط في الخانة ملف متجهز. انت جرّب بصورة من عندك.`,
              done: R`شيلت الملف وبعت: «مفيش ملف». وملف كبير بيطلع رسالته، والخانة فاضية. وبعده ملف صغير بيتقبل والرسالة بتروح.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [file, setFile] = useState(null)
  const [sent, setSent] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const photo = new FormData(e.currentTarget).get('photo')
    setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف')
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الأشعة <input type="file" name="photo" onChange={e => setFile(e.target.files[0])} /></label></p>
      {file && (
        <p id="picked">
          {file.name} <button type="button" id="remove" onClick={() => setFile(null)}>شيله</button>
        </p>
      )}
      <p role="alert"></p>
      <button id="send">ابعت</button>
      <p id="sent">{sent}</p>
    </form>
  )
}`,
                checks: [
                  { say: R`ملف صغير: اسمه بيظهر، وبيتبعت`, run: R`const put = async (n, s) => { const f = $('input[type=file]'), d = new DataTransfer(); d.items.add(new File(['x'.repeat(s)], n)); f.files = d.files; f.dispatchEvent(new Event('change', { bubbles: true })); await wait(30) }; if (!$('input[type=file]') || !$('#send')) return false; await put('xray.png', 2000); const a = $('#picked') && text('#picked').includes('xray.png'); await click('#send'); await wait(30); return !!a && text('#sent').includes('xray.png')` },
                  { say: R`«شيله»: الاسم راح، والخانة نفسها فضيت، والإرسال بيقول «مفيش ملف»`, run: R`const put = async (n, s) => { const f = $('input[type=file]'), d = new DataTransfer(); d.items.add(new File(['x'.repeat(s)], n)); f.files = d.files; f.dispatchEvent(new Event('change', { bubbles: true })); await wait(30) }; if (!$('input[type=file]') || !$('#send')) return false; await put('xray.png', 2000); if (!$('#remove')) return false; await click('#remove'); await wait(30); const gone = !document.body.textContent.includes('xray.png') && $('input[type=file]').files.length === 0; await click('#send'); await wait(30); return gone && text('#sent').includes('مفيش ملف')` },
                  { say: R`ملف 101KB: رسالة فيها «كبير»، ومفيش اسم، والخانة فاضية. و 100KB بالظبط بيعدّي`, run: R`const put = async (n, s) => { const f = $('input[type=file]'), d = new DataTransfer(); d.items.add(new File(['x'.repeat(s)], n)); f.files = d.files; f.dispatchEvent(new Event('change', { bubbles: true })); await wait(30) }; if (!$('input[type=file]')) return false; await put('big.png', 101 * 1024); const no = !!$('[role=alert]') && text('[role=alert]').includes('كبير') && !$('#picked') && $('input[type=file]').files.length === 0; await put('edge.png', 100 * 1024); return no && !!$('#picked') && text('#picked').includes('edge.png')` },
                  { say: R`بعد الرفض اخترت ملف صغير: اتقبل، والرسالة راحت`, run: R`const put = async (n, s) => { const f = $('input[type=file]'), d = new DataTransfer(); d.items.add(new File(['x'.repeat(s)], n)); f.files = d.files; f.dispatchEvent(new Event('change', { bubbles: true })); await wait(30) }; if (!$('input[type=file]')) return false; await put('big.png', 300 * 1024); await put('ok.png', 500); return !!$('#picked') && text('#picked').includes('ok.png') && !document.body.textContent.includes('كبير') && $('input[type=file]').files.length === 1` }
                ],
                bad: [
                  { why: "الرسالة طلعت والملف لسه في الخانة", code: R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState(''), [round, setRound] = useState(0)
  function pick(e) { const f = e.target.files[0]; if (f.size > 100 * 1024) { setError('الملف كبير'); setFile(null); return } setError(''); setFile(f) }
  function handleSubmit(e) { e.preventDefault(); const photo = new FormData(e.currentTarget).get('photo'); setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف') }
  return <form onSubmit={handleSubmit}><input key={round} type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="button" id="remove" onClick={() => { setFile(null); setRound(round + 1) }}>شيله</button></p>}<p role="alert">{error}</p><button id="send">ابعت</button><p id="sent">{sent}</p></form>
}` },
                  { why: "الإرسال بيبص على الـ state: الرسالة صح، والخانة لسه فيها الملف", code: R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState('')
  function pick(e) { const f = e.target.files[0]; if (f.size > 100 * 1024) { setError('الملف كبير'); setFile(null); e.target.value = ''; return } setError(''); setFile(f) }
  return <form onSubmit={e => { e.preventDefault(); setSent(file ? 'اتبعت: ' + file.name : 'مفيش ملف') }}><input type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="button" id="remove" onClick={() => setFile(null)}>شيله</button></p>}<p role="alert">{error}</p><button id="send">ابعت</button><p id="sent">{sent}</p></form>
}` },
                  { why: "الرسالة مبتروحش بعد ملف سليم", code: R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState(''), [round, setRound] = useState(0)
  function clear() { setFile(null); setRound(r => r + 1) }
  function pick(e) { const f = e.target.files[0]; if (f.size > 100 * 1024) { setError('الملف كبير'); clear(); return } setFile(f) }
  function handleSubmit(e) { e.preventDefault(); const photo = new FormData(e.currentTarget).get('photo'); setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف') }
  return <form onSubmit={handleSubmit}><input key={round} type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="button" id="remove" onClick={clear}>شيله</button></p>}<p role="alert">{error}</p><button id="send">ابعت</button><p id="sent">{sent}</p></form>
}` },
                  { why: "الحد بـ 1000 مش 1024: ملف 100KB اترفض", code: R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState(''), [round, setRound] = useState(0)
  function clear() { setFile(null); setRound(r => r + 1) }
  function pick(e) { const f = e.target.files[0]; if (f.size > 100000) { setError('الملف كبير'); clear(); return } setError(''); setFile(f) }
  function handleSubmit(e) { e.preventDefault(); const photo = new FormData(e.currentTarget).get('photo'); setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف') }
  return <form onSubmit={handleSubmit}><input key={round} type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="button" id="remove" onClick={clear}>شيله</button></p>}<p role="alert">{error}</p><button id="send">ابعت</button><p id="sent">{sent}</p></form>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [file, setFile] = useState(null), [sent, setSent] = useState(''), [error, setError] = useState('')
  function pick(e) {
    const f = e.target.files[0]
    setError('')
    if (f && f.size > 100 * 1024) { setError('الملف كبير'); e.target.value = ''; setFile(null) } else setFile(f)
  }
  return <form onReset={() => setFile(null)} onSubmit={e => { e.preventDefault(); const photo = new FormData(e.currentTarget).get('photo'); setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف') }}><input type="file" name="photo" onChange={pick} />{file && <p id="picked">{file.name} <button type="reset" id="remove">شيله</button></p>}{error && <p role="alert">{error}</p>}<button id="send">ابعت</button><p id="sent">{sent}</p></form>
}`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'

const MAX = 100 * 1024

export default function App() {
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [sent, setSent] = useState('')
  const [round, setRound] = useState(0)

  function clear() {
    setFile(null)
    setRound(round + 1)
  }

  function handlePick(e) {
    const picked = e.target.files[0]
    if (picked && picked.size > MAX) {
      setError('الملف كبير: آخره 100KB')
      clear()
      return
    }
    setError('')
    setFile(picked ?? null)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const photo = new FormData(e.currentTarget).get('photo')
    setSent(photo.size > 0 ? 'اتبعت: ' + photo.name : 'مفيش ملف')
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الأشعة <input key={round} type="file" name="photo" onChange={handlePick} /></label></p>
      {file && (
        <p id="picked">
          {file.name} <button type="button" id="remove" onClick={clear}>شيله</button>
        </p>
      )}
      <p role="alert">{error}</p>
      <button id="send">ابعت</button>
      <p id="sent">{sent}</p>
    </form>
  )
}
~~~

- الخانة هي الأصل، والـ [[file]] نسخة للعرض. «شيله» كان بيمسح النسخة بس.
- [[key={round}]] بتجيب خانة ملف جديدة فاضية، من غير ما تلمس باقي الفورم. [[form.reset()]] كانت هتفضّي الاسم والموبايل معاها.
- [[e.target.value = '']] جوه الـ handler حل سليم برضه: الفاضي هو القيمة الوحيدة المسموح بيها.
- [[picked ?? null]]: لو فتح نافذة الاختيار وقفلها، ممكن [[files]] تبقى فاضية.
- فورم من غير ملف بيوصّل ملف حجمه 0، مش [[null]]. عشان كده السؤال عن [[size]].
- الفحص ده راحة للمستخدم. السيرفر لازم يفحص الحجم تاني.` }
          ],
          sol: R`الاسم والموبايل فضيوا، والملحوظة فضلت: [[form.reset()]] مسحت اللي عند المتصفح، والـ state لسه فيها الكلام، وهي اللي بتقول الخانة دي فيها إيه.`,
          ref: [{ t: "React: <input>, controlling an input with a state variable", url: "https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable" }, { t: "React: Sharing state, controlled and uncontrolled components", url: "https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components" }, { t: "React: Resetting state with a key", url: "https://react.dev/learn/preserving-and-resetting-state#resetting-a-form-with-a-key" }, { t: "MDN: <input type=\"file\">", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/file" }]
        },
        {
          cmd: "select",
          title: "القوايم المنسدلة: اختيار واحد، وكذا اختيار، والقيمة الابتدائية",
          learn: R`تبني [[<select>]] من بيانات، وتبدأه على اختيار معيّن أو على «اختار…»، وتمسكه من الـ state، وتقرا كذا اختيار مرة واحدة من غير ما يضيع منهم حاجة.`,
          out: R`قايمة فروع من array بتبدأ صح، وقايمة خدمات بيتختار منها كذا واحدة ومجموعها تحتها.`,
          pre: [{ to: "react/controlled input", why: R`[[value]] مع [[onChange]]` }, { to: "react/uncontrolled و FormData", why: R`[[defaultValue]] و [[getAll]]` }, { to: "react/key", why: R`الاختيارات طالعة من [[map]]` }],
          desc: R`[[<select>]] في React بيتمسك زي أي خانة: [[value]] مع [[onChange]]، أو [[defaultValue]] والمتصفح يكمّل. الفرق عن HTML إن الاختيار الابتدائي بيتكتب على القايمة نفسها، مش على [[<option>]]. والدرس بيبدأ بباج بيعدّي من الكل: القايمة بتقول حاجة، والكود بيقول حاجة تانية.`,
          example: R`<label>
  الفرع
  <select value={branchId} onChange={e => setBranchId(e.target.value)}>
    <option value="" disabled>اختار الفرع</option>
    {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
  </select>
</label>`,
          try: R`في صندوق قسم ٣ دوس على اختيار من غير Ctrl. كام واحد فضل متعلّم؟ وفي صندوق قسم ١ امسح [[value={b.id}]] من الـ [[<option>]] واختار فرع.`,
          flag: "script",
          deep: {
            why: R`في HTML كل [[<option>]] بيقول عن نفسه «أنا المختار». في React القيمة ليها مكان واحد، على القايمة، زي أي خانة: فمتحتاجش تلف على الاختيارات عشان تغيّرها.`,
            how: R`React بتقارن [[value]] القايمة بـ [[value]] كل [[<option>]] كنص، وبتعلّم اللي زيها. لو مفيش ولا واحد زيها، المتصفح بيعرض أول اختيار متاح. المقارنة دي بتتعاد مع كل رسمة، عشان كده تغيير الـ state بيغيّر القايمة، وتغيير الاختيارات بيخلّي React تدوّر من جديد على اللي زي [[value]].`,
            when: R`٥ اختيارات أو أكتر من قايمة معروفة: فرع، مدينة، شهر. لو ٢ أو ٣ فالـ radio أوضح لأنه بيبيّن كله. ولو المستخدم هيختار كذا واحد، غالبًا checkboxes أسهل.`,
            mistakes: R`[[value]] مش موجودة في الاختيارات (المشكلة). و [[selected]] على [[<option>]] (قسم ٢). ومقارنة [[e.target.value]] برقم (قسم ١). و [[e.target.value]] مع [[multiple]] (قسم ٣). و [[value]] من غير [[onChange]]: القايمة بترجع لاختيارها كل مرة.`
          },
          teach: R`## المشكلة: القايمة بتقول «النخيل»، والكود بيقول فاضي

افتح الصندوق ومتلمسش حاجة. المستخدم شايف الفرع اللي عايزه، فداس «احجز» على طول:

~~~react 190 دوس احجز من غير ما تختار App.jsx
import { useState } from 'react'

export default function App() {
  const [branch, setBranch] = useState('')
  return (
    <main>
      <label>
        الفرع{' '}
        <select value={branch} onChange={e => setBranch(e.target.value)}>
          <option value="nakheel">النخيل</option>
          <option value="midan">الميدان</option>
        </select>
      </label>{' '}
      <button onClick={() => console.log('الفرع:', JSON.stringify(branch))}>احجز</button>
      <p>الـ state: {JSON.stringify(branch)}</p>
    </main>
  )
}
~~~

الـ state بتقول [[""]]، ومفيش اختيار قيمته [[""]]. فالمتصفح عرض أول واحد، ومن غير أي تحذير، والحجز راح من غير فرع. والأسوأ: عشان يختار «النخيل» بجد لازم يختار حاجة تانية ويرجع.

**القاعدة:** قيمة الـ state لازم تكون واحدة من الاختيارات. عندك حلّين: ابدأ بـ [['nakheel']]، أو زوّد اختيار قيمته [[""]] (قسم ٢).

---

## ١. الـ [[<option>]]: كلام للعين، و [[value]] للكود

~~~react 190 اختار، وبص على الـ Console App.jsx
import { useState } from 'react'

const branches = [
  { id: 7, name: 'النخيل' },
  { id: 9, name: 'الميدان' },
  { id: 12, name: 'الكورنيش' }
]

export default function App() {
  const [branchId, setBranchId] = useState(9)

  function handleChange(e) {
    console.log(typeof e.target.value, e.target.value)
    setBranchId(Number(e.target.value))
  }

  const branch = branches.find(b => b.id === branchId)
  return (
    <main>
      <label>
        الفرع{' '}
        <select value={branchId} onChange={handleChange}>
          {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      </label>
      <p>هنستناك في {branch.name}</p>
    </main>
  )
}
~~~

- الكلام جوه [[<option>]] للمستخدم، و [[value]] هو اللي بيوصل للكود وللفورم. من غير [[value]] الكلام نفسه بيبقى القيمة، فلو حد غيّر الاسم على الشاشة، البيانات هتتغير معاه.
- [[e.target.value]] **نص دايمًا**: [["9"]] مش [[9]]. من غير [[Number]] الـ [[find]] بترجّع [[undefined]]، و [[branch.name]] بتوقّع الصفحة.
- الـ [[<label>]] حوالين القايمة: الضغط على «الفرع» بيوقف عليها، وقارئ الشاشة بيقول «الفرع» وبعدها الاختيار الحالي. ولو مينفعش يلفّها، اربطهم بـ [[id]] و [[htmlFor]] (درس «useId»).

---

## ٢. أول اختيار بيتكتب على القايمة

في HTML بتكتب [[selected]] على الـ [[<option>]]. في React هيشتغل أول رسمة، ومعاه تحذير:

~~~text الـ Console
Use the $__btdefaultValue$__bt or $__btvalue$__bt
props on <select> instead of
setting $__btselected$__bt on <option>.
~~~

مكانه على [[<select>]]: [[defaultValue]] لو المتصفح هيمسكها، أو [[value]] لو الـ state. وده فورم فيه الاتنين اللي هتحتاجهم. ابعته زي ما هو، وبعدها اختار فرع:

~~~react 200 ابعت من غير ما تختار App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    console.log(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الفرع <select name="branch" defaultValue="" required>
        <option value="" disabled>اختار الفرع</option>
        <option value="nakheel">النخيل</option>
        <option value="midan">الميدان</option>
      </select></label></p>
      <p><label>الميعاد <select name="slot" defaultValue="evening">
        <option value="morning">الصبح</option>
        <option value="evening">بالليل</option>
        <option value="night" disabled>بعد 10 (مقفول)</option>
      </select></label></p>
      <button>احجز</button>
    </form>
  )
}
~~~

- «بالليل» ظهر من الأول، ومش هو أول اختيار.
- «اختار الفرع» قيمته [[""]]، و [[required]] بيشوفها فاضية فبيمنع الإرسال. و [[disabled]] عليه بيمنع حد يرجعله بعد ما اختار.
- [[disabled]] على أي اختيار بيبيّنه باهت ومبيتختارش. مفيد لميعاد اتملى: المستخدم يعرف إنه موجود.
- وقت الإرسال القايمة بتوصل بـ [[name]] بتاعها، زي أي خانة: [[{"branch":"midan","slot":"evening"}]].

---

## ٣. كذا اختيار: [[multiple]]

دوس على اختيار، وبعده Ctrl (أو Cmd على Mac) ودوس على غيره:

~~~react 260 اختار اتنين بـ Ctrl App.jsx
import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 200 },
  { id: 'clean', name: 'تنضيف', price: 350 },
  { id: 'xray', name: 'أشعة', price: 150 }
]

export default function App() {
  const [picked, setPicked] = useState(['check'])

  function handleChange(e) {
    const all = [...e.target.selectedOptions].map(o => o.value)
    console.log('value:', e.target.value, '| selectedOptions:', all.join('، '))
    setPicked(all)
  }

  const total = services.filter(s => picked.includes(s.id)).reduce((sum, s) => sum + s.price, 0)
  return (
    <main>
      <label>
        الخدمات<br />
        <select multiple size="3" value={picked} onChange={handleChange}>
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <p>المجموع {total} جنيه</p>
    </main>
  )
}
~~~

~~~text الـ Console (كشف وأشعة)
value: check |
selectedOptions: check، xray
~~~

- [[value]] و [[defaultValue]] بقوا **array**.
- [[e.target.value]] بيقول **أول واحد بس**. الكل في [[e.target.selectedOptions]]، وفي الفورم [[data.getAll('services')]].
- ضغطة عادية بتمسح كل اللي قبلها، وأغلب الناس متعرفش Ctrl. قبل ما تستخدمها، جرّب checkboxes بنفس الـ [[name]].

---

## الخلاصة

| عايز | تكتب |
|---|---|
| القيمة في الـ state | [[<select value={x} onChange={…}>]] |
| قيمة أولى والمتصفح يكمّل | [[<select defaultValue="evening">]] |
| «اختار…» في الأول | [[<option value="" disabled>]]، والـ state [[""]] |
| القيمة رقم | [[Number(e.target.value)]] |
| كذا اختيار | [[multiple]] و [[selectedOptions]]، أو [[getAll]] |

---

## للرجوع: خصائص [[<select>]] و [[<option>]]

| الخاصية | بتعمل إيه | مثال |
|---|---|---|
| [[autoFocus]] على القايمة | الصفحة بتفتح و الـ focus عليها | أول خانة في نافذة «غيّر الفرع» |
| [[disabled]] على القايمة | باهتة كلها، ومبتوصلش وقت الإرسال | الدكاترة قبل ما يختار فرع |
| [[onInput]] | بتتنادى مع كل اختيار، قبل [[onChange]] بلحظة. في React استخدم [[onChange]] | كود قديم منقول |
| [[size]] | كام سطر باين من غير ما تفتحها | [[size="3"]] فوق |
| [[label]] على [[<option>]] | كلام يتعرض بدل اللي جواه | نادر |

### اللي ينفع جوه القايمة

[[<option>]]، و [[<optgroup label="…">]] عنوان لمجموعة، و [[<hr />]] خط فاصل. وكمان components من عندك، طالما آخرها [[<option>]] عليها [[value]]:

~~~react 150 مجموعتين App.jsx
const clinics = [
  { area: 'وسط البلد', branches: ['الميدان', 'المحطة'] },
  { area: 'البحر', branches: ['الكورنيش'] }
]

function BranchOptions({ branches }) {
  return branches.map(name => <option key={name} value={name}>{name}</option>)
}

export default function App() {
  return (
    <label>
      الفرع{' '}
      <select name="branch" defaultValue="الكورنيش">
        {clinics.map(c => (
          <optgroup key={c.area} label={c.area}><BranchOptions branches={c.branches} /></optgroup>
        ))}
      </select>
    </label>
  )
}
~~~`,
          lines: [
            R`الـ label حوالين القايمة، فهي اسمها.`,
            R`الكلام اللي بيظهر فوق القايمة، وبيتقري معاها.`,
            R`الاختيار من الـ state، والتغيير بيرجع لها.`,
            R`أول ما الصفحة تفتح: قيمته [[""]] زي الـ state، ومبيتختارش تاني.`,
            R`اختيار لكل فرع: [[key]] لـ React، و [[value]] للكود، والاسم للعين.`,
            R`نهاية القايمة، والـ label لسه مفتوح.`,
            R`نهاية الـ label، والقايمة جواه.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** الفورم فتح، والمستخدم داس «ابعت» من غير ما يلمس حاجة. كل قايمة هتوصل بإيه؟ (من المشكلة وقسم ١ وللرجوع)

~~~jsx
<select name="a">
  <option>كاش</option>
  <option value="card">فيزا</option>
</select>
<select name="b" defaultValue="card">
  <option>كاش</option>
  <option value="card">فيزا</option>
</select>
<select name="c" defaultValue="wallet">
  <option value="cash">كاش</option>
  <option value="card">فيزا</option>
</select>
<select name="d" disabled>
  <option value="cash">كاش</option>
</select>
<select name="e" defaultValue="">
  <option value="" disabled>اختار</option>
  <option value="cash">كاش</option>
</select>
<select name="f" multiple defaultValue={['cash', 'card']}>
  <option value="cash">كاش</option>
  <option value="card">فيزا</option>
</select>
~~~`,
              done: R`٦ إجابات: قيمة، أو «مش هتوصل»، وجنب كل واحدة السبب.`,
              sol: R`~~~react 260 App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    const pairs = [...new FormData(e.currentTarget)]
    console.log(pairs.map(([name, value]) => name + '=' + value).join(' '))
  }

  return (
    <form onSubmit={handleSubmit}>
      <select name="a"><option>كاش</option><option value="card">فيزا</option></select>{' '}
      <select name="b" defaultValue="card"><option>كاش</option><option value="card">فيزا</option></select>{' '}
      <select name="c" defaultValue="wallet"><option value="cash">كاش</option><option value="card">فيزا</option></select>{' '}
      <select name="d" disabled><option value="cash">كاش</option></select>{' '}
      <select name="e" defaultValue=""><option value="" disabled>اختار</option><option value="cash">كاش</option></select>{' '}
      <select name="f" multiple size="2" defaultValue={['cash', 'card']}>
        <option value="cash">كاش</option>
        <option value="card">فيزا</option>
      </select>{' '}
      <button>ابعت</button>
    </form>
  )
}
~~~

~~~text الـ Console
a=كاش b=card c=cash f=cash f=card
~~~

- **a:** من غير [[value]] الكلام نفسه بيوصل.
- **c:** مفيش «wallet»، فالمتصفح اختار الأول. وصلت قيمة محدش طلبها، ومن غير تحذير.
- **d:** قايمة [[disabled]] مبتوصلش.
- **e:** مبتوصلش خالص، مش بتوصل فاضية: الاختيار المتعلّم عليه [[disabled]]. عشان كده بتزوّد [[required]].
- **f:** سطر لكل اختيار، وبتقراهم بـ [[getAll('f')]].` },
            { lvl: "سريع", t: R`**صلّح القايمة:** المفروض تفتح على «د. منى» بسعرها، ولما أختار غيرها السعر يتغير. دلوقتي السعر ثابت، والـ Console فيه تحذير، ولما جرّبت أصلّحها الصفحة وقعت بـ [[Cannot read properties of undefined]]. (من قسم ١ و ٢)`,
              done: R`كل دكتور بسعره، والـ Console من غير أحمر.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'
import { doctors } from './doctors'

export default function App() {
  const [doctorId, setDoctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)

  return (
    <main>
      <label>
        الدكتور{' '}
        <select>
          {doctors.map(d => (
            <option key={d.id} selected={d.id === doctorId}>{d.name}</option>
          ))}
        </select>
      </label>
      <p id="price">{doctor.price} جنيه</p>
    </main>
  )
}
//// doctors.js
export const doctors = [
  { id: 3, name: 'د. كريم', price: 200 },
  { id: 5, name: 'د. منى', price: 300 },
  { id: 8, name: 'د. سلمى', price: 250 }
]`,
                checks: [
                  { say: R`القايمة بتفتح على «د. منى» وسعرها 300`, run: R`const s = $('select'); return !!s && s.selectedOptions[0].textContent === 'د. منى' && text('#price').includes('300')` },
                  { say: R`اخترت «د. سلمى»: القايمة ثبتت عليها، والسعر 250`, run: R`const s = $('select'); if (!s) return false; await type(s, s.options[2].value); await wait(20); return s.selectedOptions[0].textContent === 'د. سلمى' && text('#price').includes('250')` },
                  { say: R`وصول الكود للدكتور بالـ id: قيمة كل اختيار هي رقمه`, run: R`return $$('option').map(o => o.value).join() === '3,5,8'` },
                  { say: R`الـ Console من غير أحمر بعد اختيارين`, run: R`const s = $('select'); if (!s) return false; await type(s, s.options[0].value); await type(s, s.options[1].value); await wait(20); return text('#price').includes('300') && logs('error').length === 0` }
                ],
                bad: [
                  { why: "من غير Number: find بترجّع undefined والصفحة تقع", code: R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [doctorId, setDoctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)
  return <main><select value={doctorId} onChange={e => setDoctorId(e.target.value)}>{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]` },
                  { why: "value من غير onChange: القايمة بترجع لمنى", code: R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [doctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)
  return <main><select value={doctorId}>{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]` },
                  { why: "onChange اتحطت و selected لسه مكانها: التحذير موجود", code: R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [doctorId, setDoctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)
  return <main><select onChange={e => setDoctorId(Number(e.target.value))}>{doctors.map(d => <option key={d.id} value={d.id} selected={d.id === doctorId}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]` },
                  { why: "الاسم هو القيمة: دكتورين بنفس الاسم هيتلخبطوا", code: R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [name, setName] = useState('د. منى')
  const doctor = doctors.find(d => d.name === name)
  return <main><select value={name} onChange={e => setName(e.target.value)}>{doctors.map(d => <option key={d.id}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]` }
                ],
                also: [R`import { useState } from 'react'
import { doctors } from './doctors'
export default function App() {
  const [doctorId, setDoctorId] = useState('5')
  const doctor = doctors.find(d => String(d.id) === doctorId)
  return <main><label htmlFor="doc">الدكتور</label><select id="doc" defaultValue={doctorId} onChange={e => setDoctorId(e.target.value)}>{doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select><p id="price">{doctor.price} جنيه</p></main>
}
//// doctors.js
export const doctors = [{ id: 3, name: 'د. كريم', price: 200 }, { id: 5, name: 'د. منى', price: 300 }, { id: 8, name: 'د. سلمى', price: 250 }]`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'
import { doctors } from './doctors'

export default function App() {
  const [doctorId, setDoctorId] = useState(5)
  const doctor = doctors.find(d => d.id === doctorId)

  return (
    <main>
      <label>
        الدكتور{' '}
        <select value={doctorId} onChange={e => setDoctorId(Number(e.target.value))}>
          {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
        </select>
      </label>
      <p id="price">{doctor.price} جنيه</p>
    </main>
  )
}
//// doctors.js
export const doctors = [
  { id: 3, name: 'د. كريم', price: 200 },
  { id: 5, name: 'د. منى', price: 300 },
  { id: 8, name: 'د. سلمى', price: 250 }
]
~~~

- [[selected]] راحت، و [[value]] و [[onChange]] على القايمة: فالسعر والقايمة من نفس الـ state.
- [[value={d.id}]] على كل اختيار، و [[Number]] في الـ handler: القايمة بترجّع [["8"]]، والبيانات فيها [[8]].
- **الوقعة اللي في الشكوى** هي نسيان [[Number]]: [[find]] مش بتلاقي [["8"]]، فـ [[doctor]] بقت [[undefined]].
- الاسم كقيمة بيشتغل النهارده، وبيقع أول ما يبقى فيه دكتورين اسمهم «د. منى».` },
            { lvl: "تطبيق", t: R`**قايمة بتتحكم في قايمة:** اختار الفرع، فقايمة الدكاترة تعرض دكاترته بس. قبل اختيار الفرع قايمة الدكاترة مقفولة. «احجز» مقفول لحد ما الاتنين يتختاروا، وبيكتب في [[#out]]: الدكتور والفرع. لو غيّر الفرع بعد ما اختار دكتور، الدكتور القديم ميفضلش. (من المشكلة وقسم ٢)`,
              done: R`النخيل ← د. منى ← رجعت للميدان: قايمة الدكاترة على «اختار الدكتور»، و«احجز» اتقفل.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import { branches } from './branches'

export default function App() {
  const [branchId, setBranchId] = useState('')
  const [doctor, setDoctor] = useState('')
  const [out, setOut] = useState('')

  return (
    <main>
      <p><label>الفرع <select id="branch">
      </select></label></p>
      <p><label>الدكتور <select id="doctor">
      </select></label></p>
      <button>احجز</button>
      <p id="out">{out}</p>
    </main>
  )
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] },
  { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] },
  { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }
]`,
                checks: [
                  { say: R`في الأول: ٣ فروع و«اختار» فوقهم، والدكاترة مقفولة، و«احجز» مقفول`, run: R`const pick = (sel, w) => type(sel, [...$(sel).options].find(o => o.textContent.includes(w))?.value ?? '?'); const b = $('#branch'), d = $('#doctor'); if (!b || !d || !$('button')) return false; return b.value === '' && b.options.length === 4 && ['النخيل', 'الميدان', 'الكورنيش'].every(n => [...b.options].some(o => o.textContent.includes(n))) && d.matches(':disabled') && $('button').matches(':disabled')` },
                  { say: R`اخترت النخيل: دكتورينه بس، ولسه على «اختار الدكتور»`, run: R`const pick = (sel, w) => type(sel, [...$(sel).options].find(o => o.textContent.includes(w))?.value ?? '?'); const b = $('#branch'); if (!b || b.options.length < 4) return false; await pick('#branch', 'النخيل'); await wait(20); const d = $('#doctor'), names = [...d.options].map(o => o.textContent).join(); return !d.matches(':disabled') && d.value === '' && names.includes('د. منى') && names.includes('د. كريم') && !names.includes('د. سلمى') && $('button').matches(':disabled')` },
                  { say: R`الاتنين متختارين: «احجز» بيكتب الدكتور واسم الفرع`, run: R`const pick = (sel, w) => type(sel, [...$(sel).options].find(o => o.textContent.includes(w))?.value ?? '?'); const b = $('#branch'); if (!b || b.options.length < 4) return false; await pick('#branch', 'الميدان'); await pick('#doctor', 'د. سلمى'); await wait(20); if ($('button').matches(':disabled')) return false; await click('button'); await wait(20); return text('#out').includes('د. سلمى') && text('#out').includes('الميدان')` },
                  { say: R`غيّرت الفرع بعد الدكتور: الاختيار رجع فاضي و«احجز» اتقفل، حتى لو نفس الاسم موجود في الفرع الجديد`, run: R`const pick = (sel, w) => type(sel, [...$(sel).options].find(o => o.textContent.includes(w))?.value ?? '?'); const b = $('#branch'); if (!b || b.options.length < 4) return false; await pick('#branch', 'النخيل'); await pick('#doctor', 'د. منى'); await pick('#branch', 'الكورنيش'); await wait(20); return $('#doctor').value === '' && $('button').matches(':disabled')` },
                  { say: R`بيانات تانية في [[branches]]: القايمتين مشيوا وراها`, run: R`const pick = (sel, w) => type(sel, [...$(sel).options].find(o => o.textContent.includes(w))?.value ?? '?'); const f = exports('branches').branches; f.push({ id: 'new', name: 'المحطة', doctors: ['د. ليلى'] }); const b = $('#branch'); if (!b || b.options.length < 4) return false; await pick('#branch', 'الميدان'); await wait(20); if (b.options.length < 5) return false; await pick('#branch', 'المحطة'); await wait(20); return [...$('#doctor').options].some(o => o.textContent.includes('د. ليلى'))` }
                ],
                bad: [
                  { why: "الدكتور مبيتصفّرش: القايمة بتعرض حد، والـ state فيها حد تاني", code: R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [branchId, setBranchId] = useState(''), [doctor, setDoctor] = useState(''), [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId)
  return <main><select id="branch" value={branchId} onChange={e => setBranchId(e.target.value)}><option value="" disabled>اختار</option>{branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select><select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}><option value="" disabled>اختار</option>{branch && branch.doctors.map(d => <option key={d} value={d}>{d}</option>)}</select><button disabled={!branch || !doctor} onClick={() => setOut(doctor + ' في ' + branch.name)}>احجز</button><p id="out">{out}</p></main>
}
//// branches.js
export const branches = [{ id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] }, { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] }, { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }]` },
                  { why: "التصفير بفحص وجود الاسم: د. منى في الفرعين، ففضلت", code: R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [branchId, setBranchId] = useState(''), [picked, setDoctor] = useState(''), [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId)
  const doctor = branch && branch.doctors.includes(picked) ? picked : ''
  return <main><select id="branch" value={branchId} onChange={e => setBranchId(e.target.value)}><option value="" disabled>اختار</option>{branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select><select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}><option value="" disabled>اختار</option>{branch && branch.doctors.map(d => <option key={d} value={d}>{d}</option>)}</select><button disabled={!doctor} onClick={() => setOut(doctor + ' في ' + branch.name)}>احجز</button><p id="out">{out}</p></main>
}
//// branches.js
export const branches = [{ id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] }, { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] }, { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }]` },
                  { why: "من غير «اختار»: القايمة بتعرض أول واحد والـ state فاضية", code: R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [branchId, setBranchId] = useState(''), [doctor, setDoctor] = useState(''), [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId)
  return <main><select id="branch" value={branchId} onChange={e => { setBranchId(e.target.value); setDoctor('') }}>{branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select><select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}>{branch && branch.doctors.map(d => <option key={d} value={d}>{d}</option>)}</select><button disabled={!doctor} onClick={() => setOut(doctor + ' في ' + branch.name)}>احجز</button><p id="out">{out}</p></main>
}
//// branches.js
export const branches = [{ id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] }, { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] }, { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }]` },
                  { why: "كل الدكاترة ظاهرين مهما كان الفرع", code: R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [branchId, setBranchId] = useState(''), [doctor, setDoctor] = useState(''), [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId), all = [...new Set(branches.flatMap(b => b.doctors))]
  return <main><select id="branch" value={branchId} onChange={e => { setBranchId(e.target.value); setDoctor('') }}><option value="" disabled>اختار</option>{branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select><select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}><option value="" disabled>اختار</option>{all.map(d => <option key={d} value={d}>{d}</option>)}</select><button disabled={!doctor} onClick={() => setOut(doctor + ' في ' + branch.name)}>احجز</button><p id="out">{out}</p></main>
}
//// branches.js
export const branches = [{ id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] }, { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] }, { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }]` }
                ],
                also: [R`import { useState } from 'react'
import { branches } from './branches'

export default function App() {
  const [branchId, setBranchId] = useState('')
  const [doctor, setDoctor] = useState('')
  const [out, setOut] = useState('')
  const branch = branches.find(b => b.name === branchId)

  function handleBranch(e) {
    setBranchId(e.target.value)
    setDoctor('')
  }

  return (
    <main>
      <p><label>الفرع <select id="branch" value={branchId} onChange={handleBranch}>
        <option value="" disabled>اختار الفرع</option>
        {branches.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
      </select></label></p>
      <fieldset disabled={!branch}><label>الدكتور <select id="doctor" value={doctor} onChange={e => setDoctor(e.target.value)}>
        <option value="" disabled>اختار الدكتور</option>
        {branch && branch.doctors.map(d => <option key={d} value={d}>{d}</option>)}
      </select></label></fieldset>
      <button disabled={!doctor} onClick={() => setOut(doctor + ' في فرع ' + branch.name)}>احجز</button>
      <p id="out">{out}</p>
    </main>
  )
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] },
  { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] },
  { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }
]`, R`import { useState } from 'react'
import { branches } from './branches'
export default function App() {
  const [choice, setChoice] = useState({ branch: '', doctor: '' })
  const [out, setOut] = useState('')
  const branch = branches.find(b => b.id === choice.branch)
  return (
    <main>
      <label>الفرع <select id="branch" value={choice.branch} onChange={e => setChoice({ branch: e.target.value, doctor: '' })}>
        <option value="">اختار الفرع</option>
        {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select></label>
      <label>الدكتور <select id="doctor" disabled={!branch} value={choice.doctor} onChange={e => setChoice({ ...choice, doctor: e.target.value })}>
        <option value="">اختار الدكتور</option>
        {(branch?.doctors ?? []).map(d => <option key={d}>{d}</option>)}
      </select></label>
      <button disabled={choice.doctor === ''} onClick={() => setOut(choice.doctor + '، فرع ' + branch.name)}>احجز</button>
      <p id="out">{out}</p>
    </main>
  )
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] },
  { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] },
  { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }
]`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'
import { branches } from './branches'

export default function App() {
  const [branchId, setBranchId] = useState('')
  const [doctor, setDoctor] = useState('')
  const [out, setOut] = useState('')
  const branch = branches.find(b => b.id === branchId)

  function handleBranch(e) {
    setBranchId(e.target.value)
    setDoctor('')
  }

  return (
    <main>
      <p><label>الفرع <select id="branch" value={branchId} onChange={handleBranch}>
        <option value="" disabled>اختار الفرع</option>
        {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select></label></p>
      <p><label>الدكتور <select id="doctor" disabled={!branch} value={doctor} onChange={e => setDoctor(e.target.value)}>
        <option value="" disabled>اختار الدكتور</option>
        {branch && branch.doctors.map(d => <option key={d} value={d}>{d}</option>)}
      </select></label></p>
      <button disabled={!doctor} onClick={() => setOut(doctor + ' في فرع ' + branch.name)}>احجز</button>
      <p id="out">{out}</p>
    </main>
  )
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'النخيل', doctors: ['د. منى', 'د. كريم'] },
  { id: 'midan', name: 'الميدان', doctors: ['د. سلمى'] },
  { id: 'corniche', name: 'الكورنيش', doctors: ['د. منى', 'د. هاني'] }
]
~~~

- التصفير جوه [[handleBranch]]، جنب السبب: الفرع اتغير يعني الدكتور القديم ملوش معنى.
- **من غيره:** اخترت د. كريم من النخيل ورحت الميدان. القايمة هتعرض د. سلمى (أول اختيار متاح)، والـ state لسه فيها د. كريم، و«احجز» مفتوح: هتحجز عند حد مش ظاهر. ده باج «المشكلة» بالظبط.
- فحص «هل الاسم موجود في الفرع الجديد؟» مش كفاية: د. منى في فرعين، ومواعيدها هناك غير هنا.
- [[branch]] محسوبة من [[branchId]]، مش state تالتة.` },
            { lvl: "تطبيق", t: R`**فاتورة من كذا خدمة:** قايمة [[multiple]] ممسوكة من الـ state، وتحتها سطر لكل خدمة متختارة عليه زرار «شيل»، والمجموع في [[#total]]. «شيل» لازم يشيلها من القايمة كمان. مفيش اختيار: المجموع 0. (من قسم ٣)`,
              done: R`٣ خدمات بـ Ctrl: ٣ سطور ومجموعهم. وشيلت واحدة فالقايمة نفسها شالت علامتها.`,
              work: { react: true, h: 280, file: "App.jsx",
                start: R`import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [picked, setPicked] = useState([])

  return (
    <main>
      <label>
        الخدمات<br />
        <select multiple size="4" value={picked} onChange={e => setPicked(e.target.value)}>
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <ul></ul>
      <p id="total">0 جنيه</p>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 200 },
  { id: 'clean', name: 'تنضيف', price: 350 },
  { id: 'xray', name: 'أشعة', price: 150 },
  { id: 'fill', name: 'حشو', price: 400 }
]`,
                checks: [
                  { say: R`اخترت كشف وأشعة: سطرين باسمهم، والمجموع 350`, run: R`const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('check', 'xray'); const t = $$('li').map(l => l.textContent).join(' '); return $$('li').length === 2 && t.includes('كشف') && t.includes('أشعة') && text('#total').includes('350')` },
                  { say: R`القايمة نفسها لسه متعلّم عليها الاتنين`, run: R`const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('check', 'fill'); return $('select').multiple && [...$('select').selectedOptions].map(o => o.value).join() === 'check,fill' && $$('li').length === 2` },
                  { say: R`«شيل» على أول سطر: راح من تحت ومن القايمة، والمجموع نقص`, run: R`const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('check', 'clean', 'xray'); if ($$('li button').length !== 3) return false; await click($$('li button')[0]); await wait(20); return $$('li').length === 2 && [...$('select').selectedOptions].map(o => o.value).join() === 'clean,xray' && text('#total').includes('500')` },
                  { say: R`شيلت كله: مفيش سطور، والمجموع 0، والـ Console من غير أحمر`, run: R`const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('clean'); const had = $$('li').length === 1 && text('#total').includes('350'); await pick(); return had && $$('li').length === 0 && /(^|\D)0(\D|$)/.test(text('#total')) && logs('error').length === 0` },
                  { say: R`السعر من [[services]]: اتغيّر هناك فاتغيّر هنا`, run: R`const f = exports('services').services; f[1].price = 75; const pick = async (...ids) => { for (const o of $('select').options) o.selected = ids.includes(o.value); $('select').dispatchEvent(new Event('change', { bubbles: true })); await wait(20) }; if (!$('select')) return false; await pick('clean', 'check'); return text('#total').includes('275')` }
                ],
                bad: [
                  { why: "[e.target.value]: أول اختيار بس", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [picked, setPicked] = useState([])
  const chosen = services.filter(s => picked.includes(s.id))
  return <main><select multiple value={picked} onChange={e => setPicked([e.target.value])}>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select><ul>{chosen.map(s => <li key={s.id}>{s.name} <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button></li>)}</ul><p id="total">{chosen.reduce((n, s) => n + s.price, 0)} جنيه</p></main>
}
//// services.js
export const services = [{ id: 'check', name: 'كشف', price: 200 }, { id: 'clean', name: 'تنضيف', price: 350 }, { id: 'xray', name: 'أشعة', price: 150 }, { id: 'fill', name: 'حشو', price: 400 }]` },
                  { why: "defaultValue: «شيل» مبيلمسش القايمة", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [picked, setPicked] = useState([])
  const chosen = services.filter(s => picked.includes(s.id))
  return <main><select multiple defaultValue={picked} onChange={e => setPicked([...e.target.selectedOptions].map(o => o.value))}>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select><ul>{chosen.map(s => <li key={s.id}>{s.name} <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button></li>)}</ul><p id="total">{chosen.reduce((n, s) => n + s.price, 0)} جنيه</p></main>
}
//// services.js
export const services = [{ id: 'check', name: 'كشف', price: 200 }, { id: 'clean', name: 'تنضيف', price: 350 }, { id: 'xray', name: 'أشعة', price: 150 }, { id: 'fill', name: 'حشو', price: 400 }]` },
                  { why: "بيضيف على القديم: اللي اتشال من القايمة بيفضل تحت", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [picked, setPicked] = useState([])
  const chosen = services.filter(s => picked.includes(s.id))
  return <main><select multiple value={picked} onChange={e => setPicked([...new Set([...picked, ...[...e.target.selectedOptions].map(o => o.value)])])}>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select><ul>{chosen.map(s => <li key={s.id}>{s.name} <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button></li>)}</ul><p id="total">{chosen.reduce((n, s) => n + s.price, 0)} جنيه</p></main>
}
//// services.js
export const services = [{ id: 'check', name: 'كشف', price: 200 }, { id: 'clean', name: 'تنضيف', price: 350 }, { id: 'xray', name: 'أشعة', price: 150 }, { id: 'fill', name: 'حشو', price: 400 }]` },
                  { why: "السعر مكتوب بالإيد في object تاني", code: R`import { useState } from 'react'
import { services } from './services'
const prices = { check: 200, clean: 350, xray: 150, fill: 400 }
export default function App() {
  const [picked, setPicked] = useState([])
  return <main><select multiple value={picked} onChange={e => setPicked([...e.target.selectedOptions].map(o => o.value))}>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select><ul>{services.filter(s => picked.includes(s.id)).map(s => <li key={s.id}>{s.name} <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button></li>)}</ul><p id="total">{picked.reduce((n, id) => n + prices[id], 0)} جنيه</p></main>
}
//// services.js
export const services = [{ id: 'check', name: 'كشف', price: 200 }, { id: 'clean', name: 'تنضيف', price: 350 }, { id: 'xray', name: 'أشعة', price: 150 }, { id: 'fill', name: 'حشو', price: 400 }]` }
                ],
                also: [R`import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [picked, setPicked] = useState([])
  const chosen = services.filter(s => picked.includes(s.id))
  const total = chosen.reduce((sum, s) => sum + s.price, 0)

  return (
    <main>
      <label>
        الخدمات<br />
        <select
          multiple
          size="4"
          value={picked}
          onChange={e => setPicked([...e.target.selectedOptions].map(o => o.value))}
        >
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <ul>
        {chosen.map(s => (
          <li key={s.id}>
            {s.name}: {s.price}{' '}
            <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button>
          </li>
        ))}
      </ul>
      <p id="total">المجموع: {total} جنيه</p>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 200 },
  { id: 'clean', name: 'تنضيف', price: 350 },
  { id: 'xray', name: 'أشعة', price: 150 },
  { id: 'fill', name: 'حشو', price: 400 }
]`, R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [picked, setPicked] = useState(() => [])
  let total = 0
  const rows = []
  for (const s of services) {
    if (!picked.includes(s.id)) continue
    total += s.price
    rows.push(<li key={s.id}><span>{s.name}: {s.price}</span><button type="button" onClick={() => setPicked(old => old.filter(id => id !== s.id))}>شيل</button></li>)
  }
  return (
    <main>
      <select multiple aria-label="الخدمات" value={picked} onChange={e => setPicked(Array.from(e.currentTarget.options).filter(o => o.selected).map(o => o.value))}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name} ({s.price})</option>)}
      </select>
      <ul>{rows}</ul>
      <p id="total">{total} جنيه</p>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 200 },
  { id: 'clean', name: 'تنضيف', price: 350 },
  { id: 'xray', name: 'أشعة', price: 150 },
  { id: 'fill', name: 'حشو', price: 400 }
]`] },
              sol: R`~~~react 280 App.jsx
import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [picked, setPicked] = useState([])
  const chosen = services.filter(s => picked.includes(s.id))
  const total = chosen.reduce((sum, s) => sum + s.price, 0)

  return (
    <main>
      <label>
        الخدمات<br />
        <select
          multiple
          size="4"
          value={picked}
          onChange={e => setPicked([...e.target.selectedOptions].map(o => o.value))}
        >
          {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      <ul>
        {chosen.map(s => (
          <li key={s.id}>
            {s.name}: {s.price}{' '}
            <button onClick={() => setPicked(picked.filter(id => id !== s.id))}>شيل</button>
          </li>
        ))}
      </ul>
      <p id="total">{total} جنيه</p>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 200 },
  { id: 'clean', name: 'تنضيف', price: 350 },
  { id: 'xray', name: 'أشعة', price: 150 },
  { id: 'fill', name: 'حشو', price: 400 }
]
~~~

- البداية كانت بتحط نص مكان array، و React بتشتكي: [[The $__btvalue$__bt prop supplied to <select> must be an array if $__btmultiple$__bt is true.]]
- [[selectedOptions]] مش array حقيقية، عشان كده [[[...]]] قبل [[map]].
- الـ state فيها الأرقام المميزة بس. الاسم والسعر والمجموع محسوبين من [[services]].
- «شيل» بيغيّر الـ state، والقايمة controlled فبتمشي وراها. مع [[defaultValue]] كانت هتفضل متعلّمة.
- **على الموبايل** القايمة دي بتفتح نافذة اختيار، وعلى الكمبيوتر محتاجة Ctrl. في صفحة لعملاء عاديين اعمل نفس الـ state بـ checkboxes.` },
            { lvl: "تحدي", t: R`**قايمة لأي بيانات:** اعمل [[SelectField]] برّه [[App]]، بتاخد [[label]] و [[options]] (كل واحد [[{ id, name }]]) و [[value]] و [[onChange]]. بتبدأ بـ «اختار…» لما [[value]] تبقى [[null]]، وبتنادي [[onChange]] بالـ **id الأصلي** (رقم يفضل رقم). وبعدها استخدمها مرتين في [[App]]: الفرع والدكتور. (من قسم ١ و ٢)`,
              done: R`القايمتين شغالين، والسطر اللي تحت طابع [[number]] للاتنين.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]

function SelectField({ label, options, value, onChange }) {
  return null
}

export default function App() {
  const [branchId, setBranchId] = useState(null)
  const [doctorId, setDoctorId] = useState(31)

  return (
    <main>
      <p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`[[SelectField]] متعرّفة برّه [[App]]، ومستخدمة فيها مرتين`, run: R`return !!component('SelectField') && made('App').filter(x => x.name === 'SelectField').length === 2 && $$('select').length === 2` },
                  { say: R`كل قايمة ليها label باسمها، والفرع على «اختار»، والدكتور على د. منى`, run: R`const s = $$('select'); if (s.length !== 2) return false; return s[0].labels.length === 1 && s[0].labels[0].textContent.includes('الفرع') && s[1].labels.length === 1 && s[1].labels[0].textContent.includes('الدكتور') && s[0].selectedOptions[0].textContent.includes('اختار') && s[1].selectedOptions[0].textContent.includes('د. منى')` },
                  { say: R`اخترت من الاتنين: السطر فيه الرقمين بنوع [[number]]`, run: R`const s = $$('select'); if (s.length !== 2) return false; await type(s[0], s[0].options[2].value); await type(s[1], s[1].options[2].value); await wait(20); return text('#out').replace(/\s+/g, ' ').includes('number 2 / number 32')` },
                  { say: R`بيانات تانية: ids نص، والـ id بيرجع نص زي ما هو`, run: R`const got = []; const q = await render('SelectField', { label: 'الخدمة', options: [{ id: 'xray', name: 'أشعة' }, { id: '7', name: 'كشف' }], value: null, onChange: v => got.push(v) }); const s = q && (q.matches('select') ? q : q.querySelector('select')); if (!s) return false; await type(s, s.options[2].value); await type(s, s.options[1].value); return got.length === 2 && got[0] === '7' && got[1] === 'xray'` },
                  { say: R`مفيش أحمر في الـ Console، ولا [[null]] على القايمة`, run: R`const s = $$('select'); if (s.length !== 2) return false; await type(s[0], s[0].options[1].value); await wait(20); return logs('error').length === 0 && text('#out').includes('number 1')` }
                ],
                bad: [
                  { why: "Number(e.target.value) على كله: id النص بيبقى رقم أو NaN", code: R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
function SelectField({ label, options, value, onChange }) {
  return <label>{label} <select value={value ?? ''} onChange={e => onChange(Number(e.target.value))}><option value="" disabled>اختار…</option>{options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
}
export default function App() {
  const [branchId, setBranchId] = useState(null), [doctorId, setDoctorId] = useState(31)
  return <main><SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} /><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} /><p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p></main>
}` },
                  { why: "value={null} على القايمة: تحذير", code: R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
function SelectField({ label, options, value, onChange }) {
  return <label>{label} <select value={value} onChange={e => onChange(options.find(o => String(o.id) === e.target.value).id)}><option value="" disabled>اختار…</option>{options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
}
export default function App() {
  const [branchId, setBranchId] = useState(null), [doctorId, setDoctorId] = useState(31)
  return <main><SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} /><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} /><p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p></main>
}` },
                  { why: "id ثابت للـ label: القايمة التانية ملهاش اسم", code: R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
function SelectField({ label, options, value, onChange }) {
  return <p><label htmlFor="sel">{label}</label><select id="sel" value={value ?? ''} onChange={e => onChange(options.find(o => String(o.id) === e.target.value).id)}><option value="" disabled>اختار…</option>{options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></p>
}
export default function App() {
  const [branchId, setBranchId] = useState(null), [doctorId, setDoctorId] = useState(31)
  return <main><SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} /><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} /><p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p></main>
}` },
                  { why: "onChange={onChange}: الأب بياخد الحدث بدل الـ id", code: R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
function SelectField({ label, options, value, onChange }) {
  return <label>{label} <select value={value ?? ''} onChange={onChange}><option value="" disabled>اختار…</option>{options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}</select></label>
}
export default function App() {
  const [branchId, setBranchId] = useState(null), [doctorId, setDoctorId] = useState(31)
  return <main><SelectField label="الفرع" options={branches} value={branchId} onChange={e => setBranchId(e.target.value)} /><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={e => setDoctorId(e.target.value)} /><p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]
const SelectField = ({ label, options, value, onChange }) => {
  const at = options.findIndex(o => o.id === value)
  return (
    <label>
      {label}
      <select value={at} onChange={e => { if (e.target.value !== '-1') onChange(options[e.target.value].id) }}>
        <option value={-1}>اختار {label}</option>
        {options.map((o, i) => <option key={o.id} value={i}>{o.name}</option>)}
      </select>
    </label>
  )
}
export default function App() {
  const [branchId, setBranchId] = useState(null)
  const [doctorId, setDoctorId] = useState(31)
  return (
    <>
      <SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} />
      <SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} />
      <p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p>
    </>
  )
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

const branches = [{ id: 1, name: 'النخيل' }, { id: 2, name: 'الميدان' }]
const doctors = [{ id: 31, name: 'د. منى' }, { id: 32, name: 'د. كريم' }]

function SelectField({ label, options, value, onChange }) {
  function handleChange(e) {
    const option = options.find(o => String(o.id) === e.target.value)
    onChange(option.id)
  }

  return (
    <label>
      {label}{' '}
      <select value={value ?? ''} onChange={handleChange}>
        <option value="" disabled>اختار…</option>
        {options.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
      </select>
    </label>
  )
}

export default function App() {
  const [branchId, setBranchId] = useState(null)
  const [doctorId, setDoctorId] = useState(31)

  return (
    <main>
      <p><SelectField label="الفرع" options={branches} value={branchId} onChange={setBranchId} /></p>
      <p><SelectField label="الدكتور" options={doctors} value={doctorId} onChange={setDoctorId} /></p>
      <p id="out">{typeof branchId} {branchId} / {typeof doctorId} {doctorId}</p>
    </main>
  )
}
~~~

- الـ component عارفة إن المتصفح بيرجّع نص، فهي اللي بتترجم. الأب بيبعت رقم وبياخد رقم، ومش محتاج يعرف إن فيه [[<select>]] جوه.
- [[find]] في [[options]] بدل [[Number]]: بيرجّع الـ id بنوعه الأصلي، فبتنفع مع أي بيانات.
- [[value ?? '']]: [[null]] عند الأب يعني «لسه»، والقايمة عايزة [[""]]. من غيرها React بتطبع [[$__btvalue$__bt prop on $__btselect$__bt should not be null.]]
- الـ label حوالين القايمة، فمفيش [[id]] يتكرر لما نستخدمها مرتين.` }
          ],
          sol: R`واحد بس: الضغطة العادية بتمسح الباقي وتعلّم اللي تحت الماوس. ومن غير [[value]] الـ Console طبع اسم الفرع، و [[Number]] بتاعته [[NaN]]، فـ [[find]] مرجّعتش حاجة والصفحة وقعت على [[branch.name]].`,
          ref: [{ t: "React: <select>", url: "https://react.dev/reference/react-dom/components/select" }, { t: "React: <option>", url: "https://react.dev/reference/react-dom/components/option" }, { t: "MDN: <select>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select" }, { t: "MDN: selectedOptions", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLSelectElement/selectedOptions" }]
        },
        {
          cmd: "خصائص input و textarea",
          title: "readOnly و disabled و autoFocus و capture: اللي React بيزوّده على خانات HTML",
          learn: R`تقفل خانة من غير ما قيمتها تضيع وقت الإرسال، وتدّي لكل خانة اسم بيتسمع، وتكتب [[<textarea>]] بمقاسها وقيمتها الأولى، وتعرف امتى [[autoFocus]] يساعد وامتى يضايق، وتتابع اللي المستخدم محدده.`,
          out: R`فورم فيه سعر محدش يعدّله وبيوصل، وملحوظة بتعدّ المحدد منها، وصندوق رد بيفتح والمؤشر جواه.`,
          pre: [{ to: "react/uncontrolled و FormData", why: R`مين بيوصل وقت الإرسال` }, { to: "react/select", why: R`القايمة ملهاش [[readOnly]]` }],
          desc: R`أغلب خصائص الخانات في React هي نفس خصائص HTML، بأسامي camelCase: [[readOnly]] و [[autoFocus]] و [[maxLength]]. فيه كام واحدة بتفرق: خانة مقفولة بطريقتين نتيجتهم عكس بعض، و [[<textarea>]] بتاخد كلامها من خاصية مش من جواها، و [[onSelect]] بيسمع أكتر من المتصفح.`,
          example: R`<form onSubmit={handleSubmit}>
  <label>السعر <input name="price" value={price} readOnly /></label>
  <label>كود الخصم <input name="code" disabled={!hasCode} /></label>
  <label>
    ملحوظة
    <textarea name="note" rows={4} defaultValue={saved.note} />
  </label>
  <button>احجز</button>
</form>`,
          try: R`في صندوق المشكلة بدّل [[disabled]] بتاعة السعر بـ [[readOnly]] وابعت تاني. وبعدها امشي في الفورم بزرار Tab: بيقف على مين؟`,
          flag: "script",
          deep: {
            why: R`«مقفولة» كلمة واحدة وليها معنيين: «الخانة دي مش ليك دلوقتي» و«بص عليها ومتعدّلهاش». المتصفح عنده خاصية لكل معنى، والفرق بيبان عند السيرفر.`,
            how: R`React بتكتب الخصائص دي على العنصر، والمتصفح هو اللي بينفّذ. الاستثناء [[autoFocus]]: React بتنادي [[focus()]] بنفسها أول ما الخانة تتحط في الصفحة، ومبتكتبش الخاصية في الـ HTML. و [[readOnly]] بيوقف الكتابة بس، و [[disabled]] بيشيل الخانة من الـ Tab ومن الإرسال ومن الفحص كمان.`,
            when: R`[[disabled]] لحاجة مش متاحة دلوقتي أو ملهاش معنى. و [[readOnly]] لقيمة محسوبة لازم تتشاف وتوصل.`,
            mistakes: R`[[disabled]] على خانة السيرفر محتاجها (المشكلة). و [[readOnly]] على checkbox (قسم ١). و placeholder مكان الـ label (قسم ٢). وكلام جوه [[<textarea>]] (قسم ٣). و [[autoFocus]] على خانة في نص صفحة (قسم ٤).`
          },
          teach: R`## المشكلة: السعر ظاهر على الشاشة، والسيرفر مستلمش سعر

السعر محسوب ومحدش المفروض يعدّله، فحد حط [[disabled]] عليه. ابعت وبص على الـ Console:

~~~react 200 ابعت واقرا الـ Console App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    console.log(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" defaultValue="منى" /></label></p>
      <p><label>السعر <input name="price" value="300" disabled /></label></p>
      <p><label>رقم الدور <input name="number" value="12" readOnly /></label></p>
      <button>احجز</button>
    </form>
  )
}
~~~

~~~text الـ Console
{"name":"منى","number":"12"}
~~~

الدور وصل، والسعر **مش موجود خالص**، ومن غير ولا رسالة. الخانتين مقفولين، بس كل واحدة بطريقة.

---

## ١. مقفولة إزاي: [[readOnly]] ولا [[disabled]]؟

| | [[readOnly]] | [[disabled]] |
|---|---|---|
| المستخدم يكتب فيها | لأ | لأ |
| توصل وقت الإرسال | **آه** | **لأ** |
| Tab بيقف عليها، والكلام بيتنسخ | آه | Tab بيعدّيها |
| شكلها | عادي | باهتة |
| المعنى | «اقرا ومتعدّلش» | «مش متاحة دلوقتي» |
| تنفع على | خانات الكتابة و [[<textarea>]] | أي خانة، وأي زرار |

- [[readOnly]] مبتقفلش الـ checkbox: مع [[defaultChecked]] بيتعلّم عادي. اللي بيثبّته [[checked]] نفسها، و [[readOnly]] جنبها بتسكّت التحذير بس. ومش موجودة على [[<select>]]. لو عايز تعرض واحد منهم من غير تعديل، اكتبه كلام، وحط قيمته في [[<input type="hidden">]].
- [[readOnly]] مع [[required]] وفاضية بتتبعت: المتصفح مبيفحصش خانة المستخدم ميقدرش يصلّحها.
- الاتنين للراحة، مش للأمان. أي حد يقدر يغيّر السعر من DevTools، فالسيرفر بيحسبه بنفسه.

---

## ٢. اسم لكل خانة: [[<label>]]، مش placeholder

اكتب حرف في كل خانة. وبعدها دوس على كلمة «الموبايل» اللي تحت:

~~~react 180 أنهي واحدة لسه عارف هي إيه؟ App.jsx
export default function App() {
  return (
    <main>
      <p><input placeholder="الموبايل" /></p>
      <p><label>الموبايل <input type="tel" /></label></p>
      <p><label>ملحوظة <textarea /></label></p>
    </main>
  )
}
~~~

الـ placeholder اختفى مع أول حرف، ومحدش عارف الخانة دي بتاعة إيه. الـ [[<label>]] فضل، والضغط عليه بينقلك للخانة (مساحة أكبر للصوابع)، وقارئ الشاشة بيقول اسمه أول ما تدخلها. خلّي الـ placeholder للمثال: «0100…».

لو الـ label مينفعش يلف الخانة، بيتربطوا بـ [[id]]، وده الدرس الجاي.

---

## ٣. الـ [[<textarea>]]: مقاس، وقيمة أولى

في HTML الكلام بيتكتب بين الوسمين. في React هي خانة زي غيرها: [[defaultValue]] أو [[value]].

~~~react 230 مقاسها وكلامها الأول App.jsx
export default function App() {
  return (
    <main>
      <p>
        <label>
          رسالة التأكيد<br />
          <textarea rows={4} cols={34} style={{ resize: 'vertical' }} defaultValue={'أهلًا منى\nميعادك بكرة الساعة 5'} />
        </label>
      </p>
      <p><label>بين الوسمين <textarea>ميعادك بكرة</textarea></label></p>
    </main>
  )
}
~~~

- [[rows]] عدد السطور، و [[cols]] العرض بالحروف تقريبًا. من غيرهم ٢ و ٢٠.
- المستخدم بيقدر يكبّرها من ركنها. [[resize: 'vertical']] بتخلّيها لتحت بس، و [['none']] بتمنعه خالص، وده غالبًا بيضايق.
- الكلام اللي بين الوسمين ظهر، ومعاه تحذير. الـ docs بتقول إنه مش مدعوم، فمتبنيش عليه:

~~~text الـ Console
Use the $__btdefaultValue$__bt or $__btvalue$__bt
props instead of setting children
on <textarea>.
~~~

---

## ٤. المؤشر بيبدأ منين: [[autoFocus]]

~~~react 200 دوس رد واكتب على طول App.jsx
import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <main>
      <p>منى: الميعاد ينفع يتأجل؟</p>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'رد'}</button>
      {isOpen && <p><label>ردك <textarea autoFocus rows={2} /></label></p>}
    </main>
  )
}
~~~

[[autoFocus]] بيشتغل مرة: لما الخانة **تدخل الصفحة**. هنا مفيد: المستخدم داس «رد»، فطبيعي يكتب. إنما على صفحة بتفتح، قارئ الشاشة بينط فوق العنوان والشرح، والكيبورد على الموبايل ممكن يغطي نص الشاشة. لو على كذا خانة، آخر واحدة بتكسب. والنقل لخانة في أي وقت تاني محتاج ref (درس «useRef»).

---

## ٥. المستخدم محدّد إيه: [[onSelect]]

اكتب، وحدّد كلمة بالماوس أو بـ Shift والأسهم:

~~~react 210 حدّد كلمة App.jsx
import { useState } from 'react'

export default function App() {
  const [note, setNote] = useState('تليفون الصبح بس')
  const [range, setRange] = useState([0, 0])
  const [start, end] = range

  return (
    <main>
      <label>
        ملحوظة<br />
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          onSelect={e => setRange([e.target.selectionStart, e.target.selectionEnd])}
        />
      </label>
      <p>{note.length} حرف، المؤشر عند {end}{end > start && '، محدّد: ' + note.slice(start, end)}</p>
    </main>
  )
}
~~~

[[selectionStart]] و [[selectionEnd]] مكان أول التحديد وآخره. في React الحدث ده بيتنادى كمان لما المؤشر يتنقل من غير تحديد، وبعد كل حرف، عشان كده رقم المؤشر ماشي معاك. وبيشتغل على [[<input>]] الكلام العادية بنفس السطر (نوع [[email]] بيرجّع [[null]] بدل المكان).

---

## الخلاصة

| عايز | تكتب |
|---|---|
| قيمة تتشاف وتوصل | [[readOnly]] |
| خانة مش متاحة | [[disabled]]، ومش هتوصل |
| اسم الخانة | [[<label>]] حواليها |
| كلام أول في textarea | [[defaultValue]] |
| المؤشر في خانة لسه ظاهرة | [[autoFocus]] |
| اللي متحدد | [[onSelect]] و [[selectionStart]] و [[selectionEnd]] |

---

## للرجوع: باقي الخصائص

### [[multiple]] و [[capture]]: كذا ملف، والكاميرا

[[<input type="file" multiple>]] بيسمح بكذا ملف، وبتقراهم بـ [[getAll]]. ومع [[type="email"]] بيسمح بكذا إيميل بينهم فاصلة، وبيوصلوا نص واحد. و [[capture="environment"]] مع [[accept="image/*"]] بيفتح كاميرا الموبايل الورانية بدل الصور ([["user"]] القدامية). الكمبيوتر بيتجاهلها، والسلوك على الموبايل من MDN: مجربناهوش هنا.

### [[onInput]]: توأم [[onChange]]

في React الاتنين بيتنادوا مع كل حرف، و [[onInput]] قبلها بلحظة. اكتب [[onChange]]: هي المتعارف عليها، والتحذيرات بتدوّر عليها.

### مفيش كلام جوه [[<input>]]

[[<input>]] ملهاش وسم قفل، فلو كتبت جواها الصفحة بتقع:

~~~react 170 crash App.jsx
export default function App() {
  return <input>الاسم</input>
}
~~~`,
          lines: [
            R`الفورم، والإرسال بيتسمع عليه.`,
            R`محسوب: يتقري ومبيتعدّلش، وبيوصل.`,
            R`مقفولة لحد ما يقول معاه كود، ومبتوصلش وهي مقفولة.`,
            R`الـ label حوالين الخانة، فهو اسمها.`,
            R`الكلام اللي بيظهر، وبيتقري مع الخانة.`,
            R`٤ سطور، وبتبدأ باللي محفوظ.`,
            R`نهاية الـ label، والـ textarea جواه.`,
            R`من غير [[type]]، يبقى زرار إرسال.`,
            R`نهاية الفورم وكل اللي جواه.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** المستخدم داس على خانة الاسم، وبعدها زرار Tab كذا مرة لحد الزرار، وداس Enter. (١) Tab هيقف على مين بالترتيب؟ (٢) إيه اللي هيوصل؟ (من قسم ١ وللرجوع)

~~~jsx
<input name="name" defaultValue="كريم" />
<input name="price" readOnly defaultValue="250" />
<input name="branch" disabled defaultValue="النخيل" />
<input name="code" readOnly required />
<input name="emails" type="email" multiple
  defaultValue="a@example.com,b@example.com" />
<textarea name="note" disabled defaultValue="الصبح" />
<button>ابعت</button>
~~~`,
              done: R`سطرين: ترتيب الوقوف، والأسامي اللي وصلت بقيمها.`,
              sol: R`~~~react 250 App.jsx
export default function App() {
  function handleSubmit(e) {
    e.preventDefault()
    for (const [name, value] of new FormData(e.currentTarget)) console.log(name + ': ' + (value || '(فاضية)'))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><input name="name" defaultValue="كريم" /> <input name="price" readOnly defaultValue="250" /></p>
      <p><input name="branch" disabled defaultValue="النخيل" /> <input name="code" readOnly required /></p>
      <p><input name="emails" type="email" multiple defaultValue="a@example.com,b@example.com" /></p>
      <p><textarea name="note" disabled defaultValue="الصبح" /></p>
      <button>ابعت</button>
    </form>
  )
}
~~~

~~~text الـ Console
name: كريم
price: 250
code: (فاضية)
emails: a@example.com,b@example.com
~~~

- **Tab:** السعر، الكود، الإيميلات، الزرار. عدّى الفرع والملحوظة لأنهم [[disabled]].
- **وصل:** أربعة. و [[code]] فاضية ومعاها [[required]]، والفورم اتبعت برضه: المتصفح مبيفحصش [[readOnly]].
- [[emails]] قيمة واحدة فيها فاصلة، مش قيمتين. [[getAll('emails')]] بترجّع عنصر واحد، فقسّمها بـ [[split(',')]].` },
            { lvl: "سريع", t: R`**صندوق الرد:** فيه ٤ مشاكل: الـ textarea ملهاش [[<label>]]، وتوقيعها مكتوب بين الوسمين فالـ Console أحمر، ولما أدوس «رد» لازم أدوس تاني جواها، وارتفاعها سطرين والمطلوب ٥ سطور. وبعد «ابعت» الرد بيظهر في القايمة والصندوق يقفل. (من قسم ٢ و ٣ و ٤)`,
              done: R`دوست «رد» وكتبت على طول، والتوقيع موجود من الأول وينفع يتعدّل، والـ Console نضيف.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [replies, setReplies] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setReplies([...replies, new FormData(e.currentTarget).get('reply')])
    setIsOpen(false)
  }

  return (
    <main>
      <ul>{replies.map((r, i) => <li key={i}>{r}</li>)}</ul>
      <button id="open" onClick={() => setIsOpen(true)}>رد</button>
      {isOpen && (
        <form onSubmit={handleSubmit}>
          <p>ردك</p>
          <textarea name="reply">شكرًا، عيادة النخيل</textarea>
          <button id="send">ابعت</button>
        </form>
      )}
    </main>
  )
}`,
                checks: [
                  { say: R`دوست «رد»: المؤشر جوه الـ textarea على طول`, run: R`if (!$('#open')) return false; if ($('textarea')) return false; await click('#open'); await wait(30); return !!$('textarea') && document.activeElement === $('textarea')` },
                  { say: R`ليها label فيه «ردك»، وارتفاعها ٥ سطور`, run: R`if (!$('#open')) return false; await click('#open'); const t = $('textarea'); return !!t && t.labels.length === 1 && t.labels[0].textContent.includes('ردك') && t.rows === 5` },
                  { say: R`بدأت بالتوقيع، وبتتعدّل حرف حرف`, run: R`if (!$('#open')) return false; await click('#open'); const t = $('textarea'); if (!t) return false; const first = t.value.trim() === 'شكرًا، عيادة النخيل'; await type(t, 'تمام، بكرة'); return first && $('textarea').value === 'تمام، بكرة'` },
                  { say: R`بعته: ظهر في القايمة والصندوق قفل، ولما فتحته تاني بدأ بالتوقيع، والـ Console من غير أحمر`, run: R`if (!$('#open')) return false; await click('#open'); if (!$('textarea')) return false; await type('textarea', 'تمام، بكرة'); await click('#send'); await wait(30); const a = $$('li').length === 1 && text('li') === 'تمام، بكرة' && !$('textarea'); await click('#open'); return a && $('textarea').value.trim() === 'شكرًا، عيادة النخيل' && logs('error').length === 0` }
                ],
                bad: [
                  { why: "value من غير onChange: التوقيع مبيتعدّلش", code: R`import { useState } from 'react'
export default function App() {
  const [replies, setReplies] = useState([]), [isOpen, setIsOpen] = useState(false)
  function handleSubmit(e) { e.preventDefault(); setReplies([...replies, new FormData(e.currentTarget).get('reply')]); setIsOpen(false) }
  return <main><ul>{replies.map((r, i) => <li key={i}>{r}</li>)}</ul><button id="open" onClick={() => setIsOpen(true)}>رد</button>{isOpen && <form onSubmit={handleSubmit}><label>ردك <textarea autoFocus rows={5} name="reply" value="شكرًا، عيادة النخيل" /></label><button id="send">ابعت</button></form>}</main>
}` },
                  { why: "placeholder بدل القيمة الأولى والاسم", code: R`import { useState } from 'react'
export default function App() {
  const [replies, setReplies] = useState([]), [isOpen, setIsOpen] = useState(false)
  function handleSubmit(e) { e.preventDefault(); setReplies([...replies, new FormData(e.currentTarget).get('reply')]); setIsOpen(false) }
  return <main><ul>{replies.map((r, i) => <li key={i}>{r}</li>)}</ul><button id="open" onClick={() => setIsOpen(true)}>رد</button>{isOpen && <form onSubmit={handleSubmit}><p>ردك</p><textarea autoFocus rows={5} name="reply" placeholder="شكرًا، عيادة النخيل" /><button id="send">ابعت</button></form>}</main>
}` },
                  { why: "الفورم موجود من الأول ومستخبي بـ hidden: autoFocus اشتغل بدري", code: R`import { useState } from 'react'
export default function App() {
  const [replies, setReplies] = useState([]), [isOpen, setIsOpen] = useState(false)
  function handleSubmit(e) { e.preventDefault(); setReplies([...replies, new FormData(e.currentTarget).get('reply')]); setIsOpen(false) }
  return <main><ul>{replies.map((r, i) => <li key={i}>{r}</li>)}</ul><button id="open" onClick={() => setIsOpen(true)}>رد</button><form hidden={!isOpen} onSubmit={handleSubmit}><label>ردك <textarea autoFocus rows={5} name="reply" defaultValue="شكرًا، عيادة النخيل" /></label><button id="send">ابعت</button></form></main>
}` },
                  { why: R`[[aria-label]] مكان الـ label: الاسم بيتسمع، والدوسة على «ردك» مش بتروح للخانة`, code: R`import { useState } from 'react'
export default function App() {
  const [replies, setReplies] = useState([]), [isOpen, setIsOpen] = useState(false)
  function handleSubmit(e) { e.preventDefault(); setReplies([...replies, new FormData(e.currentTarget).get('reply')]); setIsOpen(false) }
  return <main><ul>{replies.map((r, i) => <li key={i}>{r}</li>)}</ul><button id="open" onClick={() => setIsOpen(true)}>رد</button>{isOpen && <form onSubmit={handleSubmit}><p>ردك</p><textarea aria-label="ردك" autoFocus rows={5} name="reply" defaultValue="شكرًا، عيادة النخيل" /><button id="send">ابعت</button></form>}</main>
}` },
                  { why: "autoFocus على زرار الإرسال", code: R`import { useState } from 'react'
export default function App() {
  const [replies, setReplies] = useState([]), [isOpen, setIsOpen] = useState(false)
  function handleSubmit(e) { e.preventDefault(); setReplies([...replies, new FormData(e.currentTarget).get('reply')]); setIsOpen(false) }
  return <main><ul>{replies.map((r, i) => <li key={i}>{r}</li>)}</ul><button id="open" onClick={() => setIsOpen(true)}>رد</button>{isOpen && <form onSubmit={handleSubmit}><label>ردك <textarea autoFocus rows={5} name="reply" defaultValue="شكرًا، عيادة النخيل" /></label><button autoFocus id="send">ابعت</button></form>}</main>
}` }
                ],
                also: [R`import { useState } from 'react'
function Reply({ onSend }) {
  const [reply, setReply] = useState('شكرًا، عيادة النخيل')
  return <form onSubmit={e => { e.preventDefault(); onSend(reply) }}><label htmlFor="reply">ردك</label><textarea id="reply" autoFocus rows="5" value={reply} onChange={e => setReply(e.target.value)} /><button id="send">ابعت</button></form>
}
export default function App() {
  const [replies, setReplies] = useState([])
  const [isOpen, setIsOpen] = useState(false)
  return <main><ul>{replies.map((r, i) => <li key={i}>{r}</li>)}</ul><button id="open" onClick={() => setIsOpen(true)}>رد</button>{isOpen ? <Reply onSend={r => { setReplies(old => [...old, r]); setIsOpen(false) }} /> : null}</main>
}`] },
              sol: R`~~~react 240 App.jsx
import { useState } from 'react'

export default function App() {
  const [replies, setReplies] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setReplies([...replies, new FormData(e.currentTarget).get('reply')])
    setIsOpen(false)
  }

  return (
    <main>
      <ul>{replies.map((r, i) => <li key={i}>{r}</li>)}</ul>
      <button id="open" onClick={() => setIsOpen(true)}>رد</button>
      {isOpen && (
        <form onSubmit={handleSubmit}>
          <p><label>ردك<br />
            <textarea name="reply" rows={5} autoFocus defaultValue="شكرًا، عيادة النخيل" />
          </label></p>
          <button id="send">ابعت</button>
        </form>
      )}
    </main>
  )
}
~~~

- «ردك» كانت فقرة جنب الخانة، والعين بتربطهم. قارئ الشاشة لأ. [[<label>]] حوالين الخانة هو الربط.
- [[autoFocus]] شغال لأن الفورم **بيدخل الصفحة** مع الضغطة. لو كان موجود ومستخبي بـ [[hidden]]، كان دوره راح من أول ما الصفحة فتحت.
- [[defaultValue]] بدل الكلام بين الوسمين: نفس الشكل من غير تحذير، وبيتعدّل.
- كل فتحة بتعمل خانة جديدة، فبتبدأ بالتوقيع.` },
            { lvl: "تطبيق", t: R`**ملخص الحجز مبيوصلش كامل:** تلات شكاوي. السعر مبيوصلش. الفرع (اتحدد من لينك، ومقفول) مبيوصلش. و«وافقت على الشروط» متعلّمة ومحدش المفروض يشيلها، بس بتتشال. خلّي التلاتة ظاهرين ومحدش يقدر يغيّرهم، ويوصلوا مع الاسم. (من قسم ١)`,
              done: R`وصل [[name]] و [[price]] و [[branch=nakheel]] و [[terms=on]]، ومفيش حاجة منهم بتتغيّر بالماوس أو الكيبورد.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App({ price = 300, branch = 'nakheel' }) {
  const [sent, setSent] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(Object.fromEntries(new FormData(e.currentTarget)))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" /></label></p>
      <p><label>السعر <input name="price" value={price} disabled /></label></p>
      <p><label>الفرع <select name="branch" defaultValue={branch} disabled>
        <option value="nakheel">النخيل</option>
        <option value="midan">الميدان</option>
      </select></label></p>
      <p><label><input type="checkbox" name="terms" defaultChecked readOnly /> وافقت على الشروط</label></p>
      <button>احجز</button>
      <pre id="sent">{sent && JSON.stringify(sent)}</pre>
    </form>
  )
}`,
                checks: [
                  { say: R`«احجز» وصّل الأربعة: الاسم، و 300، و nakheel، و on`, run: R`if (!$('[name=name]') || !$('button')) return false; await type('[name=name]', 'منى'); await click('button'); await wait(20); const s = JSON.parse(text('#sent') || '{}'); return s.name === 'منى' && String(s.price) === '300' && s.branch === 'nakheel' && s.terms === 'on'` },
                  { say: R`السعر واسم الفرع وجملة الموافقة ظاهرين قدام المستخدم`, run: R`const vis = e => e && e.type !== 'hidden' && e.getClientRects().length > 0; const words = document.querySelector('main, form, #root').innerText || ''; const price = words.includes('300') || $$('input').some(i => vis(i) && i.value === '300'); const branch = [...$$('select')].some(s => vis(s) && s.value === 'nakheel') ? $$('select').every(s => s.value === 'nakheel') : words.includes('النخيل'); return price && branch && words.includes('وافقت')` },
                  { say: R`مفيش حاجة منهم تتغيّر: ولا كتابة في السعر، ولا اختيار فرع تاني، ولا شيل للعلامة`, run: R`const open = e => !e.matches(':disabled') && !e.readOnly; for (const i of $$('input,textarea').filter(i => !['hidden', 'checkbox'].includes(i.type) && i.name !== 'name' && open(i))) { if (i.type === 'radio') return false; const old = i.value; await type(i, '9'); await wait(20); if (i.value !== old) return false } for (const s of $$('select')) if (!s.matches(':disabled')) { const old = s.value; await type(s, [...s.options].find(o => o.value !== old)?.value ?? old); await wait(20); if (s.value !== old) return false } const box = $$('input[type=checkbox]'); for (const b of box) if (!b.matches(':disabled')) { await click(b); if (!b.checked) return false } await type('[name=name]', 'منى'); await click('button'); await wait(20); return JSON.parse(text('#sent') || '{}').terms === 'on'` },
                  { say: R`سعر وفرع تانيين جايين من برّه: وصلوا هما، والـ Console من غير أحمر`, run: R`const q = await render('App', { price: 450, branch: 'midan' }); if (!q || !q.querySelector('button')) return false; await click(q.querySelector('button')); await wait(20); const s = JSON.parse(q.querySelector('#sent')?.textContent || '{}'); return String(s.price) === '450' && s.branch === 'midan' && logs('error').length === 0` }
                ],
                bad: [
                  { why: "شال disabled من القايمة: الفرع وصل، وبيتغيّر", code: R`import { useState } from 'react'
export default function App({ price = 300, branch = 'nakheel' }) {
  const [sent, setSent] = useState(null)
  return <form onSubmit={e => { e.preventDefault(); setSent(Object.fromEntries(new FormData(e.currentTarget))) }}><input name="name" /><input name="price" value={price} readOnly /><select name="branch" defaultValue={branch}><option value="nakheel">النخيل</option><option value="midan">الميدان</option></select><p>وافقت على الشروط</p><input type="hidden" name="terms" value="on" /><button>احجز</button><pre id="sent">{sent && JSON.stringify(sent)}</pre></form>
}` },
                  { why: "disabled على الـ checkbox: مقفول ومبيوصلش", code: R`import { useState } from 'react'
export default function App({ price = 300, branch = 'nakheel' }) {
  const [sent, setSent] = useState(null)
  return <form onSubmit={e => { e.preventDefault(); setSent(Object.fromEntries(new FormData(e.currentTarget))) }}><input name="name" /><input name="price" value={price} readOnly /><p>{branch === 'nakheel' ? 'النخيل' : 'الميدان'}</p><input type="hidden" name="branch" value={branch} /><label><input type="checkbox" name="terms" defaultChecked disabled /> وافقت على الشروط</label><button>احجز</button><pre id="sent">{sent && JSON.stringify(sent)}</pre></form>
}` },
                  { why: "كله hidden: وصل، والمستخدم مش شايف هيدفع كام", code: R`import { useState } from 'react'
export default function App({ price = 300, branch = 'nakheel' }) {
  const [sent, setSent] = useState(null)
  return <form onSubmit={e => { e.preventDefault(); setSent(Object.fromEntries(new FormData(e.currentTarget))) }}><input name="name" /><input type="hidden" name="price" value={price} /><input type="hidden" name="branch" value={branch} /><input type="hidden" name="terms" value="on" /><button>احجز</button><pre id="sent">{sent && JSON.stringify(sent)}</pre></form>
}` },
                  { why: "القيم مكتوبة بالإيد في handleSubmit", code: R`import { useState } from 'react'
export default function App({ price = 300, branch = 'nakheel' }) {
  const [sent, setSent] = useState(null)
  return <form onSubmit={e => { e.preventDefault(); setSent({ ...Object.fromEntries(new FormData(e.currentTarget)), price: 300, branch: 'nakheel', terms: 'on' }) }}><input name="name" /><input value={price} disabled /><select value={branch} disabled><option value="nakheel">النخيل</option><option value="midan">الميدان</option></select><label><input type="checkbox" checked disabled /> وافقت على الشروط</label><button>احجز</button><pre id="sent">{sent && JSON.stringify(sent)}</pre></form>
}` }
                ],
                also: [R`import { useState } from 'react'

const branchNames = { nakheel: 'النخيل', midan: 'الميدان' }

export default function App({ price = 300, branch = 'nakheel' }) {
  const [sent, setSent] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(Object.fromEntries(new FormData(e.currentTarget)))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" /></label></p>
      <p><label>السعر <input name="price" value={price} readOnly /></label></p>
      <p><label>الفرع <select value={branch} onChange={() => {}}><option value="nakheel">النخيل</option><option value="midan">الميدان</option></select></label></p>
      <input type="hidden" name="branch" value={branch} />
      <p>وافقت على الشروط ✓</p>
      <input type="hidden" name="terms" value="on" />
      <button>احجز</button>
      <pre id="sent">{sent && JSON.stringify(sent)}</pre>
    </form>
  )
}`, R`import { useState } from 'react'
export default function App({ price = 300, branch = 'nakheel' }) {
  const [sent, setSent] = useState(null)
  function handleSubmit(e) { e.preventDefault(); setSent({ name: new FormData(e.currentTarget).get('name'), price, branch, terms: 'on' }) }
  return <form onSubmit={handleSubmit}><label>الاسم <input name="name" /></label><p>السعر {price}</p><select value={branch} disabled><option value="nakheel">النخيل</option><option value="midan">الميدان</option></select><label><input type="checkbox" checked disabled /> وافقت على الشروط</label><button>احجز</button><pre id="sent">{sent && JSON.stringify(sent)}</pre></form>
}`] },
              sol: R`~~~react 240 App.jsx
import { useState } from 'react'

const branchNames = { nakheel: 'النخيل', midan: 'الميدان' }

export default function App({ price = 300, branch = 'nakheel' }) {
  const [sent, setSent] = useState(null)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(Object.fromEntries(new FormData(e.currentTarget)))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" /></label></p>
      <p><label>السعر <input name="price" value={price} readOnly /></label></p>
      <p>الفرع: <strong>{branchNames[branch]}</strong></p>
      <input type="hidden" name="branch" value={branch} />
      <p>وافقت على الشروط ✓</p>
      <input type="hidden" name="terms" value="on" />
      <button>احجز</button>
      <pre id="sent">{sent && JSON.stringify(sent)}</pre>
    </form>
  )
}
~~~

- السعر خانة كتابة، فكلمة واحدة بتحلّه: [[readOnly]] بدل [[disabled]].
- الفرع والموافقة مش خانات كتابة، و [[readOnly]] لوحدها ملهاش أثر عليهم. فبقوا كلام للعين، وخانة [[hidden]] للإرسال.
- حل تاني سليم: تسيبهم [[disabled]]، وتاخد قيمهم في [[handleSubmit]] من الـ props مش من [[FormData]].
- كل ده بيتغيّر من DevTools في ثانية. السيرفر هو اللي بيقول السعر كام.` },
            { lvl: "تطبيق", t: R`**علّم الكلمة المهمة:** ملحوظة لموظف الاستقبال. المستخدم يحدد كلمة، والزرار يبقى «علّم: الكلمة»، ولما يدوسه تتحط بين نجمتين [[*كده*]]. من غير تحديد الزرار مقفول. (من قسم ٥)`,
              done: R`حدّدت كلمة في نص الجملة وعلّمتها: هي بس اللي بقت بين نجمتين، والباقي زي ما هو.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [note, setNote] = useState('حساسية من البنج')

  return (
    <main>
      <p><label>ملحوظة<br />
        <textarea value={note} onChange={e => setNote(e.target.value)} />
      </label></p>
      <button disabled>علّم</button>
      <p id="out">{note}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`من غير تحديد: الزرار مقفول، حتى لو المؤشر جوه الخانة`, run: R`const sel = async (a, b) => { const t = $('textarea'); t.focus(); t.setSelectionRange(a, b); t.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Shift' })); await wait(20) }; if (!$('textarea') || !$('button')) return false; const a = $('button').matches(':disabled'); await sel(3, 3); return a && $('button').matches(':disabled')` },
                  { say: R`حدّدت «البنج»: الزرار اتفتح ومكتوب عليه «علّم: البنج»`, run: R`const sel = async (a, b) => { const t = $('textarea'); t.focus(); t.setSelectionRange(a, b); t.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Shift' })); await wait(20) }; if (!$('textarea') || !$('button')) return false; await sel(10, 15); return !$('button').matches(':disabled') && text('button').replace(/[\u064B-\u0652]/g, '').includes('علم') && text('button').includes('البنج')` },
                  { say: R`دوسته: «حساسية من *البنج*»`, run: R`const sel = async (a, b) => { const t = $('textarea'); t.focus(); t.setSelectionRange(a, b); t.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Shift' })); await wait(20) }; if (!$('textarea') || !$('button')) return false; await sel(10, 15); await click('button'); await wait(20); return $('textarea').value === 'حساسية من *البنج*' && text('#out') === 'حساسية من *البنج*'` },
                  { say: R`كلمة متكررة وبعدها كلام: التانية هي اللي اتعلّمت، والباقي مكانه، والزرار اتقفل`, run: R`const sel = async (a, b) => { const t = $('textarea'); t.focus(); t.setSelectionRange(a, b); t.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Shift' })); await wait(20) }; if (!$('textarea') || !$('button')) return false; await type('textarea', 'بنج لا بنج تاني'); await sel(7, 10); await click('button'); await wait(20); return $('textarea').value === 'بنج لا *بنج* تاني' && $('button').matches(':disabled')` }
                ],
                bad: [
                  { why: "replace بالكلمة: بيعلّم أول واحدة، مش اللي اتحددت", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('حساسية من البنج'), [picked, setPicked] = useState('')
  return <main><textarea value={note} onChange={e => setNote(e.target.value)} onSelect={e => setPicked(e.target.value.slice(e.target.selectionStart, e.target.selectionEnd))} /><button disabled={!picked} onClick={() => { setNote(note.replace(picked, '*' + picked + '*')); setPicked('') }}>علّم: {picked}</button><p id="out">{note}</p></main>
}` },
                  { why: "التحديد مبيتصفّرش: دوسة تانية بتعلّم حروف غلط", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('حساسية من البنج'), [[a, b], setRange] = useState([0, 0])
  return <main><textarea value={note} onChange={e => setNote(e.target.value)} onSelect={e => setRange([e.target.selectionStart, e.target.selectionEnd])} /><button disabled={a === b} onClick={() => setNote(note.slice(0, a) + '*' + note.slice(a, b) + '*' + note.slice(b))}>علّم: {note.slice(a, b)}</button><p id="out">{note}</p></main>
}` },
                  { why: "نجمة واحدة: نسي اللي بعد التحديد", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('حساسية من البنج'), [[a, b], setRange] = useState([0, 0])
  return <main><textarea value={note} onChange={e => setNote(e.target.value)} onSelect={e => setRange([e.target.selectionStart, e.target.selectionEnd])} /><button disabled={a === b} onClick={() => { setNote(note.slice(0, a) + '*' + note.slice(a)); setRange([0, 0]) }}>علّم: {note.slice(a, b)}</button><p id="out">{note}</p></main>
}` },
                  { why: "الزرار بيتفتح مع أي مؤشر: فحص selectionEnd بس", code: R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('حساسية من البنج'), [[a, b], setRange] = useState([0, 0])
  return <main><textarea value={note} onChange={e => setNote(e.target.value)} onSelect={e => setRange([e.target.selectionStart, e.target.selectionEnd])} /><button disabled={!b} onClick={() => { setNote(note.slice(0, a) + '*' + note.slice(a, b) + '*' + note.slice(b)); setRange([0, 0]) }}>علّم: {note.slice(a, b)}</button><p id="out">{note}</p></main>
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [note, setNote] = useState('حساسية من البنج')
  const [range, setRange] = useState([0, 0])
  const [start, end] = range
  const word = note.slice(start, end)

  function handleMark() {
    setNote(note.slice(0, start) + '*' + word + '*' + note.slice(end))
    setRange([0, 0])
  }

  return (
    <main>
      <p><label>ملحوظة<br />
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          onSelect={e => setRange([e.target.selectionStart, e.target.selectionEnd])}
        />
      </label></p>
      <button disabled={word === ''} onClick={handleMark}>علم{word && ': ' + word}</button>
      <p id="out">{note}</p>
    </main>
  )
}`, R`import { useState } from 'react'
export default function App() {
  const [note, setNote] = useState('حساسية من البنج')
  const [range, setRange] = useState(null)
  const word = range ? note.substring(range.start, range.end) : ''
  function mark() {
    const { start, end } = range
    setNote(n => [n.slice(0, start), '*', n.slice(start, end), '*', n.slice(end)].join(''))
    setRange(null)
  }
  return (
    <main>
      <label htmlFor="n">ملحوظة</label>
      <textarea id="n" value={note} onChange={e => { setNote(e.target.value); setRange(null) }}
        onSelect={({ target: t }) => setRange(t.selectionStart === t.selectionEnd ? null : { start: t.selectionStart, end: t.selectionEnd })} />
      <button type="button" disabled={word === ''} onClick={mark}>{word ? 'علّم: ' + word : 'علّم'}</button>
      <p id="out">{note}</p>
    </main>
  )
}`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'

export default function App() {
  const [note, setNote] = useState('حساسية من البنج')
  const [range, setRange] = useState([0, 0])
  const [start, end] = range
  const word = note.slice(start, end)

  function handleMark() {
    setNote(note.slice(0, start) + '*' + word + '*' + note.slice(end))
    setRange([0, 0])
  }

  return (
    <main>
      <p><label>ملحوظة<br />
        <textarea
          value={note}
          onChange={e => setNote(e.target.value)}
          onSelect={e => setRange([e.target.selectionStart, e.target.selectionEnd])}
        />
      </label></p>
      <button disabled={word === ''} onClick={handleMark}>علّم{word && ': ' + word}</button>
      <p id="out">{note}</p>
    </main>
  )
}
~~~

- الـ state مكان التحديد، والكلمة محسوبة منه. لو حفظت الكلمة نفسها، [[replace]] هتعلّم أول «بنج» في الجملة حتى لو حدّدت التانية.
- الدوسة على الزرار بتاخد الـ focus من الخانة، والتحديد محفوظ عندك فمش مشكلة.
- [[setRange([0, 0])]] بعد التعليم: الأرقام القديمة بقت بتشاور على حروف تانية بعد ما زاد نجمتين.
- التحديد اللي بيتعمل من الكود مبينادِيش [[onSelect]]. اللي بينادِيه الماوس والكيبورد.` },
            { lvl: "تحدي", t: R`**راجع قبل ما تبعت:** نفس الفورم، وزرار «راجع» بيقفله للقراية ويبيّن «عدّل» و«ابعت». المستخدم يقرا وينسخ وميعدّلش. «عدّل» بيرجّعه يكتب وكلامه مكانه، و«ابعت» بيوصّل الأربعة في [[#sent]]. من غير state للخانات. (من قسم ١)`,
              done: R`في المراجعة مفيش حاجة تتغيّر، والأربعة وصلوا، والرجوع للتعديل مضيّعش حرف.`,
              work: { react: true, h: 280, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [isReview, setIsReview] = useState(false)
  const [sent, setSent] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!isReview) return setIsReview(true)
    setSent([...new FormData(e.currentTarget)].map(pair => pair.join('=')).join(' '))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" required disabled={isReview} /></label></p>
      <p><label>ملحوظة <textarea name="note" disabled={isReview} /></label></p>
      <p><label>الفرع <select name="branch" disabled={isReview}>
        <option value="nakheel">النخيل</option>
        <option value="midan">الميدان</option>
      </select></label></p>
      <p><label><input type="checkbox" name="sms" disabled={isReview} /> رسالة قبل الدور</label></p>
      <button id="go">{isReview ? 'ابعت' : 'راجع'}</button>{' '}
      {isReview && <button id="edit">عدّل</button>}
      <p id="sent">{sent}</p>
    </form>
  )
}`,
                checks: [
                  { say: R`في المراجعة: الاسم والملحوظة للقراية بس، ومش باهتين، والفرع والـ checkbox مبيتغيّروش`, run: R`const fill = async () => { await type('[name=name]', 'منى'); await type('[name=note]', 'الصبح'); const s = $('select'); await type(s, 'midan'); await click('input[type=checkbox]') }; if (!$('[name=name]') || !$('select')) return false; await fill(); await click('#go'); await wait(20); const n = $('input[name=name]'), t = $('textarea[name=note]'); if (!n || !t || !n.readOnly || !t.readOnly || n.matches(':disabled') || t.matches(':disabled')) return false; const s = $$('select').find(x => x.getClientRects().length), c = $$('input[type=checkbox]').find(x => x.getClientRects().length); return (!s || s.matches(':disabled')) && (!c || c.matches(':disabled'))` },
                  { say: R`«ابعت» وصّل الأربعة، وكل واحد مرة واحدة`, run: R`const fill = async () => { await type('[name=name]', 'منى'); await type('[name=note]', 'الصبح'); await type('select', 'midan'); await click('input[type=checkbox]') }; if (!$('[name=name]') || !$('select')) return false; await fill(); await click('#go'); await wait(20); await click('#go'); await wait(20); return text('#sent').split(' ').sort().join(' ') === ['branch=midan', 'name=منى', 'note=الصبح', 'sms=on'].sort().join(' ')` },
                  { say: R`«عدّل» مبعتش حاجة، وكل اللي اتكتب مكانه وبيتعدّل`, run: R`const fill = async () => { await type('[name=name]', 'منى'); await type('[name=note]', 'الصبح'); await type('select', 'midan'); await click('input[type=checkbox]') }; if (!$('[name=name]') || !$('select')) return false; await fill(); await click('#go'); await wait(20); if (!$('#edit')) return false; await click('#edit'); await wait(20); if (text('#sent') !== '' || $('#edit')) return false; const ok = $('[name=name]').value === 'منى' && $('textarea').value === 'الصبح' && $('select').value === 'midan' && $('input[type=checkbox]').checked; await type('[name=name]', 'منى علي'); await click('#go'); await wait(20); await click('#go'); await wait(20); return ok && text('#sent').includes('name=منى علي') && text('#sent').includes('branch=midan')` },
                  { say: R`الـ checkbox مش متعلّمة: [[sms]] مبتوصلش`, run: R`if (!$('[name=name]')) return false; await type('[name=name]', 'كريم'); await click('#go'); await wait(20); await click('#go'); await wait(20); return text('#sent').includes('name=كريم') && text('#sent').includes('branch=nakheel') && !text('#sent').includes('sms')` },
                  { say: R`الكتابة من غير ولا رسمة`, run: R`if (!$('[name=name]')) return false; const b = renders('App'); await type('[name=name]', 'كريم'); await type('textarea', 'كلام'); return renders('App') === b && b > 0 && !!$('#go')` }
                ],
                bad: [
                  { why: "readOnly على الكل: الـ checkbox والقايمة لسه بيتغيّروا في المراجعة", code: R`import { useState } from 'react'
export default function App() {
  const [isReview, setIsReview] = useState(false), [sent, setSent] = useState('')
  function handleSubmit(e) { e.preventDefault(); if (!isReview) return setIsReview(true); setSent([...new FormData(e.currentTarget)].map(p => p.join('=')).join(' ')) }
  return <form onSubmit={handleSubmit}><input name="name" readOnly={isReview} /><textarea name="note" readOnly={isReview} /><select name="branch"><option value="nakheel">النخيل</option><option value="midan">الميدان</option></select><input type="checkbox" name="sms" readOnly={isReview} /><button id="go">{isReview ? 'ابعت' : 'راجع'}</button>{isReview && <button id="edit" type="button" onClick={() => setIsReview(false)}>عدّل</button>}<p id="sent">{sent}</p></form>
}` },
                  { why: "disabled على القايمة والـ checkbox من غير بديل: مبيوصلوش", code: R`import { useState } from 'react'
export default function App() {
  const [isReview, setIsReview] = useState(false), [sent, setSent] = useState('')
  function handleSubmit(e) { e.preventDefault(); if (!isReview) return setIsReview(true); setSent([...new FormData(e.currentTarget)].map(p => p.join('=')).join(' ')) }
  return <form onSubmit={handleSubmit}><input name="name" readOnly={isReview} /><textarea name="note" readOnly={isReview} /><select name="branch" disabled={isReview}><option value="nakheel">النخيل</option><option value="midan">الميدان</option></select><input type="checkbox" name="sms" disabled={isReview} /><button id="go">{isReview ? 'ابعت' : 'راجع'}</button>{isReview && <button id="edit" type="button" onClick={() => setIsReview(false)}>عدّل</button>}<p id="sent">{sent}</p></form>
}` },
                  { why: "«عدّل» من غير type: بيبعت", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState(null), [sent, setSent] = useState('')
  const isReview = saved !== null
  function handleSubmit(e) { e.preventDefault(); if (!isReview) return setSaved([...new FormData(e.currentTarget)]); setSent(saved.map(p => p.join('=')).join(' ')) }
  return <form onSubmit={handleSubmit}><input name="name" readOnly={isReview} /><textarea name="note" readOnly={isReview} /><select name="branch" disabled={isReview}><option value="nakheel">النخيل</option><option value="midan">الميدان</option></select><input type="checkbox" name="sms" disabled={isReview} /><button id="go">{isReview ? 'ابعت' : 'راجع'}</button>{isReview && <button id="edit" onClick={() => setSaved(null)}>عدّل</button>}<p id="sent">{sent}</p></form>
}` },
                  { why: "المراجعة شاشة تانية مكان الفورم: «عدّل» بيرجع فاضي", code: R`import { useState } from 'react'
export default function App() {
  const [saved, setSaved] = useState(null), [sent, setSent] = useState('')
  if (saved) return <form onSubmit={e => { e.preventDefault(); setSent(saved.map(p => p.join('=')).join(' ')) }}><input name="name" readOnly value={saved[0][1]} /><textarea name="note" readOnly value={saved[1][1]} /><button id="go">ابعت</button><button id="edit" type="button" onClick={() => setSaved(null)}>عدّل</button><p id="sent">{sent}</p></form>
  return <form key="edit" onSubmit={e => { e.preventDefault(); setSaved([...new FormData(e.currentTarget)]) }}><input name="name" /><textarea name="note" /><select name="branch"><option value="nakheel">النخيل</option><option value="midan">الميدان</option></select><input type="checkbox" name="sms" /><button id="go">راجع</button><p id="sent">{sent}</p></form>
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [review, setReview] = useState(null)
  const [sent, setSent] = useState('')
  const isReview = review !== null

  function handleSubmit(e) {
    e.preventDefault()
    if (!isReview) {
      setReview([...new FormData(e.currentTarget)])
      return
    }
    setSent(review.map(pair => pair.join('=')).join(' '))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" required readOnly={isReview} /></label></p>
      <p><label>ملحوظة <textarea name="note" readOnly={isReview} /></label></p>
      <fieldset disabled={isReview}><p><label>الفرع <select name="branch">
        <option value="nakheel">النخيل</option>
        <option value="midan">الميدان</option>
      </select></label></p>
      <p><label><input type="checkbox" name="sms" /> رسالة قبل الدور</label></p></fieldset>
      <button id="go" onClick={e => e.detail > 1 && e.preventDefault()}>{isReview ? 'ابعت' : 'راجع'}</button>{' '}
      {isReview && <button id="edit" type="button" onClick={() => setReview(null)}>عدّل</button>}
      <p id="sent">{sent}</p>
    </form>
  )
}`, R`import { useState } from 'react'
export default function App() {
  const [review, setReview] = useState(null)
  const [sent, setSent] = useState('')
  const locked = review !== null
  function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (!locked) return setReview({ branch: data.get('branch'), sms: data.has('sms') })
    setSent([...data].map(p => p.join('=')).join(' '))
  }
  return (
    <form onSubmit={handleSubmit}>
      <label>الاسم <input name="name" readOnly={locked} /></label>
      <label>ملحوظة <textarea name="note" readOnly={locked} /></label>
      <label>الفرع <select name="branch" disabled={locked}><option value="nakheel">النخيل</option><option value="midan">الميدان</option></select></label>
      <label><input type="checkbox" name="sms" disabled={locked} /> رسالة</label>
      {locked && <input type="hidden" name="branch" value={review.branch} />}
      {locked && review.sms && <input type="hidden" name="sms" value="on" />}
      <button id="go">{locked ? 'ابعت' : 'راجع'}</button>
      {locked && <button id="edit" type="button" onClick={() => setReview(null)}>عدّل</button>}
      <p id="sent">{sent}</p>
    </form>
  )
}`] },
              sol: R`~~~react 280 App.jsx
import { useState } from 'react'

export default function App() {
  const [review, setReview] = useState(null)
  const [sent, setSent] = useState('')
  const isReview = review !== null

  function handleSubmit(e) {
    e.preventDefault()
    if (!isReview) {
      setReview([...new FormData(e.currentTarget)])
      return
    }
    setSent(review.map(pair => pair.join('=')).join(' '))
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم <input name="name" required readOnly={isReview} /></label></p>
      <p><label>ملحوظة <textarea name="note" readOnly={isReview} /></label></p>
      <p><label>الفرع <select name="branch" disabled={isReview}>
        <option value="nakheel">النخيل</option>
        <option value="midan">الميدان</option>
      </select></label></p>
      <p><label><input type="checkbox" name="sms" disabled={isReview} /> رسالة قبل الدور</label></p>
      <button id="go" onClick={e => e.detail > 1 && e.preventDefault()}>{isReview ? 'ابعت' : 'راجع'}</button>{' '}
      {isReview && <button id="edit" type="button" onClick={() => setReview(null)}>عدّل</button>}
      <p id="sent">{sent}</p>
    </form>
  )
}
~~~

- القيم اتلمّت **لحظة «راجع»**، والخانات كلها لسه مفتوحة. بعدها القايمة والـ checkbox بقوا [[disabled]] ومش هيوصلوا، بس اللي محتاجينه بقى عندنا.
- [[isReview]] محسوبة من [[review]]: فيه حاجة بتتراجع، يبقى إحنا في المراجعة. مفيش state تانية تنساها.
- النص بـ [[readOnly]] عشان يتنسخ ويتقري. القايمة والـ checkbox ملهمش غير [[disabled]].
- **الدبل كليك على «راجع»:** نفس الزرار بقى «ابعت» تحت الماوس، فالضغطة التانية كانت هتبعت من غير مراجعة. [[e.detail]] رقم الضغطة في السلسلة، فأي حاجة بعد الأولى مبتبعتش.
- «عدّل» عليه [[type="button"]]، ومن غيره كان بيبعت. والخانات متشالتش من الصفحة، فالكلام مكانه.` }
          ],
          sol: R`مع [[readOnly]] السعر وصل: [[{"name":"منى","price":"300","number":"12"}]]. و Tab وقف على الاسم، وبعده السعر، وبعده رقم الدور، وبعده الزرار. قبلها كان بيعدّي السعر.`,
          ref: [{ t: "React: <input>", url: "https://react.dev/reference/react-dom/components/input" }, { t: "React: <textarea>", url: "https://react.dev/reference/react-dom/components/textarea" }, { t: "MDN: readonly", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/readonly" }, { t: "MDN: capture", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/capture" }]
        },
        {
          cmd: "useId",
          title: "اربط الـ label والوصف بالخانة: useId والـ aria",
          learn: R`تعمل component لخانة تتكرر في الصفحة من غير ما الـ ids تتخبط، وتربط بيها اسمها ووصفها ورسالة غلطها، وتشوف بنفسك قارئ الشاشة هيقول إيه، وتفهم تحذيرات [[aria-*]].`,
          out: R`خانة باسورد تستخدمها ١٠ مرات: كل label بيفتح بتاعته، والغلط بيتسمع مع الخانة.`,
          pre: [{ to: "react/خصائص input و textarea", why: R`الـ label حوالين الخانة` }, { to: "css/aria", why: R`الاسم والوصف في شجرة الـ accessibility` }, { to: "react/قواعد الـ hooks", why: R`[[useId]] واحدة منهم` }],
          desc: R`لما الـ label مينفعش يلف الخانة، أو يبقى تحتها وصف ورسالة غلط، الربط بيبقى بـ [[id]]. والـ component بيتكرر، والـ [[id]] لازم يبقى واحد في الصفحة. [[useId]] بترجّع id مختلف لكل نسخة، وثابت طول ما النسخة موجودة.`,
          example: R`function PhoneField({ error }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id}>الموبايل</label>
      <input id={id} name="phone" aria-invalid={!!error} aria-describedby={id + '-error'} />
      <p id={id + '-error'}>{error}</p>
    </div>
  )
}`,
          try: R`في صندوق قسم ١ دوس على كل label وشوف المؤشر راح فين. وبعدها افتح الموقع في Chrome، ومن DevTools ‏← Elements ‏← Accessibility اختار الخانة واقرا [[Name]] و [[Description]].`,
          flag: "script",
          deep: {
            why: R`الـ [[id]] في HTML زي اسم الشارع: واحد في الصفحة كلها. والـ component زي قالب بيتكرر. الاتنين مينفعوش سوا إلا لو كل نسخة خدت id بتاعها.`,
            how: R`React بتعمل الـ id مرة وبتحفظه مع النسخة، زي الـ state، فبيفضل زي ما هو مع كل رسمة. ولو الصفحة اترسمت على السيرفر الأول، بتبنيه من مكان الـ component في الشجرة، فبيطلع نفسه في المتصفح. و [[aria-describedby]] و [[htmlFor]] مجرد كلام بيتقارن بالـ id: المتصفح بيدوّر على عنصر بنفس الـ id وياخد نصه.`,
            when: R`[[htmlFor]] و [[aria-describedby]] و [[aria-labelledby]]، و [[name]] لمجموعة radio بتتكرر. لو الـ label يقدر يلف الخانة ومفيش وصف، مش محتاجها.`,
            mistakes: R`id مكتوب بالإيد جوه component (المشكلة). و [[useId]] كـ [[key]] في قايمة (قسم ٤). و [[ariaLabel]] بدل [[aria-label]] (قسم ٣). ورسالة غلط بلون أحمر بس، من غير ربط (قسم ٢).`
          },
          teach: R`## المشكلة: دوست على «الباسورد الجديد»، فكتبت في القديم

نفس الـ component مرتين. دوس على **كلمة** «الباسورد الجديد»، مش على خانتها، واكتب:

~~~react 200 دوس على الكلمة التانية App.jsx
function PasswordField({ label, hint }) {
  return (
    <p>
      <label htmlFor="password">{label}</label>{' '}
      <input id="password" type="password" aria-describedby="hint" />
      <br /><small id="hint">{hint}</small>
    </p>
  )
}

export default function App() {
  return (
    <main>
      <PasswordField label="الباسورد القديم" hint="اللي بتدخل بيه دلوقتي" />
      <PasswordField label="الباسورد الجديد" hint="8 حروف على الأقل" />
    </main>
  )
}
~~~

المؤشر راح لأول خانة. [[htmlFor="password"]] بيدوّر على أول عنصر بالـ id ده، وفيه اتنين. قارئ الشاشة حاله أسوأ. ده اللي في شجرة الـ accessibility بتاعة Chrome:

| الخانة | الاسم | الوصف |
|---|---|---|
| الأولى | الباسورد القديم الباسورد الجديد | اللي بتدخل بيه دلوقتي |
| التانية | **من غير اسم** | اللي بتدخل بيه دلوقتي |

---

## ١. id لكل نسخة: [[useId]]

~~~react 220 دلوقتي دوس على أي كلمة App.jsx
import { useId } from 'react'

function PasswordField({ label, hint }) {
  const id = useId()
  return (
    <p>
      <label htmlFor={id}>{label}</label>{' '}
      <input id={id} type="password" aria-describedby={id + '-hint'} />
      <br /><small id={id + '-hint'}>{hint}</small> <code dir="ltr">{id}</code>
    </p>
  )
}

export default function App() {
  return (
    <main>
      <PasswordField label="الباسورد القديم" hint="اللي بتدخل بيه دلوقتي" />
      <PasswordField label="الباسورد الجديد" hint="8 حروف على الأقل" />
    </main>
  )
}
~~~

- [[useId()]] hook من غير parameters: فوق في الـ component، مش جوه [[if]] ولا loop. محتاجها لكل عنصر في قايمة؟ اعمل للعنصر component، ونادِ [[useId]] جواه.
- طلعت [[_r_0_]] و [[_r_1_]]. متبنيش على شكلها، اتغيّر قبل كده بين النسخ.
- نداء واحد يكفي الـ component كله: زوّد عليه [['-hint']] و [['-error']] لباقي العناصر.

---

## ٢. الوصف ورسالة الغلط يتسمعوا مع الخانة

اللي شايف بيلاقي الكلام الأحمر تحت الخانة. اللي بيسمع واقف جوه الخانة، ومش هيعرف إن فيه كلام تحتها إلا لو ربطته. اكتب ٤ أرقام ودوس «احجز»:

~~~react 230 اكتب رقم ناقص واحجز App.jsx
import { useId, useState } from 'react'

function Field({ label, hint, error, ...rest }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id}>{label}</label>{' '}
      <input id={id} {...rest} aria-invalid={!!error} aria-describedby={id + '-hint ' + id + '-error'} />
      <p id={id + '-hint'}>{hint}</p>
      <p id={id + '-error'} role="alert" style={{ color: '#c62828' }}>{error}</p>
    </div>
  )
}

export default function App() {
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const phone = new FormData(e.currentTarget).get('phone')
    setError(/^01\d{9}$/.test(phone) ? '' : 'الرقم 11 رقم وبيبدأ بـ 01')
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الموبايل" name="phone" type="tel" hint="هنبعتلك رسالة قبل دورك" error={error} />
      <button>احجز</button>
    </form>
  )
}
~~~

| | قبل الغلط | بعده |
|---|---|---|
| **الاسم** | الموبايل | الموبايل |
| **الوصف** | هنبعتلك رسالة قبل دورك | هنبعتلك رسالة قبل دورك الرقم 11 رقم وبيبدأ بـ 01 |
| **[[invalid]]** | false | **true** |

- [[aria-describedby]] بتاخد id أو أكتر بمسافة بينهم، والكلام بيتقري بالترتيب بعد الاسم.
- [[aria-invalid]] بتقول «القيمة دي فيها غلط». من غيرها الغلط لون أحمر وبس.
- [[role="alert"]] بيخلّي الرسالة تتقال أول ما تظهر، من غير ما المستخدم يروحلها. عشان كده الـ [[<p>]] موجودة من الأول وفاضية.

---

## ٣. [[aria-*]] بالشرطة، والغلطة الإملائية بتتكلم

أغلب خصائص HTML في React بقت camelCase. دي لأ: [[aria-label]] و [[aria-describedby]] زي ما هي. افتح الـ Console:

~~~react 150 غلطتين إملا App.jsx
export default function App() {
  return (
    <main>
      <p id="title">بيانات الحجز</p>
      <input aria-labeledby="title" />{' '}
      <input ariaLabel="السعر" />
    </main>
  )
}
~~~

~~~text الـ Console
Invalid aria prop $__btaria-labeledby$__bt
on <input> tag.
Invalid ARIA attribute $__btariaLabel$__bt.
Did you mean $__btaria-label$__bt?
~~~

- الأولى أصلها [[labelledby]] بحرفين L، وأكتر واحدة بتتكتب غلط. Chrome بيعدّيها والخانة ليها اسم، بس دي مش في المواصفة فمتعتمدش على غيره. و TypeScript مبيمسكهاش.
- التانية [[aria-label]] بالشرطة. خانتها **من غير اسم خالص**، والشاشة شكلها سليم.
- و [[aria-role]] غلطة مشهورة برضه: الصح [[role]] لوحدها.

---

## ٤. وليه مش عدّاد؟

[[let next = 0]] برّه، و [[const id = 'f' + next++]] جوه. اكتب ٣ حروف وراقب الـ id:

~~~react 190 اكتب ٣ حروف App.jsx
import { useId, useState } from 'react'

let next = 0

export default function App() {
  const counterId = 'f' + next++
  const id = useId()
  const [name, setName] = useState('')
  return (
    <main>
      <p><input value={name} onChange={e => setName(e.target.value)} placeholder="الاسم" /></p>
      <p>العدّاد: {counterId}</p>
      <p>useId: <code dir="ltr">{id}</code></p>
    </main>
  )
}
~~~

العدّاد id جديد **مع كل حرف**، لأنه تغيير جوه الرسم. ولو حفظته في state بيفضل فيه مشكلة أكبر: لما الصفحة تترسم على السيرفر الأول، ترتيب العدّ في المتصفح ممكن يختلف، فالـ HTML اللي وصل فيه id، والمتصفح مستني غيره. [[useId]] ساعتها بتتبني من مكان الـ component في الشجرة، والشجرة واحدة في الناحيتين. (السيرفر في درس «SSR و hydration».)

**متستخدمهاش** كـ [[key]] في قايمة، ولا كمفتاح لبيانات متخزنة: الاتنين بيتاخدوا من البيانات نفسها. ومن الـ docs: لسه مش متاحة في الـ Server Components اللي [[async]].

---

## الخلاصة

| عايز | تكتب |
|---|---|
| label بعيد عن خانته | [[const id = useId()]] و [[htmlFor={id}]] |
| وصف | [[aria-describedby={id + '-hint'}]] |
| خانة غلط | [[aria-invalid={!!error}]]، والرسالة في الوصف |
| رسالة تتقال أول ما تظهر | [[role="alert"]] |
| تتأكد | DevTools ‏← Elements ‏← Accessibility |

---

## للرجوع: تطبيقين React في صفحة واحدة

لوحة متقسّمة بين فريقين، وكل فريق بينزّل React بتاعته: كل نسخة بتبدأ العدّ من الأول، فالـ ids بتتكرر. الحل [[identifierPrefix]]: كلمة قبل كل id في التطبيق ده.

~~~jsx main.jsx
const box = document.querySelector('#menu')
createRoot(box, { identifierPrefix: 'menu-' }).render(<Menu />)
~~~

### العدّ بيثبت

هنا بنرسم نفس الخانة مرتين كل واحدة لوحدها (زي تطبيقين)، وبعدها بـ prefix لكل واحد، ونعدّ الـ ids المتكررة:

~~~react 150 متكرر قبل وبعد App.jsx
import { useId } from 'react'
import { renderToString } from 'react-dom/server'

function Field() {
  const id = useId()
  return <label htmlFor={id}>الاسم <input id={id} /></label>
}

function countRepeated(html) {
  const box = document.createElement('div')
  box.innerHTML = html
  const ids = [...box.querySelectorAll('[id]')].map(el => el.id)
  return ids.length - new Set(ids).size
}

const plain = renderToString(<Field />) + renderToString(<Field />)
const safe = renderToString(<Field />, { identifierPrefix: 'menu-' }) + renderToString(<Field />, { identifierPrefix: 'cart-' })

export default function App() {
  return <p>من غير prefix: {countRepeated(plain)} متكرر. بـ prefix: {countRepeated(safe)}</p>
}
~~~

لو التطبيقين بيستخدموا **نفس نسخة** React المتحمّلة، العدّاد مشترك ومش هيتكرروا: جرّبنا [[createRoot]] مرتين من نفس الملف وطلعوا مختلفين.`,
          lines: [
            R`component بيتكرر، والأب بيبعت الغلطة.`,
            R`id لكل نسخة، وثابت طول ما هي موجودة.`,
            R`من هنا وصف اللي هيظهر على الشاشة.`,
            R`حاوية بتلم الخانة واسمها ورسالتها.`,
            R`الـ label بيشاور على الخانة.`,
            R`[[!!error]] بتحوّل الرسالة لـ true أو false، والوصف بيشاور على الرسالة.`,
            R`الرسالة بنفس الـ id وزيادة.`,
            R`نهاية الحاوية، والتلاتة جواها.`,
            R`قفلة القوس.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا كأنك قارئ شاشة:** جنب كل خانة اكتب الاسم اللي هيتقال، والوصف لو فيه. (من المشكلة وقسم ٢ و ٣)

~~~jsx
<p id="t">بيانات منى</p>
<p id="h">بالأرقام بس</p>
<label>العمر <input aria-describedby="h" /></label>
<input placeholder="الموبايل" />
<label htmlFor="mail">الإيميل</label><input id="email" />
<input aria-label="كود الخصم" aria-describedby="missing h" />
<label htmlFor="note">ملحوظة</label><input id="note" aria-labelledby="t" />
~~~`,
              done: R`٥ خانات، وجنب كل واحدة اسم ووصف، أو «من غير».`,
              sol: R`~~~react 230 App.jsx
export default function App() {
  return (
    <main>
      <p id="t">بيانات منى</p>
      <p id="h">بالأرقام بس</p>
      <p><label>العمر <input aria-describedby="h" /></label></p>
      <p><input placeholder="الموبايل" /></p>
      <p><label htmlFor="mail">الإيميل</label> <input id="email" /></p>
      <p><input aria-label="كود الخصم" aria-describedby="missing h" /></p>
      <p><label htmlFor="note">ملحوظة</label> <input id="note" aria-labelledby="t" /></p>
    </main>
  )
}
~~~

| الخانة | الاسم | الوصف |
|---|---|---|
| 1 | العمر | بالأرقام بس |
| 2 | الموبايل | من غير |
| 3 | **من غير** | من غير |
| 4 | كود الخصم | بالأرقام بس |
| 5 | **بيانات منى** | من غير |

الجدول من شجرة الـ accessibility في Chrome.

- **2:** المتصفح بياخد الـ placeholder اسم لما ميلاقيش غيره. أحسن من مفيش، بس بيختفي من الشاشة.
- **3:** [[mail]] و [[email]]: حرف واحد، والربط مش شغال، ومن غير أي رسالة. ده اللي [[useId]] بيشيله: الاسم متغير بيتكتب مرة.
- **4:** id مش موجود بيتعدّى، والباقي بيتقري.
- **5:** [[aria-labelledby]] بتكسب الـ label. «ملحوظة» ظاهرة على الشاشة، ومبتتقالش.` },
            { lvl: "سريع", t: R`**صلّح الخانة المتكررة:** ٣ خانات من نفس الـ component. دوس على «موبايل المرافق»: المؤشر بيروح لـ «موبايلك»، وكلهم وصفهم وصف الأولى. (من المشكلة وقسم ١)`,
              done: R`كل كلمة بتفتح خانتها، وكل خانة بوصفها، ومفيش id متكرر في الصفحة، حتى لو زوّدت رابعة.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`function PhoneField({ label, hint }) {
  return (
    <div>
      <label htmlFor="phone">{label}</label>{' '}
      <input id="phone" type="tel" aria-describedby="phone-hint" />
      <p id="phone-hint">{hint}</p>
    </div>
  )
}

export default function App() {
  return (
    <main>
      <PhoneField label="موبايلك" hint="هنبعتلك عليه رسالة" />
      <PhoneField label="موبايل المرافق" hint="لو حد جاي معاك" />
      <PhoneField label="رقم الطوارئ" hint="مش هنكلمه غير للضرورة" />
    </main>
  )
}`,
                checks: [
                  { say: R`كل خانة ليها label واحد، وهو بتاعها`, run: R`const all = $$('input'); return all.length === 3 && all.map(i => i.labels.length === 1 && i.labels[0].textContent.trim()).join() === 'موبايلك,موبايل المرافق,رقم الطوارئ'` },
                  { say: R`كل خانة وصفها هو السطر اللي تحتها`, run: R`const d = i => (i.getAttribute('aria-describedby') || '').split(/\s+/).map(x => document.getElementById(x)?.textContent ?? '').join(' ').trim(); return $$('input').length === 3 && $$('input').map(d).join() === 'هنبعتلك عليه رسالة,لو حد جاي معاك,مش هنكلمه غير للضرورة'` },
                  { say: R`مفيش id متكرر، ونسختين زيادة **بنفس الكلام** ليهم ids لوحدهم`, run: R`await render('PhoneField', { label: 'موبايلك', hint: 'س' }); await render('PhoneField', { label: 'موبايلك', hint: 'س' }); const ids = $$('[id]').map(e => e.id).filter(x => x && x !== 'root'); return $$('input').length === 5 && new Set(ids).size === ids.length && $$('input').every(i => i.labels.length === 1)` },
                  { say: R`الـ id مبيتغيّرش مع رسمة جديدة`, run: R`const q = await render('PhoneField', { label: 'أ', hint: 'ب' }); const i = q && q.querySelector('input'); if (!i || !i.labels.length) return false; const before = i.id || i.getAttribute('aria-describedby'); await q.set({ hint: 'ج' }); return (i.id || i.getAttribute('aria-describedby')) === before && q.querySelector('input') === i` }
                ],
                bad: [
                  { why: "الـ id من الـ label: نسختين بنفس الكلام بيتخبطوا", code: R`function PhoneField({ label, hint }) {
  const id = label.replaceAll(' ', '-')
  return <div><label htmlFor={id}>{label}</label><input id={id} aria-describedby={id + '-hint'} /><p id={id + '-hint'}>{hint}</p></div>
}
export default function App() { return <main><PhoneField label="موبايلك" hint="هنبعتلك عليه رسالة" /><PhoneField label="موبايل المرافق" hint="لو حد جاي معاك" /><PhoneField label="رقم الطوارئ" hint="مش هنكلمه غير للضرورة" /></main> }` },
                  { why: "عدّاد جوه الرسم: id جديد مع كل رسمة", code: R`let next = 0
function PhoneField({ label, hint }) {
  const id = 'f' + next++
  return <div><label htmlFor={id}>{label}</label><input id={id} aria-describedby={id + '-hint'} /><p id={id + '-hint'}>{hint}</p></div>
}
export default function App() { return <main><PhoneField label="موبايلك" hint="هنبعتلك عليه رسالة" /><PhoneField label="موبايل المرافق" hint="لو حد جاي معاك" /><PhoneField label="رقم الطوارئ" hint="مش هنكلمه غير للضرورة" /></main> }` },
                  { why: "useId للـ label بس، والوصف لسه ثابت", code: R`import { useId } from 'react'
function PhoneField({ label, hint }) {
  const id = useId()
  return <div><label htmlFor={id}>{label}</label><input id={id} aria-describedby="phone-hint" /><p id="phone-hint">{hint}</p></div>
}
export default function App() { return <main><PhoneField label="موبايلك" hint="هنبعتلك عليه رسالة" /><PhoneField label="موبايل المرافق" hint="لو حد جاي معاك" /><PhoneField label="رقم الطوارئ" hint="مش هنكلمه غير للضرورة" /></main> }` },
                  { why: "useId مرتين، والـ label بيشاور على واحد والخانة بالتاني", code: R`import { useId } from 'react'
function PhoneField({ label, hint }) {
  const a = useId(), b = useId()
  return <div><label htmlFor={a}>{label}</label><input id={b} aria-describedby={b + '-hint'} /><p id={b + '-hint'}>{hint}</p></div>
}
export default function App() { return <main><PhoneField label="موبايلك" hint="هنبعتلك عليه رسالة" /><PhoneField label="موبايل المرافق" hint="لو حد جاي معاك" /><PhoneField label="رقم الطوارئ" hint="مش هنكلمه غير للضرورة" /></main> }` }
                ],
                also: [R`import { useId } from 'react'
const PhoneField = ({ label, hint }) => {
  const hintId = useId()
  return <div><label>{label}<input type="tel" aria-describedby={hintId} /></label><p id={hintId}>{hint}</p></div>
}
export default function App() { return <main><PhoneField label="موبايلك" hint="هنبعتلك عليه رسالة" /><PhoneField label="موبايل المرافق" hint="لو حد جاي معاك" /><PhoneField label="رقم الطوارئ" hint="مش هنكلمه غير للضرورة" /></main> }`] },
              sol: R`~~~react 240 App.jsx
import { useId } from 'react'

function PhoneField({ label, hint }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id}>{label}</label>{' '}
      <input id={id} type="tel" aria-describedby={id + '-hint'} />
      <p id={id + '-hint'}>{hint}</p>
    </div>
  )
}

export default function App() {
  return (
    <main>
      <PhoneField label="موبايلك" hint="هنبعتلك عليه رسالة" />
      <PhoneField label="موبايل المرافق" hint="لو حد جاي معاك" />
      <PhoneField label="رقم الطوارئ" hint="مش هنكلمه غير للضرورة" />
    </main>
  )
}
~~~

- الـ id بقى متغير بيتكتب مرة، والأربعة أماكن بياخدوا منه.
- **«هعمله من الـ label»:** شغال لحد ما يبقى فيه خانتين بنفس الكلام في صفحة واحدة، وده بيحصل: نافذة «عدّل» مفتوحة فوق نفس الفورم.
- **عدّاد برّه:** بيشتغل أول رسمة، وبعدها الـ id بيتغيّر مع كل حرف.
- لو لفّيت الخانة بالـ [[<label>]] هتحتاج id للوصف بس. حل سليم وأقصر.` },
            { lvl: "تطبيق", t: R`**الغلطة ساكتة:** رسالة الغلط حمرا وظاهرة، بس قارئ الشاشة مبيقولهاش. خلّي [[Field]] تربط الوصف والغلطة بالخانة، وتعلّم إنها غلط **وقت الغلط بس**. من غير غلطة، الوصف يبقى السطر الصغير لوحده. (من قسم ٢)`,
              done: R`في DevTools: الـ Description فيها السطرين وقت الغلط، و invalid بـ true، وبعد التصليح رجعوا.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { useState } from 'react'

function Field({ label, hint, error, ...rest }) {
  return (
    <div>
      <label>{label} <input {...rest} /></label>
      <p className="hint">{hint}</p>
      {error && <p className="error" style={{ color: '#c62828' }}>{error}</p>}
    </div>
  )
}

export default function App() {
  const [errors, setErrors] = useState({})

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setErrors({
      name: data.name.trim() === '' ? 'اكتب اسمك' : '',
      phone: data.phone.length !== 11 ? 'الموبايل 11 رقم' : ''
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" name="name" hint="زي البطاقة" error={errors.name} />
      <Field label="الموبايل" name="phone" hint="هنبعت عليه" error={errors.phone} />
      <button>احجز</button>
    </form>
  )
}`,
                checks: [
                  { say: R`في الأول: كل خانة وصفها السطر الصغير لوحده، ومش متعلّمة غلط`, run: R`const d = i => (i.getAttribute('aria-describedby') || '').split(/\s+/).map(x => document.getElementById(x)?.textContent ?? '').join(' ').trim(); const a = $$('input'); return a.length === 2 && d(a[0]) === 'زي البطاقة' && d(a[1]) === 'هنبعت عليه' && a.every(i => i.getAttribute('aria-invalid') !== 'true')` },
                  { say: R`بعت الفورم فاضي: الوصف بقى فيه السطر والغلطة، والخانتين [[aria-invalid]] بـ true`, run: R`const d = i => (i.getAttribute('aria-describedby') || '').split(/\s+/).map(x => document.getElementById(x)?.textContent ?? '').join(' ').trim(); const a = $$('input'); if (a.length < 2) return false; await click('button'); await wait(20); return d(a[0]).includes('زي البطاقة') && d(a[0]).includes('اكتب اسمك') && d(a[1]).includes('الموبايل 11 رقم') && a.every(i => i.getAttribute('aria-invalid') === 'true')` },
                  { say: R`صلّحت الاسم بس: علامته راحت، والموبايل لسه غلط`, run: R`const d = i => (i.getAttribute('aria-describedby') || '').split(/\s+/).map(x => document.getElementById(x)?.textContent ?? '').join(' ').trim(); const a = $$('input'); if (a.length < 2) return false; await click('button'); await type(a[0], 'منى'); await click('button'); await wait(20); return a[0].getAttribute('aria-invalid') !== 'true' && d(a[0]) === 'زي البطاقة' && a[1].getAttribute('aria-invalid') === 'true' && d(a[1]).includes('11 رقم')` },
                  { say: R`مفيش id متكرر، والـ label لسه بيفتح خانته، والـ Console من غير أحمر`, run: R`await click('button'); await wait(20); const ids = $$('[id]').map(e => e.id); return ids.length >= 2 && new Set(ids).size === ids.length && $$('input').every(i => i.labels.length === 1) && logs('error').length === 0` }
                ],
                bad: [
                  { why: "الغلطة مكان الوصف: السطر الصغير ضاع", code: R`import { useId, useState } from 'react'
function Field({ label, hint, error, ...rest }) {
  const id = useId()
  return <div><label>{label} <input {...rest} aria-invalid={!!error} aria-describedby={error ? id + '-e' : id + '-h'} /></label><p id={id + '-h'}>{hint}</p>{error && <p id={id + '-e'}>{error}</p>}</div>
}
export default function App() {
  const [errors, setErrors] = useState({})
  function handleSubmit(e) { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)); setErrors({ name: data.name.trim() === '' ? 'اكتب اسمك' : '', phone: data.phone.length !== 11 ? 'الموبايل 11 رقم' : '' }) }
  return <form onSubmit={handleSubmit}><Field label="الاسم" name="name" hint="زي البطاقة" error={errors.name} /><Field label="الموبايل" name="phone" hint="هنبعت عليه" error={errors.phone} /><button>احجز</button></form>
}` },
                  { why: "aria-invalid ثابتة: غلط من قبل ما يكتب", code: R`import { useId, useState } from 'react'
function Field({ label, hint, error, ...rest }) {
  const id = useId()
  return <div><label>{label} <input {...rest} aria-invalid aria-describedby={id + '-h ' + id + '-e'} /></label><p id={id + '-h'}>{hint}</p>{error && <p id={id + '-e'}>{error}</p>}</div>
}
export default function App() {
  const [errors, setErrors] = useState({})
  function handleSubmit(e) { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)); setErrors({ name: data.name.trim() === '' ? 'اكتب اسمك' : '', phone: data.phone.length !== 11 ? 'الموبايل 11 رقم' : '' }) }
  return <form onSubmit={handleSubmit}><Field label="الاسم" name="name" hint="زي البطاقة" error={errors.name} /><Field label="الموبايل" name="phone" hint="هنبعت عليه" error={errors.phone} /><button>احجز</button></form>
}` },
                  { why: "ids ثابتة جوه الـ component: الخانتين بيشاوروا على وصف واحد", code: R`import { useState } from 'react'
function Field({ label, hint, error, ...rest }) {
  return <div><label>{label} <input {...rest} aria-invalid={!!error} aria-describedby="hint error" /></label><p id="hint">{hint}</p>{error && <p id="error">{error}</p>}</div>
}
export default function App() {
  const [errors, setErrors] = useState({})
  function handleSubmit(e) { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)); setErrors({ name: data.name.trim() === '' ? 'اكتب اسمك' : '', phone: data.phone.length !== 11 ? 'الموبايل 11 رقم' : '' }) }
  return <form onSubmit={handleSubmit}><Field label="الاسم" name="name" hint="زي البطاقة" error={errors.name} /><Field label="الموبايل" name="phone" hint="هنبعت عليه" error={errors.phone} /><button>احجز</button></form>
}` },
                  { why: "ariaInvalid و ariaDescribedby: مبيوصلوش للصفحة", code: R`import { useId, useState } from 'react'
function Field({ label, hint, error, ...rest }) {
  const id = useId()
  return <div><label>{label} <input {...rest} ariaInvalid={!!error} ariaDescribedby={id + '-h ' + id + '-e'} /></label><p id={id + '-h'}>{hint}</p>{error && <p id={id + '-e'}>{error}</p>}</div>
}
export default function App() {
  const [errors, setErrors] = useState({})
  function handleSubmit(e) { e.preventDefault(); const data = Object.fromEntries(new FormData(e.currentTarget)); setErrors({ name: data.name.trim() === '' ? 'اكتب اسمك' : '', phone: data.phone.length !== 11 ? 'الموبايل 11 رقم' : '' }) }
  return <form onSubmit={handleSubmit}><Field label="الاسم" name="name" hint="زي البطاقة" error={errors.name} /><Field label="الموبايل" name="phone" hint="هنبعت عليه" error={errors.phone} /><button>احجز</button></form>
}` }
                ],
                also: [R`import { useId, useState } from 'react'

function Field({ label, hint, error, ...rest }) {
  const id = useId()
  return (
    <div>
      <label>
        {label}{' '}
        <input {...rest} aria-invalid={!!error} aria-describedby={id} />
      </label>
      <div id={id}>
        <p>{hint}</p>
        <p role="alert" style={{ color: '#c62828' }}>{error}</p>
      </div>
    </div>
  )
}

export default function App() {
  const [errors, setErrors] = useState({})

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setErrors({
      name: data.name.trim() === '' ? 'اكتب اسمك' : '',
      phone: data.phone.length !== 11 ? 'الموبايل 11 رقم' : ''
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" name="name" hint="زي البطاقة" error={errors.name} />
      <Field label="الموبايل" name="phone" hint="هنبعت عليه" error={errors.phone} />
      <button>احجز</button>
    </form>
  )
}`, R`import { useId, useState } from 'react'
function Field({ label, hint, error, ...rest }) {
  const inputId = useId(), hintId = useId(), errorId = useId()
  return <div><label htmlFor={inputId}>{label}</label><input {...rest} id={inputId} aria-invalid={error ? 'true' : undefined} aria-describedby={[error && errorId, hintId].filter(Boolean).join(' ')} /><small id={hintId}>{hint}</small><strong id={errorId} role="alert">{error}</strong></div>
}
export default function App() {
  const [errors, setErrors] = useState({ name: '', phone: '' })
  const handleSubmit = e => {
    e.preventDefault()
    const f = e.target.elements
    setErrors({ name: f.name.value.trim() ? '' : 'اكتب اسمك', phone: f.phone.value.length === 11 ? '' : 'الموبايل 11 رقم' })
  }
  return <form onSubmit={handleSubmit}><Field label="الاسم" name="name" hint="زي البطاقة" error={errors.name} /><Field label="الموبايل" name="phone" hint="هنبعت عليه" error={errors.phone} /><button>احجز</button></form>
}`] },
              sol: R`~~~react 240 App.jsx
import { useId, useState } from 'react'

function Field({ label, hint, error, ...rest }) {
  const id = useId()
  return (
    <div>
      <label>
        {label}{' '}
        <input {...rest} aria-invalid={!!error} aria-describedby={id + '-hint ' + id + '-error'} />
      </label>
      <p id={id + '-hint'}>{hint}</p>
      <p id={id + '-error'} role="alert" style={{ color: '#c62828' }}>{error}</p>
    </div>
  )
}

export default function App() {
  const [errors, setErrors] = useState({})

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setErrors({
      name: data.name.trim() === '' ? 'اكتب اسمك' : '',
      phone: data.phone.length !== 11 ? 'الموبايل 11 رقم' : ''
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="الاسم" name="name" hint="زي البطاقة" error={errors.name} />
      <Field label="الموبايل" name="phone" hint="هنبعت عليه" error={errors.phone} />
      <button>احجز</button>
    </form>
  )
}
~~~

- الوصف بيشاور على الاتنين على طول. لما الغلطة فاضية، الوصف هو السطر الصغير لوحده.
- [[!!error]]: النص الفاضي بيبقى [[false]]، والرسالة بتبقى [[true]].
- الـ [[<p>]] بتاعة الغلطة موجودة من الأول وفاضية، فـ [[role="alert"]] بيلاحظ إن كلام دخلها.
- الـ label لف الخانة، فالـ [[id]] للوصف بس.
- خانتين غلط مرة واحدة يعني رسالتين ورا بعض. في فورم طويل الأحسن تنقل المستخدم لأول خانة غلط، وده محتاج ref.` },
            { lvl: "تطبيق", t: R`**فورم منقول من HTML:** حد نسخه، وغيّر الخصائص بالتخمين. الـ Console أحمر، وفيه خانة قارئ الشاشة مبيعرفش اسمها. صلّح الأسامي من غير ما تغيّر الشكل. (من قسم ٣)`,
              done: R`الـ Console نضيف، و«الموبايل» اسمه ووصفه بيوصلوا، وزرار القفل اسمه «اقفل».`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`export default function App() {
  return (
    <section aria-role="dialog" aria-labeledby="title">
      <h4 id="title">غيّر رقمك</h4>
      <button ariaLabel="اقفل">×</button>
      <p>
        <label for="phone">الموبايل</label>{' '}
        <input id="phone" ariaDescribedBy="hint" readonly value="0100" />
      </p>
      <p id="hint">هنبعت كود على الرقم الجديد</p>
    </section>
  )
}`,
                checks: [
                  { say: R`النافذة ليها [[role]] واسمها العنوان`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); const s = $('[role=dialog]'); const by = s && document.getElementById(s.getAttribute('aria-labelledby') || ''); return !!s && !!$('h4') && ar(by ? by.textContent : s.getAttribute('aria-label')) === 'غير رقمك'` },
                  { say: R`الزرار اسمه «اقفل» ولسه شكله ×`, run: R`const b = $('button'); return !!b && b.getAttribute('aria-label') === 'اقفل' && b.textContent.trim() === '×'` },
                  { say: R`الـ label بيفتح الخانة، والوصف واصل، والخانة لسه للقراية`, run: R`const i = $('input'); if (!i) return false; return i.labels.length === 1 && i.labels[0].textContent.includes('الموبايل') && document.getElementById(i.getAttribute('aria-describedby') || '')?.textContent.includes('هنبعت كود') === true && i.readOnly && i.value === '0100'` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('input') && !!$('section, [role=dialog]') && logs('error').length === 0` }
                ],
                bad: [
                  { why: "شال الخصائص بدل ما يصلّحها: الـ Console سكت والأسامي راحت", code: R`export default function App() {
  return <section><h4 id="title">غيّر رقمك</h4><button>×</button><p><label htmlFor="phone">الموبايل</label> <input id="phone" readOnly value="0100" /></p><p id="hint">هنبعت كود على الرقم الجديد</p></section>
}` },
                  { why: "aria-labeledby لسه بحرف L واحد", code: R`export default function App() {
  return <section role="dialog" aria-labeledby="title"><h4 id="title">غيّر رقمك</h4><button aria-label="اقفل">×</button><p><label htmlFor="phone">الموبايل</label> <input id="phone" aria-describedby="hint" readOnly value="0100" /></p><p id="hint">هنبعت كود على الرقم الجديد</p></section>
}` },
                  { why: "ساب readonly وزوّد onChange فاضية: مش للقراية عند React", code: R`export default function App() {
  return <section role="dialog" aria-labelledby="title"><h4 id="title">غيّر رقمك</h4><button aria-label="اقفل">×</button><p><label htmlFor="phone">الموبايل</label> <input id="phone" aria-describedby="hint" onChange={() => {}} value="0100" /></p><p id="hint">هنبعت كود على الرقم الجديد</p></section>
}` },
                  { why: "كتب «اقفل» جوه الزرار: الشكل اتغيّر", code: R`export default function App() {
  return <section role="dialog" aria-labelledby="title"><h4 id="title">غيّر رقمك</h4><button>اقفل</button><p><label htmlFor="phone">الموبايل</label> <input id="phone" aria-describedby="hint" readOnly value="0100" /></p><p id="hint">هنبعت كود على الرقم الجديد</p></section>
}` }
                ],
                also: [R`export default function App() {
  return <section role="dialog" aria-label="غيّر رقمك"><h4>غيّر رقمك</h4><button aria-label="اقفل">×</button><p><label htmlFor="phone">الموبايل</label> <input id="phone" aria-describedby="hint" readOnly value="0100" /></p><p id="hint">هنبعت كود على الرقم الجديد</p></section>
}`, R`import { useId } from 'react'
export default function App() {
  const id = useId()
  return (
    <section role="dialog" aria-labelledby={id + 't'}>
      <h4 id={id + 't'}>غيّر رقمك</h4>
      <button type="button" aria-label="اقفل">×</button>
      <p><label>الموبايل <input aria-describedby={id + 'h'} readOnly defaultValue="0100" /></label></p>
      <p id={id + 'h'}>هنبعت كود على الرقم الجديد</p>
    </section>
  )
}`] },
              sol: R`~~~react 200 App.jsx
export default function App() {
  return (
    <section role="dialog" aria-labelledby="title">
      <h4 id="title">غيّر رقمك</h4>
      <button aria-label="اقفل">×</button>
      <p>
        <label htmlFor="phone">الموبايل</label>{' '}
        <input id="phone" aria-describedby="hint" readOnly value="0100" />
      </p>
      <p id="hint">هنبعت كود على الرقم الجديد</p>
    </section>
  )
}
~~~

| كان | بقى | القاعدة |
|---|---|---|
| [[aria-role]] | [[role]] | مفيش aria اسمها role |
| [[aria-labeledby]] | [[aria-labelledby]] | حرفين L |
| [[ariaLabel]] و [[ariaDescribedBy]] | [[aria-label]] و [[aria-describedby]] | [[aria-*]] بالشرطة زي HTML |
| [[for]] و [[readonly]] | [[htmlFor]] و [[readOnly]] | باقي الخصائص camelCase |

- إنك تشيل الخاصية بيسكّت الـ Console، وبيسيب الخانة من غير اسم. الرسالة بتقولك «اكتبها صح»، مش «امسحها».
- × من غير [[aria-label]] بتتقري «علامة ضرب، زرار» أو مبتتقريش.
- الـ ids هنا ثابتة ومقبولة لأن النافذة واحدة في الصفحة. لو بقت component بيتكرر: [[useId]].` },
            { lvl: "تحدي", t: R`**تقييمين بيمسحوا بعض:** [[StarRating]] خمس radio، ومستخدمة مرتين. تختار ٥ للنضافة وبعدها ٣ للمواعيد، فاختيار النضافة بيتشال. خلّي كل مجموعة لوحدها، وكل نجمة ليها label، والمجموعة كلها ليها اسم يتقال. والإجابتين يوصلوا في [[#out]]. (من قسم ١ و ٢)`,
              done: R`٥ و ٣ متعلّمين مع بعض. ونسخة تالتة بنفس العنوان مبتلمسهمش.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { useState } from 'react'

const stars = [1, 2, 3, 4, 5]

function StarRating({ title, value, onChange }) {
  return (
    <div>
      <p>{title}</p>
      {stars.map(n => (
        <span key={n}>
          <input type="radio" id={'star' + n} name="stars" checked={value === n} onChange={() => onChange(n)} />
          <label htmlFor={'star' + n}>{n}</label>
        </span>
      ))}
    </div>
  )
}

export default function App() {
  const [clean, setClean] = useState(null)
  const [time, setTime] = useState(null)
  return (
    <main>
      <StarRating title="النضافة" value={clean} onChange={setClean} />
      <StarRating title="الالتزام بالمواعيد" value={time} onChange={setTime} />
      <p id="out">{clean ?? '؟'} / {time ?? '؟'}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`٥ في الأولى و ٣ في التانية: الاتنين متعلّمين، والسطر [[5 / 3]]`, run: R`const r = $$('input[type=radio]'); if (r.length !== 10) return false; await click(r[4]); await click(r[7]); await wait(20); return r[4].checked && r[7].checked && $$('input:checked').length === 2 && text('#out').replace(/\s+/g, ' ') === '5 / 3'` },
                  { say: R`كل مجموعة ليها [[name]] لوحدها، وجوه المجموعة واحد`, run: R`const r = $$('input[type=radio]').map(x => x.name); return r.length === 10 && r.every(Boolean) && new Set(r.slice(0, 5)).size === 1 && new Set(r.slice(5)).size === 1 && r[0] !== r[5]` },
                  { say: R`كل نجمة ليها label واحد برقمها، والضغط على الـ label بيختار نجمته`, run: R`const r = $$('input[type=radio]'); if (r.length !== 10 || !r.every((x, i) => x.labels.length === 1 && x.labels[0].textContent.includes(String(i % 5 + 1)))) return false; await click(r[8].labels[0]); await wait(20); return r[8].checked && $$('input:checked').length === 1 && text('#out').includes('4')` },
                  { say: R`المجموعة ليها اسم: [[fieldset]] بـ [[legend]]، أو [[radiogroup]] مربوطة بعنوانها`, run: R`const names = $$('fieldset, [role=radiogroup], [role=group]').map(g => g.tagName === 'FIELDSET' && g.querySelector('legend') ? g.querySelector('legend').textContent : g.getAttribute('aria-label') || document.getElementById(g.getAttribute('aria-labelledby') || '')?.textContent || ''); return names.length === 2 && names[0].includes('النضافة') && names[1].includes('الالتزام بالمواعيد')` },
                  { say: R`نسخة تالتة بنفس العنوان: لوحدها`, run: R`const q = await render('StarRating', { title: 'النضافة', value: 2, onChange: () => {} }); const mine = $$('input[type=radio]').slice(0, 5), third = [...q.querySelectorAll('input')]; if (mine.length !== 5 || third.length !== 5) return false; await click(mine[0]); await wait(20); const ids = $$('[id]').map(e => e.id); return third[1].checked && mine[0].checked && third[0].name !== mine[0].name && new Set(ids).size === ids.length` }
                ],
                bad: [
                  { why: "الاسم من العنوان: نسختين بنفس العنوان بيتخبطوا", code: R`import { useState } from 'react'
const stars = [1, 2, 3, 4, 5]
function StarRating({ title, value, onChange }) {
  return <fieldset><legend>{title}</legend>{stars.map(n => <label key={n}><input type="radio" name={title} checked={value === n} onChange={() => onChange(n)} />{n}</label>)}</fieldset>
}
export default function App() {
  const [clean, setClean] = useState(null), [time, setTime] = useState(null)
  return <main><StarRating title="النضافة" value={clean} onChange={setClean} /><StarRating title="الالتزام بالمواعيد" value={time} onChange={setTime} /><p id="out">{clean ?? '؟'} / {time ?? '؟'}</p></main>
}` },
                  { why: "name اتصلّح والـ ids لسه star1: الـ label التاني بيفتح الأولى", code: R`import { useId, useState } from 'react'
const stars = [1, 2, 3, 4, 5]
function StarRating({ title, value, onChange }) {
  const name = useId()
  return <fieldset><legend>{title}</legend>{stars.map(n => <span key={n}><input type="radio" id={'star' + n} name={name} checked={value === n} onChange={() => onChange(n)} /><label htmlFor={'star' + n}>{n}</label></span>)}</fieldset>
}
export default function App() {
  const [clean, setClean] = useState(null), [time, setTime] = useState(null)
  return <main><StarRating title="النضافة" value={clean} onChange={setClean} /><StarRating title="الالتزام بالمواعيد" value={time} onChange={setTime} /><p id="out">{clean ?? '؟'} / {time ?? '؟'}</p></main>
}` },
                  { why: "من غير name: كل واحد مجموعة لوحده، والأسهم مبتتنقلش", code: R`import { useId, useState } from 'react'
const stars = [1, 2, 3, 4, 5]
function StarRating({ title, value, onChange }) {
  return <fieldset><legend>{title}</legend>{stars.map(n => <label key={n}><input type="radio" checked={value === n} onChange={() => onChange(n)} />{n}</label>)}</fieldset>
}
export default function App() {
  const [clean, setClean] = useState(null), [time, setTime] = useState(null)
  return <main><StarRating title="النضافة" value={clean} onChange={setClean} /><StarRating title="الالتزام بالمواعيد" value={time} onChange={setTime} /><p id="out">{clean ?? '؟'} / {time ?? '؟'}</p></main>
}` },
                  { why: "العنوان فقرة مش مربوطة بالمجموعة", code: R`import { useId, useState } from 'react'
const stars = [1, 2, 3, 4, 5]
function StarRating({ title, value, onChange }) {
  const name = useId()
  return <div><p>{title}</p>{stars.map(n => <label key={n}><input type="radio" name={name} checked={value === n} onChange={() => onChange(n)} />{n}</label>)}</div>
}
export default function App() {
  const [clean, setClean] = useState(null), [time, setTime] = useState(null)
  return <main><StarRating title="النضافة" value={clean} onChange={setClean} /><StarRating title="الالتزام بالمواعيد" value={time} onChange={setTime} /><p id="out">{clean ?? '؟'} / {time ?? '؟'}</p></main>
}` }
                ],
                also: [R`import { useId, useState } from 'react'
function StarRating({ title, value, onChange }) {
  const id = useId()
  return (
    <div role="radiogroup" aria-labelledby={id + 'title'}>
      <h5 id={id + 'title'}>{title}</h5>
      {Array.from({ length: 5 }, (_, i) => i + 1).map(n => (
        <span key={n}>
          <input type="radio" id={id + n} name={id} value={n} checked={value === n} onChange={e => onChange(Number(e.target.value))} />
          <label htmlFor={id + n}>{n}</label>
        </span>
      ))}
    </div>
  )
}
export default function App() {
  const [clean, setClean] = useState(null)
  const [time, setTime] = useState(null)
  return <main><StarRating title="النضافة" value={clean} onChange={setClean} /><StarRating title="الالتزام بالمواعيد" value={time} onChange={setTime} /><p id="out">{clean ?? '؟'} / {time ?? '؟'}</p></main>
}`] },
              sol: R`~~~react 240 App.jsx
import { useId, useState } from 'react'

const stars = [1, 2, 3, 4, 5]

function StarRating({ title, value, onChange }) {
  const name = useId()
  return (
    <fieldset>
      <legend>{title}</legend>
      {stars.map(n => (
        <label key={n}>
          <input type="radio" name={name} checked={value === n} onChange={() => onChange(n)} />
          {n}{' '}
        </label>
      ))}
    </fieldset>
  )
}

export default function App() {
  const [clean, setClean] = useState(null)
  const [time, setTime] = useState(null)
  return (
    <main>
      <StarRating title="النضافة" value={clean} onChange={setClean} />
      <StarRating title="الالتزام بالمواعيد" value={time} onChange={setTime} />
      <p id="out">{clean ?? '؟'} / {time ?? '؟'}</p>
    </main>
  )
}
~~~

- المتصفح بيسمح باختيار واحد لكل [[name]]. نفس الاسم في النسختين يعني مجموعة واحدة من ١٠. [[useId]] ينفع اسم زي ما ينفع id.
- من غير [[name]] خالص الاختيارات مبتتخبطش، بس الأسهم مبتنقلش بين النجوم، والمستخدم بالكيبورد هيعدّي بـ Tab على الخمسة.
- [[<fieldset>]] و [[<legend>]]: قارئ الشاشة بيقول «النضافة» وانت داخل المجموعة. من غيرهم هيسمع «٣» وميعرفش ٣ في إيه.
- [[key={n}]] من البيانات. [[useId]] مش للـ [[key]]، ومينفعش يتنادى جوه [[map]] أصلًا.
- لو الفورم هيتقري بـ [[FormData]]، الأب محتاج اسم معروف: خد [[name]] من الـ props.` }
          ],
          sol: R`كل كلمة فتحت خانتها. وفي Accessibility الـ [[Name]] هي كلام الـ label، والـ [[Description]] هي السطر الصغير. لو [[Name]] فاضية، يبقى الربط مش شغال مهما كان الشكل سليم.`,
          ref: [{ t: "React: useId", url: "https://react.dev/reference/react/useId" }, { t: "React: Invalid ARIA Prop Warning", url: "https://react.dev/warnings/invalid-aria-prop" }, { t: "React: createRoot (identifierPrefix)", url: "https://react.dev/reference/react-dom/client/createRoot" }, { t: "MDN: aria-describedby", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-describedby" }, { t: "WAI: Form notifications", url: "https://www.w3.org/WAI/tutorials/forms/notifications/" }]
        },
        {
          cmd: "visual states",
          title: "فكّر في حالات الشاشة الأول: declarative بدل ما تأمر كل زرار",
          learn: R`تعدّ حالات أي شاشة قبل ما تكتب كود، وتعرف إيه اللي بينقل من واحدة للتانية، وتمسكهم بـ state واحدة، وترسم كل الحالات جنب بعض عشان تلاقي اللي نسيتها.`,
          out: R`فورم بخمس حالات مرسومين في صفحة واحدة، وعمره ما بيقول «تم» و«النت قطع» مع بعض.`,
          pre: [{ to: "react/UI = f(state)", why: R`الشاشة نتيجة الـ state` }, { to: "react/conditional rendering", why: R`[[&&]] و [[return]] بدري` }, { to: "react/controlled input", why: R`قيمة الخانة في الـ state` }],
          desc: R`أي فورم بيبعت حاجة ليه حالات: فاضي، وبيتكتب فيه، وبيتبعت، وفشل، وتم. المصمم بيرسمهم كلهم، والكود غالبًا بيكتشفهم واحدة واحدة من الشكاوي. الدرس ده بيمشي من الحالات للكود، في ٤ خطوات بتعملهم مع أي شاشة.`,
          example: R`const [status, setStatus] = useState('typing')

async function handleSubmit(e) {
  e.preventDefault()
  setStatus('sending')
  const ok = await book(phone)
  setStatus(ok ? 'done' : 'failed')
}

if (status === 'done') return <p>حجزك تم</p>`,
          try: R`في صندوق الخطوة الأولى زوّد حالة [['closed']] («الحجز قفل النهارده») في [[statuses]]. لازم تلمس كام مكان في [[BookingForm]]؟`,
          flag: "script",
          deep: {
            why: R`لما الكود بيأمر العناصر واحد واحد، كل حالة جديدة لازم تفتكر كل اللي قبلها: تخفي ده، وترجّع ده. ولما الكود بيوصف الحالة، React هي اللي بتحسب إيه اتغيّر.`,
            how: R`الـ [[status]] قيمة واحدة، فحالتين مع بعض مستحيلين. الـ component بيرسم حسبها، والـ handlers مبيلمسوش الشاشة: بيقولوا «بقينا في حالة كذا». و React بتقارن وصف الحالة الجديدة باللي قبلها، وتشيل وتحط الفرق. فمفيش سطر واحد في كودك بيقول «اخفي رسالة الغلط».`,
            when: R`أي شاشة فيها انتظار أو فشل: حجز، دفع، رفع ملف، بحث. لو الشاشة ليها حالتين بس (مفتوح ومقفول)، boolean كفاية.`,
            mistakes: R`boolean لكل حالة، فتطلع تركيبات ملهاش معنى (الخطوة ٣). و state لحاجة بتتحسب من غيرها (الخطوة ٣). وحالة «فشل» من غير طريق رجوع (الخطوة ٢). وتنسى حالة «فاضي» (الخطوة ١).`
          },
          teach: R`## المشكلة: «حجزك تم»، وتحتها «النت قطع»

ده فورم من غير React. السيرفر الوهمي بيرفض أول محاولة. دوس «احجز»، استنى الرسالة، ودوس تاني:

~~~live 210 دوس احجز مرتين
<form id="form">
  <label>الموبايل <input id="phone"></label>
  <button id="send">احجز</button>
</form>
<p id="wait" hidden>بنبعت…</p>
<p id="error" hidden>النت قطع. جرّب تاني</p>
<p id="done" hidden>حجزك تم</p>
<script>
  const $ = id => document.getElementById(id)
  let tries = 0
  $('form').onsubmit = e => {
    e.preventDefault()
    $('phone').disabled = true
    $('send').disabled = true
    $('wait').hidden = false
    setTimeout(() => {
      $('phone').disabled = false
      $('send').disabled = false
      $('wait').hidden = true
      tries += 1
      if (tries === 1) {
        $('error').hidden = false
      } else {
        $('form').hidden = true
        $('done').hidden = false
      }
    }, 700)
  }
</script>
~~~

الشاشة بتقول الجملتين مع بعض. الناقص سطر: [[$('error').hidden = true]] مع كل محاولة جديدة. بس المشكلة مش السطر ده. المشكلة إن كل حالة لازم تنضّف ورا كل اللي قبلها، وانت لازم تفتكر.

---

## أوامر، ولا وصف؟

الأسلوب اللي فوق اسمه imperative: بتأمر كل عنصر «اظهر، استخبى، اتقفل». و React بتشتغل declarative: بتوصف شكل كل حالة، وبتقول إحنا في أنهي واحدة.

جرّبنا الفرق: كتبنا نفس الفورم بالطريقتين بـ ٣ حالات (كتابة، إرسال، فشل)، وبعدين زوّدنا الرابعة: «تم» وزرار «حجز تاني».

| زوّدنا إيه | أوامر DOM | React |
|---|---|---|
| عناصر في الصفحة | 2 (مستخبيين من الأول) | سطر [[return]] للحالة |
| أوامر إظهار وإخفاء ومسح | **7، في دالتين** | **0** |
| تغيير في الإرسال | فرع [[else]] | كلمة: [['typing']] بقت [['done']] |

وكل حالة خامسة هتخلّيك تراجع الأربعة اللي قبلها.

---

## الخطوة ١: عدّ الحالات، وارسمهم

قبل أي handler، اكتب component بياخد [[status]] وبيرسم شكلها. من غير سيرفر ومن غير إرسال. وارسم الحالات كلها جنب بعض (على الموبايل انزل جوه الصندوق لحد [[done]]):

~~~react 640 أنهي حالة شكلها غلط؟ App.jsx
const statuses = ['empty', 'typing', 'sending', 'failed', 'done']

function BookingForm({ status }) {
  if (status === 'done') return <p>حجزك تم. هنكلمك قبل دورك.</p>
  const phone = status === 'empty' ? '' : '0100 000 0009'
  return (
    <form>
      <fieldset disabled={status === 'sending'}>
        <label>الموبايل <input type="tel" value={phone} readOnly /></label>{' '}
        <button>احجز</button>
      </fieldset>
      {status === 'sending' && <p role="status">بنبعت…</p>}
      {status === 'failed' && <p role="alert">النت قطع. رقمك لسه مكتوب، جرّب تاني.</p>}
    </form>
  )
}

export default function App() {
  return (
    <main>
      {statuses.map(s => (
        <section key={s}>
          <h4>{s}</h4>
          <BookingForm status={s} />
        </section>
      ))}
    </main>
  )
}
~~~

بص على [[empty]]: الخانة فاضية، و«احجز» **مفتوح**. دي الحالة اللي بتتنسي، ومش هتشوفها إلا لو رسمتها. الحل: [[<button disabled={status === 'empty'}>]]. جرّبه في الصندوق.

[[<fieldset disabled>]] بيقفل كل اللي جواه مرة واحدة.

الصفحة دي بتفضل معاك: اسمها living styleguide، وأي حد في الفريق يفتحها يشوف كل الأشكال من غير ما يقطع النت.

---

## الخطوة ٢: مين بينقل من حالة لحالة؟

| النقلة | اللي حصل | مين |
|---|---|---|
| [[empty → typing]] | أول حرف | المستخدم |
| [[typing → empty]] | مسح كل الحروف | المستخدم |
| [[typing → sending]] | داس «احجز» | المستخدم |
| [[sending → done]] | السيرفر قال تمام | **الكمبيوتر** |
| [[sending → failed]] | النت قطع | **الكمبيوتر** |
| [[failed → sending]] | جرّب تاني | المستخدم |
| [[done → empty]] | «حجز تاني» | المستخدم |

المستخدم بيوصلك بـ event handler، والكمبيوتر بـ [[await]] أو timer. اقرا الجدول بالعرض: **أي حالة مفيش صف بيخرج منها، المستخدم بيتحبس فيها**. الفشل من غير «جرّب تاني» أشهرهم.

---

## الخطوة ٣: أقل state ممكنة

أول فكرة بتيجي: [[isEmpty]]، [[isTyping]]، [[isSending]]، [[isFailed]]، [[isDone]]. خمس booleans يعني ٣٢ تركيبة، و ٥ منهم بس ليهم معنى. اسأل عن كل واحدة:

- **بتتناقض مع غيرها؟** [[isSending]] و [[isDone]] مينفعوش سوا، يبقوا كلمة واحدة: [[status]].
- **بتتعرف من عكس حاجة موجودة؟** لو شايل نص الغلطة في [[error]]، يبقى [[isFailed]] هي [[error !== null]].
- **بتتحسب من غيرها؟** «فاضي» هي [[phone === '']]. متتحفظش.

الباقي اتنين:

~~~jsx App.jsx
const [phone, setPhone] = useState('')
const [status, setStatus] = useState('typing') // sending, failed, done
~~~

---

## الخطوة ٤: وصّل

الجدول بتاع الخطوة ٢ بقى سطور: كل صف [[setStatus]]. نفس تجربة الأول، مرتين:

~~~react 210 فشل، وبعده تم App.jsx
import { useState } from 'react'
import { book } from './server'

export default function App() {
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState('typing')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const ok = await book(phone)
    setStatus(ok ? 'done' : 'failed')
  }

  function handleAgain() {
    setPhone('')
    setStatus('typing')
  }

  if (status === 'done') {
    return <p>حجزك تم. <button autoFocus onClick={handleAgain}>حجز تاني</button></p>
  }

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={status === 'sending'}>
        <label>الموبايل <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} /></label>{' '}
        <button disabled={phone === ''}>احجز</button>
      </fieldset>
      {status === 'sending' && <p role="status">بنبعت…</p>}
      {status === 'failed' && <p role="alert">النت قطع. رقمك لسه مكتوب، جرّب تاني.</p>}
    </form>
  )
}
//// server.js
let tries = 0

export async function book(phone) {
  await new Promise(resolve => setTimeout(resolve, 700))
  tries += 1
  console.log('السيرفر:', phone, tries === 1 ? 'مرفوض' : 'اتسجل')
  return tries > 1
}
~~~

مفيش سطر بيخفي رسالة الفشل. الحالة بقت [['sending']]، فالرسالة مش موصوفة فيها، فاختفت. والضغطة التانية وهو بيبعت مبتوصلش: الـ fieldset مقفول.

«تم» شالت الفورم كله، والمؤشر كان جواه. [[autoFocus]] على «حجز تاني» بيحط المستخدم اللي على الكيبورد في مكان معروف.

وفي الفشل المؤشر بيضيع برضه: قفلنا الخانة وهو جواها، ولما اتفتحت مرجعش. ابعت بـ Enter، وبعد الفشل اكتب رقم: مش هيتكتب. مشروع «دورك» في الوحدة دي بيرجّعه لزرار «احجز».

---

## الخلاصة

1. **عدّ** الحالات اللي المستخدم هيشوفها، وارسمها جنب بعض.
2. **اكتب** اللي بينقل بينهم، واتأكد إن كل حالة ليها مخرج.
3. **امسكهم** بأقل state: كلمة واحدة للحالة، واللي بيتحسب ميتحفظش.
4. **وصّل** كل نقلة بـ [[setStatus]].

الـ docs بتعدّهم خمسة، لأن بتكتب الـ state الأول وبعدين تشيل الزيادة. لو الحالات كترت والنقلات اتشعبت، فيه أداة بتجمعهم في مكان واحد: درس «useReducer».`,
          lines: [
            R`حالة الشاشة كلمة واحدة، وبتبدأ بالكتابة.`,
            R`[[async]] عشان بين الدوسة والرد فيه انتظار.`,
            R`المتصفح ميعيدش تحميل الصفحة.`,
            R`بقينا بنبعت: الزرار بيتقفل من الوصف.`,
            R`استنى رد السيرفر: [[true]] وصل، أو [[false]] مقدرش.`,
            R`تم أو فشل، ومفيش احتمال تالت ولا الاتنين.`,
            R`قفلة الدالة.`,
            R`شكل حالة «تم»: بدل الفورم كله.`
          ],
          practice: [
            { lvl: "سريع", t: R`**عدّ على الورق:** خانة «كود خصم» وزرار «طبّق». السيرفر بيقول الكود سليم وخصمه كام، أو منتهي، أو مش موجود، والنت ممكن يقطع. ولو اتطبق، العميل يقدر يشيله. اكتب جدولين: الحالات (المستخدم شايف إيه في كل واحدة)، والنقلات (مين، وبإيه). وبعدهم سطور [[useState]]. (من الخطوة ١ و ٢ و ٣)`,
              done: R`كل حالة ليها صف بيخرج منها، ومفيش state بتتحسب من غيرها.`,
              sol: R`| الحالة | المستخدم شايف |
|---|---|
| فاضي | خانة، و«طبّق» مقفول |
| بيكتب | خانة، و«طبّق» مفتوح |
| بيتأكد | الخانة مقفولة و«بنتأكد…» |
| مرفوض | الخانة مفتوحة والكود فيها، وسبب: منتهي، مش موجود، النت قطع |
| متطبّق | «خصم 20%» وزرار «شيله» |

| من | لـ | مين |
|---|---|---|
| فاضي | بيكتب | المستخدم كتب |
| بيكتب | بيتأكد | المستخدم داس «طبّق» |
| بيتأكد | متطبّق أو مرفوض | الكمبيوتر: رد السيرفر |
| مرفوض | بيكتب | المستخدم غيّر الكود |
| متطبّق | فاضي | المستخدم داس «شيله» |

~~~react 130 نسخة مصغّرة App.jsx
import { useState } from 'react'

export default function App() {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState('typing') // checking, rejected, applied
  const [reason, setReason] = useState('')

  function handleApply() {
    if (code === 'EID20') return setStatus('applied')
    setReason('الكود ده مش موجود')
    setStatus('rejected')
  }

  if (status === 'applied') {
    return <p>خصم 20% <button onClick={() => { setCode(''); setStatus('typing') }}>شيله</button></p>
  }
  return (
    <main>
      <label>كود الخصم <input value={code} onChange={e => { setCode(e.target.value); setStatus('typing') }} /></label>{' '}
      <button disabled={code === ''} onClick={handleApply}>طبّق</button>
      {status === 'rejected' && <p role="alert">{reason}</p>}
    </main>
  )
}
~~~

- «فاضي» مش [[status]]: هي [[code === '']].
- «منتهي» و«مش موجود» و«النت قطع» **حالة واحدة** بتلات أسباب: الشكل واحد والكلام بيختلف. لو «النت قطع» ليه زرار «جرّب تاني» لوحده، ساعتها يبقى حالة.
- النسخة دي من غير سيرفر، فمفيهاش «بيتأكد». جرّب [[EID20]] وأي كود تاني.
- **اللي بيتنسي:** «مرفوض ← بيكتب». من غيره «الكود مش موجود» بتفضل ظاهرة وهو بيكتب كود جديد.` },
            { lvl: "سريع", t: R`**٣ booleans بيكدبوا:** أول إرسال بيفشل، والتاني بينجح، والشاشة بتقول الاتنين. و«احجز» بيشتغل وهو بيبعت. حوّلهم لـ [[status]] واحدة. (من الخطوة ٣ و ٤)`,
              done: R`في أي لحظة جملة واحدة بس على الشاشة، والسيرفر بيتنادى مرة لكل محاولة.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'
import { book } from './server'

export default function App() {
  const [isSending, setIsSending] = useState(false)
  const [isFailed, setIsFailed] = useState(false)
  const [isDone, setIsDone] = useState(false)

  async function handleClick() {
    setIsSending(true)
    const ok = await book()
    setIsSending(false)
    if (ok) setIsDone(true)
    else setIsFailed(true)
  }

  return (
    <main>
      <button onClick={handleClick}>احجز</button>
      {isSending && <p className="note">بنبعت…</p>}
      {isFailed && <p className="note">النت قطع. جرّب تاني</p>}
      {isDone && <p className="note">حجزك تم</p>}
    </main>
  )
}
//// server.js
export let calls = 0

export async function book() {
  calls += 1
  const isFirst = calls === 1
  await new Promise(resolve => setTimeout(resolve, 200))
  return !isFirst
}`,
                checks: [
                  { say: R`وهو بيبعت: «بنبعت» لوحدها، و ٣ ضغطات نداء واحد للسيرفر`, run: R`if (!$('button')) return false; await click('button'); const one = text().includes('بنبعت'); if ($('button')) await click('button'); if ($('button')) await click('button'); await wait(20); return one && exports('server').calls === 1` },
                  { say: R`فشل: «النت قطع» لوحدها، والزرار رجع يشتغل`, run: R`if (!$('button')) return false; await click('button'); const ok = await until(() => text().includes('النت قطع')); return ok && !text().includes('بنبعت') && !!$('button') && !$('button').matches(':disabled')` },
                  { say: R`المحاولة التانية: أول ما بعت، رسالة الفشل راحت`, run: R`if (!$('button')) return false; await click('button'); await until(() => text().includes('النت قطع')); await wait(20); await click('button'); await wait(20); return text().includes('بنبعت') && !text().includes('النت قطع')` },
                  { say: R`نجحت: «حجزك تم» من غير «النت قطع» ولا «بنبعت»`, run: R`if (!$('button')) return false; await click('button'); await until(() => text().includes('النت قطع')); await wait(20); await click('button'); const ok = await until(() => text().includes('حجزك تم')); return ok && !text().includes('النت قطع') && !text().includes('بنبعت')` }
                ],
                bad: [
                  { why: "زوّد setIsFailed(false) في النجاح بس: وهو بيبعت الرسالتين مع بعض", code: R`import { useState } from 'react'
import { book } from './server'
export default function App() {
  const [isSending, setIsSending] = useState(false), [isFailed, setIsFailed] = useState(false), [isDone, setIsDone] = useState(false)
  async function handleClick() { setIsSending(true); const ok = await book(); setIsSending(false); if (ok) { setIsDone(true); setIsFailed(false) } else setIsFailed(true) }
  return <main><button disabled={isSending} onClick={handleClick}>احجز</button>{isSending && <p>بنبعت…</p>}{isFailed && <p>النت قطع. جرّب تاني</p>}{isDone && <p>حجزك تم</p>}</main>
}
//// server.js
export let calls = 0
export async function book() { calls += 1; const isFirst = calls === 1; await new Promise(resolve => setTimeout(resolve, 200)); return !isFirst }` },
                  { why: "status من غير قفل الزرار: ٣ ضغطات ٣ نداءات", code: R`import { useState } from 'react'
import { book } from './server'
export default function App() {
  const [status, setStatus] = useState('idle')
  async function handleClick() { setStatus('sending'); setStatus(await book() ? 'done' : 'failed') }
  return <main><button onClick={handleClick}>احجز</button>{status === 'sending' && <p>بنبعت…</p>}{status === 'failed' && <p>النت قطع. جرّب تاني</p>}{status === 'done' && <p>حجزك تم</p>}</main>
}
//// server.js
export let calls = 0
export async function book() { calls += 1; const isFirst = calls === 1; await new Promise(resolve => setTimeout(resolve, 200)); return !isFirst }` },
                  { why: "الزرار بيتقفل في أي حالة غير الأولى: الفشل ملوش مخرج", code: R`import { useState } from 'react'
import { book } from './server'
export default function App() {
  const [status, setStatus] = useState('idle')
  async function handleClick() { setStatus('sending'); setStatus(await book() ? 'done' : 'failed') }
  return <main><button disabled={status !== 'idle'} onClick={handleClick}>احجز</button>{status === 'sending' && <p>بنبعت…</p>}{status === 'failed' && <p>النت قطع. جرّب تاني</p>}{status === 'done' && <p>حجزك تم</p>}</main>
}
//// server.js
export let calls = 0
export async function book() { calls += 1; const isFirst = calls === 1; await new Promise(resolve => setTimeout(resolve, 200)); return !isFirst }` },
                  { why: "«بنبعت» اتنست: status اتغيّرت بعد الرد بس", code: R`import { useState } from 'react'
import { book } from './server'
export default function App() {
  const [status, setStatus] = useState('idle')
  async function handleClick() { const ok = await book(); setStatus(ok ? 'done' : 'failed') }
  return <main><button disabled={status === 'sending'} onClick={handleClick}>احجز</button>{status === 'sending' && <p>بنبعت…</p>}{status === 'failed' && <p>النت قطع. جرّب تاني</p>}{status === 'done' && <p>حجزك تم</p>}</main>
}
//// server.js
export let calls = 0
export async function book() { calls += 1; const isFirst = calls === 1; await new Promise(resolve => setTimeout(resolve, 200)); return !isFirst }` }
                ],
                also: [R`import { useState } from 'react'
import { book } from './server'
const notes = { sending: 'بنبعت…', failed: 'النت قطع. جرّب تاني', done: 'حجزك تم' }
export default function App() {
  const [status, setStatus] = useState(null)
  const handleClick = () => {
    if (status === 'sending') return
    setStatus('sending')
    book().then(ok => setStatus(ok ? 'done' : 'failed'))
  }
  return <main>{status !== 'done' && <button aria-disabled={status === 'sending'} onClick={handleClick}>احجز</button>}<p role="status">{notes[status]}</p></main>
}
//// server.js
export let calls = 0
export async function book() { calls += 1; const isFirst = calls === 1; await new Promise(resolve => setTimeout(resolve, 200)); return !isFirst }`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'
import { book } from './server'

export default function App() {
  const [status, setStatus] = useState('idle') // sending, failed, done

  async function handleClick() {
    setStatus('sending')
    const ok = await book()
    setStatus(ok ? 'done' : 'failed')
  }

  return (
    <main>
      <button disabled={status === 'sending'} onClick={handleClick}>احجز</button>
      {status === 'sending' && <p role="status">بنبعت…</p>}
      {status === 'failed' && <p role="alert">النت قطع. جرّب تاني</p>}
      {status === 'done' && <p>حجزك تم</p>}
    </main>
  )
}
//// server.js
export let calls = 0

export async function book() {
  calls += 1
  const isFirst = calls === 1
  await new Promise(resolve => setTimeout(resolve, 200))
  return !isFirst
}
~~~

- ٤ سطور [[set…(true)]] و [[set…(false)]] بقوا ٢، ومفيش سطر «نضّف ورا القديم».
- **التصليح السريع** (تزوّد [[setIsFailed(false)]]) بيشيل العرض ده، ويسيب الباب مفتوح للي بعده: كل boolean جديد محتاج يتصفّر في كل مكان.
- [[disabled={status !== 'idle'}]] بيحبس المستخدم في الفشل. الشرط على الحالة اللي عايز تقفل فيها، مش على كل اللي غيرها.` },
            { lvl: "تطبيق", t: R`**عدّل واحفظ، من غير أوامر:** الكود ده شغال، بس ماشي ورا العناصر واحد واحد، ولو زوّدت خانة هتزوّد ٤ أوامر. حوّله لـ state: «عدّل» بيبدّل الكلام لخانتين، و«احفظ» بيرجّعه كلام، والعنوان بيتحدّث وانت بتكتب. (من «أوامر، ولا وصف؟» والخطوة ٣)`,
              done: R`مفيش [[document]] ولا [[.style]] في الكود، والشاشة بتعمل نفس اللي كانت بتعمله.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`export default function App() {
  const $ = id => document.getElementById(id)

  function handleSubmit(e) {
    e.preventDefault()
    if ($('toggle').textContent === 'عدّل') {
      $('toggle').textContent = 'احفظ'
      $('nameText').style.display = 'none'
      $('nameInput').style.display = 'inline'
      $('jobText').style.display = 'none'
      $('jobInput').style.display = 'inline'
    } else {
      $('toggle').textContent = 'عدّل'
      $('nameText').style.display = 'inline'
      $('nameInput').style.display = 'none'
      $('jobText').style.display = 'inline'
      $('jobInput').style.display = 'none'
    }
  }

  function handleName(e) {
    $('nameText').textContent = e.target.value
    $('hello').textContent = 'أهلًا د. ' + e.target.value
  }

  return (
    <form onSubmit={handleSubmit}>
      <p>الاسم: <b id="nameText">منى</b><input id="nameInput" defaultValue="منى" style={{ display: 'none' }} onInput={handleName} /></p>
      <p>التخصص: <b id="jobText">أسنان</b><input id="jobInput" defaultValue="أسنان" style={{ display: 'none' }} onInput={e => { $('jobText').textContent = e.target.value }} /></p>
      <button id="toggle">عدّل</button>
      <h4 id="hello">أهلًا د. منى</h4>
    </form>
  )
}`,
                checks: [
                  { say: R`في الأول: كلام من غير خانات، والزرار «عدّل»`, run: R`const code = src.replace(/\/\/.*$/gm, ''); const seen = $$('input').filter(i => i.getClientRects().length); return !/document|\.style\b|textContent/.test(code) && seen.length === 0 && text('form').includes('منى') && text('form').includes('أسنان') && text('button').replace(/[\u064B-\u0652]/g, '').trim() === 'عدل'` },
                  { say: R`«عدّل»: خانتين فيهم القيم، والزرار «احفظ»`, run: R`const code = src.replace(/\/\/.*$/gm, ''); if (/document|\.style\b|textContent/.test(code) || !$('button')) return false; await click('button'); await wait(20); const seen = $$('input').filter(i => i.getClientRects().length); return seen.length === 2 && seen[0].value === 'منى' && seen[1].value === 'أسنان' && text('button').trim() === 'احفظ'` },
                  { say: R`العنوان بيمشي مع الكتابة قبل الحفظ`, run: R`const code = src.replace(/\/\/.*$/gm, ''); if (/document|\.style\b|textContent/.test(code) || !$('button')) return false; await click('button'); await wait(20); const i = $$('input').filter(x => x.getClientRects().length)[0]; if (!i) return false; await type(i, 'سلمى علي'); return text('h4').includes('سلمى علي') && $$('input').includes(i) && i.value === 'سلمى علي'` },
                  { say: R`«احفظ»: رجع كلام بالقيم الجديدة، وفتحته تاني لقيتها`, run: R`const code = src.replace(/\/\/.*$/gm, ''); if (/document|\.style\b|textContent/.test(code) || !$('button')) return false; await click('button'); await wait(20); const vis = () => $$('input').filter(x => x.getClientRects().length); if (vis().length !== 2) return false; await type(vis()[0], 'سلمى'); await type(vis()[1], 'تقويم'); await click('button'); await wait(20); const ok = vis().length === 0 && text('form').includes('تقويم') && text('h4').includes('سلمى'); await click('button'); await wait(20); return ok && vis()[0].value === 'سلمى' && vis()[1].value === 'تقويم'` }
                ],
                bad: [
                  { why: "الخانات uncontrolled: العنوان واقف لحد الحفظ", code: R`import { useState } from 'react'
export default function App() {
  const [person, setPerson] = useState({ name: 'منى', job: 'أسنان' }), [isEditing, setIsEditing] = useState(false)
  function handleSubmit(e) { e.preventDefault(); if (isEditing) setPerson(Object.fromEntries(new FormData(e.currentTarget))); setIsEditing(!isEditing) }
  return <form onSubmit={handleSubmit}><p>الاسم: {isEditing ? <input name="name" defaultValue={person.name} /> : <b>{person.name}</b>}</p><p>التخصص: {isEditing ? <input name="job" defaultValue={person.job} /> : <b>{person.job}</b>}</p><button>{isEditing ? 'احفظ' : 'عدّل'}</button><h4>أهلًا د. {person.name}</h4></form>
}` },
                  { why: "العنوان state لوحده: اتنسى في الكتابة", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('منى'), [job, setJob] = useState('أسنان'), [hello] = useState('أهلًا د. منى'), [isEditing, setIsEditing] = useState(false)
  return <form onSubmit={e => { e.preventDefault(); setIsEditing(!isEditing) }}><p>الاسم: {isEditing ? <input value={name} onChange={e => setName(e.target.value)} /> : <b>{name}</b>}</p><p>التخصص: {isEditing ? <input value={job} onChange={e => setJob(e.target.value)} /> : <b>{job}</b>}</p><button>{isEditing ? 'احفظ' : 'عدّل'}</button><h4>{hello}</h4></form>
}` },
                  { why: "خانة واحدة بس في وضع التعديل", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('منى'), [isEditing, setIsEditing] = useState(false)
  return <form onSubmit={e => { e.preventDefault(); setIsEditing(!isEditing) }}><p>الاسم: {isEditing ? <input value={name} onChange={e => setName(e.target.value)} /> : <b>{name}</b>}</p><p>التخصص: <b>أسنان</b></p><button>{isEditing ? 'احفظ' : 'عدّل'}</button><h4>أهلًا د. {name}</h4></form>
}` },
                  { why: "الأوامر زي ما هي، والاسم بس بقى state", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('منى'), [isEditing, setIsEditing] = useState(false)
  function handleSubmit(e) { e.preventDefault(); setIsEditing(!isEditing); document.getElementById('job').style.display = isEditing ? 'none' : 'inline' }
  return <form onSubmit={handleSubmit}><p>الاسم: {isEditing ? <input value={name} onChange={e => setName(e.target.value)} /> : <b>{name}</b>}</p><p>التخصص: <b>أسنان</b><input id="job" defaultValue="أسنان" style={{ display: 'none' }} /></p><button>{isEditing ? 'احفظ' : 'عدّل'}</button><h4>أهلًا د. {name}</h4></form>
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState('منى')
  const [job, setJob] = useState('أسنان')

  function handleSubmit(e) {
    e.preventDefault()
    setIsEditing(!isEditing)
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم: {isEditing
        ? <input value={name} onChange={e => setName(e.target.value)} />
        : <b>{name}</b>}
      </label></p>
      <p><label>التخصص: {isEditing
        ? <input value={job} onChange={e => setJob(e.target.value)} />
        : <b>{job}</b>}
      </label></p>
      <button>{isEditing ? 'احفظ' : 'عدل'}</button>
      <h4>أهلًا د. {name}</h4>
    </form>
  )
}`, R`import { useState } from 'react'
const rows = [['name', 'الاسم'], ['job', 'التخصص']]
export default function App() {
  const [person, setPerson] = useState({ name: 'منى', job: 'أسنان' })
  const [mode, setMode] = useState('view')
  return (
    <form onSubmit={e => { e.preventDefault(); setMode(mode === 'view' ? 'edit' : 'view') }}>
      {rows.map(([key, label]) => (
        <p key={key}><label>{label}: {mode === 'edit' ? <input value={person[key]} onChange={e => setPerson({ ...person, [key]: e.target.value })} /> : <b>{person[key]}</b>}</label></p>
      ))}
      <button type="submit">{mode === 'edit' ? 'احفظ' : 'عدّل'}</button>
      <h4>أهلًا د. {person.name}</h4>
    </form>
  )
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

export default function App() {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState('منى')
  const [job, setJob] = useState('أسنان')

  function handleSubmit(e) {
    e.preventDefault()
    setIsEditing(!isEditing)
  }

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الاسم: {isEditing
        ? <input value={name} onChange={e => setName(e.target.value)} />
        : <b>{name}</b>}
      </label></p>
      <p><label>التخصص: {isEditing
        ? <input value={job} onChange={e => setJob(e.target.value)} />
        : <b>{job}</b>}
      </label></p>
      <button>{isEditing ? 'احفظ' : 'عدّل'}</button>
      <h4>أهلًا د. {name}</h4>
    </form>
  )
}
~~~

- الشاشة ليها حالتين: عرض وتعديل. boolean كفاية.
- الـ ١٣ أمر اختفوا. كل سطر في الـ JSX بيجاوب لوحده: «في الحالة دي أبقى إيه؟».
- العنوان محسوب من [[name]]، فمحدش محتاج يفتكر يحدّثه.
- كلام الزرار كان هو الـ state في الكود القديم: [[if (textContent === 'عدّل')]]. لو حد ترجم الزرار، البرنامج يقف.
- ناقص «الغي»: لو عايز ترجع في كلامك، احفظ نسخة لما التعديل يبدأ.` },
            { lvl: "تطبيق", t: R`**صفحة كل الحالات:** [[PaymentCard]] بتترسم من [[status]] بس: [[loading]] «بنحمّل الفاتورة…»، و [[unpaid]] المبلغ وزرار «ادفع»، و [[paying]] المبلغ والزرار مقفول مكتوب عليه «بندفع…»، و [[failed]] المبلغ ورسالة فيها «البنك رفض» وزرار «جرّب تاني»، و [[paid]] «اتدفع» والمبلغ من غير زراير. وفي [[App]] ارسمهم الخمسة، كل واحدة فوقها اسمها. (من الخطوة ١)`,
              done: R`٥ كروت في الصفحة. وكل زرار بينادي [[onPay]]، إلا المقفول.`,
              work: { react: true, h: 560, file: "App.jsx",
                start: R`const statuses = ['loading', 'unpaid']

function PaymentCard({ status, amount, onPay }) {
  return <p>{amount} جنيه</p>
}

export default function App() {
  return (
    <main>
    </main>
  )
}`,
                checks: [
                  { say: R`[[App]] راسمة ٥ [[PaymentCard]]، كل واحدة بحالة، واسم الحالة فوقها`, run: R`const c = made('App').filter(x => x.name === 'PaymentCard').map(x => x.props.status); const all = ['loading', 'unpaid', 'paying', 'failed', 'paid']; return c.length === 5 && all.every(s => c.includes(s) && text().includes(s))` },
                  { say: R`[[loading]] و [[unpaid]]: الأولى من غير مبلغ ولا زرار، والتانية المبلغ و«ادفع» بينادي [[onPay]]`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); let paid = 0; const w = s => render('PaymentCard', { status: s, amount: 475, onPay: () => { paid++ } }); const a = (await w('loading')), t = a ? ar(a.textContent) : ''; const ok = t.includes('بنحمل') && !t.includes('475') && !a.querySelector('button'); const b = await w('unpaid'); const btn = b && b.querySelector('button'); return ok && b.textContent.includes('475') && !!btn && btn.textContent.includes('ادفع') && !btn.matches(':disabled') && (await click(btn), paid === 1)` },
                  { say: R`[[paying]]: زرار مقفول «بندفع»، والمبلغ لسه ظاهر`, run: R`const a = await render('PaymentCard', { status: 'paying', amount: 475, onPay: () => {} }); const b = a && a.querySelector('button'); return !!b && b.matches(':disabled') && a.textContent.includes('بندفع') && a.textContent.includes('475') && !a.textContent.includes('البنك')` },
                  { say: R`[[failed]]: السبب، والمبلغ، و«جرّب تاني» بينادي [[onPay]]`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); let n = 0; const a = await render('PaymentCard', { status: 'failed', amount: 475, onPay: () => { n++ } }); const b = a && a.querySelector('button'); if (!b) return false; await click(b); return n === 1 && !b.matches(':disabled') && ar(b.textContent).includes('جرب تاني') && a.textContent.includes('البنك رفض') && a.textContent.includes('475')` },
                  { say: R`[[paid]]: «اتدفع» والمبلغ من غير زراير، والتبديل بين الحالات على نفس الكارت سليم`, run: R`const a = await render('PaymentCard', { status: 'failed', amount: 90, onPay: () => {} }); if (!a || !a.textContent.includes('البنك')) return false; await a.set({ status: 'paid' }); return a.textContent.includes('اتدفع') && a.textContent.includes('90') && !a.querySelector('button') && !a.textContent.includes('البنك')` }
                ],
                bad: [
                  { why: "«ادفع» مبيناديش onPay: زرار ميت", code: R`const statuses = ['loading', 'unpaid', 'paying', 'failed', 'paid']

function PaymentCard({ status, amount, onPay }) {
  if (status === 'loading') return <p>بنحمّل الفاتورة…</p>
  if (status === 'paid') return <p>اتدفع {amount} جنيه</p>

  return (
    <div>
      <p>{amount} جنيه</p>
      {status === 'failed' && <p role="alert">البنك رفض العملية. الفلوس مش اتخصمت.</p>}
      <button disabled={status === 'paying'} onClick={status === 'unpaid' ? undefined : onPay}>
        {status === 'paying' ? 'بندفع…' : status === 'failed' ? 'جرّب تاني' : 'ادفع'}
      </button>
    </div>
  )
}

export default function App() {
  return (
    <main>
      {statuses.map(status => (
        <section key={status}>
          <h4>{status}</h4>
          <PaymentCard status={status} amount={300} onPay={() => console.log('onPay من', status)} />
        </section>
      ))}
    </main>
  )
}` },
                  { why: "failed من غير مخرج: رسالة من غير زرار", code: R`const statuses = ['loading', 'unpaid', 'paying', 'failed', 'paid']
function PaymentCard({ status, amount, onPay }) {
  if (status === 'loading') return <div>بنحمّل الفاتورة…</div>
  if (status === 'paid') return <div>اتدفع {amount} جنيه</div>
  return <div>{amount} جنيه {status === 'failed' ? <p>البنك رفض</p> : <button disabled={status === 'paying'} onClick={onPay}>{status === 'paying' ? 'بندفع…' : 'ادفع'}</button>}</div>
}
export default function App() { return <main>{statuses.map(s => <section key={s}><h4>{s}</h4><PaymentCard status={s} amount={300} onPay={() => {}} /></section>)}</main> }` },
                  { why: "المبلغ مكتوب بالإيد", code: R`const statuses = ['loading', 'unpaid', 'paying', 'failed', 'paid']
function PaymentCard({ status, onPay }) {
  if (status === 'loading') return <div>بنحمّل الفاتورة…</div>
  if (status === 'paid') return <div>اتدفع 300 جنيه</div>
  return <div>300 جنيه {status === 'failed' && <p>البنك رفض</p>}<button disabled={status === 'paying'} onClick={onPay}>{status === 'paying' ? 'بندفع…' : status === 'failed' ? 'جرّب تاني' : 'ادفع'}</button></div>
}
export default function App() { return <main>{statuses.map(s => <section key={s}><h4>{s}</h4><PaymentCard status={s} amount={300} onPay={() => {}} /></section>)}</main> }` },
                  { why: "الحالة اتحفظت في state جوه الكارت: التبديل من برّه مبيوصلش", code: R`import { useState } from 'react'
const statuses = ['loading', 'unpaid', 'paying', 'failed', 'paid']
function PaymentCard({ status: first, amount, onPay }) {
  const [status] = useState(first)
  if (status === 'loading') return <div>بنحمّل الفاتورة…</div>
  if (status === 'paid') return <div>اتدفع {amount} جنيه</div>
  return <div>{amount} جنيه {status === 'failed' && <p>البنك رفض</p>}<button disabled={status === 'paying'} onClick={onPay}>{status === 'paying' ? 'بندفع…' : status === 'failed' ? 'جرّب تاني' : 'ادفع'}</button></div>
}
export default function App() { return <main>{statuses.map(s => <section key={s}><h4>{s}</h4><PaymentCard status={s} amount={300} onPay={() => {}} /></section>)}</main> }` },
                  { why: "الصفحة نسيت failed", code: R`const statuses = ['loading', 'unpaid', 'paying', 'paid']
function PaymentCard({ status, amount, onPay }) {
  if (status === 'loading') return <div>بنحمّل الفاتورة…</div>
  if (status === 'paid') return <div>اتدفع {amount} جنيه</div>
  return <div>{amount} جنيه {status === 'failed' && <p>البنك رفض</p>}<button disabled={status === 'paying'} onClick={onPay}>{status === 'paying' ? 'بندفع…' : status === 'failed' ? 'جرّب تاني' : 'ادفع'}</button></div>
}
export default function App() { return <main>{statuses.map(s => <section key={s}><h4>{s}</h4><PaymentCard status={s} amount={300} onPay={() => {}} /></section>)}</main> }` }
                ],
                also: [R`const statuses = ['loading', 'unpaid', 'paying', 'failed', 'paid']

function PaymentCard({ status, amount, onPay }) {
  if (status === 'loading') return <p>بنحمل الفاتورة…</p>
  if (status === 'paid') return <p>اتدفع {amount} جنيه</p>

  return (
    <div>
      <p>{amount} جنيه</p>
      {status === 'failed' && <p role="alert">البنك رفض العملية. الفلوس مش اتخصمت.</p>}
      <fieldset disabled={status === 'paying'}><button onClick={onPay}>
        {status === 'paying' ? 'بندفع…' : status === 'failed' ? 'جرب تاني' : 'ادفع'}
      </button></fieldset>
    </div>
  )
}

export default function App() {
  return (
    <main>
      {statuses.map(status => (
        <section key={status}>
          <h4>{status}</h4>
          <PaymentCard status={status} amount={300} onPay={() => console.log('onPay من', status)} />
        </section>
      ))}
    </main>
  )
}`, R`const labels = { unpaid: 'ادفع', paying: 'بندفع…', failed: 'جرّب تاني' }
function PaymentCard({ status, amount, onPay }) {
  return (
    <article>
      {status === 'loading' && <p>بنحمّل الفاتورة…</p>}
      {status !== 'loading' && <p>{status === 'paid' ? 'اتدفع ' : ''}{amount} جنيه</p>}
      {status === 'failed' && <p role="alert">البنك رفض العملية</p>}
      {labels[status] && <button type="button" disabled={status === 'paying'} onClick={() => onPay()}>{labels[status]}</button>}
    </article>
  )
}
export default function App() {
  return (
    <main>
      <h4>loading</h4><PaymentCard status="loading" amount={120} onPay={() => {}} />
      <h4>unpaid</h4><PaymentCard status="unpaid" amount={120} onPay={() => {}} />
      <h4>paying</h4><PaymentCard status="paying" amount={120} onPay={() => {}} />
      <h4>failed</h4><PaymentCard status="failed" amount={120} onPay={() => {}} />
      <h4>paid</h4><PaymentCard status="paid" amount={120} onPay={() => {}} />
    </main>
  )
}`] },
              sol: R`~~~react 480 App.jsx
const statuses = ['loading', 'unpaid', 'paying', 'failed', 'paid']

function PaymentCard({ status, amount, onPay }) {
  if (status === 'loading') return <p>بنحمّل الفاتورة…</p>
  if (status === 'paid') return <p>اتدفع {amount} جنيه</p>

  return (
    <div>
      <p>{amount} جنيه</p>
      {status === 'failed' && <p role="alert">البنك رفض العملية. الفلوس مش اتخصمت.</p>}
      <button disabled={status === 'paying'} onClick={onPay}>
        {status === 'paying' ? 'بندفع…' : status === 'failed' ? 'جرّب تاني' : 'ادفع'}
      </button>
    </div>
  )
}

export default function App() {
  return (
    <main>
      {statuses.map(status => (
        <section key={status}>
          <h4>{status}</h4>
          <PaymentCard status={status} amount={300} onPay={() => console.log('onPay من', status)} />
        </section>
      ))}
    </main>
  )
}
~~~

- [[PaymentCard]] مفيهاش ولا state: شكلها كله من الـ props، فتقدر ترسم أي حالة من غير ما تعيشها.
- الحالتين المختلفتين خالص خدوا [[return]] بدري. والتلاتة اللي شبه بعض (مبلغ وزرار) اتكتبوا مرة.
- [[failed]] مفيهاش الزرار؟ يبقى المستخدم محبوس. دي أول حاجة تبص عليها في صفحة زي دي.
- الصفحة دي هي اللي بتبعتها للمصمم وتسأله: «ناقص إيه؟».` },
            { lvl: "تحدي", t: R`**«الغي» والرد المتأخر:** زوّد زرار «الغي» وهو بيبعت، يرجّعه للكتابة ورقمه مكانه. المشكلة: الرد القديم بيوصل بعد الإلغاء ويقلب الشاشة «تم». ولو لغى وبعت تاني بسرعة، رد المحاولة الأولى مينفعش يتحسب على التانية. (من الخطوة ٢ و ٤، ودرس «setState»)

السيرفر بياخد ٣٠٠ms لكل محاولة، وبيقبل كله.`,
              done: R`لغيت واستنيت: لسه بتكتب. ولغيت وبعت تاني: «بنبعت» لحد رد التانية بس.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'
import { book } from './server'

export default function App() {
  const [status, setStatus] = useState('typing')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    await book()
    setStatus('done')
  }

  if (status === 'done') return <p id="done">حجزك تم</p>

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الموبايل <input name="phone" /></label></p>
      <button id="send" disabled={status === 'sending'}>احجز</button>
      {status === 'sending' && <p role="status">بنبعت…</p>}
    </form>
  )
}
//// server.js
export function book() {
  return new Promise(resolve => setTimeout(resolve, 300))
}`,
                checks: [
                  { say: R`من غير إلغاء: «بنبعت»، وبعدها «حجزك تم»`, run: R`if (!$('#send')) return false; await click('#send'); const a = text().includes('بنبعت'); return a && await until(() => text().includes('حجزك تم'))` },
                  { say: R`«الغي» ظاهر وهو بيبعت بس، و«احجز» مقفول ساعتها، والإلغاء بيرجّع للكتابة والرقم مكانه`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); const cancel = () => $$('button').find(b => /الغ(ي|اء)/.test(ar(b.textContent))); if (!$('#send') || !$('input') || cancel()) return false; await type('input', '0100'); await click('#send'); if (!cancel() || !$('#send').matches(':disabled')) return false; await click(cancel()); await wait(20); return $('input')?.value === '0100' && !text().includes('بنبعت') && !cancel() && !!$('#send') && !$('#send').matches(':disabled')` },
                  { say: R`لغيت واستنيت الرد القديم: مبقتش «تم»`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); const cancel = () => $$('button').find(b => /الغ(ي|اء)/.test(ar(b.textContent))); if (!$('#send')) return false; await click('#send'); if (!cancel()) return false; await click(cancel()); await wait(400); return !text().includes('حجزك تم') && !!$('#send') && !$('#send').matches(':disabled')` },
                  { say: R`لغيت وبعت تاني بعد ٢٠٠ms: رد الأولى متحسبش، والتانية بس اللي خلّتها «تم»`, run: R`const ar = s => String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا'); const cancel = () => $$('button').find(b => /الغ(ي|اء)/.test(ar(b.textContent))); if (!$('#send')) return false; await click('#send'); if (!cancel()) return false; await click(cancel()); await wait(200); await click('#send'); await wait(180); const mid = text().includes('بنبعت') && !text().includes('حجزك تم'); return mid && await until(() => text().includes('حجزك تم'))` }
                ],
                bad: [
                  { why: "«الغي» بيفضّي الفورم: الرقم ضاع", code: R`import { useState } from 'react'
import { book } from './server'

export default function App() {
  const [view, setView] = useState({ status: 'typing', attempt: 0 })
  const isSending = view.status === 'sending'

  async function handleSubmit(e) {
    e.preventDefault()
    const attempt = view.attempt + 1
    setView({ status: 'sending', attempt })
    await book()
    setView(now => {
      if (now.status !== 'sending' || now.attempt !== attempt) return now
      return { status: 'done', attempt }
    })
  }

  function handleCancel() {
    setView({ ...view, status: 'typing' })
  }

  if (view.status === 'done') return <p id="done">حجزك تم</p>

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الموبايل <input name="phone" /></label></p>
      <button id="send" disabled={isSending}>احجز</button>{' '}
      {isSending && <button type="button" onClick={e => { handleCancel(); e.currentTarget.form.reset() }}>الغي</button>}
      {isSending && <p role="status">بنبعت…</p>}
    </form>
  )
}
//// server.js
export function book() {
  return new Promise(resolve => setTimeout(resolve, 300))
}` },
                  { why: "الغي بيرجّع status بس: الرد القديم بيقلبها تم", code: R`import { useState } from 'react'
import { book } from './server'
export default function App() {
  const [status, setStatus] = useState('typing')
  async function handleSubmit(e) { e.preventDefault(); setStatus('sending'); await book(); setStatus('done') }
  if (status === 'done') return <p id="done">حجزك تم</p>
  return <form onSubmit={handleSubmit}><input name="phone" /><button id="send" disabled={status === 'sending'}>احجز</button>{status === 'sending' && <p>بنبعت… <button type="button" onClick={() => setStatus('typing')}>الغي</button></p>}</form>
}
//// server.js
export function book() { return new Promise(resolve => setTimeout(resolve, 300)) }` },
                  { why: "if (status === 'sending') بعد await: قيمة قديمة من وقت الضغطة", code: R`import { useState } from 'react'
import { book } from './server'
export default function App() {
  const [status, setStatus] = useState('typing')
  async function handleSubmit(e) { e.preventDefault(); setStatus('sending'); await book(); if (status === 'sending') setStatus('done') }
  if (status === 'done') return <p id="done">حجزك تم</p>
  return <form onSubmit={handleSubmit}><input name="phone" /><button id="send" disabled={status === 'sending'}>احجز</button>{status === 'sending' && <p>بنبعت… <button type="button" onClick={() => setStatus('typing')}>الغي</button></p>}</form>
}
//// server.js
export function book() { return new Promise(resolve => setTimeout(resolve, 300)) }` },
                  { why: "الدالة بتسأل عن الحالة بس: رد الأولى بيتحسب على التانية", code: R`import { useState } from 'react'
import { book } from './server'
export default function App() {
  const [status, setStatus] = useState('typing')
  async function handleSubmit(e) { e.preventDefault(); setStatus('sending'); await book(); setStatus(now => (now === 'sending' ? 'done' : now)) }
  if (status === 'done') return <p id="done">حجزك تم</p>
  return <form onSubmit={handleSubmit}><input name="phone" /><button id="send" disabled={status === 'sending'}>احجز</button>{status === 'sending' && <p>بنبعت… <button type="button" onClick={() => setStatus('typing')}>الغي</button></p>}</form>
}
//// server.js
export function book() { return new Promise(resolve => setTimeout(resolve, 300)) }` },
                  { why: "«الغي» من غير type: بيبعت الفورم من جديد", code: R`import { useState } from 'react'
import { book } from './server'
export default function App() {
  const [view, setView] = useState({ status: 'typing', attempt: 0 })
  async function handleSubmit(e) { e.preventDefault(); const attempt = view.attempt + 1; setView({ status: 'sending', attempt }); await book(); setView(now => (now.status === 'sending' && now.attempt === attempt ? { ...now, status: 'done' } : now)) }
  if (view.status === 'done') return <p id="done">حجزك تم</p>
  return <form onSubmit={handleSubmit}><input name="phone" /><button id="send" disabled={view.status === 'sending'}>احجز</button>{view.status === 'sending' && <p>بنبعت… <button onClick={() => setView({ ...view, status: 'typing' })}>الغي</button></p>}</form>
}
//// server.js
export function book() { return new Promise(resolve => setTimeout(resolve, 300)) }` }
                ],
                also: [R`import { useState } from 'react'
import { book } from './server'

export default function App() {
  const [view, setView] = useState({ status: 'typing', attempt: 0 })
  const isSending = view.status === 'sending'

  async function handleSubmit(e) {
    e.preventDefault()
    const attempt = view.attempt + 1
    setView({ status: 'sending', attempt })
    await book()
    setView(now => {
      if (now.status !== 'sending' || now.attempt !== attempt) return now
      return { status: 'done', attempt }
    })
  }

  function handleCancel() {
    setView({ ...view, status: 'typing' })
  }

  if (view.status === 'done') return <p id="done">حجزك تم</p>

  return (
    <form onSubmit={handleSubmit}>
      <fieldset disabled={isSending}><p><label>الموبايل <input name="phone" /></label></p>
      <button id="send">احجز</button></fieldset>
      {isSending && <button type="button" onClick={handleCancel}>إلغي</button>}
      {isSending && <p role="status">بنبعت…</p>}
    </form>
  )
}
//// server.js
export function book() {
  return new Promise(resolve => setTimeout(resolve, 300))
}`, R`import { useState } from 'react'
import { book } from './server'
export default function App() {
  const [current, setCurrent] = useState(null)
  const [isDone, setIsDone] = useState(false)
  async function handleSubmit(e) {
    e.preventDefault()
    const mine = {}
    setCurrent(mine)
    await book()
    setCurrent(now => {
      if (now !== mine) return now
      return 'done'
    })
  }
  if (current === 'done' || isDone) return <p id="done">حجزك تم</p>
  return (
    <form onSubmit={handleSubmit}>
      <input name="phone" />
      <button id="send" disabled={current !== null}>احجز</button>
      {current && <><p role="status">بنبعت…</p><button type="button" onClick={() => setCurrent(null)}>الغي</button></>}
    </form>
  )
}
//// server.js
export function book() { return new Promise(resolve => setTimeout(resolve, 300)) }`] },
              sol: R`~~~react 180 App.jsx
import { useState } from 'react'
import { book } from './server'

export default function App() {
  const [view, setView] = useState({ status: 'typing', attempt: 0 })
  const isSending = view.status === 'sending'

  async function handleSubmit(e) {
    e.preventDefault()
    const attempt = view.attempt + 1
    setView({ status: 'sending', attempt })
    await book()
    setView(now => {
      if (now.status !== 'sending' || now.attempt !== attempt) return now
      return { status: 'done', attempt }
    })
  }

  function handleCancel() {
    setView({ ...view, status: 'typing' })
  }

  if (view.status === 'done') return <p id="done">حجزك تم</p>

  return (
    <form onSubmit={handleSubmit}>
      <p><label>الموبايل <input name="phone" /></label></p>
      <button id="send" disabled={isSending}>احجز</button>{' '}
      {isSending && <button type="button" onClick={handleCancel}>الغي</button>}
      {isSending && <p role="status">بنبعت…</p>}
    </form>
  )
}
//// server.js
export function book() {
  return new Promise(resolve => setTimeout(resolve, 300))
}
~~~

- كل محاولة ليها رقم. الرد بيسأل: «إحنا لسه في محاولتي؟». لو لأ، بيرجّع [[now]] زي ما هي، والشاشة مبتتغيرش.
- السؤال جوه دالة [[setView]]، لأن [[view]] بعد [[await]] هي نسخة وقت الضغطة (درس «setState»). [[if (view.status === …)]] بعد [[await]] بيقرا القديم.
- الحالة والرقم في object واحد: بيتغيّروا مع بعض، والدالة بتشوف الاتنين.
- **الإلغاء هنا على الشاشة بس.** الطلب وصل للسيرفر، والحجز ممكن يكون اتسجل. إلغاء الطلب نفسه شغل درس «race condition».` }
          ],
          sol: R`سطر واحد جوه [[BookingForm]]: [[if (status === 'closed') return <p>الحجز قفل النهارده</p>]]، وكلمة في [[statuses]]. ومفيش حالة قديمة اتلمست.`,
          ref: [{ t: "React: Reacting to Input with State", url: "https://react.dev/learn/reacting-to-input-with-state" }, { t: "MDN: <fieldset>, disabled", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/fieldset" }, { t: "WAI-ARIA: status role", url: "https://www.w3.org/TR/wai-aria-1.2/#status" }]
        }
      ]
    }
]);
