// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "الصفحة بتتفاعل: state و events و lists",
      l: 1,
      n: "هتغيّر الشاشة بتغيير الـ state بس: تستقبل events، وترسم list من بيانات، وتعدّل objects و arrays من غير mutation.",
      pre: [{ to: "js/map و filter و reduce", why: R`نص الوحدة عن رسم array وتعديلها` }, { to: "js/closure", why: R`كل handler بيشوف قيم الرسمة اللي اتعمل فيها` }],
      goal: [
        R`تخلّي الشاشة تتحرك بـ [[useState]]، وتقول ليه المتغير العادي مبيعملش كده.`,
        R`تستقبل ضغطة وكتابة وإرسال فورم، وتوقف الحدث لما يطلع لأب مش المفروض يسمعه.`,
        R`تعرض كل حالات الشاشة: بيحمّل، وغلط، وفاضي، وفيه بيانات.`,
        R`ترسم قايمة من array بـ [[key]] سليم، وتضيف وتشيل وترتّب فيها من غير ما تعدّل القديمة.`,
        R`تشخّص من الرسالة: [[Too many re-renders]]، و [[Rendered fewer hooks]]، و [[Invalid hook call]]، وشاشة واقفة من غير رسالة.`
      ],
      projects: [
        { lvl: "صغير", dir: "queue-counter", t: R`شاشة الصالة: الدور عند كام`,
          what: R`شاشة كبيرة بتتعلّق في صالة الانتظار: رقم ضخم بيبدأ «—»، وزرار «ابدأ» بيبقى «التالي» بعد أول ضغطة، و«ناديه تاني» اللي بيعدّ النداءات لنفس الرقم، و«يوم جديد» بيصفّر. اليوم فيه 12 رقم: تحت الرقم «فاضل كام بعده»، وعند 12 «ده آخر رقم النهارده» والزرار بيتقفل. من دروس «useState» و «events» و «conditional rendering».`,
          done: R`من «ابدأ» لحد 12 من غير ما تعدّيها، و«ناديه تاني» مرتين بيكتب «النداء رقم 3»، والرقم اللي بعده بيرجّع العدّ لأوله، و«يوم جديد» بيرجّع كل حاجة لأول شكل. وعدد [[useState]] في الملف اتنين بس.`,
          sol: R`~~~react 420 App.tsx
import { useState } from 'react'
import './App.css'

const lastNumber = 12

export default function App() {
  const [current, setCurrent] = useState(0)
  const [calls, setCalls] = useState(0)

  const hasStarted = current > 0
  const isLast = current === lastNumber
  const remaining = lastNumber - current

  function handleNext() {
    setCurrent(current + 1)
    setCalls(1)
  }

  function handleReset() {
    setCurrent(0)
    setCalls(0)
  }

  return (
    <main className="screen">
      <p className="place">عيادة النخيل</p>
      <p className="label">{hasStarted ? 'الدور عند رقم' : 'لسه مبدأناش'}</p>
      <strong className="number">{hasStarted ? current : '—'}</strong>
      <p className="note" role="status">
        {calls > 1 && <span className="again">النداء رقم {calls}</span>}
        {isLast ? 'ده آخر رقم النهارده' : 'فاضل ' + remaining + ' بعده'}
      </p>
      <div className="actions">
        <button className="main" disabled={isLast} onClick={handleNext}>
          {hasStarted ? 'التالي' : 'ابدأ'}
        </button>
        <button disabled={!hasStarted} onClick={() => setCalls(calls + 1)}>
          ناديه تاني
        </button>
        <button disabled={!hasStarted} onClick={handleReset}>
          يوم جديد
        </button>
      </div>
    </main>
  )
}
//// App.css
body { margin: 0; }
.screen { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; background: #17323a; color: #fff8e8; text-align: center; padding: 28px 20px; }
.screen p { margin: 0; }
.place { color: #ffc247; font-weight: 700; }
.label { margin-top: 14px; font-size: 18px; color: #c9d6d3; }
.number { display: block; font-size: 120px; line-height: 1.15; font-variant-numeric: tabular-nums; }
.note { min-height: 30px; color: #c9d6d3; }
.again { display: inline-block; background: #ffc247; color: #17323a; border-radius: 99px; padding: 1px 12px; margin-inline-end: 8px; font-weight: 700; }
.actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 20px; }
.actions button { font: inherit; color: #fff8e8; background: transparent; border: 1px solid #6f878c; border-radius: 10px; padding: 10px 20px; cursor: pointer; }
.actions .main { background: #ffc247; border-color: #ffc247; color: #17323a; font-weight: 800; }
.actions button:disabled { opacity: 0.45; cursor: not-allowed; }
.actions button:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
~~~

**هتشوف إيه:** شاشة غامقة، ورقم بارتفاع 120 بكسل يتقري من آخر الصالة.

**ليه كده:**

- اتنين state بس: الرقم، وعدد النداءات. [[hasStarted]] و [[isLast]] و [[remaining]] بيتحسبوا منهم، فمفيش زرار ممكن ينسى يحدّثهم.
- [[handleNext]] بتعمل set مرتين، والاتنين بيوصلوا في رسمة واحدة.
- [[calls > 1 && …]]: الشمال سؤال آه أو لأ. لو كتبت [[calls && …]] هيطلع 0 قبل ما تبدأ.
- [[role="status"]] بيخلّي قارئ الشاشة يقول السطر لما يتغير.

**الغلطات اللي هتقابلك:** تعمل state اسمها [[isLast]] وتنسى ترجّعها في «يوم جديد». وتكتب [[disabled={current > lastNumber}]] فالشاشة توصل 13. ودبل كليك على «التالي» بيعدّي رقم ومحدش شافه: في صالة حقيقية زوّد زرار «اللي قبله»، أو سيب الضغطة التانية بـ [[onClick={(e) => e.detail < 2 && handleNext()}]] ([[e.detail]] رقم الضغطة في الدبل كليك).

**اتجرّب:** ١٢ ضغطة ورا بعض، و«ناديه تاني»، و«يوم جديد» في النص. و [[tsc]] و ESLint و Prettier من غير مشاكل، ومفيش scroll أفقي على 320.` },
        { lvl: "صغير", dir: "service-list", t: R`قايمة خدمات من ملف بيانات`,
          what: R`زي «كروت خدمات بـ props» من الوحدة اللي فاتت، بس الكروت بتترسم من array. ملف [[data.ts]] فيه النوع والبيانات: ٥ خدمات (ليها [[id]] و [[kind]] واسم ومدة وسعر ممكن [[null]] ووصف)، و ٣ أماكن: عيادة أسنان، وصالون، وعلاج طبيعي. الصفحة قسم لكل مكان وتحته خدماته، والمكان الفاضي يقول «الخدمات قريب.». وكل كارت فيه زرار بيفتح تفاصيله لوحده. من دروس «map في JSX» و «key» و «useState».`,
          done: R`زوّدت خدمة علاج طبيعي بسطر واحد في [[data.ts]] فظهرت في مكانها و«الخدمات قريب.» اختفت، وفتح كارت مبيفتحش جاره، والـ Console من غير تحذير [[key]].`,
          sol: R`~~~react 640 App.tsx
import ServiceCard from './ServiceCard'
import { kinds, services } from './data'
import './App.css'

export default function App() {
  return (
    <main className="page">
      <h1>الخدمات</h1>
      <p className="soft">
        {services.length} خدمات في {kinds.length} أماكن
      </p>
      {kinds.map((kind) => {
        const list = services.filter((service) => service.kind === kind.id)
        return (
          <section key={kind.id}>
            <h2>{kind.name}</h2>
            {list.length === 0 && <p className="soft">الخدمات قريب.</p>}
            <div className="grid">
              {list.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </section>
        )
      })}
    </main>
  )
}
//// ServiceCard.tsx
import { useState } from 'react'
import type { Service } from './data'

export default function ServiceCard({ service }: { service: Service }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <article className="service">
      <h3>{service.name}</h3>
      <p className="meta">
        {service.minutes} دقيقة · {service.price === null ? 'السعر في الفرع' : service.price + ' جنيه'}
      </p>
      <button aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? 'اخفي التفاصيل' : 'التفاصيل'}
      </button>
      {isOpen && <p className="about">{service.about}</p>}
    </article>
  )
}
//// data.ts
export type Service = {
  id: string
  kind: string
  name: string
  minutes: number
  price: number | null
  about: string
}

export const kinds = [
  { id: 'clinic', name: 'عيادة أسنان' },
  { id: 'salon', name: 'صالون' },
  { id: 'therapy', name: 'علاج طبيعي' },
]

export const services: Service[] = [
  { id: 'check', kind: 'clinic', name: 'كشف', minutes: 20, price: 300, about: 'فحص كامل وخطة علاج مكتوبة.' },
  { id: 'clean', kind: 'clinic', name: 'تنضيف', minutes: 40, price: 450, about: 'جير وتلميع، وبتاكل بعدها عادي.' },
  { id: 'braces', kind: 'clinic', name: 'تقويم', minutes: 60, price: null, about: 'بيتحسب بعد الأشعة.' },
  { id: 'cut', kind: 'salon', name: 'قص وتصفيف', minutes: 45, price: 250, about: 'غسيل وقص وسشوار.' },
  { id: 'color', kind: 'salon', name: 'صبغة', minutes: 120, price: null, about: 'السعر حسب الطول واللون.' },
]
//// App.css
body { margin: 0; }
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; padding: 20px; line-height: 1.6; }
.page h1, .page h2, .page h3, .page p { margin: 0; }
.page h1 { font-size: 26px; }
.page h2 { font-size: 20px; margin: 24px 0 10px; }
.soft { color: #47606a; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(210px, 100%), 1fr)); gap: 14px; align-items: start; }
.service { background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 16px; display: grid; gap: 8px; justify-items: start; }
.service h3 { font-size: 18px; }
.meta { color: #47606a; font-size: 15px; }
.service button { font: inherit; font-size: 15px; color: #17323a; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 6px 14px; cursor: pointer; }
.service button:hover { background: #fdf3da; }
.service button:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.about { border-top: 1px dashed #d9ccb2; padding-top: 8px; }
~~~

**هتشوف إيه:** ٣ عناوين، و ٣ كروت تحت الأول، واتنين تحت التاني، والتالت مكتوب تحته «الخدمات قريب.».

**ليه كده:**

- البيانات في ملف لوحدها، ومفيهاش JSX. لما تيجي من سيرفر بعدين، الملف ده بس اللي هيتغير.
- [[isOpen]] جوه [[ServiceCard]]، فكل كارت ليه ذاكرته. لو حطيتها في [[App]] هتحتاج تفتكر مين مفتوح.
- [[key={service.id}]] على [[<ServiceCard>]] نفسه، لأنه اللي راجع من [[map]].
- الـ [[map]] بتاعة الأماكن فيها سطر قبل الـ JSX، فليها [[{ }]] و [[return]].
- [[aria-expanded]] بيقول لقارئ الشاشة الزرار فاتح ولا قافل.

**الغلطات:** [[{list.length && …}]] هيكتب 0 تحت «علاج طبيعي». و [[return]] ناقصة في الـ [[map]] الكبيرة: صفحة فيها العنوان بس، ومن غير رسالة في المتصفح (TypeScript هو اللي بيقول).

**اتجرّب:** فتح وقفل كل كارت، وإضافة خدمة. و [[tsc]] و ESLint نضاف، و 320 من غير scroll أفقي.` },
        { lvl: "متوسط", dir: "bookings", t: R`دفتر حجوزات: إضافة وإلغاء وترتيب`,
          what: R`أول شاشة بتاخد من المستخدم. فورم فيه الاسم و ٣ زراير خدمة (كشف، وتنضيف، ومتابعة)، وبيبعت بالزرار وبـ Enter. كل حجز ليه رقم بيزيد ومبيتكررش حتى بعد الإلغاء، وزرارين: «وصل» (بيقلب) و«الغي». وفوق القايمة ترتيب «بالرقم» و«بالاسم» و«اللي وصل الأول»، بيظهر من أول حجزين. ولو فاضية: «مفيش حجوزات لسه». من دروس «events» و «key» و «arrays في الـ state».`,
          done: R`ضفت ٣ ولغيت التاني وضفت رابع: الأرقام 1 و 3 و 4. ورتّبت «بالاسم» ورجعت «بالرقم» فالترتيب رجع. والاسم الفاضي أو المسافات مبيعملوش حجز، و Enter مبيعيدش تحميل الصفحة. ودبل كليك على «الغي» بيلغي واحد بس.`,
          sol: R`~~~react 560 App.tsx
import { useState, type SubmitEvent } from 'react'
import './App.css'

type Booking = { id: number; name: string; service: string; hasArrived: boolean }

const services = ['كشف', 'تنضيف', 'متابعة']
const orders = [
  { id: 'number', label: 'بالرقم' },
  { id: 'name', label: 'بالاسم' },
  { id: 'arrived', label: 'اللي وصل الأول' },
]

function sortBookings(bookings: Booking[], order: string) {
  if (order === 'name') return bookings.toSorted((a, b) => a.name.localeCompare(b.name, 'ar'))
  if (order === 'arrived') return bookings.toSorted((a, b) => Number(b.hasArrived) - Number(a.hasArrived))
  return bookings
}

export default function App() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [nextId, setNextId] = useState(1)
  const [name, setName] = useState('')
  const [service, setService] = useState(services[0])
  const [order, setOrder] = useState('number')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const cleanName = name.trim()
    if (cleanName === '') return
    setBookings([...bookings, { id: nextId, name: cleanName, service, hasArrived: false }])
    setNextId(nextId + 1)
    setName('')
  }

  function handleArrive(id: number) {
    setBookings(bookings.map((b) => (b.id === id ? { ...b, hasArrived: !b.hasArrived } : b)))
  }

  function handleCancel(id: number) {
    setBookings(bookings.filter((b) => b.id !== id))
  }

  return (
    <main className="page">
      <h1>حجوزات النهارده ({bookings.length})</h1>

      <form onSubmit={handleSubmit}>
        <label>
          الاسم
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <div className="choices">
          {services.map((s) => (
            <button key={s} type="button" aria-pressed={s === service} onClick={() => setService(s)}>
              {s}
            </button>
          ))}
        </div>
        <button className="main">احجز</button>
      </form>

      {bookings.length === 0 && <p className="empty">مفيش حجوزات لسه. اكتب أول اسم فوق.</p>}

      {bookings.length > 1 && (
        <div className="choices">
          {orders.map((o) => (
            <button key={o.id} aria-pressed={o.id === order} onClick={() => setOrder(o.id)}>
              {o.label}
            </button>
          ))}
        </div>
      )}

      <ul>
        {sortBookings(bookings, order).map((b) => (
          <li key={b.id} className={b.hasArrived ? 'arrived' : undefined}>
            <b>#{b.id}</b>
            <span>
              {b.name}، {b.service}
            </span>
            <button aria-pressed={b.hasArrived} onClick={() => handleArrive(b.id)}>
              وصل
            </button>
            <button onClick={(e) => e.detail < 2 && handleCancel(b.id)}>الغي</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// App.css
body { margin: 0; }
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; padding: 20px; max-width: 560px; margin: 0 auto; line-height: 1.6; }
.page h1 { font-size: 24px; margin: 0 0 14px; }
.page button, .page input { font: inherit; color: #17323a; }
.page button { background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 6px 14px; cursor: pointer; }
.page button:hover { background: #fdf3da; }
.page button[aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #ffd479; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
form { background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 6px 22px 6px 22px; padding: 16px; display: grid; gap: 12px; }
label { display: grid; gap: 4px; }
input { box-sizing: border-box; width: 100%; border: 1px solid #b9a77f; border-radius: 8px; padding: 8px 12px; }
.page .main { background: #ffc247; border-color: #ffc247; font-weight: 700; justify-self: start; padding: 8px 28px; }
.choices { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
form .choices { margin: 0; }
.empty { text-align: center; color: #47606a; border: 1px dashed #d9ccb2; border-radius: 12px; padding: 24px; margin: 16px 0 0; }
ul { list-style: none; margin: 12px 0 0; padding: 0; display: grid; gap: 8px; }
li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; border: 1px solid #e6dcc8; border-radius: 10px; padding: 8px 12px; }
li span { flex: 1; min-width: 120px; overflow-wrap: anywhere; }
.arrived { background: #eef6ef; border-color: #a9cbb0; }
~~~

**هتشوف إيه:** فورم في كارت، ورسالة «مفيش حجوزات لسه»، وأول ما تحجز تختفي ويظهر سطر.

**ليه كده:**

- [[nextId]] state لوحدها بتزيد بس. لو الرقم [[bookings.length + 1]]، بعد إلغاء واحد الرقم هيتكرر.
- [[order]] state، والقايمة المترتبة **بتتحسب** وقت الرسم بـ [[toSorted]]. [[bookings]] نفسها عمرها ما بتترتب، فـ «بالرقم» بترجع من غير مجهود.
- [[sortBookings]] برّه الـ component: بتاخد array وترجّع array، وتتجرّب لوحدها.
- زراير الخدمة [[type="button"]]. من غيرها الضغط على «تنضيف» بيبعت الفورم.
- [[aria-pressed]] بيقول الزرار متعلّم ولا لأ، والـ CSS بيتلوّن منها، فمفيش class زيادة ممكن تختلف عنها.
- [[e.detail < 2]] على «الغي»: [[e.detail]] رقم الضغطة في الدبل كليك، 1 وبعدها 2 (ومن الكيبورد 0). أول ضغطة بتشيل السطر، واللي تحته بيطلع مكانه تحت الماوس، فمن غير الشرط الضغطة التانية بتلغيه هو كمان.

**الغلطات:** ترتّب جوه [[setBookings]] فالترتيب الأصلي يضيع. وتعمل [[b.hasArrived = !b.hasArrived]] فالزرار يقف.

**اتجرّب:** إضافة بالزرار وبـ Enter، وإلغاء من الأول والنص والآخر وانت مرتّب بالاسم، وبدبل كليك، والتلات ترتيبات، وإيميل طويل في خانة الاسم على 390. و [[tsc]] و ESLint نضاف.` },
        { lvl: "متوسط", dir: "branch-filter", t: R`اختار الفرع: فلاتر بتشتغل مع بعض`,
          what: R`زوّد على فكرة الفلترة: ٥ فروع في [[data.ts]]، وبحث بالاسم أو التخصص، وزراير مناطق (الكل، والمعادي، وسموحة، ومدينة نصر) **جنب كل واحدة عدد نتايجها**، وزرار «فيه مواعيد» بيخبّي المليان. الفلاتر التلاتة بيشتغلوا مع بعض. ولو مفيش نتيجة: جملة وزرار «امسح الفلاتر». من دروس «map في JSX» و «conditional rendering».`,
          done: R`«أسنان» في البحث، أو «اسنان» من غير همزة: الكل (2) والمعادي (1) وسموحة (1) ومدينة نصر (0). وزوّدت «فيه مواعيد» وسموحة ففضل فرع واحد. و«امسح الفلاتر» بيرجّع الخمسة والخانة فاضية.`,
          sol: R`~~~react 520 App.tsx
import { useState } from 'react'
import { branches } from './data'
import './App.css'

const areas = ['المعادي', 'سموحة', 'مدينة نصر']

// «اسنان» و«أسنان» كلمة واحدة
const plain = (text: string) => text.replace(/[أإآ]/g, 'ا')

export default function App() {
  const [area, setArea] = useState('الكل')
  const [onlyFree, setOnlyFree] = useState(false)
  const [query, setQuery] = useState('')

  const q = plain(query.trim())
  const matching = branches.filter(
    (b) => (plain(b.name).includes(q) || plain(b.kind).includes(q)) && (!onlyFree || b.booked < b.slots),
  )
  const shown = matching.filter((b) => area === 'الكل' || b.area === area)

  function handleClear() {
    setArea('الكل')
    setOnlyFree(false)
    setQuery('')
  }

  return (
    <main className="page">
      <h1>اختار الفرع</h1>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="اسم أو تخصص" aria-label="بحث" />
      <div className="choices">
        {['الكل', ...areas].map((name) => {
          const count = name === 'الكل' ? matching.length : matching.filter((b) => b.area === name).length
          return (
            <button key={name} aria-pressed={name === area} onClick={() => setArea(name)}>
              {name} ({count})
            </button>
          )
        })}
        <button aria-pressed={onlyFree} onClick={() => setOnlyFree(!onlyFree)}>
          فيه مواعيد
        </button>
      </div>

      {shown.length === 0 ? (
        <div className="empty">
          <p>مفيش فرع بالاختيارات دي.</p>
          <button onClick={handleClear}>امسح الفلاتر</button>
        </div>
      ) : (
        <ul>
          {shown.map((b) => (
            <li key={b.id}>
              <b>{b.name}</b>
              <span>
                {b.kind}، {b.area}
              </span>
              <span className={b.booked === b.slots ? 'full' : 'free'}>
                {b.booked === b.slots ? 'اتملى' : 'فاضل ' + (b.slots - b.booked)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
//// data.ts
export type Branch = { id: string; name: string; kind: string; area: string; booked: number; slots: number }

export const branches: Branch[] = [
  { id: 'nakheel', name: 'عيادة النخيل', kind: 'أسنان', area: 'المعادي', booked: 14, slots: 20 },
  { id: 'ward', name: 'صالون ورد', kind: 'صالون', area: 'المعادي', booked: 12, slots: 12 },
  { id: 'khatwa', name: 'مركز خطوة', kind: 'علاج طبيعي', area: 'سموحة', booked: 10, slots: 10 },
  { id: 'bahr', name: 'عيادة البحر', kind: 'أسنان', area: 'سموحة', booked: 3, slots: 16 },
  { id: 'layan', name: 'صالون ليان', kind: 'صالون', area: 'مدينة نصر', booked: 5, slots: 18 },
]
//// App.css
body { margin: 0; }
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; padding: 20px; max-width: 620px; margin: 0 auto; line-height: 1.6; }
.page h1 { font-size: 24px; margin: 0 0 12px; }
.page p { margin: 0 0 10px; }
.page button, .page input { font: inherit; color: #17323a; }
.page button { background: #fff; border: 1px solid #b9a77f; border-radius: 99px; padding: 5px 14px; cursor: pointer; }
.page button:hover { background: #fdf3da; }
.page button[aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #ffd479; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
input { box-sizing: border-box; width: 100%; border: 1px solid #b9a77f; border-radius: 10px; padding: 9px 12px; }
.choices { display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0 16px; }
ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
li { display: grid; grid-template-columns: 1fr auto; gap: 2px 12px; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 12px; padding: 10px 14px; }
li span { color: #47606a; }
li .free, li .full { grid-column: 2; grid-row: 1 / 3; align-self: center; font-weight: 700; color: #1d6b3a; }
li .full { color: #9c3a1f; }
.empty { text-align: center; border: 1px dashed #d9ccb2; border-radius: 12px; padding: 24px; }
~~~

**هتشوف إيه:** خانة بحث، وصف زراير بأرقام بتتغير وانت بتكتب، وقايمة على كل فرع فيها فاضل كام أو «اتملى».

**ليه كده:**

- ٣ state للاختيارات، و**ولا واحدة** للنتايج. [[matching]] و [[shown]] والأعداد كلها محسوبة.
- الفلترة على خطوتين: [[matching]] من غير المنطقة، عشان العدد جنب كل منطقة يقول «لو دوست هنا هتلاقي كام». لو العدد من [[shown]]، المناطق التانية كلها هتبقى 0.
- [[plain]] بتوحّد أ و إ و آ في الناحيتين: أغلب الناس بتكتب «اسنان» من غير همزة، و [[includes]] بتشوفهم كلمتين.
- [[handleClear]] بيرجّع التلاتة في رسمة واحدة.
- زرار المسح مكانه في الرسالة: هناك المستخدم محتاجه.

**الغلطات:** تفلتر من القايمة المتفلترة بدل [[branches]]، فكل اختيار بيضيّق ومبيوسّعش. وتستخدم رقم الترتيب [[key]]: القايمة بتتغير مع كل حرف.

**اتجرّب:** كل المناطق مع «فيه مواعيد» ومن غيرها ومع بحث، وبحث ملوش نتيجة. و 320 من غير scroll أفقي.` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: شاشة استقبال الفرع`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. زرار في الرأس بيبدّل بين الموقع وشاشة الاستقبال. الشاشة فيها: حجز جديد (الاسم لازم، والموبايل لأ، وخدمة)، وطابور كل حجز فيه بيعمل «وصل» و«أجّل» (ينزل مكان واحد) و«عدّل» (الاسم والموبايل، وهما جوه [[patient]] جوه الحجز) و«الغي»، و«نادي اللي بعده» اللي بياخد أول واحد **وصل** ويطلّع تذكرته، وفلاتر الكل ووصلوا ولسه بأعدادها، ورسالة لو الطابور فاضي. كل حاجة في الذاكرة: Refresh بيرجّعها. وكروت الخدمات والفروع في الموقع تترسم من [[src/data.ts]]. من كل دروس الوحدة.`,
          done: R`[[npm run check]] بيعدّي. وحجزت، وأجّلت، وعدّلت، وناديت، ولغيت لحد ما الطابور فضي. وروحت الموقع ورجعت فالطابور زي ما سبته. وعلى 390 مفيش scroll أفقي، وكل الشاشة بتشتغل بالكيبورد.`,
          ext: R`زوّد «رجّع آخر واحد اتنادى»، أو سجل تحت الشاشة باللي خلصوا ووقتهم. وبعدها انشرها: نفس الـ workflow من الوحدة اللي فاتت، [[git push]] وخلاص.`,
          sol: R`**الشكل النهائي شغال.** دوس «شاشة الاستقبال» فوق:

~~~reactview 900 App.tsx
import { useState } from 'react'
import Desk from './components/Desk'
import Footer from './components/Footer'
import Header from './components/Header'
import Landing from './components/Landing'
import './App.css'

export default function App() {
  const [isDeskOpen, setIsDeskOpen] = useState(false)
  return (
    <div className="page">
      <Header isDeskOpen={isDeskOpen} onToggleDesk={() => setIsDeskOpen(!isDeskOpen)} />
      <main>
        {!isDeskOpen && <Landing />}
        <div hidden={!isDeskOpen}>
          <Desk />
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
//// components/BookingForm.tsx
import { useState, type SubmitEvent } from 'react'
import { deskServices } from '../data'

type BookingFormProps = { onBook: (service: string, name: string, phone: string) => void }

export default function BookingForm({ onBook }: BookingFormProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(deskServices[0])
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
        {deskServices.map((s) => (
          <button key={s} type="button" className="button" aria-pressed={s === service} onClick={() => setService(s)}>
            {s}
          </button>
        ))}
      </div>
      <button className="button strong">احجز</button>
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
//// components/Desk.tsx
import { useState } from 'react'
import { delay, firstQueue, peopleText, type Booking } from '../queue'
import BookingForm from './BookingForm'
import BookingRow from './BookingRow'
import Ticket from './Ticket'

const filters = [
  { id: 'all', label: 'الكل' },
  { id: 'arrived', label: 'وصلوا' },
  { id: 'missing', label: 'لسه' },
]

export default function Desk() {
  const [queue, setQueue] = useState(firstQueue)
  const [nextNumber, setNextNumber] = useState(27)
  const [current, setCurrent] = useState<Booking | null>(null)
  const [filter, setFilter] = useState('all')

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
      <h1>استقبال عيادة النخيل</h1>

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
        <BookingForm onBook={handleBook} />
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

export const deskServices = ['كشف', 'تنضيف', 'متابعة']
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
//// index.css

//// queue.ts
export type Booking = {
  number: number
  service: string
  hasArrived: boolean
  patient: { name: string; phone: string }
}

export const firstQueue: Booking[] = [
  { number: 24, service: 'كشف', hasArrived: true, patient: { name: 'سلمى', phone: '0100 000 0001' } },
  { number: 25, service: 'متابعة', hasArrived: false, patient: { name: 'كريم', phone: '' } },
  { number: 26, service: 'تنضيف', hasArrived: true, patient: { name: 'هبة', phone: '0100 000 0003' } },
]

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

**اللي جديد واللي اتغير** (أي ملف مش هنا زي ما سبته في الوحدة اللي فاتت):

~~~text dork/src
data.ts                      جديد: الخدمات والفروع
queue.ts                     جديد: شكل الحجز، ودوال الطابور من غير JSX
App.tsx                      اتغير: بيبدّل بين الشاشتين
App.css                      زاد في آخره
components/Landing.tsx       جديد: الصفحة اللي كانت في App
components/Header.tsx        اتغير: الزرار
components/Desk.tsx          جديد: صاحب الطابور وكل عملياته
components/BookingForm.tsx   جديد
components/BookingRow.tsx    جديد: صف بشكلين، عرض وتعديل
components/Ticket.tsx        اتغير: اسمها لقارئ الشاشة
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

export const deskServices = ['كشف', 'تنضيف', 'متابعة']
~~~

~~~ts src/queue.ts
export type Booking = {
  number: number
  service: string
  hasArrived: boolean
  patient: { name: string; phone: string }
}

export const firstQueue: Booking[] = [
  { number: 24, service: 'كشف', hasArrived: true, patient: { name: 'سلمى', phone: '0100 000 0001' } },
  { number: 25, service: 'متابعة', hasArrived: false, patient: { name: 'كريم', phone: '' } },
  { number: 26, service: 'تنضيف', hasArrived: true, patient: { name: 'هبة', phone: '0100 000 0003' } },
]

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
import Desk from './components/Desk'
import Footer from './components/Footer'
import Header from './components/Header'
import Landing from './components/Landing'
import './App.css'

export default function App() {
  const [isDeskOpen, setIsDeskOpen] = useState(false)
  return (
    <div className="page">
      <Header isDeskOpen={isDeskOpen} onToggleDesk={() => setIsDeskOpen(!isDeskOpen)} />
      <main>
        {!isDeskOpen && <Landing />}
        <div hidden={!isDeskOpen}>
          <Desk />
        </div>
      </main>
      <Footer />
    </div>
  )
}
~~~

~~~tsx src/components/Landing.tsx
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
~~~

~~~tsx src/components/Header.tsx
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
~~~

~~~tsx src/components/Desk.tsx
import { useState } from 'react'
import { delay, firstQueue, peopleText, type Booking } from '../queue'
import BookingForm from './BookingForm'
import BookingRow from './BookingRow'
import Ticket from './Ticket'

const filters = [
  { id: 'all', label: 'الكل' },
  { id: 'arrived', label: 'وصلوا' },
  { id: 'missing', label: 'لسه' },
]

export default function Desk() {
  const [queue, setQueue] = useState(firstQueue)
  const [nextNumber, setNextNumber] = useState(27)
  const [current, setCurrent] = useState<Booking | null>(null)
  const [filter, setFilter] = useState('all')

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
      <h1>استقبال عيادة النخيل</h1>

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
        <BookingForm onBook={handleBook} />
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

~~~tsx src/components/BookingForm.tsx
import { useState, type SubmitEvent } from 'react'
import { deskServices } from '../data'

type BookingFormProps = { onBook: (service: string, name: string, phone: string) => void }

export default function BookingForm({ onBook }: BookingFormProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(deskServices[0])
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
        {deskServices.map((s) => (
          <button key={s} type="button" className="button" aria-pressed={s === service} onClick={() => setService(s)}>
            {s}
          </button>
        ))}
      </div>
      <button className="button strong">احجز</button>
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
~~~

~~~tsx src/components/Ticket.tsx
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
~~~

وفي آخر [[src/App.css]] زوّد السطور دي، واللي فوقها زي ما هو:

~~~css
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
~~~

**ترتيب البناء:**

1. [[Ticket.tsx]]: قارئ الشاشة بيقراها «مثال: تذكرة رقم 27»، وفي الاستقبال هتبقى تذكرة حد اتنادى فعلًا. زوّد prop اختيارية [[label]] قيمتها «تذكرة رقم …»، والصفحة الرئيسية بس اللي تبعت «مثال: …».
2. [[data.ts]] و [[Landing.tsx]]: انقل محتوى [[App]] القديم، وبدّل الكروت المكتوبة بـ [[map]]. الصفحة لازم تفضل زي ما هي بالظبط قبل ما تكمّل.
3. الزرار في [[Header]] والـ state في [[App]].
4. [[queue.ts]] و [[Desk]] بقايمة ثابتة، وبعدين [[BookingRow]] من غير تعديل.
5. الوصول والإلغاء والتأجيل، واحدة واحدة، وجرّب كل واحدة على أول صف وآخر صف، وبدبل كليك.
6. [[BookingForm]]، وبعده الفلاتر، وآخر حاجة التعديل.
7. [[npm run check]].

**ليه كده:**

- **[[Desk]] صاحب الطابور،** والصف والفورم بيبلّغوه بـ [[onCancel]] و [[onBook]]. كل تعديل على الطابور في ملف واحد.
- **[[patient]] object جوه الحجز،** فالحفظ بينسخ مستويين: [[{ ...b, patient: { ...b.patient, name, phone } }]].
- **التعديل على مسودة:** [[draft]] state جوه الصف. «سيبه» بيرميها والحجز محدش لمسه. و [[draft === null]] معناها «مش بيتعدّل»، فمش محتاج [[isEditing]] جنبها. ونوعها [[Booking['patient'] | null]]: نفس نوع خانة [[patient]]، أو [[null]]. والمسودة بتعيش مع صفها: لو غيّرت الفلتر أو ناديت صاحبها في نص التعديل، الصف بيختفي وهي معاه. احفظ الأول.
- **الرقم هو الـ [[key]]:** بيزيد بس ومبيتكررش. لو الـ key رقم الترتيب، تأجيل صف وانت بتعدّل فيه كان هينقل المسودة لواحد تاني.
- **[[hidden]] مش [[&&]] لشاشة الاستقبال:** لو اتشالت من الصفحة، ذاكرتها بتروح والطابور يرجع لأوله. الموقع ملوش state، فـ [[&&]] كفاية له.
- **[[e.detail < 2]] على «الغي» و«أجّل» و«نادي اللي بعده»:** [[e.detail]] رقم الضغطة في الدبل كليك: 1 وبعدها 2 (ومن الكيبورد 0). أول ضغطة بتشيل الصف واللي تحته بيطلع مكانه، فمن غير الشرط الضغطة التانية بتلغي واحد محدش قصده.
- **[[delay]] و [[peopleText]] برّه الـ components:** بتجرّبهم بـ [[console.log]] من غير ما تفتح شاشة. و [[delay]] مع رقم مش موجود أو آخر واحد بترجّع نفس الـ array.
- **«أجّل» مقفول وانت مفلتر:** الصف ممكن ينزل ورا واحد مش ظاهر، فالضغطة تبان إنها مشتغلتش.

**الغلطات اللي هتقابلك:** تكتب [[{isDeskOpen && <Desk />}]] فالطابور يتصفّر مع كل زيارة للموقع. وتخلّي «نادي اللي بعده» ياخد أول واحد حتى لو لسه في بيته. وتعدّل [[b.patient.name = name]] فالحفظ ميبانش.

~~~text اتقاس (Chrome، نسخة npm run build على /dork/)
npm run check                  0 مشاكل، 32 module، JavaScript 72 kB بعد gzip
سيناريو كامل                   حجز، تأجيل، نداء، تعديل، فلترة، إلغاء الكل: من غير سطر أحمر
عرض 1200 و 390 و 320           مفيش scroll أفقي، حتى مع اسم 38 حرف من غير مسافة
دبل كليك على الغي وأجّل ونادي   صف واحد بس اللي اتحرك
~~~

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "queue-undo", t: R`تراجع وإعادة لأي عملية`,
          what: R`طابور صغير، وفوقه «تراجع» و«إعادة» بعدد الخطوات. أي وصول أو تأجيل أو إلغاء يترجع فيه، ولأي عدد. وعملية جديدة بعد التراجع بتمسح الإعادة. قبل ما تكتب جاوب: إيه أقل بيانات محتاج تحفظها؟ وليه ده سهل عشان عمرك ما عدّلت القديم؟ من درس «immutable updates».`,
          done: R`لغيت التلاتة ورجّعتهم واحد واحد بنفس ترتيبهم وحالتهم، و«إعادة» بتمشي معاهم للآخر، و«إعادة» بتتقفل بعد أي عملية جديدة.`,
          ext: R`حد أقصى ٥٠ خطوة. واكتب جنب كل خطوة اسمها («تراجع عن إلغاء كريم»). وركّب [[history.ts]] زي ما هو على شاشة الاستقبال في [[dork]].`,
          sol: R`نسخة نموذجية: ٤ دوال في ملف، و state واحدة.

~~~react 420 App.tsx
import { useState } from 'react'
import { change, redo, start, undo } from './history'
import './App.css'

type Booking = { id: number; name: string; hasArrived: boolean }

const first: Booking[] = [
  { id: 26, name: 'سلمى', hasArrived: true },
  { id: 27, name: 'كريم', hasArrived: false },
  { id: 28, name: 'هبة', hasArrived: false },
]

export default function App() {
  const [history, setHistory] = useState(start(first))
  const queue = history.present

  function handleDelay(index: number) {
    const next = [...queue]
    next[index] = queue[index + 1]
    next[index + 1] = queue[index]
    setHistory(change(history, next))
  }

  return (
    <main className="page">
      <div className="bar">
        <button disabled={history.past.length === 0} onClick={() => setHistory(undo(history))}>
          تراجع ({history.past.length})
        </button>
        <button disabled={history.future.length === 0} onClick={() => setHistory(redo(history))}>
          إعادة ({history.future.length})
        </button>
      </div>
      {queue.length === 0 && <p className="empty">الطابور فضي. «تراجع» لسه بيرجّعه.</p>}
      <ol>
        {queue.map((b, index) => (
          <li key={b.id} className={b.hasArrived ? 'arrived' : undefined}>
            <span>
              #{b.id} {b.name}
            </span>
            <button
              onClick={() =>
                setHistory(
                  change(
                    history,
                    queue.map((x) => (x.id === b.id ? { ...x, hasArrived: !x.hasArrived } : x)),
                  ),
                )
              }
            >
              {b.hasArrived ? 'وصل ✓' : 'وصل'}
            </button>
            <button disabled={index === queue.length - 1} onClick={() => handleDelay(index)}>
              أجّل
            </button>
            <button
              onClick={() =>
                setHistory(
                  change(
                    history,
                    queue.filter((x) => x.id !== b.id),
                  ),
                )
              }
            >
              الغي
            </button>
          </li>
        ))}
      </ol>
    </main>
  )
}
//// history.ts
export type History<T> = { past: T[]; present: T; future: T[] }

export function start<T>(present: T): History<T> {
  return { past: [], present, future: [] }
}

export function change<T>(history: History<T>, next: T): History<T> {
  if (Object.is(next, history.present)) return history
  return { past: [...history.past, history.present], present: next, future: [] }
}

export function undo<T>({ past, present, future }: History<T>): History<T> {
  if (past.length === 0) return { past, present, future }
  return { past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future] }
}

export function redo<T>({ past, present, future }: History<T>): History<T> {
  if (future.length === 0) return { past, present, future }
  return { past: [...past, present], present: future[0], future: future.slice(1) }
}
//// App.css
body { margin: 0; }
.page { font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; padding: 20px; max-width: 520px; margin: 0 auto; line-height: 1.6; }
.page button { font: inherit; color: #17323a; background: #fff; border: 1px solid #b9a77f; border-radius: 8px; padding: 6px 12px; cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page button:focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.bar { display: flex; gap: 8px; border-bottom: 1px solid #e6dcc8; padding-bottom: 12px; }
.empty { text-align: center; color: #47606a; border: 1px dashed #d9ccb2; border-radius: 12px; padding: 24px; margin: 14px 0 0; }
ol { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 8px; }
li { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; background: #fffdf8; border: 1px solid #e6dcc8; border-radius: 10px; padding: 8px 12px; }
li span { flex: 1; min-width: 110px; }
.arrived { background: #eef6ef; border-color: #a9cbb0; }
~~~

**الفكرة:** تلات قوايم: اللي فات، ودلوقتي، واللي جاي. «تراجع» بينقل واحدة من اللي فات لدلوقتي، و«إعادة» العكس.

**ليه كده:**

- بنحفظ **النسخ القديمة نفسها** من غير [[structuredClone]]. محدش بيعدّل فيها، فالاحتفاظ بيها مؤشر مش نسخة. لو فيه [[push]] واحدة في الكود، التاريخ كله بيبوظ.
- [[change]] مع نفس الـ array بترجّع نفس التاريخ: ضغطة من غير أثر متاخدش خطوة.
- [[history.ts]] ميعرفش حاجة عن الحجوزات. [[<T>]] معناها «أي نوع، بس هو هو في التلاتة»: لو [[present]] array حجوزات، يبقى [[past]] array منها.
- state واحدة فيها التلاتة، مش تلات [[useState]]: بيتغيروا مع بعض، فمينفعش واحد يتأخر.

**البديل:** تحفظ العملية وعكسها بدل النسخة كلها. أوفر للبيانات الضخمة، وكل عملية جديدة محتاجة تكتب عكسها. هنا النسخ أبسط، والعناصر اللي متغيرتش متشاركة أصلًا.

**اتجرّب:** ٥ عمليات وتراجع للآخر وإعادة للآخر، وعملية جديدة في النص. و [[tsc]] و ESLint نضاف.` }
      ],
      items: [
        {
          cmd: "UI = f(state)",
          title: "React بتحل مشكلة إيه أصلًا",
          learn: R`الفرق بين إنك تأمر الشاشة خطوة خطوة (imperative) وإنك توصفها (declarative)، وليه الشاشة في React نتيجة حساب من البيانات، وإيه اللي بيرجع فعلًا من [[<Card />]].`,
          out: R`شاشة انتظار فيها رقم في مكانين وشارة «زحمة»، والتلاتة بيتحركوا مع بعض من غير ولا سطر بيلمس الصفحة.`,
          pre: [{ to: "react/مقدمة React والـ Components", why: R`أول مقارنة بين DOM و React، وتحويل JSX لـ JavaScript` }, { to: "react/props", why: R`الدالة اللي بتتبعت في [[onClick]]` }],
          desc: R`في React انت مبتعدّلش الشاشة. بتغيّر **البيانات** (اسمها state)، وبتكتب دالة بتوصف الشاشة شكلها إيه مع أي بيانات، و React بتعمل الباقي. ده معنى [[UI = f(state)]]: الشاشة ناتج دالة في الـ state. هنا هتشوف الغلطة اللي الطريقة دي بتمنعها، وتعرف إيه اللي الدالة بترجّعه.`,
          example: R`import { useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(0)
  return (
    <main>
      <h2>مستنيين: {waiting}</h2>
      <button onClick={() => setWaiting(waiting + 1)}>حجز جديد</button>
      <p>{waiting >= 3 ? 'زحمة' : 'الدنيا رايقة'}</p>
    </main>
  )
}`,
          try: R`حط المثال في [[src/App.tsx]] في [[react-lab]]، ودوس ٣ مرات. بعدين زوّد مكان تالت فيه الرقم: [[<title>{'دورك: ' + waiting}</title>]] جوه [[<main>]]، وبص على اسم التاب وانت بتدوس. كام سطر زوّدت؟`,
          flag: "script",
          deep: {
            why: R`شاشة الاستقبال فيها حجز، وإلغاء، وتأجيل، وكل واحد بيأثر على كذا مكان. لما كل زرار مسؤول عن تعديل كل مكان، عدد السطور اللي تقدر تنساها بيساوي الزراير × الأماكن. لما الشاشة كلها بتتحسب من البيانات، كل زرار مسؤول عن البيانات بس.`,
            how: R`الضغطة بتنادي [[setWaiting]]. React بتنادي [[App]] تاني، فبترجّع وصف جديد (objects)، و React بتقارنه بالوصف اللي فات وتعدّل في الصفحة اللي اختلف بس. لو الرقم بس اللي اتغير، نص واحد في الصفحة هو اللي بيتلمس، والزرار والعنوان بيفضلوا هما نفس العناصر.`,
            when: R`أي شاشة فيها حاجة بتتغير. صفحة كلام ثابت مش محتاجة ده، و HTML بيكفيها.`,
            mistakes: R`تعدّل الصفحة بإيدك من جوه component بـ [[document.querySelector]] (التمرين الرابع). وتفتكر إن [[<Card />]] بينادي الدالة في مكانه (قسم ٣).`
          },
          teach: R`## المشكلة: رقمين على نفس الشاشة، ومش زي بعض

شاشة استقبال من غير React. عدد المستنيين ظاهر في العنوان وتحت الزراير، وفيه شارة «زحمة» من أول ٣. دوس «حجز جديد» ٣ مرات، وبعدها «خلّص واحد» مرتين:

~~~live 190 بـ JavaScript عادي
<style>
  body { font-family: system-ui, sans-serif; }
  button { font: inherit; border: 1px solid #0b7a6f; background: #e7f2f0; border-radius: 8px; padding: 6px 12px; }
  b { background: #b85a12; color: #fff; border-radius: 99px; padding: 2px 12px; }
</style>
<h2>مستنيين: <span id="top">0</span></h2>
<button id="add">حجز جديد</button> <button id="done">خلّص واحد</button>
<p>في الصالة دلوقتي <span id="hall">0</span> <b id="busy" hidden>زحمة</b></p>
<script>
  const $ = id => document.getElementById(id);
  let waiting = 0;
  $('add').onclick = () => {
    waiting++;
    $('top').textContent = waiting;
    $('hall').textContent = waiting;
    if (waiting >= 3) $('busy').hidden = false;
  };
  $('done').onclick = () => {
    waiting--;
    $('top').textContent = waiting;
  };
</script>
~~~

فوق مكتوب 1، وتحت 3 و«زحمة». مفيش error، والمتغير [[waiting]] نفسه صح. الغلطة في [[done]]: ناقصه سطرين. واللي كتبه مش مهمل، هو بس لازم يفتكر كل مكان في الشاشة عند كل زرار: زرارين × ٣ أماكن = ٦ سطور، ولو نسيت واحد الشاشة تكذب. ولسه «خلّص واحد» بينزل تحت الصفر، ودي سطور تانية.

---

## ١. تأمر ولا توصف؟

نفس الشاشة بـ React، بكل الحالات:

~~~react 190 بـ React App.jsx
import { useState } from 'react'
import './App.css'

export default function App() {
  const [waiting, setWaiting] = useState(0)
  return (
    <main>
      <h2>مستنيين: {waiting}</h2>
      <button onClick={() => setWaiting(waiting + 1)}>حجز جديد</button>{' '}
      <button disabled={waiting === 0} onClick={() => setWaiting(waiting - 1)}>خلّص واحد</button>
      <p>في الصالة دلوقتي {waiting} {waiting >= 3 ? <b className="busy">زحمة</b> : null}</p>
    </main>
  )
}
//// App.css
.busy { background: #b85a12; color: #fff; border-radius: 99px; padding: 2px 12px; }
~~~

دوس نفس الضغطات: 1 و 1، ومن غير شارة. كل زرار فيه سطر واحد بيغيّر **الرقم**، والأماكن بتقرا منه.

الطريقتين ليهم اسمين هتقابلهم كتير:

| | imperative (تأمر) | declarative (توصف) |
|---|---|---|
| بتكتب | خطوات: «هات العنصر، غيّر نصه، اظهر الشارة» | الشكل: «الشارة موجودة لو الرقم ٣ أو أكتر» |
| بتفكر في | كل **تغيير** من شكل لشكل | كل **شكل** لوحده |
| اللي بيلمس الصفحة | انت | React |

زي ما تركب تاكسي: يا تقول للسواق «يمين، وبعدين تاني شمال» وتبقى مسؤول لو توّهته، يا تقوله العنوان وهو يتصرف. في React بتقول العنوان.

---

## ٢. الشاشة ناتج دالة

الـ component دالة، وبياناته مدخلاتها. البيانات اللي **بتتغير مع الوقت والـ component فاكرها** اسمها **state**. فالجملة دي حرفية: [[UI = f(state)]].

والسطر الجديد عليك:

~~~jsx
const [waiting, setWaiting] = useState(0)
~~~

[[waiting]] الرقم دلوقتي، وبيبدأ 0. و [[setWaiting(5)]] معناها «خلّي الرقم 5، ونادي الدالة تاني». الدرس الجاي كله عنه. اللي يهمنا هنا إن الدالة بتتنادى **من أولها** كل مرة:

~~~react 130 دوس مرتين وبص على الـ Console App.jsx
import { useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(0)
  console.log('App اتنادت و waiting =', waiting)
  return <button onClick={() => setWaiting(waiting + 1)}>مستنيين: {waiting}</button>
}
~~~

~~~text الـ Console بعد دوستين
App اتنادت و waiting = 0
App اتنادت و waiting = 1
App اتنادت و waiting = 2
~~~

كل نداء اسمه **render** (رسمة). (في [[react-lab]] هتلاقي كل سطر مرتين. ده بسبب [[<StrictMode>]] اللي في [[main.tsx]]، وفي التطوير بس. احسبهم واحد.)

---

## ٣. الدالة بترجّع وصف، مش شاشة

لو بتتنادى من أولها كل ضغطة، يبقى بتبني الصفحة كلها من جديد؟ لأ. **توقّع:** [[Card]] هنا بيطبع سطر لما يتنادى. هيطبعه كام مرة؟

~~~react 110 الإجابة في الـ Console App.jsx
function Card({ price }) {
  console.log('Card اتنادت')
  return <p>كشف: {price} جنيه</p>
}

export default function App() {
  const card = <Card price={300} />
  console.log('النوع:', typeof card, '| type هي Card؟', card.type === Card, '| السعر:', card.props.price)
  return <p>مفيش كارت في الصفحة</p>
}
~~~

~~~text الـ Console
النوع: object | type هي Card؟ true | السعر: 300
~~~

**ولا مرة.** [[<Card price={300} />]] مش نداء. ده object صغير اسمه **React element**، وفيه [[type]] (مين) و [[props]] (بإيه)، ومعاهم [[key]] و [[ref]]. ورقة طلب مكتوب فيها «عايز Card بسعر 300» ومحدش نفّذها: لا الدالة اتنادت، ولا عنصر اتعمل في الصفحة.

بدّل السطر الأخير بـ [[return <main>{card}{card}</main>]]. دلوقتي «Card اتنادت» ظهرت مرتين، لأن الورقة وصلت لـ React جوه اللي [[App]] رجّعته، وهي اللي نادت.

### ليه ده مش بطيء؟

الورق رخيص. عملنا 100 ألف element في المتصفح، بنسخة التطوير (الأبطأ):

~~~react 90 اتقاس عندك دلوقتي App.jsx
const start = performance.now()
let last
for (let i = 0; i < 100000; i++) last = <p title="كشف">{i}</p>
const ms = Math.round(performance.now() - start)

export default function App() {
  return <p>100 ألف element في {ms} ملّي ثانية. آخر واحد: {last.props.children}</p>
}
~~~

الغالي هو تعديل الصفحة نفسها، و React بتوفّره: بتقارن الوصف الجديد بالقديم وتلمس الفرق بس. فمتحاولش «توفّر» في الـ elements.

---

## الخلاصة

| الجملة | معناها |
|---|---|
| imperative | تكتب خطوات تعديل الصفحة، وتفتكرها كلها |
| declarative | تكتب شكل الصفحة لكل بيانات |
| [[UI = f(state)]] | غيّر الـ state، والشاشة تتحسب منها |
| render | نداء واحد للـ component من أوله |
| React element | object بيوصف: [[type]] و [[props]]. مش عنصر في الصفحة، ومش نداء |`,
          lines: [
            R`[[useState]] دالة جاهزة من React، وبتتستورد بالاسم.`,
            R`الـ component: دالة هتتنادى مع كل تغيير.`,
            R`الرقم دلوقتي، والدالة اللي بتطلب رقم غيره. وبيبدأ 0.`,
            R`وصف الشاشة للرقم ده.`,
            R`عنصر واحد من برّه.`,
            R`أول مكان بيقرا الرقم.`,
            R`الضغطة بتغيّر الرقم بس، ومفيش كلمة عن الصفحة.`,
            R`تاني مكان: الكلام نفسه محسوب من الرقم.`,
            R`قفلة [[<main>]]: كل الأماكن جواه.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**ابني:** الشاشة دي بتعرض العدد بس. زوّد زرار «خلّص واحد» بينقّص، وبيبقى [[disabled]] عند الصفر، وفقرة [[id="note"]] مكتوب فيها «مفيش حد مستني» لو العدد صفر، وغير كده «في الصالة» وجنبها العدد. (من قسم ١)`,
              done: R`الشروط ✓، وكل زرار فيه [[setWaiting]] بس.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(2)
  return (
    <main>
      <h2>مستنيين: {waiting}</h2>
      <button id="add" onClick={() => setWaiting(waiting + 1)}>حجز جديد</button>
    </main>
  )
}`,
                checks: [
                  { say: R`بيبدأ بـ [[2]]، والفقرة فيها نفس الرقم`, run: R`return text('h2').includes('2') && !!$('#note') && text('#note').includes('2')` },
                  { say: R`«خلّص واحد» بينقّص في المكانين`, run: R`const b = $$('button').find(x => /خل[\u064B-\u0652]*ص/.test(x.textContent)); if (!b || !$('#note')) return false; await click(b); return text('h2').includes('1') && text('#note').includes('1')` },
                  { say: R`عند الصفر: «مفيش حد مستني»، والزرار مقفول`, run: R`const b = () => $$('button').find(x => /خل[\u064B-\u0652]*ص/.test(x.textContent)); if (!b() || !$('#note')) return false; const before = b().disabled; await click(b()); await click(b()); return !before && text('h2').includes('0') && text('#note').includes('مفيش حد مستني') && b().disabled` },
                  { say: R`حجز بعد الصفر بيرجّع كل حاجة`, run: R`const b = () => $$('button').find(x => /خل[\u064B-\u0652]*ص/.test(x.textContent)); if (!b() || !$('#note')) return false; await click(b()); await click(b()); await click('#add'); return text('h2').includes('1') && text('#note').includes('1') && !text('#note').includes('مفيش') && !b().disabled` },
                  { say: R`[[useState]] واحدة: الفقرة محسوبة من العدد`, run: R`return !!$('#note') && (src.match(/useState\(/g) || []).length < 2` }
                ],
                bad: [
                  { why: "الفقرة مكتوبة بإيدك مش محسوبة", code: R`import { useState } from 'react'
export default function App() {
  const [waiting, setWaiting] = useState(2)
  return <main><h2>مستنيين: {waiting}</h2><button id="add" onClick={() => setWaiting(waiting + 1)}>حجز جديد</button><button disabled={waiting === 0} onClick={() => setWaiting(waiting - 1)}>خلّص واحد</button><p id="note">في الصالة 2</p></main>
}` },
                  { why: "الزرار مش بيتقفل، فالعدد بيبقى تحت الصفر", code: R`import { useState } from 'react'
export default function App() {
  const [waiting, setWaiting] = useState(2)
  return <main><h2>مستنيين: {waiting}</h2><button id="add" onClick={() => setWaiting(waiting + 1)}>حجز جديد</button><button onClick={() => setWaiting(waiting - 1)}>خلّص واحد</button><p id="note">{waiting === 0 ? 'مفيش حد مستني' : 'في الصالة ' + waiting}</p></main>
}` },
                  { why: "الفقرة بتتعدّل من زرار واحد بـ document، فالحجز بعد الصفر مبيرجّعهاش", code: R`import { useState } from 'react'
export default function App() {
  const [waiting, setWaiting] = useState(2)
  function done() {
    setWaiting(waiting - 1)
    document.querySelector('#note').textContent = waiting - 1 === 0 ? 'مفيش حد مستني' : 'في الصالة ' + (waiting - 1)
  }
  return <main><h2>مستنيين: {waiting}</h2><button id="add" onClick={() => setWaiting(waiting + 1)}>حجز جديد</button><button disabled={waiting === 0} onClick={done}>خلّص واحد</button><p id="note">في الصالة 2</p></main>
}` },
                  { why: "الجملة state تانية بتتكتب في كل onClick", code: R`import { useState } from 'react'
export default function App() { const [waiting, setWaiting] = useState(2); const [note, setNote] = useState('في الصالة 2')
  return <main><h2>مستنيين: {waiting}</h2><button id="add" onClick={() => { setWaiting(waiting + 1); setNote('في الصالة ' + (waiting + 1)) }}>حجز جديد</button><button disabled={waiting === 0} onClick={() => { setWaiting(waiting - 1); setNote(waiting - 1 === 0 ? 'مفيش حد مستني' : 'في الصالة ' + (waiting - 1)) }}>خلّص واحد</button><p id="note">{note}</p></main> }` }
                ],
                also: [R`import { useState } from 'react'
const App = () => {
  const [waiting, setWaiting] = useState(2)
  const empty = waiting < 1
  let note = $__btفي الصالة $__{waiting}$__bt
  if (empty) note = 'مفيش حد مستني'
  return (
    <>
      <h2>مستنيين: {waiting}</h2>
      <p id="note">{note}</p>
      <button onClick={() => setWaiting(waiting - 1)} disabled={empty}>خلّص واحد</button>
      <button id="add" onClick={() => setWaiting(waiting + 1)}>حجز جديد</button>
    </>
  )
}
export default App`] },
              sol: R`~~~react 190 App.jsx
import { useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(2)
  return (
    <main>
      <h2>مستنيين: {waiting}</h2>
      <button id="add" onClick={() => setWaiting(waiting + 1)}>حجز جديد</button>{' '}
      <button disabled={waiting === 0} onClick={() => setWaiting(waiting - 1)}>خلّص واحد</button>
      <p id="note">{waiting === 0 ? 'مفيش حد مستني' : 'في الصالة ' + waiting}</p>
    </main>
  )
}
~~~

- قفل الزرار **وصف**: «مقفول لو العدد صفر». متفكرش فيه «لما يوصل صفر اقفله، ولما يزيد افتحه»: دول خطوتين، وهتنسى التانية.
- **الغلطة الشائعة:** تكتب جملة الفقرة جوه الـ [[onClick]]. هتشتغل من زرار، وتقف مع التاني.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** من غير ما تشغّل، اكتب سطور الـ Console بالترتيب. الأب بيعمل ٣ elements وبيستخدم اتنين. (من قسم ٣)

~~~jsx App.jsx
function Row({ name }) {
  console.log('Row', name)
  return <li>{name}</li>
}

export default function App() {
  const first = <Row name="كشف" />
  const second = <Row name="متابعة" />
  const third = <Row name="أشعة" />
  console.log('App خلّصت التجهيز')
  return <ul>{third}{first}</ul>
}
~~~`,
              done: R`٣ سطور بالترتيب، وتقدر تقول مين مطلعش وليه.`,
              sol: R`~~~react 110 App.jsx
function Row({ name }) {
  console.log('Row', name)
  return <li>{name}</li>
}

export default function App() {
  const first = <Row name="كشف" />
  const second = <Row name="متابعة" />
  const third = <Row name="أشعة" />
  console.log('App خلّصت التجهيز')
  return <ul>{third}{first}</ul>
}
~~~

~~~text الـ Console
App خلّصت التجهيز
Row أشعة
Row كشف
~~~

- التلات elements اتعملوا الأول، ومحدش نادى [[Row]]. React بتناديها بعد ما [[App]] ترجّع.
- «أشعة» قبل «كشف» لأن الترتيب من اللي **رجع**، مش من ترتيب المتغيرات.
- «متابعة» object اتعمل واترمى. ولو كتبتها في [[react-lab]]، ESLint هيقولك [['second' is assigned a value but never used]].` },
            { lvl: "تطبيق", t: R`**حوّل من أوامر لوصف:** ده كود صفحة قديمة. الزرار بيقفل الفرع ويفتحه، وفيه ٣ حاجات بتتغير. اكتبها في [[App]]. (من قسم ١)

~~~js الكود القديم
let isOpen = true
btn.onclick = () => {
  isOpen = !isOpen
  title.textContent = isOpen ? 'مفتوح' : 'قافل'
  btn.textContent = isOpen ? 'اقفل الفرع' : 'افتح الفرع'
  note.hidden = isOpen
}
~~~`,
              done: R`التلات حاجات بيتغيروا مع كل دوسة، ومفيش [[textContent]] ولا [[hidden =]] في كودك.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  return (
    <main>
      <h2>مفتوح</h2>
      <button>اقفل الفرع</button>
      <p id="note" hidden>الحجز واقف لحد ما الفرع يفتح</p>
    </main>
  )
}`,
                checks: [
                  { say: R`في الأول: «مفتوح»، و«اقفل الفرع»، والملحوظة مش باينة`, run: R`const n = $('#note'); return text('h2') === 'مفتوح' && text('button') === 'اقفل الفرع' && (!n || getComputedStyle(n).display === 'none')` },
                  { say: R`بعد دوسة: «قافل»، و«افتح الفرع»، والملحوظة باينة`, run: R`await click('button'); const n = $('#note'); return text('h2') === 'قافل' && text('button') === 'افتح الفرع' && !!n && getComputedStyle(n).display !== 'none' && n.textContent.includes('الحجز واقف')` },
                  { say: R`ودوسة تانية بترجّع التلاتة`, run: R`await click('button'); if (text('h2') !== 'قافل') return false; await click('button'); const n = $('#note'); return text('h2') === 'مفتوح' && text('button') === 'اقفل الفرع' && (!n || getComputedStyle(n).display === 'none')` },
                  { say: R`نسختين من الصفحة: كل واحدة بتقفل وتفتح لوحدها`, run: R`await click('button'); if (text('h2') !== 'قافل') return false; await render('App'); const b = [...document.querySelectorAll('button')]; if (b.length !== 2) return false; await click(b[1]); await click(b[0]); return [...document.querySelectorAll('h2')].map(x => x.textContent).join() === 'مفتوح,قافل'` }
                ],
                bad: [
                  { why: "الملحوظة متنسيّة: باينة على طول", code: R`import { useState } from 'react'
export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  return <main><h2>{isOpen ? 'مفتوح' : 'قافل'}</h2><button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل الفرع' : 'افتح الفرع'}</button><p id="note">الحجز واقف لحد ما الفرع يفتح</p></main>
}` },
                  { why: "الزرار بيقفل بس: set بـ false كل مرة", code: R`import { useState } from 'react'
export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  return <main><h2>{isOpen ? 'مفتوح' : 'قافل'}</h2><button onClick={() => setIsOpen(false)}>{isOpen ? 'اقفل الفرع' : 'افتح الفرع'}</button><p id="note" hidden={isOpen}>الحجز واقف لحد ما الفرع يفتح</p></main>
}` },
                  { why: "متغير عادي بدل state", code: R`export default function App() {
  let isOpen = true
  return <main><h2>{isOpen ? 'مفتوح' : 'قافل'}</h2><button onClick={() => { isOpen = !isOpen }}>{isOpen ? 'اقفل الفرع' : 'افتح الفرع'}</button><p id="note" hidden={isOpen}>الحجز واقف لحد ما الفرع يفتح</p></main>
}` },
                  { why: "الكود القديم زي ما هو جوه React: let برّه و document", code: R`import { useState } from 'react'
let isOpen = true
export default function App() { function toggle(e) { isOpen = !isOpen; document.querySelector('h2').textContent = isOpen ? 'مفتوح' : 'قافل'; e.target.textContent = isOpen ? 'اقفل الفرع' : 'افتح الفرع'; document.querySelector('#note').hidden = isOpen }
  return <main><h2>مفتوح</h2><button onClick={toggle}>اقفل الفرع</button><p id="note" hidden>الحجز واقف لحد ما الفرع يفتح</p></main> }` },
                  { why: "متغير برّه الدالة، و state بس عشان ترسم", code: R`import { useState } from 'react'
let isOpen = true
export default function App() { const [, draw] = useState(0)
  return <main><h2>{isOpen ? 'مفتوح' : 'قافل'}</h2><button onClick={() => { isOpen = !isOpen; draw(Math.random()) }}>{isOpen ? 'اقفل الفرع' : 'افتح الفرع'}</button><p id="note" hidden={isOpen}>الحجز واقف لحد ما الفرع يفتح</p></main> }` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [status, setStatus] = useState('مفتوح')
  const closed = status === 'قافل'
  return (
    <main>
      <h2>{status}</h2>
      {closed ? <p id="note">الحجز واقف لحد ما الفرع يفتح</p> : null}
      <button onClick={() => setStatus(closed ? 'مفتوح' : 'قافل')}>{closed ? 'افتح الفرع' : 'اقفل الفرع'}</button>
    </main>
  )
}`] },
              sol: R`~~~react 190 App.jsx
import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  return (
    <main>
      <h2>{isOpen ? 'مفتوح' : 'قافل'}</h2>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل الفرع' : 'افتح الفرع'}</button>
      <p id="note" hidden={isOpen}>الحجز واقف لحد ما الفرع يفتح</p>
    </main>
  )
}
~~~

- السطور التلاتة اللي كانت **جوه** الـ [[onclick]] بقت كل واحدة في مكانها في الشكل. والـ [[onClick]] فضل فيه سطر البيانات بس.
- [[!isOpen]] بتقلب: true تبقى false والعكس.
- **لاحظ:** الكود القديم مكانش بيظبط الشكل قبل أول دوسة، والـ HTML كان لازم يبدأ صح لوحده. هنا أول رسمة وكل رسمة من نفس الوصف.` },
            { lvl: "تطبيق", t: R`**صلّح:** زميلك بيعدّل الصفحة بإيده من جوه React. دوس «حجز جديد» مرتين، وبعدين «غيّر الفرع»، وشوف الرقمين. صلّحها: الرقمين زي بعض بعد كل دوسة، ومن غير [[document]]. (من قسم ١)`,
              done: R`حجزين وبعدهم تغيير الفرع: 2 و 2، واسم الفرع اتغير.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

let waiting = 0

export default function App() {
  const [branch, setBranch] = useState('المعادي')

  function book() {
    waiting += 1
    document.querySelector('#top').textContent = waiting
  }

  return (
    <main>
      <h2>فرع {branch}: <span id="top">0</span></h2>
      <p>في الصالة <span id="hall">{waiting}</span></p>
      <button id="book" onClick={book}>حجز جديد</button>{' '}
      <button id="move" onClick={() => setBranch('مدينة نصر')}>غيّر الفرع</button>
    </main>
  )
}`,
                checks: [
                  { say: R`بعد حجز واحد المكانين [[1]]`, run: R`await click('#book'); return text('#top') === '1' && text('#hall') === '1'` },
                  { say: R`بعد حجزين وتغيير الفرع: [[2]] و [[2]]، والاسم اتغير`, run: R`await click('#book'); await click('#book'); await click('#move'); return text('#top') === '2' && text('#hall') === '2' && text('h2').includes('مدينة نصر')` },
                  { say: R`الرقمين جايين من الـ state وقت الرسم، مش متعدّلين من برّه`, run: R`await click('#book'); await click('#book'); const n = made('App').filter(x => x.props.id === 'top' || x.props.id === 'hall'); return n.length === 2 && n.every(x => x.text === '2' || x.text === '') && text('#top') === '2' && text('#hall') === '2'` },
                  { say: R`نسخة تانية من الصفحة بتبدأ من [[0]]، والأولى زي ما هي`, run: R`await click('#book'); await render('App'); return [...document.querySelectorAll('#top, #hall')].map(x => x.textContent).join() === '1,1,0,0'` }
                ],
                bad: [
                  { why: "سطر document تاني للمكان الناقص", code: R`import { useState } from 'react'
let waiting = 0
export default function App() {
  const [branch, setBranch] = useState('المعادي')
  function book() {
    waiting += 1
    document.querySelector('#top').textContent = waiting
    document.querySelector('#hall').textContent = waiting
  }
  return <main><h2>فرع {branch}: <span id="top">0</span></h2><p>في الصالة <span id="hall">0</span></p><button id="book" onClick={book}>حجز جديد</button><button id="move" onClick={() => setBranch('مدينة نصر')}>غيّر الفرع</button></main>
}` },
                  { why: "المتغير لسه برّه: الشاشة مستنية رسمة من سبب تاني", code: R`import { useState } from 'react'
let waiting = 0
export default function App() {
  const [branch, setBranch] = useState('المعادي')
  return <main><h2>فرع {branch}: <span id="top">{waiting}</span></h2><p>في الصالة <span id="hall">{waiting}</span></p><button id="book" onClick={() => { waiting += 1 }}>حجز جديد</button><button id="move" onClick={() => setBranch('مدينة نصر')}>غيّر الفرع</button></main>
}` },
                  { why: "العدد لسه برّه، و state زيادة بس عشان ترسم", code: R`import { useState } from 'react'
let waiting = 0
export default function App() { const [branch, setBranch] = useState('المعادي'); const [, draw] = useState(0)
  return <main><h2>فرع {branch}: <span id="top">{waiting}</span></h2><p>في الصالة <span id="hall">{waiting}</span></p><button id="book" onClick={() => { waiting += 1; draw(waiting) }}>حجز جديد</button><button id="move" onClick={() => setBranch('مدينة نصر')}>غيّر الفرع</button></main> }` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [branch, setBranch] = useState('المعادي')
  const [people, setPeople] = useState(0)
  const count = <b>{people}</b>
  function book() {
    setPeople(people + 1)
  }
  return <main><h2>فرع {branch}: <span id="top">{count}</span></h2><p>في الصالة <span id="hall">{count}</span></p><button id="book" onClick={book}>حجز جديد</button><button id="move" onClick={() => setBranch('مدينة نصر')}>غيّر الفرع</button></main>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

export default function App() {
  const [branch, setBranch] = useState('المعادي')
  const [waiting, setWaiting] = useState(0)

  return (
    <main>
      <h2>فرع {branch}: <span id="top">{waiting}</span></h2>
      <p>في الصالة <span id="hall">{waiting}</span></p>
      <button id="book" onClick={() => setWaiting(waiting + 1)}>حجز جديد</button>{' '}
      <button id="move" onClick={() => setBranch('مدينة نصر')}>غيّر الفرع</button>
    </main>
  )
}
~~~

- قبل التصليح: بعد حجزين فوق 2 وتحت 0، وبعد تغيير الفرع تحت بقى 2. React رسمت تاني لسبب ملوش علاقة، فالرقم اللي برّه ظهر بالصدفة.
- **الحل اللي بيخبّي المشكلة:** تزوّد [[document]] تاني لـ [[#hall]]. شغال لحد ما حد يزوّد مكان تالت، وانت رجعت للطريقة القديمة جوه React.` },
            { lvl: "تحدي", t: R`**احسبها:** شاشة فيها ٤ زراير (حجز، وتأجيل، وإلغاء، وبداية يوم) و ٥ أماكن بتعرض بيانات (العدد، واللي دوره دلوقتي، والشارة، وقفل زرار، ورسالة «مفيش حجوزات»). كل زرار بيأثر على كل الأماكن. اكتب: كام سطر محتاج في كل طريقة؟ ولما تزوّد زرار خامس؟ ولما تزوّد بعده مكان سادس؟ (من «المشكلة» وقسم ١)`,
              done: R`٦ أرقام، وجملة بتقول مين بيكبر أسرع وليه.`,
              sol: R`~~~text
                    أوامر            وصف
في الأول            4 × 5 = 20       4 + 5 = 9
زرار خامس           5 × 5 = 25       5 + 5 = 10
ومكان سادس          5 × 6 = 30       5 + 6 = 11
~~~

- الأوامر **بتتضرب**: كل زرار جديد لازم يعرف كل الأماكن، وكل مكان جديد لازم تزوره من كل الزراير.
- الوصف **بيتجمع**: سطر لكل زرار بيغيّر البيانات، وسطر لكل مكان بيقراها، ومحدش فيهم عارف التاني.
- والأهم من العدد: السطر الناقص في الأوامر **مبيطلّعش error**. في الوصف السطر الناقص يعني مكان مش موجود أصلًا، وبتشوفه من أول رسمة.
- دي أسوأ حالة، وفي الحقيقة بعض الزراير مش بتأثر على كل الأماكن. بس لازم تفتكر مين مش بيأثر، ودي مشكلة كمان.` }
          ],
          sol: R`سطر واحد. اسم التاب بيبقى [[دورك: 1]] وبعدها [[دورك: 2]] مع كل دوسة، وانت ملمستش زرار ولا كتبت [[document.title]]: زوّدت **مكان** بيوصف نفسه من نفس الرقم. (React بتنقل [[<title>]] للـ [[<head>]] لوحدها، وده من React 19.)`,
          ref: [{ t: "React: How declarative UI compares to imperative", url: "https://react.dev/learn/reacting-to-input-with-state#how-declarative-ui-compares-to-imperative" }, { t: "React: What is a React element, exactly?", url: "https://react.dev/reference/react/createElement#what-is-a-react-element-exactly" }]
        },
        {
          cmd: "useState",
          title: "خلي الـ component يفتكر قيمة ويعيد الرسم لما تتغير",
          learn: R`ليه المتغير العادي مبيغيّرش الشاشة، وإزاي [[useState]] بتحل المشكلتين، وتستخدم كذا state في component واحد، وليه كل نسخة على الشاشة ليها ذاكرتها.`,
          out: R`شاشة «الدور عند كام» بتتحرك بزرار، ومعروضة لفرعين وكل فرع ماشي برقمه.`,
          pre: [{ to: "react/UI = f(state)", why: R`الشاشة بتتحسب من الـ state مع كل render` }, { to: "js/closure", why: R`الدالة اللي جوه الـ component بتشوف قيم النداء اللي اتعملت فيه` }, { to: "js/array destructuring و spread", why: R`[[const [a, b] = …]]` }],
          desc: R`الـ component دالة بتتنادى من أولها كل رسمة، فأي متغير جواها بيتولد من جديد. [[useState]] بيدّيه ذاكرة برّه الدالة: قيمة بتفضل بين الرسمات، ودالة تغيّرها وتطلب رسمة جديدة. دي أكتر دالة هتكتبها من React.`,
          example: R`import { useState } from 'react'

export default function NowServing() {
  const [current, setCurrent] = useState(1)

  function handleNext() {
    setCurrent(current + 1)
  }

  return (
    <section>
      <h2>الدور عند رقم {current}</h2>
      <button onClick={handleNext}>التالي</button>
    </section>
  )
}`,
          try: R`حط المثال في [[src/App.tsx]] في [[react-lab]] ودوس مرتين. وبعدين، من غير Refresh: غيّر كلمة «الدور» لـ «رقم الدور» واحفظ. العداد فضل ولا رجع؟ وبعدها غيّر [[useState(1)]] لـ [[useState(50)]] واحفظ. ودلوقتي؟`,
          flag: "script",
          deep: {
            why: R`عشان الشاشة تتغير محتاج حاجتين: القيمة الجديدة **تعيش** للرسمة الجاية، و React **تعرف** إن فيه حاجة اتغيرت. المتغير العادي مبيعملش ولا واحدة، و [[useState]] بيعمل الاتنين.`,
            how: R`React بتحفظ الـ state برّه الدالة، لكل نسخة على الشاشة لوحدها، وبالترتيب: أول [[useState]] في الدالة ليه الخانة الأولى، والتاني التانية. عشان كده بتتكتب في أول الـ component، مش جوه [[if]] (درس «قواعد الـ hooks»). ولما نسخة تختفي من الشاشة، React بترمي ذاكرتها معاها.`,
            when: R`قيمة بتتغير مع الوقت، والشاشة بتعرضها، والـ component ده صاحبها. لو القيمة بتتحسب من prop أو state موجودة، احسبها في متغير عادي. ولو محتاجها جوه دالة الضغطة بس، [[const]] جواها بتكفي.`,
            mistakes: R`تكتب [[current = current + 1]] بدل [[setCurrent]] (المشكلة فوق). وتحط المتغير برّه الـ component عشان «يفضل»، فيبقى مشترك بين كل النسخ (قسم ٤). وتستنى الرقم يتغير في السطر اللي بعد [[setCurrent]]: القيمة الجديدة في الرسمة الجاية (درس «setState»).`
          },
          teach: R`## المشكلة: الرقم بيزيد، والشاشة واقفة

شاشة في الصالة بتقول الدور عند كام. دوس «التالي» ٣ مرات وبص على الاتنين: الصفحة، والـ Console تحتها.

~~~react 150 بمتغير عادي App.jsx
export default function App() {
  let current = 1

  function handleNext() {
    current = current + 1
    console.log('current =', current)
  }

  return (
    <main>
      <h2>الدور عند رقم {current}</h2>
      <button onClick={handleNext}>التالي</button>
    </main>
  )
}
~~~

~~~text الـ Console بعد ٣ دوسات
current = 2
current = 3
current = 4
~~~

المتغير وصل 4، والشاشة لسه 1. React نادت [[App]] مرة واحدة ورسمت 1، ومحدش قالها تناديها تاني.

**طب لو حاجة تانية خلّتها ترسم؟** الصندوق ده فيه زرار تاني بيعمل كده. دوس «التالي» مرتين، وبعدها «ارسم تاني»، وبعدها «التالي»:

~~~react 160 App.jsx
import { useState } from 'react'

export default function App() {
  const [, redraw] = useState(0)
  let current = 1
  console.log('App اتنادت، و current بدأ من', current)

  function handleNext() {
    current = current + 1
    console.log('current =', current)
  }

  return (
    <main>
      <h2>الدور عند رقم {current}</h2>
      <button onClick={handleNext}>التالي</button>{' '}
      <button onClick={() => redraw(Math.random())}>ارسم تاني</button>
    </main>
  )
}
~~~

~~~text الـ Console
App اتنادت، و current بدأ من 1
current = 2
current = 3
App اتنادت، و current بدأ من 1
current = 2
~~~

الـ 3 ضاعت. الدالة اتنادت من أولها، وسطر [[let current = 1]] اتنفّذ من جديد. يعني المتغير العادي فيه **مشكلتين**:

1. تغييره **مبيطلبش رسمة**.
2. ولو حصلت رسمة، **مبيفضلش** ليها.

و ESLint بيمسكها قبل ما تشغّل: [[Cannot reassign variable after render completes]]، وبعدها [[Consider using state instead]].

---

## ١. [[useState]] بيحل الاتنين

~~~react 150 دوس «التالي» App.jsx
import { useState } from 'react'

export default function App() {
  const [current, setCurrent] = useState(1)

  function handleNext() {
    setCurrent(current + 1)
  }

  return (
    <main>
      <h2>الدور عند رقم {current}</h2>
      <button onClick={handleNext}>التالي</button>
    </main>
  )
}
~~~

التغيير سطرين. فك الأول:

| الحتة | معناها |
|---|---|
| [[useState(1)]] | «افتكرلي قيمة، وابدأ بـ 1» |
| بيرجّع | array فيها حاجتين بالظبط، فبنفكّها بـ [[const [ , ] ]] |
| [[current]] | القيمة في الرسمة دي |
| [[setCurrent]] | دالة: «خلّيها كذا، وارسم تاني». دي اللي بتحل المشكلة الأولى |

والاسمين من عندك، والعادة [[x]] و [[setX]]. و [[useState]] من عيلة اسمها **hooks**: دوال React بتبدأ بـ [[use]]، وبتتنادى في أول الـ component بس، مش جوه [[if]] ولا جوه دالة الضغطة.

---

## ٢. دوسة واحدة، خطوة خطوة

1. أول رسمة: [[useState(1)]] رجّعت [[[1, setCurrent] ]]. والشاشة فيها 1.
2. الضغطة نادت [[setCurrent(1 + 1)]]. React حفظت 2 وطلبت رسمة.
3. React نادت [[App]] من أولها. السطر لسه مكتوب فيه [[useState(1)]]، بس المرة دي رجّع [[[2, setCurrent] ]]: **القيمة الابتدائية بتتقري أول رسمة بس**.

عشان كده [[const]] مش غريبة: [[current]] مبيتغيرش جوه الرسمة، كل رسمة ليها [[current]] بتاعها.

---

## ٣. كذا قيمة في component واحد

كل قيمة ملهاش علاقة بالتانية [[useState]] لوحدها، وأي نوع ينفع: رقم، أو نص، أو true و false.

~~~react 190 App.jsx
import { useState } from 'react'

const services = [
  { name: 'كشف', about: 'فحص كامل وخطة علاج مكتوبة.' },
  { name: 'تنضيف', about: 'جير وتلميع في جلسة واحدة.' },
  { name: 'تقويم', about: 'بعد الأشعة، والخطة على سنة أو أكتر.' },
]

export default function App() {
  const [index, setIndex] = useState(0)
  const [showMore, setShowMore] = useState(false)
  const service = services[index]

  return (
    <main>
      <h3>{service.name} ({index + 1} من {services.length})</h3>
      <button onClick={() => setIndex(index + 1)}>الخدمة الجاية</button>{' '}
      <button onClick={() => setShowMore(!showMore)}>{showMore ? 'اخفي' : 'اعرض'} التفاصيل</button>
      {showMore ? <p>{service.about}</p> : null}
    </main>
  )
}
~~~

افتح التفاصيل وقلّب الخدمات: [[showMore]] مبتتأثرش بـ [[index]]. و [[service]] متغير عادي، لأنه **بيتحسب** من [[index]] مع كل رسمة، فمحتاجش ذاكرة. (بعد آخر خدمة الصفحة بتقع: مفيش [[services[3] ]]. ده التمرين التاني.)

ولو لقيت نفسك بتغيّر اتنين مع بعض في كل مرة، ده معناه إنهم حاجة واحدة، وغالبًا مكانهم object واحد.

---

## ٤. كل نسخة ليها ذاكرتها

**توقّع:** نفس الـ component مرتين. لو دوست «التالي» في الأول، التاني هيتحرك؟

~~~react 210 فرعين App.jsx
import { useState } from 'react'

function NowServing({ branch }) {
  const [current, setCurrent] = useState(1)
  return (
    <section>
      <h3>{branch}: الدور عند {current}</h3>
      <button onClick={() => setCurrent(current + 1)}>التالي</button>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <NowServing branch="المعادي" />
      <NowServing branch="مدينة نصر" />
    </main>
  )
}
~~~

لأ. الـ state مش متعلّقة بالدالة ولا بالسطر، متعلّقة **بالمكان على الشاشة**: نسختين، فذاكرتين. ولو العدد متغير برّه الدالة؟ يبقى واحد للكل، ومحدش بيرسم لما يتغير. التمرين التالت بادئ كده.

ولنفس السبب اسمها **local**: [[App]] مش شايف [[current]] ولا يعرف يغيّرها، ولا يعرف هي موجودة أصلًا. قارنها بالـ props:

| | props | state |
|---|---|---|
| مين بيحددها | الأب | الـ component نفسه |
| مين بيغيّرها | الأب، برسمة جديدة | دالة الـ set بتاعتها |
| الأب شايفها؟ | آه، هو اللي كاتبها | لأ |

الميزة إنك تزوّد state لأي component أو تشيلها من غير ما حد حواليه يتأثر. ولو عايز اتنين يشتركوا في رقم واحد، الـ state بتطلع للأب وتنزل props. ليها درس في وحدة «تصميم الـ state».

---

## الخلاصة

| الحاجة | معناها |
|---|---|
| [[let]] جوه الـ component | بيرجع لأوله كل رسمة، وتغييره مبيرسمش |
| [[const [x, setX] = useState(0)]] | ذاكرة بتبدأ بـ 0، ودالة تغيّرها وترسم |
| القيمة الابتدائية | لأول رسمة بس |
| كذا [[useState]] | كل قيمة لوحدها |
| نسختين من الـ component | ذاكرتين، والأب مش شايفهم |`,
          lines: [
            R`hook من React، وبيتستورد بالاسم.`,
            R`الـ component. كل نسخة منه على الشاشة ليها رقمها.`,
            R`الذاكرة: القيمة في الرسمة دي، ودالة تغييرها. والبداية 1.`,
            R`دالة الضغطة، ومتعرّفة جوه عشان تشوف [[current]].`,
            R`«خلّيها اللي بعدها، وارسم تاني».`,
            R`قفلة الدالة.`,
            R`وصف الشاشة للقيمة اللي في الرسمة دي.`,
            R`عنصر واحد من برّه.`,
            R`الرقم بيتقري من الـ state.`,
            R`الدالة بتتبعت باسمها، من غير [[()]].`,
            R`قفلة [[<section>]]: العنوان والزرار جواه.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**صلّح:** زرار «احجز» بيزوّد [[booked]]، والشاشة واقفة على 14. خلّيها تتحرك، والزرار يتقفل لما اليوم يتملي. (من «المشكلة» وقسم ١)`,
              done: R`كل دوسة بتزوّد واحد، وعند 16 الزرار بيتقفل.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`const slots = 16

export default function App() {
  let booked = 14

  function handleBook() {
    booked = booked + 1
  }

  return (
    <main>
      <h3>اتحجز {booked} من {slots}</h3>
      <button onClick={handleBook}>احجز</button>
    </main>
  )
}`,
                checks: [
                  { say: R`بيبدأ بـ «اتحجز 14 من 16»`, run: R`return /14\s*من\s*16/.test(text('h3'))` },
                  { say: R`دوسة واحدة: 15`, run: R`await click('button'); return /15\s*من\s*16/.test(text('h3'))` },
                  { say: R`عند 16 الزرار مقفول، وقبلها لأ`, run: R`await click('button'); if (!$('button') || $('button').disabled) return false; await click('button'); return /16\s*من\s*16/.test(text('h3')) && !!$('button') && $('button').disabled` },
                  { say: R`القيمة جوه الـ component: نسخة جديدة بتبدأ من 14`, run: R`await click('button'); const other = await render('App'); return /14\s*من/.test(text(other.querySelector ? (other.querySelector('h3') || other) : other))` }
                ],
                bad: [
                  { why: "المتغير طلع برّه الـ component", code: R`const slots = 16
let booked = 14
export default function App() {
  function handleBook() {
    booked = booked + 1
  }
  return <main><h3>اتحجز {booked} من {slots}</h3><button onClick={handleBook}>احجز</button></main>
}` },
                  { why: "useState موجودة، والتغيير لسه بـ =", code: R`import { useState } from 'react'
const slots = 16
export default function App() {
  let [booked, setBooked] = useState(14)
  return <main><h3>اتحجز {booked} من {slots}</h3><button disabled={booked === slots} onClick={() => { booked = booked + 1 }}>احجز</button></main>
}` },
                  { why: "من غير حد: بيعدّي 16", code: R`import { useState } from 'react'
const slots = 16
export default function App() {
  const [booked, setBooked] = useState(14)
  return <main><h3>اتحجز {booked} من {slots}</h3><button onClick={() => setBooked(booked + 1)}>احجز</button></main>
}` },
                  { why: "الزرار بيختفي بدل ما يتقفل", code: R`import { useState } from 'react'

const slots = 16

export default function App() {
  const [booked, setBooked] = useState(14)

  function handleBook() {
    setBooked(booked + 1)
  }

  return (
    <main>
      <h3>اتحجز {booked} من {slots}</h3>
      {booked < slots && <button onClick={handleBook}>احجز</button>}
    </main>
  )
}` }
                ],
                also: [R`import * as React from 'react'
const slots = 16
const App = () => {
  const [free, setFree] = React.useState(2)
  return <main><h3>اتحجز {slots - free} من {slots}</h3><button disabled={!free} onClick={() => setFree(n => n - 1)}>احجز</button></main>
}
export default App`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'

const slots = 16

export default function App() {
  const [booked, setBooked] = useState(14)

  function handleBook() {
    setBooked(booked + 1)
  }

  return (
    <main>
      <h3>اتحجز {booked} من {slots}</h3>
      <button disabled={booked === slots} onClick={handleBook}>احجز</button>
    </main>
  )
}
~~~

- [[slots]] مبتتغيرش، ففضلت [[const]] عادية برّه. مش كل رقم محتاج state.
- **الغلطة الشائعة:** تنقل [[let booked]] برّه الدالة. الرقم بيزيد ومحدش بيرسم، زي الأول بالظبط.
- وغلطة تانية: تكتب [[useState]] وتسيب [[booked = booked + 1]]. اللي بيطلب الرسمة هو [[setBooked]] بس.` },
            { lvl: "تطبيق", t: R`**ابني:** قلّاب الخدمات من قسم ٣ بيقع بعد آخر خدمة. زوّد زرار «اللي فاتت»، وخلّي كل زرار يتقفل لما ميبقاش قدّامه حاجة. (من قسم ٣)`,
              done: R`بتمشي من أول لآخر خدمة وترجع، والصفحة مبتقعش.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'

const services = [{ name: 'كشف' }, { name: 'تنضيف' }, { name: 'تقويم' }]

export default function App() {
  const [index, setIndex] = useState(0)
  return (
    <main>
      <h3>{services[index].name}</h3>
      <button id="next" onClick={() => setIndex(index + 1)}>الجاية</button>
    </main>
  )
}`,
                checks: [
                  { say: R`في الأول: «كشف»، و«اللي فاتت» مقفول، و«الجاية» مفتوح`, run: R`const p = $$('button').find(b => b.textContent.includes('فاتت')); return !!p && text('h3').includes('كشف') && p.disabled && !$('#next').disabled` },
                  { say: R`«الجاية» لحد «تقويم»، وهناك بيتقفل`, run: R`await click('#next'); if (!text('h3').includes('تنضيف') || $('#next').disabled) return false; await click('#next'); return text('h3').includes('تقويم') && $('#next').disabled` },
                  { say: R`«اللي فاتت» بيرجّع خطوة خطوة`, run: R`const p = () => $$('button').find(b => b.textContent.includes('فاتت')); if (!p()) return false; await click('#next'); await click('#next'); await click(p()); if (!text('h3').includes('تنضيف')) return false; await click(p()); return text('h3').includes('كشف') && p().disabled` }
                ],
                bad: [
                  { why: "حد من ناحية واحدة: الرجوع من الأول بيوقّع الصفحة", code: R`import { useState } from 'react'
const services = [{ name: 'كشف' }, { name: 'تنضيف' }, { name: 'تقويم' }]
export default function App() {
  const [index, setIndex] = useState(0)
  return <main><h3>{services[index].name}</h3><button onClick={() => setIndex(index - 1)}>اللي فاتت</button><button id="next" disabled={index === 2} onClick={() => setIndex(index + 1)}>الجاية</button></main>
}` },
                  { why: "الشرط متأخر واحد: index === length", code: R`import { useState } from 'react'
const services = [{ name: 'كشف' }, { name: 'تنضيف' }, { name: 'تقويم' }]
export default function App() {
  const [index, setIndex] = useState(0)
  return <main><h3>{services[index].name}</h3><button disabled={index === 0} onClick={() => setIndex(index - 1)}>اللي فاتت</button><button id="next" disabled={index === services.length} onClick={() => setIndex(index + 1)}>الجاية</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const services = [{ name: 'كشف' }, { name: 'تنضيف' }, { name: 'تقويم' }]
export default function App() {
  const [index, setIndex] = useState(0)
  const hasPrev = index > 0
  const hasNext = index < services.length - 1
  function handleNext() {
    if (hasNext) setIndex(index + 1)
  }
  function handlePrev() {
    if (hasPrev) setIndex(index - 1)
  }
  return <main><button id="next" onClick={handleNext} disabled={!hasNext}>الجاية</button><button onClick={handlePrev} disabled={!hasPrev}>اللي فاتت</button><h3>{services[index].name}</h3></main>
}`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'

const services = [{ name: 'كشف' }, { name: 'تنضيف' }, { name: 'تقويم' }]

export default function App() {
  const [index, setIndex] = useState(0)
  const hasPrev = index > 0
  const hasNext = index < services.length - 1

  return (
    <main>
      <h3>{services[index].name}</h3>
      <button disabled={!hasPrev} onClick={() => setIndex(index - 1)}>اللي فاتت</button>{' '}
      <button id="next" disabled={!hasNext} onClick={() => setIndex(index + 1)}>الجاية</button>
    </main>
  )
}
~~~

- state واحدة بس. [[hasPrev]] و [[hasNext]] بيتحسبوا منها كل رسمة، فمستحيل يختلفوا معاها.
- آخر مكان [[length - 1]] لأن العد من صفر. اللي بيكتب [[index === services.length]] الزرار بيتقفل **بعد** ما الصفحة تقع.` },
            { lvl: "تطبيق", t: R`**كل فرع برقمه:** المبرمج حط العداد برّه عشان «يفضل»، فالفرعين بياخدوا أرقام من نفس العداد، والشاشة مش بتتحدّث لوحدها. خلّي [[Branch]] يفتكر عدد حجوزاته بنفسه. (من قسم ٤)`,
              done: R`حجزين في المعادي وواحد في سموحة: 2 و 1.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`let booked = 0

function Branch({ name }) {
  return (
    <section>
      <h3>{name}: {booked}</h3>
      <button onClick={() => { booked += 1 }}>احجز</button>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Branch name="المعادي" />
      <Branch name="سموحة" />
    </main>
  )
}`,
                checks: [
                  { say: R`حجزين في الأول: 2، والتاني لسه 0`, run: R`await click($$('section button')[0]); await click($$('section button')[0]); return /2/.test(text($$('section h3')[0])) && /0/.test(text($$('section h3')[1]))` },
                  { say: R`وحجز في التاني: 1، والأول زي ما هو`, run: R`await click($$('section button')[0]); await click($$('section button')[0]); await click($$('section button')[1]); return /2/.test(text($$('section h3')[0])) && /1/.test(text($$('section h3')[1]))` },
                  { say: R`فرع جديد ([[<Branch name="طنطا" />]]) بيشتغل لوحده من غير ما الأب يبعتله حاجة تانية`, run: R`await click($$('section button')[0]); const b = await render('Branch', { name: 'طنطا' }); if (!/طنطا.*0/.test(text(b))) return false; await click(b.querySelector('button')); return /طنطا.*1/.test(text(b)) && /0/.test(text($$('section h3')[1]))` },
                  { say: R`اسم الفرع مش مفتاح: فرعين بنفس الاسم، وكل واحد بعدده`, run: R`const a = await render('Branch', { name: 'طنطا' }), b = await render('Branch', { name: 'طنطا' }); if (!a.querySelector('button') || !b.querySelector('button')) return false; await click(a.querySelector('button')); await click(b.querySelector('button')); return /1/.test(text(b)) && !/2/.test(text(b))` }
                ],
                bad: [
                  { why: "state واحدة في App للاتنين", code: R`import { useState } from 'react'
function Branch({ name, booked, onBook }) {
  return <section><h3>{name}: {booked}</h3><button onClick={onBook}>احجز</button></section>
}
export default function App() {
  const [booked, setBooked] = useState(0)
  return <main><Branch name="المعادي" booked={booked} onBook={() => setBooked(booked + 1)} /><Branch name="سموحة" booked={booked} onBook={() => setBooked(booked + 1)} /></main>
}` },
                  { why: "العداد لسه برّه، والـ state بس بترسم", code: R`import { useState } from 'react'
let booked = 0
function Branch({ name }) {
  const [, draw] = useState(0)
  return <section><h3>{name}: {booked}</h3><button onClick={() => { booked += 1; draw(booked) }}>احجز</button></section>
}
export default function App() {
  return <main><Branch name="المعادي" /><Branch name="سموحة" /></main>
}` },
                  { why: "object برّه بيعدّ لكل اسم، و state بس عشان ترسم", code: R`import { useState } from 'react'
const booked = {}
function Branch({ name }) { const [, d] = useState(0); return <section><h3>{name}: {booked[name] || 0}</h3><button onClick={() => { booked[name] = (booked[name] || 0) + 1; d(Math.random()) }}>احجز</button></section> }
export default function App() { return <main><Branch name="المعادي" /><Branch name="سموحة" /></main> }` }
                ],
                also: [R`import { useState } from 'react'
const Branch = props => {
  const state = useState(0)
  const booked = state[0]
  const setBooked = state[1]
  return <section><button onClick={() => setBooked(b => b + 1)}>احجز</button><h3>{props.name}: <b>{booked}</b></h3></section>
}
export default function App() {
  return <main><Branch name="المعادي" /><Branch name="سموحة" /></main>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

function Branch({ name }) {
  const [booked, setBooked] = useState(0)
  return (
    <section>
      <h3>{name}: {booked}</h3>
      <button onClick={() => setBooked(booked + 1)}>احجز</button>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Branch name="المعادي" />
      <Branch name="سموحة" />
    </main>
  )
}
~~~

- السطر واحد في الكود، بس React بتدّي كل [[<Branch />]] على الشاشة ذاكرة لوحدها.
- **الحل اللي شكله شغال:** تسيب العداد برّه وتزوّد state عشان ترسم. فرع المعادي هيقول 2، وأول حجز في سموحة هيبقى 3.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** دوس «احجز» مرتين، وبعدها «غيّر اللون»، وبعدها «احجز» مرة. اكتب آخر سطر هيطلع في الـ Console، والمكتوب على الشاشة. (من «المشكلة» وقسم ١)

~~~jsx App.jsx
import { useState } from 'react'

export default function App() {
  const [color, setColor] = useState('teal')
  const [booked, setBooked] = useState(0)
  let clicks = 0

  function handleBook() {
    clicks = clicks + 1
    setBooked(booked + 1)
    console.log('clicks =', clicks)
  }

  return (
    <main style={{ color }}>
      <p>حجوزات: {booked}، ودوسات: {clicks}</p>
      <button onClick={handleBook}>احجز</button>
      <button onClick={() => setColor('crimson')}>غيّر اللون</button>
    </main>
  )
}
~~~`,
              done: R`سطر وجملة، وليه [[clicks]] عمرها ما بتعدّي 1.`,
              sol: R`~~~react 140 App.jsx
import { useState } from 'react'

export default function App() {
  const [color, setColor] = useState('teal')
  const [booked, setBooked] = useState(0)
  let clicks = 0

  function handleBook() {
    clicks = clicks + 1
    setBooked(booked + 1)
    console.log('clicks =', clicks)
  }

  return (
    <main style={{ color }}>
      <p>حجوزات: {booked}، ودوسات: {clicks}</p>
      <button onClick={handleBook}>احجز</button>{' '}
      <button onClick={() => setColor('crimson')}>غيّر اللون</button>
    </main>
  )
}
~~~

~~~text الناتج
الـ Console، آخر سطر:   clicks = 1
الشاشة:                 حجوزات: 3، ودوسات: 0
~~~

- كل حجز بيعمل رسمة، وكل رسمة فيها [[let clicks = 0]] من جديد. فكل دوسة بتبدأ من صفر وتوصل 1.
- الشاشة بتقول 0 لأن الرسم بيحصل **قبل** أي دوسة على النسخة دي.
- [[color]] و [[booked]] كل واحدة في خانة، فتغيير اللون ملمسش الحجوزات.` },
            { lvl: "تحدي", t: R`**ابني من الصفر:** سؤال بعد الزيارة. ٣ زراير: «حلوة» و«عادي» و«وحشة». لما تختار يظهر «اخترت: …» في [[id="picked"]]. زرار [[id="send"]] مقفول لحد ما تختار. وبعد الإرسال كل ده يختفي ويفضل [[<h3>]] فيها «شكرًا» والاختيار. (من قسم ٣)`,
              done: R`مفيش إرسال من غير اختيار، وتقدر تغيّر رأيك قبل ما تبعت.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  return (
    <main>
      <p>الزيارة كانت إيه؟</p>
      <button>حلوة</button>
      <button>عادي</button>
      <button>وحشة</button>
      <button id="send">ابعت</button>
    </main>
  )
}`,
                checks: [
                  { say: R`في الأول «ابعت» مقفول، ومفيش «شكرًا»`, run: R`return !!$('#send') && $('#send').disabled && !/شكر/.test(text())` },
                  { say: R`اختيار «عادي» بيظهر في [[#picked]]، و«ابعت» بيفتح`, run: R`await click($$('button').find(b => b.textContent.trim() === 'عادي')); return !!$('#picked') && text('#picked').includes('عادي') && !!$('#send') && !$('#send').disabled` },
                  { say: R`تغيير الرأي: آخر اختيار بس هو اللي ظاهر`, run: R`await click($$('button').find(b => b.textContent.trim() === 'عادي')); await click($$('button').find(b => b.textContent.trim() === 'وحشة')); return text('#picked').includes('وحشة') && !text('#picked').includes('عادي')` },
                  { say: R`بعد الإرسال: «شكرًا» ومعاها الاختيار، ومفيش زراير`, run: R`await click($$('button').find(b => b.textContent.trim() === 'حلوة')); await click('#send'); return !!$('h3') && /شكر/.test(text('h3')) && text('h3').includes('حلوة') && $$('button').length === 0` },
                  { say: R`«شكرًا» بتقول اللي اخترته انت، مش كلمة ثابتة`, run: R`const b = $$('button').find(x => x.textContent.trim() === 'وحشة'); if (!b || !$('#send')) return false; await click(b); await click('#send'); return !!$('h3') && text('h3').includes('وحشة')` }
                ],
                bad: [
                  { why: "الاختيار اتبدّل بعلامة «اتبعت»، فراح منه", code: R`import { useState } from 'react'
export default function App() {
  const [answer, setAnswer] = useState('')
  if (answer === 'sent') return <h3>شكرًا على رأيك</h3>
  return <main><button onClick={() => setAnswer('حلوة')}>حلوة</button><button onClick={() => setAnswer('عادي')}>عادي</button><button onClick={() => setAnswer('وحشة')}>وحشة</button>{answer ? <p id="picked">اخترت: {answer}</p> : null}<button id="send" disabled={!answer} onClick={() => setAnswer('sent')}>ابعت</button></main>
}` },
                  { why: "«ابعت» مفتوح من الأول", code: R`import { useState } from 'react'
export default function App() {
  const [answer, setAnswer] = useState('')
  const [sent, setSent] = useState(false)
  if (sent) return <h3>شكرًا، رأيك: {answer}</h3>
  return <main><button onClick={() => setAnswer('حلوة')}>حلوة</button><button onClick={() => setAnswer('عادي')}>عادي</button><button onClick={() => setAnswer('وحشة')}>وحشة</button><p id="picked">اخترت: {answer}</p><button id="send" onClick={() => setSent(true)}>ابعت</button></main>
}` },
                  { why: "«حلوة» مكتوبة بإيدك في جملة الشكر", code: R`import { useState } from 'react'

export default function App() {
  const [answer, setAnswer] = useState('')
  const [isSent, setIsSent] = useState(false)

  if (isSent) return <h3>شكرًا، رأيك وصل: حلوة</h3>

  return (
    <main>
      <p>الزيارة كانت إيه؟</p>
      <button onClick={() => setAnswer('حلوة')}>حلوة</button>{' '}
      <button onClick={() => setAnswer('عادي')}>عادي</button>{' '}
      <button onClick={() => setAnswer('وحشة')}>وحشة</button>
      <p id="picked">اخترت: {answer || 'لسه'}</p>
      <button id="send" disabled={answer === ''} onClick={() => setIsSent(true)}>ابعت</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
function Choice({ label, onPick }) {
  return <button onClick={() => onPick(label)}>{label}</button>
}
export default function App() {
  const [answer, setAnswer] = useState(null)
  const [sent, setSent] = useState(false)
  return sent
    ? <h3>شكرًا ({answer})</h3>
    : <main><Choice label="حلوة" onPick={setAnswer} /><Choice label="عادي" onPick={setAnswer} /><Choice label="وحشة" onPick={setAnswer} /><p id="picked">اخترت: {answer ?? 'لسه'}</p><button id="send" disabled={answer === null} onClick={() => setSent(true)}>ابعت</button></main>
}`] },
              sol: R`~~~react 180 App.jsx
import { useState } from 'react'

export default function App() {
  const [answer, setAnswer] = useState('')
  const [isSent, setIsSent] = useState(false)

  if (isSent) return <h3>شكرًا، رأيك وصل: {answer}</h3>

  return (
    <main>
      <p>الزيارة كانت إيه؟</p>
      <button onClick={() => setAnswer('حلوة')}>حلوة</button>{' '}
      <button onClick={() => setAnswer('عادي')}>عادي</button>{' '}
      <button onClick={() => setAnswer('وحشة')}>وحشة</button>
      <p id="picked">اخترت: {answer || 'لسه'}</p>
      <button id="send" disabled={answer === ''} onClick={() => setIsSent(true)}>ابعت</button>
    </main>
  )
}
~~~

- سؤالين مختلفين، فـ state لكل واحد: «اختار إيه؟» و«بعت ولا لسه؟». اللي بيحشرهم في واحدة بيضيّع الاختيار لحظة الإرسال.
- «ابعت مفتوح ولا لأ» **مش** state تالتة: بيتحسب من [[answer]].
- الـ [[if]] بعد الاتنين [[useState]]، مش قبلهم. ليه الترتيب ده مهم؟ درس «قواعد الـ hooks».` }
          ],
          sol: R`بعد دوستين الرقم 3. غيّرت الكلام وحفظت: الكلام اتغير والرقم **فضل 3**. ده Fast Refresh: Vite بيبدّل كود الـ component ويسيب الـ state. وغيّرت البداية لـ 50: الرقم بقى **50** على طول، لأن Fast Refresh بيعتبر تغيير سطر الـ [[useState]] ذاكرة جديدة فبيبدأ من الأول.

دي ميزة للتطوير بس. في الموقع المنشور القيمة الابتدائية بتتقري مرة، في أول رسمة.`,
          ref: [{ t: "React: State: A Component's Memory", url: "https://react.dev/learn/state-a-components-memory" }, { t: "React: useState", url: "https://react.dev/reference/react/useState" }]
        },
        {
          cmd: "setState",
          title: "قواعد دالة الـ set: قيمة ولا دالة، وإمتى بترسم وإمتى لأ",
          learn: R`إمتى تبعت لدالة الـ set قيمة وإمتى تبعتلها دالة، وليه نفس القيمة مبترسمش، وليه React بتنادي كودك مرتين في التطوير، وإزاي تحط دالة في الـ state من غير ما تتنادى.`,
          out: R`زرار «حجز عيلة» بيزوّد ٣ فعلًا، وقايمة أسامي مبتتكررش.`,
          pre: [{ to: "react/useState", why: R`[[setCurrent]] والرسمة اللي بعدها` }, { to: "js/array destructuring و spread", why: R`[[ [...list, item] ]] بيعمل array جديدة` }],
          desc: R`دالة الـ set (زي [[setCount]]) بتاخد حاجة من اتنين: القيمة الجديدة، أو دالة بتحسبها من آخر قيمة. اسمها في الوثائق setState مهما سميتها. هنا هتشوف الفرق بينهم، والقواعد اللي بتفسّر أغلب «ليه الشاشة متغيرتش؟» و«ليه اتكررت مرتين؟».`,
          example: R`import { useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(0)

  function handleFamily() {
    setWaiting(n => n + 1)
    setWaiting(n => n + 1)
    setWaiting(n => n + 1)
  }

  return <button onClick={handleFamily}>حجز عيلة: {waiting}</button>
}`,
          try: R`في [[react-lab]]، حط [[console.log('رسمة', waiting)]] قبل الـ [[return]] ودوس مرة. كام رسمة حصلت للتلات نداءات؟ (السطر بيطلع مرتين ورا بعض بسبب [[<StrictMode>]]، احسبهم رسمة واحدة.) وبعدين بدّل التلاتة بـ [[setWaiting(waiting + 1)]] ودوس.`,
          flag: "script",
          deep: {
            why: R`أغلب مشاكل الـ state مش في [[useState]] نفسها، في توقّع غلط لدالة الـ set: إنها بتغيّر المتغير حالًا، أو إنها بترسم كل مرة.`,
            how: R`الـ set بتحط طلب في طابور. بعد ما كل دوال الحدث تخلص، React بتنادي الـ component مرة، و [[useState]] بتمشي على الطابور بالترتيب: القيمة بتستبدل، والدالة بتاخد آخر نتيجة وترجّع اللي بعدها. والناتج الأخير بس هو اللي بيوصل للشاشة، فالخطوات اللي في النص محدش بيشوفها.`,
            when: R`ابعت دالة لما الجديد محسوب من القديم **و** ممكن يحصل أكتر من تغيير في نفس الضغطة. غير كده الاتنين نفس النتيجة، والوثائق بتقول لو حابب توحّد وتكتب الدالة على طول مفيش ضرر.`,
            mistakes: R`تقرا الـ state بعد الـ set في نفس الدالة (قسم ٢). وتعدّل القديم جوه الـ updater (قسم ٤). وتكتب [[useState(makeSlots())]] فتتحسب كل رسمة وتترمي (قسم ٣). وتحط دالة في الـ state من غير [[() =>]] (قسم ٥).`
          },
          teach: R`## المشكلة: زوّد ٣، فزاد ١

عيلة من ٣ أفراد جت مع بعض. المبرمج نادى [[setWaiting]] تلات مرات. **توقّع** قبل ما تدوس: الرقم هيبقى كام؟

~~~react 100 دوس مرة App.jsx
import { useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(0)

  function handleFamily() {
    setWaiting(waiting + 1)
    setWaiting(waiting + 1)
    setWaiting(waiting + 1)
    console.log('بعد التلاتة، waiting =', waiting)
    setTimeout(() => console.log('بعد ثانيتين، waiting =', waiting), 2000)
  }

  return <button onClick={handleFamily}>حجز عيلة: {waiting}</button>
}
~~~

~~~text الـ Console
بعد التلاتة، waiting = 0
بعد ثانيتين، waiting = 0
~~~

الشاشة 1، والمتغير لسه 0. [[waiting]] ثابت طول الرسمة دي، فالتلات سطور كلهم [[setWaiting(0 + 1)]]: «خلّيها 1»، «خلّيها 1»، «خلّيها 1».

والسطر التاني من الـ Console أغرب: بعد ثانيتين الشاشة قدامك 1، والدالة لسه بتقول 0. كل رسمة ليها **صورة** (snapshot) من الـ state، والدالة اللي اتعملت فيها بتفضل شايفة الصورة دي مهما اتأخرت.

---

## ١. قيمة، ولا دالة بتحسبها

ابعت **دالة**، و React هتناديها بآخر قيمة في الطابور. اسمها **updater**:

~~~react 100 دوس مرة App.jsx
import { useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(0)

  function handleFamily() {
    setWaiting(n => n + 1)
    setWaiting(n => n + 1)
    setWaiting(n => n + 1)
  }

  return <button onClick={handleFamily}>حجز عيلة: {waiting}</button>
}
~~~

| الطلب | آخر قيمة | بعده |
|---|---|---|
| [[n => n + 1]] | 0 | 1 |
| [[n => n + 1]] | 1 | 2 |
| [[n => n + 1]] | 2 | 3 |

[[n]] اسم من عندك. ومش لازم تكتبها كده كل مرة: بين دوسة ودوسة React بترسم، فـ [[setWaiting(waiting + 1)]] لوحدها سليمة. الفرق بيبان لما يحصل كذا تغيير في نفس الدالة. (وهنا [[setWaiting(waiting + 3)]] أبسط من الاتنين.)

---

## ٢. أربع قواعد بيفسّروا أغلب المفاجآت

**١) القيمة الجديدة للرسمة الجاية.** لو محتاجها دلوقتي، حطها في متغير الأول:

~~~jsx
const next = number + 1
setNumber(next)
setMessage('رقمك ' + next)
~~~

**٢) الشاشة بتتحدّث بعد ما كل دوال الحدث تخلص:** دالتك، ودالة الأب لو سمع نفس الضغطة. كذا set في نفس الضغطة = رسمة واحدة، فالمستخدم مش بيشوف نص تغيير.

**٣) نفس القيمة = مفيش رسمة.** دوس «كشف»، وبعدها «تنضيف» ٣ مرات:

~~~react 130 بص على الـ Console App.jsx
import { useState } from 'react'

export default function App() {
  const [service, setService] = useState('كشف')
  console.log('رسمة:', service)

  function choose(name) {
    console.log('دوسة على', name)
    setService(name)
  }

  return (
    <main>
      <p>اخترت: {service}</p>
      <button onClick={() => choose('كشف')}>كشف</button>{' '}
      <button onClick={() => choose('تنضيف')}>تنضيف</button>
    </main>
  )
}
~~~

~~~text الـ Console
رسمة: كشف
دوسة على كشف
دوسة على تنضيف
رسمة: تنضيف
دوسة على تنضيف
رسمة: تنضيف
دوسة على تنضيف
~~~

دوسة «كشف» مرسمتش، لأنه مختار أصلًا. React بتقارن القديم بالجديد بـ [[Object.is]] (زي [[===]] تقريبًا)، ولو هما هما بتتجاهل الطلب. وفيه نداء زيادة بعد التانية: الوثائق بتقول إن React ساعات تنادي الـ component مرة تتأكد وترمي الناتج، من غير ما توصل لأولاده. المهم إن الصفحة متلمستش.

احفظ القاعدة دي: هي السبب في إن [[push]] على array في الـ state مبيغيّرش الشاشة. درس «immutable updates» مبني عليها.

**٤) الدالة نفسها ثابتة.** [[setService]] في كل الرسمات نفس الدالة بالظبط، فتقدر تبعتها لأي حد من غير قلق.

---

## ٣. القيمة الابتدائية التقيلة

جدول مواعيد بيتحسب مرة في الأول. الاتنين دول شكلهم واحد. دوس على كل زرار مرتين:

~~~react 110 بص على الـ Console App.jsx
import { useState } from 'react'

function makeSlots(label) {
  console.log('بنحسب المواعيد:', label)
  return ['9:00', '9:20', '9:40']
}

function Called() {
  const [slots] = useState(makeSlots('بالقوسين'))
  const [clicks, setClicks] = useState(0)
  return <button onClick={() => setClicks(clicks + 1)}>{slots.length} مواعيد، {clicks}</button>
}

function Passed() {
  const [slots] = useState(() => makeSlots('دالة'))
  const [clicks, setClicks] = useState(0)
  return <button onClick={() => setClicks(clicks + 1)}>{slots.length} مواعيد، {clicks}</button>
}

export default function App() {
  return <main><Called /> <Passed /></main>
}
~~~

[[useState(makeSlots(...))]] بتنادي الدالة **كل رسمة**، و React بترمي الناتج بعد أول مرة. و [[useState(() => makeSlots(...))]] بتبعت الدالة نفسها (اسمها **initializer**)، و React بتناديها في البداية بس. لو مش محتاجة arguments ابعتها باسمها: [[useState(makeSlots)]].

---

## ٤. الدالة بتتنادى مرتين

(في الوثائق: My initializer or updater function runs twice). في [[react-lab]] كل ده بيحصل مرتين: الـ component، والـ initializer، والـ updater. السبب [[<StrictMode>]]، وده **مقصود**: دالة سليمة بتدّي نفس الناتج مهما اتنادت، والدالة اللي بتعدّل في حاجة برّاها بتتكشف. الصندوق ده شغال جوه [[<StrictMode>]] زي [[react-lab]]. دوس ٣ مرات:

~~~react 100 strict كام «كريم»؟ App.jsx
import { useState } from 'react'

export default function App() {
  const [names, setNames] = useState(['سلمى'])

  function handleAdd() {
    setNames(list => {
      list.push('كريم')          // غلط: بيعدّل الـ array القديمة
      return [...list]
    })
  }

  return <button onClick={handleAdd}>{names.join('، ')}</button>
}
~~~

~~~text على الزرار بعد كل دوسة
سلمى، كريم
سلمى، كريم، كريم، كريم
سلمى، كريم، كريم، كريم، كريم، كريم
~~~

أول دوسة شكلها سليم، ومن التانية بيزيد اتنين. النداء الأول زوّد «كريم» في الـ array القديمة، والتاني لقاه فيها وزوّد واحد كمان. التصليح إن الـ updater **يحسب ويرجّع** من غير ما يلمس اللي جاله:

~~~jsx
setNames(list => [...list, 'كريم'])
~~~

تشيل [[<StrictMode>]] وخلاص؟ لأ: في الإنتاج النداء مرة واحدة فعلًا، بس الغلطة فاضلة ومستنية. ودالة الضغطة نفسها بتتنادى مرة واحدة في الحالتين، فالحاجات اللي بتأثر برّه (إرسال، أو رقم جديد) مكانها هناك، مش جوه الـ updater.

---

## ٥. عايز أحفظ دالة في الـ state، و React بتناديها

(في الوثائق: I'm trying to set state to a function, but it gets called instead). عايز تحفظ **دالة** في الـ state: طريقة عرض السعر. **توقّع** اللي هيحصل:

~~~react 170 crash App.jsx
import { useState } from 'react'

const inPounds = price => price + ' جنيه'

export default function App() {
  const [format, setFormat] = useState(inPounds)
  return <p>{format(300)}</p>
}
~~~

~~~text الـ Console
TypeError: format is not a function
~~~

أي دالة تبعتها لـ [[useState]] بتتحسب initializer، فـ React نادت [[inPounds()]] وحفظت **الناتج**: النص [["undefined جنيه"]]. ونفس الحاجة مع [[setFormat(inDollars)]]: هتتحسب updater. لفّها في دالة بترجّعها:

~~~jsx
const [format, setFormat] = useState(() => inPounds)
setFormat(() => inDollars)
~~~

ده نادر. الأغلب تحفظ اسم ([['pounds']]) وتختار الدالة وقت الرسم.

---

## الخلاصة

| عايز | تكتب |
|---|---|
| قيمة جديدة | [[setX(5)]] |
| محسوبة من القديم، وكذا مرة في نفس الدالة | [[setX(n => n + 1)]] |
| القيمة الجديدة دلوقتي | [[const next = …]] وبعدها [[setX(next)]] |
| بداية حسابها تقيل | [[useState(() => makeSlots())]] |
| دالة جوه الـ state | [[useState(() => fn)]] و [[setX(() => fn)]] |

---

## للرجوع: واجهة [[useState]] كاملة

### [[useState(initialState)]]

- **بتاخد** أي قيمة، أو دالة من غير arguments بترجّع القيمة (initializer). وبتتجاهلها بعد أول رسمة.
- **بترجّع** array من اتنين بالظبط: القيمة الحالية، ودالة الـ set.
- مكانها أول الـ component أو أول hook من عندك.

### دوال الـ set

- **بتاخد** القيمة الجديدة، أو updater بياخد آخر قيمة ويرجّع اللي بعدها. **ومبترجّعش** حاجة.
- مناداتها **وقت الرسم** مسموحة في حالة ضيقة: لنفس الـ component، وجوه شرط بيقفل نفسه. من غير الشرط بتلف للأبد، والدرس الجاي بيوريك الرسالة.
- لو محتاج الشاشة تتحدّث في نص الدالة (نادر، زي scroll لعنصر لسه متضاف)، فيه [[flushSync]] في [[react-dom]].`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`الـ component اللي بيملك العدد.`,
            R`عدد المستنيين، وبيبدأ 0.`,
            R`ضغطة واحدة بتضيف ٣.`,
            R`«خد آخر قيمة وزوّد 1»: من 0 لـ 1.`,
            R`آخر قيمة في الطابور 1، فبتبقى 2.`,
            R`آخر قيمة 2، فالنتيجة النهائية 3.`,
            R`قفلة الدالة. دلوقتي React ترسم مرة واحدة.`,
            R`الرقم من الـ state، والدالة باسمها.`,
            R`قفلة [[App]].`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** [[number]] بيبدأ 0. ٣ دوال، كل واحدة بتتداس لوحدها من الأول. اكتب الرقم بعد كل واحدة، واللي [[c]] هتطبعه. (من قسم ١ و ٢)

~~~jsx
function a() { setNumber(number + 5); setNumber(n => n + 1) }
function b() { setNumber(n => n + 1); setNumber(number + 5) }
function c() { setNumber(42); setNumber(n => n * 2); console.log(number) }
~~~`,
              done: R`٣ أرقام وسطر، ولكل واحد جدول طابور صغير.`,
              sol: R`~~~react 120 جرّب كل واحدة (والتصفير بينهم) App.jsx
import { useState } from 'react'

export default function App() {
  const [number, setNumber] = useState(0)

  function a() { setNumber(number + 5); setNumber(n => n + 1) }
  function b() { setNumber(n => n + 1); setNumber(number + 5) }
  function c() { setNumber(42); setNumber(n => n * 2); console.log(number) }

  return (
    <main>
      <h3>{number}</h3>
      <button onClick={a}>a</button> <button onClick={b}>b</button> <button onClick={c}>c</button>{' '}
      <button onClick={() => setNumber(0)}>صفّر</button>
    </main>
  )
}
~~~

~~~text الناتج
a: 6     «خلّيها 5»، وبعدها 5 + 1
b: 5     0 + 1 = 1، وبعدها «خلّيها 5» مسحت اللي قبلها
c: 84    «خلّيها 42»، وبعدها 42 × 2. والـ Console: 0
~~~

- القيمة **بتستبدل**، والدالة **بتبني على اللي قبلها**. الترتيب هو الفرق بين a و b.
- [[c]] طبعت 0: المتغير بتاع الرسمة دي، والـ 84 للرسمة الجاية.` },
            { lvl: "تطبيق", t: R`**صلّح:** زرار «حجز عيلة» المفروض يضيف عدد الأفراد اللي في [[size]]، وبيضيف 1 بس. خلّيه يناديها جوه الـ loop زي ما هي ويطلع صح. (من قسم ١)`,
              done: R`دوستين: 8. وزرار «حجز فردي» لسه بيزوّد واحد.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

const size = 4

export default function App() {
  const [waiting, setWaiting] = useState(0)

  function handleOne() {
    setWaiting(waiting + 1)
  }

  function handleFamily() {
    for (let i = 0; i < size; i++) {
      handleOne()
    }
  }

  return (
    <main>
      <h3>{waiting}</h3>
      <button id="one" onClick={handleOne}>حجز فردي</button>{' '}
      <button id="family" onClick={handleFamily}>حجز عيلة</button>
    </main>
  )
}`,
                checks: [
                  { say: R`حجز فردي: [[1]]`, run: R`await click('#one'); return text('h3') === '1'` },
                  { say: R`حجز عيلة: [[4]]، ومرة تانية [[8]]`, run: R`await click('#family'); if (text('h3') !== '4') return false; await click('#family'); return text('h3') === '8'` },
                  { say: R`فردي بعد العيلة: [[5]]`, run: R`await click('#family'); await click('#one'); return text('h3') === '5'` },
                  { say: R`عدد العيلة جاي من [[size]]، مش 4 مكتوبة بإيدك`, run: R`return src.split('size').length > 2` }
                ],
                bad: [
                  { why: "الـ loop اتشال ومعاه الرقم اتكتب مكان الزيادة", code: R`import { useState } from 'react'
const size = 4
export default function App() {
  const [waiting, setWaiting] = useState(0)
  return <main><h3>{waiting}</h3><button id="one" onClick={() => setWaiting(waiting + 1)}>حجز فردي</button><button id="family" onClick={() => setWaiting(size)}>حجز عيلة</button></main>
}` },
                  { why: "الـ updater مكتوب بس بيقرا المتغير بتاع الرسمة", code: R`import { useState } from 'react'
const size = 4
export default function App() {
  const [waiting, setWaiting] = useState(0)
  function handleOne() { setWaiting(() => waiting + 1) }
  function handleFamily() { for (let i = 0; i < size; i++) handleOne() }
  return <main><h3>{waiting}</h3><button id="one" onClick={handleOne}>حجز فردي</button><button id="family" onClick={handleFamily}>حجز عيلة</button></main>
}` },
                  { why: "4 مكتوبة بإيدك، و size محدش بيقراها", code: R`import { useState } from 'react'

const size = 4

export default function App() {
  const [waiting, setWaiting] = useState(0)

  function handleOne() {
    setWaiting(n => n + 1)
  }

  function handleFamily() {
    for (let i = 0; i < 4; i++) {
      handleOne()
    }
  }

  return (
    <main>
      <h3>{waiting}</h3>
      <button id="one" onClick={handleOne}>حجز فردي</button>{' '}
      <button id="family" onClick={handleFamily}>حجز عيلة</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
const size = 4
export default function App() {
  const [waiting, setWaiting] = useState(0)
  function add(count) { setWaiting(waiting + count) }
  return <main><h3>{waiting}</h3><button id="one" onClick={() => add(1)}>حجز فردي</button><button id="family" onClick={() => add(size)}>حجز عيلة</button></main>
}`] },
              sol: R`~~~react 150 App.jsx
import { useState } from 'react'

const size = 4

export default function App() {
  const [waiting, setWaiting] = useState(0)

  function handleOne() {
    setWaiting(n => n + 1)
  }

  function handleFamily() {
    for (let i = 0; i < size; i++) {
      handleOne()
    }
  }

  return (
    <main>
      <h3>{waiting}</h3>
      <button id="one" onClick={handleOne}>حجز فردي</button>{' '}
      <button id="family" onClick={handleFamily}>حجز عيلة</button>
    </main>
  )
}
~~~

- تغيير كلمة واحدة. [[handleOne]] بقت سليمة مهما اتنادت كام مرة في نفس الضغطة.
- حل تاني سليم: [[setWaiting(waiting + size)]] مرة واحدة، من غير loop.
- **الغلطة اللي شكلها صح:** [[setWaiting(() => waiting + 1)]]. دي دالة، بس مبتاخدش [[n]] وبتقرا [[waiting]] القديم، فلسه بتزوّد 1.` },
            { lvl: "تطبيق", t: R`**صلّح الرسالة:** لما تحجز، الرقم بيزيد بس الرسالة بتقول الرقم القديم. (من قاعدة ١ في قسم ٢)`,
              done: R`أول حجز: آخر رقم 28، والرسالة «رقمك 28».`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [last, setLast] = useState(27)
  const [message, setMessage] = useState('')

  function handleBook() {
    setLast(last + 1)
    setMessage('اتحجز. رقمك ' + last)
  }

  return (
    <main>
      <h3>آخر رقم: {last}</h3>
      <button onClick={handleBook}>احجز</button>
      <p>{message}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`قبل أي حجز: 27، ومفيش رسالة`, run: R`return text('h3').includes('27') && !text().includes('رقمك')` },
                  { say: R`أول حجز: [[28]] في المكانين`, run: R`await click('button'); return text('h3').includes('28') && /رقمك\s*28/.test(text())` },
                  { say: R`تاني حجز: [[29]] في المكانين`, run: R`await click('button'); await click('button'); return text('h3').includes('29') && /رقمك\s*29/.test(text())` }
                ],
                bad: [
                  { why: "سطرين الـ set اتبدّلوا مكان بعض", code: R`import { useState } from 'react'
export default function App() {
  const [last, setLast] = useState(27)
  const [message, setMessage] = useState('')
  function handleBook() {
    setMessage('اتحجز. رقمك ' + last)
    setLast(last + 1)
  }
  return <main><h3>آخر رقم: {last}</h3><button onClick={handleBook}>احجز</button><p>{message}</p></main>
}` },
                  { why: "الرسالة بقت ظاهرة قبل أي حجز", code: R`import { useState } from 'react'
export default function App() {
  const [last, setLast] = useState(27)
  return <main><h3>آخر رقم: {last}</h3><button onClick={() => setLast(last + 1)}>احجز</button><p>اتحجز. رقمك {last}</p></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [booked, setBooked] = useState(null)
  return <main><h3>آخر رقم: {booked ?? 27}</h3><button onClick={() => setBooked((booked ?? 27) + 1)}>احجز</button>{booked === null ? null : <p>اتحجز. رقمك {booked}</p>}</main>
}`] },
              sol: R`~~~react 150 App.jsx
import { useState } from 'react'

export default function App() {
  const [last, setLast] = useState(27)
  const [message, setMessage] = useState('')

  function handleBook() {
    const next = last + 1
    setLast(next)
    setMessage('اتحجز. رقمك ' + next)
  }

  return (
    <main>
      <h3>آخر رقم: {last}</h3>
      <button onClick={handleBook}>احجز</button>
      <p>{message}</p>
    </main>
  )
}
~~~

- [[next]] متغير عادي جوه الدالة. محتاجه في الضغطة دي بس، فمش state.
- **الغلطة الشائعة:** تبدّل السطرين. الترتيب مش السبب: [[last]] ثابت طول الرسمة، قبل الـ set وبعدها.` },
            { lvl: "تطبيق", t: R`**وفّر الحساب:** كل ضغطة بتعيد حساب جدول اليوم وترميه. اقرا الـ Console، وخلّيه يتحسب مرة واحدة. (من قسم ٣)`,
              done: R`المواعيد بتبدأ 24، وبعد ٣ ضغطات 21، وسطر «بنبني اليوم» لسه واحد.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useState } from 'react'

function buildDay() {
  console.log('بنبني اليوم')
  const slots = []
  for (let i = 0; i < 24; i++) slots.push(9 * 60 + i * 20)
  return slots
}

export default function App() {
  const [slots, setSlots] = useState(buildDay())
  return (
    <main>
      <p>مواعيد فاضية: {slots.length}</p>
      <button onClick={() => setSlots(slots.slice(1))}>احجز أول ميعاد</button>
    </main>
  )
}`,
                checks: [
                  { say: R`بيبدأ بـ 24 ميعاد`, run: R`return /24/.test(text('p'))` },
                  { say: R`بعد ٣ ضغطات: 21`, run: R`for (let i = 0; i < 3; i++) await click('button'); return /21/.test(text('p'))` },
                  { say: R`و«بنبني اليوم» مبتتطبعش تاني مع الضغطات`, run: R`const n = () => logs().filter(l => l.includes('بنبني اليوم')).length, first = n(); for (let i = 0; i < 3; i++) await click('button'); return /21/.test(text('p')) && first > 0 && n() === first` }
                ],
                bad: [
                  { why: "دالة بترجّع الدالة: اللي اتحفظ buildDay نفسها مش الجدول", code: R`import { useState } from 'react'
function buildDay() {
  console.log('بنبني اليوم')
  const slots = []
  for (let i = 0; i < 24; i++) slots.push(9 * 60 + i * 20)
  return slots
}
export default function App() {
  const [slots, setSlots] = useState(() => buildDay)
  return <main><p>مواعيد فاضية: {slots.length}</p><button onClick={() => setSlots(slots.slice(1))}>احجز أول ميعاد</button></main>
}` },
                  { why: "الحساب اتنقل لمتغير، ولسه بيحصل كل رسمة", code: R`import { useState } from 'react'
function buildDay() {
  console.log('بنبني اليوم')
  const slots = []
  for (let i = 0; i < 24; i++) slots.push(9 * 60 + i * 20)
  return slots
}
export default function App() {
  const day = buildDay()
  const [slots, setSlots] = useState(day)
  return <main><p>مواعيد فاضية: {slots.length}</p><button onClick={() => setSlots(slots.slice(1))}>احجز أول ميعاد</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
function buildDay() {
  console.log('بنبني اليوم')
  const slots = []
  for (let i = 0; i < 24; i++) slots.push(9 * 60 + i * 20)
  return slots
}
export default function App() {
  const [slots, setSlots] = useState(() => {
    return buildDay()
  })
  return <main><p>مواعيد فاضية: {slots.length}</p><button onClick={() => setSlots(list => list.slice(1))}>احجز أول ميعاد</button></main>
}`] },
              sol: R`~~~react 130 App.jsx
import { useState } from 'react'

function buildDay() {
  console.log('بنبني اليوم')
  const slots = []
  for (let i = 0; i < 24; i++) slots.push(9 * 60 + i * 20)
  return slots
}

export default function App() {
  const [slots, setSlots] = useState(buildDay)
  return (
    <main>
      <p>مواعيد فاضية: {slots.length}</p>
      <button onClick={() => setSlots(slots.slice(1))}>احجز أول ميعاد</button>
    </main>
  )
}
~~~

- الفرق قوسين: [[buildDay()]] ناتج، و [[buildDay]] الدالة.
- **الغلطة العكسية:** [[useState(() => buildDay)]]. دي بتحفظ الدالة نفسها في الـ state، و [[slots.length]] بتطلع 0 (عدد الـ parameters بتاعتها).
- لو جربتها في [[react-lab]] هتلاقي السطر مرتين في الأول، وده [[StrictMode]] (قسم ٤). الاختبار الحقيقي إنه **مبيتكررش** مع الضغطات.` },
            { lvl: "تحدي", t: R`**نضّف الـ updater:** الصندوق ده شغال بـ StrictMode. كل ضغطة المفروض تزوّد اسم ورقم جديد، والأسامي بتتكرر والأرقام بتنط. صلّحه من غير ما تشيل الـ updater. (من قسم ٤)`,
              done: R`٣ ضغطات: «#1 #2 #3»، ومفيش تكرار ولا رقم ناقص.`,
              work: { react: true, strict: true, h: 120, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [tickets, setTickets] = useState([])
  const [last, setLast] = useState(0)

  function handleAdd() {
    setTickets(list => {
      list.push('#' + (list.length + 1))
      return [...list]
    })
    setLast(last + 1)
  }

  return (
    <main>
      <p>{tickets.join(' ')}</p>
      <button onClick={handleAdd}>تذكرة جديدة ({last})</button>
    </main>
  )
}`,
                checks: [
                  { say: R`أول ضغطة: [[#1]]، والعدد 1`, run: R`await click('button'); return text('p') === '#1' && text('button').includes('1')` },
                  { say: R`٣ ضغطات: [[#1 #2 #3]]`, run: R`for (let i = 0; i < 3; i++) await click('button'); return text('p') === '#1 #2 #3' && text('button').includes('3')` },
                  { say: R`نسخة تانية بتبدأ من [[#1]] لوحدها، والأولى زي ما هي`, run: R`await click('button'); await click('button'); const o = await render('App'), box = o.closest('main') || o; await click(box.querySelector('button')); return text(box.querySelector('p')) === '#1' && text('p') === '#1 #2'` }
                ],
                bad: [
                  { why: "نفس الـ array راجعة: الشاشة بتتأخر وتتكرر", code: R`import { useState } from 'react'
export default function App() {
  const [tickets, setTickets] = useState([])
  const [last, setLast] = useState(0)
  function handleAdd() {
    setTickets(list => { list.push('#' + (list.length + 1)); return list })
    setLast(last + 1)
  }
  return <main><p>{tickets.join(' ')}</p><button onClick={handleAdd}>تذكرة جديدة ({last})</button></main>
}` },
                  { why: "عداد برّه بيزيد جوه الـ updater، فبينط", code: R`import { useState } from 'react'
let id = 0
export default function App() {
  const [tickets, setTickets] = useState([])
  const [last, setLast] = useState(0)
  function handleAdd() {
    setTickets(list => { id += 1; return [...list, '#' + id] })
    setLast(last + 1)
  }
  return <main><p>{tickets.join(' ')}</p><button onClick={handleAdd}>تذكرة جديدة ({last})</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [tickets, setTickets] = useState([])
  function handleAdd() {
    const next = '#' + (tickets.length + 1)
    setTickets(list => {
      const copy = list.slice()
      copy.push(next)
      return copy
    })
  }
  return <main><p>{tickets.join(' ')}</p><button onClick={handleAdd}>تذكرة جديدة ({tickets.length})</button></main>
}`] },
              sol: R`~~~react 120 strict App.jsx
import { useState } from 'react'

export default function App() {
  const [tickets, setTickets] = useState([])
  const [last, setLast] = useState(0)

  function handleAdd() {
    setTickets(list => [...list, '#' + (list.length + 1)])
    setLast(last + 1)
  }

  return (
    <main>
      <p>{tickets.join(' ')}</p>
      <button onClick={handleAdd}>تذكرة جديدة ({last})</button>
    </main>
  )
}
~~~

- الـ updater دلوقتي بيقرا [[list]] ويرجّع array جديدة. نادّيه مرة أو عشرة، نفس الناتج.
- [[push]] مش ممنوعة في الدنيا كلها: على نسخة **انت لسه عاملها** ([[const copy = [...list] ]]) سليمة.
- **الغلطة التانية:** عداد برّه الـ component بيزيد جوه الـ updater. في التطوير الأرقام بتنط (طلعت [[#1 #4 #6]]). لو محتاج رقم فريد، اعمله في دالة الضغطة نفسها: دي بتتنادى مرة واحدة.` }
          ],
          sol: R`رسمة واحدة بـ [[waiting = 3]]، مش تلاتة: React استنت الدالة تخلص، ومشيت على الطابور، ورسمت. وبعد التبديل دوسة واحدة بتزوّد 1 بس، وبرضه رسمة واحدة.`,
          ref: [{ t: "React: useState", url: "https://react.dev/reference/react/useState" }, { t: "React: StrictMode", url: "https://react.dev/reference/react/StrictMode" }]
        },
        {
          cmd: "events",
          title: "اتعامل مع الضغط والكتابة وإرسال الفورم",
          learn: R`توصّل دالة بأي event من غير ما تتنادى وقت الرسم، وتفهم «Too many re-renders» وتلاقي السطر، وتاخد اللي المستخدم كتبه، وتستقبل إرسال فورم من غير ما الصفحة تعيد تحميل.`,
          out: R`فورم حجز بيبعت بالزرار وبـ Enter، وبيبلّغ الأب بالاسم نضيف.`,
          pre: [{ to: "react/setState", why: R`الـ set بيطلب رسمة، وده سبب اللفة اللي هتشوفها` }, { to: "react/props", why: R`دالة كـ prop، والأنواع` }],
          desc: R`الـ event حاجة حصلت: ضغطة، أو حرف اتكتب، أو فورم اتبعت. في React بتكتب دالة وتبعتها في prop اسمها [[onClick]] أو [[onChange]] أو [[onSubmit]]، و React بتناديها لما الحاجة تحصل، ومعاها object فيه التفاصيل. الدالة دي اسمها event handler، وهي المكان الطبيعي لأي تغيير.`,
          example: R`import { useState, type SubmitEvent } from 'react'

export default function BookingForm({ onBook }: { onBook: (name: string) => void }) {
  const [name, setName] = useState('')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onBook(name.trim())
    setName('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">احجز</button>
      <button type="button" onClick={() => setName('')}>فضّي</button>
    </form>
  )
}`,
          try: R`في صندوق قسم ٣: امسح [[type="button"]] من «فضّي» ودوسه، وشوف الـ Console. رجّعها، وامسح [[e.preventDefault()]] واكتب اسم ودوس Enter. إيه اللي حصل للصفحة؟`,
          flag: "script",
          deep: {
            why: R`الشاشة لازم ترد على اللي بيستخدمها. ولو كل زرار فيه تفاصيل اللي بيحصل بعده، مش هتعرف تستخدمه في مكان تاني. فالعنصر بيقول «حصل كذا»، والأب بيقرر.`,
            how: R`الـ handler متعرّف جوه الـ component، فبيشوف الـ props والـ state بتوع الرسمة اللي اتعمل فيها. و React بتبعتله event object بنفس خانات event المتصفح. وبعد ما كل دوال الحدث تخلص، React بتشوف طلبات الـ set اللي اتجمعت وترسم مرة واحدة بالقيم الجديدة.`,
            when: R`أي حاجة بتحصل **بسبب** المستخدم: حفظ، أو إرسال، أو تغيير state. الرسم نفسه ميعملش ولا واحدة من دول.`,
            mistakes: R`[[onClick={fn()}]] بدل [[onClick={fn}]] (قسم ١). و [[onClick]] على زرار الإرسال بدل [[onSubmit]] على الفورم: بيشتغل قبل ما المتصفح يراجع [[required]]، فالخانة الفاضية بتتحجز (قسم ٣). و [[<div onClick>]] بدل [[<button>]]: مبيتوصلّوش بالكيبورد ولا بيتقري كزرار.`
          },
          teach: R`## المشكلة: الصفحة وقعت قبل ما تدوس

زرار بيلغي حجز كريم. الدالة سليمة، والاسم صح، والصفحة مش بتفتح أصلًا:

~~~react 170 crash اقرا الرسالة App.jsx
import { useState } from 'react'

export default function App() {
  const [names, setNames] = useState(['سلمى', 'كريم'])

  function handleCancel(name) {
    setNames(names.filter(n => n !== name))
  }

  return (
    <main>
      <p>{names.join('، ')}</p>
      <button onClick={handleCancel('كريم')}>الغي كريم</button>
    </main>
  )
}
~~~

صلّحها بـ «عدّل وجرّب»: [[onClick={() => handleCancel('كريم')}]]. زوّدت [[() =>]] بس، والصفحة رجعت. تعالى نشوف ليه.

---

## ١. ابعت الدالة، متنادهاش

[[onClick]] مستنية **دالة** تفتكرها لبعدين. والقوسين [[( )]] بعد اسم الدالة معناهم «نفّذها دلوقتي»، ودلوقتي هو وقت الرسم:

| اللي كتبته | بيحصل إيه |
|---|---|
| [[onClick={handleNext}]] | الدالة بتتحفظ، وتتنادى مع كل ضغطة |
| [[onClick={() => handleCancel(id)}]] | نفس الحاجة، ولما محتاج تبعت argument |
| [[onClick={handleNext()}]] | بتتنادى **وقت الرسم**، والضغطة مبتعملش حاجة |
| [[onClick={() => handleNext}]] | الضغطة بتجيب الدالة ومبتنفّذهاش. صمت تام |

وبتكتب الدالة فوق باسم، أو جوه الـ JSX لو سطر واحد. الاتنين زي بعض.

### Too many re-renders

~~~text الـ Console
Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.
An error occurred in the <App> component.
~~~

الرسمة نادت [[handleCancel]]، وهي نادت [[setNames]]، وده بيطلب رسمة، والرسمة الجديدة بتنادي [[handleCancel]] تاني. React بتقف بعد كام لفة وتوقّع الصفحة.

**تلاقي السطر إزاي؟** الرسالة التانية بتقول اسم الـ component. وثائق React بتقولك افتح السهم جنب الرسالة ودوّر في الـ stack على الـ set؛ في تجربتنا (React 19.3.1 و Vite 8.4.6) الـ stack كان كله من جوه React ومفيهوش سطرنا. الأسرع [[npm run lint]]:

### القاعدة [[set-state-in-render]]

~~~text npm run lint
  13:24  error  Error: Cannot call setState during render

Calling setState during render may trigger an infinite loop.

> 13 |       <button onClick={handleCancel('كريم')}>الغي كريم</button>
     |                        ^^^^^^^^^^^^ Found setState() in render

  react-hooks/set-state-in-render
~~~

دخلت جوه [[handleCancel]] ولقت الـ set. ونفس القاعدة بتمسك الشكل التاني للغلطة: set مكتوبة في جسم الـ component على طول.

~~~jsx
function Bill({ price, count }) {
  const [total, setTotal] = useState(0)
  setTotal(price * count)          // نفس اللفة
  return <p>{total}</p>
}
~~~

ليها تصليحين، والسؤال: **إيه اللي غيّر القيمة؟** لو بتتحسب من اللي عندك، احسبها من غير state: [[const total = price * count]]. ولو بتتغير بسبب المستخدم، انقل الـ set لدالة الضغطة.

---

## ٢. [[onX]] في الأب، و [[handleX]] في الابن

عناصر HTML بتفهم أسامي المتصفح بس ([[onClick]] و [[onChange]]). الـ component بتاعك انت بتسمّي أحداثه، بلغة التطبيق:

~~~react 150 App.jsx
import { useState } from 'react'

function QueueControls({ onCall, onSkip }) {
  return (
    <p>
      <button onClick={onCall}>نادي اللي بعده</button>{' '}
      <button onClick={onSkip}>مجاش، أجّله</button>
    </p>
  )
}

export default function App() {
  const [log, setLog] = useState('لسه محدش اتنادى')
  return (
    <main>
      <p>{log}</p>
      <QueueControls onCall={() => setLog('اتنادى على 28')} onSkip={() => setLog('28 اتأجل')} />
    </main>
  )
}
~~~

[[QueueControls]] ميعرفش إيه اللي هيحصل، بيبلّغ بس. بكرة يشتغل بزرار في الكيبورد بدل ضغطة، والأب مش هيحس. والعادة: الـ prop بتبدأ بـ [[on]]، والدالة اللي بتستقبلها [[handle]].

---

## ٣. اللي اتكتب، والفورم

React بتبعت لكل handler حاجة واحدة: **event object**، والعادة اسمه [[e]].

~~~react 150 اكتب اسم ودوس Enter App.tsx
import { useState, type SubmitEvent } from 'react'

function BookingForm({ onBook }: { onBook: (name: string) => void }) {
  const [name, setName] = useState('')

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    onBook(name.trim())
    setName('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} />{' '}
      <button type="submit">احجز</button>{' '}
      <button type="button" onClick={() => setName('')}>فضّي</button>
    </form>
  )
}

export default function App() {
  return <BookingForm onBook={(name) => console.log('حجز باسم:', JSON.stringify(name))} />
}
~~~

| الحتة | بتعمل إيه |
|---|---|
| [[onChange]] | بتتنادى مع **كل حرف**. [[e.target]] هي الخانة، و [[.value]] اللي مكتوب فيها. اسمها change بس بتشتغل زي حدث [[input]] في المتصفح، مش زي [[change]] اللي بيستنى لما تسيب الخانة |
| [[value={name}]] | الخانة بتعرض الـ state. الاتنين مع بعض بيخلّوا [[setName('')]] يفضّيها |
| [[onSubmit]] على الفورم | بتشتغل بزرار الإرسال **وبـ Enter** جوه الخانة، وبعد ما المتصفح يراجع [[required]] واللي زيها |
| [[e.preventDefault()]] | بتمنع اللي المتصفح بيعمله لوحده: يبعت الفورم ويعيد تحميل الصفحة، فكل الـ state تروح |
| [[type="button"]] | أي زرار جوه فورم نوعه الافتراضي [[submit]]. ده زرار عادي |

من React 19 الوثائق بتفضّل [[action]] على الفورم، وهنوصلها. [[onSubmit]] شغالة في كل النسخ، ودي اللي هتقابلها في أغلب الكود.

والنوع الجديد [[SubmitEvent<HTMLFormElement>]]: «event إرسال، جاي من عنصر form». اللي بين [[< >]] نوع بيكمّل النوع اللي قبله. ومحتاجه لما الدالة متعرّفة لوحدها؛ جوه الـ JSX ([[onChange={(e) => …}]]) TypeScript بيعرف [[e]] من نفسه. (شروحات كتير فيها [[FormEvent]]. لسه شغالة، بس معلّم عليها deprecated في أنواع React 19.)

---

## ٤. الـ handler مكان التغيير

الرسم حساب: بياخد props و state ويرجّع شكل، وممكن React تعيده في أي وقت. فمينفعش يبعت طلب ولا يحفظ حاجة. الـ handler عكسه: بيتنادى مرة واحدة لكل حدث، وبسبب حد عمل حاجة. فأي تأثير برّه الـ component (حفظ، أو إرسال، أو [[alert]]، أو تغيير state) مكانه الأول هنا.

---

## الخلاصة

| عايز | تكتب |
|---|---|
| دالة من غير arguments | [[onClick={handleNext}]] |
| دالة بـ argument | [[onClick={() => handleCancel(id)}]] |
| اللي مكتوب في خانة | [[onChange={(e) => setName(e.target.value)}]] |
| إرسال فورم | [[onSubmit]] على الفورم، وأول سطر [[e.preventDefault()]] |
| زرار مش للإرسال | [[type="button"]] |
| [[Too many re-renders]] | دوّر على قوسين بعد دالة في [[onX={…}]]، أو set في جسم الـ component |`,
          lines: [
            R`الـ hook، ونوع حدث الإرسال. [[type]] يعني السطر ده للأنواع بس.`,
            R`الأب بيبعت [[onBook]]: دالة بتاخد الاسم.`,
            R`اللي مكتوب في الخانة.`,
            R`بيستقبل الإرسال، و [[e]] تفاصيله.`,
            R`المتصفح ميعيدش تحميل الصفحة.`,
            R`بلّغ الأب بالاسم من غير مسافات زيادة.`,
            R`فضّي الخانة للحجز اللي بعده.`,
            R`قفلة الدالة.`,
            R`شكل الفورم: خانة وزرارين.`,
            R`الإرسال بيتسمع على الفورم، مش على الزرار.`,
            R`الخانة بتعرض الـ state، وكل حرف بيحدّثها.`,
            R`زرار الإرسال: الضغطة عليه بتشغّل [[onSubmit]].`,
            R`زرار عادي: مبيبعتش الفورم.`,
            R`قفلة الفورم: أي زرار جواه تبعه.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**صلّح الزرارين:** واحد بيوقّع الصفحة، والتاني مبيعملش حاجة خالص ومن غير رسالة. (من قسم ١)`,
              done: R`«التالي» بيزوّد، و«ابدأ يوم جديد» بيرجّع 1.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [current, setCurrent] = useState(1)

  function handleNext() {
    setCurrent(current + 1)
  }

  function handleReset() {
    setCurrent(1)
  }

  return (
    <main>
      <h3>الدور عند {current}</h3>
      <button id="next" onClick={handleNext()}>التالي</button>{' '}
      <button id="reset" onClick={() => handleReset}>ابدأ يوم جديد</button>
    </main>
  )
}`,
                checks: [
                  { say: R`الصفحة بتفتح والدور عند [[1]]`, run: R`return /\b1$/.test(text('h3'))` },
                  { say: R`«التالي» مرتين: [[3]]`, run: R`await click('#next'); if (!/\b2$/.test(text('h3'))) return false; await click('#next'); return /\b3$/.test(text('h3'))` },
                  { say: R`«ابدأ يوم جديد» بيرجّع [[1]]`, run: R`await click('#next'); await click('#next'); if (!/\b3$/.test(text('h3'))) return false; await click('#reset'); return /\b1$/.test(text('h3'))` }
                ],
                bad: [
                  { why: "الأول اتصلّح، والتاني لسه بيجيب الدالة ومبيناديهاش", code: R`import { useState } from 'react'
export default function App() {
  const [current, setCurrent] = useState(1)
  function handleNext() { setCurrent(current + 1) }
  function handleReset() { setCurrent(1) }
  return <main><h3>الدور عند {current}</h3><button id="next" onClick={handleNext}>التالي</button><button id="reset" onClick={() => handleReset}>ابدأ يوم جديد</button></main>
}` },
                  { why: "الاتنين بقوسين: لفة من الاتنين", code: R`import { useState } from 'react'
export default function App() {
  const [current, setCurrent] = useState(1)
  function handleNext() { setCurrent(current + 1) }
  function handleReset() { setCurrent(1) }
  return <main><h3>الدور عند {current}</h3><button id="next" onClick={handleNext()}>التالي</button><button id="reset" onClick={handleReset()}>ابدأ يوم جديد</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [current, setCurrent] = useState(1)
  const handlers = { next: () => setCurrent(n => n + 1), reset: () => setCurrent(1) }
  return <main><h3>الدور عند {current}</h3><button id="next" onClick={() => handlers.next()}>التالي</button><button id="reset" onClick={handlers.reset}>ابدأ يوم جديد</button></main>
}`] },
              sol: R`~~~react 150 App.jsx
import { useState } from 'react'

export default function App() {
  const [current, setCurrent] = useState(1)

  function handleNext() {
    setCurrent(current + 1)
  }

  function handleReset() {
    setCurrent(1)
  }

  return (
    <main>
      <h3>الدور عند {current}</h3>
      <button id="next" onClick={handleNext}>التالي</button>{' '}
      <button id="reset" onClick={handleReset}>ابدأ يوم جديد</button>
    </main>
  )
}
~~~

- [[handleNext()]] ناداها وقت الرسم: لفة. شيل القوسين.
- [[() => handleReset]] دالة بترجّع دالة، و React بتتجاهل اللي راجع. يا [[handleReset]] لوحدها، يا [[() => handleReset()]].
- التانية أخطر: مفيش error ولا تحذير ولا lint. لو زرار «ميت»، بص على القوسين الأول.` },
            { lvl: "تطبيق", t: R`**الابن يبلّغ والأب يقرر:** [[ServicePicker]] فيه ٣ زراير. لما واحد يتداس ينادي [[onPick]] باسم الخدمة. و [[App]] يعرض «هنحجزلك: …» في [[<h3>]]، وقبل أي اختيار «اختار خدمة». (من قسم ٢)`,
              done: R`الاختيار ظاهر في [[App]]، و [[ServicePicker]] نفسه مفيهوش [[useState]].`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

function ServicePicker() {
  return (
    <p>
      <button>كشف</button> <button>تنضيف</button> <button>متابعة</button>
    </p>
  )
}

export default function App() {
  return (
    <main>
      <h3>اختار خدمة</h3>
      <ServicePicker />
    </main>
  )
}`,
                checks: [
                  { say: R`قبل أي ضغطة: «اختار خدمة»`, run: R`return text('h3').includes('اختار خدمة')` },
                  { say: R`كل زرار بيعرض خدمته هو`, run: R`for (const s of ['تنضيف', 'كشف', 'متابعة']) { const b = $$('button').find(b => b.textContent.trim() === s); if (!b) return false; await click(b); if (!text('h3').includes(s)) return false } return true` },
                  { say: R`[[ServicePicker]] بينادي [[onPick]] بالاسم، ومن أي أب`, run: R`const got = []; const p = await render('ServicePicker', { onPick: (...a) => got.push(a[0]) }); if (got.length) return false; const b = [...document.querySelectorAll('button')].filter(x => x.textContent.trim() === 'تنضيف').pop(); await click(b); return got.length === 1 && got[0] === 'تنضيف'` },
                  { say: R`العنوان كامل: «هنحجزلك» ومعاها الخدمة، و«اختار خدمة» راحت`, run: R`const b = $$('button').find(b => b.textContent.trim() === 'كشف'); if (!b) return false; await click(b); return /هنحجزلك\s*:?\s*كشف/.test(text('h3')) && !text('h3').includes('اختار')` },
                  { say: R`[[ServicePicker]] مش بيحفظ الاختيار عنده`, run: R`await render('ServicePicker', { onPick() {} }); const n = renders('ServicePicker'), b = [...document.querySelectorAll('button')].slice(-3); if (!n || b.length < 3) return false; for (const x of b) await click(x); return renders('ServicePicker') === n` }
                ],
                bad: [
                  { why: "onPick بتتنادى وقت الرسم", code: R`import { useState } from 'react'
function ServicePicker({ onPick }) {
  return <p><button onClick={onPick('كشف')}>كشف</button><button onClick={onPick('تنضيف')}>تنضيف</button><button onClick={onPick('متابعة')}>متابعة</button></p>
}
export default function App() {
  const [service, setService] = useState('')
  return <main><h3>{service ? 'هنحجزلك: ' + service : 'اختار خدمة'}</h3><ServicePicker onPick={setService} /></main>
}` },
                  { why: "onPick={onPick} من غير اسم: بيوصل الـ event object", code: R`import { useState } from 'react'
function ServicePicker({ onPick }) {
  return <p><button onClick={onPick}>كشف</button><button onClick={onPick}>تنضيف</button><button onClick={onPick}>متابعة</button></p>
}
export default function App() {
  const [service, setService] = useState('')
  return <main><h3>{service ? 'هنحجزلك: ' + service : 'اختار خدمة'}</h3><ServicePicker onPick={() => setService('كشف')} /></main>
}` },
                  { why: "الابن بيحفظ الاختيار لنفسه، والأب مش عارف", code: R`import { useState } from 'react'
function ServicePicker() {
  const [service, setService] = useState('')
  return <><h3>{service ? 'هنحجزلك: ' + service : 'اختار خدمة'}</h3><p><button onClick={() => setService('كشف')}>كشف</button><button onClick={() => setService('تنضيف')}>تنضيف</button><button onClick={() => setService('متابعة')}>متابعة</button></p></>
}
export default function App() {
  return <main><ServicePicker /></main>
}` },
                  { why: "كلمة «هنحجزلك» مش موجودة", code: R`import { useState } from 'react'

function ServicePicker({ onPick }) {
  return (
    <p>
      <button onClick={() => onPick('كشف')}>كشف</button>{' '}
      <button onClick={() => onPick('تنضيف')}>تنضيف</button>{' '}
      <button onClick={() => onPick('متابعة')}>متابعة</button>
    </p>
  )
}

export default function App() {
  const [service, setService] = useState('')
  return (
    <main>
      <h3>{service ? service : 'اختار خدمة'}</h3>
      <ServicePicker onPick={setService} />
    </main>
  )
}` },
                  { why: "الابن بيبلّغ الأب، وبيحفظ نسخة تانية عنده", code: R`import { useState } from 'react'

function ServicePicker({ onPick }) {
  const [mine, setMine] = useState('')
  return (
    <p>
      <button onClick={() => { setMine('كشف'); onPick('كشف') }}>كشف</button>{' '}
      <button onClick={() => onPick('تنضيف')}>تنضيف</button>{' '}
      <button onClick={() => onPick('متابعة')}>متابعة</button>
    </p>
  )
}

export default function App() {
  const [service, setService] = useState('')
  return (
    <main>
      <h3>{service ? 'هنحجزلك: ' + service : 'اختار خدمة'}</h3>
      <ServicePicker onPick={setService} />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
const Pick = ({ name, onPick }) => <button onClick={() => onPick(name)}>{name}</button>
const ServicePicker = props => <div><Pick name="كشف" {...props} /><Pick name="تنضيف" {...props} /><Pick name="متابعة" {...props} /></div>
export default function App() {
  const [title, setTitle] = useState('اختار خدمة')
  function handlePick(name) {
    setTitle('هنحجزلك: ' + name)
  }
  return <main><ServicePicker onPick={handlePick} /><h3>{title}</h3></main>
}`] },
              sol: R`~~~react 150 App.jsx
import { useState } from 'react'

function ServicePicker({ onPick }) {
  return (
    <p>
      <button onClick={() => onPick('كشف')}>كشف</button>{' '}
      <button onClick={() => onPick('تنضيف')}>تنضيف</button>{' '}
      <button onClick={() => onPick('متابعة')}>متابعة</button>
    </p>
  )
}

export default function App() {
  const [service, setService] = useState('')
  return (
    <main>
      <h3>{service ? 'هنحجزلك: ' + service : 'اختار خدمة'}</h3>
      <ServicePicker onPick={setService} />
    </main>
  )
}
~~~

- [[onPick={setService}]] تنفع لأن دالة الـ set بتاخد الاسم زي ما هو.
- **الغلطة اللي شكلها أقصر وأنضف:** [[onClick={onPick}]]. React بتبعت الـ event object كأول argument، فالأب بيستلم object مكان اسم الخدمة.` },
            { lvl: "تطبيق", t: R`**ابني فورم:** اكتب اسم، ودوس «احجز» أو Enter. الاسم ينضاف لآخر سطر الحجوزات من غير مسافات زيادة، والخانة تفضى. ولو فاضي (أو مسافات بس) ميحصلش حاجة. (من قسم ٣)`,
              done: R`حجزين ورا بعض ظاهرين، والصفحة معملتش reload.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [booked, setBooked] = useState('')

  return (
    <main>
      <form>
        <input value={name} onChange={e => setName(e.target.value)} />{' '}
        <button>احجز</button>
      </form>
      <p>الحجوزات: {booked}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`زرار «احجز» بيضيف الاسم ويفضّي الخانة`, run: R`await type('input', 'سلمى'); await click('form button'); return text('p').includes('سلمى') && $('input').value === ''` },
                  { say: R`الإرسال بـ Enter بيعمل نفس الحاجة`, run: R`await type('input', 'كريم'); await submit('form'); return text('p').includes('كريم') && $('input').value === ''` },
                  { say: R`حجزين ورا بعض: الاتنين ظاهرين، والمسافات الزيادة اتشالت`, run: R`await type('input', '  هبة  '); await submit('form'); await type('input', 'نور'); await submit('form'); const t = $('p').textContent; return t.includes('هبة') && t.includes('نور') && !/\s{2,}\S/.test(t)` },
                  { say: R`مسافات بس: مفيش حجز`, run: R`const before = text('p'); await type('input', '   '); await submit('form'); return !!$('p') && text('p') === before && await (async () => { await type('input', 'سلمى'); await submit('form'); return text('p').includes('سلمى') })()` },
                  { say: R`اسم من كلمتين بيتكتب عادي، والإرسال الفاضي بعده مبيمسحش الحجوزات`, run: R`await type('input', 'منى علي'); await submit('form'); await type('input', '  '); await submit('form'); await wait(150); return text().includes('منى علي')` }
                ],
                bad: [
                  { why: "من غير preventDefault: الصفحة بتعيد التحميل", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('')
  const [booked, setBooked] = useState('')
  function handleSubmit() {
    if (!name.trim()) return
    setBooked(booked + ' ' + name.trim())
    setName('')
  }
  return <main><form onSubmit={handleSubmit}><input value={name} onChange={e => setName(e.target.value)} /><button>احجز</button></form><p>الحجوزات: {booked}</p></main>
}` },
                  { why: "الحجز في onClick على زرار type=button: الـ Enter مبيحجزش", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('')
  const [booked, setBooked] = useState('')
  function handleBook() {
    if (!name.trim()) return
    setBooked(booked + ' ' + name.trim())
    setName('')
  }
  return <main><form><input value={name} onChange={e => setName(e.target.value)} /><button type="button" onClick={handleBook}>احجز</button></form><p>الحجوزات: {booked}</p></main>
}` },
                  { why: "الفاضي متفحوص من غير trim، فالمسافات بتعدّي", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('')
  const [booked, setBooked] = useState('')
  function handleSubmit(e) {
    e.preventDefault()
    if (name === '') return
    setBooked(booked + ' [' + name.trim() + ']')
    setName('')
  }
  return <main><form onSubmit={handleSubmit}><input value={name} onChange={e => setName(e.target.value)} /><button>احجز</button></form><p>الحجوزات: {booked}</p></main>
}` },
                  { why: "preventDefault بعد الـ return: الإرسال الفاضي بيعيد التحميل", code: R`import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [booked, setBooked] = useState('')

  function handleSubmit(e) {
    const clean = name.trim()
    if (clean === '') return
    e.preventDefault()
    setBooked(booked === '' ? clean : booked + '، ' + clean)
    setName('')
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={e => setName(e.target.value)} />{' '}
        <button>احجز</button>
      </form>
      <p>الحجوزات: {booked}</p>
    </main>
  )
}` },
                  { why: "trim جوه onChange: المسافة متتكتبش", code: R`import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [booked, setBooked] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const clean = name.trim()
    if (clean === '') return
    setBooked(booked === '' ? clean : booked + '، ' + clean)
    setName('')
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={e => setName(e.target.value.trim())} />{' '}
        <button>احجز</button>
      </form>
      <p>الحجوزات: {booked}</p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('')
  const [list, setList] = useState([])
  return (
    <main>
      <form onSubmit={e => {
        e.preventDefault()
        const clean = name.trim()
        if (clean) {
          setList([...list, clean])
          setName('')
        }
      }}>
        <input value={name} onChange={e => setName(e.target.value)} />
        <button type="submit">احجز</button>
      </form>
      <p>الحجوزات: {list.join('، ')}</p>
    </main>
  )
}`, R`import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [booked, setBooked] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const clean = name.trim()
    if (clean === '') return
    setBooked(booked === '' ? clean : booked + '، ' + clean)
    setName('')
  }

  return (
    <main>
      <form>
        <input value={name} onChange={e => setName(e.target.value)} />{' '}
        <button onClick={handleSubmit}>احجز</button>
      </form>
      <p>الحجوزات: {booked}</p>
    </main>
  )
}`] },
              sol: R`~~~react 150 App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [booked, setBooked] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const clean = name.trim()
    if (clean === '') return
    setBooked(booked === '' ? clean : booked + '، ' + clean)
    setName('')
  }

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={e => setName(e.target.value)} />{' '}
        <button>احجز</button>
      </form>
      <p>الحجوزات: {booked}</p>
    </main>
  )
}
~~~

- [[preventDefault]] أول سطر، قبل أي [[return]]: لو جت بعد الـ [[if]]، الإرسال الفاضي هيعيد تحميل الصفحة.
- [[clean]] متغير عادي عشان محتاجه في الدالة دي بس.
- **[[trim]] وقت الإرسال بس.** لو كتبتها جوه [[onChange]]، المسافة بتتشال أول ما تتكتب، و«منى علي» بتبقى «منىعلي».
- **الغلطة الشائعة:** المنطق في [[onClick]] بتاع الزرار. لو نوعه [[button]]، الـ Enter مبيحجزش. ولو [[submit]]، الـ Enter بيدوسه لوحده فشكله شغال، بس الدالة بتتنادى قبل ما المتصفح يراجع الخانة: مع [[required]] الفاضي بيتحجز. [[onSubmit]] بتستنى المراجعة.` },
            { lvl: "تطبيق", t: R`**اقرا رسالة الـ lint وصلّح:** الفاتورة بتقع بـ [[Too many re-renders]]، و [[npm run lint]] قال: (من قسم ١)

~~~text npm run lint
  6:3  error  Error: Cannot call setState during render
> 6 |   setTotal(price * count)
    |   ^^^^^^^^ Found setState() in render
~~~`,
              done: R`شخصين: 600، و ٣: 900، من غير set في جسم الـ component.`,
              work: { react: true, h: 140, file: "App.jsx",
                start: R`import { useState } from 'react'

function Bill({ price }) {
  const [count, setCount] = useState(1)
  const [total, setTotal] = useState(0)
  setTotal(price * count)

  return (
    <section>
      <p>{count} أفراد، الإجمالي {total} جنيه</p>
      <button onClick={() => setCount(count + 1)}>زوّد فرد</button>
    </section>
  )
}

export default function App() {
  return <Bill price={300} />
}`,
                checks: [
                  { say: R`فرد واحد: [[300]]`, run: R`return /300/.test(text('p'))` },
                  { say: R`بعد دوستين: [[900]]`, run: R`await click('button'); if (!/600/.test(text('p'))) return false; await click('button'); return /900/.test(text('p'))` },
                  { say: R`ولو السعر نفسه اتغير من الأب، الإجمالي بيتحدّث`, run: R`const b = await render('Bill', { price: 100 }); if (!/100/.test(text(b.querySelector('p')))) return false; await b.set({ price: 250 }); return /250/.test(text(b.querySelector('p')))` },
                  { say: R`الإجمالي محسوب، من غير state تانية، والجملة فيها العدد: «2 أفراد» و 600`, run: R`const one = (src.match(/useState\(/g) || []).length < 2; await click('button'); return one && /2\s*أفراد/.test(text('p')) && /600/.test(text('p'))` }
                ],
                bad: [
                  { why: "الإجمالي قيمة ابتدائية: بيتحسب مرة ويقف", code: R`import { useState } from 'react'
function Bill({ price }) {
  const [count, setCount] = useState(1)
  const [total, setTotal] = useState(price * count)
  return <section><p>{count} أفراد، الإجمالي {total} جنيه</p><button onClick={() => setCount(count + 1)}>زوّد فرد</button></section>
}
export default function App() { return <Bill price={300} /> }` },
                  { why: "الـ set اتنقل للضغطة: السعر لما يتغير من الأب الإجمالي بيفضل قديم", code: R`import { useState } from 'react'
function Bill({ price }) {
  const [count, setCount] = useState(1)
  const [total, setTotal] = useState(price)
  function handleAdd() { setCount(count + 1); setTotal(price * (count + 1)) }
  return <section><p>{count} أفراد، الإجمالي {total} جنيه</p><button onClick={handleAdd}>زوّد فرد</button></section>
}
export default function App() { return <Bill price={300} /> }` },
                  { why: "set جوه شرط في جسم الـ component: الرسالة راحت، والإجمالي لسه نسخة", code: R`import { useState } from 'react'
function Bill({ price }) { const [count, setCount] = useState(1); const [total, setTotal] = useState(0); if (total !== price * count) setTotal(price * count)
 return <section><p>{count} أفراد، الإجمالي {total} جنيه</p><button onClick={() => setCount(count + 1)}>زوّد فرد</button></section> }
export default function App() { return <Bill price={300} /> }` },
                  { why: "الإجمالي state بتتصلّح من useEffect", code: R`import { useEffect, useState } from 'react'
function Bill({ price }) { const [count, setCount] = useState(1); const [total, setTotal] = useState(0); useEffect(() => { setTotal(price * count) }, [price, count])
 return <section><p>{count} أفراد، الإجمالي {total} جنيه</p><button onClick={() => setCount(count + 1)}>زوّد فرد</button></section> }
export default function App() { return <Bill price={300} /> }` },
                  { why: "«1 أفراد» مكتوبة بإيدك", code: R`import { useState } from 'react'

function Bill({ price }) {
  const [count, setCount] = useState(1)
  const total = price * count

  return (
    <section>
      <p>1 أفراد، الإجمالي {total} جنيه</p>
      <button onClick={() => setCount(count + 1)}>زوّد فرد</button>
    </section>
  )
}

export default function App() {
  return <Bill price={300} />
}` }
                ],
                also: [R`import { useState } from 'react'
const Bill = ({ price }) => {
  const [count, setCount] = useState(1)
  return <section><p>{count} أفراد، الإجمالي {price * count} جنيه</p><button onClick={() => setCount(c => c + 1)}>زوّد فرد</button></section>
}
export default function App() { return <Bill price={300} /> }`] },
              sol: R`~~~react 140 App.jsx
import { useState } from 'react'

function Bill({ price }) {
  const [count, setCount] = useState(1)
  const total = price * count

  return (
    <section>
      <p>{count} أفراد، الإجمالي {total} جنيه</p>
      <button onClick={() => setCount(count + 1)}>زوّد فرد</button>
    </section>
  )
}

export default function App() {
  return <Bill price={300} />
}
~~~

- السطر نقص و state اختفت. الإجمالي **ناتج**، مش حاجة لازم تتفكر.
- نقل الـ set لدالة الضغطة شكله شغال، بس بيخلّي رقمين لازم يتحدّثوا مع بعض. لما السعر يتغير من الأب محدش هينادي الضغطة، والإجمالي يفضل قديم. ده الشرط التالت.` },
            { lvl: "تحدي", t: R`**ثلاث شكاوى من فورم واحد:** «بكتب الاسم وأدوس Enter ومبيحجزش»، و«لما أدوس «امسح» عدد الحجوزات بيرجع صفر»، و«الصفحة بتعيد التحميل لوحدها». الكود فيه سبب كل واحدة. صلّحهم. (من قسم ٣)`,
              done: R`التلات شكاوى راحت، وعدد الحجوزات بيزيد بالإرسال بس.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [count, setCount] = useState(0)

  function handleBook() {
    setCount(count + 1)
    setName('')
  }

  return (
    <main>
      <h3>حجوزات: {count}</h3>
      <form>
        <input value={name} onChange={e => setName(e.target.value)} />{' '}
        <button id="book" type="button" onClick={handleBook}>احجز</button>{' '}
        <button id="clear" onClick={() => setName('')}>امسح</button>
      </form>
    </main>
  )
}`,
                checks: [
                  { say: R`Enter بيحجز، والعدد بيزيد مع كل حجز`, run: R`await type('input', 'سلمى'); await submit('form'); await wait(150); if (!text('h3').includes('1') || $('input').value !== '') return false; await type('input', 'كريم'); await submit('form'); return text('h3').includes('2')` },
                  { say: R`زرار «احجز» بيحجز مرة واحدة بس، والصفحة متعملش reload`, run: R`await type('input', 'سلمى'); await click('#book'); await wait(150); return text('h3').includes('1')` },
                  { say: R`«امسح» بيفضّي الخانة ومبيحجزش، والعدد زي ما هو`, run: R`await type('input', 'سلمى'); await submit('form'); await type('input', 'كريم'); await click('#clear'); await wait(150); return text('h3').includes('1') && $('input').value === ''` }
                ],
                bad: [
                  { why: "onSubmit و onClick مع بعض: الضغطة بتحجز مرتين", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('')
  const [count, setCount] = useState(0)
  function handleBook(e) { e.preventDefault(); setCount(c => c + 1); setName('') }
  return <main><h3>حجوزات: {count}</h3><form onSubmit={handleBook}><input value={name} onChange={e => setName(e.target.value)} /><button id="book" type="submit" onClick={() => setCount(c => c + 1)}>احجز</button><button id="clear" type="button" onClick={() => setName('')}>امسح</button></form></main>
}` },
                  { why: "«امسح» لسه بيبعت الفورم", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('')
  const [count, setCount] = useState(0)
  function handleBook(e) { e.preventDefault(); setCount(count + 1); setName('') }
  return <main><h3>حجوزات: {count}</h3><form onSubmit={handleBook}><input value={name} onChange={e => setName(e.target.value)} /><button id="book" type="submit">احجز</button><button id="clear" onClick={() => setName('')}>امسح</button></form></main>
}` },
                  { why: "الزراير بقت type=button، فالـ Enter بيعيد تحميل الصفحة", code: R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('')
  const [count, setCount] = useState(0)
  function handleBook() { setCount(count + 1); setName('') }
  return <main><h3>حجوزات: {count}</h3><form><input value={name} onChange={e => setName(e.target.value)} /><button id="book" type="button" onClick={handleBook}>احجز</button><button id="clear" type="button" onClick={() => setName('')}>امسح</button></form></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [name, setName] = useState('')
  const [names, setNames] = useState([])
  const handleSubmit = e => {
    e.preventDefault()
    setNames([...names, name])
    setName('')
  }
  return <main><h3>حجوزات: {names.length}</h3><form onSubmit={handleSubmit}><input value={name} onChange={e => setName(e.target.value)} /><button id="book">احجز</button></form><button id="clear" onClick={() => setName('')}>امسح</button></main>
}`] },
              sol: R`~~~react 150 App.jsx
import { useState } from 'react'

export default function App() {
  const [name, setName] = useState('')
  const [count, setCount] = useState(0)

  function handleSubmit(e) {
    e.preventDefault()
    setCount(count + 1)
    setName('')
  }

  return (
    <main>
      <h3>حجوزات: {count}</h3>
      <form onSubmit={handleSubmit}>
        <input value={name} onChange={e => setName(e.target.value)} />{' '}
        <button id="book" type="submit">احجز</button>{' '}
        <button id="clear" type="button" onClick={() => setName('')}>امسح</button>
      </form>
    </main>
  )
}
~~~

- **Enter:** الحجز كان على ضغطة زرار نوعه [[button]]، والـ Enter بيدوس زرار الإرسال بس. المنطق اتنقل لـ [[onSubmit]] والزرار بقى [[submit]]، فالاتنين بيوصلوا لنفس الدالة.
- **«امسح»:** كان من غير [[type]]، يعني [[submit]]. فكل ضغطة عليه بتبعت الفورم. وكان هو الزرار اللي الـ Enter بيدوسه.
- **إعادة التحميل:** مفيش [[preventDefault]]، فالمتصفح بيبعت الفورم ويفتح الصفحة من الأول، والعدد بيرجع صفر.
- **نص التصليح:** تزوّد [[onSubmit]] وتسيب [[onClick]] على زرار الإرسال. الضغطة بقت بتحجز مرتين.` }
          ],
          sol: R`من غير [[type="button"]]: «فضّي» بيفضّي الخانة وبيبعت الفورم كمان، فالـ Console بيطبع [[حجز باسم: ""]].

ومن غير [[preventDefault]]: الاسم بيتطبع، وبعدها المتصفح بيبعت الفورم ويعيد التحميل. الصندوق بيقولك ده في سطر. في [[react-lab]] العنوان بيبقى آخره [[?]]، والـ Console بيتمسح، والـ state كلها راحت. لو سطر «ظهر واختفى»، ده غالبًا السبب.`,
          ref: [{ t: "React: Responding to Events", url: "https://react.dev/learn/responding-to-events" }, { t: "React: Too many re-renders", url: "https://react.dev/reference/react/useState#im-getting-an-error-too-many-re-renders" }, { t: "React: react-hooks/set-state-in-render", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-render" }]
        },
        {
          cmd: "انتشار الـ events",
          title: "الضغطة بتطلع للأب: bubbling و capture و stopPropagation",
          learn: R`تعرف ليه ضغطة على زرار بتشغّل دالة الكارت اللي حواليه، وتوقفها لما تعوز، وتفرّق بين اللي اتداس واللي سمع، وتعرف React بتسمع الأحداث منين فعلًا.`,
          out: R`كارت حجز بيفتح التفاصيل لما تدوس عليه، وزرار الإلغاء جواه بيلغي بس.`,
          pre: [{ to: "react/events", why: R`الـ handler والـ event object` }, { to: "js/event delegation", why: R`نفس الطلوع في المتصفح من غير React` }],
          desc: R`الضغطة مبتقفش عند العنصر اللي اتداس. بتطلع منه لأبوه، ولأبو أبوه، وكل واحد عنده [[onClick]] بيتنادى. ده اسمه **propagation** (انتشار)، ومفيد أغلب الوقت، لحد ما زرار جوه كارت يشغّل الاتنين. هنا هتشوف الترتيب بعينك، وتعرف تتحكم فيه.`,
          example: R`export default function BookingCard({ name, onOpen, onCancel }) {
  function handleCancel(e) {
    e.stopPropagation()
    onCancel()
  }

  return (
    <article onClick={onOpen}>
      <h3>{name}</h3>
      <button onClick={handleCancel}>الغي</button>
    </article>
  )
}`,
          try: R`في صندوق قسم ١ خلّي دالة الزرار [[e => { e.stopPropagation(); show('الزرار', e) }]] ودوس على العلامة. أنهي سطر اختفى؟ وبعدين رجّعها زي ما كانت، وزوّد على الكارت [[onClickCapture={e => e.stopPropagation()}]].`,
          flag: "script",
          deep: {
            why: R`الانتشار بيخلّي عنصر واحد يسمع لكل اللي جواه من غير ما يعرف هما كام. والتمن إن أي عنصر جوه حاجة بتسمع لازم يعرف إن ضغطته بتتسمع برّه.`,
            how: R`React بتحط listener واحد على [[#root]] لكل نوع event، ولما ضغطة توصل بتمشي على شجرة الـ components من فوق لتحت (capture) وبعدين من تحت لفوق (bubble) وتنادي أي handler تلاقيه في السكة. أول ما حد ينادي [[stopPropagation]] بتبطل تكمّل، واللي اتنادى قبله اتنادى خلاص.`,
            when: R`[[stopPropagation]] لما الضغطة جوه ليها معنى **غير** معنى الضغطة برّه. لو الاتنين ينفعوا مع بعض، سيبها تطلع.`,
            mistakes: R`تكتب [[preventDefault]] عايز توقف الأب (قسم ٢). وتقرا [[e.target.id]] والمستخدم داس على أيقونة جوه الزرار (قسم ١). وتحط [[stopPropagation]] في كل حتة، فاللي بيعدّ الضغطات فوق ميشوفش حاجة (قسم ٣).`
          },
          teach: R`## المشكلة: دوست «الغي»، ففتح التفاصيل

الكارت كله بيتداس عشان يفتح تفاصيل الحجز، وجواه زرار إلغاء. **توقّع:** لما تدوس «الغي»، كام سطر هيطلع؟

~~~react 190 دوس «الغي» App.jsx
import './App.css'

function BookingCard({ name, onOpen, onCancel }) {
  return (
    <article className="card" onClick={onOpen}>
      <h3>{name}</h3>
      <button onClick={onCancel}>الغي</button>
    </article>
  )
}

export default function App() {
  return (
    <BookingCard
      name="سلمى، كشف 5:30"
      onOpen={() => console.log('فتحنا التفاصيل')}
      onCancel={() => console.log('الحجز اتلغى')}
    />
  )
}
//// App.css
.card { border: 1px solid #0b7a6f; border-radius: 12px; padding: 12px; max-width: 300px; cursor: pointer; }
.card h3 { margin: 0 0 8px; }
~~~

~~~text الـ Console
الحجز اتلغى
فتحنا التفاصيل
~~~

اتنين. الزرار **جوه** الكارت، فاللي داس عليه داس على الكارت كمان.

---

## ١. الضغطة بتطلع لفوق

الحدث بيبدأ من العنصر اللي اتداس، وبعدين بيطلع أب أب، وبينادي أي [[onClick]] في سكته. اسمها **bubbling**، زي فقاعة بتطلع. دوس على العلامة ⓧ نفسها:

~~~react 170 دوس على العلامة App.jsx
export default function App() {
  function show(who, e) {
    console.log(who, '| target:', e.target.id, '| currentTarget:', e.currentTarget.id)
  }

  return (
    <article id="card" onClick={e => show('الكارت', e)}>
      <p>سلمى، كشف 5:30</p>
      <button id="cancel" onClick={e => show('الزرار', e)}>
        <b id="icon">ⓧ</b> الغي
      </button>
    </article>
  )
}
~~~

~~~text الـ Console
الزرار | target: icon | currentTarget: cancel
الكارت | target: icon | currentTarget: card
~~~

### [[e.target]] و [[e.currentTarget]]

- **[[e.target]]**: اللي اتداس فعلًا، حتى لو حفيد بعيد. ثابت طول الطلوع.
- **[[e.currentTarget]]**: العنصر اللي الدالة دي مكتوبة عليه. بيتغير مع كل محطة.

فلو بتقرا حاجة من الزرار نفسه ([[e.target.dataset.id]])، هتشتغل لما يدوسوا على الكلام وتبوظ لما يدوسوا على الأيقونة. استخدم [[currentTarget]]، أو الأحسن ابعت القيمة في الـ arrow من غير ما تقرا الصفحة.

### [[e.bubbles]]

true أو false: الحدث الأصلي بيطلع في **الـ DOM** ولا لأ. دي إجابة المتصفح مش React: مع [[onClick]] بتقول true، ومع [[onLoad]] بتاع الصورة false، والأب في React بيسمعه برضه (قسم ٤).

في React نفسها أغلب الأحداث بتطلع، والاستثناء اللي الوثائق بتذكره [[onScroll]]: بيتسمع على العنصر اللي بيعمل scroll بس.

---

## ٢. وقّفها عند الابن: [[stopPropagation]]

~~~jsx
function handleCancel(e) {
  e.stopPropagation()
  onCancel()
}
~~~

«خلصت عندي، متطلعش». الدالة دي هتكمّل، والكارت مش هيتنادى. ومتنساش تنادي [[onCancel()]] بنفسك: الزرار بقى بيعمل حاجتين.

وده بديل كامل عن الاعتماد على الطلوع: **الابن ينادي دالة الأب بنفسه** لما يعوز. بتعرف من الكود مين نادى مين، من غير ما تفتّش في الشجرة.

### مش هي [[preventDefault]]

| | بتوقف إيه | بتسأل عنها |
|---|---|---|
| [[e.stopPropagation()]] | الـ handlers اللي فوق | [[e.isPropagationStopped()]] |
| [[e.preventDefault()]] | اللي المتصفح بيعمله لوحده (لينك، أو إرسال فورم) | [[e.isDefaultPrevented()]] |

ومالهمش علاقة ببعض. لينك جوه الكارت معاه [[preventDefault]] بس: المتصفح مش هيفتحه، والكارت **هيتنادى**.

### [[isDefaultPrevented()]] و [[isPropagationStopped()]]

سؤالين بيرجّعوا true أو false. التانية نادرة. الأولى بتنفع في حل أهدى من التوقيف: الابن بيقول «أنا اتصرفت»، والأب بيسأل قبل ما يشتغل:

~~~react 150 دوس اللينك وبعدين الكارت App.jsx
export default function App() {
  function handleCard(e) {
    console.log('الكارت سمع. حد اتصرف؟', e.isDefaultPrevented(), '| اتوقفت؟', e.isPropagationStopped())
    if (e.isDefaultPrevented()) return
    console.log('فتحنا التفاصيل')
  }

  return (
    <article onClick={handleCard}>
      <p>سلمى، كشف 5:30</p>
      <a href="/invoice/28" onClick={e => { e.preventDefault(); console.log('نزّلنا الفاتورة') }}>الفاتورة</a>
    </article>
  )
}
~~~

~~~text الـ Console: اللينك، وبعده الكارت
نزّلنا الفاتورة
الكارت سمع. حد اتصرف؟ true | اتوقفت؟ false
الكارت سمع. حد اتصرف؟ false | اتوقفت؟ false
فتحنا التفاصيل
~~~

الفرق إن الحدث لسه بيطلع، فأي حد فوق محتاج يعرف بالضغطة (عدّاد مثلًا) هيعرف.

---

## ٣. قبل الطلوع فيه نزول: capture

قبل ما الحدث يوصل للعنصر، بينزل ليه من فوق. وتقدر تسمع في النزول بـ [[Capture]] في آخر الاسم. الزرار هنا **موقّف** الطلوع:

~~~react 150 دوس «الغي» App.jsx
export default function App() {
  return (
    <article
      onClickCapture={() => console.log('١ الكارت، نازل')}
      onClick={() => console.log('٤ الكارت، طالع')}
    >
      <button
        onClickCapture={() => console.log('٢ الزرار، نازل')}
        onClick={e => { e.stopPropagation(); console.log('٣ الزرار') }}
      >
        الغي
      </button>
    </article>
  )
}
~~~

~~~text الـ Console
١ الكارت، نازل
٢ الزرار، نازل
٣ الزرار
~~~

٤ مطلعش بسبب التوقيف، و ١ طلع رغمه لأنه حصل قبله. ده استخدامها: حد محتاج يشوف **كل** الضغطات (إحصائيات مثلًا) حتى اللي جوه وقّفها. في كود التطبيق العادي نادر ما تكتبها.

---

## ٤. React بتسمع منين؟

الـ [[e]] اللي بيوصلك مش event المتصفح. ده غلاف من React بنفس الأسامي، وبيوحّد حاجات بين المتصفحات. والأصلي موجود في [[e.nativeEvent]].

### [[e.nativeEvent]]

~~~react 130 دوس، وبعدها ادخل الخانة App.jsx
export default function App() {
  return (
    <section onFocus={e => console.log('الأب سمع:', e.type, '| الأصلي:', e.nativeEvent.type)}>
      <button onClick={e => console.log(e.nativeEvent.constructor.name, '| bubbles:', e.bubbles, '| الـ listener الحقيقي على:', '#' + e.nativeEvent.currentTarget.id)}>
        احجز
      </button>{' '}
      <input />
    </section>
  )
}
~~~

~~~text الـ Console
الأب سمع: focus | الأصلي: focusin
PointerEvent | bubbles: true | الـ listener الحقيقي على: #root
الأب سمع: focus | الأصلي: focusin
~~~

- مفيش listener على زرارك. React حطت واحد على [[#root]] وهي اللي بتوزّع. فـ [[e.currentTarget]] بيقولك زرارك، و [[e.nativeEvent.currentTarget]] بيقول الحقيقة.
- [[focus]] في المتصفح **مبيطلعش**، وفي React [[onFocus]] بيطلع، لأنها بتسمع [[focusin]] بداله. وزيه [[onMouseLeave]]: الأصلي تحته [[mouseout]].
- [[onLoad]] بتاع الصور كمان بيطلع في React وفي المتصفح لأ.

الربط ده تفاصيل داخلية ممكن تتغير، فمتبنيش عليه. افتح [[nativeEvent]] لما تحتاج خاصية المتصفح مش في الغلاف.

---

## الخلاصة

| عايز | تكتب |
|---|---|
| الأب ميسمعش | [[e.stopPropagation()]]، ونادي دالة الأب اللي انت عايزها بنفسك |
| المتصفح ميتصرفش | [[e.preventDefault()]] |
| العنصر اللي عليه الدالة | [[e.currentTarget]] |
| اللي اتداس بالظبط | [[e.target]] |
| تسمع قبل الكل، وغصب عن التوقيف | [[onClickCapture]] |`,
          lines: [
            R`الكارت بيستلم الاسم ودالتين.`,
            R`دالة الزرار، ومحتاجة [[e]].`,
            R`الضغطة تقف هنا ومتطلعش للكارت.`,
            R`بلّغ الأب بنفسك إن فيه إلغاء.`,
            R`قفلة الدالة.`,
            R`شكل الكارت: اسم وزرار.`,
            R`أي ضغطة على الكارت بتفتح التفاصيل.`,
            R`اسم صاحب الحجز، والضغطة عليه بتطلع للكارت.`,
            R`الزرار بدالته هو، مش بدالة الكارت.`,
            R`قفلة الكارت: الزرار جواه، عشان كده ضغطته بتطلع.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**اقرا وتوقّع:** ٣ عناصر جوه بعض، والأوسط بيوقّف. اكتب سطور الـ Console لو داسوا على «د»، وبعدها لو داسوا على كلمة «برّه». (من قسم ١ و ٢ و ٣)

~~~jsx
<section onClick={() => console.log('أ')} onClickCapture={() => console.log('ب')}>
  برّه
  <div onClick={e => { console.log('ج'); e.stopPropagation() }}>
    <button onClick={() => console.log('د')}>د</button>
  </div>
</section>
~~~`,
              done: R`قايمتين بالترتيب، وليه [[أ]] طلعت في واحدة بس.`,
              sol: R`~~~react 130 App.jsx
export default function App() {
  return (
    <section onClick={() => console.log('أ')} onClickCapture={() => console.log('ب')}>
      برّه
      <div onClick={e => { console.log('ج'); e.stopPropagation() }}>
        <button onClick={() => console.log('د')}>د</button>
      </div>
    </section>
  )
}
~~~

~~~text الـ Console
داسوا على «د»:      ب  د  ج
داسوا على «برّه»:    ب  أ
~~~

- [[ب]] الأول على طول: سمعت في النزول.
- [[د]] قبل [[ج]]: الطلوع من جوه لبرّه.
- التوقيف في [[ج]] منع [[أ]]. وفي التانية الـ [[div]] مش في السكة أصلًا، فمحدش وقّف.` },
            { lvl: "تطبيق", t: R`**صلّح الكارت:** «الغي» بيشيل الحجز وكمان بيفتح التفاصيل. خلّيه يلغي بس، ولسه الضغطة على باقي الكارت بتفتح. (من قسم ٢)`,
              done: R`بعد «الغي»: «اتلغى»، ومفيش «التفاصيل مفتوحة».`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState('مؤكد')

  function handleCancel() {
    setStatus('اتلغى')
  }

  return (
    <main>
      <article onClick={() => setIsOpen(true)}>
        <h3>سلمى: {status}</h3>
        <button onClick={handleCancel}>الغي</button>
      </article>
      <p id="state">{isOpen ? 'التفاصيل مفتوحة' : 'مقفولة'}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`«الغي»: الحالة بقت «اتلغى»`, run: R`await click('button'); return text('h3').includes('اتلغى')` },
                  { say: R`والتفاصيل فضلت مقفولة`, run: R`await click('button'); return text('h3').includes('اتلغى') && text('#state') === 'مقفولة'` },
                  { say: R`الضغطة على الاسم لسه بتفتح`, run: R`await click('h3'); return text('#state').includes('مفتوحة') && text('h3').includes('مؤكد')` },
                  { say: R`والضغطة على حتة فاضية في الكارت بتفتح`, run: R`await click('article'); return text('#state').includes('مفتوحة')` }
                ],
                bad: [
                  { why: "preventDefault بدل stopPropagation", code: R`import { useState } from 'react'
export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState('مؤكد')
  return <main><article onClick={() => setIsOpen(true)}><h3>سلمى: {status}</h3><button onClick={e => { e.preventDefault(); setStatus('اتلغى') }}>الغي</button></article><p id="state">{isOpen ? 'التفاصيل مفتوحة' : 'مقفولة'}</p></main>
}` },
                  { why: "التوقيف على الكارت نفسه، بعد ما سمع", code: R`import { useState } from 'react'
export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState('مؤكد')
  return <main><article onClick={e => { e.stopPropagation(); setIsOpen(true) }}><h3>سلمى: {status}</h3><button onClick={() => setStatus('اتلغى')}>الغي</button></article><p id="state">{isOpen ? 'التفاصيل مفتوحة' : 'مقفولة'}</p></main>
}` },
                  { why: "التوقيف في النزول على الكارت: الزرار نفسه مبقاش يسمع", code: R`import { useState } from 'react'
export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState('مؤكد')
  return <main><article onClickCapture={e => e.stopPropagation()} onClick={() => setIsOpen(true)}><h3>سلمى: {status}</h3><button onClick={() => setStatus('اتلغى')}>الغي</button></article><p id="state">{isOpen ? 'التفاصيل مفتوحة' : 'مقفولة'}</p></main>
}` },
                  { why: "onClick على العنوان بس، مش على الكارت", code: R`import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState('مؤكد')

  function handleCancel(e) {
    e.stopPropagation()
    setStatus('اتلغى')
  }

  return (
    <main>
      <article>
        <h3 onClick={() => setIsOpen(true)}>سلمى: {status}</h3>
        <button onClick={handleCancel}>الغي</button>
      </article>
      <p id="state">{isOpen ? 'التفاصيل مفتوحة' : 'مقفولة'}</p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState('مؤكد')
  function handleCard(e) {
    if (!e.isDefaultPrevented()) setIsOpen(true)
  }
  return <main><article onClick={handleCard}><h3>سلمى: {status}</h3><button onClick={e => { e.preventDefault(); setStatus('اتلغى') }}>الغي</button></article><p id="state">{isOpen ? 'التفاصيل مفتوحة' : 'مقفولة'}</p></main>
}`] },
              sol: R`~~~react 190 App.jsx
import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState('مؤكد')

  function handleCancel(e) {
    e.stopPropagation()
    setStatus('اتلغى')
  }

  return (
    <main>
      <article onClick={() => setIsOpen(true)}>
        <h3>سلمى: {status}</h3>
        <button onClick={handleCancel}>الغي</button>
      </article>
      <p id="state">{isOpen ? 'التفاصيل مفتوحة' : 'مقفولة'}</p>
    </main>
  )
}
~~~

- التوقيف مكانه عند **الابن**: هو اللي عارف إن ضغطته ليها معنى تاني.
- **الغلطات:** [[preventDefault]] بتكلّم المتصفح مش الكارت. والتوقيف في [[onClick]] الكارت متأخر: هو سمع خلاص.` },
            { lvl: "تطبيق", t: R`**اقفل من برّه بس:** نافذة تأكيد فوق خلفية غامقة. الضغطة على الخلفية بتقفل، والضغطة على النافذة نفسها أو الكلام اللي جواها لأ. دلوقتي أي ضغطة بتقفل. (من قسم ١)`,
              done: R`الخلفية بتقفل، والكلام لأ، و«ارجع» بيقفل.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import './App.css'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  if (!isOpen) return <button id="open" onClick={() => setIsOpen(true)}>افتح</button>
  return (
    <div id="back" className="back" onClick={() => setIsOpen(false)}>
      <section id="box" className="box">
        <p id="text">هتلغي حجز سلمى؟</p>
        <button id="close" onClick={() => setIsOpen(false)}>ارجع</button>
      </section>
    </div>
  )
}
//// App.css
.back { background: #17323acc; padding: 28px; }
.box { background: #fff; color: #17323a; border-radius: 12px; padding: 14px; }`,
                checks: [
                  { say: R`الضغطة على الكلام: النافذة لسه مفتوحة`, run: R`await click('#text'); return !!$('#box')` },
                  { say: R`والضغطة على النافذة نفسها: لسه مفتوحة`, run: R`await click('#box'); return !!$('#box')` },
                  { say: R`الضغطة على الخلفية بتقفل`, run: R`await click('#back'); return !$('#box') && !!$('#open')` },
                  { say: R`«ارجع» لسه بيقفل`, run: R`await click('#close'); return !$('#box')` },
                  { say: R`عنصر جديد جوه النافذة مبيقفلهاش، و«افتح» بيرجّعها بعد القفل`, run: R`if (!$('#text')) return false; const b = document.createElement('b'); $('#text').append(b); await click(b); if (!$('#box')) return false; await click('#back'); if (!$('#open')) return false; await click('#open'); return !!$('#box')` }
                ],
                bad: [
                  { why: "القفل من الخلفية اتشال خالص", code: R`import { useState } from 'react'
export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  if (!isOpen) return <button id="open" onClick={() => setIsOpen(true)}>افتح</button>
  return <div id="back"><section id="box"><p id="text">هتلغي حجز سلمى؟</p><button id="close" onClick={() => setIsOpen(false)}>ارجع</button></section></div>
}` },
                  { why: "الفحص على النافذة بس: الكلام اللي جواها لسه بيقفل", code: R`import { useState } from 'react'
export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  if (!isOpen) return <button id="open" onClick={() => setIsOpen(true)}>افتح</button>
  return <div id="back" onClick={e => { if (e.target.id !== 'box') setIsOpen(false) }}><section id="box"><p id="text">هتلغي حجز سلمى؟</p><button id="close" onClick={() => setIsOpen(false)}>ارجع</button></section></div>
}` },
                  { why: "أسامي العناصر واحد واحد: أول عنصر جديد هيقفل النافذة", code: R`import { useState } from 'react'
import './App.css'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  function handleBackClick(e) {
    if (e.target.id !== 'box' && e.target.id !== 'text') setIsOpen(false)
  }

  if (!isOpen) return <button id="open" onClick={() => setIsOpen(true)}>افتح</button>
  return (
    <div id="back" className="back" onClick={handleBackClick}>
      <section id="box" className="box">
        <p id="text">هتلغي حجز سلمى؟</p>
        <button id="close" onClick={() => setIsOpen(false)}>ارجع</button>
      </section>
    </div>
  )
}

//// App.css
.back { background: #17323acc; padding: 28px; }
.box { background: #fff; color: #17323a; border-radius: 12px; padding: 14px; }` },
                  { why: "«افتح» مبيفتحش", code: R`import { useState } from 'react'
import './App.css'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  function handleBackClick(e) {
    if (e.target === e.currentTarget) setIsOpen(false)
  }

  if (!isOpen) return <button id="open" >افتح</button>
  return (
    <div id="back" className="back" onClick={handleBackClick}>
      <section id="box" className="box">
        <p id="text">هتلغي حجز سلمى؟</p>
        <button id="close" onClick={() => setIsOpen(false)}>ارجع</button>
      </section>
    </div>
  )
}

//// App.css
.back { background: #17323acc; padding: 28px; }
.box { background: #fff; color: #17323a; border-radius: 12px; padding: 14px; }` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  const close = () => setIsOpen(false)
  if (!isOpen) return <button id="open" onClick={() => setIsOpen(true)}>افتح</button>
  return <div id="back" onClick={close}><section id="box" onClick={e => e.stopPropagation()}><p id="text">هتلغي حجز سلمى؟</p><button id="close" onClick={close}>ارجع</button></section></div>
}`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'
import './App.css'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  function handleBackClick(e) {
    if (e.target === e.currentTarget) setIsOpen(false)
  }

  if (!isOpen) return <button id="open" onClick={() => setIsOpen(true)}>افتح</button>
  return (
    <div id="back" className="back" onClick={handleBackClick}>
      <section id="box" className="box">
        <p id="text">هتلغي حجز سلمى؟</p>
        <button id="close" onClick={() => setIsOpen(false)}>ارجع</button>
      </section>
    </div>
  )
}
//// App.css
.back { background: #17323acc; padding: 28px; }
.box { background: #fff; color: #17323a; border-radius: 12px; padding: 14px; }
~~~

- [[e.target === e.currentTarget]] معناها «اتداس عليّا **أنا**، مش على حاجة جوايا». سؤال واحد بيغطي أي محتوى هيتزوّد بعدين.
- الحل التاني إن النافذة توقّف الطلوع. شغال، بس أي حد فوق بيسمع للضغطات مش هيشوف اللي حصل جوه النافذة.
- **الغلطة:** تفحص اسم عنصر بعينه ([[e.target.id !== 'box']]): الكلام اللي جوه النافذة ليه [[target]] تاني.` },
            { lvl: "تطبيق", t: R`**الزرار بيشتغل ساعات:** «نادي» المفروض يعرض رقم الحجز. لو داسوا على الأيقونة بيعرض فاضي. لاقي السبب وصلّحه. (من «[[e.target]] و [[e.currentTarget]]»)`,
              done: R`الرقم بيظهر من أي حتة في الزرار، ولأي رقم.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'

function CallButton({ number, onCall }) {
  return (
    <button data-number={number} onClick={e => onCall(e.target.dataset.number)}>
      <b className="icon">☎</b> نادي {number}
    </button>
  )
}

export default function App() {
  const [called, setCalled] = useState('لسه')
  return (
    <main>
      <h3>اتنادى على: {called}</h3>
      <CallButton number={28} onCall={setCalled} /> <CallButton number={29} onCall={setCalled} />
    </main>
  )
}`,
                checks: [
                  { say: R`الضغطة على الزرار: [[28]]`, run: R`const b = $$('main button')[0]; if (!b) return false; await click(b); return text('h3').includes('28')` },
                  { say: R`والضغطة على الأيقونة: نفس الرقم`, run: R`const i = $$('main .icon'); if (i.length < 2) return false; await click(i[0]); if (!text('h3').includes('28')) return false; await click($$('main .icon')[1]); return text('h3').includes('29')` },
                  { say: R`وزرار برقم تاني ([[41]]) بينادي رقمه هو`, run: R`const got = []; const b = await render('CallButton', { number: 41, onCall: n => got.push(String(n)) }); await click(b.querySelector('.icon') || b); return got.join() === '41'` }
                ],
                bad: [
                  { why: "الرقم مكتوب بإيدك", code: R`import { useState } from 'react'
function CallButton({ number, onCall }) {
  return <button onClick={() => onCall(28)}><b className="icon">☎</b> نادي {number}</button>
}
export default function App() {
  const [called, setCalled] = useState('لسه')
  return <main><h3>اتنادى على: {called}</h3><CallButton number={28} onCall={setCalled} /><CallButton number={29} onCall={setCalled} /></main>
}` },
                  { why: "الـ data اتنقلت للأيقونة: دلوقتي الكلام هو اللي بايظ", code: R`import { useState } from 'react'
function CallButton({ number, onCall }) {
  return <button onClick={e => onCall(e.target.dataset.number)}><b className="icon" data-number={number}>☎</b> نادي {number}</button>
}
export default function App() {
  const [called, setCalled] = useState('لسه')
  return <main><h3>اتنادى على: {called}</h3><CallButton number={28} onCall={setCalled} /><CallButton number={29} onCall={setCalled} /></main>
}` },
                  { why: "الأيقونة اتشالت بدل ما السبب يتصلّح", code: R`import { useState } from 'react'
function CallButton({ number, onCall }) {
  return <button data-number={number} onClick={e => onCall(e.target.dataset.number)}>نادي {number}</button>
}
export default function App() {
  const [called, setCalled] = useState('لسه')
  return <main><h3>اتنادى على: {called}</h3><CallButton number={28} onCall={setCalled} /><CallButton number={29} onCall={setCalled} /></main>
}` }
                ],
                also: [R`import { useState } from 'react'
function CallButton({ number, onCall }) {
  return <button data-number={number} onClick={e => onCall(e.currentTarget.dataset.number)}><b className="icon">☎</b> نادي {number}</button>
}
export default function App() {
  const [called, setCalled] = useState('لسه')
  return <main><h3>اتنادى على: {called}</h3><CallButton number={28} onCall={setCalled} /><CallButton number={29} onCall={setCalled} /></main>
}`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'

function CallButton({ number, onCall }) {
  return (
    <button onClick={() => onCall(number)}>
      <b className="icon">☎</b> نادي {number}
    </button>
  )
}

export default function App() {
  const [called, setCalled] = useState('لسه')
  return (
    <main>
      <h3>اتنادى على: {called}</h3>
      <CallButton number={28} onCall={setCalled} /> <CallButton number={29} onCall={setCalled} />
    </main>
  )
}
~~~

- [[e.target]] كان الـ [[<b>]]، ومفيش عليه [[data-number]]، فطلع [[undefined]].
- [[e.currentTarget]] بتصلّحها. بس الرقم موجود عندك في الـ props، فابعته على طول: من غير [[data-*]] ومن غير event object، وبيفضل رقم مش نص.` },
            { lvl: "تحدي", t: R`**عدّاد كل الضغطات:** المدير عايز يعرف كام ضغطة حصلت جوه لوحة الدور، على أي حاجة. زرار «أجّل» عنده سبب يوقف الطلوع، ومش من حقك تشيله. خلّي العداد يحسب التلات زراير. (من قسم ٣)`,
              done: R`٣ ضغطات على ٣ زراير: 3، و«أجّل» لسه مبيوصلش لـ [[onClick]] بتاع اللوحة.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [clicks, setClicks] = useState(0)
  const [selected, setSelected] = useState(false)

  return (
    <main>
      <p id="clicks">ضغطات: {clicks}</p>
      <section id="panel" onClick={() => setSelected(true)}>
        <p id="sel">{selected ? 'اللوحة متحددة' : 'اللوحة مش متحددة'}</p>
        <button id="call">نادي</button>{' '}
        <button id="skip" onClick={e => e.stopPropagation()}>أجّل</button>{' '}
        <button id="done">خلّص</button>
      </section>
    </main>
  )
}`,
                checks: [
                  { say: R`«نادي» و«خلّص»: [[2]]`, run: R`await click('#call'); await click('#done'); return text('#clicks').includes('2')` },
                  { say: R`و«أجّل» بيتحسب كمان`, run: R`await click('#skip'); return text('#clicks').includes('1')` },
                  { say: R`«أجّل» لسه مش بيحدد اللوحة، و«نادي» بيحددها`, run: R`await click('#skip'); if (!text('#sel').includes('مش')) return false; await click('#call'); return !text('#sel').includes('مش')` },
                  { say: R`والضغطة على اللوحة نفسها أو على الكلام اللي فيها بتتحسب`, run: R`await click('#sel'); await click('#panel'); return text('#clicks').includes('2')` }
                ],
                bad: [
                  { why: "العداد في onClick اللوحة: «أجّل» مبيوصلش", code: R`import { useState } from 'react'
export default function App() {
  const [clicks, setClicks] = useState(0)
  const [selected, setSelected] = useState(false)
  return <main><p id="clicks">ضغطات: {clicks}</p><section id="panel" onClick={() => { setSelected(true); setClicks(clicks + 1) }}><p id="sel">{selected ? 'اللوحة متحددة' : 'اللوحة مش متحددة'}</p><button id="call">نادي</button><button id="skip" onClick={e => e.stopPropagation()}>أجّل</button><button id="done">خلّص</button></section></main>
}` },
                  { why: "التوقيف اتشال من «أجّل»", code: R`import { useState } from 'react'
export default function App() {
  const [clicks, setClicks] = useState(0)
  const [selected, setSelected] = useState(false)
  return <main><p id="clicks">ضغطات: {clicks}</p><section id="panel" onClick={() => { setSelected(true); setClicks(clicks + 1) }}><p id="sel">{selected ? 'اللوحة متحددة' : 'اللوحة مش متحددة'}</p><button id="call">نادي</button><button id="skip">أجّل</button><button id="done">خلّص</button></section></main>
}` },
                  { why: "العداد جوه كل زرار: الضغطة على اللوحة نفسها ضايعة", code: R`import { useState } from 'react'

export default function App() {
  const [clicks, setClicks] = useState(0)
  const [selected, setSelected] = useState(false)

  return (
    <main>
      <p id="clicks">ضغطات: {clicks}</p>
      <section id="panel" onClick={() => setSelected(true)}>
        <p id="sel">{selected ? 'اللوحة متحددة' : 'اللوحة مش متحددة'}</p>
        <button id="call" onClick={() => setClicks(clicks + 1)}>نادي</button>{' '}
        <button id="skip" onClick={e => { e.stopPropagation(); setClicks(clicks + 1) }}>أجّل</button>{' '}
        <button id="done" onClick={() => setClicks(clicks + 1)}>خلّص</button>
      </section>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [clicks, setClicks] = useState(0)
  const [selected, setSelected] = useState(false)
  return <main onClickCapture={e => { if (e.target.closest('#panel')) setClicks(c => c + 1) }}><p id="clicks">ضغطات: {clicks}</p><section id="panel" onClick={() => setSelected(true)}><p id="sel">{selected ? 'اللوحة متحددة' : 'اللوحة مش متحددة'}</p><button id="call">نادي</button><button id="skip" onClick={e => e.stopPropagation()}>أجّل</button><button id="done">خلّص</button></section></main>
}`] },
              sol: R`~~~react 170 App.jsx
import { useState } from 'react'

export default function App() {
  const [clicks, setClicks] = useState(0)
  const [selected, setSelected] = useState(false)

  return (
    <main>
      <p id="clicks">ضغطات: {clicks}</p>
      <section id="panel" onClickCapture={() => setClicks(clicks + 1)} onClick={() => setSelected(true)}>
        <p id="sel">{selected ? 'اللوحة متحددة' : 'اللوحة مش متحددة'}</p>
        <button id="call">نادي</button>{' '}
        <button id="skip" onClick={e => e.stopPropagation()}>أجّل</button>{' '}
        <button id="done">خلّص</button>
      </section>
    </main>
  )
}
~~~

- [[onClickCapture]] بيشتغل والحدث **نازل**، قبل ما «أجّل» يوقفه.
- نفس العنصر عليه الاتنين: واحد بيعدّ كل حاجة، والتاني بيحترم التوقيف.
- لو العداد اتكتب جوه كل زرار: ٣ سطور، والزرار الرابع هينساه حد.` }
          ],
          sol: R`سطر «الكارت» اختفى: دالة الزرار كمّلت وطبعت، والطلوع وقف. ولما التوقيف بقى في [[onClickCapture]] على الكارت، السطرين اختفوا: الحدث وقف وهو **نازل**، قبل ما يوصل للزرار أصلًا.`,
          ref: [{ t: "React: Event propagation", url: "https://react.dev/learn/responding-to-events#event-propagation" }, { t: "React: React event object", url: "https://react.dev/reference/react-dom/components/common#react-event-object" }]
        },
        {
          cmd: "conditional rendering",
          title: "اعرض حاجة أو خبّيها حسب الحالة",
          learn: R`تختار بين ٤ أشكال للشرط ([[if]] قبل الـ [[return]]، و [[? :]]، و [[&&]]، ومتغير)، وتعرض كل حالات الشاشة، ومتطلّعش صفر لوحده في نص الصفحة.`,
          out: R`قايمة حجوزات بتقول «بنحمّل»، أو رسالة الغلط، أو «مفيش حجوزات»، أو العدد.`,
          pre: [{ to: "react/JSX", why: R`إيه اللي بيظهر من جوه الأقواس وإيه لأ` }, { to: "react/useState", why: R`القيمة اللي الشرط بيتبني عليها` }],
          desc: R`JSX مفيهوش أمر خاص للشروط: بتستخدم JavaScript نفسها. [[if]] لما الشاشة كلها تتغير، و [[? :]] لما فيه شكلين، و [[&&]] لما فيه حاجة أو ولا حاجة. والأربع حالات اللي أغلب الشاشات بتنساهم: بيحمّل، وغلط، وفاضي، وفيه بيانات.`,
          example: R`type BookingsProps = { count: number; isLoading: boolean; error?: string }

export default function Bookings({ count, isLoading, error }: BookingsProps) {
  if (isLoading) return <p>بنحمّل الحجوزات…</p>
  if (error) return <p role="alert">{error}</p>
  return (
    <section>
      <h3>{count === 0 ? 'مفيش حجوزات النهارده' : 'حجوزات النهارده'}</h3>
      {count > 0 && <p>العدد: {count}</p>}
    </section>
  )
}`,
          try: R`في صندوق قسم ٢ زوّد حالة خامسة: لو الفرع قافل، [[<p>الفرع قافل النهارده</p>]] وخلاص، حتى لو فيه غلط أو بيحمّل. السطر هيتكتب فين بالظبط، وليه؟`,
          flag: "script",
          deep: {
            why: R`اللي بيكتب الشاشة بيجرّبها وفيها بيانات. المستخدم بيشوفها وهي فاضية، وهي بتحمّل، ولما النت يقطع. كل حالة ناقصة شكلها عنده «الموقع بايظ».`,
            how: R`[[{ }]] بتاخد قيمة. [[? :]] و [[&&]] بيطلّعوا قيمة، و [[if]] لأ، فمكانها قبل الـ [[return]]. و React بتتجاهل [[false]] و [[null]] و [[undefined]] و [[true]]، وبترسم أي نص وأي رقم. فالشرط الغلط مش بيوقّع الصفحة: بيطلّع قيمة مكنتش عايزها، و React بترسمها زي ما وصلت. والصفر الزيادة بيتشاف بالعين بس: الـ Console ساكت. مع [[NaN]] React بتطبع error: [[Received NaN for the $__btchildren$__bt attribute]].`,
            when: R`شاشة كاملة مختلفة: [[if]]. شكلين في نفس المكان: [[? :]]. حاجة زيادة: [[&&]]. أكتر من كده: متغير.`,
            mistakes: R`رقم على شمال [[&&]] (المشكلة فوق). وternary جوه ternary جوه ternary (قسم ٤). وتنسى حالة «فاضي»، فالمستخدم يشوف عنوان من غير حاجة تحته. و [[if]] قبل الـ [[useState]]: كل الـ hooks فوق، والدرس الجاي بيقول ليه.`
          },
          teach: R`## المشكلة: صفر لوحده في نص الصفحة

الشارة المفروض تظهر لو فيه مستنيين، وتختفي لو مفيش. دوس لحد الصفر:

~~~react 150 دوس مرتين App.jsx
import { useState } from 'react'

export default function App() {
  const [waiting, setWaiting] = useState(2)
  return (
    <main>
      <h3>عيادة النخيل</h3>
      {waiting && <p>قدّامك {waiting}</p>}
      <p><button onClick={() => setWaiting(waiting - 1)}>خلّص واحد</button></p>
    </main>
  )
}
~~~

الفقرة اختفت، وطلع مكانها **0** من غير أي كلام. مفيش error ولا تحذير. السبب في [[&&]] نفسها، مش في React.

---

## ١. حاجة أو ولا حاجة: [[&&]]

[[أ && ب]] في JavaScript: لو [[أ]] «آه» الناتج [[ب]]، ولو «لأ» الناتج **[[أ]] نفسها**. و [[0]] «لأ»، فالناتج [[0]]، و React بترسم أي رقم.

| اللي على الشمال | اللي بيظهر |
|---|---|
| [[false]] أو [[null]] أو [[undefined]] أو [['']] | ولا حاجة |
| [[0]] | الصفر نفسه، لأن الرقم بيترسم |
| [[NaN]] | كلمة NaN: دي كمان رقم في JavaScript |
| [[[] ]] (array فاضية) | اللي على اليمين! الـ array الفاضية بتتحسب «آه» |

القاعدة: **خلّي الشمال سؤال جوابه آه أو لأ**. [[{waiting > 0 && …}]]، ومع array [[{list.length > 0 && …}]]. صلّح الصندوق وجرّب.

---

## ٢. [[if]] قبل الـ [[return]]: لما الشاشة كلها تتغير

الـ component دالة، فممكن ترجّع حاجة وتخلص بدري. دوس على الحالات:

~~~react 210 الأربع حالات App.tsx
import { useState } from 'react'

type BookingsProps = { count: number; isLoading: boolean; error?: string }

function Bookings({ count, isLoading, error }: BookingsProps) {
  if (isLoading) return <p>بنحمّل الحجوزات…</p>
  if (error) return <p role="alert">{error}</p>
  return (
    <section>
      <h3>{count === 0 ? 'مفيش حجوزات النهارده' : 'حجوزات النهارده'}</h3>
      {count > 0 && <p>العدد: {count}</p>}
    </section>
  )
}

export default function App() {
  const [view, setView] = useState('loading')
  return (
    <main>
      <button onClick={() => setView('loading')}>بيحمّل</button>{' '}
      <button onClick={() => setView('error')}>غلط</button>{' '}
      <button onClick={() => setView('empty')}>فاضي</button>{' '}
      <button onClick={() => setView('data')}>فيه</button>
      <Bookings
        count={view === 'data' ? 7 : 0}
        isLoading={view === 'loading'}
        error={view === 'error' ? 'النت قطع. جرّب تاني' : undefined}
      />
    </main>
  )
}
~~~

([[error?: string]] يعني «ممكن متتبعتش». دي معلومة مكانها النوع، عشان كده الصندوق ده لوحده [[.tsx]].)

كل [[if]] بتشيل حالة من السكة، فلما توصل للـ [[return]] الأخير تبقى متأكد إن فيه بيانات سليمة. والترتيب قرار: اللي فوق بيكسب. و [[role="alert"]] بيخلّي قارئ الشاشة يقول الرسالة أول ما تظهر.

### ترجّع [[null]]: ولا حاجة

~~~jsx
function OffBadge({ percent }) {
  if (percent === 0) return null
  return <span className="off">خصم {percent}٪</span>
}
~~~

[[null]] معناها «مترسمش حاجة». سليمة، بس اللي بيقرا [[<OffBadge percent={0} />]] في الأب هيستغرب هي فين. الأوضح إن الشرط يبقى عند الأب: [[{percent > 0 && <OffBadge percent={percent} />}]].

---

## ٣. شكلين في نفس المكان: ternary

~~~jsx
<button disabled={isFull}>{isFull ? 'اتملى' : 'احجز'}</button>
~~~

العلامة [[? :]] اسمها ternary: «لو [[isFull]] اكتب الأولى، غير كده التانية». بينفع في النص، وفي قيمة الـ attribute، ومع JSX كامل في الناحيتين.

### نفس الحاجة لو كررت الـ [[<li>]]؟

الشكلين دول، هل فيه فرق بينهم عند React؟

~~~jsx
if (isUrgent) return <li className="urgent">{name}: <input /></li>
return <li>{name}: <input /></li>

return <li className={isUrgent ? 'urgent' : undefined}>{name}: <input /></li>
~~~

الأول شكله بيعمل [[<li>]] ويرمي التاني، فاللي مكتوب في الخانة المفروض يضيع. **توقّع**، واكتب حاجة ودوس:

~~~react 150 اكتب ملحوظة وبعدين دوس App.jsx
import { useState } from 'react'
import './App.css'

function Booking({ name, isUrgent }) {
  if (isUrgent) return <li className="urgent">{name}: <input /></li>
  return <li>{name}: <input /></li>
}

export default function App() {
  const [isUrgent, setIsUrgent] = useState(false)
  return (
    <main>
      <ul><Booking name="سلمى" isUrgent={isUrgent} /></ul>
      <button onClick={() => setIsUrgent(!isUrgent)}>مستعجل؟</button>
    </main>
  )
}
//// App.css
.urgent { color: #b3261e; font-weight: bold; }
~~~

الكلام **فضل**. فحصنا الخانة قبل وبعد: نفس العنصر في الصفحة. الـ [[<li>]] في الكود ورقة وصف مش عنصر، والورقتين بيوصفوا نفس الحاجة في نفس المكان، فـ React بتعدّل الـ class بس. الشكلين متكافئين، فاختار الأوضح: التاني بيكتب الحاجات المشتركة مرة واحدة. (لو واحد منهم ملفوف في [[<div>]] زيادة، الوصف اختلف والكلام بيضيع.)

---

## ٤. متغير: لما الشروط تكتر

[[? :]] جوه [[? :]] بتتقري بالعافية. اطلع بيها فوق، بـ [[if]] عادية ومتغير، والـ JSX يفضل نضيف:

~~~react 130 غيّر الرقم في الكود App.jsx
function Status({ ahead }) {
  let message = <p>قدّامك {ahead}. خليك في البيت</p>
  if (ahead <= 3) {
    message = <p>قدّامك {ahead}. انزل دلوقتي</p>
  }
  if (ahead === 0) {
    message = <h3>دورك!</h3>
  }
  return <section>{message}</section>
}

export default function App() {
  return <Status ahead={2} />
}
~~~

أطول شكل، وأسهل واحد تزوّد عليه حالة. ولو كل حالة كبيرة، اعملها component.

---

## الخلاصة

| الحالة | تكتب |
|---|---|
| الشاشة كلها مختلفة (بيحمّل، غلط) | [[if (isLoading) return …]] |
| شكلين في نفس المكان | [[{isFull ? 'اتملى' : 'احجز'}]] |
| حاجة أو ولا حاجة | [[{count > 0 && …}]]، والشمال آه أو لأ |
| ٣ حالات أو أكتر | متغير بـ [[let]] و [[if]] |
| ولا حاجة خالص | [[return null]]، والأحسن الشرط عند الأب |`,
          lines: [
            R`العدد، وبيحمّل ولا لأ، ورسالة غلط ممكن متجيش.`,
            R`بياخد التلات قيم بالاسم من الـ props.`,
            R`أول حالة: رجّع وخلاص.`,
            R`تاني حالة: الرسالة بدل البيانات.`,
            R`من هنا مفيش تحميل ولا غلط.`,
            R`إطار العنوان والعدد مع بعض.`,
            R`عنوان بيتغير لو اليوم فاضي.`,
            R`سطر بيظهر لو فيه حجوزات بس، والشرط [[> 0]].`,
            R`قفلة [[<section>]]: الشاشة العادية خلصت.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**صلّح:** كارت بيعرض «تعليقات» و«متوسط التقييم» لو موجودين. فرع جديد من غير تعليقات بيعرض 0 و NaN. (من قسم ١)`,
              done: R`الفرع الجديد: الاسم بس. والقديم: 4 تعليقات ومتوسط 4.5.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`function Branch({ name, reviews, stars }) {
  const average = stars / reviews
  return (
    <article>
      <h3>{name}</h3>
      {reviews && <p className="n">{reviews} تعليقات</p>}
      {average && <p className="avg">المتوسط {average}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Branch name="المعادي" reviews={4} stars={18} />
      <Branch name="فرع جديد" reviews={0} stars={0} />
    </main>
  )
}`,
                checks: [
                  { say: R`المعادي: 4 تعليقات، والمتوسط 4.5`, run: R`const a = $$('article')[0]; return !!a && a.textContent.includes('4 تعليقات') && a.textContent.includes('4.5')` },
                  { say: R`الفرع الجديد: الاسم بس، من غير [[0]] ولا [[NaN]]`, run: R`const a = $$('article')[1]; return !!a && a.textContent.trim() === 'فرع جديد'` },
                  { say: R`وفرع بتعليق واحد: المتوسط بيظهر`, run: R`const b = await render('Branch', { name: 'طنطا', reviews: 1, stars: 5 }); return /1 تعليقات/.test(b.textContent) && /5/.test(b.textContent.replace('طنطا', ''))` },
                  { say: R`متوسط صفر حقيقي بيظهر، وأي فرع تاني من غير تعليقات بيظهر باسمه بس`, run: R`const b = await render('Branch', { name: 'طنطا', reviews: 3, stars: 0 }), c = await render('Branch', { name: 'بنها', reviews: 0, stars: 0 }); return /3 تعليقات/.test(b.textContent) && /المتوسط\s*0/.test(b.textContent) && text(c) === 'بنها'` }
                ],
                bad: [
                  { why: "الشرط الأول بس اتصلّح، والـ NaN فاضلة", code: R`function Branch({ name, reviews, stars }) {
  const average = stars / reviews
  return <article><h3>{name}</h3>{reviews > 0 && <p>{reviews} تعليقات</p>}{average && <p>المتوسط {average}</p>}</article>
}
export default function App() {
  return <main><Branch name="المعادي" reviews={4} stars={18} /><Branch name="فرع جديد" reviews={0} stars={0} /></main>
}` },
                  { why: "الصفر اتبدّل بـ null في الأب بدل الشرط", code: R`function Branch({ name, reviews, stars }) {
  const average = stars / reviews
  return <article><h3>{name}</h3>{reviews && <p>{reviews} تعليقات</p>}{average && <p>المتوسط {average}</p>}</article>
}
export default function App() {
  return <main><Branch name="المعادي" reviews={4} stars={18} /><Branch name="فرع جديد" reviews={null} stars={null} /></main>
}` },
                  { why: "!!average: خبّت الـ NaN، وخبّت معاه متوسط صفر حقيقي", code: R`function Branch({ name, reviews, stars }) {
  const hasReviews = reviews > 0
  return (
    <article>
      <h3>{name}</h3>
      {hasReviews && <p className="n">{reviews} تعليقات</p>}
      {!!(stars / reviews) && <p className="avg">المتوسط {stars / reviews}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Branch name="المعادي" reviews={4} stars={18} />
      <Branch name="فرع جديد" reviews={0} stars={0} />
    </main>
  )
}` },
                  { why: "average || null: نفس الغلطة بشكل تاني", code: R`function Branch({ name, reviews, stars }) {
  const hasReviews = reviews > 0
  return (
    <article>
      <h3>{name}</h3>
      {hasReviews && <p className="n">{reviews} تعليقات</p>}
      {stars > 0 && <p className="avg">المتوسط {stars / reviews}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Branch name="المعادي" reviews={4} stars={18} />
      <Branch name="فرع جديد" reviews={0} stars={0} />
    </main>
  )
}` },
                  { why: "الفرع الجديد اتكتب بإيدك في App من غير Branch", code: R`function Branch({ name, reviews, stars }) {
  const hasReviews = true
  return (
    <article>
      <h3>{name}</h3>
      {hasReviews && <p className="n">{reviews} تعليقات</p>}
      {hasReviews && <p className="avg">المتوسط {stars / reviews}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Branch name="المعادي" reviews={4} stars={18} />
      <article><h3>فرع جديد</h3></article>
    </main>
  )
}` }
                ],
                also: [R`function Branch({ name, reviews, stars }) {
  if (reviews === 0) return <article><h3>{name}</h3></article>
  return <article><h3>{name}</h3><p>{reviews} تعليقات</p><p>المتوسط {stars / reviews}</p></article>
}
export default function App() {
  return <main><Branch name="المعادي" reviews={4} stars={18} /><Branch name="فرع جديد" reviews={0} stars={0} /></main>
}`] },
              sol: R`~~~react 210 App.jsx
function Branch({ name, reviews, stars }) {
  const hasReviews = reviews > 0
  return (
    <article>
      <h3>{name}</h3>
      {hasReviews && <p className="n">{reviews} تعليقات</p>}
      {hasReviews && <p className="avg">المتوسط {stars / reviews}</p>}
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Branch name="المعادي" reviews={4} stars={18} />
      <Branch name="فرع جديد" reviews={0} stars={0} />
    </main>
  )
}
~~~

- سؤال واحد باسم ([[hasReviews]])، والاتنين معتمدين عليه.
- [[0 / 0]] بتطلع [[NaN]]، و [[NaN]] «لأ» بس بتترسم.
- **نص التصليح:** [[!!average && …]] تخفي الـ NaN، وتخفي كمان متوسط صفر حقيقي لو حصل. اسأل عن السبب (فيه تعليقات؟) مش عن الناتج.` },
            { lvl: "تطبيق", t: R`**اكتب كل الحالات:** [[Queue]] بياخد [[isLoading]] و [[error]] و [[waiting]]. المطلوب بالترتيب ده: «بنحمّل…» لو بيحمّل، ورسالة [[error]] لو موجودة، و«مفيش حد مستني» لو صفر، وغير كده «مستنيين» والعدد. (من قسم ٢)`,
              done: R`كل كارت فيه جملة واحدة بالظبط.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`function Queue({ isLoading, error, waiting }) {
  return <p>مستنيين {waiting}</p>
}

export default function App() {
  return (
    <main>
      <Queue isLoading={true} waiting={0} />
      <Queue isLoading={false} error="السيرفر مش بيرد" waiting={0} />
      <Queue isLoading={false} waiting={0} />
      <Queue isLoading={false} waiting={6} />
    </main>
  )
}`,
                checks: [
                  { say: R`الأول «بنحمّل»، والتاني رسالة الغلط`, run: R`const p = $$('main > *').map(x => x.textContent); return p.length === 4 && /بنحم[\u064B-\u0652]*ل/.test(p[0]) && !p[0].includes('مفيش') && p[1].includes('السيرفر مش بيرد') && !p[1].includes('مفيش')` },
                  { say: R`التالت «مفيش حد مستني»، والرابع فيه [[6]]، ولو مستني واحد بس يظهر [[1]]`, run: R`const p = $$('main > *').map(x => x.textContent); if (p.length !== 4 || !p[2].includes('مفيش حد مستني') || !p[3].includes('6') || p[3].includes('مفيش')) return false; const q = await render('Queue', { isLoading: false, waiting: 1 }); return q.textContent.includes('1') && !q.textContent.includes('مفيش')` },
                  { say: R`رجع يحمّل بعد غلط: «بنحمّل» بس`, run: R`const q = await render('Queue', { isLoading: true, error: 'قديمة', waiting: 3 }); return /بنحم[\u064B-\u0652]*ل/.test(q.textContent) && !q.textContent.includes('قديمة') && !q.textContent.includes('3')` },
                  { say: R`وغلط ومعاه عدد قديم: الرسالة بس`, run: R`const q = await render('Queue', { isLoading: false, error: 'النت قطع', waiting: 3 }); return q.textContent.includes('النت قطع') && !q.textContent.includes('3')` },
                  { say: R`الجملة لوحدها: مفيش صفر جنب «مفيش حد مستني»، و«مستنيين 6» كاملة`, run: R`const p = $$('main > *').map(x => x.textContent.trim()); return p[2] === 'مفيش حد مستني' && /^مستنيين\s*6$/.test(p[3])` }
                ],
                bad: [
                  { why: "الفاضي متفحوص الأول، فبيغلب التحميل والغلط", code: R`function Queue({ isLoading, error, waiting }) {
  if (waiting === 0) return <p>مفيش حد مستني</p>
  if (isLoading) return <p>بنحمّل…</p>
  if (error) return <p>{error}</p>
  return <p>مستنيين {waiting}</p>
}
export default function App() {
  return <main><Queue isLoading={true} waiting={0} /><Queue isLoading={false} error="السيرفر مش بيرد" waiting={0} /><Queue isLoading={false} waiting={0} /><Queue isLoading={false} waiting={6} /></main>
}` },
                  { why: "كل حالة بـ && لوحدها، فبيظهروا مع بعض", code: R`function Queue({ isLoading, error, waiting }) {
  return <div>{isLoading && <p>بنحمّل…</p>}{error && <p>{error}</p>}{waiting === 0 ? <p>مفيش حد مستني</p> : <p>مستنيين {waiting}</p>}</div>
}
export default function App() {
  return <main><Queue isLoading={true} waiting={0} /><Queue isLoading={false} error="السيرفر مش بيرد" waiting={0} /><Queue isLoading={false} waiting={0} /><Queue isLoading={false} waiting={6} /></main>
}` },
                  { why: "الغلط قبل التحميل: رسالة قديمة بتفضل وانت بتحاول تاني", code: R`function Queue({ isLoading, error, waiting }) {
  if (error) return <p>{error}</p>
  if (isLoading) return <p>بنحمّل…</p>
  if (waiting === 0) return <p>مفيش حد مستني</p>
  return <p>مستنيين {waiting}</p>
}
export default function App() {
  return <main><Queue isLoading={true} waiting={0} /><Queue isLoading={false} error="السيرفر مش بيرد" waiting={0} /><Queue isLoading={false} waiting={0} /><Queue isLoading={false} waiting={6} /></main>
}` },
                  { why: "صفر طالع جنب «مفيش حد مستني»", code: R`function Queue({ isLoading, error, waiting }) {
  if (isLoading) return <p>بنحمّل…</p>
  if (error) return <p role="alert">{error}</p>
  if (waiting === 0) return <p>مفيش حد مستني {waiting}</p>
  return <p>مستنيين {waiting}</p>
}

export default function App() {
  return (
    <main>
      <Queue isLoading={true} waiting={0} />
      <Queue isLoading={false} error="السيرفر مش بيرد" waiting={0} />
      <Queue isLoading={false} waiting={0} />
      <Queue isLoading={false} waiting={6} />
    </main>
  )
}` },
                  { why: "الرقم لوحده من غير كلمة «مستنيين»", code: R`function Queue({ isLoading, error, waiting }) {
  if (isLoading) return <p>بنحمّل…</p>
  if (error) return <p role="alert">{error}</p>
  if (waiting === 0) return <p>مفيش حد مستني</p>
  return <p>{waiting}</p>
}

export default function App() {
  return (
    <main>
      <Queue isLoading={true} waiting={0} />
      <Queue isLoading={false} error="السيرفر مش بيرد" waiting={0} />
      <Queue isLoading={false} waiting={0} />
      <Queue isLoading={false} waiting={6} />
    </main>
  )
}` }
                ],
                also: [R`function Queue(props) {
  let message = 'مستنيين ' + props.waiting
  if (props.waiting === 0) message = 'مفيش حد مستني'
  if (props.error) message = props.error
  if (props.isLoading) message = 'بنحمّل…'
  return <section><p>{message}</p></section>
}
export default function App() {
  return <main><Queue isLoading={true} waiting={0} /><Queue isLoading={false} error="السيرفر مش بيرد" waiting={0} /><Queue isLoading={false} waiting={0} /><Queue isLoading={false} waiting={6} /></main>
}`] },
              sol: R`~~~react 210 App.jsx
function Queue({ isLoading, error, waiting }) {
  if (isLoading) return <p>بنحمّل…</p>
  if (error) return <p role="alert">{error}</p>
  if (waiting === 0) return <p>مفيش حد مستني</p>
  return <p>مستنيين {waiting}</p>
}

export default function App() {
  return (
    <main>
      <Queue isLoading={true} waiting={0} />
      <Queue isLoading={false} error="السيرفر مش بيرد" waiting={0} />
      <Queue isLoading={false} waiting={0} />
      <Queue isLoading={false} waiting={6} />
    </main>
  )
}
~~~

- الترتيب هو الحل كله. وهو بيحمّل العدد صفر لأنه **لسه موصلش**، فلو سألت عن الصفر الأول هتقول «مفيش حد» وانت مش عارف.
- **الغلطة الشائعة:** [[&&]] لكل حالة. مش بيمنعوا بعض، فبتظهر جملتين. لما الحالات واحدة بس تنفع، [[if]] و [[return]].` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** اكتب اللي هيظهر جوه كل [[<li>]]، من غير ما تشغّل. (من قسم ١)

~~~jsx
<li>{0 && 'أ'}</li>
<li>{'' && 'أ'}</li>
<li>{'0' && 'أ'}</li>
<li>{[] && 'أ'}</li>
<li>{null || 'أ'}</li>
<li>{0 ?? 'أ'}</li>
~~~`,
              done: R`٦ إجابات، ومعاهم السبب للتالت والسادس.`,
              sol: R`~~~react 210 App.jsx
export default function App() {
  return (
    <ol>
      <li>{0 && 'أ'}</li>
      <li>{'' && 'أ'}</li>
      <li>{'0' && 'أ'}</li>
      <li>{[] && 'أ'}</li>
      <li>{null || 'أ'}</li>
      <li>{0 ?? 'أ'}</li>
    </ol>
  )
}
~~~

~~~text الناتج
1: 0      2: فاضي    3: أ
4: أ      5: أ       6: 0
~~~

- **التالت:** [['0']] نص فيه حرف، والنص اللي مش فاضي «آه». بيقابلك لما الرقم ييجي من خانة أو من سيرفر كنص.
- **السادس:** [[??]] بتهتم بـ [[null]] و [[undefined]] بس، فالصفر عدّى زي ما هو.
- **الرابع:** عشان كده [[{list && …}]] مبتخبّيش قايمة فاضية.` },
            { lvl: "تطبيق", t: R`**فك الـ ternary:** [[Ticket]] شغال، بس [[? :]] جوه بعضها ومتكررة ٣ مرات. اكتب كل حالة في مكان واحد، وزوّد حالة رابعة [['late']]: العنوان «اتأخرت»، والنص «كلّم الاستقبال»، والـ class اسمها [[late]]. (من قسم ٤)`,
              done: R`٤ كروت صح. وراجعها بعينك: كل كلام حالة [[late]] في مكان واحد، مش متفرّق في ٣ سطور.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`function Ticket({ status }) {
  return (
    <article className={status === 'waiting' ? 'waiting' : status === 'now' ? 'now' : 'done'}>
      <h3>{status === 'waiting' ? 'لسه بدري' : status === 'now' ? 'دورك' : 'خلصت'}</h3>
      <p>{status === 'waiting' ? 'خليك في البيت' : status === 'now' ? 'ادخل دلوقتي' : 'شكرًا لزيارتك'}</p>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Ticket status="waiting" />
      <Ticket status="now" />
      <Ticket status="done" />
      <Ticket status="late" />
    </main>
  )
}`,
                checks: [
                  { say: R`التلات حالات القديمة زي ما هي`, run: R`const a = $$('article'); return a.length > 2 && ['waiting|لسه بدري|خليك في البيت', 'now|دورك|ادخل دلوقتي', 'done|خلصت|شكرًا لزيارتك'].every((l, i) => { const [name, title, line] = l.split('|'); return a[i].classList.contains(name) && a[i].querySelector('h3')?.textContent === title && a[i].querySelector('p')?.textContent === line })` },
                  { say: R`[[late]]: «اتأخرت»، و«كلّم الاستقبال»، والـ class`, run: R`const x = $$('article')[3]; return !!x && x.className.split(' ').includes('late') && !!x.querySelector('h3') && x.querySelector('h3').textContent === 'اتأخرت' && /كل[\u064B-\u0652]*م الاستقبال/.test(x.textContent)` },
                  { say: R`ولما الحالة تتغير من [[waiting]] لـ [[late]]، التلاتة بيتبدّلوا مع بعض`, run: R`const t = await render('Ticket', { status: 'waiting' }); const a = t.querySelector('article'); if (!a || !a.classList.contains('waiting')) return false; await t.set({ status: 'late' }); const b = t.querySelector('article'); return !!b && b.classList.contains('late') && !b.classList.contains('waiting') && b.textContent.includes('اتأخرت') && !b.textContent.includes('خليك')` }
                ],
                bad: [
                  { why: "الحالة الجديدة اتزوّدت في العنوان والـ class، والنص اتنسي", code: R`function Ticket({ status }) {
  return (
    <article className={status}>
      <h3>{status === 'waiting' ? 'لسه بدري' : status === 'now' ? 'دورك' : status === 'late' ? 'اتأخرت' : 'خلصت'}</h3>
      <p>{status === 'waiting' ? 'خليك في البيت' : status === 'now' ? 'ادخل دلوقتي' : 'شكرًا لزيارتك'}</p>
    </article>
  )
}
export default function App() {
  return <main><Ticket status="waiting" /><Ticket status="now" /><Ticket status="done" /><Ticket status="late" /></main>
}` },
                  { why: "الـ class اتنسي في الحالة الجديدة", code: R`function Ticket({ status }) {
  let title = 'خلصت'
  let text = 'شكرًا لزيارتك'
  let name = 'done'
  if (status === 'waiting') { title = 'لسه بدري'; text = 'خليك في البيت'; name = 'waiting' }
  if (status === 'now') { title = 'دورك'; text = 'ادخل دلوقتي'; name = 'now' }
  if (status === 'late') { title = 'اتأخرت'; text = 'كلّم الاستقبال' }
  return <article className={name}><h3>{title}</h3><p>{text}</p></article>
}
export default function App() {
  return <main><Ticket status="waiting" /><Ticket status="now" /><Ticket status="done" /><Ticket status="late" /></main>
}` }
                ],
                also: [R`function Ticket({ status }) {
  if (status === 'waiting') return <article className="waiting"><h3>لسه بدري</h3><p>خليك في البيت</p></article>
  if (status === 'now') return <article className="now"><h3>دورك</h3><p>ادخل دلوقتي</p></article>
  if (status === 'late') return <article className="late"><h3>اتأخرت</h3><p>كلّم الاستقبال</p></article>
  return <article className="done"><h3>خلصت</h3><p>شكرًا لزيارتك</p></article>
}
export default function App() {
  return <main><Ticket status="waiting" /><Ticket status="now" /><Ticket status="done" /><Ticket status="late" /></main>
}`, R`const messages = {
  waiting: { title: 'لسه بدري', text: 'خليك في البيت' },
  now: { title: 'دورك', text: 'ادخل دلوقتي' },
  done: { title: 'خلصت', text: 'شكرًا لزيارتك' },
  late: { title: 'اتأخرت', text: 'كلّم الاستقبال' },
}

function Ticket({ status }) {
  const { title, text } = messages[status]
  return (
    <article className={'ticket ' + status}>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Ticket status="waiting" />
      <Ticket status="now" />
      <Ticket status="done" />
      <Ticket status="late" />
    </main>
  )
}`] },
              sol: R`~~~react 260 App.jsx
const messages = {
  waiting: { title: 'لسه بدري', text: 'خليك في البيت' },
  now: { title: 'دورك', text: 'ادخل دلوقتي' },
  done: { title: 'خلصت', text: 'شكرًا لزيارتك' },
  late: { title: 'اتأخرت', text: 'كلّم الاستقبال' },
}

function Ticket({ status }) {
  const { title, text } = messages[status]
  return (
    <article className={status}>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}

export default function App() {
  return (
    <main>
      <Ticket status="waiting" />
      <Ticket status="now" />
      <Ticket status="done" />
      <Ticket status="late" />
    </main>
  )
}
~~~

- الشروط اختفت خالص: الحالة بقت **مفتاح** في object. ده أنضف حل لما كل حالة ليها نفس الخانات.
- [[if]] و [[return]] لكل حالة سليم برضه، وأحسن لو الشكل نفسه بيختلف.
- [[messages[status] ]] مع حالة مش موجودة بيطلع [[undefined]] والصفحة تقع. ده عيبها: قايمة الحالات لازم تبقى كاملة.` }
          ],
          sol: R`في أول سطر، قبل [[if (isLoading)]]: [[if (isClosed) return <p>الفرع قافل النهارده</p>]]، و [[isClosed]] تتزوّد في الـ props. الترتيب هو الأولوية: لو حطيتها بعد [[isLoading]]، الزائر هيستنى التحميل عشان يعرف إن الفرع قافل.`,
          ref: [{ t: "React: Conditional Rendering", url: "https://react.dev/learn/conditional-rendering" }, { t: "React: Are these two examples fully equivalent?", url: "https://react.dev/learn/conditional-rendering#are-these-two-examples-fully-equivalent" }]
        },
        {
          cmd: "قواعد الـ hooks",
          title: "ليه الـ hooks مينفعش تتنادى جوه if أو loop؟",
          learn: R`React بتعرف كل [[useState]] بترتيبه مش باسمه، وده السبب ورا القاعدتين. وتعرف الرسايل اللي بتطلع لما تكسرهم، وتصلّح «Invalid hook call» حتى لو كودك سليم.`,
          out: R`شاشة بتبدّل بين حالتين من غير ما state تروح للمكان الغلط، والـ lint ساكت.`,
          pre: [{ to: "react/useState", why: R`كل نسخة ليها ذاكرة برّه الدالة` }, { to: "react/conditional rendering", why: R`الـ [[if]] قبل الـ [[return]]` }],
          desc: R`Hook يعني دالة من React اسمها بيبدأ بـ [[use]]، زي [[useState]]. وليها قاعدتين: تتنادى في **أول الـ component** (مش جوه [[if]] ولا loop ولا بعد [[return]])، ومن **component أو hook** بس. مش ذوق: React بتحفظ القيم بالترتيب، ولو الترتيب اتغير القيم بتتلخبط. هنا هتشوف اللخبطة بعينك.`,
          example: R`import { useState } from 'react'

export default function Profile({ userId }: { userId: string | null }) {
  const [tab, setTab] = useState('حجوزاتي')
  if (!userId) return <p>ادخل الأول</p>
  return (
    <section>
      <h3>{tab}</h3>
      <button onClick={() => setTab('فواتيري')}>فواتيري</button>
    </section>
  )
}`,
          try: R`في صندوق قسم ٢، انقل سطر [[useState]] التاني لفوق الـ [[if]]، وبعدين اعمل نفس الخطوات. الاسم والملحوظة فضلوا؟`,
          flag: "script",
          deep: {
            why: R`كان ممكن React تطلب منك اسم لكل قيمة، زي [[useState('name', 'سلمى')]]. كانوا هيتخبطوا أول ما hook يستخدم hook تاني بنفس الاسم. الترتيب بيحلها من غير أسامي، والتمن قاعدة واحدة: متغيّرش الترتيب.`,
            how: R`لكل component على الشاشة React ماسكة قايمة خانات. مع كل رسمة بتبدأ من الأولى، وكل نداء hook بياخد اللي بعدها. الاسم اللي انت كاتبه في [[const [name, …] ]] مبيوصلهاش. ولو عدد النداءات اتغير بين رسمتين بتوقّف بـ error، ولو العدد ثابت والمعنى اتغير مش هتعرف.`,
            when: R`القاعدة على كل hook: بتاعة React، ومن المكتبات، واللي هتكتبها انت. والاستثناء [[use]] (هتقابلها بعدين): ينفع في شرط وفي loop، بس مش جوه [[try/catch]].`,
            mistakes: R`[[if (…) return]] وبعدها [[useState]] (قسم ٢). و state مختلفة في كل فرع من [[if]] (المشكلة فوق): دي أخطرهم لأنها ساكتة. وتسكّت القاعدة بتعليق [[eslint-disable]]، فتكتشفها من زبون.`
          },
          teach: R`## المشكلة: لون الصبغة «ألم في الضرس»

فورم بيسأل سؤال مختلف حسب المكان. كل فرع من الـ [[if]] فيه [[useState]] بتاعه. **توقّع:** لما تدوس «عيادة / صالون»، خانة اللون هيبقى فيها إيه؟

~~~react 130 دوس الزرار App.jsx
import { useState } from 'react'

function Question({ kind }) {
  if (kind === 'clinic') {
    const [symptom, setSymptom] = useState('ألم في الضرس')
    return <p>الشكوى: <input value={symptom} onChange={e => setSymptom(e.target.value)} /></p>
  } else {
    const [color, setColor] = useState('بني')
    return <p>لون الصبغة: <input value={color} onChange={e => setColor(e.target.value)} /></p>
  }
}

export default function App() {
  const [kind, setKind] = useState('clinic')
  return (
    <main>
      <Question kind={kind} />
      <button onClick={() => setKind(kind === 'clinic' ? 'salon' : 'clinic')}>عيادة / صالون</button>
    </main>
  )
}
~~~

[[color]] قيمتها «ألم في الضرس». متغير تاني، وسطر تاني، وقيمة ابتدائية تانية، ومفيش أي رسالة في الـ Console.

---

## ١. React بتعرف القيمة بترتيبها

لكل component على الشاشة React ماسكة **صف خانات**. أول hook بيتنادى بياخد الأولى، والتاني التانية:

| | الخانة الأولى |
|---|---|
| أول رسمة (عيادة) | [[useState('ألم في الضرس')]]: الخانة فاضية، فاتحفظت |
| بعد الضغطة (صالون) | [[useState('بني')]]: الخانة مليانة، فرجّعت اللي فيها |

[[color]] و [[symptom]] أسامي عندك انت. اللي React شايفاه «أول hook في الـ component»، فادّته أول خانة. عشان كده لازم **نفس الـ hooks، بنفس الترتيب، في كل رسمة**.

### state مختلفة لكل حالة

(في الوثائق: I need different state for different scenarios). الشرط يدخل **جوه** القوسين، والـ hook نفسه يفضل ثابت:

~~~jsx
const [answer, setAnswer] = useState(kind === 'clinic' ? 'ألم في الضرس' : 'بني')
~~~

ده حل وثائق React، وبيكفي لو [[kind]] ثابت طول عمر الـ component: القيمة الابتدائية بتتقري مرة. لو بيتغير زي عندنا، اكتب الاتنين [[useState]] فوق، أو الأنضف: [[ClinicQuestion]] و [[SalonQuestion]]، كل واحد بـ state بتاعه، والأب يختار.

---

## ٢. لما العدد نفسه يتغير

هنا الـ hook التاني بعد [[return]] بدري. اكتب في الخانتين، ودوس:

~~~react 170 دوس «اخرج» App.jsx
import { useState } from 'react'

function Booking({ isOut }) {
  const [name, setName] = useState('سلمى')
  if (isOut) return <p>خرجت. اسمك كان {name}</p>
  const [note, setNote] = useState('')
  return (
    <p>
      <input value={name} onChange={e => setName(e.target.value)} />{' '}
      <input value={note} onChange={e => setNote(e.target.value)} placeholder="ملحوظة" />
    </p>
  )
}

export default function App() {
  const [isOut, setIsOut] = useState(false)
  return (
    <main>
      <Booking isOut={isOut} />
      <button onClick={() => setIsOut(!isOut)}>اخرج / ادخل</button>
    </main>
  )
}
~~~

~~~text الـ Console
Error: Rendered fewer hooks than expected. This may be caused by an accidental early return statement.
~~~

كانوا اتنين وبقوا واحد، فـ React وقفت بدل ما تلخبط. وفي العكس (يبدأ خارج وبعدين يدخل) الرسالة [[Rendered more hooks than during the previous render.]]

**وفيه حالة أسوأ:** لو مفيش **ولا** hook قبل الـ [[return]]، مفيش رسالة خالص. جرّبها في نفس الصندوق: انقل أول [[useState]] تحت سطر الـ [[if]]، وخلّي الـ [[if]] ترجّع [[<p>خرجت</p>]] بس. غيّر الاسم لـ «كريم»، واخرج وادخل: رجع «سلمى». الذاكرة اتمسحت في صمت.

التصليح واحد: كل الـ hooks فوق، وبعدهم الشروط.

---

## ٣. القاعدتين، وكل اللي بيكسرهم

### [[rules-of-hooks]]: اللي بيمسكها قبلك

شغّلنا القاعدة دي من [[eslint-plugin-react-hooks]] 7.1.1 على كل شكل:

| الشكل | الـ lint قال |
|---|---|
| جوه [[if]] أو [[? :]] أو [[&&]]، أو بعد [[return]] | [[is called conditionally]]: متعلّق بشرط، فممكن ميتناداش |
| جوه loop | [[may be executed more than once]]: العدد ممكن يختلف كل رسمة |
| في دالة مكتوبة جوه [[onClick={() => …}]] أو جوه hook تاني | [[cannot be called inside a callback]]: هتتنادى بعدين، مش وقت الرسم |
| في دالة [[async]] | [[cannot be called in an async function]]: مفيش component بيبقى async في المتصفح |
| في class component | [[cannot be called in a class component]]: الـ hooks للدوال بس |
| برّه أي دالة، على مستوى الملف | [[cannot be called at the top level]]: مفيش component بيترسم هناك |
| في دالة ليها اسم عادي، زي [[handleClick]] أو [[helper]] | [[neither a React function component nor a custom React Hook function]]: لا component ولا hook |
| [[use]] جوه [[try/catch]] | [[cannot be called in a try/catch block]]: هي بتنفع في شرط و loop، بس مش هنا |
| [[useState]] جوه [[try/catch]] | **ولا حاجة** |

محتاج state لكل عنصر في قايمة؟ اعمل component للعنصر، والـ state جواه.

آخر سطر مهم: وثائق React بتمنع أي hook جوه [[try]] أو [[catch]] أو [[finally]]، والنسخة دي من الـ lint مسكت [[use]] بس. القاعدة أوسع من الأداة.

والسطر بتاع الدالة اللي ليها اسم بيشرح الأسامي: الـ lint بيعرف الـ component من **أول حرف كبير**، والـ hook من **[[use]] في الأول**. اسم غلط يعني فحص غلط.

---

## ٤. Invalid hook call

~~~text الـ Console
Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
~~~

وغالبًا تحتها [[Cannot read properties of null (reading 'useState')]]. معناها: hook اتنادى و React مش بترسم component دلوقتي. الرسالة نفسها فيها التلات أسباب، ابدأ بالتاني لأنه الأشهر:

- **كسرت القاعدة:** hook في دالة ضغطة أو على مستوى الملف. الـ lint بيقولك السطر.
- **[[react]] و [[react-dom]] مش نفس النسخة:** [[npm ls react react-dom]]. من React 19 دي ليها رسالة لوحدها: [[Incompatible React versions]]، وتحتها الرقمين.
- **نسختين React في المشروع:** كودك سليم والرسالة طالعة. دي اللي بتجنن.

### جرّبناها: مكتبة جايبة React معاها

عملنا باكدج صغيرة [[queue-badge]] كاتبة [[react]] في [[dependencies]] بنسخة تانية، وسطّبناها في مشروع Vite. الصفحة فضيت بالرسالة دي، والدليل:

~~~text npm ls react
+-- queue-badge@1.0.0
| $__bt-- react@19.2.0
+-- react-dom@19.3.1
| $__bt-- react@19.3.1 deduped
$__bt-- react@19.3.1
~~~

سطرين [[react]] من غير [[deduped]] = نسختين. [[react-dom]] بترسم بنسخة، والمكتبة بتنادي [[useState]] من التانية اللي مش بترسم حاجة. الحل عند صاحب المكتبة: ينقل [[react]] لـ [[peerDependencies]] («استخدم اللي عند المشروع»). ولحد ما يعملها، السطر ده في [[vite.config.ts]] رجّع الصفحة عندنا:

~~~ts vite.config.ts
resolve: { dedupe: ['react'] },
~~~

(ولو رابط المكتبة بـ [[npm link]]، ده نفسه ممكن يكون سبب النسختين. وثائق React بتقترح من فولدر المكتبة: [[npm link ../myapp/node_modules/react]]، ومع Yarn الـ resolutions. دول مجربناهمش.)

---

## الخلاصة

| القاعدة | يعني |
|---|---|
| أول الـ component بس | قبل أي [[if]] فيها [[return]]، ومش جوه شرط ولا loop ولا دالة ولا [[try]] |
| من component أو hook بس | مش من دالة عادية ولا class ولا مستوى الملف |
| شرط على القيمة | جوه القوسين: [[useState(a ? 1 : 2)]] |
| [[Rendered fewer / more hooks]] | فيه [[return]] أو شرط قبل hook |
| [[Invalid hook call]] | القاعدة اتكسرت، أو [[npm ls react]] فيها نسختين |

---

## للرجوع: إعدادات القاعدة

### [[additionalEffectHooks]]

لما توصل لوحدة الـ effects وتكتب hook بيلف [[useEffect]]، تقدر تقول للقاعدة تعامله زيه. من وثائق القاعدة (متاح من 6.1.1)، وبيتكتب مرة ويمشي على [[rules-of-hooks]] و [[exhaustive-deps]]:

~~~js eslint.config.js
settings: {
  'react-hooks': { additionalEffectHooks: '(useMyEffect|useCustomEffect)' },
},
~~~`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`[[userId]] نص، أو [[null]] لو محدش داخل.`,
            R`الذاكرة الأول، في كل رسمة.`,
            R`الشرط بعدها: الـ hook اتنادى خلاص.`,
            R`شكل الشاشة للي عامل دخول.`,
            R`إطار التاب الحالي والزرار.`,
            R`اسم التاب الحالي من الـ state.`,
            R`الضغطة بتغيّر التاب، والذاكرة بتفضل حتى لو خرج ودخل.`,
            R`قفلة [[<section>]]: شكل الداخل خلص.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**صنّف:** أنهي سليم وأنهي لأ؟ وللغلط قول الـ lint هيقول إيه. (من قسم ٣)

~~~jsx
// ١
function A({ list }) {
  const [open] = useState(list.length > 0)
  return <p>{open}</p>
}
// ٢
function B({ list }) {
  if (list.length === 0) return null
  const [open] = useState(true)
  return <p>{open}</p>
}
// ٣
function C() {
  const label = getLabel()
  const [n] = useState(0)
  return <p>{label}{n}</p>
}
// ٤
function getLabel() {
  const [lang] = useState('ar')
  return lang
}
// ٥
function D() {
  function handle() {
    const [x] = useState(0)
  }
  return <button onClick={handle}>x</button>
}
~~~`,
              done: R`٥ أحكام، والغلط منهم ٣.`,
              sol: R`~~~text
١ سليم      الشرط جوه القوسين، والـ hook ثابت
٢ غلط       is called conditionally ... after an early return?
٣ سليم      نداء دالة عادية قبله مش مشكلة، المهم مفيش return ولا شرط
٤ غلط       is called in function "getLabel" that is neither a React function component nor a custom React Hook function
٥ غلط       is called in function "handle" that is neither a React function component nor a custom React Hook function
~~~

- **٣ و ٤ مع بعض:** [[C]] شكلها سليم، بس بتنادي [[getLabel]] اللي جواها hook. التصليح إن اسمها يبقى [[useLabel]]: دلوقتي هي hook، والـ lint بيفحصها وبيفحص اللي بيناديها.
- **الخطأ الشائع في ٢:** «بس القايمة عمرها ما بتبقى فاضية». لحد أول فرع جديد.` },
            { lvl: "تطبيق", t: R`**صلّح:** فورم رأي. أول ما تبعت الصفحة بتقع بـ [[Rendered fewer hooks than expected]]. (من قسم ٢)`,
              done: R`بعد الإرسال «شكرًا»، و«رأي تاني» بيرجّع الفورم والكلام القديم لسه فيه.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [isSent, setIsSent] = useState(false)
  if (isSent) {
    return (
      <main>
        <h3>شكرًا</h3>
        <button id="again" onClick={() => setIsSent(false)}>رأي تاني</button>
      </main>
    )
  }
  const [message, setMessage] = useState('')
  return (
    <main>
      <input value={message} onChange={e => setMessage(e.target.value)} />{' '}
      <button id="send" onClick={() => setIsSent(true)}>ابعت</button>
    </main>
  )
}`,
                checks: [
                  { say: R`تكتب وتبعت: «شكرًا»، والصفحة مبتقعش`, run: R`await type('input', 'حلو'); await click('#send'); return !!$('h3') && /شكر/.test(text('h3'))` },
                  { say: R`«رأي تاني» بيرجّع الفورم`, run: R`await click('#send'); await click('#again'); return !!$('input') && !!$('#send')` },
                  { say: R`والكلام اللي اتكتب لسه موجود`, run: R`await type('input', 'حلو'); await click('#send'); await click('#again'); return $('input').value === 'حلو'` },
                  { say: R`بعد الإرسال الفورم مختفي، ونسخة تانية من الصفحة بتبدأ بخانة فاضية`, run: R`await type('input', 'حلو'); await click('#send'); const seen = x => !!x && !!x.offsetParent; if (seen($('#send')) || seen($('input'))) return false; await render('App'); return [...document.querySelectorAll('input')].filter(seen).map(x => x.value).join() === ''` }
                ],
                bad: [
                  { why: "state واحدة للكلام وللإرسال: الكلام بيضيع", code: R`import { useState } from 'react'
export default function App() {
  const [message, setMessage] = useState('')
  if (message === 'sent') return <main><h3>شكرًا</h3><button id="again" onClick={() => setMessage('')}>رأي تاني</button></main>
  return <main><input value={message} onChange={e => setMessage(e.target.value)} /><button id="send" onClick={() => setMessage('sent')}>ابعت</button></main>
}` },
                  { why: "الفورم اتنقل لـ component لوحده بالـ state بتاعته: الكلام بيروح معاه", code: R`import { useState } from 'react'
function Form({ onSend }) {
  const [message, setMessage] = useState('')
  return <main><input value={message} onChange={e => setMessage(e.target.value)} /><button id="send" onClick={onSend}>ابعت</button></main>
}
export default function App() {
  const [isSent, setIsSent] = useState(false)
  if (isSent) return <main><h3>شكرًا</h3><button id="again" onClick={() => setIsSent(false)}>رأي تاني</button></main>
  return <Form onSend={() => setIsSent(true)} />
}` },
                  { why: "«شكرًا» ظاهرة، والفورم لسه جنبها", code: R`import { useState } from 'react'
export default function App() { const [sent, setSent] = useState(false); const [m, setM] = useState('')
 return <main><input value={m} onChange={e => setM(e.target.value)} /><button id="send" onClick={() => setSent(true)}>ابعت</button>{sent && <><h3>شكرًا</h3><button id="again" onClick={() => setSent(false)}>رأي تاني</button></>}</main> }` },
                  { why: "الكلام محفوظ في متغير برّه الـ component", code: R`import { useState } from 'react'
let saved = ''
function Form({ onSend }) { const [m, setM] = useState(saved); return <main><input value={m} onChange={e => { saved = e.target.value; setM(saved) }} /><button id="send" onClick={onSend}>ابعت</button></main> }
export default function App() { const [sent, setSent] = useState(false); if (!sent) return <Form onSend={() => setSent(true)} />
 return <main><h3>شكرًا</h3><button id="again" onClick={() => setSent(false)}>رأي تاني</button></main> }` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [message, setMessage] = useState('')
  const [isSent, setIsSent] = useState(false)
  return <main>{isSent ? <><h3>شكرًا</h3><button id="again" onClick={() => setIsSent(false)}>رأي تاني</button></> : <><input value={message} onChange={e => setMessage(e.target.value)} /><button id="send" onClick={() => setIsSent(true)}>ابعت</button></>}</main>
}`] },
              sol: R`~~~react 150 App.jsx
import { useState } from 'react'

export default function App() {
  const [isSent, setIsSent] = useState(false)
  const [message, setMessage] = useState('')

  if (isSent) {
    return (
      <main>
        <h3>شكرًا</h3>
        <button id="again" onClick={() => setIsSent(false)}>رأي تاني</button>
      </main>
    )
  }
  return (
    <main>
      <input value={message} onChange={e => setMessage(e.target.value)} />{' '}
      <button id="send" onClick={() => setIsSent(true)}>ابعت</button>
    </main>
  )
}
~~~

- سطر واحد اتنقل. [[message]] بيتنادى حتى في شاشة الشكر، وده اللي بيخلّي الكلام يفضل.
- لو نقلت الفورم لـ component لوحده، الرسالة بتختفي بس الكلام كمان: الـ component بيتشال من الشاشة وذاكرته معاه. ده سليم لو **عايز** الفورم يفضى.` },
            { lvl: "تطبيق", t: R`**سؤال لكل مكان:** نفس مشكلة أول الدرس، والمطلوب المرة دي إن كل مكان يفتكر إجابته: تكتب شكوى، وتروح الصالون، وترجع تلاقيها. (من قسم ١)`,
              done: R`خانة الصالون بتبدأ «بني»، والشكوى اللي كتبتها مستنياك.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [kind, setKind] = useState('clinic')
  let field
  if (kind === 'clinic') {
    const [symptom, setSymptom] = useState('صداع')
    field = <input value={symptom} onChange={e => setSymptom(e.target.value)} />
  } else {
    const [color, setColor] = useState('بني')
    field = <input value={color} onChange={e => setColor(e.target.value)} />
  }
  return (
    <main>
      <p>{kind === 'clinic' ? 'الشكوى' : 'لون الصبغة'}: {field}</p>
      <button onClick={() => setKind(kind === 'clinic' ? 'salon' : 'clinic')}>بدّل</button>
    </main>
  )
}`,
                checks: [
                  { say: R`العيادة بتبدأ «صداع»، والصالون «بني»`, run: R`if ($('input')?.value !== 'صداع') return false; await click('button'); return $('input').value === 'بني'` },
                  { say: R`الشكوى بتفضل بعد ما تروح وترجع`, run: R`await type('input', 'ألم'); await click('button'); await click('button'); return $('input').value === 'ألم'` },
                  { say: R`واللون كمان، ومن غير ما يدخلوا في بعض`, run: R`await type('input', 'ألم'); await click('button'); await type('input', 'أحمر'); await click('button'); if ($('input').value !== 'ألم') return false; await click('button'); return $('input').value === 'أحمر'` },
                  { say: R`السؤال نفسه بيتغير: كلمة «الشكوى» مش باينة في الصالون`, run: R`await click('button'); return !!$('input') && !/الشكوى/.test(text('main'))` }
                ],
                bad: [
                  { why: "شرط جوه القوسين: القيمة الابتدائية بتتقري مرة", code: R`import { useState } from 'react'
export default function App() {
  const [kind, setKind] = useState('clinic')
  const [answer, setAnswer] = useState(kind === 'clinic' ? 'صداع' : 'بني')
  return <main><p><input value={answer} onChange={e => setAnswer(e.target.value)} /></p><button onClick={() => setKind(kind === 'clinic' ? 'salon' : 'clinic')}>بدّل</button></main>
}` },
                  { why: "الإجابة بترجع لأولها مع كل تبديل", code: R`import { useState } from 'react'
export default function App() {
  const [kind, setKind] = useState('clinic')
  const [answer, setAnswer] = useState('صداع')
  function handleSwitch() {
    const next = kind === 'clinic' ? 'salon' : 'clinic'
    setKind(next)
    setAnswer(next === 'clinic' ? 'صداع' : 'بني')
  }
  return <main><p><input value={answer} onChange={e => setAnswer(e.target.value)} /></p><button onClick={handleSwitch}>بدّل</button></main>
}` },
                  { why: "الإجابة بتتغير، والسؤال لسه «الشكوى»", code: R`import { useState } from 'react'

export default function App() {
  const [kind, setKind] = useState('clinic')
  const [symptom, setSymptom] = useState('صداع')
  const [color, setColor] = useState('بني')
  const isClinic = kind === 'clinic'

  return (
    <main>
      {isClinic
        ? <p>الشكوى: <input value={symptom} onChange={e => setSymptom(e.target.value)} /></p>
        : <p>الشكوى: <input value={color} onChange={e => setColor(e.target.value)} /></p>}
      <button onClick={() => setKind(isClinic ? 'salon' : 'clinic')}>بدّل</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [kind, setKind] = useState('clinic')
  const clinic = useState('صداع')
  const salon = useState('بني')
  const [value, setValue] = kind === 'clinic' ? clinic : salon
  return <main><p><input value={value} onChange={e => setValue(e.target.value)} /></p><button onClick={() => setKind(kind === 'clinic' ? 'salon' : 'clinic')}>بدّل</button></main>
}`] },
              sol: R`~~~react 130 App.jsx
import { useState } from 'react'

export default function App() {
  const [kind, setKind] = useState('clinic')
  const [symptom, setSymptom] = useState('صداع')
  const [color, setColor] = useState('بني')
  const isClinic = kind === 'clinic'

  return (
    <main>
      {isClinic
        ? <p>الشكوى: <input value={symptom} onChange={e => setSymptom(e.target.value)} /></p>
        : <p>لون الصبغة: <input value={color} onChange={e => setColor(e.target.value)} /></p>}
      <button onClick={() => setKind(isClinic ? 'salon' : 'clinic')}>بدّل</button>
    </main>
  )
}
~~~

- ٣ خانات ثابتة في كل رسمة، والشرط بيختار **اللي يتعرض** بس.
- [[useState(kind === 'clinic' ? … : …)]] مش بيحلها هنا: بتتقري أول رسمة، و [[kind]] بيتغير بعدها.` },
            { lvl: "تطبيق", t: R`**مين الجاني؟** صفحة بتقع بـ [[Invalid hook call]]، والـ lint نضيف، وده ناتج [[npm ls react]]. مين السبب؟ وإيه الدليل؟ وتعمل إيه النهارده، وإيه الحل الصح؟ (من قسم ٤)

~~~text npm ls react
clinic-app@0.0.0
+-- react-dom@19.3.1
| $__bt-- react@19.3.1 deduped
+-- react@19.3.1
+-- pretty-dates@2.1.0
| $__bt-- react@19.3.1 deduped
$__bt-- star-rating@0.4.0
  $__bt-- react@19.1.0
~~~`,
              done: R`اسم الباكدج، والسطر الدليل، وخطوتين.`,
              sol: R`~~~text
الجاني:     star-rating
الدليل:     react@19.1.0 تحتها، ومن غير deduped: نسخة تانية في node_modules/star-rating/node_modules/react
النهارده:   resolve: { dedupe: ['react'] } في vite.config.ts، وتجرّب النجوم تاني
الصح:       نسخة أحدث من star-rating، أو issue لصاحبها ينقل react من dependencies لـ peerDependencies
~~~

- [[deduped]] معناها «نفس النسخة اللي فوق»، فـ [[pretty-dates]] بريئة رغم إن اسم [[react]] مكتوب تحتها.
- [[dedupe]] بيجبر المكتبة تستخدم نسختك. لو كانت محتاجة نسخة مختلفة فعلًا ممكن تقع في حتة تانية، فجرّبها كلها.
- الـ lint بيفحص **كودك**، والمشكلة هنا في الباكدجات، فطبيعي إنه ساكت.` }
          ],
          sol: R`آه، الاتنين بيفضلوا: تكتب ملحوظة وتخرج وتدخل فتلاقيها، والرسالة مبتطلعش. عدد الـ hooks بقى اتنين في كل رسمة، والـ [[if]] بقت بتقرر اللي **يترسم** بس.`,
          ref: [{ t: "React: Rules of Hooks", url: "https://react.dev/reference/rules/rules-of-hooks" }, { t: "React: react-hooks/rules-of-hooks", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/rules-of-hooks" }, { t: "React: Invalid hook call warning", url: "https://react.dev/warnings/invalid-hook-call-warning" }]
        },
        {
          cmd: "map في JSX",
          title: "ارسم قايمة من array: map و filter",
          learn: R`تطلّع البيانات من الـ JSX لـ array، وترسم منها أي عدد بسطر واحد، وتعرض جزء منها بـ [[filter]]، وتمسك الغلطة اللي بتطلّع قايمة فاضية من غير error.`,
          out: R`قايمة خدمات بتتفلتر بزراير، وإضافة خدمة بقت سطر في array.`,
          pre: [{ to: "js/map و filter و reduce", why: R`الدرس كله مبني على [[map]] و [[filter]]` }, { to: "react/conditional rendering", why: R`رسالة «مفيش نتايج»` }],
          desc: R`لما نفس الشكل يتكرر ببيانات مختلفة، متكتبوش مرة لكل واحدة. حط البيانات في array، وخلّي [[map]] تحوّل كل عنصر فيها لـ JSX. React بتعرف ترسم array من العناصر ورا بعض، وكل عنصر محتاج [[key]]: اسم ثابت تعرفه بيه.`,
          example: R`type Service = { id: string; name: string; price: number }

export default function ServiceList({ services }: { services: Service[] }) {
  const cheap = services.filter((service) => service.price <= 300)
  return (
    <ul>
      {cheap.map((service) => (
        <li key={service.id}>
          {service.name}: {service.price} جنيه
        </li>
      ))}
    </ul>
  )
}`,
          try: R`في صندوق قسم ١ امسح [[key={service.id}]] وبص على الـ Console. وبعدين حط [[key="x"]] لكل العناصر. الرسالة اتغيرت لإيه؟`,
          flag: "script",
          deep: {
            why: R`البيانات بتيجي من سيرفر، وعددها بيتغير كل يوم. الـ JSX المكتوب بالإيد عدده ثابت. لما تفصل البيانات عن الشكل، شكل واحد بيخدم ٣ عناصر أو ٣٠٠.`,
            how: R`[[map]] بتعدّي على الـ array وتنادي دالتك لكل عنصر، وبترجّع array جديدة فيها اللي رجع من كل نداء. هنا اللي بيرجع JSX، فالناتج array من elements. ولما [[{ }]] يلاقي array، React بترسم اللي فيها بالترتيب، من غير ما تزوّد أي عنصر حواليها.`,
            when: R`أي حاجة بتتكرر: صفوف جدول، وكروت، و [[<option>]]، وتابات. ولو عندك ٣ حاجات ثابتة عمرها ما هتزيد، اكتبهم بإيدك عادي.`,
            mistakes: R`قوس [[{ }]] بعد السهم من غير [[return]] (قسم ٣). وتنسى الـ [[key]]، أو تحطه على عنصر جوه بدل العنصر اللي راجع من [[map]] (قسم ١). و [[{list && …}]] عشان تخبّي قايمة فاضية: الـ array الفاضية «آه».`
          },
          teach: R`## المشكلة: خدمة جديدة = ٥ سطور نسخ ولزق

في صفحة «دورك» كتبت ٤ مرات [[<ServiceCard …>]]. الفرع زوّد ١٢ خدمة، والأسعار بتيجي من السيرفر. مين هيكتبهم؟ الشكل واحد، واللي بيختلف **البيانات** بس. افصلهم عن بعض.

---

## ١. من array لقايمة، في ٣ خطوات

~~~react 150 App.jsx
const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 },
]

export default function App() {
  const items = services.map(service => (
    <li key={service.id}>{service.name}: {service.price} جنيه</li>
  ))
  return <ul>{items}</ul>
}
~~~

1. **البيانات برّه** في array من objects.
2. **[[map]]** بتحوّل كل object لـ [[<li>]]. الناتج array فيها ٣ elements.
3. **[[{items}]]** بترسمهم ورا بعض جوه الـ [[<ul>]].

زوّد [[{ id: 'xray', name: 'أشعة', price: 200 }]] في الـ array: سطر واحد، والقايمة كبرت. وفي الشغل هتلاقي الـ [[map]] مكتوبة جوه الـ JSX على طول، من غير [[items]]. نفس الحاجة.

### كل عنصر عايز [[key]]

شيله وهتلاقي:

~~~text الـ Console
Each child in a list should have a unique "key" prop.
Check the render method of $__btApp$__bt.
~~~

الـ [[key]] اسم ثابت بيميّز العنصر عن **إخواته في نفس القايمة**. وقاعدتين دلوقتي:

- خده **من البيانات**: الـ id اللي جاي من قاعدة البيانات، أو أي حاجة مبتتكررش.
- مكانه العنصر **اللي راجع من [[map]]** مباشرة. لو بترجّع [[<ServiceCard />]]، يتحط عليه هو، مش على الـ [[<article>]] اللي جواه.

ليه React محتاجاه، وليه رقم الترتيب مينفعش؟ ده الدرس الجاي كله.

### ونوع الـ array في TypeScript

~~~tsx
type Service = { id: string; name: string; price: number }

function ServiceList({ services }: { services: Service[] }) {
~~~

[[Service[] ]] معناها «array، وكل عنصر فيها [[Service]]». وجوه الـ [[map]] المحرر بيعرف [[service]] لوحده.

---

## ٢. جزء من القايمة: [[filter]] وبعدها [[map]]

[[filter]] بترجّع array جديدة فيها اللي شرطه [[true]] بس. والاختيار نفسه state:

~~~react 190 دوس على الزراير App.jsx
import { useState } from 'react'

const branches = [
  { id: 1, name: 'عيادة النخيل', area: 'المعادي' },
  { id: 2, name: 'صالون ورد', area: 'المعادي' },
  { id: 3, name: 'مركز خطوة', area: 'سموحة' },
]

export default function App() {
  const [area, setArea] = useState('الكل')
  const shown = branches.filter(branch => area === 'الكل' || branch.area === area)

  return (
    <main>
      {['الكل', 'المعادي', 'سموحة', 'طنطا'].map(name => (
        <button key={name} onClick={() => setArea(name)}>{name}</button>
      ))}
      <ul>
        {shown.map(branch => <li key={branch.id}>{branch.name}</li>)}
      </ul>
      {shown.length === 0 && <p>مفيش فروع في {area} لسه</p>}
    </main>
  )
}
~~~

- الـ state **كلمة واحدة** ([[area]])، مش القايمة المتفلترة. القايمة بتتحسب منها كل رسمة، فمستحيل تبقى قديمة.
- الزراير نفسها [[map]] على array من نصوص. النص مبيتكررش، فينفع [[key]].
- «طنطا» ملهاش فروع، والسطر الأخير بيقولها. من غيره المستخدم هيشوف فراغ.

---

## ٣. القايمة فاضية، ومفيش أي رسالة

**توقّع:** نفس البيانات في القايمتين. ليه واحدة بس ظهرت؟

~~~react 170 لاقي الفرق App.jsx
const names = ['سلمى', 'كريم', 'هبة']

export default function App() {
  return (
    <main>
      <h3>الأولى</h3>
      <ul>{names.map(name => <li key={name}>{name}</li>)}</ul>
      <h3>التانية</h3>
      <ul>{names.map(name => { <li key={name}>{name}</li> })}</ul>
    </main>
  )
}
~~~

السهم وبعده تعبير: القيمة بترجع لوحدها. السهم وبعده [[{]]: ده **جسم دالة**، ولازم تكتب [[return]] بنفسك. التانية رجّعت [[undefined]] تلات مرات، و React مبترسمش [[undefined]]. عشان كده صمت تام.

~~~jsx
{names.map(name => {
  const label = name + '، مؤكد'
  return <li key={name}>{label}</li>
})}
~~~

استخدم [[{ }]] لما تحتاج سطر قبل الـ JSX، ومعاها [[return]]. وغير كده القوس [[( )]] زي قسم ١. وفي ملف [[.tsx]] مش هتبقى صامتة: المحرر و [[npm run build]] بيقولوا [[Type 'void[]' is not assignable to type 'ReactNode']]، يعني «الـ map دي مبترجّعش حاجة».

---

## الخلاصة

| عايز | تكتب |
|---|---|
| عنصر لكل واحد في array | [[{list.map(x => <li key={x.id}>…</li>)}]] |
| جزء منهم | [[list.filter(x => شرط)]] قبل الـ [[map]] |
| سطور قبل الـ JSX | [[x => { …; return <li>…</li> }]] |
| رسالة لو فاضية | [[{list.length === 0 && <p>…</p>}]] |
| [[key]] | من البيانات، وعلى العنصر اللي راجع من [[map]] |`,
          lines: [
            R`شكل الخدمة الواحدة: id واسم وسعر.`,
            R`بياخد array من الخدمات، مهما كان عددها.`,
            R`array جديدة فيها اللي سعرها 300 أو أقل.`,
            R`وصف القايمة اللي هتظهر.`,
            R`القايمة: عنصر واحد من برّه.`,
            R`لكل خدمة في [[cheap]] بيرجع [[<li>]]، والقوس [[(]] معناه إنها بترجع لوحدها.`,
            R`العنصر اللي راجع عليه [[key]] من البيانات.`,
            R`اسم الخدمة وسعرها من الـ object.`,
            R`قفلة عنصر الخدمة الواحدة جوه القايمة.`,
            R`قفلة الـ [[map]]: كل الخدمات بقت عناصر.`,
            R`قفلة القايمة: كل العناصر جواها.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**من مكتوب لـ [[map]]:** [[DoctorList]] فيه ٣ أسطر مكتوبين بالإيد. خلّيه ياخد prop اسمها [[doctors]] ويرسم اللي فيها، والأب يبعت الـ array الموجودة فوق. (من قسم ١)`,
              done: R`نفس الشكل، ولو زوّدت دكتور في الـ array بيظهر لوحده، والـ Console فاضي.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`const doctors = [
  { id: 'd1', name: 'د. سلمى', field: 'أسنان' },
  { id: 'd2', name: 'د. كريم', field: 'جلدية' },
  { id: 'd3', name: 'د. هبة', field: 'علاج طبيعي' },
]

function DoctorList() {
  return (
    <ul>
      <li>د. سلمى، أسنان</li>
      <li>د. كريم، جلدية</li>
      <li>د. هبة، علاج طبيعي</li>
    </ul>
  )
}

export default function App() {
  return <DoctorList />
}`,
                checks: [
                  { say: R`التلاتة ظاهرين بالترتيب، وكل واحد جنبه تخصصه`, run: R`const l = $$('ul li').map(x => x.textContent); return l.length >= 3 && /سلمى.*أسنان/.test(l[0]) && /كريم.*جلدية/.test(l[1]) && /هبة.*علاج طبيعي/.test(l[2])` },
                  { say: R`[[DoctorList]] بيرسم أي [[doctors]] يوصلوله: دكتورين تانيين`, run: R`const b = await render('DoctorList', { doctors: [{ id: 'x', name: 'د. نور', field: 'عيون' }, { id: 'y', name: 'د. علي', field: 'قلب' }] }); const l = [...b.querySelectorAll('li')].map(x => x.textContent); return l.length === 2 && /نور.*عيون/.test(l[0]) && /علي.*قلب/.test(l[1])` },
                  { say: R`الـ Console من غير تحذير [[key]]`, run: R`await render('DoctorList', { doctors: [{ id: 'x', name: 'د. نور', field: 'عيون' }, { id: 'y', name: 'د. نور', field: 'قلب' }] }); return $$('li').length >= 5 && logs('error').length === 0` },
                  { say: R`الـ [[key]] من بيانات الدكتور: لما الترتيب يتبدّل، صفه بيتنقل معاه`, run: R`const a = { id: 'x', name: 'نور', field: 'عيون' }, b = { id: 'y', name: 'علي', field: 'قلب' }; const l = await render('DoctorList', { doctors: [a, b] }); const li = l.querySelectorAll('li')[1]; if (!li) return false; await l.set({ doctors: [b, a] }); return l.querySelectorAll('li')[0] === li` }
                ],
                bad: [
                  { why: "من غير key", code: R`const doctors = [
  { id: 'd1', name: 'د. سلمى', field: 'أسنان' },
  { id: 'd2', name: 'د. كريم', field: 'جلدية' },
  { id: 'd3', name: 'د. هبة', field: 'علاج طبيعي' },
]
function DoctorList({ doctors }) {
  return <ul>{doctors.map(d => <li>{d.name}، {d.field}</li>)}</ul>
}
export default function App() { return <DoctorList doctors={doctors} /> }` },
                  { why: "بتقرا المتغير اللي فوق مش الـ prop", code: R`const list = [
  { id: 'd1', name: 'د. سلمى', field: 'أسنان' },
  { id: 'd2', name: 'د. كريم', field: 'جلدية' },
  { id: 'd3', name: 'د. هبة', field: 'علاج طبيعي' },
]
function DoctorList() {
  return <ul>{list.map(d => <li key={d.id}>{d.name}، {d.field}</li>)}</ul>
}
export default function App() { return <DoctorList doctors={list} /> }` },
                  { why: "الاسم كـ key: دكتورين بنفس الاسم", code: R`const doctors = [
  { id: 'd1', name: 'د. سلمى', field: 'أسنان' },
  { id: 'd2', name: 'د. كريم', field: 'جلدية' },
  { id: 'd3', name: 'د. هبة', field: 'علاج طبيعي' },
]
function DoctorList({ doctors }) {
  return <ul>{doctors.map(d => <li key={d.name}>{d.name}، {d.field}</li>)}</ul>
}
export default function App() { return <DoctorList doctors={doctors} /> }` },
                  { why: "رقم الترتيب key: التحذير سكت بس", code: R`const doctors = [
  { id: 'd1', name: 'د. سلمى', field: 'أسنان' },
  { id: 'd2', name: 'د. كريم', field: 'جلدية' },
  { id: 'd3', name: 'د. هبة', field: 'علاج طبيعي' },
]

function DoctorList({ doctors }) {
  return (
    <ul>
      {doctors.map((doctor, i) => (
        <li key={i}>{doctor.name}، {doctor.field}</li>
      ))}
    </ul>
  )
}

export default function App() {
  return <DoctorList doctors={doctors} />
}` },
                  { why: "Math.random key: كل رسمة صفوف جديدة", code: R`const doctors = [
  { id: 'd1', name: 'د. سلمى', field: 'أسنان' },
  { id: 'd2', name: 'د. كريم', field: 'جلدية' },
  { id: 'd3', name: 'د. هبة', field: 'علاج طبيعي' },
]

function DoctorList({ doctors }) {
  return (
    <ul>
      {doctors.map(doctor => (
        <li key={Math.random()}>{doctor.name}، {doctor.field}</li>
      ))}
    </ul>
  )
}

export default function App() {
  return <DoctorList doctors={doctors} />
}` }
                ],
                also: [R`const doctors = [
  { id: 'd1', name: 'د. سلمى', field: 'أسنان' },
  { id: 'd2', name: 'د. كريم', field: 'جلدية' },
  { id: 'd3', name: 'د. هبة', field: 'علاج طبيعي' },
]
const Doctor = ({ name, field }) => <li><b>{name}</b> ({field})</li>
const DoctorList = props => {
  const rows = []
  for (const { id, ...rest } of props.doctors) rows.push(<Doctor key={id} {...rest} />)
  return <ul>{rows}</ul>
}
export default function App() { return <DoctorList doctors={doctors} /> }`] },
              sol: R`~~~react 150 App.jsx
const doctors = [
  { id: 'd1', name: 'د. سلمى', field: 'أسنان' },
  { id: 'd2', name: 'د. كريم', field: 'جلدية' },
  { id: 'd3', name: 'د. هبة', field: 'علاج طبيعي' },
]

function DoctorList({ doctors }) {
  return (
    <ul>
      {doctors.map(doctor => (
        <li key={doctor.id}>{doctor.name}، {doctor.field}</li>
      ))}
    </ul>
  )
}

export default function App() {
  return <DoctorList doctors={doctors} />
}
~~~

- القايمة بتاخد بياناتها من الأب، فتنفع لدكاترة أي فرع.
- **الغلطة اللي بتستنى:** [[key={doctor.name}]]. شغالة لحد ما يبقى فيه دكتورين بنفس الاسم، وساعتها React بتقول [[Encountered two children with the same key]].` },
            { lvl: "سريع", t: R`**فين الحجوزات؟** الصفحة بتفتح، والعنوان ظاهر، والقايمة فاضية، والـ Console نضيف. لاقي السبب وصلّحه، من غير ما تشيل سطر [[time]]. الحجوزات في [[bookings.js]]، ومش محتاج تلمسها. (من قسم ٣)`,
              done: R`تلات سطور، وكل واحد فيه الاسم والوقت.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { bookings } from './bookings'

export default function App() {
  return (
    <main>
      <h3>حجوزات النهارده</h3>
      <ul>
        {bookings.map(booking => {
          const time = booking.hour + ':00 مساءً';
          <li key={booking.id}>{booking.name}، {time}</li>
        })}
      </ul>
    </main>
  )
}
//// bookings.js
export const bookings = [
  { id: 1, name: 'سلمى', hour: 5 },
  { id: 2, name: 'كريم', hour: 6 },
  { id: 3, name: 'هبة', hour: 7 },
]`,
                checks: [
                  { say: R`٣ سطور في القايمة`, run: R`return $$('ul li').length === 3` },
                  { say: R`كل سطر فيه الاسم ووقته`, run: R`const l = $$('ul li').map(x => x.textContent); return l.length === 3 && /سلمى.*5:00 مساء/.test(l[0]) && /كريم.*6:00 مساء/.test(l[1]) && /هبة.*7:00 مساء/.test(l[2])` },
                  { say: R`والـ Console نضيف`, run: R`return $$('ul li').length === 3 && logs('error').length === 0` },
                  { say: R`حجز جديد في [[bookings.js]] بيظهر لوحده`, run: R`exports('bookings').bookings.push({ id: 4, name: 'نور', hour: 8 }); const c = await render('App'), l = c.querySelectorAll('ul li'); return l.length === 4 && /نور.*8:00/.test(l[3].textContent)` }
                ],
                bad: [
                  { why: "return لوحدها في سطر: بترجّع undefined", code: R`import { bookings } from './bookings'
export default function App() {
  return <main><ul>{bookings.map(booking => {
    const time = booking.hour + ':00 مساءً'
    return
    <li key={booking.id}>{booking.name}، {time}</li>
  })}</ul></main>
}
//// bookings.js
export const bookings = [
  { id: 1, name: 'سلمى', hour: 5 },
  { id: 2, name: 'كريم', hour: 6 },
  { id: 3, name: 'هبة', hour: 7 },
]` },
                  { why: "return راجعة بالاسم بس، والوقت ضاع", code: R`import { bookings } from './bookings'
export default function App() {
  return <main><ul>{bookings.map(booking => <li key={booking.id}>{booking.name}</li>)}</ul></main>
}
//// bookings.js
export const bookings = [
  { id: 1, name: 'سلمى', hour: 5 },
  { id: 2, name: 'كريم', hour: 6 },
  { id: 3, name: 'هبة', hour: 7 },
]` },
                  { why: "التلات سطور مكتوبين بإيدك", code: R`import { bookings } from './bookings'

export default function App() {
  return (
    <main>
      <h3>حجوزات النهارده</h3>
      <ul>
        <li>سلمى، 5:00 مساءً</li><li>كريم، 6:00 مساءً</li><li>هبة، 7:00 مساءً</li>
      </ul>
    </main>
  )
}
//// bookings.js
export const bookings = [
  { id: 1, name: 'سلمى', hour: 5 },
  { id: 2, name: 'كريم', hour: 6 },
  { id: 3, name: 'هبة', hour: 7 },
]` }
                ],
                also: [R`import { bookings } from './bookings'
const time = hour => hour + ':00 مساءً'
export default function App() {
  return <main><h3>حجوزات النهارده</h3><ul>{bookings.map(({ id, name, hour }) => <li key={id}>{name} <time>{time(hour)}</time></li>)}</ul></main>
}
//// bookings.js
export const bookings = [
  { id: 1, name: 'سلمى', hour: 5 },
  { id: 2, name: 'كريم', hour: 6 },
  { id: 3, name: 'هبة', hour: 7 },
]`] },
              sol: R`~~~react 170 App.jsx
import { bookings } from './bookings'

export default function App() {
  return (
    <main>
      <h3>حجوزات النهارده</h3>
      <ul>
        {bookings.map(booking => {
          const time = booking.hour + ':00 مساءً'
          return <li key={booking.id}>{booking.name}، {time}</li>
        })}
      </ul>
    </main>
  )
}
//// bookings.js
export const bookings = [
  { id: 1, name: 'سلمى', hour: 5 },
  { id: 2, name: 'كريم', hour: 6 },
  { id: 3, name: 'هبة', hour: 7 },
]
~~~

- كلمة [[return]] بس. الـ [[<li>]] كانت بتتعمل وتترمي.
- **غلطة جوه التصليح:** [[return]] في سطر والـ [[<li>]] في السطر اللي بعده. JavaScript بيقفل الجملة بعد [[return]]، ونرجع لنفس الفراغ. يا نفس السطر، يا [[return (]].` },
            { lvl: "تطبيق", t: R`**فلتر الخدمات:** زوّد زرارين «الكل» و«لحد 300» فوق القايمة. التاني بيعرض اللي سعرها 300 أو أقل بس. وفقرة [[id="count"]] فيها عدد اللي ظاهر. الخدمات في [[services.js]]. (من قسم ٢)`,
              done: R`4، وبعد «لحد 300»: 2، وبعد «الكل»: 4 تاني.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'
import { services } from './services'

export default function App() {
  return (
    <main>
      <p id="count">4</p>
      <ul>
        {services.map(s => <li key={s.id}>{s.name}: {s.price}</li>)}
      </ul>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 },
  { id: 'braces', name: 'تقويم', price: 900 },
]`,
                checks: [
                  { say: R`في الأول: ٤ خدمات، والعدد [[4]]`, run: R`return $$('ul li').length === 4 && text('#count').includes('4')` },
                  { say: R`«لحد 300»: كشف ومتابعة بس، والعدد [[2]]`, run: R`const b = $$('button').find(x => x.textContent.includes('300')); if (!b) return false; await click(b); const l = $$('ul li').map(x => x.textContent); return l.length === 2 && l[0].includes('كشف') && l[1].includes('متابعة') && text('#count').includes('2')` },
                  { say: R`«الكل» بيرجّع الأربعة بنفس الترتيب`, run: R`const b = t => $$('button').find(x => x.textContent.includes(t)); if (!b('300') || !b('الكل')) return false; await click(b('300')); await click(b('الكل')); const l = $$('ul li').map(x => x.textContent); return l.length === 4 && l[1].includes('تنضيف') && text('#count').includes('4')` },
                  { say: R`سعر «تنضيف» نزل لـ 200 في [[services.js]]: الفلتر والعدد بيتغيروا لوحدهم`, run: R`exports('services').services[1].price = 200; const c = await render('App'), b = [...c.querySelectorAll('button')].find(x => x.textContent.includes('300')), n = c.querySelector('#count'); if (!b || !n) return false; await click(b); return c.querySelectorAll('ul li').length === 3 && n.textContent.includes('3')` }
                ],
                bad: [
                  { why: "القايمة المتفلترة هي الـ state: «الكل» مبيعرفش يرجّع اللي راح", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [shown, setShown] = useState(services)
  return <main><button onClick={() => setShown(shown)}>الكل</button><button onClick={() => setShown(shown.filter(s => s.price <= 300))}>لحد 300</button><p id="count">{shown.length}</p><ul>{shown.map(s => <li key={s.id}>{s.name}: {s.price}</li>)}</ul></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 },
  { id: 'braces', name: 'تقويم', price: 900 },
]` },
                  { why: "أقل من 300 بدل أقل أو يساوي، والعدد من القايمة الأصلية", code: R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [cheap, setCheap] = useState(false)
  const shown = services.filter(s => !cheap || s.price < 300)
  return <main><button onClick={() => setCheap(false)}>الكل</button><button onClick={() => setCheap(true)}>لحد 300</button><p id="count">{services.length}</p><ul>{shown.map(s => <li key={s.id}>{s.name}: {s.price}</li>)}</ul></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 },
  { id: 'braces', name: 'تقويم', price: 900 },
]` },
                  { why: "العدد مكتوب بإيدك: 2 أو 4", code: R`import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [onlyCheap, setOnlyCheap] = useState(false)
  const shown = onlyCheap ? services.filter(s => s.price <= 300) : services

  return (
    <main>
      <button onClick={() => setOnlyCheap(false)}>الكل</button>{' '}
      <button onClick={() => setOnlyCheap(true)}>لحد 300</button>
      <p id="count">{onlyCheap ? 2 : 4}</p>
      <ul>
        {shown.map(s => <li key={s.id}>{s.name}: {s.price}</li>)}
      </ul>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 },
  { id: 'braces', name: 'تقويم', price: 900 },
]` },
                  { why: "الفلتر بأسامي الخدمات مش بالسعر", code: R`import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [onlyCheap, setOnlyCheap] = useState(false)
  const shown = onlyCheap ? services.filter(s => s.id === 'check' || s.id === 'follow') : services

  return (
    <main>
      <button onClick={() => setOnlyCheap(false)}>الكل</button>{' '}
      <button onClick={() => setOnlyCheap(true)}>لحد 300</button>
      <p id="count">{shown.length}</p>
      <ul>
        {shown.map(s => <li key={s.id}>{s.name}: {s.price}</li>)}
      </ul>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 },
  { id: 'braces', name: 'تقويم', price: 900 },
]` }
                ],
                also: [R`import { useState } from 'react'
import { services } from './services'
export default function App() {
  const [max, setMax] = useState(Infinity)
  const rows = services.filter(s => s.price <= max).map(s => <li key={s.id}>{s.name}: {s.price}</li>)
  return <main><button onClick={() => setMax(300)}>لحد 300</button><button onClick={() => setMax(Infinity)}>الكل</button><p id="count">{rows.length} خدمات</p><ul>{rows}</ul></main>
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 },
  { id: 'braces', name: 'تقويم', price: 900 },
]`] },
              sol: R`~~~react 210 App.jsx
import { useState } from 'react'
import { services } from './services'

export default function App() {
  const [onlyCheap, setOnlyCheap] = useState(false)
  const shown = onlyCheap ? services.filter(s => s.price <= 300) : services

  return (
    <main>
      <button onClick={() => setOnlyCheap(false)}>الكل</button>{' '}
      <button onClick={() => setOnlyCheap(true)}>لحد 300</button>
      <p id="count">{shown.length}</p>
      <ul>
        {shown.map(s => <li key={s.id}>{s.name}: {s.price}</li>)}
      </ul>
    </main>
  )
}
//// services.js
export const services = [
  { id: 'check', name: 'كشف', price: 300 },
  { id: 'clean', name: 'تنضيف', price: 450 },
  { id: 'follow', name: 'متابعة', price: 100 },
  { id: 'braces', name: 'تقويم', price: 900 },
]
~~~

- الـ state إجابة سؤال واحد: «الفلتر شغال؟». [[shown]] والعدد بيتحسبوا.
- **الغلطة الشائعة:** تحط القايمة المتفلترة في الـ state. أول فلتر بيرمي الباقي، و«الكل» ميلاقيش منين يرجّعهم.` },
            { lvl: "تطبيق", t: R`**قايمة جوه قايمة:** كل فرع ليه خدماته. ارسم لكل فرع [[<section>]] فيها اسمه في [[<h3>]]، وتحته [[<ul>]] بخدماته. والفرع اللي من غير خدمات يكتب «الخدمات قريب» بدل القايمة. الفروع في [[branches.js]]. (من قسم ١ و ٢)`,
              done: R`٣ أقسام، والـ Console فاضي، ومفيش [[<ul>]] فاضية.`,
              work: { react: true, h: 300, file: "App.jsx",
                start: R`import { branches } from './branches'

export default function App() {
  return <main></main>
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'عيادة النخيل', services: ['كشف', 'تنضيف'] },
  { id: 'ward', name: 'صالون ورد', services: ['قص', 'صبغة', 'سشوار'] },
  { id: 'khatwa', name: 'مركز خطوة', services: [] },
]`,
                checks: [
                  { say: R`٣ أقسام بأسامي الفروع`, run: R`return $$('main section h3').map(x => x.textContent.trim()).join('|') === 'عيادة النخيل|صالون ورد|مركز خطوة'` },
                  { say: R`خدمات كل فرع جوه قسمه`, run: R`const s = $$('main section'); return s.length === 3 && s[0].querySelectorAll('li').length === 2 && [...s[1].querySelectorAll('li')].map(x => x.textContent.trim()).join('|') === 'قص|صبغة|سشوار'` },
                  { say: R`«مركز خطوة»: «الخدمات قريب» ومن غير [[<ul>]]، والباقي من غير الجملة`, run: R`const s = $$('main section'); return s.length === 3 && s[2].textContent.includes('الخدمات قريب') && !s[2].querySelector('ul') && !s[0].textContent.includes('قريب')` },
                  { say: R`الـ Console من غير تحذير [[key]]`, run: R`return $$('main li').length === 5 && logs('error').length === 0` },
                  { say: R`فرع جديد في [[branches.js]] بيظهر بخدماته لوحده`, run: R`exports('branches').branches.push({ id: 'noor', name: 'مركز نور', services: ['قياس نظر'] }); const c = await render('App'), s = c.querySelectorAll('main section'); return s.length === 4 && s[3].textContent.includes('مركز نور') && [...s[3].querySelectorAll('li')].map(x => x.textContent.trim()).join() === 'قياس نظر'` }
                ],
                bad: [
                  { why: "key للفروع، ومفيش للخدمات", code: R`import { branches } from './branches'
export default function App() {
  return <main>{branches.map(b => <section key={b.id}><h3>{b.name}</h3>{b.services.length > 0 ? <ul>{b.services.map(s => <li>{s}</li>)}</ul> : <p>الخدمات قريب</p>}</section>)}</main>
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'عيادة النخيل', services: ['كشف', 'تنضيف'] },
  { id: 'ward', name: 'صالون ورد', services: ['قص', 'صبغة', 'سشوار'] },
  { id: 'khatwa', name: 'مركز خطوة', services: [] },
]` },
                  { why: "b.services && : الـ array الفاضية «آه»", code: R`import { branches } from './branches'
export default function App() {
  return <main>{branches.map(b => <section key={b.id}><h3>{b.name}</h3>{b.services ? <ul>{b.services.map(s => <li key={s}>{s}</li>)}</ul> : <p>الخدمات قريب</p>}</section>)}</main>
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'عيادة النخيل', services: ['كشف', 'تنضيف'] },
  { id: 'ward', name: 'صالون ورد', services: ['قص', 'صبغة', 'سشوار'] },
  { id: 'khatwa', name: 'مركز خطوة', services: [] },
]` },
                  { why: "التلات أقسام مكتوبين بإيدك", code: R`export default function App() { return <main><section><h3>عيادة النخيل</h3><ul><li>كشف</li><li>تنضيف</li></ul></section><section><h3>صالون ورد</h3><ul><li>قص</li><li>صبغة</li><li>سشوار</li></ul></section><section><h3>مركز خطوة</h3><p>الخدمات قريب</p></section></main> }
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'عيادة النخيل', services: ['كشف', 'تنضيف'] },
  { id: 'ward', name: 'صالون ورد', services: ['قص', 'صبغة', 'سشوار'] },
  { id: 'khatwa', name: 'مركز خطوة', services: [] },
]` }
                ],
                also: [R`import { branches } from './branches'
function Branch({ name, services }) {
  if (services.length === 0) return <section><h3>{name}</h3>الخدمات قريب</section>
  return <section><h3>{name}</h3><ul>{services.map(s => <li key={s}>{s}</li>)}</ul></section>
}
export default function App() {
  return <main>{branches.map(({ id, ...branch }) => <Branch key={id} {...branch} />)}</main>
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'عيادة النخيل', services: ['كشف', 'تنضيف'] },
  { id: 'ward', name: 'صالون ورد', services: ['قص', 'صبغة', 'سشوار'] },
  { id: 'khatwa', name: 'مركز خطوة', services: [] },
]`] },
              sol: R`~~~react 300 App.jsx
import { branches } from './branches'

function Branch({ name, services }) {
  return (
    <section>
      <h3>{name}</h3>
      {services.length === 0
        ? <p>الخدمات قريب</p>
        : <ul>{services.map(service => <li key={service}>{service}</li>)}</ul>}
    </section>
  )
}

export default function App() {
  return (
    <main>
      {branches.map(branch => (
        <Branch key={branch.id} name={branch.name} services={branch.services} />
      ))}
    </main>
  )
}
//// branches.js
export const branches = [
  { id: 'nakheel', name: 'عيادة النخيل', services: ['كشف', 'تنضيف'] },
  { id: 'ward', name: 'صالون ورد', services: ['قص', 'صبغة', 'سشوار'] },
  { id: 'khatwa', name: 'مركز خطوة', services: [] },
]
~~~

- [[Branch]] لوحده عشان متبقاش [[map]] جوه [[map]] جوه شرط في مكان واحد.
- كل قايمة ليها مفاتيحها: لو «كشف» في فرعين مفيش مشكلة، الـ key فريد بين **إخواته** بس.
- هنا أسامي الخدمات مبتتكررش جوه الفرع، فالنص نفسه نفع [[key]].` },
            { lvl: "تحدي", t: R`**بحث:** خانة بتفلتر الفروع بالاسم **أو** المنطقة وانت بتكتب. المسافات في الأول والآخر متأثرش. لو مفيش نتيجة: «مفيش فرع اسمه» وبعدها اللي اتكتب. (من قسم ٢)`,
              done: R`«ورد» بترجّع صالون ورد، و«المعادي» بترجّع اتنين، و«طنطا» الرسالة، والخانة الفاضية الكل.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'

const branches = [
  { id: 1, name: 'عيادة النخيل', area: 'المعادي' },
  { id: 2, name: 'صالون ورد', area: 'المعادي' },
  { id: 3, name: 'مركز خطوة', area: 'سموحة' },
]

export default function App() {
  const [query, setQuery] = useState('')
  return (
    <main>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="اسم أو منطقة" />
      <ul>
        {branches.map(b => <li key={b.id}>{b.name}، {b.area}</li>)}
      </ul>
    </main>
  )
}`,
                checks: [
                  { say: R`بالاسم: «ورد» بترجّع واحد`, run: R`await type('input', 'ورد'); const l = $$('ul li').map(x => x.textContent); return l.length === 1 && l[0].includes('صالون ورد')` },
                  { say: R`بالمنطقة: «المعادي» بترجّع اتنين`, run: R`await type('input', 'المعادي'); return $$('ul li').length === 2` },
                  { say: R`مسافات حوالين الكلمة متأثرش، والخانة الفاضية بترجّع الكل`, run: R`await type('input', '  ورد  '); if ($$('ul li').length !== 1) return false; await type('input', ''); return $$('ul li').length === 3` },
                  { say: R`مفيش نتيجة: الرسالة وفيها اللي اتكتب، والرسالة مش ظاهرة غير كده`, run: R`if (/مفيش فرع/.test(text())) return false; await type('input', 'طنطا'); return $$('ul li').length === 0 && /مفيش فرع اسمه.*طنطا/.test(text())` },
                  { say: R`اسم من كلمتين بيتكتب عادي: «صالون ورد»`, run: R`await type('input', 'صالون ورد'); return $('input').value === 'صالون ورد' && $$('ul li').length === 1` },
                  { say: R`الـ [[key]] من بيانات الفرع: صفه بيفضل هو هو لما القايمة تقصر`, run: R`const li = $$('ul li')[1]; if (!li || !li.textContent.includes('ورد')) return false; await type('input', 'ورد'); return $$('ul li')[0] === li` }
                ],
                bad: [
                  { why: "الاسم بس", code: R`import { useState } from 'react'
const branches = [
  { id: 1, name: 'عيادة النخيل', area: 'المعادي' },
  { id: 2, name: 'صالون ورد', area: 'المعادي' },
  { id: 3, name: 'مركز خطوة', area: 'سموحة' },
]
export default function App() {
  const [query, setQuery] = useState('')
  const shown = branches.filter(b => b.name.includes(query.trim()))
  return <main><input value={query} onChange={e => setQuery(e.target.value)} /><ul>{shown.map(b => <li key={b.id}>{b.name}، {b.area}</li>)}</ul>{shown.length === 0 && <p>مفيش فرع اسمه {query}</p>}</main>
}` },
                  { why: "trim على الـ state نفسها: بس المقارنة بـ ===", code: R`import { useState } from 'react'
const branches = [
  { id: 1, name: 'عيادة النخيل', area: 'المعادي' },
  { id: 2, name: 'صالون ورد', area: 'المعادي' },
  { id: 3, name: 'مركز خطوة', area: 'سموحة' },
]
export default function App() {
  const [query, setQuery] = useState('')
  const q = query.trim()
  const shown = q ? branches.filter(b => b.name === q || b.area === q) : branches
  return <main><input value={query} onChange={e => setQuery(e.target.value)} /><ul>{shown.map(b => <li key={b.id}>{b.name}، {b.area}</li>)}</ul>{shown.length === 0 && <p>مفيش فرع اسمه {q}</p>}</main>
}` },
                  { why: "من غير trim", code: R`import { useState } from 'react'
const branches = [
  { id: 1, name: 'عيادة النخيل', area: 'المعادي' },
  { id: 2, name: 'صالون ورد', area: 'المعادي' },
  { id: 3, name: 'مركز خطوة', area: 'سموحة' },
]
export default function App() {
  const [query, setQuery] = useState('')
  const shown = branches.filter(b => (b.name + ' ' + b.area).includes(query))
  return <main><input value={query} onChange={e => setQuery(e.target.value)} /><ul>{shown.map(b => <li key={b.id}>{b.name}، {b.area}</li>)}</ul>{shown.length === 0 && <p>مفيش فرع اسمه {query}</p>}</main>
}` },
                  { why: "trim جوه onChange: المسافة متتكتبش", code: R`import { useState } from 'react'

const branches = [
  { id: 1, name: 'عيادة النخيل', area: 'المعادي' },
  { id: 2, name: 'صالون ورد', area: 'المعادي' },
  { id: 3, name: 'مركز خطوة', area: 'سموحة' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const q = query
  const shown = branches.filter(b => b.name.includes(q) || b.area.includes(q))

  return (
    <main>
      <input value={query} onChange={e => setQuery(e.target.value.trim())} placeholder="اسم أو منطقة" />
      <ul>
        {shown.map(b => <li key={b.id}>{b.name}، {b.area}</li>)}
      </ul>
      {shown.length === 0 && <p>مفيش فرع اسمه {q}</p>}
    </main>
  )
}` },
                  { why: "رقم الترتيب key في قايمة بتقصر وتطول", code: R`import { useState } from 'react'

const branches = [
  { id: 1, name: 'عيادة النخيل', area: 'المعادي' },
  { id: 2, name: 'صالون ورد', area: 'المعادي' },
  { id: 3, name: 'مركز خطوة', area: 'سموحة' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const q = query.trim()
  const shown = branches.filter(b => b.name.includes(q) || b.area.includes(q))

  return (
    <main>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="اسم أو منطقة" />
      <ul>
        {shown.map((b, i) => <li key={i}>{b.name}، {b.area}</li>)}
      </ul>
      {shown.length === 0 && <p>مفيش فرع اسمه {q}</p>}
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
const branches = [
  { id: 1, name: 'عيادة النخيل', area: 'المعادي' },
  { id: 2, name: 'صالون ورد', area: 'المعادي' },
  { id: 3, name: 'مركز خطوة', area: 'سموحة' },
]
export default function App() {
  const [query, setQuery] = useState('')
  const q = query.trim()
  const rows = branches.filter(b => [b.name, b.area].some(t => t.includes(q)))
  if (rows.length === 0) return <main><input value={query} onChange={e => setQuery(e.target.value)} /><p>مفيش فرع اسمه «{q}»</p></main>
  return <main><input value={query} onChange={e => setQuery(e.target.value)} /><ul>{rows.map(b => <li key={b.id}>{b.name}، {b.area}</li>)}</ul></main>
}`] },
              sol: R`~~~react 210 App.jsx
import { useState } from 'react'

const branches = [
  { id: 1, name: 'عيادة النخيل', area: 'المعادي' },
  { id: 2, name: 'صالون ورد', area: 'المعادي' },
  { id: 3, name: 'مركز خطوة', area: 'سموحة' },
]

export default function App() {
  const [query, setQuery] = useState('')
  const q = query.trim()
  const shown = branches.filter(b => b.name.includes(q) || b.area.includes(q))

  return (
    <main>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="اسم أو منطقة" />
      <ul>
        {shown.map(b => <li key={b.id}>{b.name}، {b.area}</li>)}
      </ul>
      {shown.length === 0 && <p>مفيش فرع اسمه {q}</p>}
    </main>
  )
}
~~~

- [[includes('')]] بترجّع [[true]] لأي نص، فالخانة الفاضية بتعرض الكل من غير شرط زيادة.
- الـ [[trim]] على نسخة ([[q]])، مش على الـ state. لو عملتها جوه [[setQuery]]، المستخدم مش هيعرف يكتب مسافة بين كلمتين.` }
          ],
          sol: R`من غير [[key]]: [[Each child in a list should have a unique "key" prop.]] والقايمة ظاهرة عادي.

ومع [[key="x"]] للكل: [[Encountered two children with the same key, $__btx$__bt.]] وتحتها إن العناصر ممكن تتكرر أو تختفي. يعني أي قيمة مش كفاية: لازم **مختلفة** لكل أخ، و**ثابتة** لنفس العنصر.`,
          ref: [{ t: "React: Rendering Lists", url: "https://react.dev/learn/rendering-lists" }]
        },
        {
          cmd: "key",
          title: "ليه كل عنصر في list محتاج مفتاح ثابت",
          learn: R`تشوف كلام المستخدم بينط لصف غلط، وتفهم React بتعرف «ده نفس الصف» إزاي، وتختار [[key]] سليم من أول مرة، وتستخدم [[<Fragment key>]] لما العنصر بيطلّع كذا حاجة.`,
          out: R`طابور تقدر تضيف في أوله وتشيل من نصه، وملحوظة كل واحد بتفضل جنبه.`,
          pre: [{ to: "react/map في JSX", why: R`القايمة وتحذير الـ [[key]]` }, { to: "react/useState", why: R`كل نسخة على الشاشة ليها ذاكرتها` }, { to: "react/children", why: R`الـ Fragment` }],
          desc: R`القايمة بتتغير: حد بيتضاف في الأول، وحد بيتشال من النص. الـ [[key]] هو اللي بيقول لـ React مين هو مين بين رسمة والتانية. لو الـ key رقم الترتيب، كل واحد بياخد اسم جاره أول ما الطابور يتحرك، والكلام المكتوب بيروح للشخص الغلط.`,
          example: R`import { useState } from 'react'

export default function Queue() {
  const [people, setPeople] = useState([{ id: 'a1', name: 'سلمى' }, { id: 'a2', name: 'كريم' }])

  function handleUrgent() {
    setPeople([{ id: crypto.randomUUID(), name: 'حالة مستعجلة' }, ...people])
  }

  return (
    <main>
      <button onClick={handleUrgent}>ضيف في الأول</button>
      <ul>{people.map((p) => <li key={p.id}>{p.name}: <input /></li>)}</ul>
    </main>
  )
}`,
          try: R`في صندوق المشكلة: غيّر [[key={index}]] لـ [[key={person.id}]] وعيد نفس الخطوات. بعدين جرّب [[key={Math.random()}]] واكتب في خانة ودوس «ضيف في الأول».`,
          flag: "script",
          deep: {
            why: R`الـ [[<input>]] في الصفحة فيه كلام و focus ومكان المؤشر، والـ component فيه state. لو React غلطت في «ده نفس الصف»، كل ده بيروح لحد تاني. والمستخدم بيشوفها «البيانات اتلخبطت»، ومفيش ولا سطر أحمر.`,
            how: R`بعد كل رسمة React بتقارن أولاد الـ [[<ul>]] القدام بالجداد. اللي ليه نفس الـ [[key]] ونفس النوع بتعتبره هو هو: بتسيب عنصره وذاكرته وتحدّث الـ props. اللي مفتاحه اختفى بتشيله، والمفتاح الجديد بتعمله من الأول. ومن غير key بتقارن بالترتيب: الأول بالأول، والتاني بالتاني.`,
            when: R`أي حاجة راجعة من [[map]]. رقم الترتيب مقبول لو القايمة ثابتة: مبيتضافش في نصها ولا بيتشال ولا بتترتب.`,
            mistakes: R`[[key={index}]] عشان التحذير يسكت: بيسكت والمشكلة فاضلة (المشكلة فوق). و key بيتعمل وقت الرسم (قسم ٢). وتقرا [[key]] جوه الـ component (قسم ٤). وتحط الـ key جوه، والعنصر اللي راجع من [[map]] من غيره.`
          },
          teach: R`## المشكلة: الملحوظة راحت لحد تاني

موظف الاستقبال بيكتب ملحوظة جنب كل واحد. اكتب «عنده حساسية» جنب **سلمى**، ودوس «ضيف في الأول»:

~~~react 190 اكتب جنب سلمى، وبعدين دوس App.jsx
import { useState } from 'react'

const first = [
  { id: 'a1', name: 'سلمى' },
  { id: 'a2', name: 'كريم' },
]

export default function App() {
  const [people, setPeople] = useState(first)

  function handleUrgent() {
    setPeople([{ id: crypto.randomUUID(), name: 'حالة مستعجلة' }, ...people])
  }

  return (
    <main>
      <button onClick={handleUrgent}>ضيف في الأول</button>
      <ul>
        {people.map((person, index) => (
          <li key={index}>{person.name}: <input /></li>
        ))}
      </ul>
    </main>
  )
}
~~~

«عنده حساسية» بقت جنب **الحالة المستعجلة**، وسلمى خانتها فاضية. مفيش error ولا تحذير، لأن فيه [[key]] فعلًا. بس غلط.

---

## ١. React بتعرف «نفس الصف» من الـ [[key]]

بعد الضغطة React معاها قايمتين، القديمة والجديدة، وبتطابقهم **بالمفتاح**:

| key | قبل | بعد | React فهمت |
|---|---|---|---|
| [[0]] | سلمى + الملحوظة | حالة مستعجلة | «نفس الصف»، غيّرت الاسم وسابت الخانة |
| [[1]] | كريم | سلمى | «نفس الصف»، غيّرت الاسم |
| [[2]] | | كريم | صف جديد، بخانة فاضية |

الاسم بيتغير لأنه جاي من بياناتك. والخانة فاضلة مكانها لأن React فاكراه نفس العنصر. وبـ [[key={person.id}]]:

| key | قبل | بعد | React فهمت |
|---|---|---|---|
| جديد | | حالة مستعجلة | صف جديد في الأول |
| [[a1]] | سلمى + الملحوظة | سلمى | نفس الصف، نقلته بخانته |
| [[a2]] | كريم | كريم | نفس الصف |

زي ملفات على المكتب: لو بتناديهم «الأول» و«التاني»، أول ما تشيل واحد الأسامي كلها بتتغير. الاسم المكتوب على الملف بيفضل.

ومن غير [[key]] خالص React بتستخدم الترتيب، يعني نفس الغلطة، بس مع تحذير. [[key={index}]] بيشيل التحذير بس.

---

## ٢. تجيب الـ [[key]] منين؟

- **بيانات من السيرفر:** الـ id بتاع قاعدة البيانات.
- **بيانات بيعملها المستخدم:** اعمل id **لحظة الإضافة**، جوه دالة الضغطة: [[crypto.randomUUID()]] زي فوق (محتاجة https أو localhost)، أو عداد بيزيد.

وقاعدتين: **فريد بين إخواته** (قايمة تانية عادي تستخدم نفس المفاتيح)، و**ميتغيرش**.

### متعملهوش وقت الرسم

~~~react 160 اكتب في خانة، وبعدين دوس App.jsx
import { useState } from 'react'

const people = [{ id: 'a1', name: 'سلمى' }, { id: 'a2', name: 'كريم' }]

export default function App() {
  const [clicks, setClicks] = useState(0)
  return (
    <main>
      <button onClick={() => setClicks(clicks + 1)}>أي رسمة: {clicks}</button>
      <ul>
        {people.map(person => <li key={Math.random()}>{person.name}: <input /></li>)}
      </ul>
    </main>
  )
}
~~~

الكلام بيختفي مع أي رسمة، حتى لو القايمة متغيرتش: كل المفاتيح جديدة، فـ React شالت الصفوف كلها وعملت غيرها. ESLint بيمسك [[Math.random()]] هنا ([[Cannot call impure function during render]]). ومسكش [[crypto.randomUUID()]] في نفس المكان لما جربناها، فمتعتمدش عليه.

---

## ٣. عنصر واحد بيطلّع كذا حاجة: Fragment ومعاه key

كل خدمة عايزة عنوان وفقرة جنب بعض. [[<>…</>]] بيلمهم، بس **مبيقبلش** [[key]]. اكتب الاسم الكامل:

~~~react 210 App.jsx
import { Fragment } from 'react'

const services = [
  { id: 'check', name: 'كشف', about: 'فحص كامل وخطة علاج.' },
  { id: 'clean', name: 'تنضيف', about: 'جير وتلميع في جلسة.' },
]

export default function App() {
  return (
    <dl>
      {services.map(service => (
        <Fragment key={service.id}>
          <dt>{service.name}</dt>
          <dd>{service.about}</dd>
        </Fragment>
      ))}
    </dl>
  )
}
~~~

### اللي وصل للصفحة

~~~text الـ DOM
<dl><dt>كشف</dt><dd>فحص كامل وخطة علاج.</dd><dt>تنضيف</dt><dd>جير وتلميع في جلسة.</dd></dl>
~~~

قايمة مفرودة: الـ Fragment مسابش أثر. لو لفّيتهم في [[<div>]] الـ key كان هيشتغل عليه، بس بيبقى فيه عنصر زيادة، ومع صفوف جدول أو grid بيبوّظ الترتيب.

---

## ٤. [[key]] مبتوصلش للـ component

~~~react 120 الاسم ظاهر، والرقم لأ App.jsx
function Row({ key, name }) {
  return <li>{key}: {name}</li>
}

export default function App() {
  return <ul><Row key="a1" name="سلمى" /></ul>
}
~~~

~~~text الـ Console
Row: $__btkey$__bt is not a prop. Trying to access it will result in $__btundefined$__bt being returned. If you need to access the same value within the child component, you should pass it as a different prop.
~~~

React بتاخدها لنفسها. محتاج نفس القيمة جوه؟ ابعتها مرتين، وتكرارها مش غلطة: واحدة لـ React وواحدة ليك.

~~~jsx
<Row key={person.id} id={person.id} name={person.name} />
~~~

(صفحة التحذير في وثائق React بتقول إن [[ref]] زيها. ده كان قبل React 19: دلوقتي [[ref]] prop عادية وبتوصل، وجربناها على 19.3.1.)

---

## الخلاصة

| الـ key | النتيجة |
|---|---|
| [[person.id]] | الصف بيتنقل بكلامه وذاكرته |
| [[index]] | سليم لقايمة ثابتة. غير كده الكلام بيروح للصف الغلط |
| [[Math.random()]] في الـ [[map]] | كل رسمة صفوف جديدة، والكلام والـ focus بيضيعوا |
| مفيش | زي [[index]]، ومعاه تحذير |
| [[<Fragment key={id}>]] | كذا عنصر لكل واحد من غير عنصر زيادة |`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`الـ component اللي ماسك الطابور.`,
            R`كل شخص ليه [[id]] ثابت من أول ما اتضاف.`,
            R`دالة الضغطة: هنا مكان عمل الـ id، مش وقت الرسم.`,
            R`array جديدة: المستعجل الأول، وبعده كل اللي كانوا.`,
            R`قفلة الدالة.`,
            R`وصف الطابور بعد كل تغيير.`,
            R`عنصر واحد بيلم الزرار والقايمة.`,
            R`الضغطة بتزوّد واحد في الأول.`,
            R`المفتاح من بيانات الشخص، فخانته بتمشي معاه.`,
            R`قفلة [[<main>]]: الزرار والقايمة جواه.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**الشخص الغلط:** اكتب ملحوظة جنب «كريم» ودوس «خلّص الأول». الملحوظة راحت لهبة. صلّحها. (من «المشكلة» وقسم ١)`,
              done: R`بعد ما سلمى تمشي، ملحوظة كريم لسه جنب كريم.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

const first = [
  { id: 'a1', name: 'سلمى' },
  { id: 'a2', name: 'كريم' },
  { id: 'a3', name: 'هبة' },
]

export default function App() {
  const [people, setPeople] = useState(first)
  return (
    <main>
      <button onClick={() => setPeople(people.slice(1))}>خلّص الأول</button>
      <ul>
        {people.map((person, index) => (
          <li key={index}>{person.name}: <input /></li>
        ))}
      </ul>
    </main>
  )
}`,
                checks: [
                  { say: R`بعد ما الأول يمشي، ملحوظة كريم جنبه`, run: R`await type($$('li input')[1], 'أشعة'); await click('button'); const l = $$('li'); return l.length === 2 && l[0].textContent.includes('كريم') && l[0].querySelector('input').value === 'أشعة' && l[1].querySelector('input').value === ''` },
                  { say: R`ومع ملحوظتين: كل واحدة بتفضل عند صاحبها`, run: R`await type($$('li input')[1], 'أشعة'); await type($$('li input')[2], 'متابعة'); await click('button'); const l = $$('li').map(x => x.textContent + x.querySelector('input').value); return l.length === 2 && /كريم.*أشعة/.test(l[0]) && /هبة.*متابعة/.test(l[1])` },
                  { say: R`الـ Console نضيف`, run: R`await click('button'); return $$('li').length === 2 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "الـ key اتشال: نفس المشكلة ومعاها تحذير", code: R`import { useState } from 'react'
const first = [{ id: 'a1', name: 'سلمى' }, { id: 'a2', name: 'كريم' }, { id: 'a3', name: 'هبة' }]
export default function App() {
  const [people, setPeople] = useState(first)
  return <main><button onClick={() => setPeople(people.slice(1))}>خلّص الأول</button><ul>{people.map(person => <li>{person.name}: <input /></li>)}</ul></main>
}` },
                  { why: "الترتيب متخبّي في نص: person-0 و person-1", code: R`import { useState } from 'react'
const first = [{ id: 'a1', name: 'سلمى' }, { id: 'a2', name: 'كريم' }, { id: 'a3', name: 'هبة' }]
export default function App() {
  const [people, setPeople] = useState(first)
  return <main><button onClick={() => setPeople(people.slice(1))}>خلّص الأول</button><ul>{people.map((person, i) => <li key={'person-' + i}>{person.name}: <input /></li>)}</ul></main>
}` },
                  { why: "Math.random: الملحوظات كلها بتضيع", code: R`import { useState } from 'react'
const first = [{ id: 'a1', name: 'سلمى' }, { id: 'a2', name: 'كريم' }, { id: 'a3', name: 'هبة' }]
export default function App() {
  const [people, setPeople] = useState(first)
  return <main><button onClick={() => setPeople(people.slice(1))}>خلّص الأول</button><ul>{people.map(person => <li key={Math.random()}>{person.name}: <input /></li>)}</ul></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const first = [{ id: 'a1', name: 'سلمى' }, { id: 'a2', name: 'كريم' }, { id: 'a3', name: 'هبة' }]
const Person = ({ name }) => <li>{name}: <input /></li>
export default function App() {
  const [gone, setGone] = useState(0)
  return <main><button onClick={() => setGone(gone + 1)}>خلّص الأول</button><ul>{first.filter((p, i) => i >= gone).map(({ id, name }) => <Person key={'q' + id} name={name} />)}</ul></main>
}`] },
              sol: R`~~~react 190 App.jsx
import { useState } from 'react'

const first = [
  { id: 'a1', name: 'سلمى' },
  { id: 'a2', name: 'كريم' },
  { id: 'a3', name: 'هبة' },
]

export default function App() {
  const [people, setPeople] = useState(first)
  return (
    <main>
      <button onClick={() => setPeople(people.slice(1))}>خلّص الأول</button>
      <ul>
        {people.map(person => (
          <li key={person.id}>{person.name}: <input /></li>
        ))}
      </ul>
    </main>
  )
}
~~~

- قبل: المفاتيح 0 و 1 و 2 بقت 0 و 1، فـ React شالت **آخر** صف مش الأول.
- بعد: [[a1]] اختفى، فصفه هو اللي اتشال بخانته.
- **الغلطة المتخبّية:** [[key={'person-' + index}]]. نص، وفريد، ولسه هو الترتيب.` },
            { lvl: "تطبيق", t: R`**id من غير تكرار:** الإضافة بتستخدم طول القايمة كـ id. ضيف اسمين، والغي الأول، وضيف تالت، وبص على الـ Console. صلّح عمل الـ id بس. (من قسم ٢)`,
              done: R`مهما ضفت ولغيت، مفيش مفتاحين زي بعض.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [list, setList] = useState([])
  const [name, setName] = useState('')

  function handleAdd() {
    setList([...list, { id: list.length, name }])
    setName('')
  }

  return (
    <main>
      <input id="name" value={name} onChange={e => setName(e.target.value)} />{' '}
      <button id="add" onClick={handleAdd}>ضيف</button>
      <ul>
        {list.map(p => (
          <li key={p.id}>
            {p.name}{' '}
            <button onClick={() => setList(list.filter(x => x.id !== p.id))}>الغي</button>
          </li>
        ))}
      </ul>
    </main>
  )
}`,
                checks: [
                  { say: R`الإضافة شغالة: اسمين بالترتيب`, run: R`await type('#name', 'سلمى'); await click('#add'); await type('#name', 'كريم'); await click('#add'); const l = $$('li').map(x => x.textContent); return l.length === 2 && l[0].includes('سلمى') && l[1].includes('كريم')` },
                  { say: R`ضيف اتنين، والغي الأول، وضيف تالت: الـ Console نضيف`, run: R`const add = async n => { await type('#name', n); await click('#add') }; await add('سلمى'); await add('كريم'); await click($$('li button')[0]); await add('هبة'); return $$('li').length === 2 && logs('error').length === 0` },
                  { say: R`وبعدها إلغاء «كريم» بيشيل كريم بس`, run: R`const add = async n => { await type('#name', n); await click('#add') }; await add('سلمى'); await add('كريم'); await click($$('li button')[0]); await add('هبة'); await click($$('li button')[0]); return $$('li').length === 1 && $$('li')[0].textContent.includes('هبة')` },
                  { say: R`واتنين بنفس الاسم عادي، حتى بعد إلغاء واحد منهم`, run: R`const add = async n => { await type('#name', n); await click('#add') }; await add('سلمى'); await add('سلمى'); await click($$('li button')[0]); if ($$('li').length !== 1) return false; await add('سلمى'); return $$('li').length === 2 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "الاسم كـ id: اتنين سلمى بيتشالوا مع بعض", code: R`import { useState } from 'react'
export default function App() {
  const [list, setList] = useState([])
  const [name, setName] = useState('')
  function handleAdd() { setList([...list, { id: name, name }]); setName('') }
  return <main><input id="name" value={name} onChange={e => setName(e.target.value)} /><button id="add" onClick={handleAdd}>ضيف</button><ul>{list.map(p => <li key={p.id}>{p.name} <button onClick={() => setList(list.filter(x => x.id !== p.id))}>الغي</button></li>)}</ul></main>
}` },
                  { why: "التحذير سكت بـ index، والـ id لسه متكرر فالإلغاء بيشيل اتنين", code: R`import { useState } from 'react'
export default function App() {
  const [list, setList] = useState([])
  const [name, setName] = useState('')
  function handleAdd() { setList([...list, { id: list.length, name }]); setName('') }
  return <main><input id="name" value={name} onChange={e => setName(e.target.value)} /><button id="add" onClick={handleAdd}>ضيف</button><ul>{list.map((p, i) => <li key={i}>{p.name} <button onClick={() => setList(list.filter(x => x.id !== p.id))}>الغي</button></li>)}</ul></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [list, setList] = useState([])
  const [nextId, setNextId] = useState(1)
  const [name, setName] = useState('')
  function handleAdd() { setList([...list, { id: nextId, name }]); setNextId(nextId + 1); setName('') }
  return <main><input id="name" value={name} onChange={e => setName(e.target.value)} /><button id="add" onClick={handleAdd}>ضيف</button><ul>{list.map(p => <li key={p.id}>{p.name} <button onClick={() => setList(list.filter(x => x.id !== p.id))}>الغي</button></li>)}</ul></main>
}`] },
              sol: R`~~~react 210 App.jsx
import { useState } from 'react'

export default function App() {
  const [list, setList] = useState([])
  const [name, setName] = useState('')

  function handleAdd() {
    setList([...list, { id: crypto.randomUUID(), name }])
    setName('')
  }

  return (
    <main>
      <input id="name" value={name} onChange={e => setName(e.target.value)} />{' '}
      <button id="add" onClick={handleAdd}>ضيف</button>
      <ul>
        {list.map(p => (
          <li key={p.id}>
            {p.name}{' '}
            <button onClick={() => setList(list.filter(x => x.id !== p.id))}>الغي</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
~~~

- اتنين (0 و 1)، واتشال 0، فالطول بقى 1، والتالت خد id 1 **تاني**. الإلغاء بعدها كان بيشيل الاتنين.
- الـ id هنا مش عشان React بس: الإلغاء نفسه بيدوّر بيه.
- [[Date.now()]] بتشتغل بالإيد، وبتتكرر لو اتنين اتضافوا في نفس الملّي ثانية.` },
            { lvl: "تطبيق", t: R`**صفين لكل حجز:** جدول، وكل حجز ليه صف فيه الاسم والوقت، وتحته صف فيه خلية واحدة بعرض العمودين ([[colSpan={2}]]) فيها الملحوظة. الحجوزات في [[bookings.js]]، ارسمهم منها من غير تحذير ومن غير عنصر زيادة. (من قسم ٣)`,
              done: R`٤ صفوف جوه [[<tbody>]] على طول، والـ Console فاضي.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { bookings } from './bookings'

export default function App() {
  return (
    <table>
      <tbody>
      </tbody>
    </table>
  )
}
//// bookings.js
export const bookings = [
  { id: 28, name: 'سلمى', time: '5:00', note: 'عندها حساسية بنج' },
  { id: 29, name: 'كريم', time: '5:20', note: 'أول زيارة' },
]`,
                checks: [
                  { say: R`٤ صفوف، وكلهم أولاد [[<tbody>]] على طول`, run: R`const t = $('tbody'); return !!t && t.children.length === 4 && [...t.children].every(x => x.tagName === 'TR')` },
                  { say: R`صف الاسم والوقت، وبعده صف الملحوظة`, run: R`const r = $$('tbody > tr').map(x => x.textContent); return r.length === 4 && /سلمى.*5:00/.test(r[0]) && r[1].includes('حساسية') && /كريم.*5:20/.test(r[2]) && r[3].includes('أول زيارة')` },
                  { say: R`خلية الملحوظة بعرض العمودين`, run: R`const c = $$('tbody > tr')[1]?.children; return !!c && c.length === 1 && c[0].colSpan === 2` },
                  { say: R`الـ Console نضيف`, run: R`return $$('tbody tr').length === 4 && logs('error').length === 0` },
                  { say: R`حجز جديد في [[bookings.js]]: صفين زيادة، وخلية ملحوظته بعرض العمودين`, run: R`exports('bookings').bookings.push({ id: 30, name: 'هبة', time: '5:40', note: 'محتاجة أشعة' }); const box = await render('App'), r = box.querySelectorAll('tbody > tr'), c = r[5]?.children; return r.length === 6 && /هبة.*5:40/.test(r[4].textContent) && !!c && c.length === 1 && c[0].colSpan === 2 && r[3].children[0].colSpan === 2 && c[0].textContent.includes('أشعة')` }
                ],
                bad: [
                  { why: "<> من غير key", code: R`import { bookings } from './bookings'
export default function App() {
  return <table><tbody>{bookings.map(b => <><tr key={b.id}><td>{b.name}</td><td>{b.time}</td></tr><tr><td colSpan={2}>{b.note}</td></tr></>)}</tbody></table>
}
//// bookings.js
export const bookings = [
  { id: 28, name: 'سلمى', time: '5:00', note: 'عندها حساسية بنج' },
  { id: 29, name: 'كريم', time: '5:20', note: 'أول زيارة' },
]` },
                  { why: "div بـ key جوه الجدول", code: R`import { bookings } from './bookings'
export default function App() {
  return <table><tbody>{bookings.map(b => <div key={b.id}><tr><td>{b.name}</td><td>{b.time}</td></tr><tr><td colSpan={2}>{b.note}</td></tr></div>)}</tbody></table>
}
//// bookings.js
export const bookings = [
  { id: 28, name: 'سلمى', time: '5:00', note: 'عندها حساسية بنج' },
  { id: 29, name: 'كريم', time: '5:20', note: 'أول زيارة' },
]` },
                  { why: "الصفوف الأربعة مكتوبين بإيدك", code: R`export default function App() { return <table><tbody><tr><td>سلمى</td><td>5:00</td></tr><tr><td colSpan={2}>عندها حساسية بنج</td></tr><tr><td>كريم</td><td>5:20</td></tr><tr><td colSpan={2}>أول زيارة</td></tr></tbody></table> }
//// bookings.js
export const bookings = [
  { id: 28, name: 'سلمى', time: '5:00', note: 'عندها حساسية بنج' },
  { id: 29, name: 'كريم', time: '5:20', note: 'أول زيارة' },
]` },
                  { why: "colSpan على أول ملحوظة بس", code: R`import { Fragment } from 'react'
import { bookings } from './bookings'

export default function App() {
  return (
    <table>
      <tbody>
        {bookings.map(b => (
          <Fragment key={b.id}>
            <tr><td>{b.name}</td><td>{b.time}</td></tr>
            <tr><td colSpan={b.id === 28 ? 2 : 1}>{b.note}</td></tr>
          </Fragment>
        ))}
      </tbody>
    </table>
  )
}
//// bookings.js
export const bookings = [
  { id: 28, name: 'سلمى', time: '5:00', note: 'عندها حساسية بنج' },
  { id: 29, name: 'كريم', time: '5:20', note: 'أول زيارة' },
]` }
                ],
                also: [R`import * as React from 'react'
import { bookings } from './bookings'
function BookingRows({ name, time, note }) {
  return <><tr><th>{name}</th><td>{time}</td></tr><tr><td colSpan="2">{note}</td></tr></>
}
export default function App() {
  return <table><tbody>{bookings.map(({ id, ...b }) => <BookingRows key={id} {...b} />)}</tbody></table>
}
//// bookings.js
export const bookings = [
  { id: 28, name: 'سلمى', time: '5:00', note: 'عندها حساسية بنج' },
  { id: 29, name: 'كريم', time: '5:20', note: 'أول زيارة' },
]`] },
              sol: R`~~~react 200 App.jsx
import { Fragment } from 'react'
import { bookings } from './bookings'

export default function App() {
  return (
    <table>
      <tbody>
        {bookings.map(b => (
          <Fragment key={b.id}>
            <tr><td>{b.name}</td><td>{b.time}</td></tr>
            <tr><td colSpan={2}>{b.note}</td></tr>
          </Fragment>
        ))}
      </tbody>
    </table>
  )
}
//// bookings.js
export const bookings = [
  { id: 28, name: 'سلمى', time: '5:00', note: 'عندها حساسية بنج' },
  { id: 29, name: 'كريم', time: '5:20', note: 'أول زيارة' },
]
~~~

- الـ key على العنصر **اللي راجع من [[map]]**: الـ Fragment. لو حطيته على أول [[<tr>]] جواه، التحذير لسه موجود.
- حل تاني حلو: component اسمه [[BookingRows]] بيرجّع [[<>]] عادية، والـ key على [[<BookingRows key={b.id} />]].` },
            { lvl: "تطبيق", t: R`**[[Steps]] بترقّم:** في درس «children» الأب كان بيكتب كل [[<li>]]. دلوقتي [[Steps]] ياخد [[items]] (array نصوص) ويرسمهم بنفسه، وكل خطوة قبلها رقمها من 1 في [[<b>]]. ولو [[items]] فاضية ميرسمش حاجة. (من قسم ١ و ٢)`,
              done: R`«1» و«2» و«3» قبل الخطوات، وخطوة واحدة شغالة زي التلاتة.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`function Steps({ items }) {
  return <ul></ul>
}

export default function App() {
  return <Steps items={['اختار الفرع', 'خد رقمك', 'انزل لما يقرب']} />
}`,
                checks: [
                  { say: R`٣ خطوات بالترتيب`, run: R`const l = $$('li').map(x => x.textContent); return l.length === 3 && l[0].includes('اختار الفرع') && l[2].includes('انزل لما يقرب')` },
                  { say: R`والأرقام 1 و 2 و 3 في [[<b>]]`, run: R`return $$('li b').map(x => x.textContent.replace(/\D/g, '')).join() === '1,2,3'` },
                  { say: R`خطوة واحدة بس: بتترسم برقم 1`, run: R`const s = await render('Steps', { items: ['اتصل بينا'] }); const l = s.querySelectorAll('li'); return l.length === 1 && l[0].textContent.includes('اتصل بينا') && l[0].querySelector('b')?.textContent.replace(/\D/g, '') === '1'` },
                  { say: R`array فاضية: مفيش قايمة خالص`, run: R`const s = await render('Steps', { items: [] }); return $$('li').length === 3 && !s.querySelector('ul, ol') && s.textContent.trim() === ''` },
                  { say: R`الـ Console نضيف`, run: R`return $$('li').length === 3 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "الترقيم من صفر، والفاضية بتسيب ul", code: R`function Steps({ items }) {
  return <ul>{items.map((item, i) => <li key={item}><b>{i}</b> {item}</li>)}</ul>
}
export default function App() { return <Steps items={['اختار الفرع', 'خد رقمك', 'انزل لما يقرب']} /> }` },
                  { why: "items.length && : الفاضية بتطلّع 0", code: R`function Steps({ items }) {
  return items.length && <ul>{items.map((item, i) => <li key={item}><b>{i + 1}</b> {item}</li>)}</ul>
}
export default function App() { return <Steps items={['اختار الفرع', 'خد رقمك', 'انزل لما يقرب']} /> }` }
                ],
                also: [R`const Steps = ({ items = [] }) => {
  if (!items.length) return null
  let n = 0
  const rows = []
  for (const item of items) {
    n += 1
    rows.push(<li key={n}><b>{n}.</b> {item}</li>)
  }
  return <ol style={{ listStyle: 'none' }}>{rows}</ol>
}
export default function App() { return <Steps items={['اختار الفرع', 'خد رقمك', 'انزل لما يقرب']} /> }`] },
              sol: R`~~~react 160 App.jsx
function Steps({ items }) {
  if (items.length === 0) return null
  return (
    <ul>
      {items.map((item, index) => (
        <li key={item}><b>{index + 1}</b> {item}</li>
      ))}
    </ul>
  )
}

export default function App() {
  return <Steps items={['اختار الفرع', 'خد رقمك', 'انزل لما يقرب']} />
}
~~~

- [[items]] array حقيقية انت باعتها، فـ [[map]] آمنة مع خطوة واحدة. [[children]] مكانتش: بتوصل object لو ابن واحد.
- [[index]] هنا **رقم معروض**، وده استخدامه الصح. والـ key من النص نفسه لأنه مبيتكررش.
- وهنا [[key={index}]] مقبول كمان: القايمة ثابتة ومفيش خانات جواها. بس لو بقت قابلة للتعديل بكرة، هتنسى تغيّره.` },
            { lvl: "تحدي", t: R`**الرقم مش بيظهر:** كل صف المفروض يعرض رقم الحجز ويلغيه. الرقم فاضي والإلغاء مبيعملش حاجة، والـ Console بيقول ليه. صلّحها، والـ [[key]] تفضل موجودة. (من قسم ٤)`,
              done: R`«#28 سلمى»، و«الغي» بيشيل الصف بتاعه بس.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useState } from 'react'

function Row({ key, name, onCancel }) {
  return (
    <li>
      #{key} {name} <button onClick={() => onCancel(key)}>الغي</button>
    </li>
  )
}

export default function App() {
  const [list, setList] = useState([
    { id: 28, name: 'سلمى' },
    { id: 29, name: 'كريم' },
    { id: 30, name: 'هبة' },
  ])

  function handleCancel(id) {
    setList(list.filter(p => p.id !== id))
  }

  return (
    <ul>
      {list.map(p => <Row key={p.id} name={p.name} onCancel={handleCancel} />)}
    </ul>
  )
}`,
                checks: [
                  { say: R`الأرقام ظاهرة: 28 و 29 و 30`, run: R`const l = $$('li').map(x => x.textContent); return l.length === 3 && /28.*سلمى/.test(l[0]) && /29.*كريم/.test(l[1]) && /30.*هبة/.test(l[2])` },
                  { say: R`إلغاء «كريم» بيشيله هو بس`, run: R`await click($$('li button')[1]); const l = $$('li').map(x => x.textContent); return l.length === 2 && l[0].includes('سلمى') && l[1].includes('هبة')` },
                  { say: R`والـ Console من غير أي تحذير`, run: R`await click($$('li button')[1]); return $$('li').length === 2 && logs('error').length === 0` },
                  { say: R`الرقم بتاع الشخص مش بتاع المكان: بعد إلغاء «سلمى»، كريم لسه 29`, run: R`const b = $$('li button')[0]; if (!b) return false; await click(b); const l = $$('li').map(x => x.textContent); return l.length === 2 && /29.*كريم/.test(l[0]) && /30.*هبة/.test(l[1])` }
                ],
                bad: [
                  { why: "الـ key اتبدّلت بـ id: الرقم ظهر والتحذير التاني طلع", code: R`import { useState } from 'react'
function Row({ id, name, onCancel }) {
  return <li>#{id} {name} <button onClick={() => onCancel(id)}>الغي</button></li>
}
export default function App() {
  const [list, setList] = useState([{ id: 28, name: 'سلمى' }, { id: 29, name: 'كريم' }, { id: 30, name: 'هبة' }])
  return <ul>{list.map(p => <Row id={p.id} name={p.name} onCancel={id => setList(list.filter(x => x.id !== id))} />)}</ul>
}` },
                  { why: "الترتيب بدل الـ id", code: R`import { useState } from 'react'
function Row({ number, name, onCancel }) {
  return <li>#{number} {name} <button onClick={() => onCancel(number)}>الغي</button></li>
}
export default function App() {
  const [list, setList] = useState([{ id: 28, name: 'سلمى' }, { id: 29, name: 'كريم' }, { id: 30, name: 'هبة' }])
  return <ul>{list.map((p, i) => <Row key={p.id} number={i} name={p.name} onCancel={id => setList(list.filter(x => x.id !== id))} />)}</ul>
}` },
                  { why: "الرقم 28 + الترتيب: كل إلغاء بيغيّر أرقام الباقي", code: R`import { useState } from 'react'

function Row({ id, name, onCancel }) {
  return (
    <li>
      #{id} {name} <button onClick={() => onCancel(id)}>الغي</button>
    </li>
  )
}

export default function App() {
  const [list, setList] = useState([
    { id: 28, name: 'سلمى' },
    { id: 29, name: 'كريم' },
    { id: 30, name: 'هبة' },
  ])

  function handleCancel(id) {
    setList(list.filter(p => p.id !== id))
  }

  return (
    <ul>
      {list.map((p, i) => <Row key={p.id} id={28 + i} name={p.name} onCancel={handleCancel} />)}
    </ul>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
function Row({ person, onCancel }) {
  return <li>#{person.id} {person.name} <button onClick={onCancel}>الغي</button></li>
}
export default function App() {
  const [list, setList] = useState([{ id: 28, name: 'سلمى' }, { id: 29, name: 'كريم' }, { id: 30, name: 'هبة' }])
  return <ul>{list.map(p => <Row key={p.id} person={p} onCancel={() => setList(list.filter(x => x !== p))} />)}</ul>
}`] },
              sol: R`~~~react 170 App.jsx
import { useState } from 'react'

function Row({ id, name, onCancel }) {
  return (
    <li>
      #{id} {name} <button onClick={() => onCancel(id)}>الغي</button>
    </li>
  )
}

export default function App() {
  const [list, setList] = useState([
    { id: 28, name: 'سلمى' },
    { id: 29, name: 'كريم' },
    { id: 30, name: 'هبة' },
  ])

  function handleCancel(id) {
    setList(list.filter(p => p.id !== id))
  }

  return (
    <ul>
      {list.map(p => <Row key={p.id} id={p.id} name={p.name} onCancel={handleCancel} />)}
    </ul>
  )
}
~~~

- نفس القيمة مرتين: [[key]] لـ React، و [[id]] للـ component.
- الإلغاء مكانش بيعمل حاجة لأن [[onCancel(undefined)]] مبتلاقيش حد. مفيش error، لأن [[filter]] رجّعت الكل.` }
          ],
          sol: R`بـ [[person.id]] الملحوظة بتفضل جنب سلمى، وصفها نزل خطوة بخانته. وبـ [[Math.random()]] كل الخانات بتفضى مع كل ضغطة: ولا مفتاح قديم لقى نفسه، فالقايمة كلها اتعملت من الأول.`,
          ref: [{ t: "React: Keeping list items in order with key", url: "https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key" }, { t: "React: Rendering a list of Fragments", url: "https://react.dev/reference/react/Fragment#rendering-a-list-of-fragments" }, { t: "React: Special Props Warning", url: "https://react.dev/warnings/special-props" }]
        },
        {
          cmd: "immutable updates",
          title: "عدّل object أو array في الـ state من غير ما تبوّظها",
          learn: R`ليه [[booking.name = …]] بيغيّر البيانات ومبيغيّرش الشاشة، وتعدّل خانة واحدة بنسخة جديدة، حتى لو جوه object جوه object، وتعرف إمتى التعديل المباشر عادي.`,
          out: R`كارت حجز بتعدّل فيه الاسم والعنوان، وزرار تراجع بيرجّعه زي ما كان.`,
          pre: [{ to: "react/setState", why: R`نفس القيمة = مفيش رسمة` }, { to: "js/object destructuring و spread", why: R`[[{ ...booking, name }]] مبنية عليها` }, { to: "js/reference و copy", why: R`متغيرين بيشاوروا على نفس الـ object` }],
          desc: R`الـ state للقراية بس. ينفع تحط فيها object أو array، بس متعدّلش اللي جواه: اعمل واحد **جديد** فيه التغيير وابعته لدالة الـ set. ده اسمه immutable update. والسبب إن React مبتفتّش جوه الـ object، بتسأل سؤال واحد: ده هو هو، ولا غيره؟`,
          example: R`import { useState } from 'react'

export default function BookingCard() {
  const [booking, setBooking] = useState({
    name: 'سلمى',
    branch: { name: 'عيادة النخيل', city: 'المعادي' },
  })

  function handleMove() {
    setBooking({
      ...booking,
      branch: { ...booking.branch, city: 'سموحة' },
    })
  }

  return <button onClick={handleMove}>{booking.name}، {booking.branch.city}</button>
}`,
          try: R`في صندوق المشكلة بدّل سطرين [[handleAdd]] بـ [[setNames([...names, 'كريم'])]] ودوس. وبعدين اطبع [[Object.is(names, [...names])]]: true ولا false؟`,
          flag: "script",
          deep: {
            why: R`الغلطة دي أصعب من error: البيانات صح، والشاشة قديمة، وأول ما أي حاجة تانية ترسم الشاشة تتصلّح لوحدها. فبتبان «ساعات»، وكل ما تدوّر عليها تختفي.`,
            how: R`دالة الـ set بتقارن القديم بالجديد بـ [[Object.is]]. مع object دي مقارنة **مكان في الذاكرة**، مش محتوى. لو عدّلت جواه وبعتّه، المكان هو هو، فـ React بتتجاهل الطلب. ولو عملت واحد جديد، المكان اتغير حتى لو المحتوى نفسه، فبترسم.`,
            when: R`كل object أو array طالع من [[useState]] أو جاي في الـ props. الأرقام والنصوص مش محتاجة تفكير: مبتتعدّلش أصلًا.`,
            mistakes: R`تنسخ المستوى الأول وتعدّل في التاني (قسم ٣). وتنسى [[...booking]] فباقي الخانات تختفي (قسم ٢). وتعتمد على ESLint لوحده: مبيمسكش [[push]] (قسم ٤).`
          },
          teach: R`## المشكلة: الاسم اتضاف، والشاشة مش شايفاه

دوس «ضيف كريم» مرتين وبص على الاتنين، وبعدها دوس الزرار اللي ملوش علاقة:

~~~react 170 دوس مرتين، وبعدها «زرار تاني» App.jsx
import { useState } from 'react'

export default function App() {
  const [names, setNames] = useState(['سلمى'])
  const [clicks, setClicks] = useState(0)

  function handleAdd() {
    const before = names
    names.push('كريم')
    setNames(names)
    console.log(names.join('، '), '| نفس الـ array؟', Object.is(before, names))
  }

  return (
    <main>
      <p>{names.join('، ')}</p>
      <button onClick={handleAdd}>ضيف كريم</button>{' '}
      <button onClick={() => setClicks(clicks + 1)}>زرار تاني: {clicks}</button>
    </main>
  )
}
~~~

~~~text الـ Console
سلمى، كريم | نفس الـ array؟ true
سلمى، كريم، كريم | نفس الـ array؟ true
~~~

الـ Console فيه ٣ أسامي، والشاشة «سلمى» بس. [[setNames]] اتنادت، بس بنفس الـ array، فـ React قالت «مفيش جديد». وبعد «زرار تاني» الأسامي ظهرت فجأة، في لحظة ملهاش علاقة بالإضافة.

---

## ١. mutation: تعدّل الحاجة نفسها

الرقم 5 عمره ما بيبقى 6. لما تكتب [[setCount(6)]] انت بتحط رقم **تاني** مكانه. الأرقام والنصوص و true و false كلهم كده: **immutable** (مبيتغيروش). الـ object والـ array ممكن تغيّر اللي جواهم وهما هما، وده اسمه **mutation**:

~~~jsx
booking.name = 'هبة'      // mutation: نفس الـ object، بمحتوى تاني
names.push('هبة')         // mutation: نفس الـ array

setBooking({ name: 'هبة' })   // object جديد مكان القديم
~~~

القاعدة: عامل كل object في الـ state **كأنه** رقم. متغيّرش جواه، حط واحد جديد مكانه.

---

## ٢. تغيّر خانة، وتسيب الباقي

الـ object الجديد لازم فيه كل الخانات، مش اللي اتغيرت بس. [[...booking]] بتفرد القديم، والخانة اللي بعدها بتكسب:

~~~react 210 غيّر الاسم App.jsx
import { useState } from 'react'

export default function App() {
  const [booking, setBooking] = useState({ name: 'سلمى', service: 'كشف', number: 28 })

  return (
    <main>
      <input
        value={booking.name}
        onChange={e => setBooking({ ...booking, name: e.target.value })}
      />
      <p>#{booking.number} {booking.name}، {booking.service}</p>
      <button onClick={() => setBooking({ service: 'متابعة' })}>خلّيها متابعة</button>
    </main>
  )
}
~~~

الخانة شغالة. دلوقتي دوس «خلّيها متابعة»: الاسم والرقم **اختفوا** من السطر (والـ Console بيقول [[changing a controlled input to be uncontrolled]]: قيمة الخانة بقت [[undefined]]). دالة الـ set بتستبدل، مبتدمجش. صلّحها: [[{ ...booking, service: 'متابعة' }]]. والترتيب مهم: [[{ service: 'متابعة', ...booking }]] القديم هيغلب ومفيش حاجة هتتغير.

---

## ٣. object جوه object

~~~jsx
const booking = { name: 'سلمى', branch: { name: 'عيادة النخيل', city: 'المعادي' } }
~~~

[[{ ...booking }]] بتنسخ **مستوى واحد**. **توقّع** الأربع سطور:

~~~react 60 الإجابة في الـ Console App.jsx
const booking = { name: 'سلمى', branch: { name: 'عيادة النخيل', city: 'المعادي' } }

const copy = { ...booking }
console.log('object جديد؟', copy !== booking)
console.log('والـ branch جديد؟', copy.branch !== booking.branch)

copy.branch.city = 'سموحة'
console.log('مدينة الأصل بقت:', booking.branch.city)

const next = { ...booking, branch: { ...booking.branch, city: 'أسوان' } }
console.log('الأصل:', booking.branch.city, '| الجديد:', next.branch.city)

export default function App() {
  return null
}
~~~

~~~text الـ Console
object جديد؟ true
والـ branch جديد؟ false
مدينة الأصل بقت: سموحة
الأصل: سموحة | الجديد: أسوان
~~~

عدّلت في النسخة، فالأصل اتغير. عشان كده القاعدة: **انسخ كل مستوى في الطريق للحاجة اللي بتغيّرها**، والباقي سيبه زي ما هو.

### الـ object مش «جوه» التاني

الكود شكله علبة جوه علبة. في الذاكرة هما اتنين جنب بعض، و [[booking.branch]] **بتشاور** على التاني. فلو حجزين بيشاوروا على نفس الفرع، تعديل واحد بيغيّر الاتنين. لما تفكر فيها كأسهم مش كعلب، النسخ بيبقى منطقي: بتعمل فرع جديد، وحجز جديد بيشاور عليه.

لو وصلت لـ ٣ أو ٤ مستويات، غالبًا شكل البيانات محتاج يتبسّط. ولو مينفعش، فيه مكتبة بتشيل التكرار، ودرس «immer» في آخر الوحدة.

---

## ٤. مين بينبّهك؟ القاعدة [[immutability]]

~~~text npm run lint
  14:5  error  Error: This value cannot be modified

Modifying a value returned from 'useState()', which should not be modified directly. Use the setter function to update instead.

> 14 |     booking.branch.city = 'سموحة'
     |     ^^^^^^^^^^^^^^ $__btbooking$__bt cannot be modified

  react-hooks/immutability
~~~

بتمسك الكتابة المباشرة بـ [[=]] على state أو على prop. وصفحة القاعدة بتحط معاها [[items.push(4)]] و [[items.sort()]]. جربنا أمثلة الصفحة نفسها على 7.1.1: مسكت [[user.name = 'Bob']] بس، والاتنين التانيين عدّوا **من غير كلمة**. فـ [[push]] و [[sort]] عليك انت، والدرس الجاي عنهم.

---

## ٥. التعديل المباشر عادي إمتى؟

المشكلة في تعديل حاجة **موجودة في الـ state**. حاجة لسه عاملها في نفس الدالة ومحدش تاني ماسكها، عدّل فيها براحتك:

~~~jsx
function handleMove(e) {
  const next = {}            // لسه مولود
  next.x = e.clientX
  next.y = e.clientY
  setPosition(next)
}
~~~

ده بالظبط زي [[setPosition({ x: e.clientX, y: e.clientY })]]. اسمه local mutation، وينفع حتى وقت الرسم: array فاضية بتملاها بـ [[push]] جوه نفس الرسمة.

---

## ٦. ليه React مصممة كده؟

- **تراجع وتاريخ:** القديم سليم، فتقدر تحتفظ بيه وترجعله. لو عدّلت جواه، مفيش قديم.
- **تتبّع:** [[console.log]] لرسمتين بيوريك الفرق بينهم، من غير ما التانية تكتب فوق الأولى.
- **سرعة:** [[قديم === جديد]] سؤال واحد بيقول «مفيش تغيير»، مهما كان حجم البيانات.
- **ميزات أحدث** في React بترسم أكتر من نسخة للشاشة، ومحتاجة كل نسخة تفضل ثابتة.
- **بساطة:** React مش محتاجة تلف بياناتك أو تراقبها، فأي object ينفع يبقى state.

---

## الخلاصة

| عايز | تكتب |
|---|---|
| تغيّر خانة | [[setBooking({ ...booking, name: 'هبة' })]] |
| خانة في المستوى التاني | [[{ ...booking, branch: { ...booking.branch, city } }]] |
| object لسه عامله | عدّل فيه عادي، وبعدين ابعته |
| الشاشة واقفة والبيانات اتغيرت | دوّر على [[.x =]] أو [[push]] أو [[sort]] على حاجة من الـ state |`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`الـ component اللي بيملك الحجز.`,
            R`state واحدة فيها object كامل.`,
            R`خانة في المستوى الأول.`,
            R`object تاني، والحجز بيشاور عليه.`,
            R`قفلة القيمة الابتدائية: الحجز زي ما بدأ.`,
            R`نقل الحجز لمدينة تانية.`,
            R`بنبعت object جديد مكان القديم.`,
            R`كل خانات الحجز زي ما هي.`,
            R`ماعدا الفرع: نسخة منه، ومدينتها جديدة.`,
            R`قفلة الـ object الجديد والـ set.`,
            R`قفلة الدالة.`,
            R`الشاشة بتقرا من المستويين.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**الفورم الميت:** بتكتب والخانات مش بتتحرك. فيه سببين مختلفين، واحد لكل خانة. صلّحهم. (من «المشكلة» وقسم ٢)`,
              done: R`الخانتين بيكتبوا، وكل واحدة مبتمسحش التانية، والرقم ثابت، و [[first]] زي ما هي.`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useState } from 'react'

const first = { number: 28, name: 'سلمى', phone: '0100' }

export default function App() {
  const [booking, setBooking] = useState(first)

  function handleName(e) {
    booking.name = e.target.value
    setBooking(booking)
  }

  function handlePhone(e) {
    setBooking({ phone: e.target.value, ...booking })
  }

  return (
    <main>
      <input id="name" value={booking.name} onChange={handleName} />{' '}
      <input id="phone" value={booking.phone} onChange={handlePhone} />
      <p>#{booking.number} {booking.name} {booking.phone}</p>
    </main>
  )
}`,
                checks: [
                  { say: R`خانة الاسم بتكتب`, run: R`await type('#name', 'هبة'); return $('#name').value === 'هبة' && text('p').includes('هبة')` },
                  { say: R`وخانة الموبايل بتكتب`, run: R`await type('#phone', '0123'); return $('#phone').value === '0123' && text('p').includes('0123')` },
                  { say: R`الاتنين ورا بعض: ولا واحدة مسحت التانية، والرقم [[#28]] موجود`, run: R`await type('#name', 'هبة'); await type('#phone', '0123'); await type('#name', 'نور'); return /#28\s*نور\s*0123/.test(text('p'))` },
                  { say: R`[[first]] متلمستش: فورم جديد بيبدأ بـ «سلمى» و [[0100]]`, run: R`await type('#phone', '0123'); const a = await render('App'); await type(a.querySelector('#name'), 'هبة'); if (!/0123/.test(text('p')) || !/هبة/.test(text(a.querySelector('p')))) return false; const b = await render('App'); return /سلمى\s*0100/.test(text(b.querySelector('p')))` }
                ],
                bad: [
                  { why: "من غير ...booking: باقي الخانات بتختفي", code: R`import { useState } from 'react'
export default function App() {
  const [booking, setBooking] = useState({ number: 28, name: 'سلمى', phone: '0100' })
  return <main><input id="name" value={booking.name ?? ''} onChange={e => setBooking({ name: e.target.value })} /><input id="phone" value={booking.phone ?? ''} onChange={e => setBooking({ phone: e.target.value })} /><p>#{booking.number} {booking.name} {booking.phone}</p></main>
}` },
                  { why: "عدّل في القديم وبعدين نسخ: الشاشة شغالة، و first اتغيرت", code: R`import { useState } from 'react'
const first = { number: 28, name: 'سلمى', phone: '0100' }
export default function App() {
  const [booking, setBooking] = useState(first)
  function handleName(e) { booking.name = e.target.value; setBooking({ ...booking }) }
  function handlePhone(e) { booking.phone = e.target.value; setBooking({ ...booking }) }
  return <main><input id="name" value={booking.name} onChange={handleName} /><input id="phone" value={booking.phone} onChange={handlePhone} /><p>#{booking.number} {booking.name} {booking.phone}</p></main>
}` },
                  { why: "الاسم لسه mutation، والموبايل اتصلّح", code: R`import { useState } from 'react'
export default function App() {
  const [booking, setBooking] = useState({ number: 28, name: 'سلمى', phone: '0100' })
  function handleName(e) { booking.name = e.target.value; setBooking(booking) }
  return <main><input id="name" value={booking.name} onChange={handleName} /><input id="phone" value={booking.phone} onChange={e => setBooking({ ...booking, phone: e.target.value })} /><p>#{booking.number} {booking.name} {booking.phone}</p></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [booking, setBooking] = useState({ number: 28, name: 'سلمى', phone: '0100' })
  function change(part) {
    setBooking(old => Object.assign({}, old, part))
  }
  return <main><input id="name" value={booking.name} onChange={e => change({ name: e.target.value })} /><input id="phone" value={booking.phone} onChange={e => change({ phone: e.target.value })} /><p>#{booking.number} {booking.name} {booking.phone}</p></main>
}`] },
              sol: R`~~~react 180 App.jsx
import { useState } from 'react'

const first = { number: 28, name: 'سلمى', phone: '0100' }

export default function App() {
  const [booking, setBooking] = useState(first)

  function handleName(e) {
    setBooking({ ...booking, name: e.target.value })
  }

  function handlePhone(e) {
    setBooking({ ...booking, phone: e.target.value })
  }

  return (
    <main>
      <input id="name" value={booking.name} onChange={handleName} />{' '}
      <input id="phone" value={booking.phone} onChange={handlePhone} />
      <p>#{booking.number} {booking.name} {booking.phone}</p>
    </main>
  )
}
~~~

- **الاسم:** تعديل في نفس الـ object، فمفيش رسمة.
- **الموبايل:** object جديد فعلًا، بس [[...booking]] بعد الخانة، فالقديم كتب فوق الجديد. كان بيرسم نفس القيم.
- نفس الشكل من برّه (خانة ميتة)، وسببين. اطبع الـ object قبل الـ set تعرف أنهي فيهم.
- **نص التصليح:** [[booking.name = …]] وبعدها [[setBooking({ ...booking })]]. الشاشة اتحركت، بس أول تعديل حصل في [[first]] نفسها، فأي فورم جديد هيبدأ باللي اتكتب هنا.` },
            { lvl: "تطبيق", t: R`**غيّر المدينة بس:** الحجز فيه فرع، والفرع فيه اسم ومدينة. الزرار المفروض يغيّر المدينة لـ «سموحة»، و«رجّع» يعرض الحجز زي ما كان. [[original]] متلمسهاش. (من قسم ٣)`,
              done: R`بعد النقل: عيادة النخيل، سموحة. وبعد الرجوع: عيادة النخيل، المعادي.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'

const original = { name: 'سلمى', branch: { name: 'عيادة النخيل', city: 'المعادي' } }

export default function App() {
  const [booking, setBooking] = useState(original)

  function handleMove() {
    const next = { ...booking }
    next.branch.city = 'سموحة'
    setBooking(next)
  }

  return (
    <main>
      <p>{booking.name}: {booking.branch.name}، {booking.branch.city}</p>
      <button id="move" onClick={handleMove}>انقله سموحة</button>{' '}
      <button id="back" onClick={() => setBooking(original)}>رجّع</button>
    </main>
  )
}`,
                checks: [
                  { say: R`النقل: المدينة اتغيرت، والاسمين زي ما هما`, run: R`await click('#move'); const t = text('p'); return t.includes('سلمى') && t.includes('عيادة النخيل') && t.includes('سموحة')` },
                  { say: R`«رجّع» بيرجّع «المعادي»`, run: R`await click('#move'); if (!text('p').includes('سموحة')) return false; await click('#back'); return text('p').includes('المعادي') && text('p').includes('عيادة النخيل')` },
                  { say: R`ونقل بعد الرجوع لسه شغال`, run: R`await click('#move'); await click('#back'); await click('#move'); return text('p').includes('سموحة') && text('p').includes('سلمى')` },
                  { say: R`[[original]] متلمستش: صفحة جديدة من نفس الـ component بتبدأ بالمعادي، والأولى في سموحة`, run: R`await click('#move'); const b = await render('App'); return text('p').includes('سموحة') && text(b.querySelector('p')).includes('المعادي')` },
                  { say: R`«المعادي» و«عيادة النخيل» مكتوبين مرة واحدة: كل الباقي منسوخ بـ [[...]]`, run: R`return ['المعادي', 'عيادة النخيل'].every(w => src.split(w).length === 2)` }
                ],
                bad: [
                  { why: "الفرع اتبدّل بمدينة بس: اسمه ضاع", code: R`import { useState } from 'react'
const original = { name: 'سلمى', branch: { name: 'عيادة النخيل', city: 'المعادي' } }
export default function App() {
  const [booking, setBooking] = useState(original)
  return <main><p>{booking.name}: {booking.branch.name}، {booking.branch.city}</p><button id="move" onClick={() => setBooking({ ...booking, branch: { city: 'سموحة' } })}>انقله سموحة</button><button id="back" onClick={() => setBooking(original)}>رجّع</button></main>
}` },
                  { why: "city اتحطت في المستوى الأول", code: R`import { useState } from 'react'
const original = { name: 'سلمى', branch: { name: 'عيادة النخيل', city: 'المعادي' } }
export default function App() {
  const [booking, setBooking] = useState(original)
  return <main><p>{booking.name}: {booking.branch.name}، {booking.branch.city}</p><button id="move" onClick={() => setBooking({ ...booking, city: 'سموحة' })}>انقله سموحة</button><button id="back" onClick={() => setBooking(original)}>رجّع</button></main>
}` },
                  { why: "الـ object كله مكتوب من جديد بالإيد بدل ما يتنسخ", code: R`import { useState } from 'react'

const original = { name: 'سلمى', branch: { name: 'عيادة النخيل', city: 'المعادي' } }

export default function App() {
  const [booking, setBooking] = useState(original)

  function handleMove() {
    setBooking({
      name: 'سلمى',
      branch: { name: 'عيادة النخيل', city: 'سموحة' },
    })
  }

  return (
    <main>
      <p>{booking.name}: {booking.branch.name}، {booking.branch.city}</p>
      <button id="move" onClick={handleMove}>انقله سموحة</button>{' '}
      <button id="back" onClick={() => setBooking(original)}>رجّع</button>
    </main>
  )
}` },
                  { why: "الأصل اتعدّل، و«رجّع» بيصلّحه بالإيد", code: R`import { useState } from 'react'

const original = { name: 'سلمى', branch: { name: 'عيادة النخيل', city: 'المعادي' } }

export default function App() {
  const [booking, setBooking] = useState(original)

  function handleMove() {
    booking.branch.city = 'سموحة'
    setBooking({ ...booking })
  }

  return (
    <main>
      <p>{booking.name}: {booking.branch.name}، {booking.branch.city}</p>
      <button id="move" onClick={handleMove}>انقله سموحة</button>{' '}
      <button id="back" onClick={() => { original.branch.city = 'المعادي'; setBooking({ ...original }) }}>رجّع</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
const original = { name: 'سلمى', branch: { name: 'عيادة النخيل', city: 'المعادي' } }
export default function App() {
  const [booking, setBooking] = useState(original)
  function handleMove() {
    const branch = { ...booking.branch }
    branch.city = 'سموحة'
    setBooking({ ...booking, branch })
  }
  return <main><p>{booking.name}: {booking.branch.name}، {booking.branch.city}</p><button id="move" onClick={handleMove}>انقله سموحة</button><button id="back" onClick={() => setBooking(original)}>رجّع</button></main>
}`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'

const original = { name: 'سلمى', branch: { name: 'عيادة النخيل', city: 'المعادي' } }

export default function App() {
  const [booking, setBooking] = useState(original)

  function handleMove() {
    setBooking({
      ...booking,
      branch: { ...booking.branch, city: 'سموحة' },
    })
  }

  return (
    <main>
      <p>{booking.name}: {booking.branch.name}، {booking.branch.city}</p>
      <button id="move" onClick={handleMove}>انقله سموحة</button>{' '}
      <button id="back" onClick={() => setBooking(original)}>رجّع</button>
    </main>
  )
}
~~~

- قبل: النقل كان **شكله** شغال، لأن [[next]] object جديد. بس [[next.branch]] هو نفسه [[original.branch]]، فالأصل اتنقل كمان و«رجّع» ملقاش قديم يرجعله.
- دي أخطر نسخة من الغلطة: الشاشة بتتحدّث، فبتفتكر إنك نسخت.` },
            { lvl: "سريع", t: R`**اقرا وتوقّع:** اكتب ناتج كل سطر، true ولا false. (من قسم ١ و ٣)

~~~js
const a = { name: 'سلمى', branch: { city: 'المعادي' } }
const b = a
const c = { ...a }
const d = { ...a, branch: { ...a.branch } }

console.log(a === b)                  // ١
console.log(a === c)                  // ٢
console.log(a.branch === c.branch)    // ٣
console.log(a.branch === d.branch)    // ٤
b.name = 'هبة'
console.log(a.name === 'هبة')         // ٥
console.log(c.name === 'هبة')         // ٦
~~~`,
              done: R`٦ إجابات، وتقدر ترسم الأسهم.`,
              sol: R`~~~react 60 App.jsx
const a = { name: 'سلمى', branch: { city: 'المعادي' } }
const b = a
const c = { ...a }
const d = { ...a, branch: { ...a.branch } }

console.log(1, a === b)
console.log(2, a === c)
console.log(3, a.branch === c.branch)
console.log(4, a.branch === d.branch)
b.name = 'هبة'
console.log(5, a.name === 'هبة')
console.log(6, c.name === 'هبة')

export default function App() {
  return null
}
~~~

~~~text الـ Console
1 true
2 false
3 true
4 false
5 true
6 false
~~~

- **١ و ٥:** [[const b = a]] مش نسخة، ده اسم تاني لنفس الـ object.
- **٣:** النسخة السطحية بتشاور على نفس الفرع. لو عدّلت المدينة من [[c]]، [[a]] هتتغير.
- **٦:** الاسم اتنسخ وقت عمل [[c]]، والنصوص مبتتشاركش.` },
            { lvl: "تطبيق", t: R`**فرعين وساعة واحدة:** بتأخّر معاد المعادي، فسموحة بيتأخر معاه (دوس وبعدها «ارسم»). الفرعين بيبدأوا من نفس [[defaults]]. خلّي كل فرع يتعدّل لوحده، من غير ما تكتب الساعات مرتين. (من «الـ object مش جوه التاني»)`,
              done: R`المعادي بيفتح 10، وسموحة لسه 9، ومن أول دوسة.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

const defaults = { open: 9, close: 21 }

function Branch({ name }) {
  const [hours, setHours] = useState(defaults)

  function handleLater() {
    hours.open += 1
    setHours(hours)
  }

  return (
    <section>
      <p>{name}: {hours.open} لـ {hours.close}</p>
      <button onClick={handleLater}>افتح متأخر ساعة</button>
    </section>
  )
}

export default function App() {
  const [draws, setDraws] = useState(0)
  return (
    <main>
      <Branch name="المعادي" />
      <Branch name="سموحة" />
      <button id="draw" onClick={() => setDraws(draws + 1)}>ارسم</button>
    </main>
  )
}`,
                checks: [
                  { say: R`دوسة واحدة بتبان على طول: [[10 لـ 21]]`, run: R`await click($$('section button')[0]); return /10 لـ 21/.test(text($$('section p')[0]))` },
                  { say: R`وسموحة فضلت [[9]]، حتى بعد «ارسم»`, run: R`await click($$('section button')[0]); await click('#draw'); return /10 لـ/.test(text($$('section p')[0])) && /: 9 لـ 21/.test(text($$('section p')[1]))` },
                  { say: R`فرع جديد بيبدأ من [[9]] مهما اتعدّل غيره`, run: R`await click($$('section button')[0]); await click($$('section button')[0]); const b = await render('Branch', { name: 'طنطا' }); return /11 لـ/.test(text($$('section p')[0])) && /: 9 لـ 21/.test(text(b.querySelector('p')))` },
                  { say: R`مفيش كتابة جوه [[hours]] نفسها: التعديل بيحصل في object جديد`, run: R`return !/\bhours\.(open|close)\s*(\+=|-=|\+\+|--|=[^=])/.test(src)` }
                ],
                bad: [
                  { why: "نسخة، بس بعد التعديل", code: R`import { useState } from 'react'
const defaults = { open: 9, close: 21 }
function Branch({ name }) {
  const [hours, setHours] = useState(defaults)
  function handleLater() { hours.open += 1; setHours({ ...hours }) }
  return <section><p>{name}: {hours.open} لـ {hours.close}</p><button onClick={handleLater}>افتح متأخر ساعة</button></section>
}
export default function App() {
  const [draws, setDraws] = useState(0)
  return <main><Branch name="المعادي" /><Branch name="سموحة" /><button id="draw" onClick={() => setDraws(draws + 1)}>ارسم</button></main>
}` },
                  { why: "كل فرع بنسخة، والتعديل لسه mutation: الشاشة واقفة", code: R`import { useState } from 'react'
const defaults = { open: 9, close: 21 }
function Branch({ name }) {
  const [hours, setHours] = useState({ ...defaults })
  function handleLater() { hours.open += 1; setHours(hours) }
  return <section><p>{name}: {hours.open} لـ {hours.close}</p><button onClick={handleLater}>افتح متأخر ساعة</button></section>
}
export default function App() {
  const [draws, setDraws] = useState(0)
  return <main><Branch name="المعادي" /><Branch name="سموحة" /><button id="draw" onClick={() => setDraws(draws + 1)}>ارسم</button></main>
}` },
                  { why: "كل فرع بنسخة، والدوسة بتكتب في القديم وبعدها تنسخ", code: R`import { useState } from 'react'
const defaults = { open: 9, close: 21 }
function Branch({ name }) {
  const [hours, setHours] = useState({ ...defaults })
  function handleLater() { hours.open += 1; setHours({ ...hours }) }
  return <section><p>{name}: {hours.open} لـ {hours.close}</p><button onClick={handleLater}>افتح متأخر ساعة</button></section>
}
export default function App() {
  const [draws, setDraws] = useState(0)
  return <main><Branch name="المعادي" /><Branch name="سموحة" /><button id="draw" onClick={() => setDraws(draws + 1)}>ارسم</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const defaults = { open: 9, close: 21 }
function Branch({ name }) {
  const [late, setLate] = useState(0)
  const hours = { ...defaults, open: defaults.open + late }
  return <section><p>{name}: {hours.open} لـ {hours.close}</p><button onClick={() => setLate(late + 1)}>افتح متأخر ساعة</button></section>
}
export default function App() {
  const [draws, setDraws] = useState(0)
  return <main><Branch name="المعادي" /><Branch name="سموحة" /><button id="draw" onClick={() => setDraws(draws + 1)}>ارسم</button></main>
}`, R`import { useState } from 'react'
const defaults = { open: 9, close: 21 }
function Branch({ name }) {
  const [hours, setHours] = useState(defaults)
  function handleLater() { const next = { ...hours }; next.open += 1; setHours(next) }
  return <section><p>{name}: {hours.open} لـ {hours.close}</p><button onClick={handleLater}>افتح متأخر ساعة</button></section>
}
export default function App() {
  const [draws, setDraws] = useState(0)
  return <main><Branch name="المعادي" /><Branch name="سموحة" /><button id="draw" onClick={() => setDraws(draws + 1)}>ارسم</button></main>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

const defaults = { open: 9, close: 21 }

function Branch({ name }) {
  const [hours, setHours] = useState(defaults)

  function handleLater() {
    setHours({ ...hours, open: hours.open + 1 })
  }

  return (
    <section>
      <p>{name}: {hours.open} لـ {hours.close}</p>
      <button onClick={handleLater}>افتح متأخر ساعة</button>
    </section>
  )
}

export default function App() {
  const [draws, setDraws] = useState(0)
  return (
    <main>
      <Branch name="المعادي" />
      <Branch name="سموحة" />
      <button id="draw" onClick={() => setDraws(draws + 1)}>ارسم</button>
    </main>
  )
}
~~~

- كل نسخة من [[Branch]] ليها خانة لوحدها، بس الخانتين كانوا بيشاوروا على **نفس** [[defaults]].
- بعد التصليح البداية لسه مشتركة، وده عادي: محدش بيعدّل فيها، فمفيش ضرر.
- **الغلطة:** [[hours.open += 1; setHours({ ...hours })]]. الشاشة اتصلّحت، و [[defaults]] نفسها اتعدّلت، فأي فرع جديد هيفتح 10.` },
            { lvl: "تحدي", t: R`**زرار تراجع:** قبل كل تعديل احفظ الحجز القديم، و«تراجع» يرجّعه (خطوة واحدة بتكفي)، وبيبقى مقفول لو مفيش حاجة ترجعلها. (من قسم ٦)`,
              done: R`تأخير مرتين: 7، وتراجع: 6، وبعدها الزرار مقفول.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [booking, setBooking] = useState({ name: 'سلمى', slot: { hour: 5, room: 2 } })

  return (
    <main>
      <p>{booking.name}: الساعة {booking.slot.hour}، أوضة {booking.slot.room}</p>
      <button id="later">أخّره ساعة</button>{' '}
      <button id="undo">تراجع</button>
    </main>
  )
}`,
                checks: [
                  { say: R`«تراجع» مقفول في الأول`, run: R`return $('#undo')?.disabled && /الساعة 5/.test(text('p'))` },
                  { say: R`التأخير بيزوّد ساعة، والأوضة زي ما هي`, run: R`await click('#later'); return /الساعة 6/.test(text('p')) && /أوضة 2/.test(text('p')) && !$('#undo').disabled` },
                  { say: R`تأخير مرتين وتراجع: [[6]]`, run: R`await click('#later'); await click('#later'); if (!/الساعة 7/.test(text('p'))) return false; await click('#undo'); return /الساعة 6/.test(text('p')) && /أوضة 2/.test(text('p'))` },
                  { say: R`وتأخير جديد بعد التراجع بيفتح الزرار تاني`, run: R`await click('#later'); await click('#undo'); if (!/الساعة 5/.test(text('p')) || !$('#undo').disabled) return false; await click('#later'); return /الساعة 6/.test(text('p')) && !$('#undo').disabled` },
                  { say: R`والاسم لسه موجود بعد التأخير`, run: R`await click('#later'); return /الساعة 6/.test(text('p')) && /سلمى/.test(text('p'))` }
                ],
                bad: [
                  { why: "القديم اتحفظ، وبعدها اتعدّل جواه: التراجع مبيرجّعش", code: R`import { useState } from 'react'
export default function App() {
  const [booking, setBooking] = useState({ name: 'سلمى', slot: { hour: 5, room: 2 } })
  const [previous, setPrevious] = useState(null)
  function handleLater() {
    setPrevious(booking)
    const next = { ...booking }
    next.slot.hour += 1
    setBooking(next)
  }
  function handleUndo() { setBooking(previous); setPrevious(null) }
  return <main><p>{booking.name}: الساعة {booking.slot.hour}، أوضة {booking.slot.room}</p><button id="later" onClick={handleLater}>أخّره ساعة</button><button id="undo" disabled={!previous} onClick={handleUndo}>تراجع</button></main>
}` },
                  { why: "التراجع بينقّص ساعة من غير ما يفتكر، ومبيتقفلش", code: R`import { useState } from 'react'
export default function App() {
  const [booking, setBooking] = useState({ name: 'سلمى', slot: { hour: 5, room: 2 } })
  const move = n => setBooking({ ...booking, slot: { ...booking.slot, hour: booking.slot.hour + n } })
  return <main><p>{booking.name}: الساعة {booking.slot.hour}، أوضة {booking.slot.room}</p><button id="later" onClick={() => move(1)}>أخّره ساعة</button><button id="undo" onClick={() => move(-1)}>تراجع</button></main>
}` },
                  { why: "الحجز الجديد فيه المعاد بس: الاسم ضاع", code: R`import { useState } from 'react'
export default function App() {
  const [booking, setBooking] = useState({ name: 'سلمى', slot: { hour: 5, room: 2 } })
  const [previous, setPrevious] = useState(null)
  function handleLater() { setPrevious(booking); setBooking({ slot: { ...booking.slot, hour: booking.slot.hour + 1 } }) }
  function handleUndo() { setBooking(previous); setPrevious(null) }
  return <main><p>{booking.name}: الساعة {booking.slot.hour}، أوضة {booking.slot.room}</p><button id="later" onClick={handleLater}>أخّره ساعة</button><button id="undo" disabled={!previous} onClick={handleUndo}>تراجع</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [state, setState] = useState({ now: { name: 'سلمى', slot: { hour: 5, room: 2 } }, before: null })
  const { now, before } = state
  function handleLater() {
    const slot = { ...now.slot, hour: now.slot.hour + 1 }
    setState({ now: { ...now, slot }, before: now })
  }
  return <main><p>{now.name}: الساعة {now.slot.hour}، أوضة {now.slot.room}</p><button id="later" onClick={handleLater}>أخّره ساعة</button><button id="undo" disabled={before === null} onClick={() => setState({ now: before, before: null })}>تراجع</button></main>
}`] },
              sol: R`~~~react 160 App.jsx
import { useState } from 'react'

export default function App() {
  const [booking, setBooking] = useState({ name: 'سلمى', slot: { hour: 5, room: 2 } })
  const [previous, setPrevious] = useState(null)

  function handleLater() {
    setPrevious(booking)
    setBooking({
      ...booking,
      slot: { ...booking.slot, hour: booking.slot.hour + 1 },
    })
  }

  function handleUndo() {
    setBooking(previous)
    setPrevious(null)
  }

  return (
    <main>
      <p>{booking.name}: الساعة {booking.slot.hour}، أوضة {booking.slot.room}</p>
      <button id="later" onClick={handleLater}>أخّره ساعة</button>{' '}
      <button id="undo" disabled={previous === null} onClick={handleUndo}>تراجع</button>
    </main>
  )
}
~~~

- [[setPrevious(booking)]] من غير نسخ: القديم محدش هيلمسه، فالاحتفاظ بيه مجاني.
- **الغلطة اللي بتضيّع ساعة:** تنسخ المستوى الأول وتعدّل [[slot.hour]]. القديم والجديد بيشاوروا على نفس [[slot]]، فالتراجع بيرجّع لنفس الرقم.
- تاريخ كامل بكذا خطوة؟ نفس الفكرة بـ array من النسخ، وده مشروع الفكرة في آخر الوحدة.` }
          ],
          sol: R`الاسم بيظهر من أول دوسة. و [[Object.is(names, [...names])]] بتطلع [[false]]: نفس المحتوى، و array تانية في الذاكرة. ده بالظبط اللي React محتاجة تشوفه.`,
          ref: [{ t: "React: Updating Objects in State", url: "https://react.dev/learn/updating-objects-in-state" }, { t: "React: react-hooks/immutability", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/immutability" }]
        },
        {
          cmd: "arrays في الـ state",
          title: "ضيف وشيل وعدّل ورتّب array من غير ما تلمس القديمة",
          learn: R`تعمل كل عمليات القايمة (إضافة، وإلغاء، وتعديل عنصر، وإدخال في مكان، وترتيب) بـ array جديدة، وتمسك الغلطة اللي بتستخبى جوه نسخة شكلها سليم.`,
          out: R`طابور كامل: حجز جديد، ووصل، والغي، وأجّل، وترتيب بالوقت من غير ما الترتيب الأصلي يضيع.`,
          pre: [{ to: "react/immutable updates", why: R`ليه array جديدة، ونسخ كل مستوى` }, { to: "react/key", why: R`كل عنصر بـ id ثابت` }, { to: "js/map و filter و reduce", why: R`الدالتين اللي بيرجّعوا array جديدة` }],
          desc: R`نص دوال الـ array في JavaScript بتعدّل فيها وهي مكانها ([[push]] و [[splice]] و [[sort]])، والنص التاني بيرجّع واحدة جديدة ([[map]] و [[filter]] و [[slice]]). مع الـ state استخدم النص التاني. كل عملية هتحتاجها ليها شكل ثابت من سطر أو اتنين.`,
          example: R`import { useState } from 'react'

type Booking = { id: string; name: string; arrived: boolean }

export default function App() {
  const [queue, setQueue] = useState<Booking[]>([])
  const add = () => setQueue([...queue, { id: crypto.randomUUID(), name: 'سلمى', arrived: false }])
  const cancel = (id: string) => setQueue(queue.filter((b) => b.id !== id))
  const arrive = (id: string) => setQueue(queue.map((b) => (b.id === id ? { ...b, arrived: true } : b)))
  return (
    <main>
      <button onClick={add}>احجز</button>
      {queue.map((b) => (
        <p key={b.id}>
          {b.name} {b.arrived ? '(وصل)' : ''}
          <button onClick={() => arrive(b.id)}>وصل</button>
          <button onClick={() => cancel(b.id)}>الغي</button>
        </p>
      ))}
    </main>
  )
}`,
          try: R`في صندوق قسم ٢ زوّد زرار «فضّي الطابور». وبعدين زوّد «الأخير الأول» بيقلب الترتيب، وجرّبه مرتين ورا بعض. رجع زي ما كان؟`,
          flag: "script",
          deep: {
            why: R`القوايم هي أغلب التطبيق: حجوزات، وخدمات، ورسايل. وكل واحدة عليها نفس الخمس عمليات. لما تكتبهم بنفس الشكل كل مرة، مش بتفكر فيهم تاني، والشاشة بتتحدّث كل مرة.`,
            how: R`[[map]] و [[filter]] بيرجّعوا array جديدة، بس العناصر اللي متغيرتش **نفس الـ objects**. فالمتغيّر بس هو اللي اتعمل من جديد، والباقي متشارك بين القديمة والجديدة. ده رخيص حتى مع قايمة كبيرة، ومأمون طول ما محدش بيعدّل جوه عنصر موجود من قبل كده.`,
            when: R`أي تعديل على array جاية من [[useState]] أو من props. جوه دالة، array لسه عاملها بنفسك [[push]] و [[sort]] عليها عادي.`,
            mistakes: R`[[list.sort()]] وقت الرسم: بيرتّب الـ state نفسها (المشكلة فوق). و [[splice]] بدل [[slice]] (قسم ١). و [[[...list] ]] وبعدها [[copy[0].done = true]]: الـ array جديدة والعنصر قديم (قسم ٥).`
          },
          teach: R`## المشكلة: رتّبت للعرض، فالأصل ضاع

الطابور بترتيب الحجز، وفيه زرار يعرضه بالوقت. دوس «بالوقت»، وبعدها «بالحجز»:

~~~react 210 دوس الاتنين ورا بعض App.jsx
import { useState } from 'react'

export default function App() {
  const [bookings, setBookings] = useState([
    { id: 1, name: 'سلمى', hour: 7 },
    { id: 2, name: 'كريم', hour: 5 },
    { id: 3, name: 'هبة', hour: 6 },
  ])
  const [byTime, setByTime] = useState(false)
  const shown = byTime ? bookings.sort((a, b) => a.hour - b.hour) : bookings

  return (
    <main>
      <button onClick={() => setByTime(true)}>بالوقت</button>{' '}
      <button onClick={() => setByTime(false)}>بالحجز</button>
      <ol>{shown.map(b => <li key={b.id}>{b.name}، الساعة {b.hour}</li>)}</ol>
    </main>
  )
}
~~~

«بالحجز» مبيرجّعش سلمى الأول. [[sort]] رتّبت الـ array **نفسها** وهي في الـ state، وترتيب الحجز اتمسح. وده حصل من غير ولا نداء لـ [[setBookings]].

---

## ١. اللي بيعدّل، وبديله

| عايز | بيعدّل القديمة (لأ) | بيرجّع جديدة (آه) |
|---|---|---|
| تضيف | [[push]] و [[unshift]] | [[ [...list, x] ]] و [[ [x, ...list] ]] |
| تشيل | [[pop]] و [[shift]] و [[splice]] | [[filter]] و [[slice]] |
| تبدّل عنصر | [[list[i] = x]] و [[splice]] | [[map]] |
| ترتّب أو تقلب | [[sort]] و [[reverse]] | انسخ الأول، أو [[toSorted]] و [[toReversed]] |

و [[slice]] و [[splice]] حرف واحد بينهم: [[slice]] بتقطع حتة وترجّعها والأصل سليم. [[splice]] بتشيل وتحط **في الأصل**.

---

## ٢. التلات عمليات الأساسية

~~~react 230 طابور شغال App.tsx
import { useState } from 'react'

type Booking = { id: string; name: string; arrived: boolean }

export default function App() {
  const [queue, setQueue] = useState<Booking[]>([])
  const [name, setName] = useState('')

  function handleAdd() {
    setQueue([...queue, { id: crypto.randomUUID(), name, arrived: false }])
    setName('')
  }
  function handleCancel(id: string) {
    setQueue(queue.filter((b) => b.id !== id))
  }
  function handleArrive(id: string) {
    setQueue(queue.map((b) => (b.id === id ? { ...b, arrived: true } : b)))
  }

  return (
    <main>
      <input value={name} onChange={(e) => setName(e.target.value)} />{' '}
      <button onClick={handleAdd}>احجز</button>
      <ul>
        {queue.map((b) => (
          <li key={b.id}>
            {b.name} {b.arrived && '(وصل)'}{' '}
            <button onClick={() => handleArrive(b.id)}>وصل</button>{' '}
            <button onClick={() => handleCancel(b.id)}>الغي</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
~~~

[[useState<Booking[]>([])]] شكل جديد: الـ array الفاضية مش بتقول لـ TypeScript هيتحط فيها إيه، فبتقوله بين [[< >]]: «array من [[Booking]]». لو البداية فيها بيانات، بيعرف لوحده.

### إضافة عنصر

(في الوثائق: adding to an array). [[...queue]] بتفرد القدام جوه array جديدة، وبعدهم العنصر. عايزه في الأول؟ [[ [newBooking, ...queue] ]].

### الإلغاء والتعديل

[[filter]] بشرط [[!==]]: «خلّي كل اللي مش ده». و [[map]] بتعدّي على الكل: اللي الـ id بتاعه ده بترجّع منه نسخة متعدّلة، والباقي بترجّعه **زي ما هو**.

---

## ٣. إدخال في مكان معيّن

«أجّله دورين»: يتشال من مكانه ويدخل بعد اتنين. اقطع بـ [[slice]] واجمع:

~~~react 190 دوس كذا مرة App.jsx
import { useState } from 'react'

export default function App() {
  const [queue, setQueue] = useState(['سلمى', 'كريم', 'هبة', 'نور'])

  function handleDelay() {
    const [first, ...rest] = queue
    setQueue([...rest.slice(0, 2), first, ...rest.slice(2)])
  }

  return (
    <main>
      <button onClick={handleDelay}>أجّل الأول دورين</button>
      <ol>{queue.map(name => <li key={name}>{name}</li>)}</ol>
    </main>
  )
}
~~~

٣ حتت بالترتيب: [[slice(0, 2)]] اللي قبل المكان، والعنصر، و [[slice(2)]] من المكان للآخر. ولو فاضل واحد بس بعده، [[slice]] بتديك اللي موجود ومبتقعش. أما طابور فاضي فـ [[first]] فيه [[undefined]]، فاقفل الزرار لما [[queue.length === 0]].

---

## ٤. رتّب واقلب

[[sort]] و [[reverse]] مش ممنوعين، ممنوع تشغّلهم على **الأصل**. انسخ الأول:

~~~jsx
const shown = byTime ? [...bookings].sort((a, b) => a.hour - b.hour) : bookings
~~~

حطها في صندوق المشكلة وهيرجع. والنسخة الحديثة من نفس الحاجة: [[bookings.toSorted((a, b) => a.hour - b.hour)]] و [[bookings.toReversed()]]، بيرجّعوا array جديدة على طول (ES2023). وخد بالك إن الترتيب من غير دالة مقارنة بيرتّب كنصوص: [[[20, 100, 3].toSorted()]] بترجّع [[[100, 20, 3] ]].

---

## ٥. نسخة جديدة، وعنصر قديم

الفخ اللي بيعدّي من المراجعة. الفرعين بيبدأوا من نفس قايمة التجهيزات. علّم على الأولى في المعادي، وبعدها دوس **التانية** في سموحة. الأولى فوقها اتعلّمت كمان، من غير ما تلمسها:

~~~react 260 القايمتين المفروض منفصلين App.jsx
import { useState } from 'react'

const tasks = [
  { id: 1, text: 'تعقيم الأدوات', done: false },
  { id: 2, text: 'فتح الشباك', done: false },
]

function Checklist({ branch }) {
  const [list, setList] = useState(tasks)

  function handleToggle(id) {
    const next = [...list]
    const task = next.find(t => t.id === id)
    task.done = !task.done
    setList(next)
  }

  return (
    <section>
      <h4>{branch}</h4>
      {list.map(t => (
        <p key={t.id}><button onClick={() => handleToggle(t.id)}>{t.done ? '✓' : '○'}</button> {t.text}</p>
      ))}
    </section>
  )
}

export default function App() {
  return <main><Checklist branch="المعادي" /><Checklist branch="سموحة" /></main>
}
~~~

[[ [...list] ]] array جديدة، فالشاشة بترسم وتفتكر إن كله تمام. بس [[next.find(…)]] رجّعت **نفس** الـ object اللي في [[tasks]]، والقايمتين بيشاوروا عليه. التصليح إن العنصر نفسه يبقى جديد:

~~~jsx
setList(list.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
~~~

القاعدة: عدّل بس في حاجة **لسه عاملها**. الـ array لسه عاملها، واللي جواها لأ.

---

## الخلاصة

| العملية | السطر |
|---|---|
| ضيف في الآخر | [[setList([...list, item])]] |
| شيل بالـ id | [[setList(list.filter(x => x.id !== id))]] |
| عدّل واحد | [[setList(list.map(x => (x.id === id ? { ...x, done: true } : x)))]] |
| دخّل في مكان | [[setList([...list.slice(0, i), item, ...list.slice(i)])]] |
| رتّب للعرض | [[list.toSorted(دالة)]] وقت الرسم، والـ state زي ما هي |`,
          lines: [
            R`هات [[useState]] من React بالاسم.`,
            R`شكل الحجز الواحد في القايمة.`,
            R`الـ component اللي بيملك الطابور.`,
            R`array من الحجوزات، وبتبدأ فاضية.`,
            R`الإضافة: كل القدام، وبعدهم الجديد بـ id خاص بيه.`,
            R`الإلغاء: كله ماعدا اللي الـ id بتاعه ده.`,
            R`الوصول: نسخة متعدّلة من واحد، والباقي زي ما هو.`,
            R`وصف الطابور في اللحظة دي.`,
            R`عنصر واحد بيلم الزرار والحجوزات.`,
            R`الضغطة بتضيف حجز في الآخر.`,
            R`سطر لكل حجز في الـ array.`,
            R`العنصر اللي راجع من [[map]] عليه [[key]].`,
            R`الاسم، وجنبه علامة لو وصل.`,
            R`بيبعت الـ id بتاع الصف ده لدالة الوصول.`,
            R`وده بيبعته لدالة الإلغاء.`,
            R`قفلة سطر الحجز الواحد في الطابور.`,
            R`قفلة الـ [[map]]: كل الحجوزات اترسمت.`,
            R`قفلة [[<main>]]: الزرار والطابور جواه.`,
            R`قفلة قوس الـ [[return]].`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**ترجم:** كل سطر بيعدّل [[list]] في مكانها. اكتب بديله اللي بيرجّع array جديدة في [[next]]. (من قسم ١ و ٣ و ٤)

~~~js
list.push('نور')        // ١
list.unshift('نور')     // ٢
list.pop()              // ٣
list[1] = 'نور'         // ٤
list.splice(1, 1)       // ٥
list.reverse()          // ٦
~~~`,
              done: R`٦ سطور، و [[list]] بعدهم زي ما كانت.`,
              sol: R`~~~react 60 App.jsx
const list = ['سلمى', 'كريم', 'هبة']

console.log(1, [...list, 'نور'].join(' '))
console.log(2, ['نور', ...list].join(' '))
console.log(3, list.slice(0, -1).join(' '))
console.log(4, list.map((x, i) => (i === 1 ? 'نور' : x)).join(' '))
console.log(5, list.filter((x, i) => i !== 1).join(' '))
console.log(6, list.toReversed().join(' '))
console.log('الأصل:', list.join(' '))

export default function App() {
  return null
}
~~~

~~~text الـ Console
1 سلمى كريم هبة نور
2 نور سلمى كريم هبة
3 سلمى كريم
4 سلمى نور هبة
5 سلمى هبة
6 هبة كريم سلمى
الأصل: سلمى كريم هبة
~~~

- **٣:** [[slice(0, -1)]] من الأول لحد قبل الأخير.
- **الفخ:** [[const next = list.pop()]]. دي بترجّع **العنصر** اللي اتشال، والأصل اتعدّل كمان. و [[push]] بترجّع الطول الجديد.` },
            { lvl: "تطبيق", t: R`**وصل ولا لسه:** زرار كل واحد بيقلب حالته بين «وصل» و«لسه». و«يوم جديد» بيرجّع القايمة زي [[start]] بالظبط. كمّل [[handleToggle]]. (من قسم ٢ و ٥)`,
              done: R`كل زرار بيأثر على صفه بس، و«يوم جديد» بيرجّع الكل «لسه».`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'

const start = [
  { id: 1, name: 'سلمى', arrived: false },
  { id: 2, name: 'كريم', arrived: false },
  { id: 3, name: 'هبة', arrived: false },
]

export default function App() {
  const [list, setList] = useState(start)

  function handleToggle(id) {
  }

  return (
    <main>
      <ul>
        {list.map(b => (
          <li key={b.id}>
            {b.name}: <button onClick={() => handleToggle(b.id)}>{b.arrived ? 'وصل' : 'لسه'}</button>
          </li>
        ))}
      </ul>
      <button id="new" onClick={() => setList(start)}>يوم جديد</button>
    </main>
  )
}`,
                checks: [
                  { say: R`دوسة على كريم وبعده هبة: الاتنين «وصل»، وسلمى «لسه»`, run: R`const now = () => $$('li button').map(b => b.textContent.trim()).join(); await click($$('li button')[1]); if (now() !== 'لسه,وصل,لسه') return false; await click($$('li button')[2]); return now() === 'لسه,وصل,وصل'` },
                  { say: R`دوسة تانية بترجّعه «لسه»`, run: R`await click($$('li button')[1]); if ($$('li button')[1].textContent.trim() !== 'وصل') return false; await click($$('li button')[1]); return $$('li button').map(b => b.textContent.trim()).join() === 'لسه,لسه,لسه'` },
                  { say: R`«يوم جديد» بيرجّع الكل «لسه»`, run: R`await click($$('li button')[0]); await click($$('li button')[2]); if ($$('li button')[2].textContent.trim() !== 'وصل') return false; await click('#new'); return $$('li button').map(b => b.textContent.trim()).join() === 'لسه,لسه,لسه'` },
                  { say: R`والتلاتة لسه موجودين بنفس الترتيب`, run: R`await click($$('li button')[1]); return $$('li').map(x => x.textContent.split(':')[0].trim()).join() === 'سلمى,كريم,هبة' && $$('li button')[1].textContent.trim() === 'وصل'` },
                  { say: R`[[start]] متلمستش: قايمة جديدة بتبدأ وكلها «لسه»`, run: R`await click($$('li button')[0]); if ($$('li button')[0].textContent.trim() !== 'وصل') return false; const b = await render('App'); return [...b.querySelectorAll('li button')].every(x => x.textContent.trim() === 'لسه')` }
                ],
                bad: [
                  { why: "نسخة من الـ array، وتعديل في العنصر: «يوم جديد» مبيرجّعش", code: R`import { useState } from 'react'
const start = [{ id: 1, name: 'سلمى', arrived: false }, { id: 2, name: 'كريم', arrived: false }, { id: 3, name: 'هبة', arrived: false }]
export default function App() {
  const [list, setList] = useState(start)
  function handleToggle(id) {
    const next = [...list]
    const b = next.find(x => x.id === id)
    b.arrived = !b.arrived
    setList(next)
  }
  return <main><ul>{list.map(b => <li key={b.id}>{b.name}: <button onClick={() => handleToggle(b.id)}>{b.arrived ? 'وصل' : 'لسه'}</button></li>)}</ul><button id="new" onClick={() => setList(start)}>يوم جديد</button></main>
}` },
                  { why: "العنصر اتشال واتحط في الآخر: الترتيب اتغير", code: R`import { useState } from 'react'
const start = [{ id: 1, name: 'سلمى', arrived: false }, { id: 2, name: 'كريم', arrived: false }, { id: 3, name: 'هبة', arrived: false }]
export default function App() {
  const [list, setList] = useState(start)
  function handleToggle(id) {
    const b = list.find(x => x.id === id)
    setList([...list.filter(x => x.id !== id), { ...b, arrived: !b.arrived }])
  }
  return <main><ul>{list.map(b => <li key={b.id}>{b.name}: <button onClick={() => handleToggle(b.id)}>{b.arrived ? 'وصل' : 'لسه'}</button></li>)}</ul><button id="new" onClick={() => setList(start)}>يوم جديد</button></main>
}` },
                  { why: "true ثابتة: مبيرجعش «لسه»", code: R`import { useState } from 'react'
const start = [{ id: 1, name: 'سلمى', arrived: false }, { id: 2, name: 'كريم', arrived: false }, { id: 3, name: 'هبة', arrived: false }]
export default function App() {
  const [list, setList] = useState(start)
  const handleToggle = id => setList(list.map(b => b.id === id ? { ...b, arrived: true } : b))
  return <main><ul>{list.map(b => <li key={b.id}>{b.name}: <button onClick={() => handleToggle(b.id)}>{b.arrived ? 'وصل' : 'لسه'}</button></li>)}</ul><button id="new" onClick={() => setList(start)}>يوم جديد</button></main>
}` },
                  { why: "العنصر لسه بيتعدّل في مكانه، و«يوم جديد» بيبني البداية بالإيد", code: R`import { useState } from 'react'

const start = [
  { id: 1, name: 'سلمى', arrived: false },
  { id: 2, name: 'كريم', arrived: false },
  { id: 3, name: 'هبة', arrived: false },
]

export default function App() {
  const [list, setList] = useState(start)

  function handleToggle(id) {
    list.find(b => b.id === id).arrived = !list.find(b => b.id === id).arrived
    setList([...list])
  }

  return (
    <main>
      <ul>
        {list.map(b => (
          <li key={b.id}>
            {b.name}: <button onClick={() => handleToggle(b.id)}>{b.arrived ? 'وصل' : 'لسه'}</button>
          </li>
        ))}
      </ul>
      <button id="new" onClick={() => setList(start.map(b => ({ ...b, arrived: false })))}>يوم جديد</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'
const start = [{ id: 1, name: 'سلمى', arrived: false }, { id: 2, name: 'كريم', arrived: false }, { id: 3, name: 'هبة', arrived: false }]
export default function App() {
  const [list, setList] = useState(start)
  function handleToggle(id) {
    const i = list.findIndex(b => b.id === id)
    const next = list.slice()
    next[i] = { ...next[i], arrived: !next[i].arrived }
    setList(next)
  }
  return <main><ul>{list.map(b => <li key={b.id}>{b.name}: <button onClick={() => handleToggle(b.id)}>{b.arrived ? 'وصل' : 'لسه'}</button></li>)}</ul><button id="new" onClick={() => setList(start)}>يوم جديد</button></main>
}`] },
              sol: R`~~~react 210 App.jsx
import { useState } from 'react'

const start = [
  { id: 1, name: 'سلمى', arrived: false },
  { id: 2, name: 'كريم', arrived: false },
  { id: 3, name: 'هبة', arrived: false },
]

export default function App() {
  const [list, setList] = useState(start)

  function handleToggle(id) {
    setList(list.map(b => (b.id === id ? { ...b, arrived: !b.arrived } : b)))
  }

  return (
    <main>
      <ul>
        {list.map(b => (
          <li key={b.id}>
            {b.name}: <button onClick={() => handleToggle(b.id)}>{b.arrived ? 'وصل' : 'لسه'}</button>
          </li>
        ))}
      </ul>
      <button id="new" onClick={() => setList(start)}>يوم جديد</button>
    </main>
  )
}
~~~

- «يوم جديد» هو اللي بيكشف الغلطة: لو عدّلت جوه العناصر، [[start]] نفسها بقت «وصل»، ومفيش بداية ترجعلها.
- [[map]] بتحافظ على المكان. [[filter]] وبعدها إضافة بتنقله لآخر القايمة.` },
            { lvl: "تطبيق", t: R`**الأهم الأول:** زرار «قدّمه» في كل صف بيطلّعه لأول الطابور، والباقي بنفس ترتيبهم. اللي في الأول زراره مقفول. (من قسم ٣)`,
              done: R`«قدّمه» على هبة: هبة، سلمى، كريم، نور.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

const start = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'نور' },
]

export default function App() {
  const [queue, setQueue] = useState(start)

  return (
    <ol>
      {queue.map(b => (
        <li key={b.id}><span>{b.name}</span> <button>قدّمه</button></li>
      ))}
    </ol>
  )
}`,
                checks: [
                  { say: R`«قدّمه» على هبة: هبة، سلمى، كريم، نور`, run: R`await click($$('li button')[2]); return $$('li span').map(x => x.textContent).join() === 'هبة,سلمى,كريم,نور'` },
                  { say: R`وبعدها على نور: نور، هبة، سلمى، كريم`, run: R`await click($$('li button')[2]); await click($$('li button')[3]); return $$('li span').map(x => x.textContent).join() === 'نور,هبة,سلمى,كريم'` },
                  { say: R`زرار الأول مقفول، والباقي مفتوح`, run: R`const d = () => $$('li button').map(b => b.disabled).join(); if (d() !== 'true,false,false,false') return false; await click($$('li button')[1]); return $$('li span')[0].textContent === 'كريم' && d() === 'true,false,false,false'` },
                  { say: R`[[start]] متلمستش: طابور جديد بيبدأ بترتيبه الأصلي`, run: R`await click($$('li button')[2]); if ($$('li span')[0].textContent !== 'هبة') return false; const b = await render('App'); return [...b.querySelectorAll('li span')].map(x => x.textContent).join() === 'سلمى,كريم,هبة,نور'` }
                ],
                bad: [
                  { why: "بدّل الاتنين مكان بعض، بدل ما يقدّم", code: R`import { useState } from 'react'
export default function App() {
  const [queue, setQueue] = useState([{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }, { id: 4, name: 'نور' }])
  function handleFirst(i) {
    const next = [...queue]
    next[0] = queue[i]
    next[i] = queue[0]
    setQueue(next)
  }
  return <ol>{queue.map((b, i) => <li key={b.id}><span>{b.name}</span> <button disabled={i === 0} onClick={() => handleFirst(i)}>قدّمه</button></li>)}</ol>
}` },
                  { why: "splice على الـ state نفسها وبعدها نسخة", code: R`import { useState } from 'react'
const start = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }, { id: 4, name: 'نور' }]
export default function App() {
  const [queue, setQueue] = useState(start)
  function handleFirst(i) {
    const [b] = queue.splice(i, 1)
    setQueue([b, ...queue])
  }
  return <ol>{queue.map((b, i) => <li key={b.id}><span>{b.name}</span> <button disabled={i === 0} onClick={() => handleFirst(i)}>قدّمه</button></li>)}</ol>
}` },
                  { why: "اتحط في الأول واتنسى في مكانه القديم", code: R`import { useState } from 'react'
export default function App() {
  const [queue, setQueue] = useState([{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }, { id: 4, name: 'نور' }])
  return <ol>{queue.map((b, i) => <li key={b.id}><span>{b.name}</span> <button disabled={i === 0} onClick={() => setQueue([b, ...queue])}>قدّمه</button></li>)}</ol>
}` }
                ],
                also: [R`import { useState } from 'react'
export default function App() {
  const [queue, setQueue] = useState([{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }, { id: 4, name: 'نور' }])
  function handleFirst(i) {
    const next = queue.slice()
    const [b] = next.splice(i, 1)
    next.unshift(b)
    setQueue(next)
  }
  return <ol>{queue.map((b, i) => <li key={b.id}><span>{b.name}</span> <button disabled={!i} onClick={() => handleFirst(i)}>قدّمه</button></li>)}</ol>
}`] },
              sol: R`~~~react 220 App.jsx
import { useState } from 'react'

const start = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'نور' },
]

export default function App() {
  const [queue, setQueue] = useState(start)

  function handleFirst(booking) {
    setQueue([booking, ...queue.filter(b => b.id !== booking.id)])
  }

  return (
    <ol>
      {queue.map((b, index) => (
        <li key={b.id}>
          <span>{b.name}</span>{' '}
          <button disabled={index === 0} onClick={() => handleFirst(b)}>قدّمه</button>
        </li>
      ))}
    </ol>
  )
}
~~~

- سطر واحد: هو، وبعده كل الباقي من غيره.
- [[splice]] و [[unshift]] على **نسخة** ([[queue.slice()]]) سليمين برضه. على [[queue]] نفسها لأ: الشاشة بتطلع صح، و [[start]] بيضيع منها واحد.` },
            { lvl: "تطبيق", t: R`**ترتيب من غير خساير:** زرار «بالاسم» بيعرض الدكاترة أبجدي، و«الأصلي» يرجّع القايمة لأول شكل: من غير ترتيب ولا قلب. دلوقتي الأصل بيضيع. وزوّد زرار «اقلب» بيقلب **المعروض** في الحالتين. (من «المشكلة» وقسم ٤)`,
              done: R`كل تشكيلة من الزراير بترجع للأصل بالظبط.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [names, setNames] = useState(['هبة', 'أحمد', 'نور', 'سلمى'])

  function handleSort() {
    names.sort((a, b) => a.localeCompare(b, 'ar'))
    setNames([...names])
  }

  return (
    <main>
      <button id="sort" onClick={handleSort}>بالاسم</button>{' '}
      <button id="original">الأصلي</button>{' '}
      <button id="flip">اقلب</button>
      <ol>{names.map(n => <li key={n}>{n}</li>)}</ol>
    </main>
  )
}`,
                checks: [
                  { say: R`«بالاسم»: أحمد، سلمى، نور، هبة`, run: R`await click('#sort'); return $$('li').map(x => x.textContent).join() === 'أحمد,سلمى,نور,هبة'` },
                  { say: R`و«الأصلي» بيرجّع: هبة، أحمد، نور، سلمى`, run: R`await click('#sort'); if ($$('li')[0].textContent !== 'أحمد') return false; await click('#original'); return $$('li').map(x => x.textContent).join() === 'هبة,أحمد,نور,سلمى'` },
                  { say: R`«اقلب» على الأصلي، ومرة تانية بيرجع`, run: R`await click('#flip'); if ($$('li').map(x => x.textContent).join() !== 'سلمى,نور,أحمد,هبة') return false; await click('#flip'); return $$('li').map(x => x.textContent).join() === 'هبة,أحمد,نور,سلمى'` },
                  { say: R`و«اقلب» مع «بالاسم»: هبة، نور، سلمى، أحمد`, run: R`await click('#sort'); await click('#flip'); return $$('li').map(x => x.textContent).join() === 'هبة,نور,سلمى,أحمد'` },
                  { say: R`«اقلب» وبعدها «الأصلي»: رجعنا لأول شكل`, run: R`await click('#flip'); if ($$('li')[0].textContent !== 'سلمى') return false; await click('#original'); return $$('li').map(x => x.textContent).join() === 'هبة,أحمد,نور,سلمى'` },
                  { say: R`الأسامي مكتوبة مرة واحدة: «الأصلي» بيرجع للأصل نفسه، مش لقايمة تانية بإيدك`, run: R`return src.split('نور').length === 2` }
                ],
                bad: [
                  { why: "sort على نسخة، بس النتيجة بتتحط مكان الأصل في الـ state", code: R`import { useState } from 'react'
export default function App() {
  const [names, setNames] = useState(['هبة', 'أحمد', 'نور', 'سلمى'])
  return <main><button id="sort" onClick={() => setNames([...names].sort((a, b) => a.localeCompare(b, 'ar')))}>بالاسم</button><button id="original" onClick={() => setNames(names)}>الأصلي</button><button id="flip" onClick={() => setNames([...names].reverse())}>اقلب</button><ol>{names.map(n => <li key={n}>{n}</li>)}</ol></main>
}` },
                  { why: "reverse على الـ state وقت الرسم", code: R`import { useState } from 'react'
export default function App() {
  const [names] = useState(['هبة', 'أحمد', 'نور', 'سلمى'])
  const [sorted, setSorted] = useState(false)
  const [flipped, setFlipped] = useState(false)
  let shown = sorted ? [...names].sort((a, b) => a.localeCompare(b, 'ar')) : names
  if (flipped) shown = shown.reverse()
  return <main><button id="sort" onClick={() => setSorted(true)}>بالاسم</button><button id="original" onClick={() => { setSorted(false); setFlipped(false) }}>الأصلي</button><button id="flip" onClick={() => setFlipped(!flipped)}>اقلب</button><ol>{shown.map(n => <li key={n}>{n}</li>)}</ol></main>
}` },
                  { why: "sort في مكانها، و«الأصلي» قايمة مكتوبة تاني", code: R`import { useState } from 'react'
export default function App() { const [names, setNames] = useState(['هبة', 'أحمد', 'نور', 'سلمى'])
 return <main><button id="sort" onClick={() => { names.sort((a, b) => a.localeCompare(b, 'ar')); setNames([...names]) }}>بالاسم</button><button id="original" onClick={() => setNames(['هبة', 'أحمد', 'نور', 'سلمى'])}>الأصلي</button><button id="flip" onClick={() => { names.reverse(); setNames([...names]) }}>اقلب</button><ol>{names.map(n => <li key={n}>{n}</li>)}</ol></main> }` },
                  { why: "«الأصلي» بيوقف الترتيب بس، والقلب فاضل", code: R`import { useState } from 'react'
const names = ['هبة', 'أحمد', 'نور', 'سلمى']
export default function App() {
  const [sorted, setSorted] = useState(false)
  const [flipped, setFlipped] = useState(false)
  let shown = sorted ? names.toSorted((a, b) => a.localeCompare(b, 'ar')) : names
  if (flipped) shown = shown.toReversed()
  return <main><button id="sort" onClick={() => setSorted(true)}>بالاسم</button><button id="original" onClick={() => setSorted(false)}>الأصلي</button><button id="flip" onClick={() => setFlipped(!flipped)}>اقلب</button><ol>{shown.map(n => <li key={n}>{n}</li>)}</ol></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const names = ['هبة', 'أحمد', 'نور', 'سلمى']
export default function App() {
  const [shown, setShown] = useState(names)
  return <main><button id="sort" onClick={() => setShown([...names].sort((a, b) => a.localeCompare(b, 'ar')))}>بالاسم</button><button id="original" onClick={() => setShown(names)}>الأصلي</button><button id="flip" onClick={() => setShown(shown.toReversed())}>اقلب</button><ol>{shown.map(n => <li key={n}>{n}</li>)}</ol></main>
}`] },
              sol: R`~~~react 210 App.jsx
import { useState } from 'react'

const names = ['هبة', 'أحمد', 'نور', 'سلمى']

export default function App() {
  const [byName, setByName] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)

  let shown = byName ? names.toSorted((a, b) => a.localeCompare(b, 'ar')) : names
  if (isFlipped) shown = shown.toReversed()

  return (
    <main>
      <button id="sort" onClick={() => setByName(true)}>بالاسم</button>{' '}
      <button id="original" onClick={() => { setByName(false); setIsFlipped(false) }}>الأصلي</button>{' '}
      <button id="flip" onClick={() => setIsFlipped(!isFlipped)}>اقلب</button>
      <ol>{shown.map(n => <li key={n}>{n}</li>)}</ol>
    </main>
  )
}
~~~

- الـ state بقت **إجابتين**: مرتّب؟ ومقلوب؟ والقايمة بتتحسب منهم، والأصل محدش لمسه.
- [[localeCompare(b, 'ar')]] مقارنة نصوص بقواعد العربي.
- **الغلطة:** [[shown.reverse()]] لما [[shown]] هي [[names]] نفسها. بتقلب الأصل، وكل رسمة بتقلبه تاني.` },
            { lvl: "تحدي", t: R`**فاتورة:** كل خدمة ليها + و −. الزيادة والنقص بيغيّروا العدد، ولما العدد يوصل صفر الخدمة تتشال. و[[id="total"]] فيه الإجمالي. و«ضيف تنضيف» بيزوّد خدمة «تنضيف» بـ 450، ولو موجودة يزوّد عددها بدل ما تتكرر. (من قسم ٢)`,
              done: R`كشف ×2 وتنضيف ×1: 1050. ونقص التنضيف: 600 ومفيش سطر تنضيف.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useState } from 'react'

const start = [{ id: 'check', name: 'كشف', price: 300, count: 1 }]

export default function App() {
  const [lines, setLines] = useState(start)

  return (
    <main>
      <ul>
        {lines.map(line => (
          <li key={line.id}>
            {line.name} ×{line.count} <button>+</button> <button>−</button>
          </li>
        ))}
      </ul>
      <p id="total">300</p>
      <button id="clean">ضيف تنضيف</button>
    </main>
  )
}`,
                checks: [
                  { say: R`«+» على الكشف: ×2 والإجمالي [[600]]`, run: R`await click($$('li button')[0]); return /×\s*2/.test(text('li')) && text('#total').includes('600')` },
                  { say: R`«ضيف تنضيف»: سطر جديد، والإجمالي [[750]]`, run: R`await click('#clean'); const l = $$('li').map(x => x.textContent); return l.length === 2 && l[1].includes('تنضيف') && text('#total').includes('750')` },
                  { say: R`ومرة تانية: نفس السطر بقى ×2، مش سطر تالت`, run: R`await click('#clean'); await click('#clean'); return $$('li').length === 2 && /×\s*2/.test($$('li')[1].textContent) && text('#total').includes('1200')` },
                  { say: R`«−» لحد الصفر بيشيل السطر بتاعه بس`, run: R`await click('#clean'); const minus = $$('li')[1]?.querySelectorAll('button')[1]; if (!minus) return false; await click(minus); return $$('li').length === 1 && text('li').includes('كشف') && text('#total').includes('300')` },
                  { say: R`والقايمة لما تفضى الإجمالي [[0]]، والإضافة لسه شغالة`, run: R`await click($$('li button')[1]); if ($$('li').length !== 0 || !/(^|\D)0(\D|$)/.test(text('#total'))) return false; await click('#clean'); return $$('li').length === 1 && text('#total').includes('450') && logs('error').length === 0` },
                  { say: R`[[start]] متلمستش: فاتورة جديدة بتبدأ ×1 و [[300]]`, run: R`await click($$('li button')[0]); if (!/×\s*2/.test(text('li'))) return false; const b = await render('App'); return /×\s*1/.test(text(b.querySelector('li'))) && text(b.querySelector('#total')).includes('300')` }
                ],
                bad: [
                  { why: "بيقف عند صفر من غير ما يتشال، والإضافة بتكرر السطر", code: R`import { useState } from 'react'
export default function App() {
  const [lines, setLines] = useState([{ id: 'check', name: 'كشف', price: 300, count: 1 }])
  const change = (id, n) => setLines(lines.map(l => l.id === id ? { ...l, count: Math.max(0, l.count + n) } : l))
  const total = lines.reduce((sum, l) => sum + l.price * l.count, 0)
  return <main><ul>{lines.map(l => <li key={l.id}>{l.name} ×{l.count} <button onClick={() => change(l.id, 1)}>+</button> <button onClick={() => change(l.id, -1)}>−</button></li>)}</ul><p id="total">{total}</p><button id="clean" onClick={() => setLines([...lines, { id: 'clean', name: 'تنضيف', price: 450, count: 1 }])}>ضيف تنضيف</button></main>
}` },
                  { why: "count بيزيد جوه السطر القديم، وبعده filter", code: R`import { useState } from 'react'
const start = [{ id: 'check', name: 'كشف', price: 300, count: 1 }]
export default function App() {
  const [lines, setLines] = useState(start)
  function change(id, n) {
    const line = lines.find(l => l.id === id)
    line.count += n
    setLines(lines.filter(l => l.count > 0))
  }
  function clean() {
    if (lines.some(l => l.id === 'clean')) change('clean', 1)
    else setLines([...lines, { id: 'clean', name: 'تنضيف', price: 450, count: 1 }])
  }
  const total = lines.reduce((sum, l) => sum + l.price * l.count, 0)
  return <main><ul>{lines.map(l => <li key={l.id}>{l.name} ×{l.count} <button onClick={() => change(l.id, 1)}>+</button> <button onClick={() => change(l.id, -1)}>−</button></li>)}</ul><p id="total">{total}</p><button id="clean" onClick={clean}>ضيف تنضيف</button></main>
}` },
                  { why: "الإجمالي state لوحدها، ومبتنقصش مع −", code: R`import { useState } from 'react'
export default function App() {
  const [lines, setLines] = useState([{ id: 'check', name: 'كشف', price: 300, count: 1 }])
  const [total, setTotal] = useState(300)
  function change(id, n) {
    setLines(lines.map(l => l.id === id ? { ...l, count: l.count + n } : l).filter(l => l.count > 0))
    if (n > 0) setTotal(total + lines.find(l => l.id === id).price)
  }
  function clean() {
    if (lines.some(l => l.id === 'clean')) return change('clean', 1)
    setLines([...lines, { id: 'clean', name: 'تنضيف', price: 450, count: 1 }])
    setTotal(total + 450)
  }
  return <main><ul>{lines.map(l => <li key={l.id}>{l.name} ×{l.count} <button onClick={() => change(l.id, 1)}>+</button> <button onClick={() => change(l.id, -1)}>−</button></li>)}</ul><p id="total">{total}</p><button id="clean" onClick={clean}>ضيف تنضيف</button></main>
}` }
                ],
                also: [R`import { useState } from 'react'
const services = { check: { name: 'كشف', price: 300 }, clean: { name: 'تنضيف', price: 450 } }
export default function App() {
  const [counts, setCounts] = useState([['check', 1]])
  function set(id, n) {
    const rest = counts.filter(([k]) => k !== id)
    const i = counts.findIndex(([k]) => k === id)
    if (n < 1) return setCounts(rest)
    if (i < 0) return setCounts([...counts, [id, n]])
    setCounts(counts.with(i, [id, n]))
  }
  let total = 0
  for (const [id, n] of counts) total += services[id].price * n
  const cleans = counts.find(([k]) => k === 'clean')
  return <main><ul>{counts.map(([id, n]) => <li key={id}>{services[id].name} ×{n} <button onClick={() => set(id, n + 1)}>+</button> <button onClick={() => set(id, n - 1)}>−</button></li>)}</ul><p id="total">{total} جنيه</p><button id="clean" onClick={() => set('clean', (cleans ? cleans[1] : 0) + 1)}>ضيف تنضيف</button></main>
}`] },
              sol: R`~~~react 200 App.jsx
import { useState } from 'react'

const start = [{ id: 'check', name: 'كشف', price: 300, count: 1 }]

export default function App() {
  const [lines, setLines] = useState(start)

  function handleChange(id, amount) {
    const next = lines.map(l => (l.id === id ? { ...l, count: l.count + amount } : l))
    setLines(next.filter(l => l.count > 0))
  }

  function handleClean() {
    if (lines.some(l => l.id === 'clean')) {
      handleChange('clean', 1)
    } else {
      setLines([...lines, { id: 'clean', name: 'تنضيف', price: 450, count: 1 }])
    }
  }

  const total = lines.reduce((sum, l) => sum + l.price * l.count, 0)

  return (
    <main>
      <ul>
        {lines.map(line => (
          <li key={line.id}>
            {line.name} ×{line.count}{' '}
            <button onClick={() => handleChange(line.id, 1)}>+</button>{' '}
            <button onClick={() => handleChange(line.id, -1)}>−</button>
          </li>
        ))}
      </ul>
      <p id="total">{total}</p>
      <button id="clean" onClick={handleClean}>ضيف تنضيف</button>
    </main>
  )
}
~~~

- [[map]] وبعدها [[filter]] في نفس الدالة: عدّل، وشيل اللي بقى صفر، و set واحدة.
- الإجمالي محسوب من السطور، فمفيش زرار ينساه. و [[reduce]] مع قايمة فاضية بترجّع 0 عشان بدأت بـ [[0]].
- **الغلطة اللي الشاشة مبتقولهاش:** [[line.count += 1]] وبعدها [[filter]]. الـ array جديدة والسطر قديم، فـ [[start]] نفسها بقت ×2.` }
          ],
          sol: R`«فضّي»: [[setQueue([])]]. و«الأخير الأول»: [[setQueue(queue.toReversed())]]، ومرتين ورا بعض بيرجّعوا الترتيب زي ما كان. لو كتبتها [[queue.reverse(); setQueue(queue)]] الشاشة مش هتتحرك أصلًا: نفس الـ array.`,
          ref: [{ t: "React: Updating Arrays in State", url: "https://react.dev/learn/updating-arrays-in-state" }, { t: "MDN: Array.prototype.toSorted", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted" }]
        },
        {
          cmd: "immer",
          title: "useImmer: اكتب كأنك بتعدّل، وخد نسخة جديدة",
          learn: R`تعدّل object متداخل أو array بسطر واحد بـ [[useImmer]]، وتعرف إيه اللي بيحصل من وراك، والغلطتين اللي بيقابلوا أي حد أول مرة، وإمتى متحتاجهاش.`,
          out: R`نفس التعديل مكتوب مرتين: ٨ سطور spread، وسطرين draft، والنتيجة واحدة.`,
          pre: [{ to: "react/immutable updates", why: R`اللي Immer بيعمله بدالك` }, { to: "react/arrays في الـ state", why: R`نفس الشكل في array جواها objects` }],
          desc: R`كل مستوى زيادة في الـ state بيزوّد سطر [[...]] في كل تعديل. **Immer** مكتبة صغيرة بتديك [[draft]]: نسخة شكلها عادي، بتعدّل فيها بـ [[=]] و [[push]] براحتك، وهي بتطلّع الـ object الجديد من غير ما القديم يتلمس. و [[use-immer]] بتلفّها في hook بديل لـ [[useState]].`,
          example: R`import { useImmer } from 'use-immer'

export default function BranchHours() {
  const [branch, updateBranch] = useImmer({
    name: 'عيادة النخيل',
    rooms: [{ id: 1, hours: { open: 9, close: 14 } }, { id: 2, hours: { open: 15, close: 21 } }],
  })

  function handleLate(id: number) {
    updateBranch((draft) => {
      const room = draft.rooms.find((r) => r.id === id)
      if (room) room.hours.close += 1
    })
  }

  return <button onClick={() => handleLate(2)}>أوضة 2 بتقفل {branch.rooms[1].hours.close}</button>
}`,
          try: R`في [[react-lab]] سطّب المكتبة (قسم ١)، وحط المثال في [[src/App.tsx]]، ودوس. بعدين غيّر الدالة لـ [[updateBranch((draft) => (draft.name = 'النخيل'))]] ودوس، واقرا الـ Console.`,
          flag: "script",
          deep: {
            why: R`النسخ المتداخل سليم، بس طويل، وكل مستوى فرصة تنسى فيه [[...]]. لما الكود يبقى «غيّر دي»، الغلطة دي مبيبقاش ليها مكان.`,
            how: R`الـ [[draft]] عبارة عن Proxy: object بيعترض كل قراية وكتابة. لما تكتب في حتة جواه، Immer بينسخ المستويات اللي في الطريق ليها بس ويكتب في النسخة. ولما دالتك تخلص، بيرجّع النسخة ويقفلها بـ [[Object.freeze]]، والفروع اللي متلمستش بتفضل نفس الـ objects.`,
            when: R`object جوه array جوه object، أو تعديلات كتير على نفس الشكل. لمستوى واحد الـ spread أقصر من مكتبة. ولو البيانات عميقة أوي، الأول اسأل: ينفع تتبسّط؟`,
            mistakes: R`[[draft => (draft.x = 1)]]: السهم بيرجّع القيمة، والصفحة بتقع (قسم ٤). وتعدّل في [[branch]] برّه الدالة: مقفول وبيرمي error (قسم ٤). وتستخدم [[draft]] بعد ما الدالة تخلص، زي جوه [[setTimeout]].`
          },
          teach: R`## المشكلة: ساعة واحدة، و ٨ سطور

الفرع فيه أوض، وكل أوضة ليها مواعيد. الدكتور هيتأخر ساعة. ده التعديل باللي اتعلمته، وهو سليم ١٠٠٪:

~~~jsx
setBranch({
  ...branch,
  rooms: branch.rooms.map(room =>
    room.id === 2
      ? { ...room, hours: { ...room.hours, close: room.hours.close + 1 } }
      : room
  ),
})
~~~

اللي عايز تقوله «زوّد ساعة قفل أوضة 2». الباقي كله نسخ. وكل واحدة من التلات [[...]] لو نسيتها هتضيّع بيانات.

---

## ١. سطّبها وبدّل سطرين

في [[react-lab]]:

~~~bash
npm install immer use-immer
~~~

[[immer]] هي المكتبة، و [[use-immer]] الـ hook. (اتسطّبوا عندنا 11.2.26 و 0.11.0.) وفي الملف:

~~~jsx
import { useImmer } from 'use-immer'                  // بدل useState
const [branch, updateBranch] = useImmer(first)        // العادة اسمها update مش set
~~~

وتقدر تخلط: [[useState]] للرقم والنص، و [[useImmer]] للمتداخل، في نفس الـ component.

---

## ٢. نفس التعديل، ونثبت إن اللي متلمسش هو هو

مكتبات برّه مش متاحة في الصندوق، فالملف المساعد [[use-immer.js]] نسخة صغيرة كتبناها تقف مكان المكتبة، ومش محتاج تقراه. **توقّع** قبل ما تدوس: الفرع نفسه جديد؟ والعنوان؟ وأوضة 1؟ وأوضة 2؟

~~~react 130 دوس مرة App.jsx
import { useImmer } from './use-immer'

const first = {
  name: 'عيادة النخيل',
  address: { city: 'المعادي' },
  rooms: [
    { id: 1, hours: { open: 9, close: 14 } },
    { id: 2, hours: { open: 15, close: 21 } },
  ],
}

export default function App() {
  const [branch, updateBranch] = useImmer(first)
  console.log('جديد؟ الفرع', branch !== first, '| العنوان', branch.address !== first.address,
    '| أوضة 1', branch.rooms[0] !== first.rooms[0], '| أوضة 2', branch.rooms[1] !== first.rooms[1])

  function handleLate() {
    updateBranch(draft => {
      draft.rooms.find(r => r.id === 2).hours.close += 1
    })
  }

  return <button onClick={handleLate}>أوضة 2 بتقفل {branch.rooms[1].hours.close}</button>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}
~~~

~~~text الـ Console بعد دوسة
جديد؟ الفرع false | العنوان false | أوضة 1 false | أوضة 2 false
جديد؟ الفرع true | العنوان false | أوضة 1 false | أوضة 2 true
~~~

بالظبط زي الـ spread المكتوب صح: اللي في الطريق اتنسخ، والعنوان وأوضة 1 نفس الـ objects القديمة. وعدنا نفس التجربة بالمكتبة الحقيقية في مشروع Vite وطلعت نفس الإجابات.

### ومع الـ arrays

جوه الـ draft كل الدوال اللي كانت ممنوعة مسموحة: [[push]] و [[splice]] و [[sort]]، و [[draft[0] = x]].

~~~jsx
updateQueue(draft => {
  const i = draft.findIndex(b => b.id === id)
  const [booking] = draft.splice(i, 1)
  draft.splice(i + 2, 0, booking)     // أجّله دورين
})
~~~

---

## ٣. الـ [[draft]] بيعرف منين؟

مش سحر: JavaScript فيها [[Proxy]]، object بيقعد قدام object تاني ويشوف كل حاجة بتتعمل عليه. ده واحد بيسجّل بس:

~~~react 60 بص على الـ Console App.jsx
const booking = { name: 'سلمى', hour: 5 }

const spy = new Proxy(booking, {
  get(target, key) { console.log('قريت', key); return target[key] },
  set(target, key, value) { console.log('كتبت', key, '=', value); return true },
})

spy.hour = spy.hour + 1
console.log('الأصل لسه:', booking.hour)

export default function App() {
  return null
}
~~~

~~~text الـ Console
قريت hour
كتبت hour = 6
الأصل لسه: 5
~~~

الكتابة اتسجّلت ومحصلتش على الأصل. Immer بيعمل كده لكل مستوى، وبدل ما يطبع بيكتب في نسخة، وفي الآخر يديك object جديد فيه التعديلات.

---

## ٤. غلطتين هيقابلوك

### An immer producer returned a new value

~~~jsx
updateBranch(draft => (draft.name = 'النخيل'))      // السهم بيرجّع 'النخيل'
~~~

~~~text الـ Console
Error: [Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.
~~~

والصفحة بتقع، و TypeScript معترضش. (جرّبها في الصندوق اللي فوق: نسختنا بترمي نفس الرسالة.) الحل قوسين جسم الدالة: [[draft => { draft.name = 'النخيل' }]].

### Cannot assign to read only property

~~~jsx
branch.address.city = 'سموحة'        // برّه الـ draft
~~~

Immer بيقفل اللي بيرجّعه، فالـ mutation اللي كانت صامتة بقت [[TypeError: Cannot assign to read only property 'city']]. دي ميزة: الغلطة بتصرخ من أول مرة. حتى القيمة الابتدائية بتتقفل، جربناها قبل أي تعديل.

---

## الخلاصة

| | [[useState]] و spread | [[useImmer]] |
|---|---|---|
| خانة في مستوى واحد | الأقصر، ومن غير مكتبة | [[draft.name = x]] بين قوسين جسم |
| متداخل أو جوه array | [[...]] لكل مستوى | سطر بيقول التعديل بس |
| العناصر اللي متلمستش | نفسها لو كتبته صح | نفسها على طول |
| لو عدّلت برّه بالغلط | صمت، والشاشة واقفة | [[TypeError]] فيه اسم الخانة |`,
          lines: [
            R`الـ hook من المكتبة، مش من React.`,
            R`الـ component اللي ماسك مواعيد الفرع.`,
            R`زي [[useState]] بالظبط، والدالة اسمها [[update]].`,
            R`خانة عادية في المستوى الأول.`,
            R`أوضتين، وكل واحدة جواها مواعيد.`,
            R`قفلة البيانات الابتدائية بتاعة الفرع.`,
            R`تأخير أوضة واحدة بالـ id.`,
            R`الدالة بتاخد [[draft]]، والقوس [[{]] مهم.`,
            R`دوّر على الأوضة جوه الـ draft نفسه.`,
            R`عدّل على طول، بعد ما تتأكد إنها موجودة.`,
            R`قفلة دالة التعديل: Immer بيطلّع النسخة هنا.`,
            R`قفلة دالة الضغطة.`,
            R`الشاشة بتقرا من [[branch]] عادي.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**تعديل متداخل:** [[handleOpen]] فاضية، وبالـ spread كانت هتاخد ٣ مستويات. بدّل [[useState]] بـ [[useImmer]] واكتبها على الـ [[draft]] (المكتبة في ملف مساعد جاهز، فاكتب هنا بس). (من قسم ٢)`,
              done: R`كل دوسة بتبكّر أوضة 1 ساعة، وأوضة 2 زي ما هي.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useState } from 'react'
import { useImmer } from './use-immer'

const first = {
  name: 'عيادة النخيل',
  rooms: [
    { id: 1, hours: { open: 9, close: 14 } },
    { id: 2, hours: { open: 15, close: 21 } },
  ],
}

export default function App() {
  const [branch, setBranch] = useState(first)

  function handleOpen() {
    // TODO: الأوضة 1 تفتح بدري ساعة
  }

  return (
    <main>
      {branch.rooms.map(r => <p key={r.id}>أوضة {r.id}: {r.hours.open} لـ {r.hours.close}</p>)}
      <button id="open" onClick={handleOpen}>افتح 1 بدري</button>{' '}
      <button id="reset" onClick={() => setBranch(first)}>رجّع</button>
    </main>
  )
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}`,
                checks: [
                  { say: R`دوسة: أوضة 1 بقت [[8 لـ 14]]، وأوضة 2 زي ما هي`, run: R`await click('#open'); const p = $$('main p').map(x => x.textContent); return p.length === 2 && /8 لـ 14/.test(p[0]) && /15 لـ 21/.test(p[1])` },
                  { say: R`دوستين: [[7]]`, run: R`await click('#open'); await click('#open'); return /7 لـ 14/.test($$('main p')[0].textContent)` },
                  { say: R`«رجّع» بيرجّع [[9]]: البيانات الأصلية محدش لمسها`, run: R`await click('#open'); if (!/8 لـ/.test($$('main p')[0].textContent)) return false; await click('#reset'); return /9 لـ 14/.test($$('main p')[0].textContent)` }
                ],
                bad: [
                  { why: "التعديل على branch نفسه مش على الـ draft", code: R`import { useImmer } from './use-immer'
const first = { name: 'عيادة النخيل', rooms: [{ id: 1, hours: { open: 9, close: 14 } }, { id: 2, hours: { open: 15, close: 21 } }] }
export default function App() {
  const [branch, updateBranch] = useImmer(first)
  function handleOpen() {
    branch.rooms[0].hours.open -= 1
    updateBranch(branch)
  }
  return <main>{branch.rooms.map(r => <p key={r.id}>أوضة {r.id}: {r.hours.open} لـ {r.hours.close}</p>)}<button id="open" onClick={handleOpen}>افتح 1 بدري</button><button id="reset" onClick={() => updateBranch(first)}>رجّع</button></main>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}` },
                  { why: "كل الأوض اتعدّلت", code: R`import { useImmer } from './use-immer'
const first = { name: 'عيادة النخيل', rooms: [{ id: 1, hours: { open: 9, close: 14 } }, { id: 2, hours: { open: 15, close: 21 } }] }
export default function App() {
  const [branch, updateBranch] = useImmer(first)
  function handleOpen() {
    updateBranch(draft => { for (const r of draft.rooms) r.hours.open -= 1 })
  }
  return <main>{branch.rooms.map(r => <p key={r.id}>أوضة {r.id}: {r.hours.open} لـ {r.hours.close}</p>)}<button id="open" onClick={handleOpen}>افتح 1 بدري</button><button id="reset" onClick={() => updateBranch(first)}>رجّع</button></main>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}` },
                  { why: "السهم من غير قوسين جسم: بيعدّل ويرجّع قيمة", code: R`import { useImmer } from './use-immer'
const first = { name: 'عيادة النخيل', rooms: [{ id: 1, hours: { open: 9, close: 14 } }, { id: 2, hours: { open: 15, close: 21 } }] }
export default function App() {
  const [branch, updateBranch] = useImmer(first)
  const handleOpen = () => updateBranch(draft => (draft.rooms[0].hours.open -= 1))
  return <main>{branch.rooms.map(r => <p key={r.id}>أوضة {r.id}: {r.hours.open} لـ {r.hours.close}</p>)}<button id="open" onClick={handleOpen}>افتح 1 بدري</button><button id="reset" onClick={() => updateBranch(first)}>رجّع</button></main>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}` }
                ],
                also: [R`import { useState } from 'react'
import { produce } from './use-immer'
const first = { name: 'عيادة النخيل', rooms: [{ id: 1, hours: { open: 9, close: 14 } }, { id: 2, hours: { open: 15, close: 21 } }] }
export default function App() {
  const [branch, setBranch] = useState(first)
  const handleOpen = () => setBranch(produce(branch, draft => { draft.rooms[0].hours.open-- }))
  return <main>{branch.rooms.map(r => <p key={r.id}>أوضة {r.id}: {r.hours.open} لـ {r.hours.close}</p>)}<button id="open" onClick={handleOpen}>افتح 1 بدري</button><button id="reset" onClick={() => setBranch(first)}>رجّع</button></main>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}`] },
              sol: R`~~~react 130 App.jsx
import { useImmer } from './use-immer'

const first = {
  name: 'عيادة النخيل',
  rooms: [
    { id: 1, hours: { open: 9, close: 14 } },
    { id: 2, hours: { open: 15, close: 21 } },
  ],
}

export default function App() {
  const [branch, updateBranch] = useImmer(first)

  function handleOpen() {
    updateBranch(draft => {
      const room = draft.rooms.find(r => r.id === 1)
      room.hours.open -= 1
    })
  }

  return (
    <main>
      {branch.rooms.map(r => <p key={r.id}>أوضة {r.id}: {r.hours.open} لـ {r.hours.close}</p>)}
      <button id="open" onClick={handleOpen}>افتح 1 بدري</button>{' '}
      <button id="reset" onClick={() => updateBranch(first)}>رجّع</button>
    </main>
  )
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}
~~~

- [[updateBranch]] بتقبل الاتنين: دالة بتعدّل في [[draft]]، أو قيمة جديدة كاملة زي «رجّع».
- **الغلطة:** تعدّل [[branch.rooms[0].hours.open]]. ده الأصل مش الـ draft، وهو مقفول، فالضغطة بترمي [[Cannot assign to read only property]].` },
            { lvl: "تطبيق", t: R`**طابور بالـ draft:** ٣ عمليات فاضية. «ضيف» حجز «نور» في الآخر، و«وصل» يعلّم على أول واحد لسه موصلش، و«شيل الأول». اكتبهم بـ [[updateQueue]] من غير [[...]] ولا [[map]]. (من «ومع الـ arrays»)`,
              done: R`التلات عمليات شغالين ورا بعض، والقايمة الفاضية مبتوقّعش الصفحة.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useImmer } from './use-immer'

export default function App() {
  const [queue, updateQueue] = useImmer([
    { id: 1, name: 'سلمى', arrived: false },
    { id: 2, name: 'كريم', arrived: false },
  ])

  function handleAdd() {}
  function handleArrive() {}
  function handleRemove() {}

  return (
    <main>
      <button id="add" onClick={handleAdd}>ضيف</button>{' '}
      <button id="arrive" onClick={handleArrive}>وصل</button>{' '}
      <button id="remove" onClick={handleRemove}>شيل الأول</button>
      <ol>{queue.map(b => <li key={b.id}>{b.name} {b.arrived ? '✓' : ''}</li>)}</ol>
    </main>
  )
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}`,
                checks: [
                  { say: R`«ضيف» مرتين: ٤ حجوزات، والـ Console نضيف`, run: R`await click('#add'); await click('#add'); const l = $$('li').map(x => x.textContent); return l.length === 4 && l[2].includes('نور') && logs('error').length === 0` },
                  { say: R`«وصل» مرتين: سلمى وبعدها كريم`, run: R`await click('#arrive'); if ($$('li').map(x => x.textContent.includes('✓')).join() !== 'true,false') return false; await click('#arrive'); return $$('li').map(x => x.textContent.includes('✓')).join() === 'true,true'` },
                  { say: R`«شيل الأول»: كريم بقى الأول`, run: R`await click('#remove'); return $$('li').length === 1 && $$('li')[0].textContent.includes('كريم')` },
                  { say: R`«وصل» و«شيل» على قايمة فاضية: الصفحة سليمة، و«ضيف» بيشتغل`, run: R`for (let i = 0; i < 3; i++) await click('#remove'); await click('#arrive'); if ($$('li').length !== 0) return false; await click('#add'); return $$('li').length === 1` }
                ],
                bad: [
                  { why: "find من غير ما تتأكد إنها لقت حد", code: R`import { useImmer } from './use-immer'
export default function App() {
  const [queue, updateQueue] = useImmer([{ id: 1, name: 'سلمى', arrived: false }, { id: 2, name: 'كريم', arrived: false }])
  const handleAdd = () => updateQueue(draft => { draft.push({ id: crypto.randomUUID(), name: 'نور', arrived: false }) })
  const handleArrive = () => updateQueue(draft => { draft.find(b => !b.arrived).arrived = true })
  const handleRemove = () => updateQueue(draft => { draft.shift() })
  return <main><button id="add" onClick={handleAdd}>ضيف</button><button id="arrive" onClick={handleArrive}>وصل</button><button id="remove" onClick={handleRemove}>شيل الأول</button><ol>{queue.map(b => <li key={b.id}>{b.name} {b.arrived ? '✓' : ''}</li>)}</ol></main>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}` },
                  { why: "id ثابت: «ضيف» مرتين بنفس الـ key", code: R`import { useImmer } from './use-immer'
export default function App() {
  const [queue, updateQueue] = useImmer([{ id: 1, name: 'سلمى', arrived: false }, { id: 2, name: 'كريم', arrived: false }])
  const handleAdd = () => updateQueue(draft => { draft.push({ id: 3, name: 'نور', arrived: false }) })
  const handleArrive = () => updateQueue(draft => { const b = draft.find(x => !x.arrived); if (b) b.arrived = true })
  const handleRemove = () => updateQueue(draft => { draft.shift() })
  return <main><button id="add" onClick={handleAdd}>ضيف</button><button id="arrive" onClick={handleArrive}>وصل</button><button id="remove" onClick={handleRemove}>شيل الأول</button><ol>{queue.map(b => <li key={b.id}>{b.name} {b.arrived ? '✓' : ''}</li>)}</ol></main>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}` },
                  { why: "draft.shift() من غير قوسين: السهم بيرجّع اللي اتشال", code: R`import { useImmer } from './use-immer'
export default function App() {
  const [queue, updateQueue] = useImmer([{ id: 1, name: 'سلمى', arrived: false }, { id: 2, name: 'كريم', arrived: false }])
  const handleAdd = () => { const id = crypto.randomUUID(); updateQueue(draft => { draft.push({ id, name: 'نور', arrived: false }) }) }
  const handleArrive = () => updateQueue(draft => { const b = draft.find(x => !x.arrived); if (b) b.arrived = true })
  const handleRemove = () => updateQueue(draft => draft.shift())
  return <main><button id="add" onClick={handleAdd}>ضيف</button><button id="arrive" onClick={handleArrive}>وصل</button><button id="remove" onClick={handleRemove}>شيل الأول</button><ol>{queue.map(b => <li key={b.id}>{b.name} {b.arrived ? '✓' : ''}</li>)}</ol></main>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}` },
                  { why: "draft.push() من غير قوسين: السهم بيرجّع الطول الجديد", code: R`import { useImmer } from './use-immer'
export default function App() {
  const [queue, updateQueue] = useImmer([{ id: 1, name: 'سلمى', arrived: false }, { id: 2, name: 'كريم', arrived: false }])
  const handleAdd = () => { const id = crypto.randomUUID(); updateQueue(draft => draft.push({ id, name: 'نور', arrived: false })) }
  const handleArrive = () => updateQueue(draft => { const b = draft.find(x => !x.arrived); if (b) b.arrived = true })
  const handleRemove = () => updateQueue(draft => { draft.shift() })
  return <main><button id="add" onClick={handleAdd}>ضيف</button><button id="arrive" onClick={handleArrive}>وصل</button><button id="remove" onClick={handleRemove}>شيل الأول</button><ol>{queue.map(b => <li key={b.id}>{b.name} {b.arrived ? '✓' : ''}</li>)}</ol></main>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}` }
                ],
                also: [R`import { useImmer } from './use-immer'
export default function App() {
  const [queue, updateQueue] = useImmer([{ id: 1, name: 'سلمى', arrived: false }, { id: 2, name: 'كريم', arrived: false }])
  function handleAdd() {
    const id = crypto.randomUUID()
    updateQueue(draft => { draft[draft.length] = { id, name: 'نور', arrived: false } })
  }
  function handleArrive() {
    const i = queue.findIndex(b => !b.arrived)
    if (i >= 0) updateQueue(draft => { draft[i].arrived = true })
  }
  function handleRemove() { updateQueue(draft => { draft.splice(0, 1) }) }
  return <main><button id="add" onClick={handleAdd}>ضيف</button><button id="arrive" onClick={handleArrive}>وصل</button><button id="remove" onClick={handleRemove}>شيل الأول</button><ol>{queue.map(b => <li key={b.id}>{b.name} {b.arrived ? '✓' : ''}</li>)}</ol></main>
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}`] },
              sol: R`~~~react 190 App.jsx
import { useImmer } from './use-immer'

export default function App() {
  const [queue, updateQueue] = useImmer([
    { id: 1, name: 'سلمى', arrived: false },
    { id: 2, name: 'كريم', arrived: false },
  ])

  function handleAdd() {
    const id = crypto.randomUUID()
    updateQueue(draft => {
      draft.push({ id, name: 'نور', arrived: false })
    })
  }

  function handleArrive() {
    updateQueue(draft => {
      const booking = draft.find(b => !b.arrived)
      if (booking) booking.arrived = true
    })
  }

  function handleRemove() {
    updateQueue(draft => {
      draft.shift()
    })
  }

  return (
    <main>
      <button id="add" onClick={handleAdd}>ضيف</button>{' '}
      <button id="arrive" onClick={handleArrive}>وصل</button>{' '}
      <button id="remove" onClick={handleRemove}>شيل الأول</button>
      <ol>{queue.map(b => <li key={b.id}>{b.name} {b.arrived ? '✓' : ''}</li>)}</ol>
    </main>
  )
}
//// use-immer.js helper
// نسخة صغيرة للصندوق ده. في مشروعك: import { useImmer } from 'use-immer'
import { useState } from 'react'

const done = new WeakMap()

function settle(value) {
  if (done.has(value)) return done.get(value)()
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value
  for (const key of Object.keys(value)) value[key] = settle(value[key])
  return value
}

function draftOf(base, onChange) {
  let copy = null
  const kids = new Map()
  const now = () => copy ?? base
  const touch = () => {
    if (copy) return
    copy = Array.isArray(base) ? [...base] : { ...base }
    onChange()
  }
  const draft = new Proxy(Array.isArray(base) ? [] : {}, {
    get(_, key) {
      const value = now()[key]
      if (value === null || typeof value !== 'object' || done.has(value)) return value
      if (!kids.has(value)) kids.set(value, draftOf(value, touch))
      return kids.get(value)
    },
    set(_, key, value) {
      if (key in now() && Object.is(now()[key], value)) return true
      touch()
      copy[key] = value
      return true
    },
    deleteProperty(_, key) { touch(); return delete copy[key] },
    has: (_, key) => key in now(),
    ownKeys: () => Reflect.ownKeys(now()),
    getOwnPropertyDescriptor: (target, key) =>
      Reflect.getOwnPropertyDescriptor(target, key) ?? (key in now() ? { value: draft[key], writable: true, enumerable: true, configurable: true } : undefined),
  })
  done.set(draft, () => {
    if (!copy) return base
    for (const key of Object.keys(copy)) copy[key] = settle(kids.get(copy[key]) ?? copy[key])
    return Object.freeze(copy)
  })
  return draft
}

export function produce(base, change) {
  let touched = false
  const draft = draftOf(base, () => { touched = true })
  const result = change(draft)
  if (result === undefined || result === draft) return done.get(draft)()
  if (touched) throw new Error('[Immer] An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.')
  return freeze(settle(result))
}

function freeze(value) {
  if (value !== null && typeof value === 'object') Object.values(Object.freeze(value)).forEach(freeze)
  return value
}

export function useImmer(first) {
  const [state, setState] = useState(() => freeze(first))
  return [state, change => setState(old => (typeof change === 'function' ? produce(old, change) : change))]
}
~~~

- الـ id اتعمل **برّه** الـ updater. لسه نفس قاعدة درس «setState»: في التطوير الـ updater بيتنادى مرتين.
- [[if (booking)]] لازمة: [[find]] بترجّع [[undefined]] لو الكل وصل.
- القوسين [[{ }]] حوالين [[draft.shift()]] عن قصد: من غيرهم السهم بيرجّع العنصر اللي اتشال، و Immer الحقيقي بيوقّع الصفحة.` },
            { lvl: "سريع", t: R`**شخّص:** تلات تعديلات من زمايلك مع [[use-immer]] الحقيقية. لكل واحد: هيشتغل؟ ولو لأ، إيه اللي هيظهر؟ وصلّحه. (من قسم ٤)

~~~jsx
updateBranch(draft => (draft.name = 'النخيل'))                         // ١
updateBranch(draft => { draft.rooms.push({ id: 3, hours: {} }) })      // ٢
setTimeout(() => { branch.name = 'النخيل' }, 1000)                     // ٣
~~~`,
              done: R`٣ أحكام، وسطرين متصلّحين.`,
              sol: R`~~~text اتجرّبوا في مشروع Vite بـ use-immer 0.11.0
١ لأ    [Immer] An immer producer returned a new value *and* modified its draft.  والصفحة بتقع
٢ آه    أوضة جديدة، و branch.address لسه نفس الـ object
٣ لأ    TypeError: Cannot assign to read only property 'name'  والصفحة فاضلة شغالة
~~~

~~~jsx
updateBranch(draft => { draft.name = 'النخيل' })                                    // ١
setTimeout(() => updateBranch(draft => { draft.name = 'النخيل' }), 1000)            // ٣
~~~

- **١:** أقصر تصليح قوسين. الـ error طلع وقت **الرسم**، فالصفحة كلها اختفت.
- **٣:** الـ error في timer، فالصفحة فضلت. ومن غير Immer نفس السطر كان هيعدّي في صمت.` }
          ],
          sol: R`أول دوسة: 22. وبعد التغيير الصفحة بتقع بـ [[[Immer] An immer producer returned a new value *and* modified its draft]]: القوسين العاديين خلّوا السهم يرجّع [['النخيل']]. رجّعها [[{ draft.name = 'النخيل' }]].

وبعد ما تخلّص تجربة، ممكن تشيلها من [[react-lab]]: [[npm uninstall immer use-immer]].`,
          ref: [{ t: "React: Write concise update logic with Immer", url: "https://react.dev/learn/updating-objects-in-state#write-concise-update-logic-with-immer" }, { t: "use-immer على GitHub", url: "https://github.com/immerjs/use-immer" }]
        }
      ]
    }
]);
