// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "إزاي React بترسم: render و batching والـ state بتفضل فين",
      l: 1,
      n: "هتعدّ الـ renders وتعرف سبب كل واحد، وتكتب component نقي، وتقرر الـ state تفضل ولا تتصفّر.",
      pre: [{ to: "react/useState", why: R`كل نسخة على الشاشة ليها ذاكرتها` }, { to: "react/key", why: R`المفتاح بيقول مين هو مين` }, { to: "js/async و await", why: R`دالة بتقف وتكمّل بعد ما الشاشة اترسمت` }],
      goal: [
        R`تعدّ مين هيترسم قبل ما تدوس، وتقول السبب.`,
        R`تكتب component نتيجته واحدة مهما React ناديته، وتلاقي اللي مش نقي من أرقام StrictMode.`,
        R`تحسب ناتج كذا set ورا بعض، وتصلّح عدّاد بيبوظ بعد [[await]].`,
        R`تقرر الـ state تفضل ولا تتصفّر، بمكان الـ component والـ [[key]].`,
        R`تقلّل الرسم الزيادة بنقل سطر، قبل ما تدوّر على مكتبة.`
      ],
      projects: [
        { lvl: "صغير", dir: "render-counter", t: R`رقم فوق كل كارت: اترسم كام مرة`,
          what: R`صفحة فيها خانة بحث و ٣ كروت خدمات وزرار خصم، وفوق كل حاجة رقم أحمر بيقول اترسمت كام مرة. الخانة ليها state، وكل كارت ليه state، والخصم في [[App]]. العدّ بـ [[<Profiler>]]: component جاهز في React بينادي دالة منك بعد كل رسمة للي جواه (درس «Profiler» بيكمّل عليه). اكتب [[Counted]] مرة، ولف بيه أي component من غير ما تلمس كوده. من درس «إمتى بيعيد الرسم».`,
          done: R`كتبت حرف: رقم الخانة بس زاد. دوست على كارت: رقمه بس زاد. دوست الخصم: الأربعة زادوا.`,
          sol: R`~~~react 440 App.tsx
import { useState } from 'react'
import Counted from './Counted'
import './App.css'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 150 },
]

const maxDiscount = 100

type ServiceCardProps = { name: string; price: number }

function ServiceCard({ name, price }: ServiceCardProps) {
  const [people, setPeople] = useState(1)
  return (
    <article className="card">
      <h2>{name}</h2>
      <p>
        {people} × {price} = {people * price} جنيه
      </p>
      <button onClick={() => setPeople(people + 1)}>زوّد فرد</button>
    </article>
  )
}

function SearchBox() {
  const [text, setText] = useState('')
  return (
    <div className="card">
      <label>
        دوّر على خدمة
        <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p>{text === '' ? 'اكتب أي حاجة' : 'بتدوّر على: ' + text}</p>
    </div>
  )
}

export default function App() {
  const [discount, setDiscount] = useState(0)
  return (
    <main className="page">
      <button className="main" disabled={discount === maxDiscount} onClick={() => setDiscount(discount + 10)}>
        خصم على الكل: {discount} جنيه
      </button>
      <Counted id="search">
        <SearchBox />
      </Counted>
      <div className="grid">
        {services.map((s) => (
          <Counted key={s.id} id={s.id}>
            <ServiceCard name={s.name} price={s.price - discount} />
          </Counted>
        ))}
      </div>
    </main>
  )
}
//// Counted.tsx
import { Profiler, type ReactNode } from 'react'

const counts: Record<string, number> = {}

function handleRender(id: string) {
  counts[id] = (counts[id] ?? 0) + 1
  const badge = document.getElementById('count-' + id)
  if (badge) badge.textContent = String(counts[id])
}

type CountedProps = { id: string; children: ReactNode }

export default function Counted({ id, children }: CountedProps) {
  return (
    <div className="counted">
      <b className="count" id={'count-' + id} title="عدد الرسمات"></b>
      <Profiler id={id} onRender={handleRender}>
        {children}
      </Profiler>
    </div>
  )
}
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 860px; margin: 0 auto; padding: 24px 20px; display: grid; gap: 22px; }
.page h2, .page p { margin: 0; }
.page button, .page input { font: inherit; color: inherit; border: 1px solid #b9a77f; border-radius: 10px; padding: 8px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:hover { background: #fdf3da; }
.page button:focus-visible, .page input:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .main { justify-self: start; background: #ffc247; border-color: #ffc247; font-weight: 800; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr)); gap: 22px 16px; }
.counted { position: relative; display: grid; }
.count { position: absolute; inset-block-start: -13px; inset-inline-end: 14px; min-width: 26px; box-sizing: border-box; text-align: center; background: #b85a12; color: #fff; border-radius: 99px; padding: 1px 9px; font-variant-numeric: tabular-nums; }
.count:empty { display: none; }
.card { background: #fff; border: 1px solid #e6dcc8; border-radius: 14px; padding: 18px; display: grid; gap: 10px; align-content: start; justify-items: start; }
.card label { display: grid; gap: 6px; justify-self: stretch; }
.card input { box-sizing: border-box; width: 100%; }
~~~

**هتشوف إيه:** ٤ أرقام بتبدأ 1. اكتب في الخانة، وبعدها دوس «زوّد فرد»، وبعدها الخصم.

~~~text الأرقام بالترتيب: الخانة، كشف، تنضيف، متابعة
أول ما تفتح          1 1 1 1
كتبت في الخانة       2 1 1 1
زوّدت فرد لـ تنضيف   2 1 2 1
خصم على الكل         3 2 3 2
~~~

**ليه كده:**

- الخصم في [[App]]، فبيرسم الكل، حتى الخانة اللي مبتستخدموش. ده السبب التاني من الدرس: الأب اترسم.
- [[handleRender]] بيكتب الرقم في الصفحة بإيده. لو كتبه بـ set، الرقم نفسه هيعمل رسمة، والرسمة هتزوّد الرقم، لحد ما React توقّف التطبيق بـ [[Maximum update depth exceeded]]. والكتابة دي آمنة لأن [[<b>]] فاضية في الـ JSX، فـ React مبتكتبش جواها.
- وبيتنادى **بعد** الرسمة، فالـ component نفسه لسه نقي. عدّاد جوه جسم الـ component كان هيبقى غلطة الدرس الأول.
- [[Record<string, number>]] في [[Counted.tsx]]: object مفاتيحه نصوص، وكل قيمة فيه رقم. هتشوفه في باقي مشاريع الوحدة.
- الخصم بيقف عند 100 والزرار بيقفل: من غير الحد ده «متابعة» اللي بـ 150 كانت هتنزل تحت الصفر.
- الرقم **مش** بيتضاعف مع StrictMode: [[Profiler]] بيعدّ اللي اتسلّم للصفحة، مش عدد النداءات.

**الغلطات اللي هتقابلك:** تحط [[<b>]] جوه [[<Profiler>]] وتكتبها بـ state. وتستنى الأرقام في الـ build: [[Profiler]] مبيناديش دالتك في النسخة العادية من [[npm run build]]، فالأرقام بتفضل فاضية، و [[.count:empty]] بتخبّيها.

**اتجرّب:** الجدول فوق من [[npm run dev]]. وفي الـ build: ولا رقم ظاهر، والصفحة شغالة. ومن غير scroll أفقي على 320.` },
        { lvl: "صغير", dir: "visit-rating", t: R`قيّم زيارتك: فورم بيبدأ نضيف مع كل زيارة`,
          what: R`٣ زيارات في زراير، وتحتهم فورم واحد: من 1 لـ 5، وتعليق، و«احفظ التقييم». لما تنقل لزيارة تانية الفورم بيبدأ فاضي، ولو رجعت لزيارة متقيّمة بيفتح بتقييمها المحفوظ وتقدر تعدّله. وفوق «قيّم زياراتك (1 من 3)». من غير ما تفضّي أي خانة بإيدك. من درس «reconciliation».`,
          done: R`اخترت 4 وكتبت تعليق للأولى من غير حفظ، ورحت للتانية: فاضية، والزرار مقفول. رجعت للأولى: اللي متحفظش راح. اخترت 4 وكتبت التعليق تاني وحفظت، ورحت للتانية ورجعت: 4 والتعليق مكانهم، والزرار «اتحفظ».`,
          sol: R`~~~react 470 App.tsx
import { useState } from 'react'
import RatingForm, { type Rating } from './RatingForm'
import './App.css'

const visits = [
  { id: 'v1', place: 'عيادة النخيل', service: 'كشف' },
  { id: 'v2', place: 'صالون ورد', service: 'قص وتصفيف' },
  { id: 'v3', place: 'مركز خطوة', service: 'جلسة علاج' },
]

export default function App() {
  const [openId, setOpenId] = useState(visits[0].id)
  const [ratings, setRatings] = useState<Record<string, Rating>>({})
  const visit = visits.find((v) => v.id === openId) ?? visits[0]

  return (
    <main className="page">
      <h1>
        قيّم زياراتك ({Object.keys(ratings).length} من {visits.length})
      </h1>
      <nav aria-label="الزيارات">
        {visits.map((v) => (
          <button key={v.id} aria-pressed={v.id === openId} onClick={() => setOpenId(v.id)}>
            {v.place} {ratings[v.id] && <small>{ratings[v.id].stars} من 5</small>}
          </button>
        ))}
      </nav>
      <RatingForm
        key={visit.id}
        title={visit.service + ' في ' + visit.place}
        saved={ratings[visit.id]}
        onSave={(rating) => setRatings({ ...ratings, [visit.id]: rating })}
      />
    </main>
  )
}
//// RatingForm.tsx
import { useState } from 'react'

export type Rating = { stars: number; comment: string }

type RatingFormProps = { title: string; saved?: Rating; onSave: (rating: Rating) => void }

export default function RatingForm({ title, saved, onSave }: RatingFormProps) {
  const [stars, setStars] = useState(saved?.stars ?? 0)
  const [comment, setComment] = useState(saved?.comment ?? '')
  const isSaved = saved !== undefined && saved.stars === stars && saved.comment === comment

  return (
    <section className="card">
      <h2>{title}</h2>
      <div className="stars" role="group" aria-label="التقييم من 5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} aria-pressed={n <= stars} onClick={() => setStars(n)}>
            {n}
          </button>
        ))}
      </div>
      <label>
        تعليقك (مش لازم)
        <textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />
      </label>
      <button className="main" disabled={stars === 0 || isSaved} onClick={() => onSave({ stars, comment })}>
        {isSaved ? 'اتحفظ' : 'احفظ التقييم'}
      </button>
    </section>
  )
}
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 620px; margin: 0 auto; padding: 24px 20px; display: grid; gap: 18px; }
.page h1, .page h2 { margin: 0; font-size: 20px; }
.page h1 { font-size: 24px; }
.page button, .page textarea { font: inherit; color: inherit; border: 1px solid #b9a77f; border-radius: 10px; padding: 8px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:hover { background: #fdf3da; }
.page button[aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #ffd479; }
.page button:disabled { opacity: 0.5; cursor: not-allowed; }
.page button:focus-visible, .page textarea:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .main { justify-self: start; background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page nav { display: flex; flex-wrap: wrap; gap: 8px; }
.page small { font-weight: 700; margin-inline-start: 6px; }
.card { background: #fff; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 20px; display: grid; gap: 16px; }
.card label { display: grid; gap: 6px; }
.card textarea { box-sizing: border-box; width: 100%; resize: vertical; }
.stars { display: flex; flex-wrap: wrap; gap: 8px; }
.stars button { min-width: 46px; }
.stars button[aria-pressed='true'] { background: #ffc247; border-color: #ffc247; color: #17323a; font-weight: 800; }
~~~

**هتشوف إيه:** النجوم بتتلوّن لحد الرقم اللي اخترته، وجنب كل زيارة متقيّمة تقييمها.

**ليه كده:**

- **[[key={visit.id}]]** هو الحل كله: زيارة تانية يعني فورم تاني. من غيره التعليق اللي كتبته لعيادة النخيل هيظهر عند صالون ورد.
- **المسوّدة في الفورم، والمحفوظ في [[App]].** [[ratings]] object بمفتاح لكل زيارة، زي قسم ٥ في الدرس.
- [[useState(saved?.stars ?? 0)]]: القيمة الابتدائية بتتاخد مرة، أول ما الفورم يظهر. وهنا ده اللي عايزينه بالظبط، لأن الـ [[key]] بيخلّيه «يظهر» مع كل زيارة.
- [[isSaved]] محسوبة من المقارنة، مش state: عدّلت حرف فرجعت «احفظ التقييم» لوحدها.

**الغلطات اللي هتقابلك:** [[<RatingForm>]] من غير [[key]]: القيمة الابتدائية مش هتتقري تاني، والفورم هيفضل على أول زيارة. وتكتب [[setRatings({ [visit.id]: rating })]] فتقييم الزيارات التانية يتمسح.

**الناقص عن قصد:** المسوّدة اللي متحفظتش بتضيع لما تنقل. لو عايزها تفضل، ارفعها هي كمان لـ [[App]].

**اتجرّب:** سيناريو «خلصت لما» كامل في Vite. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "متوسط", dir: "waiting-hall", t: R`صلّح صالة الانتظار`,
          what: R`ابدأ من كود تمرين «فتّش الشاشة» في درس «pure components» (الكود هناك JavaScript، فاكتب أنواع الـ props وانت بتنقله): دور من متغير برّه، ووقت بيتقري وقت الرسم، و [[sort]] على البيانات الأصلية، وعنوان الصفحة بيتغير في نص الرسم. صلّح الأربعة، وبعدها كمّل الشاشة: خانة «مين وصل؟»، و«نادي الأول»، و«حدّث الوقت»، وقايمة تانية جنبها بترتيب الحجز. من دروس «pure components» و «batching».`,
          done: R`كبّرت الخط ٤ مرات: ولا رقم اتغير. القايمتين كل واحدة بترتيبها. عنوان التاب بيقول العدد الصح بعد كل وصول ونداء. دبل كليك على «نادي الأول» بينادي واحد بس. والأرقام واحدة بـ StrictMode ومن غيره، و [[npm run lint]] ساكت.`,
          sol: R`~~~react 420 App.tsx
import { useState, type SubmitEvent } from 'react'
import { byArrival, firstBookings, waitedText, type Booking } from './hall'
import './App.css'

type RowProps = { turn: number; booking: Booking; now: number }

function Row({ turn, booking, now }: RowProps) {
  return (
    <li>
      <b>{turn}</b> {booking.name} <span>{waitedText(booking.arrivedAt, now)}</span>
    </li>
  )
}

export default function App() {
  const [bookings, setBookings] = useState(firstBookings)
  const [nextId, setNextId] = useState(34)
  const [now, setNow] = useState(() => Date.now())
  const [name, setName] = useState('')
  const [isBig, setIsBig] = useState(false)
  const queue = byArrival(bookings)

  function handleArrive(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const time = Date.now()
    setBookings([...bookings, { id: nextId, name: name.trim(), arrivedAt: time }])
    setNextId(nextId + 1)
    setNow(time)
    setName('')
  }

  function handleCallFirst() {
    setBookings(bookings.filter((b) => b.id !== queue[0].id))
    setNow(Date.now())
  }

  return (
    <main className={isBig ? 'page big' : 'page'}>
      <title>{bookings.length + ' في الانتظار'}</title>
      <div className="bar">
        <h1>صالة الانتظار</h1>
        <button onClick={() => setIsBig(!isBig)}>{isBig ? 'صغّر' : 'كبّر'} الخط</button>
        <button onClick={() => setNow(Date.now())}>حدّث الوقت</button>
        <button disabled={queue.length === 0} onClick={(e) => e.detail < 2 && handleCallFirst()}>
          نادي الأول
        </button>
      </div>

      <form className="bar" onSubmit={handleArrive}>
        <input
          aria-label="اسم اللي وصل"
          placeholder="مين وصل؟"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="main" disabled={name.trim() === ''}>
          وصل
        </button>
      </form>

      <div className="grid">
        <section>
          <h2>بالدور</h2>
          <ol>
            {queue.map((b, index) => (
              <Row key={b.id} turn={index + 1} booking={b} now={now} />
            ))}
          </ol>
          {queue.length === 0 && <p>الصالة فاضية.</p>}
        </section>
        <section>
          <h2>بترتيب الحجز</h2>
          <ul>
            {bookings.map((b) => (
              <li key={b.id}>
                <b>#{b.id}</b> {b.name}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
//// hall.ts
export type Booking = { id: number; name: string; arrivedAt: number }

const opened = Date.now()

export const firstBookings: Booking[] = [
  { id: 31, name: 'هبة', arrivedAt: opened - 3 * 60000 },
  { id: 32, name: 'سلمى', arrivedAt: opened - 10 * 60000 },
  { id: 33, name: 'كريم', arrivedAt: opened - 60000 },
]

export function byArrival(bookings: Booking[]) {
  return [...bookings].sort((a, b) => a.arrivedAt - b.arrivedAt)
}

export function waitedText(arrivedAt: number, now: number) {
  const minutes = Math.floor((now - arrivedAt) / 60000)
  if (minutes < 1) return 'لسه واصل'
  if (minutes === 1) return 'مستني من دقيقة'
  if (minutes === 2) return 'مستني من دقيقتين'
  return 'مستني من ' + minutes + (minutes <= 10 ? ' دقايق' : ' دقيقة')
}
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 860px; margin: 0 auto; padding: 24px 20px; display: grid; gap: 18px; }
.page h1, .page h2, .page p { margin: 0; }
.page h1 { font-size: 24px; margin-inline-end: auto; }
.page h2 { font-size: 18px; }
.page button, .page input { font: inherit; color: inherit; border: 1px solid #b9a77f; border-radius: 10px; padding: 8px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:hover { background: #fdf3da; }
.page button:disabled { opacity: 0.5; cursor: not-allowed; }
.page button:focus-visible, .page input:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .main { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
.bar input { flex: 1; min-width: 160px; max-width: 320px; box-sizing: border-box; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 18px; }
.grid section { background: #fff; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 18px; display: grid; gap: 12px; align-content: start; }
.grid ol, .grid ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.grid li { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; border-bottom: 1px dashed #d9ccb2; padding-bottom: 8px; }
.grid li b { min-width: 34px; color: #b85a12; }
.grid li span { margin-inline-start: auto; color: #47606a; }
.big ol { font-size: 24px; }
~~~

**هتشوف إيه:** سلمى الأولى (10 دقايق)، وبعدها هبة وكريم. وفي القايمة التانية هبة الأول لأن حجزها قبلهم.

~~~text اللي اتصلّح
قبل                              بعد                                    ليه
turn = turn + 1                  turn={index + 1}                       الدور محسوب من مكانه في القايمة
Date.now() جوه Row               now state، وبتتبعت prop                الكل بيقيس على نفس اللحظة
bookings.sort(…)                 [...bookings].sort(…) في byArrival     القايمة التانية بتقرا نفس البيانات
document.title = …               <title>{…}</title>                     React بتنقلها للـ head وتحدّثها
~~~

**ليه كده:**

- **[[now]] state:** الشاشة صورة للحظة معينة، والوقت بيتغير لما **حاجة تحصل**: وصول، أو نداء، أو «حدّث الوقت». ساعة بتمشي لوحدها محتاجة [[useEffect]]، ووحدتها لسه جاية.
- [[useState(() => Date.now())]]: القيمة الابتدائية بدالة، فبتتقري مرة.
- **[[handleArrive]] بتقرا الوقت مرة** في [[time]]، وتستخدمه للحجز ولـ [[now]]. لو قريته مرتين ممكن يطلع اللي لسه واصل مستني من ناقص ثانية.
- الخانة والزرار جوه [[<form onSubmit>]]، زي فورم الوحدة اللي فاتت: Enter بيسجّل زي الضغطة، والدبل كليك بيسجّل مرة لأن الزرار بيقفل أول ما الخانة تفضى.
- الأربع set في [[handleArrive]] رسمة واحدة، فمفيش لحظة فيها حجز جديد والعنوان قديم.
- [[e.detail < 2]] على «نادي الأول»: زي «الغي» في الوحدة اللي فاتت، الضغطة التانية من الدبل كليك كانت هتنادي اللي بعده.
- [[<title>]] ممكن تتكتب في أي component من React 19. والنص جواها لازم يبقى حتة واحدة، عشان كده بالـ [[+]]. جربنا [[{n} في الانتظار]] فالعنوان طلع فاضي، ومن غير رسالة.

**الغلطات اللي هتقابلك:** [[useState(byArrival(firstBookings))]]: مرتبة أول مرة، وبعد أول وصول الترتيب بيضيع. رتّب وقت الرسم. و [[id: bookings.length + 31]]: بعد أول نداء الرقم هيتكرر، والـ [[key]] معاه.

**اتجرّب:** وصول ونداء لحد ما الصالة فضيت، وواحد وصل بعدها أخد 35. وعنوان التاب اتقرا بعد كل خطوة، في [[npm run dev]] وفي الـ build، والاتنين زي بعض.` },
        { lvl: "متوسط", dir: "reminders", t: R`ابعت تذكير للكل، والسيرفر بطيء`,
          what: R`٤ أشخاص، وكل واحد جنبه «ابعت». [[server.ts]] بيقلّد سيرفر: بيتأخر على كل واحد مدة مختلفة، وأول محاولة لهبة بتقع. فوق: «في السكة 2، وصل 1، موصلش 1» مظبوطة في كل لحظة، وزرار «ابعت للي فاضلين» بيبعت لكله مرة واحدة. اللي وقع بيقول «موصلش» وزراره «جرّب تاني». ومينفعش حد يتبعتله مرتين. من درس «batching».`,
          done: R`دوست على سلمى وكريم، وبعدها «ابعت للي فاضلين» قبل ما يوصلوا: في السكة 4. وفي الآخر وصل 3 وموصلش 1. و«جرّب تاني» خلّاهم 4. ومجموع الأرقام عمره ما عدّى 4.`,
          sol: R`~~~react 480 App.tsx
import { useState } from 'react'
import { sendReminder } from './server'
import './App.css'

const people = ['سلمى', 'كريم', 'هبة', 'عبد الرحمن']

type Status = 'sending' | 'sent' | 'failed'

const labels: Record<Status, string> = { sending: 'بيتبعت...', sent: 'وصل', failed: 'موصلش' }

export default function App() {
  const [statuses, setStatuses] = useState<Record<string, Status>>({})

  const waiting = people.filter((name) => statuses[name] === undefined || statuses[name] === 'failed')
  const count = (status: Status) => people.filter((name) => statuses[name] === status).length

  async function handleSend(name: string) {
    setStatuses((old) => ({ ...old, [name]: 'sending' }))
    try {
      await sendReminder(name)
      setStatuses((old) => ({ ...old, [name]: 'sent' }))
    } catch {
      setStatuses((old) => ({ ...old, [name]: 'failed' }))
    }
  }

  function handleSendAll() {
    for (const name of waiting) handleSend(name)
  }

  return (
    <main className="page">
      <h1>تذكير مواعيد بكرة</h1>
      <p role="status">
        في السكة <b>{count('sending')}</b>، وصل <b>{count('sent')}</b>، موصلش <b>{count('failed')}</b>
      </p>
      <button className="main" disabled={waiting.length === 0} onClick={handleSendAll}>
        ابعت للي فاضلين ({waiting.length})
      </button>
      <ul>
        {people.map((name) => {
          const status = statuses[name]
          return (
            <li key={name} className={status}>
              <span>{name}</span>
              {status && <small>{labels[status]}</small>}
              <button disabled={status === 'sending' || status === 'sent'} onClick={() => handleSend(name)}>
                {status === 'failed' ? 'جرّب تاني' : 'ابعت'}
              </button>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
//// server.ts
// سيرفر مزيّف: بيتأخر، وأول محاولة مع «هبة» بتقع
let hebaTries = 0

export async function sendReminder(name: string) {
  await new Promise((resolve) => setTimeout(resolve, 700 + name.length * 150))
  if (name !== 'هبة') return
  hebaTries = hebaTries + 1
  if (hebaTries === 1) throw new Error('الخط مشغول')
}
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 560px; margin: 0 auto; padding: 24px 20px; display: grid; gap: 16px; }
.page h1, .page p { margin: 0; }
.page h1 { font-size: 24px; }
.page button { font: inherit; color: inherit; border: 1px solid #b9a77f; border-radius: 10px; padding: 8px 14px; background: #fff; cursor: pointer; }
.page button:hover { background: #fdf3da; }
.page button:disabled { opacity: 0.5; cursor: not-allowed; }
.page button:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .main { justify-self: start; background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.page li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; background: #fff; border: 1px solid #e6dcc8; border-radius: 12px; padding: 10px 16px; }
.page li span { font-weight: 700; margin-inline-end: auto; }
.page li small { font-size: 15px; color: #47606a; }
.page .sent { background: #eef6ef; border-color: #a9cbb0; }
.page .failed { background: #fdf0ee; border-color: #e0aaa4; }
.page .failed small { color: #b3261e; font-weight: 700; }
~~~

**هتشوف إيه:** الصفوف بتخضرّ واحد ورا التاني، وهبة بتحمرّ وزرارها يتغير.

**ليه كده:**

- **مفيش عدّاد في الـ state.** state واحدة: حالة كل شخص. والأعداد بتتحسب منها، فمستحيل «في السكة» تقول ‎-1 زي أول الدرس.
- **كل set بدالة:** ٤ دوال شغالين مع بعض، وكل واحدة بترجع بعد وقت. [[{ ...statuses, [name]: 'sent' }]] كانت هتمسح اللي وصل وانت مستني.
- [[handleSendAll]] مفيهاش [[await]]: بتبدأ الأربعة سوا. لو حطيت [[await handleSend(name)]] جوه الـ loop هيتبعتوا واحد ورا التاني.
- اللي بيمنع الإرسال مرتين: الزرار مقفول طول ما الحالة [[sending]] أو [[sent]]. و React بترسم بين دوسة ودوسة، فالدوسة التانية بتلاقيه مقفول.
- [[server.ts]] فيه متغير برّه بيزيد، وده مش غلطة: بيتنادى من ضغطة، مش من الرسم.

**الغلطات اللي هتقابلك:** [[count + 1]] بعد [[await]]. وتنسى [[catch]] فهبة تفضل «بيتبعت...» للأبد.

~~~text اتقاس (Chrome)
دوستين ورا بعض            في السكة 2، وصل 0، موصلش 0
ابعت للي فاضلين           في السكة 4، وصل 0، موصلش 0
بعد ٣ ثواني               في السكة 0، وصل 3، موصلش 1
جرّب تاني                 في السكة 0، وصل 4، موصلش 0
~~~` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: استقبال ٣ فروع، ويوم جديد لكل فرع`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. شاشة الاستقبال كانت لعيادة النخيل بس. دلوقتي فيها زراير للتلات فروع، وكل فرع بطابوره وخدماته. التبديل ميضيّعش حاجة: لا الطابور، ولا الفلتر، ولا اسم مكتوب نصّه في الفورم. وزرار «ابدأ يوم جديد» بيسأل الأول، وبعدها يصفّر الفرع المفتوح بس: طابور فاضي، والأرقام من 1، وساعة بداية جديدة. وتحت، ملحوظات لكل فرع بتفضل حتى بعد اليوم الجديد. من كل دروس الوحدة.`,
          done: R`[[npm run check]] بيعدّي. وكتبت نص اسم في النخيل، ورحت لورد وحجزت، ورجعت فالاسم مكانه. وبدأت يوم جديد للنخيل: طابورها فضي، وملحوظتها فاضلة، وطابور ورد زي ما هو. و[[Desk]] مفيهاش ولا سطر بيفضّي حاجة بإيده.`,
          ext: R`اكتب جنب اسم كل فرع عدد اللي في طابوره. هتكتشف إن العدد عند [[Desk]] و [[Reception]] مش شايفه: ده موضوع وحدة «تصميم الـ state». أو زوّد «رجّع يوم امبارح»: لسه ممكن؟ وليه؟`,
          sol: R`**الشكل النهائي شغال.** دوس «شاشة الاستقبال» فوق:

~~~reactview 900 App.tsx
import { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import Landing from './components/Landing'
import Reception from './components/Reception'
import './App.css'

export default function App() {
  const [isDeskOpen, setIsDeskOpen] = useState(false)
  return (
    <div className="page">
      <Header isDeskOpen={isDeskOpen} onToggleDesk={() => setIsDeskOpen(!isDeskOpen)} />
      <main>
        {!isDeskOpen && <Landing />}
        <div hidden={!isDeskOpen}>
          <Reception />
        </div>
      </main>
      <Footer />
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
//// components/BookingForm.tsx
import { useState, type SubmitEvent } from 'react'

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
      <label>
        الاسم
        <input value={name} onChange={(e) => setName(e.target.value)} aria-invalid={isNameMissing} />
      </label>
      {isNameMissing && (
        <p className="error" role="alert">
          اكتب الاسم الأول
        </p>
      )}
      <label>
        الموبايل (مش لازم)
        <input type="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </label>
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
export default function Footer() {
  return (
    <footer className="bottom">
      <p>دورك مشروع تعليمي. العيادات والصالونات والأسعار هنا مخترعة.</p>
    </footer>
  )
}
//// components/Header.tsx
import Logo from './Logo'

type HeaderProps = { isDeskOpen: boolean; onToggleDesk: () => void }

export default function Header({ isDeskOpen, onToggleDesk }: HeaderProps) {
  return (
    <header className="top">
      <p className="brand">
        <Logo /> دورك
      </p>
      <nav aria-label="أقسام الصفحة">
        {!isDeskOpen && (
          <>
            <a href="#how">بيشتغل إزاي</a>
            <a href="#services">الخدمات</a>
            <a href="#branches">الفروع</a>
          </>
        )}
        <button className="button" onClick={onToggleDesk}>
          {isDeskOpen ? 'ارجع للموقع' : 'شاشة الاستقبال'}
        </button>
      </nav>
    </header>
  )
}
//// components/Landing.tsx
import { branches, services } from '../data'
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
          <a className="cta" href="#branches">
            اختار الفرع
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
~~~

**اللي جديد واللي اتغير:**

~~~text dork/src
App.tsx                      Reception بدل Desk
App.css                      سطور في الآخر
data.ts                      deskServices: خدمات لكل فرع
queue.ts                     firstQueues: طابور لكل فرع، و nextNumberAfter
format.ts                    timeText
components/Reception.tsx     جديد: الفروع والأيام
components/NewDay.tsx        جديد: السؤال قبل المسح
components/BranchNotes.tsx   جديد: ملحوظة لكل فرع
components/Desk.tsx          بياخد الفرع props
components/BookingForm.tsx   بياخد الخدمات props، والدبل كليك بيحجز مرة
~~~

~~~ts src/data.ts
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
~~~

~~~ts src/format.ts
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
~~~

~~~ts src/queue.ts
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
~~~

~~~tsx src/App.tsx
import { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import Landing from './components/Landing'
import Reception from './components/Reception'
import './App.css'

export default function App() {
  const [isDeskOpen, setIsDeskOpen] = useState(false)
  return (
    <div className="page">
      <Header isDeskOpen={isDeskOpen} onToggleDesk={() => setIsDeskOpen(!isDeskOpen)} />
      <main>
        {!isDeskOpen && <Landing />}
        <div hidden={!isDeskOpen}>
          <Reception />
        </div>
      </main>
      <Footer />
    </div>
  )
}
~~~

~~~tsx src/components/BookingForm.tsx
import { useState, type SubmitEvent } from 'react'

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
      <label>
        الاسم
        <input value={name} onChange={(e) => setName(e.target.value)} aria-invalid={isNameMissing} />
      </label>
      {isNameMissing && (
        <p className="error" role="alert">
          اكتب الاسم الأول
        </p>
      )}
      <label>
        الموبايل (مش لازم)
        <input type="tel" dir="ltr" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </label>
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

~~~tsx src/components/BranchNotes.tsx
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
~~~

~~~tsx src/components/Desk.tsx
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
~~~

~~~tsx src/components/NewDay.tsx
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
~~~

~~~tsx src/components/Reception.tsx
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
~~~

وفي آخر [[src/App.css]] زوّد السطور دي، واللي فوقها زي ما هو:

~~~css
.reception { overflow-wrap: anywhere; max-width: 1000px; margin: 0 auto; padding: 24px 0; }
.reception > .filters, .notes { margin-inline: 24px; }
.desk-head { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
.desk-head > p { color: var(--soft); margin-inline-end: auto; }
.ask { flex-basis: 100%; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; background: #fdf3da; border: 1px solid var(--sun); border-radius: 12px; padding: 8px 14px; }
.notes { display: grid; gap: 6px; }
.notes textarea { font: inherit; color: var(--ink); box-sizing: border-box; width: 100%; resize: vertical; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.notes textarea:focus-visible { outline: 3px solid var(--clay); outline-offset: 2px; }
~~~

**ترتيب البناء:**

1. [[data.ts]] و [[queue.ts]]، وخلّي [[Desk]] و [[BookingForm]] ياخدوا بياناتهم props. رسّم [[Desk]] واحدة للنخيل: الشاشة لازم تفضل زي ما كانت.
2. [[Reception]] بالزراير و ٣ [[Desk]] جوه [[hidden]]. جرّب التبديل واسم مكتوب نصّه.
3. [[days]] والـ [[key]] والزرار، من غير سؤال.
4. [[NewDay]] بالسؤال، و [[startedAt]].
5. [[BranchNotes]]، وآخر حاجة [[npm run check]].

**ليه كده:**

- **[[hidden]] للتبديل، و [[key]] لليوم الجديد.** نفس الـ state، ومرة عايزها تفضل ومرة عايزها تروح. القرارين في [[Reception]]، و [[Desk]] مش عارفة حاجة عنهم.
- **[[key={day}]] على [[Desk]]** بيصفّر ٥ states فيها، والفورم، وأي تعديل مفتوح، والسؤال نفسه. لو صفّرتهم واحدة واحدة، أول state تزوّدها بكرة هتتنسي.
- **[[days]] object بمفتاح لكل فرع:** رقم واحد للتلاتة كان هيصفّرهم كلهم.
- **[[BranchNotes]] برّه الـ [[key]]،** فالملحوظات بتعيش بعد اليوم الجديد. وماسكة الـ state بتاعتها بنفسها: كل حرف بيرسمها هي بس. لو [[notes]] في [[Reception]]، كل حرف هيرسم التلات شاشات.
- **[[nextNumberAfter]] و [[new Date()]] جوه [[() =>]]:** مرة لكل يوم، مش مع كل رسمة.
- **[[e.detail > 1]] على «احجز»:** أول ضغطة بتحجز وتفضّي الفورم، وتاني ضغطة في الدبل كليك كانت بتبعته فاضي، فيطلع «اكتب الاسم الأول» بعد حجز ناجح. [[preventDefault()]] على الضغطة بيمنع الإرسال التاني.
- **زرار «ابدأ يوم جديد» بيفضل مكانه مقفول** والسؤال بيفتح في سطر تحته. لو السؤال أخد مكان الزرار، دوستين ورا بعض كانوا هيدوسوا على زرار من السؤال.

**الغلطات اللي هتقابلك:** تكتب [[{b.id === openId && <Desk … />}]] فالطابور يروح مع أول تبديل. وتحط الـ [[key]] على الـ [[<div>]] وتشيل منها [[b.id]]: إخوات بنفس المفتاح، و React هتحذّرك. وتبعت [[firstQueues[b.id]]] من غير سؤال [[day === 0]]، فاليوم الجديد يبدأ بناس امبارح.

~~~text اتقاس (Chrome)
npm run check            0 مشاكل، 35 module، JavaScript 73 kB بعد gzip
حرف في الملحوظات         0 رسمة لـ Desk
تبديل فرع                3 رسمات لـ Desk: واحدة لكل فرع
حجز في فرع               رسمة واحدة لـ Desk، والفرعين التانيين 0
الـ Console              نضيف في السيناريو كله، وفي الـ build كمان
عرض 1200 و 390 و 320     مفيش scroll أفقي، حتى باسم من 40 حرف
~~~

٣ رسمات للتبديل مش مشكلة: ٣ شاشات خفيفة. لو بقوا ٣٠ فرع، [[hidden]] مش هيبقى الحل المناسب.

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "render-guess", t: R`توقّع الأول: عشر حالات`,
          what: R`لعبة لنفسك: ١٠ حالات، كل واحدة فيها صف أو كذا صف وزرار «شغّل». تكتب توقّعك الأول (الصفوف هتترسم كام مرة؟)، وبعدها تشغّل، وتدوس «قارن». الرقم الحقيقي بيتقاس بـ [[<Profiler>]]، مش مكتوب عندك. وفوق: جاوبت كام وصح كام. قبل ما تكتب جاوب: إزاي تمنع خانة التوقّع نفسها إنها ترسم الصفوف وتبوّظ العدّ؟ من كل دروس الوحدة.`,
          done: R`١٠ حالات، وكل رقم حقيقي متقاس. و«قارن» قبل «شغّل» بيقول «دوس شغّل الأول». وتغيير التوقّع مبيزوّدش العدّ، حتى لو مسحت الخانة وكتبت من الأول. وفي حالات الـ [[await]] و [[setTimeout]] استنى نص ثانية قبل «قارن»، ولو استعجلت دوسها تاني.`,
          ext: R`زوّد حالات من عندك، منهم واحدة غلبتك: component متعرّف جوه component، أو [[<Row />]] بقت جوه Fragment. أو اخلط الترتيب كل لعبة، من غير [[Math.random()]] في جسم الـ component.`,
          sol: R`نسخة نموذجية: الحالات في ملف، والعدّ في ملف، واللعبة في [[App]].

~~~react 520 App.tsx
import { useState, type ReactNode } from 'react'
import * as Cases from './cases'
import { readCount } from './counts'
import './App.css'

const questions = [
  { id: 'TwoSets', text: 'اتنين set مختلفين في نفس الضغطة', stage: <Cases.TwoSets /> },
  { id: 'SameValue', text: 'set بنفس القيمة الموجودة', stage: <Cases.SameValue /> },
  { id: 'ThreeUpdaters', text: 'نفس الـ set تلات مرات بدوال', stage: <Cases.ThreeUpdaters /> },
  { id: 'AroundAwait', text: 'set قبل await، و set بعده', stage: <Cases.AroundAwait /> },
  { id: 'InTimeout', text: 'اتنين set جوه setTimeout', stage: <Cases.InTimeout /> },
  { id: 'TwoAwaits', text: 'set، await، set، await، واتنين set', stage: <Cases.TwoAwaits /> },
  { id: 'ParentState', text: 'state الأب بتتغير، وتحته ٣ صفوف مبيستخدموهاش', stage: <Cases.ParentState /> },
  { id: 'PassedChildren', text: 'state الإطار بتتغير، والـ ٣ صفوف جايين له children', stage: <Cases.PassedChildren /> },
  { id: 'OneNewKey', text: 'صفين والأب اترسم، وواحد فيهم مفتاحه اتغير', stage: <Cases.OneNewKey /> },
  { id: 'HiddenRow', text: 'الأب خبّى الصف بـ hidden', stage: <Cases.HiddenRow /> },
]

type QuestionProps = { id: string; text: string; stage: ReactNode; onAnswer: (isRight: boolean) => void }

function Question({ id, text, stage, onAnswer }: QuestionProps) {
  const [guess, setGuess] = useState('')
  const [isShown, setIsShown] = useState(false)
  const [real, setReal] = useState<number | null>(null)
  const [isEarly, setIsEarly] = useState(false)
  const isRight = real === Number(guess)

  function handleCompare() {
    const count = readCount(id)
    if (count === undefined) {
      setIsEarly(true)
      return
    }
    setReal(count)
    onAnswer(count === Number(guess))
  }

  return (
    <li>
      <p>{text}</p>
      <label>
        توقّعك
        <input
          type="number"
          min={0}
          value={guess}
          disabled={real !== null}
          onChange={(e) => {
            setGuess(e.target.value)
            setIsShown(true)
          }}
        />
      </label>
      {isShown && stage}
      {guess !== '' && <button onClick={handleCompare}>قارن</button>}
      {isEarly && real === null && <small>دوس «شغّل» الأول</small>}
      {real !== null && (
        <b className={isRight ? 'right' : 'wrong'}>
          {isRight ? 'صح' : 'لأ'}: {real}
        </b>
      )}
    </li>
  )
}

export default function App() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({})
  const right = Object.values(answers).filter(Boolean).length
  return (
    <main className="page">
      <h1>توقّع الأول: الصف هيترسم كام مرة؟</h1>
      <p role="status">
        جاوبت {Object.keys(answers).length} من {questions.length}، وصح {right}
      </p>
      <ol>
        {questions.map((q) => (
          <Question key={q.id} {...q} onAnswer={(isRight) => setAnswers((old) => ({ ...old, [q.id]: isRight }))} />
        ))}
      </ol>
    </main>
  )
}
//// cases.tsx
import { useState, type ReactNode } from 'react'
import { startCount } from './counts'
import Row from './Row'

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

type CaseProps = { id: string; run: () => void; children: ReactNode }

function Case({ id, run, children }: CaseProps) {
  const [hasRun, setHasRun] = useState(false)

  function handleRun() {
    startCount(id)
    setHasRun(true)
    run()
  }

  return (
    <div className="stage">
      {children}
      <button disabled={hasRun} onClick={handleRun}>
        شغّل
      </button>
    </div>
  )
}

export function TwoSets() {
  const [name, setName] = useState('سلمى')
  const [number, setNumber] = useState(1)

  function run() {
    setName('كريم')
    setNumber(2)
  }

  return (
    <Case id="TwoSets" run={run}>
      <Row id="TwoSets">
        {number} {name}
      </Row>
    </Case>
  )
}

export function SameValue() {
  const [service, setService] = useState('كشف')
  return (
    <Case id="SameValue" run={() => setService('كشف')}>
      <Row id="SameValue">{service}</Row>
    </Case>
  )
}

export function ThreeUpdaters() {
  const [n, setN] = useState(0)

  function run() {
    setN((x) => x + 1)
    setN((x) => x + 1)
    setN((x) => x + 1)
  }

  return (
    <Case id="ThreeUpdaters" run={run}>
      <Row id="ThreeUpdaters">{n}</Row>
    </Case>
  )
}

export function AroundAwait() {
  const [text, setText] = useState('جاهز')

  async function run() {
    setText('بيبعت')
    await wait(100)
    setText('وصل')
  }

  return (
    <Case id="AroundAwait" run={run}>
      <Row id="AroundAwait">{text}</Row>
    </Case>
  )
}

export function InTimeout() {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  function run() {
    setTimeout(() => {
      setA(1)
      setB(2)
    }, 100)
  }

  return (
    <Case id="InTimeout" run={run}>
      <Row id="InTimeout">{a + b}</Row>
    </Case>
  )
}

export function TwoAwaits() {
  const [step, setStep] = useState(0)
  const [isDone, setIsDone] = useState(false)

  async function run() {
    setStep(1)
    await wait(100)
    setStep(2)
    await wait(100)
    setStep(3)
    setIsDone(true)
  }

  return (
    <Case id="TwoAwaits" run={run}>
      <Row id="TwoAwaits">{isDone ? 'خلصت' : step}</Row>
    </Case>
  )
}

export function ParentState() {
  const [, setDay] = useState(1)
  return (
    <Case id="ParentState" run={() => setDay(2)}>
      <Row id="ParentState">سلمى</Row>
      <Row id="ParentState">كريم</Row>
      <Row id="ParentState">هبة</Row>
    </Case>
  )
}

function Frame({ children }: { children: ReactNode }) {
  const [, setIsBig] = useState(false)
  return (
    <Case id="PassedChildren" run={() => setIsBig(true)}>
      {children}
    </Case>
  )
}

export function PassedChildren() {
  return (
    <Frame>
      <Row id="PassedChildren">سلمى</Row>
      <Row id="PassedChildren">كريم</Row>
      <Row id="PassedChildren">هبة</Row>
    </Frame>
  )
}

export function OneNewKey() {
  const [day, setDay] = useState(1)
  return (
    <Case id="OneNewKey" run={() => setDay(2)}>
      <Row key={day} id="OneNewKey">
        سلمى
      </Row>
      <Row key="fixed" id="OneNewKey">
        كريم
      </Row>
    </Case>
  )
}

export function HiddenRow() {
  const [isHidden, setIsHidden] = useState(false)
  return (
    <Case id="HiddenRow" run={() => setIsHidden(true)}>
      <span hidden={isHidden}>
        <Row id="HiddenRow">سلمى</Row>
      </span>
    </Case>
  )
}
//// Row.tsx
import { Profiler, type ReactNode } from 'react'
import { countRender } from './counts'

type RowProps = { id: string; children: ReactNode }

export default function Row({ id, children }: RowProps) {
  return (
    <Profiler id={id} onRender={countRender}>
      <span className="row">{children}</span>
    </Profiler>
  )
}
//// counts.ts
const counts: Record<string, number | undefined> = {}

export function startCount(id: string) {
  counts[id] = 0
}

// Profiler بينادي دي مع كل رسمة. قبل «شغّل» مفيش عدّ
export function countRender(id: string) {
  const count = counts[id]
  if (count !== undefined) counts[id] = count + 1
}

export function readCount(id: string) {
  return counts[id]
}
//// App.css
body { margin: 0; background: #fffdf8; }
.page { overflow-wrap: anywhere; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; max-width: 720px; margin: 0 auto; padding: 24px 20px; display: grid; gap: 14px; }
.page h1, .page p { margin: 0; }
.page h1 { font-size: 24px; }
.page button, .page input { font: inherit; color: inherit; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:hover { background: #fdf3da; }
.page button:disabled, .page input:disabled { opacity: 0.55; cursor: not-allowed; }
.page button:focus-visible, .page input:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page ol { margin: 0; padding-inline-start: 26px; display: grid; gap: 12px; }
.page li { border-bottom: 1px dashed #d9ccb2; padding-bottom: 12px; }
.page li > p { font-weight: 700; margin-bottom: 8px; }
.page li > :not(p) { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-inline-end: 12px; vertical-align: middle; }
.page input { width: 64px; box-sizing: border-box; }
.stage { background: #fff; border: 1px solid #e6dcc8; border-radius: 12px; padding: 8px 12px; }
.row { background: #fdf3da; border-radius: 6px; padding: 2px 10px; }
.right { color: #1d6b37; }
.wrong { color: #b3261e; }
~~~

**الإجابات المتقاسة:**

~~~text كام رسمة للصفوف
اتنين set مختلفين في نفس الضغطة                1
set بنفس القيمة                                0
نفس الـ set تلات مرات بدوال                    1
set قبل await، و set بعده                       2
اتنين set جوه setTimeout                       1
set، await، set، await، واتنين set              3
state الأب، وتحته ٣ صفوف                       3
state الإطار، والـ ٣ صفوف children             0
صفين، وواحد مفتاحه اتغير                       2   (واحد اترسم، وواحد اتعمل من جديد)
الأب خبّى الصف بـ hidden                       1   (المتخبّي بيترسم عادي)
~~~

**ليه كده:**

- **[[stage: <Cases.TwoSets />]] مكتوبة مرة برّه [[App]]،** فهي نفس الـ element في كل رسمة، و React بتتخطاها. دي إجابة سؤال «قبل ما تكتب»: الكتابة في الخانة بترسم [[Question]] ومبتوصلش للصفوف.
- **[[isShown]] بتبقى [[true]] مع أول توقّع ومبترجعش.** لو كتبت [[{guess !== '' && stage}]]، مسح الخانة بيشيل الصفوف من الشجرة، وكتابة رقم تاني بترجّعهم من الأول: الـ state بتتصفّر، والرسمة الجديدة بتتعدّ. نفس درس «reconciliation».
- **«قارن» بتفضل موجودة:** حالات الـ [[await]] بتخلص بعد لحظات، فلو قارنت بدري هتشوف نص العدد. دوسة تانية بتقرا الرقم النهائي.
- **العدّ بيبدأ من «شغّل»:** [[startCount]] بتصفّر جوه دالة الضغطة، فرسمة الظهور الأولى مش محسوبة.
- **[[counts]] object عادي برّه React:** بيتكتب من [[Profiler]] بعد الرسمة، وبيتقري من الضغطة. ولا حد بيقراه وقت الرسم.
- [[setAnswers((old) => …)]] عشان لو جاوبت اتنين بسرعة.

**الغلطات اللي هتقابلك:** تعمل [[stage]] دالة أو تكتبها جوه [[Question]]، فكل حرف في التوقّع يتحسب رسمة. وتشغّلها من الـ build: [[Profiler]] ساكت هناك، فكل الأرقام 0. اللعبة دي بـ [[npm run dev]] بس.

**اتجرّب:** العشرة في Vite مع StrictMode: ١٠ من ١٠ بالجدول اللي فوق. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` }
      ],
      items: [
        {
          cmd: "pure components",
          title: "الـ component دالة نقية: Strict Mode بيكشف اللي مش نقي",
          learn: R`تعرف الـ component النقي من غيره، وتفرّق بين الكود اللي بيشتغل وقت الرسم واللي برّه، وتستخدم [[<StrictMode>]] كاشف مش إزعاج، وتتعامل مع الوقت والعشوائي.`,
          out: R`تذاكر أرقامها وأكوادها ثابتة مهما الشاشة اترسمت، وساعة شغالة من غير ما تكسر القاعدة.`,
          pre: [{ to: "react/setState", why: R`الـ initializer، وليه بيتنادى مرتين` }, { to: "react/immutable updates", why: R`نسخة جديدة بدل التعديل` }],
          desc: R`React بتنادي الـ component وقت ما هي عايزة، وكام مرة هي عايزة. ده آمن بشرط واحد: إن الدالة تحسب الشاشة وبس، ومتغيّرش أي حاجة برّاها. هنا هتشوف component كسر الشرط ده، وتتعلم تكتشفه وتصلّحه.`,
          example: R`import { useState } from 'react'

function Ticket({ number, name }) {
  const [code] = useState(() => Math.floor(Math.random() * 9000) + 1000)
  return <li>رقم {number}: {name}، كود {code}</li>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  const rows = []
  for (const name of ['سلمى', 'كريم']) {
    rows.push(<Ticket key={name} number={rows.length + 1} name={name} />)
  }
  return <main><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button><ul>{rows}</ul></main>
}`,
          try: R`انسخ صندوق المشكلة في [[react-lab]] وافتح الصفحة: الأرقام هتبدأ بكام؟ بعدين شيل [[<StrictMode>]] من [[main.tsx]] واعمل Refresh، ورجّعه.`,
          flag: "script",
          deep: {
            why: R`الـ component اللي مش نقي بيشتغل وانت بتجرّبه، وبيبوظ عند المستخدم في لحظة ملهاش علاقة بالغلطة: زرار في حتة تانية رسم الصفحة، فالأرقام اتغيرت. النقاء بيخلّي عدد الرسمات وترتيبها ميفرقوش.`,
            how: R`في التطوير، وجوه [[<StrictMode>]]، React بتنادي جسم الـ component والـ initializer والـ updater مرتين ورا بعض، وبتستخدم ناتج واحد. دالة الضغطة مش منهم، فبتتنادى مرة. عشان كده النداء الزيادة بيكشف المشكلة: دالة نقية بترجّع نفس الناتج في المرتين ومحدش بياخد باله، ودالة بتعدّل حاجة برّاها بتعدّلها مرتين.`,
            when: R`كل component، وكل دالة بتبعتها لـ [[useState]] أو لدالة الـ set. الدوال العادية اللي بتناديها من الضغطة براحتها.`,
            mistakes: R`تشيل [[<StrictMode>]] عشان الرقم يتظبط (قسم ٣). وترتّب أو تزوّد في prop (قسم ٣). وتقرا الوقت في جسم الـ component (قسم ٤). وتعتمد على الـ lint لوحده (آخر قسم ٤).`
          },
          teach: R`## المشكلة: الأرقام سليمة، لحد ما حد يدوس زرار

الشاشة دي بترقّم التذاكر بمتغير فوق الـ component: كل تذكرة تزوّده واحد وتاخد الرقم. **توقّع:** الأرقام هتبقى كام بعد ضغطة على زرار ملوش علاقة بيها؟

~~~react 190 App.jsx
import { useState } from 'react'

let last = 0

function Ticket({ name }) {
  last = last + 1
  return <li>رقم {last}: {name}</li>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
      <ul>
        <Ticket name="سلمى" />
        <Ticket name="كريم" />
        <Ticket name="هبة" />
      </ul>
    </main>
  )
}
~~~

كانوا 1 و 2 و 3، وبقوا 4 و 5 و 6. سلمى في إيدها تذكرة رقم 1، والشاشة بتقول 4، ومحدش حجز حاجة. كل رسمة بتنادي [[Ticket]]، وكل نداء بيزوّد. الدالة دي بتحسب، **وكمان بتعدّل** في حاجة برّاها.

---

## ١. دالة نقية: بتحسب وبس

فكّر في معادلة [[y = 2x]]. لو [[x]] بـ 3، [[y]] بـ 6 دايمًا. دالة بالشكل ده اسمها **نقية** (pure)، وليها شرطين:

1. **في حالها:** مبتغيّرش أي متغير أو object كان موجود قبل ما تتنادى.
2. **نفس المدخلات، نفس الناتج.**

React مفترضة إن كل component كده. المدخلات هي الـ props والـ state (وحاجة تالتة اسمها context، ليها درس)، وكلها **للقراية بس**. والناتج هو الـ JSX. يبقى التصليح إن الرقم ييجي كمدخل:

~~~jsx
function Ticket({ number, name }) {
  return <li>رقم {number}: {name}</li>
}

<Ticket number={1} name="سلمى" />
~~~

سلمى رقم 1 مهما [[Ticket]] اتنادت.

---

## ٢. الكود ده بيشتغل وقت الرسم، ولا برّه؟

| المكان | بيشتغل إمتى | يغيّر حاجة برّه؟ |
|---|---|---|
| جسم الـ component، والـ JSX | كل رسمة | لأ |
| initializer أو updater | وقت الرسم برضه | لأ |
| جوه [[handleClick]] | لما المستخدم يدوس | آه، ده مكانه |
| جوه [[useEffect]] | بعد الرسم | آه، كآخر حل. درسها جاي |

أي تغيير برّه الحساب اسمه **side effect**: تعدّل متغير، أو تبعت للسيرفر، أو تغيّر [[document.title]]. مكانه الطبيعي دالة الضغطة: مكتوبة جوه الـ component، بس مبتشتغلش وقت الرسم، فمش لازم تبقى نقية.

### التعديل المسموح: حاجة لسه مولودة

~~~jsx
const rows = []
for (const b of bookings) rows.push(<Row key={b.id} booking={b} />)
~~~

[[rows]] اتعملت في نفس الرسمة ومحدش برّه شافها، فـ [[push]] سليمة. اسمها **local mutation**. لو نقلت [[const rows = [] ]] برّه الدالة، الصفوف هتتراكم مع كل رسمة.

---

## ٣. StrictMode بينادي مرتين عشان يكشفها

الغلطة فوق استنت رسمة تانية عشان تبان. [[<StrictMode>]] مبيستناش: في التطوير بينادي الـ component **مرتين في كل رسمة**. النقي مبيتأثرش، والتاني بيتكشف من أول لحظة. نفس الـ component هنا مرتين:

~~~react 260 App.jsx
import { StrictMode } from 'react'

const clinic = ['كشف', 'تنضيف']
const salon = ['قص', 'صبغة']

function Services({ list }) {
  list.push('خدمة تانية')          // غلط: بيعدّل prop
  return <ul>{list.map((name, i) => <li key={i}>{name}</li>)}</ul>
}

export default function App() {
  return (
    <main>
      <h3>العيادة</h3>
      <Services list={clinic} />
      <StrictMode>
        <h3>الصالون، جوه StrictMode</h3>
        <Services list={salon} />
      </StrictMode>
    </main>
  )
}
~~~

العيادة فيها «خدمة تانية» مرة، فشكلها سليم. الصالون فيه اتنين. صلّحها بنسخة: [[const all = [...list, 'خدمة تانية'] ]]، وهتبقى مرة واحدة في الاتنين.

### للتطبيق كله، أو لجزء منه

قالب Vite بيلف التطبيق كله في [[main.tsx]]، وده اللي الوثائق بتنصح بيه لأي مشروع جديد:

~~~tsx src/main.tsx
<StrictMode>
  <App />
</StrictMode>
~~~

في مشروع قديم ممكن تلف الجزء اللي بتنضّفه بس، زي الصالون. ونسخة الـ build بتنادي مرة واحدة في كل الأحوال.

---

## ٤. الوقت والعشوائي: ناتج جديد كل رسمة

الشرط التاني بيتكسر من غير ما تعدّل حاجة. دوس الزرار وبص على الكودين:

~~~react 160 App.jsx
import { useState } from 'react'

const makeCode = () => Math.floor(Math.random() * 9000) + 1000

export default function App() {
  const [clicks, setClicks] = useState(0)
  const [fixed] = useState(makeCode)
  return (
    <main>
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
      <p>كود الإلغاء وقت الرسم: {makeCode()}</p>
      <p>كود الإلغاء من initializer: {fixed}</p>
    </main>
  )
}
~~~

الأول اتغير تحت إيد المستخدم. التاني ثابت: الـ initializer بيتقري في أول رسمة بس، والناتج محفوظ في الـ state.

### عايز أعرض الساعة دلوقتي

الوقت يبقى state: بدايته initializer، وتغييره **برّه الرسم**. بضغطة: [[onClick={() => setTime(new Date())}]]. ولوحده كل ثانية، زي مثال الوثائق:

~~~react 100 App.jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [time, setTime] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return <h3>{time.toLocaleTimeString('en-GB')}</h3>
}
~~~

[[useEffect]] بتشغّل الدالة اللي جواها بعد الرسم. سيب سطر الـ [[return]] والقوسين الفاضيين في الآخر زي ما هم، شرحهم في وحدتها.

### [[purity]] و [[globals]]: الـ lint بيمسك إيه

القاعدتين دول في [[eslint-plugin-react-hooks]]. جرّبنا أمثلة صفحاتهم على 7.1.1:

| مكتوب وقت الرسم | الـ lint قال |
|---|---|
| [[Math.random()]] و [[Date.now()]] و [[performance.now()]] | [[purity]]: Cannot call impure function during render |
| [[last = last + 1]] | [[globals]]: Cannot reassign variables declared outside of the component |
| [[window.user = …]] و [[cache[id] = …]] و [[document.title = …]] | [[immutability]]: This value cannot be modified |

وسكت على دول، وهم ممنوعين زيهم:

- [[last++]]، مع إنه أول مثال في صفحة [[globals]] نفسها.
- [[new Date()]] و [[crypto.randomUUID()]]، و [[Date.now()]] جوه دالة مساعدة.
- [[list.push(…)]] على prop أو array برّه.

دول على StrictMode وعليك.

---

## الخلاصة

| شفت | اعمل |
|---|---|
| متغير برّه بيزيد وقت الرسم | خلّيه prop، أو انقله جوه الدالة |
| prop بتتعدّل | انسخ وعدّل النسخة |
| وقت أو رقم عشوائي | initializer، أو دالة الضغطة |
| حاجة بتتكرر مرتين في التطوير | دوّر على اللي مش نقي، ومتشيلش [[<StrictMode>]] |

---

## للرجوع: قواعد React اللي ورا الدرس

### ليه React مهتمة بالنقاء؟

عشان تقدر: تشغّل الـ component على السيرفر لناس كتير، وتتخطى رسمة مدخلاتها متغيرتش، وتوقف رسمة وتبدأ من جديد لو البيانات اتغيرت.

### النقاء: القاعدة كاملة

- **نفس الناتج لنفس المدخلات** (قسم ٤).
- **الـ side effects برّه الرسم** (قسم ٢).
- **الـ props والـ state مبيتعدّلوش** (قسم ٣).
- **ولا اللي بتبعته لـ hook أو بيرجّعه.** كتبنا [[const first = { place: 'النخيل' }]] و [[useState(first)]]، وبعدهم [[first.place = 'ورد']]: الـ state بقت «ورد» من غير ما حد ينادي set.
- **ولا حاجة دخلت JSX خلاص.** بعتنا [[look]] لعنصر، وبعدها كتبنا [[look.size = 'صغير']] وبعتناه لعنصر تاني: الاتنين طلعوا «صغير»، لأن الأول لسه مترسمش. اعمل object لكل واحد.
- **المسموح:** تجهيز حاجة مرة واحدة وقت الرسم، زي مكتبة حسابات ([[Calculator.initIfNotReady()]])، طالما مبتغيّرش ناتج component تاني. الوثائق بتسميها **lazy initialization**.

### React هي اللي بتنادي، مش إنت

- **الـ component في JSX بس:** [[<Card />]]، مش [[Card()]]. لو ناديتها بإيدك، الـ [[useState]] اللي جواها بتبقى بتاعة الأب. جربناها جوه شرط: [[Rendered fewer hooks than expected]]، والـ lint ساكت.
- **الـ hook يتنادى باسمه في مكانه:** متبعتوش كـ prop زي [[<Row useData={useState} />]]، ومتلفّوش في دالة بترجّع hook جديد.

### StrictMode: كل اللي بيفحصه

مبياخدش props، ومفيش استثناء لـ component جواه. وبيعمل في التطوير بس: رسمة زيادة، وتشغيل زيادة للـ effects وللـ ref callbacks (وحدتهم جاية)، وتحذير من الـ APIs القديمة.`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`الرقم داخل كـ prop، فالدالة مبتعدّش حاجة بنفسها.`,
            R`كود عشوائي مرة واحدة: [[() =>]] بتخلّيه initializer.`,
            R`الناتج من المدخلات والـ state بس.`,
            R`قفلة [[Ticket]].`,
            R`الأب اللي هنرسمه كذا مرة.`,
            R`state ملهاش علاقة بالتذاكر.`,
            R`array مولودة في الرسمة دي.`,
            R`بنلف على الأسامي بالترتيب.`,
            R`[[push]] سليمة هنا: محدش برّه شايف [[rows]].`,
            R`قفلة الـ loop.`,
            R`الزرار بيرسم، والتذاكر زي ما هي.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**نقي ولا لأ؟** كل سطر مكتوب في جسم component بياخد [[list]] كـ prop. قول نقي ولا لأ، وليه. (من قسم ٢ و ٣)

~~~jsx
const a = [...list].sort()
const b = list.sort()
let total = 0; for (const x of list) total += x.price
document.title = list.length + ' حجز'
const handleAdd = () => { saved.push(list[0]) }     // saved متعرّفة برّه
console.log(list.length)
~~~`,
              done: R`٦ إجابات، وكل «لأ» معاها اللي اتغير.`,
              sol: R`~~~text الإجابة
1  نقي    بيرتّب نسخة لسه مولودة
2  لأ     sort بتغيّر الـ prop نفسها، واللي بعته بيتلخبط
3  نقي    total مولودة في الرسمة، والتعديل عليها محلي
4  لأ     بيغيّر الصفحة برّه الـ JSX
5  نقي    السطر بيعمل دالة ومبينادهاش. الـ push بتحصل مع الضغطة
6  عادي   بيكتب للمبرمج بس، والشاشة متعتمدش عليه
~~~

- الفرق بين ١ و ٢ تلات نقط. وبين ٤ و ٥ **إمتى** بيشتغل، مش بيعمل إيه.
- [[console.log]] بيتكرر مع StrictMode، وده طبيعي: احسب السطرين رسمة واحدة.` },
            { lvl: "تطبيق", t: R`**الخصم بيزيد لوحده:** السعر المفروض 300 ناقص 10٪، يعني 270. كل رسمة بتخصم تاني. دوس الزرار، وصلّح [[Offer]]. (من قسم ١ و ٣)`,
              done: R`270 من أول رسمة، وبعد ٣ ضغطات لسه 270.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

const check = { name: 'كشف', price: 300 }

function Offer({ service }) {
  service.price = service.price * 0.9
  return <h3>{service.name}: {service.price} جنيه</h3>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <Offer service={check} />
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}`,
                checks: [
                  { say: R`السعر [[270]]، وبعد ٣ رسمات لسه [[270]]`, run: R`const ok = () => /(^|\D)270(\D|$)/.test(text('h3')); if (!ok()) return false; for (let i = 0; i < 3; i++) await click('main button'); return ok()` },
                  { say: R`خدمة تانية بـ 200 بتطلع [[180]]، ولو سعرها اتغير لـ 400 تطلع [[360]]`, run: R`const o = await render('Offer', { service: { name: 'تنضيف', price: 200 } }); if (!/(^|\D)180(\D|$)/.test(o.textContent) || !o.textContent.includes('تنضيف')) return false; await o.set({ service: { name: 'تنضيف', price: 400 } }); return /(^|\D)360(\D|$)/.test(o.textContent)` },
                  { say: R`الـ object اللي اتبعت لـ [[Offer]] زي ما هو`, run: R`const mine = Object.freeze({ name: 'متابعة', price: 100 }), before = JSON.stringify(mine); await render('Offer', { service: mine }); return JSON.stringify(mine) === before` }
                ],
                bad: [
                  { why: "Object.assign: نفس التعديل بشكل تاني", code: R`import { useState } from 'react'
const check = { name: 'كشف', price: 300 }
function Offer({ service }) {
  const after = Object.assign(service, { price: service.price * 0.9 })
  return <h3>{after.name}: {after.price} جنيه</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Offer service={check} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` },
                  { why: "علامة على الـ prop عشان الخصم يحصل مرة: الشاشة سليمة، والـ object لسه بيتعدّل", code: R`import { useState } from 'react'
const check = { name: 'كشف', price: 300 }
function Offer({ service }) {
  if (!service.isDone) {
    service.price = service.price * 0.9
    service.isDone = true
  }
  return <h3>{service.name}: {service.price} جنيه</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Offer service={check} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` },
                  { why: "الخصم اتحفظ في state: السعر الجديد مبيوصلش", code: R`import { useState } from 'react'
const check = { name: 'كشف', price: 300 }
function Offer({ service }) {
  const [price] = useState(() => service.price * 0.9)
  return <h3>{service.name}: {price} جنيه</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Offer service={check} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const check = { name: 'كشف', price: 300 }
const Offer = ({ service }) => {
  const shown = { ...service }
  shown.price = shown.price - shown.price / 10
  return <h3>{shown.name}: {shown.price} جنيه</h3>
}
const App = () => {
  const [clicks, setClicks] = useState(0)
  return <main><Offer service={check} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}
export default App`] },
              sol: R`~~~react 150 App.jsx
import { useState } from 'react'

const check = { name: 'كشف', price: 300 }

function Offer({ service }) {
  const price = service.price * 0.9
  return <h3>{service.name}: {price} جنيه</h3>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <Offer service={check} />
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}
~~~

- [[price]] متغير جديد كل رسمة، محسوب من الأصل. والأصل فضل 300.
- قبل التصليح: 270، وبعدها 243، وبعدها 218.70000000000002 (كسور JavaScript).
- **الغلطة اللي شكلها ذكي:** [[if (!service.isDone)]]. الشاشة بتتظبط، بس أي مكان تاني بيعرض نفس الخدمة سعره اتغير من تحته.` },
            { lvl: "تطبيق", t: R`**الحساب بيتراكم:** الإجمالي المفروض 750، وبيزيد مع كل رسمة. صلّح [[Bill]] وسيب الـ loop زي ما هي. (من «التعديل المسموح» في قسم ٢)`,
              done: R`الإجمالي 750 قبل الضغط وبعده.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'

const lines = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

let total = 0

function Bill({ lines }) {
  for (const line of lines) {
    total += line.price
  }
  return <h3>الإجمالي: {total}</h3>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <Bill lines={lines} />
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}`,
                checks: [
                  { say: R`[[750]]، وبعد ضغطتين لسه [[750]]`, run: R`const ok = () => /(^|\D)750(\D|$)/.test(text('h3')); if (!ok()) return false; await click('main button'); await click('main button'); return ok()` },
                  { say: R`فاتورتين بيتحسبوا مع بعض، وكل واحدة بحسابها هي: دي [[120]]`, run: R`const mine = [{ id: 'a', name: 'أ', price: 50 }, { id: 'b', name: 'ب', price: 70 }]; let busy = false; mine[Symbol.iterator] = function* () { for (let i = 0; i < this.length; i++) { yield this[i]; if (!busy) { busy = true; component('Bill')({ lines: [{ id: 'x', name: 'تانية', price: 1000 }] }); busy = false } } }; const b = await render('Bill', { lines: mine }); return /(^|\D)120(\D|$)/.test(b.textContent)` },
                  { say: R`ولو سطورها اتغيرت الإجمالي يتغير معاها: [[30]]، وفاضية [[0]]`, run: R`const b = await render('Bill', { lines: [{ id: 'a', name: 'أ', price: 50 }] }); await b.set({ lines: [{ id: 'a', name: 'أ', price: 30 }] }); if (!/(^|\D)30(\D|$)/.test(b.textContent)) return false; await b.set({ lines: [] }); return /(^|\D)0(\D|$)/.test(b.textContent)` },
                  { say: R`والسطور اللي اتبعتت لـ [[Bill]] زي ما هي، محدش كتب فيها`, run: R`const mine = [{ id: 'a', name: 'أ', price: 50 }, { id: 'b', name: 'ب', price: 70 }], seen = () => JSON.stringify([Object.entries(mine), Object.keys(mine)]), before = seen(); await render('Bill', { lines: mine }); return seen() === before` }
                ],
                bad: [
                  { why: "الإجمالي اتحفظ في state من أول رسمة، فمبيتغيرش مع السطور", code: R`import { useState } from 'react'
const lines = [{ id: 'check', name: 'كشف', price: 300 }, { id: 'clean', name: 'تنضيف', price: 450 }]
function Bill({ lines }) {
  const [total] = useState(() => { let t = 0; for (const line of lines) t += line.price; return t })
  return <h3>الإجمالي: {total}</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Bill lines={lines} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` },
                  { why: "total لسه برّه وبيتصفّر أول الدالة: الشاشة سليمة، وفاتورتين مع بعض بيكتبوا على بعض", code: R`import { useState } from 'react'
const lines = [{ id: 'check', name: 'كشف', price: 300 }, { id: 'clean', name: 'تنضيف', price: 450 }]
let total = 0
function Bill({ lines }) {
  total = 0
  for (const line of lines) total += line.price
  return <h3>الإجمالي: {total}</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Bill lines={lines} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` },
                  { why: "الحساب اتنقل لمستوى الملف: بيحسب السطور الأصلية بس", code: R`import { useState } from 'react'
const lines = [{ id: 'check', name: 'كشف', price: 300 }, { id: 'clean', name: 'تنضيف', price: 450 }]
let total = 0
for (const line of lines) total += line.price
function Bill() { return <h3>الإجمالي: {total}</h3> }
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Bill lines={lines} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` },
                  { why: "الإجمالي اتكتب على الـ prop نفسه: الشاشة صح، وبيانات الأب اتعدّلت وقت الرسم", code: R`import { useState } from 'react'
const lines = [{ id: 'check', name: 'كشف', price: 300 }, { id: 'clean', name: 'تنضيف', price: 450 }]
function Bill({ lines }) {
  lines.total = 0
  for (const line of lines) lines.total += line.price
  return <h3>الإجمالي: {lines.total}</h3>
}
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Bill lines={lines} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const lines = [{ id: 'check', name: 'كشف', price: 300 }, { id: 'clean', name: 'تنضيف', price: 450 }]
const Bill = ({ lines }) => <h3>الإجمالي: {lines.reduce((sum, line) => sum + line.price, 0)}</h3>
export default function App() {
  const [clicks, setClicks] = useState(0)
  return <main><Bill lines={lines} /><button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button></main>
}`] },
              sol: R`~~~react 170 App.jsx
import { useState } from 'react'

const lines = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Bill({ lines }) {
  let total = 0
  for (const line of lines) {
    total += line.price
  }
  return <h3>الإجمالي: {total}</h3>
}

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <Bill lines={lines} />
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}
~~~

- سطر واحد اتنقل لجوه. [[+=]] زي ما هي، بس على متغير مولود في الرسمة دي.
- **حل شكله سليم ومش سليم:** تسيب [[total]] برّه وتكتب [[total = 0]] أول الدالة. الشاشة بتطلع صح، بس كل الفواتير بتكتب في نفس المتغير، والـ lint بيقول [[Cannot reassign variables declared outside]].` },
            { lvl: "تطبيق", t: R`**كود ثابت لكل تذكرة:** كود الإلغاء بيتغير للكل مع كل حجز جديد. خلّي كل تذكرة تاخد كودها مرة واحدة. (من قسم ٤)`,
              done: R`٣ حجوزات جديدة، وكود سلمى زي ما بدأ، ولكل واحد كود مختلف.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

function Ticket({ name }) {
  const code = Math.floor(Math.random() * 9000) + 1000
  return <li>{name}، كود الإلغاء <b>{code}</b></li>
}

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])
  return (
    <main>
      <button onClick={() => setNames([...names, 'زائر ' + (names.length + 1)])}>حجز جديد</button>
      <ul>
        {names.map(name => <Ticket key={name} name={name} />)}
      </ul>
    </main>
  )
}`,
                checks: [
                  { say: R`كود سلمى وكود كريم ثابتين بعد ٣ حجوزات`, run: R`const c = () => $$('li b').map(b => b.textContent), a = c(); for (let i = 0; i < 3; i++) await click('main button'); const z = c(); return a.length === 2 && z.length === 5 && a[0] === z[0] && a[1] === z[1]` },
                  { say: R`تذكرتين بنفس الاسم، وكل واحدة بكودها`, run: R`if (!component('Ticket')) return $$('li b').length === 2; const real = Math.random; let k = 0; Math.random = () => (k = (k + 0.137) % 1); try { const a = await render('Ticket', { name: 'منى' }), b = await render('Ticket', { name: 'منى' }), code = x => (x.textContent.match(/\d{4}/) || [])[0]; return !code(a) && !code(b) || code(a) !== code(b) } finally { Math.random = real }` },
                  { say: R`وكل حجز جديد كوده ٤ أرقام ومختلف`, run: R`const real = Math.random; let k = 0; Math.random = () => (k = (k + 0.13725491) % 1); try { for (let i = 0; i < 3; i++) await click('main button') } finally { Math.random = real } const z = $$('li b').map(b => b.textContent.trim()).slice(2); return z.length === 3 && z.every(c => /^\d{4}$/.test(c)) && new Set(z).size === 3` },
                  { say: R`الحجز الجديد بيحسب كود لنفسه بس، مش للقدام كمان`, run: R`const real = Math.random; let n = 0; Math.random = () => { n++; return real() }; const calls = []; try { for (let i = 0; i < 4; i++) { n = 0; await click('main button'); calls.push(n) } } finally { Math.random = real } return $$('li').length === 6 && calls[0] === calls[3]` }
                ],
                bad: [
                  { why: "الكود متغير برّه الـ component: كله واخد نفس الكود", code: R`import { useState } from 'react'
const code = Math.floor(Math.random() * 9000) + 1000
function Ticket({ name }) { return <li>{name}، كود الإلغاء <b>{code}</b></li> }
export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])
  return <main><button onClick={() => setNames([...names, 'زائر ' + (names.length + 1)])}>حجز جديد</button><ul>{names.map(name => <Ticket key={name} name={name} />)}</ul></main>
}` },
                  { why: "useState من غير () =>: ثابت على الشاشة، وبيتحسب للكل كل رسمة ويترمي", code: R`import { useState } from 'react'
function Ticket({ name }) {
  const [code] = useState(Math.floor(Math.random() * 9000) + 1000)
  return <li>{name}، كود الإلغاء <b>{code}</b></li>
}
export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])
  return <main><button onClick={() => setNames([...names, 'زائر ' + (names.length + 1)])}>حجز جديد</button><ul>{names.map(name => <Ticket key={name} name={name} />)}</ul></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const makeCode = () => Math.floor(Math.random() * 9000) + 1000
const make = name => ({ name, code: makeCode() })
export default function App() {
  const [tickets, setTickets] = useState(() => [make('سلمى'), make('كريم')])
  function handleAdd() { setTickets([...tickets, make('زائر ' + (tickets.length + 1))]) }
  return <main><button onClick={handleAdd}>حجز جديد</button><ul>{tickets.map(t => <li key={t.name}>{t.name}، كود الإلغاء <b>{t.code}</b></li>)}</ul></main>
}`, R`import { useState } from 'react'
function Ticket({ name }) {
  const [code] = useState(() => String(Math.random()).slice(2, 6))
  return <li>{name}، كود الإلغاء <b>{code}</b></li>
}
export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])
  return <main><button onClick={() => setNames([...names, 'زائر ' + (names.length + 1)])}>حجز جديد</button><ul>{names.map(name => <Ticket key={name} name={name} />)}</ul></main>
}`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'

function Ticket({ name }) {
  const [code] = useState(() => Math.floor(Math.random() * 9000) + 1000)
  return <li>{name}، كود الإلغاء <b>{code}</b></li>
}

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])
  return (
    <main>
      <button onClick={() => setNames([...names, 'زائر ' + (names.length + 1)])}>حجز جديد</button>
      <ul>
        {names.map(name => <Ticket key={name} name={name} />)}
      </ul>
    </main>
  )
}
~~~

- كل نسخة من [[Ticket]] ليها ذاكرتها، فكل واحدة حسبت كودها أول ما ظهرت.
- **الغلطة اللي مبتبانش:** [[useState(Math.floor(…))]] من غير [[() =>]]. الشاشة ثابتة، والحساب بيتعاد كل رسمة ويترمي، والـ lint بيقول [[Cannot call impure function during render]].
- **وغلطة الشروط هنا مبتمسكهاش:** [[let last = 1000]] برّه، و [[useState(() => ++last)]]. الـ initializer بيشتغل وقت الرسم برضه، فلازم يبقى نقي: مع StrictMode العدّاد بينط رقمين لكل تذكرة.
- حل تاني أحسن لو الكود هيتبعت للسيرفر: اعمله في دالة الضغطة واحفظه مع الحجز.` },
            { lvl: "تطبيق", t: R`**الصالة بالليل:** من 6 لحد قبل 18 الخلفية فاتحة ([[day]])، وغير كده غامقة ([[night]]). الكود بيمسك العنصر ويغيّره وقت الرسم، فبيقع من أول رسمة. اقرا الرسالة، وخلّي [[Hall]] يحسب الـ class بدل ما يعدّل الصفحة. (من قسم ٢)`,
              done: R`الساعة 20 غامقة، ومع الضغط لحد 6 بتفتح.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'
import './App.css'

function Hall({ hour }) {
  const hall = document.getElementById('hall')
  if (hour >= 6 && hour < 18) {
    hall.className = 'day'
  } else {
    hall.className = 'night'
  }
  return <section id="hall"><h3>الساعة {hour}:00</h3></section>
}

export default function App() {
  const [hour, setHour] = useState(20)
  return (
    <main>
      <Hall hour={hour} />
      <button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button>
    </main>
  )
}
//// App.css
section { padding: 10px; border-radius: 10px; }
.day { background: #fff3c4; color: #222; }
.night { background: #1d2b3a; color: #fff; }`,
                checks: [
                  { say: R`الساعة 20 غامقة، وبعد ١٠ ضغطات (الساعة 6) فاتحة`, run: R`if (!$('.night') || $('.day')) return false; for (let i = 0; i < 10; i++) await click('main button'); return !!$('.day') && !$('.night') && text('h3').includes('6')` },
                  { say: R`الحدود مظبوطة: 5 و 18 و 0 غامقين، و 6 و 17 فاتحين`, run: R`const h = await render('Hall', { hour: 5 }), out = []; for (const x of [5, 6, 17, 18, 0]) { await h.set({ hour: x }); out.push(h.querySelector('.day') ? 'd' : h.querySelector('.night') ? 'n' : '?') } return out.join('') === 'nddnn'` },
                  { say: R`صالتين على نفس الصفحة، وكل واحدة بلونها`, run: R`const a = await render('Hall', { hour: 10 }); const b = await render('Hall', { hour: 23 }); return !!a.querySelector('.day') && !!b.querySelector('.night') && !!$('main .night')` },
                  { say: R`[[Hall]] مبيلمسش حاجة برّاه في الصفحة`, run: R`const out = () => document.body.className + '|' + document.documentElement.className + '|' + document.title, before = out(); const h = await render('Hall', { hour: 10 }), after = out(); await h.set({ hour: 23 }); return after === before && out() === before && !!h.querySelector('.night')` }
                ],
                bad: [
                  { why: "?. بتسكّت الوقوع: اللون بيتأخر رسمة، وبيمسك أول عنصر في الصفحة", code: R`import { useState } from 'react'
import './App.css'
function Hall({ hour }) {
  const hall = document.getElementById('hall')
  if (hall) hall.className = hour >= 6 && hour < 18 ? 'day' : 'night'
  return <section id="hall"><h3>الساعة {hour}:00</h3></section>
}
export default function App() {
  const [hour, setHour] = useState(20)
  return <main><Hall hour={hour} /><button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button></main>
}
//// App.css
.day { background: #fff3c4; }
.night { background: #1d2b3a; color: #fff; }` },
                  { why: "الـ class اتحسب مرة في state، فمبيتغيرش مع الساعة", code: R`import { useState } from 'react'
import './App.css'
function Hall({ hour }) {
  const [look] = useState(() => (hour >= 6 && hour < 18 ? 'day' : 'night'))
  return <section className={look}><h3>الساعة {hour}:00</h3></section>
}
export default function App() {
  const [hour, setHour] = useState(20)
  return <main><Hall hour={hour} /><button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button></main>
}
//// App.css
.day { background: #fff3c4; }
.night { background: #1d2b3a; color: #fff; }` },
                  { why: "العصر اتنسى: 17 بقت غامقة", code: R`import { useState } from 'react'
import './App.css'
function Hall({ hour }) {
  return <section className={hour >= 6 && hour < 17 ? 'day' : 'night'}><h3>الساعة {hour}:00</h3></section>
}
export default function App() {
  const [hour, setHour] = useState(20)
  return <main><Hall hour={hour} /><button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button></main>
}
//// App.css
.day { background: #fff3c4; }
.night { background: #1d2b3a; color: #fff; }` },
                  { why: "الـ class اتحط على body كمان: الرسم بيعدّل الصفحة برّاه", code: R`import { useState } from 'react'
import './App.css'
function Hall({ hour }) {
  const look = hour >= 6 && hour < 18 ? 'day' : 'night'
  document.body.className = look
  return <section className={look}><h3>الساعة {hour}:00</h3></section>
}
export default function App() {
  const [hour, setHour] = useState(20)
  return <main><Hall hour={hour} /><button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button></main>
}
//// App.css
.day { background: #fff3c4; }
.night { background: #1d2b3a; color: #fff; }` }
                ],
                also: [R`import { useState } from 'react'
import './App.css'
const Hall = ({ hour }) => {
  let look = 'night'
  if (hour >= 6 && hour < 18) look = 'day'
  return <section><h3 className={look}>الساعة {hour}:00</h3></section>
}
export default function App() {
  const [hour, setHour] = useState(20)
  return <main><Hall hour={hour} /><button onClick={() => setHour(h => (h === 23 ? 0 : h + 1))}>بعد ساعة</button></main>
}
//// App.css
.day { background: #fff3c4; }
.night { background: #1d2b3a; color: #fff; }`] },
              sol: R`~~~react 170 App.jsx
import { useState } from 'react'
import './App.css'

function Hall({ hour }) {
  const look = hour >= 6 && hour < 18 ? 'day' : 'night'
  return <section className={look}><h3>الساعة {hour}:00</h3></section>
}

export default function App() {
  const [hour, setHour] = useState(20)
  return (
    <main>
      <Hall hour={hour} />
      <button onClick={() => setHour((hour + 1) % 24)}>بعد ساعة</button>
    </main>
  )
}
//// App.css
section { padding: 10px; border-radius: 10px; }
.day { background: #fff3c4; color: #222; }
.night { background: #1d2b3a; color: #fff; }
~~~

- الرسالة كانت [[Cannot set properties of null (setting 'className')]]: وقت أول رسمة العنصر لسه مش في الصفحة. الدالة بتوصفه، مبتلاقيهوش.
- **الغلطة الأشهر:** [[if (hall)]] أو [[hall?.]]. الوقوع بيسكت، واللون بيتظبط بعد رسمة متأخر.
- والـ [[id]] اتشال: محدش محتاج يدوّر على العنصر.` },
            { lvl: "تحدي", t: R`**فتّش الشاشة:** ٤ حاجات في الكود ده بتكسر النقاء. اكتب كل واحدة بسطرها، والمستخدم هيشوف إيه، وهل الـ lint هيمسكها. متصلّحش دلوقتي: الشاشة دي مشروع في آخر الوحدة. (من الدرس كله)

~~~jsx App.jsx
import { useState } from 'react'

const opened = Date.now()
const bookings = [
  { id: 31, name: 'هبة', arrivedAt: opened - 180000 },
  { id: 32, name: 'سلمى', arrivedAt: opened - 600000 },
  { id: 33, name: 'كريم', arrivedAt: opened - 60000 },
]

let turn = 0

function Row({ booking }) {
  turn = turn + 1
  const waited = Math.round((Date.now() - booking.arrivedAt) / 1000)
  return <li><b>{turn}</b> {booking.name}، مستني من {waited} ثانية</li>
}

export default function App() {
  const [isBig, setIsBig] = useState(false)
  bookings.sort((a, b) => a.arrivedAt - b.arrivedAt)
  document.title = bookings.length + ' في الانتظار'
  return (
    <main style={{ fontSize: isBig ? 26 : 16 }}>
      <button onClick={() => setIsBig(!isBig)}>{isBig ? 'صغّر' : 'كبّر'} الخط</button>
      <ol>{bookings.map(b => <Row key={b.id} booking={b} />)}</ol>
    </main>
  )
}
~~~`,
              done: R`٤ سطور، ولكل واحد عرَض تقدر تشوفه لما تدوس «كبّر الخط».`,
              sol: R`~~~text اللي بيكسر النقاء
turn = turn + 1            الأدوار 1 2 3، وبعد «كبّر الخط» 4 5 6            lint: globals
Date.now() في Row          الثواني بتنط مع أي ضغطة، وواقفة من غيرها         lint: purity
bookings.sort(…)           بيرتّب الأصل: أي شاشة تانية بتقراه ترتيبها ضاع    lint: ساكت
document.title = …         بيغيّر المتصفح وقت الرسم                          lint: immutability
~~~

- [[const opened = Date.now()]] مش منهم: على مستوى الملف، فبيتقري مرة لما الملف يتحمّل.
- الترتيب أخبث واحدة: الشاشة دي شكلها صح دايمًا، والـ lint ساكت، والضرر عند حد تاني.
- في [[react-lab]] الأدوار بتبدأ 2 و 4 و 6 من أول فتح: StrictMode قالك على الأولى قبل أي ضغطة.` }
          ],
          sol: R`في [[react-lab]] الأرقام بتبدأ 2 و 4 و 6: [[Ticket]] اتنادت مرتين لكل واحد، وكل نداء زوّد. من غير [[<StrictMode>]] بترجع 1 و 2 و 3، والغلطة لسه موجودة: أول ضغطة بتخلّيهم 4 و 5 و 6.`,
          ref: [{ t: "React: Keeping Components Pure", url: "https://react.dev/learn/keeping-components-pure" }, { t: "React: StrictMode", url: "https://react.dev/reference/react/StrictMode" }, { t: "React: Components and Hooks must be pure", url: "https://react.dev/reference/rules/components-and-hooks-must-be-pure" }, { t: "React: React calls Components and Hooks", url: "https://react.dev/reference/rules/react-calls-components-and-hooks" }, { t: "ESLint: purity", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/purity" }, { t: "ESLint: globals", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/globals" }]
        },
        {
          cmd: "إمتى بيعيد الرسم",
          title: "الكومبوننت بيعمل render إمتى بالظبط؟",
          learn: R`تعدّ مين هيترسم قبل ما تدوس، وتعرف الخطوات من الضغطة لحد الشاشة، وتفرّق بين «اترسم» و«الصفحة اتغيرت»، وتقلّل الرسم الزيادة من غير مكتبات.`,
          out: R`شجرة من ٤ مستويات تقدر تقول على كل زرار فيها هيرسم كام component، والـ Console يأكد كلامك.`,
          pre: [{ to: "react/pure components", why: R`ليه الرسم الزيادة آمن` }, { to: "react/children", why: R`الأب بيكتب اللي هيظهر جوه الابن` }],
          desc: R`الـ component بيترسم لما الـ state بتاعته تتغير، أو لما أبوه يترسم. دي القاعدة كلها تقريبًا. هنا هتعدّ الرسمات بنفسك، وهتشوف إن رسمة زيادة مش معناها إن الصفحة اتغيرت، فأغلبها مش مشكلة.`,
          example: R`import { useState } from 'react'

function Row({ name }) {
  console.log('Row', name)
  return <li>{name}</li>
}

function Bell() {
  const [rings, setRings] = useState(0)
  console.log('Bell')
  return <button onClick={() => setRings(rings + 1)}>الجرس: {rings}</button>
}

export default function App() {
  const [day, setDay] = useState(1)
  console.log('App')
  return <main><button onClick={() => setDay(day + 1)}>اليوم: {day}</button><Bell /><Row name="سلمى" /></main>
}`,
          try: R`في صندوق المشكلة، انقل [[<Queue />]] من [[App]] لجوه [[Desk]] مكان [[{children}]]، ودوس «الشباك». كام سطر طلع دلوقتي؟`,
          flag: "script",
          deep: {
            why: R`أغلب محاولات «تسريع React» بتبدأ قبل ما حد يعدّ. لما تعرف مين بيترسم وليه، بتلاقي الحل غالبًا نقل سطر من مكان لمكان، مش أداة جديدة.`,
            how: R`دالة الـ set بتعلّم الـ component إنه محتاج رسمة. React بتناديه، وتقارن الـ elements اللي رجّعها باللي فاتت. لو لقت **نفس** الـ object بالظبط بتتخطاه، وده اللي بيحصل مع [[children]]. لو object جديد بتنزل فيه، حتى لو الـ props بنفس القيم.`,
            when: R`قبل أي كلام عن الأداء، ولما [[console.log]] يطلع أكتر من اللي متوقعه، ولما تقرر الـ state تعيش فين.`,
            mistakes: R`«اترسم لأن الـ props اتغيرت» (قسم ١). و«اترسم يبقى الصفحة اتبنت من جديد» (قسم ٣). وتحط نص البحث في [[App]] فالتطبيق كله يترسم مع كل حرف (قسم ٤). وتعدّ السطور في [[react-lab]] وتنسى إن StrictMode بيكررها.`
          },
          teach: R`## المشكلة: دوست زرار، مين اللي اترسم؟

شاشة استقبال من ٤ مستويات. كل component بيكتب اسمه لما يتنادى، وفيه ٣ زراير، كل واحد في مستوى:

~~~text الشجرة
App            زرار «اليوم»
└── Desk       زرار «الشباك»
    ├── Bell   زرار «الجرس»
    └── Queue  (children)
        ├── Row
        └── Row
~~~

**توقّع واكتب:** كل زرار هيطلّع كام سطر؟

~~~react 260 دوس زرار زرار App.jsx
import { useState } from 'react'

function Row({ name }) {
  console.log('Row', name)
  return <li>{name}</li>
}

function Queue() {
  console.log('Queue')
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function Bell() {
  const [rings, setRings] = useState(0)
  console.log('Bell')
  return <button onClick={() => setRings(rings + 1)}>الجرس: {rings}</button>
}

function Desk({ children }) {
  const [isOpen, setIsOpen] = useState(true)
  console.log('Desk')
  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>الشباك: {isOpen ? 'مفتوح' : 'مقفول'}</button> <Bell />
      {children}
    </section>
  )
}

export default function App() {
  const [day, setDay] = useState(1)
  console.log('App')
  return (
    <main>
      <button onClick={() => setDay(day + 1)}>اليوم: {day}</button>
      <Desk><Queue /></Desk>
    </main>
  )
}
~~~

| الزرار | مين اترسم | العدد |
|---|---|---|
| اليوم، في [[App]] | [[App]] و [[Desk]] و [[Bell]] و [[Queue]] و [[Row]] و [[Row]] | 6 |
| الشباك، في [[Desk]] | [[Desk]] و [[Bell]] | 2 |
| الجرس، في [[Bell]] | [[Bell]] | 1 |

---

## ١. صاحب الـ state، وكل اللي تحته

React بتبدأ من الـ component اللي الـ state بتاعته اتغيرت، وتناديه. لو رجّع components تانية بتناديهم، وتنزل كده لحد آخر الشجرة. اللي فوقه واللي جنبه محدش بيلمسهم.

لاحظ [[<Row name="سلمى" />]]: الـ props بتاعته متغيرتش، واترسم. **تغيير الـ props مش سبب للرسم.** السبب إن أبوه اترسم، والـ props بتتغير نتيجة لده.

### ليه Queue فلتت من «الشباك»؟

لأن [[<Queue />]] مكتوبة في [[App]]، مش في [[Desk]]. لما [[Desk]] اترسم، الـ [[children]] اللي معاه لسه **نفس الـ object** اللي [[App]] عمله، و React لما تلاقي نفس الـ element بالظبط بتتخطاه. ومع زرار «اليوم» [[App]] نفسه عمل [[<Queue />]] جديدة، فاترسمت.

---

## ٢. من الضغطة للشاشة: ٣ خطوات

| الخطوة | أول مرة | بعد كده |
|---|---|---|
| **طلب** (trigger) | [[root.render(<App />)]] في [[main.tsx]] | دالة set اتنادت |
| **رسم** (render) | React بتنادي [[App]] واللي تحته | بتنادي صاحب الـ state واللي تحته |
| **تسليم** (commit) | بتحط كل العناصر في الصفحة | بتغيّر الفرق بس |

زي مطعم: الزبون بيطلب، والمطبخ بيجهّز، والجرسون بيحط الطبق على الترابيزة. المطبخ ممكن يجهّز طبق زي اللي قدامك بالظبط، وساعتها الجرسون مش هيتحرك.

وبعد التسليم المتصفح يرسم البكسلات. الوثائق بتسمي دي **painting**، عشان متتلخبطش مع render بتاعة React.

---

## ٣. اترسم مش معناها الصفحة اتلمست

[[MutationObserver]] من المتصفح بيبلّغك بأي عنصر أو نص اتغير في الصفحة. حطيناه على [[#root]]. اكتب اسمك في الخانة، ودوس «رسمة» مرتين، وبعدها «دقيقة»:

~~~react 200 main.jsx
import { createRoot } from 'react-dom/client'
import App from './App'

const root = document.getElementById('root')
const names = { childList: 'عناصر اتضافت', characterData: 'نص اتغير' }

new MutationObserver(changes => {
  for (const change of changes) console.log('الصفحة:', names[change.type])
}).observe(root, { subtree: true, childList: true, characterData: true })

createRoot(root).render(<App />)
//// App.jsx
import { useState } from 'react'

export default function App() {
  const [minute, setMinute] = useState(0)
  const [, redraw] = useState(0)
  console.log('App اتنادت')
  return (
    <main>
      <h3>الدقيقة {minute}</h3>
      <input placeholder="اسمك" />
      <p>
        <button onClick={() => redraw(Math.random())}>رسمة</button>{' '}
        <button onClick={() => setMinute(minute + 1)}>دقيقة</button>
      </p>
    </main>
  )
}
~~~

~~~text الـ Console
App اتنادت
الصفحة: عناصر اتضافت
App اتنادت
App اتنادت
App اتنادت
الصفحة: نص اتغير
~~~

«رسمة» نادت الدالة مرتين، والصفحة متغير فيها ولا حرف: الناتج زي اللي فات، فمفيش حاجة تتسلّم. و«دقيقة» غيّرت نص واحد. واسمك فاضل في الخانة، لأنها في نفس مكانها في الـ JSX، فـ React سابت العنصر بكلامه.

(لو راقبت الـ attributes كمان هتلاقي React 19.3.1 بتمسح [[name]] بتاعة الـ [[<input>]] وترجّعها مع كل رسمة. العنصر والكلام والـ focus زي ما هم.)

---

## ٤. رسم زيادة: تتصرف إمتى؟

في الأغلب متعملش حاجة. نداء دالة رخيص، والصفحة مبتتلمسش من غير فرق. الوثائق بتقولها كده: متحسّنش قبل ما تقابل مشكلة. ولما component تقيل (تقرير، أو قايمة بألف صف) يترسم مع كل حرف وتحس بالتأخير، جرّب بالترتيب:

1. **نزّل الـ state** لأقرب component محتاجها. نص الخانة يعيش مع الخانة، مش في [[App]].
2. **ابعت التقيل [[children]]،** زي [[Queue]] فوق.
3. **[[memo]]:** بتقول لـ React «اتخطاه لو الـ props زي ما هي». درس «React.memo» جاي. و «React Compiler» بيعمل ده لوحده، بعد ما يتسطّب.

وفيه سبب تالت للرسم هتقابله في درس «useContext»: الـ component بيقرا قيمة مشتركة، والقيمة اتغيرت.

---

## الخلاصة

| السؤال | الجواب |
|---|---|
| مين هيترسم؟ | صاحب الـ state، وكل اللي مكتوب جواه |
| والـ [[children]] اللي جاية من فوق؟ | لأ، طول ما اللي كتبها متترسمش |
| الـ props متغيرتش، يتخطى؟ | لأ، إلا مع [[memo]] |
| الصفحة بتتغير مع كل رسمة؟ | لأ، الفرق بس |
| الخطوات | طلب، ورسم، وتسليم، وبعدهم المتصفح يدهن |`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`ابن من غير state.`,
            R`سطر لكل رسمة لصف.`,
            R`الناتج: الاسم في سطر قايمة.`,
            R`قفلة [[Row]].`,
            R`ابن عنده state خاصة بيه.`,
            R`عدد الرنّات، ومحدش برّه [[Bell]] شايفه.`,
            R`سطر لكل رسمة للجرس.`,
            R`الضغطة دي بترسم [[Bell]] لوحده.`,
            R`قفلة [[Bell]].`,
            R`الأب: صاحب الـ state اللي بترسم الكل.`,
            R`state الأب: تغييرها بيرسم التلاتة.`,
            R`سطر لكل رسمة للأب.`,
            R`[[Bell]] و [[Row]] مكتوبين هنا، فبيترسموا مع [[App]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** «تاب» و«الإطار» و«كشف»: كل زرار هيطلّع كام سطر، وبأنهي أسامي؟ اكتبهم الأول، وبعدين افتح الحل وجرّب. (من «المشكلة» وقسم ١)

~~~jsx
function Price({ value }) {
  console.log('Price')
  return <b>{value}</b>
}

function Card({ name }) {           // زرار باسمها، بيزوّد state جواها
  const [count, setCount] = useState(0)
  console.log('Card', name)
  return <p>…زرار… <Price value={300} /></p>
}

function Frame({ children }) {      // زرار «الإطار»
  const [isBig, setIsBig] = useState(false)
  console.log('Frame')
  return <div>…زرار… {children} <Price value={0} /></div>
}

export default function App() {     // زرار «تاب»
  const [tab, setTab] = useState(1)
  console.log('App')
  return (
    <main>
      …زرار…
      <Frame>
        <Card name="كشف" />
        <Card name="تنضيف" />
      </Frame>
    </main>
  )
}
~~~`,
              done: R`٣ أعداد، وكل اسم في القايمة ليه سبب.`,
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

function Price({ value }) {
  console.log('Price')
  return <b>{value}</b>
}

function Card({ name }) {
  const [count, setCount] = useState(0)
  console.log('Card', name)
  return <p><button onClick={() => setCount(count + 1)}>{name}</button> <Price value={300} /></p>
}

function Frame({ children }) {
  const [isBig, setIsBig] = useState(false)
  console.log('Frame')
  return <div><button onClick={() => setIsBig(!isBig)}>الإطار</button>{children}<Price value={0} /></div>
}

export default function App() {
  const [tab, setTab] = useState(1)
  console.log('App')
  return (
    <main>
      <button onClick={() => setTab(tab + 1)}>تاب {tab}</button>
      <Frame><Card name="كشف" /><Card name="تنضيف" /></Frame>
    </main>
  )
}
~~~

~~~text الـ Console
تاب       7    App، Frame، Card كشف، Price، Card تنضيف، Price، Price
الإطار    2    Frame، Price
كشف       2    Card كشف، Price
~~~

- «الإطار» رسم [[<Price value={0} />]] لأنها مكتوبة جواه، وساب الكارتين لأن [[App]] هو اللي كتبهم.
- **الغلطة الشائعة:** تعدّ كل اللي **باين** جوه الإطار. المهم مين كتبه، مش هو ظاهر فين.` },
            { lvl: "تطبيق", t: R`**نزّل الـ state:** كل حرف في الملحوظة بيرسم التقرير كله. خلّي الكتابة ترسم الخانة وعدّاد الحروف بس. (من قسم ٤)`,
              done: R`كتبت ٤ حروف، والعدّاد بيقول 4، و«التقرير اترسم» لسه سطر واحد.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useState } from 'react'

function Report() {
  console.log('التقرير اترسم')
  return (
    <ol id="report">
      <li>كشف: 14 حجز</li>
      <li>تنضيف: 6 حجوزات</li>
    </ol>
  )
}

export default function App() {
  const [note, setNote] = useState('')
  return (
    <main>
      <input placeholder="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p id="count">عدد الحروف: {note.length}</p>
      <Report />
    </main>
  )
}`,
                checks: [
                  { say: R`كتبت «أشعة»: العدّاد بيقول [[4]]، ومسحت حرف فبقى [[3]]`, run: R`if (!$('input') || !$('#count')) return false; await type('input', 'أشعة'); if (!/عدد الحروف:? ?4(\D|$)/.test(text('#count'))) return false; await type('input', 'أشع'); return /عدد الحروف:? ?3(\D|$)/.test(text('#count'))` },
                  { say: R`شاشة تانية زيها بتبدأ فاضية وبتعدّ لوحدها، والأولى مبتتأثرش`, run: R`if (!$('input')) return false; await type('input', 'أشعة'); const b = await render('App'), i = b.querySelector('input'), c = () => b.querySelector('#count').textContent; if (!i || i.value !== '' || !/(^|\D)0(\D|$)/.test(c())) return false; await type(i, 'أش'); return /(^|\D)2(\D|$)/.test(c()) && /(^|\D)4(\D|$)/.test(text('#count'))` },
                  { say: R`والتقرير ظاهر، ومترسمش ولا مرة زيادة`, run: R`if (!$('#report') || !$('input')) return false; const before = renders('Report'); await type('input', 'أشعة'); return before === 1 && renders('Report') === 1 && !!$('#report')` },
                  { say: R`الملحوظة والتقرير الاتنين جوه [[App]]`, run: R`return $$('main input, input').length === 1 && $$('#report').length === 1 && $$('#report li').length === 2` }
                ],
                bad: [
                  { why: "الخانة اتنقلت لـ component، والـ state فضلت في App", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> }
function NoteBox({ note, onNote }) {
  return <><input value={note} onChange={e => onNote(e.target.value)} /><p id="count">عدد الحروف: {note.length}</p></>
}
export default function App() {
  const [note, setNote] = useState('')
  return <main><NoteBox note={note} onNote={setNote} /><Report /></main>
}` },
                  { why: "التقرير اتنقل مع الخانة لنفس الـ component", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> }
function NoteBox() {
  const [note, setNote] = useState('')
  return <><input value={note} onChange={e => setNote(e.target.value)} /><p id="count">عدد الحروف: {note.length}</p><Report /></>
}
export default function App() { return <main><NoteBox /></main> }` },
                  { why: "الـ state اتشالت: مفيش رسم، والعدّاد واقف", code: R`function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> }
export default function App() {
  let note = ''
  return <main><input onChange={e => { note = e.target.value }} /><p id="count">عدد الحروف: {note.length}</p><Report /></main>
}` },
                  { why: "مفيش state: العدّاد بيتكتب في الصفحة بالإيد، فشاشتين مع بعض بيكتبوا في أول واحدة", code: R`function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> }
export default function App() {
  return <main><input onChange={e => { document.getElementById('count').textContent = 'عدد الحروف: ' + e.target.value.length }} /><p id="count">عدد الحروف: 0</p><Report /></main>
}` }
                ],
                also: [R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> }
function Notes({ children }) {
  const [note, setNote] = useState('')
  return <main><input value={note} onChange={e => setNote(e.target.value)} /><p id="count">عدد الحروف: {note.length}</p>{children}</main>
}
export default function App() { return <Notes><Report /></Notes> }`, R`import { memo, useState } from 'react'
const Report = memo(function Report() { console.log('التقرير اترسم'); return <ol id="report"><li>كشف: 14 حجز</li><li>تنضيف: 6 حجوزات</li></ol> })
export default function App() {
  const [note, setNote] = useState('')
  return <main><input value={note} onChange={e => setNote(e.target.value)} /><p id="count">عدد الحروف: {note.length}</p><Report /></main>
}`] },
              sol: R`~~~react 260 App.jsx
import { useState } from 'react'

function Report() {
  console.log('التقرير اترسم')
  return (
    <ol id="report">
      <li>كشف: 14 حجز</li>
      <li>تنضيف: 6 حجوزات</li>
    </ol>
  )
}

function NoteBox() {
  const [note, setNote] = useState('')
  return (
    <>
      <input placeholder="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p id="count">عدد الحروف: {note.length}</p>
    </>
  )
}

export default function App() {
  return (
    <main>
      <NoteBox />
      <Report />
    </main>
  )
}
~~~

- [[App]] مبقاش عنده state، فمبيترسمش تاني، والتقرير جنبه مرتاح.
- **نص الحل:** تعمل [[NoteBox]] وتسيب [[useState]] في [[App]]. الكود اتقسّم، والرسم زي ما هو: اللي بيفرق مكان الـ **state**، مش مكان الـ JSX.
- لو [[App]] محتاج نص الملحوظة فعلًا، الـ state لازم تفضل فوق، وساعتها الحل [[children]] أو [[memo]].` },
            { lvl: "تطبيق", t: R`**الإطار ميرسمش اللي جواه:** كل فتح وقفل بيرسم التقرير، و [[Panel]] مينفعش لأي حاجة غيره. خلّي [[Panel]] ياخد اللي جواه من برّه كـ [[children]]. (من «ليه Queue فلتت» في قسم ١)`,
              done: R`٤ ضغطات، و«التقرير اترسم» لسه سطر واحد، و [[Panel]] شغال مع أي محتوى.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

function Report() {
  console.log('التقرير اترسم')
  return <p id="report">14 حجز النهارده</p>
}

function Panel({ title }) {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button>
      <div hidden={!isOpen}>
        <Report />
      </div>
    </section>
  )
}

export default function App() {
  return <Panel title="تقرير اليوم" />
}`,
                checks: [
                  { say: R`الزرار بيخبّي التقرير ويرجّعه، وبيقول «اقفل» أو «افتح»`, run: R`const seen = () => !!$('#report') && $('#report').getClientRects().length > 0; if (!seen() || !text('button').includes('اقفل')) return false; await click('button'); if (seen() || !text('button').includes('افتح')) return false; await click('button'); return seen() && text('button').includes('اقفل')` },
                  { say: R`٤ ضغطات، والتقرير مترسمش زيادة`, run: R`const before = renders('Report'); for (let i = 0; i < 4; i++) await click('button'); return before === 1 && renders('Report') === 1 && !!$('#report')` },
                  { say: R`[[Panel]] بيلف أي محتوى: فقرة جواه بتظهر وتختفي`, run: R`const p = await render('Panel', { title: 'تعليمات' }, el('p', { className: 'mine' }, 'تعالى قبلها بعشر دقايق')); const seen = () => !!p.querySelector('.mine') && p.querySelector('.mine').getClientRects().length > 0; if (!seen() || p.querySelector('#report') || !p.textContent.includes('تعليمات')) return false; await click(p.querySelector('button')); return !seen()` },
                  { say: R`إطارين مع بعض: تقفل واحد والتاني يفضل مفتوح`, run: R`await click('button'); const p = await render('Panel', { title: 'تعليمات' }, el('p', { className: 'mine' }, 'تعالى بدري')); const seen = x => !!x && x.getClientRects().length > 0; if (seen($('#report')) || !seen(p.querySelector('.mine'))) return false; await click(p.querySelector('button')); await click('button'); return seen($('#report')) && !seen(p.querySelector('.mine'))` }
                ],
                bad: [
                  { why: "التقرير اتحط جنب الإطار مش جواه: مبيتخبّاش", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <p id="report">14 حجز النهارده</p> }
function Panel({ title }) {
  const [isOpen, setIsOpen] = useState(true)
  return <section><button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button></section>
}
export default function App() { return <><Panel title="تقرير اليوم" /><Report /></> }` },
                  { why: "isOpen && children: القفل بيشيل التقرير، والفتح بيرسمه من الأول", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <p id="report">14 حجز النهارده</p> }
function Panel({ title, children }) {
  const [isOpen, setIsOpen] = useState(true)
  return <section><button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button>{isOpen && <div>{children}</div>}</section>
}
export default function App() { return <Panel title="تقرير اليوم"><Report /></Panel> }` },
                  { why: "الـ component نفسه اتبعت كـ prop: Panel هو اللي بيعمل الـ element، فبيترسم معاه", code: R`import { useState } from 'react'
function Report() { console.log('التقرير اترسم'); return <p id="report">14 حجز النهارده</p> }
function Panel({ title, content: Content = Report }) {
  const [isOpen, setIsOpen] = useState(true)
  return <section><button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button><div hidden={!isOpen}><Content /></div></section>
}
export default function App() { return <Panel title="تقرير اليوم" content={Report} /> }` },
                  { why: "isOpen في متغير برّه: قفلت إطار، فأي إطار جديد بيبدأ مقفول", code: R`import { useState } from 'react'
let isOpen = true
function Report() { console.log('التقرير اترسم'); return <p id="report">14 حجز النهارده</p> }
function Panel({ title, children }) {
  const [, redraw] = useState(0)
  return <section><button onClick={() => { isOpen = !isOpen; redraw(n => n + 1) }}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button><div hidden={!isOpen}>{children}</div></section>
}
export default function App() { return <Panel title="تقرير اليوم"><Report /></Panel> }` }
                ],
                also: [R`import { useState } from 'react'
const Report = () => { console.log('التقرير اترسم'); return <p id="report">14 حجز النهارده</p> }
const Panel = (props) => {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <section>
      <button onClick={() => setIsOpen(open => !open)}>{props.title}: {isOpen ? 'اقفل' : 'افتح'}</button>
      <div style={{ display: isOpen ? 'block' : 'none' }}>{props.children}</div>
    </section>
  )
}
export default function App() { return <main><Panel title="تقرير اليوم"><Report /></Panel></main> }`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'

function Report() {
  console.log('التقرير اترسم')
  return <p id="report">14 حجز النهارده</p>
}

function Panel({ title, children }) {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <section>
      <button onClick={() => setIsOpen(!isOpen)}>{title}: {isOpen ? 'اقفل' : 'افتح'}</button>
      <div hidden={!isOpen}>{children}</div>
    </section>
  )
}

export default function App() {
  return <Panel title="تقرير اليوم"><Report /></Panel>
}
~~~

- [[<Report />]] اتنقلت لـ [[App]]، و [[App]] مبيترسمش مع الضغطة، فالـ element هو هو.
- كسبت حاجتين: [[Panel]] بقى ينفع لأي قسم، والرسم الزيادة راح.
- **[[{isOpen && children}]]** بتخبّي برضه، بس بتشيل التقرير وترجّعه: رسمة جديدة، وأي كلام كان مكتوب جواه يضيع.` },
            { lvl: "سريع", t: R`**اشرحها لزميل:** كتبلك «عندي [[<Logo />]] من غير أي props، وبيترسم مع كل حرف بكتبه في البحث. React فيها bug؟». رد عليه في ٣ سطور: ليه، وهل دي مشكلة، ولو عايز يوقفها. (من قسم ١ و ٤)`,
              done: R`الرد فيه السبب، ورأيك هل يستاهل، وحل من غير مكتبة.`,
              sol: R`~~~text رد نموذجي
مش bug. نص البحث state في App، وكل حرف بيرسم App، و Logo مكتوبة جواه فبتترسم معاه.
React مبتبصش على الـ props قبل ما ترسم، فـ «من غير props» مش بتفرق.
سيبها: Logo رسمها رخيص، والصفحة مبتتلمسش. لو كان مكانها حاجة تقيلة، انقل الـ state لـ SearchBox لوحده.
~~~

- الرد الضعيف: «حطها في [[memo]]». صح تقنيًا، ومقالش السبب، ولا إنها مش مستاهلة.` },
            { lvl: "تحدي", t: R`**قارن وقيس:** حط صندوق المشكلة في [[react-lab]]. الصندوق JavaScript، و react-lab ‏TypeScript، و [[npm run build]] بيراجع الأنواع الأول، فغيّر ٣ سطور:

~~~tsx
import { useState, type ReactNode } from 'react'
function Row({ name }: { name: string }) {
function Desk({ children }: { children: ReactNode }) {
~~~

عدّ سطور الـ Console أول ما الصفحة تفتح، وبعد ضغطة على «اليوم»، مرة بـ [[npm run dev]]، ومرة بـ [[npm run build]] وبعدها [[npm run preview]]. الفرق جاي منين؟ (من قسم ١، ودرس «pure components»)`,
              done: R`٤ أرقام في جدول، وجملة بتفسّرهم.`,
              sol: R`~~~text الناتج (Vite 8.4.6، و React 19.3.1)
                  أول ما تفتح    بعد «اليوم»
npm run dev       12             12
npm run preview   6              6
~~~

- نسيت الأنواع؟ التطوير بيشتغل عادي، والـ build بيقف: [[error TS7031: Binding element 'name' implicitly has an 'any' type]].
- الضعف كله من [[<StrictMode>]] اللي في [[main.tsx]]: بينادي كل component مرتين في كل رسمة، في التطوير بس.
- عشان كده لما تعدّ في التطوير اقسم على ٢، أو قيس على الـ build.
- **الغلطة:** تشيل StrictMode عشان الأرقام «تتظبط». هو اللي كشفلك تذاكر الدرس اللي فات.` }
          ],
          sol: R`«الشباك» بقى بيطلّع ٥ سطور: [[Desk]] و [[Bell]] و [[Queue]] والصفين. [[<Queue />]] بقت بتتعمل من جديد جوه [[Desk]] في كل رسمة، فمبقاش فيه element قديم React تتخطاه.`,
          ref: [{ t: "React: Render and Commit", url: "https://react.dev/learn/render-and-commit" }, { t: "React: memo", url: "https://react.dev/reference/react/memo" }, { t: "MDN: MutationObserver", url: "https://developer.mozilla.org/en-US/docs/Web/API/MutationObserver" }]
        },
        {
          cmd: "batching",
          title: "كذا set في رسمة واحدة، وقيمة بتقدم بعد await",
          learn: R`تعرف أي مجموعة set هتطلع في رسمة واحدة وأيها لأ، وتحسب ناتج طابور فيه قيم ودوال متلخبطة، وتصلّح عدّاد بيبوظ لما السيرفر يتأخر.`,
          out: R`زرار «ابعت تذكير» تدوسه ٥ مرات ورا بعض، والعدّادات تفضل مظبوطة.`,
          pre: [{ to: "react/setState", why: R`الـ updater والطابور` }, { to: "react/إمتى بيعيد الرسم", why: R`طلب، ورسم، وتسليم` }, { to: "js/async و await", why: R`الدالة بتقف وتكمّل بعدين` }],
          desc: R`React بتستنى لحد ما كودك يخلص، وبعدها ترسم مرة واحدة بكل اللي طلبته. ده اسمه batching (تجميع). بس لو في النص [[await]]، كودك بيكمّل بعد ما الشاشة اترسمت، ومعاه القيم القديمة. من هنا بتيجي عدّادات بتقول «‎-1».`,
          example: R`import { useState } from 'react'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

export default function App() {
  const [pending, setPending] = useState(0)
  const [sent, setSent] = useState(0)

  async function handleSend() {
    setPending(n => n + 1)
    await wait(800)
    setPending(n => n - 1)
    setSent(n => n + 1)
  }

  return <button onClick={handleSend}>ابعت (في السكة {pending}، وصل {sent})</button>
}`,
          try: R`في المثال، حط [[console.log('رسمة', pending, sent)]] قبل الـ [[return]]، ودوس مرة. كام رسمة بعد الدوسة؟ وليه السطرين اللي بعد [[await]] طلعوا في رسمة واحدة؟`,
          flag: "script",
          deep: {
            why: R`أول ما التطبيق يكلّم سيرفر، كل دالة بيبقى فيها [[await]]. الأخطاء هنا مبتظهرش وانت بتجرّب لوحدك على جهاز سريع، وبتظهر مع مستخدم بيدوس مرتين على نت بطيء.`,
            how: R`كل رسمة بتعمل دوال جديدة شايفة قيم الرسمة دي. الدالة اللي بدأت من رسمة قديمة بتفضل شايفة القديم حتى لو كمّلت بعد ثانية. أما الـ updater فـ React هي اللي بتديله القيمة وقت الحساب، فمبيقدمش مهما كانت الدالة بدأت من بدري.`,
            when: R`أي دالة فيها [[await]] أو [[setTimeout]] وبعده set محسوبة من القديم. وأي شاشة «بترمش» بحالة غلط قبل ما البيانات تظهر.`,
            mistakes: R`[[await setCount(1)]]: مبترجعش promise، والمتغير زي ما هو. و[[setSent([...sent, x])]] بعد [[await]]: بتمسح اللي اتضاف في السكة. و[[setIsLoading(false)]] قبل [[await]] تاني: الشاشة بتقول «خلصت» والبيانات لسه.`
          },
          teach: R`## المشكلة: «في السكة: ‎-1»

الاستقبال بيبعت تذكير، والسيرفر بياخد ٨٠٠ مللي ثانية. **دوس مرة واحدة** واستنى:

~~~react 130 دوس مرة واستنى App.jsx
import { useState } from 'react'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

export default function App() {
  const [pending, setPending] = useState(0)
  const [sent, setSent] = useState(0)

  async function handleSend() {
    setPending(pending + 1)
    await wait(800)
    setPending(pending - 1)
    setSent(sent + 1)
  }

  return (
    <main>
      <button onClick={handleSend}>ابعت تذكير</button>
      <p>في السكة: <b dir="ltr">{pending}</b>، وصل: <b>{sent}</b></p>
    </main>
  )
}
~~~

الرقم طلع 1، وبعدها نزل لـ ‎-1. ولو دوست مرتين بسرعة، «وصل» هتقف عند 1 مع إن اتنين اتبعتوا. [[pending - 1]] المفروض ترجّعه صفر، فإيه اللي حصل؟

---

## ١. الدالة شايفة رسمتها هي، مهما اتأخرت

[[handleSend]] اللي اشتغلت اتعملت في الرسمة اللي فيها [[pending]] بصفر. وهي واقفة عند [[await]]، React رسمت الشاشة بـ 1، وعملت [[handleSend]] **جديدة**. بس القديمة لما كمّلت لسه شايفة صفر، فطلبت [[0 - 1]].

زي صورة اتاخدت للشاشة ساعة الدوسة: الدالة بتشتغل من الصورة. الوثائق بتسميها **snapshot**.

وده نفس سبب أشهر سؤال عن [[useState]]: «I've updated the state, but logging gives me the old value». جرّبته في درس «setState»: [[console.log]] طبع القديم، حتى بعد ثانيتين. الجديد هنا إن [[await]] بتوقّع في نفس الحفرة من غير ما تاخد بالك: السطور تحت بعض، وبينهم رسمة. محتاج القيمة الجديدة في نفس الدالة؟ احسبها في متغير الأول: [[const next = pending + 1]].

---

## ٢. كام رسمة؟

فيه ٣ زراير. قبل ما تدوس كل واحد، اكتب: كام سطر «رسمة» هيتطبع؟

~~~react 130 عدّ سطور «رسمة» App.jsx
import { useState } from 'react'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

export default function App() {
  const [called, setCalled] = useState(0)
  const [last, setLast] = useState('محدش')
  console.log('رسمة:', called, last)

  function callNow() {
    setCalled(n => n + 1)
    setLast('سلمى')
  }

  function callLater() {
    setTimeout(callNow, 300)
  }

  async function callAndWait() {
    setLast('بننادي...')
    await wait(300)
    callNow()
  }

  return (
    <main>
      <p>اتنادى {called}، آخرهم {last}</p>
      <button onClick={callNow}>حالًا</button>{' '}
      <button onClick={callLater}>بعد شوية</button>{' '}
      <button onClick={callAndWait}>ناديه واستنى</button>
    </main>
  )
}
~~~

| الزرار | الرسمات | ليه |
|---|---|---|
| حالًا | 1 | الاتنين set قبل ما الدالة تخلص |
| بعد شوية | 1 | دالة [[setTimeout]] ليها رسمتها، والاتنين جواها سوا |
| ناديه واستنى | 2 | واحدة للي قبل [[await]]، وواحدة للي بعده |

زي الجرسون: مبيجريش على المطبخ مع كل صنف، بيستنى لما تخلّص طلبك. و [[await]] معناها «روح انت، وهكمّل الطلب بعدين».

وده بيحميك من شاشة نص نص: محدش هيشوف [[called]] الجديدة مع [[last]] القديمة. والتجميع مبيعدّيش من ضغطة لضغطة: كل دوسة بتترسم قبل اللي بعدها، فزرار اتقفل من أول دوسة مش هيبعت مرتين.

---

## ٣. الطابور: قيمة بتستبدل، ودالة بتكمّل

درس «setState» عمل ٣ دوال ورا بعض. لو القيم والدوال متلخبطين، امشي بالترتيب: **القيمة بترمي اللي قبلها، والدالة بتاخد اللي قبلها.** لو [[n]] بصفر:

| الطلبات بالترتيب | الحساب | الناتج |
|---|---|---|
| [[setN(n + 5)]] وبعدها [[setN(x => x + 1)]] | 5، وبعدها 5 + 1 | 6 |
| [[setN(x => x + 1)]] وبعدها [[setN(n + 5)]] | 1، وبعدها «خلّيها 5» | 5 |
| [[setN(n + 5)]] و [[setN(x => x + 1)]] و [[setN(42)]] | 5، و 6، و «خلّيها 42» | 42 |

وده حل العدّاد: ابعت دوال، و React هتناديها بآخر قيمة، مش بقيمة الصورة:

~~~jsx
setPending(n => n + 1)
await wait(800)
setPending(n => n - 1)
setSent(n => n + 1)
~~~

---

## ٤. أبعت دالة دايمًا؟

لأ، ومفيش ضرر لو عملتها عادة (في الوثائق: «Is using an updater always preferred?»). الوثائق بتقول إن React بتضمن إن الـ state اتحدّثت قبل الدوسة اللي بعدها، فـ [[setOpen(!open)]] في ضغطة عادية سليمة.

| الحالة | اكتب |
|---|---|
| set واحدة في ضغطة | أي واحدة |
| كذا set لنفس الـ state في نفس الدالة | دالة |
| بعد [[await]] أو جوه [[setTimeout]] | دالة |
| القيمة جاية من المستخدم أو السيرفر | قيمة |
| محسوبة من state **تانية** | الاتنين في object واحد، أو درس «useReducer» |

---

## الخلاصة

| السؤال | الجواب |
|---|---|
| كذا set في نفس الدالة؟ | رسمة واحدة بعد ما تخلص |
| وفيها [[await]] على حاجة بتاخد وقت (سيرفر، تايمر)؟ | رسمة للي قبله، ورسمة للي بعده |
| المتغير بعد set؟ | زي ما هو، حتى بعد ثانيتين |
| قيمة بعد دالة؟ | القيمة بتكسب |
| الصفحة تتحدّث حالًا في نص الدالة؟ | [[flushSync]] من [[react-dom]]، ونادرًا ما تحتاجها |`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`سيرفر مزيّف: promise بتخلص بعد [[ms]].`,
            R`الـ component اللي هنضغط زراره بسرعة.`,
            R`اللي اتبعت ولسه مرجعش.`,
            R`عدد اللي وصل خلاص.`,
            R`[[async]] عشان نقدر نستنى جواها.`,
            R`زوّد واحد على آخر قيمة. دي الرسمة الأولى.`,
            R`الدالة وقفت، والشاشة اترسمت والمستخدم يقدر يدوس تاني.`,
            R`نقّص من آخر قيمة، مش من قيمة الدوسة.`,
            R`مع اللي قبله في نفس الرسمة، فالرقمين بيتغيروا سوا.`,
            R`قفلة [[handleSend]].`,
            R`زرار واحد بيعرض العدّادين.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** [[n]] بصفر قبل كل زرار. لكل زرار: القيمة في الآخر كام؟ وكام رسمة؟ (من قسم ٢ و ٣)

~~~jsx
function handleA() {
  setN(n + 1)
  setN(n + 1)
  setN(x => x + 1)
}

function handleB() {
  setN(x => x + 10)
  setN(n + 3)
  setN(x => x * 2)
}

async function handleC() {
  setN(n + 1)
  await wait(200)
  setN(x => x + 1)
  setDone(true)
}
~~~`,
              done: R`٦ أرقام، وكل رقم معاه خطوات الحساب.`,
              sol: R`~~~react 130 App.jsx
import { useState } from 'react'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

export default function App() {
  const [n, setN] = useState(0)
  const [done, setDone] = useState(false)
  console.log('رسمة:', n)

  function handleA() { setN(n + 1); setN(n + 1); setN(x => x + 1) }
  function handleB() { setN(x => x + 10); setN(n + 3); setN(x => x * 2) }
  async function handleC() { setN(n + 1); await wait(200); setN(x => x + 1); setDone(true) }

  return (
    <main>
      <h3>{n} {done && 'خلصت'}</h3>
      <button onClick={handleA}>A</button> <button onClick={handleB}>B</button> <button onClick={handleC}>C</button>{' '}
      <button onClick={() => { setN(0); setDone(false) }}>صفّر</button>
    </main>
  )
}
~~~

| الزرار | الحساب | القيمة | الرسمات |
|---|---|---|---|
| A | خلّيها 1، خلّيها 1، زوّد 1 | 2 | 1 |
| B | 10، خلّيها 3، اضرب في 2 | 6 | 1 |
| C | 1، وبعد [[await]] زوّد 1 | 2 | 2 |

- في C، [[setN]] و [[setDone]] اللي بعد [[await]] رسمة واحدة مش اتنين.
- **الغلطة الشائعة:** تحسب B كده: 10 + 3 = 13. [[n + 3]] قيمة، و [[n]] في الصورة صفر.` },
            { lvl: "تطبيق", t: R`**السجل بينسى:** ابعت لسلمى وكريم وهبة ورا بعض بسرعة. ٣ رسايل اتبعتت، والسجل فيه اسم واحد. صلّحه، والاسم يتسجّل بعد ما الرسالة توصل، مش قبلها. (من قسم ١ و ٣)`,
              done: R`٣ دوسات سريعة، و ٣ أسامي بترتيب الدوس.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { useState } from 'react'

const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))

function SentList({ names }) {
  return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol>
}

export default function App() {
  const [sent, setSent] = useState([])

  async function handleSend(name) {
    await sendReminder(name)
    setSent([...sent, name])
  }

  return (
    <main>
      {people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}
      <h3>اتبعتلهم:</h3>
      <SentList names={sent} />
    </main>
  )
}`,
                checks: [
                  { say: R`٣ دوسات سريعة: السجل فيه الـ ٣ بالترتيب`, run: R`const b = $$('button'); if (b.length < 3) return false; for (const x of b.slice(0, 3)) await click(x); await until(() => $$('#sent li').length === 3, 2500); return $$('#sent li').map(x => x.textContent.trim()).join() === 'سلمى,كريم,هبة'` },
                  { say: R`الاسم مبيتسجّلش قبل ما الرسالة توصل`, run: R`if ($$('button').length < 3) return false; await click($$('button')[1]); await wait(60); if ($$('#sent li').length) return false; return await until(() => $$('#sent li').length === 1 && text('#sent').includes('كريم'), 2500)` },
                  { say: R`الـ array بتاعة الرسمة اللي فاتت محدش كتب فيها`, run: R`const list = () => made('App').find(x => x.name === 'SentList'); if ($$('button').length < 3 || !list() || !Array.isArray(list().props.names)) return false; await click($$('button')[0]); if (!await until(() => $$('#sent li').length === 1, 2500)) return false; const old = list().props.names, before = JSON.stringify(old); await click($$('button')[1]); if (!await until(() => $$('#sent li').length === 2, 2500)) return false; return JSON.stringify(old) === before && list().props.names !== old` },
                  { say: R`شاشة تانية زيها سجلها فاضي، وبتسجّل لوحدها`, run: R`if ($$('button').length < 3) return false; await click($$('button')[0]); await until(() => $$('#sent li').length === 1, 2500); const b = await render('App'), li = () => [...b.querySelectorAll('#sent li')].map(x => x.textContent.trim()).join(); if (li()) return false; await click(b.querySelectorAll('button')[1]); await until(() => li() !== '', 2000); return li() === 'كريم'` },
                  { say: R`وعنوان «اتبعتلهم» لسه فوق السجل`, run: R`return text('main').includes('اتبعتلهم')` }
                ],
                bad: [
                  { why: "سجّل قبل ما يبعت: الاسم بيظهر والرسالة لسه", code: R`import { useState } from 'react'
const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))
function SentList({ names }) { return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol> }
export default function App() {
  const [sent, setSent] = useState([])
  async function handleSend(name) {
    setSent([...sent, name])
    await sendReminder(name)
  }
  return <main>{people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}<SentList names={sent} /></main>
}` },
                  { why: "خد نسخة قبل await: برضه من الصورة القديمة", code: R`import { useState } from 'react'
const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))
function SentList({ names }) { return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol> }
export default function App() {
  const [sent, setSent] = useState([])
  async function handleSend(name) {
    const next = [...sent, name]
    await sendReminder(name)
    setSent(next)
  }
  return <main>{people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}<SentList names={sent} /></main>
}` },
                  { why: "كتب في القديمة وبعدها نسخها: الشاشة صح والرسمة اللي فاتت اتبوّظت", code: R`import { useState } from 'react'
const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))
function SentList({ names }) { return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol> }
export default function App() {
  const [sent, setSent] = useState([])
  async function handleSend(name) {
    await sendReminder(name)
    setSent(list => { list.push(name); return [...list] })
  }
  return <main>{people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}<SentList names={sent} /></main>
}` },
                  { why: "السجل في array برّه الـ component، والـ state نسخة منها: شاشتين بيشاركوا سجل واحد", code: R`import { useState } from 'react'
const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))
const all = []
function SentList({ names }) { return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol> }
export default function App() {
  const [sent, setSent] = useState([])
  async function handleSend(name) {
    await sendReminder(name)
    all.push(name)
    setSent([...all])
  }
  return <main>{people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}<h3>اتبعتلهم:</h3><SentList names={sent} /></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))
function SentList({ names }) { return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol> }
export default function App() {
  const [sent, setSent] = useState([])
  function handleSend(name) {
    sendReminder(name).then(() => setSent(old => old.concat(name)))
  }
  return <main>{people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}<h3>اتبعتلهم:</h3><SentList names={sent} /></main>
}`] },
              sol: R`~~~react 240 App.jsx
import { useState } from 'react'

const people = ['سلمى', 'كريم', 'هبة']
const sendReminder = () => new Promise(resolve => setTimeout(resolve, 500))

function SentList({ names }) {
  return <ol id="sent">{names.map(name => <li key={name}>{name}</li>)}</ol>
}

export default function App() {
  const [sent, setSent] = useState([])

  async function handleSend(name) {
    await sendReminder(name)
    setSent(list => [...list, name])
  }

  return (
    <main>
      {people.map(name => <button key={name} onClick={() => handleSend(name)}>{name}</button>)}
      <h3>اتبعتلهم:</h3>
      <SentList names={sent} />
    </main>
  )
}
~~~

- الـ ٣ دوال بدأوا و [[sent]] فاضية، فكل واحدة طلبت «خلّيها اسمي أنا بس»، وآخر واحدة كسبت.
- الـ updater بياخد [[list]] بعد ما اللي قبله ضاف.
- **[[list.push(name)]] جوه الـ updater** بيبان شغال، حتى مع StrictMode. بس بيكتب في array بتاعة رسمة فاتت، فأي حد محتفظ بيها (زرار «رجوع» مثلًا) هيلاقيها اتغيرت من تحته.` },
            { lvl: "تطبيق", t: R`**شاشة بترمش:** دوس «النخيل»: بين «بنحمّل» والأسامي بتظهر «مفيش حجوزات» لحظة، وده غلط. صلّح الترتيب، وسيب [[rememberBranch]] شغالة. (من قسم ٢)`,
              done: R`«بنحمّل» بتختفي والأسامي بتظهر في نفس اللحظة، و«ورد» لسه بتقول «مفيش حجوزات».`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

async function getNames(branch) {
  await wait(400)
  return data[branch]
}

async function rememberBranch(branch) {
  await wait(400)
  console.log('اتحفظ:', branch)
}

export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  async function handleOpen(next) {
    setBranch(next)
    setNames([])
    setIsLoading(true)
    const found = await getNames(next)
    setIsLoading(false)
    await rememberBranch(next)
    setNames(found)
  }

  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return (
    <main>
      <button onClick={() => handleOpen('النخيل')}>النخيل</button>{' '}
      <button onClick={() => handleOpen('ورد')}>ورد</button>
      {isLoading && <p>بنحمّل...</p>}
      {isEmpty && <p>مفيش حجوزات</p>}
      <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
    </main>
  )
}`,
                checks: [
                  { say: R`«النخيل»: «بنحمّل»، وبعدها الاسمين، من غير «مفيش حجوزات» في النص`, run: R`let flash = false; await click($$('button')[0]); const loading = text().includes('بنحمّل'); const ok = await until(() => { if (text().includes('مفيش حجوزات')) flash = true; return $$('li').length === 2 }, 3000); return loading && ok && !flash` },
                  { say: R`والأسامي مبتظهرش و«بنحمّل» لسه مكتوبة`, run: R`let both = false; await click($$('button')[0]); const ok = await until(() => { if ($$('li').length && text().includes('بنحمّل')) both = true; return $$('li').length === 2 && !text().includes('بنحمّل') }, 3000); return ok && !both` },
                  { say: R`«ورد»: «بنحمّل»، وبعدها «مفيش حجوزات»`, run: R`await click($$('button')[1]); if (!text().includes('بنحمّل') || text().includes('مفيش حجوزات')) return false; return await until(() => text().includes('مفيش حجوزات') && !text().includes('بنحمّل'), 3000)` },
                  { say: R`والفرع لسه بيتحفظ`, run: R`await click($$('button')[0]); return await until(() => logs().some(l => l.includes('اتحفظ') && l.includes('النخيل')), 3000)` },
                  { say: R`«النخيل» وبعدها «ورد»: أسامي النخيل بتختفي أول ما «بنحمّل» تظهر`, run: R`await click($$('button')[0]); if (!await until(() => $$('li').length === 2 && !text().includes('بنحمّل'), 1500)) return false; await click($$('button')[1]); return text().includes('بنحمّل') && $$('li').length === 0` },
                  { say: R`ولا رمشة، حتى لو جزء من الثانية`, run: R`let flash = false; const look = new MutationObserver(() => { if (text().includes('مفيش حجوزات')) flash = true }); look.observe(document.body, { subtree: true, childList: true, characterData: true }); await click($$('button')[0]); const ok = await until(() => $$('li').length === 2, 2500); await wait(30); look.disconnect(); return ok && !flash` },
                  { say: R`شاشة تانية زيها بتبدأ من غير فرع ولا أسامي`, run: R`await click($$('button')[0]); if (!await until(() => $$('li').length === 2, 2500)) return false; const b = await render('App'); return b.querySelectorAll('li').length === 0 && !b.textContent.includes('بنحمّل') && !b.textContent.includes('مفيش حجوزات')` }
                ],
                bad: [
                  { why: "الأسامي قبل await، و«بنحمّل» بعده: الاتنين مع بعض", code: R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setBranch(next); setNames([]); setIsLoading(true)
    const found = await getNames(next)
    setNames(found)
    await rememberBranch(next)
    setIsLoading(false)
  }
  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}{isEmpty && <p>مفيش حجوزات</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}` },
                  { why: "شال رسالة «مفيش حجوزات» بدل ما يصلّح الترتيب", code: R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setNames([]); setIsLoading(true)
    const found = await getNames(next)
    setIsLoading(false)
    await rememberBranch(next)
    setNames(found)
  }
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}` },
                  { why: "شال حفظ الفرع", code: R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setBranch(next); setNames([]); setIsLoading(true)
    const found = await getNames(next)
    setIsLoading(false); setNames(found)
  }
  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}{isEmpty && <p>مفيش حجوزات</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}` },
                  { why: "شال setNames([]): أسامي الفرع القديم تحت «بنحمّل»", code: R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setBranch(next); setIsLoading(true)
    const found = await getNames(next)
    setNames(found); setIsLoading(false)
    await rememberBranch(next)
  }
  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}{isEmpty && <p>مفيش حجوزات</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}` },
                  { why: "لسه فيه await بين الاتنين، قصيرة: الرمشة أسرع من عينك وموجودة", code: R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setBranch(next); setNames([]); setIsLoading(true)
    const found = await getNames(next)
    setIsLoading(false)
    await wait(1)
    setNames(found)
    await rememberBranch(next)
  }
  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}{isEmpty && <p>مفيش حجوزات</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  async function handleOpen(next) {
    setBranch(next); setNames([]); setIsLoading(true)
    const [found] = await Promise.all([getNames(next), rememberBranch(next)])
    setNames(found)
    setIsLoading(false)
  }
  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{isLoading && <p>بنحمّل...</p>}{isEmpty && <p>مفيش حجوزات</p>}<ul>{names.map(name => <li key={name}>{name}</li>)}</ul></main>
}`, R`import { useState } from 'react'
const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
async function getNames(branch) { await wait(400); return data[branch] }
async function rememberBranch(branch) { await wait(400); console.log('اتحفظ:', branch) }
export default function App() {
  const [view, setView] = useState({ status: 'idle', names: [] })
  async function handleOpen(next) {
    setView({ status: 'loading', names: [] })
    const names = await getNames(next)
    await rememberBranch(next)
    setView({ status: 'done', names })
  }
  return <main><button onClick={() => handleOpen('النخيل')}>النخيل</button><button onClick={() => handleOpen('ورد')}>ورد</button>{view.status === 'loading' && <p>بنحمّل...</p>}{view.status === 'done' && view.names.length === 0 && <p>مفيش حجوزات</p>}<ul>{view.names.map(name => <li key={name}>{name}</li>)}</ul></main>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

const data = { 'النخيل': ['سلمى', 'كريم'], 'ورد': [] }
const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

async function getNames(branch) {
  await wait(400)
  return data[branch]
}

async function rememberBranch(branch) {
  await wait(400)
  console.log('اتحفظ:', branch)
}

export default function App() {
  const [branch, setBranch] = useState('')
  const [names, setNames] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  async function handleOpen(next) {
    setBranch(next)
    setNames([])
    setIsLoading(true)
    const found = await getNames(next)
    setNames(found)
    setIsLoading(false)
    await rememberBranch(next)
  }

  const isEmpty = branch !== '' && !isLoading && names.length === 0
  return (
    <main>
      <button onClick={() => handleOpen('النخيل')}>النخيل</button>{' '}
      <button onClick={() => handleOpen('ورد')}>ورد</button>
      {isLoading && <p>بنحمّل...</p>}
      {isEmpty && <p>مفيش حجوزات</p>}
      <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
    </main>
  )
}
~~~

- الاتنين set بقوا ورا بعض من غير [[await]] بينهم، فرسمة واحدة. ترتيبهم مع بعض مش بيفرق.
- الحفظ اتأخر لبعدهم: المستخدم مش محتاج يستناه.
- **القاعدة:** كل set بيوصفوا نفس اللحظة يتكتبوا جنب بعض.
- **الناقص:** لو دوست «النخيل» وبعدها «ورد» بسرعة، اللي يوصل آخر يكسب. ده سباق، وحله في وحدة الـ fetch.` },
            { lvl: "سريع", t: R`**راجع كود الـ AI:** طلبت «اطبع العدد بعد ما يزيد»، ورجّعلك ده وقال «[[setCount]] ‏async، فلازم await». هيطبع كام أول دوسة؟ وإيه الغلط في الجملة؟ واكتبها صح. (من قسم ١)

~~~jsx
async function handleClick() {
  await setCount(count + 1)
  console.log(count)
}
~~~`,
              done: R`قلت الرقم والسبب، ونسختك بتطبع 1 من أول دوسة.`,
              sol: R`هيطبع 0 والشاشة عليها 1.

~~~react 100 App.jsx
import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    const next = count + 1
    setCount(next)
    console.log(next)
  }

  return <button onClick={handleClick}>{count}</button>
}
~~~

- [[setCount]] بترجّع [[undefined]]، مش promise. [[await]] هنا بتأخر السطر اللي بعدها لحظة، بس.
- حتى لو React رسمت في اللحظة دي، [[count]] بتاعة الدالة دي ثابتة على رسمتها.
- **الغلطة:** تزوّد الـ timeout وتقول «لسه مخلصتش». جرّبناها بثانيتين في درس «setState»، ولسه القديم.` },
            { lvl: "تحدي", t: R`**اكتب الطابور بنفسك:** كمّل [[getFinalState]]: بتاخد القيمة الحالية و array طلبات، كل طلب قيمة أو دالة، وترجّع اللي React هترسمه. (تمرين من الوثائق، من قسم ٣)`,
              done: R`الـ ٣ حالات بتقول «صح».`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`export function getFinalState(base, queue) {
  let state = base
  // امشي على الطلبات بالترتيب
  return state
}

const plusOne = n => n + 1
const cases = [
  { base: 0, queue: [plusOne, plusOne, plusOne], want: 3 },
  { base: 0, queue: [5, plusOne], want: 6 },
  { base: 0, queue: [5, plusOne, 42], want: 42 },
]

export default function App() {
  return (
    <ul>
      {cases.map((c, i) => {
        const got = getFinalState(c.base, c.queue)
        return <li key={i}>طلعت {got}، والمطلوب {c.want}: {got === c.want ? 'صح' : 'لأ'}</li>
      })}
    </ul>
  )
}`,
                checks: [
                  { say: R`الـ ٣ حالات اللي في الصفحة صح`, run: R`return $$('li').length === 3 && $$('li').every(li => li.textContent.includes('صح'))` },
                  { say: R`قيمة بعد دالة بترمي اللي قبلها، وطابور فاضي بيرجّع القيمة زي ما هي`, run: R`const f = exports().getFinalState; return f(7, []) === 7 && f(1, [n => n * 10, 4, n => n - 1]) === 3 && f(2, [n => n + 1, n => n * 10]) === 30` },
                  { say: R`شغالة مع نص و [[false]] وصفر، مش أرقام بس`, run: R`const f = exports().getFinalState; return f('كشف', ['تنضيف', s => s + '!']) === 'تنضيف!' && f(true, [false]) === false && f(5, [0]) === 0 && f(true, [open => !open, open => !open, open => !open]) === false` },
                  { say: R`الطلبات اللي اتبعتت لسه زي ما هي (دالة نقية)`, run: R`const f = exports().getFinalState, up = n => n + 1, q = [5, up, 1]; const a = f(0, q), b = f(0, q); return a === 1 && b === 1 && q.length === 3 && q[0] === 5 && q[1] === up && q[2] === 1` },
                  { say: R`و [[null]] و [[undefined]] و array قيم زي أي قيمة: بتستبدل`, run: R`const f = exports().getFinalState, list = [1, 2]; return f(5, [null]) === null && f(5, [undefined]) === undefined && f(5, [list]) === list` }
                ],
                bad: [
                  { why: "آخر طلب بس", code: R`export function getFinalState(base, queue) {
  const last = queue[queue.length - 1]
  return typeof last === 'function' ? last(base) : last ?? base
}
const plusOne = n => n + 1
const cases = [{ base: 0, queue: [plusOne, plusOne, plusOne], want: 3 }, { base: 0, queue: [5, plusOne], want: 6 }, { base: 0, queue: [5, plusOne, 42], want: 42 }]
export default function App() {
  return <ul>{cases.map((c, i) => { const got = getFinalState(c.base, c.queue); return <li key={i}>طلعت {got}: {got === c.want ? 'صح' : 'لأ'}</li> })}</ul>
}` },
                  { why: "بيفرّغ الطابور بـ shift", code: R`export function getFinalState(base, queue) {
  let state = base
  while (queue.length) { const update = queue.shift(); state = typeof update === 'function' ? update(state) : update }
  return state
}
const plusOne = n => n + 1
const cases = [{ base: 0, queue: [plusOne, plusOne, plusOne], want: 3 }, { base: 0, queue: [5, plusOne], want: 6 }, { base: 0, queue: [5, plusOne, 42], want: 42 }]
export default function App() {
  return <ul>{cases.map((c, i) => { const got = getFinalState(c.base, c.queue); return <li key={i}>طلعت {got}: {got === c.want ? 'صح' : 'لأ'}</li> })}</ul>
}` },
                  { why: "if (typeof === 'number') بس: بيقع مع النص و false", code: R`export function getFinalState(base, queue) {
  let state = base
  for (const update of queue) { if (typeof update === 'number') state = update; else if (typeof update === 'function') state = update(state) }
  return state
}
const plusOne = n => n + 1
const cases = [{ base: 0, queue: [plusOne, plusOne, plusOne], want: 3 }, { base: 0, queue: [5, plusOne], want: 6 }, { base: 0, queue: [5, plusOne, 42], want: 42 }]
export default function App() {
  return <ul>{cases.map((c, i) => { const got = getFinalState(c.base, c.queue); return <li key={i}>طلعت {got}: {got === c.want ? 'صح' : 'لأ'}</li> })}</ul>
}` },
                  { why: "update ?? state: طلب null بيتجاهل", code: R`export function getFinalState(base, queue) {
  let state = base
  for (const update of queue) state = typeof update === 'function' ? update(state) : update ?? state
  return state
}
const plusOne = n => n + 1
const cases = [{ base: 0, queue: [plusOne, plusOne, plusOne], want: 3 }, { base: 0, queue: [5, plusOne], want: 6 }, { base: 0, queue: [5, plusOne, 42], want: 42 }]
export default function App() {
  return <ul>{cases.map((c, i) => { const got = getFinalState(c.base, c.queue); return <li key={i}>طلعت {got}: {got === c.want ? 'صح' : 'لأ'}</li> })}</ul>
}` }
                ],
                also: [R`export const getFinalState = (base, queue) =>
  queue.reduce((state, update) => (update instanceof Function ? update(state) : update), base)
const plusOne = n => n + 1
const cases = [{ base: 0, queue: [plusOne, plusOne, plusOne], want: 3 }, { base: 0, queue: [5, plusOne], want: 6 }, { base: 0, queue: [5, plusOne, 42], want: 42 }]
export default function App() {
  return <ul>{cases.map((c, i) => { const got = getFinalState(c.base, c.queue); return <li key={i}>طلعت {got}: {got === c.want ? 'صح' : 'لأ'}</li> })}</ul>
}`] },
              sol: R`~~~react 200 App.jsx
export function getFinalState(base, queue) {
  let state = base
  for (const update of queue) {
    state = typeof update === 'function' ? update(state) : update
  }
  return state
}

const plusOne = n => n + 1
const cases = [
  { base: 0, queue: [plusOne, plusOne, plusOne], want: 3 },
  { base: 0, queue: [5, plusOne], want: 6 },
  { base: 0, queue: [5, plusOne, 42], want: 42 },
]

export default function App() {
  return (
    <ul>
      {cases.map((c, i) => {
        const got = getFinalState(c.base, c.queue)
        return <li key={i}>طلعت {got}، والمطلوب {c.want}: {got === c.want ? 'صح' : 'لأ'}</li>
      })}
    </ul>
  )
}
~~~

- سطر واحد فيه القاعدة كلها: دالة؟ ناديها بآخر [[state]]. قيمة؟ استبدل.
- **[[update ?? state]]** بتتجاهل [[null]]، و [[setPatient(null)]] طلب عادي: «مفيش حد مختار».
- **[[queue.shift()]]** بيفرّغ array مش بتاعتك: النداء التاني (StrictMode) هيلاقيها فاضية.
- عشان كده لو عايز تخزّن **دالة** في الـ state لازم تلفّها: React هتناديها وتفتكرها updater.` }
          ],
          sol: R`رسمتين: ‎[[1 0]]‎ وبعدها ‎[[0 1]]‎ (وفي [[react-lab]] كل سطر مرتين). السطرين بعد [[await]] مفيش بينهم انتظار، فـ React بتجمعهم: «في السكة» و«وصل» بيتغيروا سوا.`,
          ref: [{ t: "React: Queueing a Series of State Updates", url: "https://react.dev/learn/queueing-a-series-of-state-updates" }, { t: "React: State as a Snapshot", url: "https://react.dev/learn/state-as-a-snapshot" }, { t: "React: useState", url: "https://react.dev/reference/react/useState" }]
        },
        {
          cmd: "reconciliation",
          title: "الـ state بتفضل إمتى، وبتتصفّر إمتى؟",
          learn: R`تعرف قبل ما تجرّب: الكلام اللي في الخانة هيفضل ولا هيضيع لما الشاشة تتغير، وتتحكم فيه: تصفّره بـ [[key]]، أو تحافظ عليه حتى بعد ما الـ component يختفي.`,
          out: R`ملحوظة لكل فرع: تنقّل بينهم، وكل ملحوظة تفضل عند فرعها.`,
          pre: [{ to: "react/إمتى بيعيد الرسم", why: R`طلب، ورسم، وتسليم` }, { to: "react/key", why: R`المفتاح بيقول مين هو مين` }, { to: "react/useState", why: R`كل نسخة ليها ذاكرتها` }],
          desc: R`بعد كل رسمة React بتقارن الوصف الجديد باللي قبله، وتقرر لكل component: ده هو هو، ولا واحد جديد؟ المقارنة دي اسمها reconciliation. هو هو يبقى الـ state بتفضل، وجديد يبقى بتبدأ من الأول. والقرار بيتاخد من المكان والنوع والـ [[key]] بس.`,
          example: R`import { useState } from 'react'

function Note({ branch }) {
  const [text, setText] = useState('')
  return <label>{branch}: <input value={text} onChange={e => setText(e.target.value)} /></label>
}

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return (
    <main>
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>بدّل الفرع</button>
      <Note key={branch} branch={branch} />
    </main>
  )
}`,
          try: R`اكتب ملحوظة وبدّل الفرع: الخانة فضيت. شيل [[key={branch}]] وعيدها. بعدين رجّعه، واكتب للنخيل، وروح لورد وارجع: ملحوظة النخيل فين؟`,
          flag: "script",
          deep: {
            why: R`نص بيظهر عند العميل الغلط، أو خانة بتفضى وانت بتكتب، أو focus بيضيع. التلاتة نفس السؤال: React شايفة ده نفس الـ component ولا لأ؟`,
            how: R`React بتمشي على الشجرتين مع بعض، مكان مكان. مقارنة أي شجرتين بالكامل غالية، فبتفترض حاجتين: نوع مختلف يعني شجرة مختلفة، والـ [[key]] بيقول مين هو مين بين الإخوات. الوصف نفسه (الـ elements) ناس كتير بتسميه virtual DOM. وبعد المقارنة بتلمس في الصفحة الفرق بس.`,
            when: R`شاشة تعديل بتتنقل بين كذا سجل، وتابات، و loading وبعده محتوى، وأي component حطيته جوه component تاني.`,
            mistakes: R`component متعرّف جوه component (قسم ٣). و[[key={Math.random()}]] عشان «يتصفّر»: بيتصفّر مع كل رسمة. وتعتمد على مكانين مختلفين بدل [[key]] صريح (قسم ٤). وتستغرب إن الـ state راحت بعد [[{open && ...}]] (قسم ٥).`
          },
          teach: R`## المشكلة: ملحوظة النخيل ظهرت عند ورد

اكتب ملحوظة لفرع النخيل، ودوس «بدّل الفرع»:

~~~react 150 اكتب، وبعدين بدّل App.jsx
import { useState } from 'react'

function Note({ branch }) {
  const [text, setText] = useState('')
  return <label>{branch}: <input value={text} onChange={e => setText(e.target.value)} /></label>
}

export default function App() {
  const [isWard, setIsWard] = useState(false)
  return (
    <main>
      <p><button onClick={() => setIsWard(!isWard)}>بدّل الفرع</button></p>
      {isWard ? <Note branch="ورد" /> : <Note branch="النخيل" />}
    </main>
  )
}
~~~

في الكود [[<Note>]] مرتين، والاسم اتغير فعلًا، والكلام فضل. ليه؟

---

## ١. الـ state مربوطة بمكان في الشجرة

الـ state مش عايشة جوه الدالة ولا جوه الـ JSX. React هي اللي ماسكاها، ومربوطة **بمكان**: «تاني ابن جوه [[main]]». بعد كل رسمة بتبص على نفس المكان وتسأل سؤالين: نفس **النوع**؟ ونفس الـ **[[key]]**؟

- الاتنين أه: ده هو هو. سيب الـ state، وحدّث الـ props.
- واحد لأ: شيل القديم باللي تحته، واعمل جديد.

في المشكلة المكان واحد والنوع [[Note]] في الحالتين. React مش بتشوف سطور كودك، بتشوف الناتج بس: عنوان شقة، والساكن اللي فيها لسه هو.

---

## ٢. نفس المكان، ولا لأ؟

٦ عدّادات. دوس كل واحد مرتين، وبعدها «بدّل». **توقّع** مين هيرجع صفر:

~~~react 330 دوس العدّادات، وبعدين بدّل App.jsx
import { useState } from 'react'

function Counter() {
  const [n, setN] = useState(0)
  return <button onClick={() => setN(n + 1)}>{n}</button>
}

export default function App() {
  const [on, setOn] = useState(false)
  return (
    <main>
      <button id="switch" onClick={() => setOn(!on)}>بدّل</button>
      <p>١. {on ? <Counter /> : <Counter />}</p>
      <p>٢. {on ? <b><Counter /></b> : <i><Counter /></i>}</p>
      <p>٣. {on && <small>جديد</small>} <Counter /></p>
      <p>٤. {on && <Counter />}{!on && <Counter />}</p>
      <p>٥. <Counter key={on ? 'ward' : 'nakheel'} /></p>
      <p>٦. <span hidden={on}><Counter /></span></p>
    </main>
  )
}
~~~

| | بعد «بدّل» | ليه |
|---|---|---|
| ١ | 2 | نفس المكان ونفس النوع |
| ٢ | 0 | [[i]] بقت [[b]]: نوع اتغير، فكل اللي تحته راح |
| ٣ | 2 | [[false]] بتحجز مكانها، فالعدّاد لسه الابن اللي بعدها |
| ٤ | 0 | كل واحد له مكان: واحد اتشال وواحد اتعمل |
| ٥ | 0 | الـ [[key]] اتغير |
| ٦ | 2 (متخبّي) | لسه في الشجرة، و CSS بس اللي مخبّيه |

---

## ٣. النوع بيتغير من غير ما تاخد بالك

[[NoteBox]] متعرّف **جوه** [[App]]. اكتب ملحوظة، وبعدها دوس الزرار:

~~~react 130 اكتب، وبعدين دوس App.jsx
import { useState } from 'react'

export default function App() {
  const [clicks, setClicks] = useState(0)

  function NoteBox() {
    const [text, setText] = useState('')
    return <input placeholder="ملحوظة" value={text} onChange={e => setText(e.target.value)} />
  }

  return (
    <main>
      <NoteBox />{' '}
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
    </main>
  )
}
~~~

الكلام ضاع. النوع هنا هو **الدالة نفسها**، وكل رسمة لـ [[App]] بتعمل دالة [[NoteBox]] جديدة. نفس الاسم، بس مش نفس الدالة، فـ React بتشيل وتعمل من الأول. الـ lint بيمسكها بقاعدة [[static-components]]:

~~~text npm run lint
Error: Cannot create components during render
~~~

### محتاج أختار component حسب شرط

غالبًا اتكتب جوه عشان يشوف متغيرات [[App]]. طلّعه برّه، وابعتله اللي محتاجه props. ولو بتختار بين اتنين، الاختيار جوه عادي طول ما الاتنين متعرّفين برّه:

~~~jsx
const Box = isLong ? LongNote : ShortNote
return <Box branch={branch} />
~~~

### محتاج component يتفصّل حسب الطلب

نفس العيلة: دالة بترجّع component (أو hook) جديد، زي [[const RedButton = makeButton('red')]]. مش محتاجها: [[<Button color="red">]] بيعمل نفس الحاجة بـ prop و [[children]]. الوثائق حاطة ليها قاعدة [[component-hook-factories]]، ومع 7.1.1 جربناها ومبلّغتش عن حاجة، فخليها عادة عندك.

---

## ٤. تصفّر الـ state بقصد

ملحوظة النخيل وملحوظة ورد حاجتين مختلفتين، والمكان واحد. قول لـ React:

~~~jsx
<Note key={branch} branch={branch} />
~~~

الـ [[key]] مش للقوايم بس. معناه هنا «ده مين»: اتغير يبقى حد تاني، فكل اللي جواه بيبدأ من الأول، الـ state والعناصر. وده أنضف من دالة بتفضّي الخانات واحدة واحدة، لأنك مش هتنسى خانة.

حالة رقم ٤ في الجدول بتصفّر برضه، بس من غير قصد باين. اللي يقرا كودك بعدك هيفهم [[key]] أسرع.

---

## ٥. الـ component اختفى، وعايز كلامه

بـ [[key]] الملحوظة مبتختلطش، بس لو رجعت للنخيل هتلاقيها فاضية: اللي بيتشال من الشجرة، ذاكرته بتروح معاه. ٣ حلول من الوثائق:

| الحل | يناسب | التمن |
|---|---|---|
| ارسم الكل، وخبّي بـ [[hidden]] | تابات قليلة وخفيفة | الكل في الصفحة وبيترسم |
| الـ state عند الأب، في object بمفتاح لكل فرع | أغلب الحالات | الأب بيترسم مع كل حرف |
| [[localStorage]] | مسوّدة تعيش بعد قفل الصفحة | تقرا وتحفظ بنفسك |

والـ [[key]] بيفضل موجود مع أي حل فيهم: فرعين يبقوا اتنين.

---

## الخلاصة

| اللي حصل بين رسمتين | الـ state |
|---|---|
| نفس المكان، ونفس النوع، ونفس الـ [[key]] | بتفضل، حتى لو الـ props كلها اتغيرت |
| النوع اتغير، ليه أو لأي أب فوقه | بتتصفّر |
| الـ [[key]] اتغير | بتتصفّر |
| اتشال ورجع | بتتصفّر |
| اتخبّى بـ CSS | بتفضل |
| component متعرّف جوه component | بتتصفّر مع كل رسمة للأب |

---

## للرجوع: الـ Fragment حالة لوحده

الوثائق بتقول إن [[<Note />]] و [[<><Note /></>]] في نفس المكان بيتحسبوا واحد. على 19.3.1 ده طلع صح لو الـ Fragment **لوحده** في مكانه. أول ما بقى جنبه أخ، الـ state اتصفّرت. وده لمستوى واحد بس: [[<><><Note /></></>]] بتصفّر حتى وهي لوحدها. متبنيش شاشة عليها: خلي الشكل ثابت، أو حط [[key]].`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`خانة ليها ذاكرتها هي.`,
            R`الكلام عايش هنا، مش في [[App]].`,
            R`اسم الفرع prop، والكلام state.`,
            R`قفلة [[Note]].`,
            R`الأب: بيختار الفرع وبيرسم الخانة.`,
            R`الفرع المختار، وبيبدأ بالنخيل.`,
            R`الوصف اللي هيتقارن بالرسمة اللي فاتت.`,
            R`عنصر واحد بيلم الاتنين.`,
            R`كل ضغطة بتبدّل بين فرعين.`,
            R`مفتاح جديد مع كل فرع، فالخانة بتبدأ فاضية.`,
            R`قفلة الـ [[<main>]] وكل اللي جواه.`,
            R`قفلة القوس.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**فضلت ولا اتصفّرت؟** [[Note]] فيها كلام، و [[on]] اتغيرت. لكل سطر: الكلام فاضل؟ وليه؟ (من قسم ١ و ٢)

~~~jsx
// 1
<p>{on ? <Note who="سلمى" /> : <Note who="كريم" />}</p>
// 2
<div>{on ? <section><Note /></section> : <div><Note /></div>}</div>
// 3
<div>
  {on ? <div><h4>جديد</h4><Note /></div> : <div><Note /></div>}
</div>
// 4
<div>{on ? <h4>جديد</h4> : null}<Note /></div>
// 5
<p><Note key="fixed" who={on ? 'سلمى' : 'كريم'} /></p>
~~~`,
              done: R`٥ إجابات، وكل واحدة بسبب من التلاتة: مكان، أو نوع، أو [[key]].`,
              sol: R`~~~react 420 App.jsx
import { useState } from 'react'

function Note({ who = 'ملحوظة' }) {
  const [text, setText] = useState('')
  return <label>{who}: <input value={text} onChange={e => setText(e.target.value)} /></label>
}

export default function App() {
  const [on, setOn] = useState(false)
  return (
    <main>
      <button onClick={() => setOn(!on)}>غيّر on</button>
      <p>1. {on ? <Note who="سلمى" /> : <Note who="كريم" />}</p>
      <div>2. {on ? <section><Note /></section> : <div><Note /></div>}</div>
      <div>3. {on ? <div><h4>جديد</h4><Note /></div> : <div><Note /></div>}</div>
      <div>4. {on ? <h4>جديد</h4> : null}<Note /></div>
      <p>5. <Note key="fixed" who={on ? 'سلمى' : 'كريم'} /></p>
    </main>
  )
}
~~~

| | الكلام | السبب |
|---|---|---|
| 1 | فضل | نفس المكان والنوع |
| 2 | راح | نوع الأب اتغير |
| 3 | راح | [[Note]] كانت أول ابن، وبقت التاني |
| 4 | فضل | [[null]] حاجزة المكان الأول في الحالتين |
| 5 | فضل | الـ [[key]] ثابت |

- **3 و 4 شكلهم واحد على الشاشة.** الفرق: في 3 كتبت شجرتين، وفي 4 شجرة واحدة فيها مكان بيفضى ويتملي.` },
            { lvl: "تطبيق", t: R`**الخانة بتفضى مع الغلط:** اكتب اسم ودوس «احجز»: التنبيه بيظهر والاسم بيختفي. خلّي الاسم يفضل، والتنبيه فوقه. (من قسم ٢)`,
              done: R`الاسم فاضل بعد ما التنبيه يظهر، وبعد ما يختفي.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}

export default function App() {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <main>
        <p role="alert">اختار ميعاد الأول</p>
        <NameField />
        <button onClick={() => setHasError(false)}>تمام</button>
      </main>
    )
  }

  return (
    <main>
      <NameField />
      <button onClick={() => setHasError(true)}>احجز</button>
    </main>
  )
}`,
                checks: [
                  { say: R`كتبت اسم ودوست «احجز»: التنبيه ظهر، والاسم فاضل`, run: R`const alert = () => $$('[role=alert]').find(x => x.getClientRects().length && x.textContent.trim()); if (alert() || !$('input')) return false; await type('input', 'سلمى'); await click('button'); return !!alert() && alert().textContent.includes('اختار ميعاد الأول') && !!$('input') && $('input').value === 'سلمى'` },
                  { say: R`«تمام»: التنبيه اختفى، والاسم لسه فاضل`, run: R`const alert = () => $$('[role=alert]').find(x => x.getClientRects().length && x.textContent.trim()); await type('input', 'كريم'); await click('button'); if (!alert()) return false; await click('button'); return !alert() && $('input').value === 'كريم'` },
                  { say: R`التنبيه فوق الخانة، والزرار اسمه بيتغير`, run: R`const alert = () => $$('[role=alert]').find(x => x.getClientRects().length && x.textContent.trim()); const a = text('button'); await click('button'); if (!alert() || !$('input')) return false; return a === 'احجز' && text('button') === 'تمام' && alert().getBoundingClientRect().bottom <= $('input').getBoundingClientRect().top + 4` },
                  { say: R`شاشة تانية زيها خانتها فاضية`, run: R`if (!$('input')) return false; await type('input', 'سلمى'); const b = await render('App'); return b.querySelector('input').value === ''` }
                ],
                bad: [
                  { why: "نفس الـ key في مكانين مختلفين النوع: الأب اتغير", code: R`import { useState } from 'react'
function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  return (
    <main>
      {hasError ? <div><p role="alert">اختار ميعاد الأول</p><NameField key="name" /></div> : <section><NameField key="name" /></section>}
      <button onClick={() => setHasError(!hasError)}>{hasError ? 'تمام' : 'احجز'}</button>
    </main>
  )
}` },
                  { why: "التنبيه اتحط تحت", code: R`import { useState } from 'react'
function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  return <main><NameField /><button onClick={() => setHasError(!hasError)}>{hasError ? 'تمام' : 'احجز'}</button>{hasError && <p role="alert">اختار ميعاد الأول</p>}</main>
}` },
                  { why: "الاسم اتحفظ في متغير برّه، والخانة بتبدأ منه مرة: بيرجع في أول رسمة بس مش بعد «تمام»", code: R`import { useState } from 'react'
function NameField({ start = '' }) {
  const [name, setName] = useState(start)
  return <label>الاسم: <input id="n" value={name} onChange={e => setName(e.target.value)} /></label>
}
export default function App() {
  const [error, setError] = useState(null)
  if (error !== null) return <main><p role="alert">اختار ميعاد الأول</p><NameField start={error} /><button onClick={() => setError(null)}>تمام</button></main>
  return <main><NameField /><button onClick={() => setError(document.querySelector('#n').value)}>احجز</button></main>
}` },
                  { why: "الاسم في متغير برّه الـ component: شاشة تانية بتبدأ باسم الأولى", code: R`import { useState } from 'react'
let saved = ''
function NameField() {
  const [name, setName] = useState(saved)
  return <label>الاسم: <input value={name} onChange={e => { saved = e.target.value; setName(saved) }} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  if (hasError) return <main><p role="alert">اختار ميعاد الأول</p><NameField /><button onClick={() => setHasError(false)}>تمام</button></main>
  return <main><NameField /><button onClick={() => setHasError(true)}>احجز</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
function NameField({ name, onName }) {
  return <label>الاسم: <input value={name} onChange={e => onName(e.target.value)} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  const [name, setName] = useState('')
  if (hasError) return <main><p role="alert">اختار ميعاد الأول</p><NameField name={name} onName={setName} /><button onClick={() => setHasError(false)}>تمام</button></main>
  return <main><NameField name={name} onName={setName} /><button onClick={() => setHasError(true)}>احجز</button></main>
}`, R`import { useState } from 'react'
function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  if (hasError) return <main><p role="alert">اختار ميعاد الأول</p><NameField key="name" /><button key="b" onClick={() => setHasError(false)}>تمام</button></main>
  return <main><NameField key="name" /><button key="b" onClick={() => setHasError(true)}>احجز</button></main>
}`, R`import { useState } from 'react'
function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}
export default function App() {
  const [hasError, setHasError] = useState(false)
  return <main><p role="alert" hidden={!hasError}>اختار ميعاد الأول</p><NameField /><button onClick={() => setHasError(!hasError)}>{hasError ? 'تمام' : 'احجز'}</button></main>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

function NameField() {
  const [name, setName] = useState('')
  return <label>الاسم: <input value={name} onChange={e => setName(e.target.value)} /></label>
}

export default function App() {
  const [hasError, setHasError] = useState(false)
  return (
    <main>
      {hasError && <p role="alert">اختار ميعاد الأول</p>}
      <NameField />
      <button onClick={() => setHasError(!hasError)}>{hasError ? 'تمام' : 'احجز'}</button>
    </main>
  )
}
~~~

- الـ [[if]] كانت بترجّع شجرتين: [[NameField]] أول ابن في واحدة، والتاني في التانية.
- دلوقتي شجرة واحدة، والمكان الأول يا [[false]] يا التنبيه.
- **حل تاني:** تسيب الـ [[if]] وتحط نفس الـ [[key]] على [[NameField]] في الشجرتين، لأن أبوهم الاتنين [[main]].` },
            { lvl: "تطبيق", t: R`**الخانة بتنسى نفسها:** اكتب ملحوظة ودوس «رقم جديد»: الكلام راح. صلّحها، و [[NoteBox]] يفضل component بيترسم بـ [[<NoteBox>]]، والرقم يفضل ظاهر جواه. (من قسم ٣)`,
              done: R`٣ دوسات والكلام مكانه، والرقم بيزيد جنبه.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [number, setNumber] = useState(1)

  function NoteBox() {
    const [text, setText] = useState('')
    return (
      <label>
        ملحوظة رقم {number}: <input value={text} onChange={e => setText(e.target.value)} />
      </label>
    )
  }

  return (
    <main>
      <NoteBox />{' '}
      <button onClick={() => setNumber(number + 1)}>رقم جديد</button>
    </main>
  )
}`,
                checks: [
                  { say: R`كتبت، ودوست ٣ مرات: الكلام في مكانه`, run: R`if (!$('input')) return false; await type('input', 'أشعة'); for (let i = 0; i < 3; i++) await click('button'); return !!$('input') && $('input').value === 'أشعة'` },
                  { say: R`والرقم بيزيد: 4 بعد ٣ دوسات`, run: R`if (!/رقم 1(\D|$)/.test(text('label'))) return false; for (let i = 0; i < 3; i++) await click('button'); return /رقم 4(\D|$)/.test(text('label'))` },
                  { say: R`نفس الخانة مش واحدة شبهها: الـ focus ميضيعش`, run: R`const box = $('input'); await type('input', 'أ'); box.focus(); await click('button'); return $('input') === box` },
                  { say: R`[[NoteBox]] متعرّف برّه، و [[App]] بترسمه بـ [[<NoteBox>]]`, run: R`return !!component('NoteBox') && made('App').some(x => x.name === 'NoteBox')` },
                  { say: R`والرقم واصل لـ [[NoteBox]] بالـ props، مش بمتغير برّه`, run: R`if (!component('NoteBox')) return false; const box = () => made('App').find(x => x.name === 'NoteBox'); if (!box()) return false; const first = box().props; for (let i = 0; i < 3; i++) await click('button'); const b = await render('NoteBox', first); return /ملحوظة رقم 1(\D|$)/.test(b.textContent) && /ملحوظة رقم 4(\D|$)/.test(text('label'))` }
                ],
                bad: [
                  { why: "NoteBox() كدالة: الكلام فضل، بس ده مش component", code: R`import { useState } from 'react'
export default function App() {
  const [number, setNumber] = useState(1)
  function NoteBox() {
    const [text, setText] = useState('')
    return <label>ملحوظة رقم {number}: <input value={text} onChange={e => setText(e.target.value)} /></label>
  }
  return <main>{NoteBox()} <button onClick={() => setNumber(number + 1)}>رقم جديد</button></main>
}` },
                  { why: "الكلام طلع لـ App والدالة لسه جوه: الخانة بتتعمل من جديد", code: R`import { useState } from 'react'
export default function App() {
  const [number, setNumber] = useState(1)
  const [text, setText] = useState('')
  function NoteBox() {
    return <label>ملحوظة رقم {number}: <input value={text} onChange={e => setText(e.target.value)} /></label>
  }
  return <main><NoteBox /> <button onClick={() => setNumber(number + 1)}>رقم جديد</button></main>
}` },
                  { why: "طلع برّه من غير ما الرقم يوصله", code: R`import { useState } from 'react'
function NoteBox() {
  const [text, setText] = useState('')
  return <label>ملحوظة رقم 1: <input value={text} onChange={e => setText(e.target.value)} /></label>
}
export default function App() {
  const [number, setNumber] = useState(1)
  return <main><NoteBox /> <button onClick={() => setNumber(number + 1)}>رقم جديد {number}</button></main>
}` },
                  { why: "الرقم في متغير برّه App بتكتب فيه وقت الرسم: كل خانة على الشاشة بتقرا آخر رقم", code: R`import { useState } from 'react'
let current = 1
function NoteBox() {
  const [text, setText] = useState('')
  return <label>ملحوظة رقم {current}: <input value={text} onChange={e => setText(e.target.value)} /></label>
}
export default function App() {
  const [number, setNumber] = useState(1)
  current = number
  return <main><NoteBox /> <button onClick={() => setNumber(number + 1)}>رقم جديد</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const NoteBox = ({ children }) => {
  const [text, setText] = useState('')
  return <label>{children}: <input value={text} onChange={e => setText(e.target.value)} /></label>
}
export default function App() {
  const [number, setNumber] = useState(1)
  return <main><NoteBox>ملحوظة رقم {number}</NoteBox> <button onClick={() => setNumber(n => n + 1)}>رقم جديد</button></main>
}`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'

function NoteBox({ number }) {
  const [text, setText] = useState('')
  return (
    <label>
      ملحوظة رقم {number}: <input value={text} onChange={e => setText(e.target.value)} />
    </label>
  )
}

export default function App() {
  const [number, setNumber] = useState(1)
  return (
    <main>
      <NoteBox number={number} />{' '}
      <button onClick={() => setNumber(number + 1)}>رقم جديد</button>
    </main>
  )
}
~~~

- كان جوه عشان يشوف [[number]]. دلوقتي بياخده prop.
- **نص الحل:** تنقل [[text]] لـ [[App]] وتسيب الدالة جوه. الكلام هيبان، بس الـ [[<input>]] بيتعمل من جديد مع كل حرف، فالمؤشر بيخرج من الخانة بعد أول حرف.` },
            { lvl: "تطبيق", t: R`**بدّل الخانتين بكلامهم:** «اعكس الترتيب» بيبدّل العناوين، والكلام واقف مكانه. خلّي كل كلام يمشي مع عنوانه. (من قسم ١ و ٤)`,
              done: R`كتبت سلمى في «الاسم» و منصور في «العيلة»، وعكست، وكل كلمة جنب عنوانها.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}

export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  return (
    <main>
      <button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>
      {isFlipped ? (
        <><Field label="العيلة" /><Field label="الاسم" /></>
      ) : (
        <><Field label="الاسم" /><Field label="العيلة" /></>
      )}
    </main>
  )
}`,
                checks: [
                  { say: R`بعد العكس: كل كلام جنب عنوانه`, run: R`const box = name => $$('label').find(l => l.textContent.includes(name))?.querySelector('input'); if (!box('الاسم') || !box('العيلة')) return false; await type(box('الاسم'), 'سلمى'); await type(box('العيلة'), 'منصور'); await click('button'); return $$('label').length === 2 && box('الاسم').value === 'سلمى' && box('العيلة').value === 'منصور'` },
                  { say: R`والترتيب اتعكس فعلًا، وبيرجع`, run: R`const top = name => $$('label').find(l => l.textContent.includes(name)).getBoundingClientRect().top; if (!(top('الاسم') < top('العيلة'))) return false; await click('button'); if (!(top('العيلة') < top('الاسم'))) return false; await click('button'); return top('الاسم') < top('العيلة')` },
                  { say: R`شاشة تانية زيها خاناتها فاضية`, run: R`if (!$('input')) return false; await type($$('input')[0], 'سلمى'); const b = await render('App'); return [...b.querySelectorAll('input')].every(x => x.value === '')` }
                ],
                bad: [
                  { why: "الـ key بالترتيب: زي ما هو", code: R`import { useState } from 'react'
function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  const labels = isFlipped ? ['العيلة', 'الاسم'] : ['الاسم', 'العيلة']
  return <main><button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>{labels.map((l, i) => <Field key={i} label={l} />)}</main>
}` },
                  { why: "key على الـ Fragment: كله بيتصفّر", code: R`import { Fragment, useState } from 'react'
function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  return <main><button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>{isFlipped ? <Fragment key="b"><Field label="العيلة" /><Field label="الاسم" /></Fragment> : <Fragment key="a"><Field label="الاسم" /><Field label="العيلة" /></Fragment>}</main>
}` },
                  { why: "الكلام في object برّه بمفتاح العنوان: شغال لشاشة واحدة، والتانية بتبدأ بكلامها", code: R`import { useState } from 'react'
const saved = {}
function Field({ label }) {
  const [, redraw] = useState(0)
  return <p><label>{label}: <input value={saved[label] ?? ''} onChange={e => { saved[label] = e.target.value; redraw(n => n + 1) }} /></label></p>
}
export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  return <main><button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>{isFlipped ? <><Field label="العيلة" /><Field label="الاسم" /></> : <><Field label="الاسم" /><Field label="العيلة" /></>}</main>
}` }
                ],
                also: [R`import { useState } from 'react'
function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [labels, setLabels] = useState(['الاسم', 'العيلة'])
  return <main><button onClick={() => setLabels([...labels].reverse())}>اعكس الترتيب</button>{labels.map(l => <Field key={l} label={l} />)}</main>
}`, R`import { useState } from 'react'
function Field({ label, text, onText }) {
  return <p><label>{label}: <input value={text} onChange={e => onText(e.target.value)} /></label></p>
}
export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const a = <Field label="الاسم" text={first} onText={setFirst} />, b = <Field label="العيلة" text={last} onText={setLast} />
  return <main><button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>{isFlipped ? <>{b}{a}</> : <>{a}{b}</>}</main>
}`] },
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

function Field({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}

export default function App() {
  const [isFlipped, setIsFlipped] = useState(false)
  return (
    <main>
      <button onClick={() => setIsFlipped(!isFlipped)}>اعكس الترتيب</button>
      {isFlipped ? (
        <><Field key="last" label="العيلة" /><Field key="first" label="الاسم" /></>
      ) : (
        <><Field key="first" label="الاسم" /><Field key="last" label="العيلة" /></>
      )}
    </main>
  )
}
~~~

- من غير [[key]] المطابقة بالمكان: «أول Field هو أول Field»، فالعنوان بس اللي اتغير.
- بالـ [[key]] React عرفت إنهم اتنقلوا، ونقلت كل خانة بكلامها. مفيش [[map]] هنا، والـ [[key]] شغال.` },
            { lvl: "تحدي", t: R`**ملحوظة لكل فرع:** بـ [[key]] الملحوظة مبتختلطش، بس بتضيع لما تسيب الفرع. خلّيها تفضل: اكتب للنخيل، روح لورد واكتب، وارجع. (من قسم ٥)`,
              done: R`التلات فروع كل واحد بملحوظته، ومهما اتنقلت مفيش واحدة ضاعت.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

const branches = ['النخيل', 'ورد', 'خطوة']

function Note({ branch }) {
  const [text, setText] = useState('')
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return (
    <main>
      {branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}
      <Note key={branch} branch={branch} />
    </main>
  )
}`,
                checks: [
                  { say: R`فرع جديد بيبدأ فاضي، ومفيش غير خانة واحدة باينة`, run: R`const seen = () => $$('input').filter(x => x.getClientRects().length); if (seen().length !== 1) return false; await type(seen()[0], 'التكييف'); await click($$('button')[1]); return seen().length === 1 && seen()[0].value === ''` },
                  { say: R`رجعت للنخيل: ملحوظتها موجودة، وملحوظة ورد عند ورد`, run: R`const seen = () => $$('input').filter(x => x.getClientRects().length)[0], go = i => click($$('button')[i]); await type(seen(), 'التكييف'); await go(1); await type(seen(), 'الأسانسير'); await go(0); if (seen().value !== 'التكييف') return false; await go(1); if (seen().value !== 'الأسانسير') return false; await go(2); return seen().value === ''` },
                  { say: R`ترجع وتعدّل: التعديل هو اللي بيفضل`, run: R`const seen = () => $$('input').filter(x => x.getClientRects().length)[0], go = i => click($$('button')[i]); await type(seen(), 'قديم'); await go(2); await go(0); await type(seen(), 'جديد'); await go(1); await go(0); return seen().value === 'جديد'` },
                  { say: R`شاشة تانية زيها بتبدأ فاضية (إلا لو بتحفظ في [[localStorage]])`, run: R`const seen = r => [...r.querySelectorAll('input')].find(x => x.getClientRects().length); if (!seen(document)) return false; await type(seen(document), 'التكييف'); if (localStorage.length) return true; const b = await render('App'); return seen(b).value === ''` },
                  { say: R`والعنوان جنب الخانة هو اسم الفرع المفتوح`, run: R`const seen = () => $$('label').find(x => x.getClientRects().length); for (const [i, name] of [[0, 'النخيل'], [1, 'ورد'], [2, 'خطوة']]) { await click($$('button')[i]); if (!seen().textContent.includes(name)) return false } return true` }
                ],
                bad: [
                  { why: "شال الـ key: ملحوظة واحدة للتلاتة", code: R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
function Note({ branch }) {
  const [text, setText] = useState('')
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return <main>{branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}<Note branch={branch} /></main>
}` },
                  { why: "كل حفظ بيمسح ملحوظات باقي الفروع", code: R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [notes, setNotes] = useState({})
  return <main>{branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}<p><label>ملحوظة {branch}: <input value={notes[branch] ?? ''} onChange={e => setNotes({ [branch]: e.target.value })} /></label></p></main>
}` },
                  { why: "خانات كتير باينة مع بعض", code: R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
function Note({ branch }) {
  const [text, setText] = useState('')
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  return <main>{branches.map(name => <button key={name}>{name}</button>)}{branches.map(name => <Note key={name} branch={name} />)}</main>
}` },
                  { why: "الملحوظات في object برّه الـ component: شاشتين مع بعض بيكتبوا في نفس الملحوظات", code: R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة'], saved = {}
function Note({ branch }) {
  const [text, setText] = useState(saved[branch] ?? '')
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => { saved[branch] = e.target.value; setText(e.target.value) }} /></label></p>
}
export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return <main>{branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}<Note key={branch} branch={branch} /></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
function Note({ branch }) {
  const [text, setText] = useState('')
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}
export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return <main>{branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}{branches.map(name => <div key={name} hidden={name !== branch}><Note branch={name} /></div>)}</main>
}`, R`import { useState } from 'react'
const branches = ['النخيل', 'ورد', 'خطوة']
function Note({ branch }) {
  const [notes, setNotes] = useState({})
  return <p><label>ملحوظة {branch}: <input value={notes[branch] ?? ''} onChange={e => setNotes(old => ({ ...old, [branch]: e.target.value }))} /></label></p>
}
export default function App() {
  const [branch, setBranch] = useState('النخيل')
  return <main>{branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}<Note branch={branch} /></main>
}`] },
              sol: R`~~~react 230 App.jsx
