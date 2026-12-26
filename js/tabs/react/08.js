// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "نفس الـ effect بعقل: memo، وقيم قديمة، و effects ملهاش لازمة",
      l: 1,
      n: "هتشيل effects من غير ما الصفحة تتغير، وتلاقي القيمة القديمة قبل ما تعمل باج، وتقرر memo بالرقم مش بالإحساس.",
      pre: [{ to: "react/useEffect", why: R`افتح، واقفل` }, { to: "react/dependency array", why: R`مين بيعيد الـ effect` }, { to: "react/إمتى بيعيد الرسم", why: R`الأب بيترسم، فاللي جواه بيترسم` }],
      goal: [
        R`تقيس حساب أو جدول، وتقرر يستاهل حفظ ولا لأ، وتعرف ليه الحفظ مش شغال.`,
        R`تاخد component فيه ٥ effects، وتسيب فيه اللي بيكلم حاجة برّه React بس.`,
        R`تلاقي مين ماسك دالة قديمة، وتعرف إمتى القيمة القديمة هي الصح.`,
        R`تخلّي effect يقرا آخر قيمة من غير ما يتعاد، ومن غير ما تسكّت الـ lint.`,
        R`تقيس عنصر وتحطه في مكانه قبل ما المستخدم يشوفه.`
      ],
      projects: [
        { lvl: "صغير", dir: "desk-keys", t: R`شاشة استقبال من الكيبورد`,
          what: R`اللي على الاستقبال إيده على الكيبورد: سهم لفوق ولتحت يختار، و Enter ينادي، و M يقفل الصوت. وكل ده بيشتغل والمؤشر في أي مكان في الصفحة. المطلوب الصعب: listener واحد بيتركّب مرة، ودايمًا بينادي المختار **دلوقتي**. من دروس «stale closure» و«useEffectEvent».`,
          done: R`نادي الأربعة من غير ما تلمس الماوس. واكتب «m» في الملاحظة: الصوت زي ما هو.`,
          ext: R`رقم من 1 لـ 4 يختار على طول. أو [[/]] يحط المؤشر في الملاحظة، و Escape يخرّجه.`,
          sol: R`**الشكل النهائي.** دوس في أي حتة فاضية، وجرّب الأسهم و Enter و M:

~~~react 470 App.tsx
import { useEffect, useEffectEvent, useState, type MouseEvent } from 'react'
import { first } from './people'
import './App.css'

export default function App() {
  const [waiting, setWaiting] = useState(first)
  const [selectedId, setSelectedId] = useState(first[0].id)
  const [isMuted, setIsMuted] = useState(false)
  const [last, setLast] = useState('')

  const at = waiting.findIndex((p) => p.id === selectedId)
  const selected = at === -1 ? undefined : waiting[at]

  function move(step: number) {
    const next = waiting[at + step]
    if (next) setSelectedId(next.id)
  }

  function call() {
    if (!selected) return
    const next = waiting[at + 1] ?? waiting[at - 1]
    if (next) setSelectedId(next.id)
    setWaiting(waiting.filter((p) => p.id !== selected.id))
    setLast(selected.name + (isMuted ? '، من غير صوت' : '، بصوت'))
  }

  const onKey = useEffectEvent((e: KeyboardEvent) => {
    const el = e.target as HTMLElement
    if (el.closest('input') || e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key === 'Enter' && e.repeat) return e.preventDefault()
    if (e.key.startsWith('Arrow')) el.blur()
    if (e.key === 'ArrowDown') move(1)
    else if (e.key === 'ArrowUp') move(-1)
    else if (e.key === 'Enter' && !el.closest('button')) call()
    else if (e.code === 'KeyM' && !e.repeat) setIsMuted(!isMuted)
    else return
    e.preventDefault()
  })

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => onKey(e)
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  function release(e: MouseEvent) {
    if (e.detail > 0) (e.target as HTMLElement).closest('button')?.blur()
  }

  return (
    <main className="page" onClick={release}>
      <h1>شاشة الاستقبال</h1>
      <p className="keys">
        <kbd>↑</kbd> <kbd>↓</kbd> اختار، <kbd>Enter</kbd> نادي، <kbd>M</kbd> الصوت
      </p>
      <ol>
        {waiting.map((p) => (
          <li key={p.id}>
            <button aria-pressed={p.id === selectedId} onClick={() => setSelectedId(p.id)}>
              {p.id} {p.name}
            </button>
          </li>
        ))}
      </ol>
      {waiting.length === 0 && <p>مفيش حد مستني.</p>}
      <div className="tools">
        <button className="strong" disabled={!selected} onClick={(e) => e.detail < 2 && call()}>
          نادي {selected?.name}
        </button>
        <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم الصوت'}</button>
        <label>
          ملاحظة <input />
        </label>
      </div>
      <p role="status">{last && $__btآخر نداء: $__{last}$__bt}</p>
    </main>
  )
}
//// people.ts
export type Person = { id: number; name: string }

export const first: Person[] = [
  { id: 21, name: 'سلمى حسن' },
  { id: 22, name: 'كريم فؤاد' },
  { id: 23, name: 'هبة عادل' },
  { id: 24, name: 'منى السيد' },
]
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page button, .page input, .page select, .page textarea { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.keys { margin: 0 0 12px; }
.keys kbd { border: 1px solid #b9a77f; border-radius: 6px; padding: 0 8px; background: #faf6ec; }
.page ol { list-style: none; padding: 0; display: grid; gap: 6px; }
.page li button { width: 100%; text-align: start; }
.page li [aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #fff; }
.tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.page [role='status'] { min-height: 1.6em; font-weight: 700; }
~~~

**ليه كده:**

- **[[onKey]] بـ [[useEffectEvent]]:** بتقرا المختار والقايمة والصوت من آخر رسمة، والـ array فاضية بصدق. من غيرها تكتب [[move]] و [[call]] و [[isMuted]] في الـ array، والـ listener يتبدّل كل رسمة. شغالة برضه، بس [[move]] و [[call]] هيحتاجوا [[useCallback]] عشان الـ lint يسكت.
- **[[move]] و [[call]] دوال عادية:** الزرار بيناديهم، و [[onKey]] بتناديهم. لو كانوا هما الـ Effect Event، الـ lint كان هيرفض الزرار.
- **[[el.closest('input')]]:** اللي بيكتب ملاحظة مش بينادي حد. و Enter على زرار بتسيب الزرار يشتغل لوحده، وإلا هينادي اتنين.
- **[[release]] و [[el.blur()]]:** الزرار اللي عليه المؤشر بياخد Enter قبل أي حد. من غيرهم: دوس على اسم بالماوس، انزل سهمين، و Enter. الاختيار بيرجع للاسم القديم، ومحدش بيتنادى. فدوسة الماوس ([[e.detail]] أكبر من صفر) بتسيب الزرار، والأسهم كمان. واللي ماشي بـ Tab و Enter مؤشره يفضل مكانه.
- **[[e.repeat]]:** إيد مسنودة على Enter متناديش الصالة كلها، حتى والمؤشر على «نادي»: المتصفح بيعمل دوسة مع كل تكرار، و [[preventDefault]] بيوقفها. و [[e.detail < 2]] نفس الحكاية للدوستين بالماوس.
- **[[e.code]] مع M:** الكيبورد لو عربي الحرف بيطلع «ة»، والمكان هو هو.

**الغلطات اللي هتقابلك:** [[[]]] والدالة جوه الـ effect: كل Enter بتنادي على سلمى. وتخزّن المختار نفسه مش رقمه: ينادى ويخرج، وتفضل ماسكه.

**اتجرّب** في Chrome مع StrictMode: أسهم، ونداء بصوت ومن غيره، وكتابة «mm» والأسهم و Enter جوه الملاحظة من غير ما حاجة تتحرك، و Enter والمؤشر على الزرار نادت واحد بس، حتى وهي مسنودة. ودوسة بالماوس على اسم أو على الصوت، وبعدها أسهم و Enter: نادت المختار. فوق الأول وتحت الأخير الاختيار بيقف. وبعد كل ده listener واحد على [[window]]. وشكله على 320 و 390 و 1000.` },
        { lvl: "صغير", dir: "smart-tip", t: R`بطاقة معلومة مبتخرجش برّه الشاشة`,
          what: R`زرار، ولما تدوسه بطاقة صغيرة جنبه. بتبدأ تحته، ولو مفيش مكان تطلع فوقه. ولو هتخرج من الجنب تتزق جوه. ومن أول لحظة في مكانها: من غير نطّة. وتتقفل بـ Escape، أو لما المؤشر يمشي. من درس «useLayoutEffect».`,
          done: R`٤ زراير في ٤ أركان، على شاشة كمبيوتر وعلى عرض 320: كل بطاقة كاملة، وجنب زرارها.`,
          ext: R`مثلث صغير بيشاور على الزرار، حتى لو البطاقة اتزقت. أو نفس الـ component لقايمة أوامر فيها زراير: المؤشر يدخلها إزاي؟`,
          sol: R`**الشكل النهائي.** جرّب الأربعة:

~~~react 330 App.tsx
import Tip from './Tip'
import './App.css'

export default function App() {
  return (
    <main className="page board">
      <Tip label="الأشعة">الأشعة في الدور الأول، والنتيجة بتطلع بعد ساعة.</Tip>
      <Tip label="كشف أول">أول مرة؟ هات البطاقة، وتعالى بدري ١٠ دقايق.</Tip>
      <Tip label="استشارة">الاستشارة ببلاش خلال أسبوعين من الكشف.</Tip>
      <Tip label="إلغاء">تقدر تلغي لحد ساعتين قبل الميعاد. بعد كده نص التمن.</Tip>
    </main>
  )
}
//// Tip.tsx
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'

const GAP = 8

export default function Tip({ label, children }: { label: string; children: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [spot, setSpot] = useState({ top: 0, left: 0 })
  const buttonRef = useRef<HTMLButtonElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const id = useId()

  useLayoutEffect(() => {
    if (!isOpen) return
    const button = buttonRef.current!.getBoundingClientRect()
    const tip = tipRef.current!.getBoundingClientRect()
    const below = button.bottom + GAP
    const above = button.top - tip.height - GAP
    const middle = button.left + button.width / 2 - tip.width / 2
    const lastLeft = document.documentElement.clientWidth - tip.width - GAP
    setSpot({
      top: below + tip.height > window.innerHeight && above > 0 ? above : below,
      left: Math.max(GAP, Math.min(middle, lastLeft)),
    })
  }, [isOpen, children])

  useEffect(() => {
    if (!isOpen) return
    const close = () => setIsOpen(false)
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', handleKey)
    window.addEventListener('resize', close)
    window.addEventListener('scroll', close, true)
    return () => {
      window.removeEventListener('keydown', handleKey)
      window.removeEventListener('resize', close)
      window.removeEventListener('scroll', close, true)
    }
  }, [isOpen])

  return (
    <>
      <button
        ref={buttonRef}
        aria-describedby={isOpen ? id : undefined}
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setIsOpen(false)}
      >
        {label}
      </button>
      {isOpen && (
        <div ref={tipRef} id={id} role="tooltip" className="tip" style={spot}>
          {children}
        </div>
      )}
    </>
  )
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page button, .page input, .page select, .page textarea { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.board { min-height: 280px; height: 100vh; max-width: none; display: grid; grid-template-columns: auto auto; justify-content: space-between; align-content: space-between; justify-items: start; }
.tip { position: fixed; width: max-content; max-width: min(220px, 100vw - 16px); box-sizing: border-box; padding: 8px 12px; border-radius: 10px; background: #17323a; color: #fff; }
~~~

**ليه كده:**

- **effectين بسببين:** القياس [[useLayoutEffect]] عشان محدش يشوف المكان المبدئي. و Escape والـ resize اشتراكات عادية، فـ [[useEffect]].
- **[[position: fixed]]** و [[getBoundingClientRect]] الاتنين بيعدّوا من طرف الشاشة، فالأرقام بتركب على طول.
- **[[Math.max(GAP, Math.min(…))]]:** الأول متعدّيش اليمين، وبعدها متعدّيش الشمال. الترتيب ده بيخلّي أول الكلام باين على الشاشات الضيقة.
- **[[&& above > 0]]:** لو مفيش مكان لا فوق ولا تحت، سيبها تحت: أولها على الأقل باين. كلام أطول من الشاشة مكانه صفحة أو dialog، مش بطاقة.
- **الـ scroll بيقفلها:** مكانها محسوب مرة. [[true]] في الآخر عشان نسمع scroll أي صندوق جوه الصفحة.
- **[[role="tooltip"]] و [[aria-describedby]]:** اللي بيسمع الصفحة بيسمع الكلام مع الزرار.

**الغلطات اللي هتقابلك:** القياس في [[useEffect]]: رعشة مع كل فتحة. وتحسب المكان من مقاس مكتوب بإيدك: أول بطاقة كلامها أطول هتخرج.

**اتجرّب** في Chrome: الأربع أركان على 760 و 390 و 320، يعني ١٢ فتحة. كلهم جوه الشاشة، وفي كل فتحة سجّلنا مكان واحد من أول فريم لآخر فريم. ودوسة على زرار تاني بتقفل الأول، وبعد Escape مفيش listener فاضل.` },
        { lvl: "متوسط", dir: "six-effects", t: R`٦ effects، وواحد بس محتاجينه`,
          what: R`فورم حجز شغال، وفيه ٦ effects. مهمتك: امسح خمسة، والصفحة متتغيرش قدام المستخدم. وزوّد حاجة واحدة: بعد الإرسال الميعاد يفضى، عشان دوستين ميبعتوش حجزين. قبل ما تلمس حاجة، اكتب جنب كل رقم سببه ومكانه الصح. من درس «You Might Not Need an Effect».`,
          ready: R`الفورم زي ما هو شغال، بالـ ٦ effects:

~~~tsx src/App.tsx
import { useState } from 'react'
import Booking from './Booking'
import './App.css'

export default function App() {
  const [total, setTotal] = useState(0)

  return (
    <main className="page">
      <h1>حجز، {total} جنيه</h1>
      <Booking onTotal={setTotal} />
    </main>
  )
}
~~~

~~~tsx src/Booking.tsx
import { useEffect, useState } from 'react'
import { sendBooking, services } from './data'

export default function Booking({ onTotal }: { onTotal: (total: number) => void }) {
  const [service, setService] = useState(services[0])
  const [hour, setHour] = useState('')
  const [people, setPeople] = useState(1)
  const [total, setTotal] = useState(0)
  const [canSend, setCanSend] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  console.log('رسمة', service.name, hour || '-', total)

  useEffect(() => {
    // 1
    setTotal(service.price * people)
  }, [service, people])

  useEffect(() => {
    // 2
    setHour('')
  }, [service])

  useEffect(() => {
    // 3
    setCanSend(hour !== '' && isOnline)
  }, [hour, isOnline])

  useEffect(() => {
    // 4
    if (!isSending) return
    sendBooking($__bt$__{service.name} $__{hour}، $__{people} فرد$__bt)
    setIsSending(false)
  }, [isSending, service, hour, people])

  useEffect(() => {
    // 5
    onTotal(total)
  }, [total, onTotal])

  useEffect(() => {
    // 6
    const update = () => setIsOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  return (
    <section>
      {services.map((s) => (
        <button key={s.name} aria-pressed={s === service} onClick={() => setService(s)}>
          {s.name}
        </button>
      ))}
      <p>
        {service.hours.map((h) => (
          <button key={h} aria-pressed={h === hour} onClick={() => setHour(h)}>
            {h}
          </button>
        ))}
      </p>
      <button onClick={() => setPeople(people + 1)}>زوّد فرد ({people})</button>{' '}
      <button className="strong" disabled={!canSend} onClick={() => setIsSending(true)}>
        احجز
      </button>
      {!isOnline && <p>مفيش نت.</p>}
    </section>
  )
}
~~~

الخدمات والمواعيد، والشكل. مش هتلمسهم:

~~~ts src/data.ts
export const services = [
  { name: 'كشف', price: 300, hours: ['10:00', '11:00', '12:00'] },
  { name: 'تنضيف', price: 500, hours: ['4:00', '5:00'] },
]

export const sent: string[] = []

export function sendBooking(text: string) {
  sent.push(text)
  console.log('POST', text)
}
~~~

~~~css src/App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page button, .page input, .page select, .page textarea { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page button { margin-inline-end: 6px; }
.page [aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #fff; }
~~~`,
          done: R`كل دوسة سطر «رسمة» واحد في الـ Console، ومفيش سطر فيه خدمة جديدة بسعر قديم. وإنت بتعدّ، شيل [[<StrictMode>]] من [[main.tsx]] ورجّعه بعدها، أو احسب كل سطرين بواحد.`,
          ext: R`احفظ عدد الأفراد في [[localStorage]]: effect ولا handler؟ أو خلّي «مفيش نت» تتقرا بـ [[useSyncExternalStore]] من الوثائق.`,
          sol: R`**الشكل النهائي.** اللي اتغير [[App.tsx]] و [[Booking.tsx]] بس:

~~~react 330 App.tsx
import { useState } from 'react'
import Booking from './Booking'
import { services } from './data'
import './App.css'

export default function App() {
  const [service, setService] = useState(services[0])
  const [people, setPeople] = useState(1)

  return (
    <main className="page">
      <h1>حجز، {service.price * people} جنيه</h1>
      {services.map((s) => (
        <button key={s.name} aria-pressed={s === service} onClick={() => setService(s)}>
          {s.name}
        </button>
      ))}
      <Booking key={service.name} service={service} people={people} onAddPerson={() => setPeople(people + 1)} />
    </main>
  )
}
//// Booking.tsx
import { useEffect, useState } from 'react'
import { sendBooking, services } from './data'

type Props = {
  service: (typeof services)[number]
  people: number
  onAddPerson: () => void
}

export default function Booking({ service, people, onAddPerson }: Props) {
  const [hour, setHour] = useState('')
  const [sent, setSent] = useState('')
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const canSend = hour !== '' && isOnline
  console.log('رسمة', service.name, hour || '-', service.price * people)

  useEffect(() => {
    const update = () => setIsOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  function handleSend() {
    sendBooking($__bt$__{service.name} $__{hour}، $__{people} فرد$__bt)
    setSent(hour)
    setHour('')
  }

  return (
    <section>
      <p>
        {service.hours.map((h) => (
          <button key={h} aria-pressed={h === hour} onClick={() => setHour(h)}>
            {h}
          </button>
        ))}
      </p>
      <button onClick={onAddPerson}>زوّد فرد ({people})</button>{' '}
      <button className="strong" disabled={!canSend} onClick={handleSend}>
        احجز
      </button>
      {!isOnline && <p>مفيش نت.</p>}
      <p role="status">{sent && $__btاتبعت حجز $__{sent}$__bt}</p>
    </section>
  )
}
//// data.ts helper
export const services = [
  { name: 'كشف', price: 300, hours: ['10:00', '11:00', '12:00'] },
  { name: 'تنضيف', price: 500, hours: ['4:00', '5:00'] },
]

export const sent: string[] = []

export function sendBooking(text: string) {
  sent.push(text)
  console.log('POST', text)
}
//// App.css helper
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page button, .page input, .page select, .page textarea { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page button { margin-inline-end: 6px; }
.page [aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #fff; }
~~~

**كل واحد راح فين:**

| | كان | بقى |
|---|---|---|
| 1 | يجمع [[total]] | ضربة وقت الرسم |
| 2 | يفضّي الميعاد مع الخدمة | [[key={service.name}]] |
| 3 | يحسب [[canSend]] | سطر [[const]] |
| 4 | يستنى [[isSending]] عشان يبعت | [[handleSend]] |
| 5 | يبلّغ الأب بالمجموع | الخدمة والعدد طلعوا عند الأب، وهو بيضرب |
| 6 | يسمع النت | زي ما هو: برّه React |

**ليه الـ state اتقسمت كده:** الأب محتاج السعر والعدد، فهم عنده. الميعاد بيخص الخدمة دي بس، ففضل جوه، و [[key]] بترميه. لو كان [[people]] جوه كمان، كان هيرجع ١ مع كل خدمة.

**اتقاس** في Chrome، نفس الدوسات على النسختين (العدد لنسخة واحدة، من غير مضاعفة StrictMode):

| | قبل | بعد |
|---|---|---|
| الصفحة بتفتح | ٣ | ١ |
| ميعاد | ٢ | ١ |
| زوّد فرد | ٣ | ١ |
| خدمة تانية | ٣ | ١ |

والأوحش من العدد: أول سطر بعد «تنضيف» كان [[تنضيف 11:00 600]]. خدمة جديدة، وميعاد مش موجود فيها، وسعر قديم.

**الغلطات اللي هتقابلك:** [[key]] على [[App]] أو على حاجة فيها [[people]]. وتسيب رقم 5 وتقول «الأب لازم يعرف»: هو مش محتاج يتبلّغ بحاجة يقدر يحسبها.

**اتجرّب:** دوستين على «احجز» طلب واحد. وقفل النت بيقفل الزرار، ورجوعه بيفتحه.` },
        { lvl: "متوسط", dir: "day-report", t: R`تقرير بـ ١٥٠٠ صف: قيس، وبعدها قرر`,
          what: R`تقرير يوم لتلات فروع: تابات، ومجموع، وجدول بتعلّم فيه صف، وخانة ملاحظة. على موبايل ضعيف، الحرف في الملاحظة بيتأخر. سرّعها، وبعدها قيس اختيار الصف على فرع (٥٠٠) وعلى «الكل» (١٥٠٠)، واكتب جدول أرقام قبل وبعد. **ممنوع** [[memo]] أو [[useMemo]] من غير رقم قدامه، والرقم من نسخة الـ build. من دروس «useMemo و useCallback» و«React.memo».`,
          ready: R`التقرير زي ما هو شغال، بطيء:

~~~tsx src/App.tsx
import { useState } from 'react'
import { bookings, tabs } from './bookings'
import Meter from './Meter'
import './App.css'

function Report() {
  const [tab, setTab] = useState(tabs[0])
  const [pickedId, setPickedId] = useState<number | null>(null)
  const [note, setNote] = useState('')
  const rows = bookings.filter((b) => tab === 'الكل' || b.branch === tab)
  const total = rows.reduce((sum, b) => sum + b.price, 0)

  return (
    <section>
      <label>
        ملاحظة على اليوم <input value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <p>
        {tabs.map((t) => (
          <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </p>
      <h2>
        {rows.length} حجز، {total.toLocaleString('ar-EG')} جنيه
      </h2>
      <ul className="rows">
        {rows.map((b) => (
          <li key={b.id} className={b.id === pickedId ? 'picked' : ''}>
            <button onClick={() => setPickedId(b.id)}>{b.name}</button> <span>{b.at}</span> <span>{b.price}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function App() {
  return (
    <main className="page">
      <h1>تقرير اليوم</h1>
      <Meter id="report">
        <Report />
      </Meter>
    </main>
  )
}
~~~

الرقم الأحمر، والحجوزات، والشكل. مش هتلمسهم:

~~~tsx src/Meter.tsx
import { Profiler, type ReactNode } from 'react'

// آخر رسمة خدت كام. بنكتب في العنصر على طول، عشان القياس نفسه ميعملش رسمة
function show(id: string, phase: string, ms: number) {
  document.getElementById(id + '-ms')!.textContent = $__bt$__{phase === 'mount' ? 'الظهور' : 'آخر رسمة'}: $__{ms.toFixed(1)}ms$__bt
}

export default function Meter({ id, children }: { id: string; children: ReactNode }) {
  return (
    <>
      <p id={id + '-ms'} className="ms" />
      <Profiler id={id} onRender={show}>
        {children}
      </Profiler>
    </>
  )
}
~~~

~~~ts src/bookings.ts
export type Booking = { id: number; name: string; branch: string; at: string; price: number }

const names = ['سلمى حسن', 'كريم فؤاد', 'هبة عادل', 'أحمد سامي', 'منى السيد']
const branches = ['النخيل', 'ورد', 'خطوة']
export const tabs = [...branches, 'الكل']

export const bookings: Booking[] = Array.from({ length: 1500 }, (_, i) => ({
  id: i + 1,
  name: names[(i * 7) % 5],
  branch: branches[(i * 13) % 3],
  at: $__bt$__{8 + (i % 12)}:$__{i % 2 ? '30' : '00'}$__bt,
  price: 200 + ((i * 37) % 9) * 50,
}))
~~~

~~~css src/App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page button, .page input, .page select, .page textarea { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page h2 { font-size: 18px; margin: 0 0 8px; }
.page p button { margin-inline-end: 6px; }
.page [aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #fff; }
.ms { margin: 0 0 12px; font-weight: 700; color: #a3261b; min-height: 1.6em; }
.rows { list-style: none; margin: 0; padding: 0; height: 220px; overflow: auto; border: 1px solid #b9a77f; border-radius: 10px; }
.rows li { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 4px 10px; }
.rows .picked { background: #fdf0cf; }
~~~

وعشان الرقم الأحمر يشتغل في نسخة الـ build. [[Profiler]] واقف هناك، والسطر ده بيبدّل React بنسخة build فيها القياس. شيله لما تخلص:

~~~ts vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { 'react-dom/client': 'react-dom/profiling' } },
})
~~~

~~~bash
npm run build
npm run preview
~~~`,
          done: R`جدول من نسخة الـ build فيه ٣ مراحل: قبل، وبعد أول تغيير، وبعد التاني. والحرف في الملاحظة تحت ١ms. وقدام كل [[memo]] جملة: كانت بطيئة من الأول؟`,
          ext: R`زوّد بحث بالاسم، وقيس تاني: مين اللي بيتقّل دلوقتي، الفلترة ولا الرسم؟ ولو الجدول بقى ١٥ ألف صف، ولا memo هتنقذه: دوّر على «TanStack Virtual».`,
          sol: R`**الشكل النهائي.** اللي اتغير [[App.tsx]] بس. اكتب في الملاحظة، وعلّم صفوف في «النخيل» وفي «الكل»، وبص على الرقم (ده رقم نسخة التطوير، أكبر من الجدول تحت):

~~~react 480 App.tsx
import { memo, useState } from 'react'
import { bookings, tabs, type Booking } from './bookings'
import Meter from './Meter'
import './App.css'

const Row = memo(function Row({
  booking,
  isPicked,
  onPick,
}: {
  booking: Booking
  isPicked: boolean
  onPick: (id: number) => void
}) {
  return (
    <li className={isPicked ? 'picked' : ''}>
      <button onClick={() => onPick(booking.id)}>{booking.name}</button> <span>{booking.at}</span>{' '}
      <span>{booking.price}</span>
    </li>
  )
})

function Note() {
  const [note, setNote] = useState('')
  return (
    <label>
      ملاحظة على اليوم <input value={note} onChange={(e) => setNote(e.target.value)} />
    </label>
  )
}

function Report() {
  const [tab, setTab] = useState(tabs[0])
  const [pickedId, setPickedId] = useState<number | null>(null)
  const rows = bookings.filter((b) => tab === 'الكل' || b.branch === tab)
  const total = rows.reduce((sum, b) => sum + b.price, 0)

  return (
    <section>
      <Note />
      <p>
        {tabs.map((t) => (
          <button key={t} aria-pressed={t === tab} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </p>
      <h2>
        {rows.length} حجز، {total.toLocaleString('ar-EG')} جنيه
      </h2>
      <ul className="rows">
        {rows.map((b) => (
          <Row key={b.id} booking={b} isPicked={b.id === pickedId} onPick={setPickedId} />
        ))}
      </ul>
    </section>
  )
}

export default function App() {
  return (
    <main className="page">
      <h1>تقرير اليوم</h1>
      <Meter id="report">
        <Report />
      </Meter>
    </main>
  )
}
//// Meter.tsx helper
import { Profiler, type ReactNode } from 'react'

// آخر رسمة خدت كام. بنكتب في العنصر على طول، عشان القياس نفسه ميعملش رسمة
function show(id: string, phase: string, ms: number) {
  document.getElementById(id + '-ms')!.textContent = $__bt$__{phase === 'mount' ? 'الظهور' : 'آخر رسمة'}: $__{ms.toFixed(1)}ms$__bt
}

export default function Meter({ id, children }: { id: string; children: ReactNode }) {
  return (
    <>
      <p id={id + '-ms'} className="ms" />
      <Profiler id={id} onRender={show}>
        {children}
      </Profiler>
    </>
  )
}
//// bookings.ts helper
export type Booking = { id: number; name: string; branch: string; at: string; price: number }

const names = ['سلمى حسن', 'كريم فؤاد', 'هبة عادل', 'أحمد سامي', 'منى السيد']
const branches = ['النخيل', 'ورد', 'خطوة']
export const tabs = [...branches, 'الكل']

export const bookings: Booking[] = Array.from({ length: 1500 }, (_, i) => ({
  id: i + 1,
  name: names[(i * 7) % 5],
  branch: branches[(i * 13) % 3],
  at: $__bt$__{8 + (i % 12)}:$__{i % 2 ? '30' : '00'}$__bt,
  price: 200 + ((i * 37) % 9) * 50,
}))
//// App.css helper
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page button, .page input, .page select, .page textarea { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page h2 { font-size: 18px; margin: 0 0 8px; }
.page p button { margin-inline-end: 6px; }
.page [aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #fff; }
.ms { margin: 0 0 12px; font-weight: 700; color: #a3261b; min-height: 1.6em; }
.rows { list-style: none; margin: 0; padding: 0; height: 220px; overflow: auto; border: 1px solid #b9a77f; border-radius: 10px; }
.rows li { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; padding: 4px 10px; }
.rows .picked { background: #fdf0cf; }
~~~

**الخطوات بالترتيب اللي اتعملت بيه:**

1. **الملاحظة نزلت في [[Note]].** مفيش memo. الـ state بقت جنب خانتها، فالجدول مبقاش بيترسم معاها أصلًا.
2. **قسنا تاني.** الكتابة اتحلّت، وفضل اختيار الصف.
3. **[[Row]] في [[memo]]**، وبياخد [[isPicked]] مش [[pickedId]]، و [[setPickedId]] ثابتة من React. صفين بس بيترسموا.

**الأرقام عندنا** (Chrome 159، نسخة الـ build، الرقم اللي في النص من ٢١ مرة. [[Note]] = الملاحظة نزلت لوحدها، والصف بقى component):

| اختيار صف، ms | ٥٠٠ صف | ١٥٠٠ صف |
|---|---|---|
| قبل | ٢ | ٧ |
| [[Note]] | ٣ | ٩ |
| ومعاها memo | ٠٫٥ | ١٫٢ |

| نفسه، مبطّأ ٤ مرات | ٥٠٠ صف | ١٥٠٠ صف |
|---|---|---|
| قبل | ١١ | ٢٥ |
| [[Note]] | ١٩ | ٥٠ |
| ومعاها memo | ٣ | ٨ |

والحرف في الملاحظة، على ١٥٠٠ صف: من ٨ms لـ ٠٫١، ومبطّأ من ٤٠ لـ ٠٫٧.

- **أكبر مكسب جه من نقل state**، ومن غير ولا hook. memo معملتش حاجة للحرف بعدها.
- **الاختيار بطّأ شوية بعد أول تغيير:** كل صف بقى component لوحده، ولسه بيترسموا كلهم. الـ component ليه تمن، و memo هي اللي بترجّعه.
- **memo وفّرت ٤ لـ ٧ مرات في الحالتين.** بس السؤال مش «كام مرة أسرع»، السؤال «كان بطيء من الأول؟». اختيار من ٥٠٠ كان ٢ms، ومحدش بيحسها. اختيار من ١٥٠٠ على جهاز مبطّأ كان ٢٥ لـ ٥٠ms، ودي بتبان. لو البرنامج مفيهوش «الكل»، كنا هنسيبه من غيرها.
- [[useMemo]] على الفلترة والجمع؟ ١٥٠٠ عنصر بأقل من ١ms. مش مكتوبة.

**ومتقررش من نسخة التطوير.** الرقم الأحمر في [[npm run dev]] أكبر كذا مرة، وبيتهز مع StrictMode. نفس الاختيار من ٥٠٠ عندنا: من ٨ لـ ١٤ms قبل، ومن ١٢ لـ ٢٣ms بعد memo. الهزة أكبر من الفرق، والرقم كان هيقولك إن memo بطّأته.

**الغلطات اللي هتقابلك:** تبدأ بـ [[memo(Row)]] وتسيب الملاحظة فوق: الكتابة لسه بتعدّي على كل الصفوف تقارنها. وتبعت [[onPick={() => setPickedId(b.id)}]]: دالة جديدة لكل صف، والـ memo زينة.

**اتجرّب:** ٨ حروف، و ٥ اختيارات، والتابات كلها، والمجموع والعدد زي النسخة القديمة بالظبط.` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: شات الاستقبال، وخط مبيتقفلش من غير سبب`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. موظف الاستقبال عايز يرد على المستنيين وهو قدام الطابور. زوّد في شاشة الاستقبال شات للفرع المفتوح: ٦٠٠ رسالة قديمة بتتحمّل أول ما الخط يفتح، والجديدة بتنزل لوحدها بصوت، وخانة رد، وزرار «اكتم» وزرار «ليلي». خط واحد طول ما الفرع هو هو، والكتم والليلي مبيلمسوهوش. تبديل الفرع، أو الرجوع للموقع، يقفله. رسالة جديدة ترسم صف واحد، والحرف في خانة الرد ميرسمش ولا صف. اللي واقف في آخر القايمة بينزل مع الجديد من غير ما يشوف نطة، واللي طالع يقرا بيفضل مكانه ويطلعله زرار «رسايل جديدة». والرد ميضيعش من غير كلمة، حتى لو بدّلت الفرع وهو في السكة: يبان في القايمة، أو يتقال «موصلش» وجنبه «ابعت تاني». ولو الخط مات، زرار «وصّل تاني». والموقع المنشور ملوش سيرفر، فالشات ميظهرش فيه. واكتب اختبارات للشات، والـ ٥٩ القدام يفضلوا خضر. السيرفر والصوت، وأدوات الاختبار الجديدة، تحت في «ملفات جاهزة».`,
          ready: R`الشات خط مفتوح زي شاشة الصالة: [[EventSource]] من ناحية الصفحة. أول رسالة اسمها [[history]] وفيها القديم كله، وبعدها كل رسالة جديدة لوحدها، وعميل وهمي بيكتب كل ٦ ثواني:

~~~js server/chat.js
// شات الفروع: خط مفتوح لكل شاشة استقبال، وعميل وهمي بيكتب كل 6 ثواني
import { randomUUID } from 'node:crypto'

const people = ['سلمى', 'كريم', 'هبة', 'طارق', 'منى']
const texts = ['أنا قدامي 10 دقايق', 'الدور وصل كام؟', 'ينفع أجي بعد العصر؟', 'وصلت، أدخل على طول؟', 'شكرًا']
const desk = 'الاستقبال'

function write(from, text, at = new Date()) {
  return { id: randomUUID(), from, text, at: at.toISOString() }
}

// 600 رسالة قديمة لكل فرع، واحدة كل دقيقة لحد دلوقتي
function oldMessages() {
  return Array.from({ length: 600 }, (_, i) => {
    const from = i % 3 === 2 ? desk : people[i % people.length]
    return write(
      from,
      from === desk ? 'تمام، مستنيينك' : texts[i % texts.length],
      new Date(Date.now() - (600 - i) * 60_000),
    )
  })
}

const rooms = {}
for (const id of ['nakheel', 'ward', 'khatwa']) rooms[id] = { messages: oldMessages(), screens: new Set() }

function tell(screen, event, data) {
  screen.write('event: ' + event + '\ndata: ' + JSON.stringify(data) + '\n\n')
}

function add(room, message) {
  room.messages.push(message)
  for (const screen of room.screens) tell(screen, 'message', message)
}

export async function handleChat(request, response, url) {
  const id = url.searchParams.get('branch') ?? ''
  const room = Object.hasOwn(rooms, id) ? rooms[id] : null
  if (!room) {
    response.writeHead(404).end()
    return
  }

  if (request.method === 'POST') {
    let text = ''
    request.setEncoding('utf8')
    for await (const part of request) text += part
    if (text.trim() === '') {
      response.writeHead(400).end()
      return
    }
    const message = write(desk, text.trim().slice(0, 500))
    add(room, message)
    console.log('رسالة', id, message.text)
    response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' }).end(JSON.stringify(message))
    return
  }

  response.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache' })
  room.screens.add(response)
  tell(response, 'history', room.messages)
  console.log('خط اتفتح', id, '| مفتوح', room.screens.size)

  response.on('close', () => {
    room.screens.delete(response)
    console.log('خط اتقفل', id, '| مفتوح', room.screens.size)
  })
}

let turn = 0

setInterval(() => {
  turn += 1
  for (const room of Object.values(rooms)) {
    if (room.screens.size > 0) add(room, write(people[turn % people.length], texts[turn % texts.length]))
  }
}, 6000)
~~~

وسيرفر المواعيد بيسلّمه أي طلب على [[/api/chat]]. سطر فوق، وشرط بعد [[const url]]:

~~~js server/slots.js (اللي اتغير)
import { handleChat } from './chat.js'

// أول حاجة بعد const url
  if (url.pathname === '/api/chat') {
    await handleChat(request, response, url)
    return
  }
~~~

والصوت نغمة قصيرة، من غير ملف. المتصفح بيمنع أي صوت قبل أول دوسة في الصفحة، واللي وصل لشاشة الاستقبال داس خلاص:

~~~ts src/beep.ts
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
~~~

~~~bash
git switch -c desk-chat
~~~

ونافذتين terminal في فولدر [[dork]]، زي المرة اللي فاتت. لو [[npm run api]] كان شغال، اقفله وشغّله من الأول:

~~~powershell
npm run api
~~~

~~~powershell
npm run dev
~~~

| الطلب | الرد |
|---|---|
| [[GET /api/chat?branch=ward]] | خط مفتوح: [[history]] مرة، وبعدها [[message]] لكل رسالة |
| [[POST /api/chat?branch=ward]]، والكلام في الـ body، لحد ٥٠٠ حرف | الرسالة زي ما اتسجلت. ونفسها بتتبعت على الخط لكل الشاشات |

والرسالة شكلها كده، واسم الاستقبال في [[from]] هو «الاستقبال»:

~~~json
{
  "id": "0b8e6a52-6c1f-4f0e-9d53-2f1f6f0c7a11",
  "from": "كريم",
  "text": "الدور وصل كام؟",
  "at": "2026-12-25T15:00:00.000Z"
}
~~~

وفي الاختبارات هتحتاج:

- [[vi.mock('../format', { spy: true })]] بتسيب دوال الملف شغالة زي ما هي، وتعدّ نداءاتها. و [[vi.mocked(timeText)]] هي نفس الدالة، بس TypeScript يعرف إن لها [[mock]].
- [[vi.stubGlobal('EventSource', FakeSource)]] بتحط بديل مكان حاجة من المتصفح، و [[vi.unstubAllGlobals()]] بترجّعها.
- [[mock.results]] فيها اللي كل نداء رجّعه.`,
          done: R`دوس «اكتم» و«ليلي» كام مرة: نافذة السيرفر ساكتة، والرسالة الجاية من غير صوت. بدّل الفرع: «خط اتقفل nakheel»، وبعدها «خط اتفتح ward». ارجع للموقع: «خط اتقفل ward». اطلع لفوق في القايمة واستنى رسالة: مكانك زي ما هو، والزرار ظهر. اقفل السيرفر: خلال ١٥ ثانية «الخط اتقطع»، والرسايل لسه قدامك. ابعت رد وبدّل الفرع على طول: «موصلش»، ومعاها اسم الفرع اللي كتبت له. شغّل السيرفر، وارجع للفرع، ودوس «ابعت تاني»: الرد في القايمة. و [[npm run check]] أخضر: الـ ٥٩ القدام واختباراتك (في الحل ١٩، فالمجموع ٧٨).`,
          ext: R`عدد الرسايل على الزرار: «٣ رسايل جديدة ↓». أو زرار «سيبه» جنب «ابعت تاني». أو الأصعب: الـ ٨ ثواني خلصت والرد كان وصل فعلًا، فـ «ابعت تاني» بيكتبه مرتين. خلّي الصفحة تبعت رقم مع الرد، والسيرفر يرفض الرقم اللي شافه.`,
          sol: R`**الشكل النهائي.** دوس «شاشة الاستقبال»، وانزل للشات. الصندوق مفيهوش سيرفر، فـ [[chat.ts]] هنا بديل من timer. اكتب رد «النت» وبدّل الفرع بسرعة: أول مرة بيقع بعد ثانيتين:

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
          <Reception isShown={page === 'desk'} desks={desks} onDeskChange={handleDeskChange} />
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
//// components/Chat.tsx
import { useRef, useState } from 'react'
import type { beep } from '../beep'
import { sendMessage, type openChat, type Reply } from '../chat'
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
        <button className="button" aria-pressed={isMuted} onClick={() => setIsMuted(!isMuted)}>
          اكتم
        </button>
        <button className="button" aria-pressed={isDark} onClick={() => setIsDark(!isDark)}>
          ليلي
        </button>
      </div>
      {isShown && (
        <ChatRoom
          key={branchId}
          branchId={branchId}
          isMuted={isMuted}
          replies={replies}
          onSend={handleSend}
          onResend={(reply) => deliver({ ...reply, hasFailed: false })}
          connect={connect}
          play={play}
        />
      )}
    </section>
  )
}
//// components/ChatForm.tsx
import { useState, type SubmitEvent } from 'react'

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
      <button className="button strong">ابعت</button>
    </form>
  )
}
//// components/ChatRoom.tsx
import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { beep } from '../beep'
import { addMessage, desk, openChat, type Line, type Message, type Reply } from '../chat'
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
        {line === 'lost' && (
          <button className="button" onClick={handleRetry}>
            وصّل تاني
          </button>
        )}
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
        <button className="button strong" onClick={handleShowNew}>
          رسايل جديدة ↓
        </button>
      )}
      {replies.map((r) => (
        <p key={r.id} className="reply">
          ردّك على {r.branchName}: «{r.text}»{' '}
          {r.hasFailed ? (
            <>
              <b className="error" role="alert">
                موصلش.
              </b>{' '}
              <button className="button" onClick={() => handleResend(r)}>
                ابعت تاني
              </button>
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
import { hasSlotsServer } from '../slots'
import BranchNotes from './BranchNotes'
import Chat from './Chat'
import Desk from './Desk'

type ReceptionProps = {
  isShown: boolean
  desks: Record<string, DeskData>
  onDeskChange: (id: string, change: (desk: DeskData) => DeskData) => void
}

export default function Reception({ isShown, desks, onDeskChange }: ReceptionProps) {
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

      {hasSlotsServer && <Chat branchId={openBranch.id} branchName={openBranch.name} isShown={isShown} />}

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

## ١. الخط لوحده، من غير React

~~~ts src/chat.ts
export type Message = { id: string; from: string; text: string; at: string }
export type Line = 'connecting' | 'open' | 'lost'

export type Reply = { id: number; branchId: string; branchName: string; text: string; hasFailed: boolean }

export const desk = 'الاستقبال'

const QUIET_MS = 15_000 // السيرفر بيبعت كل 6 ثواني. سكت 15؟ الخط مات

type Handlers = {
  onHistory: (messages: Message[]) => void // أول ما الخط يفتح: كل القديم
  onMessage: (message: Message) => void
  onLine: (line: Line) => void
}

export function openChat(branchId: string, { onHistory, onMessage, onLine }: Handlers) {
  const source = new EventSource('/api/chat?branch=' + encodeURIComponent(branchId))
  let watch = setTimeout(handleSilence, QUIET_MS)

  function handleSilence() {
    source.close()
    onLine('lost')
  }

  function restartWatch() {
    clearTimeout(watch)
    watch = setTimeout(handleSilence, QUIET_MS)
  }

  source.addEventListener('open', () => onLine('open'))
  source.addEventListener('error', () => onLine(source.readyState === EventSource.CLOSED ? 'lost' : 'connecting'))
  source.addEventListener('history', (e) => {
    restartWatch()
    onHistory(JSON.parse(e.data))
  })
  source.addEventListener('message', (e) => {
    restartWatch()
    onMessage(JSON.parse(e.data))
  })

  return () => {
    clearTimeout(watch)
    source.close()
  }
}

// نفس الرسالة بتيجي مرتين لو ردّنا: من الخط، ومن جواب السيرفر
export function addMessage(messages: Message[] | null, message: Message) {
  if (messages?.some((m) => m.id === message.id)) return messages
  return [...(messages ?? []), message]
}

export async function sendMessage(branchId: string, text: string) {
  const response = await fetch('/api/chat?branch=' + encodeURIComponent(branchId), {
    method: 'POST',
    body: text,
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error('السيرفر رد بـ ' + response.status)
  const message: Message = await response.json()
  return message
}
~~~

زي [[openHall]] في «شاشة الصالة»: بتفتح، وبترجّع اللي يقفل. والـ timer بتاع السكوت مش زيادة: لما قفلنا السيرفر، الخط بين المتصفح و Vite فضل مفتوح، والشاشة كانت هتقول «متصل» للأبد.

## ٢. الإعدادات فوق، والأوضة تحت

~~~tsx src/components/Chat.tsx
import { useRef, useState } from 'react'
import type { beep } from '../beep'
import { sendMessage, type openChat, type Reply } from '../chat'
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
        <button className="button" aria-pressed={isMuted} onClick={() => setIsMuted(!isMuted)}>
          اكتم
        </button>
        <button className="button" aria-pressed={isDark} onClick={() => setIsDark(!isDark)}>
          ليلي
        </button>
      </div>
      {isShown && (
        <ChatRoom
          key={branchId}
          branchId={branchId}
          isMuted={isMuted}
          replies={replies}
          onSend={handleSend}
          onResend={(reply) => deliver({ ...reply, hasFailed: false })}
          connect={connect}
          play={play}
        />
      )}
    </section>
  )
}
~~~

| السؤال | القرار |
|---|---|
| الفرع اتغير: مين يفضى؟ | الرسايل، والكلام اللي لسه متبعتش، ومكان الـ scroll. [[key={branchId}]] على [[ChatRoom]]، من غير effect بيصفّر («You Might Not Need an Effect»، قسم ٤) |
| ومين يفضل؟ | «اكتم» و«ليلي». الـ state بتاعتهم في [[Chat]]، برّه الـ [[key]] |
| ورد في السكة؟ | يفضل: [[replies]] في [[Chat]]. لو كانت جوه [[ChatRoom]]، والفرع اتبدّل والرد وقع، محدش كان هيعرف |
| الموظف رجع للموقع؟ | [[isShown]]: الأوضة بتتشال، والـ cleanup يقفل الخط. شاشة الاستقبال مستخبية بـ [[hidden]]، والمستخبي effects بتاعته شغالة، فزائر الموقع كان هيفتح خط شات |
| الليلي؟ | class على [[<section>]]. مش جوه effect أصلًا، ولا يعرف إن فيه خط |

[[deliver]] بتاخد الرد كله، والفرع مكتوب جواه من ساعة الدوسة. فـ «ابعت تاني» بيروح لصاحبه، حتى لو إنت واقف في فرع تاني («stale closure»، قسم ٥). وبتشتغل للأول وللتاني: بتشيل الرد لو موجود، وتحطه «بيتبعت».

## ٣. الـ effect: إيه يعيده، وإيه يتقرا بس

~~~tsx src/components/ChatRoom.tsx
import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { beep } from '../beep'
import { addMessage, desk, openChat, type Line, type Message, type Reply } from '../chat'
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
        {line === 'lost' && (
          <button className="button" onClick={handleRetry}>
            وصّل تاني
          </button>
        )}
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
        <button className="button strong" onClick={handleShowNew}>
          رسايل جديدة ↓
        </button>
      )}
      {replies.map((r) => (
        <p key={r.id} className="reply">
          ردّك على {r.branchName}: «{r.text}»{' '}
          {r.hasFailed ? (
            <>
              <b className="error" role="alert">
                موصلش.
              </b>{' '}
              <button className="button" onClick={() => handleResend(r)}>
                ابعت تاني
              </button>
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
~~~

اسأل على كل قيمة الخط محتاجها:

| القيمة | اتغيرت، نقفل ونفتح؟ | فين |
|---|---|---|
| [[branchId]] | أيوه | الـ array |
| [[attempt]] | أيوه، ده معنى «وصّل تاني» | الـ array |
| [[messages]] | لأ. بنزوّد عليها | updater |
| [[messages]] تاني، لما الخط يرجع | لأ. بنقارن بيها: فاتنا كلام؟ | [[onHistory]]: [[useEffectEvent]] |
| [[isMuted]] | لأ. بتتقرا ساعة الرسالة | [[onArrive]]: [[useEffectEvent]] |
| [[play]] | لأ. بتتنادى ساعة الرسالة | [[onArrive]] |
| [[connect]] | مبتتغيرش: دالة برّه الـ component | الـ array، والـ lint عايزها |

**والـ scroll في [[useLayoutEffect]].** الرسالة بتتزاد في آخر القايمة، فلازم ننزل قبل ما الشاشة تترسم. بدّلناها بـ [[useEffect]] في نسخة الـ build: مع معالج مبطّأ ٤ مرات، ١١ رسالة من ١٢ كان ليها فريم والقايمة لسه مش في آخرها. ومع [[useLayoutEffect]]: ولا واحدة.

[[isAtEndRef]] ref مش state: محدش بيعرضها، وبتتغير مع كل بكسل scroll. اللي بيتعرض [[hasUnseen]]، ودي state.

و [[role="log"]] زي [[role="status"]]، بس لحاجة بتزيد من آخرها: قارئ الشاشة يقول الرسالة الجديدة، مش القايمة كلها. و [[tabIndex={0}]] عشان اللي من غير ماوس يقف على القايمة، ويطلع بالأسهم.

**ليه الإرسال مش effect؟** سببه دوسة. والرد بيرجع من سكتين: الخط، وجواب السيرفر. الخط لوحده مش كفاية: لو مات، السيرفر هيسجّل الرد وإنت مش هتشوفه، وهتكتبه تاني. فبنزوّده من أول واحد يوصل، و [[addMessage]] بتعرف التاني من الـ [[id]] وتسيبه.

## ٤. الرسم: قيس الأول

نفس الشات في ٤ أشكال، وكل سطر بيزوّد حاجة على اللي فوقه. أبسط شكل: الكلام اللي بيتكتب state في [[ChatRoom]]، والصف component عادي. الأرقام من [[<Profiler>]] في نسخة build، زي «تقرير بـ ١٥٠٠ صف»: وقت React وهو بيرسم، من غير شغل المتصفح بعده. (الشات مش في الـ build أصلًا، فعشان تقيس خلّي [[hasSlotsServer]] بـ [[true]]، ورجّعها بعدها.)

| | رسالة جديدة | حرف |
|---|---|---|
| أبسط شكل | ٩٥ms | ٨٩ms |
| + ساعة واحدة | ٧ms | ٦ms |
| + الكلام في الفورم | ٦ms | ٠ |
| + [[memo]] | أقل من ١ms | ٠ |

وأول رسمة، والـ ٦٠٠ رسالة داخلين مرة واحدة: ١٤١ms في أبسط شكل، وحوالي ٣٥ms بعد الساعة الواحدة. ومع المعالج مبطّأ ٤ مرات، الرسالة الجديدة ٩٠٢ms في أبسط شكل، وبعد الساعة ٣٤ms، وفي الآخر ٤ms. جهازك هيديك أرقام تانية. بص على الفرق بين السطور.

**أول مشكلة مش في React.** ٦٠٠ صف مش كتير، والرقم كبير. الصف مفيهوش حاجة تقيلة غير الساعة: [[toLocaleTimeString]] بتجهّز قواعد اللغة من الأول مع كل نداء. واحد [[Intl.DateTimeFormat]] برّه الدالة بيتجهّز مرة، والـ ٩٥ بقت ٧:

~~~ts src/format.ts (مكان timeText)
// واحد لكل النداءات: عمله هو الغالي، مش استخدامه
const clock = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { hour: 'numeric', minute: '2-digit' })

export function timeText(date: Date) {
  return clock.format(date)
}
~~~

لو كنا بدأنا بـ [[memo]]، كانت هتخبّي المشكلة: جربناها، والرسالة الجديدة بقت ١ms، وأول رسمة فضلت ١٤٩ms.

**التانية: الـ state تنزل.** الكلام اللي بيتكتب محدش محتاجه غير الفورم، فمكانه جواه:

~~~tsx src/components/ChatForm.tsx
import { useState, type SubmitEvent } from 'react'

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
      <button className="button strong">ابعت</button>
    </form>
  )
}
~~~

الحرف بقى بيرسم الفورم بس، من غير أي memo. والخانة بتفضى مع الدوسة على طول، لأن الرد بقى عند [[Chat]]: تقدر تكتب اللي بعده من غير ما تستنى.

**والتالتة: [[memo]] للي فاضل.** رسالة جديدة أو «اكتم» لسه بيرسموا كل الصفوف. على جهازنا مش محسوسة. مبطّأ ٤ مرات بتبان، وكل ٦ ثواني:

~~~tsx src/components/MessageRow.tsx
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
~~~

[[dir="auto"]] بتاخد اتجاه كل رسالة من أول حرف فيها. من غيرها، رسالة كلها إنجليزي نقطتها بتروح في أولها.

الصف بياخد [[message]] وبس، والـ object القديم هو هو في القايمة الجديدة ([[[...old, message]]])، فمفيش ولا [[useMemo]] ولا [[useCallback]] في المشروع كله. لو بعتّ للصف دالة أو [[isNew={…}]] بيتغير، احسبها من الأول.

## ٥. التوصيل

~~~tsx src/components/Reception.tsx (اللي اتغير)
import { hasSlotsServer } from '../slots'
import Chat from './Chat'

// أول سطر في ReceptionProps
  isShown: boolean

export default function Reception({ isShown, desks, onDeskChange }: ReceptionProps) {

// قبل <BranchNotes>، وبينهم سطر فاضي
      {hasSlotsServer && <Chat branchId={openBranch.id} branchName={openBranch.name} isShown={isShown} />}
~~~

و [[App]] هو اللي عارف أنهي صفحة مفتوحة. سطر [[<Reception>]] بس اللي اتغير:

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
          <Reception isShown={page === 'desk'} desks={desks} onDeskChange={handleDeskChange} />
        </div>
        {page === 'states' && <StatesPage />}
      </main>
      <Footer onOpen={handleOpen} />
    </div>
  )
}
~~~

الشات على نفس سيرفر المواعيد، فبيستخدم نفس الشرط [[hasSlotsServer]].

~~~css src/App.css (في الآخر)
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
~~~

الليلي بيغيّر المتغيرات ([[--ink]] و [[--paper]])، فالصفوف والخانة بياخدوا الألوان الجديدة من غير سطر لكل واحد. تلات ألوان جايين من برّه المتغيرات دي، فكتبناهم هنا: كلام الخانة الفاضية (لونه من المتصفح، ومكانش بيتقري على الغامق)، وإطار الـ focus والـ hover (من CSS الوحدات اللي فاتت).

## ٦. الاختبارات

~~~tsx src/components/Chat.test.tsx
import { act, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, expect, it, vi } from 'vitest'
import { desk, type Message, type openChat, type sendMessage } from '../chat'
import { timeText } from '../format'
import Chat from './Chat'

vi.mock('../format', { spy: true }) // timeText الحقيقية، وبنعدّ نداءاتها: نداء لكل صف بيترسم
beforeEach(() => void vi.mocked(timeText).mockClear())

const say = (id: number, from = 'سلمى'): Message => ({
  id: 'm' + id,
  from,
  text: 'كلام ' + id,
  at: '2026-12-25T15:00:00Z',
})
const box = () => screen.getByRole('log', { name: 'الرسايل' })
const input = () => screen.getByRole('textbox', { name: 'رسالة' })
const type = (text: string) => fireEvent.change(input(), { target: { value: text } })
const submit = () => fireEvent.submit(input())
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const rowsDrawn = () => vi.mocked(timeText).mock.calls.length

function renderChat({ send = vi.fn<typeof sendMessage>().mockResolvedValue(say(9, desk)) } = {}) {
  const close = vi.fn()
  const connect = vi.fn<typeof openChat>(() => close)
  const play = vi.fn()
  const chat = (branchId = 'ward', isShown = true) => (
    <Chat branchId={branchId} branchName={branchId} isShown={isShown} connect={connect} send={send} play={play} />
  )
  const { rerender } = render(chat())
  const line = () => connect.mock.lastCall![1]
  const arrive = (message: Message) => act(() => line().onMessage(message))
  act(() => {
    line().onLine('open')
    line().onHistory([say(1), say(2, desk), say(3)])
  })
  return { close, connect, play, send, line, arrive, show: (id: string, isShown = true) => rerender(chat(id, isShown)) }
}

// jsdom مبيرسمش، فالمقاسات من عندنا: صندوق 300، وجواه 1000
const setHeight = (value: number) => Object.defineProperty(box(), 'scrollHeight', { value, configurable: true })
function measure(scrollTop: number) {
  setHeight(1000)
  Object.defineProperty(box(), 'clientHeight', { value: 300, configurable: true })
  box().scrollTop = scrollTop
  fireEvent.scroll(box())
}

it('الكتم والليلي مبيلمسوش الخط، والكتم شغال من أول رسالة بعده', () => {
  const { connect, close, play, arrive } = renderChat()
  expect(connect.mock.calls.map(([id]) => id)).toEqual(['ward'])

  arrive(say(4))
  expect(play).toHaveBeenCalledTimes(1)
  arrive(say(5, desk)) // ردّ الاستقبال من غير صوت
  expect(play).toHaveBeenCalledTimes(1)

  click('ليلي')
  click('اكتم')
  arrive(say(6))
  expect(play).toHaveBeenCalledTimes(1)
  click('اكتم')
  arrive(say(7))
  expect(play).toHaveBeenCalledTimes(2)

  expect(screen.getByRole('region', { name: 'شات ward' })).toHaveClass('dark')
  expect(screen.getByRole('button', { name: 'ليلي' })).toHaveAttribute('aria-pressed', 'true')
  expect(connect).toHaveBeenCalledTimes(1)
  expect(close).not.toHaveBeenCalled()
})

it('رسالة جديدة بترسم صف واحد. والحروف والكتم والليلي: ولا صف', () => {
  const { arrive } = renderChat()
  const at = timeText(new Date('2026-12-25T15:00:00Z'))
  const drawn = rowsDrawn()

  arrive(say(4))
  const rows = screen.getAllByRole('listitem')
  expect(rows).toHaveLength(4)
  expect(rows[1]).toHaveClass('mine')
  expect(rows[3]).toHaveTextContent('سلمى')
  expect(rows[3]).toHaveTextContent('كلام 4')
  expect(rows[3]).toHaveTextContent(at)
  expect(rowsDrawn()).toBe(drawn + 1)

  type('تمام')
  click('اكتم')
  click('ليلي')
  expect(rowsDrawn()).toBe(drawn + 1)
})

it('فرع تاني: الخط القديم بيتقفل، والرسايل والمسودة بتوع الفرع الجديد بس', async () => {
  const { connect, close, send, show } = renderChat()
  type('لورد بس')
  click('اكتم')

  show('nakheel')
  expect(close).toHaveBeenCalledTimes(1)
  expect(connect.mock.calls.map(([id]) => id)).toEqual(['ward', 'nakheel'])
  expect(screen.queryByRole('listitem')).not.toBeInTheDocument()
  expect(input()).toHaveValue('')
  expect(screen.getByRole('button', { name: 'اكتم' })).toHaveAttribute('aria-pressed', 'true')

  type('تمام')
  await act(async () => click('ابعت'))
  expect(send.mock.calls).toEqual([['nakheel', 'تمام']])
})

it('خرجت من شاشة الاستقبال: الخط بيتقفل. رجعت: بيتفتح', () => {
  const { connect, close, show } = renderChat()

  show('ward', false)
  expect(close).toHaveBeenCalledTimes(1)
  show('ward')
  expect(connect).toHaveBeenCalledTimes(2)
})

it('واقف في الآخر: بينزل مع الجديد. طالع يقرا: بيفضل مكانه، وزرار', () => {
  const tall = vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(1000)
  const { arrive } = renderChat()
  tall.mockRestore()
  expect(box().scrollTop).toBe(1000) // القديم وصل: على آخره
  measure(680) // باقي 20: لسه في الآخر
  arrive(say(4))
  expect(box().scrollTop).toBe(1000)
  expect(screen.queryByRole('button', { name: 'رسايل جديدة ↓' })).not.toBeInTheDocument()

  measure(650) // باقي 50: طلع
  arrive(say(5, desk)) // رد من شاشة استقبال تانية
  expect(screen.getByRole('button', { name: 'رسايل جديدة ↓' })).toBeInTheDocument()
  arrive(say(6))
  expect(box().scrollTop).toBe(650)

  click('رسايل جديدة ↓')
  expect(box().scrollTop).toBe(1000)
  expect(box()).toHaveFocus()
  fireEvent.scroll(box())
  expect(screen.queryByRole('button', { name: 'رسايل جديدة ↓' })).not.toBeInTheDocument()
})

it('الإرسال: مرة واحدة ومتنضف لفرعه، وبيبان مرة واحدة في آخر القايمة', async () => {
  let finish: (message: Message) => void = () => {}
  const send = vi.fn<typeof sendMessage>(() => new Promise((resolve) => (finish = resolve)))
  const { arrive } = renderChat({ send })
  measure(200)

  type('   ')
  submit() // مسافات بس
  type(' تمام ')
  submit()
  submit() // Enter تاني: الخانة فضيت خلاص
  expect(send.mock.calls).toEqual([['ward', 'تمام']])
  expect(input()).toHaveValue('')
  expect(screen.getByText(/ردّك على ward: «تمام»/)).toHaveTextContent('بيتبعت…')
  expect(box().scrollTop).toBe(1000)

  arrive(say(4, desk)) // الخط سبق الجواب
  expect(screen.queryByRole('button', { name: 'رسايل جديدة ↓' })).not.toBeInTheDocument() // ده ردّه هو
  await act(async () => finish(say(4, desk)))
  expect(screen.getAllByRole('listitem')).toHaveLength(4)
  expect(screen.queryByText(/ردّك على/)).not.toBeInTheDocument()
})

it('الرد وقع: بيفضل ظاهر، و«ابعت تاني» بتبعته هو', async () => {
  const send = vi.fn<typeof sendMessage>().mockRejectedValueOnce(new Error('واقع')).mockResolvedValue(say(4, desk))
  renderChat({ send })
  type('تمام')
  await act(async () => submit())
  expect(screen.getByRole('alert')).toHaveTextContent('موصلش')

  await act(async () => click('ابعت تاني'))
  expect(send.mock.calls).toEqual([
    ['ward', 'تمام'],
    ['ward', 'تمام'],
  ])
  expect(box()).toHaveFocus()
  expect(screen.queryByText(/ردّك على/)).not.toBeInTheDocument()
  expect(screen.getAllByRole('listitem')).toHaveLength(4)
})

it('ردّين في السكة: كل واحد وحالته', async () => {
  let fail = () => {}
  const send = vi.fn<typeof sendMessage>(() => new Promise(() => {})) // مبيخلصش
  send.mockImplementationOnce(() => new Promise((_, reject) => (fail = () => reject(new Error('واقع')))))
  renderChat({ send })
  type('أول')
  submit()
  type('تاني')
  submit()
  await act(async () => fail())
  expect(screen.getByText(/«أول»/)).toHaveTextContent('موصلش')
  expect(screen.getByText(/«تاني»/)).toHaveTextContent('بيتبعت…')

  click('ابعت تاني')
  expect(screen.getByText(/«أول»/)).toHaveTextContent('بيتبعت…')
})

it.each([
  { where: 'في فرع تاني', path: ['nakheel'] },
  { where: 'راح ورجع', path: ['nakheel', 'ward'] },
])('الرد وقع والمستخدم $where: بيقوله، وبيتبعت لفرعه', async ({ path }) => {
  let fail = () => {}
  const send = vi.fn<typeof sendMessage>(() => new Promise((_, reject) => (fail = () => reject(new Error('واقع')))))
  const { show } = renderChat({ send })
  type('لورد')
  submit()
  path.forEach((id) => show(id))
  await act(async () => fail())
  expect(screen.getByText(/ردّك على ward: «لورد»/)).toHaveTextContent('موصلش')

  send.mockResolvedValue(say(4, desk))
  await act(async () => click('ابعت تاني'))
  expect(send).toHaveBeenLastCalledWith('ward', 'لورد')
  expect(screen.queryAllByText('كلام 4')).toHaveLength(path.length - 1) // بيتزاد في قايمة ward بس
})

it('الخط اتقطع: الرسايل بتفضل، و«وصّل تاني» بيفتح خط جديد', () => {
  const { connect, close, line } = renderChat()
  expect(screen.getByRole('status')).toHaveTextContent('متصل')

  act(() => line().onLine('lost'))
  expect(screen.getByRole('status')).toHaveTextContent('الخط اتقطع')
  expect(screen.getAllByRole('listitem')).toHaveLength(3)

  click('وصّل تاني')
  act(() => line().onHistory([say(1), say(2), say(3), say(4)]))
  expect(screen.getAllByRole('listitem')).toHaveLength(4) // مكان القديم، مش بعده
  expect(close).toHaveBeenCalledTimes(1)
  expect(connect).toHaveBeenCalledTimes(2)
  expect(screen.getByRole('status')).toHaveTextContent('بيوصّل…')
  expect(screen.getByRole('status')).toHaveFocus()
  expect(screen.queryByRole('button', { name: 'وصّل تاني' })).not.toBeInTheDocument()
})

it('الخط مقطوع والسيرفر شغال: الرد بيبان من جواب السيرفر', async () => {
  const { line } = renderChat({ send: vi.fn<typeof sendMessage>().mockResolvedValue(say(4, desk)) })
  act(() => line().onLine('lost'))
  type('تمام')
  await act(async () => submit())
  expect(screen.getByText('كلام 4')).toBeInTheDocument()
})

it('رجع الخط وهو طالع يقرا: زرار لو فاته كلام بس', () => {
  const { line } = renderChat()
  const back = (...all: Message[]) => act(() => line().onHistory(all))
  measure(200)

  back(say(1), say(2, desk), say(3))
  expect(screen.queryByRole('button', { name: 'رسايل جديدة ↓' })).not.toBeInTheDocument()
  back(say(1), say(2, desk), say(3), say(4))
  expect(box().scrollTop).toBe(200)
  expect(screen.getByRole('button', { name: 'رسايل جديدة ↓' })).toBeInTheDocument()
})
~~~

- **عدد الصفوف اللي اترسمت:** كل صف بينادي [[timeText]] مرة، فعدد النداءات هو عدد الرسمات. شيل [[memo]] والاختبار يقع.
- **ردّين في السكة:** الأول يقع والتاني لسه مستني. من غيره، [[replies]] ممكن تنسى واحد، أو تقول على الاتنين «موصلش»، وكله أخضر.
- **الخط** دالة بنبعتها prop، زي [[load]] في البحث، والاختبار بيبعت الرسايل بإيده.
- **الـ scroll:** jsdom مفيهوش مقاسات، فبنكتبها إحنا، وبنسأل على [[scrollTop]].

~~~ts src/chat.test.ts
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { openChat, sendMessage } from './chat'

// EventSource مش موجود في jsdom. ده بديل بنبعت منه بإيدنا
class FakeSource extends EventTarget {
  static CLOSED = 2
  static last: FakeSource
  readyState = 1
  close = vi.fn()
  url: string
  constructor(url: string) {
    super()
    this.url = url
    FakeSource.last = this
  }
  emit(type: string, data?: unknown) {
    this.dispatchEvent(new MessageEvent(type, { data: JSON.stringify(data) }))
  }
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('EventSource', FakeSource)
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

function open() {
  const handlers = { onHistory: vi.fn(), onMessage: vi.fn(), onLine: vi.fn() }
  const close = openChat('a&b', handlers)
  return { ...handlers, close, source: FakeSource.last }
}

it('القديم مرة، وبعده كل رسالة لوحدها', () => {
  const { source, onHistory, onMessage, onLine } = open()
  expect(source.url).toBe('/api/chat?branch=a%26b')

  source.emit('open')
  source.emit('history', [{ id: 1 }])
  source.emit('message', { id: 2 })
  expect(onLine.mock.calls).toEqual([['open']])
  expect(onHistory.mock.calls).toEqual([[[{ id: 1 }]]])
  expect(onMessage.mock.calls).toEqual([[{ id: 2 }]])
})

it('المتصفح بيحاول لوحده: «بيوصّل». بطّل يحاول: «اتقطع»', () => {
  const { source, onLine } = open()

  source.readyState = 0
  source.emit('error')
  expect(onLine).toHaveBeenLastCalledWith('connecting')
  source.readyState = 2
  source.emit('error')
  expect(onLine).toHaveBeenLastCalledWith('lost')
})

it('سكت 15 ثانية: الخط مات. وكل رسالة بتبدأ العد من الأول', () => {
  const { source, onLine } = open()

  vi.advanceTimersByTime(14_000)
  source.emit('history', [])
  vi.advanceTimersByTime(14_000)
  source.emit('message', { id: 1 })
  vi.advanceTimersByTime(14_999)
  expect(onLine).not.toHaveBeenCalled()

  vi.advanceTimersByTime(1)
  expect(onLine.mock.calls).toEqual([['lost']])
  expect(source.close).toHaveBeenCalled()
})

it('اتقفل من عندنا: مفيش «اتقطع» بعدها', () => {
  const { close, source, onLine } = open()

  close()
  expect(source.close).toHaveBeenCalledTimes(1)
  vi.advanceTimersByTime(60_000)
  expect(onLine).not.toHaveBeenCalled()
})

it('الإرسال: POST بالكلام، وحد 8 ثواني، ورد 502 خطأ', async () => {
  const fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({ id: 'm1' }))
  const timeout = vi.spyOn(AbortSignal, 'timeout')

  expect(await sendMessage('a&b', 'تمام')).toEqual({ id: 'm1' })
  const [url, options] = fetch.mock.lastCall!
  expect(url).toBe('/api/chat?branch=a%26b')
  expect(options).toMatchObject({ method: 'POST', body: 'تمام', signal: timeout.mock.results[0].value })
  expect(timeout).toHaveBeenCalledWith(8000)

  fetch.mockResolvedValueOnce(new Response('', { status: 502 }))
  await expect(sendMessage('a&b', 'تمام')).rejects.toThrow('السيرفر رد بـ 502')
})

it('الخط اتفتح ومفيش ولا رسالة: بعد 15 ثانية «اتقطع»', () => {
  const { onLine } = open()
  vi.advanceTimersByTime(15_000)
  expect(onLine.mock.calls).toEqual([['lost']])
})
~~~

[[mock.results[0].value]] هو الـ signal اللي [[AbortSignal.timeout]] رجّعته، فبنتأكد إن [[fetch]] خدته هو.

وفي [[App.test.tsx]]: jsdom مفيهوش [[EventSource]]، والاختبار ده بيفتح شاشة الاستقبال. [[vi.mock('./chat')]] من غير حاجة تانية بتبدّل كل دوال الملف بدوال فاضية:

~~~tsx src/App.test.tsx (اللي اتغير)
import { openChat } from './chat'

vi.mock('./chat') // jsdom مفيهوش EventSource، والشات له اختباراته

// حوالين أول دوسة على «شاشة الاستقبال»
  expect(openChat).not.toHaveBeenCalled() // زائر الموقع ملوش خط شات
  await user.click(screen.getByRole('button', { name: 'شاشة الاستقبال' }))
  expect(vi.mocked(openChat).mock.lastCall?.[0]).toBe('nakheel')
  await user.click(screen.getByRole('button', { name: /^صالون ورد \(/ }))
  expect(vi.mocked(openChat).mock.lastCall?.[0]).toBe('ward')
  expect(screen.getByRole('region', { name: 'شات صالون ورد' })).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: /^عيادة النخيل \(/ }))
~~~

~~~bash
npm run check
git add .
git commit -m "Add a branch chat to the reception screen"
git push -u origin desk-chat
~~~

افتح الـ PR، ولما [[check]] يبقى أخضر ادمجه.

## الملفات

~~~text dork
server/chat.js                     جديد
server/slots.js                    اتغير
src/beep.ts                        جديد
src/chat.ts                        جديد
src/chat.test.ts                   جديد
src/components/Chat.tsx            جديد
src/components/Chat.test.tsx       جديد
src/components/ChatRoom.tsx        جديد
src/components/ChatForm.tsx        جديد
src/components/MessageRow.tsx      جديد
src/components/Reception.tsx       اتغير
src/App.tsx                        سطر
src/App.test.tsx                   اتغير
src/App.css                        اتغير
src/format.ts                      اتغير
~~~

وباقي الملفات زي ما هي.

## اتجرّب

**٧٨ كسرة، واحدة في كل مرة.** الاختبارات مسكت ٧٣. أهمهم:

| الكسرة | وقع |
|---|---|
| [[isMuted]] في الـ array | «الكتم والليلي» |
| [[key={branchId}]] اتشالت | «فرع تاني» |
| [[messages]] مكان [[old]] في الـ updater | «رسالة جديدة بترسم صف واحد» |
| [[memo]] اتشالت | نفسه |
| الـ effect من غير [[return]] | «فرع تاني»، و«خرجت»، و«الخط اتقطع» |
| بينزل للآخر دايمًا | «واقف في الآخر» |
| السكوت لما الرد يقع | «الرد وقع»، بأشكالها التلاتة، و«ردّين في السكة» |
| [[lastIdRef]] مبتزيدش: كل الردود بنفس الرقم | «ردّين في السكة» |
| [[replies]] بتاعة الفرع المفتوح بس هي اللي بتبان | «الرد وقع والمستخدم في فرع تاني» |
| الرد بيستنى الخط، ومش بياخد جواب السيرفر | «الخط مقطوع والسيرفر شغال» |
| [[Reception]] بتبعت أول فرع دايمًا | «حجز من الموقع» في [[App.test.tsx]] |
| من غير timer السكوت مع كل رسالة | «سكت 15 ثانية» |

وخمسة الاختبارات مبتمسكهمش:

- **[[useLayoutEffect]] بقت [[useEffect]]:** jsdom مبيرسمش. اتقاست بالفريمات فوق.
- **شرط [[hasSlotsServer]]:** في الاختبارات [[true]] دايمًا. فتحنا نسخة الـ build: مفيهاش شات، ومفيش طلب على [[/api]].
- **[[page === 'desk']] بقت [[page !== 'site']]:** مفيش اختبار بيفتح صفحة الحالات من الـ App.
- **[[maxLength]] اتشالت:** [[fireEvent.change]] بتكتب في الخانة على طول، من غير الحد. في Chrome كتبنا ٧٠٠ حرف، ووقفت عند ٥٠٠.
- **[[dir="auto"]] اتشالت:** jsdom مبيرتبش كلام على الشاشة. اتشافت في Chrome برسالة إنجليزي.

**وفي Chrome مع StrictMode والسيرفر الحقيقي.** فتحنا الاستقبال، وكتمنا، وقلبنا الليلي، وبدّلنا الفرع، ورجعنا للموقع:

~~~text نافذة npm run api
سيرفر المواعيد على http://127.0.0.1:8789
خط اتفتح nakheel | مفتوح 1
خط اتقفل nakheel | مفتوح 0
خط اتفتح ward | مفتوح 1
خط اتقفل ward | مفتوح 0
~~~

اكتم وليلي مفيش ليهم ولا سطر. وقفلنا السيرفر: بعد 11 لـ 14.5 ثانية من القفل «الخط اتقطع» (العد من آخر رسالة وصلت). «وصّل تاني» وهو لسه واقع رجّعت «الخط اتقطع»، ولما قام وصلت. و Enter مرتين ورا بعض بعتت رسالة واحدة.

وبعدها حطينا بين Vite والسيرفر برنامج صغير بيأخّر الرد أو يوقّعه، ويقطع الخط لوحده:

| عملنا إيه والرد في السكة | اللي ظهر |
|---|---|
| بدّلنا الفرع، ووقع | «ردّك على عيادة النخيل: «رد مهم» موصلش»، وإحنا في صالون ورد |
| بدّلنا ورجعنا، ووقع | نفس الجملة، في فرعه |
| رجعنا للموقع | وصل: في القايمة. وقع: الجملة مستنية في شاشة الاستقبال |
| «ابعت تاني» من فرع تالت | في قايمة فرعه، مش اللي قدامنا |
| الخط ميت، والشاشة لسه بتقول «متصل» | الرد ظهر من جواب السيرفر |
| الخط اتقطع وإحنا طالعين نقرا، وفاتنا ٣ رسايل | بعد «وصّل تاني»: نفس المكان، وزرار «رسايل جديدة» |

اللي في السكة عايش طول ما الصفحة مفتوحة. قفلتها أو عملت Refresh؟ راح معاها. والعرض على 320 و 390 و 1000 من غير scroll بالعرض. الـ PR والنشر زي المرة اللي فاتت، مشغّلناهمش على GitHub.

**الغلطات اللي هتقابلك:** تنسى تقفل [[npm run api]] القديم وتشغّله: سيرفر المواعيد القديم بيرد على [[/api/chat]] بمواعيد، والشاشة «الخط اتقطع». وتحط [[isMuted]] في الـ array عشان الكود اشتغل: كل كتمة خط جديد، والـ ٦٠٠ رسالة بيتحمّلوا تاني. وتلفّ [[ChatForm]] في [[memo]] بدل ما تنزّل الـ state: الكلام prop بيتغير مع كل حرف، فمفيش حاجة اتوفّرت.

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "why-effect", t: R`٥ أسئلة قبل أي useEffect`,
          what: R`صفحة بتسألك سؤال ورا سؤال («سببه إن المستخدم عمل حاجة؟»)، وأول إجابة تحسم بتقولك الكود مكانه فين: handler، ولا وقت الرسم، ولا [[key]]، ولا [[useLayoutEffect]]، ولا effect فعلًا. ومن غير ولا effect جواها. الأسئلة من عندك: اكتبها من دروس الوحدة، بكلامك.`,
          done: R`خد ٥ effects كتبتها قبل كده، وعدّيهم عليها. كام واحد طلع effect؟`,
          ext: R`اكتب كود الـ effect في خانة، واحفظه مع النتيجة، عشان ترجعله. أو سؤال سادس لـ [[useEffectEvent]].`,
          sol: R`**الشكل النهائي.** جاوب، وارجع، وجاوب غيرها:

~~~react 400 App.tsx
import { useState } from 'react'
import { places, questions } from './questions'
import './App.css'

export default function App() {
  const [answers, setAnswers] = useState<boolean[]>([])
  const stop = answers.findIndex((yes, i) => yes === questions[i].endsOn)
  const place = stop !== -1 ? questions[stop].place : answers.length === questions.length ? 'effect' : null

  return (
    <main className="page">
      <h1>محتاج useEffect؟</h1>
      <ol>
        {questions.slice(0, answers.length).map((q, i) => (
          <li key={q.text}>
            {q.text} <b>{answers[i] ? 'أيوه' : 'لأ'}</b>
          </li>
        ))}
      </ol>
      {place === null ? (
        <section className="card">
          <h2>{questions[answers.length].text}</h2>
          <p>{questions[answers.length].hint}</p>
          <button onClick={() => setAnswers([...answers, true])}>أيوه</button>{' '}
          <button onClick={() => setAnswers([...answers, false])}>لأ</button>
        </section>
      ) : (
        <section className="card" role="status">
          <h2>{places[place].title}</h2>
          <p>{places[place].text}</p>
        </section>
      )}
      <button disabled={answers.length === 0} onClick={() => setAnswers(answers.slice(0, -1))}>
        رجوع
      </button>{' '}
      <button disabled={answers.length === 0} onClick={() => setAnswers([])}>
        من الأول
      </button>
    </main>
  )
}
//// questions.ts
export type Place = 'handler' | 'render' | 'key' | 'layout' | 'effect' | 'none'

export const questions: { text: string; hint: string; endsOn: boolean; place: Place }[] = [
  {
    text: 'سببه إن المستخدم عمل حاجة؟',
    hint: 'دوسة، أو إرسال فورم. (نتايج بتيجي مع كلمة البحث؟ لأ: سببها الكلمة المعروضة، حتى لو جت من الرابط.)',
    endsOn: true,
    place: 'handler',
  },
  {
    text: 'بيحسب قيمة من props أو state؟',
    hint: 'فلترة، أو جمع، أو «الزرار مقفول ولا لأ».',
    endsOn: true,
    place: 'render',
  },
  {
    text: 'بيفضّي state لما prop تتغير؟',
    hint: 'شخص تاني، وعايز خانة فاضية.',
    endsOn: true,
    place: 'key',
  },
  {
    text: 'بيقيس عنصر عشان يغيّر مكانه أو حجمه؟',
    hint: 'واللي قبل القياس لازم ميظهرش.',
    endsOn: true,
    place: 'layout',
  },
  {
    text: 'فيه حاجة برّه React لازم تمشي مع الشاشة؟',
    hint: 'خط سيرفر، أو timer، أو window، أو مكتبة.',
    endsOn: false,
    place: 'none',
  },
]

export const places: Record<Place, { title: string; text: string }> = {
  handler: { title: 'في الـ handler', text: 'هناك إنت عارف مين عمل إيه. زرارين ونفس الشغل؟ دالة عادية.' },
  render: { title: 'وقت الرسم', text: 'سطر const في الـ component. تقيل بالقياس؟ useMemo.' },
  key: { title: 'key على الـ component', text: 'component جديد بـ state فاضية، من أول رسمة.' },
  layout: { title: 'useLayoutEffect', text: 'قياس و set، وخلاص. وجرّب CSS قبله.' },
  effect: { title: 'أيوه، useEffect', text: 'cleanup، و array صادقة. وقيمة بتتقرا بس؟ useEffectEvent.' },
  none: {
    title: 'غالبًا امسحه',
    text: 'مفيش حاجة برّه React. effect بيغيّر state ورا state؟ اعمل كل الـ set في الدوسة. مش حالك؟ ارجع للسؤال الأول.',
  },
}
//// App.css
body { margin: 0; background: #fff; }
.page { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding: 24px; font-family: system-ui, 'Segoe UI', Tahoma, sans-serif; color: #17323a; line-height: 1.6; overflow-wrap: anywhere; }
.page h1 { font-size: 26px; margin: 0 0 12px; }
.page button, .page input, .page select, .page textarea { font: inherit; color: inherit; box-sizing: border-box; border: 1px solid #b9a77f; border-radius: 10px; padding: 6px 14px; background: #fff; }
.page button { cursor: pointer; }
.page button:disabled { opacity: 0.45; cursor: not-allowed; }
.page :focus-visible { outline: 3px solid #b85a12; outline-offset: 2px; }
.page .strong { background: #ffc247; border-color: #ffc247; font-weight: 800; }
.page h2 { margin: 0; font-size: 20px; }
.page ol { padding-inline-start: 20px; margin: 0 0 12px; }
.card { border: 1px solid #b9a77f; border-radius: 14px; padding: 16px; margin-bottom: 14px; }
.card[role='status'] { background: #eef6f0; border-color: #2c6e49; }
~~~

**ليه كده:**

- **state واحدة: [[answers]].** السؤال الحالي عددها، والنتيجة أول إجابة بتحسم. الاتنين محسوبين، فـ «رجوع» سطر واحد: شيل آخر إجابة.
- **[[endsOn]] مع كل سؤال:** الأربعة الأولانيين «أيوه» بتحسمهم. والأخير بالعكس: «لأ» يعني مفيش effect، ونتيجته لوحده: «غالبًا امسحه». متبعتوش لـ «وقت الرسم»، هو لسه قايل لأ عليها.
- **نتايج البحث مكتوبة في أول سؤال:** حد كتب، فتقول «handler»، وده غلط. سببها الكلمة المعروضة، فهي effect بـ cleanup.
- **الترتيب مقصود:** الدوسة الأول، لأنها أكتر سبب بيتكتب effect بالغلط. و effect في الآخر، لأنه اللي بيفضل لما الباقي ميركبش.
- **[[role="status"]]** على النتيجة، عشان اللي بيسمع الصفحة يعرف إنها وصلت.

**الغلطات اللي هتقابلك:** state للسؤال الحالي، و state للنتيجة، و effect بيظبطهم. دي الصفحة اللي بتقول متعملش كده.

**اتجرّب** في Chrome: كل طريق من الستة، و«رجوع» من كل نتيجة، و«من الأول» بدوستين.` }
      ],
      items: [
        {
          cmd: "useMemo و useCallback",
          title: "احفظ نتيجة حساب أو دالة بين الـ renders",
          learn: R`تقيس حساب وقت الرسم، وتقرر يستاهل [[useMemo]] ولا لأ، وتعرف ليه الحساب بيتعاد مع إنك لفّيته، وتثبّت دالة بـ [[useCallback]] من غير ما تقف على قيمة قديمة.`,
          out: R`صفحة بتدوّر في ٥٠ ألف حجز، والكتابة في خانة تانية مبقتش بتدفع تمن البحث.`,
          pre: [{ to: "react/dependency array", why: R`نفس الـ array، ونفس المقارنة` }, { to: "react/derived state", why: R`القيمة بتتحسب وقت الرسم` }, { to: "react/immutable updates", why: R`نفس الـ array ولا واحدة جديدة` }],
          desc: R`كل رسمة بتعيد كل حساب في الـ component، وغالبًا ده رخيص ومش محتاج حاجة. لما تقيس وتلاقي حساب تقيل، [[useMemo]] بيحفظ ناتجه لحد ما اللي بيقراه يتغير، و [[useCallback]] بيعمل نفس الحاجة لدالة.`,
          example: R`import { useCallback, useMemo, useState } from 'react'
import { bookings, search } from './bookings'

export default function Bookings() {
  const [query, setQuery] = useState('سلمى')
  const [picked, setPicked] = useState([])

  const found = useMemo(() => {
    console.log('بحث', query)
    return search(bookings, query)
  }, [query])

  const handlePick = useCallback(id => {
    setPicked(old => [...old, id])
  }, [])

  return (
    <main>
      <input aria-label="دوّر" value={query} onChange={e => setQuery(e.target.value)} />
      <button disabled={found.length === 0} onClick={() => handlePick(found[0].id)}>علّم الأول</button>
      <p>{found.length} حجز، متعلّم {picked.length}</p>
    </main>
  )
}
//// bookings.js
const names = ['سلمى حسن', 'كريم فؤاد', 'هبة عادل', 'سلمى سامي']

export const bookings = names.map((name, i) => ({ id: i + 1, name }))

export function search(list, query) {
  return list.filter(b => b.name.includes(query))
}`,
          try: R`امسح [[[query]]] من [[useMemo]] خالص (سيبها [[})]])، ودوس «علّم الأول» ٣ مرات. وبعدها رجّعها ودوس تاني. كام «بحث» في كل مرة؟`,
          flag: "script",
          deep: {
            why: R`الحساب وقت الرسم أبسط حل وأصدق حل (درس «derived state»). عيبه الوحيد إنه بيتعاد مع رسمات ملهاش علاقة بيه. لو تقيل، الكتابة في خانة جنبه بتتقّل.`,
            how: R`React بتخزّن مع الـ component حاجتين: آخر ناتج، والـ dependencies اللي اتحسب بيها. الرسمة الجاية بتقارن كل خانة باللي فاتت بـ [[Object.is]]. كلهم زي ما هم؟ خد الناتج المحفوظ ومتناديش الدالة. واحدة بس اتغيرت؟ احسب من جديد واحفظ الجديد مكان القديم. و [[useCallback]] نفس الفكرة، بس المحفوظ الدالة نفسها من غير ما تتنادى.`,
            when: R`حساب قسته ولقيته تقيل، أو قيمة رايحة لـ component ملفوف في [[memo]] (الدرس الجاي: «React.memo»)، أو قيمة أو دالة بيقراها hook تاني.`,
            mistakes: R`object جديد في الـ array (قسم ٣). وأقواس [[{]] من غير [[return]] (قسم ٤). و useCallback بيقرا الـ state اللي هيغيّرها (قسم ٥).`
          },
          teach: R`## المشكلة: الملاحظة بتدفع تمن البحث

سجل فيه ٥٠ ألف حجز، وجنبه خانة ملاحظة ملهاش علاقة بالبحث. اكتب كلمة في **الملاحظة** وبص على الـ Console:

~~~react 190 App.jsx
import { useState } from 'react'
import { bookings, search } from './bookings'
import { timed } from './timed'

export default function App() {
  const [query, setQuery] = useState('سلمى')
  const [note, setNote] = useState('')
  const found = timed('بحث', () => search(bookings, query))

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <label>دوّر <input value={query} onChange={e => setQuery(e.target.value)} /></label>
      <h3>{found.length} حجز</h3>
      <p>الأول: {found[0]?.name}</p>
    </main>
  )
}
//// bookings.js
const names = ['سلمى حسن', 'كريم فؤاد', 'هبة عادل', 'أحمد سامي', 'منى السيد']

export const bookings = Array.from({ length: 50_000 }, (_, i) => ({
  id: i + 1,
  name: names[i % 5],
  minute: (i * 7919) % 1440,
}))

const simplify = text => text.trim().replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي')

export function search(list, query) {
  const wanted = simplify(query)
  return list.filter(b => simplify(b.name).includes(wanted)).sort((a, b) => a.minute - b.minute)
}
//// timed.js helper
export function timed(name, work) {
  const start = performance.now()
  const result = work()
  console.log(name + ': ' + (performance.now() - start).toFixed(1) + 'ms')
  return result
}
~~~

[[timed]] بتشغّل الدالة، وتطبع خدت كام، وترجّع ناتجها. كل حرف في الملاحظة رسمة، وكل رسمة بتدوّر في ٥٠ ألف من الأول عشان تطلّع نفس الناتج.

---

## ١. [[useMemo]]: الحساب المحفوظ

~~~jsx
const found = useMemo(
  () => timed('بحث', () => search(bookings, query)),
  [query]
)
~~~

- **الأولى دالة** من غير parameters، بترجّع القيمة. React بتناديها وقت الرسم، فلازم تكون حساب بس.
- **التانية الـ array** اللي عرفتها مع [[useEffect]]: كل اللي الدالة بتقراه.

زوّد [[useMemo]] في الـ [[import]]، وحطها في الصندوق، واكتب في الملاحظة تاني: الـ Console ساكت. اكتب في «دوّر»: الحساب رجع، لأن [[query]] اتغيرت.

> دي **سرعة، مش وعد**: React ممكن ترمي المحفوظ وتحسب تاني. الكود لازم يطلع صح من غيرها، بس أبطأ. ونفس الكلام على [[useCallback]].

---

## ٢. يستاهل ولا لأ؟ قيس

كتبنا ١٠ حروف في الملاحظة، وده زمن البحث في كل حرف على جهازنا (Chrome 159):

| | من غير useMemo | معاها |
|---|---|---|
| ٥٠ ألف حجز | ١٥ لـ ٢٣ms | مبيتحسبش |
| نفسهم، والمعالج مبطّأ ٤ مرات | ٨٠ لـ ١١٧ms | مبيتحسبش |
| ٥٠ حجز | ٠ لـ ٠٫١ms | مكسبتش حاجة |

رقمك هيبقى غير كده. اللي ثابت الفرق بين الصفوف: مع ٥٠، إنت زوّدت سطور على حاجة ببلاش.

في مشروعك قيس بـ [[console.time('بحث')]] قبل السطر و [[console.timeEnd('بحث')]] بعده. الوثائق بتقترح ١ms أو أكتر كبداية تستاهل التجربة، وغالبًا مش هتوصلها من غير آلاف العناصر. وقيس على جهاز زي بتاع المستخدم، أو من تاب Performance: اختيار CPU throttling. والرقم الدقيق من نسخة الـ build.

> أول رسمة مبتتسرّعش. الحفظ بيوفّر اللي بعدها بس.

---

## ٣. لفّيته ولسه بيتعاد مع كل رسمة

سببين. الأول إنك نسيت الـ array: من غيرها بيتحسب كل مرة. والتاني قيمة **جديدة كل رسمة** جواها. اكتب في الملاحظة:

~~~react 150 App.jsx
import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query] = useState('سلمى')
  const [note, setNote] = useState('')
  const options = { query, limit: 1 }
  const found = useMemo(() => search(options), [options])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>{found.join('، ')}</p>
    </main>
  )
}
//// bookings.js helper
const names = ['سلمى حسن', 'كريم فؤاد', 'سلمى سامي']
let count = 0

export function search({ query, limit }) {
  console.log('بحث رقم', ++count)
  return names.filter(name => name.includes(query)).slice(0, limit)
}
~~~

[[options]] object جديد مع كل رسمة، زي ما شفت في «dependency array»، فالـ memo هنا زينة. والـ lint بيقولها:

~~~text ESLint، قاعدة react-hooks/exhaustive-deps
The 'options' object makes the dependencies of useMemo Hook (at line 8) change on every render. Move it inside the useMemo callback. Alternatively, wrap the initialization of 'options' in its own useMemo() Hook.
~~~

الحل الأول أبسط: اعمل الـ object جوه الدالة، والـ array تبقى [[[query]]]. ولو محتاجه برّه كمان، لفّه هو في [[useMemo]] لوحده، والاتنين يفضلوا ماسكين في بعض.

### مين اللي بيتغير؟ قارن رسمتين

الـ lint بيشوف اللي متعمل في نفس الـ component بس. لو القيمة جاية prop من الأب، هيسكت. ساعتها اطبع الـ array: [[console.log([query, options])]]، واعمل رسمة زيادة، وبقى عندك array من كل رسمة. في Console المتصفح كليك يمين على الأولى، [[Store as global variable]]، وبعدها التانية. وقارن خانة بخانة:

~~~js
Object.is(temp1[0], temp2[0]) // true
Object.is(temp1[1], temp2[1]) // false
~~~

التانية [[false]]، يعني [[options]] هي السبب. وده نفس اللي React بتعمله.

### الحساب بيتعمل مرتين في التطوير

ده [[<StrictMode>]]: بينادي دالة [[useMemo]] مرتين ويرمي ناتج منهم، زي ما بيعمل مع الـ component. لو العدد في الشاشة اتضاعف، يبقى الدالة بتعدّل حاجة موجودة قبلها، زي [[list.push(...)]] على prop. عدّل في array إنت عاملها جوه الدالة بس.

---

## ٤. الـ object طلع [[undefined]]

~~~react 100 App.jsx
import { useMemo, useState } from 'react'

export default function App() {
  const [query] = useState('سلمى')
  const options = useMemo(() => {
    text: query
  }, [query])

  return <p>options: {String(options)}</p>
}
~~~

[[{]] بعد السهم بتبدأ **جسم الدالة**، مش object. فـ [[text:]] بقت اسم لسطر، ومفيش [[return]]. ([[({ … })]] بتصلّحها، بس قوس واحد يتمسح وترجع تاني. اكتب [[return { text: query }]] صريحة.)

### useMemo عشان تعمل حاجة، مش عشان تحسب

~~~jsx
useMemo(() => {
  sendVisit(branch) // غلط
}, [branch])
~~~

دي مش قيمة. لو سببها دوسة، مكانها دالة الدوسة. ولو سببها إن الشاشة ظاهرة، مكانها [[useEffect]].

### الـ lint بيمسك الاتنين، بعد سطر منك

صفحة قاعدة [[use-memo]] بتقول إنها بتمسك الـ [[return]] الناقصة. في 7.1.1 دي بقت قاعدة لوحدها ومقفولة. افتحها في [[eslint.config.js]]:

~~~js
rules: { 'react-hooks/void-use-memo': 'error' },
~~~

~~~text
Error: useMemo() callbacks must return a value
~~~

---

## ٥. [[useCallback]]: الدالة نفسها

الدوال كمان بتتعمل من جديد مع كل رسمة. ده رخيص، ومبيفرقش غير لما حد **بيقارنها**: effect بيقراها، أو component ملفوف في [[memo]]. هنا effect لكل دالة بيقول لما تتغير. اكتب ٣ حروف، وبعدها دوس «زوّد»:

~~~react 190 App.jsx
import { useCallback, useEffect, useState } from 'react'

export default function App() {
  const [names, setNames] = useState(['سلمى'])
  const [note, setNote] = useState('')

  const plain = () => setNames([...names, 'زائر'])
  const withNames = useCallback(() => setNames([...names, 'زائر']), [names])
  const withUpdater = useCallback(() => setNames(old => [...old, 'زائر']), [])

  useEffect(() => console.log('plain جديدة'), [plain])
  useEffect(() => console.log('withNames جديدة'), [withNames])
  useEffect(() => console.log('withUpdater جديدة'), [withUpdater])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={withUpdater}>زوّد</button>
      <p>{names.join('، ')}</p>
    </main>
  )
}
~~~

| | الظهور | ٣ حروف | «زوّد» | المجموع |
|---|---|---|---|---|
| [[plain]] | ١ | ٣ | ١ | ٥ |
| [[withNames]] | ١ | ٠ | ١ | ٢ |
| [[withUpdater]] | ١ | ٠ | ٠ | ١ |

- [[useCallback(fn, deps)]] هي [[useMemo(() => fn, deps)]] مكتوبة أقصر: بتحفظ الدالة، ومبتناديهاش.
- **دالة بتقرا الـ state عشان تحسب اللي بعدها؟** ابعت updater، والـ state تخرج من الـ array.
- نسيت الـ array؟ دالة جديدة كل مرة، زي [[plain]]. الـ array موجودة ولسه بتتجدد؟ قارن رسمتين، زي قسم ٣.

---

## ٦. قيمة بيقراها effect

object أو دالة الـ effect بيقراهم، فالخط بيتقفل ويتفتح مع كل حرف. الاتنين بيتحلّوا بالحفظ:

~~~jsx
const options = useMemo(() => {
  return { branch, sound: true }
}, [branch])

useEffect(() => {
  const close = openLine(options)
  return () => close()
}, [options])
~~~

ونفس الشكل لدالة بـ [[useCallback]]. بس قبلها اسأل: حد تاني محتاجها؟ لأ: اعملها **جوه** الـ effect، والـ array تبقى [[[branch]]]. سطور أقل، ومش معتمد على حاجة محفوظة.

---

## ٧. محتاجها لكل صف في [[map]]

الـ hook جوه loop ممنوع. اعمل component للصف، وحطها فيه:

~~~jsx
function Report({ branch }) {
  const total = useMemo(() => countAll(branch.days), [branch])
  return <li>{branch.name}: {total}</li>
}

// الأب
branches.map(b => <Report key={b.id} branch={b} />)
~~~

كل صف بقى ليه المحفوظ بتاعه. ولو لفّيت [[Report]] كله في [[memo]]، مش محتاج [[useMemo]] جواه: الصف كله هيتخطى. ده الدرس الجاي.

---

## الخلاصة

- احسب وقت الرسم. تقيل بالقياس؟ [[useMemo]].
- بيتعاد مع كل رسمة؟ فيه قيمة جديدة في الـ array.
- [[useCallback]] مالهاش لازمة لو محدش بيقارن الدالة.
- الاتنين للسرعة بس. شيلهم في خيالك: الكود لسه صح؟ يبقى مكانهم صح.

---

## للرجوع: تلفّ كل حاجة؟ والتوقيع

### تحطهم في كل حتة؟

مش عارف مين التقيل؟ React DevTools، تاب Profiler: سجّل وإنت بتكتب، واللي خد أطول وقت هو اللي يستاهل.

وفيه فرق بتلفّ كل حاجة، والوثائق شايفة إن مفيش ضرر كبير. التمن كود أصعب في القراية، وقيمة واحدة «جديدة دايمًا» بتضيّع الباقي. وغالبًا هتستغنى عنهم لو:

1. اللي بيلفّ غيره بياخده [[children]].
2. الـ state قريبة من اللي محتاجها، مش في أول الشجرة.
3. الرسم حساب بس. لو رسمة زيادة بتبوّظ حاجة، صلّح الباج، متخبّيهوش بـ memo.
4. مفيش effects بتغيّر state من غير لازمة.
5. الـ effects مبتقراش objects ودوال من برّه.

موقع بيبدّل صفحات كاملة نادرًا ما يحتاجهم. برنامج رسم بيتحرك فيه كل بكسل، محتاجهم أكتر.

### [[useMemo(calculateValue, dependencies)]]

بيرجّع الناتج المحفوظ أو ناتج جديد. الدالة pure، من غير parameters، ومش [[async]]: الـ lint بيرفض الاتنين. والـ array بتتكتب في مكانها، وعددها ثابت.

### [[useCallback(fn, dependencies)]]

بيرجّع الدالة اللي بعتّها، أو القديمة لو مفيش حاجة اتغيرت. الدالة الجديدة بتتعمل في الحالتين، React بس بتتجاهلها. والاتنين hooks: في أول الـ component.

### React ممكن ترمي المحفوظ

مبتعملش ده من غير سبب. الأسباب دلوقتي: عدّلت ملف الـ component وإنت شغال، أو الـ component وقف يستنى بيانات وهو بيظهر أول مرة (جربناها: الحساب اتعاد لما البيانات وصلت). والوثائق سايبة الباب لأسباب تانية. فالكود لازم يشتغل صح من غيرهم. حاجة **لازم** تفضل هي هي: state أو ref.

### و React Compiler؟

أداة وقت الـ build بتحفظ القيم والدوال لوحدها، فالكتابة بالإيد بتقل. لها وحدة باسمها، ومشروعك لسه من غيرها.`,
          lines: [
            R`هات التلات hooks من React.`,
            R`السجل نفسه ودالة البحث من ملف جنبنا.`,
            R`صفحة البحث: خانة وزرار وعدد.`,
            R`اللي مكتوب في الخانة دلوقتي.`,
            R`أرقام الحجوزات اللي اتعلّم عليها.`,
            R`احفظ ناتج اللي جوه.`,
            R`علامة تعدّ بيها البحث اتعمل كام مرة.`,
            R`[[return]] صريحة، عشان فاتحين أقواس [[{]].`,
            R`عيده لما [[query]] تتغير بس.`,
            R`دالة ثابتة، بتاخد رقم.`,
            R`updater: بياخد القديم، فمش محتاجين نقرا [[picked]].`,
            R`فالـ array فاضية بصدق.`,
            R`من هنا لآخره اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين كل اللي جواه.`,
            R`كل حرف هنا بحث جديد.`,
            R`واقف لو البحث ملقاش حد، والضغطة رسمة من غير بحث.`,
            R`الاتنين من نفس الرسمة.`,
            R`قفلة [[main]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`,
            R`٤ أسامي ثابتة، تكفي للتجربة.`,
            R`كل اسم معاه رقم.`,
            R`بترجّع array جديدة كل مرة.`,
            R`اللي اسمه فيه الكلمة.`,
            R`قفلة الدالة.`
          ],
          practice: [
            { lvl: "سريع", t: R`**كام مرة لكل حرف؟** الصفحة فتحت، وكتبت ٣ حروف في الملاحظة، ودوست «يوم» مرة. اكتب عدد مرات أ و ب و ج و د قبل ما تشغّل. (من قسم ١ و ٣)

~~~jsx App.jsx
const [day, setDay] = useState(1)
const [note, setNote] = useState('')
const filter = { day }

const a = useMemo(() => {
  return count('أ')
}, [])
const b = useMemo(() => {
  return count('ب')
}, [day])
const c = useMemo(() => {
  return count('ج')
}, [filter])
const d = useMemo(() => {
  return count('د')
}, [filter.day])
~~~`,
              done: R`٤ أرقام، ومعاهم ليه «د» مش زي «ج».`,
              sol: R`~~~react 170 اكتب ٣ حروف، وبعدها دوس App.jsx
import { useMemo, useState } from 'react'

function count(name) {
  console.log(name)
  return name
}

export default function App() {
  const [day, setDay] = useState(1)
  const [note, setNote] = useState('')
  const filter = { day }

  const a = useMemo(() => count('أ'), [])
  const b = useMemo(() => count('ب'), [day])
  const c = useMemo(() => count('ج'), [filter])
  const d = useMemo(() => count('د'), [filter.day])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setDay(day + 1)}>يوم {day}</button>
      <p>{a} {b} {c} {d}</p>
    </main>
  )
}
~~~

| | الظهور | ٣ حروف | «يوم» | المجموع |
|---|---|---|---|---|
| أ | ١ | ٠ | ٠ | ١ |
| ب | ١ | ٠ | ١ | ٢ |
| ج | ١ | ٣ | ١ | ٥ |
| د | ١ | ٠ | ١ | ٢ |

«ج» بتقارن الـ object نفسه، وهو جديد كل رسمة. «د» بتقارن الرقم اللي جواه.

**الغلطة الشائعة:** «[[filter]] فيها نفس [[day]]، يبقى زي بعض». المقارنة مش بتبص جوه الـ object.` },
            { lvl: "تطبيق", t: R`**useMemo موجودة ومش شغالة:** البحث بيتعاد مع كل حرف في الملاحظة. وقّف ده، والبحث و«مستعجل بس» يفضلوا شغالين. [[bookings.js]] زي ما هو. (من قسم ٣)`,
              done: R`سطر كامل في الملاحظة من غير ولا بحث جديد، و«مستعجل بس» بتجيب ناتجها من أول رسمة.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const options = { query, urgent }
  const found = useMemo(() => search(options), [options])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}`,
                checks: [
                  { say: R`٦ حروف في الملاحظة: ولا بحث زيادة`, run: R`const { calls } = exports('bookings'), n = calls.length; await type($$('main input')[0], 'صيام٦'); return n > 0 && calls.length === n && $$('main input')[0].value === 'صيام٦'` },
                  { say: R`«دوّر» بتجيب المطابق`, run: R`await type('main input[type=search]', 'سلمى'); if ($$('main li').length !== 2) return false; await type('main input[type=search]', 'كريم'); return $$('main li').length === 1 && text('main li').includes('كريم')` },
                  { say: R`«مستعجل بس» رايح جاي`, run: R`await click('main input[type=checkbox]'); if ($$('main li').length !== 2) return false; await click('main input[type=checkbox]'); return $$('main li').length === 3` },
                  { say: R`والناتج محسوب وقت الرسم: رسمة واحدة لكل تغيير`, run: R`const n = renders('App'); await click('main input[type=checkbox]'); return $$('main li').length === 2 && renders('App') === n + 1` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current ===? (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` }
                ],
                bad: [
                  { why: "بيحفظ بإيده في ref، وبيكتب فيه وقت الرسم", code: R`import { useRef, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const saved = useRef({})
  const key = query + urgent
  if (saved.current.key !== key) saved.current = { key, list: search({ query, urgent }) }
  const found = saved.current.list

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}` },
                  { why: "array فاضية: البحث واقف", code: R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const found = useMemo(() => {
    const options = { query, urgent }
    return search(options)
  }, [])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}` },
                  { why: "ناسي urgent", code: R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const found = useMemo(() => {
    const options = { query, urgent }
    return search(options)
  }, [query])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}` },
                  { why: "الـ object لسه برّه ولسه في الـ array", code: R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const options = { query, urgent }
  const found = useMemo(() => search(options), [options, query, urgent])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}` },
                  { why: "state و effect بدل الحساب: كل تغيير برسمتين", code: R`import { useEffect, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const [found, setFound] = useState([])
  useEffect(() => setFound(search({ query, urgent })), [query, urgent])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}` }
                ],
                also: [R`import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const options = useMemo(() => ({ query, urgent }), [query, urgent])
  const found = useMemo(() => search(options), [options])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}`,
                  R`import { useMemo, useState } from 'react'
import { search } from './bookings'

function Note() {
  const [note, setNote] = useState('')
  return <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
}

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)

  const found = useMemo(() => {
    const options = { query, urgent }
    return search(options)
  }, [query, urgent])

  return (
    <main>
      <Note />
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useMemo, useState } from 'react'
import { search } from './bookings'

export default function App() {
  const [query, setQuery] = useState('')
  const [urgent, setUrgent] = useState(false)
  const [note, setNote] = useState('')

  const found = useMemo(() => {
    const options = { query, urgent }
    return search(options)
  }, [query, urgent])

  return (
    <main>
      <p><label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label></p>
      <p>
        <label>دوّر <input type="search" value={query} onChange={e => setQuery(e.target.value)} /></label>{' '}
        <label><input type="checkbox" checked={urgent} onChange={e => setUrgent(e.target.checked)} /> مستعجل بس</label>
      </p>
      <ul>{found.map(b => <li key={b.id}>{b.name}</li>)}</ul>
    </main>
  )
}
//// bookings.js
export const calls = []

const bookings = [
  { id: 21, name: 'سلمى حسن', urgent: false },
  { id: 22, name: 'كريم فؤاد', urgent: true },
  { id: 23, name: 'سلمى سامي', urgent: true },
]

export function search({ query, urgent }) {
  calls.push(query)
  console.log('بحث', query, urgent ? 'مستعجل' : '')
  return bookings.filter(b => b.name.includes(query) && (!urgent || b.urgent))
}
~~~

- الـ object اتعمل جوه الدالة، فالـ array بقى فيها نص و boolean، ودول بيتقارنوا بقيمتهم.
- **الغلطة الأولى:** تضيف [[query]] و [[urgent]] وتسيب [[options]] معاهم. خانة واحدة جديدة تكفي عشان الحساب يتعاد.
- **الغلطة التانية:** [[[]]]: الملاحظة بقت ببلاش، والبحث مات معاها.
- فيه حل تاني من غير ما تلمس الـ memo: الملاحظة في component لوحدها، فـ [[App]] مبتترسمش أصلًا. مقبول هنا.` },
            { lvl: "تطبيق", t: R`**«NaN جنيه»، واشتراك اتبعت من غير ما حد يدوس:** [[useMemo]] مرتين هنا، ومرة بترجّع [[undefined]]، ومرة بتبعت للسيرفر. صلّح الاتنين. (من قسم ٤)`,
              done: R`الصفحة بتفتح على 300 ومن غير ولا إرسال. أول دوسة: 240، وإرسال واحد.`,
              work: { react: true, h: 160, file: "App.jsx", strict: true,
                start: R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    percent: isVip ? 20 : 0
  }, [isVip])

  useMemo(() => {
    saveVip(isVip)
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
  }

  return (
    <main>
      <h3>{price - (price * offer?.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}`,
                checks: [
                  { say: R`السعر من غير اشتراك 300`, run: R`return text('main h3').includes('300')` },
                  { say: R`ومع الاشتراك 240، ورايح جاي`, run: R`await click('main button'); if (!text('main h3').includes('240')) return false; await click('main button'); return text('main h3').includes('300')` },
                  { say: R`سعر تاني: 500 بيبقى 400`, run: R`const p = await render('Price', { price: 500 }); if (!text(p).includes('500')) return false; await click([...$$('button')].at(-1)); return $$('h3').at(-1).textContent.includes('400')` },
                  { say: R`الصفحة فتحت: مفيش إرسال`, run: R`const { saved } = exports('server'); return !!$('main h3') && saved.length === 0` },
                  { say: R`الإرسال في نفس الدوسة، مش بعد الرسمة`, run: R`const { saved } = exports('server'); saved.length = 0; $('main button').click(); return saved.join() === 'true'` },
                  { say: R`كل دوسة إرسال واحد بالحالة الجديدة`, run: R`const { saved } = exports('server'); saved.length = 0; await click('main button'); if (saved.join() !== 'true') return false; await click('main button'); return saved.join() === 'true,false'` }
                ],
                bad: [
                  { why: "return صح، والإرسال لسه في useMemo", code: R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
  }

  useMemo(() => {
    saveVip(isVip)
  }, [isVip])

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` },
                  { why: "الإرسال اتنقل effect: بيتبعت أول ما الصفحة تفتح", code: R`import { useEffect, useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
  }

  useEffect(() => {
    saveVip(isVip)
  }, [isVip])

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` },
                  { why: "effect بيفوّت أول مرة بـ ref: الإرسال بعد الرسمة", code: R`import { useEffect, useMemo, useRef, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
  }

  const isFirst = useRef(true)
  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    saveVip(isVip)
  }, [isVip])

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` },
                  { why: "الإرسال جوه الـ updater: مرتين في StrictMode", code: R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(old => {
      saveVip(!old)
      return !old
    })
  }

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` },
                  { why: "بيبعت الحالة القديمة", code: R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
    saveVip(isVip)
  }

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` },
                  { why: "الخصم اتكتب من غير return", code: R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    ({ percent: isVip ? 20 : 0 })
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
    saveVip(!isVip)
  }

  return (
    <main>
      <h3>{price - (price * (offer?.percent ?? 0)) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}` }
                ],
                also: [R`import { useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const percent = isVip ? 20 : 0

  function handleVip() {
    setIsVip(!isVip)
    saveVip(!isVip)
  }

  return (
    <main>
      <h3>{price - (price * percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}`,
                  R`import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    const next = !isVip
    saveVip(next)
    setIsVip(next)
  }

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useMemo, useState } from 'react'
import { saveVip } from './server'

export default function Price({ price = 300 }) {
  const [isVip, setIsVip] = useState(false)

  const offer = useMemo(() => {
    return { percent: isVip ? 20 : 0 }
  }, [isVip])

  function handleVip() {
    setIsVip(!isVip)
    saveVip(!isVip)
  }

  return (
    <main>
      <h3>{price - (price * offer.percent) / 100} جنيه</h3>
      <button onClick={handleVip}>{isVip ? 'شيل' : 'فعّل'} الاشتراك</button>
    </main>
  )
}
//// server.js
export const saved = []

export function saveVip(isVip) {
  saved.push(isVip)
  console.log('اتبعت للسيرفر', isVip)
}
~~~

- [[{ percent: … }]] بعد السهم كانت جسم دالة. [[return { … }]] صريحة بتقفل الباب ده.
- الإرسال سببه الدوسة، فمكانه [[handleVip]]. و [[!isVip]] لأن [[isVip]] جوه الدالة لسه القديمة.
- **الغلطة الشائعة:** تنقل الإرسال لـ [[useEffect]]. الصفحة هتبعت «مش مشترك» كل ما حد يفتحها. ولو فوّت أول مرة بـ ref، الشغل برضه بقى مربوط بالرسمة مش بالدوسة، و [[<StrictMode>]] بيشغّل الـ effect مرتين فالتانية بتبعت.
- **وغلطة أهدى:** [[saveVip]] جوه الـ updater. هناك حساب بس، و [[<StrictMode>]] بينفّذه مرتين.
- والحساب هنا رقم صغير: [[const percent = isVip ? 20 : 0]] من غير [[useMemo]] أحسن حل.` },
            { lvl: "تطبيق", t: R`**الخط بيتقفل مع كل نداء:** [[Hall]] بتفتح خط بالدالة اللي [[App]] بيبعتها، والدالة جديدة كل رسمة. ثبّتها، ومتلمسش [[Hall]] ولا [[hall.js]]. (من قسم ٥)`,
              done: R`نداءات وملاحظات، ونفس الخط لسه مفتوح، ومفيش اسم ضاع.`,
              work: { react: true, h: 190, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  function handleCall(name) {
    setNames([...names, name])
  }

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}`,
                checks: [
                  { say: R`ملاحظة من ٥ حروف: نفس الخط`, run: R`const { lines } = exports('hall'), id = lines[0]?.id; await type('main input', 'صيام8'); return lines.length === 1 && lines[0].id === id` },
                  { say: R`٣ نداءات بينهم رسمة: نفس الخط، والتلات أسامي`, run: R`const { lines, call } = exports('hall'), id = lines[0]?.id; for (const n of ['سلمى', 'كريم', 'هبة']) { call(n); if (!await until(() => text('main').includes(n))) return false } return lines.length === 1 && lines[0].id === id && ['سلمى', 'كريم', 'هبة'].every(n => text('main').includes(n))` },
                  { say: R`نداءين في نفس اللحظة: الاتنين باينين`, run: R`const { call } = exports('hall'); call('منى'); call('سامي'); return await until(() => text('main').includes('منى') && text('main').includes('سامي'))` },
                  { say: R`Hall زي ما هي: دالة جديدة يعني خط جديد`, run: R`const { lines } = exports('hall'), f = () => {}, g = () => {}; const h = await render('Hall', { onCall: f }); const id = lines.at(-1).id; await h.set({ onCall: g }); return lines.length === 2 && lines.at(-1).id !== id && lines.at(-1).onCall === g` }
                ],
                bad: [
                  { why: "فضّى الـ array جوه Hall وسكّت الـ lint", code: R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = name => {
    setNames(old => [...old, name])
  }

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}` },
                  { why: "names في الـ array: كل نداء خط جديد", code: R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames([...names, name])
  }, [names])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}` },
                  { why: "array فاضية بقيمة قديمة: كل اسم بيمسح اللي قبله", code: R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames([...names, name])
  }, [])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}` },
                  { why: "useCallback من غير array", code: R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames(old => [...old, name])
  })

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}` },
                  { why: "updater من غير useCallback: الملاحظة بتقفل الخط", code: R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = name => {
    setNames(old => [...old, name])
  }

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}` }
                ],
                also: [R`import { useEffect, useMemo, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useMemo(() => name => setNames(old => [...old, name]), [])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}`,
                  R`import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames(prev => prev.concat(name))
  }, [])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useCallback, useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ onCall }) {
  useEffect(() => {
    const close = openLine(onCall)
    return () => close()
  }, [onCall])

  return <h3>الصالة سامعة</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [note, setNote] = useState('')

  const handleCall = useCallback(name => {
    setNames(old => [...old, name])
  }, [])

  return (
    <main>
      <Hall onCall={handleCall} />
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>اتنادى: {names.join('، ')}</p>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(onCall) {
  const line = { id: next++, onCall }
  lines.push(line)
  console.log('فتح', line.id)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onCall(name)
}
~~~

- الخطوتين لازم مع بعض: [[useCallback]] بتحفظ، والـ updater بيخلّي الـ array فاضية بصدق.
- **الغلطة الأولى:** [[useCallback]] ومعاها [[[names]]]. الملاحظة اتحلّت، وكل نداء لسه بيقفل الخط.
- **الغلطة التانية:** [[[]]] مع [[[...names, name]]]. الخط ثابت، وكل نداء بيمسح اللي قبله، لأن [[names]] فاضية من أول رسمة.
- **الغلطة التالتة:** تفضّي الـ array جوه [[Hall]] وتسكّت الـ lint. الخط ثابت على أول دالة شافها، وأي دالة جديدة مش هتوصله.
- [[Hall]] بتقارن الدالة في الـ array بتاعتها. من غيرها [[useCallback]] مكانتش هتفرق.
- ولو React رمت الدالة المحفوظة؟ الخط هيتقفل ويتفتح مرة، والأسامي سليمة. الكود صح من غيرها، بس أهدى بيها.` },
            { lvl: "تحدي", t: R`**ملاحظة بتعيد كل التقارير:** الجمع هنا سريع عشان التجربة، وفي الحقيقة سنة كاملة لكل فرع. الملاحظة متعيدش ولا تقرير، ويوم جديد لفرع يعيد تقرير الفرع ده بس. [[report.js]] زي ما هو. (من قسم ٧)`,
              done: R`الـ Console ساكت مع الملاحظة، وبيقول اسم فرع واحد مع كل «يوم جديد».`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'
import { countAll, first } from './report'

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>
        {branches.map(b => (
          <li key={b.id}>
            {b.name}: <b>{countAll(b)}</b>{' '}
            <button onClick={() => handleAdd(b.id)}>يوم جديد</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}`,
                checks: [
                  { say: R`المجاميع: 35 و 15 و 21`, run: R`const rows = () => $$('main li').map(x => x.querySelector('b').textContent).join(); return rows() === '35,15,21'` },
                  { say: R`الملاحظة: ولا تقرير اتعاد`, run: R`const { counted } = exports('report'), n = counted.length; await type('main input', 'جرد'); return n > 0 && counted.length === n` },
                  { say: R`يوم جديد لورد: ورد بس اللي اتجمع`, run: R`const rows = () => $$('main li').map(x => x.querySelector('b').textContent).join(); const { counted } = exports('report'); counted.length = 0; await click($$('main li button')[1]); return rows() === '35,25,21' && counted.length > 0 && counted.every(id => id === 'ward')` },
                  { say: R`ومرتين للنخيل: 55، والباقي زي ما هو`, run: R`const rows = () => $$('main li').map(x => x.querySelector('b').textContent).join(); const { counted } = exports('report'); counted.length = 0; await click($$('main li button')[0]); await click($$('main li button')[0]); return rows() === '55,15,21' && counted.every(id => id === 'nakheel')` }
                ],
                bad: [
                  { why: "useMemo واحدة حوالين القايمة كلها: فرع واحد بيعيد التلاتة", code: R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const total = useMemo(() => countAll(branch), [branch])
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  const totals = useMemo(() => branches.map(b => countAll(b)), [branches])

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map((b, i) => <li key={b.id}>{b.name}: <b>{totals[i]}</b> <button onClick={() => handleAdd(b.id)}>يوم جديد</button></li>)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}` },
                  { why: "component للصف من غير حفظ", code: R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const total = countAll(branch)
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}` },
                  { why: "بيعتمد على الـ id: الجمع مبيتحدّثش", code: R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const total = useMemo(() => countAll(branch), [branch.id])
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}` },
                  { why: "المجموع state ابتدائية: مبيتحدّثش", code: R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const [total] = useState(() => countAll(branch))
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}` }
                ],
                also: [R`import { memo, useCallback, useState } from 'react'
import { countAll, first } from './report'

const Branch = memo(function Branch({ branch, onAdd }) {
  const total = countAll(branch)
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
})

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  const handleAdd = useCallback(id => {
    setBranches(old => old.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }, [])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}`,
                  R`import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Total({ branch }) {
  const total = useMemo(() => countAll(branch), [branch])
  return <b>{total}</b>
}

function Branch({ branch, onAdd }) {
  return (
    <li>
      {branch.name}: <Total branch={branch} />{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useMemo, useState } from 'react'
import { countAll, first } from './report'

function Branch({ branch, onAdd }) {
  const total = useMemo(() => countAll(branch), [branch])
  return (
    <li>
      {branch.name}: <b>{total}</b>{' '}
      <button onClick={() => onAdd(branch.id)}>يوم جديد</button>
    </li>
  )
}

export default function App() {
  const [branches, setBranches] = useState(first)
  const [note, setNote] = useState('')

  function handleAdd(id) {
    setBranches(branches.map(b => (b.id === id ? { ...b, days: [...b.days, 10] } : b)))
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>{branches.map(b => <Branch key={b.id} branch={b} onAdd={handleAdd} />)}</ul>
    </main>
  )
}
//// report.js
export const counted = []

export const first = [
  { id: 'nakheel', name: 'النخيل', days: [12, 9, 14] },
  { id: 'ward', name: 'ورد', days: [7, 8] },
  { id: 'khatwa', name: 'خطوة', days: [20, 1] },
]

export function countAll(branch) {
  counted.push(branch.id)
  console.log('بيجمع', branch.name)
  return branch.days.reduce((sum, n) => sum + n, 0)
}
~~~

- الـ hook جوه [[map]] ممنوع، فالصف بقى component وليه [[useMemo]] بتاعته.
- **ليه التلاتة مبيتعادوش مع «يوم جديد»؟** [[handleAdd]] بتعمل object جديد للفرع ده بس، والباقيين نفس الـ objects. لو كتبت [[{ ...b }]] للكل، الحفظ كله راح.
- **الغلطة الشائعة:** [[useMemo]] واحدة على [[branches]] كلها. الملاحظة اتحلّت، بس يوم واحد في فرع بيعيد جمع التلاتة.
- [[[branch.id]]] بتقف على المجموع القديم: الـ id مبيتغيرش لما الأيام تزيد، والـ lint بيقولها.` },
            { lvl: "تحدي", t: R`**قيس قبل ما تلف:** التلات حسابات دول في صفحة فيها ألف حجز. كل واحد [[timed]] حواليه. اكتب ١٠ حروف في الملاحظة، واكتب رقم كل حساب، وقرر: مين يستاهل [[useMemo]]؟ (من قسم ٢)

~~~jsx
// 40 حجز
const arrived = today
  .filter(b => b.hasArrived)
  .length

// ألف حجز
const names = bookings
  .map(b => b.name.trim())
  .sort()

// ألف حجز
const times = bookings.map(b =>
  b.at.toLocaleTimeString('ar-EG')
)
~~~`,
              done: R`٣ أرقام من جهازك، وقرار مكتوب قدام كل واحد.`,
              sol: R`~~~react 190 اكتب ١٠ حروف App.jsx
import { useState } from 'react'
import { timed } from './timed'

const day = new Date(2026, 0, 5)
const bookings = Array.from({ length: 1000 }, (_, i) => ({ id: i + 1, name: 'زائر ' + (i + 1), hasArrived: i % 3 === 0, at: new Date(day.getTime() + i * 60_000) }))
const today = bookings.slice(0, 40)

export default function App() {
  const [note, setNote] = useState('')
  const arrived = timed('وصلوا', () => today.filter(b => b.hasArrived).length)
  const names = timed('أسامي', () => bookings.map(b => b.name.trim()).sort())
  const times = timed('مواعيد', () => bookings.map(b => b.at.toLocaleTimeString('ar-EG')))
  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p>وصل {arrived} من {today.length}. أول اسم: {names[0]}، أول ميعاد: {times[0]}</p>
    </main>
  )
}
//// timed.js helper
export function timed(name, work) {
  const start = performance.now()
  const result = work()
  console.log(name + ': ' + (performance.now() - start).toFixed(1) + 'ms')
  return result
}
~~~

اللي طلع عندنا في كل حرف (التطوير والـ build قريبين، لأن الحسابات دي JavaScript عادي مش React):

| | أول رسمة | بعدها | القرار |
|---|---|---|---|
| وصلوا | ٠٫١ms | ٠ | سيبه |
| أسامي | ٠٫٢ لـ ٠٫٣ms | ٠٫١ لـ ٠٫٣ms | سيبه |
| مواعيد | ١٨ لـ ٢٥ms | ١٫٢ لـ ١٫٧ms | على الحد |

- التالت مش أطول من التاني، وأبطأ منه بمرات. مش العدد بس: **إيه اللي بيتعمل** لكل عنصر.
- ولو فيه مشكلة فيه، [[useMemo]] مش أول حل: الشاشة بتعرض ١٠ مواعيد، فاكتب الوقت للي ظاهر بس. وأول رسمة، اللي هي الأتقل، [[useMemo]] مبتلمسهاش.
- **الغلطة الشائعة:** تلف التلاتة «احتياطي». زوّدت ٣ arrays للمراجعة، وكسبت في واحد.` }
          ],
          sol: R`من غير الـ array: «بحث» مع كل ضغطة، يعني ٣ زيادة، و [[useMemo]] موجودة ومش بتعمل حاجة. ومعاها: ولا واحدة، لأن الضغطة بتغيّر [[picked]] والبحث مبيقراهاش. والـ lint بيقولك على الأولى: [[useMemo does nothing when called with only one argument]].`,
          ref: [{ t: "React: useMemo", url: "https://react.dev/reference/react/useMemo" }, { t: "React: useCallback", url: "https://react.dev/reference/react/useCallback" }, { t: "ESLint: use-memo", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/use-memo" }]
        },
        {
          cmd: "React.memo",
          title: "ملفوف في memo ولسه بيترسم: ليه؟",
          learn: R`تخلّي component يتخطّى رسمات الأب بـ [[memo]]، وتعرف إيه اللي بيكسرها، وتقيس كسبت ولا لأ.`,
          out: R`جدول بألفين صف، والكتابة جنبه مبقتش بتعيد رسمه.`,
          pre: [{ to: "react/إمتى بيعيد الرسم", why: R`الأب بيترسم، فاللي جواه بيترسم` }, { to: "react/useMemo و useCallback", why: R`بيثبّتوا الـ props` }, { to: "react/children", why: R`children هي كمان prop` }],
          desc: R`لما الأب يترسم، كل اللي جواه بيترسم. [[memo]] بتقول لـ React تتخطّى component لو كل الـ props زي المرة اللي فاتت. object أو دالة جديدة في الـ props بتضيّعها، وده السبب الأول إنها «مش شغالة».`,
          example: R`import { memo, useCallback, useState } from 'react'

const Row = memo(function Row({ id, name, isCurrent, onCall }) {
  console.log('رسم', name)
  return (
    <li>
      {isCurrent ? <b>{name}</b> : name}{' '}
      <button onClick={() => onCall(id)}>نادي</button>
    </li>
  )
})

const waiting = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }, { id: 3, name: 'هبة' }]

export default function App() {
  const [currentId, setCurrentId] = useState(1)
  const [note, setNote] = useState('')
  const handleCall = useCallback(id => setCurrentId(id), [])

  return (
    <main>
      <input aria-label="ملاحظة" value={note} onChange={e => setNote(e.target.value)} />
      <ul>
        {waiting.map(p => (
          <Row key={p.id} id={p.id} name={p.name} isCurrent={p.id === currentId} onCall={handleCall} />
        ))}
      </ul>
    </main>
  )
}`,
          try: R`امسح الـ Console ونادي هبة: كام صف اترسم؟ وبعدها بدّل [[isCurrent={p.id === currentId}]] بـ [[isCurrent={currentId}]]، ونادي حد تاني.`,
          flag: "script",
          deep: {
            why: R`رسم component واحد رخيص. ألفين صف مع كل حرف مش رخيص: على موبايل ضعيف الحرف بيتأخر، مع إن ولا صف اتغير.`,
            how: R`React بتشيل مع الـ component الـ props بتاعة آخر رسمة والناتج اللي طلع منها. الأب اترسم؟ كل prop جديدة بتتقارن باللي قبلها بـ [[Object.is]]. كلهم زي ما هم: خد الناتج القديم، ومتناديش الدالة، ولا دوال ولاده. واحدة بس اختلفت، حتى لو object بنفس الكلام: ارسم عادي كإن [[memo]] مش موجودة.`,
            when: R`component تقيل بالقياس، وبيترسم كتير، والـ props بتاعته غالبًا زي ما هي. التلاتة مع بعض.`,
            mistakes: R`prop جديدة كل رسمة (قسم ٢). ودالة مقارنة ناسية الـ handler (قسم ٤). و memo على حاجة رخيصة (قسم ٥).`
          },
          teach: R`## المشكلة: القايمة بتترسم مع كل حرف

الدرس اللي فات وفّرنا **الحساب**. بس الرسم نفسه لسه بيتعاد. اكتب في الملاحظة:

~~~react 190 App.jsx
import { useState } from 'react'

function Row({ name, minutes }) {
  console.log('رسم', name)
  return <li>{name}، مستني {minutes} دقيقة</li>
}

export default function App() {
  const [note, setNote] = useState('')

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <ul>
        <Row name="سلمى" minutes={12} />
        <Row name="كريم" minutes={8} />
      </ul>
    </main>
  )
}
~~~

ولا صف خد [[note]]، والاتنين بيترسموا مع كل حرف، لأن الأب اترسم. مع صفين مش فارقة. مع ألفين على موبايل ضعيف، الحرف بيتأخر (الأرقام في قسم ٥).

---

## ١. [[memo]]: نفس الـ props؟ اتخطّاه

~~~jsx
import { memo, useState } from 'react'

const Row = memo(function Row({ name, minutes }) {
  console.log('رسم', name)
  return <li>{name}، مستني {minutes} دقيقة</li>
})
~~~

بدّل [[Row]] في الصندوق بده، واكتب تاني: الـ Console ساكت.

[[memo]] بتاخد component وترجّع component بيقارن الـ props قبل ما يترسم. كل prop بـ [[Object.is]]: النص والرقم بقيمتهم، والـ object والدالة لازم يكونوا **هما هما**. وسيب للدالة اسم، عشان تلاقيها في React DevTools.

ودي كمان **سرعة، مش وعد**: React ممكن ترسمه برضه، فالكود لازم يشتغل صح من غيرها.

---

## ٢. ملفوف في memo ولسه بيترسم

٦ نسخ من نفس الـ component، كلهم ملفوفين. اكتب حرف، وعدّ مين اترسم:

~~~react 290 App.jsx
import { memo, useCallback, useState } from 'react'

const Card = memo(function Card({ name, value, children }) {
  console.log('رسم', name)
  return <p>{name} {children}</p>
})

const outside = { branch: 'النخيل' }

export default function App() {
  const [note, setNote] = useState('')
  const handleCall = useCallback(() => {}, [])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <Card name="١: نص" value="النخيل" />
      <Card name="٢: object هنا" value={{ branch: 'النخيل' }} />
      <Card name="٣: object برّه" value={outside} />
      <Card name="٤: دالة هنا" value={() => {}} />
      <Card name="٥: useCallback" value={handleCall} />
      <Card name="٦: children"><b>جديد</b></Card>
    </main>
  )
}
~~~

٢ و ٤ و ٦. الـ [[{}]] والـ [[() =>]] اللي مكتوبين جوه الـ component جداد كل رسمة. و [[<b>]] كمان object جديد، و [[children]] prop زي غيرها. **prop واحدة جديدة كل رسمة بتلغي الـ memo كله.**

### خلّي الـ props تتغير أقل

بالترتيب، من الأسهل:

1. **ابعت القيم، مش الـ object:** [[name={p.name}]] بدل [[person={{ name: p.name }}]].
2. **ابعت الإجابة، مش الخام:** كل الصفوف بتترسم لو خدوا [[currentId]]. مع [[isCurrent={p.id === currentId}]] بيترسم اتنين بس: اللي كان متنادي، واللي اتنادى.
3. **ثابتة ومش بتقرا حاجة من الـ component؟** اكتبها برّه، زي [[outside]].
4. **بتقرا؟** [[useMemo]] للـ object و [[useCallback]] للدالة.

---

## ٣. memo بتوقف رسمة الأب بس

لو الـ component نفسه عنده سبب، هيترسم. وفيه سببين memo مبتمنعهمش.

### الـ state بتاعته

افتح «تفاصيل» لسلمى:

~~~react 130 App.jsx
import { memo, useState } from 'react'

const Row = memo(function Row({ name }) {
  const [isOpen, setIsOpen] = useState(false)
  console.log('رسم', name)
  return (
    <li>
      {name} <button onClick={() => setIsOpen(!isOpen)}>تفاصيل</button> {isOpen && 'كشف أول'}
    </li>
  )
})

export default function App() {
  return (
    <ul>
      <Row name="سلمى" />
      <Row name="كريم" />
    </ul>
  )
}
~~~

سلمى بس اترسمت: الـ state جواها، و memo ملهاش دعوة بيها. وكريم اتخطّى.

### context بيقراه

الـ context قيمة بيعرضها component فوق، وأي حد تحته يقراها من غير ما تتبعت له prop. ليها درس لوحدها («useContext»)، وهنا يكفيك التلات سطور اللي عليهم تعليق. دوس «الصوت»:

~~~react 160 App.jsx
import { createContext, memo, useContext, useState } from 'react'

const Sound = createContext(true) // القيمة المشتركة

const Row = memo(function Row({ name }) {
  const hasSound = useContext(Sound) // بيقراها
  console.log('رسم', name)
  return <li>{name} {hasSound ? 'بصوت' : 'ساكت'}</li>
})

export default function App() {
  const [hasSound, setHasSound] = useState(true)

  return (
    <main>
      <button onClick={() => setHasSound(!hasSound)}>الصوت</button>
      <Sound value={hasSound}>{/* بيعرضها للي جواه */}
        <ul>
          <Row name="سلمى" />
          <Row name="كريم" />
        </ul>
      </Sound>
    </main>
  )
}
~~~

الاتنين اترسموا مع إن [[name]] متغيرتش. اللي بيقرا الـ context بيترسم لما قيمته تتغير، memo أو لأ.

الـ context شايل حاجات كتير وإنت محتاج واحدة؟ اقراها في component صغير برّه، وابعتها prop لواحد ملفوف:

~~~jsx
function Row({ name }) {
  const { hasSound } = useContext(Settings)
  return <RowView name={name} hasSound={hasSound} />
}
~~~

[[Row]] رخيص وبيترسم. [[RowView]] الملفوف بيتخطّى طول ما [[hasSound]] زي ما هي.

---

## ٤. مقارنة بإيدك، والباج اللي بيستخبّى فيها

[[memo]] بتاخد دالة تانية: القديمة والجديدة، وترجّع [[true]] لو **زي بعض**. واحد لقى الـ handler بيكسر الـ memo، فقارن الاسم وبس. نادي سلمى، وبعدها كريم:

~~~react 170 App.jsx
import { memo, useState } from 'react'

const Row = memo(
  function Row({ name, onCall }) {
    return <button onClick={() => onCall(name)}>نادي {name}</button>
  },
  (old, next) => old.name === next.name
)

export default function App() {
  const [called, setCalled] = useState([])

  function handleCall(name) {
    setCalled([...called, name])
  }

  return (
    <main>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
~~~

سلمى اختفت. زرار كريم لسه شايل [[handleCall]] بتاعة أول رسمة، و [[called]] فيها فاضية. (القيم القديمة ليها درس كامل: «stale closure».)

- لو كتبت المقارنة، قارن **كل** الـ props، والدوال معاهم.
- مكانها نادر: رسم بياني بياخد array نقط جديدة بنفس الأرقام كل مرة. قارن الطول والنقط، وقيس: ساعات المقارنة أبطأ من الرسمة.
- متعملش مقارنة عميقة لـ object متعرفش حجمه. ممكن توقّف الصفحة.

---

## ٥. كسبت كام؟ قيس

جدول ألفين صف في ٣ أشكال. اكتب حرفين تلاتة في كل شكل:

~~~react 260 App.jsx
import { memo, useEffect, useRef, useState } from 'react'
import { Table, call } from './Table'

const MemoTable = memo(Table)

export default function App() {
  const [note, setNote] = useState('')
  const [mode, setMode] = useState('plain')
  const start = useRef(0)

  useEffect(() => {
    if (start.current) console.log(mode, (performance.now() - start.current).toFixed(1) + 'ms')
    start.current = 0
  })

  function handleNote(e) {
    start.current = performance.now()
    setNote(e.target.value)
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={handleNote} /></label>{' '}
      <select aria-label="الشكل" value={mode} onChange={e => setMode(e.target.value)}>
        <option value="plain">من غير memo</option>
        <option value="memo">memo</option>
        <option value="broken">memo ودالة جديدة</option>
      </select>
      {mode === 'plain' && <Table onCall={call} />}
      {mode === 'memo' && <MemoTable onCall={call} />}
      {mode === 'broken' && <MemoTable onCall={id => call(id)} />}
    </main>
  )
}
//// Table.jsx helper
const names = ['سلمى حسن', 'كريم فؤاد', 'هبة عادل']
const bookings = Array.from({ length: 2000 }, (_, i) => ({ id: i + 1, name: names[i % 3], time: 8 + (i % 12) + ':30' }))

export const call = id => console.log('نادي', id)

export function Table({ onCall }) {
  return (
    <ul style={{ height: 130, overflow: 'auto' }}>
      {bookings.map(b => (
        <li key={b.id}>
          <b>{b.name}</b> <span>{b.time}</span> <button onClick={() => onCall(b.id)}>نادي</button>
        </li>
      ))}
    </ul>
  )
}
~~~

من الحرف لحد ما الرسمة خلصت، على جهازنا، في نسخة الـ build:

| | سرعة الجهاز | مبطّأ ٤ مرات |
|---|---|---|
| من غير memo | ٧ لـ ٢٥ms | ٢٥ لـ ١٤٥ms |
| memo | أقل من ١ms | ٠٫٣ لـ ٥ms |
| memo ودالة جديدة | زي الأول | زي الأول |

الصندوق نفسه هيقولك رقم أكبر بكتير: عندنا ٦٠ لـ ٢٤٠ms من غير memo. الصندوق و [[npm run dev]] شغالين بنسخة التطوير من React، وهي أبطأ. الترتيب بين التلاتة هو هو، بس **القرار خده من الـ build**.

على جهاز سريع فرق ١٠ms محدش بيحسه. على موبايل ضعيف، ١٠٠ms مع كل حرف بتتحس. والصف التالت دفع تمن المقارنة ورسم برضه. وعلى component بيترسم في أقل من ١ms، حتى memo الشغالة مش هتحس بيها.

---

## ٦. تحفظ الـ JSX نفسه

حتة واحدة في مكان واحد؟ [[useMemo]] تكفي من غير ما تلفّ الـ component:

~~~jsx
const table = useMemo(() => <Table onCall={call} />, [])
return <main>{input}{table}</main>
~~~

الـ JSX object. لو React لقت **نفس** الـ object اللي فات، مبترسمش اللي جواه. وده برضه سر [[children]] اللي شفته في «إمتى بيعيد الرسم». بس [[memo]] أريح في حاجتين: بتشتغل في كل مكان الـ component بيتستخدم فيه، وتقدر تعرضه جوه شرط أو [[map]]. إنما [[useMemo]] hook، فمينفعش تتكتب جوه [[if]] ولا بعد [[return]] بدري.

---

## الخلاصة

- memo = كل الـ props هي هي؟ اتخطّاه.
- واحدة جديدة كل رسمة بتلغيها. و state و context بيعدّوا منها.
- قيس قبلها وبعدها، في نسخة الـ build.
- للسرعة بس. باج بيختفي لما تحطها؟ الباج لسه موجود.

---

## للرجوع: memo في كل حتة؟ والتوقيع

### تلفّ كل component؟

زي [[useMemo]]: مفيش ضرر كبير، وتمنها كود أصعب. جرّب قبلها: الـ state تنزل عند اللي محتاجها، أو اللي بيلفّ ياخد [[children]] (الاتنين في «إمتى بيعيد الرسم»). وبعدها، اللي لسه تقيل وبيترسم بنفس الـ props لفّه. مش عارف مين التقيل؟ React DevTools، تاب Profiler: سجّل وإنت بتكتب، واللي خد أطول وقت ابدأ بيه. و React Compiler بتعمل زي memo لوحدها؛ ليها درس.

### [[memo(Component, arePropsEqual?)]]

- [[Component]]: أي component. مبيتغيرش، وبيرجعلك واحد جديد.
- [[arePropsEqual(old, next)]]: اختيارية. [[true]] = زي بعض، متترسمش.
- نادي [[memo]] برّه أي component. جوّاه هتعمل نوع جديد كل رسمة، والـ state اللي تحت تضيع.
- الناتج component تستخدمه مكان الأصلي، بنفس الـ props.`,
          lines: [
            R`هات التلاتة دول من React.`,
            R`الدالة ليها اسم، و memo حواليها.`,
            R`علامة تعدّ بيها الرسمات.`,
            R`من هنا لآخره شكل الصف الواحد.`,
            R`كل واحد مستني عنصر في القايمة.`,
            R`اللي بيتنادى عليه دلوقتي بخط تقيل.`,
            R`الدالة اللي جت من الأب.`,
            R`قفلة [[li]]، وهنا بينتهي الصف.`,
            R`قفلة الـ return.`,
            R`قفلة الدالة و [[memo]].`,
            R`ثابتة ومبتتغيرش، فمكانها برّه الـ component.`,
            R`الأب: هو اللي ماسك الـ state.`,
            R`رقم اللي بيتنادى عليه دلوقتي.`,
            R`كل حرف هنا رسمة للأب.`,
            R`دالة ثابتة، فمبتكسرش الـ memo.`,
            R`من هنا لآخره اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين كل اللي جواه.`,
            R`خانة ملهاش علاقة بالصفوف.`,
            R`القايمة اللي جواها كل الصفوف.`,
            R`لكل واحد مستني اعمل صف.`,
            R`كل اللي رايح: رقم ونص و boolean ودالة ثابتة.`,
            R`قفلة [[map]].`,
            R`قفلة [[ul]]، وهنا بتنتهي القايمة.`,
            R`قفلة [[main]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**مين هيترسم؟** ٦ كروت ملفوفين في [[memo]]، وكتبت حرف واحد في الملاحظة. اكتب الأسامي قبل ما تشغّل. (من قسم ٢)

~~~jsx App.jsx
// برّه الدالة
const today = new Date()

// جوّاه
const filter = useMemo(() => {
  return { note }
}, [note])
const handleSave = useCallback(
  () => {},
  [note]
)

<Card name="أ" day={today} />
<Card name="ب" day={today.getDate()} />
<Card name="ج" days={[1, 2]} />
<Card name="د" filter={filter} />
<Card name="هـ" onSave={handleSave} />
<Card name="و" icon={<i>*</i>} />
~~~`,
              done: R`كل كارت وقدامه «بيترسم» أو «بيتخطى» والسبب.`,
              sol: R`~~~react 330 اكتب حرف App.jsx
import { memo, useCallback, useMemo, useState } from 'react'

const Card = memo(function Card({ name }) {
  console.log('رسم', name)
  return <p>{name}</p>
})

const today = new Date()

export default function App() {
  const [note, setNote] = useState('')
  const filter = useMemo(() => ({ note }), [note])
  const handleSave = useCallback(() => {}, [note])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <Card name="أ" day={today} />
      <Card name="ب" day={today.getDate()} />
      <Card name="ج" days={[1, 2]} />
      <Card name="د" filter={filter} />
      <Card name="هـ" onSave={handleSave} />
      <Card name="و" icon={<i>*</i>} />
    </main>
  )
}
~~~

بيترسموا: ج، د، هـ، و.

- «أ» نفس الـ object اللي برّه. و «ب» رقم، والأرقام بتتقارن بقيمتها.
- «ج» و «و» مكتوبين جوه الـ JSX، فجداد كل رسمة.
- «د» و «هـ» محفوظين، بس على [[note]]، وهي اللي بتتغير. الحفظ شغال، ومش بينفع هنا.

**الغلطة الشائعة:** تشوف [[useMemo]] فتقول «ثابت». بص على الـ array الأول.` },
            { lvl: "تطبيق", t: R`**القايمة ملفوفة ولسه بتترسم مع كل حرف في الملاحظة، ومع كل «نادي».** خلّيها تتخطّى الاتنين، و«الكل» و«نادي» يفضلوا شغالين. [[names.js]] زي ما هو. (من قسم ٢)`,
              done: R`ولا الملاحظة ولا «نادي» بيرسموا [[List]]. و«الكل» بتجيب ٤، وكل اسم اتنادى باين.`,
              work: { react: true, h: 230, file: "App.jsx",
                start: R`import { memo, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ options, onCall }) {
  return (
    <ul>
      {firstNames(options.limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
})

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  function handleCall(name) {
    setCalled([...called, name])
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List options={{ limit: showAll ? 4 : 2 }} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}`,
                checks: [
                  { say: R`٥ حروف في الملاحظة: القايمة مبتترسمش`, run: R`const { reads } = exports('names'), n = reads.length; await type('main input', 'صيام8'); return n > 0 && $('main input').value === 'صيام8' && reads.length === n` },
                  { say: R`«الكل» رايح جاي`, run: R`const b = () => $$('main button').find(x => /الكل|أول/.test(x.textContent)); if ($$('main li').length !== 2) return false; await click(b()); if ($$('main li').length !== 4) return false; await click(b()); return $$('main li').length === 2` },
                  { say: R`نادي ٣: كلهم باينين بالترتيب`, run: R`const l = $$('main li button'); await click(l[0]); await click($$('main li button')[1]); await click($$('main li button')[0]); return text('main p').replace(/[^\u0621-\u064a]+/g, ' ').includes('سلمى كريم سلمى')` },
                  { say: R`والنداء نفسه مبيرسمهاش`, run: R`const { reads } = exports('names'), n = reads.length; await click($$('main li button')[1]); return text('main p').includes('كريم') && reads.length === n` },
                  { say: R`كل اللي رايح لـ List هو هو بعد حرف`, run: R`const p = () => made('App').find(x => x.name === 'List')?.props || {}, a = p(); await type('main input', 'صيام'); const b = p(); return Object.keys(b).every(k => Object.is(a[k], b[k]))` },
                  { say: R`نسختين من الصفحة: كل واحدة بنداءاتها`, run: R`const c = await render('App'); await click($$('main li button')[0]); await click(c.querySelectorAll('li button')[1]); const t = [...c.querySelectorAll('p')].at(-1).textContent; return t.includes('كريم') && !t.includes('سلمى')` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current ===? (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` }
                ],
                bad: [
                  { why: "نزّل الملاحظة بس: «نادي» لسه بيرسم القايمة", code: R`import { memo, useCallback, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
})

function Note() {
  const [note, setNote] = useState('')
  return <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
}

export default function App() {
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const handleCall = name => setCalled(old => [...old, name])

  return (
    <main>
      <Note />{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List limit={showAll ? 4 : 2} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}` },
                  { why: "المقارنة على limit وبس، ومعاها updater: شغالة دلوقتي وبتكدب", code: R`import { memo, useCallback, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
}, (a, b) => a.limit === b.limit)

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const handleCall = name => setCalled(old => [...old, name])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List limit={showAll ? 4 : 2} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}` },
                  { why: "آخر قايمة في ref بيتكتب وقت الرسم", code: R`import { memo, useCallback, useRef, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
})

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const latest = useRef(called)
  latest.current = called
  const handleCall = useCallback(name => {
    setCalled([...latest.current, name])
  }, [])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List limit={showAll ? 4 : 2} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}` },
                  { why: "النداءات في متغير برّه: النسختين بيشاركوها", code: R`import { memo, useCallback, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
})

const all = []

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    all.push(name)
    setCalled([...all])
  }, [])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List limit={showAll ? 4 : 2} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}` },
                  { why: "الدالة اتحلّت والـ object لأ", code: R`import { memo, useCallback, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ options, onCall }) {
  return (
    <ul>
      {firstNames(options.limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
})

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled(old => [...old, name])
  }, [])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List options={{ limit: showAll ? 4 : 2 }} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}` },
                  { why: "useCallback وعليها called: كل نداء بيرسم القايمة", code: R`import { memo, useCallback, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
})

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled([...called, name])
  }, [called])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List limit={showAll ? 4 : 2} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}` },
                  { why: "useCallback فاضية وبتقرا called: النداءات بتضيع", code: R`import { memo, useCallback, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
})

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled([...called, name])
  }, [])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List limit={showAll ? 4 : 2} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}` },
                  { why: "مقارنة بتبص على limit وبس: النداءات بتضيع", code: R`import { memo, useCallback, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
}, (a, b) => a.limit === b.limit)

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  function handleCall(name) {
    setCalled([...called, name])
  }

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List limit={showAll ? 4 : 2} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}` },
                  { why: "شال memo", code: R`import { useCallback, useState } from 'react'
import { firstNames } from './names'

function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
}

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled(old => [...old, name])
  }, [])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List limit={showAll ? 4 : 2} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}` }
                ],
                also: [R`import { memo, useCallback, useMemo, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ options, onCall }) {
  return (
    <ul>
      {firstNames(options.limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
})

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled(old => [...old, name])
  }, [])

  const options = useMemo(() => ({ limit: showAll ? 4 : 2 }), [showAll])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List options={options} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}`,
                  R`import { useMemo, useState } from 'react'
import { firstNames } from './names'

function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
}

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const list = useMemo(() => {
    return <List limit={showAll ? 4 : 2} onCall={name => setCalled(old => [...old, name])} />
  }, [showAll])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      {list}
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { memo, useCallback, useState } from 'react'
import { firstNames } from './names'

const List = memo(function List({ limit, onCall }) {
  return (
    <ul>
      {firstNames(limit).map(name => (
        <li key={name}>{name} <button onClick={() => onCall(name)}>نادي</button></li>
      ))}
    </ul>
  )
})

export default function App() {
  const [note, setNote] = useState('')
  const [showAll, setShowAll] = useState(false)
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled(old => [...old, name])
  }, [])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setShowAll(!showAll)}>{showAll ? 'أول ٢' : 'الكل'}</button>
      <List limit={showAll ? 4 : 2} onCall={handleCall} />
      <p>اتنادى: {called.join('، ')}</p>
    </main>
  )
}
//// names.js
export const reads = []
const names = ['سلمى', 'كريم', 'هبة', 'منى']

export function firstNames(limit) {
  reads.push(limit)
  console.log('القايمة بتترسم')
  return names.slice(0, limit)
}
~~~

- [[options]] كان object جديد كل رسمة. الـ component محتاج رقم، فابعت الرقم.
- [[handleCall]] بـ updater، فالـ array فاضية بصدق، والدالة ثابتة حتى بعد النداء.
- **الغلطة الأولى:** تحل واحدة وتسيب التانية. الناتج زي ما لو محلّتش حاجة.
- **الغلطة التانية:** [[[called]]] في [[useCallback]]: الملاحظة اتحلّت، وكل نداء بيرسم القايمة.
- **الغلطة التالتة:** تسكّتها بدالة مقارنة على [[limit]] بس. الزرار هيفضل شايل [[called]] القديمة. وحتى مع updater، المقارنة بتقول «مفيش جديد» والدالة جديدة: أول سطر تزوّده في [[handleCall]] هيبوّظها.
- **الغلطة الرابعة:** [[latest.current = called]] وقت الرسم. الـ ref بيتكتب في effect أو handler (درس «useRef»)، والـ updater مش محتاجه أصلًا.
- تنزيل الملاحظة في component لوحدها بيحل نصها بس: «نادي» لسه بيرسم [[App]] ومعاها القايمة.` },
            { lvl: "تطبيق", t: R`**اختيار واحد بيرسم الخمس صفوف.** خلّيه يرسم اتنين بس: اللي كان مختار، واللي اتختار. (من قسم ٢)`,
              done: R`أي اختيار: رسمتين بالظبط. والعلامة على المختار بس.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { memo, useState } from 'react'

const waiting = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'منى' },
  { id: 5, name: 'سامي' },
]

const Row = memo(function Row({ id, name, currentId, onPick }) {
  const isCurrent = id === currentId
  return (
    <li>
      <button aria-pressed={isCurrent} onClick={() => onPick(id)}>{isCurrent ? '● ' : ''}{name}</button>
    </li>
  )
})

export default function App() {
  const [currentId, setCurrentId] = useState(1)

  return (
    <ul>
      {waiting.map(p => (
        <Row key={p.id} id={p.id} name={p.name} currentId={currentId} onPick={setCurrentId} />
      ))}
    </ul>
  )
}`,
                checks: [
                  { say: R`من سلمى لمنى: رسمتين`, run: R`const n = renders('Row'), one = n / 5; await click($$('ul button')[3]); return n > 0 && renders('Row') === n + 2 * one` },
                  { say: R`ومن منى لسامي: رسمتين كمان`, run: R`const one = renders('Row') / 5; await click($$('ul button')[3]); const n = renders('Row'); await click($$('ul button')[4]); return renders('Row') === n + 2 * one` },
                  { say: R`العلامة على المختار بس`, run: R`for (const i of [2, 0, 4]) { await click($$('ul button')[i]); if ($$('ul button').map(b => b.textContent.includes('●') ? 1 : 0).join('') !== [0, 1, 2, 3, 4].map(k => k === i ? 1 : 0).join('')) return false } return true` },
                  { say: R`نفس الصف مرتين: ولا رسمة`, run: R`await click($$('ul button')[2]); const n = renders('Row'); await click($$('ul button')[2]); return renders('Row') === n && $$('ul button')[2].textContent.includes('●')` }
                ],
                bad: [
                  { why: "مقارنة بتبص على الـ id وبس: العلامة مبتتحركش", code: R`import { memo, useState } from 'react'

const waiting = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'منى' },
  { id: 5, name: 'سامي' },
]

const Row = memo(function Row({ id, name, currentId, onPick }) {
  const isCurrent = id === currentId
  return (
    <li>
      <button aria-pressed={isCurrent} onClick={() => onPick(id)}>{isCurrent ? '● ' : ''}{name}</button>
    </li>
  )
}, (a, b) => a.id === b.id)

export default function App() {
  const [currentId, setCurrentId] = useState(1)

  return (
    <ul>
      {waiting.map(p => (
        <Row key={p.id} id={p.id} name={p.name} currentId={currentId} onPick={setCurrentId} />
      ))}
    </ul>
  )
}` },
                  { why: "isCurrent صح، ودالة جديدة لكل صف", code: R`import { memo, useState } from 'react'

const waiting = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'منى' },
  { id: 5, name: 'سامي' },
]

const Row = memo(function Row({ id, name, isCurrent, onPick }) {
  return (
    <li>
      <button aria-pressed={isCurrent} onClick={() => onPick(id)}>{isCurrent ? '● ' : ''}{name}</button>
    </li>
  )
})

export default function App() {
  const [currentId, setCurrentId] = useState(1)

  return (
    <ul>
      {waiting.map(p => (
        <Row key={p.id} id={p.id} name={p.name} isCurrent={p.id === currentId} onPick={id => setCurrentId(id)} />
      ))}
    </ul>
  )
}` },
                  { why: "مقارنة بتشوف الصف الجديد بس: القديم فاضل عليه العلامة", code: R`import { memo, useState } from 'react'

const waiting = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'منى' },
  { id: 5, name: 'سامي' },
]

const Row = memo(function Row({ id, name, currentId, onPick }) {
  const isCurrent = id === currentId
  return (
    <li>
      <button aria-pressed={isCurrent} onClick={() => onPick(id)}>{isCurrent ? '● ' : ''}{name}</button>
    </li>
  )
}, (a, b) => b.currentId !== b.id)

export default function App() {
  const [currentId, setCurrentId] = useState(1)

  return (
    <ul>
      {waiting.map(p => (
        <Row key={p.id} id={p.id} name={p.name} currentId={currentId} onPick={setCurrentId} />
      ))}
    </ul>
  )
}` },
                  { why: "الـ state جوه كل صف: كذا واحد مختار", code: R`import { memo, useState } from 'react'

const waiting = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'منى' },
  { id: 5, name: 'سامي' },
]

const Row = memo(function Row({ id, name }) {
  const [isCurrent, setIsCurrent] = useState(id === 1)
  return (
    <li>
      <button aria-pressed={isCurrent} onClick={() => setIsCurrent(true)}>{isCurrent ? '● ' : ''}{name}</button>
    </li>
  )
})

export default function App() {
  const [currentId, setCurrentId] = useState(1)

  return (
    <ul>
      {waiting.map(p => (
        <Row key={p.id} id={p.id} name={p.name} isCurrent={p.id === currentId} onPick={setCurrentId} />
      ))}
    </ul>
  )
}` }
                ],
                also: [R`import { memo, useState } from 'react'

const waiting = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'منى' },
  { id: 5, name: 'سامي' },
]

const Row = memo(function Row({ id, name, currentId, onPick }) {
  const isCurrent = id === currentId
  return (
    <li>
      <button aria-pressed={isCurrent} onClick={() => onPick(id)}>{isCurrent ? '● ' : ''}{name}</button>
    </li>
  )
}, (a, b) => a.name === b.name && a.onPick === b.onPick && (a.currentId === a.id) === (b.currentId === b.id))

export default function App() {
  const [currentId, setCurrentId] = useState(1)

  return (
    <ul>
      {waiting.map(p => (
        <Row key={p.id} id={p.id} name={p.name} currentId={currentId} onPick={setCurrentId} />
      ))}
    </ul>
  )
}`,
                  R`import { memo, useCallback, useState } from 'react'

const waiting = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'منى' },
  { id: 5, name: 'سامي' },
]

const Row = memo(function Row({ id, name, isCurrent, onPick }) {
  return (
    <li>
      <button aria-pressed={isCurrent} onClick={() => onPick(id)}>{isCurrent ? '● ' : ''}{name}</button>
    </li>
  )
})

export default function App() {
  const [currentId, setCurrentId] = useState(1)

  const handlePick = useCallback(id => setCurrentId(id), [])

  return (
    <ul>
      {waiting.map(p => (
        <Row key={p.id} id={p.id} name={p.name} isCurrent={p.id === currentId} onPick={handlePick} />
      ))}
    </ul>
  )
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { memo, useState } from 'react'

const waiting = [
  { id: 1, name: 'سلمى' },
  { id: 2, name: 'كريم' },
  { id: 3, name: 'هبة' },
  { id: 4, name: 'منى' },
  { id: 5, name: 'سامي' },
]

const Row = memo(function Row({ id, name, isCurrent, onPick }) {
  return (
    <li>
      <button aria-pressed={isCurrent} onClick={() => onPick(id)}>{isCurrent ? '● ' : ''}{name}</button>
    </li>
  )
})

export default function App() {
  const [currentId, setCurrentId] = useState(1)

  return (
    <ul>
      {waiting.map(p => (
        <Row key={p.id} id={p.id} name={p.name} isCurrent={p.id === currentId} onPick={setCurrentId} />
      ))}
    </ul>
  )
}
~~~

- [[currentId]] بتتغير لكل الصفوف مع كل اختيار. [[isCurrent]] بتتغير لاتنين بس.
- [[setCurrentId]] ثابتة من React، فمش محتاجة [[useCallback]].
- **الغلطة الأولى:** تبعت الـ boolean ومعاه [[id => setCurrentId(id)]]. دالة جديدة لكل صف، والخمسة بيترسموا.
- **الغلطة التانية:** مقارنة على الـ [[id]] بس. الرسمات قلّت، والعلامة وقفت مكانها.` },
            { lvl: "تطبيق", t: R`**نداءات بتختفي، ونداء لعيادة غلط:** حد قارن [[name]] وبس عشان الملاحظة متعيدش الصفوف. صلّح النداء، والملاحظة تفضل ببلاش. (من قسم ٤)`,
              done: R`نادي الاتنين: سطرين. بدّل العيادة ونادي: الرقم الجديد. والملاحظة مبترسمش ولا صف.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { memo, useState } from 'react'

const Row = memo(function Row({ name, onCall }) {
  return <button onClick={() => onCall(name)}>نادي {name}</button>
}, (old, next) => old.name === next.name)

export default function App() {
  const [room, setRoom] = useState(1)
  const [note, setNote] = useState('')
  const [called, setCalled] = useState([])

  function handleCall(name) {
    setCalled([...called, name + ' لعيادة ' + room])
  }

  return (
    <main>
      <p>
        <button onClick={() => setRoom(room === 1 ? 2 : 1)}>عيادة {room}</button>{' '}
        <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      </p>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <ol>{called.map((text, i) => <li key={i}>{text}</li>)}</ol>
    </main>
  )
}`,
                checks: [
                  { say: R`نادي الاتنين: السطرين باينين`, run: R`const r = n => $$('main button').find(b => b.textContent.includes(n)); await click(r('سلمى')); await click(r('كريم')); return $$('main li').length === 2 && text('main ol').includes('سلمى') && text('main ol').includes('كريم')` },
                  { say: R`بدّل العيادة: النداء بالرقم الجديد`, run: R`const r = n => $$('main button').find(b => b.textContent.includes(n)); await click(r('عيادة')); await click(r('كريم')); if (!$$('main li').at(-1).textContent.includes('عيادة 2')) return false; await click(r('عيادة')); await click(r('سلمى')); return $$('main li').at(-1).textContent.includes('عيادة 1') && $$('main li').length === 2` },
                  { say: R`الملاحظة: ولا صف اترسم`, run: R`const n = renders('Row'); await type('main input', 'صيام'); return n > 0 && renders('Row') === n` },
                  { say: R`بعد نداء كمان: الملاحظة ببلاش`, run: R`await click($$('main button').find(b => b.textContent.includes('سلمى'))); const n = renders('Row'); await type('main input', 'جاف'); return $$('main li').length === 1 && renders('Row') === n` },
                  { say: R`الدالة اللي رايحة للصفين هي هي بعد حرف`, run: R`const p = () => made('App').filter(x => x.name === 'Row').map(x => x.props.onCall), a = p(); await type('main input', 'صيام'); return a.length === 2 && p().every((f, i) => f === a[i])` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current ===? (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` }
                ],
                bad: [
                  { why: "المقارنة القديمة، والقيم في ref بيتكتب وقت الرسم", code: R`import { memo, useRef, useState } from 'react'

const Row = memo(function Row({ name, onCall }) {
  return <button onClick={() => onCall(name)}>نادي {name}</button>
}, (old, next) => old.name === next.name)

export default function App() {
  const [room, setRoom] = useState(1)
  const [note, setNote] = useState('')
  const [called, setCalled] = useState([])

  const latest = useRef(room)
  latest.current = room

  function handleCall(name) {
    setCalled(old => [...old, name + ' لعيادة ' + latest.current])
  }

  return (
    <main>
      <p>
        <button onClick={() => setRoom(room === 1 ? 2 : 1)}>عيادة {room}</button>{' '}
        <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      </p>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <ol>{called.map((text, i) => <li key={i}>{text}</li>)}</ol>
    </main>
  )
}` },
                  { why: "شال المقارنة وبس: كل حرف بيرسم الصفين", code: R`import { memo, useCallback, useState } from 'react'

const Row = memo(function Row({ name, onCall }) {
  return <button onClick={() => onCall(name)}>نادي {name}</button>
})

export default function App() {
  const [room, setRoom] = useState(1)
  const [note, setNote] = useState('')
  const [called, setCalled] = useState([])

  const handleCall = name => {
    setCalled(old => [...old, name + ' لعيادة ' + room])
  }

  return (
    <main>
      <p>
        <button onClick={() => setRoom(room === 1 ? 2 : 1)}>عيادة {room}</button>{' '}
        <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      </p>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <ol>{called.map((text, i) => <li key={i}>{text}</li>)}</ol>
    </main>
  )
}` },
                  { why: "updater والمقارنة لسه ناسية الدالة: العيادة القديمة", code: R`import { memo, useCallback, useState } from 'react'

const Row = memo(function Row({ name, onCall }) {
  return <button onClick={() => onCall(name)}>نادي {name}</button>
}, (old, next) => old.name === next.name)

export default function App() {
  const [room, setRoom] = useState(1)
  const [note, setNote] = useState('')
  const [called, setCalled] = useState([])

  const handleCall = name => {
    setCalled(old => [...old, name + ' لعيادة ' + room])
  }

  return (
    <main>
      <p>
        <button onClick={() => setRoom(room === 1 ? 2 : 1)}>عيادة {room}</button>{' '}
        <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      </p>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <ol>{called.map((text, i) => <li key={i}>{text}</li>)}</ol>
    </main>
  )
}` },
                  { why: "array فاضية: العيادة القديمة", code: R`import { memo, useCallback, useState } from 'react'

const Row = memo(function Row({ name, onCall }) {
  return <button onClick={() => onCall(name)}>نادي {name}</button>
})

export default function App() {
  const [room, setRoom] = useState(1)
  const [note, setNote] = useState('')
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled(old => [...old, name + ' لعيادة ' + room])
  }, [])

  return (
    <main>
      <p>
        <button onClick={() => setRoom(room === 1 ? 2 : 1)}>عيادة {room}</button>{' '}
        <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      </p>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <ol>{called.map((text, i) => <li key={i}>{text}</li>)}</ol>
    </main>
  )
}` },
                  { why: "شال memo كلها", code: R`import { memo, useCallback, useState } from 'react'

const Row = (function Row({ name, onCall }) {
  return <button onClick={() => onCall(name)}>نادي {name}</button>
})

export default function App() {
  const [room, setRoom] = useState(1)
  const [note, setNote] = useState('')
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled(old => [...old, name + ' لعيادة ' + room])
  }, [room])

  return (
    <main>
      <p>
        <button onClick={() => setRoom(room === 1 ? 2 : 1)}>عيادة {room}</button>{' '}
        <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      </p>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <ol>{called.map((text, i) => <li key={i}>{text}</li>)}</ol>
    </main>
  )
}` }
                ],
                also: [R`import { memo, useCallback, useState } from 'react'

const Row = memo(function Row({ name, onCall }) {
  return <button onClick={() => onCall(name)}>نادي {name}</button>
}, (old, next) => old.name === next.name && old.onCall === next.onCall)

export default function App() {
  const [room, setRoom] = useState(1)
  const [note, setNote] = useState('')
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled(old => [...old, name + ' لعيادة ' + room])
  }, [room])

  return (
    <main>
      <p>
        <button onClick={() => setRoom(room === 1 ? 2 : 1)}>عيادة {room}</button>{' '}
        <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      </p>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <ol>{called.map((text, i) => <li key={i}>{text}</li>)}</ol>
    </main>
  )
}`,
                  R`import { memo, useCallback, useState } from 'react'

const Row = memo(function Row({ name, onCall }) {
  return <button onClick={() => onCall(name)}>نادي {name}</button>
})

export default function App() {
  const [room, setRoom] = useState(1)
  const [note, setNote] = useState('')
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled([...called, name + ' لعيادة ' + room])
  }, [room, called])

  return (
    <main>
      <p>
        <button onClick={() => setRoom(room === 1 ? 2 : 1)}>عيادة {room}</button>{' '}
        <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      </p>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <ol>{called.map((text, i) => <li key={i}>{text}</li>)}</ol>
    </main>
  )
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { memo, useCallback, useState } from 'react'

const Row = memo(function Row({ name, onCall }) {
  return <button onClick={() => onCall(name)}>نادي {name}</button>
})

export default function App() {
  const [room, setRoom] = useState(1)
  const [note, setNote] = useState('')
  const [called, setCalled] = useState([])

  const handleCall = useCallback(name => {
    setCalled(old => [...old, name + ' لعيادة ' + room])
  }, [room])

  return (
    <main>
      <p>
        <button onClick={() => setRoom(room === 1 ? 2 : 1)}>عيادة {room}</button>{' '}
        <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      </p>
      <Row name="سلمى" onCall={handleCall} />{' '}
      <Row name="كريم" onCall={handleCall} />
      <ol>{called.map((text, i) => <li key={i}>{text}</li>)}</ol>
    </main>
  )
}
~~~

- المقارنة اتشالت: من غيرها [[memo]] بتقارن **كل** الـ props، والدالة منهم.
- الدالة بتقرا [[room]]، فهي في الـ array. بدّلت العيادة؟ الصفين بيترسموا مرة، وده لازم: محتاجين الدالة الجديدة.
- **الغلطة الأولى:** تسيب المقارنة وتستخدم updater بس. الأسامي رجعت، ورقم العيادة لسه القديم.
- **الغلطة التانية:** تشيل المقارنة من غير [[useCallback]]. كله صح، وكل حرف بيرسم الصفين.` },
            { lvl: "تحدي", t: R`**رسم بياني بياخد array جديدة بنفس الأرقام:** [[readDay]] بترجّع نسخة كل مرة، ومش هتقدر تغيّرها. اكتب لـ [[memo]] مقارنة بإيدك. (من قسم ٤)`,
              done: R`الملاحظة مبترسمش [[Chart]]. والفترة، أو أي رقم اتغير، أو نقطة زادت أو نقصت، بترسمه.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { memo, useState } from 'react'
import { readDay } from './day'

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
})

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const points = readDay()

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}`,
                checks: [
                  { say: R`الملاحظة: الرسم البياني مبيترسمش`, run: R`const n = renders('Chart'); await type('main input', 'جرد'); return n > 0 && renders('Chart') === n` },
                  { say: R`«الفترة» بتغيّر العنوان`, run: R`await click($$('main button')[0]); return text('main p').includes('بالليل')` },
                  { say: R`آخر رقم اتغير: بيبان`, run: R`exports('day').day.points = [3, 5, 9]; await click($$('main button')[1]); const ok = $$('main p span').at(-1).textContent.includes('9'); exports('day').day.points = [3, 5, 2]; return ok` },
                  { say: R`نقطة زادت، ونقطة نقصت`, run: R`const { day } = exports('day'); day.points = [3, 5, 2, 1]; await click($$('main button')[1]); const a = $$('main p span').length; day.points = [3]; await click($$('main button')[1]); const b = $$('main p span').length; day.points = [3, 5, 2]; return a === 4 && b === 1` },
                  { say: R`رقم في النص اتغير: بيبان`, run: R`const { day } = exports('day'); day.points = [3, 9, 2]; await click($$('main button')[1]); const ok = $$('main p span')[1].textContent.includes('9'); day.points = [3, 5, 2]; return ok` },
                  { say: R`ترتيب مختلف: بيبان`, run: R`const { day } = exports('day'); day.points = [5, 3, 2]; await click($$('main button')[1]); const ok = $$('main p span')[0].textContent.includes('5'); day.points = [3, 5, 2]; return ok` }
                ],
                bad: [
                  { why: "من غير title", code: R`import { memo, useState } from 'react'
import { readDay } from './day'

function samePoints(old, next) {
  return (
    old.points.length === next.points.length &&
    old.points.every((n, i) => n === next.points[i])
  )
}

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
}, samePoints)

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const points = readDay()

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}` },
                  { why: "من غير الطول: النقطة الزيادة مبتبانش", code: R`import { memo, useState } from 'react'
import { readDay } from './day'

function samePoints(old, next) {
  return (
    old.title === next.title &&
    old.points.every((n, i) => n === next.points[i])
  )
}

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
}, samePoints)

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const points = readDay()

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}` },
                  { why: "الطول بس", code: R`import { memo, useState } from 'react'
import { readDay } from './day'

function samePoints(old, next) {
  return (
    old.title === next.title &&
    old.points.length === next.points.length
  )
}

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
}, samePoints)

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const points = readDay()

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}` },
                  { why: "الطول وأول وآخر نقطة: النص مبيبانش", code: R`import { memo, useState } from 'react'
import { readDay } from './day'

function samePoints(old, next) {
  return (
    old.title === next.title &&
    old.points.length === next.points.length &&
    old.points[0] === next.points[0] &&
    old.points.at(-1) === next.points.at(-1)
  )
}

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
}, samePoints)

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const points = readDay()

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}` },
                  { why: "مقلوبة: true معناها «اتغير»", code: R`import { memo, useState } from 'react'
import { readDay } from './day'

function samePoints(old, next) {
  return (
    old.title === next.title &&
    old.points.length === next.points.length &&
    old.points.every((n, i) => n === next.points[i])
  )
}

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
}, (old, next) => !samePoints(old, next))

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const points = readDay()

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}` },
                  { why: "مقارنة المجموع: الترتيب بيضيع", code: R`import { memo, useState } from 'react'
import { readDay } from './day'

function samePoints(old, next) {
  return (
    old.title === next.title &&
    old.points.length === next.points.length &&
    old.points.reduce((a, b) => a + b) === next.points.reduce((a, b) => a + b)
  )
}

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
}, samePoints)

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const points = readDay()

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}` }
                ],
                also: [R`import { memo, useState } from 'react'
import { readDay } from './day'

function samePoints(old, next) {
  return (
    old.title === next.title &&
    old.points.join() === next.points.join()
  )
}

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
}, samePoints)

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const points = readDay()

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}`,
                  R`import { memo, useMemo, useState } from 'react'
import { readDay } from './day'

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
})

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const fresh = readDay()
  const key = fresh.join()
  const points = useMemo(() => key.split(',').map(Number), [key])

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { memo, useState } from 'react'
import { readDay } from './day'

function samePoints(old, next) {
  return (
    old.title === next.title &&
    old.points.length === next.points.length &&
    old.points.every((n, i) => n === next.points[i])
  )
}

const Chart = memo(function Chart({ title, points }) {
  return <p>{title}: {points.map((n, i) => <span key={i}>{'▮'.repeat(n)} {n} </span>)}</p>
}, samePoints)

export default function App() {
  const [note, setNote] = useState('')
  const [title, setTitle] = useState('الصبح')
  const [, refresh] = useState(0)
  const points = readDay()

  return (
    <main>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>{' '}
      <button onClick={() => setTitle(title === 'الصبح' ? 'بالليل' : 'الصبح')}>الفترة</button>{' '}
      <button onClick={() => refresh(n => n + 1)}>حدّث</button>
      <Chart title={title} points={points} />
    </main>
  )
}
//// day.js
export const day = { points: [3, 5, 2] }

export function readDay() {
  return [...day.points]
}
~~~

- [[title]] الأول، وبعدها الطول، وبعدها الأرقام واحد واحد. الأرخص الأول.
- **ليه الطول؟** [[every]] بتلفّ على القديمة بس. نقطة زادت في الجديدة مش هتتشاف.
- **الغلطة الشائعة:** الدالة مقلوبة. هنا [[true]] معناها «زي بعض، متترسمش».
- **وغلطة أهدى:** تقارن الطول وأول وآخر نقطة عشان أسرع. رقم في النص يتغير، والرسم واقف على القديم.
- متنفعش مع آلاف النقط من غير قياس. ولو [[readDay]] في إيدك، خلّيها ترجّع نفس الـ array لما مفيش جديد، وامسح المقارنة.` },
            { lvl: "تحدي", t: R`**memo على جدول صغير:** في صندوق قسم ٥ غيّر [[length: 2000]] لـ [[length: 20]]، واكتب ١٠ حروف في كل شكل من التلاتة. اكتب الأرقام، وقرر: الجدول ده يستاهل؟ (من قسم ٥)`,
              done: R`٣ أرقام من جهازك، وقرار، وسبب من جملة.`,
              sol: R`~~~jsx Table.jsx
const bookings = Array.from({ length: 20 }, (_, i) => ({ id: i + 1, name: names[i % 3], time: 8 + (i % 12) + ':30' }))
~~~

اللي طلع عندنا في كل حرف، في نسخة الـ build:

| | سرعة الجهاز | مبطّأ ٤ مرات |
|---|---|---|
| من غير memo | ٠٫٤ لـ ١٫١ms | ١٫٤ لـ ٤٫٤ms |
| memo | ٠٫١ لـ ٠٫٥ms | ١ لـ ٣ms |
| memo ودالة جديدة | ٠٫٣ لـ ٠٫٦ms | ٠٫٤ لـ ١٠ms |

لو قست في الصندوق أو [[npm run dev]]، هتلاقي أرقام أكبر: دي نسخة التطوير.

- **القرار: سيبه من غير memo.** ١ms محدش بيحس بيها، والشاشة بترسم فريم كل ١٦ms تقريبًا. وعلى المبطّأ الفرق بين الصفوف ضاع وسط الهزة.
- المكسب بيكبر مع عدد الصفوف: ٢٠٠٠ صف كانوا ٧ لـ ٢٥ms، ومبطّأين لحد ١٤٥ms.
- **الغلطة الشائعة:** تلفّ عشان «memo أسرع». أسرع في حاجة مكانتش بطيئة، ومع أول [[() =>]] في الـ props رجعت لنفس الرقم وفضل الكود الزيادة.` }
          ],
          sol: R`اتنين: سلمى (بقت مش متنادية) وهبة. ومع [[isCurrent={currentId}]] كل الصفوف خدت رقم جديد فالتلاتة اترسموا. وكمان كلهم بقوا بخط تقيل، لأن أي رقم غير صفر truthy.`,
          ref: [{ t: "React: memo", url: "https://react.dev/reference/react/memo" }, { t: "React: useMemo, memoizing individual JSX nodes", url: "https://react.dev/reference/react/useMemo#memoizing-individual-jsx-nodes" }]
        },
        {
          cmd: "You Might Not Need an Effect",
          title: "effect تمسحه، وتكسب رسمة وباج",
          learn: R`تبص على أي effect وتقول: يتحسب وقت الرسم، ولا مكانه الدوسة، ولا يفضل effect. وتنقله من غير ما الصفحة تتغير.`,
          out: R`نداء بيعمل رسمة واحدة بدل ٣، ودفعة مبتتبعتش مرتين.`,
          pre: [{ to: "react/useEffect", why: R`إمتى الـ effect في مكانه` }, { to: "react/derived state", why: R`القيمة اللي بتتحسب مبتتخزنش` }, { to: "react/reconciliation", why: R`key بتصفّر الـ state` }],
          desc: R`الـ effect شغلته يوصّل الشاشة بحاجة برّه React. لو كل اللي بيعمله إنه يغيّر state، أو يرد على دوسة، فهو رسمة زيادة ومكان جديد للباجات. القيمة تتحسب وقت الرسم، والرد على الدوسة مكانه الـ handler.`,
          example: R`import { useState } from 'react'

const hours = [{ at: '10:00', left: 2 }, { at: '11:00', left: 0 }]

export default function Booking() {
  const [hour, setHour] = useState(hours[0])
  const [count, setCount] = useState(1)
  const total = count * 300
  const canBook = hour.left >= count

  function book() {
    console.log('POST', hour.at, count)
  }

  function handleBookAndPay() {
    book()
    console.log('صفحة الدفع', total)
  }

  return (
    <main>
      {hours.map(h => <button key={h.at} onClick={() => setHour(h)}>{h.at}</button>)}
      <button onClick={() => setCount(count + 1)}>زوّد فرد</button>
      <p>{hour.at}، {count} فرد، {total} جنيه</p>
      <button disabled={!canBook} onClick={book}>احجز</button>
      <button disabled={!canBook} onClick={handleBookAndPay}>احجز وادفع</button>
    </main>
  )
}`,
          try: R`عدّ الـ effects اللي في المثال. وبعدها قول: لو كنت كاتب [[total]] و [[canBook]] بـ state و effect لكل واحدة، دوسة «زوّد فرد» كانت هترسم كام مرة؟`,
          flag: "script",
          deep: {
            why: R`كل effect زيادة خطوة مستخبية: بتغيّر حاجة هنا، فحاجة تتغير هناك بعد الرسمة. الكود بيبقى صعب تتبعه، والشاشة بتعدّي على أرقام غلط.`,
            how: R`React بتنادي الـ component، وتعدّل الصفحة، وبعدها بس تشغّل الـ effect. لو الـ effect فيه [[set]]، اللفة كلها بتتعاد من الأول: رسمة، وتعديل، و effects تاني. فكل effect بيظبط state بيزوّد رسمة، وقبلها شاشة برقم قديم. قيمة محسوبة وقت الرسم، أو كل الـ [[set]] في دالة الدوسة، بيخلصوا في لفة واحدة.`,
            when: R`قبل أي effect تكتبه، وأول ما تفتح component قديم فيه أربعة أو خمسة.`,
            mistakes: R`سلسلة effects (قسم ٢). ودفعة في effect (قسم ٣). و [[onChange]] من effect (قسم ٥).`
          },
          teach: R`## المشكلة: دوسة واحدة، ٣ رسمات

النداء: لو الشخص مجاش ٣ مرات، نعدّيه. وآخر واحد؟ خلصنا. دوس «مجاش» ٩ مرات، وبص على آخر دوسة في الـ Console:

~~~react 200 App.jsx
import { useEffect, useState } from 'react'

const names = ['سلمى', 'كريم', 'هبة']

export default function App() {
  const [index, setIndex] = useState(0)
  const [misses, setMisses] = useState(0)
  const [isDone, setIsDone] = useState(false)
  console.log('رسمة:', names[index], '| مجاش', misses, '|', isDone ? 'خلصنا' : 'شغالين')

  useEffect(() => {
    if (misses < 3) return
    setIndex(index + 1)
    setMisses(0)
  }, [misses, index])

  useEffect(() => {
    if (index === names.length) setIsDone(true)
  }, [index])

  if (isDone) return <h3>خلصنا النهارده</h3>
  return (
    <main>
      <h3>الدور على {names[index]}</h3>
      <p>مجاش {misses} من 3</p>
      <button onClick={() => setMisses(misses + 1)}>مجاش</button>
    </main>
  )
}
~~~

~~~text آخر دوسة
رسمة: هبة | مجاش 3 | شغالين
رسمة: undefined | مجاش 0 | شغالين
رسمة: undefined | مجاش 0 | خلصنا
~~~

٣ رسمات، والاتنين الأولانيين غلط: «الدور على undefined» اترسمت فعلًا. ومفيش سيرفر ولا timer في الصفحة كلها. السؤال اللي بيفرز أي effect: **فيه حاجة برّه React؟** لأ؟ غالبًا تمسحه.

---

## ١. قيمة بتتحسب؟ احسبها

[[isDone]] معروفة من [[index]]، فهي مش state:

~~~jsx
const isDone = index === names.length
~~~

ده كلام «derived state». ولو الحساب تقيل، [[useMemo]]، مش effect.

### الـ lint بيمسكها

قاعدة [[set-state-in-effect]] شغالة من الأول في الـ recommended. على الـ effect التاني:

~~~text ESLint
Error: Calling setState synchronously within an effect can trigger cascading renders
~~~

بتزعق لأي [[set]] بيتنفّذ **على طول** في الـ effect، حتى [[setLoading(true)]] قبل [[fetch]]. ومبتزعقش لو الـ [[set]] مكتوب جوه [[.then]] أو [[setTimeout]] في الـ effect نفسه، ولا لو القيمة اتقاست من [[ref.current]] (درس «useLayoutEffect»). دالة [[async]] برّه الـ effect وهو بيناديها؟ هتزعق حتى لو الـ [[set]] بعد [[await]].

---

## ٢. سلسلة effects بقت دالة واحدة

[[index]] و [[misses]] مش محسوبين من بعض. بس وقت الدوسة إنت عارف كل حاجة، فاعمل الخطوتين هناك:

~~~jsx
function handleMiss() {
  if (misses < 2) {
    setMisses(misses + 1)
    return
  }
  setIndex(index + 1)
  setMisses(0)
}
~~~

امسح الـ effects الاتنين، واكتب [[isDone]] المحسوبة، ووصّل [[handleMiss]] بالزرار. ٩ دوسات بـ ٩ رسمات، ولا واحدة غلط. وفيه مكسب تاني: لو زوّدت زرار «رجوع» بيغيّر [[index]]، مفيش effect هيصحى ويلخبط حاجة.

السلسلة ليها مكان واحد: كل خطوة بتجيب بيانات من السيرفر على حسب اللي قبلها، زي محافظة وبعدها فرع. هناك فيه حاجة برّه React.

---

## ٣. حصلت عشان دوسة؟ مكانها الـ handler

### الدفع مش effect

دوس «ادفع»، وبعدها «رجوع»، و«ادفع» تاني. كام POST؟

~~~react 170 strict App.jsx
import { useEffect, useState } from 'react'

function Paid({ onBack }) {
  useEffect(() => {
    console.log('POST /payments 300')
  }, [])

  return <p>اتدفع. <button onClick={onBack}>رجوع</button></p>
}

export default function App() {
  const [isPaid, setIsPaid] = useState(false)

  if (isPaid) return <Paid onBack={() => setIsPaid(false)} />
  return <button onClick={() => setIsPaid(true)}>ادفع 300</button>
}
~~~

٤. الـ effect بيقول «الصفحة ظهرت»، والصفحة بتظهر مع رجوع أو فتح من جديد، ومرتين في التطوير. والدفع سببه حاجة واحدة: الدوسة.

~~~jsx
function handlePay() {
  console.log('POST /payments 300')
  setIsPaid(true)
}
~~~

واللي سببه فعلًا إن الصفحة ظهرت، زي تسجيل زيارة، يفضل effect.

ونتايج بتتجاب من السيرفر مع كلمة البحث؟ effect برضه، مع إن حد كتب. الكلمة ممكن تيجي من الرابط أو زرار «رجوع» من غير ولا حرف، والنتايج لازم تطابق **الكلمة المعروضة**، مش الكتابة.

### زرارين ونفس الشغل

«احجز» و«احجز وادفع» الاتنين بيطلّعوا رسالة «اتحجز». متراقبش [[isBooked]] بـ effect: لو الحجز محفوظ، الرسالة هتطلع مع كل فتحة للصفحة. اكتب دالة والاتنين ينادوها:

~~~jsx
function book() {
  setIsBooked(true)
  showToast('اتحجز')
}

// زرار «احجز وادفع»
function bookAndPay() {
  book()
  openPayment()
}
~~~

---

## ٤. state لازم تتصفّر مع prop

- **كلها؟** [[<Notes key={patientId} />]]. شخص تاني يعني component تاني، زي ما شفت في «reconciliation». الـ effect اللي بيعمل [[setText('')]] بيرسم كلام سلمى عند كريم لحظة. وخد بالك: [[key]] بيرمي **كل** اللي جواه. طلب لسه في السكة هيكمّل، بس محدش هيقول للمستخدم إنه وقع. حاجة لازم تفضل؟ ارفعها للأب.
- **حتة منها؟** خزّن الأقل واحسب الباقي. القايمة اتغيرت والمختار مبقاش فيها؟ خزّن الرقم، والسطر ده بيصفّره لوحده:

~~~jsx
const selected = bookings.find(b => b.id === selectedId) ?? null
~~~

---

## ٥. الأب لازم يعرف

### في نفس الدوسة، مش بعدها

~~~jsx
// ✗ الابن اترسم، وبعدها الأب، وبعدها الابن تاني
useEffect(() => {
  onChange(isOn)
}, [isOn, onChange])

// ✓ الاتنين في رسمة واحدة
function handleToggle() {
  setIsOn(!isOn)
  onChange(!isOn)
}
~~~

والأبسط إن الـ state تطلع عند الأب خالص («lifting state up»).

### الابن جاب البيانات وبيبعتها لفوق

ابن بيعمل [[fetch]] وبعدها [[onLoaded(data)]] في effect؟ لما رقم يطلع غلط، هتدوّر مين غيّره في كل الأولاد. خلّي الأب يجيبها، ويبعتها لتحت prop.

---

## ٦. مرة واحدة للبرنامج كله

حاجة بتتقرا أول ما البرنامج يفتح، زي إعدادات الجهاز:

~~~react 130 strict App.jsx
import { useEffect, useState } from 'react'

let didInit = false

export default function App() {
  const [branch, setBranch] = useState('...')

  useEffect(() => {
    if (didInit) return
    didInit = true
    console.log('بيقرا الإعدادات')
    setTimeout(() => setBranch('النخيل'), 300)
  }, [])

  return <h3>فرع {branch}</h3>
}
~~~

امسح سطر [[if]]: مرتين. درس «useEffect» قالك متسكّتهاش بـ ref، وده لسه صح: هناك كنا بنفتح خط لازم يتقفل، وكل ظهور محتاج خطه. هنا مفيش حاجة تتقفل، والمطلوب مرة لكل **تحميل للصفحة**، مش لكل ظهور. فالعلامة برّه الـ component، ومكانها [[App]] بس.

لو مش محتاج [[set]]، اكتبها في أول [[main.jsx]] من غير effect أصلًا.

---

## الخلاصة

- مفيش حاجة برّه React؟ جرّب تمسح الـ effect.
- قيمة: وقت الرسم. دوسة: الـ handler. تصفير: [[key]].
- اللي فاضل فعلًا effect، وعايز cleanup.

---

## للرجوع: عندي effect بيعمل كذا

| الـ effect بيعمل | مكانه |
|---|---|
| يفلتر أو يجمع state | وقت الرسم، أو [[useMemo]] |
| يبعت حجز أو دفع أو رسالة | الـ handler |
| يصفّر الـ state | [[key]] |
| ينادي [[onChange]] | الـ handler اللي غيّر |
| يغيّر [[document.title]] | من React 19: [[<title>]] في الـ JSX، في درس «title و meta» |
| يتابع قيمة عايشة برّه React | [[useSyncExternalStore]]، تحت |
| يجيب بيانات للي معروض: صفحة، أو كلمة بحث | effect بـ cleanup («race condition»)، أو مكتبة بيانات |
| timer، خط سيرفر، listener على [[window]] | effect |

### قيمة عايشة برّه React

الجهاز متصل بالنت ولا لأ؟ المتصفح هو اللي عارف، وبيقول لما تتغير. بدل [[useState]] و effect بيسمع وينسخ:

~~~jsx
import { useSyncExternalStore } from 'react'

function listen(onChange) {
  window.addEventListener('online', onChange)
  window.addEventListener('offline', onChange)
  return () => {
    window.removeEventListener('online', onChange)
    window.removeEventListener('offline', onChange)
  }
}

// في الصفحة نفسها
const isOnline = useSyncExternalStore(listen, () => navigator.onLine)
~~~

الأولى بتسمع وترجّع cleanup، والتانية بتقرا القيمة دلوقتي. ليها درس باسمها: «useSyncExternalStore».`,
          lines: [
            R`هات [[useState]] بس: مفيش [[useEffect]] هنا.`,
            R`مواعيد، والفاضل في كل واحد.`,
            R`صفحة الحجز: مواعيد وعدد وزرارين.`,
            R`الميعاد اللي المستخدم اختاره، والبداية أول واحد.`,
            R`عدد الأفراد اللي جايين مع بعض.`,
            R`محسوبة وقت الرسم من العدد، مش state.`,
            R`وكمان دي محسوبة من قيمتين موجودين.`,
            R`الشغل المشترك بين الزرارين.`,
            R`الطلب سببه دوسة، فمكانه دالة الدوسة.`,
            R`قفلة الدالة.`,
            R`دالة الزرار التاني: احجز وادفع.`,
            R`بينادي نفس الدالة بدل ما يكرر كلامها.`,
            R`وبعدها الخطوة اللي تخصه هو لوحده.`,
            R`قفلة الدالة.`,
            R`من هنا لآخره اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين كل اللي جواه.`,
            R`لكل ميعاد زرار بيختاره لما تدوسه.`,
            R`رسمة واحدة، وكل الأرقام معاها.`,
            R`كله من نفس الرسمة.`,
            R`بيقفل لوحده لما العدد يعدّي الفاضل.`,
            R`ونفس شرط القفل على الزرار التاني.`,
            R`قفلة [[main]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**effect ولا لأ؟** ٨ أشغال في برنامج عيادة. اكتب قدام كل واحد مكانه: وقت الرسم، ولا handler، ولا [[key]]، ولا effect. (من قسم ١ لـ ٦)

1. عدد اللي لسه مستنيين.
2. SMS بعد ما حد يدوس «نادي».
3. خط مفتوح مع سيرفر الصالة طول ما الشاشة ظاهرة.
4. قايمة ٥٠ ألف حجز بعد الفلترة.
5. خانة الملاحظة تفضى لما تفتح شخص تاني.
6. تسجيل إن صفحة التقرير اتفتحت.
7. الأب يعرف إن المفتاح اتقلب.
8. الزرار يتقفل لو الاسم فاضي.`,
              done: R`٨ إجابات، ومع كل واحدة السبب في كلمتين.`,
              sol: R`| | المكان | السبب |
|---|---|---|
| 1 | وقت الرسم | بيتحسب من القايمة |
| 2 | handler | سببه الدوسة |
| 3 | effect | برّه React، وسببه إن الشاشة ظاهرة |
| 4 | وقت الرسم، ولو قسته تقيل [[useMemo]] | لسه حساب |
| 5 | [[key]] | component جديد لشخص جديد |
| 6 | effect | سببه إن الصفحة ظهرت، ومحدش داس |
| 7 | handler | نفس الدوسة اللي قلبت المفتاح |
| 8 | وقت الرسم | [[disabled={name === '']}]] |

**الغلطة الشائعة:** ٢ و ٦ شبه بعض: الاتنين بيبعتوا لسيرفر. اللي بيفرّقهم السبب، مش الشغل نفسه.` },
            { lvl: "تطبيق", t: R`**كارت أختام بـ effectين:** كل ٥ زيارات هدية، وبعد هديتين «عميل مميز». الزيارة الخامسة بترسم ٣ مرات. امسح الـ effects الاتنين. (من قسم ١ و ٢)`,
              done: R`كل زيارة رسمة واحدة، ومفيش لحظة «5 من 5».`,
              work: { react: true, h: 230, file: "Card.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'

export default function Card({ size = 5 }) {
  const [stamps, setStamps] = useState(0)
  const [gifts, setGifts] = useState(0)
  const [isVip, setIsVip] = useState(false)

  useEffect(() => {
    if (stamps < size) return
    setStamps(0)
    setGifts(gifts + 1)
  }, [stamps, gifts, size])

  useEffect(() => {
    if (gifts >= 2) setIsVip(true)
  }, [gifts])

  return (
    <main>
      <h3>{isVip ? 'عميل مميز' : 'عميل'}</h3>
      <p>أختام {stamps} من {size}</p>
      <p>هدايا {gifts}</p>
      <button onClick={() => setStamps(stamps + 1)}>زيارة</button>
    </main>
  )
}`,
                checks: [
                  { say: R`٥ زيارات: 0 أختام، وهدية`, run: R`for (let i = 0; i < 5; i++) await click('main button'); return $$('main p')[0].textContent.includes('أختام 0') && $$('main p')[1].textContent.includes('هدايا 1')` },
                  { say: R`كل زيارة من الخمسة رسمة واحدة`, run: R`const n = renders('Card'); for (let i = 0; i < 5; i++) await click('main button'); return n > 0 && renders('Card') === n + 5` },
                  { say: R`٩ زيارات: لسه عميل. العاشرة: مميز`, run: R`for (let i = 0; i < 9; i++) await click('main button'); if (text('main h3').trim() !== 'عميل') return false; await click('main button'); return text('main h3').includes('مميز') && $$('main p')[1].textContent.includes('هدايا 2')` },
                  { say: R`كارت بـ ٣ أختام: الهدية بعد ٣`, run: R`const c = await render('Card', { size: 3 }), b = c.querySelector('button'); await click(b); await click(b); const mid = c.textContent; await click(b); return mid.includes('أختام 2') && c.textContent.includes('أختام 0') && c.textContent.includes('هدايا 1')` }
                ],
                bad: [
                  { why: "effect واحد بدل اتنين", code: R`import { useEffect, useState } from 'react'

export default function Card({ size = 5 }) {
  const [stamps, setStamps] = useState(0)
  const [gifts, setGifts] = useState(0)
  const isVip = gifts >= 2

  function handleVisit() {
    setStamps(stamps + 1)
  }

  useEffect(() => {
    if (stamps < size) return
    setStamps(0)
    setGifts(gifts + 1)
  }, [stamps, gifts, size])

  return (
    <main>
      <h3>{isVip ? 'عميل مميز' : 'عميل'}</h3>
      <p>أختام {stamps} من {size}</p>
      <p>هدايا {gifts}</p>
      <button onClick={handleVisit}>زيارة</button>
    </main>
  )
}` },
                  { why: "بيقارن القديمة: الهدية بعد ٦", code: R`import { useState } from 'react'

export default function Card({ size = 5 }) {
  const [stamps, setStamps] = useState(0)
  const [gifts, setGifts] = useState(0)
  const isVip = gifts >= 2

  function handleVisit() {
    if (stamps < size) {
      setStamps(stamps + 1)
      return
    }
    setStamps(0)
    setGifts(gifts + 1)
  }

  return (
    <main>
      <h3>{isVip ? 'عميل مميز' : 'عميل'}</h3>
      <p>أختام {stamps} من {size}</p>
      <p>هدايا {gifts}</p>
      <button onClick={handleVisit}>زيارة</button>
    </main>
  )
}` },
                  { why: "isVip state بيقرا gifts القديمة: متأخرة هدية", code: R`import { useState } from 'react'

export default function Card({ size = 5 }) {
  const [stamps, setStamps] = useState(0)
  const [gifts, setGifts] = useState(0)
  const [isVip, setIsVip] = useState(false)

  function handleVisit() {
    if (stamps + 1 < size) {
      setStamps(stamps + 1)
      return
    }
    setStamps(0)
    setGifts(gifts + 1)
    if (gifts >= 2) setIsVip(true)
  }

  return (
    <main>
      <h3>{isVip ? 'عميل مميز' : 'عميل'}</h3>
      <p>أختام {stamps} من {size}</p>
      <p>هدايا {gifts}</p>
      <button onClick={handleVisit}>زيارة</button>
    </main>
  )
}` },
                  { why: "الهدية جوه الـ updater بتاع الأختام: هديتين في StrictMode", code: R`import { useState } from 'react'

export default function Card({ size = 5 }) {
  const [stamps, setStamps] = useState(0)
  const [gifts, setGifts] = useState(0)
  const isVip = gifts >= 2

  function handleVisit() {
    setStamps(old => {
      if (old + 1 < size) return old + 1
      setGifts(g => g + 1)
      return 0
    })
  }

  return (
    <main>
      <h3>{isVip ? 'عميل مميز' : 'عميل'}</h3>
      <p>أختام {stamps} من {size}</p>
      <p>هدايا {gifts}</p>
      <button onClick={handleVisit}>زيارة</button>
    </main>
  )
}` },
                  { why: "الـ 5 مكتوبة بالإيد", code: R`import { useState } from 'react'

export default function Card({ size = 5 }) {
  const [stamps, setStamps] = useState(0)
  const [gifts, setGifts] = useState(0)
  const isVip = gifts >= 2

  function handleVisit() {
    if (stamps + 1 < 5) {
      setStamps(stamps + 1)
      return
    }
    setStamps(0)
    setGifts(gifts + 1)
  }

  return (
    <main>
      <h3>{isVip ? 'عميل مميز' : 'عميل'}</h3>
      <p>أختام {stamps} من {size}</p>
      <p>هدايا {gifts}</p>
      <button onClick={handleVisit}>زيارة</button>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export default function Card({ size = 5 }) {
  const [visits, setVisits] = useState(0)
  const stamps = visits % size
  const gifts = Math.floor(visits / size)
  const isVip = gifts >= 2

  function handleVisit() {
    setVisits(visits + 1)
  }

  return (
    <main>
      <h3>{isVip ? 'عميل مميز' : 'عميل'}</h3>
      <p>أختام {stamps} من {size}</p>
      <p>هدايا {gifts}</p>
      <button onClick={handleVisit}>زيارة</button>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export default function Card({ size = 5 }) {
  const [stamps, setStamps] = useState(0)
  const [gifts, setGifts] = useState(0)
  const isVip = gifts >= 2

  function handleVisit() {
    const next = stamps + 1
    if (next === size) {
      setGifts(g => g + 1)
      setStamps(0)
    } else {
      setStamps(next)
    }
  }

  return (
    <main>
      <h3>{isVip ? 'عميل مميز' : 'عميل'}</h3>
      <p>أختام {stamps} من {size}</p>
      <p>هدايا {gifts}</p>
      <button onClick={handleVisit}>زيارة</button>
    </main>
  )
}`]
              },
              sol: R`~~~react 230 الحل Card.jsx
import { useState } from 'react'

export default function Card({ size = 5 }) {
  const [stamps, setStamps] = useState(0)
  const [gifts, setGifts] = useState(0)
  const isVip = gifts >= 2

  function handleVisit() {
    if (stamps + 1 < size) {
      setStamps(stamps + 1)
      return
    }
    setStamps(0)
    setGifts(gifts + 1)
  }

  return (
    <main>
      <h3>{isVip ? 'عميل مميز' : 'عميل'}</h3>
      <p>أختام {stamps} من {size}</p>
      <p>هدايا {gifts}</p>
      <button onClick={handleVisit}>زيارة</button>
    </main>
  )
}
~~~

- وقت الدوسة إنت عارف إن دي الخامسة، فاعمل الخطوتين سوا. React بتجمعهم في رسمة واحدة.
- [[isVip]] بتتحسب من [[gifts]].
- **الغلطة الأولى:** [[if (stamps < size)]] في الـ handler. [[stamps]] هناك لسه القديمة، فالخامسة اسمها [[stamps + 1]].
- **الغلطة التانية:** [[isVip]] state وبتتغير في الـ handler بقراية [[gifts]] القديمة: العميل بيستنى هدية زيادة.
- **الغلطة التالتة:** [[setGifts]] جوه الـ updater بتاع [[setStamps]]. الـ updater حساب بس، و [[<StrictMode>]] بينفّذه مرتين: هديتين لخمس زيارات.
- وفيه حل أقصر: عدّ الزيارات بس، والأختام والهدايا بيتحسبوا منها.` },
            { lvl: "تطبيق", t: R`**رسالة «اتحجز» مع كل فتحة للصفحة، وحجز بيتبعت من غير دوسة.** الـ effect بيراقب [[isBooked]]. رجّع كل حاجة لمكانها، والزرارين يشتركوا في نفس الشغل. (من قسم ٣)`,
              done: R`الصفحة بتفتح من غير POST ولا رسالة. وتغيير الساعة لوحده مبيبعتش.`,
              work: { react: true, h: 190, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { post, saved, showToast } from './server'

export default function App() {
  const [hour, setHour] = useState('10:00')
  const [isBooked, setIsBooked] = useState(saved.isBooked)
  const [isPaying, setIsPaying] = useState(false)

  useEffect(() => {
    if (!isBooked) return
    post(hour)
    showToast('اتحجز ' + hour)
  }, [isBooked, hour])

  return (
    <main>
      <p>{isBooked ? 'عندك حجز' : 'مفيش حجز'}{isPaying && '، صفحة الدفع'}</p>
      <select aria-label="الساعة" value={hour} onChange={e => setHour(e.target.value)}>
        <option>10:00</option>
        <option>11:00</option>
      </select>{' '}
      <button onClick={() => setIsBooked(true)}>احجز</button>{' '}
      <button onClick={() => { setIsBooked(true); setIsPaying(true) }}>احجز وادفع</button>
    </main>
  )
}
//// server.js
export const sent = []
export const toasts = []
export const saved = { isBooked: true }

export function post(hour) {
  sent.push(hour)
  console.log('POST حجز', hour)
}

export function showToast(text) {
  toasts.push(text)
  console.log('رسالة:', text)
}`,
                checks: [
                  { say: R`الصفحة فتحت وفيها حجز قديم: ولا POST ولا رسالة`, run: R`const { sent, toasts } = exports('server'); return text('main p').includes('عندك حجز') && sent.length === 0 && toasts.length === 0` },
                  { say: R`«احجز»: طلب واحد ورسالة واحدة`, run: R`const { sent, toasts } = exports('server'); sent.length = toasts.length = 0; await click($$('main button')[0]); return sent.join() === '10:00' && toasts.length === 1` },
                  { say: R`غيّر الساعة: ولا طلب. وبعدها «احجز»: بالساعة الجديدة`, run: R`const { sent, toasts } = exports('server'); await click($$('main button')[0]); sent.length = toasts.length = 0; const s = $('main select'); await type(s, '11:00'); if (sent.length) return false; await click($$('main button')[0]); return sent.join() === '11:00'` },
                  { say: R`الطلب والرسالة في نفس الدوسة`, run: R`const { sent, toasts } = exports('server'); sent.length = toasts.length = 0; $$('main button')[0].click(); return sent.length === 1 && toasts.length === 1` },
                  { say: R`«احجز وادفع»: طلب ورسالة وصفحة الدفع`, run: R`const { sent, toasts } = exports('server'); sent.length = toasts.length = 0; await click($$('main button')[1]); return sent.length === 1 && toasts.length === 1 && text('main p').includes('الدفع')` }
                ],
                bad: [
                  { why: "ref بيفوّت أول مرة: الساعة لسه بتبعت", code: R`import { useEffect, useRef, useState } from 'react'
import { post, saved, showToast } from './server'

export default function App() {
  const [hour, setHour] = useState('10:00')
  const [isBooked, setIsBooked] = useState(saved.isBooked)
  const [isPaying, setIsPaying] = useState(false)

  const isFirst = useRef(true)
  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    if (!isBooked) return
    post(hour)
    showToast('اتحجز ' + hour)
  }, [isBooked, hour])

  function book() {
    setIsBooked(true)
  }

  function handleBookAndPay() {
    book()
    setIsPaying(true)
  }

  return (
    <main>
      <p>{isBooked ? 'عندك حجز' : 'مفيش حجز'}{isPaying && '، صفحة الدفع'}</p>
      <select aria-label="الساعة" value={hour} onChange={e => setHour(e.target.value)}>
        <option>10:00</option>
        <option>11:00</option>
      </select>{' '}
      <button onClick={book}>احجز</button>{' '}
      <button onClick={handleBookAndPay}>احجز وادفع</button>
    </main>
  )
}
//// server.js
export const sent = []
export const toasts = []
export const saved = { isBooked: true }

export function post(hour) {
  sent.push(hour)
  console.log('POST حجز', hour)
}

export function showToast(text) {
  toasts.push(text)
  console.log('رسالة:', text)
}` },
                  { why: "عدّاد في state، و effect بيراقبه", code: R`import { useEffect, useState } from 'react'
import { post, saved, showToast } from './server'

export default function App() {
  const [hour, setHour] = useState('10:00')
  const [isBooked, setIsBooked] = useState(saved.isBooked)
  const [isPaying, setIsPaying] = useState(false)

  const [presses, setPresses] = useState(0)
  useEffect(() => {
    if (presses === 0) return
    post(hour)
    showToast('اتحجز ' + hour)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presses])

  function book() {
    setIsBooked(true)
    setPresses(presses + 1)
  }

  function handleBookAndPay() {
    book()
    setIsPaying(true)
  }

  return (
    <main>
      <p>{isBooked ? 'عندك حجز' : 'مفيش حجز'}{isPaying && '، صفحة الدفع'}</p>
      <select aria-label="الساعة" value={hour} onChange={e => setHour(e.target.value)}>
        <option>10:00</option>
        <option>11:00</option>
      </select>{' '}
      <button onClick={book}>احجز</button>{' '}
      <button onClick={handleBookAndPay}>احجز وادفع</button>
    </main>
  )
}
//// server.js
export const sent = []
export const toasts = []
export const saved = { isBooked: true }

export function post(hour) {
  sent.push(hour)
  console.log('POST حجز', hour)
}

export function showToast(text) {
  toasts.push(text)
  console.log('رسالة:', text)
}` },
                  { why: "شال hour من الـ array: الدوسة التانية مبتبعتش", code: R`import { useEffect, useState } from 'react'
import { post, saved, showToast } from './server'

export default function App() {
  const [hour, setHour] = useState('10:00')
  const [isBooked, setIsBooked] = useState(saved.isBooked)
  const [isPaying, setIsPaying] = useState(false)

  useEffect(() => {
    if (!isBooked) return
    post(hour)
    showToast('اتحجز ' + hour)
  }, [isBooked])

  function book() {
    setIsBooked(true)
  }

  function handleBookAndPay() {
    book()
    setIsPaying(true)
  }

  return (
    <main>
      <p>{isBooked ? 'عندك حجز' : 'مفيش حجز'}{isPaying && '، صفحة الدفع'}</p>
      <select aria-label="الساعة" value={hour} onChange={e => setHour(e.target.value)}>
        <option>10:00</option>
        <option>11:00</option>
      </select>{' '}
      <button onClick={book}>احجز</button>{' '}
      <button onClick={handleBookAndPay}>احجز وادفع</button>
    </main>
  )
}
//// server.js
export const sent = []
export const toasts = []
export const saved = { isBooked: true }

export function post(hour) {
  sent.push(hour)
  console.log('POST حجز', hour)
}

export function showToast(text) {
  toasts.push(text)
  console.log('رسالة:', text)
}` },
                  { why: "الزرار التاني ناسي الشغل المشترك", code: R`import { useState } from 'react'
import { post, saved, showToast } from './server'

export default function App() {
  const [hour, setHour] = useState('10:00')
  const [isBooked, setIsBooked] = useState(saved.isBooked)
  const [isPaying, setIsPaying] = useState(false)

  function book() {
    setIsBooked(true)
    post(hour)
    showToast('اتحجز ' + hour)
  }

  function handleBookAndPay() {
    setIsBooked(true)
    setIsPaying(true)
  }

  return (
    <main>
      <p>{isBooked ? 'عندك حجز' : 'مفيش حجز'}{isPaying && '، صفحة الدفع'}</p>
      <select aria-label="الساعة" value={hour} onChange={e => setHour(e.target.value)}>
        <option>10:00</option>
        <option>11:00</option>
      </select>{' '}
      <button onClick={book}>احجز</button>{' '}
      <button onClick={handleBookAndPay}>احجز وادفع</button>
    </main>
  )
}
//// server.js
export const sent = []
export const toasts = []
export const saved = { isBooked: true }

export function post(hour) {
  sent.push(hour)
  console.log('POST حجز', hour)
}

export function showToast(text) {
  toasts.push(text)
  console.log('رسالة:', text)
}` },
                  { why: "الطلب في الدوسة، والرسالة لسه effect", code: R`import { useEffect, useState } from 'react'
import { post, saved, showToast } from './server'

export default function App() {
  const [hour, setHour] = useState('10:00')
  const [isBooked, setIsBooked] = useState(saved.isBooked)
  const [isPaying, setIsPaying] = useState(false)

  function book() {
    setIsBooked(true)
    post(hour)
  }

  useEffect(() => {
    if (isBooked) showToast('اتحجز ' + hour)
  }, [isBooked, hour])

  function handleBookAndPay() {
    book()
    setIsPaying(true)
  }

  return (
    <main>
      <p>{isBooked ? 'عندك حجز' : 'مفيش حجز'}{isPaying && '، صفحة الدفع'}</p>
      <select aria-label="الساعة" value={hour} onChange={e => setHour(e.target.value)}>
        <option>10:00</option>
        <option>11:00</option>
      </select>{' '}
      <button onClick={book}>احجز</button>{' '}
      <button onClick={handleBookAndPay}>احجز وادفع</button>
    </main>
  )
}
//// server.js
export const sent = []
export const toasts = []
export const saved = { isBooked: true }

export function post(hour) {
  sent.push(hour)
  console.log('POST حجز', hour)
}

export function showToast(text) {
  toasts.push(text)
  console.log('رسالة:', text)
}` }
                ],
                also: [R`import { useState } from 'react'
import { post, saved, showToast } from './server'

export default function App() {
  const [hour, setHour] = useState('10:00')
  const [isBooked, setIsBooked] = useState(saved.isBooked)
  const [isPaying, setIsPaying] = useState(false)

  function book() {
    setIsBooked(true)
    post(hour)
    showToast('اتحجز ' + hour)
  }

  function handleBookAndPay() {
    post(hour)
    showToast('اتحجز ' + hour)
    setIsBooked(true)
    setIsPaying(true)
  }

  return (
    <main>
      <p>{isBooked ? 'عندك حجز' : 'مفيش حجز'}{isPaying && '، صفحة الدفع'}</p>
      <select aria-label="الساعة" value={hour} onChange={e => setHour(e.target.value)}>
        <option>10:00</option>
        <option>11:00</option>
      </select>{' '}
      <button onClick={book}>احجز</button>{' '}
      <button onClick={handleBookAndPay}>احجز وادفع</button>
    </main>
  )
}
//// server.js
export const sent = []
export const toasts = []
export const saved = { isBooked: true }

export function post(hour) {
  sent.push(hour)
  console.log('POST حجز', hour)
}

export function showToast(text) {
  toasts.push(text)
  console.log('رسالة:', text)
}`,
                  R`import { useState } from 'react'
import { post, saved, showToast } from './server'

export default function App() {
  const [hour, setHour] = useState('10:00')
  const [isBooked, setIsBooked] = useState(saved.isBooked)
  const [isPaying, setIsPaying] = useState(false)

  function book() {
    setIsBooked(true)
    post(hour)
    showToast('اتحجز ' + hour)
  }

  return (
    <main>
      <p>{isBooked ? 'عندك حجز' : 'مفيش حجز'}{isPaying && '، صفحة الدفع'}</p>
      <select aria-label="الساعة" value={hour} onChange={e => setHour(e.target.value)}>
        <option>10:00</option>
        <option>11:00</option>
      </select>{' '}
      <button onClick={book}>احجز</button>{' '}
      <button onClick={() => { book(); setIsPaying(true) }}>احجز وادفع</button>
    </main>
  )
}
//// server.js
export const sent = []
export const toasts = []
export const saved = { isBooked: true }

export function post(hour) {
  sent.push(hour)
  console.log('POST حجز', hour)
}

export function showToast(text) {
  toasts.push(text)
  console.log('رسالة:', text)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useState } from 'react'
import { post, saved, showToast } from './server'

export default function App() {
  const [hour, setHour] = useState('10:00')
  const [isBooked, setIsBooked] = useState(saved.isBooked)
  const [isPaying, setIsPaying] = useState(false)

  function book() {
    setIsBooked(true)
    post(hour)
    showToast('اتحجز ' + hour)
  }

  function handleBookAndPay() {
    book()
    setIsPaying(true)
  }

  return (
    <main>
      <p>{isBooked ? 'عندك حجز' : 'مفيش حجز'}{isPaying && '، صفحة الدفع'}</p>
      <select aria-label="الساعة" value={hour} onChange={e => setHour(e.target.value)}>
        <option>10:00</option>
        <option>11:00</option>
      </select>{' '}
      <button onClick={book}>احجز</button>{' '}
      <button onClick={handleBookAndPay}>احجز وادفع</button>
    </main>
  )
}
//// server.js
export const sent = []
export const toasts = []
export const saved = { isBooked: true }

export function post(hour) {
  sent.push(hour)
  console.log('POST حجز', hour)
}

export function showToast(text) {
  toasts.push(text)
  console.log('رسالة:', text)
}
~~~

- الطلب والرسالة سببهم الدوسة، فمكانهم [[book]]. والزرارين بينادوها.
- **الغلطة الأولى:** [[useRef]] يفوّت أول مرة. في التطوير الـ effect بيشتغل مرتين فالتانية بتبعت، وتغيير الساعة لسه بيبعت حجز.
- **الغلطة التانية:** تشيل [[hour]] من الـ array. اللي معاه حجز وداس «احجز» مبيحصلش حاجة: [[isBooked]] كانت [[true]] وفضلت [[true]].
- **الغلطة التالتة:** عدّاد دوسات في state و effect بيراقبه. ده handler متنكر في effect: رسمة زيادة، وسطر بيسكّت الـ lint، والإرسال لسه مربوط بالرسمة مش بالدوسة.` },
            { lvl: "تطبيق", t: R`**النجوم بتبلّغ الأب متأخر:** كل اختيار بيرسم [[Stars]] مرتين، والأب شايف «تقييمك 0» من غير ما حد يختار. (من قسم ٥)`,
              done: R`«لسه مقيّمتش» في الأول، وكل اختيار رسمة واحدة للاتنين.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'

export function Stars({ onChange }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    onChange(value)
  }, [value, onChange])

  return (
    <p>
      {[1, 2, 3].map(n => (
        <button key={n} aria-label={n + ' نجوم'} onClick={() => setValue(n)}>{n <= value ? '★' : '☆'}</button>
      ))}
    </p>
  )
}

export default function App() {
  const [score, setScore] = useState(null)

  return (
    <main>
      <Stars onChange={setScore} />
      <h3>{score === null ? 'لسه مقيّمتش' : 'تقييمك ' + score}</h3>
    </main>
  )
}`,
                checks: [
                  { say: R`الأول: لسه مقيّمتش`, run: R`return text('main h3').includes('لسه')` },
                  { say: R`نجمتين: الأب والنجوم متفقين`, run: R`await click($$('main p button')[1]); return text('main h3').includes('2') && $$('main p button').map(b => b.textContent).join('') === '★★☆'` },
                  { say: R`كل اختيار رسمة واحدة لكل واحد فيهم`, run: R`await click($$('main p button')[0]); const a = renders('App'), s = renders('Stars'); await click($$('main p button')[2]); return text('main h3').includes('3') && renders('App') === a + 1 && renders('Stars') === s + 1` },
                  { say: R`onChange بتتنادى مرة بالقيمة الجديدة، ومش وقت الظهور`, run: R`const got = []; const c = await render('Stars', { onChange: v => got.push(v) }); if (got.length) return false; await click(c.querySelectorAll('button')[2]); await click(c.querySelectorAll('button')[0]); return got.join() === '3,1'` }
                ],
                bad: [
                  { why: "بيبعت القيمة القديمة", code: R`import { useState } from 'react'

export function Stars({ onChange }) {
  const [value, setValue] = useState(0)

  function handlePick(next) {
    setValue(next)
    onChange(value)
  }

  return (
    <p>
      {[1, 2, 3].map(n => (
        <button key={n} aria-label={n + ' نجوم'} onClick={() => handlePick(n)}>{n <= value ? '★' : '☆'}</button>
      ))}
    </p>
  )
}

export default function App() {
  const [score, setScore] = useState(null)

  return (
    <main>
      <Stars onChange={setScore} />
      <h3>{score === null ? 'لسه مقيّمتش' : 'تقييمك ' + score}</h3>
    </main>
  )
}` },
                  { why: "effect بيفوّت أول مرة بـ ref", code: R`import { useEffect, useRef, useState } from 'react'

export function Stars({ onChange }) {
  const [value, setValue] = useState(0)

  function handlePick(next) {
    setValue(next)
  }

  const isFirst = useRef(true)
  useEffect(() => {
    if (isFirst.current) isFirst.current = false
    else onChange(value)
  }, [value, onChange])

  return (
    <p>
      {[1, 2, 3].map(n => (
        <button key={n} aria-label={n + ' نجوم'} onClick={() => handlePick(n)}>{n <= value ? '★' : '☆'}</button>
      ))}
    </p>
  )
}

export default function App() {
  const [score, setScore] = useState(null)

  return (
    <main>
      <Stars onChange={setScore} />
      <h3>{score === null ? 'لسه مقيّمتش' : 'تقييمك ' + score}</h3>
    </main>
  )
}` },
                  { why: "النداء جوه الـ updater", code: R`import { useState } from 'react'

export function Stars({ onChange }) {
  const [value, setValue] = useState(0)

  function handlePick(next) {
    setValue(() => {
      onChange(next)
      return next
    })
  }

  return (
    <p>
      {[1, 2, 3].map(n => (
        <button key={n} aria-label={n + ' نجوم'} onClick={() => handlePick(n)}>{n <= value ? '★' : '☆'}</button>
      ))}
    </p>
  )
}

export default function App() {
  const [score, setScore] = useState(null)

  return (
    <main>
      <Stars onChange={setScore} />
      <h3>{score === null ? 'لسه مقيّمتش' : 'تقييمك ' + score}</h3>
    </main>
  )
}` },
                  { why: "الأب اتبلّغ والنجوم لأ", code: R`import { useState } from 'react'

export function Stars({ onChange }) {
  const [value, setValue] = useState(0)

  function handlePick(next) {
    onChange(next)
  }

  return (
    <p>
      {[1, 2, 3].map(n => (
        <button key={n} aria-label={n + ' نجوم'} onClick={() => handlePick(n)}>{n <= value ? '★' : '☆'}</button>
      ))}
    </p>
  )
}

export default function App() {
  const [score, setScore] = useState(null)

  return (
    <main>
      <Stars onChange={setScore} />
      <h3>{score === null ? 'لسه مقيّمتش' : 'تقييمك ' + score}</h3>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

export function Stars({ value: outside, onChange }) {
  const [own, setOwn] = useState(0)
  const value = outside ?? own

  function handlePick(next) {
    setOwn(next)
    onChange(next)
  }

  return (
    <p>
      {[1, 2, 3].map(n => (
        <button key={n} aria-label={n + ' نجوم'} onClick={() => handlePick(n)}>{n <= value ? '★' : '☆'}</button>
      ))}
    </p>
  )
}

export default function App() {
  const [score, setScore] = useState(null)

  return (
    <main>
      <Stars onChange={setScore} />
      <h3>{score === null ? 'لسه مقيّمتش' : 'تقييمك ' + score}</h3>
    </main>
  )
}`,
                  R`import { useState } from 'react'

export function Stars({ onChange }) {
  const [value, setValue] = useState(0)

  function handlePick(next) {
    onChange(next)
    setValue(next)
  }

  return (
    <p>
      {[1, 2, 3].map(n => (
        <button key={n} aria-label={n + ' نجوم'} onClick={() => handlePick(n)}>{n <= value ? '★' : '☆'}</button>
      ))}
    </p>
  )
}

export default function App() {
  const [score, setScore] = useState(null)

  return (
    <main>
      <Stars onChange={setScore} />
      <h3>{score === null ? 'لسه مقيّمتش' : 'تقييمك ' + score}</h3>
    </main>
  )
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useState } from 'react'

export function Stars({ onChange }) {
  const [value, setValue] = useState(0)

  function handlePick(next) {
    setValue(next)
    onChange(next)
  }

  return (
    <p>
      {[1, 2, 3].map(n => (
        <button key={n} aria-label={n + ' نجوم'} onClick={() => handlePick(n)}>{n <= value ? '★' : '☆'}</button>
      ))}
    </p>
  )
}

export default function App() {
  const [score, setScore] = useState(null)

  return (
    <main>
      <Stars onChange={setScore} />
      <h3>{score === null ? 'لسه مقيّمتش' : 'تقييمك ' + score}</h3>
    </main>
  )
}
~~~

- وقت الدوسة عندك القيمة الجديدة، فغيّر وبلّغ سوا. رسمة واحدة للاتنين.
- **الغلطة الأولى:** [[onChange(value)]] في الـ handler. [[value]] لسه القديمة، فالأب متأخر اختيار.
- **الغلطة التانية:** تنادي [[onChange]] جوه الـ updater. الـ updater حساب بس، وفي [[<StrictMode>]] بيتنفّذ مرتين.
- **الغلطة التالتة:** تسيب الـ effect وتفوّت أول مرة بـ ref. «0» راحت، والرسمتين زي ما هم.` },
            { lvl: "تطبيق", t: R`**ملاحظة سلمى بتبان عند كريم لحظة.** شيل الـ effect. وحجم الخط يفضل زي ما هو لما تبدّل. (من قسم ٤)`,
              done: R`كل تبديل خانته فاضية من أول رسمة، حتى لو رجعت لنفس الشخص. والتبديل رسمة واحدة.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Note({ name, text, onText }) {
  return <input aria-label={'ملاحظة ' + name} value={text} onChange={e => onText(e.target.value)} />
}

export default function App() {
  const [patientId, setPatientId] = useState(1)
  const [size, setSize] = useState(16)
  const [text, setText] = useState('')
  const patient = patients.find(p => p.id === patientId)

  useEffect(() => {
    setText('')
  }, [patientId])

  return (
    <main style={{ fontSize: size }}>
      {patients.map(p => <button key={p.id} onClick={() => setPatientId(p.id)}>{p.name}</button>)}{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
      <h3>{patient.name}</h3>
      <Note name={patient.name} text={text} onText={setText} />
    </main>
  )
}`,
                checks: [
                  { say: R`التبديل: خانة فاضية`, run: R`await type('main input', 'صيام'); await click($$('main button')[1]); return text('main h3').includes('كريم') && $('main input').value === ''` },
                  { say: R`والتبديل رسمة واحدة: مفيش لحظة غلط`, run: R`await type('main input', 'صيام'); const n = renders('App'), k = renders('Note'); await click($$('main button')[1]); return renders('App') === n + 1 && renders('Note') <= k + 1 && $('main input').value === ''` },
                  { say: R`الخط الكبير بيفضل`, run: R`await click($$('main button')[2]); const f = $('main').style.fontSize; await click($$('main button')[1]); return f !== '16px' && $('main').style.fontSize === f` },
                  { say: R`ارجع لسلمى: خانتها فاضية`, run: R`await type('main input', 'صيام'); await click($$('main button')[1]); await click($$('main button')[0]); return text('main h3').includes('سلمى') && $('main input').value === ''` },
                  { say: R`نفس الشخص تاني: كلامه ميضيعش`, run: R`await type('main input', 'صيام'); await click($$('main button')[0]); await click($$('main button')[2]); return $('main input').value === 'صيام'` }
                ],
                bad: [
                  { why: "key على الصفحة كلها: الخط بيرجع", code: R`import { useState } from 'react'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Note({ name }) {
  const [text, setText] = useState('')
  return <input aria-label={'ملاحظة ' + name} value={text} onChange={e => setText(e.target.value)} />
}

export default function App() {
  const [patientId, setPatientId] = useState(1)
  return <Page key={patientId} patientId={patientId} setPatientId={setPatientId} />
}

function Page({ patientId, setPatientId }) {
  const [size, setSize] = useState(16)
  const patient = patients.find(p => p.id === patientId)

  return (
    <main style={{ fontSize: size }}>
      {patients.map(p => <button key={p.id} onClick={() => setPatientId(p.id)}>{p.name}</button>)}{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
      <h3>{patient.name}</h3>
      <Note key={patientId} name={patient.name} />
    </main>
  )
}` },
                  { why: "شال الـ effect بس: الكلام فضل", code: R`import { useState } from 'react'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Note({ name }) {
  const [text, setText] = useState('')
  return <input aria-label={'ملاحظة ' + name} value={text} onChange={e => setText(e.target.value)} />
}

export default function App() {
  const [patientId, setPatientId] = useState(1)
  const [size, setSize] = useState(16)
  const patient = patients.find(p => p.id === patientId)

  return (
    <main style={{ fontSize: size }}>
      {patients.map(p => <button key={p.id} onClick={() => setPatientId(p.id)}>{p.name}</button>)}{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
      <h3>{patient.name}</h3>
      <Note name={patient.name} />
    </main>
  )
}` },
                  { why: "key جديد كل رسمة: الكلام بيضيع", code: R`import { useState } from 'react'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Note({ name }) {
  const [text, setText] = useState('')
  return <input aria-label={'ملاحظة ' + name} value={text} onChange={e => setText(e.target.value)} />
}

export default function App() {
  const [patientId, setPatientId] = useState(1)
  const [size, setSize] = useState(16)
  const patient = patients.find(p => p.id === patientId)

  return (
    <main style={{ fontSize: size }}>
      {patients.map(p => <button key={p.id} onClick={() => setPatientId(p.id)}>{p.name}</button>)}{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
      <h3>{patient.name}</h3>
      <Note key={Math.random()} name={patient.name} />
    </main>
  )
}` },
                  { why: "خريطة ملاحظات: سلمى بترجع بكلامها", code: R`import { useState } from 'react'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Note({ name, text, setText }) {
  return <input aria-label={'ملاحظة ' + name} value={text} onChange={e => setText(e.target.value)} />
}

export default function App() {
  const [patientId, setPatientId] = useState(1)
  const [texts, setTexts] = useState({})
  const [size, setSize] = useState(16)
  const patient = patients.find(p => p.id === patientId)

  return (
    <main style={{ fontSize: size }}>
      {patients.map(p => <button key={p.id} onClick={() => setPatientId(p.id)}>{p.name}</button>)}{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
      <h3>{patient.name}</h3>
      <Note name={patient.name} text={texts[patientId] ?? ''} setText={t => setTexts({ ...texts, [patientId]: t })} />
    </main>
  )
}` },
                  { why: "effect جوه Note", code: R`import { useEffect, useState } from 'react'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Note({ name }) {
  const [text, setText] = useState('')
  useEffect(() => setText(''), [name])
  return <input aria-label={'ملاحظة ' + name} value={text} onChange={e => setText(e.target.value)} />
}

export default function App() {
  const [patientId, setPatientId] = useState(1)
  const [size, setSize] = useState(16)
  const patient = patients.find(p => p.id === patientId)

  return (
    <main style={{ fontSize: size }}>
      {patients.map(p => <button key={p.id} onClick={() => setPatientId(p.id)}>{p.name}</button>)}{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
      <h3>{patient.name}</h3>
      <Note name={patient.name} />
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Note({ name }) {
  const [text, setText] = useState('')
  return <input aria-label={'ملاحظة ' + name} value={text} onChange={e => setText(e.target.value)} />
}

export default function App() {
  const [patientId, setPatientId] = useState(1)
  const [size, setSize] = useState(16)
  const patient = patients.find(p => p.id === patientId)

  return (
    <main style={{ fontSize: size }}>
      {patients.map(p => <button key={p.id} onClick={() => setPatientId(p.id)}>{p.name}</button>)}{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
      <h3>{patient.name}</h3>
      <Note key={patient.name} name={patient.name} />
    </main>
  )
}`,
                  R`import { useState } from 'react'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Note({ name, text, setText }) {
  return <input aria-label={'ملاحظة ' + name} value={text} onChange={e => setText(e.target.value)} />
}

export default function App() {
  const [patientId, setPatientId] = useState(1)
  const [text, setText] = useState('')
  const [size, setSize] = useState(16)
  const patient = patients.find(p => p.id === patientId)

  return (
    <main style={{ fontSize: size }}>
      {patients.map(p => <button key={p.id} onClick={() => {
        if (p.id !== patientId) setText('')
        setPatientId(p.id)
      }}>{p.name}</button>)}{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
      <h3>{patient.name}</h3>
      <Note name={patient.name} text={text} setText={setText} />
    </main>
  )
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useState } from 'react'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Note({ name }) {
  const [text, setText] = useState('')
  return <input aria-label={'ملاحظة ' + name} value={text} onChange={e => setText(e.target.value)} />
}

export default function App() {
  const [patientId, setPatientId] = useState(1)
  const [size, setSize] = useState(16)
  const patient = patients.find(p => p.id === patientId)

  return (
    <main style={{ fontSize: size }}>
      {patients.map(p => <button key={p.id} onClick={() => setPatientId(p.id)}>{p.name}</button>)}{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>
      <h3>{patient.name}</h3>
      <Note key={patientId} name={patient.name} />
    </main>
  )
}
~~~

- الـ state نزلت جوه [[Note]]، و [[key]] خلّتها component جديد لكل شخص.
- **الغلطة الأولى:** [[key]] على الصفحة كلها. الخانة فضيت، وحجم الخط رجع معاها.
- **الغلطة التانية:** تنقل الـ effect جوه [[Note]]. نفس اللحظة الغلط، في ملف تاني.
- **الغلطة التالتة:** [[key={Math.random()}]]: كل حرف بيعمل خانة جديدة.
- [[texts[patientId]]] بتحل حاجة تانية: بتحفظ كلام كل واحد. ينفع لو ده المطلوب، وهنا المطلوب خانة فاضية.` },
            { lvl: "تحدي", t: R`**علاج واحد لحالتين مختلفتين:** حد حط علامة برّه الـ component لخط الصالة، وساب الإعدادات تتقرا مرتين. بدّل: كل واحدة خدت علاج التانية. (من قسم ٦)`,
              done: R`الإعدادات مرة واحدة مهما قفلت وفتحت. والصالة مقفولة يعني صفر خطوط، ومفتوحة يعني خط.`,
              work: { react: true, h: 150, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { openLine, readSettings } from './device'

let didOpen = false

function Hall() {
  useEffect(() => {
    if (didOpen) return
    didOpen = true
    openLine()
  }, [])

  return <p>الصالة شغالة</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  useEffect(() => {
    readSettings()
  }, [])

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'افتح'} الصالة</button>
      {isOpen && <Hall />}
    </main>
  )
}
//// device.js
export const lines = []
export const reads = []
let next = 1

export function readSettings() {
  reads.push(next)
  console.log('بيقرا الإعدادات')
}

export function openLine() {
  const id = next++
  lines.push(id)
  console.log('فتح', id)
  return function close() {
    lines.splice(lines.indexOf(id), 1)
    console.log('قفل', id)
  }
}`,
                checks: [
                  { say: R`الإعدادات اتقرت مرة واحدة`, run: R`return exports('device').reads.length === 1` },
                  { say: R`الصالة مفتوحة: خط واحد`, run: R`return exports('device').lines.length === 1` },
                  { say: R`قفلت: صفر. فتحت: واحد`, run: R`const { lines } = exports('device'); await click('main button'); if (lines.length !== 0) return false; await click('main button'); return lines.length === 1` },
                  { say: R`وبعد رايح جاي: الإعدادات لسه مرة`, run: R`const { reads } = exports('device'); await click('main button'); await click('main button'); return reads.length === 1` }
                ],
                bad: [
                  { why: "علامة برّه للاتنين: الخط مبيرجعش", code: R`import { useEffect, useState } from 'react'
import { openLine, readSettings } from './device'

let didInit = false
let didOpen = false

function Hall() {
  useEffect(() => {
    if (didOpen) return
    didOpen = true
    const close = openLine()
    return () => close()
  }, [])

  return <p>الصالة شغالة</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  useEffect(() => {
    if (didInit) return
    didInit = true
    readSettings()
  }, [])

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'افتح'} الصالة</button>
      {isOpen && <Hall />}
    </main>
  )
}
//// device.js
export const lines = []
export const reads = []
let next = 1

export function readSettings() {
  reads.push(next)
  console.log('بيقرا الإعدادات')
}

export function openLine() {
  const id = next++
  lines.push(id)
  console.log('فتح', id)
  return function close() {
    lines.splice(lines.indexOf(id), 1)
    console.log('قفل', id)
  }
}` },
                  { why: "cleanup للخط، والإعدادات من غير علامة", code: R`import { useEffect, useState } from 'react'
import { openLine, readSettings } from './device'

let didInit = false

function Hall() {
  useEffect(() => {
    const close = openLine()
    return () => close()
  }, [])

  return <p>الصالة شغالة</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  useEffect(() => {
    readSettings()
  }, [])

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'افتح'} الصالة</button>
      {isOpen && <Hall />}
    </main>
  )
}
//// device.js
export const lines = []
export const reads = []
let next = 1

export function readSettings() {
  reads.push(next)
  console.log('بيقرا الإعدادات')
}

export function openLine() {
  const id = next++
  lines.push(id)
  console.log('فتح', id)
  return function close() {
    lines.splice(lines.indexOf(id), 1)
    console.log('قفل', id)
  }
}` },
                  { why: "الإعدادات جوه الصالة من غير علامة: مع كل فتحة", code: R`import { useEffect, useState } from 'react'
import { openLine, readSettings } from './device'

let didInit = false

function Hall() {
  useEffect(() => {
    readSettings()
    const close = openLine()
    return () => close()
  }, [])

  return <p>الصالة شغالة</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  useEffect(() => {
  }, [])

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'افتح'} الصالة</button>
      {isOpen && <Hall />}
    </main>
  )
}
//// device.js
export const lines = []
export const reads = []
let next = 1

export function readSettings() {
  reads.push(next)
  console.log('بيقرا الإعدادات')
}

export function openLine() {
  const id = next++
  lines.push(id)
  console.log('فتح', id)
  return function close() {
    lines.splice(lines.indexOf(id), 1)
    console.log('قفل', id)
  }
}` },
                  { why: "العلامة اتعملت جوه الـ component: false مع كل رسمة", code: R`import { useEffect, useState } from 'react'
import { openLine, readSettings } from './device'

function Hall() {
  useEffect(() => {
    const close = openLine()
    return () => close()
  }, [])

  return <p>الصالة شغالة</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  let didInit = false

  useEffect(() => {
    if (didInit) return
    didInit = true
    readSettings()
  })

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'افتح'} الصالة</button>
      {isOpen && <Hall />}
    </main>
  )
}
//// device.js
export const lines = []
export const reads = []
let next = 1

export function readSettings() {
  reads.push(next)
  console.log('بيقرا الإعدادات')
}

export function openLine() {
  const id = next++
  lines.push(id)
  console.log('فتح', id)
  return function close() {
    lines.splice(lines.indexOf(id), 1)
    console.log('قفل', id)
  }
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { openLine, readSettings } from './device'

readSettings()

function Hall() {
  useEffect(() => {
    const close = openLine()
    return () => close()
  }, [])

  return <p>الصالة شغالة</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'افتح'} الصالة</button>
      {isOpen && <Hall />}
    </main>
  )
}
//// device.js
export const lines = []
export const reads = []
let next = 1

export function readSettings() {
  reads.push(next)
  console.log('بيقرا الإعدادات')
}

export function openLine() {
  const id = next++
  lines.push(id)
  console.log('فتح', id)
  return function close() {
    lines.splice(lines.indexOf(id), 1)
    console.log('قفل', id)
  }
}`,
                  R`import { useEffect, useState } from 'react'
import { openLine, readSettings } from './device'

let didInit = false

function Hall() {
  useEffect(() => {
    const close = openLine()
    return () => close()
  }, [])

  return <p>الصالة شغالة</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  useEffect(() => {
    if (!didInit) {
      didInit = true
      readSettings()
    }
  }, [])

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'افتح'} الصالة</button>
      {isOpen && <Hall />}
    </main>
  )
}
//// device.js
export const lines = []
export const reads = []
let next = 1

export function readSettings() {
  reads.push(next)
  console.log('بيقرا الإعدادات')
}

export function openLine() {
  const id = next++
  lines.push(id)
  console.log('فتح', id)
  return function close() {
    lines.splice(lines.indexOf(id), 1)
    console.log('قفل', id)
  }
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useEffect, useState } from 'react'
import { openLine, readSettings } from './device'

let didInit = false

function Hall() {
  useEffect(() => {
    const close = openLine()
    return () => close()
  }, [])

  return <p>الصالة شغالة</p>
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true)

  useEffect(() => {
    if (didInit) return
    didInit = true
    readSettings()
  }, [])

  return (
    <main>
      <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'اقفل' : 'افتح'} الصالة</button>
      {isOpen && <Hall />}
    </main>
  )
}
//// device.js
export const lines = []
export const reads = []
let next = 1

export function readSettings() {
  reads.push(next)
  console.log('بيقرا الإعدادات')
}

export function openLine() {
  const id = next++
  lines.push(id)
  console.log('فتح', id)
  return function close() {
    lines.splice(lines.indexOf(id), 1)
    console.log('قفل', id)
  }
}
~~~

- الخط بيتفتح مع كل ظهور ولازم يتقفل: cleanup.
- الإعدادات قراية مرة لكل تحميل للصفحة، ومفيش حاجة تتقفل: علامة برّه الـ component. أو السطر نفسه برّه، من غير effect.
- **الغلطة الشائعة:** نفس العلامة للاتنين. افتح الصالة تاني: مفيش خط، والشاشة شكلها شغالة.
- ومتحطش العلامة جوه الـ component: بترجع [[false]] مع كل رسمة.` }
          ],
          sol: R`ولا effect. ومع state و effect للاتنين: رسمة للعدد، ورسمة تانية لما الـ effects يعملوا [[set]] (الاتنين بيتجمعوا في واحدة). ولو واحد منهم بيراقب ناتج التاني، تالتة. النسخة دي رسمة واحدة.`,
          ref: [{ t: "React: You Might Not Need an Effect", url: "https://react.dev/learn/you-might-not-need-an-effect" }, { t: "React: Not an Effect: Buying a product", url: "https://react.dev/learn/synchronizing-with-effects#not-an-effect-buying-a-product" }, { t: "ESLint: set-state-in-effect", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect" }]
        },
        {
          cmd: "stale closure",
          title: "كتبتها لورد، وراحت النخيل: القيمة القديمة",
          learn: R`تعرف ليه دالة بتشوف قيمة قديمة، وتلاقي مكانها، وتختار العلاج اللي يناسبها، وتعرف إمتى القديمة هي الصح.`,
          out: R`Enter بتبعت الكلام المكتوب دلوقتي للفرع المختار دلوقتي.`,
          pre: [{ to: "react/setState", why: R`كل رسمة ليها قيمها` }, { to: "react/dependency array", why: R`الـ timer اللي واقف على ١` }],
          desc: R`كل رسمة بتعمل دوالها من جديد، وكل دالة شايفة قيم رسمتها بس. لو حد برّه، زي [[window]] أو timer، فضل ماسك دالة رسمة قديمة، هيفضل يشتغل بقيمها. ده الـ stale closure، والعلاج على حسب مين ماسك الدالة.`,
          example: R`import { useEffect, useState } from 'react'

export default function Counter() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'ArrowUp') setCount(c => c + step)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [step])

  return (
    <main>
      <h3>جوه الصالة {count}</h3>
      <button onClick={() => setStep(step === 1 ? 5 : 1)}>كل ضغطة {step}</button>
    </main>
  )
}`,
          try: R`دوس جوه الصفحة، واضغط السهم لفوق مرتين. دوس الزرار واضغط السهم تاني: المفروض ٧. دلوقتي خلّي الـ array [[[]]] وعيد نفس الخطوات. طلع كام؟`,
          flag: "script",
          deep: {
            why: R`الصفحة بترسم صح، والشاشة قدامك مظبوطة، والغلط بيحصل في حاجة مش باينة: طلب راح لفرع تاني، أو رقم اتحسب من الصفر. عشان كده صعب يتلاقى بالعين.`,
            how: R`الـ component دالة بتتنادى مع كل رسمة، والمتغيرات اللي جواها بتتعمل من جديد كل مرة. الدالة الصغيرة بتفضل ماسكة متغيرات النداء اللي اتولدت فيه، حتى بعد ما ييجي نداء بعده. فلو حد برّه الرسم ماسكها، زي [[setInterval]] أو [[addEventListener]] أو مكتبة، هيفضل يشوف قيم الرسمة القديمة لحد ما تسلّمه دالة جديدة.`,
            when: R`«العداد واقف»، أو «بيبعت القديم»، أو أول ما تشوف [[eslint-disable]] فوق array.`,
            mistakes: R`تسكّت الـ lint (قسم ٣). و updater في مكان محتاج القيمة لحاجة تانية (قسم ٤). وتقرا الأحدث في حاجة سببها كان القديم (قسم ٥).`
          },
          teach: R`## المشكلة: كتبتها لورد، وراحت النخيل

شات الاستقبال: Enter من أي مكان في الصفحة بتبعت. اختار «ورد»، واكتب كلمة في الخانة، واضغط Enter:

~~~react 170 App.jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [text, setText] = useState('')

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Enter') console.log('راحت ' + room + ': «' + text + '»')
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <input aria-label="رسالة" value={text} onChange={e => setText(e.target.value)} />
      <p>هتروح لـ {room}: «{text}»</p>
    </main>
  )
}
~~~

الشاشة بتقول «ورد» والكلمة قدامك، والـ Console بيقول [[راحت النخيل: «»]]. فرع غلط، ورسالة فاضية.

---

## ١. كل رسمة ليها دوالها

ده مش من React. دي JavaScript:

~~~jsx
function draw(room) {
  return () => console.log(room)
}
const first = draw('النخيل')
draw('ورد')
first() // النخيل
~~~

[[first]] اتولدت و [[room]] = النخيل، وفضلت ماسكاها. النداء التاني عمل [[room]] تانية ملهاش علاقة بيها. دالة ماسكة المتغيرات اللي اتولدت وسطها اسمها **closure**.

الـ component زي [[draw]]: كل رسمة نداء.

| الرسمة | [[room]] | [[text]] | الدالة | مين ماسكها؟ |
|---|---|---|---|---|
| ١ | النخيل | فاضية | [[handleKey]] الأولى | [[window]] |
| ٢ | ورد | فاضية | التانية | محدش |
| بعدها | ورد | الكلمة | الأخيرة | محدش |

الـ array فاضية، فـ [[window]] ماسك الأولى للآخر. القيمة مبقتش «قديمة» لوحدها. إحنا اللي سيبنا دالة قديمة شغالة، وده اسمه **stale closure**.

---

## ٢. دوّر على اللي ماسك دالة قديمة

لو حاجة بتشتغل بقيمة قديمة، اسأل: مين بيناديها، وخدها في أنهي رسمة؟

- **effect مبيتعادش:** listener أو timer أو خط سيرفر. الصندوق فوق، و«الـ timer اللي واقف على ١» في «dependency array».
- **دالة محفوظة:** [[useCallback]] بـ array ناقصة، أو مقارنة [[memo]] نسيت الـ handler («React.memo»، قسم ٤).
- **بعد انتظار:** سطر بعد [[await]] أو جوه [[setTimeout]] في handler. الدالة بدأت من رسمة، ولما تكمّل تكون الشاشة عدّت كام رسمة.

---

## ٣. الـ linter كان قال

~~~text ESLint، react-hooks/exhaustive-deps
React Hook useEffect has missing dependencies: 'room' and 'text'. Either include them or remove the dependency array.
~~~

### ينفع أسكّته؟

لأ. سطر [[// eslint-disable-next-line]] بيمسح التحذير، والرسالة لسه رايحة النخيل. إنت قلت لـ React «الـ effect ده مبيقراش حاجة»، وهو بيقرا اتنين.

### وليه خطر أكتر من الباج نفسه

السطر بيسكّته عن الـ effect كله، للأبد. الشهر الجاي حد يزوّد [[sound]] جوه [[handleKey]]، وتبقى قديمة هي كمان، ومفيش تحذير يقول. لو مش عايز الـ effect يتعاد، غيّر **الكود** بحيث مبقاش محتاج القيمة، مش الـ array.

---

## ٤. العلاج على حسب الحالة

| الدالة بتعمل إيه بالقيمة؟ | العلاج |
|---|---|
| بتقراها، وإعادة الـ effect رخيصة | اكتبها في الـ array |
| بتحسب بيها الـ state اللي بعدها | updater، وتخرج من الـ array |
| بتقراها، وإعادة الـ effect غالية أو بتبوّظ | [[useEffectEvent]]: الدرس الجاي |

عندنا أول صف: تشيل listener وتحط واحد، ومحدش بيحس. خلّي الـ array في الصندوق [[[room, text]]]، وجرّب تاني: [[راحت ورد]] ومعاها الكلمة.

التاني زي [[setCount(c => c + 1)]]. وبينفع كمان بعد الانتظار: [[setList(list => [...list, saved])]] بتزوّد على آخر قايمة، مش على اللي كانت موجودة لما الطلب خرج.

ومتستخدمش updater عشان **تقرا** بس. [[setCount(c => { send(c); return c })]] شغل جوه حساب، و [[<StrictMode>]] هيبعته مرتين.

---

## ٥. إمتى القديمة هي الصح؟

الرسالة بتخرج بعد ثانيتين، عشان تلحق ترجع فيها. دوس «ابعت»، وغيّر الفرع بسرعة:

~~~react 170 App.jsx
import { useState } from 'react'

export default function App() {
  const [room, setRoom] = useState('النخيل')

  function handleSend() {
    console.log('هتخرج كمان ثانيتين')
    setTimeout(() => {
      console.log('راحت ' + room)
    }, 2000)
  }

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <button onClick={handleSend}>ابعت</button>
    </main>
  )
}
~~~

راحت النخيل، وده الصح: إنت كنت بتكتب للنخيل لما دوست. لو قريت «الأحدث» هنا، تبديل الفرع كان هيغيّر مكان رسالة خرجت خلاص.

السؤال: القيمة دي جزء من **اللي المستخدم طلبه**؟ يبقى قيمة لحظتها. ولا الدالة بتعيش طويل وبترد على حاجة بتحصل دلوقتي؟ يبقى الأحدث.

---

## الخلاصة

- كل رسمة ليها قيمها ودوالها. الباج إن حد ماسك دالة من رسمة قديمة.
- الـ lint بيقولك قبل ما تحصل. متسكّتهوش.
- الـ array، أو updater، أو [[useEffectEvent]]، بالسؤال مش بالعادة.`,
          lines: [
            R`هات الاتنين دول من React.`,
            R`عداد بيرد على الكيبورد.`,
            R`عدد الناس اللي جوه الصالة دلوقتي.`,
            R`الزيادة مع كل ضغطة.`,
            R`listener على الصفحة كلها.`,
            R`دالة الرسمة دي، وماسكة [[step]] بتاعتها.`,
            R`updater للعدد، وقراية للـ [[step]].`,
            R`قفلة الدالة.`,
            R`من هنا الصفحة كلها بتسمع بالدالة دي.`,
            R`وبيسيبها هنا، نفس الدالة.`,
            R`[[step]] بس: العدد جاي من الـ updater ومبيتقراش.`,
            R`من هنا لآخره اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين كل اللي جواه.`,
            R`العدد زي ما هو في الرسمة دي.`,
            R`دوسة عليه بتعمل listener جديد بالخطوة الجديدة.`,
            R`قفلة [[main]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**كل واحد شايف كام؟** بالترتيب: «زوّد»، «قول بعد 3 ثواني»، «زوّد»، «زوّد»، سهم لفوق، «قول بعد 3 ثواني»، واستنى. اكتب ٣ سطور الـ Console قبل ما تشغّل. (من قسم ١ و ٢)

~~~jsx App.jsx
const [count, setCount] = useState(0)

useEffect(() => {
  function handleKey(e) {
    if (e.key !== 'ArrowUp') return
    console.log('الكيبورد شايف', count)
  }
  window.addEventListener(
    'keydown', handleKey
  )
  return () => {
    window.removeEventListener(
      'keydown', handleKey
    )
  }
}, [])

function handleLater() {
  setTimeout(() => {
    console.log('المؤجل شايف', count)
  }, 3000)
}
~~~`,
              done: R`٣ أرقام، وقدام كل رقم: الدالة دي اتولدت في أنهي رسمة.`,
              sol: R`~~~react 170 App.jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'ArrowUp') console.log('الكيبورد شايف', count)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  function handleLater() {
    setTimeout(() => console.log('المؤجل شايف', count), 3000)
  }

  return (
    <main>
      <h3>{count}</h3>
      <button onClick={() => setCount(count + 1)}>زوّد</button>{' '}
      <button onClick={handleLater}>قول بعد 3 ثواني</button>
    </main>
  )
}
~~~

- [[الكيبورد شايف 0]]: دالة أول رسمة، والـ array الفاضية سابتها ماسكة للآخر.
- [[المؤجل شايف 1]]: دالة الرسمة اللي دوست فيها، والعدد ساعتها ١. بقى ٣ وهي لسه مستنية، ومش فارقة معاها.
- [[المؤجل شايف 3]]: دالة رسمة بعدها.

**الغلطة الشائعة:** تقول المؤجل الأول ٣ «عشان بيتنفذ في الآخر». وقت التنفيذ مش مهم. المهم اتولد إمتى.` },
            { lvl: "تطبيق", t: R`**زرار الحيطة واقف على ١، وبينادي على عيادة 1 دايمًا.** حد سكّت الـ lint. صلّحه بحيث الشاشة والسماعة يقولوا نفس الرقم والعيادة. [[wall.js]] زي ما هو. (من قسم ٣ و ٤)`,
              done: R`٣ دوسات: 1 و 2 و 3 في الشاشة والسماعة. وعيادة 2 تتسمع لما تختارها.`,
              work: { react: true, h: 190, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      const next = number + 1
      setNumber(next)
      announce(next + ' على ' + room)
    })
    return () => stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}`,
                checks: [
                  { say: R`٣ دوسات: الشاشة ٣، والسماعة قالت التلاتة`, run: R`const { press, heard } = exports('wall'); for (let i = 0; i < 3; i++) { press(); await wait(20) } return text('main h3').includes('3') && heard.join() === '1 على عيادة 1,2 على عيادة 1,3 على عيادة 1'` },
                  { say: R`عيادة 2: السماعة بتقولها`, run: R`const { press, heard } = exports('wall'); await type('main select', 'عيادة 2'); press(); await wait(20); return heard.length === 1 && heard[0] === '1 على عيادة 2' && text('main h3').includes('1')` },
                  { say: R`تغيير العيادة لوحده: السماعة ساكتة`, run: R`const { press, heard } = exports('wall'); press(); await wait(20); const n = heard.length; await type('main select', 'عيادة 2'); return n > 0 && heard.length === n` },
                  { say: R`listener واحد مهما دوست`, run: R`const { press, listeners } = exports('wall'); press(); await wait(20); press(); await wait(20); return listeners.length === 1` },
                  { say: R`شاشتين: كل واحدة بتعدّ لوحدها`, run: R`const { press, heard } = exports('wall'); await render('App'); press(); await wait(20); return heard.join() === '1 على عيادة 1,1 على عيادة 1'` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current ===? (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` },
                  { say: R`مفيش سطر بيسكّت الـ lint`, run: R`return !/\/[*\/]\s*eslint-disable/.test(src)` }
                ],
                bad: [
                  { why: "الـ array صح، وسطر التسكيت لسه مكانه", code: R`import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      const next = number + 1
      setNumber(next)
      announce(next + ' على ' + room)
    })
    return () => stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [number, room])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}` },
                  { why: "آخر قيم في ref بيتكتب وقت الرسم", code: R`import { useEffect, useRef, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')
  const latest = useRef(null)
  latest.current = { number, room }

  useEffect(() => {
    const stop = onPress(() => {
      const next = latest.current.number + 1
      setNumber(next)
      announce(next + ' على ' + latest.current.room)
    })
    return () => stop()
  }, [])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}` },
                  { why: "الدور في متغير برّه الـ component: الشاشتين بيشاركوه", code: R`import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

let turn = 0

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      const next = ++turn
      setNumber(next)
      announce(next + ' على ' + room)
    })
    return () => stop()
  }, [room])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}` },
                  { why: "updater بس: الشاشة صح والسماعة واقفة", code: R`import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      setNumber(n => n + 1)
      announce(number + 1 + ' على ' + room)
    })
    return () => stop()
  }, [room])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}` },
                  { why: "السماعة جوه الـ updater: بتقول كل رقم مرتين", code: R`import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      setNumber(n => {
        announce(n + 1 + ' على ' + room)
        return n + 1
      })
    })
    return () => stop()
  }, [room])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}` },
                  { why: "العيادة ناقصة", code: R`import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      const next = number + 1
      setNumber(next)
      announce(next + ' على ' + room)
    })
    return () => stop()
  }, [number])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}` },
                  { why: "من غير cleanup: كل دوسة بتتسمع كذا مرة", code: R`import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      const next = number + 1
      setNumber(next)
      announce(next + ' على ' + room)
    })
  }, [number, room])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}` },
                  { why: "effect بيعلن الرقم: تغيير العيادة لوحده بينادي", code: R`import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      setNumber(n => n + 1)
    })
    return () => stop()
  }, [])

  useEffect(() => {
    if (number > 0) announce(number + ' على ' + room)
  }, [number, room])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      const next = number + 1
      setNumber(next)
      announce(next + ' على ' + room)
    })
    return () => stop()
  })

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}`,
                  R`import { useEffect, useRef, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')
  const latest = useRef({ number, room })

  useEffect(() => {
    latest.current = { number, room }
  })

  useEffect(() => {
    const stop = onPress(() => {
      const next = latest.current.number + 1
      setNumber(next)
      announce(next + ' على ' + latest.current.room)
    })
    return () => stop()
  }, [])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useEffect, useState } from 'react'
import { announce, onPress, press } from './wall'

export default function App() {
  const [number, setNumber] = useState(0)
  const [room, setRoom] = useState('عيادة 1')

  useEffect(() => {
    const stop = onPress(() => {
      const next = number + 1
      setNumber(next)
      announce(next + ' على ' + room)
    })
    return () => stop()
  }, [number, room])

  return (
    <main>
      <h3>الدور على {number}</h3>
      <select aria-label="العيادة" value={room} onChange={e => setRoom(e.target.value)}>
        <option>عيادة 1</option>
        <option>عيادة 2</option>
      </select>{' '}
      <button onClick={press}>زرار الحيطة</button>
    </main>
  )
}
//// wall.js
export const listeners = []
export const heard = []

export function onPress(fn) {
  listeners.push(fn)
  return () => listeners.splice(listeners.indexOf(fn), 1)
}

export function press() {
  for (const fn of [...listeners]) fn()
}

export function announce(text) {
  heard.push(text)
  console.log('السماعة:', text)
}
~~~

- الدالة بتقرا اتنين، فالاتنين في الـ array. تشيل listener وتحط واحد مع كل دوسة: رخيصة.
- **الغلطة الأولى:** updater بس. الشاشة مشيت، والسماعة لسه بتقرا [[number]] من أول رسمة. الـ updater بيحل «احسب اللي بعدها»، مش «اقرا القيمة».
- **الغلطة التانية:** السماعة جوه الـ updater. في [[<StrictMode>]] الـ updater بيتنفّذ مرتين، فالناس هتسمع كل رقم مرتين.
- **الغلطة التالتة:** effect بيراقب الرقم ويعلن. غيّر العيادة لوحدها: السماعة هتنادي من غير ما حد يدوس.
- ومشهورة على النت: [[latest.current = number]] في جسم الـ component. الرسم حساب بس، والـ ref بيتكتب في effect أو handler (درس «useRef»).` },
            { lvl: "تطبيق", t: R`**حجزين، والشاشة فيها واحد.** دوس «احجز لسلمى» وبعدها على طول «احجز لكريم»، واستنى: الاتنين اتحفظوا في السيرفر، وواحد بس باين. (من قسم ٢ و ٤)`,
              done: R`الاتنين باينين، أيًا كان مين رد الأول. و«جاهز» لما الاتنين يخلصوا بس.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'
import { save } from './server'

export default function App() {
  const [names, setNames] = useState([])
  const [isBusy, setIsBusy] = useState(0)

  async function handleAdd(name) {
    setIsBusy(isBusy + 1)
    const saved = await save(name)
    setNames([...names, saved])
    setIsBusy(isBusy - 1)
  }

  return (
    <main>
      <button onClick={() => handleAdd('سلمى')}>احجز لسلمى</button>{' '}
      <button onClick={() => handleAdd('كريم')}>احجز لكريم</button>
      <p>{isBusy > 0 ? 'بيحفظ...' : 'جاهز'}</p>
      <ol>{names.map((name, i) => <li key={i}>{name}</li>)}</ol>
    </main>
  )
}
//// server.js
const delays = { سلمى: 1200, كريم: 600 }

export function save(name) {
  console.log('POST', name)
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('السيرفر حفظ', name)
      resolve(name)
    }, delays[name])
  })
}`,
                checks: [
                  { say: R`واحد لوحده: بيظهر`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await click($$('main button')[0]); await pass(1300); return $$('main li').length === 1 && text('main li').includes('سلمى') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الاتنين ورا بعض: الاتنين باينين`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await click($$('main button')[0]); await click($$('main button')[1]); await pass(1300); const t = $$('main li').map(x => x.textContent); return t.length === 2 && t.includes('سلمى') && t.includes('كريم') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`ونفس الزرار مرتين`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await click($$('main button')[1]); await click($$('main button')[1]); await pass(700); return $$('main li').length === 2 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«بيحفظ» لحد ما آخر واحد يخلص، وبعدها «جاهز»`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await click($$('main button')[0]); await click($$('main button')[1]); await pass(700); if (!text('main p').includes('بيحفظ')) return false; await pass(700); return text('main p').includes('جاهز') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "القايمة اتحلّت، والعداد لأ", code: R`import { useState } from 'react'
import { save } from './server'

export default function App() {
  const [names, setNames] = useState([])
  const [isBusy, setIsBusy] = useState(0)

  async function handleAdd(name) {
    setIsBusy(isBusy + 1)
    const saved = await save(name)
    setNames(old => [...old, saved])
    setIsBusy(isBusy - 1)
  }

  return (
    <main>
      <button onClick={() => handleAdd('سلمى')}>احجز لسلمى</button>{' '}
      <button onClick={() => handleAdd('كريم')}>احجز لكريم</button>
      <p>{isBusy > 0 ? 'بيحفظ...' : 'جاهز'}</p>
      <ol>{names.map((name, i) => <li key={i}>{name}</li>)}</ol>
    </main>
  )
}
//// server.js
const delays = { سلمى: 1200, كريم: 600 }

export function save(name) {
  console.log('POST', name)
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('السيرفر حفظ', name)
      resolve(name)
    }, delays[name])
  })
}` },
                  { why: "بيخزّن قبل ما السيرفر يرد، وبالقديمة", code: R`import { useState } from 'react'
import { save } from './server'

export default function App() {
  const [names, setNames] = useState([])
  const [isBusy, setIsBusy] = useState(0)

  async function handleAdd(name) {
    setIsBusy(n => n + 1)
    const saved = await save(name)
    setNames([...names, saved])
    setIsBusy(n => n - 1)
  }

  return (
    <main>
      <button onClick={() => handleAdd('سلمى')}>احجز لسلمى</button>{' '}
      <button onClick={() => handleAdd('كريم')}>احجز لكريم</button>
      <p>{isBusy > 0 ? 'بيحفظ...' : 'جاهز'}</p>
      <ol>{names.map((name, i) => <li key={i}>{name}</li>)}</ol>
    </main>
  )
}
//// server.js
const delays = { سلمى: 1200, كريم: 600 }

export function save(name) {
  console.log('POST', name)
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('السيرفر حفظ', name)
      resolve(name)
    }, delays[name])
  })
}` },
                  { why: "العداد بقى صفر مع أول رد", code: R`import { useState } from 'react'
import { save } from './server'

export default function App() {
  const [names, setNames] = useState([])
  const [isBusy, setIsBusy] = useState(0)

  async function handleAdd(name) {
    setIsBusy(n => n + 1)
    const saved = await save(name)
    setNames(old => [...old, saved])
    setIsBusy(0)
  }

  return (
    <main>
      <button onClick={() => handleAdd('سلمى')}>احجز لسلمى</button>{' '}
      <button onClick={() => handleAdd('كريم')}>احجز لكريم</button>
      <p>{isBusy > 0 ? 'بيحفظ...' : 'جاهز'}</p>
      <ol>{names.map((name, i) => <li key={i}>{name}</li>)}</ol>
    </main>
  )
}
//// server.js
const delays = { سلمى: 1200, كريم: 600 }

export function save(name) {
  console.log('POST', name)
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('السيرفر حفظ', name)
      resolve(name)
    }, delays[name])
  })
}` },
                  { why: "بيزوّد من غير ما يستنى السيرفر، والعداد نسي ينقص", code: R`import { useState } from 'react'
import { save } from './server'

export default function App() {
  const [names, setNames] = useState([])
  const [isBusy, setIsBusy] = useState(0)

  async function handleAdd(name) {
    setIsBusy(n => n + 1)
    save(name)
    setNames(old => [...old, name])
  }

  return (
    <main>
      <button onClick={() => handleAdd('سلمى')}>احجز لسلمى</button>{' '}
      <button onClick={() => handleAdd('كريم')}>احجز لكريم</button>
      <p>{isBusy > 0 ? 'بيحفظ...' : 'جاهز'}</p>
      <ol>{names.map((name, i) => <li key={i}>{name}</li>)}</ol>
    </main>
  )
}
//// server.js
const delays = { سلمى: 1200, كريم: 600 }

export function save(name) {
  console.log('POST', name)
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('السيرفر حفظ', name)
      resolve(name)
    }, delays[name])
  })
}` }
                ],
                also: [R`import { useState } from 'react'
import { save } from './server'

export default function App() {
  const [names, setNames] = useState([])
  const [isBusy, setIsBusy] = useState(0)

  async function handleAdd(name) {
    setIsBusy(n => n + 1)
    save(name).then(saved => {
      setNames(old => old.concat(saved))
      setIsBusy(n => n - 1)
    })
  }

  return (
    <main>
      <button onClick={() => handleAdd('سلمى')}>احجز لسلمى</button>{' '}
      <button onClick={() => handleAdd('كريم')}>احجز لكريم</button>
      <p>{isBusy > 0 ? 'بيحفظ...' : 'جاهز'}</p>
      <ol>{names.map((name, i) => <li key={i}>{name}</li>)}</ol>
    </main>
  )
}
//// server.js
const delays = { سلمى: 1200, كريم: 600 }

export function save(name) {
  console.log('POST', name)
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('السيرفر حفظ', name)
      resolve(name)
    }, delays[name])
  })
}`,
                  R`import { useState } from 'react'
import { save } from './server'

export default function App() {
  const [names, setNames] = useState([])
  const [asked, setAsked] = useState(0)
  const isBusy = asked - names.length

  async function handleAdd(name) {
    setAsked(n => n + 1)
    const saved = await save(name)
    setNames(old => [...old, saved])
  }

  return (
    <main>
      <button onClick={() => handleAdd('سلمى')}>احجز لسلمى</button>{' '}
      <button onClick={() => handleAdd('كريم')}>احجز لكريم</button>
      <p>{isBusy > 0 ? 'بيحفظ...' : 'جاهز'}</p>
      <ol>{names.map((name, i) => <li key={i}>{name}</li>)}</ol>
    </main>
  )
}
//// server.js
const delays = { سلمى: 1200, كريم: 600 }

export function save(name) {
  console.log('POST', name)
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('السيرفر حفظ', name)
      resolve(name)
    }, delays[name])
  })
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useState } from 'react'
import { save } from './server'

export default function App() {
  const [names, setNames] = useState([])
  const [isBusy, setIsBusy] = useState(0)

  async function handleAdd(name) {
    setIsBusy(n => n + 1)
    const saved = await save(name)
    setNames(old => [...old, saved])
    setIsBusy(n => n - 1)
  }

  return (
    <main>
      <button onClick={() => handleAdd('سلمى')}>احجز لسلمى</button>{' '}
      <button onClick={() => handleAdd('كريم')}>احجز لكريم</button>
      <p>{isBusy > 0 ? 'بيحفظ...' : 'جاهز'}</p>
      <ol>{names.map((name, i) => <li key={i}>{name}</li>)}</ol>
    </main>
  )
}
//// server.js
const delays = { سلمى: 1200, كريم: 600 }

export function save(name) {
  console.log('POST', name)
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('السيرفر حفظ', name)
      resolve(name)
    }, delays[name])
  })
}
~~~

- السطر اللي بعد [[await]] لسه في رسمة الدوسة. الدوستين اتداسوا قبل أي رد، فالاتنين شايفين [[names]] فاضية، وآخر رد بيكسب.
- الـ updater بيزوّد على اللي موجود ساعة الرد.
- **الغلطة الشائعة:** تصلّح القايمة وتنسى العداد. [[isBusy - 1]] بعد [[await]] نفس الباج: «جاهز» أو «بيحفظ» في غير وقتها.` },
            { lvl: "تطبيق", t: R`**«علاج» عمل باج:** حد قرا الفرع والرسالة من ref «عشان ياخد الأحدث». ابعت للنخيل وبدّل لورد قبل الثانيتين: راحت ورد، وفاضية. رجّع كل رسالة لصاحبها. (من قسم ٥)`,
              done: R`الرسالة بتروح للفرع والكلام اللي كانوا موجودين ساعة الدوسة، والتراجع لسه شغال.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useEffect, useRef, useState } from 'react'
import { send } from './server'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [text, setText] = useState('')
  const timers = useRef([])
  const latest = useRef({ room, text })

  useEffect(() => {
    latest.current = { room, text }
  })

  function handleSend() {
    timers.current.push(setTimeout(() => send(latest.current.room, latest.current.text), 2000))
    setText('')
  }

  function handleUndo() {
    clearTimeout(timers.current.pop())
  }

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <input aria-label="رسالة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleSend}>ابعت</button>{' '}
      <button onClick={handleUndo}>رجّع آخر واحدة</button>
    </main>
  )
}
//// server.js
export const sent = []

export function send(room, text) {
  sent.push(room + ': ' + text)
  console.log('راحت', room + ': ' + text)
}`,
                checks: [
                  { say: R`ابعت وبدّل الفرع: راحت للأول وبكلامها`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const { sent } = exports('server'); await type('main input', 'وصلنا'); await click($$('main button')[0]); await type('main select', 'ورد'); await pass(2100); return sent.join() === 'النخيل: وصلنا' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`رسالتين لفرعين ورا بعض: كل واحدة لمكانها`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const { sent } = exports('server'); await type('main input', 'أ'); await click($$('main button')[0]); await type('main select', 'ورد'); await type('main input', 'ب'); await click($$('main button')[0]); await pass(2100); return sent.join('|') === 'النخيل: أ|ورد: ب' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`لسه بتستنى ثانيتين`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const { sent } = exports('server'); await type('main input', 'صبر'); await click($$('main button')[0]); await pass(1500); if (sent.length) return false; await pass(600); return sent.length === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«رجّع» بتلغي آخر واحدة بس`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { const { sent } = exports('server'); await type('main input', 'أ'); await click($$('main button')[0]); await type('main input', 'ب'); await click($$('main button')[0]); await click($$('main button')[1]); await pass(2100); return sent.join() === 'النخيل: أ' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` }
                ],
                bad: [
                  { why: "الفرع اتصلّح، والكلام لسه من الـ ref", code: R`import { useEffect, useRef, useState } from 'react'
import { send } from './server'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [text, setText] = useState('')
  const timers = useRef([])
  const latest = useRef(text)

  useEffect(() => {
    latest.current = text
  })

  function handleSend() {
    timers.current.push(setTimeout(() => send(room, latest.current), 2000))
    setText('')
  }

  function handleUndo() {
    clearTimeout(timers.current.pop())
  }

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <input aria-label="رسالة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleSend}>ابعت</button>{' '}
      <button onClick={handleUndo}>رجّع آخر واحدة</button>
    </main>
  )
}
//// server.js
export const sent = []

export function send(room, text) {
  sent.push(room + ': ' + text)
  console.log('راحت', room + ': ' + text)
}` },
                  { why: "بتتبعت على طول: مفيش وقت للتراجع", code: R`import { useRef, useState } from 'react'
import { send } from './server'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [text, setText] = useState('')
  const timers = useRef([])

  function handleSend() {
    send(room, text)
    setText('')
  }

  function handleUndo() {
    clearTimeout(timers.current.pop())
  }

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <input aria-label="رسالة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleSend}>ابعت</button>{' '}
      <button onClick={handleUndo}>رجّع آخر واحدة</button>
    </main>
  )
}
//// server.js
export const sent = []

export function send(room, text) {
  sent.push(room + ': ' + text)
  console.log('راحت', room + ': ' + text)
}` },
                  { why: "رسالة بتلغي اللي قبلها", code: R`import { useRef, useState } from 'react'
import { send } from './server'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [text, setText] = useState('')
  const timers = useRef([])

  function handleSend() {
    clearTimeout(timers.current.at(-1))
    timers.current.push(setTimeout(() => send(room, text), 2000))
    setText('')
  }

  function handleUndo() {
    clearTimeout(timers.current.pop())
  }

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <input aria-label="رسالة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleSend}>ابعت</button>{' '}
      <button onClick={handleUndo}>رجّع آخر واحدة</button>
    </main>
  )
}
//// server.js
export const sent = []

export function send(room, text) {
  sent.push(room + ': ' + text)
  console.log('راحت', room + ': ' + text)
}` },
                  { why: "effect بيبعت لما الكلام يقف: مع كل كتابة", code: R`import { useEffect, useRef, useState } from 'react'
import { send } from './server'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [text, setText] = useState('')
  const timers = useRef([])

  useEffect(() => {
    const id = setTimeout(() => send(room, text), 2000)
    timers.current.push(id)
    return () => clearTimeout(id)
  }, [room, text])

  function handleSend() {
    setText('')
  }

  function handleUndo() {
    clearTimeout(timers.current.pop())
  }

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <input aria-label="رسالة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleSend}>ابعت</button>{' '}
      <button onClick={handleUndo}>رجّع آخر واحدة</button>
    </main>
  )
}
//// server.js
export const sent = []

export function send(room, text) {
  sent.push(room + ': ' + text)
  console.log('راحت', room + ': ' + text)
}` }
                ],
                also: [R`import { useRef, useState } from 'react'
import { send } from './server'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [text, setText] = useState('')
  const timers = useRef([])

  function handleSend() {
    const message = { room, text }
    const id = setTimeout(() => send(message.room, message.text), 2000)
    timers.current.push(id)
    setText('')
  }

  function handleUndo() {
    clearTimeout(timers.current.pop())
  }

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <input aria-label="رسالة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleSend}>ابعت</button>{' '}
      <button onClick={handleUndo}>رجّع آخر واحدة</button>
    </main>
  )
}
//// server.js
export const sent = []

export function send(room, text) {
  sent.push(room + ': ' + text)
  console.log('راحت', room + ': ' + text)
}`,
                  R`import { useRef, useState } from 'react'
import { send } from './server'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [text, setText] = useState('')
  const timers = useRef([])

  function handleSend() {
    timers.current.push(setTimeout(send, 2000, room, text))
    setText('')
  }

  function handleUndo() {
    clearTimeout(timers.current.pop())
  }

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <input aria-label="رسالة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleSend}>ابعت</button>{' '}
      <button onClick={handleUndo}>رجّع آخر واحدة</button>
    </main>
  )
}
//// server.js
export const sent = []

export function send(room, text) {
  sent.push(room + ': ' + text)
  console.log('راحت', room + ': ' + text)
}`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useRef, useState } from 'react'
import { send } from './server'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [text, setText] = useState('')
  const timers = useRef([])

  function handleSend() {
    timers.current.push(setTimeout(() => send(room, text), 2000))
    setText('')
  }

  function handleUndo() {
    clearTimeout(timers.current.pop())
  }

  return (
    <main>
      <select aria-label="الفرع" value={room} onChange={e => setRoom(e.target.value)}>
        <option>النخيل</option>
        <option>ورد</option>
      </select>{' '}
      <input aria-label="رسالة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={handleSend}>ابعت</button>{' '}
      <button onClick={handleUndo}>رجّع آخر واحدة</button>
    </main>
  )
}
//// server.js
export const sent = []

export function send(room, text) {
  sent.push(room + ': ' + text)
  console.log('راحت', room + ': ' + text)
}
~~~

- [[room]] و [[text]] بتوع الدالة هما بالظبط اللي كانوا على الشاشة ساعة الدوسة. الـ closure هنا بيخدمك.
- [[setText('')]] مبتمسحش الرسالة اللي مستنية: بتطلب رسمة جديدة، والدالة القديمة قيمتها معاها.
- **الغلطة الشائعة:** تعامل كل قيمة قديمة كباج. اسأل الأول: ده جزء من اللي المستخدم طلبه؟` },
            { lvl: "تحدي", t: R`**مين علاجه إيه؟** ٥ بلاغات. اكتب لكل واحد: القيمة القديمة غلط ولا صح، ومين ماسك الدالة، والعلاج. (من قسم ٢ و ٤ و ٥)

1. عداد دقايق بـ [[setInterval]] واقف على ١.
2. اختصار [[/]] بيفتح البحث، وبيستخدم اللغة اللي الصفحة فتحت بيها.
3. فاتورة بتتطبع بعد ٥ ثواني، والعميل غيّر الكمية في النص. اتطبعت بالكمية القديمة.
4. خط السيرفر بيشغّل صوت مع كل رسالة، حتى بعد الكتم. ولو [[isMuted]] في الـ array، الخط بيقفل ويفتح مع كل كتم.
5. زرار جوه component ملفوف في [[memo]] بمقارنة بالإيد، وبينادي على اسم مش موجود.`,
              done: R`٥ صفوف، وكل علاج معاه السبب. وواحد منهم علاجه لسه مجاش: قول اسمه.`,
              sol: R`| | القديمة | مين ماسك الدالة | العلاج |
|---|---|---|---|
| 1 | غلط | الـ interval | updater: محتاج القيمة عشان يحسب اللي بعدها بس |
| 2 | غلط | [[window]] | اللغة في الـ array، listener جديد رخيص |
| 3 | صح | [[setTimeout]] | مفيش. الفاتورة لازم تطلع بالكمية اللي اتطلبت بيها. لو المطلوب غير كده، اقفل تغيير الكمية بعد الدوسة |
| 4 | غلط | خط السيرفر | [[useEffectEvent]]، الدرس الجاي: إعادة الـ effect هنا بتقفل خط شغال |
| 5 | غلط | الـ component المحفوظ | امسح المقارنة، وثبّت الدالة بـ [[useCallback]] بـ array صادقة |

**الغلطة الشائعة:** ٣ شكلها زي الباقي، فتتصلّح «بالأحدث». اللي بيفرّقها سؤال قسم ٥: دي حاجة المستخدم طلبها خلاص.` }
          ],
          sol: R`٣ بدل ٧. الدالة الوحيدة من أول رسمة، و [[step]] فيها ١. العدد نفسه مشي صح، لأن الـ updater مبيقراهوش من الرسمة. قيمة واحدة بقت قديمة، والتانية لأ، في نفس السطر.`,
          ref: [{ t: "React: State as a Snapshot", url: "https://react.dev/learn/state-as-a-snapshot" }, { t: "React: why is suppressing the dependency linter so dangerous?", url: "https://react.dev/learn/removing-effect-dependencies#why-is-suppressing-the-dependency-linter-so-dangerous" }]
        },
        {
          cmd: "useEffectEvent",
          title: "effect يقرا آخر قيمة من غير ما يتعاد",
          learn: R`تفصل في الـ effect بين اللي يعيده واللي يتقرا بس، وتطلّع التاني في [[useEffectEvent]]، وتعرف فين ممنوع تناديها.`,
          out: R`خط شات بيفضل مفتوح وإنت بتكتم الصوت، والكتم بيشتغل من أول رسالة.`,
          pre: [{ to: "react/stale closure", why: R`ليه الدالة بتشوف القديم` }, { to: "react/dependency array", why: R`كل اللي الـ effect بيقراه مكانه الـ array` }],
          desc: R`ساعات جزء من الـ effect محتاج قيمة، بس تغييرها ميستاهلش نعيد الشغل كله. [[useEffectEvent]] بتلف الجزء ده في دالة بتشوف آخر قيمة، والـ effect مبيراقبهاش. فالـ array تفضل صادقة وقصيرة.`,
          example: R`import { useEffect, useEffectEvent, useState } from 'react'

export default function Timer() {
  const [seconds, setSeconds] = useState(0)
  const [step, setStep] = useState(1)

  const onTick = useEffectEvent(() => {
    setSeconds(seconds + step)
  })

  useEffect(() => {
    console.log('timer جديد')
    const id = setInterval(() => onTick(), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <main>
      <h3>{seconds}</h3>
      <button onClick={() => setStep(step + 1)}>كل ثانية {step}</button>
    </main>
  )
}`,
          try: R`زوّد الخطوة ٣ مرات وبص على الـ Console: كام «timer جديد»؟ وبعدها انقل سطر [[setSeconds]] مكان [[onTick()]]، واكتب الـ array الصادقة، وعيد.`,
          flag: "script",
          deep: {
            why: R`الـ array لازم تقول كل اللي الـ effect بيقراه. فأي قيمة تقراها بتعيده، حتى لو عايز تبص عليها بس. من غير [[useEffectEvent]] كنت هتختار بين خط بيتقفل وقيمة قديمة.`,
            how: R`بعد كل رسمة React بتعدّل الصفحة، وتبدّل اللي جوه الـ effect event بنسخة الرسمة دي، وبعدها بس تشغّل الـ effects. فأي effect أو timer أو listener بيناديها بيلاقي آخر [[props]] و state. ولأنها مش حاجة جاية من الرسم في نظر الـ lint، مش بتتكتب في الـ array، فمفيش حاجة تعيد الـ effect بسببها.`,
            when: R`خط أو timer أو listener مفتوح، وجواه سطر محتاج إعداد بيتغير.`,
            mistakes: R`تلفّ بيها حاجة لازم تعيد الشغل (قسم ٦). تقرا جواها القيمة اللي سببت الشغل بدل ما تبعتها (قسم ٣). تناديها من [[onClick]] (قسم ٥).`
          },
          teach: R`## المشكلة: كتم الصوت بيقفل الخط

شات الاستقبال مفتوح مع سيرفر الفرع، وكل رسالة ليها صوت. دوس «اكتم» كام مرة:

~~~react 170 App.jsx
import { useEffect, useState } from 'react'
import { connect } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const close = connect(room, message => {
      console.log(isMuted ? 'رسالة (ساكت)' : 'رسالة (بصوت)', message)
    })
    return () => close()
  }, [room, isMuted])

  return (
    <main>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>
    </main>
  )
}
//// chat.js
let next = 1

export function connect(room, onMessage) {
  const id = next++
  console.log('فتح خط', id, room)
  const timer = setInterval(() => onMessage(room + ' بيقول أهلًا'), 3000)
  return function close() {
    clearInterval(timer)
    console.log('قفل خط', id)
  }
}
~~~

كل كتمة: قفل وفتح، وأي رسالة وصلت في النص ضاعت. شيل [[isMuted]] من الـ array؟ الخط يثبت، والكتم يبطّل يشتغل: قيمة قديمة.

---

## ١. سؤال لكل سطر: يعيد الشغل، ولا يتقرا بس؟

الـ handler بيشتغل لما حد يدوس. غيّر الـ state قد ما تحب، مش هيشتغل لوحده. الـ effect عكسه: أي قيمة بيقراها تتغير، يعيد نفسه عشان يفضل ماشي معاها.

بص على اللي جوه الـ effect:

- **[[room]]:** اتغيرت؟ لازم خط جديد. تعيد الشغل.
- **[[isMuted]]:** اتغيرت؟ الخط زي ما هو، والرسالة الجاية بس تعرف. تتقرا.

السطر التاني شكله handler: حاجة حصلت (وصلت رسالة)، فنرد بآخر حال. بس اللي ناداه الخط، مش المستخدم.

---

## ٢. [[useEffectEvent]]: طلّع الجزء اللي بيتقرا بس

~~~jsx
import { useEffect, useEffectEvent, useState } from 'react'

const onMessage = useEffectEvent(message => {
  console.log(isMuted ? 'رسالة (ساكت)' : 'رسالة (بصوت)', message)
})

useEffect(() => {
  const close = connect(room, message => onMessage(message))
  return () => close()
}, [room])
~~~

حطهم في الصندوق مكان الـ effect، واكتم وارجع: خط واحد، والرسالة الجاية «ساكت». غيّر الفرع: خط جديد، زي ما لازم.

- [[onMessage]] اسمها Effect Event. بتقرا آخر [[isMuted]] كل ما تتنادى.
- **مش في الـ array**، والـ lint عارفها ومبيطلبهاش. دي مش تسكيت: الـ effect فعلًا مبقاش بيقرا [[isMuted]].
- الاسم بـ [[on]]: دي رد على حاجة حصلت.

---

## ٣. القيمة اللي سببت الشغل ابعتها، ومتقراهاش

بنرحّب بعد ثانيتين من الدخول. استنى أول رسالة، وبعدها دوس «ورد» و«النخيل» ورا بعض على طول:

~~~react 150 App.jsx
import { useEffect, useEffectEvent, useState } from 'react'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [staff, setStaff] = useState(2)

  const onEnter = useEffectEvent(entered => {
    console.log('دخلت ' + entered + '، وإنت دلوقتي في ' + room + '، وفيه ' + staff + ' موظف')
  })

  useEffect(() => {
    setTimeout(() => onEnter(room), 2000)
  }, [room])

  return (
    <main>
      <button onClick={() => setRoom('ورد')}>ورد</button>{' '}
      <button onClick={() => setRoom('النخيل')}>النخيل</button>{' '}
      <button onClick={() => setStaff(staff + 1)}>موظف جه ({staff})</button>
      <h3>{room}</h3>
    </main>
  )
}
~~~

~~~text الـ Console
دخلت النخيل، وإنت دلوقتي في النخيل، وفيه 2 موظف
دخلت ورد، وإنت دلوقتي في النخيل، وفيه 2 موظف
دخلت النخيل، وإنت دلوقتي في النخيل، وفيه 2 موظف
~~~

بص على التانية. [[entered]] هي القيمة اللي الـ effect اشتغل عشانها: ورد. و [[room]] جوه الدالة آخر قيمة: النخيل. لو كتبت [[room]] مكان [[entered]]، دخولك لورد كان هيتسجل باسم النخيل. (الـ timer من غير cleanup هنا بقصد، عشان تشوف الاتنين.)

- **سبب الشغل** (الفرع، رابط الصفحة) يفضل في الـ array، ويتبعت parameter.
- **الباقي** (عدد الموظفين) يتقرا جوه الدالة.

---

## ٤. timer و listener بآخر قيمة

### timer مبيبدأش من الأول

المسودة بتتحفظ كل ٣ ثواني. مع [[[text]]] في الـ array، كل حرف كان هيبدأ الـ ٣ ثواني من الأول، واللي بيكتب من غير توقف مكانش هيتحفظله حاجة.

~~~react 130 App.jsx
import { useEffect, useEffectEvent, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')

  const onSave = useEffectEvent(() => {
    console.log('اتحفظ «' + text + '»')
  })

  useEffect(() => {
    const id = setInterval(() => onSave(), 3000)
    return () => clearInterval(id)
  }, [])

  return <textarea aria-label="مسودة" value={text} onChange={e => setText(e.target.value)} />
}
~~~

### listener مرة واحدة

شات Enter اللي في «stale closure» كان بيركّب listener جديد مع كل حرف. بالشكل ده بيتركّب مرة، ولسه شايف آخر [[room]] و [[text]]:

~~~jsx
const onKey = useEffectEvent(e => {
  if (e.key !== 'Enter') return
  console.log('راحت ' + room + ': «' + text + '»')
})

useEffect(() => {
  const handleKey = e => onKey(e)
  window.addEventListener('keydown', handleKey)
  return () => window.removeEventListener('keydown', handleKey)
}, [])
~~~

افتح أول صندوق هناك، وحطهم مكان الـ effect، وزوّد [[useEffectEvent]] في الـ [[import]]. وجرّب: ورد، وكلمة، و Enter.

الـ event بيتبعت parameter، زي [[entered]] فوق. وهناك [[[room, text]]] كانت كفاية، لأن تبديل listener رخيص. ده بيلزم لما الإعادة بتخسّر: خط، أو timer، أو مكتبة تقيلة.

---

## ٥. ٣ أماكن ممنوعة

### في الـ array

~~~text ESLint
Functions returned from $__btuseEffectEvent$__bt must not be included in the dependency array. Remove $__btonSave$__bt from the list.
~~~

لو سبتها، مفيش خطأ وقت التشغيل، والـ effect بيتعاد **كل رسمة**: الدالة جديدة كل مرة بقصد.

### من [[onClick]]، أو تتبعت لـ component تاني

~~~text ESLint
$__btonSave$__bt is a function created with React Hook "useEffectEvent", and can only be called from Effects and Effect Events in the same component.
~~~

زرار «احفظ دلوقتي» محتاج نفس الشغل؟ اكتب دالة عادية [[save]]، والزرار يناديها، و [[onSave]] تناديها.

### وقت الرسم

~~~text الشاشة بتقف
Error: A function wrapped in useEffectEvent can't be called during rendering.
~~~

القيمة اللي محتاجها وقت الرسم معاك أصلًا: [[text]].

---

## ٦. دي مش طريقة تسكّت بيها الـ lint

واحد عايز [[[]]]، فلفّ الـ effect كله:

~~~jsx
const onStart = useEffectEvent(() => connect(room, showMessage))

useEffect(() => {
  const close = onStart()
  return () => close()
}, []) // ✗ الخط واقف على النخيل
~~~

الـ lint مبيشتكيش، والشاشة تقول «شات ورد» والرسايل من النخيل. ارجع لسؤال قسم ١: [[room]] بتعيد الشغل، فمكانها الـ effect والـ array.

---

## الخلاصة

- كل سطر في الـ effect: يعيد الشغل، ولا يتقرا بس؟ التاني يطلع في [[useEffectEvent]].
- سبب الشغل parameter. الباقي يتقرا جواها.
- من effect بس، وفي نفس الـ component.

---

## للرجوع: من جوه، والحدود

### [[useEffectEvent(callback)]]

- بترجّع دالة بنفس الـ parameters. hook عادي: في أول الـ component.
- بتتنادى من أي effect ([[useEffect]] و [[useLayoutEffect]] و [[useInsertionEffect]])، ومن timer أو listener اتعملوا جواه، ومن Effect Event تانية.
- متتبعتش لـ custom hook: الـ lint بيرفض. ابعت دالة عادية، والـ hook يلفّها جواه بـ [[useEffectEvent(fn)]].
- مستقرة من React 19.2.

### ليه مش ثابتة زي [[setState]]؟

لو كانت ثابتة، كنت هتقدر تحطها في أي array من غير ما تحس. React بتغيّرها كل رسمة عشان الغلطة تبان. هي جزء من الـ effect بتاعها، مش دالة للاستعمال العام.

### نسخة React أقدم؟

هتلاقي ref بيتكتب فيه آخر قيمة في effect من غير array، والـ timer بيقرا [[latestRef.current]]. نفس الفكرة بسطور أكتر، ومفيش lint بيراجعها.`,
          lines: [
            R`هات التلات hooks من React.`,
            R`عداد كل ثانية بيزيد بخطوة إنت بتغيّرها.`,
            R`العدد اللي ظاهر على الشاشة.`,
            R`بيزيد كام في كل ثانية.`,
            R`الجزء اللي بيتقرا بس.`,
            R`بيشوف آخر [[seconds]] و [[step]].`,
            R`قفلة الدالة.`,
            R`الشغل اللي بيفضل مفتوح.`,
            R`علامة تعدّ بيها الـ timer اتفتح كام مرة.`,
            R`كل ثانية ينادي الـ Effect Event.`,
            R`cleanup: وقّف الـ timer لما الصفحة تتقفل.`,
            R`فاضية بصدق: مبيقراش حاجة من الرسمة.`,
            R`من هنا لآخره اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين كل اللي جواه.`,
            R`العدد، وبيتغير مع كل ثانية.`,
            R`بيغيّر الخطوة، والـ timer شغال زي ما هو.`,
            R`قفلة [[main]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**يعيد ولا يتقرا؟** ٣ effects في برنامج عيادة. لكل قيمة تحتها خط بالاسم، قول: تعيد الشغل، ولا تتقرا بس. وبعدها اكتب الـ array. (من قسم ١)

1. بيفتح خط مع [[serverUrl]]، ومع كل نداء بيشغّل صوت بعلو [[volume]].
2. بيسأل السيرفر كل [[seconds]] ثانية عن الدور، ومش بيسأل لو [[isPaused]].
3. بيسجّل إن [[page]] اتفتحت، ومعاها [[userName]].`,
              done: R`٣ arrays، ولكل قيمة جملة: إيه اللي يحصل لو اتغيرت لوحدها.`,
              sol: R`| | تعيد | تتقرا | الـ array |
|---|---|---|---|
| 1 | [[serverUrl]] | [[volume]] | [[[serverUrl]]] |
| 2 | [[seconds]] | [[isPaused]] | [[[seconds]]] |
| 3 | [[page]] | [[userName]] | [[[page]]] |

- **2 ليها إجابتين.** لو الوقفة قصيرة، اقراها جوه الـ Effect Event، والـ timer يفضل ماشي من غير طلبات. ولو بتوقف ساعات، خلّيها تعيد: [[if (isPaused) return]] في أول الـ effect، وهي في الـ array، فمفيش timer شغال من غير لازمة.
- **3:** غيّر الاسم في الإعدادات، والصفحة هي هي. زيارة جديدة هتبقى كدب في التقرير.

**الغلطة الشائعة:** تختار على حسب «عايز الـ effect يشتغل كام مرة». ابدأ بالسؤال التاني: لو القيمة دي اتغيرت لوحدها، الشغل القديم بقى غلط؟` },
            { lvl: "تطبيق", t: R`**الكتم وتكبير الخط بيقفلوا الشات.** خلّي الخط يتغير مع الفرع بس، وكل رسالة تتعرض بآخر صوت وآخر حجم. [[chat.js]] زي ما هو. (من قسم ٢ و ٦)`,
              done: R`كتم وتكبير على نفس رقم الخط، والرسالة اللي بعدهم «ساكت» وبالحجم الجديد. وغيّر الفرع: خط جديد.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { connect, notify, say } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  useEffect(() => {
    const close = connect(room, text => {
      notify(text, isMuted ? 'ساكت' : 'بصوت', size)
    })
    return () => close()
  }, [room, isMuted, size])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}`,
                checks: [
                  { say: R`كتم وتكبير: نفس الخط`, run: R`const { lines } = exports('chat'), id = lines[0].id, b = $$('main button'); await click(b[1]); await click(b[2]); return lines.length === 1 && lines[0].id === id && text('main').includes('شغّل')` },
                  { say: R`الرسالة اللي بعدهم: ساكت وبالحجم الجديد`, run: R`const { say, shown } = exports('chat'), b = $$('main button'); await click(b[1]); await click(b[2]); say('تمام'); const m = shown.at(-1); return !!m && m.sound === 'ساكت' && m.size > 16 && m.text.includes('تمام')` },
                  { say: R`غيّر الفرع: خط واحد، بالفرع الجديد`, run: R`const { lines, say, shown } = exports('chat'); await click($$('main button')[0]); say('أهلًا'); return lines.length === 1 && lines[0].room === 'ورد' && shown.at(-1).text.includes('ورد')` },
                  { say: R`رسالة واحدة لكل مرة`, run: R`const { say, shown } = exports('chat'); await click($$('main button')[1]); const n = shown.length; say('واحد'); return shown.length === n + 1` },
                  { say: R`شاشتين: كل واحدة بالصوت بتاعها`, run: R`const { say, shown } = exports('chat'); await render('App'); await click($$('main button')[1]); say('أهلًا'); return shown.slice(-2).map(m => m.sound).sort().join() === 'بصوت,ساكت'` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current ===? (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` }
                ],
                bad: [
                  { why: "آخر قيم في ref بيتكتب وقت الرسم", code: R`import { useEffect, useRef, useState } from 'react'
import { connect, notify, say } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  const latest = useRef(null)
  latest.current = { isMuted, size }

  useEffect(() => {
    const close = connect(room, text => {
      notify(text, latest.current.isMuted ? 'ساكت' : 'بصوت', latest.current.size)
    })
    return () => close()
  }, [room])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}` },
                  { why: "الصوت في متغير برّه: الشاشتين بيشاركوه", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { connect, notify, say } from './chat'

const now = { isMuted: false }

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  const onMessage = useEffectEvent(text => {
    notify(text, now.isMuted ? 'ساكت' : 'بصوت', size)
  })

  useEffect(() => {
    const close = connect(room, text => onMessage(text))
    return () => close()
  }, [room])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => { now.isMuted = !isMuted; setIsMuted(!isMuted) }}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}` },
                  { why: "شال القيمتين من الـ array: الكتم مبيشتغلش", code: R`import { useEffect, useState } from 'react'
import { connect, notify, say } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  useEffect(() => {
    const close = connect(room, text => {
      notify(text, isMuted ? 'ساكت' : 'بصوت', size)
    })
    return () => close()
  }, [room])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}` },
                  { why: "لفّ الاتصال كله: الفرع مبيتغيرش", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { connect, notify, say } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  const onConnect = useEffectEvent(() => {
    return connect(room, text => notify(text, isMuted ? 'ساكت' : 'بصوت', size))
  })

  useEffect(() => {
    const close = onConnect()
    return () => close()
  }, [])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}` },
                  { why: "حط الـ Effect Event في الـ array: خط جديد كل رسمة", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { connect, notify, say } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  const onMessage = useEffectEvent(text => {
    notify(text, isMuted ? 'ساكت' : 'بصوت', size)
  })

  useEffect(() => {
    const close = connect(room, text => onMessage(text))
    return () => close()
  }, [room, onMessage])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}` },
                  { why: "الصوت طلع، والحجم لسه في الـ array", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { connect, notify, say } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  const onMessage = useEffectEvent((text, at) => {
    notify(text, isMuted ? 'ساكت' : 'بصوت', at)
  })

  useEffect(() => {
    const close = connect(room, text => onMessage(text, size))
    return () => close()
  }, [room, size])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}` }
                ],
                also: [R`import { useEffect, useEffectEvent, useState } from 'react'
import { connect, notify, say } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  const onMessage = useEffectEvent(text => {
    notify(text, isMuted ? 'ساكت' : 'بصوت', size)
  })

  useEffect(() => {
    const close = connect(room, onMessage)
    return () => close()
  }, [room])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}`,
                  R`import { useEffect, useRef, useState } from 'react'
import { connect, notify, say } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  const latest = useRef({ isMuted, size })

  useEffect(() => {
    latest.current = { isMuted, size }
  })

  useEffect(() => {
    const close = connect(room, text => {
      notify(text, latest.current.isMuted ? 'ساكت' : 'بصوت', latest.current.size)
    })
    return () => close()
  }, [room])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useEffect, useEffectEvent, useState } from 'react'
import { connect, notify, say } from './chat'

export default function App() {
  const [room, setRoom] = useState('النخيل')
  const [isMuted, setIsMuted] = useState(false)
  const [size, setSize] = useState(16)

  const onMessage = useEffectEvent(text => {
    notify(text, isMuted ? 'ساكت' : 'بصوت', size)
  })

  useEffect(() => {
    const close = connect(room, text => onMessage(text))
    return () => close()
  }, [room])

  return (
    <main style={{ fontSize: size }}>
      <h3>شات {room}</h3>
      <button onClick={() => setRoom(room === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>{' '}
      <button onClick={() => setSize(size + 4)}>كبّر الخط</button>{' '}
      <button onClick={() => say('أهلًا')}>خلّي حد يكتب</button>
    </main>
  )
}
//// chat.js
export const lines = []
export const shown = []
let next = 1

export function connect(room, onMessage) {
  const line = { id: next++, room, onMessage }
  lines.push(line)
  console.log('فتح خط', line.id, room)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل خط', line.id)
  }
}

export function say(text) {
  for (const line of [...lines]) line.onMessage(line.room + ': ' + text)
}

export function notify(text, sound, size) {
  shown.push({ text, sound, size })
  console.log(text, '|', sound, '| خط', size)
}
~~~

- [[room]] بتقرر الخط مع مين. [[isMuted]] و [[size]] بيقرروا الرسالة شكلها إيه.
- **الغلطة الأولى:** تشيلهم من الـ array بس. الخط ثابت، والكتم اتقفل على أول قيمة.
- **الغلطة التانية:** تلفّ [[connect]] نفسها. الفرع اتغير في العنوان، والخط لسه مع القديم، والـ lint ساكت.
- **الغلطة التالتة:** تكتب [[onMessage]] في الـ array. هي جديدة كل رسمة، فرجعت لنفس الباج بشكل أوحش.
- **الغلطة الرابعة:** [[latest.current = …]] في جسم الـ component. الرسم مبيكتبش في ref («useRef»). الطريقة القديمة بتكتبه جوه effect، ودي مقبولة هنا.` },
            { lvl: "تطبيق", t: R`**المسودة مبتتحفظش طول ما إنت بتكتب:** كل حرف بيبدأ الـ ٣ ثواني من الأول. خلّيها تحفظ كل ٣ ثواني بالظبط، بآخر كلام. (من قسم ٤)`,
              done: R`اكتب من غير توقف ٩ ثواني: ٣ مرات حفظ، وكل مرة باللي كان مكتوب ساعتها.`,
              work: { react: true, h: 150, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  useEffect(() => {
    const id = setInterval(() => save(text), 3000)
    return () => clearInterval(id)
  }, [text])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}`,
                checks: [
                  { say: R`حرف كل ثانيتين: بتتحفظ برضه`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { saved } = exports('server'); saved.length = 0; for (const t of ['و', 'وص', 'وصل', 'وصلن']) { await type('main textarea', t); await pass(2000) } return saved.length === 2 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`وكل حفظة باللي مكتوب ساعتها`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { saved } = exports('server'); saved.length = 0; await type('main textarea', 'صيام'); await pass(3100); await type('main textarea', 'صيام 8 ساعات'); await pass(3000); return saved.join('|') === 'صيام|صيام 8 ساعات' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`٩ ثواني من غير كتابة: ٣ حفظات`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { saved } = exports('server'); saved.length = 0; await pass(9100); return saved.length === 3 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الصفحة اتقفلت: مفيش حفظ`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { saved } = exports('server'); await unmount(); saved.length = 0; await pass(6100); return saved.length === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current ===? (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` }
                ],
                bad: [
                  { why: "آخر كلام في ref بيتكتب وقت الرسم", code: R`import { useEffect, useRef, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  const latest = useRef(text)
  latest.current = text

  useEffect(() => {
    const id = setInterval(() => save(latest.current), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}` },
                  { why: "الحفظ جوه الـ updater: مرتين في StrictMode", code: R`import { useEffect, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  useEffect(() => {
    const id = setInterval(() => {
      setText(now => {
        save(now)
        return now
      })
    }, 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}` },
                  { why: "array فاضية من غير Effect Event: بيحفظ الفاضي", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  const onSave = useEffectEvent(() => {
    save(text)
  })

  useEffect(() => {
    const id = setInterval(() => save(text), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}` },
                  { why: "بيحفظ مع كل حرف", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  const onSave = useEffectEvent(() => {
    save(text)
  })

  useEffect(() => {
    const id = setInterval(() => onSave(), 3000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    save(text)
  }, [text])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}` },
                  { why: "الـ Effect Event في الـ array: الـ timer بيبدأ من الأول", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  const onSave = useEffectEvent(() => {
    save(text)
  })

  useEffect(() => {
    const id = setInterval(() => onSave(), 3000)
    return () => clearInterval(id)
  }, [onSave])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}` },
                  { why: "من غير cleanup: بيحفظ بعد ما قفلت", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  const onSave = useEffectEvent(() => {
    save(text)
  })

  useEffect(() => {
    const id = setInterval(() => onSave(), 3000)
  }, [])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  const textRef = useRef(text)

  useEffect(() => {
    textRef.current = text
  }, [text])

  useEffect(() => {
    const id = setInterval(() => save(textRef.current), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}`,
                  R`import { useEffect, useEffectEvent, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  const onSave = useEffectEvent(() => {
    save(text)
  })

  useEffect(() => {
    const id = setInterval(() => {
      onSave()
    }, 3 * 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useEffect, useEffectEvent, useState } from 'react'
import { save } from './server'

export default function App() {
  const [text, setText] = useState('')

  const onSave = useEffectEvent(() => {
    save(text)
  })

  useEffect(() => {
    const id = setInterval(() => onSave(), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <main>
      <label>مسودة <textarea value={text} onChange={e => setText(e.target.value)} /></label>
      <p>{text.length} حرف</p>
    </main>
  )
}
//// server.js
export const saved = []

export function save(text) {
  saved.push(text)
  console.log('اتحفظ «' + text + '»')
}
~~~

- الـ timer مبيتعلّقش بالكلام، فالـ array فاضية بصدق. و [[onSave]] بتلاقي آخر كلام ساعة ما تتنادى.
- **الغلطة الأولى:** [[[]]] والـ timer بينادي [[save(text)]] على طول: بيحفظ مسودة فاضية كل ٣ ثواني، وممكن يمسح بيها الحقيقية.
- **الغلطة التانية:** effect بيحفظ مع كل حرف. الكلام محفوظ، ومعاه طلب لكل حرف.
- **الغلطة التالتة:** [[setText(now => { save(now); return now })]]. بتوصل لآخر كلام فعلًا، بس الـ updater حساب بس، و [[<StrictMode>]] بيحفظ مرتين.` },
            { lvl: "تطبيق", t: R`**تقرير الزيارات بيكدب:** الزيارة بتتسجل بعد ثانيتين. ضيف للسلة: زيارة زيادة لنفس الصفحة. المطلوب: كل صفحة اتفتحت تتسجل مرة، باسمها هي، ومعاها آخر عدد في السلة. (من قسم ٣)`,
              done: R`بدّل الصفحتين بسرعة: زيارتين، كل واحدة باسمها.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { logVisit } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [cart, setCart] = useState(0)

  useEffect(() => {
    setTimeout(() => logVisit(page, cart), 2000)
  }, [page, cart])

  return (
    <main>
      <button onClick={() => setPage('الخدمات')}>الخدمات</button>{' '}
      <button onClick={() => setPage('المواعيد')}>المواعيد</button>{' '}
      <button onClick={() => setCart(cart + 1)}>ضيف للسلة ({cart})</button>
      <h3>{page}</h3>
    </main>
  )
}
//// server.js
export const visits = []

export function logVisit(page, cart) {
  visits.push(page + ' ' + cart)
  console.log('زيارة', page, '| في السلة', cart)
}`,
                checks: [
                  { say: R`السلة مبتسجلش زيارة`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { visits } = exports('server'); await pass(2100); visits.length = 0; await click($$('main button')[2]); await click($$('main button')[2]); await pass(2100); return visits.length === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`العدد هو آخر عدد`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { visits } = exports('server'); await pass(2100); visits.length = 0; await click($$('main button')[1]); await click($$('main button')[2]); await click($$('main button')[2]); await pass(2100); return visits.length === 1 && /^المواعيد \d+$/.test(visits[0]) && visits[0].endsWith(' ' + $$('main button')[2].textContent.match(/\d+/)[0]) } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`صفحتين بسرعة: كل واحدة باسمها`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); const { visits } = exports('server'); await pass(2100); visits.length = 0; await click($$('main button')[1]); await pass(500); await click($$('main button')[0]); await pass(2100); return visits.map(v => v.split(' ')[0]).join() === 'المواعيد,الخدمات' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current ===? (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` }
                ],
                bad: [
                  { why: "السلة في ref بيتكتب وقت الرسم", code: R`import { useEffect, useRef, useState } from 'react'
import { logVisit } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [cart, setCart] = useState(0)

  const latest = useRef(cart)
  latest.current = cart

  useEffect(() => {
    setTimeout(() => logVisit(page, latest.current), 2000)
  }, [page])

  return (
    <main>
      <button onClick={() => setPage('الخدمات')}>الخدمات</button>{' '}
      <button onClick={() => setPage('المواعيد')}>المواعيد</button>{' '}
      <button onClick={() => setCart(cart + 1)}>ضيف للسلة ({cart})</button>
      <h3>{page}</h3>
    </main>
  )
}
//// server.js
export const visits = []

export function logVisit(page, cart) {
  visits.push(page + ' ' + cart)
  console.log('زيارة', page, '| في السلة', cart)
}` },
                  { why: "بتقرا الصفحة جوه الـ Effect Event: مرتين نفس الاسم", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { logVisit } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [cart, setCart] = useState(0)

  const onVisit = useEffectEvent(() => {
    logVisit(page, cart)
  })

  useEffect(() => {
    setTimeout(() => onVisit(), 2000)
  }, [page])

  return (
    <main>
      <button onClick={() => setPage('الخدمات')}>الخدمات</button>{' '}
      <button onClick={() => setPage('المواعيد')}>المواعيد</button>{' '}
      <button onClick={() => setCart(cart + 1)}>ضيف للسلة ({cart})</button>
      <h3>{page}</h3>
    </main>
  )
}
//// server.js
export const visits = []

export function logVisit(page, cart) {
  visits.push(page + ' ' + cart)
  console.log('زيارة', page, '| في السلة', cart)
}` },
                  { why: "شال cart من الـ array: عدد قديم", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { logVisit } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [cart, setCart] = useState(0)

  const onVisit = useEffectEvent(visited => {
    logVisit(visited, cart)
  })

  useEffect(() => {
    setTimeout(() => logVisit(page, cart), 2000)
  }, [page])

  return (
    <main>
      <button onClick={() => setPage('الخدمات')}>الخدمات</button>{' '}
      <button onClick={() => setPage('المواعيد')}>المواعيد</button>{' '}
      <button onClick={() => setCart(cart + 1)}>ضيف للسلة ({cart})</button>
      <h3>{page}</h3>
    </main>
  )
}
//// server.js
export const visits = []

export function logVisit(page, cart) {
  visits.push(page + ' ' + cart)
  console.log('زيارة', page, '| في السلة', cart)
}` },
                  { why: "cleanup بيلغي الزيارة اللي مشيت منها بسرعة", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { logVisit } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [cart, setCart] = useState(0)

  const onVisit = useEffectEvent(visited => {
    logVisit(visited, cart)
  })

  useEffect(() => {
    const id = setTimeout(() => onVisit(page), 2000)
    return () => clearTimeout(id)
  }, [page])

  return (
    <main>
      <button onClick={() => setPage('الخدمات')}>الخدمات</button>{' '}
      <button onClick={() => setPage('المواعيد')}>المواعيد</button>{' '}
      <button onClick={() => setCart(cart + 1)}>ضيف للسلة ({cart})</button>
      <h3>{page}</h3>
    </main>
  )
}
//// server.js
export const visits = []

export function logVisit(page, cart) {
  visits.push(page + ' ' + cart)
  console.log('زيارة', page, '| في السلة', cart)
}` },
                  { why: "التسجيل من الزرار: أول صفحة مش محسوبة، والعدد قديم", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { logVisit } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [cart, setCart] = useState(0)

  const onVisit = useEffectEvent(visited => {
    logVisit(visited, cart)
  })

  function go(next) {
    setPage(next)
    setTimeout(() => logVisit(next, cart), 2000)
  }

  return (
    <main>
      <button onClick={() => go('الخدمات')}>الخدمات</button>{' '}
      <button onClick={() => go('المواعيد')}>المواعيد</button>{' '}
      <button onClick={() => setCart(cart + 1)}>ضيف للسلة ({cart})</button>
      <h3>{page}</h3>
    </main>
  )
}
//// server.js
export const visits = []

export function logVisit(page, cart) {
  visits.push(page + ' ' + cart)
  console.log('زيارة', page, '| في السلة', cart)
}` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'
import { logVisit } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [cart, setCart] = useState(0)

  const cartRef = useRef(cart)

  useEffect(() => {
    cartRef.current = cart
  }, [cart])

  useEffect(() => {
    setTimeout(() => logVisit(page, cartRef.current), 2000)
  }, [page])

  return (
    <main>
      <button onClick={() => setPage('الخدمات')}>الخدمات</button>{' '}
      <button onClick={() => setPage('المواعيد')}>المواعيد</button>{' '}
      <button onClick={() => setCart(cart + 1)}>ضيف للسلة ({cart})</button>
      <h3>{page}</h3>
    </main>
  )
}
//// server.js
export const visits = []

export function logVisit(page, cart) {
  visits.push(page + ' ' + cart)
  console.log('زيارة', page, '| في السلة', cart)
}`,
                  R`import { useEffect, useEffectEvent, useState } from 'react'
import { logVisit } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [cart, setCart] = useState(0)

  const onVisit = useEffectEvent(visited => {
    logVisit(visited, cart)
  })

  useEffect(() => {
    const visited = page
    setTimeout(() => onVisit(visited), 2000)
  }, [page])

  return (
    <main>
      <button onClick={() => setPage('الخدمات')}>الخدمات</button>{' '}
      <button onClick={() => setPage('المواعيد')}>المواعيد</button>{' '}
      <button onClick={() => setCart(cart + 1)}>ضيف للسلة ({cart})</button>
      <h3>{page}</h3>
    </main>
  )
}
//// server.js
export const visits = []

export function logVisit(page, cart) {
  visits.push(page + ' ' + cart)
  console.log('زيارة', page, '| في السلة', cart)
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useEffect, useEffectEvent, useState } from 'react'
import { logVisit } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [cart, setCart] = useState(0)

  const onVisit = useEffectEvent(visited => {
    logVisit(visited, cart)
  })

  useEffect(() => {
    setTimeout(() => onVisit(page), 2000)
  }, [page])

  return (
    <main>
      <button onClick={() => setPage('الخدمات')}>الخدمات</button>{' '}
      <button onClick={() => setPage('المواعيد')}>المواعيد</button>{' '}
      <button onClick={() => setCart(cart + 1)}>ضيف للسلة ({cart})</button>
      <h3>{page}</h3>
    </main>
  )
}
//// server.js
export const visits = []

export function logVisit(page, cart) {
  visits.push(page + ' ' + cart)
  console.log('زيارة', page, '| في السلة', cart)
}
~~~

- [[page]] سبب الزيارة: في الـ array، ومتبعتة parameter. و [[cart]] بتتقرا ساعة التسجيل.
- **ليه من غير cleanup؟** المطلوب إن كل صفحة اتفتحت تتسجل، حتى لو مشيت منها قبل الثانيتين. والـ timer بيخلص لوحده. في [[<StrictMode>]] هتلاقي أول زيارة مرتين، في التطوير بس.
- **الغلطة الأولى:** تقرا [[page]] جوه الدالة. مع التبديل السريع: زيارتين لنفس الصفحة، والتانية ضاعت.
- **الغلطة التانية:** تشيل [[cart]] من الـ array بس. العدد هيبقى بتاع لحظة ما الصفحة اتفتحت.` },
            { lvl: "تحدي", t: R`**راجع الكود ده قبل ما يتقبل.** فيه ٤ استعمالات لـ [[onSave]]. مين مسموح؟ ولكل واحد ممنوع: الـ lint هيقول إيه، وإيه اللي هيحصل لو اتساب. وبعدها اكتبه صح. (من قسم ٥)

~~~jsx App.jsx
const onSave = useEffectEvent(why => {
  console.log(why, '«' + text + '»')
})

useEffect(() => {
  const id = setInterval(() => {
    onSave('لوحده') // 1
  }, 3000)
  return () => clearInterval(id)
}, [onSave]) // 2

return (
  <main>
    {/* وفوق: خانة بتكتب في text */}
    {/* 3 */}
    <button
      onClick={() => onSave('بدوسة')}
    >
      احفظ دلوقتي
    </button>
    {/* 4 */}
    <p>{onSave('رسم')}</p>
  </main>
)
~~~`,
              done: R`١ بس المسموح. و ٣ أسباب بكلامك، ونسخة شغالة من غير ولا تحذير.`,
              sol: R`| | مسموح؟ | لو اتساب |
|---|---|---|
| 1 | أيوه: من timer جوه effect | |
| 2 | لأ: [[must not be included in the dependency array]] | timer جديد مع كل رسمة، والحفظ بيتأجل مع كل حرف |
| 3 | لأ: [[can only be called from Effects and Effect Events]] | بتشتغل دلوقتي في 19.3، ومفيش ضمان. والقارئ هيفتكرها دالة عادية |
| 4 | لأ | الشاشة بتقف: [[can't be called during rendering]] |

~~~react 170 مفيش تحذيرات App.jsx
import { useEffect, useEffectEvent, useState } from 'react'

function useEvery(ms, fn) {
  const onTick = useEffectEvent(fn)
  useEffect(() => {
    const id = setInterval(() => onTick(), ms)
    return () => clearInterval(id)
  }, [ms])
}

export default function App() {
  const [text, setText] = useState('')
  const status = text === '' ? 'فاضية' : 'فيها كلام'

  function save(why) {
    console.log(why, '«' + text + '»')
  }

  useEvery(3000, () => save('لوحده'))

  return (
    <main>
      <input aria-label="مسودة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={() => save('بدوسة')}>احفظ دلوقتي</button>
      <p>{status}</p>
    </main>
  )
}
~~~

- [[save]] دالة عادية، والزرار بيناديها: وقت الدوسة هي دالة آخر رسمة أصلًا.
- الـ timer اتلفّ في [[useEvery]]، و [[useEffectEvent]] **جوّاها**. فـ [[App]] بتبعت دالة عادية، ومش محتاجة تعرف مين بيحفظ إيه.
- والقيمة اللي محتاجها وقت الرسم حساب: [[status]].

**الغلطة الشائعة:** تعمل Effect Event لكل دالة «عشان دايمًا بتشوف الجديد». الـ handler بيشوف الجديد من غيرها. المشكلة كانت في الـ effect بس.` }
          ],
          sol: R`مرة واحدة، والعداد خد الخطوة الجديدة من الثانية اللي بعدها. في النسخة التانية الـ array الصادقة [[[seconds, step]]]: «timer جديد» مع كل ثانية وكل دوسة، ولو فضلت تدوس أسرع من ثانية العداد بيقف، لأن الثانية بتبدأ من الأول كل مرة.`,
          ref: [{ t: "React: useEffectEvent", url: "https://react.dev/reference/react/useEffectEvent" }, { t: "React: Separating Events from Effects", url: "https://react.dev/learn/separating-events-from-effects" }]
        },
        {
          cmd: "Removing Effect Dependencies",
          title: "الـ array طويلة: قصّرها من الكود، مش من الـ array",
          learn: R`تاخد effect بيتعاد كتير، وتسأل كل قيمة في الـ array سؤال واحد، وتغيّر الكود لحد ما تبقى مش محتاجها. من غير سطر واحد بيسكّت الـ lint.`,
          out: R`خط سيرفر كان بيتفتح مع كل نداء، بقى بيتفتح مع الفرع بس.`,
          pre: [{ to: "react/dependency array", why: R`الـ object الجديد، ولكل شغلانة effect` }, { to: "react/useEffectEvent", why: R`قيمة تتقرا بس` }, { to: "react/You Might Not Need an Effect", why: R`يمكن الـ effect كله يتمسح` }],
          desc: R`الـ array مش إعداد بتظبطه. هي وصف للي الـ effect بيقراه. عايز قيمة تخرج منها؟ غيّر الـ effect بحيث مبقاش بيقراها، والـ lint هو اللي هيقولك الـ array الجديدة.`,
          example: R`import { useEffect, useEffectEvent, useState } from 'react'

function connect(url, onName) {
  console.log('فتح', url)
  const timer = setInterval(() => onName('سلمى'), 2000)
  return () => clearInterval(timer)
}

function Hall({ branch, onCall }) {
  const onName = useEffectEvent(name => onCall(name))

  useEffect(() => {
    const url = 'wss://hall.example/' + branch
    return connect(url, name => onName(name))
  }, [branch])

  return <h3>صالة {branch}</h3>
}

export default function App() {
  const [names, setNames] = useState([])

  return (
    <main>
      <Hall branch="nakheel" onCall={name => setNames(old => [...old, name])} />
      <p>اتنادى {names.length}</p>
    </main>
  )
}`,
          try: R`في [[Hall]] امسح سطر [[useEffectEvent]]، ونادي [[onCall(name)]] من الـ effect على طول، واكتبها في الـ array. استنى ٦ ثواني وعدّ سطور «فتح».`,
          flag: "script",
          deep: {
            why: R`array طويلة يعني شغل بيتعاد من غير سبب: خطوط بتقفل، وطلبات بتتكرر. والـ array الكدابة أوحش: كل حاجة هادية، والقيم قديمة.`,
            how: R`الـ lint بيقرا كود الـ effect نفسه، ويطلّع كل اسم جاي من الرسمة: props و state وأي حاجة اتعملت منهم. دي القايمة اللي لازم تتكتب. فاللي بيغيّر القايمة هو الكود: القيمة اتعملت برّه الـ component، أو جوه الـ effect، أو بقت بتتقرا من effect event؟ خرجت من القايمة لوحدها، والـ lint راضي.`,
            when: R`effect بيتعاد أكتر من المتوقع، أو لقيت [[eslint-disable]] في كود قديم.`,
            mistakes: R`تمسح من الـ array من غير ما تغيّر الكود (قسم ١). [[useCallback]] لكل دالة قبل ما تسأل مكانها فين (قسم ٣). علامة «اشتغل مرة» على حاجة محتاجة تتقفل (قسم ٤).`
          },
          teach: R`## المشكلة: كل نداء بيفتح خط جديد

شاشة الصالة بتعدّ النداءات، وبتبلّغ الأب. استنى ٣ نداءات، واكتب حرفين في الملاحظة:

~~~react 210 App.jsx
import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ branch, onCall }) {
  const [count, setCount] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const server = { branch, lang: 'ar' }

  useEffect(() => {
    const close = openLine(server, name => {
      setCount(count + 1)
      onCall(name + (isMuted ? '' : ' بصوت'))
    })
    return () => close()
  }, [server, count, isMuted, onCall])

  return (
    <section>
      <h3>صالة {branch}: {count} نداء</h3>
      <button onClick={() => setIsMuted(!isMuted)}>{isMuted ? 'شغّل الصوت' : 'اكتم'}</button>
    </section>
  )
}

export default function App() {
  const [last, setLast] = useState('')
  const [note, setNote] = useState('')

  return (
    <main>
      <Hall branch="النخيل" onCall={text => setLast(text)} />
      <p>آخر نداء: {last}</p>
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
    </main>
  )
}
//// hall.js
const names = ['سلمى', 'كريم', 'هبة']
let next = 1

export function openLine(server, onName) {
  const id = next++
  console.log('فتح خط', id, server.branch)
  const timer = setInterval(() => onName(names[id % 3]), 2000)
  return function close() {
    clearInterval(timer)
    console.log('قفل خط', id)
  }
}
~~~

كل نداء خط جديد، وكل حرف كمان. والخط المفروض يتغير لما الفرع يتغير، بس.

---

## ١. الـ array وصف، مش اختيار

مسحت [[count]] من الـ array؟ الكود لسه بيقراها، فالعدد هيقف على ١. الترتيب الصح:

1. **غيّر الكود** بحيث مبقاش محتاج القيمة.
2. **اعمل اللي الـ lint بيقوله** في الـ array.
3. **بص على اللي طلع.** لسه فيها حاجة مش عاجباك؟ ارجع لـ ١.

### مش موافق على الـ lint؟

هو مبيقولش رأيه في إمتى الـ effect يشتغل. بيقول الكود بيقرا إيه. لو الـ array غلط في نظرك، فالكود هو اللي محتاج يتغير. التسكيت بيسيب الكود زي ما هو، ويمسح الإنذار («stale closure»، قسم ٣).

---

## ٢. سؤال لكل قيمة

| السؤال | لو أيوه |
|---|---|
| الشغل ده سببه دوسة؟ | انقله للـ handler |
| الـ effect بيعمل شغلانتين؟ | effect لكل واحدة |
| بيقرا الـ state عشان يحسب اللي بعدها؟ | updater |
| بيقرا القيمة من غير ما يستاهل يتعاد؟ | [[useEffectEvent]] |
| object أو دالة بيتعملوا كل رسمة؟ | جوه الـ effect، أو برّه الـ component. جايين من الأب؟ خد القيم منهم (قسم ٣) |

طبّقهم على الصندوق، واحدة واحدة:

- [[count]]: updater، [[setCount(c => c + 1)]].
- [[isMuted]] و [[onCall]]: يتقروا ساعة النداء بس، فـ [[useEffectEvent]].
- [[server]]: اتعمل جوه الـ effect. اللي باقي منه [[branch]].

~~~jsx
const onName = useEffectEvent(name => {
  setCount(c => c + 1)
  onCall(name + (isMuted ? '' : ' بصوت'))
})

useEffect(() => {
  const server = { branch, lang: 'ar' }
  const close = openLine(server, name => onName(name))
  return () => close()
}, [branch])
~~~

من ٤ قيم لواحدة، والـ lint موافق. حطهم في الصندوق مكان القديم، وجرّب تاني: خط واحد طول ما الفرع هو هو.

---

## ٣. دالة في الـ array

الدالة اللي مكتوبة في الـ component جديدة كل رسمة، فالـ effect اللي بيقراها بيشتغل كل رسمة. الـ lint بيقولها كده:

~~~text ESLint
The 'load' function makes the dependencies of useEffect Hook (at line 9) change on every render. Move it inside the useEffect callback. Alternatively, wrap the definition of 'load' in its own useCallback() Hook.
~~~

### ولو الدالة بتعمل set، دي لفّة

effect يعمل [[set]]، فرسمة، فدالة جديدة، فـ effect تاني، ومبتقفش. لفّها على حسب مكانها الصح:

1. **ينفع من غير effect؟** ناديها من الدوسة، أو احسب وقت الرسم.
2. **الـ effect بس بيستخدمها؟** انقلها جواه، والـ array تاخد اللي هي بتقراه.
3. **مبتقراش props ولا state؟** اكتبها برّه الـ component.
4. **الـ effect والزرار محتاجينها؟** [[useCallback]]، وهي في الـ array.

~~~jsx
// ✗ دالة جديدة كل رسمة
const load = () => getHours(branch).then(setHours)
useEffect(() => { load() }, [load])

// ✓ رقم ٢
useEffect(() => {
  let ignore = false
  getHours(branch).then(list => {
    if (!ignore) setHours(list)
  })
  return () => { ignore = true }
}, [branch])
~~~

### object أو دالة جايين من الأب

ممكن تطلب من الأب [[useMemo]] و [[useCallback]]، بس أول أب ينساهم الخط يرجع يقفل. حلها عندك، لأي أب:

- **object:** خد القيم منه وقت الرسم، وابني واحد جديد جوه الـ effect:

~~~jsx
function Hall({ server }) {
  const { branch, lang } = server

  useEffect(() => {
    const close = openLine({ branch, lang })
    return () => close()
  }, [branch, lang])
~~~

- **دالة بتحسب بس**، زي [[getServer()]]؟ ناديها وقت الرسم، وخد القيم من ناتجها بنفس الشكل: [[const { branch, lang } = getServer()]].
- **دالة بترد على حاجة حصلت**، زي [[onCall]]؟ [[useEffectEvent]].

---

## ٤. عايزه يشتغل مرة واحدة

~~~jsx
useEffect(() => {
  sendWelcome(userId)
}, []) // ✗ missing dependency: 'userId'
~~~

اكتب [[[userId]]]. لو مبيتغيرش، هيشتغل مرة برضه. ولو اتغير، غالبًا المستخدم الجديد محتاج ترحيب.

لازم مرة، حتى لو اتغير؟ علامة في ref، والـ array صادقة:

~~~jsx
const sentRef = useRef(false)

useEffect(() => {
  if (sentRef.current) return
  sentRef.current = true
  sendWelcome(userId)
}, [userId])
~~~

درس «useEffect» منعنا من العلامة دي مع خط الصالة، والاتنين صح: الخط لازم يتقفل ويتفتح مع كل ظهور، والترحيب بيتبعت وخلاص. ولو الـ component اتشال ورجع، العلامة بتتصفّر. عايزها مرة للصفحة كلها؟ متغير برّه («You Might Not Need an Effect»، قسم ٦).

---

## الخلاصة

- غيّر الكود، والـ array هتتغير لوحدها.
- handler، ولا effectين، ولا updater، ولا [[useEffectEvent]]، ولا انقل الـ object جوه؟
- قيمة واحدة فاضلة وصادقة أحسن من array فاضية وكدابة.

---

## للرجوع: قاعدة [[exhaustive-deps]]

### بتمسك إيه

- **ناقص:** [[missing dependency]]. الأهم.
- **جديد كل رسمة:** object أو array أو دالة في الـ array.
- **مش قيمة رسمة:** [[ref.current]]، أو متغير برّه.
- **مش array مكتوبة قدامه:** لو بعتّ متغير اسمه [[deps]]، مش هيعرف يراجع.

بتراجع [[useEffect]] و [[useLayoutEffect]] و [[useInsertionEffect]] و [[useMemo]] و [[useCallback]].

### hook بتاعك بياخد array؟

~~~js eslint.config.js
{ settings: { 'react-hooks': { additionalEffectHooks: '(useWhenVisible|useEvery)' } } }
~~~

~~~text
React Hook useWhenVisible has a missing dependency: 'n'. Either include it or remove the dependency array.
~~~

الاسم regex. وفيه طريقة أقدم جوه القاعدة نفسها اسمها [[additionalHooks]]، ولو موجودة بتكسب على الـ settings. والأحسن إن الـ hook ميخدش array أصلًا: ياخد القيم، ويكتب الـ array جواه.`,
          lines: [
            R`هات التلات hooks من React.`,
            R`برّه الـ component: مبتقراش حاجة من الرسمة.`,
            R`عدّ السطر ده: كل مرة خط جديد.`,
            R`سيرفر مزيّف بينادي كل ثانيتين.`,
            R`بترجّع دالة القفل للي ناداها.`,
            R`قفلة الدالة.`,
            R`شاشة بتاخد دالة من الأب.`,
            R`الدالة بتتقرا ساعة النداء بس.`,
            R`الشغل اللي بيفضل مفتوح.`,
            R`اتعمل جوه، من [[branch]].`,
            R`[[connect]] بترجّع دالة القفل، فبقت هي الـ cleanup.`,
            R`السبب الوحيد لخط جديد.`,
            R`عنوان بسيط باسم الفرع بس.`,
            R`قفلة [[Hall]].`,
            R`الأب: ماسك قايمة اللي اتنادوا.`,
            R`أسامي اللي اتنادوا لحد دلوقتي.`,
            R`من هنا لآخره اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين كل اللي جواه.`,
            R`دالة جديدة كل رسمة، ومفيش مشكلة.`,
            R`عددهم، وبيزيد مع كل نداء.`,
            R`قفلة [[main]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**سؤال لكل قيمة:** ٥ effects، والـ array في كل واحد صادقة وطويلة. قول القيمة اللي تخرج، والسؤال اللي خرّجها، والـ array الجديدة. (من قسم ٢)

~~~jsx
// 1
useEffect(() => {
  if (isSent) post(text)
}, [isSent, text])

// 2
useEffect(() => {
  return tick(() => setN(n + 1))
}, [n])

// 3
useEffect(() => {
  return open(url, () => beep(volume))
}, [url, volume])

// 4
useEffect(() => {
  log(page)
  return open(url)
}, [page, url])

// 5
const options = { url }
useEffect(() => {
  return open(options)
}, [options])
~~~`,
              done: R`٥ سطور. وواحد فيهم مالوش array أصلًا.`,
              sol: R`| | السؤال | بعد التغيير |
|---|---|---|
| 1 | سببه دوسة؟ | مفيش effect: [[post(text)]] في الـ handler |
| 2 | بيحسب الجاية؟ | [[setN(c => c + 1)]]، و [[[]]] |
| 3 | بيقرا بس؟ | [[beep(volume)]] في [[useEffectEvent]]، و [[[url]]] |
| 4 | شغلانتين؟ | effect للزيارة بـ [[[page]]]، و effect للخط بـ [[[url]]] |
| 5 | object كل رسمة؟ | [[{ url }]] جوه الـ effect، و [[[url]]] |

**الغلطة الشائعة:** تبدأ من الـ array («عايزها [[[]]]»). كل صف فوق بدأ من الكود، والـ array طلعت لوحدها.` },
            { lvl: "تطبيق", t: R`**الصفحة بتطلب المواعيد من غير ما تقف.** [[load]] محتاجها الـ effect وزرار «حدّث» الاتنين. وقّف اللفّة. [[server.js]] زي ما هو. (من قسم ٣)`,
              done: R`طلب لما الصفحة تفتح، وطلب مع كل فرع جديد، وطلب مع كل «حدّث». والملاحظة: ولا طلب. ومن غير [[eslint-disable]].`,
              work: { react: true, h: 180, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const load = () => {
    getHours(branch).then(setHours)
  }

  useEffect(() => {
    load()
  }, [load])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={load}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}`,
                checks: [
                  { say: R`الصفحة فتحت: طلب واحد، والمواعيد باينة`, run: R`const { calls } = exports('server'); await wait(60); return calls.length === 1 && text('main p').includes('10:00')` },
                  { say: R`ورد: طلب واحد كمان، ومواعيدها`, run: R`const { calls } = exports('server'); await wait(30); const n = calls.length; await click($$('main button')[0]); await wait(60); return calls.length === n + 1 && calls.at(-1) === 'ورد' && text('main p').includes('4:00') && !text('main p').includes('10:00')` },
                  { say: R`«حدّث»: طلب واحد بالفرع الحالي`, run: R`const { calls } = exports('server'); await click($$('main button')[0]); await wait(40); const n = calls.length; await click($$('main button')[1]); await wait(60); return calls.length === n + 1 && calls.at(-1) === 'ورد'` },
                  { say: R`الملاحظة: ولا طلب`, run: R`const { calls } = exports('server'); await wait(30); const n = calls.length; await type('main input', 'جرد'); await wait(30); return calls.length === n` },
                  { say: R`مفيش سطر بيسكّت الـ lint`, run: R`return !/\/[*\/]\s*eslint-disable/.test(src)` },
                  { say: R`الزرار مش بينادي Effect Event`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''), names = [...code.matchAll(/const (\w+) = (?:React\.)?useEffectEvent\b/g)].map(m => m[1]); return !names.some(x => new RegExp('\\bon[A-Z]\\w*=\\{[^}]*\\b' + x + '\\b').test(code))` }
                ],
                bad: [
                  { why: "load عادية، و [branch] بس، والـ lint متسكّت", code: R`import { useCallback, useEffect, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const load = () => {
    getHours(branch).then(setHours)
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={load}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}` },
                  { why: "load بقت Effect Event، والزرار بيناديها", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const load = useEffectEvent(() => {
    getHours(branch).then(setHours)
  })

  useEffect(() => {
    load()
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={load}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}` },
                  { why: "array فاضية: ورد مبتتطلبش", code: R`import { useCallback, useEffect, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const load = useCallback(() => {
    getHours(branch).then(setHours)
  }, [branch])

  useEffect(() => {
    load()
  }, [])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={load}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}` },
                  { why: "useCallback بـ [] : ورد بتطلب النخيل", code: R`import { useCallback, useEffect, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const load = useCallback(() => {
    getHours(branch).then(setHours)
  }, [])

  useEffect(() => {
    load()
  }, [load, branch])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={load}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}` },
                  { why: "useCallback وفيها hours: اللفّة رجعت", code: R`import { useCallback, useEffect, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const load = useCallback(() => {
    getHours(branch).then(setHours)
  }, [branch, hours])

  useEffect(() => {
    load()
  }, [load])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={load}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}` },
                  { why: "الـ effect اتمسح: الصفحة بتفتح فاضية", code: R`import { useCallback, useEffect, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const load = useCallback(() => {
    getHours(branch).then(setHours)
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={load}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const [times, setTimes] = useState(0)

  useEffect(() => {
    let ignore = false
    getHours(branch).then(list => {
      if (!ignore) setHours(list)
    })
    return () => { ignore = true }
  }, [branch, times])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={() => setTimes(times + 1)}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}`,
                  R`import { useEffect, useEffectEvent, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const load = () => getHours(branch).then(setHours)
  const onBranch = useEffectEvent(() => load())

  useEffect(() => {
    onBranch()
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={load}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}`,
                  R`import { useEffect, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  useEffect(() => {
    getHours(branch).then(setHours)
  }, [branch])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={() => getHours(branch).then(setHours)}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}`]
              },
              sol: R`~~~react 180 الحل App.jsx
import { useCallback, useEffect, useState } from 'react'
import { getHours } from './server'

export default function App() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const [hours, setHours] = useState([])

  const load = useCallback(() => {
    getHours(branch).then(setHours)
  }, [branch])

  useEffect(() => {
    load()
  }, [load])

  return (
    <main>
      <button onClick={() => setBranch('ورد')}>ورد</button>{' '}
      <button onClick={load}>حدّث</button>{' '}
      <label>ملاحظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <h3>{branch}</h3>
      <p>{hours.join('، ')}</p>
    </main>
  )
}
//// server.js
export const calls = []
const hours = { النخيل: ['10:00', '11:00'], ورد: ['4:00'] }

export async function getHours(branch) {
  calls.push(branch)
  if (calls.length > 200) throw new Error('السيرفر: طلبات كتير')
  console.log('GET', branch)
  return hours[branch]
}
~~~

- اتنين محتاجين الدالة، فـ [[useCallback]] ليها لازمة: ثابتة طول ما الفرع ثابت.
- لو الـ effect لوحده اللي محتاجها، انقلها جواه وخلاص.
- ليه [[.then]] ومش [[async]] و [[await]]؟ الاتنين شغالين. بس دالة [[async]] برّه الـ effect قاعدة [[set-state-in-effect]] بتزعق عليها، لأنها مش بتشوف إن الـ [[set]] بعد [[await]].
- هنا الرد سريع. في الحقيقة بدّل فرعين بسرعة، والرد القديم ممكن ييجي في الآخر: علاجها [[ignore]] في «race condition».
- **الغلطة الأولى:** [[[]]] في الـ effect. اللفّة وقفت، وورد مبتجيبش مواعيدها.
- **الغلطة التانية:** [[hours]] في array الـ [[useCallback]]. كل رد array جديدة، فدالة جديدة، فطلب جديد.
- **الغلطة التالتة:** [[load]] تبقى [[useEffectEvent]] والزرار يناديها. شغالة قدامك، والـ lint بيرفضها: الـ Effect Event بيتنادى من effect بس.` },
            { lvl: "تطبيق", t: R`**تقرير الزيارات زايد:** تغيير الفرع بيسجّل زيارة تانية لنفس الصفحة، وتغيير الصفحة بيقفل الخط. (من قسم ٢)`,
              done: R`الصفحة: زيارة بس. الفرع: خط بس.`,
              work: { react: true, h: 130, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { logVisit, openLine } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [branch, setBranch] = useState('النخيل')

  useEffect(() => {
    logVisit(page)
    const close = openLine(branch)
    return () => close()
  }, [page, branch])

  return (
    <main>
      <button onClick={() => setPage(page === 'الخدمات' ? 'المواعيد' : 'الخدمات')}>صفحة {page}</button>{' '}
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>فرع {branch}</button>
    </main>
  )
}
//// server.js
export const visits = []
export const lines = []
export const opened = []

export function logVisit(page) {
  visits.push(page)
  console.log('زيارة', page)
}

export function openLine(branch) {
  opened.push(branch)
  lines.push(branch)
  console.log('فتح', branch)
  return function close() {
    lines.splice(lines.indexOf(branch), 1)
    console.log('قفل', branch)
  }
}`,
                checks: [
                  { say: R`غيّر الفرع: خط جديد، ومفيش زيارة`, run: R`const { visits, lines } = exports('server'), n = visits.length; await click($$('main button')[1]); return n > 0 && visits.length === n && lines.join() === 'ورد'` },
                  { say: R`غيّر الصفحة: زيارة واحدة باسمها، والخط زي ما هو`, run: R`const { visits, opened } = exports('server'), n = visits.length, k = opened.length; await click($$('main button')[0]); return visits.length === n + 1 && visits.at(-1) === 'المواعيد' && opened.length === k` },
                  { say: R`خط واحد مفتوح دايمًا`, run: R`const { lines } = exports('server'); for (const i of [1, 0, 1]) await click($$('main button')[i]); return lines.join() === 'النخيل'` }
                ],
                bad: [
                  { why: "مسح branch من الـ array: الخط القديم", code: R`import { useEffect, useState } from 'react'
import { logVisit, openLine } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [branch, setBranch] = useState('النخيل')

  useEffect(() => {
    logVisit(page)
    const close = openLine(branch)
    return () => close()
  }, [page])

  return (
    <main>
      <button onClick={() => setPage(page === 'الخدمات' ? 'المواعيد' : 'الخدمات')}>صفحة {page}</button>{' '}
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>فرع {branch}</button>
    </main>
  )
}
//// server.js
export const visits = []
export const lines = []
export const opened = []

export function logVisit(page) {
  visits.push(page)
  console.log('زيارة', page)
}

export function openLine(branch) {
  opened.push(branch)
  lines.push(branch)
  console.log('فتح', branch)
  return function close() {
    lines.splice(lines.indexOf(branch), 1)
    console.log('قفل', branch)
  }
}` },
                  { why: "مسح page: زيارة لكل فرع", code: R`import { useEffect, useState } from 'react'
import { logVisit, openLine } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [branch, setBranch] = useState('النخيل')

  useEffect(() => {
    logVisit(page)
    const close = openLine(branch)
    return () => close()
  }, [branch])

  return (
    <main>
      <button onClick={() => setPage(page === 'الخدمات' ? 'المواعيد' : 'الخدمات')}>صفحة {page}</button>{' '}
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>فرع {branch}</button>
    </main>
  )
}
//// server.js
export const visits = []
export const lines = []
export const opened = []

export function logVisit(page) {
  visits.push(page)
  console.log('زيارة', page)
}

export function openLine(branch) {
  opened.push(branch)
  lines.push(branch)
  console.log('فتح', branch)
  return function close() {
    lines.splice(lines.indexOf(branch), 1)
    console.log('قفل', branch)
  }
}` },
                  { why: "الخط في effect لوحده من غير cleanup", code: R`import { useEffect, useState } from 'react'
import { logVisit, openLine } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [branch, setBranch] = useState('النخيل')

  useEffect(() => {
    logVisit(page)
  }, [page])

  useEffect(() => {
    openLine(branch)
  }, [branch])

  return (
    <main>
      <button onClick={() => setPage(page === 'الخدمات' ? 'المواعيد' : 'الخدمات')}>صفحة {page}</button>{' '}
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>فرع {branch}</button>
    </main>
  )
}
//// server.js
export const visits = []
export const lines = []
export const opened = []

export function logVisit(page) {
  visits.push(page)
  console.log('زيارة', page)
}

export function openLine(branch) {
  opened.push(branch)
  lines.push(branch)
  console.log('فتح', branch)
  return function close() {
    lines.splice(lines.indexOf(branch), 1)
    console.log('قفل', branch)
  }
}` },
                  { why: "زيارة بـ [] : الصفحة التانية مش محسوبة", code: R`import { useEffect, useState } from 'react'
import { logVisit, openLine } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [branch, setBranch] = useState('النخيل')

  useEffect(() => {
    logVisit(page)
  }, [])

  useEffect(() => {
    const close = openLine(branch)
    return () => close()
  }, [branch])

  return (
    <main>
      <button onClick={() => setPage(page === 'الخدمات' ? 'المواعيد' : 'الخدمات')}>صفحة {page}</button>{' '}
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>فرع {branch}</button>
    </main>
  )
}
//// server.js
export const visits = []
export const lines = []
export const opened = []

export function logVisit(page) {
  visits.push(page)
  console.log('زيارة', page)
}

export function openLine(branch) {
  opened.push(branch)
  lines.push(branch)
  console.log('فتح', branch)
  return function close() {
    lines.splice(lines.indexOf(branch), 1)
    console.log('قفل', branch)
  }
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { logVisit, openLine } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [branch, setBranch] = useState('النخيل')

  useEffect(() => openLine(branch), [branch])

  useEffect(() => {
    logVisit(page)
  }, [page])

  return (
    <main>
      <button onClick={() => setPage(page === 'الخدمات' ? 'المواعيد' : 'الخدمات')}>صفحة {page}</button>{' '}
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>فرع {branch}</button>
    </main>
  )
}
//// server.js
export const visits = []
export const lines = []
export const opened = []

export function logVisit(page) {
  visits.push(page)
  console.log('زيارة', page)
}

export function openLine(branch) {
  opened.push(branch)
  lines.push(branch)
  console.log('فتح', branch)
  return function close() {
    lines.splice(lines.indexOf(branch), 1)
    console.log('قفل', branch)
  }
}`,
                  R`import { useEffect, useState } from 'react'
import { logVisit, openLine } from './server'

function useVisit(page) {
  useEffect(() => {
    logVisit(page)
  }, [page])
}

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [branch, setBranch] = useState('النخيل')

  useVisit(page)

  useEffect(() => {
    const close = openLine(branch)
    return () => close()
  }, [branch])

  return (
    <main>
      <button onClick={() => setPage(page === 'الخدمات' ? 'المواعيد' : 'الخدمات')}>صفحة {page}</button>{' '}
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>فرع {branch}</button>
    </main>
  )
}
//// server.js
export const visits = []
export const lines = []
export const opened = []

export function logVisit(page) {
  visits.push(page)
  console.log('زيارة', page)
}

export function openLine(branch) {
  opened.push(branch)
  lines.push(branch)
  console.log('فتح', branch)
  return function close() {
    lines.splice(lines.indexOf(branch), 1)
    console.log('قفل', branch)
  }
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { useEffect, useState } from 'react'
import { logVisit, openLine } from './server'

export default function App() {
  const [page, setPage] = useState('الخدمات')
  const [branch, setBranch] = useState('النخيل')

  useEffect(() => {
    logVisit(page)
  }, [page])

  useEffect(() => {
    const close = openLine(branch)
    return () => close()
  }, [branch])

  return (
    <main>
      <button onClick={() => setPage(page === 'الخدمات' ? 'المواعيد' : 'الخدمات')}>صفحة {page}</button>{' '}
      <button onClick={() => setBranch(branch === 'النخيل' ? 'ورد' : 'النخيل')}>فرع {branch}</button>
    </main>
  )
}
//// server.js
export const visits = []
export const lines = []
export const opened = []

export function logVisit(page) {
  visits.push(page)
  console.log('زيارة', page)
}

export function openLine(branch) {
  opened.push(branch)
  lines.push(branch)
  console.log('فتح', branch)
  return function close() {
    lines.splice(lines.indexOf(branch), 1)
    console.log('قفل', branch)
  }
}
~~~

- اختبار التقسيم: لو مسحت واحد فيهم، التاني لسه له معنى؟ أيوه. يبقى شغلانتين.
- في التطوير أول زيارة بتبان مرتين من [[<StrictMode>]]. في الـ build مرة.
- **الغلطة الشائعة:** تمسح قيمة من الـ array عشان توقف الزيادة. الزيادة وقفت، والخط وقف مع فرع قديم.` },
            { lvl: "تطبيق", t: R`**الخط بيقفل مع كل نداء، والأب مش بتاعك.** [[App]] بيبعت object ودالة جداد كل رسمة، وفي ٥ شاشات بيبعتوا زيه. صلّح [[Hall]] بس. (من قسم ٢ و ٣)`,
              done: R`٣ نداءات على نفس رقم الخط، والتلات أسامي في الأب، والعدد ٣.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const close = openLine(server, name => {
      setCount(count + 1)
      onCall(name)
    })
    return () => close()
  }, [server, count, onCall])

  return <h3>صالة {server.branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}`,
                checks: [
                  { say: R`٣ نداءات: نفس الخط، والعدد ٣، والأسامي كلها`, run: R`const { lines, call } = exports('hall'), id = lines[0].id; for (const n of ['سلمى', 'كريم', 'هبة']) { call(n); await wait(30) } return lines.length === 1 && lines[0].id === id && text('main h3').includes('3') && ['سلمى', 'كريم', 'هبة'].every(n => text('main p').includes(n))` },
                  { say: R`غيّر الفرع: خط جديد بيه`, run: R`const { lines } = exports('hall'), id = lines[0].id; await click('main button'); return lines.length === 1 && lines[0].id !== id && lines[0].branch === 'ورد' && lines[0].lang === 'ar'` },
                  { say: R`أي أب بيبعت object ودالة جداد: نفس الخط، وآخر دالة`, run: R`const { lines, call } = exports('hall'), got = []; const h = await render('Hall', { server: { branch: 'خطوة', lang: 'ar' }, onCall: n => got.push('قديم ' + n) }); const id = lines.at(-1).id; await h.set({ server: { branch: 'خطوة', lang: 'ar' }, onCall: n => got.push(n) }); call('منى'); await wait(30); return lines.length === 2 && lines.at(-1).id === id && got.join() === 'منى'` },
                  { say: R`اللغة اتغيرت: خط جديد بيها`, run: R`const { lines } = exports('hall'); const h = await render('Hall', { server: { branch: 'خطوة', lang: 'ar' }, onCall() {} }); await h.set({ server: { branch: 'خطوة', lang: 'en' }, onCall() {} }); return lines.length === 2 && lines.at(-1).lang === 'en'` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current ===? (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` },
                  { say: R`وبعد التغيير النداء لسه بيوصل`, run: R`const { call } = exports('hall'); await click('main button'); call('منى'); await wait(30); return text('main p').includes('منى') && text('main h3').includes('1')` }
                ],
                bad: [
                  { why: "صلّح الأب، و Hall زي ما هي", code: R`import { useCallback, useEffect, useMemo, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const close = openLine(server, name => {
      setCount(c => c + 1)
      onCall(name)
    })
    return () => close()
  }, [server, onCall])

  return <h3>صالة {server.branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')
  const server = useMemo(() => ({ branch, lang: 'ar' }), [branch])
  const handleCall = useCallback(name => setNames(old => [...old, name]), [])

  return (
    <main>
      <Hall server={server} onCall={handleCall} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}` },
                  { why: "[branch] بس والـ lint متسكّت: اللغة ضاعت", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const { branch, lang } = server

  const onName = useEffectEvent(name => {
    setCount(c => c + 1)
    onCall(name)
  })

  useEffect(() => {
    const close = openLine({ branch, lang }, name => onName(name))
    return () => close()
  }, [branch]) // eslint-disable-line react-hooks/exhaustive-deps

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}` },
                  { why: "آخر دالة في ref بيتكتب وقت الرسم", code: R`import { useEffect, useRef, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const { branch, lang } = server

  const latest = useRef(onCall)
  latest.current = onCall

  useEffect(() => {
    const close = openLine({ branch, lang }, name => {
      setCount(c => c + 1)
      latest.current(name)
    })
    return () => close()
  }, [branch, lang])

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}` },
                  { why: "array فاضية: الفرع مبيتغيرش", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const { branch, lang } = server

  const onName = useEffectEvent(name => {
    setCount(c => c + 1)
    onCall(name)
  })

  useEffect(() => {
    const close = openLine({ branch, lang }, name => onName(name))
    return () => close()
  }, [])

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}` },
                  { why: "العدد بيقرا count القديمة", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const { branch, lang } = server

  const onName = useEffectEvent(name => {
    onCall(name)
  })

  useEffect(() => {
    const close = openLine({ branch, lang }, name => {
      setCount(count + 1)
      onName(name)
    })
    return () => close()
  }, [branch, lang])

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}` },
                  { why: "onCall من غير Effect Event ومش في الـ array: الأسامي بتضيع", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const { branch, lang } = server

  const onName = useEffectEvent(name => {
    setCount(c => c + 1)
  })

  useEffect(() => {
    const close = openLine({ branch, lang }, name => {
      onName(name)
      onCall(name)
    })
    return () => close()
  }, [branch, lang])

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}` },
                  { why: "server لسه في الـ array", code: R`import { useEffect, useEffectEvent, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const { branch, lang } = server

  const onName = useEffectEvent(name => {
    setCount(c => c + 1)
    onCall(name)
  })

  useEffect(() => {
    const close = openLine({ branch, lang }, name => onName(name))
    return () => close()
  }, [server, branch, lang])

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}` },
                  { why: "useMemo على server: الـ object لسه جديد كل رسمة", code: R`import { useEffect, useEffectEvent, useMemo, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const { branch } = server
  const fixed = useMemo(() => server, [server])

  const onName = useEffectEvent(name => {
    setCount(c => c + 1)
    onCall(name)
  })

  useEffect(() => {
    const close = openLine(fixed, name => onName(name))
    return () => close()
  }, [fixed])

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}` }
                ],
                also: [R`import { useEffect, useEffectEvent, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const branch = server.branch
  const lang = server.lang

  const onName = useEffectEvent(name => {
    setCount(c => c + 1)
    onCall(name)
  })

  useEffect(() => {
    const close = openLine({ branch, lang }, onName)
    return () => close()
  }, [branch, lang])

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}`,
                  R`import { useEffect, useRef, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const { branch, lang } = server

  const onCallRef = useRef(onCall)

  useEffect(() => {
    onCallRef.current = onCall
  })

  useEffect(() => {
    const close = openLine({ branch, lang }, name => {
      setCount(c => c + 1)
      onCallRef.current(name)
    })
    return () => close()
  }, [branch, lang])

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useEffect, useEffectEvent, useState } from 'react'
import { openLine } from './hall'

function Hall({ server, onCall }) {
  const [count, setCount] = useState(0)
  const { branch, lang } = server

  const onName = useEffectEvent(name => {
    setCount(c => c + 1)
    onCall(name)
  })

  useEffect(() => {
    const close = openLine({ branch, lang }, name => onName(name))
    return () => close()
  }, [branch, lang])

  return <h3>صالة {branch}: {count} نداء</h3>
}

export default function App() {
  const [names, setNames] = useState([])
  const [branch, setBranch] = useState('النخيل')

  return (
    <main>
      <Hall server={{ branch, lang: 'ar' }} onCall={name => setNames([...names, name])} />
      <p>{names.join('، ')}</p>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>
    </main>
  )
}
//// hall.js
export const lines = []
let next = 1

export function openLine(server, onName) {
  const line = { id: next++, ...server, onName }
  lines.push(line)
  console.log('فتح', line.id, line.branch, line.lang)
  return function close() {
    lines.splice(lines.indexOf(line), 1)
    console.log('قفل', line.id)
  }
}

export function call(name) {
  for (const line of [...lines]) line.onName(name)
}
~~~

- [[server]] جديد كل رسمة، و [[branch]] و [[lang]] نصوص. فكّها وقت الرسم، وابني object جديد جوه الـ effect.
- [[onCall]] رد على نداء، فـ [[useEffectEvent]].
- جوه الـ Effect Event [[setCount(count + 1)]] شغالة كمان، لأنها بتقرا آخر رسمة. الـ updater أأمن لو نداءين جم في نفس اللحظة.
- **الغلطة الأولى:** [[useMemo(() => server, [server])]]. بتحفظ حاجة على حاجة جديدة كل رسمة.
- **الغلطة التانية:** تطلع [[onCall]] من الـ array وتناديها من الـ effect. أول اسم بس بيفضل.
- **الغلطة التالتة:** تصلّح [[App]] بـ [[useMemo]] و [[useCallback]]. الشاشة دي اتحلّت، والأربعة التانيين لسه بيقفلوا الخط مع كل نداء.` },
            { lvl: "تحدي", t: R`**٣ سطور [[eslint-disable]]، و ٣ باجات.** العنوان واقف، والدقايق واقفة على ١، والتهنئة بتتكرر لما حد يتحسب غلط ويرجع. امسح التلاتة، ومش بنفس العلاج. (من قسم ١ و ٢)`,
              done: R`العنوان ماشي مع العدد، والدقايق بتزيد، والتهنئة لما حد **يوصل** والعدد يكمل بس. و[[goal]] prop ممكن تتغير.`,
              work: { react: true, h: 170, file: "App.jsx", strict: true,
                start: R`import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const id = setInterval(() => setMinutes(minutes + 1), 60_000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (count === goal) log('وصلنا للهدف')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={() => setCount(count + 1)}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}`,
                checks: [
                  { say: R`العنوان ماشي مع العدد`, run: R`await click($$('main button')[0]); return document.title.includes('1') && document.title.includes('3')` },
                  { say: R`٣ دقايق`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await pass(180100); return text('main p').includes('3') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الدقايق مبتبدأش من الأول مع الوصول`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = T.map(k => W[k]), jobs = new Map(); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); j.f(); await wait(0) } now = end; await wait(0) };
try { await remount(); await pass(50000); await click($$('main button')[0]); await pass(11000); return text('main p').includes('1') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`التهنئة مرة عند الهدف`, run: R`const { said } = exports('log'); for (let i = 0; i < 4; i++) await click($$('main button')[0]); return said.length === 1` },
                  { say: R`صفحة هدفها صفر: مفيش تهنئة وهي بتفتح. وهدف ١: مع أول واحد`, run: R`const { said } = exports('log'); await render('App', { goal: 0 }); if (said.length) return false; const c = await render('App', { goal: 1 }); await click(c.querySelector('button')); return said.length === 1` },
                  { say: R`الهدف اتغير: العنوان معاه`, run: R`unmount(); const c = await render('App', { goal: 5 }); await c.set({ goal: 7 }); return document.title.includes('7')` },
                  { say: R`التهنئة في نفس الدوسة`, run: R`const { said } = exports('log'); await click($$('main button')[0]); await click($$('main button')[0]); $$('main button')[0].click(); return said.length === 1` },
                  { say: R`مفيش سطر بيسكّت الـ lint`, run: R`return !/\/[*\/]\s*eslint-disable/.test(src)` },
                  { say: R`٤ من ٣، و«غلطة» رجّعتنا ٣: مفيش تهنئة تانية`, run: R`const { said } = exports('log'); for (let i = 0; i < 4; i++) await click($$('main button')[0]); await click($$('main button')[1]); return said.length === 1 && text('main h3').includes('3')` }
                ],
                bad: [
                  { why: "التهنئة لسه effect بـ array صادقة: «غلطة» بتهنّي", code: R`import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
  }, [count, goal])

  useEffect(() => {
    const id = setInterval(() => setMinutes(m => m + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (count === goal) log('وصلنا للهدف')
  }, [count, goal])

  function handleArrive() {
    const next = count + 1
    setCount(next)
  }

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}` },
                  { why: "العنوان بـ [count] بس، والـ lint متسكّت: الهدف بيقدم", code: R`import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count])

  useEffect(() => {
    const id = setInterval(() => setMinutes(m => m + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  function handleArrive() {
    const next = count + 1
    setCount(next)
    if (next === goal) log('وصلنا للهدف')
  }

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}` },
                  { why: "التهنئة جوه الـ updater: مرتين في StrictMode", code: R`import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
  }, [count, goal])

  useEffect(() => {
    const id = setInterval(() => setMinutes(m => m + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  function handleArrive() {
    setCount(old => {
      if (old + 1 === goal) log('وصلنا للهدف')
      return old + 1
    })
  }

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}` },
                  { why: "التهنئة effect بيقارن بآخر عدد في ref", code: R`import { useEffect, useRef, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
  }, [count, goal])

  useEffect(() => {
    const id = setInterval(() => setMinutes(m => m + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  function handleArrive() {
    setCount(count + 1)
  }

  const before = useRef(count)
  useEffect(() => {
    if (count === goal && before.current < count) log('وصلنا للهدف')
    before.current = count
  }, [count, goal])

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}` },
                  { why: "العنوان لسه بـ array فاضية", code: R`import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
  }, [])

  useEffect(() => {
    const id = setInterval(() => setMinutes(m => m + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  function handleArrive() {
    const next = count + 1
    setCount(next)
    if (next === goal) log('وصلنا للهدف')
  }

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}` },
                  { why: "كل قيم الـ effects في كل array: الدقيقة بتبدأ من الأول مع كل وصول", code: R`import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
  }, [count, goal])

  useEffect(() => {
    const id = setInterval(() => setMinutes(minutes + 1), 60_000)
    return () => clearInterval(id)
  }, [minutes, count])

  function handleArrive() {
    const next = count + 1
    setCount(next)
    if (next === goal) log('وصلنا للهدف')
  }

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}` },
                  { why: "التهنئة بتقارن القديمة: بعد الهدف بواحد", code: R`import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
  }, [count, goal])

  useEffect(() => {
    const id = setInterval(() => setMinutes(m => m + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  function handleArrive() {
    const next = count + 1
    setCount(next)
    if (count === goal) log('وصلنا للهدف')
  }

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setMinutes(m => m + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  function handleArrive() {
    const next = count + 1
    setCount(next)
    if (next === goal) log('وصلنا للهدف')
  }

  return (
    <main>
      <title>{count + ' من ' + goal}</title>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}`,
                  R`import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
  }, [count, goal])

  useEffect(() => {
    const id = setInterval(() => setMinutes(minutes + 1), 60_000)
    return () => clearInterval(id)
  }, [minutes])

  function handleArrive() {
    const next = count + 1
    setCount(next)
    if (next === goal) log('وصلنا للهدف')
  }

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useEffect, useState } from 'react'
import { log } from './log'

export default function App({ goal = 3 }) {
  const [count, setCount] = useState(0)
  const [minutes, setMinutes] = useState(0)

  useEffect(() => {
    document.title = count + ' من ' + goal
  }, [count, goal])

  useEffect(() => {
    const id = setInterval(() => setMinutes(m => m + 1), 60_000)
    return () => clearInterval(id)
  }, [])

  function handleArrive() {
    const next = count + 1
    setCount(next)
    if (next === goal) log('وصلنا للهدف')
  }

  return (
    <main>
      <h3>وصل {count} من {goal}</h3>
      <p>من {minutes} دقيقة</p>
      <button onClick={handleArrive}>حد وصل</button>{' '}
      <button onClick={() => setCount(count - 1)}>غلطة</button>
    </main>
  )
}
//// log.js
export const said = []

export function log(text) {
  said.push(text)
  console.log(text)
}
~~~

| | السؤال | العلاج |
|---|---|---|
| العنوان | effect فعلًا، وناقصه قيم | [[[count, goal]]]، أو [[<title>]] في الـ JSX |
| الدقايق | بيحسب اللي بعدها | updater |
| التهنئة | سببها دوسة «حد وصل» | الـ handler |

- **الغلطة الأولى:** تكتب [[goal]] في array التهنئة وتقول خلصت. الـ lint سكت، و«غلطة» اللي رجّعتنا من ٤ لـ ٣ بتهنّي تاني: الـ effect شايف الرقم، ومش شايف مين غيّره.
- **الغلطة التانية:** نفس العلاج للتلاتة. قيمة زيادة في array الدقايق بترجّع الـ ٦٠ ثانية من الأول.
- **الغلطة التالتة:** التهنئة جوه [[setCount(old => …)]]. الـ updater حساب بس، و [[<StrictMode>]] بينفّذه مرتين: تهنئتين.
- **الغلطة الرابعة:** العنوان بـ [[[count]]] والسطر متسكّت. شغال لحد ما [[goal]] تتغير، والعنوان يفضل على الهدف القديم.` }
          ],
          sol: R`سطر جديد بعد كل نداء: النداء بيرسم الأب، والأب بيبعت دالة جديدة، والدالة في الـ array. في ٦ ثواني: ٤ سطور بدل واحد. والأب معملش حاجة غلط، عشان كده العلاج جوه [[Hall]].`,
          ref: [{ t: "React: Removing Effect Dependencies", url: "https://react.dev/learn/removing-effect-dependencies" }, { t: "ESLint: exhaustive-deps", url: "https://react.dev/reference/eslint-plugin-react-hooks/lints/exhaustive-deps" }, { t: "React: Lifecycle of Reactive Effects", url: "https://react.dev/learn/lifecycle-of-reactive-effects" }]
        },
        {
          cmd: "useLayoutEffect",
          title: "البطاقة بتنط: قيس قبل ما الشاشة تترسم",
          learn: R`تعرف ليه عنصر بيظهر في مكان وينط لمكان تاني، وتقيسه وتصلّحه قبل ما المستخدم يشوفه، وتعرف تمن ده.`,
          out: R`بطاقة معلومات بتظهر فوق الزرار من أول لحظة، من غير نطّة.`,
          pre: [{ to: "react/DOM refs", why: R`بنقيس عنصر من [[ref.current]]` }, { to: "react/useEffect", why: R`الـ effect والـ paint` }],
          desc: R`ساعات محتاج تقيس عنصر عشان تعرف تحطه فين، وده مينفعش غير بعد ما يبقى في الصفحة. [[useLayoutEffect]] بيشتغل في اللحظة دي بالظبط: الـ DOM اتعدّل، والمتصفح لسه مرسمش. والتمن إن الشاشة بتستناه.`,
          example: R`import { useLayoutEffect, useRef, useState } from 'react'

function Title({ text }) {
  const [size, setSize] = useState(40)
  const ref = useRef(null)

  useLayoutEffect(() => {
    const { scrollWidth, clientWidth } = ref.current
    if (scrollWidth > clientWidth) setSize(size - 2)
  }, [text, size])

  return (
    <h2 ref={ref} style={{ fontSize: size, width: 220, whiteSpace: 'nowrap', overflow: 'hidden' }}>
      {text}
    </h2>
  )
}

export default function App() {
  const [isLong, setIsLong] = useState(false)

  return (
    <main>
      <button onClick={() => setIsLong(!isLong)}>بدّل</button>
      <Title key={isLong} text={isLong ? 'عيادة الدكتورة هبة عادل للأسنان' : 'عيادة هبة'} />
    </main>
  )
}`,
          try: R`دوس «بدّل»: الاسم الطويل بيصغر لحد ما يكفّي، ومش هتشوفه وهو بيصغر. دلوقتي بدّل [[useLayoutEffect]] بـ [[useEffect]] في المكانين، ودوس تاني وركّز.`,
          flag: "script",
          deep: {
            why: R`المقاس بيتعرف بعد ما العنصر يبقى في الصفحة، والمستخدم لازم يشوف النتيجة مش التجربة. محتاجين لحظة بين الاتنين.`,
            how: R`بعد ما React تعدّل الصفحة بتشغّل الـ layout effects على طول، والمتصفح لسه مرسمش حاجة على الشاشة. فالعنصر موجود وبيتقاس، والمستخدم لسه شايف القديم. لو فيهم [[set]]، React بترسم وتعدّل تاني في ساعتها، وبعدها بس تسيب المتصفح يرسم. عشان كده اللي بيوصل للشاشة آخر نتيجة، والتجارب اللي في النص محدش شافها.`,
            when: R`قياس بيغيّر مكان أو حجم. أي حاجة تانية [[useEffect]].`,
            mistakes: R`تستخدمه «عشان أسرع» (قسم ٣). و [[flushSync]] جواه (قسم ٤). وقياس لحاجة CSS بتعرف تعملها لوحدها (قسم ١).`
          },
          teach: R`## المشكلة: البطاقة بتنط

زرار قريب من آخر الشاشة، وبطاقة بتتفتح تحته. لو مفيش مكان تحت، بتطلع فوقه. الرسم هنا متبطّأ ١٥٠ms **بقصد** عشان عينك تلحق. افتحها واقفلها كام مرة:

~~~react 210 App.jsx
import { useEffect, useRef, useState } from 'react'
import { slow } from './slow'

const SCREEN = 170

function Tip({ y }) {
  const [top, setTop] = useState(y + 34)
  const tipRef = useRef(null)
  slow(150)

  useEffect(() => {
    const height = tipRef.current.offsetHeight
    if (y + 34 + height > SCREEN) setTop(y - height - 6)
  }, [y])

  return (
    <div ref={tipRef} style={{ position: 'absolute', top, width: 150, padding: 6, background: '#fde68a', color: '#111' }}>
      هات البطاقة وصورة آخر كشف، وتعالى بدري ١٠ دقايق
    </div>
  )
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main style={{ position: 'relative', height: SCREEN, overflow: 'hidden' }}>
      <button style={{ position: 'absolute', top: 96 }} onClick={() => setIsOpen(!isOpen)}>
        محتاج إيه معايا؟
      </button>
      {isOpen && <Tip y={96} />}
    </main>
  )
}
//// slow.js helper
export function slow(ms) {
  const end = performance.now() + ms
  while (performance.now() < end);
}
~~~

بتظهر تحت ومقصوصة، وبعدها تنط فوق. ومن غير التبطيء، سجّلنا مكانها في كل فريم: في ١٢ فتحة من ١٢ كان فيه فريم في المكان الغلط. لحظة صغيرة، وبتبان رعشة.

---

## ١. [[useLayoutEffect]]: قيس قبل الرسمة

بدّل [[useEffect]] في الصندوق بـ [[useLayoutEffect]] في السطرين، وافتح تاني: فوق من الأول.

| الخطوة | اللي حصل |
|---|---|
| render | البطاقة مكانها المبدئي: تحت |
| commit | بقت في الصفحة، وليها ارتفاع |
| [[useLayoutEffect]] | قسنا، وعملنا [[setTop]] |
| render تاني و commit | فوق |
| paint | أول مرة المستخدم يشوف حاجة |

نفس الـ ١٢ فتحة: ولا فريم غلط. الشغل متوفّرش، اترسمت مرتين برضه. اللي اتغير إن الأولى موصلتش للشاشة.

> جرّب CSS الأول. بطاقة مكانها فوق دايمًا هي [[bottom: 100%]]، من غير قياس ولا effect. القياس لما القرار نفسه محتاج رقم.

---

## ٢. الترتيب كله

فيه تلات أنواع. ده ترتيبهم مع رسمة جديدة، من console حقيقي:

~~~text الـ Console
render 2
cleanup insertion 1
insertion 2
cleanup layout 1
layout 2
cleanup effect 1
effect 2
~~~

([[insertion]] نوع لمكتبات الـ CSS، في قسم ٥. الاتنين اللي يهموك [[layout]] و [[effect]].)

الـ paint فين؟ دايمًا **بعد** [[layout]]. أما [[effect]] فمالوش وعد: قسنا في درس «useEffect» إنه مع الدوسة اشتغل قبل الـ paint ٦ من ٦. أمال البطاقة نطّت ليه؟ لأن الرسمة اللي بيطلبها [[set]] من جوه [[useEffect]] ممكن تستنى، والمتصفح بيرسم القديمة. اللي بيطلبها [[useLayoutEffect]] بتخلص قبل أي حاجة.

فالقاعدة مش «ده قبل وده بعد». القاعدة: محتاج المستخدم **ميشوفش** اللي قبل؟ [[useLayoutEffect]].

---

## ٣. التمن: الشاشة واقفة

حطينا شغل ٣٠٠ms في [[useLayoutEffect]]: الشاشة فضلت على القديم ٣٠١ لـ ٣٠٥ms في كل مرة. ومش أسرع من التاني: شغل تقيل في [[useEffect]] بعد دوسة طلع نفس الرقم. فالشغل التقيل يتقسّم أو يتنقل، ومينفعش تهرب بيه من واحد للتاني.

### [[set]] جواه بيخلّص كل الباقي

لو layout effect عمل [[set]]، React بتشغّل كل الـ effects اللي لسه مستنية، حتى [[useEffect]]، وبعدها ترسم تاني، وكل ده قبل الشاشة. دوس «من الأول»:

~~~react 150 App.jsx
import { useEffect, useLayoutEffect, useRef, useState } from 'react'

function Card() {
  const [width, setWidth] = useState(0)
  const ref = useRef(null)
  console.log('render', width)

  useLayoutEffect(() => {
    console.log('layout')
    setWidth(ref.current.offsetWidth)
  }, [])

  useEffect(() => {
    console.log('effect')
  }, [])

  return <p ref={ref} style={{ width: 100 }}>العرض: {width}</p>
}

export default function App() {
  const [turn, setTurn] = useState(1)

  return (
    <main>
      <button onClick={() => setTurn(turn + 1)}>من الأول</button>
      <Card key={turn} />
    </main>
  )
}
~~~

~~~text الـ Console
render 0
layout
effect
render 100
~~~

[[effect]] اشتغلت **قبل** الرسمة التانية، والمستخدم لسه مشافش حاجة.

فـ [[useLayoutEffect]] واحد فيه [[set]] بيأخّر الرسمة بشغل غيره كمان. خلّيه قياس وسطر [[set]]، وخلاص.

---

## ٤. [[flushSync]] جوه effect بيرفض

في «DOM refs» استخدمنا [[flushSync]] عشان نرسم حالًا قبل [[scrollIntoView]]. جوه أي effect React مش هتسمعه:

~~~text الـ Console
flushSync was called from inside a lifecycle method. React cannot flush when React is already rendering. Consider moving this call to a scheduler task or micro task.
~~~

جربناها: السطر اللي بعده قرا الرقم القديم. العلاج بالترتيب:

1. مكانه الأصلي الدوسة. انقله هناك.
2. محتاج قياس؟ [[set]] عادي جوه [[useLayoutEffect]] بيترسم قبل الشاشة، من غير [[flushSync]].
3. مكتبة مش React محتاجاه؟ [[queueMicrotask(() => flushSync(...))]]: بيستنى React تخلص، وبعدها يشتغل. جربناها وقرا الجديد. بس ده آخر حل: الوثائق بتقول إنها بتبطّأ أكتر من [[flushSync]] العادية، اللي هي بطيئة أصلًا.

---

## ٥. [[useInsertionEffect]]: لمكتبات الـ CSS بس

فيه مكتبات بتكتب CSS جوه JavaScript، وبتحط [[<style>]] في الصفحة وهي شغالة. لو الـ style وصل بعد القياس، القياس غلط:

~~~react 160 App.jsx
import { useInsertionEffect, useLayoutEffect, useRef, useState } from 'react'

const inserted = new Set()

function useCSS(name, rule) {
  useInsertionEffect(() => {
    if (inserted.has(name)) return
    inserted.add(name)
    const style = document.createElement('style')
    style.textContent = '.' + name + ' { ' + rule + ' }'
    document.head.append(style)
  })
  return name
}

export default function App() {
  const [height, setHeight] = useState(0)
  const ref = useRef(null)

  useLayoutEffect(() => {
    setHeight(ref.current.offsetHeight)
  }, [])

  const className = useCSS('badge', 'padding: 20px; background: #166534; color: #fff')
  return <p ref={ref} className={className}>القياس قال: {height}px</p>
}
~~~

### ليه مش وقت الرسم، ولا في [[useLayoutEffect]]؟

- بدّل [[useInsertionEffect]] بـ [[useLayoutEffect]] في الصندوق: القياس بيقول رقم أصغر، لأنه اتقاس قبل الـ padding.
- ووقت الرسم المتصفح ممكن يعيد حساب الـ styles مع كل فريم، والرسم أصلًا حساب بس.

### طيب أكتب الـ CSS إزاي؟

مش بتكتب مكتبة CSS؟ مش هتحتاج الـ hook ده. ونصيحة React لأي مشروع:

- **style ثابت:** ملف CSS عادي، أو مكتبة بتطلّع ملف وقت الـ build.
- **قيمة بتتغير والصفحة شغالة**، زي عرض شريط: [[style={{ width }}]].
- **[[<style>]] بتتحط وقت التشغيل:** لأ. بتخلّي المتصفح يعيد حساب الـ styles كتير، وبتتأخر عن ملف CSS.

ومكتبة لازم تعمل كده وبتشتغل على السيرفر، بتجمّع القواعد اللي اتستخدمت وتبعتها مع الـ HTML، لأن الـ effects مبتشتغلش هناك.

---

## الخلاصة

- بتقيس وتغيّر المكان؟ [[useLayoutEffect]]: قياس و [[set]].
- أي حاجة تانية [[useEffect]].
- [[useInsertionEffect]] سيبه لمكتبات الـ CSS.

---

## للرجوع: التوقيع والحدود

### [[useLayoutEffect(setup, dependencies?)]]

نفس [[useEffect]] بالظبط: نفس الـ array، والـ cleanup، والمرتين في [[<StrictMode>]]. الـ [[ref.current]] جاهز فيه. ومبيشتغلش على السيرفر: هناك مفيش مقاسات. موقع بيترسم على السيرفر الأول هيبان بالمكان المبدئي لحد ما JavaScript توصل، ووحدة «SSR و hydration» بترجع لده.

### [[useInsertionEffect(setup, dependencies?)]]

- بيمشي component ورا component: cleanup و setup للأول، وبعدها التاني. الأنواع التانية: كل الـ cleanups، وبعدها كل الـ setups.
- الـ refs لسه [[null]] أول مرة.
- [[set]] جواه ممنوع. في التطوير بتشوف [[useInsertionEffect must not schedule updates.]]، والـ build ساكت، فمتستناش الإنذار من هناك.
- متعتمدش إن الـ DOM اتعدّل ولا لسه. مبيشتغلش على السيرفر.`,
          lines: [
            R`هات التلات hooks من React.`,
            R`عنوان بيصغر لحد ما يكفّي.`,
            R`ابدأ بأكبر حجم، ونصغّر لو محتاجين.`,
            R`صندوق للعنوان نفسه، عشان نقيس عرضه.`,
            R`قبل ما الشاشة تترسم.`,
            R`عرض الكلام، وعرض المكان.`,
            R`مش مكفّي؟ صغّر درجة، وجرّب تاني.`,
            R`كل مقاس جديد بيعيد القياس.`,
            R`من هنا لآخره اللي هيبان على الشاشة.`,
            R`سطر واحد، واللي زيادة مستخبي.`,
            R`الاسم اللي جاي من الأب.`,
            R`قفلة [[h2]]، وهنا بينتهي العنوان.`,
            R`قفلة الـ return.`,
            R`قفلة [[Title]].`,
            R`صفحة التجربة: زرار وعنوان تحته.`,
            R`اسم قصير ولا طويل.`,
            R`من هنا لآخره اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين كل اللي جواه.`,
            R`كل دوسة بتبدّل بين الاسم القصير والطويل.`,
            R`[[key]]: اسم جديد يبدأ من ٤٠ تاني.`,
            R`قفلة [[main]]، وهنا بينتهي اللي على الشاشة.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**رتّب السطور:** أب وابن، وكل واحد عنده render و layout و effect، والأب بيعمل [[setWidth(100)]] في الـ layout. اكتب السطور كلها بالترتيب قبل ما تشغّل. (من قسم ٢ و ٣)

~~~jsx App.jsx
useLayoutEffect(() => {
  console.log('أب: layout')
  setWidth(100)
}, [])

console.log('أب: render', width)
return (
  <main>{width}<Child /></main>
)
~~~`,
              done: R`٨ سطور. وعلامة عند السطر اللي الشاشة بتترسم بعده.`,
              sol: R`~~~react 200 App.jsx
import { useEffect, useLayoutEffect, useState } from 'react'

function Child() {
  useEffect(() => console.log('ابن: effect'), [])
  useLayoutEffect(() => console.log('ابن: layout'), [])
  console.log('ابن: render')
  return <p>البطاقة</p>
}

export default function App() {
  const [width, setWidth] = useState(0)

  useEffect(() => console.log('أب: effect'), [])
  useLayoutEffect(() => {
    console.log('أب: layout')
    setWidth(100)
  }, [])

  console.log('أب: render', width)
  return <main>{width}<Child /></main>
}
~~~

~~~text الـ Console
أب: render 0
ابن: render
ابن: layout
أب: layout
ابن: effect
أب: effect
أب: render 100
ابن: render
~~~

- الرسم من فوق لتحت، والـ effects من تحت لفوق: الابن الأول. فالأب لما يقيس يلاقي ولاده جاهزين.
- الـ [[set]] في الـ layout خلّى الـ effects تخلص **قبل** الرسمة التانية (قسم ٣).
- الشاشة بتترسم بعد آخر سطر. الصفر محدش شافه.
- الـ lint هيزعق على [[setWidth(100)]]: رقم ثابت مكانه [[useState(100)]]. حطيناه للتجربة بس. في القياس الحقيقي الرقم جاي من [[ref.current]]، والـ lint ساكت.

**الغلطة الشائعة:** تحط [[effect]] في الآخر «لأنه بعد الـ paint». هنا اشتغل قبله، وده مسموح.` },
            { lvl: "سريع", t: R`**أنهي واحد؟** لكل شغل: [[useEffect]]، ولا [[useLayoutEffect]]، ولا [[useInsertionEffect]]، ولا ولا واحد. (من قسم ١ و ٣ و ٥)

1. خط مع سيرفر الصالة.
2. قايمة بتتفتح، ولو هتخرج برّه الشاشة تتزق جوه.
3. بطاقة مكانها دايمًا تحت الزرار.
4. الشات ينزل لآخر رسالة لما واحدة توصل.
5. تجميع أرقام ٥٠ ألف حجز لما القايمة تتغير.
6. مكتبتك بتعمل class من JavaScript وتحط الـ CSS بتاعه في الصفحة.`,
              done: R`٦ إجابات، وقدام كل واحدة: المستخدم هيشوف إيه لو اخترت غلط.`,
              sol: R`| | الاختيار | لو غلط |
|---|---|---|
| 1 | [[useEffect]] | في layout: فتح الخط بيأخّر ظهور الصفحة من غير سبب |
| 2 | [[useLayoutEffect]] | بتظهر برّه وتنط جوه |
| 3 | ولا واحد: CSS، [[top: 100%]] | قياس ورسمة زيادة لحاجة ثابتة |
| 4 | [[useLayoutEffect]] | الرسالة بتظهر والشات لسه فوق، وبعدها ينزل |
| 5 | ولا واحد: وقت الرسم، و [[useMemo]] لو قست | في layout: الشاشة واقفة لحد ما يجمع |
| 6 | [[useInsertionEffect]] | أي قياس في الصفحة بيطلع قبل الـ style |

**الغلطة الشائعة:** ٥ في [[useLayoutEffect]] «عشان تظهر جاهزة». وقت الرسم بتظهر جاهزة برضه، ومن غير رسمة زيادة.` },
            { lvl: "تطبيق", t: R`**قايمة «أشعة» بتظهر مقصوصة وبعدها تتزق.** خلّيها تظهر جوه الشاشة من أول لحظة. وقايمة «كشف» مكانها صح، فمتتحركش. (من قسم ١)`,
              done: R`«أشعة»: طرفها على 300 بالظبط من أول ما تبان. «كشف»: عند 10.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useEffect, useRef, useState } from 'react'

const SCREEN = 300

export function Menu({ x, items }) {
  const [left, setLeft] = useState(x)
  const menuRef = useRef(null)

  useEffect(() => {
    const width = menuRef.current.offsetWidth
    if (x + width > SCREEN) setLeft(SCREEN - width)
  }, [x])

  return (
    <div ref={menuRef} className="menu" style={{ position: 'absolute', top: 44, left, whiteSpace: 'nowrap', padding: 8, background: '#dbeafe', color: '#111' }}>
      {items}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  const buttons = [
    { x: 10, name: 'كشف', items: 'النهارده، بكرة' },
    { x: 220, name: 'أشعة', items: 'بانوراما، سنة واحدة، فك كامل' },
  ]
  const current = buttons.find(b => b.name === open)

  return (
    <main dir="ltr" style={{ position: 'relative', width: SCREEN, height: 100, overflow: 'hidden', background: '#f8fafc' }}>
      {buttons.map(b => (
        <button key={b.name} style={{ position: 'absolute', top: 8, left: b.x }} onClick={() => setOpen(open === b.name ? null : b.name)}>
          {b.name}
        </button>
      ))}
      {current && <Menu x={current.x} items={current.items} />}
    </main>
  )
}`,
                checks: [
                  { say: R`«أشعة» جوه الشاشة من أول لحظة`, run: R`const now = async (n = 6) => { for (let i = 0; i < n; i++) await Promise.resolve() }; $$('main button')[1].click(); await now(); const m = $('main .menu'); return !!m && m.offsetLeft > 0 && m.offsetLeft + m.offsetWidth <= 300 && m.offsetLeft + m.offsetWidth > 290` },
                  { say: R`«كشف» مكانها: 10`, run: R`const now = async (n = 6) => { for (let i = 0; i < n; i++) await Promise.resolve() }; $$('main button')[0].click(); await now(); return Math.round($('main .menu').offsetLeft) === 10` },
                  { say: R`من «أشعة» لـ «كشف» من غير قفل: 10`, run: R`await click($$('main button')[1]); await click($$('main button')[0]); return Math.round($('main .menu').offsetLeft) === 10` },
                  { say: R`نفس المكان وكلام أطول: برضه جوه`, run: R`const box = await render('Menu', { x: 200, items: 'قصير' }); box.style.cssText = 'position:relative;direction:ltr;width:300px'; const m = box.querySelector('.menu'), a = m.offsetLeft; const b2 = await render('Menu', { x: 200, items: 'كلام أطول بكتير من اللي فات' }); b2.style.cssText = box.style.cssText; const k = b2.querySelector('.menu'); return a === 200 && k.offsetLeft + k.offsetWidth <= 301` }
                ],
                bad: [
                  { why: "الكلمة اتغيرت، ومفيش رجوع: كشف بتاخد مكان أشعة", code: R`import { useLayoutEffect, useRef, useState } from 'react'

const SCREEN = 300

export function Menu({ x, items }) {
  const [left, setLeft] = useState(x)
  const menuRef = useRef(null)

  useLayoutEffect(() => {
    const width = menuRef.current.offsetWidth
    if (x + width > SCREEN) setLeft(SCREEN - width)
  }, [x, items])

  return (
    <div ref={menuRef} className="menu" style={{ position: 'absolute', top: 44, left, whiteSpace: 'nowrap', padding: 8, background: '#dbeafe', color: '#111' }}>
      {items}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  const buttons = [
    { x: 10, name: 'كشف', items: 'النهارده، بكرة' },
    { x: 220, name: 'أشعة', items: 'بانوراما، سنة واحدة، فك كامل' },
  ]
  const current = buttons.find(b => b.name === open)

  return (
    <main dir="ltr" style={{ position: 'relative', width: SCREEN, height: 100, overflow: 'hidden', background: '#f8fafc' }}>
      {buttons.map(b => (
        <button key={b.name} style={{ position: 'absolute', top: 8, left: b.x }} onClick={() => setOpen(open === b.name ? null : b.name)}>
          {b.name}
        </button>
      ))}
      {current && <Menu x={current.x} items={current.items} />}
    </main>
  )
}` },
                  { why: "لسه useEffect", code: R`import { useEffect, useRef, useState } from 'react'

const SCREEN = 300

export function Menu({ x, items }) {
  const [left, setLeft] = useState(x)
  const menuRef = useRef(null)

  useEffect(() => {
    const width = menuRef.current.offsetWidth
    setLeft(Math.min(x, SCREEN - width))
  }, [x, items])

  return (
    <div ref={menuRef} className="menu" style={{ position: 'absolute', top: 44, left, whiteSpace: 'nowrap', padding: 8, background: '#dbeafe', color: '#111' }}>
      {items}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  const buttons = [
    { x: 10, name: 'كشف', items: 'النهارده، بكرة' },
    { x: 220, name: 'أشعة', items: 'بانوراما، سنة واحدة، فك كامل' },
  ]
  const current = buttons.find(b => b.name === open)

  return (
    <main dir="ltr" style={{ position: 'relative', width: SCREEN, height: 100, overflow: 'hidden', background: '#f8fafc' }}>
      {buttons.map(b => (
        <button key={b.name} style={{ position: 'absolute', top: 8, left: b.x }} onClick={() => setOpen(open === b.name ? null : b.name)}>
          {b.name}
        </button>
      ))}
      {current && <Menu x={current.x} items={current.items} />}
    </main>
  )
}` },
                  { why: "رقم بالإيد بدل القياس", code: R`import { useLayoutEffect, useRef, useState } from 'react'

const SCREEN = 300

export function Menu({ x, items }) {
  const [left, setLeft] = useState(x)
  const menuRef = useRef(null)

  useLayoutEffect(() => {
    const width = menuRef.current.offsetWidth
    setLeft(Math.min(x, 80))
  }, [x, items])

  return (
    <div ref={menuRef} className="menu" style={{ position: 'absolute', top: 44, left, whiteSpace: 'nowrap', padding: 8, background: '#dbeafe', color: '#111' }}>
      {items}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  const buttons = [
    { x: 10, name: 'كشف', items: 'النهارده، بكرة' },
    { x: 220, name: 'أشعة', items: 'بانوراما، سنة واحدة، فك كامل' },
  ]
  const current = buttons.find(b => b.name === open)

  return (
    <main dir="ltr" style={{ position: 'relative', width: SCREEN, height: 100, overflow: 'hidden', background: '#f8fafc' }}>
      {buttons.map(b => (
        <button key={b.name} style={{ position: 'absolute', top: 8, left: b.x }} onClick={() => setOpen(open === b.name ? null : b.name)}>
          {b.name}
        </button>
      ))}
      {current && <Menu x={current.x} items={current.items} />}
    </main>
  )
}` },
                  { why: "مرة واحدة بس", code: R`import { useLayoutEffect, useRef, useState } from 'react'

const SCREEN = 300

export function Menu({ x, items }) {
  const [left, setLeft] = useState(x)
  const menuRef = useRef(null)

  useLayoutEffect(() => {
    const width = menuRef.current.offsetWidth
    setLeft(Math.min(x, SCREEN - width))
  }, [])

  return (
    <div ref={menuRef} className="menu" style={{ position: 'absolute', top: 44, left, whiteSpace: 'nowrap', padding: 8, background: '#dbeafe', color: '#111' }}>
      {items}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  const buttons = [
    { x: 10, name: 'كشف', items: 'النهارده، بكرة' },
    { x: 220, name: 'أشعة', items: 'بانوراما، سنة واحدة، فك كامل' },
  ]
  const current = buttons.find(b => b.name === open)

  return (
    <main dir="ltr" style={{ position: 'relative', width: SCREEN, height: 100, overflow: 'hidden', background: '#f8fafc' }}>
      {buttons.map(b => (
        <button key={b.name} style={{ position: 'absolute', top: 8, left: b.x }} onClick={() => setOpen(open === b.name ? null : b.name)}>
          {b.name}
        </button>
      ))}
      {current && <Menu x={current.x} items={current.items} />}
    </main>
  )
}` }
                ],
                also: [R`import { useLayoutEffect, useRef, useState } from 'react'

const SCREEN = 300

export function Menu({ x, items }) {
  const [width, setWidth] = useState(0)
  const left = Math.min(x, SCREEN - width)
  const menuRef = useRef(null)

  useLayoutEffect(() => {
    setWidth(menuRef.current.offsetWidth)
  }, [x, items])

  return (
    <div ref={menuRef} className="menu" style={{ position: 'absolute', top: 44, left, whiteSpace: 'nowrap', padding: 8, background: '#dbeafe', color: '#111' }}>
      {items}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  const buttons = [
    { x: 10, name: 'كشف', items: 'النهارده، بكرة' },
    { x: 220, name: 'أشعة', items: 'بانوراما، سنة واحدة، فك كامل' },
  ]
  const current = buttons.find(b => b.name === open)

  return (
    <main dir="ltr" style={{ position: 'relative', width: SCREEN, height: 100, overflow: 'hidden', background: '#f8fafc' }}>
      {buttons.map(b => (
        <button key={b.name} style={{ position: 'absolute', top: 8, left: b.x }} onClick={() => setOpen(open === b.name ? null : b.name)}>
          {b.name}
        </button>
      ))}
      {current && <Menu x={current.x} items={current.items} />}
    </main>
  )
}`,
                  R`import { useLayoutEffect, useRef, useState } from 'react'

const SCREEN = 300

export function Menu({ x, items }) {
  const menuRef = useRef(null)

  useLayoutEffect(() => {
    const menu = menuRef.current
    menu.style.left = Math.min(x, SCREEN - menu.offsetWidth) + 'px'
  }, [x, items])

  return (
    <div ref={menuRef} className="menu" style={{ position: 'absolute', top: 44, left: x, whiteSpace: 'nowrap', padding: 8, background: '#dbeafe', color: '#111' }}>
      {items}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  const buttons = [
    { x: 10, name: 'كشف', items: 'النهارده، بكرة' },
    { x: 220, name: 'أشعة', items: 'بانوراما، سنة واحدة، فك كامل' },
  ]
  const current = buttons.find(b => b.name === open)

  return (
    <main dir="ltr" style={{ position: 'relative', width: SCREEN, height: 100, overflow: 'hidden', background: '#f8fafc' }}>
      {buttons.map(b => (
        <button key={b.name} style={{ position: 'absolute', top: 8, left: b.x }} onClick={() => setOpen(open === b.name ? null : b.name)}>
          {b.name}
        </button>
      ))}
      {current && <Menu x={current.x} items={current.items} />}
    </main>
  )
}`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useLayoutEffect, useRef, useState } from 'react'

const SCREEN = 300

export function Menu({ x, items }) {
  const [left, setLeft] = useState(x)
  const menuRef = useRef(null)

  useLayoutEffect(() => {
    const width = menuRef.current.offsetWidth
    setLeft(Math.min(x, SCREEN - width))
  }, [x, items])

  return (
    <div ref={menuRef} className="menu" style={{ position: 'absolute', top: 44, left, whiteSpace: 'nowrap', padding: 8, background: '#dbeafe', color: '#111' }}>
      {items}
    </div>
  )
}

export default function App() {
  const [open, setOpen] = useState(null)
  const buttons = [
    { x: 10, name: 'كشف', items: 'النهارده، بكرة' },
    { x: 220, name: 'أشعة', items: 'بانوراما، سنة واحدة، فك كامل' },
  ]
  const current = buttons.find(b => b.name === open)

  return (
    <main dir="ltr" style={{ position: 'relative', width: SCREEN, height: 100, overflow: 'hidden', background: '#f8fafc' }}>
      {buttons.map(b => (
        <button key={b.name} style={{ position: 'absolute', top: 8, left: b.x }} onClick={() => setOpen(open === b.name ? null : b.name)}>
          {b.name}
        </button>
      ))}
      {current && <Menu x={current.x} items={current.items} />}
    </main>
  )
}
~~~

- القياس والـ [[set]] خلصوا قبل ما الشاشة تترسم.
- [[Math.min]] بتقرر في الحالتين: فيه مكان، أو مفيش.
- **الغلطة الأولى:** تغيّر الكلمة وتسيب [[if]]. افتح «أشعة» وبعدها «كشف» من غير ما تقفل: نفس الـ component، ونفس الـ [[left]] القديمة.
- **الغلطة التانية:** رقم بالإيد على مقاس الكلام اللي قدامك. أول كلمة أطول هتخرج.
- لو كل اللي محتاجه «لازق في اليمين»، دي [[right: 0]] في CSS.` },
            { lvl: "تطبيق", t: R`**الشات بيزعق في الـ Console، والعدد متأخر:** حد حط [[flushSync]] جوه effect. شيلها، والشات ينزل لآخر رسالة في نفس لحظة ظهورها، والعدد صح. (من قسم ٤)`,
              done: R`ولا سطر أحمر، وآخر رسالة باينة من أول لحظة.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const first = ['أهلًا', 'عايزة أحجز', 'لبكرة', 'الصبح', 'لو ينفع']

export default function App() {
  const [messages, setMessages] = useState(first)
  const boxRef = useRef(null)
  const [count, setCount] = useState(first.length)

  useEffect(() => {
    flushSync(() => setCount(messages.length))
    boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [messages])

  return (
    <main>
      <h3>{count} رسايل</h3>
      <div ref={boxRef} id="box" style={{ height: 70, overflow: 'auto', border: '1px solid #94a3b8' }}>
        {messages.map((text, i) => <p key={i} style={{ margin: 4 }}>{text}</p>)}
      </div>
      <button onClick={() => setMessages([...messages, 'رد رقم ' + (messages.length + 1)])}>ابعت رد</button>
    </main>
  )
}`,
                checks: [
                  { say: R`٣ رسايل: ولا خطأ في الـ Console`, run: R`for (let i = 0; i < 3; i++) await click('main button'); return logs('error').length === 0 && $$('#box p').length === 8` },
                  { say: R`العدد صح مع الرسالة، من غير رسمة زيادة`, run: R`const n = renders('App'); await click('main button'); return text('main h3').includes('6') && renders('App') === n + 1` },
                  { say: R`نازل لآخر رسالة من أول لحظة`, run: R`const now = async (n = 6) => { for (let i = 0; i < n; i++) await Promise.resolve() }; $('main button').click(); await now(); const b = $('#box'); return $$('#box p').length === 6 && b.scrollTop > 0 && b.scrollTop + b.clientHeight >= b.scrollHeight - 8` },
                  { say: R`والصفحة بتفتح على آخر رسالة`, run: R`const b = $('#box'); return b.scrollTop > 0 && b.scrollTop + b.clientHeight >= b.scrollHeight - 8` }
                ],
                bad: [
                  { why: "نفس الكود في useLayoutEffect: لسه بيزعق", code: R`import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const first = ['أهلًا', 'عايزة أحجز', 'لبكرة', 'الصبح', 'لو ينفع']

export default function App() {
  const [messages, setMessages] = useState(first)
  const boxRef = useRef(null)
  const [count, setCount] = useState(first.length)

  useLayoutEffect(() => {
    flushSync(() => setCount(messages.length))
    boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [messages])

  return (
    <main>
      <h3>{count} رسايل</h3>
      <div ref={boxRef} id="box" style={{ height: 70, overflow: 'auto', border: '1px solid #94a3b8' }}>
        {messages.map((text, i) => <p key={i} style={{ margin: 4 }}>{text}</p>)}
      </div>
      <button onClick={() => setMessages([...messages, 'رد رقم ' + (count + 1)])}>ابعت رد</button>
    </main>
  )
}` },
                  { why: "set عادي في effect: العدد برسمة زيادة", code: R`import { useLayoutEffect, useRef, useState } from 'react'

const first = ['أهلًا', 'عايزة أحجز', 'لبكرة', 'الصبح', 'لو ينفع']

export default function App() {
  const [messages, setMessages] = useState(first)
  const boxRef = useRef(null)
  const [count, setCount] = useState(first.length)

  useLayoutEffect(() => {
    setCount(messages.length)
    boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [messages])

  return (
    <main>
      <h3>{count} رسايل</h3>
      <div ref={boxRef} id="box" style={{ height: 70, overflow: 'auto', border: '1px solid #94a3b8' }}>
        {messages.map((text, i) => <p key={i} style={{ margin: 4 }}>{text}</p>)}
      </div>
      <button onClick={() => setMessages([...messages, 'رد رقم ' + (count + 1)])}>ابعت رد</button>
    </main>
  )
}` },
                  { why: "النزول في الدوسة: لسه الرسالة مش موجودة", code: R`import { useLayoutEffect, useRef, useState } from 'react'

const first = ['أهلًا', 'عايزة أحجز', 'لبكرة', 'الصبح', 'لو ينفع']

export default function App() {
  const [messages, setMessages] = useState(first)
  const boxRef = useRef(null)
  const count = messages.length

  useLayoutEffect(() => {
    boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [])

  return (
    <main>
      <h3>{count} رسايل</h3>
      <div ref={boxRef} id="box" style={{ height: 70, overflow: 'auto', border: '1px solid #94a3b8' }}>
        {messages.map((text, i) => <p key={i} style={{ margin: 4 }}>{text}</p>)}
      </div>
      <button onClick={() => {
        setMessages([...messages, 'رد رقم ' + (count + 1)])
        boxRef.current.scrollTop = boxRef.current.scrollHeight
      }}>ابعت رد</button>
    </main>
  )
}` },
                  { why: "setTimeout: بينزل بعد ما ظهرت", code: R`import { useLayoutEffect, useRef, useState } from 'react'

const first = ['أهلًا', 'عايزة أحجز', 'لبكرة', 'الصبح', 'لو ينفع']

export default function App() {
  const [messages, setMessages] = useState(first)
  const boxRef = useRef(null)
  const count = messages.length

  useLayoutEffect(() => {
    setTimeout(() => {
      boxRef.current.scrollTop = boxRef.current.scrollHeight
    }, 50)
  }, [messages])

  return (
    <main>
      <h3>{count} رسايل</h3>
      <div ref={boxRef} id="box" style={{ height: 70, overflow: 'auto', border: '1px solid #94a3b8' }}>
        {messages.map((text, i) => <p key={i} style={{ margin: 4 }}>{text}</p>)}
      </div>
      <button onClick={() => setMessages([...messages, 'رد رقم ' + (count + 1)])}>ابعت رد</button>
    </main>
  )
}` }
                ],
                also: [R`import { useEffect, useRef, useState } from 'react'

const first = ['أهلًا', 'عايزة أحجز', 'لبكرة', 'الصبح', 'لو ينفع']

export default function App() {
  const [messages, setMessages] = useState(first)
  const boxRef = useRef(null)
  const count = messages.length

  useEffect(() => {
    boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [messages])

  return (
    <main>
      <h3>{count} رسايل</h3>
      <div ref={boxRef} id="box" style={{ height: 70, overflow: 'auto', border: '1px solid #94a3b8' }}>
        {messages.map((text, i) => <p key={i} style={{ margin: 4 }}>{text}</p>)}
      </div>
      <button onClick={() => setMessages([...messages, 'رد رقم ' + (count + 1)])}>ابعت رد</button>
    </main>
  )
}`,
                  R`import { useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const first = ['أهلًا', 'عايزة أحجز', 'لبكرة', 'الصبح', 'لو ينفع']

export default function App() {
  const [messages, setMessages] = useState(first)
  const boxRef = useRef(null)
  const count = messages.length

  useLayoutEffect(() => {
    boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [])

  return (
    <main>
      <h3>{count} رسايل</h3>
      <div ref={boxRef} id="box" style={{ height: 70, overflow: 'auto', border: '1px solid #94a3b8' }}>
        {messages.map((text, i) => <p key={i} style={{ margin: 4 }}>{text}</p>)}
      </div>
      <button onClick={() => {
        flushSync(() => setMessages([...messages, 'رد رقم ' + (count + 1)]))
        boxRef.current.scrollTop = boxRef.current.scrollHeight
      }}>ابعت رد</button>
    </main>
  )
}`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useLayoutEffect, useRef, useState } from 'react'

const first = ['أهلًا', 'عايزة أحجز', 'لبكرة', 'الصبح', 'لو ينفع']

export default function App() {
  const [messages, setMessages] = useState(first)
  const boxRef = useRef(null)
  const count = messages.length

  useLayoutEffect(() => {
    boxRef.current.scrollTop = boxRef.current.scrollHeight
  }, [messages])

  return (
    <main>
      <h3>{count} رسايل</h3>
      <div ref={boxRef} id="box" style={{ height: 70, overflow: 'auto', border: '1px solid #94a3b8' }}>
        {messages.map((text, i) => <p key={i} style={{ margin: 4 }}>{text}</p>)}
      </div>
      <button onClick={() => setMessages([...messages, 'رد رقم ' + (count + 1)])}>ابعت رد</button>
    </main>
  )
}
~~~

- العدد بيتحسب، فمبقاش محتاج [[flushSync]] ولا state.
- النزول محتاج الرسالة تبقى في الصفحة: effect. و layout عشان محدش يشوف الشات قبل ما ينزل.
- [[useEffect]] هنا نجحت في الشروط برضه، لأن السبب دوسة والسطر مفيهوش [[set]]: بيشتغل قبل الـ paint (قسم ٢). لو الرسالة جاية من السيرفر، مفيش وعد.
- **الغلطة الأولى:** تنقل الكود بـ [[flushSync]] بتاعته لـ [[useLayoutEffect]]. نفس الرفض.
- **الغلطة التانية:** تنزّل في الدوسة من غير [[flushSync]]. الرسالة لسه مترسمتش، فبتنزل للي قبلها.` },
            { lvl: "تحدي", t: R`**خانة بتكبر مع الكلام:** ارتفاعها دايمًا على قد السطور، وتصغر لما تمسح. من غير scroll جواها، ومن غير state زيادة. (من قسم ١ و ٣)`,
              done: R`٥ سطور: الخمسة باينين. امسح: سطر واحد. ومفيش لحظة الكلام فيها مقصوص.`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const areaRef = useRef(null)

  return (
    <main>
      <textarea
        ref={areaRef}
        aria-label="شكوى"
        rows={1}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: 220, padding: 6, border: 0, outline: '1px solid #64748b', font: '16px/24px sans-serif', resize: 'none', overflow: 'hidden' }}
      />
      <p><button onClick={() => setText('')}>امسح</button></p>
    </main>
  )
}`,
                checks: [
                  { say: R`٥ سطور: كلهم باينين`, run: R`await type('main textarea', '1\n2\n3\n4\n5'); const a = $('main textarea'); return a.clientHeight >= 125 && a.clientHeight <= 150 && a.scrollHeight <= a.clientHeight + 1` },
                  { say: R`رجعت سطر: صغرت`, run: R`await type('main textarea', '1\n2\n3\n4\n5'); await type('main textarea', '1'); return $('main textarea').clientHeight <= 45` },
                  { say: R`«امسح»: سطر واحد`, run: R`await type('main textarea', '1\n2\n3\n4'); await click('main button'); const a = $('main textarea'); return a.value === '' && a.clientHeight <= 45` },
                  { say: R`من أول لحظة: مفيش كلام مقصوص`, run: R`const now = async (n = 6) => { for (let i = 0; i < n; i++) await Promise.resolve() }; const a = $('main textarea'); const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set; set.call(a, '1\n2\n3\n4\n5\n6'); a.dispatchEvent(new Event('input', { bubbles: true })); await now(); return a.clientHeight >= 150` },
                  { say: R`كلام طويل من غير Enter`, run: R`const put = async t => { const a = $('main textarea'); Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(a, t); a.dispatchEvent(new Event('input', { bubbles: true })); await wait(30); return a }; const a = await put('عايز أغيّر ميعاد الكشف بتاع بكرة لأي يوم بعد العيد لو فيه مكان فاضي الصبح'); return a.clientHeight >= 55 && a.scrollHeight <= a.clientHeight + 1` },
                  { say: R`٦٠ حرف عريض أطول من ٦٠ رفيع`, run: R`const put = async t => { const a = $('main textarea'); Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(a, t); a.dispatchEvent(new Event('input', { bubbles: true })); await wait(30); return a }; const wide = await put('ص'.repeat(60)), h = wide.clientHeight; if (wide.scrollHeight > h + 1) return false; const thin = await put('ا'.repeat(60)); return thin.scrollHeight <= thin.clientHeight + 1 && thin.clientHeight < h` }
                ],
                bad: [
                  { why: "من غير auto: بتكبر ومبتصغرش", code: R`import { useLayoutEffect, useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const areaRef = useRef(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    area.style.height = area.scrollHeight + 'px'
  }, [text])

  return (
    <main>
      <textarea
        ref={areaRef}
        aria-label="شكوى"
        rows={1}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: 220, padding: 6, border: 0, outline: '1px solid #64748b', font: '16px/24px sans-serif', resize: 'none', overflow: 'hidden' }}
      />
      <p><button onClick={() => setText('')}>امسح</button></p>
    </main>
  )
}` },
                  { why: "بيعدّ سطور Enter بس", code: R`import { useLayoutEffect, useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const areaRef = useRef(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    area.style.height = text.split('\n').length * 24 + 12 + 'px'
  }, [text])

  return (
    <main>
      <textarea
        ref={areaRef}
        aria-label="شكوى"
        rows={1}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: 220, padding: 6, border: 0, outline: '1px solid #64748b', font: '16px/24px sans-serif', resize: 'none', overflow: 'hidden' }}
      />
      <p><button onClick={() => setText('')}>امسح</button></p>
    </main>
  )
}` },
                  { why: "بيخمّن السطور من عدد الحروف", code: R`import { useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const areaRef = useRef(null)

  return (
    <main>
      <textarea
        ref={areaRef}
        aria-label="شكوى"
        rows={Math.max(text.split('\n').length, Math.ceil(text.length / 30))}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: 220, padding: 6, border: 0, outline: '1px solid #64748b', font: '16px/24px sans-serif', resize: 'none', overflow: 'hidden' }}
      />
      <p><button onClick={() => setText('')}>امسح</button></p>
    </main>
  )
}` },
                  { why: "مرة واحدة لما الصفحة تفتح", code: R`import { useLayoutEffect, useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const areaRef = useRef(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    area.style.height = 'auto'
    area.style.height = area.scrollHeight + 'px'
  }, [])

  return (
    <main>
      <textarea
        ref={areaRef}
        aria-label="شكوى"
        rows={1}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: 220, padding: 6, border: 0, outline: '1px solid #64748b', font: '16px/24px sans-serif', resize: 'none', overflow: 'hidden' }}
      />
      <p><button onClick={() => setText('')}>امسح</button></p>
    </main>
  )
}` },
                  { why: "بعد شوية: الكلام مقصوص لحظة", code: R`import { useLayoutEffect, useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const areaRef = useRef(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    setTimeout(() => {
      area.style.height = 'auto'
      area.style.height = area.scrollHeight + 'px'
    }, 30)
  }, [text])

  return (
    <main>
      <textarea
        ref={areaRef}
        aria-label="شكوى"
        rows={1}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: 220, padding: 6, border: 0, outline: '1px solid #64748b', font: '16px/24px sans-serif', resize: 'none', overflow: 'hidden' }}
      />
      <p><button onClick={() => setText('')}>امسح</button></p>
    </main>
  )
}` }
                ],
                also: [R`import { useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const areaRef = useRef(null)

  return (
    <main>
      <textarea
        ref={areaRef}
        aria-label="شكوى"
        rows={1}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: 220, padding: 6, border: 0, outline: '1px solid #64748b', font: '16px/24px sans-serif', resize: 'none', overflow: 'hidden', fieldSizing: 'content' }}
      />
      <p><button onClick={() => setText('')}>امسح</button></p>
    </main>
  )
}`,
                  R`import { useLayoutEffect, useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const areaRef = useRef(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    area.style.height = '0px'
    area.style.height = area.scrollHeight + 'px'
  }, [text])

  return (
    <main>
      <textarea
        ref={areaRef}
        aria-label="شكوى"
        rows={1}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: 220, padding: 6, border: 0, outline: '1px solid #64748b', font: '16px/24px sans-serif', resize: 'none', overflow: 'hidden' }}
      />
      <p><button onClick={() => setText('')}>امسح</button></p>
    </main>
  )
}`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useLayoutEffect, useRef, useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const areaRef = useRef(null)

  useLayoutEffect(() => {
    const area = areaRef.current
    area.style.height = 'auto'
    area.style.height = area.scrollHeight + 'px'
  }, [text])

  return (
    <main>
      <textarea
        ref={areaRef}
        aria-label="شكوى"
        rows={1}
        value={text}
        onChange={e => setText(e.target.value)}
        style={{ width: 220, padding: 6, border: 0, outline: '1px solid #64748b', font: '16px/24px sans-serif', resize: 'none', overflow: 'hidden' }}
      />
      <p><button onClick={() => setText('')}>امسح</button></p>
    </main>
  )
}
~~~

- [[auto]] الأول ترجّعها لسطر، وبعدها [[scrollHeight]] تقول الكلام محتاج كام. الاتنين قبل الـ paint، فمحدش بيشوف الرجوع.
- من غير state: بنكتب في الـ style على طول، ومفيش رسمة تانية.
- **الغلطة الأولى:** من غير [[auto]]. [[scrollHeight]] مبتقلّش عن الارتفاع الحالي، فالخانة بتكبر بس.
- **الغلطة التانية:** تعدّ الـ [[\n]]. الكلام الطويل بينزل سطر من غير Enter. ولو قسمت عدد الحروف على ٣٠؟ «ص» أعرض من «ا» بكتير. القياس بس اللي عارف.
- Chrome بيعملها بـ CSS لوحده: [[fieldSizing: 'content']] في الـ style. جربناها في 159 ومقبولة هنا. قبل ما تعتمد عليها بص على دعم باقي المتصفحات.` }
          ],
          sol: R`بـ [[useEffect]] الاسم الطويل بيبان كبير ومقصوص، وبيصغر قدامك: سجّلنا من ٣ لـ ١١ مقاس مختلف في الفريمات. بـ [[useLayoutEffect]] مقاس واحد من أول فريم، مع إن الـ component اترسم نفس عدد المرات.`,
          ref: [{ t: "React: useLayoutEffect", url: "https://react.dev/reference/react/useLayoutEffect" }, { t: "React: useInsertionEffect", url: "https://react.dev/reference/react/useInsertionEffect" }, { t: "React: flushSync", url: "https://react.dev/reference/react-dom/flushSync" }]
        }
      ]
    }
]);
