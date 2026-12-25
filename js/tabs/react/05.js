// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "تصميم الـ state: أقل حاجة، وفي المكان الصح",
      l: 1,
      n: "هتاخد تصميم وتقسّمه، وتطلّع أقل state، وتحط كل واحدة عند صاحبها، وتبني من ده لعبة وصفحة كاملة.",
      pre: [{ to: "react/useState", why: R`القيمة اللي الشاشة بتترسم منها` }, { to: "react/immutable updates", why: R`نسخة جديدة مع كل تعديل` }, { to: "react/controlled input", why: R`خانة قيمتها في الـ state` }],
      goal: [
        R`تلاقي أقرب أب محتاج القيمة، وتنقلها عنده من غير ما الشاشة تتغير.`,
        R`تبص على أي [[useState]] وتقول: أصل ولا نسخة هتتأخر؟`,
        R`تكتب undo كامل برقم و array.`,
        R`تطلع من صورة تصميم لصفحة شغالة في ٥ خطوات، كل واحدة ليها commit.`,
        R`تختار شكل بيانات يخلّي الحالات الغلط متتكتبش أصلًا.`
      ],
      projects: [
        { lvl: "صغير", dir: "currency-box", t: R`محوّل عملات: تكتب في أي خانة، وتختار أي عملتين`,
          what: R`خانتين، وجنب كل واحدة قايمة عملات، وبينهم زرار «بدّل العملتين». اكتب في أي خانة والتانية بتتحسب، وغيّر أي عملة واللي كتبته انت يفضل. الأرقام العربي مقبولة، والكلام بيطلّع رسالة. من درس «lifting state up».`,
          done: R`10 دولار = 500 جنيه. وكتبت 1000.5 في التانية فالأولى بقت 20.01. وغيّرت الجنيه ليورو: 1000.5 مكانها، والأولى 1100.55. و«بدّل» مرتين رجّعت كل حاجة.`,
          sol: R`~~~react 460 App.tsx
import { useState } from 'react'
import './App.css'

// أسعار متألّفة: الواحد بكام جنيه
const currencies = [
  { id: 'egp', name: 'جنيه', rate: 1 },
  { id: 'usd', name: 'دولار', rate: 50 },
  { id: 'eur', name: 'يورو', rate: 55 },
  { id: 'sar', name: 'ريال', rate: 13.5 },
]

function toNumber(text: string) {
  const clean = text
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace('٫', '.')
    .trim()
  return /^\d+\.?\d*$|^\.\d+$/.test(clean) ? Number(clean) : null
}

function convert(text: string, fromId: string, toId: string) {
  const amount = toNumber(text)
  if (amount === null) return ''
  const rate = (id: string) => currencies.find((c) => c.id === id)!.rate
  return String(Math.round(((amount * rate(fromId)) / rate(toId)) * 100) / 100)
}

type MoneyFieldProps = {
  label: string
  text: string
  currencyId: string
  isWrong: boolean
  onTextChange: (text: string) => void
  onCurrencyChange: (id: string) => void
}

function MoneyField({ label, text, currencyId, isWrong, onTextChange, onCurrencyChange }: MoneyFieldProps) {
  return (
    <div className="money">
      <label htmlFor={label}>{label}</label>
      <input
        id={label}
        inputMode="decimal"
        maxLength={12}
        value={text}
        aria-invalid={isWrong}
        onChange={(e) => onTextChange(e.target.value)}
      />
      <select aria-label={'عملة ' + label} value={currencyId} onChange={(e) => onCurrencyChange(e.target.value)}>
        {currencies.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default function App() {
  const [fromId, setFromId] = useState('usd')
  const [toId, setToId] = useState('egp')
  const [typed, setTyped] = useState({ side: 'from', text: '1' })

  const isFrom = typed.side === 'from'
  const isWrong = typed.text.trim() !== '' && toNumber(typed.text) === null

  return (
    <main className="page">
      <h1>محوّل العملات</h1>
      <p className="note">اكتب في أنهي خانة. الأسعار هنا متألّفة.</p>
      <MoneyField
        label="معاك"
        text={isFrom ? typed.text : convert(typed.text, toId, fromId)}
        currencyId={fromId}
        isWrong={isFrom && isWrong}
        onTextChange={(text) => setTyped({ side: 'from', text })}
        onCurrencyChange={setFromId}
      />
      <button
        className="button swap"
        onClick={() => {
          setFromId(toId)
          setToId(fromId)
        }}
      >
        بدّل العملتين
      </button>
      <MoneyField
        label="تاخد"
        text={isFrom ? convert(typed.text, fromId, toId) : typed.text}
        currencyId={toId}
        isWrong={!isFrom && isWrong}
        onTextChange={(text) => setTyped({ side: 'to', text })}
        onCurrencyChange={setToId}
      />
      {isWrong && (
        <p className="error" role="alert">
          اكتب رقم، زي 12.5
        </p>
      )}
    </main>
  )
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 460px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 4px; }
.page input, .page select, .page textarea, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.note { color: #47606a; margin: 0 0 18px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.money { display: grid; grid-template-columns: 2fr 1fr; gap: 6px 10px; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; background: #fffdf8; padding: 16px; }
.money label { grid-column: 1 / -1; font-weight: 700; }
.money input, .money select { min-width: 0; border: 1px solid #b9a77f; border-radius: 8px; background: #fff; padding: 8px 12px; }
.money input { font-size: 24px; font-weight: 800; }
.money input[aria-invalid='true'] { border-color: #b3261e; }
.swap { display: block; margin: 12px auto; }
.error { color: #b3261e; font-weight: 700; margin: 10px 0 0; }
~~~

**ليه كده:**

- **٣ states: عملتين، و [[typed]].** [[typed]] فيها اللي اتكتب **وفين**. الخانة التانية مبتتخزنش، بتتحسب في كل رسمة.
- **[[side]] مش رفاهية.** غيّر عملة: أنهي رقم يفضل؟ اللي كتبه المستخدم. من غير [[side]] مش هتعرف مين فيهم.
- **الخانة اللي بتكتب فيها بتاخد نصك زي ما هو،** مش ناتج حساب. لو رجّعتلها رقم، «1.» هتبقى «1» والنقطة هتتاكل وانت بتكتب.
- **[[MoneyField]] واحدة مرتين،** ومفيهاش state. الفرق كله في الـ props.

**الغلطات اللي هتقابلك:** تعمل [[amountFrom]] و [[amountTo]] وتحدّث الاتنين في كل دالة: ٤ دوال، وأي واحدة تنساها بتكدب. وتقرّب الناتج وتخزّنه، وتحسب منه تاني: كل تبديلة بتضيّع شوية قروش. هنا «بدّل» مرتين بترجّع 1100.55 بالظبط، لأن الحساب دايمًا من اللي اتكتب.

**اتجرّب:** في Chrome على Vite (dev و build)، ومنها [[٢٫٥]] و [[abc]] و [[1.]] ونفس العملة في الناحيتين. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "صغير", dir: "bulk-pick", t: R`علّم على كذا حجز، والغيهم مرة واحدة`,
          what: R`٥ حجوزات، وجنب كل واحد علامة. بحث، وزرار «علّم الظاهرين»، وشريط تحت بيقول كام متعلّم وبكام، ومعاه «الغي المتعلّم». وبعد الإلغاء «رجّعهم». من درس «derived state»، وفكرة الرجوع من «لعبة tic-tac-toe».`,
          done: R`علّمت سلمى وكريم: «متعلّم 2، بـ 750 جنيه». بحثت عن «تنضيف» وعلّمت الظاهرين: 3 بـ 1200، منهم 1 مش ظاهرين. الغيت ورجّعتهم: الخمسة مكانهم.`,
          sol: R`~~~react 520 App.tsx
import { useState } from 'react'
import './App.css'

type Booking = { id: number; name: string; service: string; price: number }

const first: Booking[] = [
  { id: 41, name: 'سلمى', service: 'كشف', price: 300 },
  { id: 42, name: 'كريم', service: 'تنضيف', price: 450 },
  { id: 43, name: 'هبة', service: 'كشف', price: 300 },
  { id: 44, name: 'يوسف', service: 'أشعة', price: 200 },
  { id: 45, name: 'نور', service: 'تنضيف', price: 450 },
]

function simplify(text: string) {
  return text.replace(/[أإآ]/g, 'ا').trim()
}

export default function App() {
  const [list, setList] = useState(first)
  const [pickedIds, setPickedIds] = useState<number[]>([])
  const [search, setSearch] = useState('')
  const [before, setBefore] = useState<Booking[] | null>(null)

  const shown = list.filter((b) => simplify(b.name + ' ' + b.service).includes(simplify(search)))
  const picked = list.filter((b) => pickedIds.includes(b.id))
  const total = picked.reduce((sum, b) => sum + b.price, 0)
  const isAllPicked = shown.length > 0 && shown.every((b) => pickedIds.includes(b.id))
  const hiddenCount = picked.filter((b) => !shown.includes(b)).length

  function handlePick(id: number) {
    setPickedIds(pickedIds.includes(id) ? pickedIds.filter((x) => x !== id) : [...pickedIds, id])
  }

  function handlePickShown() {
    const shownIds = shown.map((b) => b.id)
    const rest = pickedIds.filter((id) => !shownIds.includes(id))
    setPickedIds(isAllPicked ? rest : [...rest, ...shownIds])
  }

  function handleCancel() {
    setBefore(list)
    setList(list.filter((b) => !pickedIds.includes(b.id)))
    setPickedIds([])
  }

  function handleRestore() {
    if (before) setList(before)
    setBefore(null)
  }

  return (
    <main className="page">
      <h1>حجوزات بكرة</h1>
      <p className="note">علّم على كذا حجز، والغيهم مرة واحدة.</p>
      <div className="tools">
        <input aria-label="بحث" placeholder="اسم أو خدمة" value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="button" disabled={shown.length === 0} onClick={(e) => e.detail < 2 && handlePickShown()}>
          {isAllPicked ? 'شيل العلامة عن' : 'علّم'} الظاهرين ({shown.length})
        </button>
      </div>

      {shown.length === 0 && <p className="note">{list.length === 0 ? 'مفيش حجوزات.' : 'مفيش حجز بالكلام ده.'}</p>}
      <ul className="list">
        {shown.map((b) => (
          <li key={b.id}>
            <label>
              <input type="checkbox" checked={pickedIds.includes(b.id)} onChange={() => handlePick(b.id)} />
              <span>
                {b.name} <small>{b.service}</small>
              </span>
              <b>{b.price}</b>
            </label>
          </li>
        ))}
      </ul>

      <div className="bar">
        <p role="status">
          {before && picked.length === 0
            ? 'اتلغى ' + (before.length - list.length)
            : 'متعلّم ' + picked.length + '، بـ ' + total + ' جنيه'}
          {hiddenCount > 0 && '، منهم ' + hiddenCount + ' مش ظاهرين'}
        </p>
        {before && picked.length === 0 ? (
          <button className="button" onClick={(e) => e.detail < 2 && handleRestore()}>
            رجّعهم
          </button>
        ) : (
          <button className="button strong" disabled={picked.length === 0} onClick={handleCancel}>
            الغي المتعلّم
          </button>
        )}
      </div>
    </main>
  )
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 4px; }
.page input, .page select, .page textarea, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.note { color: #47606a; margin: 0 0 18px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.tools { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.tools input { flex: 1; min-width: min(200px, 100%); border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 12px; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.list label { display: flex; gap: 12px; align-items: center; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 12px; padding: 10px 14px; cursor: pointer; }
.list label:has(:checked) { background: #fdf3da; border-color: #ffc247; }
.list input { flex: none; width: 20px; height: 20px; accent-color: #17323a; }
.list span { flex: 1; min-width: 0; }
.list small { display: block; color: #47606a; font-size: 14px; }
.bar { display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; justify-content: space-between; margin-top: 14px; padding: 12px 16px; border-radius: 0 0 30px 0; background: #17323a; color: #fff8e8; }
.bar p { margin: 0; }
.page .bar .button { color: #17323a; }
~~~

~~~text مين state، ومين محسوب
list          state     الحجوزات
pickedIds     state     أرقام المتعلّم بس، مش الحجوزات نفسها
search        state     كلام البحث
before        state     القايمة قبل آخر إلغاء، أو null
shown         محسوبة    list بعد البحث
picked        محسوبة    اللي رقمه في pickedIds
total         محسوبة    مجموع picked
isAllPicked   محسوبة    كل الظاهر متعلّم؟
hiddenCount   محسوبة    متعلّم ومش ظاهر
~~~

**ليه كده:**

- **البحث مبيلمسش العلامات.** وعشان محدش يلغي حاجة مش شايفها، الشريط بيقول «منهم 1 مش ظاهرين». الرقم ده خطر حقيقي في أي شاشة فيها بحث واختيار.
- **«رجّعهم» سطر:** [[setList(before)]]. الإلغاء عمل array جديدة، فالقديمة لسه سليمة. نفس اللي حصل في اللعبة.
- **الزرار بيغيّر كلامه من [[isAllPicked]]،** مش من state اسمها [[allPicked]] محدش هيفتكر يرجّعها لما تشيل علامة.

**الغلطات اللي هتقابلك:** تحط [[isPicked]] جوه كل حجز. هتشتغل، بس العلامة مش معلومة عن الحجز، ولو بعته للسيرفر هتروح معاه. وتلغي [[shown]] بدل المتعلّم. ودبل كليك على «الغي المتعلّم»: «رجّعهم» بيظهر في نفس المكان، فالدوسة التانية كانت بترجّع كل حاجة. أي زرار بيظهر تحت الماوس محتاج [[e.detail < 2]].

**اتجرّب:** في Chrome (dev و build)، ومنها دبل كليك على «الغي» والقايمة طولها ثابت: مرة واحدة. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "متوسط", dir: "booking-details", t: R`قايمة حجوزات، وتفاصيل جنبها بتعدّل فيها`,
          what: R`قايمة على جنب، وتفاصيل الحجز المفتوح على الجنب التاني: الاسم والخدمة وملحوظة و«دفع» و«الغي» و«اللي بعده». أي حرف في التفاصيل بيبان في القايمة وانت بتكتب. وفيه بحث. قبل الكود اكتب: كام state، ومين صاحبها؟ من دروس «derived state» و«lifting state up».`,
          done: R`غيّرت «كريم» لـ «كريم سعيد»: القايمة وعنوان التفاصيل مع بعض. و«دفع» نقّصت عدد اللي مدفعوش. ولغيت المفتوح فاتفتح اللي بعده. وبحثت عن حاجة تانية: التفاصيل لسه مفتوحة، ومكتوب إنه مش ظاهر.`,
          sol: R`~~~react 640 App.tsx
import { useState } from 'react'
import BookingDetails from './BookingDetails'
import BookingList from './BookingList'
import { firstBookings, type Booking } from './bookings'
import './App.css'

function simplify(text: string) {
  return text.replace(/[أإآ]/g, 'ا').trim()
}

export default function App() {
  const [bookings, setBookings] = useState(firstBookings)
  const [openId, setOpenId] = useState<number | null>(null)
  const [search, setSearch] = useState('')

  const shown = bookings.filter((b) => simplify(b.name + ' ' + b.service).includes(simplify(search)))
  const open = bookings.find((b) => b.id === openId)
  const place = shown.findIndex((b) => b.id === openId)

  function handleChange(changes: Partial<Booking>) {
    setBookings(bookings.map((b) => (b.id === openId ? { ...b, ...changes } : b)))
  }

  function handleRemove() {
    const next = shown[place + 1] ?? shown[place - 1]
    setBookings(bookings.filter((b) => b.id !== openId))
    setOpenId(next?.id ?? null)
  }

  return (
    <main className="page">
      <h1>حجوزات النهارده</h1>
      <p className="note">عدّل في التفاصيل، وبص على القايمة.</p>
      <div className="split">
        <section className="side" aria-label="القايمة">
          <input
            aria-label="بحث"
            placeholder="اسم أو خدمة"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <BookingList bookings={shown} openId={openId} onOpen={setOpenId} />
        </section>
        {open ? (
          <BookingDetails
            booking={open}
            isHidden={place === -1}
            nextId={shown[place + 1]?.id}
            previousId={shown[place - 1]?.id}
            onOpen={setOpenId}
            onChange={handleChange}
            onRemove={handleRemove}
          />
        ) : (
          <p className="empty">اختار حجز من القايمة.</p>
        )}
      </div>
    </main>
  )
}
//// bookings.ts
export type Booking = { id: number; name: string; service: string; time: string; note: string; isPaid: boolean }

export const services = ['كشف', 'تنضيف', 'أشعة']

export const firstBookings: Booking[] = [
  { id: 1, name: 'سلمى', service: 'كشف', time: '5:00', note: '', isPaid: true },
  { id: 2, name: 'كريم', service: 'تنضيف', time: '5:30', note: 'أول زيارة', isPaid: false },
  { id: 3, name: 'هبة', service: 'أشعة', time: '6:15', note: '', isPaid: false },
  { id: 4, name: 'يوسف', service: 'كشف', time: '7:00', note: 'هيتأخر شوية', isPaid: false },
]
//// BookingList.tsx
import type { Booking } from './bookings'

type BookingListProps = { bookings: Booking[]; openId: number | null; onOpen: (id: number) => void }

export default function BookingList({ bookings, openId, onOpen }: BookingListProps) {
  if (bookings.length === 0) return <p className="empty">مفيش حجوزات هنا.</p>

  const unpaid = bookings.filter((b) => !b.isPaid).length
  return (
    <>
      <ul>
        {bookings.map((b) => (
          <li key={b.id}>
            <button className="row" aria-pressed={b.id === openId} onClick={() => onOpen(b.id)}>
              <strong>{b.name.trim() || 'من غير اسم'}</strong>
              <span>{b.time}</span>
              <small>
                {b.service}
                {!b.isPaid && '، لسه مدفعش'}
              </small>
            </button>
          </li>
        ))}
      </ul>
      <p role="status">
        الظاهر: {bookings.length}، لسه مدفعوش: {unpaid}
      </p>
    </>
  )
}
//// BookingDetails.tsx
import { services, type Booking } from './bookings'

type BookingDetailsProps = {
  booking: Booking
  isHidden: boolean
  nextId: number | undefined
  previousId: number | undefined
  onOpen: (id: number) => void
  onChange: (changes: Partial<Booking>) => void
  onRemove: () => void
}

export default function BookingDetails(props: BookingDetailsProps) {
  const { booking, isHidden, nextId, previousId, onOpen, onChange, onRemove } = props

  return (
    <section className="details" aria-label="التفاصيل">
      <h2>
        {booking.name.trim() || 'من غير اسم'}، {booking.time}
      </h2>
      {isHidden && <p className="hint">مش ظاهر في القايمة بسبب البحث.</p>}
      <label>
        الاسم
        <input value={booking.name} onChange={(e) => onChange({ name: e.target.value })} />
      </label>
      <label>
        الخدمة
        <select value={booking.service} onChange={(e) => onChange({ service: e.target.value })}>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        ملحوظة
        <textarea rows={2} value={booking.note} onChange={(e) => onChange({ note: e.target.value })} />
      </label>
      <div className="actions">
        <button className="button strong" onClick={() => onChange({ isPaid: !booking.isPaid })}>
          {booking.isPaid ? 'رجّعه «مدفعش»' : 'دفع'}
        </button>
        <button className="button" onClick={(e) => e.detail < 2 && onRemove()}>
          الغي الحجز
        </button>
        <button
          className="button"
          disabled={previousId === undefined}
          onClick={() => previousId !== undefined && onOpen(previousId)}
        >
          اللي قبله
        </button>
        <button
          className="button"
          disabled={nextId === undefined}
          onClick={() => nextId !== undefined && onOpen(nextId)}
        >
          اللي بعده
        </button>
      </div>
    </section>
  )
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 860px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 4px; }
.page input, .page select, .page textarea, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.note { color: #47606a; margin: 0 0 18px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.split { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 20px; align-items: start; }
.side, .details { display: grid; gap: 10px; align-content: start; min-width: 0; }
.page input, .page select, .page textarea { width: 100%; border: 1px solid #b9a77f; border-radius: 8px; background: #fff; padding: 8px 12px; }
.side ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.row { width: 100%; display: grid; gap: 0 12px; grid-template-columns: 1fr auto; text-align: start; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 12px; padding: 10px 14px; cursor: pointer; }
.row small { grid-column: 1 / -1; color: #47606a; font-size: 14px; }
.row[aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #ffd479; }
.row[aria-pressed='true'] small { color: #c9d6d3; }
.details { background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 18px; }
.details h2 { margin: 0; font-size: 20px; }
.details label { display: grid; gap: 4px; font-weight: 700; }
.details label > * { font-weight: 400; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
.empty { margin: 0; text-align: center; border: 1px dashed #b9a77f; border-radius: 12px; padding: 24px; }
.hint { margin: 0; background: #fdf3da; border-radius: 8px; padding: 6px 12px; }
~~~

~~~text الشجرة
App               bookings، openId، search
├── BookingList       مفيش state. العدد محسوب
└── BookingDetails    مفيش state. بياخد حجز، وبيبعت [اللي اتغير]
~~~

**ليه كده:**

- **[[openId]] مش [[openBooking]].** الحجز المفتوح بييجي بـ [[find]] من نفس القايمة، فكل حرف بيوصل للاتنين في نفس الرسمة.
- **[[onChange({ name })]]** دالة واحدة لكل الخانات: التفاصيل بتقول إيه اللي اتغير، و [[App]] عارف في أنهي حجز. ونوعها [[Partial<Booking>]]: object فيه بعض خانات الحجز، مش لازم كلها.
- **«اللي بعده» من القايمة الظاهرة،** لأن ده اللي المستخدم شايفه. [[place]] بتتحسب، ولو -1 يبقى المفتوح متفلتر، والتفاصيل بتقول كده بدل ما تتقفل وانت بتكتب.
- **الإلغاء بيختار الجار الأول،** وبعدها يشيل. لو شلت الأول هتدوّر على جار واحد مش موجود.

**الغلطات اللي هتقابلك:** نسخة من الحجز جوه التفاصيل بـ [[useState(booking)]]. دي بتنفع لو فيه زرار «احفظ»، ومعاها [[key={booking.id}]]. هنا التعديل فوري، فالنسخة هتخليهم يختلفوا. وتسيب الصف فاضي لما الاسم يتمسح: من هنا «من غير اسم».

**اتجرّب:** في Chrome (dev و build): التعديل والبحث وإلغاء الكل واحد واحد، ودبل كليك على «الغي» بيشيل واحد. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "متوسط", dir: "service-tree", t: R`أقسام جوه أقسام: زوّد وشيل في أي عمق`,
          what: R`شجرة خدمات: كل قسم ممكن يبقى تحته أقسام وخدمات. جنب كل واحد: عدد اللي تحته، و«زوّد»، و«شيل»، وسهم يقفل ويفتح. والشيل بياخد كل اللي تحته من الشاشة ومن الذاكرة. من درس «derived state»، قسم «شجرة جوه شجرة».`,
          done: R`البداية 8 محفوظين. شيلت «علاج» بقوا 5. زوّدت «كشف أول» تحت «كشف» بقوا 6، وعدد «أسنان» بقى 2. وقفلت «أسنان» فاللي تحته اختفى والعدد زي ما هو.`,
          sol: R`~~~react 520 App.tsx
import { useState } from 'react'
import TreeItem from './TreeItem'
import { addChild, firstTree, removeNode, rootId } from './tree'
import './App.css'

export default function App() {
  const [tree, setTree] = useState(firstTree)

  return (
    <main className="page">
      <h1>خدمات وأقسام</h1>
      <p className="note">قسم جوه قسم، لأي عمق. الشيل بياخد كل اللي تحته.</p>
      <ul className="tree">
        <TreeItem
          id={rootId}
          tree={tree}
          onAdd={(parentId, name) => setTree(addChild(tree, parentId, name))}
          onRemove={(id) => setTree(removeNode(tree, id))}
        />
      </ul>
      <p className="saved" role="status">
        محفوظ: {Object.keys(tree).length}
      </p>
    </main>
  )
}
//// tree.ts
export type TreeNode = { id: string; name: string; childIds: string[] }
export type Tree = Record<string, TreeNode>

export const rootId = 'root'

export const firstTree: Tree = {
  root: { id: 'root', name: 'خدمات الفرع', childIds: ['dental', 'salon'] },
  dental: { id: 'dental', name: 'أسنان', childIds: ['check', 'care'] },
  check: { id: 'check', name: 'كشف', childIds: [] },
  care: { id: 'care', name: 'علاج', childIds: ['clean', 'fill'] },
  clean: { id: 'clean', name: 'تنضيف', childIds: [] },
  fill: { id: 'fill', name: 'حشو', childIds: [] },
  salon: { id: 'salon', name: 'صالون', childIds: ['cut'] },
  cut: { id: 'cut', name: 'قص', childIds: [] },
}

// العنصر وكل اللي تحته، في أي عمق
export function familyOf(tree: Tree, id: string): string[] {
  return [id, ...tree[id].childIds.flatMap((childId) => familyOf(tree, childId))]
}

export function addChild(tree: Tree, parentId: string, name: string): Tree {
  const id = crypto.randomUUID()
  const parent = tree[parentId]
  return {
    ...tree,
    [id]: { id, name, childIds: [] },
    [parentId]: { ...parent, childIds: [...parent.childIds, id] },
  }
}

export function removeNode(tree: Tree, id: string): Tree {
  const next = { ...tree }
  for (const goneId of familyOf(tree, id)) delete next[goneId]
  const parent = Object.values(next).find((node) => node.childIds.includes(id))
  if (parent) next[parent.id] = { ...parent, childIds: parent.childIds.filter((childId) => childId !== id) }
  return next
}
//// TreeItem.tsx
import { useState, type SubmitEvent } from 'react'
import { familyOf, rootId, type Tree } from './tree'

type TreeItemProps = {
  id: string
  tree: Tree
  onAdd: (parentId: string, name: string) => void
  onRemove: (id: string) => void
}

export default function TreeItem({ id, tree, onAdd, onRemove }: TreeItemProps) {
  const [isOpen, setIsOpen] = useState(true)
  const [draft, setDraft] = useState<string | null>(null)
  const { name, childIds } = tree[id]
  const under = familyOf(tree, id).length - 1

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    if (draft === null || draft.trim() === '') return
    onAdd(id, draft.trim())
    setDraft(null)
    setIsOpen(true)
  }

  return (
    <li>
      <div className="node">
        {under > 0 && (
          <button
            className="toggle"
            aria-expanded={isOpen}
            aria-label={(isOpen ? 'اقفل ' : 'افتح ') + name}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? '▾' : '◂'}
          </button>
        )}
        <strong>
          {name} {under > 0 && <small>({under})</small>}
        </strong>
        <button
          className="button"
          aria-label={'زوّد تحت ' + name}
          onClick={(e) => e.detail < 2 && setDraft(draft === null ? '' : null)}
        >
          زوّد
        </button>
        {id !== rootId && (
          <button className="button" aria-label={'شيل ' + name} onClick={(e) => e.detail < 2 && onRemove(id)}>
            شيل
          </button>
        )}
      </div>
      {draft !== null && (
        <form className="add" onSubmit={handleSubmit}>
          <input
            aria-label={'اسم جديد تحت ' + name}
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button className="button strong" disabled={draft.trim() === ''}>
            احفظ
          </button>
        </form>
      )}
      {childIds.length > 0 && (
        <ul hidden={!isOpen}>
          {childIds.map((childId) => (
            <TreeItem key={childId} id={childId} tree={tree} onAdd={onAdd} onRemove={onRemove} />
          ))}
        </ul>
      )}
    </li>
  )
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 4px; }
.page input, .page select, .page textarea, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.note { color: #47606a; margin: 0 0 18px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.tree, .tree ul { list-style: none; margin: 0; padding: 0; }
.tree ul { margin-inline-start: 14px; padding-inline-start: 14px; border-inline-start: 2px solid #e6dcc8; }
.node { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; padding: 6px 0; }
.node strong { flex: 1; min-width: 110px; }
.node small { color: #47606a; font-weight: 400; font-size: 14px; }
.node .button { padding: 2px 10px; }
.toggle { border: 0; background: none; width: 28px; cursor: pointer; }
.add { display: flex; flex-wrap: wrap; gap: 8px; padding: 6px 0; }
.add input { flex: 1; min-width: min(150px, 100%); border: 1px solid #b9a77f; border-radius: 8px; padding: 6px 12px; }
.saved { margin: 18px 0 0; background: #fdf3da; border-radius: 8px; padding: 8px 14px; }
~~~

**ليه كده:**

- **الشجرة متسطّحة:** object بمفتاح لكل id، وكل واحد عارف أرقام أولاده. فالإضافة بتلمس الأب بس، مهما كان العمق.
- **[[familyOf]] بتخدم مرتين:** العدد جنب الاسم، والشيل. دالة بتنادي نفسها على كل ابن، و [[flatMap]] بتلم الردود في array واحدة.
- **الدوال التلاتة برّه React،** في [[tree.ts]]: بتاخد شجرة وترجّع شجرة. تقدر تختبرهم من غير شاشة.
- **«مفتوح ولا مقفول» جوه [[TreeItem]]:** محدش غيره محتاجها. والأولاد [[hidden]] مش متشالين، فلو قفلت الأب وفتحته، اللي جواه بيرجع زي ما سبته.

**الغلطات اللي هتقابلك:** تشيل العنصر من عند أبوه وتنسى اللي تحته: الشاشة صح و«محفوظ» بيزيد طول اليوم. وتقفل «زوّد» على قسم مقفول فالجديد ميبانش: من هنا [[setIsOpen(true)]]. ودبل كليك على «احفظ»: الفورم بيختفي، وزرار «شيل» بتاع الجديد بييجي مكانه، فالدوسة التانية كانت بتمسحه. مسكناها في التجربة، والحل [[e.detail < 2]]. ونفس السطر على «زوّد»، وإلا الدوسة التانية بتقفل الفورم اللي الأولى فتحته.

**اتجرّب:** في Chrome (dev و build)، واسم من ٤٠ حرف. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: شاشة حجز من تصميم، والحجز بيوصل للاستقبال`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. حجز الموقع كان بيضيع: الطوابير جوه شاشة الاستقبال، والموقع مش شايفها. هتعمل حاجتين. الأولى: الطوابير تطلع لـ [[App]]، فالحجز يوصل للاستقبال، والتذكرة تعد لوحدها وهما بينادوا. والتانية: شاشة الحجز من التصميم اللي تحت، بخطوات «Thinking in React»: فروع ببحث وعدد المستنيين ووقت الانتظار. و commit لكل خطوة. من كل دروس الوحدة.`,
          done: R`[[npm run check]] بيعدّي. حجزت في النخيل برقم 27: شاشة الاستقبال فيها «عيادة النخيل (4)»، وآخر صف منى. نادوا اتنين، ورجعت للموقع: قدّامك 2 من غير ما تعمل حاجة. واختيار الفرع من القايمة بيغيّر الخانة، والعكس. و [[git log --oneline]] فيه ٤ سطور جديدة.`,
          ext: R`زوّد ترتيب «الأسرع الأول» للفروع: هتحتاج state؟ وعند مين؟ أو خلّي الاستقبال يبعت «دورك قرّب»، والتذكرة تنبّه. أو خلّي «فاضل 6 مواعيد» في كارت الفرع ينقص مع كل حجز: مين صاحب الرقم ده دلوقتي؟`,
          sol: R`**التصميم، وهو شغال.** انزل لـ«احجز دورك»: اختار فرع من القايمة، وبعدها من الخانة، واحجز (أول محاولة بتفشل عن قصد). وبعدها افتح شاشة الاستقبال ونادي:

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
      <button className="button" aria-pressed={hasArrived} onClick={onArrive}>
        وصل
      </button>
      <button className="button" disabled={!canDelay} onClick={(e) => e.detail < 2 && onDelay()}>
        أجّل
      </button>
      <button className="button" onClick={(e) => e.detail < 2 && setDraft(patient)}>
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
import { cleanPhone, emptyDraft, findErrors, focusField, type Draft, type Status } from '../booking'
import { aheadOf, type DeskData } from '../queue'
import { sendBooking } from '../server'
import BookingPanel from './BookingPanel'
import BranchPicker from './BranchPicker'
import VisitSummary from './VisitSummary'

type BookVisitProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
}

export default function BookVisit({ desks, onDeskChange }: BookVisitProps) {
  const [draft, setDraft] = useState(emptyDraft)
  const [hasTried, setHasTried] = useState(false)
  const [status, setStatus] = useState<Status>('typing')
  const [booked, setBooked] = useState<{ number: number; day: number } | null>(null)

  const desk = desks[draft.branchId]
  const answer = booked && { number: booked.number, ahead: aheadOf(desk, booked.day, booked.number) }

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
      const { number, day } = await sendBooking(draft)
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
    <div className="book">
      <BranchPicker
        desks={desks}
        selectedId={draft.branchId}
        isLocked={status === 'sending' || booked !== null}
        onSelect={(branchId) => branchId !== draft.branchId && handleChange({ branchId, service: '' })}
      />
      <div>
        {!booked && <VisitSummary desk={desk} />}
        <BookingPanel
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
~~~

## قبل الخطوات: البيانات في إيد مين؟

الشاشة الجديدة محتاجة الطوابير، والاستقبال محتاجها. أقرب أب للاتنين [[App]].

~~~text الـ state قبل وبعد
Desk        queue, nextNumber, current, filter, startedAt   ←   filter, startedAt
Reception   openId, days                                     ←   openId
App         page                                             ←   page, desks
BookVisit   draft, hasTried, status, answer                  ←   draft, hasTried, status, booked
~~~

[[filter]] فضل مكانه: محدش برّه [[Desk]] بيسأل عنه. و [[days]] راحت خالص: كل طابور بقى شايل رقم يومه.

## خطوات التصميم على الشاشة دي

~~~text الشجرة
BookVisit             draft, status, booked
├── BranchPicker      search, onlyOpen
│   └── BranchOption
├── VisitSummary
└── BookingPanel      زي ما هو من الوحدة اللي فاتت
~~~

| المعلومة | state؟ | عند مين |
|---|---|---|
| كلام البحث، و«اللي فيه مكان بس» | آه | [[BranchPicker]]: القايمة بس محتاجاهم |
| الفرع المختار | آه، موجود: [[draft.branchId]] | [[BookVisit]]: القايمة والفورم والملخص |
| الفروع الظاهرة | لأ | تتحسب من البحث |
| قدّامك كام، ووقت الانتظار | لأ | من طابور الفرع |
| رقمك | آه | [[BookVisit]] |
| قدّامك كام **بعد** الحجز | لأ | مكان رقمك في الطابور دلوقتي |

الفرع بيتختار من مكانين، والـ state واحدة، فمفيش كود «ظبط ده مع ده».

## الـ commits الأربعة

**١. الطوابير في [[App]].** ملفات [[queue.ts]] و [[server.ts]] و [[booking.ts]] و [[App.tsx]] و [[Landing]] و [[Reception]] و [[Desk]] و [[BookingRow]] و [[BookingPanel]] و [[StatesPage]] و [[BookVisit]] زي ما هم تحت. ومن [[BookVisit]] شيل مؤقتًا [[<BranchPicker>]] و [[<VisitSummary>]] واستيرادهم. جرّب: حجز الموقع بيوصل للاستقبال.

~~~bash
npm run check
git add .
git commit -m "the queues live in App, a booking reaches the desk"
~~~

**٢. ثابت.** زوّد على [[data.ts]] و [[format.ts]] و [[App.css]]، واعمل [[BranchOption]] و [[VisitSummary]] زي ما هم تحت، و [[BranchPicker]] من غير ولا state:

~~~tsx src/components/BranchPicker.tsx (النسخة الثابتة)
import { branches } from '../data'
import { lineOf, type DeskData } from '../queue'
import BranchOption from './BranchOption'

type BranchPickerProps = {
  desks: Record<string, DeskData>
  selectedId: string
  isLocked: boolean
  onSelect: (id: string) => void
}

export default function BranchPicker({ desks, selectedId, isLocked, onSelect }: BranchPickerProps) {
  const shown = branches

  return (
    <fieldset className="picker" disabled={isLocked}>
      <legend>اختار فرع قريب</legend>
      <input type="search" aria-label="دوّر على فرع" placeholder="اسم، أو منطقة، أو تخصص" />
      <label>
        <input type="checkbox" /> اللي فيه مكان بس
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
~~~

وفي [[BookVisit]] مكان اللي شلته، بفرع مكتوب بالإيد:

~~~tsx في BookVisit
<BranchPicker desks={desks} selectedId="nakheel" isLocked={false} onSelect={() => {}} />
<VisitSummary desk={desks.nakheel} />
~~~

الشكل لازم يبقى التصميم بالظبط، ومفيش حاجة بتستجيب.

~~~bash
git add .
git commit -m "booking screen, static"
~~~

**٣. الـ state في مكانها، من غير [[onChange]].** في [[BranchPicker]] بدل [[const shown = branches]]:

~~~tsx في BranchPicker
const [search] = useState('ورد')
const [onlyOpen] = useState(false)

const shown = branches.filter((b) => {
  const isFound = simplify(b.name + ' ' + b.kind + ' ' + b.area).includes(simplify(search))
  return isFound && (!onlyOpen || b.booked < b.slots)
})
~~~

وللخانتين [[value={search}]] و [[checked={onlyOpen}]]، وفي [[BookVisit]]: [[selectedId={draft.branchId}]]. الصح دلوقتي: صالون ورد لوحده، والخانة واقفة.

~~~bash
git commit -am "search and filter live in the picker"
~~~

**٤. وصّل.** [[BranchPicker]] و [[BookVisit]] النهائيين.

~~~bash
npm run check
git commit -am "wire the booking screen"
~~~

## الملفات

~~~text dork/src
App.tsx                       الطوابير، ودالة بتغيّر طابور فرع
App.css                       سطور في الآخر
booking.ts                    ahead ممكن تبقى null
data.ts                       مدة كل خدمة
format.ts                     وقت الانتظار، وتبسيط البحث
queue.ts                      DeskData ودوال على الطابور
server.ts                     بيوزّع الأرقام، وعارف اليوم
components/BranchOption.tsx   جديد: فرع واحد
components/BranchPicker.tsx   جديد: البحث والقايمة
components/VisitSummary.tsx   جديد: قدّامك كام
components/BookVisit.tsx      بيحجز في الطابور الحقيقي
components/BookingPanel.tsx   حالة «خلص»
components/BookingRow.tsx     دبل كليك على «عدّل» و«احفظ»
components/Desk.tsx           بياخد الطابور props
components/Landing.tsx        بيعدّي الطوابير
components/Reception.tsx      أعداد الفروع
components/StatesPage.tsx     الحالة السادسة
~~~

~~~tsx src/App.tsx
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
~~~

~~~ts src/booking.ts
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

~~~tsx src/components/BookingRow.tsx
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
      <button className="button" aria-pressed={hasArrived} onClick={onArrive}>
        وصل
      </button>
      <button className="button" disabled={!canDelay} onClick={(e) => e.detail < 2 && onDelay()}>
        أجّل
      </button>
      <button className="button" onClick={(e) => e.detail < 2 && setDraft(patient)}>
        عدّل
      </button>
      <button className="button" onClick={(e) => e.detail < 2 && onCancel()}>
        الغي
      </button>
    </li>
  )
}
~~~

~~~tsx src/components/BookVisit.tsx
import { useState, type SubmitEvent } from 'react'
import { cleanPhone, emptyDraft, findErrors, focusField, type Draft, type Status } from '../booking'
import { aheadOf, type DeskData } from '../queue'
import { sendBooking } from '../server'
import BookingPanel from './BookingPanel'
import BranchPicker from './BranchPicker'
import VisitSummary from './VisitSummary'

type BookVisitProps = {
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
}

export default function BookVisit({ desks, onDeskChange }: BookVisitProps) {
  const [draft, setDraft] = useState(emptyDraft)
  const [hasTried, setHasTried] = useState(false)
  const [status, setStatus] = useState<Status>('typing')
  const [booked, setBooked] = useState<{ number: number; day: number } | null>(null)

  const desk = desks[draft.branchId]
  const answer = booked && { number: booked.number, ahead: aheadOf(desk, booked.day, booked.number) }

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
      const { number, day } = await sendBooking(draft)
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
    <div className="book">
      <BranchPicker
        desks={desks}
        selectedId={draft.branchId}
        isLocked={status === 'sending' || booked !== null}
        onSelect={(branchId) => branchId !== draft.branchId && handleChange({ branchId, service: '' })}
      />
      <div>
        {!booked && <VisitSummary desk={desk} />}
        <BookingPanel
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
  )
}
~~~

~~~tsx src/components/BranchOption.tsx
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
~~~

~~~tsx src/components/BranchPicker.tsx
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
~~~

~~~tsx src/components/Desk.tsx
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
~~~

~~~tsx src/components/Landing.tsx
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
~~~

~~~tsx src/components/Reception.tsx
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
~~~

~~~tsx src/components/VisitSummary.tsx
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

export const serviceMinutes: Record<string, number> = {
  كشف: 20,
  تنضيف: 30,
  متابعة: 10,
  'قص وتصفيف': 45,
  صبغة: 120,
  'جلسة علاج طبيعي': 50,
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
~~~

~~~ts src/queue.ts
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
~~~

~~~ts src/server.ts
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
~~~

وفي آخر [[src/App.css]] زوّد السطور دي، واللي فوقها زي ما هو:

~~~css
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
~~~

**ليه كده:**

- **[[onDeskChange(id, change)]] بتاخد دالة، مش طابور جديد.** الحجز بيوصل بعد [[await]]، ويمكن الاستقبال نادى واحد في الثانية دي. الدالة بتاخد آخر طابور. لو بعت array مبنية من [[desk.queue]] بتاعة وقت الضغطة، هترجّع اللي اتنادى تاني.
- **[[booked]] فيها رقمك ويومك بس.** «قدّامك 3» بتتحسب من الطابور في كل رسمة، وعشان كده بتعد لوحدها. الوحدة اللي فاتت كانت بتحفظ [[ahead]]، وكانت هتفضل 3 للأبد.
- **[[null]] مش [[0]].** 0 معناها «دورك»، و [[null]] معناها «رقمك مش في الطابور». من غير الفرق ده، حجز اتلغى كان هيقول «دورك دلوقتي».
- **[[day]] بييجي من السيرفر مع الرقم،** مش من [[desk.day]]. لو الاستقبال بدأ يوم جديد والحجز في السكة، [[desk]] بتاعة وقت الضغطة فيها اليوم القديم، والتذكرة كانت هتقول «مبقاش في الطابور» لواحد لسه رقم 1.
- **اليوم جوه الطابور:** بعد «يوم جديد» الأرقام بتبدأ من 1، فرقم 1 بتاع امبارح ممكن يلاقي واحد غيره. و [[Desk]] بياخد [[key={day}]]، فالفلتر ووقت البداية بيتصفّروا.
- **القايمة مقفولة وقت الإرسال وبعد الحجز.** من غيرها تقدر تغيّر الفرع والطلب في السكة، فالتذكرة تقول فرع والرقم من فرع تاني.
- **[[e.detail]] في [[BookingRow]]:** «عدّل» بيفتح فورم مكان الصف، و«سيبه» بييجي تحت الماوس. فالدبل كليك كان بيفتحه ويقفله.
- **[[Landing]] بيعدّي [[desks]] ومش بيستخدمها.** مستويين مقبولين. لما يبقوا خمسة، فيه حل اسمه context في وحدة «منطق مشترك».

**الغلطات اللي هتقابلك:** تسيب [[useState(firstQueue)]] جوه [[Desk]] وتبعتله الطابور prop: نسخة من أول رسمة، وحجوزات الموقع مبتظهرش. وتحسب رقم الحجز من طول الطابور: أول ما حد يتنادى، رقمين بيبقوا زي بعض.

~~~text اتقاس (Chrome، dev و build)
npm run check            0 مشاكل، 45 module، JavaScript 76 kB بعد gzip
كل commit من الأربعة     lint و tsc و build نضاف
حجز منى في النخيل        رقم 27، قدّامك 3، والاستقبال (4)
نادوا 24                 قدّامك 3 (اللي جوه بيتحسب)
نادوا 26                 قدّامك 2
نادوا 27                 دورك دلوقتي
نادوا اللي بعده          «رقم 27 مبقاش في الطابور»
دبل كليك على «احجز»      إرسال واحد
دبل كليك على «عدّل»      الفورم بيفضل مفتوح
يوم جديد والحجز بيتبعت   رقم 1، ودورك
«عياده» و «المعادى»      فرع، وفرعين
الـ Console              نضيف في السيناريو كله
عرض من 320 لـ 1536       مفيش scroll أفقي
~~~

**الناقص عن قصد:** «فاضل 6 مواعيد» في كارت الفرع لسه رقم ثابت من [[data.ts]]. والـ refresh بيرجّع كل حاجة لأولها. والسيرفر لسه وهمي.

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "big-xo", t: R`X و O على لوحة أكبر، والصف الفايز متعلّم`,
          what: R`لوحة 3×3 أو 5×5 أو 7×7. في الكبيرة اللي يجيب ٤ جنب بعض يكسب: صف أو عمود أو مايل. الصف الفايز بيتلوّن، وتحت اللوحة شريط بترجع بيه لأي حركة وتكمّل منها. قايمة الـ ٨ خطوط بتاعة الدرس مش هتنفع: هتلاقي الفايز إزاي؟ من درس «لعبة tic-tac-toe».`,
          done: R`كسبت بخط مايل في 5×5: الأربعة اتلوّنوا، والضغط بعدها مبيعملش حاجة. ورجّعت الشريط لحركة 4: اللون راح والدور على X. ولعبت من هناك: «حركة 5 من 5».`,
          ext: R`خلّي الكمبيوتر يلعب O: في الأول حركة عشوائية (في الـ handler، مش وقت الرسم)، وبعدها يقفل عليك لو فاضلك واحدة. واللوحة 3×3 ليها حل كامل: دوّر على minimax. أو سجّل النتيجة بين اتنين على كذا لعبة: فين الـ state دي، و [[Game]] بيتصفّر مع كل لوحة؟`,
          sol: R`نسخة نموذجية:

~~~react 700 App.tsx
import { useState } from 'react'
import Game from './Game'
import './App.css'

const boards = [
  { size: 3, need: 3 },
  { size: 5, need: 4 },
  { size: 7, need: 4 },
]

export default function App() {
  const [picked, setPicked] = useState(1)
  const { size, need } = boards[picked]

  return (
    <main className="page">
      <h1>X و O</h1>
      <p className="note">اللي يجيب {need} جنب بعض يكسب. تغيير اللوحة بيبدأ لعبة جديدة.</p>
      <div className="settings">
        {boards.map((b, i) => (
          <button key={b.size} className="button" aria-pressed={i === picked} onClick={() => setPicked(i)}>
            {b.size}×{b.size}
          </button>
        ))}
      </div>
      <Game key={size} size={size} need={need} />
    </main>
  )
}
//// Game.tsx
import { useState } from 'react'
import { getLine, type Cell } from './line'

export default function Game({ size, need }: { size: number; need: number }) {
  const [moves, setMoves] = useState<number[]>([])
  const [move, setMove] = useState(0)

  const squares: Cell[] = Array(size * size).fill(null)
  moves.slice(0, move).forEach((at, i) => (squares[at] = i % 2 === 0 ? 'X' : 'O'))
  const line = getLine(squares, size, need)
  const turn = move % 2 === 0 ? 'X' : 'O'

  let status = 'الدور على ' + turn
  if (line) status = 'كسب ' + squares[line[0]]
  else if (move === size * size) status = 'تعادل'

  function handlePlay(at: number) {
    if (line || squares[at]) return
    setMoves([...moves.slice(0, move), at])
    setMove(move + 1)
  }

  function handleRestart() {
    setMoves([])
    setMove(0)
  }

  return (
    <>
      <p className="status" role="status">
        {status}
      </p>
      <div className="board" style={{ gridTemplateColumns: 'repeat(' + size + ', minmax(0, 1fr))' }}>
        {squares.map((value, i) => (
          <button
            key={i}
            className={'square' + (value === 'O' ? ' o' : '') + (line?.includes(i) ? ' win' : '')}
            aria-label={'صف ' + (Math.floor(i / size) + 1) + '، عمود ' + ((i % size) + 1) + ': ' + (value ?? 'فاضي')}
            onClick={() => handlePlay(i)}
          >
            {value}
          </button>
        ))}
      </div>
      <label className="time">
        حركة {move} من {moves.length}
        <input type="range" min={0} max={moves.length} value={move} onChange={(e) => setMove(Number(e.target.value))} />
      </label>
      <button className="button" disabled={moves.length === 0} onClick={handleRestart}>
        لعبة جديدة
      </button>
    </>
  )
}
//// line.ts
export type Cell = 'X' | 'O' | null

const steps = [
  [0, 1], // عمود جنبه
  [1, 0], // صف تحته
  [1, 1],
  [1, -1],
]

// بيرجّع أرقام مربعات الصف الكسبان كله (ممكن تزيد عن need)، أو null
export function getLine(squares: Cell[], size: number, need: number) {
  for (let start = 0; start < squares.length; start += 1) {
    if (!squares[start]) continue
    const row = Math.floor(start / size)
    const col = start % size
    for (const [down, side] of steps) {
      const line = [start]
      for (let n = 1; n < size; n += 1) {
        const r = row + down * n
        const c = col + side * n
        const at = r * size + c
        if (r >= size || c < 0 || c >= size || squares[at] !== squares[start]) break
        line.push(at)
      }
      if (line.length >= need) return line
    }
  }
  return null
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 620px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 4px; }
.page input, .page select, .page textarea, .page button { font: inherit; color: inherit; box-sizing: border-box; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.note { color: #47606a; margin: 0 0 18px; }
.button { background: #fff; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; cursor: pointer; }
.button.strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.button:disabled { opacity: 0.45; cursor: not-allowed; }
.settings { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.settings .button[aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #ffd479; }
.status { font-size: 20px; font-weight: 800; margin: 0 0 10px; }
.board { display: grid; gap: 4px; max-width: 420px; }
.square { aspect-ratio: 1; min-width: 0; padding: 0; border: 1px solid #e6dcc8; border-radius: 8px; background: #fffdf8; font-weight: 800; font-size: clamp(16px, 6vw, 28px); cursor: pointer; }
.page .square.o { color: #b85a12; }
.page .square.win { background: #ffc247; border-color: #17323a; border-width: 3px; }
.time { display: grid; gap: 6px; max-width: 420px; margin-top: 16px; }
.time input { width: 100%; accent-color: #17323a; }
~~~

**ليه كده:**

- **بنحفظ الحركات، مش اللوحات.** [[moves]] أرقام المربعات بالترتيب، واللوحة بتتبني منهم لحد [[move]]. في الدرس كنا بنحفظ كل لوحة. الطريقتين صح: دي أخف على 49 مربع، والتانية أبسط لما الحركة تغيّر حاجات كتير.
- **[[getLine]] بترجّع الأرقام، مش اسم الفايز.** منها بتعرف الفايز، ومنها بتلوّن. سؤال واحد بدل اتنين.
- **٤ اتجاهات من كل مربع:** جنبه، وتحته، والمايلين. والعكس مش محتاجينه: الخط هيتلاقي من طرفه التاني. واللفة بتكمّل بعد [[need]]، فلو حركة وصّلت ٥ جنب بعض، الخمسة بيتلوّنوا. والـ [[break]] على العمود بيمنع خط يكمّل من آخر الصف لأول اللي بعده.
- **[[key={size}]]** على [[Game]]: لوحة جديدة، لعبة من الأول.

**الغلطات اللي هتقابلك:** تعدّ من آخر حركة بس، وتنسى إن الخط ممكن يعدّي عليها من النص. وتلعب بعد الرجوع من غير [[slice(0, move)]]. وعلى Windows: [[Game.tsx]] و [[game.ts]] في نفس الفولدر ملخبطين، لأن [[import './Game']] بيلاقي [[game.ts]]. حصلت معانا، فالملف بقى [[line.ts]].

**اتجرّب:** في Chrome (dev و build): المايلين، وتعادل في 3×3، والرجوع واللعب. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` }
      ],
      items: [
        {
          cmd: "lifting state up",
          title: "اتنين components محتاجين نفس القيمة",
          learn: R`تخلّي مكانين على الشاشة ميختلفوش أبدًا: تنقل الـ state لأقرب أب بينهم، وتبعتها تحت props، وتستقبل التغيير بدالة. وتعرف إمتى الرفع بيغيّر شكل الـ state نفسها.`,
          out: R`خانتين جنيه ودولار، أي واحدة تكتب فيها التانية بتتحسب.`,
          pre: [{ to: "react/controlled input", why: R`[[value]] ومعاها [[onChange]]` }, { to: "react/events", why: R`الابن بيبلّغ بـ [[onX]]، والأب بيقرر` }],
          desc: R`لما اتنين components محتاجين نفس القيمة، القيمة بتعيش عند أقرب أب فوقهم هما الاتنين، وهو بيبعتها لكل واحد prop. النقلة دي اسمها lifting state up، وهتعملها هنا في ٣ خطوات على خانتين بيختلفوا قدامك.`,
          example: R`import { useState } from 'react'

const services = ['كشف', 'تنضيف', 'متابعة', 'تنضيف عميق']

function SearchBox({ query, onQueryChange }) {
  return <input aria-label="دوّر على خدمة" value={query} onChange={e => onQueryChange(e.target.value)} />
}

function ServiceList({ query }) {
  const found = services.filter(name => name.includes(query.trim()))
  return <ul>{found.map(name => <li key={name}>{name}</li>)}</ul>
}

export default function App() {
  const [query, setQuery] = useState('')
  return (
    <main>
      <SearchBox query={query} onQueryChange={setQuery} />
      <ServiceList query={query} />
    </main>
  )
}`,
          try: R`اكتب «تنضيف»: القايمة بقت اتنين. انقل سطر [[useState]] من [[App]] لـ [[SearchBox]]، وشيل القيمتين من الـ props، وخلّي [[onChange]] تنادي [[setQuery]]. قبل ما تكتب، قول: الخانة هتشتغل؟ والقايمة؟`,
          flag: "script",
          deep: {
            why: R`الإخوات مبيشوفوش بعض: البيانات بتنزل من الأب لابنه بس. فالقيمة اللي محتاجها اتنين لازم تبقى فوقهم. ولو كل واحد مسك نسخة، هيتفقوا لحد أول تغيير.`,
            how: R`الابن بينادي دالة الأب، والأب بيعمل set عنده، فبيترسم هو واللي تحته، وكل ابن بيستلم القيمة الجديدة في نفس الرسمة. مفيش لحظة واحد فيهم فيها قديم والتاني جديد. الابن نفسه مش عارف القيمة اتغيرت ليه ولا مين غيّرها، بيرسم اللي وصله وبس، وده اللي بيخليه ينفع في أي مكان تاني.`,
            when: R`فلتر وقايمة، وقايمة وتفاصيلها، و«واحد بس مفتوح»، ومجموع ليه حد أقصى موزّع على كذا خانة.`,
            mistakes: R`نسخة عند الأب ونسخة عند الابن، والابن «بيبلّغ» كمان: أول ما الأب يغيّر قيمته لوحده بيختلفوا. وترفع كل حاجة لـ [[App]] احتياطي (قسم ٣). وتسمّي الـ prop [[setQuery]]: الابن بيبلّغ إن حاجة حصلت، ومش شغلته الأب بيعمل بيها إيه.`
          },
          teach: R`## المشكلة: 500 جنيه بـ 3 دولار

عيادة بتحاسب بالعملتين، والدولار بـ 50 (رقم مخترع). اكتب 500 في الجنيه، وبعدها 3 في الدولار:

~~~react 170 500 فوق، و 3 تحت App.jsx
import { useState } from 'react'

function MoneyField({ label }) {
  const [text, setText] = useState('')
  return <p><label>{label} <input value={text} onChange={e => setText(e.target.value)} /></label></p>
}

export default function App() {
  return (
    <main>
      <h3>الدولار بـ 50 جنيه</h3>
      <MoneyField label="جنيه" />
      <MoneyField label="دولار" />
    </main>
  )
}
~~~

كل خانة مظبوطة لوحدها، والشاشة بتكدب. كل [[MoneyField]] ماسك الـ [[text]] بتاعته، ومفيش طريقة يعرف بيها أخوه كتب إيه.

---

## ١. ارفعها لأبوهم، في ٣ خطوات

الوثائق بتسميها lifting state up:

1. **شيل** سطر [[useState]] من الابن، وخلّيه ياخد القيمة prop.
2. **ابعت** من الأب قيمة ثابتة مكتوبة بإيدك، زي [[value="500"]]. الشاشة بترسمها؟ يبقى السكة لتحت سليمة.
3. **حط الـ state في الأب،** وابعت معاها دالة للتغيير.

~~~react 170 اكتب في أي واحدة App.jsx
import { useState } from 'react'

function MoneyField({ label, value, onChange }) {
  return <p><label>{label} <input value={value} onChange={e => onChange(e.target.value)} /></label></p>
}

export default function App() {
  const [egp, setEgp] = useState('500')
  return (
    <main>
      <h3>الدولار بـ 50 جنيه</h3>
      <MoneyField label="جنيه" value={egp} onChange={setEgp} />
      <MoneyField label="دولار" value={egp / 50} onChange={usd => setEgp(usd * 50)} />
    </main>
  )
}
~~~

اكتب 7 في الدولار: الجنيه بقى 350. تتبّع السكة:

| مين | حصل إيه |
|---|---|
| خانة الدولار | بلّغت لفوق: [[onChange('7')]] |
| [[App]] | غيّر عنده: [[setEgp(7 * 50)]] |
| خانة الجنيه | نزل لها [[value]] بـ 350 |
| خانة الدولار | نزل لها [[value]] بـ [[350 / 50]] |

### مصدر واحد لكل قيمة

في الصندوق الأول كان فيه رقمين. دلوقتي رقم واحد، والتاني قسمة. مينفعش يختلفوا، لأن مفيش اتنين. الوثائق بتسميها single source of truth: كل قيمة ليها **component واحد مالكها**، وغيره بياخدها منه.

و [[MoneyField]] مبقاش بيقرر حاجة: بيعرض اللي أبوه بعته، وبيبلّغه. component زي ده بيتسمى «controlled»، زي الخانة اللي ماسكاها [[value]].

---

## ٢. الرفع ممكن يغيّر شكل الـ state

في الصندوق اللي فوق، امسح اللي في الدولار (هيبقى 0)، واكتب **1.5** حرف حرف. طلعت 15، والجنيه 750. دولار ونص بقوا خمستاشر.

| في الخانة | [[egp]] | رجع للخانة |
|---|---|---|
| [[1]] | 50 | 1 |
| 1 وبعدها نقطة | 50 | 1، والنقطة اتمسحت |
| [[15]] | 750 | 15 |

إحنا حافظين **جنيه**، والمستخدم كتب **دولار**. فاللي كتبه بيتحوّل ويرجع، ومبيرجعش زي ما كان. احفظ اللي حصل فعلًا: كتب إيه، وفين. والباقي حساب:

~~~react 170 جرّب 1.5 تاني App.jsx
import { useState } from 'react'

function convert(text, times) {
  const amount = Number(text)
  if (text.trim() === '' || Number.isNaN(amount)) return ''
  return String(Math.round(amount * times * 100) / 100)
}

function MoneyField({ label, value, onChange }) {
  return <p><label>{label} <input value={value} onChange={e => onChange(e.target.value)} /></label></p>
}

export default function App() {
  const [typed, setTyped] = useState({ text: '500', from: 'egp' })
  const egp = typed.from === 'egp' ? typed.text : convert(typed.text, 50)
  const usd = typed.from === 'usd' ? typed.text : convert(typed.text, 1 / 50)
  return (
    <main>
      <h3>الدولار بـ 50 جنيه</h3>
      <MoneyField label="جنيه" value={egp} onChange={text => setTyped({ text, from: 'egp' })} />
      <MoneyField label="دولار" value={usd} onChange={text => setTyped({ text, from: 'usd' })} />
    </main>
  )
}
~~~

[[MoneyField]] متغيرش فيه حرف. قرار «نحفظ إيه» بقى عند الأب لوحده. وده بيحصل كتير وانت بترفع: «أنا مفتوح؟» جوه كل ابن بتبقى «**مين** المفتوح؟» عند الأب، رقم واحد بدل true و false لكل واحد.

---

## ٣. لفين بالظبط؟

لأقرب أب فوق **كل** اللي بيستخدموها، ومش أعلى:

| مين بيقراها أو بيغيّرها | مكانها |
|---|---|
| component واحد | جواه: القايمة مفتوحة ولا مقفولة |
| أخين | أبوهم |
| واحد في الرأس وواحد في آخر الصفحة | [[App]] |

كل درجة زيادة لفوق معناها كل حرف بيرسم components أكتر (درس «إمتى بيعيد الرسم»). والمكان مش قرار نهائي: وانت بتبني عادي تطلّع state النهارده وتنزّلها بكرة.

ولو الأب بعيد، والقيمة بتعدّي على ٣ أو ٤ components مبيستخدموهاش؟ فيه حل ليها في درس «useContext». في الأول ابعتها props عادي.

---

## الخلاصة

| الدور | مين | عنده إيه |
|---|---|---|
| مالك القيمة | أقرب أب فوق اللي بيستخدموها | [[useState]] |
| اللي بيعرض | الابن | القيمة prop |
| اللي بيغيّر | الابن | القيمة، ودالة [[onX]] يبلّغ بيها |

القيمة بتنزل، والخبر بيطلع. ومكانين فيهم نفس المعلومة: اسأل مين فيهم الأصل، وشيل التاني.`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`بيانات ثابتة برّه الـ components.`,
            R`الخانة: بتاخد القيمة، ودالة تبلّغ بيها.`,
            R`بتعرض اللي جالها، ومع كل حرف بتنادي الأب بالنص الجديد.`,
            R`قفلة [[SearchBox]].`,
            R`القايمة محتاجة القيمة بس، فمفيش دالة.`,
            R`فلترة وقت الرسم، ومن غير المسافات الزيادة.`,
            R`كل اسم في [[<li>]]، والاسم هو الـ [[key]] لأنه مبيتكررش.`,
            R`قفلة [[ServiceList]].`,
            R`أقرب أب فوق الاتنين.`,
            R`المكان الوحيد اللي فيه كلمة البحث.`,
            R`من هنا شكل الشاشة اللي React هترسمه.`,
            R`عنصر واحد بيلم الابنين.`,
            R`القيمة نازلة، و [[setQuery]] نفسها هي دالة التبليغ، من غير أقواس.`,
            R`ونفس القيمة نازلة للقايمة عشان تفلتر بيها.`,
            R`آخر [[<main>]]: كل العناصر اللي فاتت جواه.`,
            R`قفلة القوس.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**مين المالك؟** دي شجرة صفحة حجز، وتحتها كل component بيعرض أو بيغيّر إيه. لكل قيمة من الخمسة اكتب مكانها، أو اكتب «مش state». (من قسم ١ و ٣)

~~~text الشجرة
App
├── Header
│   └── Basket
├── Filters
└── ServiceList
    └── ServiceCard
~~~

- [[Basket]]: عدد الخدمات اللي اتضافت.
- [[Filters]]: خانة البحث.
- [[ServiceList]]: الخدمات اللي فيها كلمة البحث.
- [[ServiceCard]]: زرار «ضيف»، و«التفاصيل» بتفتح وتقفل.

القيم:

1. كلمة البحث
2. الخدمات اللي اتضافت
3. عدد الخدمات اللي اتضافت
4. تفاصيل كارت معيّن مفتوحة ولا لأ
5. الخدمات بعد الفلترة`,
              done: R`٥ إجابات، وجنب كل واحدة مين بيقراها ومين بيغيّرها.`,
              sol: R`| القيمة | مكانها | ليه |
|---|---|---|
| كلمة البحث | [[App]] | [[Filters]] بتكتبها، و [[ServiceList]] بتفلتر بيها، وأقرب أب للاتنين [[App]] |
| الخدمات اللي اتضافت | [[App]] | [[ServiceCard]] بيضيف، و [[Basket]] في فرع تاني خالص بيعدّ |
| عددها | مش state | طول القايمة اللي فوق |
| التفاصيل مفتوحة | جوه [[ServiceCard]] | محدش غيره بيسأل عنها، وكل كارت ليه بتاعته |
| بعد الفلترة | مش state | القايمة الأصلية وكلمة البحث بيجيبوها وقت الرسم |

**الغلطة الشائعة:** تطلّع رقم ٤ كمان لـ [[App]] «عشان كله في مكان واحد». هتحتاج object بمفتاح لكل كارت، وكل فتحة هترسم الصفحة كلها. ولو التصميم اتغير وبقى «كارت واحد بس مفتوح»، ساعتها ترفعها لـ [[ServiceList]].` },
            { lvl: "سريع", t: R`**سؤال واحد بس مفتوح:** دوس على أول سؤالين: الاتنين فاتحين. المطلوب لما تفتح سؤال اللي قبله يقفل، ودوسة على المفتوح نفسه بتقفله. [[Question]] يفضل component. (من «ارفعها لأبوهم» وقسم ٢)`,
              done: R`أول ما تفتح مفيش إجابات. وبعد أي دوسة فيه إجابة واحدة بالكتير، ولو زوّدت سؤال في [[faq.js]] بيمشي زيهم.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'
import { faq } from './faq'

function Question({ title, answer }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <section>
      <button aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>{title}</button>
      {isOpen && <p className="answer">{answer}</p>}
    </section>
  )
}

export default function App() {
  return <main>{faq.map(q => <Question key={q.id} title={q.title} answer={q.answer} />)}</main>
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]`,
                checks: [
                  { say: R`كله مقفول في الأول، وفتح التاني بيقفل الأول`, run: R`const seen = (r = document) => [...r.querySelectorAll('.answer')].filter(x => x.getClientRects().length); if (seen().length || $$('button').length !== 3) return false; await click($$('button')[0]); if (seen().length !== 1) return false; await click($$('button')[1]); return seen().length === 1 && seen()[0].textContent.includes('لينك')` },
                  { say: R`دوسة على المفتوح بتقفله، ودوسة تالتة بتفتحه`, run: R`const seen = (r = document) => [...r.querySelectorAll('.answer')].filter(x => x.getClientRects().length); await click($$('button')[2]); if (seen().length !== 1) return false; await click($$('button')[2]); if (seen().length) return false; await click($$('button')[2]); return seen().length === 1 && seen()[0].textContent.includes('سن 4')` },
                  { say: R`نسخة تانية من [[App]] بتبدأ مقفولة: المفتوح في state، مش متغير برّه الـ component`, run: R`const seen = (r = document) => [...r.querySelectorAll('.answer')].filter(x => x.getClientRects().length); await click($$('button')[1]); if (seen().length !== 1) return false; return seen(await render('App')).length === 0` },
                  { say: R`سؤال جديد في [[faq.js]] بيمشي بنفس القاعدة`, run: R`exports('faq').faq.push({ id: 'pay', title: 'الدفع؟', answer: 'كاش أو كارت.' }); const c = await render('App'), b = i => c.querySelectorAll('button')[i], a = () => [...c.querySelectorAll('.answer')].filter(x => x.getClientRects().length).map(x => x.textContent).join('|'); if (c.querySelectorAll('button').length !== 4) return false; await click(b(0)); await click(b(3)); const last = a(); await click(b(1)); return last === 'كاش أو كارت.' && a() === 'من لينك الرسالة.'` },
                  { say: R`[[Question]] لسه component برّه [[App]]، والـ Console من غير أحمر`, run: R`await click($$('button')[0]); return !!component('Question') && renders('Question') > 0 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "true و false لكل سؤال عند الأب: اترفعت، والاتنين لسه بيفتحوا", code: R`import { useState } from 'react'
import { faq } from './faq'
function Question({ title, answer, isOpen, onToggle }) {
  return <section><button onClick={onToggle}>{title}</button>{isOpen && <p className="answer">{answer}</p>}</section>
}
export default function App() {
  const [open, setOpen] = useState({})
  return <main>{faq.map(q => <Question key={q.id} title={q.title} answer={q.answer} isOpen={open[q.id]} onToggle={() => setOpen({ ...open, [q.id]: !open[q.id] })} />)}</main>
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]` },
                  { why: "المفتوح مبيتقفلش بدوسة تانية", code: R`import { useState } from 'react'
import { faq } from './faq'
function Question({ title, answer, isOpen, onOpen }) {
  return <section><button onClick={onOpen}>{title}</button>{isOpen && <p className="answer">{answer}</p>}</section>
}
export default function App() {
  const [openId, setOpenId] = useState(null)
  return <main>{faq.map(q => <Question key={q.id} title={q.title} answer={q.answer} isOpen={openId === q.id} onOpen={() => setOpenId(q.id)} />)}</main>
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]` },
                  { why: "التلات أسئلة مكتوبين بالإيد: الجديد مش بيظهر", code: R`import { useState } from 'react'
import { faq } from './faq'
function Question({ title, answer, isOpen, onOpen }) {
  return <section><button onClick={onOpen}>{title}</button>{isOpen && <p className="answer">{answer}</p>}</section>
}
export default function App() {
  const [open, setOpen] = useState(-1)
  return (
    <main>
      <Question {...faq[0]} isOpen={open === 0} onOpen={() => setOpen(open === 0 ? -1 : 0)} />
      <Question {...faq[1]} isOpen={open === 1} onOpen={() => setOpen(open === 1 ? -1 : 1)} />
      <Question {...faq[2]} isOpen={open === 2} onOpen={() => setOpen(open === 2 ? -1 : 2)} />
    </main>
  )
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]` },
                  { why: "الـ state فضلت في الابن، والأب بيقول «في واحد مفتوح» بس: القديم مش بيقفل", code: R`import { useState } from 'react'
import { faq } from './faq'
function Question({ title, answer, onOpen }) {
  const [isOpen, setIsOpen] = useState(false)
  return <section><button onClick={() => { setIsOpen(!isOpen); onOpen() }}>{title}</button>{isOpen && <p className="answer">{answer}</p>}</section>
}
export default function App() {
  const [, setOpenId] = useState(null)
  return <main>{faq.map(q => <Question key={q.id} title={q.title} answer={q.answer} onOpen={() => setOpenId(q.id)} />)}</main>
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]` }
                ],
                also: [R`import { useState } from 'react'
import { faq } from './faq'

function Question({ title, answer, isOpen, onToggle }) {
  return (
    <section>
      <button aria-expanded={isOpen} onClick={onToggle}>{title}</button>
      {isOpen && <p className="answer">{answer}</p>}
    </section>
  )
}

function FaqList() {
  const [openId, setOpenId] = useState(null)
  return (
    <>
      {faq.map(q => (
        <Question
          key={q.id}
          title={q.title}
          answer={q.answer}
          isOpen={q.id === openId}
          onToggle={() => setOpenId(q.id === openId ? null : q.id)}
        />
      ))}
    </>
  )
}

export default function App() {
  return <main><FaqList /></main>
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]`, R`import { useState } from 'react'
import { faq } from './faq'
function Question({ title, children, isOpen, onToggle }) {
  return <section><button aria-expanded={isOpen} onClick={onToggle}>{title}</button><div hidden={!isOpen}>{children}</div></section>
}
export default function App() {
  const [openId, setOpenId] = useState(null)
  return (
    <main>
      {faq.map(q => (
        <Question key={q.id} title={q.title} isOpen={q.id === openId} onToggle={() => setOpenId(q.id === openId ? null : q.id)}>
          <p className="answer">{q.answer}</p>
        </Question>
      ))}
    </main>
  )
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]`, R`import { useState } from 'react'
import { faq } from './faq'
const Question = ({ title, isOpen, onToggle, children }) => (
  <section>
    <button aria-expanded={isOpen} onClick={onToggle}>{title}</button>
    <p className="answer" key="a" style={{}}>{children}</p>
  </section>
)
const Closed = ({ title, onToggle }) => <section><button aria-expanded="false" onClick={onToggle}>{title}</button></section>
export default function App() {
  const [openIndex, setOpenIndex] = useState(-1)
  const toggle = i => setOpenIndex(old => (old === i ? -1 : i))
  return (
    <main>
      {faq.map((q, i) => i === openIndex
        ? <Question key={q.id} title={q.title} isOpen onToggle={() => toggle(i)}>{q.answer}</Question>
        : <Closed key={q.id} title={q.title} onToggle={() => toggle(i)} />)}
    </main>
  )
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]`, R`import { useState } from 'react'
import { faq } from './faq'
function Question({ question, openId, onChange }) {
  const isOpen = openId === question.id
  return (
    <section>
      <button onClick={() => onChange(isOpen ? null : question.id)}>{question.title}</button>
      {isOpen ? <p className="answer">{question.answer}</p> : null}
    </section>
  )
}
export default function App() {
  const [openId, setOpenId] = useState(null)
  return <main>{faq.map(q => <Question key={q.id} question={q} openId={openId} onChange={setOpenId} />)}</main>
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]`] },
              sol: R`~~~react 210 App.jsx
import { useState } from 'react'
import { faq } from './faq'

function Question({ title, answer, isOpen, onToggle }) {
  return (
    <section>
      <button aria-expanded={isOpen} onClick={onToggle}>{title}</button>
      {isOpen && <p className="answer">{answer}</p>}
    </section>
  )
}

export default function App() {
  const [openId, setOpenId] = useState(null)
  return (
    <main>
      {faq.map(q => (
        <Question
          key={q.id}
          title={q.title}
          answer={q.answer}
          isOpen={q.id === openId}
          onToggle={() => setOpenId(q.id === openId ? null : q.id)}
        />
      ))}
    </main>
  )
}
//// faq.js
export const faq = [
  { id: 'late', title: 'اتأخرت على دوري؟', answer: 'بنستناك 10 دقايق.' },
  { id: 'cancel', title: 'ألغي إزاي؟', answer: 'من لينك الرسالة.' },
  { id: 'kids', title: 'ينفع أجيب ابني؟', answer: 'آه، من سن 4.' },
]
~~~

- السؤال اتغير وهو بيطلع: كل ابن كان بيسأل «أنا مفتوح؟»، والأب بيسأل «**مين** المفتوح؟». قيمة واحدة، فمستحيل اتنين يفتحوا.
- [[null]] معناها محدش.
- **الغلطة الشائعة:** ترفع true و false زي ما هم، object بمفتاح لكل سؤال. اترفعت، ولسه الاتنين بيفتحوا، لأن شكلها بيسمح بكده.` },
            { lvl: "تطبيق", t: R`**«امسح» مسح القايمة بس:** اكتب «تنضيف» ودوس «امسح»: القايمة رجعت كاملة، والكلمة لسه في الخانة. ودوس «الأشعة»: القايمة اتفلترت والخانة مش عارفة. صلّحها بحيث الخانة والقايمة ميختلفوش أبدًا، و [[SearchBox]] يفضل بياخد [[query]] و [[onQueryChange]]. (من قسم ١)`,
              done: R`الكتابة بتفلتر، و«امسح» و«الأشعة» بيغيّروا الخانة والقايمة سوا، ولسه بتكتب عادي بعدهم.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import { services } from './services'

function SearchBox({ onQueryChange }) {
  const [text, setText] = useState('')

  function handleChange(e) {
    setText(e.target.value)
    onQueryChange(e.target.value)
  }

  return <input aria-label="دوّر على خدمة" value={text} onChange={handleChange} />
}

export default function App() {
  const [query, setQuery] = useState('')
  const found = services.filter(name => name.includes(query.trim()))

  return (
    <main>
      <SearchBox onQueryChange={setQuery} />{' '}
      <button id="clear" onClick={() => setQuery('')}>امسح</button>{' '}
      <button id="xray" onClick={() => setQuery('أشعة')}>الأشعة</button>
      <ul>{found.map(name => <li key={name}>{name}</li>)}</ul>
    </main>
  )
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']`,
                checks: [
                  { say: R`الكتابة بتفلتر، والكلام باين في الخانة`, run: R`const seen = () => $$('li').filter(x => x.getClientRects().length); if (!$('input') || seen().length !== 4) return false; await type('input', 'تنضيف عميق'); return $('input').value === 'تنضيف عميق' && seen().length === 1` },
                  { say: R`«امسح» بيفضّي الخانة ويرجّع القايمة، والكتابة بعده شغالة`, run: R`const seen = () => $$('li').filter(x => x.getClientRects().length); await type('input', 'تنضيف'); await click('#clear'); if ($('input').value !== '' || seen().length !== 4) return false; await type('input', 'كشف'); return $('input').value === 'كشف' && seen().length === 1` },
                  { say: R`«الأشعة» بتكتب «أشعة» في الخانة كمان`, run: R`const seen = () => $$('li').filter(x => x.getClientRects().length); await type('input', 'كشف'); await click('#xray'); return $('input').value === 'أشعة' && seen().length === 1 && seen()[0].textContent.includes('بانوراما')` },
                  { say: R`نسخة تانية من [[App]] بتبدأ بخانة فاضية: الكلمة في state، مش متغير برّه الـ component`, run: R`await type('input', 'كشف'); const c = await render('App'); return $('input').value === 'كشف' && c.querySelector('input').value === ''` },
                  { say: R`[[SearchBox]] بيعرض [[query]] اللي بتتبعتله وبس: مفيش نسخة جواه، حتى لو effect بيظبطها`, run: R`const got = []; const box = await render('SearchBox', { query: 'سلمى', onQueryChange: v => got.push(v) }); const input = box.matches('input') ? box : box.querySelector('input'); if (!input || input.value !== 'سلمى') return false; const was = renders('SearchBox'); await box.set({ query: 'كريم' }); if (!input.isConnected || input.value !== 'كريم' || renders('SearchBox') - was !== 1) return false; await type(input, 'هبة'); return got.length > 0 && input.value === 'كريم'` },
                  { say: R`نفس الخانة وانت بتكتب: الـ focus ميضيعش`, run: R`const box = $('input'); box.focus(); await type('input', 'كش'); return !!box && $('input') === box && document.activeElement === box` }
                ],
                bad: [
                  { why: "نسخة بتتظبط في جسم الـ component: رسمتين، والأب مش هو اللي بيقرر", code: R`import { useState } from 'react'
import { services } from './services'

function SearchBox({ query, onQueryChange }) {
  const [text, setText] = useState(query)
  const [prev, setPrev] = useState(query)
  if (prev !== query) { setPrev(query); setText(query) }
  return <input aria-label="دوّر على خدمة" value={text} onChange={e => { setText(e.target.value); onQueryChange(e.target.value) }} />
}

export default function App() {
  const [query, setQuery] = useState('')
  const found = services.filter(name => name.includes(query.trim()))

  return (
    <main>
      <SearchBox query={query} onQueryChange={setQuery} />{' '}
      <button id="clear" onClick={() => setQuery('')}>امسح</button>{' '}
      <button id="xray" onClick={() => setQuery('أشعة')}>الأشعة</button>
      <ul>{found.map(name => <li key={name}>{name}</li>)}</ul>
    </main>
  )
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']` },
                  { why: "نسخة جوه SearchBox بيظبطها effect: بتختلف لحظة، والأب مش هو اللي بيقرر", code: R`import { useEffect, useState } from 'react'
import { services } from './services'

function SearchBox({ query, onQueryChange }) {
  const [text, setText] = useState(query)
  useEffect(() => setText(query), [query])
  return <input aria-label="دوّر على خدمة" value={text} onChange={e => { setText(e.target.value); onQueryChange(e.target.value) }} />
}

export default function App() {
  const [query, setQuery] = useState('')
  const found = services.filter(name => name.includes(query.trim()))

  return (
    <main>
      <SearchBox query={query} onQueryChange={setQuery} />{' '}
      <button id="clear" onClick={() => setQuery('')}>امسح</button>{' '}
      <button id="xray" onClick={() => setQuery('أشعة')}>الأشعة</button>
      <ul>{found.map(name => <li key={name}>{name}</li>)}</ul>
    </main>
  )
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']` },
                  { why: "نسختين، ومعاهم زرار امسح جوه الابن بيفضّي نسخته: «الأشعة» لسه مش واصلة", code: R`import { useState } from 'react'
import { services } from './services'
function SearchBox({ onQueryChange }) {
  const [text, setText] = useState('')
  const change = value => { setText(value); onQueryChange(value) }
  return <><input value={text} onChange={e => change(e.target.value)} /> <button id="clear" onClick={() => change('')}>امسح</button></>
}
export default function App() {
  const [query, setQuery] = useState('')
  const found = services.filter(name => name.includes(query.trim()))
  return <main><SearchBox onQueryChange={setQuery} /> <button id="xray" onClick={() => setQuery('أشعة')}>الأشعة</button><ul>{found.map(name => <li key={name}>{name}</li>)}</ul></main>
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']` },
                  { why: "key بالكلمة: القيمة بتوصل، والخانة بتتعمل من جديد مع كل حرف", code: R`import { useState } from 'react'
import { services } from './services'
function SearchBox({ query, onQueryChange }) {
  const [text, setText] = useState(query)
  return <input value={text} onChange={e => { setText(e.target.value); onQueryChange(e.target.value) }} />
}
export default function App() {
  const [query, setQuery] = useState('')
  const found = services.filter(name => name.includes(query.trim()))
  return <main><SearchBox key={query} query={query} onQueryChange={setQuery} /> <button id="clear" onClick={() => setQuery('')}>امسح</button> <button id="xray" onClick={() => setQuery('أشعة')}>الأشعة</button><ul>{found.map(name => <li key={name}>{name}</li>)}</ul></main>
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']` },
                  { why: "القيمة بقت prop للخانة من غير ما الابن يبلّغ: الكتابة وقفت", code: R`import { useState } from 'react'
import { services } from './services'
function SearchBox({ query }) {
  return <input value={query} readOnly />
}
export default function App() {
  const [query, setQuery] = useState('')
  const found = services.filter(name => name.includes(query.trim()))
  return <main><SearchBox query={query} onQueryChange={setQuery} /> <button id="clear" onClick={() => setQuery('')}>امسح</button> <button id="xray" onClick={() => setQuery('أشعة')}>الأشعة</button><ul>{found.map(name => <li key={name}>{name}</li>)}</ul></main>
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']` },
                  { why: "trim قبل ما تتحفظ: المسافة مبتتكتبش", code: R`import { useState } from 'react'
import { services } from './services'
function SearchBox({ query, onQueryChange }) {
  return <input value={query} onChange={e => onQueryChange(e.target.value.trim())} />
}
export default function App() {
  const [query, setQuery] = useState('')
  const found = services.filter(name => name.includes(query))
  return <main><SearchBox query={query} onQueryChange={setQuery} /> <button id="clear" onClick={() => setQuery('')}>امسح</button> <button id="xray" onClick={() => setQuery('أشعة')}>الأشعة</button><ul>{found.map(name => <li key={name}>{name}</li>)}</ul></main>
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']` }
                ],
                also: [R`import { useState } from 'react'
import { services } from './services'
function SearchBox({ query, onQueryChange }) {
  return <input value={query} onChange={e => onQueryChange(e.target.value)} />
}
export default function App() {
  const [query, setQuery] = useState('')
  return (
    <main>
      <SearchBox query={query} onQueryChange={setQuery} />
      <button id="clear" onClick={() => setQuery('')}>امسح</button>
      <button id="xray" onClick={() => setQuery('أشعة')}>الأشعة</button>
      <ul>{services.map(name => <li key={name} hidden={!name.includes(query.trim())}>{name}</li>)}</ul>
    </main>
  )
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']`, R`import { useState } from 'react'
import { services } from './services'
const SearchBox = ({ query, onQueryChange }) => (
  <label>دوّر <input value={query} onChange={({ target }) => onQueryChange(target.value)} /></label>
)
export default function App() {
  const [query, setQuery] = useState('')
  const change = value => setQuery(value)
  return (
    <main>
      <SearchBox query={query} onQueryChange={change} />
      <button id="clear" onClick={() => change('')}>امسح</button>
      <button id="xray" onClick={() => change('أشعة')}>الأشعة</button>
      <ul>{services.map(name => name.includes(query.trim()) && <li key={name}>{name}</li>)}</ul>
    </main>
  )
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'
import { services } from './services'

function SearchBox({ query, onQueryChange }) {
  return <input aria-label="دوّر على خدمة" value={query} onChange={e => onQueryChange(e.target.value)} />
}

export default function App() {
  const [query, setQuery] = useState('')
  const found = services.filter(name => name.includes(query.trim()))

  return (
    <main>
      <SearchBox query={query} onQueryChange={setQuery} />{' '}
      <button id="clear" onClick={() => setQuery('')}>امسح</button>{' '}
      <button id="xray" onClick={() => setQuery('أشعة')}>الأشعة</button>
      <ul>{found.map(name => <li key={name}>{name}</li>)}</ul>
    </main>
  )
}
//// services.js
export const services = ['كشف', 'تنضيف', 'تنضيف عميق', 'أشعة بانوراما']
~~~

- كان فيه نسختين: [[text]] في الابن و [[query]] في الأب. الابن بيبلّغ لفوق، ومفيش حاجة بتنزل له. فأي تغيير من عند الأب مبيوصلوش.
- الحل حذف: سطر [[useState]] من الابن راح، والـ handler بقى سطر.
- **«حل» بيغري:** [[key={query}]] على [[SearchBox]]. القيمة بتوصل، بس الخانة بتتعمل من الأول مع كل حرف، والمؤشر بيخرج منها.` },
            { lvl: "تطبيق", t: R`**العربية فيها أماكن معدودة:** باص المركز بياخد عدد [[seats]] من [[rules.js]]. دلوقتي كل عدّاد فاكر نفسه لوحده، فممكن تحجز 6 كبار و 6 أطفال. خلّي المجموع ميعدّيش [[seats]]: لما يكمل، «+» في **الاتنين** يتقفل، و[[id="free"]] فيها «فاضل» والعدد. و«−» مقفول عند الصفر. [[Stepper]] يفضل component. (من قسم ١)`,
              done: R`4 كبار و 2 أطفال: الزرارين «+» مقفولين و«فاضل 0». نقّصت طفل: الاتنين فتحوا.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'
import { seats } from './rules'

function Stepper({ label }) {
  const [count, setCount] = useState(0)
  return (
    <p>
      {label}{' '}
      <button aria-label={'نقّص ' + label} disabled={count === 0} onClick={() => setCount(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button aria-label={'زوّد ' + label} disabled={count === seats} onClick={() => setCount(count + 1)}>+</button>
    </p>
  )
}

export default function App() {
  return (
    <main>
      <Stepper label="كبار" />
      <Stepper label="أطفال" />
      <p id="free">فاضل {seats}</p>
    </main>
  )
}
//// rules.js
export const seats = 6`,
                checks: [
                  { say: R`كل عدّاد بيزيد لوحده، و«فاضل» بتنقص`, run: R`const b = i => $$('button')[i], n = i => $$('b')[i] && $$('b')[i].textContent.trim(); if ($$('button').length !== 4) return false; await click(b(1)); await click(b(1)); await click(b(3)); return n(0) === '2' && n(1) === '1' && /فاضل\s*3(\D|$)/.test(text('#free'))` },
                  { say: R`المجموع كمل: «+» في الاتنين مقفول، و«فاضل 0»`, run: R`const b = i => $$('button')[i]; if ($$('button').length !== 4) return false; for (let i = 0; i < 4; i++) await click(b(1)); if (b(1).disabled || b(3).disabled) return false; for (let i = 0; i < 2; i++) await click(b(3)); return b(1).disabled && b(3).disabled && /فاضل\s*0(\D|$)/.test(text('#free'))` },
                  { say: R`نقّصت واحد: الاتنين «+» فتحوا، والنقص بيرجع في «فاضل»`, run: R`const b = i => $$('button')[i]; if ($$('button').length !== 4) return false; for (let i = 0; i < 5; i++) await click(b(1)); await click(b(3)); if (!b(1).disabled || !b(3).disabled) return false; await click(b(2)); return !b(1).disabled && !b(3).disabled && b(2).disabled && /فاضل\s*1(\D|$)/.test(text('#free'))` },
                  { say: R`«−» مقفول عند الصفر في الاتنين`, run: R`if ($$('button').length !== 4) return false; const start = $$('button')[0].disabled && $$('button')[2].disabled; await click($$('button')[1]); return start && !$$('button')[0].disabled && $$('button')[2].disabled` },
                  { say: R`[[seats]] في [[rules.js]] بقت 3 وانت شغال: «فاضل» والقفل بيمشوا معاها، محدش حافظ الرقم`, run: R`if ($$('button').length !== 4) return false; const c = await render('App'), k = [...c.querySelectorAll('button')], free = () => c.querySelector('#free').textContent.match(/\d+/)?.[0]; await click(k[1]); exports('rules').seats = 3; await click(k[1]); if (free() !== '1' || k[1].disabled || k[3].disabled) return false; await click(k[3]); return free() === '0' && k[1].disabled && k[3].disabled` },
                  { say: R`نسخة تانية من [[App]] بتبدأ من صفر: الأعداد في state، مش متغير برّه الـ component`, run: R`if ($$('button').length !== 4) return false; await click($$('button')[1]); const c = await render('App'); return $$('b')[0].textContent.trim() === '1' && [...c.querySelectorAll('b')].every(x => x.textContent.trim() === '0')` },
                  { say: R`[[Stepper]] بيعرض اللي أبوه يقوله: مفيش عدد محفوظ جواه`, run: R`const names = [...src.matchAll(/(?:function|const)\s+([A-Z]\w*)/g)].map(m => m[1]), list = names.flatMap(n => { try { return made(n) } catch { return [] } }).filter(x => x.name === 'Stepper'); if (list.length !== 2 || !component('Stepper')) return false; const s = await render('Stepper', list[0].props); await click(s.querySelectorAll('button')[1]); return s.querySelector('b').textContent.trim() === '0'` }
                ],
                bad: [
                  { why: "الفاضل state تالتة بتتظبط بالإيد", code: R`import { useState } from 'react'
import { seats } from './rules'

function Stepper({ label, count, isFull, onChange }) {
  return (
    <p>
      {label}{' '}
      <button aria-label={'نقّص ' + label} disabled={count === 0} onClick={() => onChange(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button aria-label={'زوّد ' + label} disabled={isFull} onClick={() => onChange(count + 1)}>+</button>
    </p>
  )
}

export default function App() {
  const [adults, setAdults] = useState(0)
  const [kids, setKids] = useState(0)
  const [free, setFree] = useState(seats)

  return (
    <main>
      <Stepper label="كبار" count={adults} isFull={free === 0} onChange={n => { setFree(free - (n - adults)); setAdults(n) }} />
      <Stepper label="أطفال" count={kids} isFull={free === 0} onChange={n => { setFree(free - (n - kids)); setKids(n) }} />
      <p id="free">فاضل {free}</p>
    </main>
  )
}
//// rules.js
export const seats = 6` },
                  { why: "الـ 6 مكتوبة بالإيد", code: R`import { useState } from 'react'
import { seats } from './rules'

function Stepper({ label, count, isFull, onChange }) {
  return (
    <p>
      {label}{' '}
      <button aria-label={'نقّص ' + label} disabled={count === 0} onClick={() => onChange(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button aria-label={'زوّد ' + label} disabled={isFull} onClick={() => onChange(count + 1)}>+</button>
    </p>
  )
}

export default function App() {
  const [adults, setAdults] = useState(0)
  const [kids, setKids] = useState(0)
  const free = 6 - adults - kids

  return (
    <main>
      <Stepper label="كبار" count={adults} isFull={free === 0} onChange={setAdults} />
      <Stepper label="أطفال" count={kids} isFull={free === 0} onChange={setKids} />
      <p id="free">فاضل {free}</p>
    </main>
  )
}
//// rules.js
export const seats = 6` },
                  { why: "العدد اترفع، والحد لسه لكل عدّاد لوحده", code: R`import { useState } from 'react'
import { seats } from './rules'
function Stepper({ label, count, onChange }) {
  return <p>{label} <button disabled={count === 0} onClick={() => onChange(count - 1)}>−</button> <b>{count}</b> <button disabled={count === seats} onClick={() => onChange(count + 1)}>+</button></p>
}
export default function App() {
  const [adults, setAdults] = useState(0)
  const [kids, setKids] = useState(0)
  return <main><Stepper label="كبار" count={adults} onChange={setAdults} /><Stepper label="أطفال" count={kids} onChange={setKids} /><p id="free">فاضل {seats - adults - kids}</p></main>
}
//// rules.js
export const seats = 6` },
                  { why: "الأب ماسك المجموع بس، والعدد لسه نسخة في الابن", code: R`import { useState } from 'react'
import { seats } from './rules'
function Stepper({ label, isFull, onAdd }) {
  const [count, setCount] = useState(0)
  return <p>{label} <button disabled={count === 0} onClick={() => { setCount(count - 1); onAdd(-1) }}>−</button> <b>{count}</b> <button disabled={isFull} onClick={() => { setCount(count + 1); onAdd(1) }}>+</button></p>
}
export default function App() {
  const [total, setTotal] = useState(0)
  const add = n => setTotal(total + n)
  return <main><Stepper label="كبار" isFull={total === seats} onAdd={add} /><Stepper label="أطفال" isFull={total === seats} onAdd={add} /><p id="free">فاضل {seats - total}</p></main>
}
//// rules.js
export const seats = 6` },
                  { why: "الأطفال بس اللي بيتقفلوا لما يكمل", code: R`import { useState } from 'react'
import { seats } from './rules'
function Stepper({ label, count, max, onChange }) {
  return <p>{label} <button disabled={count === 0} onClick={() => onChange(count - 1)}>−</button> <b>{count}</b> <button disabled={count >= max} onClick={() => onChange(count + 1)}>+</button></p>
}
export default function App() {
  const [adults, setAdults] = useState(0)
  const [kids, setKids] = useState(0)
  return <main><Stepper label="كبار" count={adults} max={seats} onChange={setAdults} /><Stepper label="أطفال" count={kids} max={seats - adults} onChange={setKids} /><p id="free">فاضل {seats - adults - kids}</p></main>
}
//// rules.js
export const seats = 6` },
                  { why: "عدد واحد للاتنين: زوّدت كبار فالأطفال زادوا", code: R`import { useState } from 'react'
import { seats } from './rules'
function Stepper({ label, count, isFull, onChange }) {
  return <p>{label} <button disabled={count === 0} onClick={() => onChange(count - 1)}>−</button> <b>{count}</b> <button disabled={isFull} onClick={() => onChange(count + 1)}>+</button></p>
}
export default function App() {
  const [count, setCount] = useState(0)
  return <main><Stepper label="كبار" count={count} isFull={count * 2 >= seats} onChange={setCount} /><Stepper label="أطفال" count={count} isFull={count * 2 >= seats} onChange={setCount} /><p id="free">فاضل {seats - count * 2}</p></main>
}
//// rules.js
export const seats = 6` }
                ],
                also: [R`import { useState } from 'react'
import { seats } from './rules'
const Stepper = ({ label, count, canAdd, onAdd, onRemove }) => (
  <p>{label} <button disabled={count < 1} onClick={onRemove}>−</button> <b>{count}</b> <button disabled={!canAdd} onClick={onAdd}>+</button></p>
)
export default function App() {
  const [people, setPeople] = useState({ adults: 0, kids: 0 })
  const free = seats - people.adults - people.kids
  const step = (who, n) => setPeople(old => ({ ...old, [who]: old[who] + n }))
  return (
    <main>
      <Stepper label="كبار" count={people.adults} canAdd={free > 0} onAdd={() => step('adults', 1)} onRemove={() => step('adults', -1)} />
      <Stepper label="أطفال" count={people.kids} canAdd={free > 0} onAdd={() => step('kids', 1)} onRemove={() => step('kids', -1)} />
      <p id="free">فاضل {free}</p>
    </main>
  )
}
//// rules.js
export const seats = 6`] },
              sol: R`~~~react 180 App.jsx
import { useState } from 'react'
import { seats } from './rules'

function Stepper({ label, count, isFull, onChange }) {
  return (
    <p>
      {label}{' '}
      <button aria-label={'نقّص ' + label} disabled={count === 0} onClick={() => onChange(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button aria-label={'زوّد ' + label} disabled={isFull} onClick={() => onChange(count + 1)}>+</button>
    </p>
  )
}

export default function App() {
  const [adults, setAdults] = useState(0)
  const [kids, setKids] = useState(0)
  const free = seats - adults - kids

  return (
    <main>
      <Stepper label="كبار" count={adults} isFull={free === 0} onChange={setAdults} />
      <Stepper label="أطفال" count={kids} isFull={free === 0} onChange={setKids} />
      <p id="free">فاضل {free}</p>
    </main>
  )
}
//// rules.js
export const seats = 6
~~~

- «فيه مكان تاني؟» سؤال محتاج الرقمين، ومفيش عدّاد شايف الرقمين. الأب بس.
- [[free]] محسوبة. لو بقت state تالتة، وكل دالة بتنقّصها بإيدها، هتشتغل لحد ما [[seats]] يتغير: هي فاكرة الـ 6 القديمة.
- **الغلطة الشائعة:** الأب يمسك المجموع، والعدد يفضل جوه [[Stepper]]. الشاشة هتشتغل، لحد ما حد يطلب زرار «ابدأ من الأول» عند الأب: المجموع هيصفّر والعدادات لأ.` },
            { lvl: "تحدي", t: R`**الرأس مش عارف:** كل كارت ماسك «متختار ولا لأ» جواه، والرأس مكتوب فيه «اخترت 0» على طول. خلّي الرأس يعدّ صح، وزوّد جواه زرار «امسح الكل» ([[id="clear"]]) بيشيل الاختيار من كل الكروت، ومقفول لو مفيش حاجة متختارة. و[[Header]] و [[ServiceCard]] يفضلوا components. (من قسم ٢ و ٣)`,
              done: R`اخترت اتنين: «اخترت 2». شيلت واحد: «اخترت 1». «امسح الكل»: كل الكروت رجعت «اختار»، والزرار اتقفل.`,
              work: { react: true, h: 240, file: "App.jsx",
                start: R`import { useState } from 'react'
import { services } from './services'

function Header() {
  return <h3 id="head">اخترت 0</h3>
}

function ServiceCard({ name }) {
  const [isPicked, setIsPicked] = useState(false)
  return (
    <p className="card">
      {name}{' '}
      <button aria-pressed={isPicked} onClick={() => setIsPicked(!isPicked)}>{isPicked ? 'شيل' : 'اختار'}</button>
    </p>
  )
}

export default function App() {
  return (
    <main>
      <Header />
      {services.map(s => <ServiceCard key={s.id} name={s.name} />)}
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف' },
  { id: 'clean', name: 'تنضيف' },
  { id: 'xray', name: 'أشعة' },
]`,
                checks: [
                  { say: R`الاختيار والشيل بيوصلوا للرأس: 2 وبعدها 1`, run: R`const b = i => $$('.card button')[i], n = v => new RegExp('اخترت\\s*' + v + '(\\D|$)').test(text('#head')); if ($$('.card').length !== 3 || !n(0)) return false; await click(b(0)); await click(b(2)); if (!n(2) || text(b(0)) !== 'شيل' || text(b(1)) !== 'اختار') return false; await click(b(0)); return n(1) && text(b(0)) === 'اختار' && text(b(2)) === 'شيل'` },
                  { say: R`«امسح الكل» بيرجّع كل الكروت والرأس، وبعده الاختيار شغال`, run: R`const b = i => $$('.card button')[i]; if (!$('#clear')) return false; await click(b(0)); await click(b(1)); await click('#clear'); if ($$('.card button').some(x => text(x) !== 'اختار') || !/اخترت\s*0(\D|$)/.test(text('#head'))) return false; await click(b(1)); return text(b(1)) === 'شيل' && /اخترت\s*1(\D|$)/.test(text('#head'))` },
                  { say: R`«امسح الكل» مقفول لو مفيش اختيار، وبيفتح مع أول واحد`, run: R`if (!$('#clear') || !$('#clear').disabled) return false; await click($$('.card button')[1]); if ($('#clear').disabled) return false; await click($$('.card button')[1]); return $('#clear').disabled` },
                  { say: R`خدمة جديدة في [[services.js]] بتتحسب معاهم`, run: R`exports('services').services.push({ id: 'braces', name: 'تقويم' }); const c = await render('App'), b = [...c.querySelectorAll('.card button')]; if (b.length !== 4) return false; for (const x of b) await click(x); return /اخترت\s*4(\D|$)/.test(c.querySelector('#head').textContent)` },
                  { say: R`نسخة تانية من [[App]] بتبدأ من غير اختيار: المختار في state، مش متغير برّه الـ component`, run: R`await click($$('.card button')[0]); const c = await render('App'); return /اخترت\s*1(\D|$)/.test(text('#head')) && /اخترت\s*0(\D|$)/.test(c.querySelector('#head').textContent)` },
                  { say: R`[[Header]] و [[ServiceCard]] لسه components، و«امسح الكل» بيعدّل نفس الكروت من غير ما يرميها، والـ Console من غير أحمر`, run: R`await click($$('.card button')[0]); if (!component('Header') || !component('ServiceCard') || !renders('Header') || renders('ServiceCard') < 3 || !$('#clear')) return false; const card = $$('.card')[0]; await click('#clear'); return card.isConnected && text($$('.card button')[0]) === 'اختار' && logs('error').length === 0` }
                ],
                bad: [
                  { why: "الاختيار جوه الكارت، والمسح بـ key جديدة", code: R`import { useState } from 'react'
import { services } from './services'

function Header({ count, onClear }) {
  return (
    <h3 id="head">
      اخترت {count} <button id="clear" disabled={count === 0} onClick={onClear}>امسح الكل</button>
    </h3>
  )
}

function ServiceCard({ name, onPick }) {
  const [isPicked, setIsPicked] = useState(false)
  return (
    <p className="card">
      {name}{' '}
      <button aria-pressed={isPicked} onClick={() => { setIsPicked(!isPicked); onPick(isPicked ? -1 : 1) }}>{isPicked ? 'شيل' : 'اختار'}</button>
    </p>
  )
}

export default function App() {
  const [count, setCount] = useState(0)
  const [round, setRound] = useState(0)

  function handleToggle(id) {
    setPickedIds(pickedIds.includes(id) ? pickedIds.filter(x => x !== id) : [...pickedIds, id])
  }

  return (
    <main>
      <Header count={count} onClear={() => { setCount(0); setRound(round + 1) }} />
      {services.map(s => (
        <ServiceCard
          key={s.id + round}
          name={s.name}
          onPick={d => setCount(count + d)}
        />
      ))}
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف' },
  { id: 'clean', name: 'تنضيف' },
  { id: 'xray', name: 'أشعة' },
]` },
                  { why: "عدّاد لوحده في الأب، والاختيار لسه في الكارت: المسح بيصفّر الرقم بس", code: R`import { useState } from 'react'
import { services } from './services'
function Header({ count, onClear }) { return <h3 id="head">اخترت {count} <button id="clear" disabled={count === 0} onClick={onClear}>امسح الكل</button></h3> }
function ServiceCard({ name, onPick }) {
  const [isPicked, setIsPicked] = useState(false)
  return <p className="card">{name} <button onClick={() => { setIsPicked(!isPicked); onPick(isPicked ? -1 : 1) }}>{isPicked ? 'شيل' : 'اختار'}</button></p>
}
export default function App() {
  const [count, setCount] = useState(0)
  return <main><Header count={count} onClear={() => setCount(0)} />{services.map(s => <ServiceCard key={s.id} name={s.name} onPick={n => setCount(count + n)} />)}</main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف' },
  { id: 'clean', name: 'تنضيف' },
  { id: 'xray', name: 'أشعة' },
]` },
                  { why: "pickedId واحد: اختيار التاني بيشيل الأول", code: R`import { useState } from 'react'
import { services } from './services'
function Header({ count, onClear }) { return <h3 id="head">اخترت {count} <button id="clear" disabled={count === 0} onClick={onClear}>امسح الكل</button></h3> }
function ServiceCard({ name, isPicked, onToggle }) { return <p className="card">{name} <button onClick={onToggle}>{isPicked ? 'شيل' : 'اختار'}</button></p> }
export default function App() {
  const [pickedId, setPickedId] = useState(null)
  return <main><Header count={pickedId ? 1 : 0} onClear={() => setPickedId(null)} />{services.map(s => <ServiceCard key={s.id} name={s.name} isPicked={s.id === pickedId} onToggle={() => setPickedId(s.id === pickedId ? null : s.id)} />)}</main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف' },
  { id: 'clean', name: 'تنضيف' },
  { id: 'xray', name: 'أشعة' },
]` },
                  { why: "الضغطة بتضيف كل مرة ومبتشيلش", code: R`import { useState } from 'react'
import { services } from './services'
function Header({ count, onClear }) { return <h3 id="head">اخترت {count} <button id="clear" disabled={count === 0} onClick={onClear}>امسح الكل</button></h3> }
function ServiceCard({ name, isPicked, onPick }) { return <p className="card">{name} <button onClick={onPick}>{isPicked ? 'شيل' : 'اختار'}</button></p> }
export default function App() {
  const [picked, setPicked] = useState([])
  return <main><Header count={picked.length} onClear={() => setPicked([])} />{services.map(s => <ServiceCard key={s.id} name={s.name} isPicked={picked.includes(s.id)} onPick={() => setPicked([...picked, s.id])} />)}</main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف' },
  { id: 'clean', name: 'تنضيف' },
  { id: 'xray', name: 'أشعة' },
]` },
                  { why: "الـ array نفسها بتتعدّل بـ push: الشاشة مبتتحركش", code: R`import { useState } from 'react'
import { services } from './services'
function Header({ count, onClear }) { return <h3 id="head">اخترت {count} <button id="clear" disabled={count === 0} onClick={onClear}>امسح الكل</button></h3> }
function ServiceCard({ name, isPicked, onPick }) { return <p className="card">{name} <button onClick={onPick}>{isPicked ? 'شيل' : 'اختار'}</button></p> }
export default function App() {
  const [picked, setPicked] = useState([])
  function toggle(id) {
    const i = picked.indexOf(id)
    if (i === -1) picked.push(id)
    else picked.splice(i, 1)
    setPicked(picked)
  }
  return <main><Header count={picked.length} onClear={() => setPicked([])} />{services.map(s => <ServiceCard key={s.id} name={s.name} isPicked={picked.includes(s.id)} onPick={() => toggle(s.id)} />)}</main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف' },
  { id: 'clean', name: 'تنضيف' },
  { id: 'xray', name: 'أشعة' },
]` }
                ],
                also: [R`import { useState } from 'react'
import { services } from './services'

function Header({ count, onClear }) {
  return (
    <h3 id="head">
      اخترت {count} <button id="clear" disabled={count === 0} onClick={onClear}>امسح الكل</button>
    </h3>
  )
}

function ServiceCard({ name, isPicked, onToggle }) {
  return (
    <p className="card">
      {name}{' '}
      <button aria-pressed={isPicked} onClick={onToggle}>{isPicked ? 'شيل' : 'اختار'}</button>
    </p>
  )
}

function Cards({ pickedIds, onToggle }) {
  return <>{services.map(s => <ServiceCard key={s.id} name={s.name} isPicked={pickedIds.includes(s.id)} onToggle={() => onToggle(s.id)} />)}</>
}

export default function App() {
  const [pickedIds, setPickedIds] = useState([])

  function handleToggle(id) {
    setPickedIds(pickedIds.includes(id) ? pickedIds.filter(x => x !== id) : [...pickedIds, id])
  }

  return (
    <main>
      <Header count={pickedIds.length} onClear={() => setPickedIds([])} />
      <Cards pickedIds={pickedIds} onToggle={handleToggle} />
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف' },
  { id: 'clean', name: 'تنضيف' },
  { id: 'xray', name: 'أشعة' },
]`, R`import { useState } from 'react'
import { services } from './services'
const Header = ({ children }) => <h3 id="head">{children}</h3>
const ServiceCard = ({ service, isPicked, onToggle }) => (
  <p className="card">{service.name} <button onClick={() => onToggle(service.id)}>{isPicked ? 'شيل' : 'اختار'}</button></p>
)
export default function App() {
  const [picked, setPicked] = useState({})
  const count = services.filter(s => picked[s.id]).length
  return (
    <main>
      <Header>اخترت {count} <button id="clear" disabled={!count} onClick={() => setPicked({})}>امسح الكل</button></Header>
      {services.map(s => <ServiceCard key={s.id} service={s} isPicked={!!picked[s.id]} onToggle={id => setPicked(old => ({ ...old, [id]: !old[id] }))} />)}
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف' },
  { id: 'clean', name: 'تنضيف' },
  { id: 'xray', name: 'أشعة' },
]`] },
              sol: R`~~~react 240 App.jsx
import { useState } from 'react'
import { services } from './services'

function Header({ count, onClear }) {
  return (
    <h3 id="head">
      اخترت {count} <button id="clear" disabled={count === 0} onClick={onClear}>امسح الكل</button>
    </h3>
  )
}

function ServiceCard({ name, isPicked, onToggle }) {
  return (
    <p className="card">
      {name}{' '}
      <button aria-pressed={isPicked} onClick={onToggle}>{isPicked ? 'شيل' : 'اختار'}</button>
    </p>
  )
}

export default function App() {
  const [pickedIds, setPickedIds] = useState([])

  function handleToggle(id) {
    setPickedIds(pickedIds.includes(id) ? pickedIds.filter(x => x !== id) : [...pickedIds, id])
  }

  return (
    <main>
      <Header count={pickedIds.length} onClear={() => setPickedIds([])} />
      {services.map(s => (
        <ServiceCard
          key={s.id}
          name={s.name}
          isPicked={pickedIds.includes(s.id)}
          onToggle={() => handleToggle(s.id)}
        />
      ))}
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف' },
  { id: 'clean', name: 'تنضيف' },
  { id: 'xray', name: 'أشعة' },
]
~~~

- كل كارت كان ماسك true أو false. الأب محتاج يعرف **مين**، فالـ state بقت array من الـ ids.
- العدد [[pickedIds.length]]، و«امسح الكل» [[setPickedIds([])]]. الاتنين بييجوا ببلاش لما القيمة تبقى في مكانها.
- **الغلطة الشائعة:** تزوّد عدّاد في [[App]] وتسيب [[isPicked]] في الكارت. الرقم هيمشي صح، و«امسح الكل» هيصفّره والكروت لسه مكتوب عليها «شيل». ولو سكّتها بـ [[key]] جديدة مع كل مسح، الكروت كلها بتترمي وتتعمل من الأول عشان رقم.` }
          ],
          sol: R`الخانة شغالة، والقايمة واقفة على الأربعة. الـ state بقت جوه [[SearchBox]]، ومفيش سكة منه لأخوه: الـ props بتنزل بس. (لو نسيت تشيل [[query.trim()]] من القايمة هتقع: [[query]] بقت [[undefined]].)`,
          ref: [{ t: "React: Sharing State Between Components", url: "https://react.dev/learn/sharing-state-between-components" }, { t: "React: Quick Start, Sharing data between components", url: "https://react.dev/learn#sharing-data-between-components" }]
        },
        {
          cmd: "derived state",
          title: "متخزنش في الـ state حاجة تقدر تحسبها",
          learn: R`تبص على أي [[useState]] وتقول: دي أصل، ولا نسخة هتتأخر عنه؟ وتشيل النسخ، وتمنع الحالات المستحيلة، وتسطّح بيانات متداخلة عشان تعديلها يبقى سطر.`,
          out: R`شاشة حجوزات العدد والتفاصيل فيها عمرهم ما بيتأخروا عن القايمة.`,
          pre: [{ to: "react/lifting state up", why: R`مصدر واحد لكل قيمة` }, { to: "react/visual states", why: R`[[status]] واحدة بدل كذا true و false` }, { to: "react/إمتى بيعيد الرسم", why: R`جسم الـ component بيشتغل من الأول مع كل رسمة` }],
          desc: R`الـ derived state قيمة اتحفظت في state مع إنها ممكن تتحسب من حاجة عندك. كل نسخة زي دي محتاجة حد يفتكر يحدّثها. هنا هتشوف ٥ أشكال للمشكلة، وكل واحد بيتصلّح بحذف سطور مش بزيادتها.`,
          example: R`import { useState } from 'react'

const prices = { check: 300, clean: 450, xray: 200 }

export default function Bill() {
  const [counts, setCounts] = useState({ check: 1, clean: 0, xray: 0 })
  const [coupon, setCoupon] = useState('')

  const subtotal = Object.keys(prices).reduce((sum, id) => sum + prices[id] * counts[id], 0)
  const discount = coupon.trim() === 'SAVE10' ? subtotal * 0.1 : 0

  return (
    <main>
      <button onClick={() => setCounts({ ...counts, clean: counts.clean + 1 })}>زوّد تنضيف: {counts.clean}</button>
      <p><label>كوبون <input value={coupon} onChange={e => setCoupon(e.target.value)} /></label></p>
      <p>الإجمالي: {subtotal - discount} جنيه</p>
    </main>
  )
}`,
          try: R`عندك هنا قيمتين state و ٣ أرقام محسوبة. زوّد «عدد الخدمات» و«الخصم وفّرلك كام». قبل ما تكتب: هتحتاج كام [[useState]] زيادة؟`,
          flag: "script",
          deep: {
            why: R`نسختين من نفس الحقيقة معناهم إن كل دالة بتغيّر واحدة لازم تفتكر التانية. الباج مبيظهرش يوم ما تكتبها، بيظهر يوم ما حد يزوّد دالة جديدة.`,
            how: R`الـ component بيتنادى من الأول مع كل رسمة، فأي [[const]] جواه بيتحسب من أحدث props و state. مفيش خطوة «حدّث الإجمالي» تتنسي، لأن مفيش إجمالي محفوظ. ولما الحساب ينتهي، React بتقارن الناتج باللي على الصفحة وبتغيّر الفرق بس: الصفحة مبتتلمسش غير لو الرقم اتغير فعلًا.`,
            when: R`مجاميع، وأعداد، وقوايم مفلترة أو مرتبة، و«الفورم كامل؟»، و«العنصر المختار». لو سألت «أحسبها من إيه؟» ولقيت جواب، متحفظهاش.`,
            mistakes: R`[[useEffect]] كل شغلتها set لقيمة محسوبة (قسم ١). والعنصر المختار نفسه بدل الـ id (قسم ٢). و [[useState(prop)]] وتستنى إنها تمشي مع الأب (قسم ٣). وعكسهم: تشيل حاجة أصلية فعلًا. كلمة البحث والاختيار مبيتحسبوش من حاجة، فمكانهم الـ state.`
          },
          teach: R`## المشكلة: «وصل 1»، والوحيد اللي وصل اتلغى

علّم سلمى «وصلت»، وبعدها الغيها:

~~~react 210 علّم سلمى، وبعدها الغيها App.jsx
import { useState } from 'react'

const first = [
  { id: 1, name: 'سلمى', hasArrived: false },
  { id: 2, name: 'كريم', hasArrived: false },
  { id: 3, name: 'هبة', hasArrived: false },
]

export default function App() {
  const [list, setList] = useState(first)
  const [arrived, setArrived] = useState(0)

  function handleArrive(booking) {
    setList(list.map(b => (b.id === booking.id ? { ...b, hasArrived: !b.hasArrived } : b)))
    setArrived(arrived + (booking.hasArrived ? -1 : 1))
  }

  return (
    <main>
      <h3>وصل {arrived} من {list.length}</h3>
      {list.map(b => (
        <p key={b.id}>
          <label><input type="checkbox" checked={b.hasArrived} onChange={() => handleArrive(b)} /> {b.name}</label>{' '}
          <button onClick={() => setList(list.filter(x => x.id !== b.id))}>الغي</button>
        </p>
      ))}
    </main>
  )
}
~~~

الشاشة بتقول «وصل 1 من 2»، ومفيش حد واصل. دالة الإلغاء نسيت [[arrived]]. ممكن نزوّد السطر، وبكرة «ابدأ يوم جديد» هتنساه برضه.

---

## ١. احسبها وقت الرسم

[[list]] فيها الإجابة أصلًا. شيل سطر الـ state وسطر [[setArrived]]، واكتب مكانهم:

~~~jsx
const arrived = list.filter(b => b.hasArrived).length
~~~

جرّبها في الصندوق. لاحظ إن [[list.length]] من الأول كانت صح دايمًا: محدش حفظها.

### نسخة بتلحق الأصل

حل تاني هتلاقيه في كود كتير، وشكله ذكي: «كل ما الأسعار تتغير، حدّث الإجمالي». [[useEffect]] لسه جاية في الكورس، والسطر ده معناه: بعد ما ترسم، لو [[prices]] اتغيرت، شغّل الدالة دي. افتح الصندوق واقرا الـ Console، وبعدها دوس مرة:

~~~react 170 قارن السطرين App.jsx
import { useEffect, useState } from 'react'

function CopiedTotal({ prices }) {
  const [total, setTotal] = useState(0)
  useEffect(() => {
    setTotal(prices.reduce((sum, price) => sum + price, 0))
  }, [prices])
  console.log('نسخة:', total)
  return <p>نسخة: {total}</p>
}

function CountedTotal({ prices }) {
  const total = prices.reduce((sum, price) => sum + price, 0)
  console.log('محسوبة:', total)
  return <p>محسوبة: {total}</p>
}

export default function App() {
  const [prices, setPrices] = useState([300])
  return (
    <main>
      <button onClick={() => setPrices([...prices, 150])}>ضيف خدمة بـ 150</button>
      <CopiedTotal prices={prices} />
      <CountedTotal prices={prices} />
    </main>
  )
}
~~~

~~~text الـ Console
نسخة: 0
محسوبة: 300
نسخة: 300
        ← الضغطة
نسخة: 300
محسوبة: 450
نسخة: 450
~~~

النسخة اترسمت **مرتين لكل تغيير**، والأولى بالرقم القديم. والرقم القديم ده ممكن يوصل للعين. جرّبنا ٤٠ تغيير ورا بعض وصوّرنا اللي على الشاشة: لما التغيير جه من ضغطة ماوس، الرقم الغلط ظهر تقريبًا في كل مرة. ولما جه من timer (زي رد السيرفر)، في نصهم تقريبًا.

والـ lint بيعترض على [[setTotal]] جوه الـ effect، بقاعدة اسمها [[set-state-in-effect]].

> خايف الحساب يبقى بطيء؟ جمع ألف رقم مبيتحسّش. ولو قست ولقيته تقيل، [[useMemo]] بتحفظ ناتج الحساب من غير ما يبقى state: درس «useMemo و useCallback».

---

## ٢. نفس المعلومة في مكانين

دوس «افتح» قدام كريم، وبعدها عدّل اسمه في الخانة:

~~~react 210 افتح كريم، وعدّل اسمه App.jsx
import { useState } from 'react'

const first = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

export default function App() {
  const [list, setList] = useState(first)
  const [selected, setSelected] = useState(first[0])

  function handleRename(id, name) {
    setList(list.map(b => (b.id === id ? { ...b, name } : b)))
  }

  return (
    <main>
      {list.map(b => (
        <p key={b.id}>
          <input aria-label={'اسم حجز ' + b.id} value={b.name} onChange={e => handleRename(b.id, e.target.value)} />{' '}
          <button onClick={() => setSelected(b)}>افتح</button>
        </p>
      ))}
      <h3>التذكرة باسم: {selected.name}</h3>
    </main>
  )
}
~~~

التذكرة واقفة على الاسم القديم. التعديل عمل object **جديد** في القايمة، و [[selected]] لسه بتشاور على القديم. احفظ أقل حاجة تعرف بيها مين المختار:

~~~jsx
const [selectedId, setSelectedId] = useState(1)
const selected = list.find(b => b.id === selectedId)
~~~

والزرار بقى [[setSelectedId(b.id)]]. ولو الحجز ممكن يتلغي وهو مفتوح، [[find]] هترجّع [[undefined]]، فارسم «اختار حجز» بدل ما [[selected.name]] توقّع الصفحة.

---

## ٣. prop متحطوطة في state

~~~jsx
function PriceTag({ price }) {
  const [shown] = useState(price)
~~~

الأب نزّل السعر لـ 250، والكارت لسه 300. القيمة الابتدائية بتتاخد **أول رسمة بس**، واللي بعد كده بيتساب. استخدم [[price]] نفسها، ولو عايز اسم أقصر: [[const shown = price]].

ساعات ده بالظبط اللي انت عايزه: مسوّدة تبدأ من المحفوظ، وبعدها ملهاش دعوة بيه. ساعتها قولها في اسم الـ prop: [[initialPrice]] أو [[defaultPrice]]. اللي يقراها هيفهم إن أي تغيير بعد كده مش واصل.

---

## ٤. قيمتين بيكدّبوا بعض

دوس، استنى «وصل»، ودوس تاني:

~~~react 170 دوس، استنى، ودوس تاني App.jsx
import { useState } from 'react'

const wait = ms => new Promise(resolve => setTimeout(resolve, ms))

export default function App() {
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)

  async function handleSend() {
    setIsSending(true)
    await wait(800)
    setIsSending(false)
    setIsSent(true)
  }

  return (
    <main>
      <button onClick={handleSend}>ابعت التذكير</button>
      <p>{isSending && 'بنبعت…'} {isSent && 'وصل'}</p>
      <code>isSending: {String(isSending)}, isSent: {String(isSent)}</code>
    </main>
  )
}
~~~

«بنبعت… وصل»، والاتنين true. حالة ملهاش معنى، ووصلتلها بضغطتين. زي «visual states»، الاتنين يبقوا كلمة واحدة: [[const [status, setStatus] = useState('typing')]]، وبعدها [['sending']] و [['sent']]. دلوقتي مفيش ضغطات توصّلك لـ «بيبعت ووصل»، لأن مفيش مكان تتكتب فيه.

عايز الأسامي القديمة عشان الكود يتقري؟ [[const isSending = status === 'sending']]: سطر محسوب، مش state.

---

## ٥. واحدة، ولا كذا واحدة؟

| الحالة | اكتبها |
|---|---|
| بيتغيروا **دايمًا** سوا: [[x]] و [[y]] بتوع نفس النقطة | object واحد: [[{ x, y }]] |
| عددهم مش معروف: خانات المستخدم بيضيفها | array أو object |
| كل واحدة ليها وقتها: البحث، والتاب المفتوح | منفصلين |

الـ object الواحد بيمنع إنك تحدّث نصه وتنسى النص. وتمنه [[...position]] مع كل تعديل جزئي.

---

## ٦. شجرة جوه شجرة: سطّحها

أقسام جواها أقسام جواها خدمات. لو كل قسم شايل أولاده جواه، شيل خدمة في المستوى التالت معناه تنسخ كل اللي فوقها. البديل من قواعد البيانات: كل عنصر في صف لوحده، وكل أب شايل **أرقام** أولاده بس:

~~~text متداخل، ومتسطّح
{ name: 'أسنان',
  children: [
    { name: 'كشف' }, …] }

1: { name: 'أسنان',
     childIds: [3, 4] }
3: { name: 'كشف',
     childIds: [] }
~~~

~~~react 330 شيل «أسنان»، وبص على العدد App.jsx
import { useState } from 'react'

const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)

  function handleRemove(id) {
    const parent = Object.values(nodes).find(n => n.childIds.includes(id))
    setNodes({ ...nodes, [parent.id]: { ...parent, childIds: parent.childIds.filter(c => c !== id) } })
  }

  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={handleRemove} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
~~~

[[Node]] بيرسم نفسه لكل ابن، لحد ما يوصل لواحد من غير أولاد. والشيل في أي عمق بيلمس مستويين بس: الأب، والـ object الكبير.

### اللي اتشال لسه في الذاكرة

شيلت «أسنان» فاختفى ٣ من الشاشة، و«محفوظ» لسه 6: محدش بيشاور عليهم، وقاعدين. في شاشة صغيرة مش مشكلة. في شاشة مفتوحة طول اليوم، شيلهم بأولادهم. بـ Immer:

~~~jsx
updateNodes(draft => {
  const all = Object.values(draft)
  const parent = all.find(n => n.childIds.includes(id))
  parent.childIds = parent.childIds.filter(c => c !== id)
  function removeAll(nodeId) {
    draft[nodeId].childIds.forEach(removeAll)
    delete draft[nodeId]
  }
  removeAll(id)
})
~~~

---

## الخلاصة: ٥ أسئلة قبل أي useState

| اسأل | لو آه |
|---|---|
| أقدر أحسبها من props أو state عندي؟ | [[const]] وقت الرسم |
| نفس البيانات موجودة في مكان تاني؟ | احفظ الـ id، وهات الباقي بـ [[find]] |
| ممكن قيمتين يقولوا عكس بعض؟ | [[status]] واحدة |
| بيتغيروا سوا دايمًا؟ | object واحد |
| لازم أنسخ ٣ مستويات عشان أغيّر حاجة؟ | سطّحها: object بالـ ids |

الهدف واحد: متقدرش تحدّث نص الحقيقة وتنسى النص.

---

## للرجوع: الـ state بتتغير وقت الرسم

الـ set مكانها الـ events. الحالتين دول نادرين. جرّب الأبسط الأول: احسبها، أو صفّر بـ [[key]].

### القيمة عدّت الحد الجديد

في الوثائق: «I want to sync state to a prop». العميل اختار 5 أفراد، وبعدها غيّر لميعاد فيه 3 أماكن:

| الحل | النتيجة |
|---|---|
| الحد في الضغطة: [[setCount(n => Math.min(n + 1, max))]] | تمام طول ما [[max]] ثابت. لو هو اللي نزل، 5 هتفضل على الشاشة |
| محسوبة: [[const shown = Math.min(count, max)]] | 3، ولو رجع للميعاد الأول 5 بترجع |
| [[if (count > max) setCount(max)]] في جسم الـ component | 3 برسمة زيادة، والـ 5 ضاعت |

صفحة الـ lint بتقول إن التالتة loop. جربناها على React 19.3.1 ومحصلش: بعد الـ set الشرط بقى false، فوقفت، و [[eslint-plugin-react-hooks]] 7.1.1 سكت عنها. من غير [[if]] فعلًا بتقع بـ [[Too many re-renders]]. ومع ذلك التانية أحسن: أقل كود، واختيار العميل مبيضيعش.

### محتاج القيمة اللي فاتت

«الطابور زاد ولا قل؟» الـ [[count]] لوحدها مبتقولش. دي قيمة مبتتحسبش من اللي عندك، فاحفظ اللي فات:

~~~react 150 زوّد ونقّص App.jsx
import { useState } from 'react'

function Waiting({ count }) {
  const [prevCount, setPrevCount] = useState(count)
  const [trend, setTrend] = useState('')
  if (count !== prevCount) {
    setPrevCount(count)
    setTrend(count > prevCount ? 'بيزيد' : 'بيقل')
  }
  return <h3>مستنيين {count} {trend}</h3>
}

export default function App() {
  const [count, setCount] = useState(3)
  return (
    <main>
      <button onClick={() => setCount(count + 1)}>وصل واحد</button>{' '}
      <button onClick={() => setCount(count - 1)}>دخل واحد</button>
      <Waiting count={count} />
    </main>
  )
}
~~~

React بترمي الرسمة دي وبتعيدها على طول قبل ما ترسم الأولاد، فمفيش رقم قديم بيوصل للشاشة. شروطها: جوه [[if]]، و [[setPrevCount]] جوه الـ [[if]]، ولنفس الـ component بس.`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`الأسعار ثابتة، فمكانها برّه.`,
            R`الـ component بتاع الفاتورة، ومفيهوش غير قيمتين state.`,
            R`أصل: العدد اللي المستخدم اختاره من كل خدمة.`,
            R`أصل تاني: اللي كتبه في الكوبون.`,
            R`محسوبة: سعر × عدد لكل خدمة، ومجموعين.`,
            R`محسوبة من اللي فوقها: 10٪ لو الكوبون مظبوط.`,
            R`من هنا شكل الشاشة اللي React هترسمه.`,
            R`عنصر واحد بيلم الكل.`,
            R`الضغطة بتغيّر العدد بس، ومحدش بيقول للإجمالي حاجة.`,
            R`خانة الكوبون: قيمتها من الـ state، وكل حرف بيرجعلها.`,
            R`آخر حساب مكتوب في مكانه، من غير اسم.`,
            R`آخر [[<main>]]: كل العناصر اللي فاتت جواه.`,
            R`قفلة القوس.`,
            R`قفلة [[Bill]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**خلّي ولا امسح؟** صفحة حجز بدأت كده. قدام كل سطر اكتب: «أصل»، أو «تتحسب من…»، أو «تتلم مع…». (من قسم ١ لـ ٥)

~~~jsx
const [search, setSearch] = useState('')
const [results, setResults] = useState([])
const [pickedIds, setPickedIds] = useState([])
const [pickedCount, setPickedCount] = useState(0)
const [firstName, setFirstName] = useState('')
const [lastName, setLastName] = useState('')
const [fullName, setFullName] = useState('')
const [isSending, setIsSending] = useState(false)
const [isSent, setIsSent] = useState(false)
const [openService, setOpenService] = useState(null)
~~~

[[results]] هي الخدمات اللي فيها كلمة البحث، و [[openService]] هي object الخدمة المفتوحة.`,
              done: R`١٠ إجابات، وعدد الـ [[useState]] اللي هيفضل.`,
              sol: R`| السطر | الجواب |
|---|---|
| [[search]] | أصل |
| [[results]] | تتحسب من الخدمات و [[search]] بـ [[filter]] |
| [[pickedIds]] | أصل |
| [[pickedCount]] | تتحسب: [[pickedIds.length]] |
| [[firstName]] و [[lastName]] | أصلين: كل واحدة خانة، وبتتغير لوحدها |
| [[fullName]] | تتحسب: [[firstName + ' ' + lastName]] |
| [[isSending]] و [[isSent]] | تتلم في [[status]] واحدة |
| [[openService]] | نسخة. الأصل هو [[openServiceId]]، والباقي [[find]] |

من ١٠ لـ **٦**: [[search]]، [[pickedIds]]، [[firstName]]، [[lastName]]، [[status]]، [[openServiceId]].

**الغلطة الشائعة:** تلم الاسمين في object «عشان أقل». العدد مش الهدف. كل خانة بتتكتب لوحدها، فاللم هيزوّد [[...name]] من غير ما يمنع أي غلطة.` },
            { lvl: "سريع", t: R`**العدّاد اللي بينسى:** خلّص مهمة وامسحها: «خلص» لسه بيعدّها. العددين لازم يمشوا مع القايمة مهما حصل فيها، ولما كل المهام تخلص يظهر سطر «ممكن تقفلوا». (من قسم ١)`,
              done: R`العلامة والمسح ومهمة جديدة في [[tasks.js]]: العددين صح من غير ما أي دالة تلمسهم، وكل تغيير برسمة واحدة.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const [done, setDone] = useState(1)
  const [total, setTotal] = useState(3)

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
    setDone(done + (task.isDone ? -1 : 1))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
    setTotal(total - 1)
  }

  return (
    <main>
      <h3>خلص {done} من {total}</h3>
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]`,
                checks: [
                  { say: R`العلامة والمسح: تخلّص التانية يبقى «خلص 2 من 3»، وتمسح الأولى يبقى «خلص 1 من 2»`, run: R`const n = () => (text('h3').match(/\d+/g) || []).join(); if (n() !== '1,3') return false; await click($$('input')[1]); if (n() !== '2,3') return false; await click($$('button')[0]); return n() === '1,2'` },
                  { say: R`«ممكن تقفلوا» بتظهر لما كله يخلص، وبتختفي لو رجّعت واحدة`, run: R`const s = () => document.body.innerText.includes('ممكن تقفلوا'); if (s()) return false; await click($$('input')[1]); if (s()) return false; await click($$('input')[2]); if (!s()) return false; await click($$('button')[0]); if (!s()) return false; await click($$('input')[0]); return !s()` },
                  { say: R`نسخة تانية من [[App]] بتبدأ من [[tasks.js]]: القايمة في state، مش متغير برّه الـ component`, run: R`await click($$('input')[1]); const c = await render('App'); return /خلص\s*2/.test(text('h3')) && /خلص\s*1/.test(c.querySelector('h3').textContent)` },
                  { say: R`مهمة جديدة خلصانة في [[tasks.js]]: من أول رسمة «خلص 2 من 4»`, run: R`exports('tasks').tasks.push({ id: 9, title: 'سقّي الزرع', isDone: true }); const c = await render('App'); return (c.querySelector('h3')?.textContent.match(/\d+/g) || []).join() === '2,4'` },
                  { say: R`تغيير واحد = رسمة واحدة، والحساب بيتعمل مرة (مفيش نسخة بتلحق القايمة)`, run: R`const a = exports('tasks').tasks, v = a[0].isDone; let n = 0; Object.defineProperty(a[0], 'isDone', { get() { n++; return v }, enumerable: true, configurable: true }); const c = await render('App'), first = n, was = renders('App'); n = 0; await click(c.querySelectorAll('input')[1]); return first > 0 && renders('App') - was === 1 && n < first * 2` },
                  { say: R`العدد بيتعدّ من القايمة مع كل رسمة: علامة اتغيرت، العدد وراها على طول (مفيش عدد محفوظ)`, run: R`const c = await render('App'); exports('tasks').tasks[0].isDone = false; await c.set({}); const on = [...c.querySelectorAll('input')].filter(x => x.checked).length; return c.querySelector('h3').textContent.match(/\d+/)?.[0] === String(on) || /[mM]emo/.test(src)` }
                ],
                bad: [
                  { why: "العدد جوه object واحد مع القايمة: لسه نسخة", code: R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [state, setState] = useState({ list: tasks, done: tasks.filter(t => t.isDone).length })
  const { list, done } = state
  const setList = next => setState({ list: next, done: next.filter(t => t.isDone).length })

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      {done === list.length && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]` },
                  { why: "النسختين محسوبين في الأول من tasks، وكل دالة بتحدّثهم بإيدها", code: R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const [done, setDone] = useState(() => tasks.filter(t => t.isDone).length)
  const [total, setTotal] = useState(tasks.length)

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
    setDone(done + (task.isDone ? -1 : 1))
  }

  function handleRemove(id) {
    setTotal(total - 1)
    if (list.find(t => t.id === id).isDone) setDone(done - 1)
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {total}</h3>
      {done === total && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]` },
                  { why: "النسختين لسه موجودين، والمسح بقى بيحدّثهم: ملف المهام اتغيّر والعدد مكانه", code: R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const [done, setDone] = useState(1)
  const [total, setTotal] = useState(3)

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
    setDone(done + (task.isDone ? -1 : 1))
  }

  function handleRemove(task) {
    setList(list.filter(t => t.id !== task.id))
    setTotal(total - 1)
    if (task.isDone) setDone(done - 1)
  }

  return (
    <main>
      <h3>خلص {done} من {total}</h3>
      {done === total && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>
          <button onClick={() => handleRemove(t)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]` },
                  { why: "نسخة بتتحدث في effect: رسمتين لكل تغيير", code: R`import { useEffect, useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const [done, setDone] = useState(0)
  useEffect(() => {
    setDone(list.filter(t => t.isDone).length)
  }, [list])

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      {done === list.length && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]` },
                  { why: "نسخة بتتصلح في جسم الـ component: الحساب مرتين", code: R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const count = list.filter(t => t.isDone).length
  const [done, setDone] = useState(count)
  if (done !== count) setDone(count)

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      {done === list.length && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]` },
                  { why: "محسوبة مرة في متغير برّه الـ component، ومبتتحسبش تاني", code: R`import { useState } from 'react'
import { tasks } from './tasks'

let done = null

export default function App() {
  const [list, setList] = useState(tasks)
  if (done === null) done = list.filter(t => t.isDone).length

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      {done === list.length && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]` },
                  { why: "الاتنين اتحسبوا من ملف المهام مش من القايمة اللي على الشاشة", code: R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const done = tasks.filter(t => t.isDone).length

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      {done === list.length && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]` }
                ],
                also: [R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const [doneIds, setDoneIds] = useState(tasks.filter(t => t.isDone).map(t => t.id))
  const done = list.filter(t => doneIds.includes(t.id)).length

  function handleToggle(task) {
    setDoneIds(doneIds.includes(task.id) ? doneIds.filter(id => id !== task.id) : [...doneIds, task.id])
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      {done === list.length && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={doneIds.includes(t.id)} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]`,
                  R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const done = list.filter(t => t.isDone).length

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      <p hidden={done < list.length}>ممكن تقفلوا</p>
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]`,
                  R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  let done = 0
  for (const t of list) if (t.isDone) done += 1

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      {done === list.length && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]`,
                  R`import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const done = list.filter(t => t.isDone).length

  function handleToggle(task) {
    setList(list.map(t => ({ ...t, isDone: t.id === task.id ? !t.isDone : t.isDone })))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      {list.every(t => t.isDone) && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]`]
              },
              sol: R`~~~react 260 الحل App.jsx
import { useState } from 'react'
import { tasks } from './tasks'

export default function App() {
  const [list, setList] = useState(tasks)
  const done = list.filter(t => t.isDone).length

  function handleToggle(task) {
    setList(list.map(t => (t.id === task.id ? { ...t, isDone: !t.isDone } : t)))
  }

  function handleRemove(id) {
    setList(list.filter(t => t.id !== id))
  }

  return (
    <main>
      <h3>خلص {done} من {list.length}</h3>
      {done === list.length && <p>ممكن تقفلوا</p>}
      {list.map(t => (
        <p key={t.id}>
          <label><input type="checkbox" checked={t.isDone} onChange={() => handleToggle(t)} /> {t.title}</label>{' '}
          <button onClick={() => handleRemove(t.id)}>امسح</button>
        </p>
      ))}
    </main>
  )
}
//// tasks.js
export const tasks = [
  { id: 1, title: 'اطفي الأجهزة', isDone: true },
  { id: 2, title: 'اقفل الدرج', isDone: false },
  { id: 3, title: 'ابعت مواعيد بكرة', isDone: false },
]
~~~

راح سطرين state وتلات [[set]]. [[done]] كانت محتاجة سطر في كل دالة، ودلوقتي محدش يقدر ينساها.

**الغلطة الشائعة:** تزوّد [[setDone]] في [[handleRemove]]. الشاشة بتتصلح، والرقم 1 لسه مكتوب بالإيد: زوّد مهمة خلصانة في [[tasks.js]] وهتلاقيه غلط من أول رسمة. ولو حسبته من [[tasks]] في الأول وبقيت تحدّثه في كل دالة، هيبقى صح النهارده بس: أول دالة جديدة («خلّص الكل» مثلًا) هتنساه.` },
            { lvl: "تطبيق", t: R`**السعر اللي وقف:** اختار «تنضيف»: السعر لسه بتاع الكشف. صلّح [[Total]] من غير ما الكوبون يتشال لما الخدمة تتغير. [[App]] زي ما هي. (من قسم ٣)`,
              done: R`علّم الكوبون وغيّر الخدمة: 405، والعلامة لسه موجودة.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Total({ service }) {
  const [shown, setShown] = useState(service.price)
  const [hasCoupon, setHasCoupon] = useState(false)

  function handleCoupon() {
    setHasCoupon(!hasCoupon)
    setShown(hasCoupon ? service.price : service.price * 0.9)
  }

  return (
    <section>
      <label><input type="checkbox" checked={hasCoupon} onChange={handleCoupon} /> معايا كوبون 10%</label>
      <h3>تدفع {shown} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [id, setId] = useState('check')
  return (
    <main>
      {services.map(s => <button key={s.id} onClick={() => setId(s.id)}>{s.name}</button>)}
      <Total service={services.find(s => s.id === id)} />
    </main>
  )
}`,
                checks: [
                  { say: R`السعر بيمشي مع الخدمة: 450، ولما ترجع 300`, run: R`const h = () => text('h3').match(/\d+/)?.[0]; if (h() !== '300') return false; await click($$('button')[1]); if (h() !== '450') return false; await click($$('button')[0]); return h() === '300'` },
                  { say: R`الكوبون بيخصم 10%، وبيفضل متعلّم لما الخدمة تتغير`, run: R`const h = () => text('h3').match(/\d+/)?.[0]; await click('input'); if (h() !== '270') return false; await click($$('button')[1]); if (!$('input').checked || h() !== '405') return false; await click('input'); return h() === '450'` },
                  { say: R`نسخة تانية من [[App]] بتبدأ من غير كوبون: العلامة في state، مش متغير برّه الـ component`, run: R`await click('input'); const c = await render('App'); return $('input').checked && !c.querySelector('input').checked && c.querySelector('h3').textContent.includes('300')` },
                  { say: R`خدمة بسعر تاني خالص: [[Total]] بيحسبها، ولو سعرها اتغيّر بيمشي معاه`, run: R`const c = await render('Total', { service: { id: 'x', name: 'أشعة', price: 200 } }), h = () => c.querySelector('h3')?.textContent.match(/\d+/)?.[0]; if (h() !== '200') return false; await c.set({ service: { id: 'x', name: 'أشعة', price: 1000 } }); if (h() !== '1000') return false; await click(c.querySelector('input')); return h() === '900'` },
                  { say: R`تغيير واحد في الخدمة = رسمة واحدة، والسعر بيتقري زي أي رسمة عادية (مفيش نسخة بتلحقه)`, run: R`let n = 0; const S = p => Object.defineProperty({ id: 'x', name: 'أشعة' }, 'price', { get() { n++; return p } }), c = await render('Total', { service: S(200) }); n = 0; await c.set({ service: S(200) }); const usual = n, was = renders('Total'); n = 0; await c.set({ service: S(500) }); return renders('Total') - was === 1 && n <= usual` }
                ],
                bad: [
                  { why: "effect بيلحق السعر: رسمتين لكل تغيير", code: R`import { useEffect, useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Total({ service }) {
  const [hasCoupon, setHasCoupon] = useState(false)
  const [shown, setShown] = useState(service.price)
  useEffect(() => {
    setShown(hasCoupon ? service.price * 0.9 : service.price)
  }, [service, hasCoupon])

  return (
    <section>
      <label>
        <input type="checkbox" checked={hasCoupon} onChange={() => setHasCoupon(!hasCoupon)} /> معايا كوبون 10%
      </label>
      <h3>تدفع {shown} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [id, setId] = useState('check')
  return (
    <main>
      {services.map(s => <button key={s.id} onClick={() => setId(s.id)}>{s.name}</button>)}
      <Total service={services.find(s => s.id === id)} />
    </main>
  )
}` },
                  { why: "السعر بيتصلح في جسم الـ component: الحساب مرتين", code: R`import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Total({ service }) {
  const [hasCoupon, setHasCoupon] = useState(false)
  const now = hasCoupon ? service.price * 0.9 : service.price
  const [shown, setShown] = useState(now)
  if (shown !== now) setShown(now)

  return (
    <section>
      <label>
        <input type="checkbox" checked={hasCoupon} onChange={() => setHasCoupon(!hasCoupon)} /> معايا كوبون 10%
      </label>
      <h3>تدفع {shown} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [id, setId] = useState('check')
  return (
    <main>
      {services.map(s => <button key={s.id} onClick={() => setId(s.id)}>{s.name}</button>)}
      <Total service={services.find(s => s.id === id)} />
    </main>
  )
}` },
                  { why: "key بالخدمة: السعر صح، والكوبون اتشال", code: R`import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Total({ service }) {
  const [hasCoupon, setHasCoupon] = useState(false)
  const shown = hasCoupon ? service.price * 0.9 : service.price

  return (
    <section>
      <label>
        <input type="checkbox" checked={hasCoupon} onChange={() => setHasCoupon(!hasCoupon)} /> معايا كوبون 10%
      </label>
      <h3>تدفع {shown} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [id, setId] = useState('check')
  return (
    <main>
      {services.map(s => <button key={s.id} onClick={() => setId(s.id)}>{s.name}</button>)}
      <Total key={id} service={services.find(s => s.id === id)} />
    </main>
  )
}` },
                  { why: "السعر الأصلي لسه نسخة، والخصم بس هو المحسوب", code: R`import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Total({ service }) {
  const [hasCoupon, setHasCoupon] = useState(false)
  const [price] = useState(service.price)
  const shown = hasCoupon ? price * 0.9 : price

  return (
    <section>
      <label>
        <input type="checkbox" checked={hasCoupon} onChange={() => setHasCoupon(!hasCoupon)} /> معايا كوبون 10%
      </label>
      <h3>تدفع {shown} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [id, setId] = useState('check')
  return (
    <main>
      {services.map(s => <button key={s.id} onClick={() => setId(s.id)}>{s.name}</button>)}
      <Total service={services.find(s => s.id === id)} />
    </main>
  )
}` },
                  { why: "قيمة محفوظة برّه الـ component لكل id: السعر الجديد مش بيوصل", code: R`import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

const seen = {}

function Total({ service }) {
  seen[service.id] ??= service.price
  const [hasCoupon, setHasCoupon] = useState(false)
  const shown = hasCoupon ? seen[service.id] * 0.9 : seen[service.id]

  return (
    <section>
      <label>
        <input type="checkbox" checked={hasCoupon} onChange={() => setHasCoupon(!hasCoupon)} /> معايا كوبون 10%
      </label>
      <h3>تدفع {shown} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [id, setId] = useState('check')
  return (
    <main>
      {services.map(s => <button key={s.id} onClick={() => setId(s.id)}>{s.name}</button>)}
      <Total service={services.find(s => s.id === id)} />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Total({ service }) {
  const [hasCoupon, setHasCoupon] = useState(false)

  return (
    <section>
      <label>
        <input type="checkbox" checked={hasCoupon} onChange={() => setHasCoupon(!hasCoupon)} /> معايا كوبون 10%
      </label>
      <h3>تدفع {service.price * (hasCoupon ? 0.9 : 1)} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [id, setId] = useState('check')
  return (
    <main>
      {services.map(s => <button key={s.id} onClick={() => setId(s.id)}>{s.name}</button>)}
      <Total service={services.find(s => s.id === id)} />
    </main>
  )
}`,
                  R`import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Total({ service: { price } }) {
  const [hasCoupon, setHasCoupon] = useState(false)
  const shown = price - (hasCoupon ? price / 10 : 0)

  return (
    <section>
      <label>
        <input type="checkbox" checked={hasCoupon} onChange={() => setHasCoupon(!hasCoupon)} /> معايا كوبون 10%
      </label>
      <h3>تدفع {shown} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [id, setId] = useState('check')
  return (
    <main>
      {services.map(s => <button key={s.id} onClick={() => setId(s.id)}>{s.name}</button>)}
      <Total service={services.find(s => s.id === id)} />
    </main>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useState } from 'react'

const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
]

function Total({ service }) {
  const [hasCoupon, setHasCoupon] = useState(false)
  const shown = hasCoupon ? service.price * 0.9 : service.price

  return (
    <section>
      <label>
        <input type="checkbox" checked={hasCoupon} onChange={() => setHasCoupon(!hasCoupon)} /> معايا كوبون 10%
      </label>
      <h3>تدفع {shown} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [id, setId] = useState('check')
  return (
    <main>
      {services.map(s => <button key={s.id} onClick={() => setId(s.id)}>{s.name}</button>)}
      <Total service={services.find(s => s.id === id)} />
    </main>
  )
}
~~~

الكوبون اختيار المستخدم، يبقى أصل. السعر جاي من الأب، والناتج بيتحسب من الاتنين.

**الغلطة الشائعة:** [[<Total key={id} …>]]. السعر بيتصلح لأن الـ component بيبدأ من جديد، والكوبون بيروح معاه. الـ [[key]] لما تكون عايز **كل** اللي جواه يتصفّر.

و effect فيه [[setShown]] بيوصّل للرقم الصح، بعد رسمة بالسعر القديم.` },
            { lvl: "تطبيق", t: R`**تفاصيل بتمشي مع القايمة:** اختار «تنضيف»، ودوس «زوّد الكل 50»: التفاصيل واقفة على 450. خلّي [[Services]] تعرض آخر سعر. ولو الخدمة المختارة وقفت، يرجع «اختار خدمة». (من قسم ٢)`,
              done: R`اختار «تنضيف»، ودوس «وقّف أول خدمة»: التفاصيل لسه على تنضيف. دوسها تاني: «اختار خدمة».`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selected, setSelected] = useState(null)
  return (
    <section>
      {services.map(s => <button key={s.id} onClick={() => setSelected(s)}>{s.name}</button>)}
      <h3>{selected ? selected.name + ': ' + selected.price + ' جنيه' : 'اختار خدمة'}</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}`,
                checks: [
                  { say: R`أول ما تفتح «اختار خدمة»، وبعد الاختيار والزيادة التفاصيل بآخر سعر`, run: R`const h = (r = document) => [...r.querySelectorAll('h3')].filter(x => x.getClientRects().length).map(x => x.innerText).join(' '); if (!h().includes('اختار خدمة')) return false; await click($$('section button')[1]); if (!/تنضيف.*450/.test(h())) return false; await click($$('button').find(x => x.textContent.includes('زوّد'))); return /تنضيف.*500/.test(h()) && !h().includes('اختار')` },
                  { say: R`نسخة تانية من [[App]] بتبدأ بـ «اختار خدمة»: الاختيار في state، مش متغير برّه الـ component`, run: R`const h = (r = document) => [...r.querySelectorAll('h3')].filter(x => x.getClientRects().length).map(x => x.innerText).join(' '); await click($$('section button')[1]); return /تنضيف/.test(h()) && h(await render('App')).includes('اختار خدمة')` },
                  { say: R`خدمة قبلها وقفت: المختارة زي ما هي. وقفت هي: «اختار خدمة»`, run: R`const h = (r = document) => [...r.querySelectorAll('h3')].filter(x => x.getClientRects().length).map(x => x.innerText).join(' '); const stop = () => $$('button').find(x => x.textContent.includes('وقّف')); await click($$('section button')[1]); await click(stop()); if (!/تنضيف.*450/.test(h())) return false; await click(stop()); return h().includes('اختار خدمة') && $$('section button').length === 1` },
                  { say: R`قايمة تانية خالص بأسامي وأسعار تانية: التفاصيل من آخر قايمة وصلت`, run: R`const c = await render('Services', { services: [{ id: 7, name: 'قص', price: 120 }, { id: 8, name: 'صبغة', price: 600 }] }), h = () => [...c.querySelectorAll('h3')].filter(x => x.getClientRects().length).map(x => x.innerText).join(' '); await click(c.querySelectorAll('button')[1]); if (!/صبغة.*600/.test(h())) return false; await c.set({ services: [{ id: 8, name: 'صبغة كاملة', price: 650 }] }); return /صبغة كاملة.*650/.test(h())` },
                  { say: R`تغيير واحد في القايمة = رسمة واحدة، والسعر بيتقري زي أي رسمة عادية (مفيش نسخة بتلحقه)`, run: R`let n = 0; const S = p => [Object.defineProperty({ id: 7, name: 'قص' }, 'price', { get() { n++; return p } })], c = await render('Services', { services: S(120) }); await click(c.querySelector('button')); n = 0; await c.set({ services: S(120) }); const usual = n, was = renders('Services'); n = 0; await c.set({ services: S(130) }); return renders('Services') - was === 1 && n <= usual` }
                ],
                bad: [
                  { why: "محفوظ مكانها في القايمة مش الـ id: وقفت واحدة قبلها فاتنقل الاختيار", code: R`import { useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selectedId, setSelectedId] = useState(null)
  const selected = services[selectedId]
  return (
    <section>
      {services.map((s, i) => <button key={s.id} onClick={() => setSelectedId(i)}>{s.name}</button>)}
      <h3>{selected ? selected.name + ': ' + selected.price + ' جنيه' : 'اختار خدمة'}</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}` },
                  { why: "المختارة وقفت، و find رجّعت undefined من غير حراسة", code: R`import { useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selectedId, setSelectedId] = useState(null)
  const selected = services.find(s => s.id === selectedId)
  return (
    <section>
      {services.map(s => <button key={s.id} onClick={() => setSelectedId(s.id)}>{s.name}</button>)}
      <h3>{selectedId ? selected.name + ': ' + selected.price + ' جنيه' : 'اختار خدمة'}</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}` },
                  { why: "effect بيدوّر على النسخة الجديدة بعد كل رسمة", code: R`import { useEffect, useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selectedId, setSelectedId] = useState(null)
  const [selected, setSelected] = useState()
  useEffect(() => {
    setSelected(services.find(s => s.id === selectedId))
  }, [services, selectedId])
  return (
    <section>
      {services.map(s => <button key={s.id} onClick={() => setSelectedId(s.id)}>{s.name}</button>)}
      <h3>{selected ? selected.name + ': ' + selected.price + ' جنيه' : 'اختار خدمة'}</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}` },
                  { why: "key بيتغير مع القايمة: الاختيار بيروح", code: R`import { useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selectedId, setSelectedId] = useState(null)
  const selected = services.find(s => s.id === selectedId)
  return (
    <section>
      {services.map(s => <button key={s.id} onClick={() => setSelectedId(s.id)}>{s.name}</button>)}
      <h3>{selected ? selected.name + ': ' + selected.price + ' جنيه' : 'اختار خدمة'}</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services key={services.map(s => s.price).join()} services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}` },
                  { why: "نسخة بتتصلح في جسم الـ component", code: R`import { useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selectedId, setSelectedId] = useState(null)
  const [selected, setSelected] = useState()
  const fresh = services.find(s => s.id === selectedId)
  if (selected?.price !== fresh?.price || selected?.id !== fresh?.id) setSelected(fresh)
  return (
    <section>
      {services.map(s => <button key={s.id} onClick={() => setSelectedId(s.id)}>{s.name}</button>)}
      <h3>{selected ? selected.name + ': ' + selected.price + ' جنيه' : 'اختار خدمة'}</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selectedId, setSelectedId] = useState(null)
  const selected = services.find(s => s.id === selectedId)
  return (
    <section>
      {services.map(s => <button key={s.id} onClick={() => setSelectedId(s.id)}>{s.name}</button>)}
      <h3 hidden={!!selected}>اختار خدمة</h3>
      <h3 hidden={!selected}>{selected?.name}: {selected?.price} جنيه</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}`,
                  R`import { useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selectedId, setSelectedId] = useState(null)
  const selected = services.find(s => s.id === selectedId)
  return (
    <section>
      {services.map(s => <button key={s.id} onClick={() => setSelectedId(s.id)}>{s.name}</button>)}
      <h3>{selected === undefined ? 'اختار خدمة' : <>{selected.name}: {selected.price} جنيه</>}</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}`,
                  R`import { useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selectedId, setSelectedId] = useState('')
  const selected = services.filter(s => s.id === selectedId)[0]
  return (
    <section>
      {services.map(s => <button key={s.id} onClick={() => setSelectedId(s.id)}>{s.name}</button>)}
      <h3>{selected ? selected.name + ': ' + selected.price + ' جنيه' : 'اختار خدمة'}</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useState } from 'react'

const first = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]

function Services({ services }) {
  const [selectedId, setSelectedId] = useState(null)
  const selected = services.find(s => s.id === selectedId)
  return (
    <section>
      {services.map(s => <button key={s.id} onClick={() => setSelectedId(s.id)}>{s.name}</button>)}
      <h3>{selected ? selected.name + ': ' + selected.price + ' جنيه' : 'اختار خدمة'}</h3>
    </section>
  )
}

export default function App() {
  const [services, setServices] = useState(first)
  return (
    <main>
      <Services services={services} />
      <button onClick={() => setServices(services.map(s => ({ ...s, price: s.price + 50 })))}>زوّد الكل 50</button>
      <button onClick={() => setServices(services.slice(1))}>وقّف أول خدمة</button>
    </main>
  )
}
~~~

الـ state فيها رد على سؤال واحد: «اختار مين؟». «سعرها كام؟» سؤال للقايمة.

**الغلطة الشائعة:** تحفظ رقم مكانها ([[i]]) بدل الـ id. وقفت أول خدمة، فكل واحدة اتقدمت خطوة، والتفاصيل نطت على الأشعة من غير ما حد يختارها.

والتانية [[selectedId ? …]]: الـ id لسه محفوظ بعد ما الخدمة وقفت، والقراية من [[undefined]] بتوقّع الصفحة. اسأل عن [[selected]] نفسها.` },
            { lvl: "تطبيق", t: R`**5 أفراد في ميعاد فيه 3:** في ميعاد 5:00 وصّل العدد لـ 5، وبعدها اختار 6:00: 5 من 3، وزرار + لسه شغال. المطلوب العدد ميعدّيش المتاح. ولو رجع لـ 5:00 يلاقي اختياره. (من «للرجوع»)`,
              done: R`5، وبعد 6:00 يبقى 3 و + مقفول. ترجع 5:00 يبقى 5. و − وانت على 3 بتنزّل لـ 2 من أول دوسة.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

const slots = [{ time: '5:00', seats: 6 }, { time: '6:00', seats: 3 }]

function Seats({ max }) {
  const [count, setCount] = useState(1)
  return (
    <section>
      <button disabled={count === 1} onClick={() => setCount(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button disabled={count === max} onClick={() => setCount(count + 1)}>+</button>
      <p>المتاح {max}</p>
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(slots[0])
  return (
    <main>
      {slots.map(s => <button key={s.time} onClick={() => setSlot(s)}>{s.time}</button>)}
      <Seats max={slot.seats} />
    </main>
  )
}`,
                checks: [
                  { say: R`5 أفراد، وبعد 6:00 العدد 3 و + مقفول`, run: R`const b = $$('section button'); for (let i = 0; i < 4; i++) await click(b[1]); if (text('b') !== '5') return false; await click($$('button')[1]); return text('b') === '3' && $$('section button')[1].disabled` },
                  { say: R`رجع لـ 5:00: اختياره 5 لسه موجود`, run: R`const b = $$('section button'); for (let i = 0; i < 4; i++) await click(b[1]); await click($$('button')[1]); await click($$('button')[0]); return text('b') === '5' && !$$('section button')[1].disabled` },
                  { say: R`وهو على 3 في 6:00، دوسة − واحدة بتخليها 2`, run: R`const b = $$('section button'); for (let i = 0; i < 4; i++) await click(b[1]); await click($$('button')[1]); await click($$('section button')[0]); if (text('b') !== '2') return false; await click($$('button')[0]); return text('b') === '2'` },
                  { say: R`أي حد تاني: من 8 لـ 2 لـ 8، والعدد من 1 لحد المتاح`, run: R`const c = await render('Seats', { max: 8 }), b = i => c.querySelectorAll('button')[i], n = () => c.querySelector('b')?.textContent; if (!b(0).disabled) return false; for (let i = 0; i < 9; i++) if (!b(1).disabled) await click(b(1)); if (n() !== '8') return false; await c.set({ max: 2 }); if (n() !== '2' || !b(1).disabled) return false; await c.set({ max: 8 }); return n() === '8'` },
                  { say: R`نسخة تانية من [[App]] بتبدأ من 1: العدد في state، مش متغير برّه الـ component`, run: R`await click($$('section button')[1]); const c = await render('App'); return text('b') === '2' && c.querySelector('b').textContent.trim() === '1'` }
                ],
                bad: [
                  { why: "if (count > max) في الجسم: 3 صح، والـ 5 ضاعت", code: R`import { useState } from 'react'

const slots = [{ time: '5:00', seats: 6 }, { time: '6:00', seats: 3 }]

function Seats({ max }) {
  const [count, setWanted] = useState(1)
  if (count > max) setWanted(max)
  return (
    <section>
      <button disabled={count === 1} onClick={() => setWanted(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button disabled={count === max} onClick={() => setWanted(count + 1)}>+</button>
      <p>المتاح {max}</p>
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(slots[0])
  return (
    <main>
      {slots.map(s => <button key={s.time} onClick={() => setSlot(s)}>{s.time}</button>)}
      <Seats max={slot.seats} />
    </main>
  )
}` },
                  { why: "المعروض بس اللي متحسب: − بتنقص من 5 المستخبية", code: R`import { useState } from 'react'

const slots = [{ time: '5:00', seats: 6 }, { time: '6:00', seats: 3 }]

function Seats({ max }) {
  const [wanted, setWanted] = useState(1)
  const count = Math.min(wanted, max)
  return (
    <section>
      <button disabled={count === 1} onClick={() => setWanted(wanted - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button disabled={count === max} onClick={() => setWanted(count + 1)}>+</button>
      <p>المتاح {max}</p>
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(slots[0])
  return (
    <main>
      {slots.map(s => <button key={s.time} onClick={() => setSlot(s)}>{s.time}</button>)}
      <Seats max={slot.seats} />
    </main>
  )
}` },
                  { why: "الحد في ضغطة + بس", code: R`import { useState } from 'react'

const slots = [{ time: '5:00', seats: 6 }, { time: '6:00', seats: 3 }]

function Seats({ max }) {
  const [count, setWanted] = useState(1)
  return (
    <section>
      <button disabled={count === 1} onClick={() => setWanted(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button disabled={count === max} onClick={() => setWanted(Math.min(count + 1, max))}>+</button>
      <p>المتاح {max}</p>
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(slots[0])
  return (
    <main>
      {slots.map(s => <button key={s.time} onClick={() => setSlot(s)}>{s.time}</button>)}
      <Seats max={slot.seats} />
    </main>
  )
}` },
                  { why: "key بالميعاد: العدد بيرجع 1", code: R`import { useState } from 'react'

const slots = [{ time: '5:00', seats: 6 }, { time: '6:00', seats: 3 }]

function Seats({ max }) {
  const [wanted, setWanted] = useState(1)
  const count = Math.min(wanted, max)
  return (
    <section>
      <button disabled={count === 1} onClick={() => setWanted(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button disabled={count === max} onClick={() => setWanted(count + 1)}>+</button>
      <p>المتاح {max}</p>
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(slots[0])
  return (
    <main>
      {slots.map(s => <button key={s.time} onClick={() => setSlot(s)}>{s.time}</button>)}
      <Seats key={slot.time} max={slot.seats} />
    </main>
  )
}` },
                  { why: "effect بينزّل العدد: نفس ضياع الاختيار، وبعد رسمة غلط", code: R`import { useEffect, useState } from 'react'

const slots = [{ time: '5:00', seats: 6 }, { time: '6:00', seats: 3 }]

function Seats({ max }) {
  const [count, setWanted] = useState(1)
  useEffect(() => {
    if (count > max) setWanted(max)
  }, [count, max])
  return (
    <section>
      <button disabled={count === 1} onClick={() => setWanted(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button disabled={count === max} onClick={() => setWanted(count + 1)}>+</button>
      <p>المتاح {max}</p>
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(slots[0])
  return (
    <main>
      {slots.map(s => <button key={s.time} onClick={() => setSlot(s)}>{s.time}</button>)}
      <Seats max={slot.seats} />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const slots = [{ time: '5:00', seats: 6 }, { time: '6:00', seats: 3 }]

function Seats({ max }) {
  const [wanted, setWanted] = useState(1)
  const count = wanted > max ? max : wanted
  return (
    <section>
      <button disabled={count === 1} onClick={() => setWanted(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button disabled={wanted >= max} onClick={() => setWanted(count + 1)}>+</button>
      <p>المتاح {max}</p>
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(slots[0])
  return (
    <main>
      {slots.map(s => <button key={s.time} onClick={() => setSlot(s)}>{s.time}</button>)}
      <Seats max={slot.seats} />
    </main>
  )
}`,
                  R`import { useState } from 'react'

const slots = [{ time: '5:00', seats: 6 }, { time: '6:00', seats: 3 }]

function Seats({ max }) {
  const [wanted, setWanted] = useState(1)
  const count = Math.min(wanted, max)
  return (
    <section>
      <button disabled={count <= 1} onClick={() => setWanted(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button disabled={count === max} onClick={() => setWanted(n => Math.min(n, max) + 1)}>+</button>
      <p>المتاح {max}</p>
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(slots[0])
  return (
    <main>
      {slots.map(s => <button key={s.time} onClick={() => setSlot(s)}>{s.time}</button>)}
      <Seats max={slot.seats} />
    </main>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useState } from 'react'

const slots = [{ time: '5:00', seats: 6 }, { time: '6:00', seats: 3 }]

function Seats({ max }) {
  const [wanted, setWanted] = useState(1)
  const count = Math.min(wanted, max)
  return (
    <section>
      <button disabled={count === 1} onClick={() => setWanted(count - 1)}>−</button>{' '}
      <b>{count}</b>{' '}
      <button disabled={count === max} onClick={() => setWanted(count + 1)}>+</button>
      <p>المتاح {max}</p>
    </section>
  )
}

export default function App() {
  const [slot, setSlot] = useState(slots[0])
  return (
    <main>
      {slots.map(s => <button key={s.time} onClick={() => setSlot(s)}>{s.time}</button>)}
      <Seats max={slot.seats} />
    </main>
  )
}
~~~

[[wanted]] هي اللي طلبه، و [[count]] اللي ينفع دلوقتي. الشاشة والزراير كلها من [[count]].

**الغلطة الشائعة:** تعرض [[count]] وتسيب [[setWanted(wanted - 1)]]. وهو شايف 3 بيدوس −، فالـ 5 المستخبية تبقى 4، والشاشة لسه 3: زرار شكله عطلان.

والتانية [[if (count > max) setCount(max)]]: العدد صح، والـ 5 ضاعت.` },
            { lvl: "تحدي", t: R`**شيل القسم بكل اللي تحته:** «محفوظ» بيقول 6 بعد ما نشيل «أسنان». كمّل [[removeNode]] في [[tree.js]]: ترجّع object جديد من غير القسم وكل اللي تحته في أي عمق، والأب ميشاورش عليه. الـ object القديم ميتلمسش. (من قسم ٦)`,
              done: R`«أسنان» تسيب 3 محفوظين. وشجرة من ٧ مستويات بتتشال من نصها صح، واللي دخل للدالة زي ما هو.`,
              work: { react: true, h: 330, file: "App.jsx",
                start: R`import { useState } from 'react'
import { first, removeNode } from './tree'

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)
  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={id => setNodes(removeNode(nodes, id))} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
//// tree.js
export const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

export function removeNode(nodes, id) {
  const parent = Object.values(nodes).find(n => n.childIds.includes(id))
  return { ...nodes, [parent.id]: { ...parent, childIds: parent.childIds.filter(c => c !== id) } }
}`,
                checks: [
                  { say: R`في الصفحة: شيل «أسنان» يسيب 3 محفوظين، و«صالون» و«قص» مكانهم`, run: R`const b = $$('button'); if (b.length !== 5) return false; await click(b[0]); return /محفوظ: 3\b/.test(text('p')) && text().includes('صالون') && text().includes('قص') && !text().includes('أسنان') && errors().length === 0` },
                  { say: R`شجرة من ٧ مستويات: الشيل من النص بياخد كل اللي تحته، والباقي كامل`, run: R`const t = { 0: { id: 0, childIds: [10, 20] }, 10: { id: 10, childIds: [11] }, 11: { id: 11, childIds: [12, 13] }, 12: { id: 12, childIds: [14] }, 13: { id: 13, childIds: [] }, 14: { id: 14, childIds: [15] }, 15: { id: 15, childIds: [16] }, 16: { id: 16, childIds: [] }, 20: { id: 20, childIds: [21] }, 21: { id: 21, childIds: [] } }; const r = exports('tree').removeNode(t, 11); return !!r && Object.keys(r).join() === '0,10,20,21' && r[10].childIds.length === 0 && r[0].childIds.join() === '10,20' && r[20].childIds.join() === '21'` },
                  { say: R`عنصر من غير أولاد: هو بس اللي بيتشال، والأب مش بيشاور عليه`, run: R`const t = { 0: { id: 0, childIds: [1, 2, 3] }, 1: { id: 1, childIds: [] }, 2: { id: 2, childIds: [] }, 3: { id: 3, childIds: [] } }; const r = exports('tree').removeNode(t, 2); return !!r && Object.keys(r).join() === '0,1,3' && r[0].childIds.join() === '1,3'` },
                  { say: R`الـ object اللي دخل للدالة زي ما هو بعدها، بكل اللي جواه`, run: R`const t = structuredClone(exports('tree').first), was = JSON.stringify(t); const r = exports('tree').removeNode(t, 1); return !!r && r !== t && JSON.stringify(t) === was` }
                ],
                bad: [
                  { why: "مستويين بس تحت العنصر: اللي أعمق لسه محفوظ", code: R`import { useState } from 'react'
import { first, removeNode } from './tree'

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)
  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={id => setNodes(removeNode(nodes, id))} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
//// tree.js
export const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

export function removeNode(nodes, id) {
  const next = { ...nodes }

  function drop(nodeId) {
    nodes[nodeId].childIds.forEach(c => { nodes[c].childIds.forEach(g => delete next[g]); delete next[c] })
    delete next[nodeId]
  }
  drop(id)

  const parent = Object.values(next).find(n => n.childIds.includes(id))
  next[parent.id] = { ...parent, childIds: parent.childIds.filter(c => c !== id) }
  return next
}` },
                  { why: "الأولاد المباشرين بس: الأحفاد لسه محفوظين", code: R`import { useState } from 'react'
import { first, removeNode } from './tree'

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)
  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={id => setNodes(removeNode(nodes, id))} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
//// tree.js
export const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

export function removeNode(nodes, id) {
  const next = { ...nodes }

  function drop(nodeId) {
    delete next[nodeId]
  }
  nodes[id].childIds.forEach(drop)
  drop(id)

  const parent = Object.values(next).find(n => n.childIds.includes(id))
  next[parent.id] = { ...parent, childIds: parent.childIds.filter(c => c !== id) }
  return next
}` },
                  { why: "بيمسح من الـ object القديم نفسه", code: R`import { useState } from 'react'
import { first, removeNode } from './tree'

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)
  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={id => setNodes(removeNode(nodes, id))} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
//// tree.js
export const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

export function removeNode(nodes, id) {
  const next = nodes

  function drop(nodeId) {
    next[nodeId].childIds.forEach(drop)
    delete next[nodeId]
  }
  drop(id)

  const parent = Object.values(next).find(n => n.childIds.includes(id))
  next[parent.id] = { ...parent, childIds: parent.childIds.filter(c => c !== id) }
  return next
}` },
                  { why: "نسخة من برّه بس، و splice في array الأب القديمة", code: R`import { useState } from 'react'
import { first, removeNode } from './tree'

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)
  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={id => setNodes(removeNode(nodes, id))} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
//// tree.js
export const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

export function removeNode(nodes, id) {
  const next = { ...nodes }

  function drop(nodeId) {
    nodes[nodeId].childIds.forEach(drop)
    delete next[nodeId]
  }
  drop(id)

  const parent = Object.values(next).find(n => n.childIds.includes(id))
  parent.childIds.splice(parent.childIds.indexOf(id), 1)
  return next
}` },
                  { why: "العناصر اتمسحت والأب لسه بيشاور عليها: الصفحة بتقع", code: R`import { useState } from 'react'
import { first, removeNode } from './tree'

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)
  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={id => setNodes(removeNode(nodes, id))} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
//// tree.js
export const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

export function removeNode(nodes, id) {
  const next = { ...nodes }

  function drop(nodeId) {
    nodes[nodeId].childIds.forEach(drop)
    delete next[nodeId]
  }
  drop(id)

  const parent = Object.values(next).find(n => n.childIds.includes(id))
  return next
}` }
                ],
                also: [R`import { useState } from 'react'
import { first, removeNode } from './tree'

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)
  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={id => setNodes(removeNode(nodes, id))} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
//// tree.js
export const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

export function removeNode(nodes, id) {
  const next = structuredClone(nodes)

  function drop(nodeId) {
    nodes[nodeId].childIds.forEach(drop)
    delete next[nodeId]
  }
  drop(id)

  const parent = Object.values(next).find(n => n.childIds.includes(id))
  next[parent.id] = { ...parent, childIds: parent.childIds.filter(c => c !== id) }
  return next
}`,
                  R`import { useState } from 'react'
import { first, removeNode } from './tree'

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)
  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={id => setNodes(removeNode(nodes, id))} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
//// tree.js
export const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

export function removeNode(nodes, id) {
  const under = nodeId => [nodeId, ...nodes[nodeId].childIds.flatMap(under)]
  const gone = under(id)
  const kept = Object.values(nodes).filter(n => !gone.includes(n.id))
  return Object.fromEntries(kept.map(n => [n.id, { ...n, childIds: n.childIds.filter(c => c !== id) }]))
}`]
              },
              sol: R`~~~react 330 شيل «أسنان»: محفوظ 3 App.jsx
import { useState } from 'react'
import { first, removeNode } from './tree'

function Node({ id, nodes, onRemove }) {
  const node = nodes[id]
  return (
    <li>
      {node.name} {id !== 0 && <button onClick={() => onRemove(id)}>شيل</button>}
      <ul>{node.childIds.map(child => <Node key={child} id={child} nodes={nodes} onRemove={onRemove} />)}</ul>
    </li>
  )
}

export default function App() {
  const [nodes, setNodes] = useState(first)
  return (
    <main>
      <ul><Node id={0} nodes={nodes} onRemove={id => setNodes(removeNode(nodes, id))} /></ul>
      <p>محفوظ: {Object.keys(nodes).length} عناصر</p>
    </main>
  )
}
//// tree.js
export const first = {
  0: { id: 0, name: 'خدماتنا', childIds: [1, 2] },
  1: { id: 1, name: 'أسنان', childIds: [3, 4] },
  2: { id: 2, name: 'صالون', childIds: [5] },
  3: { id: 3, name: 'كشف', childIds: [] },
  4: { id: 4, name: 'تنضيف', childIds: [] },
  5: { id: 5, name: 'قص', childIds: [] },
}

export function removeNode(nodes, id) {
  const next = { ...nodes }

  function drop(nodeId) {
    nodes[nodeId].childIds.forEach(drop)
    delete next[nodeId]
  }
  drop(id)

  const parent = Object.values(next).find(n => n.childIds.includes(id))
  next[parent.id] = { ...parent, childIds: parent.childIds.filter(c => c !== id) }
  return next
}
~~~

[[drop]] بتنزل للأولاد الأول، وبعدها تمسح نفسها من **النسخة**. القراية من [[nodes]]، والمسح من [[next]].

[[{ ...nodes }]] نسخة من برّه بس، وده كفاية: المسح بيلمس الـ object الكبير، والأب بيتعمله object جديد.

**الغلطة الشائعة:** [[parent.childIds.splice(…)]]. الـ object الكبير جديد، والأب جواه هو القديم نفسه، فاتعدّل في النسختين. لو الصفحة فيها «رجوع»، النسخة القديمة هتطلع ناقصة.` }
          ],
          sol: R`ولا واحدة. العدد [[Object.values(counts).reduce((sum, n) => sum + n, 0)]]، والتوفير هو [[discount]] نفسها، متكتبة في مكان تاني. اكتب [[SAVE10]] وزوّد تنضيفتين: 1 + 2 = 3 خدمات، و 1200 ناقص 120 يبقى 1080.`,
          ref: [{ t: "React: Choosing the State Structure", url: "https://react.dev/learn/choosing-the-state-structure" }, { t: "React: useState, Storing information from previous renders", url: "https://react.dev/reference/react/useState#storing-information-from-previous-renders" }, { t: "React: set-state-in-render", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-render" }]
        },
        {
          cmd: "لعبة tic-tac-toe",
          title: "الـ tutorial الرسمي: X و O بتاريخ الحركات في ملف واحد",
          learn: R`تبني اللعبة اللي وثائق React بتبدأ بيها، من مربع واحد لحد زرار بيرجّعك لأي حركة، وتشوف بعينك ليه «انسخ وبعدين عدّل» هو اللي خلّى الرجوع ممكن.`,
          out: R`لعبة شغالة في ملف واحد بـ ٥ commits، وكل حركة فيها ينفع ترجعلها وتلعب من عندها.`,
          pre: [{ to: "react/lifting state up", why: R`التسعة مربعات محتاجين صاحب واحد` }, { to: "react/derived state", why: R`الفايز والدور بيتحسبوا` }, { to: "react/arrays في الـ state", why: R`نسخة قبل أي تعديل` }, { to: "react/key", why: R`إمتى الترتيب ينفع مفتاح` }],
          desc: R`ده مشروع React الرسمي للمبتدئين، ومعظم اللي فيه خدته: components و props و state. الدرس بيعدّي على دول بسرعة وبيقف عند الجديد: تاريخ الحركات، والرجوع فيه.`,
          example: R`const [history, setHistory] = useState([Array(9).fill(null)])
const [move, setMove] = useState(0)

const squares = history[move]
const xIsNext = move % 2 === 0

function handlePlay(next) {
  const kept = [...history.slice(0, move + 1), next]
  setHistory(kept)
  setMove(kept.length - 1)
}`,
          try: R`العب ٤ حركات في صندوق الخطوة ٤، وارجع لـ «حركة 1»، والعب. قبل ما تدوس: هيبقى فيه كام زرار، والدور على مين؟`,
          flag: "script",
          deep: {
            why: R`الرجوع لحركة (undo) شكله ميزة صعبة. لو كل تعديل بيعمل نسخة جديدة، القديم موجود لوحده، والرجوع بيبقى «اعرض رقم كذا». ونفس الفكرة في محرر نصوص، وسلة مشتريات، ورسم.`,
            how: R`الـ state حاجتين: كل اللوحات اللي حصلت، ورقم اللي معروضة. الضغطة بتزوّد لوحة، والرجوع بيغيّر الرقم بس. اللوحات القديمة محدش بيلمسها. ولما الرقم يتغير، React بترسم من جديد، فاللوحة والدور والفايز بيتحسبوا من اللوحة اللي الرقم بيشاور عليها. ولو لعبت وانت راجع، اللي بعد الرقم بيتقص الأول، واللوحة الجديدة بتبقى آخر واحدة.`,
            when: R`تاريخ كامل زي ده مناسب لبيانات صغيرة: لعبة، فورم، قايمة. لو الحاجة كبيرة، حط حد أقصى لعدد النسخ، أو احفظ اللي اتغير بس.`,
            mistakes: R`تعدّل اللوحة نفسها بدل نسخة (الخطوة ٥). وتزوّد الحركة على التاريخ كله بعد الرجوع، من غير [[slice(0, move + 1)]] (الخطوة ٤). و [[onSquareClick={handleClick(i)}]]: دي بتنادي الدالة وقت الرسم، ومحتاجة [[() =>]] قبلها.`
          },
          teach: R`## المشكلة: زرار الرجوع مبيرجّعش

العب ٣ أو ٤ حركات، وبعدها دوس «البداية»:

~~~reactview 260 العب، وبعدها دوس البداية App.tsx
import { useState } from 'react'
import './App.css'

type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}

function Square({ label, value, onSquareClick }: { label: string; value: Cell; onSquareClick: () => void }) {
  return (
    <button className="square" aria-label={label + ': ' + (value ?? 'فاضي')} onClick={onSquareClick}>
      {value}
    </button>
  )
}

type BoardProps = { xIsNext: boolean; squares: Cell[]; onPlay: (next: Cell[]) => void }

function Board({ xIsNext, squares, onPlay }: BoardProps) {
  const winner = getWinner(squares)

  function handleClick(i: number) {
    if (winner || squares[i]) return
    const next = squares
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <section>
      <h3>{winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')}</h3>
      <div className="board">
        {squares.map((value, i) => (
          <Square key={i} label={'مربع ' + (i + 1)} value={value} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <Board xIsNext={xIsNext} squares={squares} onPlay={handlePlay} />
      <ol>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
          </li>
        ))}
      </ol>
    </main>
  )
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}
~~~

الدور رجع لـ X، واللوحة لسه مليانة. زراير الرجوع سليمة، والعيب في سطر واحد في مكان تاني. هتبني اللعبة من الأول، وهتعمل الغلطة دي بإيدك في الخطوة ٥.

---

## التجهيز

مشروع جديد جنب [[react-lab]]. لو سألك يسطّب ويشغّل دلوقتي، اختار [[No]]:

~~~bash
npm create vite@latest xo -- --template react-ts --eslint
cd xo
npm install
~~~

نضّف القالب زي درس «npm create vite»، وبعدها:

~~~bash
git init
git add .
git commit -m "start from the template"
npm run dev
~~~

كله في [[src/App.tsx]]، والشكل في [[src/App.css]]. السيرفر شغال في الـ terminal ده، فافتح terminal تاني جوه [[xo]] لأوامر [[git]]. بعد كل خطوة جرّب، وبعدها:

~~~bash
git commit -am "nine squares"
~~~

---

## الخطوة ١: تسعة مربعات

~~~react 230 دوس على كذا مربع App.tsx
import { useState } from 'react'
import './App.css'

function Square({ label }: { label: string }) {
  const [value, setValue] = useState('')
  return (
    <button className="square" aria-label={label} onClick={() => setValue('X')}>
      {value}
    </button>
  )
}

export default function App() {
  return (
    <div className="board">
      {Array(9)
        .fill(null)
        .map((_, i) => (
          <Square key={i} label={'مربع ' + (i + 1)} />
        ))}
    </div>
  )
}
//// App.css
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}
~~~

[[Array(9).fill(null)]] تسع خانات فاضية، والـ CSS بيرصّهم ٣ في كل صف. والـ [[aria-label]] عشان الزرار الفاضي يتقري.

كل مربع فاكر نفسه بس. مين كسب؟ محدش يعرف: السؤال عن التسعة مع بعض، وكل واحد مخبّي جزء.

---

## الخطوة ٢: اللوحة عند الأب

حالة المربعات كلها في array واحدة عند [[App]]، زي درس «lifting state up». والمربع بيستقبل قيمته ودالة. ومعاها الأدوار:

~~~react 260 X وبعده O، ومحدش بيكسب لسه App.tsx
import { useState } from 'react'
import './App.css'

type Cell = 'X' | 'O' | null

function Square({ label, value, onSquareClick }: { label: string; value: Cell; onSquareClick: () => void }) {
  return (
    <button className="square" aria-label={label + ': ' + (value ?? 'فاضي')} onClick={onSquareClick}>
      {value}
    </button>
  )
}

type BoardProps = { xIsNext: boolean; squares: Cell[]; onPlay: (next: Cell[]) => void }

function Board({ xIsNext, squares, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <section>
      <h3>الدور على {xIsNext ? 'X' : 'O'}</h3>
      <div className="board">
        {squares.map((value, i) => (
          <Square key={i} label={'مربع ' + (i + 1)} value={value} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [squares, setSquares] = useState<Cell[]>(Array(9).fill(null))
  const xIsNext = squares.filter(Boolean).length % 2 === 0

  return (
    <main className="game">
      <Board xIsNext={xIsNext} squares={squares} onPlay={setSquares} />
    </main>
  )
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}
~~~

الجديد تلات حاجات:

- **[[squares.slice()]]**: نسخة من الـ array، زي [[...squares]] جوه array جديدة. هنرجعلها.
- **الـ [[return]] في أول [[handleClick]]**: مربع مليان؟ الضغطة متعملش حاجة.
- **[[xIsNext]] محسوبة**: عدد المليان زوجي يبقى الدور على X.

~~~bash
git commit -am "one board in App, taking turns"
~~~

---

## الخطوة ٣: مين كسب؟

كمّل صف كله X: اللعبة مش واخدة بالها. زوّد ٤ حتت في نفس الملف:

1. فوق [[Square]]: [[lines]]، الـ ٨ خطوط، وكل خط أرقام ٣ مربعات. و [[getWinner]] بتدوّر على خط أوله مش فاضي، والاتنين التانيين زيه.
2. أول سطر في [[Board]]: [[const winner = getWinner(squares)]]. محسوبة، مش state.
3. في الـ [[if]]: [[winner ||]]، فاللعب بيقف.
4. الـ [[<h3>]]: لو فيه فايز، قول مين.

~~~react 260 العب لحد ما حد يكسب App.tsx
import { useState } from 'react'
import './App.css'

type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}

function Square({ label, value, onSquareClick }: { label: string; value: Cell; onSquareClick: () => void }) {
  return (
    <button className="square" aria-label={label + ': ' + (value ?? 'فاضي')} onClick={onSquareClick}>
      {value}
    </button>
  )
}

type BoardProps = { xIsNext: boolean; squares: Cell[]; onPlay: (next: Cell[]) => void }

function Board({ xIsNext, squares, onPlay }: BoardProps) {
  const winner = getWinner(squares)

  function handleClick(i: number) {
    if (winner || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <section>
      <h3>{winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')}</h3>
      <div className="board">
        {squares.map((value, i) => (
          <Square key={i} label={'مربع ' + (i + 1)} value={value} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [squares, setSquares] = useState<Cell[]>(Array(9).fill(null))
  const xIsNext = squares.filter(Boolean).length % 2 === 0

  return (
    <main className="game">
      <Board xIsNext={xIsNext} squares={squares} onPlay={setSquares} />
    </main>
  )
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}
~~~

~~~bash
git commit -am "stop when someone wins"
~~~

---

## الخطوة ٤: احفظ كل اللوحات، مش آخر واحدة

كل حركة بتعمل array جديدة، والقديمة بنرميها. بدل ما نرميها، نحطها في قايمة:

~~~text بعد حركتين، والنقطة معناها null
history[0]   . . .  . . .  . . .
history[1]   . . .  . X .  . . .
history[2]   O . .  . X .  . . .
~~~

ومعاها رقم: [[move]]، إحنا بنتفرج على أنهي واحدة. [[Square]] و [[Board]] و [[getWinner]] زي ما هم، و [[App]] بس اللي بتتغير:

~~~react 330 العب، وارجع، والعب من هناك App.tsx
import { useState } from 'react'
import './App.css'

type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}

function Square({ label, value, onSquareClick }: { label: string; value: Cell; onSquareClick: () => void }) {
  return (
    <button className="square" aria-label={label + ': ' + (value ?? 'فاضي')} onClick={onSquareClick}>
      {value}
    </button>
  )
}

type BoardProps = { xIsNext: boolean; squares: Cell[]; onPlay: (next: Cell[]) => void }

function Board({ xIsNext, squares, onPlay }: BoardProps) {
  const winner = getWinner(squares)

  function handleClick(i: number) {
    if (winner || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <section>
      <h3>{winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')}</h3>
      <div className="board">
        {squares.map((value, i) => (
          <Square key={i} label={'مربع ' + (i + 1)} value={value} onSquareClick={() => handleClick(i)} />
        ))}
      </div>
    </section>
  )
}

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <Board xIsNext={xIsNext} squares={squares} onPlay={handlePlay} />
      <ol>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
          </li>
        ))}
      </ol>
    </main>
  )
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}
~~~

اللوحة المعروضة هي [[history[move]]]. و «رجوع» بقت [[setMove(i)]]: مفيش حاجة بتتمسح ولا بتترجّع.

**رجعت لحركة 2 ولعبت؟** اللي كان بعدها مبقاش حصل. [[history.slice(0, move + 1)]] بتاخد اللي لحد مكانك، وبعدها الحركة الجديدة.

**و [[key={i}]]؟** درس «key» قال الترتيب مفتاح خطر. الخطر لما الصفوف تتبدّل أو تدخل واحدة في النص. الحركات بتتزوّد في الآخر وبتتقص من الآخر، فرقم 2 هي حركة 2 دايمًا.

~~~bash
git commit -am "history of moves and jumping back"
~~~

---

## الخطوة ٥: اعمل الغلطة

في [[Board]] شيل النسخة: [[squares.slice()]] تبقى [[squares]]. هيظهر خط أحمر تحت [[next]]: قاعدة immutability بتمسك الغلطة دي بالذات. سيبها وكمّل التجربة. وفي [[App]] تحت [[xIsNext]] زوّد:

~~~tsx
console.log(history.map(board => board === history[0]))
~~~

**توقّع** قبل ما تلعب: بعد ٣ حركات، كام لوحة مختلفة في [[history]]؟

~~~text آخر سطر في الـ Console بعد ٣ حركات
squares:
[true, true, true, true]

squares.slice():
[true, false, false, false]
~~~

الأربعة نفس الـ array. كل حركة كتبت فيها، وحطّت **نفس العنوان** في القايمة تاني. فمهما رجعت، بتفتح نفس اللوحة. دي اللعبة اللي في أول الدرس.

وفيه مكسب تاني للنسخة: عشان React تعرف «اتغيرت؟» كفاية [[===]] واحدة، بدل ما تقارن خانة خانة.

رجّع [[slice()]] وامسح الـ [[console.log]]. [[git diff]] لازم يطلع فاضي.

---

## الخطوة ٦: راجع الـ state

في اللعبة ٥ معلومات، واتنين بس state: [[history]] و [[move]]. اللوحة والدور والفايز محسوبين. الـ tutorial الرسمي بيحفظ [[xIsNext]] في state في نص الطريق، وآخر خطوة عنده إنه يشيلها لنفس السبب.

~~~bash
npm run lint
npm run build
~~~

---

## الخلاصة

| عايز | اعمل |
|---|---|
| كذا component يجاوبوا سؤال واحد | البيانات عند أبوهم |
| undo أو تاريخ | احفظ النسخ في array، ومعاها رقم المعروضة |
| تكمّل بعد الرجوع | [[slice(0, move + 1)]] وبعدها الجديدة |
| النسخ القديمة تفضل سليمة | [[slice()]] قبل أي كتابة |

---

## للرجوع: الـ Quick Start الرسمي عندك فين

أول صفحة في وثائق React ملخص سريع لكل ده. لو فتحتها، كل عنوان فيها ليه درس هنا:

| العنوان في [Quick Start](https://react.dev/learn) | الدرس |
|---|---|
| Creating and nesting components | «مقدمة React والـ Components» |
| Writing markup with JSX | «JSX» |
| Adding styles | «className و style» |
| Displaying data | «JSX»: الأقواس [[{ }]] |
| Conditional rendering | «conditional rendering» |
| Rendering lists | «map في JSX» و«key» |
| Responding to events | «events» |
| Updating the screen | «useState» |
| Using Hooks | «قواعد الـ hooks» |
| Sharing data between components | «lifting state up» |
| Next Steps | الدرس الجاي: «Thinking in React» |

### والـ tutorial نفسه

| جزء من [Tic-Tac-Toe](https://react.dev/learn/tutorial-tic-tac-toe) | هنا |
|---|---|
| Setup for the tutorial | التجهيز. هو بيشتغل في CodeSandbox، وإحنا في مشروع عندك |
| Overview | الخطوة ١. و React Developer Tools في درس «VS Code و ESLint و DevTools» |
| Completing the game | الخطوتين ٢ و ٣. هو بيحط الـ state في [[Board]]، وبعدين يطلّعها لـ [[Game]] عشان التاريخ |
| Adding time travel | الخطوات ٤ و ٥ و ٦ |

وفي آخره ٥ أفكار: الحركة الحالية كلام، واللوحة بلفّتين بدل ٩ مربعات بالإيد، وقلب الترتيب، وتلوين الصف الفايز ورسالة التعادل، ومكان كل حركة. اللوحة عملتها بـ [[map]] من الخطوة ١، والتلوين في مشروع «X و O على لوحة أكبر، والصف الفايز متعلّم»، والباقي في التمارين.`,
          lines: [
            R`كل اللوحات من أول اللعبة. بتبدأ بواحدة فاضية.`,
            R`رقم اللوحة المعروضة دلوقتي.`,
            R`محسوبة: اللوحة رقم [[move]].`,
            R`محسوبة: الحركات الزوجية دورها X.`,
            R`بتستقبل لوحة جديدة بعد الحركة.`,
            R`اللي لحد مكانك، وبعده الجديدة. اللي كان بعدك بيتساب.`,
            R`احفظ التاريخ الجديد مكان القديم كله.`,
            R`واعرض آخر لوحة فيه.`,
            R`قفلة الدالة.`
          ],
          practice: [
            { lvl: "سريع", t: R`**قبل ما تدوس:** في صندوق الخطوة ٤ لعبت ٥ حركات، ودست «حركة 2»، ولعبت حركة جديدة. (من الخطوة ٤)

1. كام زرار في القايمة؟
2. [[move]] بقت كام، والدور على مين؟
3. نفس الأسئلة لو [[handlePlay]] كانت بتكتب [[history.concat([next])]] من غير الـ [[slice]]؟`,
              done: R`إجاباتك مكتوبة، وبعدها جرّبت النسختين في الصندوق وقارنت.`,
              sol: R`**1 و 2.** [[slice(0, 3)]] بتاخد البداية وحركة 1 وحركة 2، وبعدهم الجديدة: **٤ زراير**، و [[move]] = 3، والدور على O.

**3.** [[history.concat([next])]] بتزوّد في آخر الستة: **٧ زراير**، و [[move]] = 6. اللوحة فيها ٣ علامات، والزرار اسمه «حركة 6»، والدور على **X** مع إن X هو اللي لسه لاعب.

ولو دست «حركة 5» بعدها هتلاقي لعبة تانية خالص. التاريخ بقى فيه حكايتين ملزوقين، و [[move % 2]] مبقتش تعرف الدور.` },
            { lvl: "تطبيق", t: R`**إنت فين دلوقتي؟** فكرتين من آخر الـ tutorial. الأولى: الحركة المعروضة تبقى كلام «إنت في حركة 3» (أو «إنت في البداية») بدل زرار. والتانية: لو اللوحة اتملت ومحدش كسب، [[status]] تبقى «تعادل». [[Board]] و [[getWinner]] جاهزين زي الدرس. (من الخطوة ٤ و ٦)`,
              done: R`الحركة المعروضة بس كلام والباقي زراير. وبعد تعادل، لو رجعت حركة، الدور بيرجع يظهر.`,
              work: { react: true, h: 330, file: "App.tsx",
                start: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`,
                checks: [
                  { say: R`في الأول «إنت في البداية» من غير زرار، وبعد حركتين «إنت في حركة 2» والباقي زراير`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); if (!li()[0]?.includes('إنت في البداية') || b('البداية')) return false; await play([0, 4]); return li().length === 3 && !!b('البداية') && !!b('حركة 1') && !b('حركة 2') && /إنت في حركة 2/.test(li()[2])` },
                  { say: R`ترجع لحركة 1: هي اللي بقت كلام، وحركة 2 بقت زرار`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); await play([0, 4]); await click(b('حركة 1')); return !b('حركة 1') && !!b('حركة 2') && /إنت في حركة 1/.test(li()[1]) && sq(4).textContent === ''` },
                  { say: R`لوحة مليانة من غير فايز: «تعادل»، ولما ترجع حركة الدور بيرجع`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); await play([0, 1, 2, 4, 3, 5, 7, 6]); if (h().includes('تعادل')) return false; await play([8]); if (!h().includes('تعادل') || h().includes('الدور')) return false; await click(b('حركة 8')); return !h().includes('تعادل') && h().includes('الدور على X')` },
                  { say: R`آخر مربع كسّب X: «كسب X» مش «تعادل»`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); await play([0, 3, 1, 4, 5, 6, 7, 8, 2]); return h().includes('كسب X') && !document.body.innerText.includes('تعادل')` }
                ],
                bad: [
                  { why: "التعادل قبل الفايز: آخر حركة كسّبت واتكتب تعادل", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)

  let status = 'الدور على ' + (xIsNext ? 'X' : 'O')
  if (squares.every(Boolean)) status = 'تعادل'
  else if (winner) status = 'كسب ' + winner

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => {
          const name = i === 0 ? 'البداية' : 'حركة ' + i
          return <li key={i}>{i === move ? 'إنت في ' + name : <button onClick={() => setMove(i)}>{name}</button>}</li>
        })}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "التعادل من طول التاريخ: بيفضل مكتوب بعد الرجوع", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)

  let status = 'الدور على ' + (xIsNext ? 'X' : 'O')
  if (winner) status = 'كسب ' + winner
  else if (history.length === 10) status = 'تعادل'

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => {
          const name = i === 0 ? 'البداية' : 'حركة ' + i
          return <li key={i}>{i === move ? 'إنت في ' + name : <button onClick={() => setMove(i)}>{name}</button>}</li>
        })}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "آخر حركة هي اللي كلام، مش المعروضة", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)

  let status = 'الدور على ' + (xIsNext ? 'X' : 'O')
  if (winner) status = 'كسب ' + winner
  else if (squares.every(Boolean)) status = 'تعادل'

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => {
          const name = i === 0 ? 'البداية' : 'حركة ' + i
          return <li key={i}>{i === history.length - 1 ? 'إنت في ' + name : <button onClick={() => setMove(i)}>{name}</button>}</li>
        })}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "الزرار اتقفل بدل ما يبقى كلام", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)

  let status = 'الدور على ' + (xIsNext ? 'X' : 'O')
  if (winner) status = 'كسب ' + winner
  else if (squares.every(Boolean)) status = 'تعادل'

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => {
          const name = i === 0 ? 'البداية' : 'حركة ' + i
          return <li key={i}><button disabled={i === move} onClick={() => setMove(i)}>{name}</button></li>
        })}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` }
                ],
                also: [R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)

  let status = 'الدور على ' + (xIsNext ? 'X' : 'O')
  if (winner) status = 'كسب ' + winner
  else if (squares.every(Boolean)) status = 'تعادل'

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => {
          const name = i === 0 ? 'البداية' : 'حركة ' + i
          return (
            <li key={i}>
              <b hidden={i !== move}>إنت في {name}</b>
              <button hidden={i === move} onClick={() => setMove(i)}>{name}</button>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`,
                  R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)

  let status = 'الدور على ' + (xIsNext ? 'X' : 'O')
  if (winner) status = 'كسب ' + winner
  else if (!squares.includes(null)) status = 'تعادل'

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => {
          const name = i === 0 ? 'البداية' : 'حركة ' + i
          return <li key={i}>
            {i === move && <b>إنت في {name}</b>}
            {i !== move && <button onClick={() => setMove(i)}>{name}</button>}
          </li>
        })}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`,
                  R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)

  let status = 'الدور على ' + (xIsNext ? 'X' : 'O')
  if (winner) status = 'كسب ' + winner
  else if (move === 9) status = 'تعادل'

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => {
          const name = i === 0 ? 'البداية' : 'حركة ' + i
          return <li key={i}>{i === move ? 'إنت في ' + name : <button onClick={() => setMove(i)}>{name}</button>}</li>
        })}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`]
              },
              sol: R`~~~react 330 الحل App.tsx
import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)

  let status = 'الدور على ' + (xIsNext ? 'X' : 'O')
  if (winner) status = 'كسب ' + winner
  else if (squares.every(Boolean)) status = 'تعادل'

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => {
          const name = i === 0 ? 'البداية' : 'حركة ' + i
          return <li key={i}>{i === move ? 'إنت في ' + name : <button onClick={() => setMove(i)}>{name}</button>}</li>
        })}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}
~~~

ولا state جديدة. «إنت فين» هي [[i === move]]، والتعادل محسوب من اللوحة المعروضة.

**الغلطة الشائعة:** [[history.length === 10]] للتعادل. بترجع لحركة 5 والتاريخ لسه طوله 10، فتفضل مكتوبة على لوحة نصها فاضي. اسأل [[squares]]، دي اللي قدام المستخدم.

والترتيب مهم: لوحة مليانة وفيها فايز، فاسأل عن الفايز الأول.` },
            { lvl: "تطبيق", t: R`**الأحدث فوق:** زرار «اقلب الترتيب» بيقلب قايمة الحركات، ودوسة تانية بترجّعها. كل زرار يفضل يودّي لحركته. القلب في ترتيب العناصر نفسه، مش CSS. (من الخطوة ٤ و ٥، ودرس «arrays في الـ state»)`,
              done: R`بعد ٣ حركات والقلب: «حركة 3» أول واحدة، ودوسة على «حركة 1» بتفتح لوحة فيها علامة واحدة. والعب بعدها عادي.`,
              work: { react: true, h: 330, file: "App.tsx",
                start: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`,
                checks: [
                  { say: R`٣ حركات وقلب: حركة 3، 2، 1، البداية. ودوسة تانية بترجّعها`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const l = () => li().join('|'), t = () => $$('button').find(x => x.textContent.includes('اقلب')); if (!t()) return false; await play([0, 4, 8]); await click(t()); if (l() !== 'حركة 3|حركة 2|حركة 1|البداية') return false; await click(t()); return l() === 'البداية|حركة 1|حركة 2|حركة 3'` },
                  { say: R`القلب مبيغيّرش اللوحة ولا الدور`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const t = () => $$('button').find(x => x.textContent.includes('اقلب')), all = () => $$('.square').map(x => x.textContent || '-').join('') + text('h3'); if (!t()) return false; await play([0, 4, 8]); const was = all(); await click(t()); return all() === was && was.startsWith('X---O---X')` },
                  { say: R`والقايمة مقلوبة، كل زرار بيفتح حركته`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const t = () => $$('button').find(x => x.textContent.includes('اقلب')), all = () => $$('.square').map(x => x.textContent || '-').join(''); if (!t()) return false; await play([0, 4, 8]); await click(t()); await click(b('حركة 1')); if (all() !== 'X--------') return false; await click(b('حركة 3')); return all() === 'X---O---X'` },
                  { say: R`والقايمة مقلوبة، الحركة الجديدة بتطلع أول واحدة، والرجوع واللعب شغالين`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const t = () => $$('button').find(x => x.textContent.includes('اقلب')); if (!t()) return false; await play([0, 4]); await click(t()); await play([8]); if (!li()[0].includes('حركة 3')) return false; await click(b('حركة 1')); await play([2]); return li().join('|') === 'حركة 2|حركة 1|البداية' && $$('.square').map(x => x.textContent || '-').join('') === 'X-O------' && text('h3').includes('X')` },
                  { say: R`نسخة تانية من [[App]] بتبدأ بالترتيب العادي: القلب في state، مش متغير برّه الـ component`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const t = $$('button').find(x => x.textContent.includes('اقلب')); if (!t) return false; await play([0]); await click(t); if (li()[0] !== 'حركة 1') return false; const c = await render('App'); await click(c.querySelector('.square')); return li(c).join('|') === 'البداية|حركة 1'` }
                ],
                bad: [
                  { why: "reverse على history نفسها: التاريخ اتقلب واللوحة معاه", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [isNewestFirst, setIsNewestFirst] = useState(false)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <section>
        <button onClick={() => {
          setIsNewestFirst(!isNewestFirst)
          setHistory(history.reverse())
        }}>اقلب الترتيب</button>
        <ul>
          {history.map((_, i) => (
            <li key={i}>
              <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "نسخة مقلوبة، والرقم من مكانه الجديد: الأسامي متقلبتش", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [isNewestFirst, setIsNewestFirst] = useState(false)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')
  const shown = isNewestFirst ? [...history].reverse() : history

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <section>
        <button onClick={() => setIsNewestFirst(!isNewestFirst)}>اقلب الترتيب</button>
        <ul>
          {shown.map((_, i) => (
            <li key={i}>
              <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "الاسم اتقلب والضغطة لأ: كل زرار بيفتح حركة غيره", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [isNewestFirst, setIsNewestFirst] = useState(false)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')
  const order = history.map((_, i) => i)
  if (isNewestFirst) order.reverse()

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <section>
        <button onClick={() => setIsNewestFirst(!isNewestFirst)}>اقلب الترتيب</button>
        <ul>
          {order.map((i, at) => (
            <li key={i}>
              <button onClick={() => setMove(at)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "قلب بـ CSS: العناصر زي ما هي", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [isNewestFirst, setIsNewestFirst] = useState(false)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')
  const order = history.map((_, i) => i)

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <section>
        <button onClick={() => setIsNewestFirst(!isNewestFirst)}>اقلب الترتيب</button>
        <ul style={{ display: 'flex', flexDirection: isNewestFirst ? 'column-reverse' : 'column' }}>
          {order.map(i => (
            <li key={i}>
              <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "الترتيب نسخة في state من لحظة القلب: الحركة الجديدة مبتظهرش", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [isNewestFirst, setIsNewestFirst] = useState(false)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')
  const [order, setOrder] = useState([0])

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <section>
        <button onClick={() => {
          setIsNewestFirst(!isNewestFirst)
          setOrder(history.map((_, i) => (isNewestFirst ? i : history.length - 1 - i)))
        }}>اقلب الترتيب</button>
        <ul>
          {order.map(i => (
            <li key={i}>
              <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` }
                ],
                also: [R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [isNewestFirst, setIsNewestFirst] = useState(false)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')
  const items = history.map((_, i) => (
    <li key={i}>
      <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
    </li>
  ))

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <section>
        <button onClick={() => setIsNewestFirst(!isNewestFirst)}>اقلب الترتيب</button>
        <ul>
          {isNewestFirst ? items.toReversed() : items}
        </ul>
      </section>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`,
                  R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [isNewestFirst, setIsNewestFirst] = useState(false)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')
  const order = history.map((_, i) => i)
  if (isNewestFirst) order.sort((a, b) => b - a)

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <section>
        <button onClick={() => setIsNewestFirst(!isNewestFirst)}>اقلب الترتيب: {isNewestFirst ? 'الأحدث فوق' : 'الأقدم فوق'}</button>
        <ul>
          {order.map(i => (
            <li key={i}>
              <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`]
              },
              sol: R`~~~react 330 الحل App.tsx
import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [isNewestFirst, setIsNewestFirst] = useState(false)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')
  const order = history.map((_, i) => i)
  if (isNewestFirst) order.reverse()

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <section>
        <button onClick={() => setIsNewestFirst(!isNewestFirst)}>اقلب الترتيب</button>
        <ul>
          {order.map(i => (
            <li key={i}>
              <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}
~~~

[[order]] أرقام الحركات، ولسه معمولة في الرسمة دي، فـ [[reverse()]] عليها مبيلمسش الـ state. كل صف شايل رقم حركته، مش مكانه.

**الغلطة الشائعة:** [[setHistory(history.reverse())]]. الأسامي هتفضل زي ما هي، واللوحة هي اللي هتتغير، لأن [[history[move]]] بقت حاجة تانية.

وتقلب نسخة وتاخد [[i]] من [[map]] عليها: [[i]] هي المكان الجديد، فالقايمة هتبان مش مقلوبة أصلًا.` },
            { lvl: "تطبيق", t: R`**رجوع وتقدّم في طلب:** نفس فكرة اللعبة في شاشة عادية. وصّل «رجوع» و«تقدّم»: كل دوسة خطوة، والزرار مقفول لو مفيش خطوة. طلب جديد بعد الرجوع بيلغي اللي كان قدام. (من الخطوة ٤)`,
              done: R`كشري، عصير، فضّي، وبعدها رجوع: الاتنين رجعوا. رجوع كمان وعصير تاني: «تقدّم» اتقفل.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [order, setOrder] = useState({ koshari: 0, juice: 0 })

  return (
    <main>
      <button>رجوع</button> <button>تقدّم</button>
      <h3>كشري {order.koshari}، عصير {order.juice}</h3>
      <button onClick={() => setOrder({ ...order, koshari: order.koshari + 1 })}>ضيف كشري</button>{' '}
      <button onClick={() => setOrder({ ...order, juice: order.juice + 1 })}>ضيف عصير</button>{' '}
      <button onClick={() => setOrder({ koshari: 0, juice: 0 })}>فضّي</button>
    </main>
  )
}`,
                checks: [
                  { say: R`أول ما تفتح الاتنين مقفولين. وبعد إضافة «رجوع» بيفتح ويرجّعها`, run: R`const b = t => $$('button').find(x => x.textContent.includes(t)), n = () => (text('h3').match(/\d+/g) || []).join(); if (!b('رجوع').disabled || !b('تقد').disabled) return false; await click(b('كشري')); if (n() !== '1,0' || b('رجوع').disabled) return false; await click(b('رجوع')); return n() === '0,0' && b('رجوع').disabled && !b('تقد').disabled` },
                  { say: R`«فضّي» بترجع فيها زي أي خطوة`, run: R`const b = t => $$('button').find(x => x.textContent.includes(t)), n = () => (text('h3').match(/\d+/g) || []).join(); await click(b('كشري')); await click(b('عصير')); await click(b('عصير')); await click(b('فضّي')); if (n() !== '0,0') return false; await click(b('رجوع')); return n() === '1,2'` },
                  { say: R`٣ خطوات ورا وواحدة قدام: كل محطة بأرقامها`, run: R`const b = t => $$('button').find(x => x.textContent.includes(t)), n = () => (text('h3').match(/\d+/g) || []).join(); for (const t of ['كشري', 'عصير', 'كشري']) await click(b(t)); const seen = [n()]; for (let i = 0; i < 3; i++) { await click(b('رجوع')); seen.push(n()) } await click(b('تقد')); seen.push(n()); return seen.join(' ') === '2,1 1,1 1,0 0,0 1,0'` },
                  { say: R`رجوع وبعده طلب جديد: «تقدّم» مقفول، و«رجوع» بيوصل للي قبله على طول`, run: R`const b = t => $$('button').find(x => x.textContent.includes(t)), n = () => (text('h3').match(/\d+/g) || []).join(); for (const t of ['كشري', 'كشري', 'كشري']) await click(b(t)); await click(b('رجوع')); await click(b('رجوع')); await click(b('عصير')); if (n() !== '1,1' || !b('تقد').disabled) return false; await click(b('رجوع')); return n() === '1,0' && !b('تقد').disabled` },
                  { say: R`نسخة تانية من [[App]] بتبدأ بطلب فاضي: التاريخ في state، مش متغير برّه الـ component`, run: R`const b = t => $$('button').find(x => x.textContent.includes(t)), n = r => (r.querySelector('h3').textContent.match(/\d+/g) || []).join(); await click(b('كشري')); const c = await render('App'); return n(document) === '1,0' && n(c) === '0,0' && [...c.querySelectorAll('button')].find(x => x.textContent.includes('رجوع')).disabled` }
                ],
                bad: [
                  { why: "من غير slice: القديم فاضل في النص بعد الرجوع", code: R`import { useState } from 'react'

export default function App() {
  const [history, setHistory] = useState([{ koshari: 0, juice: 0 }])
  const [step, setStep] = useState(0)
  const order = history[step]

  function handleChange(next) {
    const kept = [...history, next]
    setHistory(kept)
    setStep(kept.length - 1)
  }

  return (
    <main>
      <button disabled={step === 0} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
      <button disabled={step === history.length - 1} onClick={() => setStep(step + 1)}>تقدّم</button>
      <h3>كشري {order.koshari}، عصير {order.juice}</h3>
      <button onClick={() => handleChange({ ...order, koshari: order.koshari + 1 })}>ضيف كشري</button>{' '}
      <button onClick={() => handleChange({ ...order, juice: order.juice + 1 })}>ضيف عصير</button>{' '}
      <button onClick={() => handleChange({ koshari: 0, juice: 0 })}>فضّي</button>
    </main>
  )
}` },
                  { why: "بيعدّل نفس الـ object ويحطه في التاريخ: كل الخطوات واحدة", code: R`import { useState } from 'react'

export default function App() {
  const [history, setHistory] = useState([{ koshari: 0, juice: 0 }])
  const [step, setStep] = useState(0)
  const order = history[step]

  function handleChange(next) {
    const kept = [...history.slice(0, step + 1), Object.assign(order, next)]
    setHistory(kept)
    setStep(kept.length - 1)
  }

  return (
    <main>
      <button disabled={step === 0} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
      <button disabled={step === history.length - 1} onClick={() => setStep(step + 1)}>تقدّم</button>
      <h3>كشري {order.koshari}، عصير {order.juice}</h3>
      <button onClick={() => handleChange({ ...order, koshari: order.koshari + 1 })}>ضيف كشري</button>{' '}
      <button onClick={() => handleChange({ ...order, juice: order.juice + 1 })}>ضيف عصير</button>{' '}
      <button onClick={() => handleChange({ koshari: 0, juice: 0 })}>فضّي</button>
    </main>
  )
}` },
                  { why: "الرجوع بيمسح الخطوة: مفيش تقدّم", code: R`import { useState } from 'react'

export default function App() {
  const [history, setHistory] = useState([{ koshari: 0, juice: 0 }])
  const [step, setStep] = useState(0)
  const order = history[step]

  function handleChange(next) {
    const kept = [...history.slice(0, step + 1), next]
    setHistory(kept)
    setStep(kept.length - 1)
  }

  return (
    <main>
      <button disabled={step === 0} onClick={() => {
        setHistory(history.slice(0, step))
        setStep(step - 1)
      }}>رجوع</button>{' '}
      <button disabled={step === history.length - 1} onClick={() => setStep(step + 1)}>تقدّم</button>
      <h3>كشري {order.koshari}، عصير {order.juice}</h3>
      <button onClick={() => handleChange({ ...order, koshari: order.koshari + 1 })}>ضيف كشري</button>{' '}
      <button onClick={() => handleChange({ ...order, juice: order.juice + 1 })}>ضيف عصير</button>{' '}
      <button onClick={() => handleChange({ koshari: 0, juice: 0 })}>فضّي</button>
    </main>
  )
}` },
                  { why: "بيقص واحدة زيادة: آخر خطوة بتضيع", code: R`import { useState } from 'react'

export default function App() {
  const [history, setHistory] = useState([{ koshari: 0, juice: 0 }])
  const [step, setStep] = useState(0)
  const order = history[step]

  function handleChange(next) {
    const kept = [...history.slice(0, step || 1), next]
    setHistory(kept)
    setStep(kept.length - 1)
  }

  return (
    <main>
      <button disabled={step === 0} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
      <button disabled={step === history.length - 1} onClick={() => setStep(step + 1)}>تقدّم</button>
      <h3>كشري {order.koshari}، عصير {order.juice}</h3>
      <button onClick={() => handleChange({ ...order, koshari: order.koshari + 1 })}>ضيف كشري</button>{' '}
      <button onClick={() => handleChange({ ...order, juice: order.juice + 1 })}>ضيف عصير</button>{' '}
      <button onClick={() => handleChange({ koshari: 0, juice: 0 })}>فضّي</button>
    </main>
  )
}` },
                  { why: "الزراير مش بتتقفل: خطوة قبل البداية بتوقّع الصفحة", code: R`import { useState } from 'react'

export default function App() {
  const [history, setHistory] = useState([{ koshari: 0, juice: 0 }])
  const [step, setStep] = useState(0)
  const order = history[step]

  function handleChange(next) {
    const kept = [...history.slice(0, step + 1), next]
    setHistory(kept)
    setStep(kept.length - 1)
  }

  return (
    <main>
      <button onClick={() => setStep(step - 1)}>رجوع</button>{' '}
      <button disabled={step === history.length - 1} onClick={() => setStep(step + 1)}>تقدّم</button>
      <h3>كشري {order.koshari}، عصير {order.juice}</h3>
      <button onClick={() => handleChange({ ...order, koshari: order.koshari + 1 })}>ضيف كشري</button>{' '}
      <button onClick={() => handleChange({ ...order, juice: order.juice + 1 })}>ضيف عصير</button>{' '}
      <button onClick={() => handleChange({ koshari: 0, juice: 0 })}>فضّي</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export default function App() {
  const [past, setPast] = useState([])
  const [order, setOrder] = useState({ koshari: 0, juice: 0 })
  const [future, setFuture] = useState([])

  function handleChange(next) {
    setPast([...past, order])
    setOrder(next)
    setFuture([])
  }

  function handleUndo() {
    setFuture([order, ...future])
    setOrder(past.at(-1))
    setPast(past.slice(0, -1))
  }

  function handleRedo() {
    setPast([...past, order])
    setOrder(future[0])
    setFuture(future.slice(1))
  }

  return (
    <main>
      <button disabled={past.length === 0} onClick={handleUndo}>رجوع</button>
      <button disabled={future.length === 0} onClick={handleRedo}>تقدّم</button>
      <h3>كشري {order.koshari}، عصير {order.juice}</h3>
      <button onClick={() => handleChange({ ...order, koshari: order.koshari + 1 })}>ضيف كشري</button>
      <button onClick={() => handleChange({ ...order, juice: order.juice + 1 })}>ضيف عصير</button>
      <button onClick={() => handleChange({ koshari: 0, juice: 0 })}>فضّي</button>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function App() {
  const [history, setHistory] = useState([{ koshari: 0, juice: 0 }])
  const [step, setStep] = useState(0)
  const order = history[step]

  function handleChange(next) {
    const kept = [...history.slice(0, step + 1), next]
    setHistory(kept)
    setStep(step + 1)
  }

  return (
    <main>
      <button disabled={step === 0} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
      <button disabled={!history[step + 1]} onClick={() => setStep(step + 1)}>تقدّم</button>
      <h3>كشري {order.koshari}، عصير {order.juice}</h3>
      <button onClick={() => handleChange({ ...order, koshari: order.koshari + 1 })}>ضيف كشري</button>{' '}
      <button onClick={() => handleChange({ ...order, juice: order.juice + 1 })}>ضيف عصير</button>{' '}
      <button onClick={() => handleChange({ koshari: 0, juice: 0 })}>فضّي</button>
    </main>
  )
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useState } from 'react'

export default function App() {
  const [history, setHistory] = useState([{ koshari: 0, juice: 0 }])
  const [step, setStep] = useState(0)
  const order = history[step]

  function handleChange(next) {
    const kept = [...history.slice(0, step + 1), next]
    setHistory(kept)
    setStep(kept.length - 1)
  }

  return (
    <main>
      <button disabled={step === 0} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
      <button disabled={step === history.length - 1} onClick={() => setStep(step + 1)}>تقدّم</button>
      <h3>كشري {order.koshari}، عصير {order.juice}</h3>
      <button onClick={() => handleChange({ ...order, koshari: order.koshari + 1 })}>ضيف كشري</button>{' '}
      <button onClick={() => handleChange({ ...order, juice: order.juice + 1 })}>ضيف عصير</button>{' '}
      <button onClick={() => handleChange({ koshari: 0, juice: 0 })}>فضّي</button>
    </main>
  )
}
~~~

الدوال التلاتة مبتغيّرش الطلب: بتبعت الشكل الجديد لـ [[handleChange]]. فأي زرار تزوّده بكرة هيترجع فيه لوحده.

**الغلطة الشائعة:** «رجوع» تطرح واحد. بتنفع مع «ضيف»، ومع «فضّي» مش عارفة ترجّع إيه. التاريخ بيحفظ **الشكل**، مش العملية.

حل تاني سليم: ٣ states ([[past]] و [[order]] و [[future]]). كل زرار بيلمس التلاتة، والرقم الواحد أسهل.` },
            { lvl: "تحدي", t: R`**الحركة دي كانت فين؟** اسم كل حركة يبقى «حركة 2: O في صف 1، عمود 3». الصفوف من فوق، والعواميد من أول الصف، والعد من 1. (من الخطوة ٤، و«derived state»)`,
              done: R`بعد أول حركة في النص: «حركة 1: X في صف 2، عمود 2». ولو رجعت ولعبت في مكان تاني، الاسم بيبقى بتاع الجديدة.`,
              work: { react: true, h: 330, file: "App.tsx",
                start: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{i === 0 ? 'البداية' : 'حركة ' + i}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`,
                checks: [
                  { say: R`أول حركة في النص: X في صف 2، عمود 2. والتانية في آخر الصف الأول: O في صف 1، عمود 3`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const n = i => ($$('li')[i]?.textContent.match(/\d+|[XO]/g) || []).join(); await play([4, 2]); return n(1) === '1,X,2,2' && n(2) === '2,O,1,3' && $$('li')[0].textContent.includes('البداية')` },
                  { say: R`التسع مربعات كلهم بصفهم وعمودهم`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const n = i => ($$('li')[i]?.textContent.match(/\d+|[XO]/g) || []).slice(2).join(''), l = [0, 1, 2, 4, 3, 5, 7, 6, 8]; await play(l); return $$('li').length === 10 && l.every((k, i) => n(i + 1) === '' + (Math.floor(k / 3) + 1) + (k % 3 + 1))` },
                  { say: R`رجوع ولعب في مكان تاني: الاسم بتاع الحركة الجديدة، والقديمة راحت`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const n = i => ($$('li')[i]?.textContent.match(/\d+|[XO]/g) || []).join(); await play([4, 2, 6]); await click($$('li button')[1]); await play([8]); return $$('li').length === 3 && n(1) === '1,X,2,2' && n(2) === '2,O,3,3'` },
                  { say: R`الرجوع بس مبيغيّرش الأسامي، وكل زرار لسه بيفتح حركته`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const all = () => $$('li').map(x => x.textContent.trim()).join('|'); await play([4, 2, 6]); const was = all(); if (!was.includes('صف')) return false; await click($$('li button')[1]); return all() === was && $$('.square').map(x => x.textContent || '-').join('') === '----X----'` },
                  { say: R`لعبتين في نفس الصفحة، وكل واحدة بأساميها: مفيش متغير برّه الـ component`, run: R`const sq = i => $$('.square')[i], play = async l => { for (const i of l) await click(sq(i)) }, b = t => $$('button').find(x => x.getClientRects().length && x.innerText.trim() === t && !x.className.includes('square')), li = (r = document) => [...r.querySelectorAll('li')].filter(x => x.getClientRects().length).map(x => x.innerText.replace(/\s+/g, ' ').trim()), h = () => $$('h3').map(x => x.innerText).join(' '); const at = s => (s.match(/\d+/g) || []).join(); await play([4]); const c = await render('App'); await click(c.querySelector('.square')); await play([8]); return li().slice(0, 3).map(at).join(' ') === ' 1,2,2 2,3,3' && li(c).map(at).join(' ') === ' 1,1,1'` }
                ],
                bad: [
                  { why: "الصف والعمود معكوسين", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function getName(i: number) {
    if (i === 0) return 'البداية'
    const at = history[i].findIndex((cell, k) => cell !== history[i - 1][k])
    return 'حركة ' + i + ': ' + history[i][at] + ' في صف ' + ((at % 3) + 1) + '، عمود ' + (Math.floor(at / 3) + 1)
  }

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{getName(i)}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "العد من صفر", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function getName(i: number) {
    if (i === 0) return 'البداية'
    const at = history[i].findIndex((cell, k) => cell !== history[i - 1][k])
    return 'حركة ' + i + ': ' + history[i][at] + ' في صف ' + (Math.floor(at / 3)) + '، عمود ' + (at % 3)
  }

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{getName(i)}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "بيقارن باللوحة المعروضة بدل اللي قبل الحركة: الأسامي بتتغير مع الرجوع", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function getName(i: number) {
    if (i === 0) return 'البداية'
    const at = history[i].findIndex((cell, k) => cell !== squares[k])
    return 'حركة ' + i + ': ' + history[i][at] + ' في صف ' + (Math.floor(at / 3) + 1) + '، عمود ' + ((at % 3) + 1)
  }

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{getName(i)}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` },
                  { why: "المكان في state لوحدها محدش بيقصّها بعد الرجوع", code: R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [places, setPlaces] = useState<number[]>([])
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function getName(i: number) {
    if (i === 0) return 'البداية'
    const at = places[i - 1]
    return 'حركة ' + i + ': ' + history[i][at] + ' في صف ' + (Math.floor(at / 3) + 1) + '، عمود ' + ((at % 3) + 1)
  }

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setPlaces([...places, next.findIndex((cell, k) => cell !== squares[k])])
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{getName(i)}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}` }
                ],
                also: [R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function getName(i: number) {
    if (i === 0) return 'البداية'
    let at = 0
    while (history[i][at] === history[i - 1][at]) at += 1
    const col = (at % 3) + 1
    const row = (at - col + 1) / 3 + 1
    return $__btحركة $__{i}: $__{i % 2 ? 'X' : 'O'} في صف $__{row}، عمود $__{col}$__bt
  }

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{getName(i)}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`,
                  R`import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const [places, setPlaces] = useState<number[]>([])
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function getName(i: number) {
    if (i === 0) return 'البداية'
    const at = places[i - 1]
    return 'حركة ' + i + ': ' + history[i][at] + ' في صف ' + (Math.floor(at / 3) + 1) + '، عمود ' + ((at % 3) + 1)
  }

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setPlaces([...places.slice(0, move), next.findIndex((cell, k) => cell !== squares[k])])
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{getName(i)}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}`]
              },
              sol: R`~~~react 330 الحل App.tsx
import { useState } from 'react'
import Board from './Board'
import { getWinner, type Cell } from './winner'
import './App.css'

export default function App() {
  const [history, setHistory] = useState<Cell[][]>([Array(9).fill(null)])
  const [move, setMove] = useState(0)
  const squares = history[move]
  const xIsNext = move % 2 === 0
  const winner = getWinner(squares)
  const status = winner ? 'كسب ' + winner : 'الدور على ' + (xIsNext ? 'X' : 'O')

  function getName(i: number) {
    if (i === 0) return 'البداية'
    const at = history[i].findIndex((cell, k) => cell !== history[i - 1][k])
    return 'حركة ' + i + ': ' + history[i][at] + ' في صف ' + (Math.floor(at / 3) + 1) + '، عمود ' + ((at % 3) + 1)
  }

  function handlePlay(next: Cell[]) {
    const kept = [...history.slice(0, move + 1), next]
    setHistory(kept)
    setMove(kept.length - 1)
  }

  return (
    <main className="game">
      <section>
        <h3>{status}</h3>
        <Board squares={squares} xIsNext={xIsNext} isOver={winner !== null} onPlay={handlePlay} />
      </section>
      <ul>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setMove(i)}>{getName(i)}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// Board.tsx helper
import type { Cell } from './winner'

type BoardProps = { squares: Cell[]; xIsNext: boolean; isOver: boolean; onPlay: (next: Cell[]) => void }

export default function Board({ squares, xIsNext, isOver, onPlay }: BoardProps) {
  function handleClick(i: number) {
    if (isOver || squares[i]) return
    const next = squares.slice()
    next[i] = xIsNext ? 'X' : 'O'
    onPlay(next)
  }

  return (
    <div className="board">
      {squares.map((value, i) => (
        <button key={i} className="square" aria-label={'مربع ' + (i + 1) + ': ' + (value ?? 'فاضي')} onClick={() => handleClick(i)}>
          {value}
        </button>
      ))}
    </div>
  )
}
//// winner.ts helper
export type Cell = 'X' | 'O' | null

const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

export function getWinner(squares: Cell[]) {
  const line = lines.find(([a, b, c]) => squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
  return line ? squares[line[0]] : null
}
//// App.css helper
.game {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.board {
  display: grid;
  grid-template-columns: repeat(3, 56px);
  gap: 4px;
}

.square {
  height: 56px;
  font-size: 24px;
  font-weight: 700;
}
~~~

المعلومة موجودة من غير ما نحفظها: كل لوحة بتفرق عن اللي قبلها في مربع واحد. [[findIndex]] بتجيبه، والقسمة على 3 بتديك الصف والباقي بيديك العمود.

**الغلطة الشائعة:** array تانية للأماكن. بتشتغل لحد أول رجوع، وبعدها لازم تتقص زي [[history]] بالظبط: نسختين لازم يمشوا سوا.` }
          ],
          sol: R`٣ زراير: البداية، وحركة 1، وحركة 2 الجديدة. التلاتة القدام اتقصّوا بـ [[slice(0, 2)]]. حركة 1 كانت X، فالجديدة O، والدور بعدها على X لأن [[move]] بقت 2.`,
          ref: [{ t: "React: Tutorial: Tic-Tac-Toe", url: "https://react.dev/learn/tutorial-tic-tac-toe" }, { t: "React: Quick Start", url: "https://react.dev/learn" }]
        },
        {
          cmd: "Thinking in React",
          title: "من التصميم لـ state: قسّم، وارسم ثابت، ولاقي أقل state، وحط كل واحدة مكانها",
          learn: R`تمسك تصميم صفحة عمرك ما شفتها، وتطلّع منه صفحة شغالة في ٥ خطوات بترتيب ثابت، من غير ما تقعد قدام ملف فاضي.`,
          out: R`دليل خدمات فيه بحث وفلتر وعدد، بقيمتين state بس من ست معلومات على الشاشة.`,
          pre: [{ to: "react/derived state", why: R`«أقدر أحسبها؟»` }, { to: "react/lifting state up", why: R`أقرب أب مشترك، ودالة لتحت` }, { to: "react/ملفات الـ components", why: R`شجرة الـ components` }],
          desc: R`كل حاجة هنا تعرفها لوحدها. الجديد هو الترتيب: تبدأ منين، وتأجّل إيه. الوثائق سمّته Thinking in React، وهتعمل خطواته الخمسة بإيدك على صفحة «دليل خدمات».`,
          example: R`function Directory({ services }) {
  const [search, setSearch] = useState('')
  const visible = services.filter(s => s.name.includes(search))

  return (
    <main>
      <Filters search={search} onSearchChange={setSearch} />
      <p>النتايج: {visible.length}</p>
      <ServiceTable services={visible} />
    </main>
  )
}`,
          try: R`في آخر صندوق المصمم طلب «مفيش خدمة بالاسم ده» لما الجدول يفضى. قبل ما تكتب: هتحتاج state جديدة؟ وهتكتبها في أنهي component؟`,
          flag: "script",
          deep: {
            why: R`اللي بيبدأ بـ [[useState]] بيقرر أماكن الـ state قبل ما يشوف مين هيحتاجها، وبعدها بينقلها كل يوم. لما الشكل يبقى جاهز وثابت، الأماكن بتبان لوحدها.`,
            how: R`بتفصل نوعين شغل: الشكل كتابة كتير وتفكير قليل، والحركة تفكير كتير وكتابة قليلة. فكل خطوة فيها قرار واحد، وتقدر تختبرها لوحدها. لو الشاشة غلط بعد الخطوة ٢، يبقى العيب في الشكل. ولو غلط بعد ٤، في الحساب. ولو بعد ٥، في التوصيل. مش هتدوّر في كله مرة واحدة.`,
            when: R`أي شاشة جديدة، وأي ميزة كبيرة على شاشة موجودة. لو الشاشة زرار وعدّاد، اكتبها على طول.`,
            mistakes: R`تحط state في النسخة الثابتة (الخطوة ٢). وتخزّن القايمة المفلترة (الخطوة ٣). وتحط البحث جوه [[Filters]] لأنه «بتاعه»، والجدول محتاجه (الخطوة ٤). و [[value]] من غير [[onChange]] (الخطوة ٥).`
          },
          teach: R`## التصميم

ده اللي المصمم بعته. اكتب في البحث وعلّم الفلتر، وبص بيحصل إيه. **متفتحش الكود.**

~~~reactview 430 التصميم App.jsx
import { useState } from 'react'
import { services } from './services'
import './App.css'

function CategoryRow({ name }) {
  return (
    <tr>
      <th className="category" colSpan="2">{name}</th>
    </tr>
  )
}

function ServiceRow({ service }) {
  return (
    <tr>
      <td className={service.isOpen ? '' : 'closed'}>{service.name}</td>
      <td>{service.price} جنيه</td>
    </tr>
  )
}

function ServiceTable({ services }) {
  const categories = [...new Set(services.map(s => s.category))]
  return (
    <table>
      <thead>
        <tr><th>الخدمة</th><th>السعر</th></tr>
      </thead>
      {categories.map(category => (
        <tbody key={category}>
          <CategoryRow name={category} />
          {services.filter(s => s.category === category).map(s => <ServiceRow key={s.id} service={s} />)}
        </tbody>
      ))}
    </table>
  )
}

function Filters({ search, onlyOpen, onSearchChange, onOnlyOpenChange }) {
  return (
    <form className="filters" onSubmit={e => e.preventDefault()}>
      <input
        type="search"
        placeholder="دوّر على خدمة"
        value={search}
        onChange={e => onSearchChange(e.target.value)}
      />
      <label>
        <input type="checkbox" checked={onlyOpen} onChange={e => onOnlyOpenChange(e.target.checked)} />{' '}
        المتاح النهارده بس
      </label>
    </form>
  )
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [onlyOpen, setOnlyOpen] = useState(false)
  const visible = services.filter(s => s.name.includes(search) && (!onlyOpen || s.isOpen))

  return (
    <div className="directory">
      <Filters
        search={search}
        onlyOpen={onlyOpen}
        onSearchChange={setSearch}
        onOnlyOpenChange={setOnlyOpen}
      />
      <p>النتايج: {visible.length}</p>
      <ServiceTable services={visible} />
    </div>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js helper
export const services = [
  { id: 1, category: 'أسنان', name: 'كشف', price: 300, isOpen: true },
  { id: 2, category: 'أسنان', name: 'تنضيف', price: 450, isOpen: false },
  { id: 3, category: 'أسنان', name: 'حشو', price: 600, isOpen: true },
  { id: 4, category: 'صالون', name: 'قص', price: 120, isOpen: true },
  { id: 5, category: 'صالون', name: 'صبغة', price: 500, isOpen: false },
  { id: 6, category: 'صالون', name: 'تنضيف بشرة', price: 350, isOpen: true },
]
//// App.css helper
.directory {
  max-width: 420px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.filters {
  display: grid;
  gap: 8px;
}

.filters input[type='search'] {
  width: 100%;
  box-sizing: border-box;
  padding: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 6px 8px;
  text-align: start;
  border-bottom: 1px solid #e6dcc8;
}

.category {
  background: #fff3d6;
}

.closed {
  color: #8a5a44;
}
~~~

ومعاه البيانات: خدمات، وكل واحدة ليها اسم وقسم وسعر، وشغالة النهارده ولا لأ.

هنوصل للصفحة دي في ٥ خطوات. الشرط: كل خطوة اعملها انت الأول، في الصندوق اللي قبلها أو على ورقة، وبعدها قارن.

---

## الخطوة ١: قسّم الشاشة

**ورقة وقلم:** ارسم مربع حوالين كل حتة ليها شغلانة واحدة، وسمّيها. محتار تقسم ولا لأ؟ ٣ أسئلة، أي واحد فيهم يكفي:

- لو كانت دالة، كنت هتقسمها؟
- كنت هتعملها [[class]] لوحدها في الـ CSS؟
- في البيانات هي حاجة ليها اسم؟ (خدمة، قسم)

التالت أقواهم: شكل الشاشة غالبًا بيمشي ورا شكل البيانات.

~~~reactview 520 قارن بورقتك App.jsx
import './App.css'

function Box({ name, color, children }) {
  return <div className="box" data-name={name} style={{ '--c': color }}>{children}</div>
}

const Row = ({ name, price }) => <Box name="ServiceRow" color="#8a6d00">{name} · {price} جنيه</Box>

export default function App() {
  return (
    <div className="directory">
      <Box name="Directory" color="#4a5560">
        <Box name="Filters" color="#1d5fa8">
          <div className="filters">
            <input type="search" placeholder="دوّر على خدمة" />
            <label><input type="checkbox" /> المتاح النهارده بس</label>
          </div>
        </Box>
        <p>النتايج: 6</p>
        <Box name="ServiceTable" color="#7a3f9d">
          <Box name="CategoryRow" color="#2c7a4b">أسنان</Box>
          <Row name="كشف" price={300} />
          <Row name="تنضيف" price={450} />
          <Box name="CategoryRow" color="#2c7a4b">صالون</Box>
          <Row name="قص" price={120} />
        </Box>
      </Box>
    </div>
  )
}
//// App.css helper
.directory {
  max-width: 420px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.filters {
  display: grid;
  gap: 8px;
}

.filters input[type='search'] {
  width: 100%;
  box-sizing: border-box;
  padding: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 6px 8px;
  text-align: start;
  border-bottom: 1px solid #e6dcc8;
}

.category {
  background: #fff3d6;
}

.closed {
  color: #8a5a44;
}

.box {
  position: relative;
  margin: 18px 0 6px;
  padding: 8px;
  border: 2px solid var(--c);
}

.box::before {
  content: attr(data-name);
  position: absolute;
  top: -11px;
  inset-inline-start: 8px;
  padding: 0 6px;
  font: 700 12px/20px ui-monospace, monospace;
  color: #fff;
  background: var(--c);
}
~~~

~~~text الشجرة: اللي جوه حد، ابنه
Directory
├── Filters
└── ServiceTable
    ├── CategoryRow
    └── ServiceRow
~~~

طلعت غير كده؟ عادي. سطر «الخدمة، السعر» فوق الجدول ممكن يبقى component، وهنا سطر واحد فساب مكانه. لو كبر وبقى فيه ترتيب، يستاهل يطلع لوحده.

---

## الخطوة ٢: ارسمها ثابتة

كل component بياخد props وبيرجّع JSX. **من غير [[useState]] خالص.** شاشة صغيرة ابدأها من فوق ([[Directory]])، والكبيرة أسهل من تحت ([[ServiceRow]]).

~~~react 430 النسخة الثابتة App.jsx
import { services } from './services'
import './App.css'

function CategoryRow({ name }) {
  return (
    <tr>
      <th className="category" colSpan="2">{name}</th>
    </tr>
  )
}

function ServiceRow({ service }) {
  return (
    <tr>
      <td className={service.isOpen ? '' : 'closed'}>{service.name}</td>
      <td>{service.price} جنيه</td>
    </tr>
  )
}

function ServiceTable({ services }) {
  const categories = [...new Set(services.map(s => s.category))]
  return (
    <table>
      <thead>
        <tr><th>الخدمة</th><th>السعر</th></tr>
      </thead>
      {categories.map(category => (
        <tbody key={category}>
          <CategoryRow name={category} />
          {services.filter(s => s.category === category).map(s => <ServiceRow key={s.id} service={s} />)}
        </tbody>
      ))}
    </table>
  )
}

function Filters() {
  return (
    <form className="filters">
      <input type="search" placeholder="دوّر على خدمة" />
      <label><input type="checkbox" /> المتاح النهارده بس</label>
    </form>
  )
}

function Directory({ services }) {
  return (
    <div className="directory">
      <Filters />
      <p>النتايج: {services.length}</p>
      <ServiceTable services={services} />
    </div>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, category: 'أسنان', name: 'كشف', price: 300, isOpen: true },
  { id: 2, category: 'أسنان', name: 'تنضيف', price: 450, isOpen: false },
  { id: 3, category: 'أسنان', name: 'حشو', price: 600, isOpen: true },
  { id: 4, category: 'صالون', name: 'قص', price: 120, isOpen: true },
  { id: 5, category: 'صالون', name: 'صبغة', price: 500, isOpen: false },
  { id: 6, category: 'صالون', name: 'تنضيف بشرة', price: 350, isOpen: true },
]
//// App.css helper
.directory {
  max-width: 420px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.filters {
  display: grid;
  gap: 8px;
}

.filters input[type='search'] {
  width: 100%;
  box-sizing: border-box;
  padding: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 6px 8px;
  text-align: start;
  border-bottom: 1px solid #e6dcc8;
}

.category {
  background: #fff3d6;
}

.closed {
  color: #8a5a44;
}
~~~

الـ [[new Set]] بتشيل المكرر، فالقسمين بيطلعوا من البيانات. البيانات نازلة في اتجاه واحد: من [[App]] لحد [[ServiceRow]].

زوّد خدمة سابعة في [[services.js]]: بتبان في قسمها، والعدد بيبقى 7. لو ده شغال، الشكل خلص. اكتب في البحث: الحروف بتظهر والجدول ولا هنا، وده المطلوب دلوقتي.

---

## الخطوة ٣: لاقي أقل state

على الشاشة ٦ معلومات. اسأل عن كل واحدة، وأول «آه» معناها **مش state**:

1. ثابتة، مبتتغيرش؟
2. جاية من الأب في props؟
3. أقدر أحسبها من حاجة عندي؟

غطّي العمود الأخير وجاوب:

| المعلومة | الجواب |
|---|---|
| كل الخدمات | جاية props. مش state |
| كلام البحث | لأ، لأ، لأ: **state** |
| علامة «المتاح بس» | لأ، لأ، لأ: **state** |
| الخدمات الظاهرة | تتحسب من التلاتة اللي فوق |
| «النتايج: 6» | طول الظاهرة |
| أسامي الأقسام | تتحسب من الظاهرة |

من ٦ فضل **٢**.

### props ولا state؟

| | props | state |
|---|---|---|
| زي | معاملات الدالة | ذاكرة الـ component |
| مين بيحددها | الأب | هو نفسه، بـ [[set]] |
| يقدر يغيّرها؟ | لأ، بيقراها بس | آه، وبيترسم من جديد |

ونفس القيمة ممكن تبقى الاتنين: [[search]] هتبقى **state** عند صاحبها، و **prop** عند كل اللي تحته. السؤال مش «القيمة دي إيه؟»، السؤال «إيه بالنسبة لمين؟».

---

## الخطوة ٤: مين صاحبها؟

لكل state: **مين بيعرض حاجة على أساسها؟ وأقرب أب ليهم مين؟**

- البحث: [[Filters]] بيعرضه في الخانة، والجدول والعدد بيتغيروا بيه.
- العلامة: نفس التلاتة.

الأب المشترك [[Directory]]. (ممكن تطلع لفوقه عادي. ولو مفيش مكان منطقي، اعمل component شغلته يشيلها.)

في صندوق الخطوة ٢: حط الاتنين في [[Directory]]، واحسب [[visible]]، وابعتهم لـ [[Filters]]. وابدأ البحث بـ [['تنضيف']] مش فاضي، عشان تتأكد إن الكلام بينزل صح.

~~~react 330 جرّب تكتب في البحث App.jsx
import { useState } from 'react'
import { services } from './services'
import './App.css'

function CategoryRow({ name }) {
  return (
    <tr>
      <th className="category" colSpan="2">{name}</th>
    </tr>
  )
}

function ServiceRow({ service }) {
  return (
    <tr>
      <td className={service.isOpen ? '' : 'closed'}>{service.name}</td>
      <td>{service.price} جنيه</td>
    </tr>
  )
}

function ServiceTable({ services }) {
  const categories = [...new Set(services.map(s => s.category))]
  return (
    <table>
      <thead>
        <tr><th>الخدمة</th><th>السعر</th></tr>
      </thead>
      {categories.map(category => (
        <tbody key={category}>
          <CategoryRow name={category} />
          {services.filter(s => s.category === category).map(s => <ServiceRow key={s.id} service={s} />)}
        </tbody>
      ))}
    </table>
  )
}

function Filters({ search, onlyOpen }) {
  return (
    <form className="filters">
      <input type="search" placeholder="دوّر على خدمة" value={search} />
      <label><input type="checkbox" checked={onlyOpen} /> المتاح النهارده بس</label>
    </form>
  )
}

function Directory({ services }) {
  const [search, setSearch] = useState('تنضيف')
  const [onlyOpen, setOnlyOpen] = useState(false)
  const visible = services.filter(s => s.name.includes(search) && (!onlyOpen || s.isOpen))

  return (
    <div className="directory">
      <Filters search={search} onlyOpen={onlyOpen} />
      <p>النتايج: {visible.length}</p>
      <ServiceTable services={visible} />
    </div>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js helper
export const services = [
  { id: 1, category: 'أسنان', name: 'كشف', price: 300, isOpen: true },
  { id: 2, category: 'أسنان', name: 'تنضيف', price: 450, isOpen: false },
  { id: 3, category: 'أسنان', name: 'حشو', price: 600, isOpen: true },
  { id: 4, category: 'صالون', name: 'قص', price: 120, isOpen: true },
  { id: 5, category: 'صالون', name: 'صبغة', price: 500, isOpen: false },
  { id: 6, category: 'صالون', name: 'تنضيف بشرة', price: 350, isOpen: true },
]
//// App.css helper
.directory {
  max-width: 420px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.filters {
  display: grid;
  gap: 8px;
}

.filters input[type='search'] {
  width: 100%;
  box-sizing: border-box;
  padding: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 6px 8px;
  text-align: start;
  border-bottom: 1px solid #e6dcc8;
}

.category {
  background: #fff3d6;
}

.closed {
  color: #8a5a44;
}
~~~

الجدول اتفلتر، والعدد 2: النزول شغال. بس الخانة واقفة. الكلام مش بيتكتب، والعلامة مش بتتعلّم، والـ Console بيقول:

~~~text الـ Console
You provided a $__btvalue$__bt prop
to a form field
without an $__btonChange$__bt handler.
This will render
a read-only field.
If the field should be mutable
use $__btdefaultValue$__bt.
Otherwise, set either
$__btonChange$__bt or $__btreadOnly$__bt.
~~~

مش عطل. قلت للخانة «اعرضي [[search]]»، ومحدش بيغيّر [[search]].

---

## الخطوة ٥: رجّع التغيير لفوق

الـ state عند [[Directory]]، فهو بس اللي يقدر ينادي [[setSearch]]. ابعتها لـ [[Filters]] prop، و [[Filters]] ينادي عليها من [[onChange]]. وفي الـ [[<form>]] زوّد [[onSubmit={e => e.preventDefault()}]]، عشان Enter في البحث متعملش reload (درس «events»). الوثائق اسمها inverse data flow: البيانات نازلة، والتغيير طالع.

~~~react 430 خلصت App.jsx
import { useState } from 'react'
import { services } from './services'
import './App.css'

function CategoryRow({ name }) {
  return (
    <tr>
      <th className="category" colSpan="2">{name}</th>
    </tr>
  )
}

function ServiceRow({ service }) {
  return (
    <tr>
      <td className={service.isOpen ? '' : 'closed'}>{service.name}</td>
      <td>{service.price} جنيه</td>
    </tr>
  )
}

function ServiceTable({ services }) {
  const categories = [...new Set(services.map(s => s.category))]
  return (
    <table>
      <thead>
        <tr><th>الخدمة</th><th>السعر</th></tr>
      </thead>
      {categories.map(category => (
        <tbody key={category}>
          <CategoryRow name={category} />
          {services.filter(s => s.category === category).map(s => <ServiceRow key={s.id} service={s} />)}
        </tbody>
      ))}
    </table>
  )
}

function Filters({ search, onlyOpen, onSearchChange, onOnlyOpenChange }) {
  return (
    <form className="filters" onSubmit={e => e.preventDefault()}>
      <input
        type="search"
        placeholder="دوّر على خدمة"
        value={search}
        onChange={e => onSearchChange(e.target.value)}
      />
      <label>
        <input type="checkbox" checked={onlyOpen} onChange={e => onOnlyOpenChange(e.target.checked)} />{' '}
        المتاح النهارده بس
      </label>
    </form>
  )
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [onlyOpen, setOnlyOpen] = useState(false)
  const visible = services.filter(s => s.name.includes(search) && (!onlyOpen || s.isOpen))

  return (
    <div className="directory">
      <Filters
        search={search}
        onlyOpen={onlyOpen}
        onSearchChange={setSearch}
        onOnlyOpenChange={setOnlyOpen}
      />
      <p>النتايج: {visible.length}</p>
      <ServiceTable services={visible} />
    </div>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js helper
export const services = [
  { id: 1, category: 'أسنان', name: 'كشف', price: 300, isOpen: true },
  { id: 2, category: 'أسنان', name: 'تنضيف', price: 450, isOpen: false },
  { id: 3, category: 'أسنان', name: 'حشو', price: 600, isOpen: true },
  { id: 4, category: 'صالون', name: 'قص', price: 120, isOpen: true },
  { id: 5, category: 'صالون', name: 'صبغة', price: 500, isOpen: false },
  { id: 6, category: 'صالون', name: 'تنضيف بشرة', price: 350, isOpen: true },
]
//// App.css helper
.directory {
  max-width: 420px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.filters {
  display: grid;
  gap: 8px;
}

.filters input[type='search'] {
  width: 100%;
  box-sizing: border-box;
  padding: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 6px 8px;
  text-align: start;
  border-bottom: 1px solid #e6dcc8;
}

.category {
  background: #fff3d6;
}

.closed {
  color: #8a5a44;
}
~~~

بص اتغير إيه بين الصندوقين: [[Filters]] و [[Directory]] بس. الجدول وصفوفه من الخطوة ٢ زي ما هم، ومفيهمش سطر يعرف إن فيه بحث.

---

## الخلاصة

| الخطوة | السؤال | خلصت لما |
|---|---|---|
| ١. قسّم | إيه اللي ليه شغلانة واحدة؟ | عندك شجرة بأسامي |
| ٢. ثابت | يترسم إزاي من البيانات؟ | تغيّر البيانات والشاشة تمشي معاها |
| ٣. أقل state | ثابتة؟ جاية من الأب؟ تتحسب؟ | كل معلومة ليها جواب |
| ٤. المكان | مين بيعرضها، وأبوهم مين؟ | تغيّر القيمة الابتدائية والشاشة صح |
| ٥. التوصيل | مين بينادي الـ set؟ | الشاشة شبه التصميم وشغالة |

في الشغل، الحالات (بيحمّل، فشل، فاضي) بتترسم مع الخطوة ٢: درس «visual states».`,
          lines: [
            R`صاحب الـ state. الخدمات جاياله من فوق.`,
            R`المعلومة الوحيدة هنا اللي مبتتحسبش.`,
            R`محسوبة من الـ props والـ state مع كل رسمة.`,
            R`من هنا شكل الشاشة اللي React هترسمه.`,
            R`عنصر واحد بيلم الكل.`,
            R`القيمة نازلة لـ [[Filters]]، والدالة معاها عشان التغيير يطلع.`,
            R`العدد من نفس القايمة، فعمرهم ما يختلفوا.`,
            R`الجدول بياخد الجاهز، ومش عارف إن فيه بحث.`,
            R`آخر [[<main>]]: كل العناصر اللي فاتت جواه.`,
            R`قفلة القوس.`,
            R`قفلة [[Directory]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**الخطوة ١ و ٣ على شاشة تانية:** دي شاشة «حجوزاتي». زر «ألغي» بيشيل الحجز. اكتب شجرة الـ components بأساميها، وبعدها قدام كل معلومة من الستة: state ولا لأ، وليه. (من الخطوة ١ و ٣)

~~~reactview 300 حجوزاتي App.jsx
import { useState } from 'react'

const first = [
  { id: 1, service: 'كشف أسنان', day: 'الحد', isDone: false },
  { id: 2, service: 'أشعة', day: 'التلات', isDone: true },
  { id: 3, service: 'تنضيف', day: 'الخميس', isDone: false },
]

export default function App() {
  const [list, setList] = useState(first)
  const [tab, setTab] = useState('next')
  const shown = list.filter(b => b.isDone === (tab === 'done'))
  return (
    <main>
      <button aria-pressed={tab === 'next'} onClick={() => setTab('next')}>الجاية</button>{' '}
      <button aria-pressed={tab === 'done'} onClick={() => setTab('done')}>اللي فاتت</button>
      {shown.map(b => (
        <p key={b.id}>
          {b.service}، {b.day} {!b.isDone && <button onClick={() => setList(list.filter(x => x.id !== b.id))}>ألغي</button>}
        </p>
      ))}
      <p>عندك {list.filter(b => !b.isDone).length} حجوزات جاية</p>
    </main>
  )
}
~~~

1. الحجوزات كلها
2. التاب المفتوح
3. الحجوزات اللي ظاهرة
4. عدد الحجوزات الجاية
5. أسامي التابات
6. يوم كل حجز`,
              done: R`شجرة فيها ٣ أسامي على الأقل، و ٦ إجابات معاها السبب.`,
              sol: R`~~~text الشجرة
MyBookings
├── Tabs
├── BookingList
│   └── BookingRow
└── NextCount        سطر واحد: ممكن يفضل جوه MyBookings
~~~

| المعلومة | state؟ | ليه |
|---|---|---|
| الحجوزات كلها | آه | «ألغي» بيغيّرها، ومبتتحسبش من حاجة |
| التاب المفتوح | آه | المستخدم بيغيّره |
| اللي ظاهرة | لأ | تتحسب من الاتنين اللي فوق |
| العدد | لأ | يتحسب من الحجوزات |
| أسامي التابات | لأ | ثابتة |
| يوم كل حجز | لأ | جوه الحجوزات، وواصل للصف prop |

الاتنين في [[MyBookings]]: [[Tabs]] محتاجة التاب بس، والقايمة محتاجاهم سوا.

**الغلطة الشائعة:** تقول الحجوزات مش state «عشان جاية بيانات زي الخدمات». في الدرس محدش كان بيغيّر الخدمات. هنا فيه زرار بيشيل منها.` },
            { lvl: "تطبيق", t: R`**الخطوة ٢: نسخة ثابتة.** ابني الشاشة دي من [[queues.js]]، من غير أي state:

~~~text الشاشة: ٣ كروت جنب بعض
أسنان: 3  عيون: 1   جلدية: 0
1. سلمى   1. يوسف   مفيش حد مستني
2. كريم
3. هبة
~~~

الشجرة: [[App]] فيه [[QueueCard]] لكل طابور، وجواه [[PersonRow]] لكل واحد. العنوان [[<h3>]]، والناس [[<li>]] جوه [[<ol>]]. والـ CSS جاهز: [[hall]] للصفحة و [[queue]] للكارت. (من الخطوة ٢)`,
              done: R`زوّدت طابور رابع في [[queues.js]] فظهر لوحده، وكلمة [[useState]] مش موجودة.`,
              work: { react: true, h: 300, file: "App.jsx",
                start: R`import { queues } from './queues'
import './App.css'

export default function App() {
  return <main className="hall">{queues.length} طوابير</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}`,
                checks: [
                  { say: R`٣ عناوين بالعدد، و ٤ أسامي في قوايم`, run: R`const h = $$('h3').map(x => x.textContent); return h.length === 3 && /أسنان.*3/.test(h[0]) && /عيون.*1/.test(h[1]) && /جلدية.*0/.test(h[2]) && $$('ol li').map(x => x.textContent.trim()).join() === 'سلمى,كريم,هبة,يوسف'` },
                  { say: R`الطابور الفاضي بيقول «مفيش حد مستني»، وهو بس`, run: R`const k = $$('.queue'); return k.length === 3 && k.map(x => x.innerText.includes('مفيش حد مستني')).join() === 'false,false,true' && $$('ol').filter(x => x.getClientRects().length).length === 2` },
                  { say: R`الشجرة: [[QueueCard]] لكل طابور، و [[PersonRow]] لكل واحد. و [[QueueCard]] مفيهوش [[<li>]] بإيده`, run: R`if (!component('QueueCard') || !component('PersonRow')) return false; const a = made('App'), q = made('QueueCard'); return renders('QueueCard') >= 3 && renders('PersonRow') >= 4 && !a.some(x => /^(h3|li|PersonRow)$/.test(x.name)) && !q.some(x => x.name === 'li')` },
                  { say: R`طابور جديد في [[queues.js]] بيظهر بناسه وعدده، ومفيش state`, run: R`exports('queues').queues.push({ id: 'kids', name: 'أطفال', people: [{ id: 8, name: 'نور' }, { id: 9, name: 'مالك' }] }); const c = await render('App'), h = [...c.querySelectorAll('h3')].map(x => x.textContent); return h.length === 4 && /أطفال.*2/.test(h[3]) && c.textContent.includes('مالك') && !/useState/.test(src) && logs('error').length === 0` }
                ],
                bad: [
                  { why: "الأعداد مكتوبة من الصورة", code: R`import { queues } from './queues'
import './App.css'

function PersonRow({ person }) {
  return <li>{person.name}</li>
}

function QueueCard({ queue }) {
  return (
    <section className="queue">
      <h3>{queue.name}: {{ dental: 3, eyes: 1, skin: 0 }[queue.id]}</h3>
      {queue.people.length === 0 ? (
        <p>مفيش حد مستني</p>
      ) : (
        <ol>{queue.people.map(p => <PersonRow key={p.id} person={p} />)}</ol>
      )}
    </section>
  )
}

export default function App() {
  return <main className="hall">{queues.map(q => <QueueCard key={q.id} queue={q} />)}</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}` },
                  { why: "كله جوه App: مفيش شجرة", code: R`import { queues } from './queues'
import './App.css'

export default function App() {
  return (
    <main className="hall">
      {queues.map(q => (
        <section key={q.id} className="queue">
          <h3>{q.name}: {q.people.length}</h3>
          {q.people.length === 0 ? <p>مفيش حد مستني</p> : <ol>{q.people.map(p => <li key={p.id}>{p.name}</li>)}</ol>}
        </section>
      ))}
    </main>
  )
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}` },
                  { why: "العدد في state من غير داعي", code: R`import { useState } from 'react'
import { queues } from './queues'
import './App.css'

function PersonRow({ person }) {
  return <li>{person.name}</li>
}

function QueueCard({ queue }) {
  const [count] = useState(queue.people.length)
  return (
    <section className="queue">
      <h3>{queue.name}: {count}</h3>
      {queue.people.length === 0 ? (
        <p>مفيش حد مستني</p>
      ) : (
        <ol>{queue.people.map(p => <PersonRow key={p.id} person={p} />)}</ol>
      )}
    </section>
  )
}

export default function App() {
  return <main className="hall">{queues.map(q => <QueueCard key={q.id} queue={q} />)}</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}` },
                  { why: "الطابور الفاضي سايب قايمة فاضية", code: R`import { queues } from './queues'
import './App.css'

function PersonRow({ person }) {
  return <li>{person.name}</li>
}

function QueueCard({ queue }) {
  return (
    <section className="queue">
      <h3>{queue.name}: {queue.people.length}</h3>
      {queue.people.length === 0 && <p>مفيش حد مستني</p>}
      <ol>{queue.people.map(p => <PersonRow key={p.id} person={p} />)}</ol>
    </section>
  )
}

export default function App() {
  return <main className="hall">{queues.map(q => <QueueCard key={q.id} queue={q} />)}</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}` },
                  { why: "PersonRow من غير key: التحذير في الـ Console", code: R`import { queues } from './queues'
import './App.css'

function PersonRow({ person }) {
  return <li>{person.name}</li>
}

function QueueCard({ queue }) {
  return (
    <section className="queue">
      <h3>{queue.name}: {queue.people.length}</h3>
      {queue.people.length === 0 ? (
        <p>مفيش حد مستني</p>
      ) : (
        <ol>{queue.people.map(p => <PersonRow person={p} />)}</ol>
      )}
    </section>
  )
}

export default function App() {
  return <main className="hall">{queues.map(q => <QueueCard key={q.id} queue={q} />)}</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}` }
                ],
                also: [R`import { queues } from './queues'
import './App.css'

function PersonRow({ person }) {
  return <li>{person.name}</li>
}

function PersonList({ people }) {
  return <ol>{people.map(p => <PersonRow key={p.id} person={p} />)}</ol>
}

function QueueCard({ queue }) {
  return (
    <section className="queue">
      <h3>{queue.name}: {queue.people.length}</h3>
      {queue.people.length === 0 ? (
        <p>مفيش حد مستني</p>
      ) : (
        <PersonList people={queue.people} />
      )}
    </section>
  )
}

export default function App() {
  return <main className="hall">{queues.map(q => <QueueCard key={q.id} queue={q} />)}</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}`,
                  R`import { queues } from './queues'
import './App.css'

function PersonRow({ person }) {
  return <li>{person.name}</li>
}

function QueueCard({ queue }) {
  return (
    <section className="queue">
      <h3>{queue.name}: {queue.people.length}</h3>
      <p hidden={queue.people.length > 0}>مفيش حد مستني</p>
      <ol hidden={queue.people.length === 0}>{queue.people.map(p => <PersonRow key={p.id} person={p} />)}</ol>
    </section>
  )
}

export default function App() {
  return <main className="hall">{queues.map(q => <QueueCard key={q.id} queue={q} />)}</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}`,
                  R`import { queues } from './queues'
import './App.css'

function PersonRow({ name }) {
  return <li>{name}</li>
}

function QueueCard({ queue: { name, people } }) {
  return (
    <section className="queue">
      <h3>{name}: {people.length}</h3>
      {!people.length ? (
        <p>مفيش حد مستني</p>
      ) : (
        <ol>{people.map(p => <PersonRow key={p.id} name={p.name} />)}</ol>
      )}
    </section>
  )
}

export default function App() {
  return <main className="hall">{queues.map(q => <QueueCard key={q.id} queue={q} />)}</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}`,
                  R`import { queues } from './queues'
import './App.css'

function PersonRow({ person }) {
  return <li>{person.name}</li>
}

function QueueCard({ queue }) {
  return (
    <section className="queue">
      <h3>{queue.name}: {queue.people.length}</h3>
      {queue.people.length === 0 && <p>مفيش حد مستني</p>}
      {queue.people.length > 0 && (
        <ol>{queue.people.map(p => <PersonRow key={p.id} person={p} />)}</ol>
      )}
    </section>
  )
}

export default function App() {
  return <main className="hall">{queues.map(q => <QueueCard key={q.id} queue={q} />)}</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}`]
              },
              sol: R`~~~react 300 الحل App.jsx
import { queues } from './queues'
import './App.css'

function PersonRow({ person }) {
  return <li>{person.name}</li>
}

function QueueCard({ queue }) {
  return (
    <section className="queue">
      <h3>{queue.name}: {queue.people.length}</h3>
      {queue.people.length === 0 ? (
        <p>مفيش حد مستني</p>
      ) : (
        <ol>{queue.people.map(p => <PersonRow key={p.id} person={p} />)}</ol>
      )}
    </section>
  )
}

export default function App() {
  return <main className="hall">{queues.map(q => <QueueCard key={q.id} queue={q} />)}</main>
}
//// queues.js
export const queues = [
  { id: 'dental', name: 'أسنان', people: [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }] },
  { id: 'eyes', name: 'عيون', people: [{ id: 4, name: 'يوسف' }] },
  { id: 'skin', name: 'جلدية', people: [] },
]
//// App.css helper
.hall {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
  gap: 12px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.queue {
  padding: 12px;
  border: 1px solid #e6dcc8;
  border-radius: 10px;
  background: #fffdf8;
}

.queue h3 {
  margin: 0 0 8px;
}

.queue ol {
  margin: 0;
  padding-inline-start: 20px;
}
~~~

البيانات طوابير جواها ناس، فالشجرة طلعت كروت جواها صفوف. وده اللي بيخلي [[map]] جوه [[map]] تتكتب من غير لخبطة: كل واحدة في component.

**الغلطة الشائعة:** تنسخ الأعداد من الصورة. الصورة لقطة ليوم واحد، والعدد هو [[people.length]].

الطابور الفاضي حالة في التصميم، فبيترسم من الخطوة دي، مش «بعدين».` },
            { lvl: "تطبيق", t: R`**الخطوة ٥: وصّل.** النسخة دي وصلت لحد الخطوة ٤: القيم نازلة لـ [[Picker]]، والقايمة وزراير العدد مش بيعملوا حاجة. وصّلهم. الـ state تفضل في [[App]]، وأقل عدد 1. (من الخطوة ٥)`,
              done: R`اختار «أشعة» وزوّد العدد لـ 3: 600. و«ابدأ من جديد» بيرجّع القايمة والعدد كمان.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId, people }) {
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button>−</button> <b>{people}</b> <button>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]`,
                checks: [
                  { say: R`اختيار «أشعة» بيغيّر الجملة والقايمة: 200`, run: R`if (!/كشف.*300/.test(text('h3'))) return false; await type('select', 'xray'); return $('select').value === 'xray' && /أشعة.*200/.test(text('h3'))` },
                  { say: R`+ مرتين و − مرة: العدد 2 والسعر 600`, run: R`const b = $$('section button'); await click(b[1]); await click(b[1]); if (text('b') !== '3' || !text('h3').includes('900')) return false; await click(b[0]); return text('b') === '2' && text('h3').includes('600')` },
                  { say: R`العدد مبينزلش عن 1`, run: R`const b = $$('section button'); await click(b[0]); await click(b[0]); if (text('b') !== '1' || !text('h3').includes('300')) return false; await click(b[1]); return text('b') === '2'` },
                  { say: R`«ابدأ من جديد» بيرجّع القايمة والعدد والجملة، والـ Console من غير أحمر`, run: R`const r = () => $$('button').find(x => x.textContent.includes('ابدأ')); await type('select', 'clean'); await click($$('section button')[1]); if (!text('h3').includes('900')) return false; await click(r()); return $('select').value === 'check' && text('b') === '1' && /كشف.*300/.test(text('h3')) && logs('error').length === 0` },
                  { say: R`[[Picker]] بيعرض اللي أبوه يقوله، والعدد بيفضل لما الخدمة تتغير`, run: R`const names = [...src.matchAll(/(?:function|const)\s+([A-Z]\w*)/g)].map(m => m[1]), it = names.flatMap(n => { try { return made(n) } catch { return [] } }).find(x => x.name === 'Picker'); if (!it) return false; const c = await render('Picker', it.props); await click(c.querySelectorAll('button')[1]); if (c.querySelector('b').textContent.trim() !== '1') return false; await type('select', 'xray'); return text('b') === '2' && text('h3').includes('400')` },
                  { say: R`سعر جديد في [[services.js]] بيوصل للجملة`, run: R`const s = exports('services').services; s[2].price = 220; const c = await render('App'); await type(c.querySelector('select'), 'xray'); return c.querySelector('h3').textContent.includes('220')` },
                  { say: R`نسخة تانية من [[App]] بتبدأ من الأول: القيم في state، مش متغير برّه الـ component`, run: R`await type('select', 'xray'); await click($$('section button')[1]); const c = await render('App'); return text('b') === '2' && c.querySelector('b').textContent.trim() === '1' && c.querySelector('select').value === 'check'` }
                ],
                bad: [
                  { why: "تغيير الخدمة بيرجّع العدد 1", code: R`import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId, people, onServiceChange, onPeopleChange }) {
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId} onChange={e => onServiceChange(e.target.value)}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button disabled={people === 1} onClick={() => onPeopleChange(people - 1)}>−</button> <b>{people}</b>{' '}
      <button onClick={() => onPeopleChange(people + 1)}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} onServiceChange={id => { setServiceId(id); setPeople(1) }} onPeopleChange={setPeople} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]` },
                  { why: "الأسعار مكتوبة بالإيد في الجملة", code: R`import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId, people, onServiceChange, onPeopleChange }) {
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId} onChange={e => onServiceChange(e.target.value)}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button disabled={people === 1} onClick={() => onPeopleChange(people - 1)}>−</button> <b>{people}</b>{' '}
      <button onClick={() => onPeopleChange(people + 1)}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} onServiceChange={setServiceId} onPeopleChange={setPeople} />
      <h3>{service.name} لـ {people}: {(serviceId === 'xray' ? 200 : serviceId === 'clean' ? 450 : 300) * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]` },
                  { why: "نسختين جوه Picker، و key جديدة مع «ابدأ من جديد»", code: R`import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId: a, people: b, onServiceChange, onPeopleChange }) {
  const [serviceId, setA] = useState(a)
  const [people, setB] = useState(b)
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId} onChange={e => { setA(e.target.value); onServiceChange(e.target.value) }}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button disabled={people === 1} onClick={() => { setB(people - 1); onPeopleChange(people - 1) }}>−</button> <b>{people}</b>{' '}
      <button onClick={() => { setB(people + 1); onPeopleChange(people + 1) }}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  const [round, setRound] = useState(0)
  function handleReset() {
    setRound(round + 1)
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker key={round} serviceId={serviceId} people={people} onServiceChange={setServiceId} onPeopleChange={setPeople} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]` },
                  { why: "نسخة تانية جوه Picker: «ابدأ من جديد» مبيوصلهاش", code: R`import { useState } from 'react'
import { services } from './services'

function Picker({ onServiceChange, onPeopleChange }) {
  const [serviceId, setId] = useState('check')
  const [people, setCount] = useState(1)
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId} onChange={e => {
          setId(e.target.value)
          onServiceChange(e.target.value)
        }}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button disabled={people === 1} onClick={() => {
          setCount(people - 1)
          onPeopleChange(people - 1)
        }}>−</button> <b>{people}</b>{' '}
      <button onClick={() => {
          setCount(people + 1)
          onPeopleChange(people + 1)
        }}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} onServiceChange={setServiceId} onPeopleChange={setPeople} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]` },
                  { why: "defaultValue عشان التحذير يسكت: القايمة مبترجعش مع «ابدأ من جديد»", code: R`import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId, people, onServiceChange, onPeopleChange }) {
  return (
    <section>
      <select aria-label="الخدمة" defaultValue={serviceId} onChange={e => onServiceChange(e.target.value)}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button disabled={people === 1} onClick={() => onPeopleChange(people - 1)}>−</button> <b>{people}</b>{' '}
      <button onClick={() => onPeopleChange(people + 1)}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} onServiceChange={setServiceId} onPeopleChange={setPeople} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]` },
                  { why: "الدالة خدت الـ event مش القيمة", code: R`import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId, people, onServiceChange, onPeopleChange }) {
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId} onChange={onServiceChange}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button disabled={people === 1} onClick={() => onPeopleChange(people - 1)}>−</button> <b>{people}</b>{' '}
      <button onClick={() => onPeopleChange(people + 1)}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} onServiceChange={setServiceId} onPeopleChange={setPeople} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]` },
                  { why: "العدد بينزل تحت 1", code: R`import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId, people, onServiceChange, onPeopleChange }) {
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId} onChange={e => onServiceChange(e.target.value)}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button onClick={() => onPeopleChange(people - 1)}>−</button> <b>{people}</b>{' '}
      <button onClick={() => onPeopleChange(people + 1)}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} onServiceChange={setServiceId} onPeopleChange={setPeople} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]` }
                ],
                also: [R`import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId, people, onServiceChange, onPeopleChange }) {
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId} onChange={e => onServiceChange(e.target.value)}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button onClick={() => onPeopleChange(people - 1)}>−</button> <b>{people}</b>{' '}
      <button onClick={() => onPeopleChange(people + 1)}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} onServiceChange={id => setServiceId(id)} onPeopleChange={n => setPeople(Math.max(1, n))} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]`,
                  R`import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId, people, onServiceChange, onMinus, onPlus }) {
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId} onChange={e => onServiceChange(e.target.value)}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button disabled={people === 1} onClick={onMinus}>−</button> <b>{people}</b>{' '}
      <button onClick={onPlus}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} onServiceChange={setServiceId} onMinus={() => setPeople(n => n - 1)} onPlus={() => setPeople(n => n + 1)} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useState } from 'react'
import { services } from './services'

function Picker({ serviceId, people, onServiceChange, onPeopleChange }) {
  return (
    <section>
      <select aria-label="الخدمة" value={serviceId} onChange={e => onServiceChange(e.target.value)}>
        {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>{' '}
      <button disabled={people === 1} onClick={() => onPeopleChange(people - 1)}>−</button> <b>{people}</b>{' '}
      <button onClick={() => onPeopleChange(people + 1)}>+</button>
    </section>
  )
}

export default function App() {
  const [serviceId, setServiceId] = useState('check')
  const [people, setPeople] = useState(1)
  const service = services.find(s => s.id === serviceId)

  function handleReset() {
    setServiceId('check')
    setPeople(1)
  }

  return (
    <main>
      <Picker serviceId={serviceId} people={people} onServiceChange={setServiceId} onPeopleChange={setPeople} />
      <h3>{service.name} لـ {people}: {service.price * people} جنيه</h3>
      <button onClick={handleReset}>ابدأ من جديد</button>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'xray', name: 'أشعة', price: 200 },
]
~~~

[[Picker]] بينادي بالقيمة الجديدة وبس. مين حافظها، وإيه اللي هيترسم بعدها، مش شغله. فتقدر تستخدمه في صفحة تانية بـ state تانية.

**الغلطة الشائعة:** تزوّد [[useState]] جوه [[Picker]] «عشان يتحرك». هيتحرك، والجملة كمان، لحد أول «ابدأ من جديد»: الأب رجع، والنسخة لأ.

ومن غير [[value]] ([[defaultValue]])، التحذير بيختفي ونفس العيب بيفضل.` },
            { lvl: "تطبيق", t: R`**ميزة جديدة على صفحة شغالة:** المصمم طلب قايمة «الترتيب» جنب البحث: «زي ما هي» أو «الأرخص الأول». امشي بالخطوات: أنهي component بيعرضها؟ state ولا محسوبة؟ عند مين؟ ومين بيطلّع التغيير؟ (من الخطوة ٣ لـ ٥)`,
              done: R`رتّب وابحث وارجع لـ «زي ما هي»: الترتيب الأصلي بيرجع.`,
              work: { react: true, h: 280, file: "App.jsx",
                start: R`import { useState } from 'react'
import { services } from './services'

function Filters({ search, onSearchChange }) {
  return <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />
}

function ServiceList({ services }) {
  return <ul>{services.map(s => <li key={s.id}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const visible = services.filter(s => s.name.includes(search))

  return (
    <main>
      <Filters search={search} onSearchChange={setSearch} />
      <ServiceList services={visible} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]`,
                checks: [
                  { say: R`فيه قايمة باختيارين، وفي الأول الترتيب زي [[services.js]]`, run: R`const o = $$('select option').map(x => x.textContent.trim()); return o.length === 2 && o[0].includes('زي ما هي') && o[1].includes('الأرخص') && $$('li').filter(x => x.getClientRects().length).map(x => x.textContent.match(/\d+/)[0]).join() === '300,450,200,350'` },
                  { say: R`«الأرخص الأول» بيرتّب، و«زي ما هي» بترجّع الأصلي`, run: R`if (!$('select')) return false; const l = () => $$('li').filter(x => x.getClientRects().length).map(x => x.textContent.match(/\d+/)[0]).join(), v = $$('select option').map(x => x.value); await type('select', v[1]); if (l() !== '200,300,350,450') return false; await type('select', v[0]); return l() === '300,450,200,350'` },
                  { say: R`الترتيب والبحث سوا: «تنضيف» يطلع 350 وبعده 450، ومسح البحث بيسيب الترتيب`, run: R`if (!$('select')) return false; const l = () => $$('li').filter(x => x.getClientRects().length).map(x => x.textContent.match(/\d+/)[0]).join(), v = $$('select option').map(x => x.value); await type('select', v[1]); await type('input', 'تنضيف'); if (l() !== '350,450') return false; await type('input', ''); return l() === '200,300,350,450' && $('select').value === v[1]` },
                  { say: R`نسخة تانية من [[App]] بتبدأ «زي ما هي»: الترتيب في state، مش متغير برّه الـ component`, run: R`if (!$('select')) return false; const v = $$('select option').map(x => x.value); await type('select', v[1]); const c = await render('App'); return $('select').value === v[1] && c.querySelector('select').value === v[0] && c.querySelector('li').textContent.includes('300')` },
                  { say: R`القايمة الأصلية في [[services.js]] متلمستش، ولما خدمة تتغير الترتيب بيمشي معاها`, run: R`if (!$('select')) return false; const s = exports('services').services, was = s.map(x => x.id).join(), v = $$('select option').map(x => x.value); await type('select', v[1]); if (s.map(x => x.id).join() !== was) return false; s[1] = { ...s[1], price: 90 }; const c = await render('App'); await type(c.querySelector('select'), v[1]); return c.querySelector('li').textContent.includes('90') && s.map(x => x.id).join() === was` }
                ],
                bad: [
                  { why: "sort على القايمة اللي جاية من الأب نفسها: «زي ما هي» مبترجعش", code: R`import { useState } from 'react'
import { services } from './services'

function Filters({ search, order, onSearchChange, onOrderChange }) {
  return (
    <section>
      <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />{' '}
      <select aria-label="الترتيب" value={order} onChange={e => onOrderChange(e.target.value)}>
        <option value="none">زي ما هي</option>
        <option value="price">الأرخص الأول</option>
      </select>
    </section>
  )
}

function ServiceList({ services }) {
  return <ul>{services.map(s => <li key={s.id}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState('none')
  if (order === 'price') services.sort((a, b) => a.price - b.price)
  const visible = services.filter(s => s.name.includes(search))

  return (
    <main>
      <Filters search={search} order={order} onSearchChange={setSearch} onOrderChange={setOrder} />
      <ServiceList services={visible} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]` },
                  { why: "القايمة المترتبة في state: البحث والترتيب بيلغوا بعض", code: R`import { useState } from 'react'
import { services } from './services'

function Filters({ search, order, onSearchChange, onOrderChange }) {
  return (
    <section>
      <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />{' '}
      <select aria-label="الترتيب" value={order} onChange={e => onOrderChange(e.target.value)}>
        <option value="none">زي ما هي</option>
        <option value="price">الأرخص الأول</option>
      </select>
    </section>
  )
}

function ServiceList({ services }) {
  return <ul>{services.map(s => <li key={s.id}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState('none')
  const [visible, setVisible] = useState(services)

  return (
    <main>
      <Filters search={search} order={order} onSearchChange={text => {
        setSearch(text)
        setVisible(services.filter(s => s.name.includes(text)))
      }} onOrderChange={next => {
        setOrder(next)
        setVisible(next === 'price' ? services.toSorted((a, b) => a.price - b.price) : services)
      }} />
      <ServiceList services={visible} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]` },
                  { why: "الترتيب state جوه Filters: القايمة مش عارفة بيه", code: R`import { useState } from 'react'
import { services } from './services'

function Filters({ search, onSearchChange }) {
  const [order, onOrderChange] = useState('none')
  return (
    <section>
      <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />{' '}
      <select aria-label="الترتيب" value={order} onChange={e => onOrderChange(e.target.value)}>
        <option value="none">زي ما هي</option>
        <option value="price">الأرخص الأول</option>
      </select>
    </section>
  )
}

function ServiceList({ services }) {
  return <ul>{services.map(s => <li key={s.id}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState('none')
  const found = services.filter(s => s.name.includes(search))
  const visible = order === 'price' ? found.toSorted((a, b) => a.price - b.price) : found

  return (
    <main>
      <Filters search={search} order={order} onSearchChange={setSearch} onOrderChange={setOrder} />
      <ServiceList services={visible} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]` },
                  { why: "بيرتّب كنص: 90 بعد 450", code: R`import { useState } from 'react'
import { services } from './services'

function Filters({ search, order, onSearchChange, onOrderChange }) {
  return (
    <section>
      <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />{' '}
      <select aria-label="الترتيب" value={order} onChange={e => onOrderChange(e.target.value)}>
        <option value="none">زي ما هي</option>
        <option value="price">الأرخص الأول</option>
      </select>
    </section>
  )
}

function ServiceList({ services }) {
  return <ul>{services.map(s => <li key={s.id}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState('none')
  const found = services.filter(s => s.name.includes(search))
  const visible = order === 'price' ? found.toSorted((a, b) => String(a.price).localeCompare(String(b.price))) : found

  return (
    <main>
      <Filters search={search} order={order} onSearchChange={setSearch} onOrderChange={setOrder} />
      <ServiceList services={visible} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]` }
                ],
                also: [R`import { useState } from 'react'
import { services } from './services'

function Filters({ search, order, onSearchChange, onOrderChange }) {
  return (
    <section>
      <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />{' '}
      <select aria-label="الترتيب" value={order} onChange={e => onOrderChange(e.target.value)}>
        <option value="none">زي ما هي</option>
        <option value="price">الأرخص الأول</option>
      </select>
    </section>
  )
}

function ServiceList({ services, search }) {
  return <ul>{services.map(s => <li key={s.id} hidden={!s.name.includes(search)}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState('none')
  const visible = order === 'price' ? services.toSorted((a, b) => a.price - b.price) : services

  return (
    <main>
      <Filters search={search} order={order} onSearchChange={setSearch} onOrderChange={setOrder} />
      <ServiceList services={visible} search={search} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]`,
                  R`import { useState } from 'react'
import { services } from './services'

function Filters({ search, onSearchChange, orderBox }) {
  return (
    <section>
      <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />{' '}
      {orderBox}
    </section>
  )
}

function ServiceList({ services }) {
  return <ul>{services.map(s => <li key={s.id}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState('none')
  const found = services.filter(s => s.name.includes(search))
  const visible = order === 'price' ? found.toSorted((a, b) => a.price - b.price) : found

  return (
    <main>
      <Filters
        search={search}
        onSearchChange={setSearch}
        orderBox={
          <select value={order} onChange={e => setOrder(e.target.value)}>
            <option value="none">زي ما هي</option>
            <option value="price">الأرخص الأول</option>
          </select>
        }
      />
      <ServiceList services={visible} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]`,
                  R`import { useState } from 'react'
import { services } from './services'

function Filters({ search, order, onSearchChange, onOrderChange }) {
  return (
    <section>
      <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />{' '}
      <select aria-label="الترتيب" value={order} onChange={e => onOrderChange(e.target.value)}>
        <option value="none">زي ما هي</option>
        <option value="price">الأرخص الأول</option>
      </select>
    </section>
  )
}

function ServiceList({ services }) {
  return <ul>{services.map(s => <li key={s.id}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState('none')
  const found = services.filter(s => s.name.includes(search))
  const visible = order === 'price' ? [...found].sort((a, b) => a.price - b.price) : found

  return (
    <main>
      <Filters search={search} order={order} onSearchChange={setSearch} onOrderChange={setOrder} />
      <ServiceList services={visible} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]`,
                  R`import { useState } from 'react'
import { services } from './services'

function Filters({ search, order, onSearchChange, onOrderChange }) {
  return (
    <section>
      <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />{' '}
      <select aria-label="الترتيب" value={order ? 'price' : 'none'} onChange={e => onOrderChange(e.target.value === 'price')}>
        <option value="none">زي ما هي</option>
        <option value="price">الأرخص الأول</option>
      </select>
    </section>
  )
}

function ServiceList({ services }) {
  return <ul>{services.map(s => <li key={s.id}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState(false)
  const found = services.filter(s => s.name.includes(search))
  const visible = order ? found.toSorted((a, b) => a.price - b.price) : found

  return (
    <main>
      <Filters search={search} order={order} onSearchChange={setSearch} onOrderChange={setOrder} />
      <ServiceList services={visible} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]`]
              },
              sol: R`~~~react 280 الحل App.jsx
import { useState } from 'react'
import { services } from './services'

function Filters({ search, order, onSearchChange, onOrderChange }) {
  return (
    <section>
      <input type="search" aria-label="بحث" value={search} onChange={e => onSearchChange(e.target.value)} />{' '}
      <select aria-label="الترتيب" value={order} onChange={e => onOrderChange(e.target.value)}>
        <option value="none">زي ما هي</option>
        <option value="price">الأرخص الأول</option>
      </select>
    </section>
  )
}

function ServiceList({ services }) {
  return <ul>{services.map(s => <li key={s.id}>{s.name}: {s.price} جنيه</li>)}</ul>
}

function Directory({ services }) {
  const [search, setSearch] = useState('')
  const [order, setOrder] = useState('none')
  const found = services.filter(s => s.name.includes(search))
  const visible = order === 'price' ? found.toSorted((a, b) => a.price - b.price) : found

  return (
    <main>
      <Filters search={search} order={order} onSearchChange={setSearch} onOrderChange={setOrder} />
      <ServiceList services={visible} />
    </main>
  )
}

export default function App() {
  return <Directory services={services} />
}
//// services.js
export const services = [
  { id: 1, name: 'كشف', price: 300 },
  { id: 2, name: 'تنضيف', price: 450 },
  { id: 3, name: 'أشعة', price: 200 },
  { id: 4, name: 'تنضيف بشرة', price: 350 },
]
~~~

الخطوات على ميزة واحدة: [[Filters]] بيعرضها، والاختيار state جديدة واحدة، وصاحبها [[Directory]] لأن القايمة محتاجاها، و [[onOrderChange]] بتطلّع التغيير. القايمة المترتبة محسوبة. و [[ServiceList]] متلمستش.

**الغلطة الشائعة:** [[services.sort(…)]]. الـ [[sort]] بتقلب الـ array نفسها، ودي بتاعة الأب، فـ «زي ما هي» مبقاش ليها أصل ترجعله. و [[filter]] قبلها بتحميك بالصدفة بس، لأنها بترجّع array جديدة.` },
            { lvl: "تحدي", t: R`**الخمس خطوات من الأول:** ابني شاشة الطلب دي من [[menu.js]]:

~~~text الشاشة
كشري: 60 جنيه         −  2  +
عصير: 35 جنيه         −  1  +
رز بلبن: 40 جنيه      −  0  +
الإجمالي: 155 جنيه
[ فضّي ]
~~~

كل صنف [[<li>]] في component اسمه [[MenuRow]]، والعدد جوه [[<b>]]، والإجمالي [[<h3>]]. الـ − مقفول عند 0، و«فضّي» بيصفّر الكل. متبدأش بـ [[useState]]. (كل الخطوات)`,
              done: R`2 كشري و 1 عصير = 155. «فضّي» بيرجّع كل الأعداد 0. وصنف جديد في [[menu.js]] شغال من غير ما تلمس حاجة.`,
              work: { react: true, h: 330, file: "App.jsx",
                start: R`import { menu } from './menu'
import './App.css'

export default function App() {
  return <main className="order">{menu.length} أصناف</main>
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}`,
                checks: [
                  { say: R`٣ صفوف بالاسم والسعر، كلهم 0، والإجمالي 0، و − مقفول`, run: R`const l = $$('li'); return l.length === 3 && /كشري.*60/.test(l[0].textContent) && /رز بلبن.*40/.test(l[2].textContent) && $$('li b').map(x => x.textContent).join() === '0,0,0' && /\D0\D/.test(text('h3') + ' ') && l.every(x => x.querySelectorAll('button').length === 2 && [...x.querySelectorAll('button')].filter(b => b.disabled).length === 1)` },
                  { say: R`2 كشري و 1 عصير = 155، وشيل واحدة = 95`, run: R`const b = (r, plus) => [...($$('li')[r]?.querySelectorAll('button') || [])].find(x => x.textContent.includes('+') === plus); if (!b(1, true)) return false; await click(b(0, true)); await click(b(0, true)); await click(b(1, true)); if (!text('h3').includes('155') || $$('li b').map(x => x.textContent).join() !== '2,1,0') return false; await click(b(0, false)); return text('h3').includes('95') && $$('li b')[0].textContent === '1'` },
                  { say: R`«فضّي» بيصفّر كل الأعداد والإجمالي`, run: R`const p = r => [...($$('li')[r]?.querySelectorAll('button') || [])].find(x => x.textContent.includes('+')), f = () => $$('button').find(x => x.textContent.includes('فض')); if (!p(2) || !f()) return false; await click(p(0)); await click(p(2)); if (!text('h3').includes('100')) return false; await click(f()); return $$('li b').map(x => x.textContent).join() === '0,0,0' && !text('h3').includes('100')` },
                  { say: R`الإجمالي بيتحسب مع كل رسمة: سعر اتغير في الصف، الإجمالي وراه على طول (مفيش رقم محفوظ بيتزوّد عليه)`, run: R`const c = await render('App'), p = [...(c.querySelector('li')?.querySelectorAll('button') || [])].find(x => x.textContent.includes('+')); if (!p) return false; await click(p); if (!c.querySelector('h3').textContent.includes('60')) return false; exports('menu').menu[0].price = 777; await c.set({}); const seen = q => c.querySelector(q).textContent.includes('777'); return seen('li') === seen('h3') || /[mM]emo/.test(src)` },
                  { say: R`نسخة تانية من [[App]] بتبدأ بطلب فاضي: الأعداد في state، مش متغير برّه الـ component`, run: R`const p = [...($$('li')[0]?.querySelectorAll('button') || [])].find(x => x.textContent.includes('+')); if (!p) return false; await click(p); const c = await render('App'); return $$('li b')[0].textContent === '1' && [...c.querySelectorAll('li b')].every(x => x.textContent === '0')` },
                  { say: R`صنف جديد وسعر جديد في [[menu.js]]: الصف والإجمالي بيمشوا معاهم. و [[MenuRow]] component برّه [[App]]`, run: R`const m = exports('menu').menu; m[0].price = 70; m.push({ id: 'tea', name: 'شاي', price: 15 }); const c = await render('App'), l = c.querySelectorAll('li'), p = r => [...l[r].querySelectorAll('button')].find(x => x.textContent.includes('+')); if (l.length !== 4 || !p(3)) return false; await click(p(3)); await click(p(0)); return c.querySelector('h3').textContent.includes('85') && !!component('MenuRow') && logs('error').length === 0` }
                ],
                bad: [
                  { why: "الأعداد جوه الصفوف، و«فضّي» بـ key جديدة", code: R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, onAdd }) {
  const [count, setCount] = useState(0)
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => { setCount(count - 1); onAdd(-item.price) }}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => { setCount(count + 1); onAdd(item.price) }}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [total, setTotal] = useState(0)
  const [round, setRound] = useState(0)

  return (
    <main className="order">
      <ul>
        {menu.map(item => (
          <MenuRow
            key={item.id + round}
            item={item}
            onAdd={d => setTotal(total + d)}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => { setTotal(0); setRound(round + 1) }} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}` },
                  { why: "الإجمالي state كل صف بيزوّد عليه", code: R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [counts, setCounts] = useState({})
  const [total, setTotal] = useState(0)

  return (
    <main className="order">
      <ul>
        {menu.map(item => (
          <MenuRow
            key={item.id}
            item={item}
            count={counts[item.id] ?? 0}
            onCountChange={count => { setTotal(total + (count - (counts[item.id] ?? 0)) * item.price); setCounts({ ...counts, [item.id]: count }) }}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => { setCounts({}); setTotal(0) }} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}` },
                  { why: "العدد state جوه كل صف: الإجمالي و«فضّي» مش واصلينله", code: R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, onPrice }) {
  const [count, setCount] = useState(0)
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} onClick={() => { setCount(count - 1); onPrice(-item.price) }}>−</button>
      <b>{count}</b>
      <button onClick={() => { setCount(count + 1); onPrice(item.price) }}>+</button>
    </li>
  )
}

export default function App() {
  const [total, setTotal] = useState(0)
  return (
    <main className="order">
      <ul>{menu.map(item => <MenuRow key={item.id} item={item} onPrice={p => setTotal(total + p)} />)}</ul>
      <h3>الإجمالي: {total} جنيه</h3>
      <button onClick={() => setTotal(0)}>فضّي</button>
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}` },
                  { why: "الأصناف مكتوبة بالاسم في الإجمالي: الجديد مش محسوب", code: R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [counts, setCounts] = useState({})
  const total = (counts.koshari ?? 0) * 60 + (counts.juice ?? 0) * 35 + (counts.rice ?? 0) * 40

  return (
    <main className="order">
      <ul>
        {menu.map(item => (
          <MenuRow
            key={item.id}
            item={item}
            count={counts[item.id] ?? 0}
            onCountChange={count => setCounts({ ...counts, [item.id]: count })}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => setCounts({})} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}` },
                  { why: "الـ − شغال عند 0: العدد بينزل تحت الصفر", code: R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [counts, setCounts] = useState({})
  const total = menu.reduce((sum, item) => sum + item.price * (counts[item.id] ?? 0), 0)

  return (
    <main className="order">
      <ul>
        {menu.map(item => (
          <MenuRow
            key={item.id}
            item={item}
            count={counts[item.id] ?? 0}
            onCountChange={count => setCounts({ ...counts, [item.id]: count })}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => setCounts({})} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}` },
                  { why: "عداد واحد لكل الأصناف", code: R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [counts, setCounts] = useState({})
  const total = menu.reduce((sum, item) => sum + item.price * (counts[item.id] ?? 0), 0)

  return (
    <main className="order">
      <ul>
        {menu.map(item => (
          <MenuRow
            key={item.id}
            item={item}
            count={counts.all ?? 0}
            onCountChange={count => setCounts({ ...counts, all: count })}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => setCounts({})} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}` },
                  { why: "set من غير باقي الأصناف: كل دوسة بتنسى اللي قبلها", code: R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [counts, setCounts] = useState({})
  const total = menu.reduce((sum, item) => sum + item.price * (counts[item.id] ?? 0), 0)

  return (
    <main className="order">
      <ul>
        {menu.map(item => (
          <MenuRow
            key={item.id}
            item={item}
            count={counts[item.id] ?? 0}
            onCountChange={count => setCounts({ [item.id]: count })}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => setCounts({})} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}` }
                ],
                also: [R`import { useMemo, useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [counts, setCounts] = useState({})
  const total = useMemo(() => menu.reduce((sum, item) => sum + item.price * (counts[item.id] ?? 0), 0), [counts])

  return (
    <main className="order">
      <ul>
        {menu.map(item => (
          <MenuRow
            key={item.id}
            item={item}
            count={counts[item.id] ?? 0}
            onCountChange={count => setCounts({ ...counts, [item.id]: count })}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => setCounts({})} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}`,
                  R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [counts, setCounts] = useState(() => menu.map(() => 0))
  const total = menu.reduce((sum, item, i) => sum + item.price * counts[i], 0)

  return (
    <main className="order">
      <ul>
        {menu.map((item, i) => (
          <MenuRow
            key={item.id}
            item={item}
            count={counts[i]}
            onCountChange={count => setCounts(counts.with(i, count))}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => setCounts(menu.map(() => 0))} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}`,
                  R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [items, setItems] = useState(menu.map(item => ({ ...item, count: 0 })))
  const total = items.reduce((sum, item) => sum + item.price * item.count, 0)

  return (
    <main className="order">
      <ul>
        {items.map(item => (
          <MenuRow
            key={item.id}
            item={item}
            count={item.count}
            onCountChange={count => setItems(items.map(x => (x.id === item.id ? { ...x, count } : x)))}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => setItems(items.map(x => ({ ...x, count: 0 })))} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}`,
                  R`import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [counts, setCounts] = useState({})
  const total = menu.reduce((sum, item) => sum + item.price * (counts[item.id] ?? 0), 0)

  return (
    <main className="order">
      <ul>
        {menu.map(item => (
          <MenuRow
            key={item.id}
            item={item}
            count={counts[item.id] ?? 0}
            onCountChange={count => setCounts({ ...counts, [item.id]: count })}
          />
        ))}
      </ul>
      <h3>الإجمالي: {total} جنيه</h3>
      <button onClick={() => setCounts({})}>فضّي</button>
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}`]
              },
              sol: R`~~~react 330 الحل App.jsx
import { useState } from 'react'
import { menu } from './menu'
import './App.css'

function MenuRow({ item, count, onCountChange }) {
  return (
    <li>
      <span className="name">{item.name}: {item.price} جنيه</span>
      <button disabled={count === 0} aria-label={'شيل ' + item.name} onClick={() => onCountChange(count - 1)}>−</button>
      <b>{count}</b>
      <button aria-label={'زوّد ' + item.name} onClick={() => onCountChange(count + 1)}>+</button>
    </li>
  )
}

function Total({ total, onClear }) {
  return (
    <section>
      <h3>الإجمالي: {total} جنيه</h3>
      <button disabled={total === 0} onClick={onClear}>فضّي</button>
    </section>
  )
}

export default function App() {
  const [counts, setCounts] = useState({})
  const total = menu.reduce((sum, item) => sum + item.price * (counts[item.id] ?? 0), 0)

  return (
    <main className="order">
      <ul>
        {menu.map(item => (
          <MenuRow
            key={item.id}
            item={item}
            count={counts[item.id] ?? 0}
            onCountChange={count => setCounts({ ...counts, [item.id]: count })}
          />
        ))}
      </ul>
      <Total total={total} onClear={() => setCounts({})} />
    </main>
  )
}
//// menu.js
export const menu = [
  { id: 'koshari', name: 'كشري', price: 60 },
  { id: 'juice', name: 'عصير', price: 35 },
  { id: 'rice', name: 'رز بلبن', price: 40 },
]
//// App.css helper
.order {
  max-width: 340px;
  font-family: system-ui, sans-serif;
  color: #17323a;
}

.order ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

.order li {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #e6dcc8;
}

.order .name {
  flex: 1;
}
~~~

الخطوات: الشجرة [[App]] ← [[MenuRow]] و [[Total]]. المعلومات أربعة: الأصناف (ثابتة)، والأعداد (**state**)، والإجمالي (محسوب)، و«مقفول؟» (محسوب). والأعداد عند [[App]]، لأن الصف بيعرضها والإجمالي بيتحسب منها. لو الإجمالي بقى state وكل صف بيزوّد عليه، بقى عندك نسخة: أي دالة تنساه بيكدب.

[[counts]] فيها اللي اتطلب بس، فـ [[?? 0]] لأي صنف لسه متداسش. وعشان كده «فضّي» هو [[{}]]، والصنف الجديد شغال.

**الغلطة الشائعة:** العدد جوه [[MenuRow]]. الزراير هتشتغل حلو قدامك، وأول ما توصل لـ «فضّي» هتكتشف إن الأب مش عارف الأعداد. الخطوة ٤ قبل الكتابة بتوفّر المشوار ده.` }
          ],
          sol: R`ولا state: «فاضي» هي [[visible.length === 0]]. واللي عارف [[visible]] هو [[Directory]]، فالشرط هناك: يا الجملة يا [[<ServiceTable>]]. وممكن جوه [[ServiceTable]]، لأن القايمة واصلاله برضه.`,
          ref: [{ t: "React: Thinking in React", url: "https://react.dev/learn/thinking-in-react" }, { t: "React: Sharing State Between Components", url: "https://react.dev/learn/sharing-state-between-components" }]
        }
      ]
    }
]);