import { useState } from 'react'

const branches = ['النخيل', 'ورد', 'خطوة']

function Note({ branch, text, onText }) {
  return <p><label>ملحوظة {branch}: <input value={text} onChange={e => onText(e.target.value)} /></label></p>
}

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [notes, setNotes] = useState({})
  return (
    <main>
      {branches.map(name => <button key={name} onClick={() => setBranch(name)}>{name}</button>)}
      <Note
        key={branch}
        branch={branch}
        text={notes[branch] ?? ''}
        onText={text => setNotes({ ...notes, [branch]: text })}
      />
    </main>
  )
}
~~~

- الكلام عايش في [[App]]، و [[App]] مبيتشالش. [[Note]] تروح وتيجي براحتها.
- **[[setNotes({ [branch]: text })]]** من غير [[...notes]] بيمسح ملحوظات الفروع التانية.
- **[[?? '']]:** أول مرة مفيش مفتاح للفرع، والخانة عايزة نص مش [[undefined]].
- ليه الـ [[key]] لسه موجود؟ النص مبقاش محتاجه. بس أول ما [[Note]] ياخد state تانية (محرر مفتوح مثلًا) هتختلط بين الفروع من غيره.` }
          ],
          sol: R`من غير [[key]] الكلام بيفضل والاسم بس يتغير: نفس المكان ونفس النوع. ولما رجّعته ورجعت للنخيل لقيت الخانة فاضية: [[Note]] القديمة اتشالت من الشجرة بذاكرتها. الحل في قسم ٥.`,
          ref: [{ t: "React: Preserving and Resetting State", url: "https://react.dev/learn/preserving-and-resetting-state" }, { t: "React: static-components", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components" }, { t: "React: component-hook-factories", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/component-hook-factories" }]
        }
      ]
    }
]);
