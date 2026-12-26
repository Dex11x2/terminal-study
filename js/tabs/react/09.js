// تكملة تاب react: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/react/01.js (شرح حقول الدرس في أوله)
MORE("react", [
    {
      t: "منطق مشترك: reducer و context و custom hooks",
      l: 1,
      n: "هتطلّع المنطق من الـ component، وتوصّله لأي مكان في الشجرة، وتعمل hooks تتستخدم في كذا شاشة.",
      pre: [{ to: "react/lifting state up", why: R`الـ state عند أقرب أب مشترك` }, { to: "react/useEffect", why: R`افتح، واقفل` }, { to: "react/useEffectEvent", why: R`دالة بتشوف آخر قيمة، من غير ما الـ effect يتعاد` }],
      goal: [
        R`تحط قواعد state معقدة في دالة واحدة، وتختبرها من غير صفحة.`,
        R`توصّل قيمة لأي عمق، وتعرف ليه component مش شايفها.`,
        R`تطلّع state و effect متكررين في hook، وتقرر إمتى متعملش.`,
        R`تحفظ اختيارات المستخدم من غير ما الصفحة تقع بسبب قيمة قديمة.`,
        R`تربط الشاشة بقيمة عايشة برّه React.`
      ],
      projects: [
        { lvl: "صغير", dir: "use-toggle", t: R`كروت بتفتح وتقفل، و hook واحد`,
          what: R`قايمة مرضى: كل كارت له زرار «الملحوظة»، وفوق زرارين للصفحة كلها: «الأرقام كاملة» و«مسافات واسعة». دي ٥ حاجات بتتقلب بين اتنين، ومنطقهم سطر واحد. اعمله في [[useToggle(first)]]، وترجّع [[[isOn, toggle]]]. المطلوب الصعب: كل كارت لوحده، و [[toggle]] تتحط في [[onClick]] على طول. من درس «custom hook».`,
          done: R`افتح كارت: الباقي مقفول. ودوس زرار فوق مرتين بسرعة: يرجع زي ما كان.`,
          ext: R`زرار «اقفل كل الملاحظات». الـ state دلوقتي جوه كل كارت، فمحدش برّه يقدر يقفلها. هتتنقل فين؟ وهل [[useToggle]] لسه مناسب للكروت؟`,
          ready: R`البيانات:

~~~ts src/patients.ts
export type Patient = { id: number; name: string; phone: string; note: string }

export const patients: Patient[] = [
  { id: 1, name: 'سلمى حسن', phone: '01000000001', note: 'حساسية من البنسلين. بتيجي مع والدتها.' },
  { id: 2, name: 'كريم فؤاد', phone: '01000000002', note: 'متابعة بعد خلع. يسأل عن الورم.' },
  { id: 3, name: 'هبة عادل', phone: '01000000003', note: 'أول زيارة. طلبت دكتورة.' },
]
~~~`,
          sol: R`**الشكل النهائي.** افتح كارتين، ودوس الزرارين اللي فوق:

~~~react 470 App.tsx
import PatientCard from './PatientCard'
import { patients } from './patients'
import { useToggle } from './useToggle'
import './App.css'

export default function App() {
  const [showPhones, togglePhones] = useToggle()
  const [isWide, toggleWide] = useToggle(true)

  return (
    <main className="page">
      <h1>مرضى النهارده</h1>
      <div className="tools">
        <button aria-pressed={showPhones} onClick={togglePhones}>
          الأرقام كاملة
        </button>
        <button aria-pressed={isWide} onClick={toggleWide}>
          مسافات واسعة
        </button>
      </div>
      <ul className={isWide ? 'cards wide' : 'cards'}>
        {patients.map((p) => (
          <PatientCard key={p.id} patient={p} showPhone={showPhones} />
        ))}
      </ul>
    </main>
  )
}
//// PatientCard.tsx
import type { Patient } from './patients'
import { useToggle } from './useToggle'

export default function PatientCard({ patient, showPhone }: { patient: Patient; showPhone: boolean }) {
  const [isOpen, toggleOpen] = useToggle()

  return (
    <li>
      <div className="row">
        <h2>{patient.name}</h2>
        <span dir="ltr">
          {showPhone ? patient.phone : patient.phone.slice(0, 3) + '•••••' + patient.phone.slice(-3)}
        </span>
        <button aria-expanded={isOpen} onClick={toggleOpen}>
          {isOpen ? 'اقفل' : 'الملحوظة'}
        </button>
      </div>
      {isOpen && <p>{patient.note}</p>}
    </li>
  )
}
//// useToggle.ts
import { useCallback, useState } from 'react'

export function useToggle(first = false) {
  const [isOn, setIsOn] = useState(first)
  const toggle = useCallback(() => setIsOn((on) => !on), [])
  return [isOn, toggle] as const
}
//// patients.ts helper
export type Patient = { id: number; name: string; phone: string; note: string }

export const patients: Patient[] = [
  { id: 1, name: 'سلمى حسن', phone: '01000000001', note: 'حساسية من البنسلين. بتيجي مع والدتها.' },
  { id: 2, name: 'كريم فؤاد', phone: '01000000002', note: 'متابعة بعد خلع. يسأل عن الورم.' },
  { id: 3, name: 'هبة عادل', phone: '01000000003', note: 'أول زيارة. طلبت دكتورة.' },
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
.tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 0 0 16px; }
.page [aria-pressed='true'] { background: #17323a; border-color: #17323a; color: #fff; }
.cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.cards li { border: 1px solid #e2d6b8; border-radius: 12px; padding: 6px 12px; background: #faf6ec; }
.cards.wide { gap: 14px; }
.cards.wide li { padding: 14px 18px; }
.cards p { margin: 8px 0 0; }
.row { display: flex; flex-wrap: wrap; gap: 6px 14px; align-items: center; }
.row h2 { flex: 1 1 140px; }
~~~

**ليه كده:**

- **٥ نداءات، ٥ حالات:** اتنين في [[App]]، وواحد في كل كارت. الـ hook بيشارك المنطق بس.
- **[[setIsOn((on) => !on)]]:** بيقلب آخر قيمة، فـ دوستين بسرعة بيرجّعوه. وعشان مش بيقرا [[isOn]]، الـ array فاضية بصدق، و [[toggle]] نفس الدالة دايمًا.
- **[[as const]]:** من غيرها TypeScript بيشوف array أي عنصر فيها «boolean أو دالة»، وبيرفض [[onClick={toggleOpen}]].
- **[[aria-expanded]]** للي بيفتح حاجة، و **[[aria-pressed]]** للي بيشغّل إعداد. قارئ الشاشة بيقول الفرق.

**الغلطات اللي هتقابلك:** [[toggle(value)]] بتاخد قيمة اختيارية: [[onClick]] بيبعتلها الـ event، فبتبقى [[true]] دايمًا. و [[useToggle]] واحد فوق وبتبعته لكل الكروت: كلهم بيفتحوا سوا.

**اتجرّب** في Chrome مع StrictMode: كارت واحد فتح والباقي مقفول، وفضل مفتوح مع تغيير المسافات والأرقام. دوبل كليك رجّع الزرار لأصله. وعلى 320 و 390 من غير scroll بالعرض.` },
        { lvl: "صغير", dir: "use-online", t: R`رسايل بتستنى النت`,
          what: R`رسايل للدكتور، والموبايل بيدخل ويخرج من الشبكة. شريط بيقول الحالة، والزرار بيبقى «احفظها» من غير نت، واللي اتكتب يستنى لحد ما ترجع. ٣ أماكن محتاجين يعرفوا متصل ولا لأ، من [[useOnline]] واحد. المطلوب الصعب: لو الصفحة رسمت والنت مقطوع أصلًا، تقولها من **أول** رسمة. من درس «useSyncExternalStore».`,
          done: R`DevTools، تاب Network، واختار Offline بدل No throttling: الشريط والزرار اتغيروا سوا. اكتب رسالتين، ورجّع النت، وابعتهم. وبعدها المطلوب الصعب: اقفل الواي فاي نفسه (واسحب الكابل لو فيه)، واعمل refresh. الصفحة جاية من جهازك فهتفتح عادي، وأول حاجة تتكتب «مفيش نت».`,
          ext: R`احفظ الرسايل بـ [[useLocalStorage]]، عشان لو الصفحة اتقفلت والنت مقطوع متضيعش. أو تتبعت لوحدها أول ما النت يرجع: مين بيبدأ الإرسال ساعتها، دوسة ولا حدث؟`,
          sol: R`**الشكل النهائي.** الصندوق هنا متصل، فقطع النت جرّبه في المشروع على جهازك، بـ Offline من DevTools:

~~~react 330 App.tsx
import NetBadge from './NetBadge'
import Notes from './Notes'
import './App.css'

export default function App() {
  return (
    <main className="page">
      <h1>رسايل للدكتور</h1>
      <NetBadge />
      <Notes />
    </main>
  )
}
//// NetBadge.tsx
import { useOnline } from './useOnline'

export default function NetBadge() {
  const isOnline = useOnline()
  return (
    <p className={isOnline ? 'net' : 'net off'} role="status">
      {isOnline ? 'متصل' : 'مفيش نت. كمّل كتابة، وابعت لما يرجع.'}
    </p>
  )
}
//// Notes.tsx
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useOnline } from './useOnline'

type Note = { id: number; text: string; isSent: boolean }

export default function Notes() {
  const isOnline = useOnline()
  const [notes, setNotes] = useState<Note[]>([])
  const [text, setText] = useState('')
  const waiting = notes.filter((n) => !n.isSent).length

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (text.trim() === '') return
    setNotes([...notes, { id: notes.length + 1, text: text.trim(), isSent: isOnline }])
    setText('')
  }

  function sendWaiting() {
    setNotes(notes.map((n) => ({ ...n, isSent: true })))
  }

  return (
    <>
      <form className="tools" onSubmit={handleSubmit}>
        <input aria-label="رسالة للدكتور" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="strong">{isOnline ? 'ابعت' : 'احفظها'}</button>
        {waiting > 0 && (
          <button type="button" disabled={!isOnline} onClick={sendWaiting}>
            ابعت اللي مستني ({waiting})
          </button>
        )}
      </form>
      <ul className="notes">
        {notes.map((n) => (
          <li key={n.id}>
            {n.text} <small>{n.isSent ? 'اتبعتت' : 'مستنية النت'}</small>
          </li>
        ))}
      </ul>
    </>
  )
}
//// useOnline.ts
import { useSyncExternalStore } from 'react'

function subscribe(listener: () => void) {
  window.addEventListener('online', listener)
  window.addEventListener('offline', listener)
  return () => {
    window.removeEventListener('online', listener)
    window.removeEventListener('offline', listener)
  }
}

export function useOnline() {
  return useSyncExternalStore(subscribe, () => navigator.onLine)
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
.tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 0 0 16px; }
.page input { flex: 1 1 180px; min-width: 0; }
.net { margin: 0 0 16px; padding: 6px 14px; border-radius: 10px; background: #e3f1e6; }
.net.off { background: #17323a; color: #fff; font-weight: 700; }
.notes { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.notes li { border: 1px solid #e2d6b8; border-radius: 12px; padding: 8px 14px; background: #faf6ec; }
.notes small { display: block; }
~~~

**ليه كده:**

- **[[subscribe]] برّه الـ hook:** دالة واحدة، فالاشتراك مرة لكل component.
- **القيمة من [[navigator.onLine]] وقت القراية،** مش من آخر حدث. عشان كده أول رسمة صح حتى لو الصفحة فتحت من غير نت.
- **[[isSent: isOnline]]:** الحالة بتتسجّل مع الرسالة لحظة الكتابة. و [[waiting]] محسوبة، مش state.
- **«ابعت اللي مستني» دوسة:** المستخدم بيشوف إيه اللي هيتبعت. مفيش effect هنا خالص.

**الغلطات اللي هتقابلك:** [[useState(true)]] و effect بيظبطها: أول رسمة بتقول «متصل» والنت مقطوع. و [[disabled]] على زرار الكتابة: الناس بتكتب وهي في الأسانسير.

**خلّي بالك:** [[navigator.onLine]] بـ [[true]] معناها «فيه شبكة»، مش «السيرفر بيرد». واي فاي من غير نت بيقول [[true]]. الإرسال الحقيقي لازم يمسك الغلط برضه.

**ليه مش Offline من DevTools في الـ refresh؟** دي بتمنع المتصفح من جهازك نفسه، فالصفحة مش هتفتح أصلًا. ولو قفلت الواي فاي ولسه «متصل»: Docker أو WSL أو VirtualBox بيعملوا كارت شبكة وهمي، والمتصفح بيعتبره شبكة (من الـ docs).

**اتجرّب** في Chrome بقطع النت من المتصفح: الشريط والزرار اتغيروا سوا، و«ابعت» مقفول لحد ما رجع، ودوبل كليك بعتهم مرة. وفتحنا الصفحة على جهاز شبكته مقطوعة فعلًا: أول نص اترسم كان «مفيش نت». ورسالة ٤٠ حرف من غير مسافة على 320 من غير scroll.` },
        { lvl: "متوسط", dir: "service-cart", t: R`سلة خدمات بقواعد، ومتختبرة`,
          what: R`اختار خدمات للزيارة: زوّد، وقلل، وشيل، و«رجّعها». القواعد: اليوم فيه ٩٠ دقيقة بس، والخدمة اللي مش مكفّية تترفض برسالة فيها الأرقام. والعدد ميقلش عن 1. والتراجع بيرجّع السطر بعدده، وأي حركة تانية بتلغيه. القواعد كلها في [[cartReducer]]، والـ components تبعت أحداث. **اكتب الاختبارات قبل الشاشة.** من دروس «useReducer» و«reducer + context».`,
          done: R`٧ اختبارات خضرا من غير ما ترسم ولا component. وكشف + تنضيف + تبييض: التالتة اترفضت بـ «محتاج 60 دقيقة، والفاضل 30».`,
          ext: R`كوبون بيخصم ١٠%، ومينفعش مع التبييض. كام ملف اتلمس؟ أو احفظ السلة: إيه من [[Cart]] يتحفظ، وإيه لأ؟`,
          ready: R`الخدمات، بالسعر والمدة:

~~~ts src/services.ts
export type Service = { id: string; name: string; price: number; minutes: number }

export const services: Service[] = [
  { id: 'check', name: 'كشف', price: 300, minutes: 20 },
  { id: 'clean', name: 'تنضيف', price: 450, minutes: 40 },
  { id: 'xray', name: 'أشعة', price: 200, minutes: 10 },
  { id: 'white', name: 'تبييض', price: 1500, minutes: 60 },
]
~~~`,
          sol: R`**الشكل النهائي.** ضيف كشف وتنضيف، وبعدهم تبييض. وشيل واحدة ورجّعها:

~~~react 520 App.tsx
import { countOf } from './cart'
import CartPanel from './CartPanel'
import CartProvider from './CartProvider'
import { useCart } from './contexts'
import ServiceList from './ServiceList'
import './App.css'

function Header() {
  return <h1>زيارة النهارده ({countOf(useCart())})</h1>
}

export default function App() {
  return (
    <CartProvider>
      <main className="page">
        <Header />
        <ServiceList />
        <CartPanel />
      </main>
    </CartProvider>
  )
}
//// cart.ts
import type { Service } from './services'

export const DAY_MINUTES = 90

export type Line = { service: Service; count: number }
export type Cart = { lines: Line[]; removed: Line | null; message: string }
export type Action =
  | { type: 'added'; service: Service }
  | { type: 'decreased'; id: string }
  | { type: 'removed'; id: string }
  | { type: 'restored' }

export const emptyCart: Cart = { lines: [], removed: null, message: '' }

export const minutesOf = (cart: Cart) => cart.lines.reduce((sum, l) => sum + l.service.minutes * l.count, 0)
export const totalOf = (cart: Cart) => cart.lines.reduce((sum, l) => sum + l.service.price * l.count, 0)
export const countOf = (cart: Cart) => cart.lines.reduce((sum, l) => sum + l.count, 0)

function withService(lines: Line[], service: Service, count: number) {
  if (!lines.some((l) => l.service.id === service.id)) return [...lines, { service, count }]
  return lines.map((l) => (l.service.id === service.id ? { ...l, count: l.count + count } : l))
}

export function cartReducer(cart: Cart, action: Action): Cart {
  switch (action.type) {
    case 'added': {
      const { service } = action
      const left = DAY_MINUTES - minutesOf(cart)
      if (service.minutes > left) {
        return { ...cart, removed: null, message: $__bt$__{service.name} محتاج $__{service.minutes} دقيقة، والفاضل $__{left}.$__bt }
      }
      return { lines: withService(cart.lines, service, 1), removed: null, message: '' }
    }
    case 'decreased':
      return {
        lines: cart.lines.map((l) => (l.service.id === action.id ? { ...l, count: Math.max(1, l.count - 1) } : l)),
        removed: null,
        message: '',
      }
    case 'removed': {
      const line = cart.lines.find((l) => l.service.id === action.id)
      if (!line) return cart
      return { lines: cart.lines.filter((l) => l !== line), removed: line, message: $__bt$__{line.service.name} اتشالت.$__bt }
    }
    case 'restored':
      if (!cart.removed) return cart
      return { lines: withService(cart.lines, cart.removed.service, cart.removed.count), removed: null, message: '' }
  }
}
//// contexts.ts
import { createContext, useContext } from 'react'
import type { Dispatch } from 'react'
import type { Action, Cart } from './cart'

export const CartContext = createContext<Cart | null>(null)
export const CartDispatch = createContext<Dispatch<Action> | null>(null)

export function useCart() {
  const cart = useContext(CartContext)
  if (cart === null) throw new Error('useCart محتاجة CartProvider فوقها')
  return cart
}

export function useCartDispatch() {
  const dispatch = useContext(CartDispatch)
  if (dispatch === null) throw new Error('useCartDispatch محتاجة CartProvider فوقها')
  return dispatch
}
//// CartProvider.tsx
import { useReducer } from 'react'
import type { ReactNode } from 'react'
import { cartReducer, emptyCart } from './cart'
import { CartContext, CartDispatch } from './contexts'

export default function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, emptyCart)

  return (
    <CartContext value={cart}>
      <CartDispatch value={dispatch}>{children}</CartDispatch>
    </CartContext>
  )
}
//// ServiceList.tsx
import { useCartDispatch } from './contexts'
import { services } from './services'

export default function ServiceList() {
  const dispatch = useCartDispatch()

  return (
    <div className="tools">
      {services.map((s) => (
        <button key={s.id} onClick={() => dispatch({ type: 'added', service: s })}>
          {s.name}{' '}
          <small>
            {s.price} جنيه، {s.minutes} د
          </small>
        </button>
      ))}
    </div>
  )
}
//// CartPanel.tsx
import { DAY_MINUTES, minutesOf, totalOf } from './cart'
import { useCart, useCartDispatch } from './contexts'

export default function CartPanel() {
  const cart = useCart()
  const dispatch = useCartDispatch()

  return (
    <section>
      <label>
        الوقت: {minutesOf(cart)} من {DAY_MINUTES} دقيقة <progress value={minutesOf(cart)} max={DAY_MINUTES} />
      </label>
      <p role="status">
        {cart.message} {cart.removed && <button onClick={() => dispatch({ type: 'restored' })}>رجّعها</button>}
      </p>
      {cart.lines.length === 0 && <p>السلة فاضية.</p>}
      <ul className="lines">
        {cart.lines.map(({ service, count }) => (
          <li key={service.id}>
            <h2>{service.name}</h2>
            <button
              aria-label={$__btقلل $__{service.name}$__bt}
              disabled={count === 1}
              onClick={() => dispatch({ type: 'decreased', id: service.id })}
            >
              −
            </button>
            <b>{count}</b>
            <button aria-label={$__btزوّد $__{service.name}$__bt} onClick={() => dispatch({ type: 'added', service })}>
              +
            </button>
            <button onClick={() => dispatch({ type: 'removed', id: service.id })}>شيل</button>
          </li>
        ))}
      </ul>
      <p className="total">الإجمالي: {totalOf(cart)} جنيه</p>
    </section>
  )
}
//// services.ts helper
export type Service = { id: string; name: string; price: number; minutes: number }

export const services: Service[] = [
  { id: 'check', name: 'كشف', price: 300, minutes: 20 },
  { id: 'clean', name: 'تنضيف', price: 450, minutes: 40 },
  { id: 'xray', name: 'أشعة', price: 200, minutes: 10 },
  { id: 'white', name: 'تبييض', price: 1500, minutes: 60 },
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
.tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 0 0 16px; }
.page small { display: block; }
.page progress { width: 100%; height: 14px; accent-color: #b85a12; }
.page [role='status'] { min-height: 40px; margin: 8px 0; }
.lines { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.lines li { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; border: 1px solid #e2d6b8; border-radius: 12px; padding: 8px 14px; background: #faf6ec; }
.lines h2 { flex: 1 1 100px; }
.total { font-size: 20px; font-weight: 800; }
~~~

**الاختبارات.** القواعد دوال، فـ Vitest اللي نزّلتها في «ابدأ إزاي» بتشغّلها على طول، من غير [[jsdom]] ولا أي إعداد في [[vite.config.ts]]:

~~~ts src/cart.test.ts
import { expect, test } from 'vitest'
import { cartReducer, countOf, emptyCart, minutesOf, totalOf } from './cart'
import type { Action } from './cart'
import { services } from './services'

const [check, clean, , white] = services
const run = (...actions: Action[]) => actions.reduce(cartReducer, emptyCart)

test('نفس الخدمة مرتين: سطر واحد بعدد 2', () => {
  const cart = run({ type: 'added', service: check }, { type: 'added', service: check })
  expect(cart.lines).toEqual([{ service: check, count: 2 }])
  expect(totalOf(cart)).toBe(600)
  expect(countOf(cart)).toBe(2)
})

test('خدمة أطول من الفاضل بتترفض برسالة، والسلة زي ما هي', () => {
  const before = run({ type: 'added', service: clean })
  const after = cartReducer(before, { type: 'added', service: white })
  expect(after.lines).toBe(before.lines)
  expect(after.message).toBe('تبييض محتاج 60 دقيقة، والفاضل 50.')
})

test('الرفض كمان بيلغي التراجع', () => {
  const cart = run(
    { type: 'added', service: white },
    { type: 'added', service: check },
    { type: 'removed', id: 'check' },
    { type: 'added', service: clean },
  )
  expect(cart.message).toBe('تنضيف محتاج 40 دقيقة، والفاضل 30.')
  expect(cart.removed).toBeNull()
})

test('خدمة على قد الفاضل بالظبط بتتقبل', () => {
  const cart = run(
    { type: 'added', service: white },
    { type: 'added', service: check },
    { type: 'added', service: services[2] },
  )
  expect(minutesOf(cart)).toBe(90)
  expect(cart.message).toBe('')
})

test('التقليل بيقف عند 1', () => {
  const cart = run({ type: 'added', service: check }, { type: 'decreased', id: 'check' })
  expect(cart.lines[0].count).toBe(1)
})

test('التراجع بيرجّع السطر بعدده', () => {
  const cart = run(
    { type: 'added', service: check },
    { type: 'added', service: check },
    { type: 'removed', id: 'check' },
    { type: 'restored' },
  )
  expect(cart).toEqual({ lines: [{ service: check, count: 2 }], removed: null, message: '' })
})

test('إضافة بعد المسح بتلغي التراجع', () => {
  const cart = run(
    { type: 'added', service: check },
    { type: 'removed', id: 'check' },
    { type: 'added', service: clean },
  )
  expect(cart.removed).toBeNull()
  expect(cartReducer(cart, { type: 'restored' })).toBe(cart)
})
~~~

~~~powershell
npx vitest run
~~~

لازم تشوف [[7 passed]].

**ليه كده:**

- **الأنواع في [[contexts.ts]]:** [[createContext<Cart | null>(null)]] يعني «سلة، أو مفيش provider فوقي»، و [[useCart]] بترمي في التانية. و [[Dispatch<Action>]] نوع دالة بتاخد [[Action]] ومبترجّعش حاجة، زي اللي [[useReducer]] بترجّعها.
- **[[actions.reduce(cartReducer, emptyCart)]]:** الـ reducer دالة، فالاختبار بيبعت أحداث ويبص على النتيجة. من غير صفحة ولا دوسات.
- **[[removed]] و [[message]] جوه الـ state:** بيتغيروا مع الأحداث، ولازم يتفضّوا مع اللي بعدها، حتى مع الرفض: من غير [[removed: null]] هناك، الرسالة بتتكلم عن خدمة والزرار اللي جنبها بيرجّع خدمة تانية. ولو كل واحدة [[useState]] لوحدها، واحد من الأزرار هينسى.
- **[[minutesOf]] و [[totalOf]] بيتحسبوا.** الـ reducer بيستخدم نفس [[minutesOf]] اللي الشاشة بتعرضها، فمستحيل يختلفوا.
- **[[ServiceList]] بيقرا قناة [[dispatch]] بس:** مبيترسمش مع كل تغيير في السلة.
- **الزرار مش [[disabled]] لما الوقت يخلص:** بيترفض برسالة. المستخدم يعرف السبب، والقاعدة في مكان واحد.
- **من غير [[default]] في الـ switch:** TypeScript بيقولك لو نسيت حدث، لأن الدالة لازم ترجّع [[Cart]].

**الغلطات اللي هتقابلك:** [[l.count++]] جوه الـ reducer: مع StrictMode بتزيد اتنين. وتبعت [[{ type: 'set_lines', lines }]]: القواعد رجعت للـ components تاني.

**اتجرّب:** الاختبارات ٧ من ٧. وفي Chrome مع StrictMode: الرفض برسالته، و 90 بالظبط بتتقبل، ودوبل كليك على «−» وقف عند 1، والتراجع رجّع السطر. ومن 320 لـ 1000 من غير scroll بالعرض.` },
        { lvl: "متوسط", dir: "desk-settings", t: R`إعدادات بتفضل، في كل التابات`,
          what: R`إعدادات شاشة الاستقبال: الفرع، وحجم الخط، والوضع الليلي، والصوت، ومعاهم معاينة. كله محفوظ في مفتاح واحد، وأي تاب مفتوح بيمشي مع التاني. المطلوب الصعب: الجهاز ممكن يكون عليه حاجة قديمة أو بايظة، فاكتب [[isSettings]] بتفحص كل خانة، واختبرها. من درس «useLocalStorage».`,
          done: R`تابين جنب بعض: غيّر الخط في واحد، والتاني بيكبر معاه. وفي DevTools (Application، وبعدها Local Storage) اكتب [[{"dark":true}]] واعمل refresh: الإعدادات الأصلية، ومفيش وقوع.`,
          ext: R`بدل ما ترمي القديم كله، خد الخانات السليمة وكمّل الناقص من [[firstSettings]]. الاختبارات هتتغير إزاي؟`,
          sol: R`**الشكل النهائي.** غيّر، ودوس «شغّل» كأنه refresh:

~~~react 470 App.tsx
import { branches, firstSettings, isSettings } from './settings'
import type { Settings } from './settings'
import { isSaved, useLocalStorage } from './useLocalStorage'
import './App.css'

export default function App() {
  const [settings, setSettings] = useLocalStorage<Settings>('desk-settings', firstSettings, isSettings)
  const { theme, branch, size, hasSound } = settings

  function change(part: Partial<Settings>) {
    setSettings({ ...settings, ...part })
  }

  return (
    <div className={$__btall $__{theme}$__bt}>
      <main className="page">
        <h1>إعدادات الشاشة</h1>
        <div className="form">
          <label>
            الفرع{' '}
            <select value={branch} onChange={(e) => change({ branch: e.target.value })}>
              {branches.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <label>
            حجم الخط ({size}){' '}
            <input
              type="range"
              min={14}
              max={28}
              value={size}
              onChange={(e) => change({ size: Number(e.target.value) })}
            />
          </label>
          <label>
            <input
              type="checkbox"
              checked={theme === 'dark'}
              onChange={(e) => change({ theme: e.target.checked ? 'dark' : 'light' })}
            />{' '}
            وضع ليلي
          </label>
          <label>
            <input type="checkbox" checked={hasSound} onChange={(e) => change({ hasSound: e.target.checked })} /> صوت مع
            النداء
          </label>
        </div>
        <section className="preview" style={{ fontSize: size }}>
          <p>فرع {branch}</p>
          <p>الدور على رقم 23 {hasSound ? 'بصوت' : 'من غير صوت'}</p>
        </section>
        <div className="tools">
          <button onClick={() => setSettings(firstSettings)}>رجّع الأصلي</button>
          <span role="status">{isSaved ? 'محفوظ على الجهاز ده' : 'شغالة، بس مش هتتحفظ بعد القفل'}</span>
        </div>
      </main>
    </div>
  )
}
//// settings.ts
export type Settings = { theme: 'light' | 'dark'; branch: string; size: number; hasSound: boolean }

export const branches = ['النخيل', 'ورد', 'خطوة']
export const firstSettings: Settings = { theme: 'light', branch: 'النخيل', size: 18, hasSound: true }

export function isSettings(value: unknown) {
  const s = value as Settings
  return (
    typeof s === 'object' &&
    s !== null &&
    (s.theme === 'light' || s.theme === 'dark') &&
    branches.includes(s.branch) &&
    Number.isFinite(s.size) &&
    s.size >= 14 &&
    s.size <= 28 &&
    typeof s.hasSound === 'boolean'
  )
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

function canSave() {
  try {
    localStorage.setItem('can-save', '1')
    localStorage.removeItem('can-save')
    return true
  } catch {
    return false
  }
}

export const isSaved = canSave()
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
.tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 0 0 16px; }
.all { min-height: 100vh; background: #fff; }
.all.dark { background: #17323a; }
.dark .page { color: #f6efdd; }
.dark .page button, .dark .page select { background: #21454f; }
.form { display: grid; gap: 12px; justify-items: start; }
.page input[type='range'] { vertical-align: middle; padding: 0; accent-color: #b85a12; }
.preview { margin: 18px 0; padding: 6px 18px; border-radius: 14px; background: #ffc247; color: #17323a; font-weight: 700; }
.preview p { margin: 8px 0; }
~~~

**الاختبارات،** من غير إعداد برضه زي مشروع السلة:

~~~ts src/settings.test.ts
import { expect, test } from 'vitest'
import { firstSettings, isSettings } from './settings'

test('الابتدائية نفسها سليمة', () => {
  expect(isSettings(firstSettings)).toBe(true)
})

test.each([
  ['نسخة قديمة', { dark: true }],
  ['خانة ناقصة', { theme: 'dark', branch: 'ورد', size: 18 }],
  ['فرع اتقفل', { ...firstSettings, branch: 'الربيع' }],
  ['خط ملوش آخر', { ...firstSettings, size: 900 }],
  ['رقم اتحفظ نص', { ...firstSettings, size: '18' }],
  ['array', []],
  ['نص', 'dark'],
  ['null', null],
])('بيترفض: %s', (_, value) => {
  expect(isSettings(value)).toBe(false)
})
~~~

شغّلها بـ [[npx vitest run]]. لازم تشوف [[9 passed]].

**ليه كده:**

- **object واحد، ومفتاح واحد:** الأربع خانات بيتحفظوا ويتفحصوا سوا. و [[change({ size: 20 })]] بتغيّر اللي اتبعت بس.
- **[[isSettings]] بتقول إيه السليم،** مش إيه الغلط. فرع اتقفل من سنة أو خط 900 مبيعدّوش، من غير ما تفكر فيهم واحد واحد.
- **[[<T>]] في الـ hook:** نوع القيمة بيتاخد من اللي بينادي، فـ [[settings.branch]] نص و [[settings.size]] رقم.
- **[[isSaved]]:** تجربة كتابة واحدة أول ما الملف يتحمّل، برّه الـ component، لأن الرسم مبيكتبش في التخزين. لو التخزين مقفول، المستخدم يعرف من دلوقتي إن اختياراته مؤقتة.
- **[[saved]] في الـ hook:** بنكتب لما القيمة تتغير بس. تاب فاتح نسخة قديمة من البرنامج ومش فاهم المحفوظ يعرض الأصلي، ويسيب اللي في التخزين زي ما هو لحد ما حد يغيّر فيه.
- **المعاينة لونها ثابت في الوضعين:** بتوري شاشة الصالة، مش الصفحة دي.

**الغلطات اللي هتقابلك:** [[typeof value === 'object']] لوحدها: [[{"dark":true}]] و [[[]]] بيعدّوا، و [[branch]] بتبقى [[undefined]]. و [[typeof null]] كمان بترجّع [[object]]، فمن غير [[s !== null]] الدالة نفسها بتقع. و [[setIsSaved(…)]] جوه effect الكتابة: الـ lint بيرفضها، رسمة زيادة مع كل تغيير.

**اتجرّب** في Chrome بتابين حقيقيين: الفرع والوضع والصوت والخط وصلوا للتاني، و [[clear()]] في واحد رجّع الأصلي في التاني. ٥ قيم بايظة ولا واحدة وقّعت الصفحة. و [[setItem]] بترمي: «مش هتتحفظ»، والصفحة شغالة. وخط 28 على عرض 320 من غير scroll.` },
        { lvl: "كبير", dir: "dork", cont: true, t: R`«دورك»: الحجز ٤ خطوات، وبتكمّل من مكانك`,
          what: R`هتكمّل على فولدر [[dork]] من الوحدة اللي فاتت. فورم الحجز طويل على الموبايل، واللي بيقفل الصفحة في النص بيبدأ من الأول. قسّمه ٤ خطوات بشريط تقدم: الفرع، والخدمة، والبيانات، والمراجعة. القواعد كلها في reducer واحد متختبر، والخطوات بتقراه من context. «كمّل» وفيه ناقص تكتب الغلط عند الخانة، و«عدّل» في المراجعة تفتح خطوتها. الميعاد اللي بيتختار من البحث يفتح «بياناتك» على طول. الصفحة اتقفلت واتفتحت: نفس الخطوة ونفس الكلام. والمسودة ممكن تكون من امبارح: فرعها اتملى، يبدأ من الفرع ويعرف ليه، والاسم لسه مكتوب. ولو المحفوظ من نسخة تانية من البرنامج، ابدأ من الأول ومتمسحش اللي مش فاهمه. وزرار يمسح اللي اتكتب، والحجز اللي تم مسودته تتمسح لوحدها. دبل كليك على «كمّل» ميحجزش. والمسودة على الجهاز ده بس: لو عايزها على سيرفر، ده شغل درس «useQuery».`,
          done: R`اكتب نص اسمك واعمل refresh: خطوة 3، والنص مكتوب. كمّل للمراجعة، وافتح الصفحة في تاب تاني: بيفتح على المراجعة برضه. ارجع للتاب الأول واحجز منه (أول محاولة بتفشل عن قصد، دوس «ابعت تاني»): التاب التاني رجع للفرع لوحده، و [[dork-visit]] في DevTools مفيهاش اسمك. دبل كليك على «كمّل» في «بياناتك»: واقف عند المراجعة. واكتب في [[dork-visit]] كلمة [[{"version":2}]] واعمل refresh: خطوة 1، والكلمة زي ما هي. و [[npm run check]] أخضر.`,
          ext: R`«اكتم» و«ليلي» في الشات يفضلوا بعد القفل: سطرين بـ [[useLocalStorage]]. أو طوابير الاستقبال في reducer: «وصل» و«الغي» و«نادي اللي بعده» أحداث، والـ [[onDeskChange]] اللي نازلة من [[App]] لـ [[Landing]] لـ [[BookVisit]] تختفي. أو مسودة عدّى عليها يوم تتمسح: إيه اللي هتزوّده في [[Wizard]]، وفي [[isWizard]]؟`,
          ready: R`~~~bash
git switch -c booking-wizard
~~~

ونافذتين terminal في فولدر [[dork]]:

~~~powershell
npm run api
~~~

~~~powershell
npm run dev
~~~

الفورم القديم بيروح، ومكانه خطوات. في الآخر امسح ملفه:

~~~bash
git rm src/components/BookingPanel.tsx
~~~

و [[TextField]] و [[SelectField]] و [[BranchPicker]] و [[SlotSearch]] و [[Ticket]] موجودين عندك. الشغل كله في مين يشيل الـ state، ومين يبعت الأحداث.`,
          sol: R`**الشكل النهائي.** انزل لـ «احجز دورك»، واكتب نص حجز، ودوس «شغّل» كأنه refresh. الصندوق مفيهوش سيرفر، فبحث المواعيد والشات هنا بديل:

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
        queue: [...old.queue, { number, service: draft.service, hasArrived: false, patient }],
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
//// components/PersonStep.tsx
import { findErrors } from '../booking'
import { useWizard, useWizardDispatch } from '../wizardContext'
import TextField from './TextField'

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
      <TextField
        label="ملحوظة (مش لازم)"
        name="note"
        isLong
        value={draft.note}
        onChange={(value) => dispatch({ type: 'field_changed', field: 'note', value })}
      />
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
//// components/ServiceStep.tsx
import { findErrors } from '../booking'
import { deskServices } from '../data'
import { useWizard, useWizardDispatch } from '../wizardContext'
import SelectField from './SelectField'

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

## ١. القواعد الأول، من غير صفحة

**ليه reducer؟** القيم هنا مربوطة ببعض: فرع تاني يفضّي الخدمة، والخطوة متعدّيش الناقص. والتغيير جاي من ٤ خطوات، ومن بحث المواعيد، ومن «حجز تاني». بـ [[useState]] كل واحد فيهم لازم يفتكر القواعد. هنا مكتوبة مرة، وبتتختبر من غير صفحة.

~~~ts src/wizard.ts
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
~~~

**[[stepOf]] هي قلب المشروع.** الـ state فيها الخطوة اللي وقف عندها. الخطوة اللي بتتعرض محسوبة: أول خطوة فيها ناقص بتوقفه. فمفيش طريق لشاشة مراجعة وفيها فرع اتملى، مهما كان اللي محفوظ.

- **[[branch_picked]]:** فرع تاني يفضّي الخدمة. نفس الفرع يرجّع نفس الـ object، فمفيش حفظ.
- **[[next_pressed]]:** فيه ناقص؟ نفس الخطوة، و [[hasTried]] بتظهر الغلط. وهي محفوظة كمان: اللي داس بدري وقفل، يرجع يلاقي إيه اللي ناقصه.
- **[[field_changed]]:** بيثبّت الخطوة المعروضة. من غيرها: مسودة واقفة عند المراجعة وناقصها الموبايل، آخر رقم يتكتب ينقلك وانت بتكتب.
- **[[booked]]:** كله يرجع فاضي، فالتخزين كمان.

وفي الـ TypeScript:

- **[[keyof Draft]]:** اسم خانة من [[Draft]]، ومفيش غيره.
- **[[value as Wizard]]:** مش فحص. بتخلّي TypeScript تسيبنا نسأل عن الخانات، والفحص هو الشروط اللي تحتها.
- **مفيش [[throw]] لحدث غريب** زي الدرس: [[WizardAction]] بترفضه وانت بتكتب.

والتحقق في [[booking.ts]] بقى يسأل الفرع نفسه. زمان كان بيبص على الخانة فاضية ولا لأ، والمسودة القديمة خانتها مليانة:

~~~ts src/booking.ts (اللي اتغير)
import { branches, deskServices } from './data'

// أول سطرين في findErrors بقوا
  const branch = branches.find((b) => b.id === draft.branchId)
  // المسودة ممكن تكون من امبارح: فرع اتملى، أو خدمة اتشالت
  if (!branch || branch.booked === branch.slots) errors.branchId = 'اختار الفرع'
  else if (!deskServices[branch.id].includes(draft.service)) errors.service = 'اختار الخدمة'
~~~

## ٢. الحفظ: hook فوق hook

~~~ts src/useLocalStorage.ts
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
~~~

ده بتاع «إعدادات بتفضل، في كل التابات»، من غير [[canSave]]. وفوقه:

~~~ts src/useSavedReducer.ts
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
~~~

[[setState]] بتاخد دالة، والـ reducer دالة بتاخد القديم وترجّع الجديد. فالاتنين بيركبوا على بعض في سطر، والـ [[dispatch]] ثابتة زي بتاعة [[useReducer]].

**إيه اللي ميتحفظش؟** «بيتبعت» و«النت قطع» ورقم التذكرة. لو «بيتبعت» اتحفظت والصفحة اتقفلت في النص، هتفتح تاني يوم مقفولة على «بنبعت…». دول [[useState]] في [[BookVisit]]. والتذكرة: الطوابير نفسها بترجع للأول مع كل refresh، فرقم محفوظ هيشاور على طابور مش موجود.

**والتمن:** refresh والطلب لسه بيتبعت، أو «احجز» من تابين في نفس اللحظة: الصفحة متعرفش إن فيه طلب راح قبلها. السيرفر الوهمي مش فارقة معاه، والحقيقي ممكن يحجز مرتين. الحل عنده: رقم للمحاولة يتحفظ مع المسودة ويتبعت معاها، ولو وصل مرتين يبقى حجز واحد.

**ومين يقدر يقرا المحفوظ؟** الاسم والموبايل والملحوظة مكتوبين زي ما هم، ومن غير ميعاد يتمسحوا فيه. أي حد يفتح المتصفح ده بعدك هيلاقيهم، وملحوظة في عيادة ممكن تكون عن مرض. عشان كده فيه زرار «امسح اللي كتبته». والحجز اللي تم مسودته بتتمسح، بس «حجز تاني» بيرجّع الاسم والموبايل: ده حجز جديد بدأ.

## ٣. الـ context

**ليه context؟** من غيره [[WizardPanel]] تاخد [[wizard]] و [[dispatch]] وتوزّعهم على كل خطوة، وصفحة الحالات تعمل نفس الكلام.

**وليه قناتين؟** هنا مش هيوفّروا رسم: كل component بيبعت بيقرا كمان. بس أول زرار يبعت من غير ما يقرا، مش هيترسم مع كل حرف. القياس في درس «reducer + context»، قسم ٣.

~~~ts src/wizardContext.ts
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

~~~tsx src/components/WizardProvider.tsx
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
~~~

و [[Landing]] بتلف [[BookVisit]] بس. الـ provider على قد اللي محتاجينه:

~~~tsx src/components/Landing.tsx (اللي اتغير)
import WizardProvider from './WizardProvider'

// آخر Section
      <Section id="book" title="احجز دورك" note="4 خطوات. ولو قفلت الصفحة، هتكمّل من مكانك.">
        <WizardProvider>
          <BookVisit desks={desks} onDeskChange={onDeskChange} />
        </WizardProvider>
      </Section>
~~~

## ٤. الخطوات

كل خطوة بتقرا اللي يخصها وتبعت حدث. ولا واحدة تعرف مين قبلها ولا مين بعدها:

~~~tsx src/components/BranchStep.tsx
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
~~~

الفرع المحفوظ مبقاش ينفع؟ أول سطر بيقوله ليه رجع لخطوة 1.

~~~tsx src/components/ServiceStep.tsx
import { findErrors } from '../booking'
import { deskServices } from '../data'
import { useWizard, useWizardDispatch } from '../wizardContext'
import SelectField from './SelectField'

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
~~~

~~~tsx src/components/PersonStep.tsx
import { findErrors } from '../booking'
import { useWizard, useWizardDispatch } from '../wizardContext'
import TextField from './TextField'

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
      <TextField
        label="ملحوظة (مش لازم)"
        name="note"
        isLong
        value={draft.note}
        onChange={(value) => dispatch({ type: 'field_changed', field: 'note', value })}
      />
    </>
  )
}
~~~

~~~tsx src/components/ReviewStep.tsx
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
~~~

[[<bdi>]]: ملحوظة بالإنجليزي تاخد اتجاهها لوحدها، فالنقطة اللي في آخرها متروحش أولها، والسطر يفضل على اليمين.

[[BranchPicker]] و [[SlotSearch]] مبقوش محتاجين [[isLocked]]: وقت الإرسال هما مش على الشاشة أصلًا. شيل الـ prop من الاتنين، ومعاها [[disabled]] من الـ [[<fieldset>]]:

~~~tsx src/components/BranchPicker.tsx (اللي اتغير)
type BranchPickerProps = {
  desks: Record<string, DeskData>
  selectedId: string
  onSelect: (id: string) => void
}

export default function BranchPicker({ desks, selectedId, onSelect }: BranchPickerProps) {

    <fieldset className="picker">
~~~

~~~tsx src/components/SlotSearch.tsx (اللي اتغير)
type SlotSearchProps = { onPick: (slot: Slot) => void; load?: typeof loadSlots }

export default function SlotSearch({ onPick, load = loadSlots }: SlotSearchProps) {

    <fieldset className="picker wide">
~~~

و [[isLocked={false}]] تتشال من [[SlotSearch.test.tsx]].

## ٥. البرواز اللي حواليهم

~~~tsx src/components/WizardPanel.tsx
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
~~~

- **[[go]]:** كل نقلة بتشيل الزرار اللي اتداس أو الخانة اللي كان فيها المؤشر. فالخطوة الجديدة تترسم ([[flushSync]])، وبعدها المؤشر على عنوانها، وقارئ الشاشة يقول «خطوة 2 من 4: الخدمة».
- **[[e.detail > 1]]:** «احجز» بيطلع في نفس مكان «كمّل». من غير السطر ده، دبل كليك في «بياناتك» يحجز من غير مراجعة.
- **خطوة الفرع برّه الـ [[<form>]]:** Enter في خانة بحث جوه form يدوس «كمّل».
- **[[key]] على الزرار:** وهو [[disabled]] المتصفح بيشيل المؤشر منه، و [[autoFocus]] بيشتغل أول ما العنصر يتركّب بس. الـ [[key]] الجديد بيركّب زرار جديد، فالمؤشر يرجع على «ابعت تاني».
- **[[errors.branchId]] قبل [[VisitSummary]]:** فرع اتملى كان بيقول «محدش قدّامك. احجز وانزل على طول.». ولو المحفوظ كلمة زي [[constructor]]، [[desks]] بترجّع دالة مش فرع، والصفحة كلها تقع.
- **[[e.detail]] في «امسح اللي كتبته»:** على الموبايل، دبل كليك على «كمّل» في خطوة الفرع: الخطوة الجديدة أقصر، والدوسة التانية بتقع على الزرار ده وتمسح كل حاجة.
- **[[RefObject]]:** نوع اللي [[useRef]] بترجّعه.
- **[[<progress>]]:** اسمه من العنوان بـ [[aria-labelledby]]، فمش بيتكتب مرتين.

## ٦. الإرسال والتذكرة

~~~tsx src/components/BookVisit.tsx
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
        queue: [...old.queue, { number, service: draft.service, hasArrived: false, patient }],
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
~~~

**[[failedDraft === draft]]:** أي تعديل في الـ reducer بيرجّع [[draft]] جديدة، فالرسالة بتروح لوحدها، ومفيش حد لازم يفتكر يصفّرها. رجع للمراجعة من غير ما يغيّر حاجة؟ لسه «ابعت تاني».

**والـ [[draft]] بتتنسخ في [[booked]]** قبل ما المسودة تتمسح: التذكرة محتاجة الفرع والخدمة، و«حجز تاني» محتاج الاسم.

~~~tsx src/components/BookedTicket.tsx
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
~~~

**[[e.repeat]]:** Enter اللي لسه مدوسة بتدوس الزرار كذا مرة في الثانية. من غير السطر ده: «احجز» تفشل، و«ابعت تاني» تتداس لوحدها، وبعدها «حجز تاني»، والتذكرة تختفي قبل ما حد يقرا رقمها. ونفس السطر على زرار «ابعت تاني». وبيسأل عن Enter بس: Tab المدوسة لازم تفضل ماشية.

## ٧. صفحة الحالات: نفس الـ context، بقيمة تانية

~~~tsx src/components/StatesPage.tsx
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
~~~

من غير [[WizardProvider]]: بنحط الـ state بإيدنا في [[<WizardContext>]]، و [[dispatch]] مبتعملش حاجة. كل خطوة بتشتغل، لأنها بتسأل على القيمة ومش فارقة معاها جاية منين.

~~~css src/App.css (في الآخر)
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
~~~

وامسح سطرين [[.book]] و [[.section .book .booking-form]]: محدش بيستخدمهم.

## ٨. الاختبارات

~~~ts src/wizard.test.ts
import { expect, it } from 'vitest'
import { emptyDraft, type Draft } from './booking'
import { firstWizard, isWizard, stepOf, wizardReducer, type Wizard, type WizardAction } from './wizard'

const full: Draft = { branchId: 'nakheel', service: 'كشف', name: 'منى', phone: '0100 000 0009', note: '' }
const run = (start: Wizard, ...actions: WizardAction[]) => actions.reduce(wizardReducer, start)
const next: WizardAction = { type: 'next_pressed' }

it('الـ 4 خطوات بالترتيب، و«كمّل» في الآخر مبتعملش حاجة', () => {
  const review = run(
    firstWizard,
    { type: 'branch_picked', branchId: 'nakheel' },
    next,
    { type: 'field_changed', field: 'service', value: 'كشف' },
    next,
    { type: 'field_changed', field: 'name', value: 'منى' },
    { type: 'field_changed', field: 'phone', value: '0100 000 0009' },
    next,
  )
  expect(review).toEqual({ step: 4, draft: full, hasTried: false })
  expect(wizardReducer(review, next)).toBe(review)
})

it('«كمّل» وفيه ناقص: نفس الخطوة، والغلط يبان', () => {
  expect(run(firstWizard, next)).toEqual({ ...firstWizard, hasTried: true })
  expect(run(firstWizard, next, { type: 'branch_picked', branchId: 'ward' }, next)).toMatchObject({
    step: 2,
    hasTried: false,
  })
})

it('رجع بعد غلط: الخطوة اللي اتفتحت من غير رسايل', () => {
  const wrong = { step: 3, draft: { ...full, name: '' }, hasTried: true }
  expect(wizardReducer(wrong, { type: 'step_opened', step: 2 })).toEqual({ ...wrong, step: 2, hasTried: false })
})

it('فرع تاني بيفضّي الخدمة، ونفس الفرع لأ', () => {
  const start = { step: 1, draft: full, hasTried: false }
  expect(wizardReducer(start, { type: 'branch_picked', branchId: 'nakheel' })).toBe(start)
  expect(wizardReducer(start, { type: 'branch_picked', branchId: 'ward' }).draft).toEqual({
    ...full,
    branchId: 'ward',
    service: '',
  })
})

it('ميعاد من البحث: على «بياناتك» على طول', () => {
  const slot = { branchId: 'ward', service: 'صبغة', hours: [16] }
  expect(run(firstWizard, next, { type: 'slot_picked', slot })).toEqual({
    step: 3,
    draft: { ...emptyDraft, branchId: 'ward', service: 'صبغة' },
    hasTried: false,
  })
})

it.each([
  ['كله تمام', 4, full],
  ['الموبايل ناقص', 3, { ...full, phone: '0100' }],
  ['خدمة اتشالت من الفرع', 2, { ...full, service: 'أشعة' }],
  ['فرع اتملى', 1, { ...full, branchId: 'khatwa', service: 'متابعة' }],
  ['فرع مبقاش موجود', 1, { ...full, branchId: 'old' }],
])('محفوظة وواقفة عند المراجعة، و%s: تفتح على خطوة %i', (_, step, draft) => {
  expect(stepOf({ step: 4, draft, hasTried: false })).toBe(step)
})

it('بيكتب في خطوة رجع لها: ميتنقلش لوحده', () => {
  const back = { step: 4, draft: { ...full, phone: '' }, hasTried: true }
  expect(stepOf(back)).toBe(3)
  expect(stepOf(wizardReducer(back, { type: 'field_changed', field: 'phone', value: full.phone }))).toBe(3)
})

it('السليم بيعدّي', () => {
  expect(isWizard(JSON.parse(JSON.stringify({ step: 4, draft: full, hasTried: true })))).toBe(true)
})

it.each([
  null,
  'نص',
  [],
  {},
  { ...firstWizard, step: 0 },
  { ...firstWizard, step: 5 },
  { ...firstWizard, step: '1' },
  { ...firstWizard, hasTried: undefined },
  { ...firstWizard, draft: null },
  { ...firstWizard, draft: { ...emptyDraft, phone: 100 } },
  { ...firstWizard, draft: { branchId: 'ward' } },
])('شكل تاني بيترفض: %j', (value) => {
  expect(isWizard(value)).toBe(false)
})
~~~

~~~tsx src/components/BookVisit.test.tsx
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent, { type UserEvent } from '@testing-library/user-event'
import { useState } from 'react'
import { expect, it, vi } from 'vitest'
import { emptyDraft } from '../booking'
import { firstDesks } from '../queue'
import type { sendBooking } from '../server'
import type { loadSlots } from '../slots'
import { firstWizard } from '../wizard'
import BookVisit from './BookVisit'
import StatesPage from './StatesPage'
import WizardProvider from './WizardProvider'

// مكان App: شايل الطوابير، زي الصفحة الحقيقية
function TestPage({ send, load }: { send: typeof sendBooking; load?: typeof loadSlots }) {
  const [desks, setDesks] = useState(firstDesks)

  return (
    <WizardProvider>
      <BookVisit
        desks={desks}
        send={send}
        load={load}
        onDeskChange={(id, change) => setDesks((all) => ({ ...all, [id]: change(all[id]) }))}
      />
    </WizardProvider>
  )
}

const button = (name: string | RegExp) => screen.getByRole('button', { name })
const title = (text: string) => screen.getByRole('heading', { name: text })

async function goToPerson(user: UserEvent) {
  await user.click(button(/عيادة النخيل/))
  await user.click(button('كمّل'))
  await user.selectOptions(screen.getByRole('combobox', { name: 'الخدمة' }), 'كشف')
  await user.click(button('كمّل'))
}

async function goToReview(user: UserEvent) {
  await goToPerson(user)
  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), 'منى')
  await user.type(screen.getByRole('textbox', { name: 'الموبايل' }), '0100 000 0009')
  await user.type(screen.getByRole('textbox', { name: 'ملحوظة (مش لازم)' }), 'بعد العصر')
  await user.click(button('كمّل'))
}

const mona = { branchId: 'nakheel', service: 'كشف', name: 'منى', phone: '0100 000 0009', note: 'بعد العصر' }

it('حجز كامل: طلب واحد باللي اتكتب، وتذكرة، والمسودة اتمسحت من الجهاز', async () => {
  const user = userEvent.setup()
  const send = vi.fn().mockResolvedValue({ number: 27, day: 0 })
  render(<TestPage send={send} />)

  await goToReview(user)
  expect(screen.getByRole('progressbar', { name: 'خطوة 4 من 4: راجع واحجز' })).toHaveValue(4)
  expect(screen.getByRole('status')).toHaveTextContent('قدّامك دلوقتي 3 أفراد، حوالي ساعة.')
  expect(screen.getAllByRole('definition').map((d) => d.textContent)).toEqual([
    'عيادة النخيل',
    'كشف',
    'منى',
    '01000000009',
    'بعد العصر',
  ])
  await user.click(button('احجز'))

  expect(await screen.findByRole('complementary', { name: 'تذكرة رقم 27' })).toHaveTextContent('قدّامك 3')
  expect(button('حجز تاني')).toHaveFocus()
  expect(fireEvent.keyDown(button('حجز تاني'), { key: 'Enter', repeat: true })).toBe(false) // لسه مدوسة من «احجز»
  expect(fireEvent.keyDown(button('حجز تاني'), { key: 'Enter' })).toBe(true)
  expect(fireEvent.keyDown(button('حجز تاني'), { key: 'Tab', repeat: true })).toBe(true)
  expect(send.mock.calls).toEqual([[mona]])
  expect(JSON.stringify(localStorage)).not.toContain('منى')
})

it('الصفحة اتقفلت واتفتحت: نفس الخطوة ونفس الكلام', async () => {
  const user = userEvent.setup()
  const { unmount } = render(<TestPage send={vi.fn()} />)
  await goToPerson(user)
  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), 'منى')
  unmount()

  render(<TestPage send={vi.fn()} />)

  expect(title('خطوة 3 من 4: بياناتك')).toBeInTheDocument()
  expect(screen.getByRole('textbox', { name: 'الاسم' })).toHaveValue('منى')
})

it('مسودة من امبارح والفرع اتملى: يبدأ من الفرع، والاسم لسه موجود', async () => {
  const user = userEvent.setup()
  const draft = { ...mona, branchId: 'khatwa', service: 'متابعة' }
  localStorage.setItem('dork-visit', JSON.stringify({ step: 4, draft, hasTried: false }))
  render(<TestPage send={vi.fn()} />)

  expect(title('خطوة 1 من 4: الفرع')).toBeInTheDocument()
  expect(screen.getByRole('progressbar')).toHaveValue(1)
  expect(screen.getByRole('status')).toHaveTextContent('اختار فرع')
  expect(screen.getByText('الفرع اللي كنت مختاره مبقاش متاح. اختار غيره.')).toBeInTheDocument()
  await user.click(button(/عيادة النخيل/))
  expect(screen.queryByText(/مبقاش متاح/)).not.toBeInTheDocument()
  expect(title('خطوة 1 من 4: الفرع')).toBeInTheDocument()
  await goToPerson(user)
  expect(screen.getByRole('textbox', { name: 'الاسم' })).toHaveValue('منى')
})

it('اسم الفرع المحفوظ «constructor»: يبدأ من الفرع، والصفحة متقعش', () => {
  const draft = { ...mona, branchId: 'constructor' }
  localStorage.setItem('dork-visit', JSON.stringify({ step: 4, draft, hasTried: false }))
  render(<TestPage send={vi.fn()} />)

  expect(title('خطوة 1 من 4: الفرع')).toBeInTheDocument()
})

it('محفوظ من نسخة تانية: يبدأ من الأول، ومبيمسحش اللي مش فاهمه', () => {
  localStorage.setItem('dork-visit', '{"version":2}')
  render(<TestPage send={vi.fn()} />)

  expect(title('خطوة 1 من 4: الفرع')).toBeInTheDocument()
  expect(screen.queryByText(/مبقاش متاح/)).not.toBeInTheDocument()
  expect(localStorage.getItem('dork-visit')).toBe('{"version":2}')
})

it('تاب تاني حجز بنفس المسودة: التاب ده بيرجع للأول', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn()} />)
  await goToReview(user)

  localStorage.setItem('dork-visit', JSON.stringify(firstWizard))
  act(() => window.dispatchEvent(new StorageEvent('storage', { key: 'dork-visit' })))

  expect(title('خطوة 1 من 4: الفرع')).toBeInTheDocument()
})

it('«كمّل» وفيه ناقص: رسالة عند كل خانة، والمؤشر في أول واحدة، ومفيش طلب', async () => {
  const user = userEvent.setup()
  const send = vi.fn()
  render(<TestPage send={send} />)

  await user.click(button('كمّل'))
  expect(screen.getByRole('alert')).toHaveTextContent('اختار الفرع')
  await user.click(button(/عيادة النخيل/))
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  await user.click(button('كمّل'))
  await user.click(button('كمّل'))
  const service = screen.getByRole('combobox', { name: 'الخدمة' })
  expect(service).toHaveAccessibleDescription('اختار الخدمة')
  expect(service).toHaveFocus()
  await user.selectOptions(service, 'كشف')
  await user.click(button('كمّل'))

  const name = screen.getByRole('textbox', { name: 'الاسم' })
  expect(name).toBeValid()
  const invalidOnFocus: (string | null)[] = []
  name.addEventListener('focus', () => invalidOnFocus.push(name.getAttribute('aria-invalid')))
  await user.click(button('كمّل'))

  expect(invalidOnFocus).toEqual(['true']) // الغلط اتكتب قبل ما المؤشر يوصل
  expect(name).toHaveFocus()
  expect(name).toHaveAccessibleDescription('اكتب اسمك')
  expect(screen.getByRole('textbox', { name: 'الموبايل' })).toHaveAccessibleDescription('اكتب رقم موبايلك')
  expect(send).not.toHaveBeenCalled()
})

it('كل نقلة بتودّي المؤشر لعنوان الخطوة، و«عدّل» بتفتح خطوتها', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn()} />)

  await goToReview(user)
  expect(title('خطوة 4 من 4: راجع واحجز')).toHaveFocus()
  const heard: (string | null)[] = []
  const heading = screen.getByRole('heading')
  heading.addEventListener('focus', () => heard.push(heading.textContent))
  await user.click(button('عدّل الخدمة'))
  expect(heard).toEqual(['خطوة 2 من 4: الخدمة']) // العنوان الجديد اتكتب قبل ما المؤشر يوصل
  await user.click(button('ارجع'))
  expect(title('خطوة 1 من 4: الفرع')).toHaveFocus()
  expect(button(/عيادة النخيل/)).toHaveAttribute('aria-pressed', 'true')
  expect(button(/مركز خطوة/)).toBeDisabled()
})

it('دبل كليك على «كمّل» في بياناتك: يقف عند المراجعة، ومفيش حجز', () => {
  const send = vi.fn()
  localStorage.setItem('dork-visit', JSON.stringify({ step: 3, draft: mona, hasTried: false }))
  render(<TestPage send={send} />)

  fireEvent.click(button('كمّل'), { detail: 1 })
  fireEvent.click(button('احجز'), { detail: 2 }) // نفس المكان على الشاشة، والزرار بقى «احجز»

  expect(title('خطوة 4 من 4: راجع واحجز')).toBeInTheDocument()
  expect(send).not.toHaveBeenCalled()
})

it('Enter في البحث عن فرع: مش «كمّل»', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn()} />)

  await user.type(screen.getByRole('searchbox', { name: 'دوّر على فرع' }), 'ورد{Enter}')

  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})

it('وقت الإرسال: كله مقفول، ودوستين بطلب واحد', async () => {
  const user = userEvent.setup()
  const send = vi.fn(() => new Promise<never>(() => {})) // سيرفر مبيردّش
  render(<TestPage send={send} />)

  await goToReview(user)
  await user.dblClick(button('احجز'))

  expect(button('بنبعت…')).toBeDisabled()
  expect(button('ارجع')).toBeDisabled()
  expect(button('عدّل الفرع')).toBeDisabled()
  expect(send).toHaveBeenCalledTimes(1)
})

it('النت قطع: المؤشر على «ابعت تاني»، وبتبعت نفس الحجز', async () => {
  const user = userEvent.setup()
  const send = vi.fn().mockRejectedValueOnce(new Error('النت قطع')).mockResolvedValueOnce({ number: 27, day: 0 })
  render(<TestPage send={send} />)

  await goToReview(user)
  await user.click(button('احجز'))

  expect(await screen.findByRole('alert')).toHaveTextContent('النت قطع')
  expect(button('ابعت تاني')).toHaveFocus()
  expect(fireEvent.keyDown(button('ابعت تاني'), { key: 'Enter', repeat: true })).toBe(false) // لسه مدوسة
  await user.click(button('ابعت تاني'))
  expect(await screen.findByRole('complementary', { name: 'تذكرة رقم 27' })).toBeInTheDocument()
  expect(send.mock.calls).toEqual([[mona], [mona]])
})

it('أول تعديل بعد الفشل بيشيل «النت قطع»', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn().mockRejectedValue(new Error('النت قطع'))} />)

  await goToReview(user)
  await user.click(button('احجز'))
  await user.click(await screen.findByRole('button', { name: 'عدّل الاسم' }))
  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), ' علي')
  await user.click(button('كمّل'))

  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  expect(button('احجز')).toBeEnabled()
})

it('«حجز تاني»: من الفرع، والاسم والموبايل بيفضلوا', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn().mockResolvedValue({ number: 27, day: 0 })} />)

  await goToReview(user)
  await user.click(button('احجز'))
  await user.click(await screen.findByRole('button', { name: 'حجز تاني' }))

  expect(title('خطوة 1 من 4: الفرع')).toHaveFocus()
  expect(button(/عيادة النخيل/)).toHaveAttribute('aria-pressed', 'false')
  expect(JSON.parse(localStorage.getItem('dork-visit') ?? '')).toEqual({
    ...firstWizard,
    draft: { ...emptyDraft, name: 'منى', phone: '0100 000 0009' },
  })
  await goToPerson(user) // الزراير مش مقفولة من الحجز اللي فات
  expect(title('خطوة 3 من 4: بياناتك')).toBeInTheDocument()
})

it('«امسح اللي كتبته»: من الأول، ومفيش حرف على الجهاز', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn()} />)
  await user.click(button(/عيادة النخيل/))
  expect(screen.queryByRole('button', { name: 'امسح اللي كتبته' })).not.toBeInTheDocument()

  await goToReview(user)
  await user.click(button('امسح اللي كتبته'))

  expect(title('خطوة 1 من 4: الفرع')).toHaveFocus()
  expect(JSON.parse(localStorage.getItem('dork-visit') ?? '')).toEqual(firstWizard)
})

it('دبل كليك على «كمّل» في خطوة الفرع: مبيمسحش اللي اتكتب', () => {
  localStorage.setItem('dork-visit', JSON.stringify({ step: 1, draft: mona, hasTried: false }))
  render(<TestPage send={vi.fn()} />)

  fireEvent.click(button('كمّل'), { detail: 1 })
  fireEvent.click(button('امسح اللي كتبته'), { detail: 2 }) // على الموبايل ده اللي بقى تحت الصباع

  expect(localStorage.getItem('dork-visit')).toContain('منى')
})

it('ميعاد من البحث: على «بياناتك» على طول', async () => {
  const user = userEvent.setup()
  const load = vi.fn().mockResolvedValue([{ branchId: 'nakheel', service: 'متابعة', hours: [16] }])
  render(<TestPage send={vi.fn()} load={load} />)

  await user.type(screen.getByRole('searchbox', { name: 'دوّر على ميعاد' }), 'متابعة')
  await user.click(await screen.findByRole('button', { name: 'اختار متابعة في عيادة النخيل' }, { timeout: 2000 }))

  expect(title('خطوة 3 من 4: بياناتك')).toHaveFocus()
  await user.click(button('ارجع'))
  expect(screen.getByRole('combobox', { name: 'الخدمة' })).toHaveValue('متابعة')
})

it('الإرسال مبيحمّلش الصفحة', async () => {
  const user = userEvent.setup()
  render(<TestPage send={vi.fn()} />)
  await goToPerson(user)

  expect(fireEvent.submit(screen.getByRole('textbox', { name: 'الاسم' }))).toBe(false)
})

it.each([
  ['الفرع', 1],
  ['الخدمة', 2],
  ['الاسم', 3],
  ['الموبايل', 3],
  ['ملحوظة', 3],
])('«عدّل %s» بتفتح خطوة %i', async (label, step) => {
  const user = userEvent.setup()
  localStorage.setItem('dork-visit', JSON.stringify({ step: 4, draft: mona, hasTried: false }))
  render(<TestPage send={vi.fn()} />)

  await user.click(button('عدّل ' + label))

  expect(screen.getByRole('progressbar')).toHaveValue(step)
})

it('صفحة الحالات بتترسم كلها', () => {
  render(<StatesPage />)
  expect(screen.getAllByRole('heading', { level: 2, hidden: true })).toHaveLength(8)
})
~~~

~~~ts src/useLocalStorage.test.ts
import { act, renderHook } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { useLocalStorage } from './useLocalStorage'

const isText = (value: unknown) => typeof value === 'string'
const open = () => renderHook(() => useLocalStorage('note', 'فاضي', isText))
const now = (hook: ReturnType<typeof open>) => hook.result.current[0]
const tell = (key: string | null) => act(() => window.dispatchEvent(new StorageEvent('storage', { key })))

afterEach(() => {
  vi.restoreAllMocks()
})

it('محفوظ بايظ: القيمة الأولى، والبايظ يفضل مكانه', () => {
  localStorage.setItem('note', '{"a":')
  expect(now(open())).toBe('فاضي')
  expect(localStorage.getItem('note')).toBe('{"a":')
})

it('التخزين مليان: القيمة بتتغير على الشاشة', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('مليان')
  })
  const hook = open()
  act(() => hook.result.current[1]('كلام'))
  expect(now(hook)).toBe('كلام')
})

it('تاب تاني: السليم بيوصل من غير ما يتكتب تاني، والبايظ لأ، و clear بترجّع الأولى', () => {
  const hook = open()
  localStorage.setItem('note', '"من بره"')
  const write = vi.spyOn(Storage.prototype, 'setItem')
  tell('note')
  expect(now(hook)).toBe('من بره')
  expect(write).not.toHaveBeenCalled()
  write.mockRestore()

  localStorage.setItem('note', '5')
  tell('note')
  expect(now(hook)).toBe('من بره')
  localStorage.clear()
  tell(null)
  expect(now(hook)).toBe('فاضي')
})

it('الـ component اتشال: مبيسمعش للتابات التانية', () => {
  const hook = open()
  hook.unmount()
  const get = vi.spyOn(Storage.prototype, 'getItem')
  tell('note')
  expect(get).not.toHaveBeenCalled()
})
~~~

- الـ reducer بيتختبر بأحداث وبس. ولا component بيترسم، ولا دوسة.
- «التاب التاني» في jsdom: بنكتب في [[localStorage]] ونبعت الحدث بإيدنا. التابات الحقيقية اتجرّبت في Chrome.
- دبل كليك بـ [[fireEvent]]: محتاجين تاني دوسة تقع على الزرار الجديد، و [[user.dblClick]] بتدوس على القديم مرتين.

والمحفوظ بقى حاجة بتعدّي من اختبار للي بعده، فامسحه:

~~~ts src/test/setup.ts (اللي اتغير)
afterEach(() => {
  cleanup()
  localStorage.clear() // المسودة المحفوظة متعدّيش للاختبار اللي بعده
})
~~~

وفي [[App.test.tsx]] الحجز بقى بخطوات:

~~~tsx src/App.test.tsx (اللي اتغير)
  // مكان الـ 5 سطور من دوسة «عيادة النخيل» لحد دوسة «احجز»
  await user.click(screen.getByRole('button', { name: /عيادة النخيل/ }))
  await user.click(screen.getByRole('button', { name: 'كمّل' }))
  await user.selectOptions(screen.getByRole('combobox', { name: 'الخدمة' }), 'كشف')
  await user.click(screen.getByRole('button', { name: 'كمّل' }))
  await user.type(screen.getByRole('textbox', { name: 'الاسم' }), ' منى ')
  await user.type(screen.getByRole('textbox', { name: 'الموبايل' }), '0100 000 0009{Enter}')
  await user.click(screen.getByRole('button', { name: 'احجز' }))
~~~

~~~bash
npm run check
git add .
git commit -m "Split the booking into four saved steps"
git push -u origin booking-wizard
~~~

لازم تشوف [[120 passed]]: ٦٩ من اللي عندك زي ما هم، و ٥١ جداد.

## الملفات

~~~text dork
src/wizard.ts                          جديد
src/wizard.test.ts                     جديد
src/wizardContext.ts                   جديد
src/useLocalStorage.ts                 جديد
src/useLocalStorage.test.ts            جديد
src/useSavedReducer.ts                 جديد
src/components/WizardProvider.tsx      جديد
src/components/WizardPanel.tsx         جديد
src/components/BranchStep.tsx          جديد
src/components/ServiceStep.tsx         جديد
src/components/PersonStep.tsx          جديد
src/components/ReviewStep.tsx          جديد
src/components/BookedTicket.tsx        جديد
src/components/BookVisit.tsx           اتكتب من الأول
src/components/BookVisit.test.tsx      اتكتب من الأول
src/components/StatesPage.tsx          اتكتب من الأول
src/components/BookingPanel.tsx        اتمسح
src/components/Landing.tsx             اتغير
src/components/BranchPicker.tsx        اتغير
src/components/SlotSearch.tsx          اتغير
src/components/SlotSearch.test.tsx     سطر
src/booking.ts                         اتغير
src/App.test.tsx                       اتغير
src/App.css                            اتغير
src/test/setup.ts                      اتغير
~~~

وباقي الملفات زي ما هي.

## اتجرّب

**٧٣ كسرة، سطر في كل مرة.** أهمهم:

| الكسرة | وقع |
|---|---|
| [[stepOf]] بترجّع [[step]] زي ما هي | «فرع اتملى» و ٨ غيره |
| [[step]] اتشالت من [[field_changed]] | «ميتنقلش لوحده» |
| [[value === saved.current]] اتشالت | «محفوظ من نسخة تانية» |
| [[dispatch({ type: 'booked' })]] اتشالت | «حجز كامل»: الاسم لسه على الجهاز |
| [[if (failedDraft)]] من غير مقارنة | «أول تعديل بعد الفشل» |
| [[e.detail > 1]] اتشالت من «كمّل» | «دبل كليك على كمّل في بياناتك» |
| [[flushSync]] اتشالت من [[go]] | «كل نقلة بتودّي المؤشر» |
| [[e.detail > 1]] اتشالت من «امسح» | «دبل كليك على كمّل في خطوة الفرع» |
| [[catch]] في [[read]] بترمي الغلط | «محفوظ بايظ» |
| الـ cleanup بتاع [[storage]] اتشالت | «الـ component اتشال» |

تلاتة منهم الاختبارات مبتمسكهمش:

- **[[key]] اتشالت من زرار «احجز»:** jsdom بيسيب المؤشر على زرار [[disabled]]. في Chrome راح لـ [[<body>]].
- **الـ [[throw]] في [[useWizard]]:** رسالة للمبرمج، وكل الشاشات فيها provider.
- **[[<bdi>]] اتشالت:** النص هو هو، والفرق في مكان النقطة على الشاشة.

**وفي Chrome مع StrictMode والسيرفر الحقيقي:** فتح الصفحة مكتبش ولا مرة في التخزين. refresh في «بياناتك» رجع لنفس الخطوة والاسم مكتوب. دبل كليك على «كمّل» وقف عند المراجعة. تابين على نفس المسودة: الأول حجز، والتاني كان مستني، فرجع للفرع من غير ما يكتب حاجة. تنضيف من بحث المواعيد فتح «بياناتك». من الكيبورد لوحده وصلنا للخطوة التانية. Enter مدوسة ٤ ثواني على «احجز» وقفت عند «ابعت تاني»، وعلى «ابعت تاني» وقفت عند التذكرة. وفرع محفوظ اسمه [[constructor]] فتح على خطوة 1. والتخزين بيرمي: الخطوات شغالة من غير حفظ. و ٨٠ حرف من غير مسافة على 320 من غير scroll بالعرض. الـ PR والنشر زي المرة اللي فاتت، مشغّلناهمش على GitHub.

**الغلطات اللي هتقابلك:** تحفظ [[status]] مع الباقي: صفحة بتفتح مقفولة. وتفحص المحفوظ بـ [[isWizard]] بس: شكله سليم، والفرع اتملى من امبارح. وتحط الـ provider حوالين [[App]] كله: شاشة الاستقبال مالهاش دعوة بالمسودة.

**سيب المشروع زي ما هو:** الوحدة الجاية بتبدأ منه.` },
        { lvl: "فكرة", dir: "mini-store", t: R`store صغير بتاعك`,
          what: R`[[createStore(first)]] بترجّع [[get]] و [[set]] و [[subscribe]]، و [[useStore(store, pick)]] بتاخد حتة من الـ state. ٣٠ سطر، من غير مكتبة ولا provider. وبعدها طابور عليه: العدد، وآخر نداء، وملحوظة. كل component يترسم لما **حتته** تتغير بس. من درس «useSyncExternalStore».`,
          done: R`اكتب في الملحوظة وبص على الـ Console: ولا «رسمة» للعدد ولا لآخر نداء. (في مشروعك كل «رسمة» بتتكتب مرتين: StrictMode.)`,
          ext: R`زوّد [[reset()]]. أو جرّب [[useStore(queue, (q) => ({ last: q.last }))]]: هتقابل رسالة الدرس. مكتبة Zustand بتحلها بـ [[useShallow]]، وليها درس.`,
          sol: R`**الشكل النهائي.** اكتب في الملحوظة، ونادي، وتابع الـ Console:

~~~react 330 App.tsx
import { callNext, join, queue, setNote } from './queue'
import { useStore } from './store'
import './App.css'

function Count() {
  const count = useStore(queue, (q) => q.waiting.length)
  console.log('رسمة: العدد')
  return <h2>مستنيين: {count}</h2>
}

function Last() {
  const last = useStore(queue, (q) => q.last)
  console.log('رسمة: آخر نداء')
  return <h2>آخر نداء: {last || 'لسه'}</h2>
}

function Note() {
  const note = useStore(queue, (q) => q.note)
  console.log('رسمة: الملحوظة')
  return (
    <label>
      ملحوظة <input value={note} onChange={(e) => setNote(e.target.value)} />
    </label>
  )
}

export default function App() {
  return (
    <main className="page">
      <h1>طابور من غير provider</h1>
      <div className="panels">
        <Count />
        <Last />
      </div>
      <div className="tools">
        <button className="strong" onClick={callNext}>
          نادي اللي بعده
        </button>
        <button onClick={() => join('منى')}>منى وصلت</button>
      </div>
      <Note />
    </main>
  )
}
//// queue.ts
import { createStore } from './store'

type Queue = { waiting: string[]; last: string; note: string }

export const queue = createStore<Queue>({ waiting: ['سلمى', 'كريم', 'هبة'], last: '', note: '' })

export function callNext() {
  queue.set((q) => (q.waiting.length === 0 ? q : { ...q, last: q.waiting[0], waiting: q.waiting.slice(1) }))
}

export function join(name: string) {
  queue.set((q) => ({ ...q, waiting: [...q.waiting, name] }))
}

export function setNote(note: string) {
  queue.set((q) => ({ ...q, note }))
}
//// store.ts
import { useSyncExternalStore } from 'react'

export type Store<T> = {
  get: () => T
  set: (change: (old: T) => T) => void
  subscribe: (listener: () => void) => () => void
}

export function createStore<T>(first: T): Store<T> {
  let state = first
  const listeners = new Set<() => void>()

  return {
    get: () => state,
    set(change) {
      state = change(state)
      listeners.forEach((listener) => listener())
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}

export function useStore<T, Part>(store: Store<T>, pick: (state: T) => Part) {
  return useSyncExternalStore(store.subscribe, () => pick(store.get()))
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
.tools { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 0 0 16px; }
.panels { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin: 0 0 16px; }
.panels h2 { border: 1px solid #e2d6b8; border-radius: 12px; padding: 12px 16px; background: #faf6ec; }
~~~

**ليه كده:**

- **[[pick(store.get())]] هي [[getSnapshot]]:** React بتقارن الحتة، مش الـ state كلها. عدد وصل نفس العدد؟ مفيش رسمة.
- **[[set]] بتاخد دالة،** زي [[setState]]: بتستلم آخر state وترجّع جديدة. ومفيش طريق تاني للتغيير، فمحدش ينسى التبليغ.
- **[[callNext]] في [[queue.ts]]:** القواعد جنب البيانات. الزرار، أو timer، أو رسالة من سيرفر: كلهم بينادوا نفس الدالة.
- **طابور فاضي بيرجّع [[q]] نفسها،** فالدوسة الزيادة مبترسمش حاجة.

**امتى متستخدموش:** state بتاعة صفحة واحدة. الـ store ده عمره عمر الصفحة كلها، ومبيفضاش لما تسيب الشاشة.

**الغلطات اللي هتقابلك:** [[pick]] بترجّع object أو [[filter]]: loop. و [[state.waiting.push()]] جوه [[set]]: التبليغ وصل، والـ array هي هي، فمفيش رسمة.

**اتجرّب** في Chrome: نداء رسم العدد وآخر نداء بس، وحرف رسم الملحوظة بس، و«منى وصلت» رسمت العدد بس، ونداء على طابور فاضي مرسمش حاجة.` }
      ],
      items: [
        {
          cmd: "useReducer",
          title: "state ليها قواعد انتقال: حطها كلها في دالة واحدة",
          learn: R`تنقل قواعد الـ state من كذا handler لدالة واحدة، وتعرف سبب كل عطل بيقابل الناس معاها، وإمتى [[useState]] أحسن.`,
          out: R`حجز فيه كذا زرار بيغيّروا الخدمة، ومستحيل واحد فيهم يسيب ميعاد الخدمة القديمة.`,
          pre: [{ to: "react/immutable updates", why: R`[[...]] وبعدها اللي اتغير` }, { to: "react/pure components", why: R`دالة نقية، و Strict Mode بينادي مرتين` }, { to: "react/visual states", why: R`حالة واحدة بدل كذا [[true]] و [[false]]` }],
          desc: R`لما كذا حدث بيغيّروا نفس الـ state بقواعد، القواعد بتتكرر في كل handler، وواحد بينساها. [[useReducer]] بتجمعها في دالة واحدة: الـ handler يقول «حصل إيه»، والدالة تقرر الـ state تبقى إيه.`,
          example: R`import { useReducer } from 'react'

const first = { minutes: 20, isRunning: false }

function breakReducer(state, action) {
  switch (action.type) {
    case 'added':
      return state.isRunning ? state : { ...state, minutes: state.minutes + action.minutes }
    case 'started':
      return { ...state, isRunning: true }
    case 'reset':
      return first
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export default function Break() {
  const [state, dispatch] = useReducer(breakReducer, first)

  return (
    <main>
      <h3>استراحة {state.minutes} دقيقة {state.isRunning && '(بدأت)'}</h3>
      <button onClick={() => dispatch({ type: 'added', minutes: 5 })}>زوّد 5</button>{' '}
      <button onClick={() => dispatch({ type: 'started' })}>ابدأ</button>{' '}
      <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
    </main>
  )
}`,
          try: R`ابدأ الاستراحة، ودوس «زوّد 5»: مفيش حاجة بتحصل، والزرار ميعرفش ليه. وبعدها غيّر [['added']] في الزرار لـ [['add']] ودوس.`,
          flag: "script",
          deep: {
            why: R`كل زرار جديد بيغيّر الـ state محتاج يفتكر كل القواعد. مع reducer، الزرار الجديد سطر، والقواعد موجودة أصلًا.`,
            how: R`[[dispatch]] بتحط الـ action في طابور وتطلب رسمة. وقت الرسمة React بتنادي الـ reducer بالـ state الحالية وكل action بالترتيب، واللي يرجع آخر مرة هو الـ state الجديدة. عشان كده الـ reducer بيشتغل وقت الرسم، ولازم يبقى نقي زي الـ component.`,
            when: R`كذا حدث بيغيّروا نفس الـ object بقواعد، أو باج بيتكرر من [[set]] ناقصة.`,
            mistakes: R`تعدّل في القديم، أو تنسى [[...]] أو [[return]]، أو تغلط في اسم الحدث (قسم ٣). و fetch أو [[Date.now()]] جواه (قسم ٢). وتستخدمه لقيمة واحدة ملهاش قواعد (قسم ٤).`
          },
          teach: R`## المشكلة: قاعدة واحدة، وزرار نسيها

كل خدمة ليها مواعيدها، فتغيير الخدمة لازم يفضّي الميعاد. اختار «تنضيف»، وبعدها 11:00، وبعدها دوس «زي المرة اللي فاتت»:

~~~react 170 App.jsx
import { useState } from 'react'

export default function App() {
  const [service, setService] = useState('كشف')
  const [time, setTime] = useState('')
  const [people, setPeople] = useState(1)

  function handleService(next) {
    setService(next)
    setTime('')
  }

  function handleLast() {
    setService('متابعة')
    setPeople(2)
  }

  return (
    <main>
      <button onClick={() => handleService('كشف')}>كشف</button>{' '}
      <button onClick={() => handleService('تنضيف')}>تنضيف</button>{' '}
      <button onClick={() => setTime('11:00')}>11:00</button>{' '}
      <button onClick={handleLast}>زي المرة اللي فاتت</button>
      <h3>{service}، {time || 'من غير ميعاد'}، {people} فرد</h3>
    </main>
  )
}
~~~

بقت «متابعة، 11:00»، والميعاد ده بتاع التنضيف. القاعدة مكتوبة في [[handleService]]، واللي كتب [[handleLast]] ميعرفش عنها حاجة. والزرار اللي بعده هينساها هو كمان.

---

## ١. من [[set]] لـ [[dispatch]] في ٣ خطوات

### الـ handler يقول حصل إيه

بدل «غيّر الخدمة، وفضّي الميعاد»، يقول «اختار خدمة»:

~~~jsx
dispatch({ type: 'picked_service', service: 'تنضيف' })
dispatch({ type: 'repeated_last' })
~~~

الـ object ده اسمه **action**. [[type]] بيقول حصل إيه، ومعاه أقل بيانات محتاجينها.

### الـ reducer يقرر

دالة برّه الـ component، بتاخد الـ state الحالية والـ action، وترجّع الـ state الجديدة:

~~~js
function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, time: '' }
    case 'picked_time':
      return { ...visit, time: action.time }
    case 'repeated_last':
      return { service: 'متابعة', time: '', people: 2 }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

### [[useReducer]] مكان [[useState]]

بتاخد الدالة وأول قيمة، وترجّع الـ state ومعاها [[dispatch]]:

~~~react 170 App.jsx
import { useReducer } from 'react'
import { firstVisit, visitReducer } from './visit'

export default function App() {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  function handleService(service) {
    dispatch({ type: 'picked_service', service })
  }

  return (
    <main>
      <button onClick={() => handleService('كشف')}>كشف</button>{' '}
      <button onClick={() => handleService('تنضيف')}>تنضيف</button>{' '}
      <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>{' '}
      <button onClick={() => dispatch({ type: 'repeated_last' })}>زي المرة اللي فاتت</button>
      <h3>{visit.service}، {visit.time || 'من غير ميعاد'}، {visit.people} فرد</h3>
    </main>
  )
}
//// visit.js
export const firstVisit = { service: 'كشف', time: '', people: 1 }

export function visitReducer(visit, action) {
  console.log(action.type, action)
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, time: '' }
    case 'picked_time':
      return { ...visit, time: action.time }
    case 'repeated_last':
      return { service: 'متابعة', time: '', people: 2 }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

عيد نفس الخطوات: الميعاد بيفضى. وسطر [[console.log]] واحد بيحكي كل اللي حصل، وبالترتيب.

---

## ٢. قاعدتين للـ reducer الكويس

### حدث واحد لكل حركة من المستخدم

«من الأول» بتفضّي ٣ خانات؟ ابعت [[{ type: 'reset' }]] واحدة، مش ٣ أحداث. سجل الأحداث لازم يتقري زي حكاية: اختار خدمة، اختار ميعاد، رجع للأول.

### نقي: بيحسب وبس

الـ reducer بيشتغل وقت الرسم، زي الـ component. فمفيش جواه [[fetch]] ولا [[alert]] ولا رقم عشوائي: دول مكانهم الـ handler. جرّب واحد بيعدّل، و Strict Mode شغال. دوس مرة واحدة:

~~~react 130 strict App.jsx
import { useReducer } from 'react'

function listReducer(list, action) {
  if (action.type === 'added') {
    list.push(action.name)
    return [...list]
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export default function App() {
  const [list, dispatch] = useReducer(listReducer, ['كشف'])
  return (
    <main>
      <button onClick={() => dispatch({ type: 'added', name: 'تنضيف' })}>ضيف تنضيف</button>
      <p>{list.join('، ')}</p>
    </main>
  )
}
~~~

اتنين «تنضيف» من دوسة. Strict Mode نادى الـ reducer مرتين، والمرة التانية لقت القايمة متعدّلة. بدّل السطرين بـ [[return [...list, action.name]]]: بينادي مرتين برضه، والنتيجة واحدة. (في الـ build بينادي مرة، فالغلطة كانت هتستخبى.)

---

## ٣. ٣ أعطال، وسببهم

الـ reducer ده فيه التلاتة. دوس الزراير بالترتيب، وبص على السطر اللي تحت:

~~~react 190 App.jsx
import { useReducer } from 'react'

const first = { service: 'كشف', time: '', people: 1 }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_time':
      visit.time = action.time
      return visit
    case 'picked_people':
      return { people: action.people }
    case 'reset':
      visit = first
      break
  }
}

export default function App() {
  const [visit, dispatch] = useReducer(visitReducer, first)

  return (
    <main>
      <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>١: الميعاد</button>{' '}
      <button onClick={() => dispatch({ type: 'picked_people', people: 2 })}>٢: فردين</button>{' '}
      <button onClick={() => dispatch({ type: 'reset' })}>٣: من الأول</button>
      <pre>{JSON.stringify(visit) ?? 'undefined'}</pre>
    </main>
  )
}
~~~

### الشاشة متغيرتش

[[visit.time = …]] وبعدها [[return visit]]: نفس الـ object. React قارنت بـ [[Object.is]]، وقالت مفيش جديد. رجّع نسخة: [[{ ...visit, time: action.time }]].

### خانة بقت [[undefined]]

دوس ٢: الخدمة اختفت، لأن الـ object الجديد فيه [[people]] بس. [[...visit]] لازم تبقى أول حاجة في كل [[case]].

### الـ state كلها بقت [[undefined]]

دوس ٣. [[case]] من غير [[return]]، فالدالة رجّعت [[undefined]]. واسم حدث مكتوب غلط بيعمل نفس الشكل. (بعدها أي زرار بيوقّع الصندوق، لأن مبقاش فيه state: دوس «شغّل من الأول».) في صفحة بتعرض [[visit.service]] الشاشة بتفضى:

~~~text الـ Console
TypeError: Cannot read properties of undefined (reading 'service')
~~~

الرسالة عن الصفحة، والغلطة في الـ reducer. عشان كده آخر سطر فيه [[throw]]: يقول اسم الحدث على طول.

---

## ٤. ولا [[useState]]؟

| | [[useState]] | [[useReducer]] |
|---|---|---|
| الكود | أقل، لحد ما الـ handlers تكتر | أكتر في الأول، وبعدها أقل |
| باج | تدوّر على كل [[set]] | سطر [[console.log]] في الـ reducer |
| الاختبار | عن طريق الشاشة وزرايرها | دالة عادية: قيمة وحدث، ونتيجة |

[[const [isOpen, setIsOpen] = useState(false)]] بـ reducer تبقى ١٠ سطور من غير ولا قاعدة. سيبها. وتقدر تستخدم الاتنين في نفس الـ component.

---

## ٥. state مستحيلة، من غير ما حد يفتكر

في «visual states» كان ممكن رسالة الغلط تفضل ظاهرة بعد ما الحجز نجح. كل handler لازم يفتكر يمسحها. في reducer، النقلة سطر واحد:

~~~js
case 'sent':
  return { ...state, status: 'sent', error: null }
~~~

وأي حدث مش وقته يترفض هنا كمان: [[if (state.status !== 'sending') return state]]. نفس الـ object يعني «مفيش تغيير».

---

## الخلاصة

- الـ handler يقول حصل إيه. الـ reducer يقرر النتيجة.
- [[return]] في كل [[case]]، ونسخة فيها [[...]] لو بتغيّر جزء. ([[reset]] بترجّع الأولى كلها.) و [[throw]] في الآخر.
- قواعد بين كذا خانة؟ reducer. قيمة لوحدها؟ [[useState]].

---

## للرجوع: من جوه، والباقي

### [[useReducer(reducer, initialArg, init?)]]

بترجّع [[[state, dispatch]]]. ومن غير [[init]]، أول state هي [[initialArg]]. ومعاها، [[init(initialArg)]].

~~~jsx
const [visit, dispatch] = useReducer(visitReducer, branch, createVisit)   // مرة واحدة
const [visit, dispatch] = useReducer(visitReducer, createVisit(branch))   // مع كل رسمة، والنتيجة بتترمي
~~~

طبعنا سطر جوه [[createVisit]]، وكتبنا ٣ حروف في خانة جنبها: الأول طبع مرة، والتاني ٤. ابعت الدالة نفسها، من غير [[()]]. و Strict Mode بينادي [[init]] كمان مرتين في التطوير.

### [[dispatch(action)]]

- ثابتة: نفس الدالة في كل رسمة، فمش لازم تتكتب في array الـ effect.
- الـ reducer رجّع نفس الـ state؟ مفيش تغيير على الصفحة. ممكن React تنادي الـ component نفسه مرة وتقف، من غير ما تنادي ولاده.
- مش بترجّع حاجة. وكذا [[dispatch]] في نفس الدوسة رسمة واحدة.
- الـ action أي قيمة، والعادة object فيه [[type]].

### بعت الحدث، ولسه بقرا القيمة القديمة

~~~js
const action = { type: 'picked_people', people: 2 }
dispatch(action)
console.log(visit.people)                        // 1
console.log(visitReducer(visit, action).people)  // 2
~~~

زي [[set]] بالظبط: القيمة الجديدة في الرسمة الجاية. محتاجها دلوقتي؟ احسبها بالـ reducer نفسه.

### [[Too many re-renders]]

~~~text
Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.
~~~

حدث بيتبعت وقت الرسم. وغالبًا دي: [[onClick={dispatch({ type: 'reset' })}]]. ناقصها [[() =>]].

### ليه اسمه reducer؟

من [[reduce]] بتاعة الـ arrays: بتاخد «اللي وصلنا له» والعنصر اللي بعده، وترجّع اللي وصلنا له جديد. والـ reducer بتاعك بيشتغل معاها زي ما هو:

~~~js
const actions = [
  { type: 'picked_service', service: 'تنضيف' },
  { type: 'picked_time', time: '11:00' },
]
actions.reduce(visitReducer, firstVisit)
// { service: 'تنضيف', time: '11:00', people: 1 }
~~~

### بـ Immer: [[useImmerReducer]]

من [[use-immer]] (درس «immer»). [[draft]] بتتعدّل، ومفيش [[...]] ولا [[return]] للنسخة:

~~~js
case 'picked_service':
  draft.service = action.service
  draft.time = ''
  break
~~~

جربنا الـ reducer ده بـ [[produce]] من [[immer]]. شكل الـ hook نفسه من صفحة [[use-immer]].`,
          lines: [
            R`هات [[useReducer]] من مكتبة React نفسها.`,
            R`أول state، برّه الـ component عشان نرجعلها.`,
            R`كل القواعد في دالة واحدة.`,
            R`شوف نوع الحدث اللي وصل إيه.`,
            R`حد عايز يزوّد وقت.`,
            R`بدأت؟ نفس الـ state. مبدأتش؟ نسخة بدقايق أكتر.`,
            R`حد داس «ابدأ» وبدأ الاستراحة.`,
            R`نسخة فيها [[isRunning]] بس اللي اتغيرت.`,
            R`حد داس «من الأول» ورجّعها.`,
            R`حدث واحد بيرجّع كل الخانات.`,
            R`قفلة الـ [[switch]].`,
            R`اسم حدث غلط يبان على طول.`,
            R`قفلة الـ reducer.`,
            R`الـ component بيعرض وبيبعت أحداث.`,
            R`الـ state، ومعاها [[dispatch]] اللي بتبعت الأحداث.`,
            R`من هنا اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين الباقي.`,
            R`بيقرا الاتنين من نفس الـ object.`,
            R`حدث، ومعاه الرقم اللي الـ reducer محتاجه.`,
            R`حدث من غير بيانات زيادة.`,
            R`الزرار ميعرفش فيه كام خانة هترجع.`,
            R`قفلة العنصر اللي حوالين الكل.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**توقّع قبل ما تشغّل.** اكتب الـ state بعد كل حدث من الخمسة، وعلّم على الحدث اللي مش هيغيّر حاجة على الشاشة. (من قسم ١ و ٥)

~~~js
const first = { waiting: 1, last: 20 }

function hallReducer(hall, action) {
  const { waiting, last } = hall
  switch (action.type) {
    case 'called':
      if (waiting === 0) return hall
      return {
        waiting: waiting - 1,
        last: last + 1,
      }
    case 'joined':
      return {
        ...hall,
        waiting: waiting + 1,
      }
    case 'closed':
      return { ...hall, waiting: 0 }
  }
  throw new Error('حدث غلط: ' + action.type)
}

const events = [
  'called', 'called', 'joined',
  'closed', 'joined',
]
~~~`,
              done: R`٥ سطور، وعلامة على واحد.`,
              sol: R`الصق ده تحت الكود، وشغّله بـ [[node]] أو في الـ Console:

~~~js
let hall = first
for (const type of events) {
  const next = hallReducer(hall, { type })
  console.log(type, next, next === hall ? 'نفس الـ object' : '')
  hall = next
}
~~~

~~~text الناتج
called { waiting: 0, last: 21 }
called { waiting: 0, last: 21 } نفس الـ object
joined { waiting: 1, last: 21 }
closed { waiting: 0, last: 21 }
joined { waiting: 1, last: 21 }
~~~

التاني هو اللي مفيش بعده تغيير: القايمة فاضية، فالـ reducer رجّع [[hall]] نفسها. لو كتبت [[{ ...hall }]] بدلها، الأرقام هي هي، بس React هتشوف object جديد وترسم من غير لازمة. (مع نفس الـ object ممكن تنادي الـ component مرة وتقف: لا ولاده بيتنادوا ولا الصفحة بتتغير.)

**الغلطة الشائعة:** تحسب [[last]] من الأول مع كل حدث. الـ reducer بياخد اللي وصلنا له، مش [[first]].` },
            { lvl: "تطبيق", t: R`**٣ [[useState]]، وقاعدة اتنست.** قفل الشباك بيفضّي المستنيين، و«استراحة الغدا» بتقفل وتسيبهم. و«خدمنا واحد» والقايمة فاضية بتطلع سالب. انقل القواعد لـ [[deskReducer]] في [[desk.js]]، بأربع أحداث: [[arrived]] و [[served]] و [[closed]] و [[opened]]. (من قسم ١)`,
              done: R`دوس «استراحة الغدا» وفيه ٢ مستنيين: صفر. و«خدمنا واحد» والقايمة فاضية: ولا رقم بيتحرك.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  const [waiting, setWaiting] = useState(0)
  const [served, setServed] = useState(0)

  function handleArrive() {
    if (isOpen) setWaiting(waiting + 1)
  }

  function handleServe() {
    setWaiting(waiting - 1)
    setServed(served + 1)
  }

  function handleClose() {
    setIsOpen(false)
    setWaiting(0)
  }

  return (
    <main>
      <h3>الشباك {isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {waiting}، اتخدم: {served}</p>
      <button onClick={handleArrive}>جه واحد</button>{' '}
      <button onClick={handleServe}>خدمنا واحد</button>{' '}
      <button onClick={handleClose}>اقفل</button>{' '}
      <button onClick={() => setIsOpen(false)}>استراحة الغدا</button>{' '}
      <button onClick={() => setIsOpen(true)}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

// اكتب deskReducer هنا
export function deskReducer(desk, action) {
  return desk
}`,
                checks: [
                  { say: R`٣ جم، وواحد اتخدم: مستني 2، اتخدم 1`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); for (let i = 0; i < 3; i++) await click(b('جه')); await click(b('خدمنا')); return has(2, 1)` },
                  { say: R`«استراحة الغدا» بتقفل، وبتفضّي المستنيين`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); await click(b('جه')); await click(b('جه')); await click(b('الغدا')); return line().includes('مقفول') && has(0, 0)` },
                  { say: R`والشباك مقفول محدش بيدخل، ولما يفتح يدخلوا`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); await click(b('اقفل')); await click(b('جه')); if (!has(0, 0)) return false; await click(b('افتح')); await click(b('جه')); return line().includes('مفتوح') && has(1, 0)` },
                  { say: R`«خدمنا واحد» والقايمة فاضية: مفيش حاجة تتغير`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); await click(b('خدمنا')); return has(0, 0)` },
                  { say: R`الأحداث الأربعة بترجّع نسخة، والقديم زي ما هو`, run: R`const { deskReducer: r } = exports('desk'); const [a, s, c, o] = ['arrived', 'served', 'closed', 'opened'].map(type => { const old = { isOpen: type !== 'opened', waiting: 5, served: 2 }, was = JSON.stringify(old), next = r(old, { type }); if (JSON.stringify(old) !== was) throw new Error(type + ' عدّلت في الـ object القديم'); return next }); return a?.waiting === 6 && s?.waiting === 4 && s?.served === 3 && c?.waiting === 0 && c?.served === 2 && o?.isOpen === true && o?.served === 2` },
                  { say: R`زراير الصفحة بتشتغل من [[deskReducer]]`, run: R`const b = n => $$('button').find(x => x.textContent.includes(n)), line = () => text('main').replace(/\s+/g, ' '), has = (w, s) => line().includes('مستني: ' + w) && line().includes('اتخدم: ' + s); const m = exports('desk'), real = m.deskReducer, seen = []; m.deskReducer = (s, a) => { seen.push(a.type); return real(s, a) }; await click(b('افتح')); await click(b('جه')); await click(b('خدمنا')); await click(b('الغدا')); return ['arrived', 'served', 'closed'].every(t => seen.includes(t))` }
                ],
                bad: [
                  { why: "reducer مكتوب ومحدش بيستخدمه", code: R`import { useState } from 'react'

export default function App() {
  const [isOpen, setIsOpen] = useState(true)
  const [waiting, setWaiting] = useState(0)
  const [served, setServed] = useState(0)

  function handleArrive() {
    if (isOpen) setWaiting(waiting + 1)
  }

  function handleServe() {
    if (waiting === 0) return
    setWaiting(waiting - 1)
    setServed(served + 1)
  }

  function handleClose() {
    setIsOpen(false)
    setWaiting(0)
  }

  return (
    <main>
      <h3>الشباك {isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {waiting}، اتخدم: {served}</p>
      <button onClick={handleArrive}>جه واحد</button>{' '}
      <button onClick={handleServe}>خدمنا واحد</button>{' '}
      <button onClick={handleClose}>اقفل</button>{' '}
      <button onClick={handleClose}>استراحة الغدا</button>{' '}
      <button onClick={() => setIsOpen(true)}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "قفل من غير ما يفضّي", code: R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "بيعدّل في القديم وبعدها ينسخ", code: R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      if (desk.isOpen) desk.waiting++
      return { ...desk }
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "بيطلع سالب", code: R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "[[opened]] بتعدّل في القديم وترجّعه", code: R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      desk.isOpen = true
      return desk
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` }
                ],
                also: [R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  const { type } = action
  if (type === 'arrived') return { ...desk, waiting: desk.waiting + (desk.isOpen ? 1 : 0) }
  if (type === 'served' && desk.waiting === 0) return desk
  if (type === 'served') return { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
  if (type === 'closed') return { ...desk, isOpen: false, waiting: 0 }
  if (type === 'opened') return { ...desk, isOpen: true }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                  R`import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button disabled={!desk.isOpen} onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button disabled={desk.waiting === 0} onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useReducer } from 'react'
import { deskReducer, firstDesk } from './desk'

export default function App() {
  const [desk, dispatch] = useReducer(deskReducer, firstDesk)

  return (
    <main>
      <h3>الشباك {desk.isOpen ? 'مفتوح' : 'مقفول'}</h3>
      <p>مستني: {desk.waiting}، اتخدم: {desk.served}</p>
      <button onClick={() => dispatch({ type: 'arrived' })}>جه واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'served' })}>خدمنا واحد</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>اقفل</button>{' '}
      <button onClick={() => dispatch({ type: 'closed' })}>استراحة الغدا</button>{' '}
      <button onClick={() => dispatch({ type: 'opened' })}>افتح</button>
    </main>
  )
}
//// desk.js
export const firstDesk = { isOpen: true, waiting: 0, served: 0 }

export function deskReducer(desk, action) {
  switch (action.type) {
    case 'arrived':
      return desk.isOpen ? { ...desk, waiting: desk.waiting + 1 } : desk
    case 'served':
      return desk.waiting === 0 ? desk : { ...desk, waiting: desk.waiting - 1, served: desk.served + 1 }
    case 'closed':
      return { ...desk, isOpen: false, waiting: 0 }
    case 'opened':
      return { ...desk, isOpen: true }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

- الزرارين بيبعتوا نفس الحدث [[closed]]. مبقاش فيه مكان تتنسي فيه القاعدة.
- السالب اتمنع في [[served]]، مش في الزرار: أي زرار جديد هيبعتها محمي.
- **الغلطة الشائعة:** تكتب الـ reducer، وتسيب الصفحة على الـ [[useState]] القديمة. بيبان إنه شغال، وفيه نسختين من القواعد.
- غلطة تانية: [[desk.waiting++]] وبعدها [[{ ...desk }]]. النسخة اتاخدت بعد ما القديم اتعدّل.` },
            { lvl: "تطبيق", t: R`**reducer فيه ٣ أغلاط، والصفحة فيها واحدة.** «ضيف هبة» بتضيف اتنين، و«وصل» مبيعملش حاجة، و«اللي وصلوا بس» بتوقّع الصفحة، و«امسح» كمان. لاقي سبب كل واحد. (من قسم ٢ و ٣)`,
              done: R`الأربع زراير شغالين، والـ reducer مفيهوش سطر بيعدّل في [[hall]]. وحدث اسمه غلط بيقول اسمه في الـ Console.`,
              work: { react: true, h: 230, file: "App.jsx", strict: true,
                start: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'remove', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      hall.people.push({ id, name: action.name, isHere: false })
      return { ...hall }
    }
    case 'arrived':
      hall.people.find(p => p.id === action.id).isHere = true
      return hall
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { onlyHere: !hall.onlyHere }
  }
}`,
                checks: [
                  { say: R`«ضيف هبة» بتضيف واحدة`, run: R`await click($$('button')[0]); return $$('li').length === 3 && $$('li')[2].textContent.includes('هبة')` },
                  { say: R`«وصل» جنب كريم بيكتب «(وصل)»`, run: R`await click($$('li')[1].querySelectorAll('button')[0]); return $$('li')[1].textContent.includes('(وصل)')` },
                  { say: R`«اللي وصلوا بس»: سلمى بس، ودوسة تانية ترجّع الكل`, run: R`await click($$('button')[1]); const one = $$('li').length === 1 && $$('li')[0].textContent.includes('سلمى'); await click($$('button')[1]); return one && $$('li').length === 2` },
                  { say: R`«امسح» جنب سلمى بيمسحها هي`, run: R`await click($$('li')[0].querySelectorAll('button')[1]); return $$('li').length === 1 && $$('li')[0].textContent.includes('كريم')` },
                  { say: R`الـ reducer مبيعدّلش في اللي بياخده`, run: R`const { hallReducer: r } = exports('hall'), old = { onlyHere: true, people: [{ id: 5, name: 'منى', isHere: false }, { id: 9, name: 'عمر', isHere: false }] }, was = JSON.stringify(old); const a = r(old, { type: 'added', name: 'سيف' }), b = r(old, { type: 'arrived', id: 9 }); return JSON.stringify(old) === was && a.people.length === 3 && new Set(a.people.map(p => p.id)).size === 3 && a.onlyHere === true && b.people[1].isHere && !b.people[0].isHere` },
                  { say: R`حدث اسمه غلط بيرمي رسالة فيها اسمه`, run: R`const { hallReducer: r, firstHall } = exports('hall'); let said = ''; try { r(firstHall, { type: 'zzz' }) } catch (e) { said = e.message } return said.includes('zzz')` }
                ],
                bad: [
                  { why: "بينسخ الـ array بعد ما عدّل فيها", code: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      hall.people.push({ id, name: action.name, isHere: false })
      return { ...hall, people: [...hall.people] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "نسخ الـ array، والشخص نفسه اتعدّل", code: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => {
        if (p.id === action.id) p.isHere = true
        return p
      }) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "«اللي وصلوا بس» من غير [[...hall]]، والقايمة من الأول", code: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'remove':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...firstHall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "حدث غلط بيعدّي ساكت", code: R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  return hall
}` }
                ],
                also: [R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'remove', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'remove':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                  R`import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
    default:
      throw Error('ايه ده؟ ' + action.type)
  }
}`]
              },
              sol: R`~~~react 230 الحل App.jsx
import { useReducer } from 'react'
import { firstHall, hallReducer } from './hall'

export default function App() {
  const [hall, dispatch] = useReducer(hallReducer, firstHall)
  const shown = hall.onlyHere ? hall.people.filter(p => p.isHere) : hall.people

  return (
    <main>
      <h3>الصالة: {hall.people.length}</h3>
      <button onClick={() => dispatch({ type: 'added', name: 'هبة' })}>ضيف هبة</button>{' '}
      <button onClick={() => dispatch({ type: 'toggled_filter' })}>{hall.onlyHere ? 'ورّي الكل' : 'اللي وصلوا بس'}</button>
      <ul>
        {shown.map(p => (
          <li key={p.id}>
            {p.name} {p.isHere ? '(وصل)' : ''}{' '}
            <button onClick={() => dispatch({ type: 'arrived', id: p.id })}>وصل</button>{' '}
            <button onClick={() => dispatch({ type: 'removed', id: p.id })}>امسح</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
//// hall.js
export const firstHall = {
  onlyHere: false,
  people: [
    { id: 1, name: 'سلمى', isHere: true },
    { id: 2, name: 'كريم', isHere: false },
  ],
}

export function hallReducer(hall, action) {
  switch (action.type) {
    case 'added': {
      const id = Math.max(0, ...hall.people.map(p => p.id)) + 1
      return { ...hall, people: [...hall.people, { id, name: action.name, isHere: false }] }
    }
    case 'arrived':
      return { ...hall, people: hall.people.map(p => (p.id === action.id ? { ...p, isHere: true } : p)) }
    case 'removed':
      return { ...hall, people: hall.people.filter(p => p.id !== action.id) }
    case 'toggled_filter':
      return { ...hall, onlyHere: !hall.onlyHere }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

| العرض | السبب | التصليح |
|---|---|---|
| هبة مرتين | [[push]] في القديم، و Strict Mode نادى مرتين | array جديدة بـ [[...]] |
| «وصل» ساكت | عدّل جوه الشخص، ورجّع نفس [[hall]] | [[map]] بنسخة للي اتغير |
| «اللي وصلوا بس» بيوقّع | [[people]] ضاعت من غير [[...hall]] | [[...hall]] الأول |
| «امسح» بيوقّع | الزرار بيبعت [[remove]]، والـ reducer مستني [[removed]] | نفس الاسم، و [[throw]] في الآخر |

**الغلطة الشائعة:** تصلّح «وصل» بـ [[{ ...hall }]] وتسيب [[isHere = true]]. الشاشة بتتحرك، والشخص القديم اتعدّل. لو فيه [[memo]] على الصف، مش هيترسم. (سطر [[added]] جواه [[const]]، فالـ [[case]] بتاعه بين [[{ }]].)` },
            { lvl: "تطبيق", t: R`**اختبر القواعد من غير شاشة.** في [[react-lab]] حط [[visit.js]] بتاع قسم ١ (من غير سطر [[console.log]])، واكتب [[visit.test.js]] بـ ٤ اختبارات: تغيير الخدمة بيفضّي الميعاد، والميعاد مبيلمسش الباقي، والقديم متعدّلش، وحدث مش معروف بيرمي اسمه. وبعدها اكسر الـ reducer ٤ مرات، وشوف مين بيقع. (من قسم ٤، ودرس «Vitest + Testing Library»)`,
              done: R`٤ خضر، وكل كسرة بتوقّع اختبار. رجّع الملف زي ما كان.`,
              sol: R`~~~js visit.test.js
import { expect, it } from 'vitest'
import { visitReducer } from './visit'

const visit = { service: 'كشف', time: '11:00', people: 2 }

it('خدمة جديدة بتفضّي الميعاد', () => {
  const next = visitReducer(visit, { type: 'picked_service', service: 'تنضيف' })
  expect(next).toEqual({ service: 'تنضيف', time: '', people: 2 })
})

it('الميعاد مبيلمسش الباقي', () => {
  const next = visitReducer(visit, { type: 'picked_time', time: '4:00' })
  expect(next).toEqual({ service: 'كشف', time: '4:00', people: 2 })
})

it('القديم زي ما هو', () => {
  visitReducer(visit, { type: 'picked_service', service: 'تنضيف' })
  visitReducer(visit, { type: 'picked_time', time: '4:00' })
  expect(visit).toEqual({ service: 'كشف', time: '11:00', people: 2 })
})

it('حدث مش معروف بيقول اسمه', () => {
  expect(() => visitReducer(visit, { type: 'pick_time' })).toThrow('pick_time')
})
~~~

~~~text npx vitest run src/visit.test.js
 ✓ src/visit.test.js (4 tests)

 Test Files  1 passed (1)
      Tests  4 passed (4)
~~~

الكسر، واللي وقع:

| الكسر | وقع |
|---|---|
| شيل [[time: '']] من [[picked_service]] | خدمة جديدة بتفضّي الميعاد |
| شيل [[...visit]] من [[picked_time]] | الميعاد مبيلمسش الباقي |
| [[visit.time = action.time]]، و [[return visit]] | القديم زي ما هو |
| شيل [[throw]] | حدث مش معروف بيقول اسمه |

مفيش [[render]] ولا شاشة: قيمة وحدث، ونتيجة. والكائن اللي كله خانات بيتقارن بـ [[toEqual]]، فالخانة الناقصة بتبان لوحدها.

**الغلطة الشائعة:** تقارن [[next.service]] بس. كسرة [[...visit]] كانت هتعدّي.` },
            { lvl: "تطبيق", t: R`**مسودة لكل فرع.** بتكتب رسالة للنخيل، وتفتح ورد، وترجع: اللي كتبته راح. خلّي كل فرع يفتكر مسودته، و«ابعت» تفضّي مسودة الفرع المفتوح بس. الـ component كله زي ما هو، ما عدا سطر [[text]]. (من قسم ١)`,
              done: R`اكتب في التلاتة، ولف عليهم: كل واحد بكلامه. وابعت في ورد: النخيل لسه فيها كلامها.`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.text

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', text: '' }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch, text: '' }
    case 'edited':
      return { ...state, text: action.text }
    case 'sent':
      return { ...state, text: '' }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                checks: [
                  { say: R`فرع جديد خانته فاضية، والعنوان بيقول اسمه`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; await type('input', 'أهلًا'); await go('ورد'); return val() === '' && text('label').includes('ورد')` },
                  { say: R`ارجع للنخيل: كلامه موجود`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; await type('input', 'أهلًا يا نخيل'); await go('ورد'); await type('input', 'أهلًا يا ورد'); await go('النخيل'); const a = val(); await go('ورد'); return a === 'أهلًا يا نخيل' && val() === 'أهلًا يا ورد'` },
                  { say: R`«ابعت» بتفضّي الفرع المفتوح بس`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; await type('input', 'واحد'); await go('ورد'); await type('input', 'اتنين'); await go('ابعت'); const a = val(); await go('النخيل'); return a === '' && val() === 'واحد'` },
                  { say: R`الـ reducer مبيعدّلش في القديم`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; const m = exports('drafts'), real = m.draftReducer; let bad = false; m.draftReducer = (s, a) => { const was = JSON.stringify(s), n = real(s, a); if (JSON.stringify(s) !== was) bad = true; return n }; await go('خطوة'); await type('input', 'ab'); await go('ورد'); await type('input', 'c'); await go('خطوة'); return !bad && val() === 'ab'` },
                  { say: R`ولا «ابعت»، وصفحة جديدة بتبدأ من غير المسودات دي`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; const m = exports('drafts'), real = m.draftReducer; let bad = false; m.draftReducer = (s, a) => { const was = JSON.stringify(s), n = real(s, a); if (JSON.stringify(s) !== was) bad = true; return n }; await type('input', 'ab'); await go('ابعت'); await type('input', 'c'); await go('ورد'); await type('input', 'd'); const r = await render(el('App')), q = () => r.querySelector('input'); const a = q().value; await type(q(), 'x'); await click([...r.querySelectorAll('button')].find(b => b.textContent === 'ورد')); return !bad && a === '' && q().value === ''` },
                  { say: R`مسح المسودة بيفضل ممسوح`, run: R`const go = async n => click($$('button').find(b => b.textContent === n)), val = () => $('input').value; await type('input', 'واحد'); await type('input', ''); await go('ورد'); await go('النخيل'); return val() === ''` }
                ],
                bad: [
                  { why: "بيمسح مسودات الباقي", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: { [state.branch]: action.text } }
    case 'sent':
      return { ...state, drafts: { ...state.drafts, [state.branch]: '' } }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "بيعدّل جوه [[drafts]] القديمة", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      state.drafts[state.branch] = action.text
      return { ...state }
    case 'sent':
      return { ...state, drafts: { ...state.drafts, [state.branch]: '' } }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "شال المسح بس: نفس الكلام في كل فرع", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.text

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', text: '' }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, text: action.text }
    case 'sent':
      return { ...state, text: '' }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "«ابعت» بتفضّي الكل", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: { ...state.drafts, [state.branch]: action.text } }
    case 'sent':
      return { ...state, drafts: {} }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "«ابعت» بتعدّل جوه [[drafts]] القديمة", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: { ...state.drafts, [state.branch]: action.text } }
    case 'sent':
      state.drafts[state.branch] = ''
      return { ...state }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "المسودات في متغير برّه: كل الصفحات بتتشارك فيه", code: R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
const all = {}
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      all[state.branch] = action.text
      return { ...state, drafts: { ...all } }
    case 'sent':
      all[state.branch] = ''
      return { ...state, drafts: { ...all } }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` }
                ],
                also: [R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch]

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: { النخيل: '', ورد: '', خطوة: '' } }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: { ...state.drafts, [state.branch]: action.text } }
    case 'sent':
      return { ...state, drafts: { ...state.drafts, [state.branch]: '' } }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                  R`import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts.find(d => d.branch === state.branch)?.text ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: [] }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: [...state.drafts.filter(d => d.branch !== state.branch), { branch: state.branch, text: action.text }] }
    case 'sent':
      return { ...state, drafts: state.drafts.filter(d => d.branch !== state.branch) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useReducer } from 'react'
import { draftReducer, firstDrafts } from './drafts'

const branches = ['النخيل', 'ورد', 'خطوة']

export default function App() {
  const [state, dispatch] = useReducer(draftReducer, firstDrafts)
  const text = state.drafts[state.branch] ?? ''

  return (
    <main>
      {branches.map(b => (
        <button key={b} aria-pressed={b === state.branch} onClick={() => dispatch({ type: 'picked_branch', branch: b })}>{b}</button>
      ))}
      <p>
        <label>رسالة لـ {state.branch}: <input value={text} onChange={e => dispatch({ type: 'edited', text: e.target.value })} /></label>{' '}
        <button onClick={() => dispatch({ type: 'sent' })}>ابعت</button>
      </p>
    </main>
  )
}
//// drafts.js
export const firstDrafts = { branch: 'النخيل', drafts: {} }

export function draftReducer(state, action) {
  switch (action.type) {
    case 'picked_branch':
      return { ...state, branch: action.branch }
    case 'edited':
      return { ...state, drafts: { ...state.drafts, [state.branch]: action.text } }
    case 'sent':
      return { ...state, drafts: { ...state.drafts, [state.branch]: '' } }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

- [[[state.branch]: action.text]] بيكتب في الخانة اللي **اسمها** قيمة [[state.branch]].
- مستويين، فنسختين: [[...state]] و [[...state.drafts]].
- ولا handler اتغير. الصفحة بتقول «اتكتب كذا»، والمكان اللي بيتخزّن فيه شغل الـ reducer.
- **الغلطة الشائعة:** [[state.drafts[state.branch] = …]] وبعدها [[{ ...state }]]. الشاشة صح، والـ [[drafts]] القديمة اتعدّلت.` },
            { lvl: "تحدي", t: R`**رد وصل بعد ما لغيت.** احجز، والغي على طول: بعد لحظة رقم بيظهر. ولو حجزت تاني بعد الإلغاء، رقم الطلب القديم ممكن ييجي مكان الجديد. صلّح [[sendReducer]] بس: الرد يتقبل لو لسه مستنيينه، ولو هو رد المحاولة دي. ومحاولة جديدة تمسح رسالة الغلط. (من قسم ٥)`,
              done: R`احجز والغي: ولا رقم. احجز والغي واحجز: 28، وبعد ثانية لسه 28.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  const isOld = state.status !== 'sending' || action.tryId !== state.tryId

  switch (action.type) {
    case 'submitted':
      return { ...state, status: 'sending', tryId: action.tryId }
    case 'cancelled':
      return { ...state, status: 'typing' }
    case 'got_number':
      return { ...state, status: 'sent', number: action.number }
    case 'failed':
      return { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}`,
                checks: [
                  { say: R`حجز عادي: «بنبعت…»، وبعدها الرقم لوحده`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await click('button'); const a = text().includes('بنبعت'); await pass(700); return a && text('h3') === 'رقمك 27' && !text().includes('بنبعت') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`احجز والغي: مفيش رقم بييجي بعد كده`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await click($$('button')[0]); await click($$('button')[1]); await pass(900); return !$('h3') && !$$('button')[0].disabled } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`احجز والغي واحجز: رقم التانية، والقديم مبيغطّيش`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await click($$('button')[0]); await click($$('button')[1]); await click($$('button')[0]); await pass(1000); return text('h3') === 'رقمك 28' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`ولو القديم وصل الأول: مستنيين التانية لسه`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const { answers } = exports('server'); answers[0].ms = 150; answers[1].ms = 500; await click($$('button')[0]); await click($$('button')[1]); await click($$('button')[0]); await pass(300); const early = !!$('h3'), busy = text().includes('بنبعت'); await pass(300); return !early && busy && text('h3') === 'رقمك 28' } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`فشلت: الرسالة تظهر، ومحاولة جديدة تمسحها`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const { answers } = exports('server'); answers[0].error = 'النت قطع'; await click($$('button')[0]); await pass(700); if (!$('[role=alert]')?.textContent.includes('النت قطع')) return false; await click($$('button')[0]); const gone = !$('[role=alert]'); await pass(700); return gone && text('h3') === 'رقمك 28' && !$('[role=alert]') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`فشل قديم بعد الإلغاء مبيظهرش`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const { answers } = exports('server'); answers[0].error = 'النت قطع'; await click($$('button')[0]); await click($$('button')[1]); await pass(800); return !$('[role=alert]') && !text().includes('بنبعت') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`حدث اسمه غلط بيرمي في كل حالة، مش بيتبلع مع القديم`, run: R`const { sendReducer: r, firstTry } = exports('send'); return ['typing', 'sending', 'sent', 'failed'].every(status => { try { r({ ...firstTry, status, tryId: 1 }, { type: 'got_nmber', tryId: 1 }); return false } catch { return true } })` }
                ],
                bad: [
                  { why: "بيبص على الحالة بس: القديم بيعدّي وقت المحاولة التانية", code: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  const isOld = state.status !== 'sending'

  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
    case 'got_number':
      return isOld ? state : { ...state, status: 'sent', number: action.number }
    case 'failed':
      return isOld ? state : { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}` },
                  { why: "بيبص على الرقم بس: بعد الإلغاء بيظهر", code: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  const isOld = action.tryId !== state.tryId

  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
    case 'got_number':
      return isOld ? state : { ...state, status: 'sent', number: action.number }
    case 'failed':
      return isOld ? state : { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}` },
                  { why: "رسالة الغلط بتفضل", code: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  const isOld = state.status !== 'sending' || action.tryId !== state.tryId

  switch (action.type) {
    case 'submitted':
      return { ...state, status: 'sending', tryId: action.tryId }
    case 'cancelled':
      return { ...state, status: 'typing' }
    case 'got_number':
      return isOld ? state : { ...state, status: 'sent', number: action.number }
    case 'failed':
      return isOld ? state : { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}` },
                  { why: "الفشل القديم لسه بيعدّي", code: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  const isOld = state.status !== 'sending' || action.tryId !== state.tryId

  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
    case 'got_number':
      return isOld ? state : { ...state, status: 'sent', number: action.number }
    case 'failed':
      return { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}` },
                  { why: "الفحص قبل الـ [[switch]]: بيبلع اسم الحدث الغلط كمان", code: R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  const isOld = state.status !== 'sending' || action.tryId !== state.tryId

  if (isOld && action.type !== 'submitted' && action.type !== 'cancelled') return state

  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
    case 'got_number':
      return isOld ? state : { ...state, status: 'sent', number: action.number }
    case 'failed':
      return isOld ? state : { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}` }
                ],
                also: [R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  const isOld = state.status !== 'sending' || action.tryId !== state.tryId

  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing', tryId: state.tryId + 1 }
    case 'got_number':
      return isOld ? state : { ...state, status: 'sent', number: action.number }
    case 'failed':
      return isOld ? state : { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}`,
                  R`import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
  }
  const isMine = state.status === 'sending' && action.tryId === state.tryId
  if (action.type === 'got_number') return isMine ? { ...state, status: 'sent', number: action.number } : state
  if (action.type === 'failed') return isMine ? { ...state, status: 'failed', error: action.error } : state
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useReducer } from 'react'
import { firstTry, sendReducer } from './send'
import { bookNumber } from './server'

export default function App() {
  const [state, dispatch] = useReducer(sendReducer, firstTry)

  async function handleSend() {
    const tryId = state.tryId + 1
    dispatch({ type: 'submitted', tryId })
    try {
      dispatch({ type: 'got_number', tryId, number: await bookNumber() })
    } catch (e) {
      dispatch({ type: 'failed', tryId, error: e.message })
    }
  }

  return (
    <main>
      <button disabled={state.status === 'sending' || state.status === 'sent'} onClick={handleSend}>احجز</button>{' '}
      <button disabled={state.status !== 'sending'} onClick={() => dispatch({ type: 'cancelled' })}>الغي</button>
      {state.status === 'sending' && <p>بنبعت…</p>}
      {state.error && <p role="alert">{state.error}</p>}
      {state.number && <h3>رقمك {state.number}</h3>}
    </main>
  )
}
//// send.js
export const firstTry = { status: 'typing', tryId: 0, number: null, error: null }

export function sendReducer(state, action) {
  const isOld = state.status !== 'sending' || action.tryId !== state.tryId

  switch (action.type) {
    case 'submitted':
      return { status: 'sending', tryId: action.tryId, number: null, error: null }
    case 'cancelled':
      return { ...state, status: 'typing' }
    case 'got_number':
      return isOld ? state : { ...state, status: 'sent', number: action.number }
    case 'failed':
      return isOld ? state : { ...state, status: 'failed', error: action.error }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// server.js
// كل طلب بياخد وقته: الأول بطيء، والتاني أسرع
export const answers = [{ ms: 700, number: 27 }, { ms: 300, number: 28 }]
let sent = 0

export function bookNumber() {
  const answer = answers[sent++ % answers.length]
  return new Promise((resolve, reject) => {
    setTimeout(() => (answer.error ? reject(new Error(answer.error)) : resolve(answer.number)), answer.ms)
  })
}
~~~

- **[[status]] لوحدها مش كفاية:** بعد الإلغاء والحجز من جديد، الحالة [[sending]] فعلًا، والرد اللي وصل بتاع الطلب الأول.
- **[[tryId]] لوحدها مش كفاية:** بعد الإلغاء مفيش محاولة جديدة، فالرقم لسه زي ما هو والرد بيعدّي.
- [[isOld]] بتتحسب مرة، والفحص جوه كل [[case]] جاي من السيرفر. لو كان سطر واحد قبل الـ [[switch]]، حدث اسمه غلط هيتبلع معاه، والـ [[throw]] مش هتوصل.
- **الغلطة الشائعة:** تعمل الفحص في [[handleSend]]. الدالة دي شايلة [[state]] بتاعة الرسمة اللي اتداست فيها، يعني قيمة قديمة.` }
          ],
          sol: R`القاعدة «مفيش زيادة بعد البداية» في الـ reducer: رجّع نفس الـ state، فالشاشة زي ما هي. ومع [['add']] الشاشة بتقف برسالة «حدث مش معروف: add». من غير [[throw]] كانت هتقف برضه، بس برسالة [[Cannot read properties of undefined]] من سطر تاني خالص.`,
          ref: [{ t: "React: useReducer", url: "https://react.dev/reference/react/useReducer" }, { t: "React: Extracting State Logic into a Reducer", url: "https://react.dev/learn/extracting-state-logic-into-a-reducer" }]
        },
        {
          cmd: "useContext",
          title: "وصّل قيمة لأي component في الشجرة من غير props",
          learn: R`توصّل قيمة لأي عمق من غير ما تعدّي على اللي في النص، وتعرف إمتى [[children]] أو props أحسن، وتلاقي ليه component مش شايف القيمة.`,
          out: R`اسم الموظف بيبان على كل زرار في الصالة، ومفيش component في النص يعرف عنه حاجة.`,
          pre: [{ to: "react/children", why: R`أول بديل قبل الـ context` }, { to: "react/lifting state up", why: R`الـ state بتطلع فوق لأقرب أب مشترك` }, { to: "react/React.memo", why: R`شفت هناك context بيرسم component ملفوف` }],
          desc: R`الـ context قيمة بيعرضها component فوق، وأي component تحته يقراها على طول، مهما كان عميق. مناسب لحاجة ناس كتير بعيد عن بعض محتاجاها: الموظف الحالي، أو الثيم، أو اللغة. والـ props لسه الاختيار الأول.`,
          example: R`import { createContext, useContext, useState } from 'react'

const Theme = createContext('light')

function Panel({ title }) {
  const theme = useContext(Theme)
  const style = theme === 'dark' ? { background: '#17323a', color: '#fff' } : { background: '#faf6ec' }
  return <section style={{ ...style, padding: 12, marginTop: 8 }}>{title}: {theme}</section>
}

export default function App() {
  const [theme, setTheme] = useState('light')

  return (
    <main>
      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>بدّل</button>
      <Panel title="برّه" />
      <Theme value={theme}>
        <Panel title="جوه" />
      </Theme>
    </main>
  )
}`,
          try: R`دوس «بدّل» مرتين: أنهي [[Panel]] بيتغير، وليه؟ وبعدها امسح [[value={theme}]] وبص على الاتنين وعلى الـ Console.`,
          flag: "script",
          deep: {
            why: R`قيمة محتاجها ١٠ components في أماكن بعيدة معناها prop بتعدّي على كل اللي في النص. وكل ما تنقل حاجة، تعدّل السلسلة كلها.`,
            how: R`الـ component اللي بينادي [[useContext]] بيدوّر لفوق في الشجرة على أقرب [[<Theme>]]، وياخد [[value]] بتاعتها. ولما [[value]] تتغير ([[Object.is]])، React بترسم كل اللي بيقروها تحتها، حتى لو اللي في النص مترسمش. الـ context نفسه مفيهوش قيمة: هو اسم القناة، وكل provider بيحط قيمته هو.`,
            when: R`قيمة محتاجها ناس بعيد عن بعض، وبتتغير على مهلها.`,
            mistakes: R`تبدأ بيه قبل props و [[children]] (قسم ١). تفتكر إن القيمة الافتراضية بتتغير (قسم ٣). تقرا القيمة في نفس الـ component اللي بيعرضها (قسم ٥).`
          },
          teach: R`## المشكلة: prop بتعدّي على ناس مش محتاجينها

اسم الموظف لازم يبان على زرار النداء. عدّ كام مرة [[staff]] مكتوبة في الكود:

~~~react 180 App.jsx
import { useState } from 'react'

function Hall({ staff }) {
  return (
    <ul>
      <Row name="سلمى" staff={staff} />
      <Row name="كريم" staff={staff} />
    </ul>
  )
}

function Row({ name, staff }) {
  return <li>{name} <CallButton staff={staff} /></li>
}

function CallButton({ staff }) {
  return <button>نادي ({staff})</button>
}

export default function App() {
  const [staff, setStaff] = useState('هبة')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>
      <Hall staff={staff} />
    </main>
  )
}
~~~

[[Hall]] و [[Row]] مش بيستخدموها. بيوصّلوها وبس. اسمها prop drilling، ومع ٦ مستويات، prop جديدة تتكتب في ٦ أماكن.

---

## ١. قبل الـ context: props، وبعدها [[children]]

- **مستويين تلاتة؟** سيب الـ props. اللي يقرا الكود يشوف كل قيمة رايحة فين.
- **component في النص بيغلّف بس؟** خليه ياخد [[children]]. اللي معاه القيمة يكتب اللي محتاجها بنفسه:

~~~jsx
<Hall>
  <Row name="سلمى" action={<CallButton staff={staff} />} />
</Hall>
~~~

[[Hall]] و [[Row]] مبقوش يعرفوا [[staff]]. ده بيكفي في صفحات كتير. ولو القيمة محتاجها ١٠ أماكن بعيد عن بعض، هنا الـ context.

---

## ٢. ٣ خطوات

### اعمله في ملف لوحده

~~~js contexts.js
import { createContext } from 'react'

export const Staff = createContext('مفيش حد')
~~~

اللي بيعرض القيمة واللي بيقراها بيستوردوا نفس [[Staff]]. ملف لوحده، لأن الـ lint بيرفض [[export]] لـ context جنب component.

### اقراه من أي عمق

~~~jsx
const staff = useContext(Staff)
~~~

### اعرض القيمة من فوق

الـ context نفسه بيتكتب كـ component، والقيمة في [[value]]:

~~~react 180 App.jsx
import { useContext, useState } from 'react'
import { Staff } from './contexts'

function Hall() {
  return (
    <ul>
      <Row name="سلمى" />
      <Row name="كريم" />
    </ul>
  )
}

function Row({ name }) {
  return <li>{name} <CallButton /></li>
}

function CallButton() {
  const staff = useContext(Staff)
  return <button>نادي ({staff})</button>
}

export default function App() {
  const [staff, setStaff] = useState('هبة')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>
      <Staff value={staff}>
        <Hall />
      </Staff>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext('مفيش حد')
~~~

[[<Staff value={…}>]] ده اسمه **provider**. اللي في النص رجعوا نضاف.

---

## ٣. القيمة بتتغير إزاي؟

[['مفيش حد']] في [[createContext]] ثابتة: بتظهر لما مفيش provider فوق، ومفيش حاجة بتغيّرها. اللي بيتغير هو [[value]]. حط فيها state زي فوق، وكل [[setStaff]] بترسم كل اللي بيقروا.

واللي تحت عايز يغيّر؟ ابعتله دالة في نفس الـ context: [[value={{ staff, setStaff }}]]. (الـ object ده جديد كل رسمة، والدرس الجاي بيقيس تمنه.)

---

## ٤. جزء من الشجرة بقيمة تانية

القارئ بياخد **أقرب** provider فوقه. يعني تقدر تغيّر القيمة لجزء بس، من غير ما تلمس الباقي. وممكن component يقرا القيمة ويعرض غيرها للي جواه:

~~~react 230 App.jsx
import { createContext, useContext } from 'react'

const Level = createContext(1)

function Heading({ children }) {
  const level = useContext(Level)
  const Tag = 'h' + level
  return <Tag>{children} ({Tag})</Tag>
}

function Section({ children }) {
  const level = useContext(Level)
  return <Level value={level + 1}><section>{children}</section></Level>
}

export default function App() {
  return (
    <main>
      <Heading>عيادة النخيل</Heading>
      <Section>
        <Heading>الخدمات</Heading>
        <Section>
          <Heading>تنضيف</Heading>
        </Section>
      </Section>
    </main>
  )
}
~~~

نفس [[Heading]]، وكل واحد عرف مستواه من مكانه. انقل قسم كامل جوه قسم تاني: عنوانه بينزل مستوى لوحده.

---

## ٥. «مش شايف القيمة»: ٣ أسباب، ونتيجتين

توقّع كل سطر هيكتب إيه، وبعدها شغّل. فيه سببين مختلفين بنفس النتيجة:

~~~react 200 App.jsx
import { createContext, useContext } from 'react'

const Staff = createContext('مفيش حد')

function Name({ from }) {
  return <p>{from}: {String(useContext(Staff))}</p>
}

function Desk() {
  const staff = useContext(Staff)
  return (
    <Staff value="هبة">
      <p>جوه نفس الـ component: {staff}</p>
      <Name from="ابن جواه" />
    </Staff>
  )
}

export default function App() {
  return (
    <main>
      <Name from="من غير provider" />
      <Staff><Name from="من غير value" /></Staff>
      <Desk />
    </main>
  )
}
~~~

### من غير provider: القيمة الافتراضية

«مفيش حد». ممكن تبقى قيمة مفيدة ([['light']])، وممكن تخبّي إنك نسيت الـ provider. لو ملهاش معنى، ابدأ بـ [[null]].

### provider من غير [[value]]: ‏[[undefined]]

لقى provider، فمبصش على الافتراضية. ونفس الشكل لو كتبت [[staff={…}]] بدل [[value]]. الـ Console بيقول:

~~~text الـ Console
The $__btvalue$__bt prop is required for the $__bt<Context.Provider>$__bt. Did you misspell it or forget to pass it?
~~~

### الـ provider جوه نفس الـ component

[[Desk]] شاف «مفيش حد»، وابنه شاف «هبة». [[useContext]] بتدوّر **فوق** الـ component، مش في الـ JSX اللي هو بيرجّعه. طلّع الـ provider للأب.

---

## ٦. يستاهل context؟

- **أيوه:** الثيم، والموظف الحالي، واللغة، والصفحة المفتوحة، و state محتاجها ناس كتير بعيد (الدرس الجاي).
- **لأ:** قيمة محتاجها أب وابنه. أو حاجة بتتغير مع كل حرف، وكل الصفحة بتقراها.
- **بيانات من سيرفر؟** ليها تحميل وغلط وتجديد، والـ context مبيعملش ولا واحدة. درس «useQuery».

---

## الخلاصة

- [[createContext]] في ملف، والـ provider فوق، و [[useContext(Staff)]] تحت.
- أقرب provider **فوق** بيكسب. ومن غيره: الافتراضية.
- props الأول، وبعدها [[children]]، وبعدها context.

---

## للرجوع: من جوه، والباقي

### [[createContext(defaultValue)]]

بتتنادى برّه أي component، وبترجّع object. مفيهوش القيمة، ده اسم القناة بس.

- **الـ provider:** [[<Staff value={…}>]] من React 19. في كود أقدم هتلاقي [[<Staff.Provider value={…}>]]، وهي نفس الحاجة.
- **[[<Staff.Consumer>]]:** قراية بالطريقة القديمة، جواها دالة: [[{staff => <p>{staff}</p>}]]. في كود جديد [[useContext]].

### [[useContext(SomeContext)]]

hook عادي: في أول الـ component، مش جوه [[if]]. (اللي بتتنادى جوه [[if]] اسمها [[use]]، في درس «use(Promise)».) بترجّع [[value]] بتاعة أقرب provider، والـ component بيترسم لوحده لما تتغير.

### [[memo]] مبتمنعش القيمة الجديدة

component ملفوف في [[memo]] وبيقرا context بيترسم مع كل قيمة جديدة. [[memo]] بتقارن الـ props بس. التجربة في درس «React.memo».

### نسختين من نفس الـ context

الملف اتنسخ، أو اتستورد من مسارين بيطلعوا نسختين (بيحصل مع symlinks وإعدادات build). كل [[createContext]] قناة لوحدها، حتى لو الاسم واحد:

~~~react 100 App.jsx
import { useContext } from 'react'
import { Staff } from './contexts'
import { Staff as OtherStaff } from './shared/contexts'

function Name() {
  return <p>{useContext(OtherStaff)}</p>
}

export default function App() {
  console.log('نفس الـ context؟', Staff === OtherStaff)
  return <Staff value="هبة"><Name /></Staff>
}
//// contexts.js
import { createContext } from 'react'
export const Staff = createContext('مفيش حد')
//// shared/contexts.js
import { createContext } from 'react'
export const Staff = createContext('مفيش حد')
~~~

الـ provider موجود، وفوقه، وبقيمة، ولسه «مفيش حد». السطر ده بيكشفها: [[false]] يعني قناتين. سيب ملف واحد، والكل يستورد منه.`,
          lines: [
            R`هات الاتنين: واحدة تعمل القناة، وواحدة تقراها.`,
            R`القناة، و [['light']] لما مفيش provider فوق القارئ.`,
            R`أي component، في أي عمق.`,
            R`اقرا من أقرب provider فوق.`,
            R`ألوان على حسب القيمة اللي وصلت.`,
            R`بيكتب القيمة اللي شافها.`,
            R`قفلة [[Panel]].`,
            R`الـ component اللي فوق كل ده.`,
            R`القيمة اللي بتتغير state عادية.`,
            R`من هنا اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين الباقي.`,
            R`بيغيّر الـ state بس، ومش بيكلم [[Panel]].`,
            R`دي برّه الـ provider، فبتشوف الافتراضية.`,
            R`اعرض القيمة لكل اللي جواه.`,
            R`ودي جواه، فبتشوف قيمة الـ state.`,
            R`آخر الجزء اللي بيشوف القيمة.`,
            R`قفلة العنصر اللي حوالين الكل.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**props، ولا [[children]]، ولا context؟** لكل حالة اختار واحدة، وقول ليه في جملة. (من قسم ١ و ٦)

1. [[PriceTag]] محتاج [[price]] من الأب اللي فوقه على طول.
2. ١٢ component في أماكن مختلفة محتاجين لغة الصفحة.
3. [[Card]] بيرسم إطار، وجواه مرة صورة ومرة فورم. وبيستقبل [[photo]] و [[form]] وبيوصّلهم وبس.
4. خانة البحث، وكل حرف فيها. القايمة اللي جنبها بس محتاجاه.
5. قايمة الحجوزات من السيرفر، ومحتاجاها ٣ شاشات.`,
              done: R`٥ إجابات، وكل واحدة بجملة عن **مين** محتاج القيمة.`,
              sol: R`| | الاختيار | ليه |
|---|---|---|
| 1 | props | خطوة واحدة، وواضحة |
| 2 | context | ناس كتير، بعيد عن بعض، وبتتغير نادر |
| 3 | [[children]] | [[Card]] بيغلّف، ومش محتاج يعرف جواه إيه |
| 4 | props من أب مشترك | اتنين جنب بعض، وبتتغير مع كل حرف |
| 5 | ولا واحدة لوحدها | محتاجة تحميل وغلط وتجديد: أداة لبيانات السيرفر |

**الغلطة الشائعة:** «محتاجينها في كذا مكان» تبقى context على طول. اسأل الأول: هو في كذا مكان، ولا بيعدّي على كذا مكان؟` },
            { lvl: "تطبيق", t: R`**[[size]] بتعدّي على اتنين.** انقلها لـ context اسمه [[PhotoSize]] في [[contexts.js]]، و [[Photo]] تقراه. [[Gallery]] و [[Place]] ميبقاش فيهم كلمة [[size]]. (من قسم ٢)`,
              done: R`العلامة بتكبّر التلاتة وبترجّعهم، و [[size]] مش في [[Gallery]] ولا [[Place]].`,
              work: { react: true, h: 190, file: "App.jsx",
                start: R`import { useState } from 'react'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery({ size }) {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} size={size} />)}</ul>
}

function Place({ name, size }) {
  return <li><Photo name={name} size={size} /></li>
}

function Photo({ name, size }) {
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <Gallery size={isLarge ? 160 : 90} />
    </main>
  )
}
//// contexts.js
// اعمل PhotoSize هنا`,
                checks: [
                  { say: R`٣ صور، بعرض 90`, run: R`return $$('.photo').length === 3 && $$('.photo').every(p => p.style.width === '90px')` },
                  { say: R`العلامة بتخلّيهم 160، وشيلها بيرجّعهم`, run: R`const w = () => $$('main .photo').map(p => p.style.width).join(), C = exports('contexts').PhotoSize; if (!C) throw new Error('مفيش PhotoSize طالعة من contexts.js'); await click('input'); const a = w(); await click('input'); return a === '160px,160px,160px' && w() === '90px,90px,90px'` },
                  { say: R`[[Photo]] بتقرا من [[PhotoSize]]: أي قيمة فوقها بتبان`, run: R`const w = () => $$('main .photo').map(p => p.style.width).join(), C = exports('contexts').PhotoSize; if (!C) throw new Error('مفيش PhotoSize طالعة من contexts.js'); const p = await render(el(C, { value: 47 }, el('Photo', { name: 'تجربة' }))); return p.querySelector('.photo')?.style.width === '47px'` },
                  { say: R`[[Gallery]] و [[Place]] مبيوصّلوش حاجة`, run: R`const all = [...made('App').filter(x => x.name === 'Gallery'), ...made('Gallery').filter(x => x.name === 'Place'), ...made('Place').filter(x => x.name === 'Photo')]; return all.length >= 3 && all.every(x => Object.keys(x.props).join() === (x.name === 'Gallery' ? '' : 'name'))` },
                  { say: R`القيمة الجديدة بتبان من أول رسمة`, run: R`const w = () => $$('main .photo').map(p => p.style.width).join(), C = exports('contexts').PhotoSize; if (!C) throw new Error('مفيش PhotoSize طالعة من contexts.js'); const keep = component('useRef'), after = component('useLayoutEffect'); let drawn = ''; const T = ({ size }) => { const box = keep(null); after(() => { drawn = box.current.querySelector('.photo')?.style.width }); return el(C, { value: size }, el('div', { ref: box }, el('Photo', { name: 'تجربة' }))) }; const r = await render(el(T, { size: 47 })); const a = drawn; await r.set({ size: 63 }); return a === '47px' && drawn === '63px'` }
                ],
                bad: [
                  { why: "لسه بتتبعت prop، والـ context للزينة", code: R`import { useState } from 'react'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery({ size }) {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} size={size} />)}</ul>
}

function Place({ name, size }) {
  return <li><Photo name={name} size={size} /></li>
}

function Photo({ name, size }) {
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <Gallery size={isLarge ? 160 : 90} />
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'
export const PhotoSize = createContext(90)` },
                  { why: "غيّر الافتراضية بدل [[value]]: الصفحة ثابتة", code: R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize)
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <Gallery />
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)` },
                  { why: "متغير برّه بدل context", code: R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const shared = { size: 90 }
const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = shared.size
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  shared.size = isLarge ? 160 : 90
  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize value={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)` },
                  { why: "الاسم [[size]] بدل [[value]]", code: R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize)
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize size={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)` },
                  { why: "الـ provider جوه [[Gallery]]: لسه بتاخد [[size]]", code: R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery({ size }) {
  return <PhotoSize value={size}><ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul></PhotoSize>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize)
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <Gallery size={isLarge ? 160 : 90} />
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)` },
                  { why: "[[Photo]] بتنسخ القيمة في state وتظبطها بـ effect", code: R`import { useContext, useEffect, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const now = useContext(PhotoSize)
  const [size, setSize] = useState(now)
  useEffect(() => setSize(now), [now])
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize value={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)` }
                ],
                also: [R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize) + 'px'
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize value={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext('90')`,
                  R`import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize)
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize.Provider value={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize.Provider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)`]
              },
              sol: R`~~~react 190 الحل App.jsx
import { useContext, useState } from 'react'
import { PhotoSize } from './contexts'

const places = [
  { id: 1, name: 'الاستقبال' },
  { id: 2, name: 'غرفة الكشف' },
  { id: 3, name: 'الانتظار' },
]

function Gallery() {
  return <ul>{places.map(p => <Place key={p.id} name={p.name} />)}</ul>
}

function Place({ name }) {
  return <li><Photo name={name} /></li>
}

function Photo({ name }) {
  const size = useContext(PhotoSize)
  return <div className="photo" style={{ width: size, height: 40, background: '#ffc247' }}>{name}</div>
}

export default function App() {
  const [isLarge, setIsLarge] = useState(false)

  return (
    <main>
      <label><input type="checkbox" checked={isLarge} onChange={e => setIsLarge(e.target.checked)} /> صور كبيرة</label>
      <PhotoSize value={isLarge ? 160 : 90}>
        <Gallery />
      </PhotoSize>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const PhotoSize = createContext(90)
~~~

- [[App]] صاحب الـ state زي ما هو. اللي اتغير طريقة التوصيل بس.
- [[createContext(90)]]: لو حد رسم [[Photo]] من غير provider، هتطلع بالمقاس العادي.
- **الغلطة الشائعة:** تعدّل الرقم اللي في [[createContext]] وتستنى الصفحة تتحرك. دي قيمة احتياطي، ومفيش حاجة بتغيّرها وقت التشغيل.` },
            { lvl: "سريع", t: R`**توقّع الخمس سطور.** اكتبهم على ورقة، وبعدها افتح الحل وقارن. (من قسم ٤ و ٥)

~~~jsx
const Staff = createContext('مفيش حد')

function Name() {
  return <p>{String(useContext(Staff))}</p>
}

export default function App() {
  return (
    <main>
      <Name />
      <Staff value="هبة">
        <Name />
        <Staff value="عمر">
          <Name />
        </Staff>
        <Staff value={null}>
          <Name />
        </Staff>
        <Name />
      </Staff>
    </main>
  )
}
~~~`,
              done: R`٥ كلمات بالترتيب، ومعاهم السبب للرابعة.`,
              sol: R`~~~react 200 App.jsx
import { createContext, useContext } from 'react'

const Staff = createContext('مفيش حد')

function Name() {
  return <p>{String(useContext(Staff))}</p>
}

export default function App() {
  return (
    <main>
      <Name />
      <Staff value="هبة">
        <Name />
        <Staff value="عمر">
          <Name />
        </Staff>
        <Staff value={null}>
          <Name />
        </Staff>
        <Name />
      </Staff>
    </main>
  )
}
~~~

«مفيش حد»، هبة، عمر، [[null]]، هبة.

- الرابعة [[null]] مش «هبة» ولا «مفيش حد». أقرب provider كسب، وقيمته [[null]]. الافتراضية بتظهر لما مفيش provider **خالص**.
- الخامسة رجعت «هبة»: القيمة الجديدة لحد قفلة [[</Staff>]] بتاعتها بس.` },
            { lvl: "تطبيق", t: R`**فاتورة فيها ٣ أغلاط context.** اسم الموظف فاضي فوق، و«الكاشير» فاضي، والعملة مش باينة في السطرين. صلّح الترتيب والأسماء، من غير ما تضيف prop جديدة. (من قسم ٥)`,
              done: R`الاسم في مكانين، والعملة في مكانين، والزرارين بيغيّروا الأربعة.`,
              work: { react: true, h: 210, file: "App.jsx",
                start: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Header />
      <Staff staff={staff}>
        <Bill money={money} />
        <Total amount={550} />
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill({ money }) {
  return (
    <Money value={money}>
      <p id="bill">كشف 300 {useContext(Money)}</p>
    </Money>
  )
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)`,
                checks: [
                  { say: R`اسم الموظف في العنوان وفي الإجمالي`, run: R`return text('h3').includes('هبة') && text('#total').includes('الكاشير هبة')` },
                  { say: R`العملة في السطرين`, run: R`return text('#bill').includes('300 جنيه') && text('#total').includes('550 جنيه')` },
                  { say: R`«بدّل الوردية» بتغيّر الاسم في المكانين`, run: R`await click($$('button')[0]); return text('h3').includes('عمر') && text('#total').includes('عمر')` },
                  { say: R`«بدّل العملة» بتغيّر السطرين`, run: R`await click($$('button')[1]); return text('#bill').includes('دولار') && text('#total').includes('دولار') && !text('main p').includes('جنيه')` },
                  { say: R`التلاتة بيقروا من الـ context، مش من props`, run: R`const { Staff: S, Money: M } = exports('contexts'); const r = await render(el(S, { value: 'ليلى' }, el(M, { value: 'ريال' }, el('Header'), el('Bill'), el('Total', { amount: 7 })))); const t = text(r); return t.includes('الاستقبال: ليلى') && t.includes('300 ريال') && t.includes('7 ريال') && t.includes('الكاشير ليلى')` },
                  { say: R`الـ Console من غير أحمر`, run: R`return !!$('h3') && logs('error').length === 0` }
                ],
                bad: [
                  { why: "[[Header]] لسه برّه الـ provider", code: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Header />
      <Staff value={staff}>
        <Money value={money}>
          <Bill />
          <Total amount={550} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)` },
                  { why: "القيمة اتكتبت في [[createContext]]", code: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Header />
      <Staff staff={staff}>
        <Bill money={money} />
        <Total amount={550} />
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill({ money }) {
  return (
    <Money value={money}>
      <p id="bill">كشف 300 {useContext(Money)}</p>
    </Money>
  )
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext('هبة')
export const Money = createContext('جنيه')` },
                  { why: "ابعتها props وخلاص", code: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Staff value={staff}>
        <Money value={money}>
          <Header staff={staff} />
          <Bill />
          <Total amount={550} money={money} staff={staff} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header({ staff }) {
  return <h3>على الاستقبال: {staff}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount, money, staff }) {
  return <p id="total">الإجمالي {amount} {money}، الكاشير {staff}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)` },
                  { why: "لسه بيقرا ويعرض في نفس الـ component", code: R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Bill />
      <Staff value={staff}>
        <Money value={money}>
          <Header />
          <Total amount={550} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  return <Money value="جنيه"><p id="bill">كشف 300 {useContext(Money)}</p></Money>
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)` }
                ],
                also: [R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Money value={money}>
        <Staff value={staff}>
          <Header />
          <Bill />
          <Total amount={550} />
        </Staff>
      </Money>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)`,
                  R`import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Staff value={staff}>
        <Money value={money}>
          <Header />
          <Bill />
          <Total amount={550} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount }) {
  const money = useContext(Money)
  const staff = useContext(Staff)
  return <p id="total">الإجمالي {amount} {money}، الكاشير {staff}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)`]
              },
              sol: R`~~~react 210 الحل App.jsx
import { useState } from 'react'
import { Bill, Header, Total } from './parts'
import { Money, Staff } from './contexts'

export default function App() {
  const [staff, setStaff] = useState('هبة')
  const [money, setMoney] = useState('جنيه')

  return (
    <main>
      <button onClick={() => setStaff(staff === 'هبة' ? 'عمر' : 'هبة')}>بدّل الوردية</button>{' '}
      <button onClick={() => setMoney(money === 'جنيه' ? 'دولار' : 'جنيه')}>بدّل العملة</button>
      <Staff value={staff}>
        <Money value={money}>
          <Header />
          <Bill />
          <Total amount={550} />
        </Money>
      </Staff>
    </main>
  )
}
//// parts.jsx
import { useContext } from 'react'
import { Money, Staff } from './contexts'

export function Header() {
  return <h3>على الاستقبال: {useContext(Staff)}</h3>
}

export function Bill() {
  const money = useContext(Money)
  return <p id="bill">كشف 300 {money}</p>
}

export function Total({ amount }) {
  return <p id="total">الإجمالي {amount} {useContext(Money)}، الكاشير {useContext(Staff)}</p>
}
//// contexts.js
import { createContext } from 'react'

export const Staff = createContext(null)
export const Money = createContext(null)
~~~

| العرض | السبب |
|---|---|
| العنوان فاضي | [[Header]] كان فوق الـ provider، مش جواه |
| «الكاشير» فاضي | [[staff={staff}]] بدل [[value={staff}]] |
| [[Bill]] من غير عملة | بيعرض [[Money]] وبيقراها في نفس الـ component |
| الإجمالي من غير عملة | الـ provider كان جوه [[Bill]]، و [[Total]] أخوه |

الأربعة طلعوا [[null]] أو [[undefined]]، و React مبتكتبش ولا واحدة. لما قيمة context تختفي، اطبعها بـ [[String(…)]]: [[null]] معناها «مفيش provider»، و [[undefined]] معناها «provider من غير [[value]]».

**الغلطة الشائعة:** تحط القيمة في [[createContext('هبة')]]. الشاشة بتتصلّح، والزراير مبتعملش حاجة.` },
            { lvl: "تطبيق", t: R`**نفس القايمة، بعملة تانية.** «للسياح» لازم تطلع بالدولار، والفوقانية بالجنيه، ونفس [[PriceList]] في المكانين من غير prop جديدة. حط العلامة والسعر في context اسمه [[Money]]، و [[Price]] تحسب وتقرّب لأقرب رقم صحيح. (من قسم ٤)`,
              done: R`فوق 300 و 450 جنيه، وتحت 6 و 9 دولار. غيّر السعر لـ 0.03: اللي تحت بس بيتغير.`,
              work: { react: true, h: 330, file: "App.jsx",
                start: R`import { useState } from 'react'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  return <b>{amount} جنيه</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>الجنيه بكام دولار <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <PriceList title="للسياح" />
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext(null)`,
                checks: [
                  { say: R`فوق: 300 جنيه و 450 جنيه`, run: R`const s = $$('section')[0].textContent; return s.includes('300 جنيه') && s.includes('450 جنيه')` },
                  { say: R`تحت: 6 دولار و 9 دولار`, run: R`const s = $$('section')[1].textContent; return s.includes('6 دولار') && s.includes('9 دولار') && !s.includes('جنيه')` },
                  { say: R`سعر جديد بيغيّر اللي تحت بس`, run: R`await type('input', '0.03'); const [a, b] = $$('section').map(s => s.textContent); return a.includes('300 جنيه') && b.includes('9 دولار') && b.includes('14 دولار')` },
                  { say: R`[[PriceList]] مخدتش غير العنوان`, run: R`return made('App').filter(x => x.name === 'PriceList').every(x => Object.keys(x.props).join() === 'title') && made('PriceList').filter(x => x.name === 'Price').every(x => Object.keys(x.props).join() === 'amount')` }
                ],
                bad: [
                  { why: "provider حوالين الاتنين", code: R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <label>الجنيه بكام دولار <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="الأسعار" />
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })` },
                  { why: "بيبص على العنوان", code: R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount, isDollar }) {
  useContext(Money)
  const sign = isDollar ? 'دولار' : 'جنيه', rate = isDollar ? 0.02 : 1
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  const isDollar = title === 'للسياح'
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} isDollar={isDollar} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>الجنيه بكام دولار <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })` },
                  { why: "السعر مكتوب بالإيد", code: R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>الجنيه بكام دولار <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: 0.02 }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })` },
                  { why: "العلامة اتغيرت والسعر لأ", code: R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{amount} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>الجنيه بكام دولار <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })` }
                ],
                also: [R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <Money value={{ sign: 'جنيه', rate: 1 }}>
        <PriceList title="الأسعار" />
      </Money>
      <label>الجنيه بكام دولار <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext(null)`,
                  R`import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const rate = useContext(Money)
  return <b>{rate ? (amount * rate).toFixed(0) + ' دولار' : amount + ' جنيه'}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>الجنيه بكام دولار <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={Number(rate)}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext(null)`]
              },
              sol: R`~~~react 330 الحل App.jsx
import { useContext, useState } from 'react'
import { Money } from './contexts'

const services = [{ name: 'كشف', price: 300 }, { name: 'تنضيف', price: 450 }]

function Price({ amount }) {
  const { sign, rate } = useContext(Money)
  return <b>{Math.round(amount * rate)} {sign}</b>
}

function PriceList({ title }) {
  return (
    <section>
      <h3>{title}</h3>
      {services.map(s => <p key={s.name}>{s.name}: <Price amount={s.price} /></p>)}
    </section>
  )
}

export default function App() {
  const [rate, setRate] = useState(0.02)

  return (
    <main>
      <PriceList title="الأسعار" />
      <label>الجنيه بكام دولار <input value={rate} onChange={e => setRate(e.target.value)} /></label>
      <Money value={{ sign: 'دولار', rate: Number(rate) }}>
        <PriceList title="للسياح" />
      </Money>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Money = createContext({ sign: 'جنيه', rate: 1 })
~~~

- الافتراضية هنا مفيدة: [[{ sign: 'جنيه', rate: 1 }]]، فالقايمة الفوقانية شغالة من غير provider.
- القايمة اللي تحت نفس الـ component بالظبط. اللي اتغير مكانها.
- **الغلطة الشائعة:** [[if (title === 'للسياح')]] جوه [[PriceList]]. يوم ما العنوان يتغير، الأسعار تتغير معاه.` },
            { lvl: "تحدي", t: R`**رسالة من أي زرار.** «احفظ» بيعمل [[alert]]، وبيوقف الصفحة. خلّي [[NotesProvider]] يعرض **دالة** في context اسمه [[Notes]]، وأي زرار يبعتلها نص. النصوص تظهر في [[#notes]]، وكل واحدة ليها ✕ بيمسحها هي بس. [[Hall]] و [[Row]] زي ما هما. (من قسم ٣)`,
              done: R`احفظ سلمى مرتين وكريم مرة: ٣ رسايل. ✕ على اللي في النص بيسيب الاتنين التانيين. ومفيش تحذير [[key]].`,
              work: { react: true, h: 220, file: "App.jsx",
                start: R`import { useState } from 'react'

function SaveButton({ name }) {
  return <button onClick={() => alert('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  return (
    <>
      {children}
      <ul id="notes" role="status"></ul>
    </>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)`,
                checks: [
                  { say: R`«احفظ» جنب سلمى بيكتب رسالة فيها اسمها`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); await click(saves()[0]); return notes().length === 1 && notes()[0].textContent.includes('سلمى')` },
                  { say: R`٣ دوسات، ٣ رسايل بالترتيب`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); await click(saves()[0]); await click(saves()[1]); await click(saves()[0]); const t = notes().map(n => n.textContent); return t.length === 3 && t[0].includes('سلمى') && t[1].includes('كريم') && t[2].includes('سلمى')` },
                  { say: R`✕ بيمسح رسالته هي بس، والرسايل الجديدة لسه بتوصل`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); for (const i of [0, 1, 0, 1]) await click(saves()[i]); if (notes().length !== 4) throw new Error('بعد ٤ دوسات المفروض ٤ رسايل'); await click(notes()[1].querySelector('button')); const a = notes().map(n => n.textContent); await click(saves()[1]); return a.length === 3 && a[0].includes('سلمى') && a[1].includes('سلمى') && a[2].includes('كريم') && notes().length === 4 && logs('error').length === 0` },
                  { say: R`الدالة جاية من [[Notes]]`, run: R`const C = exports('contexts').Notes, got = []; const r = await render(el(C, { value: new Proxy(t => got.push(t), { get: (f, k) => (typeof k === 'string' ? f : f[k]) }) }, el('SaveButton', { name: 'ليلى' }))); await click(r.querySelector('button')); return got.length === 1 && String(got[0]).includes('ليلى')` },
                  { say: R`ولا [[alert]]، ولا أحمر في الـ Console`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); await click(saves()[0]); await click(saves()[0]); return notes().length === 2 && logs('error').length === 0 && !logs().some(l => l.includes('alert'))` },
                  { say: R`رسالتين من دوسة واحدة: الاتنين يبانوا، ومن غير أحمر`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); const C = exports('contexts').Notes; if (!component('NotesProvider')) throw new Error('مفيش NotesProvider في App.jsx'); const r = await render(el('NotesProvider', {}, el(C.Consumer, {}, v => el('button', { id: 'two', onClick: () => { const f = typeof v === 'function' ? v : Object.values(v ?? {}).find(x => typeof x === 'function'); f('واحد'); f('اتنين') } }, 'اتنين')))); await click(r.querySelector('#two')); const t = r.querySelector('#notes').textContent; return t.includes('واحد') && t.includes('اتنين') && logs('error').length === 0` },
                  { say: R`رسالة جديدة مبتبنيش القديمة من الأول`, run: R`const saves = () => $$('main button').filter(b => b.textContent === 'احفظ'), notes = () => $$('#notes li'); await click(saves()[0]); const first = notes()[0]; await click(saves()[0]); return notes().length === 2 && notes()[0] === first` }
                ],
                bad: [
                  { why: "[[key]] مكرر: نفس النص مرتين", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [...old, { id: (old.at(-1)?.id ?? 0) + 1, text }])
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.text}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` },
                  { why: "✕ بيمسح كل اللي بنفس النص", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [...old, { id: (old.at(-1)?.id ?? 0) + 1, text }])
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.text !== n.text))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` },
                  { why: "رسالة واحدة بس بتفضل", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [{ id: (old.at(-1)?.id ?? 0) + 1, text }])
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` },
                  { why: "الـ id من طول القايمة، وبيتكرر بعد المسح", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [...old, { id: old.length + 1, text }])
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` },
                  { why: "الـ id من state تانية: رسالتين من دوسة واحدة بنفس الرقم", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])
  const [nextId, setNextId] = useState(1)

  function notify(text) {
    setNotes(old => [...old, { id: nextId, text }])
    setNextId(nextId + 1)
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` },
                  { why: "[[key]] عشوائي: كل الرسايل بتتبني من الأول", code: R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [...old, { id: (old.at(-1)?.id ?? 0) + 1, text }])
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={Math.random()}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)` }
                ],
                also: [R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [...old, { id: crypto.randomUUID(), text }])
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)`,
                  R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const { notify } = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [...old, { id: (old.at(-1)?.id ?? 0) + 1, text }])
  }

  return (
    <Notes value={{ notify }}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)`,
                  R`import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const { addNote: notify } = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [...old, { id: (old.at(-1)?.id ?? 0) + 1, text }])
  }

  return (
    <Notes value={{ addNote: notify }}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)`]
              },
              sol: R`~~~react 220 الحل App.jsx
import { useContext, useState } from 'react'
import { Notes } from './contexts'

function SaveButton({ name }) {
  const notify = useContext(Notes)
  return <button onClick={() => notify('اتحفظ: ' + name)}>احفظ</button>
}

function Row({ name }) {
  return <li>{name} <SaveButton name={name} /></li>
}

function Hall() {
  return <ul><Row name="سلمى" /><Row name="كريم" /></ul>
}

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([])

  function notify(text) {
    setNotes(old => [...old, { id: (old.at(-1)?.id ?? 0) + 1, text }])
  }

  return (
    <Notes value={notify}>
      {children}
      <ul id="notes" role="status">
        {notes.map(n => (
          <li key={n.id}>
            {n.text} <button aria-label={'اقفل ' + n.text} onClick={() => setNotes(old => old.filter(x => x.id !== n.id))}>✕</button>
          </li>
        ))}
      </ul>
    </Notes>
  )
}

export default function App() {
  return (
    <main>
      <NotesProvider>
        <Hall />
      </NotesProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Notes = createContext(null)
~~~

- القيمة في الـ context ممكن تبقى دالة. الزرار مش محتاج يعرف الرسايل فين ولا شكلها إيه.
- الـ state في [[NotesProvider]]، و [[Hall]] جاي [[children]]: رسالة جديدة بترسم القايمة. [[SaveButton]] كمان بيترسم، لأن [[notify]] دالة جديدة كل رسمة. (الدرس الجاي بيقيس ده.)
- **الغلطة الشائعة:** [[key={n.text}]]. نفس الرسالة مرتين يعني نفس الـ key، والـ Console بيشتكي. ونفس المشكلة لو الـ id هو [[old.length + 1]]: امسح واحدة، والجديدة هتاخد رقم موجود.
- الـ id بيتحسب من [[old]] جوه [[setNotes]]، مش من state تانية. لو كان [[useState(1)]] وبيزيد، رسالتين من دوسة واحدة هياخدوا نفس الرقم: الاتنين بيقروا قيمة نفس الرسمة.` }
          ],
          sol: R`«جوه» بس. «برّه» مفيش provider فوقه، فبيقرا [['light']] الافتراضية، ودي مبتتغيرش. ومن غير [[value]]: «برّه» لسه [[light]]، و«جوه» مكتوب جنبه فاضي: القيمة [[undefined]]، و React مبترسمش [[undefined]]. والـ Console بيقول إن [[value]] ناقصة.`,
          ref: [{ t: "React: useContext", url: "https://react.dev/reference/react/useContext" }, { t: "React: createContext", url: "https://react.dev/reference/react/createContext" }, { t: "React: Passing Data Deeply with Context", url: "https://react.dev/learn/passing-data-deeply-with-context" }]
        },
        {
          cmd: "reducer + context",
          title: "wizard من كذا خطوة: reducer واحد وكل الخطوات تقراه",
          learn: R`توصّل الـ state و [[dispatch]] بتوع reducer واحد لكل الخطوات من غير props، وتقسّمهم على ملفات، ومتخلّيش زرار يترسم مع كل حرف من غير سبب.`,
          out: R`حجز من ٣ خطوات، كل خطوة component لوحدها، وشريط تقدم وزرار «رجوع» في أي مكان.`,
          pre: [{ to: "react/useReducer", why: R`الأحداث والقواعد في دالة واحدة` }, { to: "react/useContext", why: R`توصيل القيمة لأي عمق` }],
          desc: R`الـ reducer بيجمع القواعد في مكان واحد، والـ context بيوصّل لأي عمق. مع بعض: كل شاشة تقرا اللي محتاجاه، وتبعت حدث، ومحدش في النص بيوصّل حاجة.`,
          example: R`import { createContext, useContext, useReducer } from 'react'

const People = createContext(null)
const PeopleDispatch = createContext(null)

function peopleReducer(people, action) {
  if (action.type === 'added') return people + 1
  if (action.type === 'reset') return 1
  throw new Error('حدث مش معروف: ' + action.type)
}

function AddButton() {
  const dispatch = useContext(PeopleDispatch)
  return <button onClick={() => dispatch({ type: 'added' })}>فرد كمان</button>
}

function Summary() {
  return <h3>{useContext(People)} فرد</h3>
}

export default function App() {
  const [people, dispatch] = useReducer(peopleReducer, 1)

  return (
    <People value={people}>
      <PeopleDispatch value={dispatch}>
        <Summary />
        <AddButton />
      </PeopleDispatch>
    </People>
  )
}`,
          try: R`اعمل [[ResetButton]] بيبعت [['reset']]، وحط [[<Summary />]] تانية تحت الزراير. عدّلت إيه في [[AddButton]] أو في الـ reducer؟`,
          flag: "script",
          deep: {
            why: R`من غير context، الأب بيعدّي [[state]] و [[dispatch]] على كل مستوى. ومن غير reducer، كل خطوة بتغيّر الـ state بقواعدها.`,
            how: R`[[dispatch]] نفس الدالة طول عمر الـ component، فالـ context بتاعها قيمته مبتتغيرش، واللي بيقراها لوحدها مبيترسمش بسببها. الـ state بتتغير مع كل حدث، فكل اللي بيقروها بيترسموا، حتى لو محتاجين خانة واحدة منها. واللي في النص ميترسمش: جاي [[children]] من برّه الـ provider.`,
            when: R`جزء من الصفحة فيه components كتير على نفس البيانات، وليها قواعد: حجز من خطوات، أو محرر، أو سلة.`,
            mistakes: R`object واحد فيه الاتنين (قسم ٣). الـ provider فوق التطبيق كله وهو محتاج في صفحة (قسم ٥). بيانات السيرفر في الـ reducer.`
          },
          teach: R`## المشكلة: [[dispatch]] رايحة لحد مش محتاجها

حجز من ٣ خطوات، والـ state في [[useReducer]] فوق. زرار «رجوع» تحت ٣ مستويات، فلازم حد يوصّله:

~~~jsx
<Wizard visit={visit} dispatch={dispatch} />
  <Step visit={visit} dispatch={dispatch} />
    <Footer dispatch={dispatch} />
      <BackButton dispatch={dispatch} />
~~~

الـ reducer حل مشكلة القواعد. مشكلة التوصيل لسه، والـ context بيحلها.

---

## ١. قناتين: واحدة للـ state، وواحدة لـ [[dispatch]]

~~~js contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)
~~~

والـ provider بيشغّل الـ reducer، ويعرض الاتنين، وياخد الصفحة [[children]]:

~~~jsx VisitProvider.jsx
export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
~~~

---

## ٢. كل خطوة تقرا وتبعت بنفسها

امشي الخطوات للآخر، وارجع، وغيّر الخدمة:

~~~react 270 App.jsx
import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 3 <progress value={step} max={3} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(service => (
    <button key={service} onClick={() => dispatch({ type: 'picked_service', service })}>{service}</button>
  ))
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return ['10:00', '11:00'].map(time => (
    <button key={time} onClick={() => dispatch({ type: 'picked_time', time })}>{time}</button>
  ))
}

function NameStep() {
  const { service, time, name } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <label>
        الاسم <input value={name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
      </label>
      <p>{name || 'من غير اسم'}، {service}، الساعة {time}</p>
    </>
  )
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <TimeStep />
  return <NameStep />
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}
//// visit.js
export const firstVisit = { step: 1, service: '', time: '', name: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, time: '', step: 2 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 3 }
    case 'changed_name':
      return { ...visit, name: action.name }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

[[App]] مفيهاش ولا prop. و [[ServiceStep]] ميعرفش الخطوة التانية فيها إيه: بيقول «اختار خدمة»، والـ reducer ينقل.

[[useVisit]] دالة صغيرة حوالين [[useContext]]. من غير provider بترمي رسالة فيها الحل، بدل [[Cannot destructure property 'step'…]].

### كل حاجة في ملف

- [[visit.js]]: أول state، والـ reducer.
- [[contexts.js]]: القناتين، و [[useVisit]] و [[useVisitDispatch]].
- [[VisitProvider.jsx]]: الـ provider بس.

الـ docs بتحط التلاتة في ملف واحد. الـ lint بتاعنا بيرفض: ملف بيطلّع component مع حاجة تانية، React مبتعرفش تحدّثه لوحده وانت بتكتب.

---

## ٣. ليه قناتين؟

[[value={{ state, dispatch }}]] في قناة واحدة أقصر. قيسها: ٣ قرّاء، وكل واحد بيكتب في الـ Console لما يترسم. اكتب حرف في الخانة، وبعدها دوس «مساعدة»:

~~~react 170 App.jsx
import { createContext, useContext, useReducer, useState } from 'react'

const Both = createContext(null)
const Name = createContext(null)
const NameDispatch = createContext(null)

function nameReducer(name, action) {
  return action.type === 'changed' ? action.name : ''
}

function ClearFromBoth() {
  const { dispatch } = useContext(Both)
  console.log('زرار من القناة الواحدة')
  return <button onClick={() => dispatch({ type: 'cleared' })}>امسح ١</button>
}

function ClearFromDispatch() {
  const dispatch = useContext(NameDispatch)
  console.log('زرار من قناة dispatch')
  return <button onClick={() => dispatch({ type: 'cleared' })}>امسح ٢</button>
}

function Hello() {
  const name = useContext(Name)
  console.log('الاسم من قناة الـ state')
  return <p>أهلًا {name}</p>
}

function Provider({ children }) {
  const [name, dispatch] = useReducer(nameReducer, '')
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  return (
    <main>
      <input aria-label="الاسم" value={name} onChange={e => dispatch({ type: 'changed', name: e.target.value })} />{' '}
      <button onClick={() => setIsHelpOpen(!isHelpOpen)}>مساعدة</button> {isHelpOpen && 'اكتب اسمك'}
      <Both value={{ name, dispatch }}>
        <Name value={name}>
          <NameDispatch value={dispatch}>{children}</NameDispatch>
        </Name>
      </Both>
    </main>
  )
}

export default function App() {
  return <Provider><Hello /><ClearFromBoth /> <ClearFromDispatch /></Provider>
}
~~~

| مين اترسم؟ | حرف في الخانة | «مساعدة» |
|---|---|---|
| زرار من [[{ name, dispatch }]] | أيوه | أيوه |
| الاسم من قناة الـ state | أيوه | لأ |
| زرار من قناة [[dispatch]] | لأ | لأ |

الـ object جديد في كل رسمة، فـ React شايفاه قيمة جديدة حتى لو مفيش حاجة جواه اتغيرت. في صفحة صغيرة الفرق مبيتحسش، وبيكبر مع عدد القرّاء. والقناتين مش أصعب، فابدأ بيهم.

---

## ٤. شريط التقدم: [[<progress>]]

[[value]] وصلنا لفين، و [[max]] الآخر. ولو مش عارف فاضل قد إيه، [[value={null}]]:

~~~react 130 App.jsx
import { useState } from 'react'

export default function App() {
  const [step, setStep] = useState(1)
  const [isSending, setIsSending] = useState(false)

  return (
    <main>
      <label>الحجز <progress value={isSending ? null : step} max={3} /></label>
      <p>
        <button onClick={() => setStep(step % 3 + 1)}>الخطوة الجاية</button>{' '}
        <button onClick={() => setIsSending(!isSending)}>ابعت / وقّف</button>
      </p>
    </main>
  )
}
~~~

مع [[null]] الشريط بيتحرك رايح جاي: «شغال، ومش معروف قد إيه».

---

## ٥. الـ provider فين؟

حوالين الجزء اللي محتاجه: صفحة الحجز، مش التطبيق كله. لما الـ provider يتشال من الصفحة، الـ state بتروح معاه، والحجز الجاي يبدأ فاضي. عايزها تفضل؟ طلّعه لفوق، أو احفظها (درس «useLocalStorage»).

قايمة الحجوزات اللي جاية من السيرفر مكانها مش هنا: درس «useQuery».

---

## الخلاصة

- reducer في ملف، وقناتين في ملف، و provider في ملف.
- الـ state في قناة، و [[dispatch]] في قناة: اللي بيبعت بس مبيترسمش مع كل حرف.
- [[useVisit()]] بترمي رسالة واضحة لو مفيش provider.
- الـ provider حوالين اللي محتاجه بس.

---

## للرجوع: تفاصيل

### object لازم يتبعت؟ [[useMemo]]

[[value={{ staff, setStaff }}]] من [[useState]] ملهاش [[dispatch]]. ثبّت الـ object، ويتغير لما [[staff]] تتغير بس:

~~~jsx
const session = useMemo(() => ({ staff, setStaff }), [staff])

return <Session value={session}>{children}</Session>
~~~

ده بيصلّح عمود «مساعدة» في الجدول، مش عمود الحرف. ولو جواه دالة بتاعتك، لفّها بـ [[useCallback]] الأول.

### [[<progress>]]

- [[value]]: رقم من 0 لـ [[max]]، أو [[null]]. أكبر من [[max]] بيتقص عندها.
- [[max]]: من غيرها 1، يعني [[value={0.4}]] هي 40%.
- [[position]]: للقراية من الـ DOM: النسبة، أو [[-1]] مع [[null]].

لازم [[<label>]] حواليه أو [[aria-label]]: قارئ الشاشة بيقرا الاسم وبعده النسبة. وهو للعرض بس، فمفيهوش [[onChange]].

### اسم الـ hook

الـ docs بتسمّيهم [[useTasks]] و [[useTasksDispatch]]. الدرس الجاي عن الـ hooks اللي انت بتعملها.`,
          lines: [
            R`هات الـ hooks الاتنين، واللي بتعمل القناة.`,
            R`قناة هنعرض فيها الـ state.`,
            R`قناة تانية لـ [[dispatch]] لوحدها.`,
            R`القواعد كلها، برّه الـ components.`,
            R`حد زاد؟ رجّع العدد زايد واحد.`,
            R`رجّع العدد للأول، يعني واحد.`,
            R`اسم حدث غلط يبان على طول.`,
            R`قفلة الـ reducer.`,
            R`زرار بيبعت بس، ومبيعرضش حاجة.`,
            R`بيقرا قناة [[dispatch]]، مش الـ state.`,
            R`بيقول حصل إيه، من غير حساب.`,
            R`قفلة الزرار.`,
            R`component بيعرض بس، ومبيبعتش.`,
            R`بيقرا قناة الـ state، فبيترسم مع كل عدد.`,
            R`قفلة [[Summary]].`,
            R`صاحب الـ state في الصفحة دي.`,
            R`الـ reducer بيشتغل هنا، مرة واحدة للكل.`,
            R`من هنا اللي هيبان على الشاشة.`,
            R`اعرض الـ state لكل اللي جواه.`,
            R`واعرض [[dispatch]] لنفس الناس برضه.`,
            R`من غير ولا prop واصلاله.`,
            R`وده كمان من غير props.`,
            R`آخر الجزء اللي بيشوف قناة [[dispatch]].`,
            R`آخر الجزء اللي بيشوف الـ state.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**فين الـ provider؟** لكل حالة قول يتحط حوالين إيه، وإيه اللي يحصل للـ state لما المستخدم يسيب الصفحة. (من قسم ٥)

1. الموظف الحالي، وبيبان في كل الشاشات.
2. حجز من ٣ خطوات في صفحة [[/book]].
3. سلة خدمات: صفحة الخدمات بتضيف، وصفحة الدفع بتعرض.
4. فورم تعديل جوه نافذة، وكل مرة تتفتح تبدأ من جديد.`,
              done: R`٤ أماكن، والرابعة فيها ليه المكان ده بيفضّيها لوحده.`,
              sol: R`| | حوالين إيه | لما يسيب الصفحة |
|---|---|---|
| 1 | التطبيق كله | موجودة |
| 2 | صفحة الحجز بس | بتروح، والحجز الجاي فاضي |
| 3 | أقرب أب للصفحتين | موجودة بينهم |
| 4 | جوه النافذة | بتروح مع القفلة |

الرابعة: النافذة بتتقفل، فالـ provider بيتشال من الصفحة، والـ state معاه. مش محتاج حدث [[reset]].

**الغلطة الشائعة:** كل الـ providers فوق [[App]] «عشان نرتاح». الحجز القديم بيفضل موجود لما المستخدم يرجع يحجز تاني.` },
            { lvl: "تطبيق", t: R`**زرارين بيترسموا مع كل حرف.** «فرد كمان» و«من الأول» بيبعتوا أحداث بس. اكتب في الاسم، والاتنين بيترسموا. قسّم القناة لاتنين: [[Booking]] للـ state، و [[BookingDispatch]] للـ dispatch، من غير [[memo]]. (من قسم ٣)`,
              done: R`حروف الاسم مبترسمش الزرارين، والتلاتة لسه شغالين.`,
              work: { react: true, h: 200, file: "App.jsx",
                start: R`import { useContext, useReducer } from 'react'
import { Booking } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={{ booking, dispatch }}>{children}</Booking>
  )
}

function NameInput() {
  const { booking, dispatch } = useContext(Booking)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const { booking } = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                checks: [
                  { say: R`الاسم والعدد شغالين`, run: R`await type('input', 'سلمى'); await click($$('button')[0]); return text('h3').includes('سلمى') && text('h3').includes('2 فرد')` },
                  { say: R`«من الأول» بيفضّي الاتنين`, run: R`await type('input', 'سلمى'); await click($$('button')[0]); await click($$('button')[1]); return $('input').value === '' && text('h3').includes('1 فرد')` },
                  { say: R`الكتابة مبترسمش «فرد كمان»`, run: R`const a = renders('PeopleButton'); await type('input', 'س'); await type('input', 'سل'); return a > 0 && text('h3').includes('سل') && renders('PeopleButton') === a` },
                  { say: R`ولا «من الأول»`, run: R`const a = renders('ResetButton'); await type('input', 'س'); await type('input', 'سل'); return a > 0 && text('h3').includes('سل') && renders('ResetButton') === a` },
                  { say: R`[[dispatch]] جاية من [[BookingDispatch]]`, run: R`const got = [], { BookingDispatch: D } = exports('contexts'); if (!D) throw new Error('مفيش BookingDispatch طالعة من contexts.js'); const r = await render(el(D, { value: a => got.push(a.type) }, el('PeopleButton'), el('ResetButton'))); for (const b of r.querySelectorAll('button')) await click(b); return got.join() === 'added_person,reset'` }
                ],
                bad: [
                  { why: "[[useMemo]] على الـ object: بيتغير مع كل حرف برضه", code: R`import { useContext, useMemo, useReducer } from 'react'
import { Booking } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={useMemo(() => ({ booking, dispatch }), [booking])}>{children}</Booking>
  )
}

function NameInput() {
  const { booking, dispatch } = useContext(Booking)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const { booking } = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "[[memo]] على الزرار، والقناة زي ما هي", code: R`import { memo, useContext, useReducer } from 'react'
import { Booking } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={{ booking, dispatch }}>{children}</Booking>
  )
}

function NameInput() {
  const { booking, dispatch } = useContext(Booking)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

const PeopleButton = memo(function PeopleButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
})

function ResetButton() {
  const { dispatch } = useContext(Booking)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const { booking } = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` },
                  { why: "قناتين، والتانية فيها object جديد", code: R`import { useContext, useReducer } from 'react'
import { Booking, BookingDispatch } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={booking}>
      <BookingDispatch value={{ dispatch }}>{children}</BookingDispatch>
    </Booking>
  )
}

function NameInput() {
  const booking = useContext(Booking)
  const { dispatch } = useContext(BookingDispatch)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const { dispatch } = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const { dispatch } = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const booking = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
export const BookingDispatch = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}` }
                ],
                also: [R`import { useContext, useReducer } from 'react'
import { Booking, BookingDispatch } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <BookingDispatch value={dispatch}>
      <Booking value={booking}>{children}</Booking>
    </BookingDispatch>
  )
}

function NameInput() {
  const booking = useContext(Booking)
  const dispatch = useContext(BookingDispatch)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const booking = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
export const BookingDispatch = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                  R`import { useContext, useReducer } from 'react'
import { Booking, BookingDispatch } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={booking}>
      <BookingDispatch value={dispatch}>{children}</BookingDispatch>
    </Booking>
  )
}

function NameInput() {
  const booking = useContext(Booking)
  const dispatch = useContext(BookingDispatch)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const booking = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
export const BookingDispatch = createContext(() => {})
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`]
              },
              sol: R`~~~react 200 الحل App.jsx
import { useContext, useReducer } from 'react'
import { Booking, BookingDispatch } from './contexts'
import { bookingReducer, firstBooking } from './booking'

function BookingProvider({ children }) {
  const [booking, dispatch] = useReducer(bookingReducer, firstBooking)

  return (
    <Booking value={booking}>
      <BookingDispatch value={dispatch}>{children}</BookingDispatch>
    </Booking>
  )
}

function NameInput() {
  const booking = useContext(Booking)
  const dispatch = useContext(BookingDispatch)
  return (
    <label>
      الاسم <input value={booking.name} onChange={e => dispatch({ type: 'changed_name', name: e.target.value })} />
    </label>
  )
}

function PeopleButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'added_person' })}>فرد كمان</button>
}

function ResetButton() {
  const dispatch = useContext(BookingDispatch)
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Summary() {
  const booking = useContext(Booking)
  return <h3>{booking.name || 'من غير اسم'}، {booking.people} فرد</h3>
}

export default function App() {
  return (
    <main>
      <BookingProvider>
        <NameInput />
        <Summary />
        <PeopleButton /> <ResetButton />
      </BookingProvider>
    </main>
  )
}
//// contexts.js
import { createContext } from 'react'

export const Booking = createContext(null)
export const BookingDispatch = createContext(null)
//// booking.js
export const firstBooking = { name: '', people: 1 }

export function bookingReducer(booking, action) {
  switch (action.type) {
    case 'changed_name':
      return { ...booking, name: action.name }
    case 'added_person':
      return { ...booking, people: booking.people + 1 }
    case 'reset':
      return firstBooking
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
~~~

[[dispatch]] نفس الدالة دايمًا، فقناتها مبتتغيرش، واللي بيقراها لوحدها مبيترسمش.

| المحاولة | ليه مش كفاية |
|---|---|
| [[useMemo]] على [[{ booking, dispatch }]] | [[booking]] بتتغير مع كل حرف، فالـ object بيتعمل جديد |
| [[memo]] على الزرار | بتقارن الـ props، والقيمة هنا جاية من context |
| [[value={{ dispatch }}]] في القناة التانية | object جديد كل رسمة، فرجعنا لنفس المشكلة |` },
            { lvl: "تطبيق", t: R`**شريط واقف على ١٠٠% من أول خطوة.** صلّحه: يمشي مع الـ ٤ خطوات، ووقت الحجز يبقى «شغال، ومش معروف قد إيه»، ويبقى ليه اسم لقارئ الشاشة. (من قسم ٤)`,
              done: R`ربع، نص، ٣ أرباع، كله. وبعد «احجز»: بيتحرك رايح جاي لحد «اتحجز».`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress value={step} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}`,
                checks: [
                  { say: R`الخطوة الأولى ربع الشريط`, run: R`return $('progress').position === 0.25` },
                  { say: R`كل «التالي» بتزوّد ربع، و«رجوع» بينقّص`, run: R`const p = [], n = () => $$('button')[1]; for (let i = 0; i < 3; i++) { await click(n()); p.push($('progress').position) } await click($$('button')[0]); return p.join() === '0.5,0.75,1' && $('progress').position === 0.75` },
                  { say: R`وقت الإرسال مفيش نسبة`, run: R`for (let i = 0; i < 4; i++) await click($$('button')[1]); return $('progress').position === -1` },
                  { say: R`وبعدها «اتحجز»`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { for (let i = 0; i < 4; i++) await click($$('button')[1]); await pass(400); return text().includes('اتحجز') && !$('progress') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الشريط ليه اسم`, run: R`const p = $('progress'); return !!(p.getAttribute('aria-label')?.trim() || p.labels?.[0]?.textContent.trim() || (p.getAttribute('aria-labelledby') && document.getElementById(p.getAttribute('aria-labelledby'))?.textContent.trim()))` },
                  { say: R`الـ Console من غير أحمر`, run: R`for (let i = 0; i < 4; i++) await click($$('button')[1]); return $('progress')?.position === -1 && logs('error').length === 0` }
                ],
                bad: [
                  { why: "صفر بدل [[null]]: كأنه رجع للأول", code: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? 0 : step} max={steps.length} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}` },
                  { why: "[[max]] ناقصة", code: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? null : step} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}` },
                  { why: "من غير اسم", code: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress value={status === 'sending' ? null : step} max={steps.length} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}` },
                  { why: "شريط بـ [[setInterval]] بيقف عند ٩٠%", code: R`import { useEffect, useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

function FakeBar() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setPct(p => Math.min(p + 10, 90)), 30)
    return () => clearInterval(id)
  }, [])

  return <progress aria-label="تقدم الحجز" value={pct} max={100} />
}

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      {status === 'sending'
        ? <FakeBar />
        : <progress aria-label="تقدم الحجز" value={step} max={steps.length} />}
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}` },
                  { why: "النسبة مئوية من غير [[max]]", code: R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? null : step * 25} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}` }
                ],
                also: [R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? undefined : step / steps.length} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}`,
                  R`import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <label>التقدم <progress value={status === 'sending' ? null : step} max={4} /></label>
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useState } from 'react'

const steps = ['الخدمة', 'الميعاد', 'الاسم', 'المراجعة']

export default function Checkout() {
  const [step, setStep] = useState(1)
  const [status, setStatus] = useState('filling')

  function handleSend() {
    setStatus('sending')
    setTimeout(() => setStatus('done'), 300)
  }

  if (status === 'done') return <p>اتحجز</p>

  return (
    <main>
      <h3>{steps[step - 1]}</h3>
      <progress aria-label="تقدم الحجز" value={status === 'sending' ? null : step} max={steps.length} />
      <p>
        <button disabled={step === 1 || status === 'sending'} onClick={() => setStep(step - 1)}>رجوع</button>{' '}
        {step < steps.length
          ? <button onClick={() => setStep(step + 1)}>التالي</button>
          : <button disabled={status === 'sending'} onClick={handleSend}>احجز</button>}
      </p>
    </main>
  )
}
~~~

- من غير [[max]]، الآخر [[1]]. الخطوة الأولى قيمتها 1، يعني خلصنا.
- [[null]] بتشيل [[value]] من العنصر خالص. [[0]] حاجة تانية: «لسه مبدأناش».
- **الغلطة الشائعة:** شريط بيمشي بـ [[setInterval]] ويقف عند ٩٠%. لو مش عارف فاضل قد إيه، قول كده.` },
            { lvl: "تطبيق", t: R`**خطوة جديدة في النص.** بين الخدمة والميعاد: عدد الأفراد، من ١ لـ ٤، بأزرار «أقل» و«أكتر» و«تمام». القواعد كلها في [[visit.js]]، و [[PeopleStep]] يبعت أحداث بس. الشريط يبقى على ٤. (من قسم ٢)`,
              done: R`كشف، وأكتر مرتين، وتمام، و 11:00: «كشف، 3 فرد، الساعة 11:00». و«رجوع» بيمشي خطوة خطوة، والعدد لسه 3.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 3 <progress value={step} max={3} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  return <p>هنا: أقل، العدد، أكتر، وتمام</p>
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 3 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)`,
                checks: [
                  { say: R`بعد الخدمة: خطوة 2 من 4، وفيها العدد`, run: R`const upto = async n => { const s = ['كشف', 'تمام', '11:00']; for (let i = 0; i < n; i++) await click($$('button').find(b => b.textContent === s[i])) }, bt = t => { const b = $$('button').find(b => b.textContent === t); if (!b) throw new Error('مفيش زرار «' + t + '» في الصفحة'); return b }; await upto(1); return text('label').includes('2') && $('progress').position === 0.5 && !!bt('أكتر') && text().includes('1 فرد')` },
                  { say: R`العدد بين ١ و ٤`, run: R`const upto = async n => { const s = ['كشف', 'تمام', '11:00']; for (let i = 0; i < n; i++) await click($$('button').find(b => b.textContent === s[i])) }, bt = t => { const b = $$('button').find(b => b.textContent === t); if (!b) throw new Error('مفيش زرار «' + t + '» في الصفحة'); return b }; await upto(1); await click(bt('أقل')); const a = text().includes('1 فرد'); for (let i = 0; i < 6; i++) { if (!bt('أكتر').disabled) await click(bt('أكتر')) } return a && text().includes('4 فرد')` },
                  { say: R`المراجعة فيها التلاتة`, run: R`const upto = async n => { const s = ['كشف', 'تمام', '11:00']; for (let i = 0; i < n; i++) await click($$('button').find(b => b.textContent === s[i])) }, bt = t => { const b = $$('button').find(b => b.textContent === t); if (!b) throw new Error('مفيش زرار «' + t + '» في الصفحة'); return b }; await upto(1); await click(bt('أكتر')); await click(bt('أكتر')); await click(bt('تمام')); await click(bt('11:00')); return text('#review').includes('كشف') && text('#review').includes('3 فرد') && text('#review').includes('11:00') && $('progress').position === 1` },
                  { say: R`«رجوع» خطوة خطوة، والعدد محفوظ`, run: R`const upto = async n => { const s = ['كشف', 'تمام', '11:00']; for (let i = 0; i < n; i++) await click($$('button').find(b => b.textContent === s[i])) }, bt = t => { const b = $$('button').find(b => b.textContent === t); if (!b) throw new Error('مفيش زرار «' + t + '» في الصفحة'); return b }; await upto(1); await click(bt('أكتر')); await click(bt('تمام')); await click(bt('11:00')); await click(bt('رجوع')); const a = !!bt('11:00'); await click(bt('رجوع')); return a && text().includes('2 فرد') && !!bt('تمام')` },
                  { say: R`العدد في الـ state بتاعة الـ reducer`, run: R`return Object.entries(exports('visit').firstVisit).some(([k, v]) => k !== 'step' && v === 1)` },
                  { say: R`الحد من ١ لـ ٤ في الـ reducer، والخطوة بتقول حصل إيه بس`, run: R`const upto = async n => { const s = ['كشف', 'تمام', '11:00']; for (let i = 0; i < n; i++) await click($$('button').find(b => b.textContent === s[i])) }, bt = t => { const b = $$('button').find(b => b.textContent === t); if (!b) throw new Error('مفيش زرار «' + t + '» في الصفحة'); return b }; const m = exports('visit'), real = m.visitReducer; let last = null; m.visitReducer = (s, a) => { const was = JSON.stringify(s), n = real(s, a); if (JSON.stringify(s) !== was) throw new Error('الـ reducer عدّل في الـ object القديم'); last = a; return n }; await click(bt('كشف')); await click(bt('أكتر')); const up = last; await click(bt('أقل')); const down = last, key = Object.keys(m.firstVisit).find(k => k !== 'step' && m.firstVisit[k] === 1); let v = { ...m.firstVisit, step: 2 }; v = real(real(v, up), up); const three = v[key] === 3; for (let i = 0; i < 6; i++) v = real(v, up); const top = v[key]; for (let i = 0; i < 9; i++) v = real(v, down); return three && top === 4 && v[key] === 1` }
                ],
                bad: [
                  { why: "العدد [[useState]] جوه الخطوة: المراجعة متشوفوش", code: R`import { useState } from 'react'
import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const [people, setPeople] = useState(1)
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => setPeople(Math.max(1, people - 1))}>أقل</button> {people} فرد{' '}
      <button onClick={() => setPeople(Math.min(4, people + 1))}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: Math.min(4, visit.people + 1) }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` },
                  { why: "نسي ينقل رقم الخطوة اللي بعدها", code: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: Math.min(4, visit.people + 1) }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 3 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` },
                  { why: "الشريط لسه على ٣", code: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={3} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: Math.min(4, visit.people + 1) }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` },
                  { why: "العدد من غير حد", code: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: visit.people + 1 }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` },
                  { why: "الحد في الزرار، والـ reducer بيقبل أي رقم", code: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })} disabled={people === 4}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: visit.people + 1 }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` },
                  { why: "الخطوة بتحسب العدد، والـ reducer بيخزّنه بس", code: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'set_people', people: Math.max(1, people - 1) })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'set_people', people: Math.min(4, people + 1) })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'set_people':
      return { ...visit, people: action.people }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` },
                  { why: "الـ reducer بيعدّل في القديم وينسخه", code: R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      visit.people = Math.min(4, visit.people + 1)
      return { ...visit }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)` }
                ],
                also: [R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'changed_people', by: -1 })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'changed_people', by: 1 })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'changed_people':
      return { ...visit, people: Math.min(4, Math.max(1, visit.people + action.by)) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)`,
                  R`import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })} disabled={people === 4}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: Math.min(4, visit.people + 1) }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useVisit, useVisitDispatch } from './contexts'
import { VisitProvider } from './VisitProvider'

function Progress() {
  const { step } = useVisit()
  return <label>خطوة {step} من 4 <progress value={step} max={4} /></label>
}

function ServiceStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_service', service: 'كشف' })}>كشف</button>
}

function PeopleStep() {
  const { people } = useVisit()
  const dispatch = useVisitDispatch()
  return (
    <>
      <button onClick={() => dispatch({ type: 'removed_person' })}>أقل</button> {people} فرد{' '}
      <button onClick={() => dispatch({ type: 'added_person' })}>أكتر</button>{' '}
      <button onClick={() => dispatch({ type: 'confirmed_people' })}>تمام</button>
    </>
  )
}

function TimeStep() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'picked_time', time: '11:00' })}>11:00</button>
}

function ReviewStep() {
  const { service, people, time } = useVisit()
  return <p id="review">{service}، {people} فرد، الساعة {time}</p>
}

function CurrentStep() {
  const { step } = useVisit()
  if (step === 1) return <ServiceStep />
  if (step === 2) return <PeopleStep />
  if (step === 3) return <TimeStep />
  return <ReviewStep />
}

function BackButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'went_back' })}>رجوع</button>
}

export default function App() {
  return (
    <VisitProvider>
      <main>
        <Progress />
        <div style={{ margin: '12px 0' }}><CurrentStep /></div>
        <BackButton />
      </main>
    </VisitProvider>
  )
}
//// visit.js
export const firstVisit = { step: 1, service: '', people: 1, time: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service, step: 2 }
    case 'added_person':
      return { ...visit, people: Math.min(4, visit.people + 1) }
    case 'removed_person':
      return { ...visit, people: Math.max(1, visit.people - 1) }
    case 'confirmed_people':
      return { ...visit, step: 3 }
    case 'picked_time':
      return { ...visit, time: action.time, step: 4 }
    case 'went_back':
      return { ...visit, step: Math.max(1, visit.step - 1) }
  }
  throw new Error('حدث مش معروف: ' + action.type)
}
//// VisitProvider.jsx
import { useReducer } from 'react'
import { Visit, VisitDispatch } from './contexts'
import { firstVisit, visitReducer } from './visit'

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}
//// contexts.js
import { createContext, useContext } from 'react'

export const Visit = createContext(null)
export const VisitDispatch = createContext(null)

export const useVisit = () => useContext(Visit)
export const useVisitDispatch = () => useContext(VisitDispatch)
~~~

اتغير: ٣ أحداث و [[people: 1]] في [[visit.js]]، والخطوة نفسها، وترتيب [[CurrentStep]]. [[ServiceStep]] و [[TimeStep]] و [[BackButton]] متلمسوش: محدش فيهم بيقول «روح للخطوة 3».

[[added_person]] بتقول حصل إيه، والـ reducer هو اللي يعرف إن الآخر ٤. ممكن تزوّد [[disabled={people === 4}]] للزرار عشان الشكل، بس القاعدة نفسها مكانها [[visit.js]]: زرار تاني في شاشة تانية هيبقى محمي.

**الغلطة الشائعة:** العدد في [[useState]] جوه [[PeopleStep]]. الخطوة بتتشال من الشاشة بعد «تمام»، والعدد بيروح معاها.` },
            { lvl: "تحدي", t: R`**حجزين في صفحة، والاتنين بيتغيروا مع بعض.** اختار «كشف» لسلمى، وكريم هياخدها كمان. وكل حاجة واصلة بـ props. انقلها لـ [[VisitProvider]] و [[useVisit]] و [[useVisitDispatch]] في [[visit.jsx]]، وكل كارت يبقى له حجزه. والـ hooks من غير provider ترمي رسالة فيها [[VisitProvider]]. (من قسم ٢ و ٥)`,
              done: R`سلمى «كشف» وكريم «تنضيف» في نفس الوقت، و«من الأول» بيفضّي كارته بس. [[Services]] و [[ResetButton]] من غير props.`,
              work: { react: true, h: 260, file: "App.jsx",
                start: R`import { useReducer } from 'react'
import { firstVisit, visitReducer } from './visit'

function Services({ service, dispatch }) {
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton({ dispatch }) {
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name, visit, dispatch }) {
  return (
    <section>
      <h3>{name}: {visit.service || 'مختارش'}</h3>
      <Services service={visit.service} dispatch={dispatch} /> <ResetButton dispatch={dispatch} />
    </section>
  )
}

export default function App() {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <main>
      <Card name="سلمى" visit={visit} dispatch={dispatch} />
      <Card name="كريم" visit={visit} dispatch={dispatch} />
    </main>
  )
}
//// visit.jsx
export const firstVisit = { service: '' }

export function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}`,
                checks: [
                  { say: R`كل كارت له اختياره`, run: R`const s = i => $$('section')[i], b = (i, t) => [...s(i).querySelectorAll('button')].find(x => x.textContent.includes(t)); await click(b(0, 'كشف')); const a = text(s(1).querySelector('h3')); await click(b(1, 'تنضيف')); return a.includes('مختارش') && text(s(0).querySelector('h3')).includes('كشف') && text(s(1).querySelector('h3')).includes('تنضيف')` },
                  { say: R`«من الأول» بيفضّي كارته بس`, run: R`const s = i => $$('section')[i], b = (i, t) => [...s(i).querySelectorAll('button')].find(x => x.textContent.includes(t)); await click(b(0, 'كشف')); await click(b(1, 'تنضيف')); await click(b(0, 'من الأول')); return text(s(0).querySelector('h3')).includes('مختارش') && text(s(1).querySelector('h3')).includes('تنضيف')` },
                  { say: R`[[Services]] و [[ResetButton]] من غير props`, run: R`const m = made('Card').filter(x => x.name === 'Services' || x.name === 'ResetButton'); return m.length >= 2 && m.every(x => Object.keys(x.props).length === 0)` },
                  { say: R`[[visit.jsx]] بيطلّع التلاتة`, run: R`const v = exports('visit'); return ['VisitProvider', 'useVisit', 'useVisitDispatch'].every(n => typeof v[n] === 'function')` },
                  { say: R`من غير provider: رسالة فيها [[VisitProvider]]`, run: R`const v = exports('visit'), said = []; if (!v.useVisit || !v.useVisitDispatch) return false; for (const h of ['useVisit', 'useVisitDispatch']) { const T = () => { try { v[h]() } catch (e) { said.push(e.message) } return null }; await render(el(T)) } return said.length >= 2 && said.every(m => m.includes('VisitProvider'))` }
                ],
                bad: [
                  { why: "provider واحد حوالين الاتنين", code: R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider>
        <Card name="سلمى" />
        <Card name="كريم" />
      </VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}` },
                  { why: "من غير رسالة", code: R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider><Card name="سلمى" /></VisitProvider>
      <VisitProvider><Card name="كريم" /></VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  return dispatch
}` },
                  { why: "الـ provider جوه [[Card]] اللي بيقرا", code: R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <VisitProvider>
      <section>
        <h3>{name}: {service || 'مختارش'}</h3>
        <Services /> <ResetButton />
      </section>
    </VisitProvider>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider><Card name="سلمى" /></VisitProvider>
      <VisitProvider><Card name="كريم" /></VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}` }
                ],
                also: [R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      {['سلمى', 'كريم'].map(name => <VisitProvider key={name}><Card name={name} /></VisitProvider>)}
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}`,
                  R`import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider><Card name="سلمى" /></VisitProvider>
      <VisitProvider><Card name="كريم" /></VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (!visit) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (!dispatch) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}`]
              },
              sol: R`~~~react 260 الحل App.jsx
import { useVisit, useVisitDispatch, VisitProvider } from './visit'

function Services() {
  const { service } = useVisit()
  const dispatch = useVisitDispatch()
  return ['كشف', 'تنضيف'].map(name => (
    <button key={name} aria-pressed={service === name} onClick={() => dispatch({ type: 'picked_service', service: name })}>
      {name}
    </button>
  ))
}

function ResetButton() {
  const dispatch = useVisitDispatch()
  return <button onClick={() => dispatch({ type: 'reset' })}>من الأول</button>
}

function Card({ name }) {
  const { service } = useVisit()
  return (
    <section>
      <h3>{name}: {service || 'مختارش'}</h3>
      <Services /> <ResetButton />
    </section>
  )
}

export default function App() {
  return (
    <main>
      <VisitProvider><Card name="سلمى" /></VisitProvider>
      <VisitProvider><Card name="كريم" /></VisitProvider>
    </main>
  )
}
//// visit.jsx
import { createContext, useContext, useReducer } from 'react'

const Visit = createContext(null)
const VisitDispatch = createContext(null)
const firstVisit = { service: '' }

function visitReducer(visit, action) {
  switch (action.type) {
    case 'picked_service':
      return { ...visit, service: action.service }
    case 'reset':
      return firstVisit
  }
  throw new Error('حدث مش معروف: ' + action.type)
}

export function VisitProvider({ children }) {
  const [visit, dispatch] = useReducer(visitReducer, firstVisit)

  return (
    <Visit value={visit}>
      <VisitDispatch value={dispatch}>{children}</VisitDispatch>
    </Visit>
  )
}

export function useVisit() {
  const visit = useContext(Visit)
  if (visit === null) throw new Error('useVisit محتاجة VisitProvider فوقها')
  return visit
}

export function useVisitDispatch() {
  const dispatch = useContext(VisitDispatch)
  if (dispatch === null) throw new Error('useVisitDispatch محتاجة VisitProvider فوقها')
  return dispatch
}
~~~

- كل [[<VisitProvider>]] بينادي [[useReducer]] بتاعه، فالاتنين مستقلين. نفس القناة، وكل قارئ بياخد أقرب provider فوقه.
- الملف ده فيه component و hooks مع بعض عشان التمرين قصير. في المشروع اقسمه زي جدول قسم ٢.
- **الغلطة الشائعة:** provider واحد حوالين الاتنين. الـ props اختفت، والمشكلة لسه: state واحدة لكارتين.` }
          ],
          sol: R`ولا سطر. [[ResetButton]] شبه [[AddButton]] وبيبعت [['reset']]، والقاعدة موجودة أصلًا. و [[Summary]] التانية بتقرا نفس القناة، فالرقمين واحد دايمًا. أي component جديد بيضيف نفسه من غير ما يلمس اللي قبله.`,
          ref: [{ t: "React: Scaling Up with Reducer and Context", url: "https://react.dev/learn/scaling-up-with-reducer-and-context" }, { t: "React: useContext (Optimizing re-renders)", url: "https://react.dev/reference/react/useContext#optimizing-re-renders-when-passing-objects-and-functions" }, { t: "React: progress", url: "https://react.dev/reference/react-dom/components/progress" }]
        },
        {
          cmd: "custom hook",
          title: "اعمل hook بتاعك تعيد بيه نفس المنطق",
          learn: R`تطلّع state و effect متكررين في دالة واحدة باسم واضح، وتبعتلها قيم ودوال بتتغير من غير ما تبوّظها، وتعرف إمتى متعملش hook.`,
          out: R`عداد وقت شغال في كذا مكان في الصفحة، ومنطقه مكتوب مرة واحدة.`,
          pre: [{ to: "react/useEffect", why: R`الـ cleanup هو نص الشغل هنا` }, { to: "react/قواعد الـ hooks", why: R`نفس القواعد بتمشي على اللي هتعمله` }, { to: "react/useEffectEvent", why: R`لما الـ hook ياخد دالة` }],
          desc: R`الـ custom hook دالة عادية اسمها بيبدأ بـ [[use]]، وجواها hooks. بتنقل ليها state و effect كانوا متكررين، والـ component يبقى سطر واحد بيقول عايز إيه.`,
          example: R`import { useEffect, useState } from 'react'

function useDebounce(value, delay = 400) {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setSettled(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return settled
}

export default function Search() {
  const [text, setText] = useState('')
  const query = useDebounce(text)

  return (
    <main>
      <input aria-label="ابحث باسم" value={text} onChange={e => setText(e.target.value)} />
      <p>بندوّر على: {query || '…'}</p>
    </main>
  )
}`,
          try: R`اكتب اسم طويل بسرعة: السطر اللي تحت بيتغير كام مرة؟ وبعدها غيّر النداء لـ [[useDebounce(text, 2000)]]، واكتب حرف كل ثانية.`,
          flag: "script",
          deep: {
            why: R`نفس الـ effect في ٥ أماكن معناه إن الـ cleanup هيتنسي في واحد منهم. في مكان واحد، بيتصلّح مرة.`,
            how: R`React مبتعرفش إن فيه custom hook أصلًا. الدالة بتتنادى جوه الـ component، فالـ [[useState]] اللي جواها بتتسجّل للـ component ده، كأنك كتبتها فيه. ولما الـ state دي تتغير، الـ component كله بيترسم، والـ hook بيتنادى معاه من جديد. اتنين نادوا نفس الـ hook؟ كل واحد له state لوحده.`,
            when: R`كل ما تكتب effect، اسأل: لو جوه hook باسم الشغلانة، الشاشة هتبقى أوضح؟ وكمان لما state و effect بيتكرروا مع بعض.`,
            mistakes: R`تفتكر إنه بيشارك الـ state (قسم ٢). دالة جاية من برّه في الـ array (قسم ٤). اسم [[useMount]]، أو [[use]] على دالة مفيهاش hooks (قسم ٥).`
          },
          teach: R`## المشكلة: نفس السطور في كارتين

كارت الانتظار بيعدّ ثواني، وكارت الكشف بيعدّ ثواني. الـ state والـ effect منسوخين في الاتنين:

~~~jsx
const [seconds, setSeconds] = useState(0)

useEffect(() => {
  if (!isRunning) return
  const id = setInterval(() => setSeconds(s => s + 1), 1000)
  return () => clearInterval(id)
}, [isRunning])
~~~

تعديل واحد، زي «عدّ بالدقايق»، يتعمل مرتين. واللي هينسى [[clearInterval]] في التالت مش هياخد باله.

---

## ١. طلّعهم في دالة اسمها [[use…]]

١. انقل السطور زي ما هي لدالة، في ملف باسمها.
٢. اللي كانت بتقراه من الـ component ([[isRunning]]) يبقى parameter.
٣. اللي الـ component محتاجه ([[seconds]]) يبقى [[return]].

~~~react 190 App.jsx
import { useState } from 'react'
import { useSeconds } from './useSeconds'

function Waiting({ name }) {
  const [isRunning, setIsRunning] = useState(true)
  const seconds = useSeconds(isRunning)
  return (
    <li>
      {name} مستني من {seconds} ثانية{' '}
      <button onClick={() => setIsRunning(!isRunning)}>{isRunning ? 'وقّف' : 'كمّل'}</button>
    </li>
  )
}

function Visit() {
  const [isOpen, setIsOpen] = useState(false)
  const seconds = useSeconds(isOpen)
  return <h3>الكشف: {seconds} ثانية <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'خلص' : 'ابدأ'}</button></h3>
}

export default function App() {
  return (
    <main>
      <Visit />
      <ul><Waiting name="سلمى" /><Waiting name="كريم" /></ul>
    </main>
  )
}
//// useSeconds.js
import { useEffect, useState } from 'react'

export function useSeconds(isRunning) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    if (!isRunning) return
    const id = setInterval(() => setSeconds(s => s + 1), 1000)
    return () => clearInterval(id)
  }, [isRunning])

  return seconds
}
~~~

[[Visit]] بقى يقول «عايز الثواني»، مش إزاي بتتعد.

الكود اللي جوه الـ hook بيشتغل مع كل رسمة، فعليه نفس شرط الـ component: يحسب وبس. اللي بيغيّر حاجة برّه مكانه effect أو handler، زي [[setInterval]] هنا.

---

## ٢. بيشارك المنطق، مش الـ state

دوس «وقّف» عند سلمى. كريم لسه بيعدّ، مع إن الاتنين بينادوا [[useSeconds]]. كل نداء كأنك كتبت [[useState]] في مكانه: state جديدة للي نادى.

عايز الاتنين يشوفوا **نفس** الرقم؟ ده مش شغل hook. طلّع الـ state لأب مشترك، أو حطها في context. وممكن الـ hook يقرا الـ context ده، زي [[useVisit]] الدرس اللي فات.

---

## ٣. القيمة اللي بتبعتها بتتغير عادي

الـ hook بيتنادى مع كل رسمة، فبياخد آخر [[isRunning]] كل مرة. وطول ما هي مكتوبة في الـ array، الـ effect يمشي معاها.

[[useDebounce]]، المثال اللي في آخر الدرس، مبني على كده: [[text]] بتتغير مع كل حرف، فالـ cleanup يلغي الـ timer القديم ويبدأ غيره. لما تبطّل كتابة، آخر timer يخلص. هتحتاجه في أي بحث.

---

## ٤. ودالة؟ دي بتتغير كل رسمة

[[useInterval]] بياخد دالة ومدة. عدادين: واحد كل ٣٠٠ms، وواحد كل ثانية. استنى ٣ ثواني:

~~~react 130 App.jsx
import { useState } from 'react'
import { useInterval } from './useInterval'

export default function App() {
  const [fast, setFast] = useState(0)
  const [slow, setSlow] = useState(0)
  useInterval(() => setFast(fast + 1), 300)
  useInterval(() => setSlow(slow + 1), 1000)
  return <h3>كل ٣٠٠ms: {fast}، كل ثانية: {slow}</h3>
}
//// useInterval.js
import { useEffect } from 'react'

export function useInterval(onTick, ms) {
  useEffect(() => {
    const id = setInterval(onTick, ms)
    return () => clearInterval(id)
  }, [onTick, ms])
}
~~~

التاني واقف على 0. السريع بيرسم كل ٣٠٠ms، والرسمة بتعمل دالة جديدة، فالـ effect بتاع البطيء بيتقفل ويبدأ من الصفر. عمره ما بيوصل لثانية.

الدالة هنا بتتنادى بس، ومش سبب نعيد الـ timer. يعني [[useEffectEvent]]، جوه الـ hook:

~~~js useInterval.js
import { useEffect, useEffectEvent } from 'react'

export function useInterval(onTick, ms) {
  const tick = useEffectEvent(onTick)

  useEffect(() => {
    const id = setInterval(() => tick(), ms)
    return () => clearInterval(id)
  }, [ms])
}
~~~

حطه مكان الملف التاني: الاتنين شغالين. واللي بينادي مش محتاج [[useCallback]] ولا يعرف المشكلة.

---

## ٥. hook، ولا دالة، ولا ولا حاجة؟

| عندك | اعمل |
|---|---|
| effect بيكلم حاجة برّه (timer، اتصال، تخزين)، حتى لو في مكان واحد | غالبًا hook: الشاشة تقول عايزة إيه، والتفاصيل في ملفها |
| حساب من غير hooks: [[formatPrice]] | دالة عادية، من غير [[use]] |
| سطر [[useState]] واحد متكرر | سيبه. التكرار ده رخيص |
| «يشتغل مرة أول ما يفتح»: [[useMount(fn)]] | لأ. بيخبّي الـ array من الـ lint |

**الاسم يقول الشغلانة:** [[useSeconds]]، [[useOnline]]، [[useChatRoom(room)]]. لو الاسم طلع [[useCardLogic]]، يبقى انت نقلت الكود من مكانه وبس.

---

## الخلاصة

- دالة اسمها [[use]] وبعدها حرف كبير، جواها hooks. اللي بتقراه parameters، واللي محتاجينه [[return]].
- كل نداء له state لوحده.
- دالة جاية من برّه: [[useEffectEvent]] جوه الـ hook.
- الاسم شغلانة محددة. ومفيش hooks جوه؟ مفيش [[use]].

---

## للرجوع: تفاصيل

### hook بيرجّع دوال

اللي بينادي ممكن يحط الدالة في array أو يبعتها لـ component في [[memo]]. لفّها بـ [[useCallback]]، عشان متبقاش جديدة كل رسمة:

~~~js
export function useToggle(first = false) {
  const [isOn, setIsOn] = useState(first)
  const toggle = useCallback(() => setIsOn(on => !on), [])
  return [isOn, toggle]
}
~~~

(مع React Compiler ده بيتعمل لوحده.)

### ليه الاسم لازم [[use]]؟

الـ lint بيعرف الـ hooks من الاسم: [[use]] وبعدها حرف كبير. [[getSeconds]] أو [[usetoggle]] وجواها [[useState]]: بيوقّفك عندها.

دالة من غير hooks تفضل باسم عادي، فتنفع في أي مكان، حتى جوه [[if]]:

~~~js
if (isOpen) {
  list = sortByTime(visits)    // تمام
  list = useSorted(visits)     // الـ lint بيرفض، حتى لو مفيش hooks جواها
}
~~~

استثناء واحد: دالة ناوي تحط فيها hooks قريب. سمّيها [[use…]] من دلوقتي، عشان محدش يناديها في [[if]] وتتكسر يوم ما تتحط.

### [[useDebugValue(value, format?)]]

بيكتب قيمة جنب اسم الـ hook في React DevTools، وبيتكتب جوه الـ hook:

~~~js
useDebugValue(isOnline ? 'متصل' : 'مقطوع')
useDebugValue(date, d => d.toLocaleTimeString())
~~~

التانية للتنسيق التقيل: DevTools بتنادي الدالة لما تفتح الـ component بس. (جربنا من غير DevTools: ولا مرة اتنادت. وشكلها في DevTools من الـ docs.) مبيغيّرش حاجة في الصفحة، ومش محتاجه في كل hook. مفيد في hook بيستخدمه ناس كتير وجواه state صعبة القراية.

### طلب البيانات في hook؟

[[useData(url)]] فيه [[fetch]] و loading و error أحسن من نسخها، ولما تجيب مكتبة تبدّلها من مكان واحد. الكاش وإعادة الطلب شغل المكتبة: درس «useQuery». و React نفسها بتقرا الـ promise وقت الرسم: درس «use(Promise)».`,
          lines: [
            R`هات الـ hooks الاتنين من React.`,
            R`الـ hook: القيمة اللي بتتغير بسرعة، والمدة.`,
            R`القيمة المتأخرة، state للي نادى.`,
            R`شغل بيبدأ بعد ما الصفحة تترسم.`,
            R`بعد المدة، خد القيمة.`,
            R`حرف جديد؟ الـ timer القديم يتلغي.`,
            R`عيد مع كل قيمة أو مدة جديدة.`,
            R`اللي بينادي بياخد المتأخرة بس.`,
            R`قفلة الـ hook.`,
            R`صفحة البحث اللي بتستخدم الـ hook.`,
            R`اللي في الخانة دلوقتي.`,
            R`نفسه، بعد ما الكتابة تقف.`,
            R`من هنا اللي هيبان على الشاشة.`,
            R`عنصر واحد حوالين الباقي.`,
            R`الخانة بتاخد [[text]]، فالكتابة مش بتتأخر.`,
            R`والبحث بياخد [[query]]، فبيستنى آخر حرف.`,
            R`قفلة العنصر اللي حوالين الكل.`,
            R`قفلة الـ return.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**hook، ولا دالة، ولا سيبه؟** لكل واحد اكتب الاختيار والاسم. (من قسم ٥)

1. [[price.toLocaleString() + ' جنيه']] مكتوبة في ٧ أماكن.
2. [[addEventListener('keydown')]] وتنضيفه، في ٣ شاشات.
3. [[const [isOpen, setIsOpen] = useState(false)]] في ٥ كروت.
4. effect بيفتح خط شات، وفي شاشة واحدة، ٢٠ سطر.
5. [[useEffect(() => track('open'), [])]] في كل صفحة.`,
              done: R`٥ اختيارات، ومع كل hook اسم بيقول الشغلانة.`,
              sol: R`| | الاختيار | الاسم |
|---|---|---|
| 1 | دالة | [[formatPrice]]: مفيهاش hooks |
| 2 | hook | [[useKeyDown(onKey)]] |
| 3 | سيبه | سطر واحد واضح. ولو بتقلبه كتير: [[useToggle]] |
| 4 | hook، حتى لو مرة | [[useChatRoom(room)]]: الشاشة تقول عايزة إيه، والتفاصيل في ملفها |
| 5 | hook باسم الشغلانة | [[useOpenLog(page)]]، مش [[useMount(fn)]] |

**الغلطة الشائعة:** تستنى التكرار بس. الرابعة مش متكررة، والـ effect لوحده بيغطي على كود الشاشة.` },
            { lvl: "تطبيق", t: R`**نفس الـ ٧ سطور مرتين.** الكلمة بتظهر شوية وتختفي في زرارين. طلّعهم في [[useFlash(ms)]] في ملفها، وترجّع [[[isOn, flash]]]. المدتين مختلفين: 800 و 1500. (من قسم ١)`,
              done: R`الاتنين زي ما كانوا، كل واحد بمدته، ومفيش [[useEffect]] ولا [[useState]] في [[App.jsx]].`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'

function CopyPhone() {
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    if (clicks === 0) return
    const id = setTimeout(() => setClicks(0), 800)
    return () => clearTimeout(id)
  }, [clicks])

  return <button onClick={() => setClicks(clicks + 1)}>{clicks > 0 ? 'اتنسخ' : 'انسخ الرقم'}</button>
}

function SaveName() {
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    if (clicks === 0) return
    const id = setTimeout(() => setClicks(0), 1500)
    return () => clearTimeout(id)
  }, [clicks])

  return <p>سلمى <button onClick={() => setClicks(clicks + 1)}>احفظ</button> {clicks > 0 && <b>اتحفظ</b>}</p>
}

export default function App() {
  return <main><CopyPhone /><SaveName /></main>
}
//// useFlash.js
// اكتب useFlash(ms) هنا، ورجّع [isOn, flash]`,
                checks: [
                  { say: R`«انسخ» بتقول «اتنسخ» وترجع بعد 800`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const b = $$('button')[0]; await click(b); const a = b.textContent; await pass(700); const c = b.textContent; await pass(200); return a === 'اتنسخ' && c === 'اتنسخ' && b.textContent.includes('الرقم') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`«احفظ» مدتها 1500، والتانية ساكتة`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await click($$('button')[1]); await pass(1400); const a = text('p'), b = text($$('button')[0]); await pass(200); return a.includes('اتحفظ') && b.includes('الرقم') && !text('p').includes('اتحفظ') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`دوسة تانية بتبدأ المدة من الأول`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const b = $$('button')[0]; await click(b); await pass(500); await click(b); await pass(500); const a = b.textContent; await pass(400); return a === 'اتنسخ' && b.textContent.includes('الرقم') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الزرارين بياخدوا الكلمة من [[useFlash]]، كل واحد بمدته`, run: R`const m = exports('useFlash'); if (!m.useFlash) return false; m.useFlash = ms => [ms === 800, () => {}]; const a = await render(el('CopyPhone')), b = await render(el('SaveName')); m.useFlash = ms => [ms === 1500, () => {}]; const c = await render(el('CopyPhone')), d = await render(el('SaveName')); return text(a) === 'اتنسخ' && !text(b).includes('اتحفظ') && text(c).includes('الرقم') && text(d).includes('اتحفظ')` },
                  { say: R`مفيش [[useState]] ولا [[useEffect]] في [[App.jsx]]`, run: R`return !/\buse(State|Effect)\b/.test(src.split(/^\/\/\/\/ /m)[0].replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''))` }
                ],
                bad: [
                  { why: "[[useState]] القديمة لسه في [[App.jsx]]", code: R`import { useState } from 'react'
import { useFlash } from './useFlash'

function CopyPhone() {
  const [clicks, setClicks] = useState(0)
  const [isOn, flash] = useFlash(800)
  return <button onClick={flash}>{isOn ? 'اتنسخ' : 'انسخ الرقم'}</button>
}

function SaveName() {
  const [isOn, flash] = useFlash(1500)
  return <p>سلمى <button onClick={flash}>احفظ</button> {isOn && <b>اتحفظ</b>}</p>
}

export default function App() {
  return <main><CopyPhone /><SaveName /></main>
}
//// useFlash.js
import { useEffect, useState } from 'react'

export function useFlash(ms) {
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    if (clicks === 0) return
    const id = setTimeout(() => setClicks(0), ms)
    return () => clearTimeout(id)
  }, [clicks, ms])

  function flash() {
    setClicks(clicks + 1)
  }

  return [clicks > 0, flash]
}` },
                  { why: "المدة ثابتة جوه الـ hook", code: R`import { useFlash } from './useFlash'

function CopyPhone() {
  const [isOn, flash] = useFlash(800)
  return <button onClick={flash}>{isOn ? 'اتنسخ' : 'انسخ الرقم'}</button>
}

function SaveName() {
  const [isOn, flash] = useFlash(1500)
  return <p>سلمى <button onClick={flash}>احفظ</button> {isOn && <b>اتحفظ</b>}</p>
}

export default function App() {
  return <main><CopyPhone /><SaveName /></main>
}
//// useFlash.js
import { useEffect, useState } from 'react'

export function useFlash(ms) {
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    if (clicks === 0) return
    const id = setTimeout(() => setClicks(0), 800)
    return () => clearTimeout(id)
  }, [clicks, ms])

  function flash() {
    setClicks(clicks + 1)
  }

  return [clicks > 0, flash]
}` },
                  { why: "من غير cleanup: الدوسة التانية بتختفي بدري", code: R`import { useFlash } from './useFlash'

function CopyPhone() {
  const [isOn, flash] = useFlash(800)
  return <button onClick={flash}>{isOn ? 'اتنسخ' : 'انسخ الرقم'}</button>
}

function SaveName() {
  const [isOn, flash] = useFlash(1500)
  return <p>سلمى <button onClick={flash}>احفظ</button> {isOn && <b>اتحفظ</b>}</p>
}

export default function App() {
  return <main><CopyPhone /><SaveName /></main>
}
//// useFlash.js
import { useEffect, useState } from 'react'

export function useFlash(ms) {
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    if (clicks === 0) return
    const id = setTimeout(() => setClicks(0), ms)
  }, [clicks, ms])

  function flash() {
    setClicks(clicks + 1)
  }

  return [clicks > 0, flash]
}` },
                  { why: "[[isOn]] بـ true و false: الدوسة التانية مش تغيير", code: R`import { useFlash } from './useFlash'

function CopyPhone() {
  const [isOn, flash] = useFlash(800)
  return <button onClick={flash}>{isOn ? 'اتنسخ' : 'انسخ الرقم'}</button>
}

function SaveName() {
  const [isOn, flash] = useFlash(1500)
  return <p>سلمى <button onClick={flash}>احفظ</button> {isOn && <b>اتحفظ</b>}</p>
}

export default function App() {
  return <main><CopyPhone /><SaveName /></main>
}
//// useFlash.js
import { useEffect, useState } from 'react'

export function useFlash(ms) {
  const [isOn, setIsOn] = useState(false)

  useEffect(() => {
    if (!isOn) return
    const id = setTimeout(() => setIsOn(false), ms)
    return () => clearTimeout(id)
  }, [isOn, ms])

  function flash() {
    setIsOn(true)
  }

  return [isOn, flash]
}` }
                ],
                also: [R`import { useFlash } from './useFlash'

function CopyPhone() {
  const [isOn, flash] = useFlash(800)
  return <button onClick={flash}>{isOn ? 'اتنسخ' : 'انسخ الرقم'}</button>
}

function SaveName() {
  const [isOn, flash] = useFlash(1500)
  return <p>سلمى <button onClick={flash}>احفظ</button> {isOn && <b>اتحفظ</b>}</p>
}

export default function App() {
  return <main><CopyPhone /><SaveName /></main>
}
//// useFlash.js
import { useEffect, useRef, useState } from 'react'

export function useFlash(ms) {
  const [isOn, setIsOn] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  function flash() {
    clearTimeout(timer.current)
    setIsOn(true)
    timer.current = setTimeout(() => setIsOn(false), ms)
  }

  return [isOn, flash]
}`,
                  R`import { useFlash } from './useFlash'

function CopyPhone() {
  const [isOn, flash] = useFlash(800)
  return <button onClick={flash}>{isOn ? 'اتنسخ' : 'انسخ الرقم'}</button>
}

function SaveName() {
  const [isOn, flash] = useFlash(1500)
  return <p>سلمى <button onClick={flash}>احفظ</button> {isOn && <b>اتحفظ</b>}</p>
}

export default function App() {
  return <main><CopyPhone /><SaveName /></main>
}
//// useFlash.js
import { useEffect, useState } from 'react'

export function useFlash(ms) {
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    if (clicks === 0) return
    const id = setTimeout(() => setClicks(0), ms)
    return () => clearTimeout(id)
  }, [clicks, ms])

  function flash() {
    setClicks(c => c + 1)
  }

  return [clicks > 0, flash]
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { useFlash } from './useFlash'

function CopyPhone() {
  const [isOn, flash] = useFlash(800)
  return <button onClick={flash}>{isOn ? 'اتنسخ' : 'انسخ الرقم'}</button>
}

function SaveName() {
  const [isOn, flash] = useFlash(1500)
  return <p>سلمى <button onClick={flash}>احفظ</button> {isOn && <b>اتحفظ</b>}</p>
}

export default function App() {
  return <main><CopyPhone /><SaveName /></main>
}
//// useFlash.js
import { useEffect, useState } from 'react'

export function useFlash(ms) {
  const [clicks, setClicks] = useState(0)

  useEffect(() => {
    if (clicks === 0) return
    const id = setTimeout(() => setClicks(0), ms)
    return () => clearTimeout(id)
  }, [clicks, ms])

  function flash() {
    setClicks(clicks + 1)
  }

  return [clicks > 0, flash]
}
~~~

- اللي كان مختلف بين الاتنين (المدة) بقى parameter. اللي كان زي بعضه اتنقل.
- اللي بينادي ميعرفش إن جوه [[clicks]]. لو غيّرتها لـ [[useRef]] بكرة، الزرارين مش هيحسوا.
- [[flash]] من غير [[useCallback]]: الزرار مش في [[memo]]، ومحدش حاططها في array. hook هيستخدمه غيرك في مشروع كامل؟ لفّها.
- **الغلطة الشائعة:** تبسّط [[clicks]] لـ [[true]] و [[false]] وانت بتنقل. الدوسة التانية مش هتغيّر حاجة، فالمدة مش هتبدأ من الأول. انقل الأول، وجرّب، وبعدها حسّن.` },
            { lvl: "تطبيق", t: R`**بحث بيبعت طلب مع كل حرف.** [[useDebounce]] بترجّع القيمة زي ما هي. خلّيها تستنى [[delay]] بعد آخر حرف، من غير ما تلمس [[App.jsx]]. (من قسم ٣)`,
              done: R`«سلمى» بسرعة: «طلب» واحدة في الـ Console. و«استنى أكتر» بتطوّل المدة.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce'

export default function Search() {
  const [text, setText] = useState('')
  const [delay, setDelay] = useState(300)
  const query = useDebounce(text, delay)

  useEffect(() => {
    if (query) console.log('طلب:', query)
  }, [query])

  return (
    <main>
      <input aria-label="ابحث" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={() => setDelay(900)}>استنى أكتر</button>
      <p>بندوّر على: {query}</p>
    </main>
  )
}
//// useDebounce.js
export function useDebounce(value, delay = 400) {
  return value
}`,
                checks: [
                  { say: R`٤ حروف بسرعة: طلب واحد، بالكلمة كلها`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { for (const v of ['س', 'سل', 'سلم', 'سلمى']) { await type('input', v); await pass(40) } await pass(450); const l = logs().filter(x => x.includes('طلب')); return l.length === 1 && l[0].includes('سلمى') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الخانة نفسها مبتتأخرش`, run: R`await type('input', 'هب'); return $('input').value === 'هب' && !text('p').includes('هب')` },
                  { say: R`قبل المدة مفيش طلب، وبعدها فيه`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await type('input', 'منى'); await pass(150); const a = logs().length; await pass(300); return a === 0 && logs().length === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`المدة بتتغير وهي شغالة`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { await click('button'); await type('input', 'عمر'); await pass(500); const a = text('p').includes('عمر'); await pass(600); return !a && text('p').includes('عمر') } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`مفيش timer فاضل بعد ما الصفحة تتشال`, run: R`const st = window.setTimeout, ct = window.clearTimeout, open = new Set(); window.setTimeout = (f, ms, ...a) => { const id = st(() => { open.delete(id); f(...a) }, ms); if (ms >= 200) open.add(id); return id }; window.clearTimeout = id => { open.delete(id); ct(id) }; try { await type('input', 'كريم'); const had = open.size; await unmount(); return had > 0 && open.size === 0 } finally { window.setTimeout = st; window.clearTimeout = ct }` }
                ],
                bad: [
                  { why: "من غير cleanup: كل حرف بيوصل متأخر", code: R`import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce'

export default function Search() {
  const [text, setText] = useState('')
  const [delay, setDelay] = useState(300)
  const query = useDebounce(text, delay)

  useEffect(() => {
    if (query) console.log('طلب:', query)
  }, [query])

  return (
    <main>
      <input aria-label="ابحث" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={() => setDelay(900)}>استنى أكتر</button>
      <p>بندوّر على: {query}</p>
    </main>
  )
}
//// useDebounce.js
import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 400) {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setSettled(value), delay)
  }, [value, delay])

  return settled
}` },
                  { why: "المدة ثابتة", code: R`import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce'

export default function Search() {
  const [text, setText] = useState('')
  const [delay, setDelay] = useState(300)
  const query = useDebounce(text, delay)

  useEffect(() => {
    if (query) console.log('طلب:', query)
  }, [query])

  return (
    <main>
      <input aria-label="ابحث" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={() => setDelay(900)}>استنى أكتر</button>
      <p>بندوّر على: {query}</p>
    </main>
  )
}
//// useDebounce.js
import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 400) {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setSettled(value), 300)
    return () => clearTimeout(id)
  }, [value, delay])

  return settled
}` },
                  { why: "array فاضية: الطلب مبيروحش", code: R`import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce'

export default function Search() {
  const [text, setText] = useState('')
  const [delay, setDelay] = useState(300)
  const query = useDebounce(text, delay)

  useEffect(() => {
    if (query) console.log('طلب:', query)
  }, [query])

  return (
    <main>
      <input aria-label="ابحث" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={() => setDelay(900)}>استنى أكتر</button>
      <p>بندوّر على: {query}</p>
    </main>
  )
}
//// useDebounce.js
import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 400) {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setSettled(value), delay)
    return () => clearTimeout(id)
  }, [])

  return settled
}` },
                  { why: "بيبعت على طول ويسكت بعدها", code: R`import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce'

export default function Search() {
  const [text, setText] = useState('')
  const [delay, setDelay] = useState(300)
  const query = useDebounce(text, delay)

  useEffect(() => {
    if (query) console.log('طلب:', query)
  }, [query])

  return (
    <main>
      <input aria-label="ابحث" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={() => setDelay(900)}>استنى أكتر</button>
      <p>بندوّر على: {query}</p>
    </main>
  )
}
//// useDebounce.js
import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 400) {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    setSettled(value)
  }, [value, delay])

  return settled
}` }
                ],
                also: [R`import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce'

export default function Search() {
  const [text, setText] = useState('')
  const [delay, setDelay] = useState(300)
  const query = useDebounce(text, delay)

  useEffect(() => {
    if (query) console.log('طلب:', query)
  }, [query])

  return (
    <main>
      <input aria-label="ابحث" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={() => setDelay(900)}>استنى أكتر</button>
      <p>بندوّر على: {query}</p>
    </main>
  )
}
//// useDebounce.js
import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 400) {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const id = setTimeout(setSettled, delay, value)
    return () => clearTimeout(id)
  }, [value, delay])

  return settled
}`,
                  R`import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce'

export default function Search() {
  const [text, setText] = useState('')
  const [delay, setDelay] = useState(300)
  const query = useDebounce(text, delay)

  useEffect(() => {
    if (query) console.log('طلب:', query)
  }, [query])

  return (
    <main>
      <input aria-label="ابحث" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={() => setDelay(900)}>استنى أكتر</button>
      <p>بندوّر على: {query}</p>
    </main>
  )
}
//// useDebounce.js
import { useEffect, useState } from 'react'

export const useDebounce = (value, delay = 400) => {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setSettled(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return settled
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { useEffect, useState } from 'react'
import { useDebounce } from './useDebounce'

export default function Search() {
  const [text, setText] = useState('')
  const [delay, setDelay] = useState(300)
  const query = useDebounce(text, delay)

  useEffect(() => {
    if (query) console.log('طلب:', query)
  }, [query])

  return (
    <main>
      <input aria-label="ابحث" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button onClick={() => setDelay(900)}>استنى أكتر</button>
      <p>بندوّر على: {query}</p>
    </main>
  )
}
//// useDebounce.js
import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 400) {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setSettled(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return settled
}
~~~

- [[App.jsx]] متغيرش: كان بينادي الـ hook من الأول، والتصليح في مكان واحد.
- [[text]] للخانة، و [[query]] للطلب. لو الخانة خدت [[query]]، الكتابة نفسها هتتأخر.
- **الغلطة الشائعة:** [[setTimeout]] من غير [[clearTimeout]]. الأربع طلبات لسه بيروحوا، بس متأخرين.
- الردود لسه ممكن ترجع بترتيب غلط. ده درس «race condition»، والـ debounce مبيحلوش.` },
            { lvl: "تطبيق", t: R`**العداد بيقف طول ما بتكتب.** كل ٦٠٠ms المفروض حد جديد ينضم، والكتابة في الملحوظة بتوقّفه. صلّح [[useInterval]] بس، و [[App.jsx]] زي ما هو. (من قسم ٤)`,
              done: R`العدد بيزيد وانت بتكتب، وبعد «كل مرة» بيزيد بالخطوة الجديدة من غير ما يبدأ من الأول.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect } from 'react'

export function useInterval(onTick, ms) {
  useEffect(() => {
    const id = setInterval(onTick, ms)
    return () => clearInterval(id)
  }, [onTick, ms])
}`,
                checks: [
                  { say: R`بيزيد كل ٦٠٠ms`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const n = () => +text('h3').match(/\d+/)[0]; await remount(); const a = n(); await pass(1500); return n() - a === 2 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`والكتابة مش بتوقّفه`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const n = () => +text('h3').match(/\d+/)[0]; await remount(); const a = n(); for (let i = 0; i < 7; i++) { await type('input', i % 2 ? 'م' : 'ن'); await pass(200) } return n() - a === 2 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`الخطوة الجديدة بتشتغل`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const n = () => +text('h3').match(/\d+/)[0]; await remount(); const a = n(); await click('button'); await click('button'); await pass(700); return n() - a === 3 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`timer واحد بيتركّب، ومفيش حاجة بتفضل`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const { useInterval: u } = exports('useInterval'); let c = 0; const D = () => { u(() => { c++ }, 200); return null }; const box = await render(el(D)), first = last; for (let i = 1; i < 5; i++) { await box.set({ i }); await pass(60) } await pass(250); const ok = last === first && jobs.size === 1 && c > 0; await box.unmount(); return ok && jobs.size === 0 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`اتنين في نفس الصفحة: كل واحد بدالته`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const { useInterval: u } = exports('useInterval'); let a = 0, b = 0; const D = () => { u(() => { a++ }, 100); u(() => { b++ }, 150); return null }; await render(el(D)); await pass(300); return a === 3 && b === 2 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`المدة اتغيرت: الـ timer بيمشي على الجديدة`, run: R`const W = window, T = ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'], real = W.__real ??= T.map(k => W[k]), jobs = new Map(), act = component('act'); let now = 0, last = 9000;
const add = every => (f, ms, ...a) => { jobs.set(++last, { f: () => f(...a), at: now + (+ms || 0), every: every && Math.max(+ms || 0, 4) }); return last };
W.setTimeout = add(false); W.setInterval = add(true); W.clearTimeout = W.clearInterval = id => { jobs.delete(+id) };
const flush = async f => { W.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { W.IS_REACT_ACT_ENVIRONMENT = false } };
const pass = async ms => { const end = now + ms; for (;;) { const next = [...jobs].filter(x => x[1].at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0]; if (!next) break; const [id, j] = next; now = j.at; if (j.every) j.at += j.every; else jobs.delete(id); await flush(j.f) } now = end };
try { const { useInterval: u } = exports('useInterval'); let c = 0; const D = ({ ms }) => { u(() => { c++ }, ms); return null }; const box = await render(el(D, { ms: 60000 })); await box.set({ ms: 60 }); await pass(100); return c === 1 } finally { T.forEach((k, i) => { W[k] = real[i] }) }` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current === (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` }
                ],
                bad: [
                  { why: "شال الدالة من الـ array: بتشوف القديم", code: R`import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect } from 'react'

export function useInterval(onTick, ms) {
  useEffect(() => {
    const id = setInterval(onTick, ms)
    return () => clearInterval(id)
  }, [ms])
}` },
                  { why: "من غير cleanup", code: R`import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect, useEffectEvent } from 'react'

export function useInterval(onTick, ms) {
  const tick = useEffectEvent(onTick)

  useEffect(() => {
    const id = setInterval(() => tick(), ms)
  }, [ms])
}` },
                  { why: "[[useCallback]] في [[App.jsx]]، والـ hook زي ما هو", code: R`import { useCallback, useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(useCallback(() => setWaiting(waiting + step), [waiting, step]), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect } from 'react'

export function useInterval(onTick, ms) {
  useEffect(() => {
    const id = setInterval(onTick, ms)
    return () => clearInterval(id)
  }, [onTick, ms])
}` },
                  { why: "الدالة في متغير واحد برّه: التايمرين بينادوا آخر واحدة", code: R`import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect } from 'react'

let latest

export function useInterval(onTick, ms) {
  useEffect(() => {
    latest = onTick
  })

  useEffect(() => {
    const id = setInterval(() => latest(), ms)
    return () => clearInterval(id)
  }, [ms])
}` },
                  { why: "[[ms]] ناقصة من الـ array: المدة الجديدة مبتوصلش", code: R`import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect, useEffectEvent } from 'react'

export function useInterval(onTick, ms) {
  const tick = useEffectEvent(onTick)

  useEffect(() => {
    const id = setInterval(() => tick(), ms)
    return () => clearInterval(id)
  }, [])
}` },
                  { why: "ref بيتكتب وقت الرسم", code: R`import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect, useRef } from 'react'

export function useInterval(onTick, ms) {
  const latest = useRef(onTick)
  latest.current = onTick

  useEffect(() => {
    const id = setInterval(() => latest.current(), ms)
    return () => clearInterval(id)
  }, [ms])
}` },
                  { why: "المدة برّه الـ array والدالة لسه جواها", code: R`import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect } from 'react'

export function useInterval(onTick, ms) {
  useEffect(() => {
    const id = setInterval(onTick, ms)
    return () => clearInterval(id)
  }, [onTick])
}` }
                ],
                also: [R`import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect, useRef } from 'react'

export function useInterval(onTick, ms) {
  const latest = useRef(onTick)

  useEffect(() => {
    latest.current = onTick
  })

  useEffect(() => {
    const id = setInterval(() => latest.current(), ms)
    return () => clearInterval(id)
  }, [ms])
}`,
                  R`import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect, useEffectEvent } from 'react'

export function useInterval(onTick, ms) {
  const tick = useEffectEvent(() => onTick())

  useEffect(() => {
    const id = setInterval(() => tick(), ms)
    return () => clearInterval(id)
  }, [ms])
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { useState } from 'react'
import { useInterval } from './useInterval'

export default function Desk() {
  const [note, setNote] = useState('')
  const [waiting, setWaiting] = useState(3)
  const [step, setStep] = useState(1)

  useInterval(() => setWaiting(waiting + step), 600)

  return (
    <main>
      <h3>مستنيين: {waiting}</h3>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />{' '}
      <button onClick={() => setStep(step + 1)}>كل مرة {step}</button>
    </main>
  )
}
//// useInterval.js
import { useEffect, useEffectEvent } from 'react'

export function useInterval(onTick, ms) {
  const tick = useEffectEvent(onTick)

  useEffect(() => {
    const id = setInterval(() => tick(), ms)
    return () => clearInterval(id)
  }, [ms])
}
~~~

كل حرف بيرسم [[Desk]]، والرسمة بتعمل دالة جديدة، والـ effect كان بيقفل الـ timer ويبدأ ٦٠٠ms من الأول.

- تشيل [[onTick]] من الـ array: بيقف عند 4، لأن الدالة الأولى شايفة [[waiting]] بـ 3 دايمًا.
- [[useCallback]] في [[App.jsx]]: الكتابة مبقتش بتوقّفه، بس «كل مرة» لسه بيبدأ الـ ٦٠٠ms من الأول. وكل اللي بينادي لازم يفتكرها.
- [[latest.current = onTick]] وسط الـ hook: شغال، بس كتابة في ref وقت الرسم، والـ lint بيرفضها. اكتبها في effect.
- [[useEffectEvent]] جوه الـ hook: الـ timer ثابت، والدالة آخر نسخة.` },
            { lvl: "تحدي", t: R`**بندوس، والسلة 0.** ٣ components بينادوا [[useCart()]]، والخدمة بتتضاف، ومفيش حاجة بتظهر فوق ولا في الإجمالي. اعرف السبب، وصلّحه في [[cart.jsx]] وسطر في [[App]]. الـ components التلاتة زي ما هم. (من قسم ٢)`,
              done: R`كشف وتنضيف: «السلة: 2» و«الإجمالي 750 جنيه».`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useCart } from './cart'

const services = [{ id: 1, name: 'كشف', price: 300 }, { id: 2, name: 'تنضيف', price: 450 }]

function Header() {
  const { items } = useCart()
  return <h3>السلة: {items.length}</h3>
}

function Services() {
  const { add } = useCart()
  return services.map(s => <button key={s.id} onClick={() => add(s)}>{s.name}</button>)
}

function Total() {
  const { total } = useCart()
  return <p>الإجمالي {total} جنيه</p>
}

export default function App() {
  return (
    <main><Header /><Services /><Total /></main>
  )
}
//// cart.jsx
import { useState } from 'react'

export function useCart() {
  const [items, setItems] = useState([])
  const total = items.reduce((sum, x) => sum + x.price, 0)

  function add(service) {
    setItems(old => [...old, service])
  }

  return { items, total, add }
}`,
                checks: [
                  { say: R`العدد فوق بيزيد`, run: R`await click($$('button')[0]); await click($$('button')[1]); return text('h3').includes('2')` },
                  { say: R`والإجمالي معاه`, run: R`await click($$('button')[0]); await click($$('button')[1]); return text('p').includes('750')` },
                  { say: R`نفس الخدمة مرتين بتتحسب مرتين`, run: R`await click($$('button')[0]); await click($$('button')[0]); return text('h3').includes('2') && text('p').includes('600')` },
                  { say: R`[[Header]] و [[Total]] بياخدوا من [[useCart]]، من غير props`, run: R`return ['Header', 'Services', 'Total'].every(n => made('App').filter(x => x.name === n).every(x => Object.keys(x.props).length === 0)) && typeof exports('cart').useCart === 'function'` },
                  { say: R`صفحة جديدة بتبدأ بسلة فاضية`, run: R`await click($$('button')[0]); const a = text('h3').includes('1'); await unmount(); const r = await render(el('App')); return a && text(r.querySelector('h3')).includes('0')` }
                ],
                bad: [
                  { why: "props من فوق", code: R`import { useCart } from './cart'

const services = [{ id: 1, name: 'كشف', price: 300 }, { id: 2, name: 'تنضيف', price: 450 }]

function Header({ items }) {
  return <h3>السلة: {items.length}</h3>
}

function Services({ add }) {
  return services.map(s => <button key={s.id} onClick={() => add(s)}>{s.name}</button>)
}

function Total({ total }) {
  return <p>الإجمالي {total} جنيه</p>
}

export default function App() {
  const { items, total, add } = useCart()
  return (
    <main><Header items={items} /><Services add={add} /><Total total={total} /></main>
  )
}
//// cart.jsx
import { useState } from 'react'

export function useCart() {
  const [items, setItems] = useState([])
  const total = items.reduce((sum, x) => sum + x.price, 0)

  function add(service) {
    setItems(old => [...old, service])
  }

  return { items, total, add }
}` },
                  { why: "array مشتركة برّه: الشاشة مبتعرفش", code: R`import { useCart } from './cart'

const services = [{ id: 1, name: 'كشف', price: 300 }, { id: 2, name: 'تنضيف', price: 450 }]

function Header() {
  const { items } = useCart()
  return <h3>السلة: {items.length}</h3>
}

function Services() {
  const { add } = useCart()
  return services.map(s => <button key={s.id} onClick={() => add(s)}>{s.name}</button>)
}

function Total() {
  const { total } = useCart()
  return <p>الإجمالي {total} جنيه</p>
}

export default function App() {
  return (
    <main><Header /><Services /><Total /></main>
  )
}
//// cart.jsx
import { useState } from 'react'

const items = []

export function useCart() {
  const [, setCount] = useState(0)
  const total = items.reduce((sum, x) => sum + x.price, 0)

  function add(service) {
    items.push(service)
    setCount(items.length)
  }

  return { items, total, add }
}` },
                  { why: "provider حوالين كل واحد", code: R`import { CartProvider, useCart } from './cart'

const services = [{ id: 1, name: 'كشف', price: 300 }, { id: 2, name: 'تنضيف', price: 450 }]

function Header() {
  const { items } = useCart()
  return <h3>السلة: {items.length}</h3>
}

function Services() {
  const { add } = useCart()
  return services.map(s => <button key={s.id} onClick={() => add(s)}>{s.name}</button>)
}

function Total() {
  const { total } = useCart()
  return <p>الإجمالي {total} جنيه</p>
}

export default function App() {
  return (
    <CartProvider>
      <main><Header /><CartProvider><Services /></CartProvider><Total /></main>
    </CartProvider>
  )
}
//// cart.jsx
import { createContext, useContext, useState } from 'react'

const Cart = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const total = items.reduce((sum, x) => sum + x.price, 0)

  function add(service) {
    setItems(old => [...old, service])
  }

  return <Cart value={{ items, total, add }}>{children}</Cart>
}

export function useCart() {
  const cart = useContext(Cart)
  if (cart === null) throw new Error('useCart محتاجة CartProvider فوقها')
  return cart
}` }
                ],
                also: [R`import { CartProvider, useCart } from './cart'

const services = [{ id: 1, name: 'كشف', price: 300 }, { id: 2, name: 'تنضيف', price: 450 }]

function Header() {
  const { items } = useCart()
  return <h3>السلة: {items.length}</h3>
}

function Services() {
  const { add } = useCart()
  return services.map(s => <button key={s.id} onClick={() => add(s)}>{s.name}</button>)
}

function Total() {
  const { total } = useCart()
  return <p>الإجمالي {total} جنيه</p>
}

export default function App() {
  return (
    <CartProvider>
      <main><Header /><Services /><Total /></main>
    </CartProvider>
  )
}
//// cart.jsx
import { createContext, useContext, useState } from 'react'

const Cart = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const total = items.reduce((sum, x) => sum + x.price, 0)

  function add(service) {
    setItems(old => [...old, service])
  }

  return <Cart value={{ items, total, add }}>{children}</Cart>
}

export function useCart() {
  const cart = useContext(Cart)
  return cart
}`,
                  R`import { CartProvider, useCart } from './cart'

const services = [{ id: 1, name: 'كشف', price: 300 }, { id: 2, name: 'تنضيف', price: 450 }]

function Header() {
  const { items } = useCart()
  return <h3>السلة: {items.length}</h3>
}

function Services() {
  const { add } = useCart()
  return services.map(s => <button key={s.id} onClick={() => add(s)}>{s.name}</button>)
}

function Total() {
  const { total } = useCart()
  return <p>الإجمالي {total} جنيه</p>
}

export default function App() {
  return (
    <CartProvider>
      <main><Header /><Services /><Total /></main>
    </CartProvider>
  )
}
//// cart.jsx
import { createContext, useContext, useReducer } from 'react'

const Cart = createContext(null)

export function CartProvider({ children }) {
  const [items, add] = useReducer((old, service) => [...old, service], [])
  const total = items.reduce((sum, x) => sum + x.price, 0)

  return <Cart value={{ items, total, add }}>{children}</Cart>
}

export function useCart() {
  const cart = useContext(Cart)
  if (cart === null) throw new Error('useCart محتاجة CartProvider فوقها')
  return cart
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { CartProvider, useCart } from './cart'

const services = [{ id: 1, name: 'كشف', price: 300 }, { id: 2, name: 'تنضيف', price: 450 }]

function Header() {
  const { items } = useCart()
  return <h3>السلة: {items.length}</h3>
}

function Services() {
  const { add } = useCart()
  return services.map(s => <button key={s.id} onClick={() => add(s)}>{s.name}</button>)
}

function Total() {
  const { total } = useCart()
  return <p>الإجمالي {total} جنيه</p>
}

export default function App() {
  return (
    <CartProvider>
      <main><Header /><Services /><Total /></main>
    </CartProvider>
  )
}
//// cart.jsx
import { createContext, useContext, useState } from 'react'

const Cart = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const total = items.reduce((sum, x) => sum + x.price, 0)

  function add(service) {
    setItems(old => [...old, service])
  }

  return <Cart value={{ items, total, add }}>{children}</Cart>
}

export function useCart() {
  const cart = useContext(Cart)
  if (cart === null) throw new Error('useCart محتاجة CartProvider فوقها')
  return cart
}
~~~

كان فيه ٣ سلات: كل نداء لـ [[useCart()]] عمل [[useState]] لوحده. [[Services]] كانت بتضيف لسلتها هي، ومحدش بيعرضها.

الـ state اتنقلت للـ provider، و [[useCart]] بقت بتقرا بس. الاسم زي ما هو، فالـ components متغيروش.

الملف فيه component و hook مع بعض عشان التمرين قصير، والـ lint في مشروعك هيرفضه. اقسمه زي جدول الدرس اللي فات.

**الغلطة الشائعة:** array برّه الـ component. القيمة بقت واحدة فعلًا، بس [[Header]] مبيترسمش لما تتغير. (الدرس بعد الجاي بيوصّل حاجة زي دي صح.)` }
          ],
          sol: R`مرة واحدة، بعد ٤٠٠ms من آخر حرف. كل حرف قبلها لغى timer اللي قبله. ومع 2000 وحرف كل ثانية السطر مبيتحركش خالص طول ما بتكتب: مفيش timer بيلحق يخلص. وبعد ما تقف بثانيتين، الاسم كله يظهر.`,
          ref: [{ t: "React: Reusing Logic with Custom Hooks", url: "https://react.dev/learn/reusing-logic-with-custom-hooks" }, { t: "React: useDebugValue", url: "https://react.dev/reference/react/useDebugValue" }, { t: "React: useCallback (Optimizing a custom Hook)", url: "https://react.dev/reference/react/useCallback#optimizing-a-custom-hook" }, { t: "React: useEffectEvent", url: "https://react.dev/reference/react/useEffectEvent" }]
        },
        {
          cmd: "useLocalStorage",
          title: "state بتفضل بعد ما تقفل الصفحة",
          learn: R`تعمل hook شكله [[useState]] وبيفتكر بعد الـ refresh، وميقعش لو المحفوظ بايظ أو التخزين مليان، ويمشي مع التابات التانية.`,
          out: R`ملحوظة الاستقبال موجودة بعد الـ refresh، ولو اتغيرت في تاب، التاني يتحدّث لوحده.`,
          pre: [{ to: "react/custom hook", why: R`هنا بنعمل واحد كامل` }, { to: "react/useEffect", why: R`الكتابة والاشتراك الاتنين effects` }, { to: "js/Web Storage: localStorage و sessionStorage", why: R`التخزين نفسه: نصوص بس، وبيرمي` }],
          desc: R`الـ state في الذاكرة، وبتروح مع الـ refresh. [[useLocalStorage]] hook بيبدأ من المحفوظ في المتصفح، ويكتب فيه كل تغيير. واللي بيناديه بياخد القيمة ودالة تغيّرها، زي [[useState]] بالظبط.`,
          example: R`import { useEffect, useRef, useState } from 'react'

function read(key, initial) {
  try {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  } catch {
    return initial
  }
}

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => read(key, initial))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('التخزين مقفول أو مليان')
    }
  }, [key, value])

  return [value, setValue]
}

export default function App() {
  const [people, setPeople] = useLocalStorage('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}`,
          try: R`زوّد العدد لـ 4، ودوس «شغّل» (في الصندوق ده زي الـ refresh). وبعدها حط في أول الملف [[localStorage.setItem('people', '{بايظ')]] وشغّل: هتشوف كام؟`,
          flag: "script",
          deep: {
            why: R`الثيم، وآخر فرع، ومسودة حجز: محدش عايز يكتبهم تاني كل ما الصفحة تتقفل.`,
            how: R`[[useState(() => read(…))]] بتقرا مرة واحدة، قبل أول رسمة، فمفيش لحظة بتظهر فيها القيمة الابتدائية وبعدها تتبدّل. والكتابة بعد الرسم: [[setValue]] هي بتاعة React نفسها، فـ [[setValue(v => v + 1)]] مرتين بتتحسب صح، والـ effect بيكتب آخر نتيجة. وكل تاب له state لوحده، والتخزين هو اللي مشترك بينهم.`,
            when: R`تفضيلات، ومسودات، وآخر اختيار، على الجهاز ده بس.`,
            mistakes: R`[[JSON.parse]] من غير [[try]]، أو تثق في شكل المحفوظ (قسم ٢). تستنى التاب التاني يعرف لوحده (قسم ٣). توكن دخول في التخزين (قسم ٤).`
          },
          teach: R`## المشكلة: الـ refresh بيمسح

اكتب ملحوظة، ودوس «شغّل»، كأنك عملت refresh:

~~~react 80 App.jsx
import { useState } from 'react'

export default function App() {
  const [note, setNote] = useState('')
  return <label>ملحوظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
}
~~~

راحت. [[useState]] في ذاكرة الصفحة، والصفحة بدأت من جديد.

---

## ١. اقرا أول مرة، واكتب مع كل تغيير

~~~react 80 App.jsx
import { useLocalStorage } from './useLocalStorage'

export default function App() {
  const [note, setNote] = useLocalStorage('note', '')
  return <label>ملحوظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
~~~

اكتب وشغّل: موجودة. اتغير سطر واحد في [[App]].

- **القراية جوه دالة:** [[useState(() => …)]]. React بتناديها في أول رسمة بس. من غير [[() =>]] هتقرا من التخزين مع كل حرف، وترمي النتيجة.
- **الكتابة في effect:** التخزين برّه React، فبنظبطه بعد الرسم.
- **JSON:** التخزين نصوص بس.

---

## ٢. المحفوظ مش مضمون

القيمة دي قعدت على جهاز المستخدم شهور. نسخة قديمة من كودك كتبتها، أو هو عدّلها.

### نص بايظ

[[JSON.parse('{بايظ')]] بترمي وقت الرسم، والصفحة كلها تقع. وكل refresh تقع تاني، لأن القيمة لسه هناك. [[try]] والرجوع لـ [[initial]].

### JSON سليم، بشكل غلط

النسخة القديمة حفظت [[{"a":1}]]، والجديدة مستنية array. [[JSON.parse]] مبتشتكيش، و [[list.map]] هي اللي تقع. اللي بينادي يبعت فحص:

~~~js
function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}
~~~

~~~jsx
const [visits, setVisits] = useLocalStorage('visits', [], Array.isArray)
~~~

### التخزين مليان أو ممنوع

[[setItem]] بترمي [[QuotaExceededError]] بعد حوالي ٥ مليون حرف للموقع كله. ولو التخزين ممنوع، حتى قراية [[localStorage]] بترمي [[SecurityError]]. (جربناها في [[<iframe sandbox>]]. والمستخدم اللي قافل التخزين من الإعدادات زيها، من الـ docs.) [[try]] حوالين الكتابة كمان: الصفحة تكمّل، والقيمة بس مبتتحفظش.

### متكتبش فوق اللي مفهمتوش

النسخة القديمة من موقعك لسه مفتوحة عند حد، والجديدة حفظت شكل جديد. القديمة تفتح، ترفض القيمة، تبدأ من [[initial]]، والـ effect يكتبها: بيانات الجديدة راحت، ومحدش داس حاجة. افتكر آخر قيمة في التخزين، واكتب لما القيمة تتغير **هنا** بس:

~~~js
const saved = useRef(value)

useEffect(() => {
  if (value === saved.current) return
  saved.current = value
  // وهنا try والكتابة، زي ما هي
}, [key, value])
~~~

ولما تغيّر شكل القيمة، غيّر اسم المفتاح كمان: [[visits-2]]. كل نسخة تكتب في مكانها.

---

## ٣. تابين مفتوحين

الاستقبال فاتح تابين. غيّر في الأول، والتاني لسه بالقديم: الـ state بتاعته في ذاكرته هو. المتصفح بيبعت للتابات **التانية** حدث اسمه [[storage]]. اسمعه، واقرا من جديد:

~~~react 130 App.jsx
import { writeFromOtherTab } from './otherTab'
import { useLocalStorage } from './useLocalStorage'

export default function App() {
  const [note, setNote] = useLocalStorage('note', '')
  return (
    <main>
      <label>ملحوظة <input value={note} onChange={e => setNote(e.target.value)} /></label>
      <p><button onClick={() => writeFromOtherTab('note', 'سلمى هتتأخر')}>اكتب من تاب تاني</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش: التخزين مليان أو ممنوع')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    if (event.key !== key && event.key !== null) return
    const next = localStorage.getItem(key) === null ? initial : read(key, value, isValid)
    saved.current = next
    setValue(next)
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [])

  return [value, setValue]
}
//// otherTab.js helper
// الصندوق صفحة واحدة، فده بيعمل اللي تاب تاني كان هيعمله
export function writeFromOtherTab(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
  window.dispatchEvent(new StorageEvent('storage', { key }))
}
~~~

[[event.key]] المفتاح اللي اتغير، و [[null]] معناها [[clear()]]: كله اتمسح. وقيمة التاب ده مش فاهمها؟ يكمّل باللي عنده، وميكتبش.

جربناه بتابين حقيقيين في Chrome. نفس النسخة: التاني اتحدّث، وكتابة واحدة بس. ونسختين كل واحدة بترفض شكل التانية: كل تاب فضل ببياناته. من غير [[saved]]، نفس التجربة كانت حوالي ٢٠٠٠ كتابة في الثانية من كل تاب، والمحفوظ ضاع.

دي النسخة الكاملة. خدها معاك، ونادِيها في component واحد لكل مفتاح: اتنين في نفس الصفحة مش هيشوفوا بعض، لأن الحدث للتابات التانية بس. الدرس الجاي بيحلها.

---

## ٤. إيه اللي ميتحفظش؟

- **توكن أو باسورد:** أي سكربت في الصفحة يقدر يقرا [[localStorage]].
- **بيانات السيرفر:** هتبقى نسخة قديمة، ومحدش هيقولك. درس «useQuery».
- **حاجة بتتحسب:** احفظ [[items]]، مش [[total]].

---

## الخلاصة

- اقرا في [[useState(() => …)]]، واكتب في effect.
- [[try]] في الاتنين، وفحص لشكل القيمة.
- اكتب لما القيمة تتغير هنا بس. اللي مفهمتوش سيبه مكانه.
- التابات التانية: حدث [[storage]]، ومعاه cleanup.
- تفضيلات ومسودات بس.

---

## للرجوع: تفاصيل

### المفتاح نفسه بيتغير

[[useLocalStorage('draft-' + patientId, '')]]: المريض اتغير، والـ state لسه فيها مسودة اللي قبله. أول حرف بعدها يتكتب معاها تحت المفتاح الجديد، فوق مسودة المريض ده. اعمل component جديد لكل مريض: [[<Draft key={patientId} />]]، والقراية تبدأ من الأول.

### على السيرفر

مفيش [[localStorage]] هناك، والقراية وقت الرسم بتطلّع صفحة مختلفة عن المتصفح. React 19.3 زوّدت [[use(browser())]] من [[react-dom]] للـ components دي: درس «hydration mismatch».

### state واحدة من التخزين نفسه

هنا فيه نسختين: الـ state والتخزين، والـ effects بتظبطهم. الدرس الجاي بيقرا من التخزين على طول، من غير نسخة.`,
          lines: [
            R`هات الـ hooks الاتنين من React.`,
            R`القراية في دالة لوحدها.`,
            R`أي سطر جوه ممكن يرمي.`,
            R`النص المحفوظ تحت الاسم ده، أو [[null]].`,
            R`أول زيارة؟ القيمة الابتدائية. غير كده رجّعها لأصلها.`,
            R`نص بايظ أو تخزين ممنوع.`,
            R`ابدأ نضيف بدل ما الصفحة تقع.`,
            R`قفلة [[catch]].`,
            R`قفلة [[read]].`,
            R`نفس شكل [[useState]]، ومعاه اسم المفتاح.`,
            R`القراية مرة واحدة بس، قبل أول رسمة.`,
            R`آخر قيمة موجودة في التخزين، على حد علمنا.`,
            R`بعد الرسم، ظبّط التخزين على القيمة.`,
            R`محدش غيّرها هنا؟ يبقى متكتبش حاجة.`,
            R`اتغيرت: افتكرها، عشان متتكتبش مرتين.`,
            R`الكتابة هي كمان ممكن ترمي.`,
            R`القيمة بتتحوّل لنص، وتتكتب تحت المفتاح.`,
            R`بنوصل هنا لو التخزين مليان أو ممنوع.`,
            R`رسالة لينا، والصفحة بتكمّل عادي.`,
            R`قفلة [[catch]].`,
            R`عيد الكتابة مع كل قيمة جديدة.`,
            R`نفس اللي بترجّعه [[useState]] بالظبط.`,
            R`قفلة الـ hook.`,
            R`الـ component اللي بيستخدم الـ hook.`,
            R`الفرق عن [[useState]] كلمة، واسم المفتاح.`,
            R`زرار ميعرفش إن فيه تخزين أصلًا.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**يتحفظ في [[localStorage]]، ولا لأ؟** لكل واحدة اختيارك وسبب في جملة. (من قسم ٤)

1. الوضع الليلي.
2. مسودة شكوى طويلة لسه متبعتتش.
3. توكن الدخول.
4. قايمة حجوزات النهارده من السيرفر.
5. إجمالي السلة.
6. إن المنيو مفتوحة.`,
              done: R`٦ اختيارات، والخامسة فيها إيه اللي يتحفظ بدالها.`,
              sol: R`| | | ليه |
|---|---|---|
| 1 | آه | تفضيل، وعلى الجهاز ده |
| 2 | آه | ضياعها بيوجع. وامسحها بعد الإرسال |
| 3 | لأ | أي سكربت في الصفحة يقراه |
| 4 | لأ | موظف تاني بيغيّرها، والنسخة عندك تقدم |
| 5 | لأ | بيتحسب. احفظ الخدمات |
| 6 | لأ | محدش هيزعل لو قفلت |

**الغلطة الشائعة:** «هيضيع مع الـ refresh» لوحدها مش سبب. السؤال: المستخدم هيضايق؟` },
            { lvl: "تطبيق", t: R`**[[useLocalStorage]] بيتجاهل الـ [[key]].** خلّيه يفتكر: يقرا أول مرة بس، ويكتب مع كل تغيير، والأرقام ترجع أرقام. [[App.jsx]] زي ما هو. (من قسم ١)`,
              done: R`اكتب ملحوظة، ودوس «اتنين كمان»، وبعدها «شغّل»: الاتنين موجودين، والعدد 3.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [note, setNote] = useLocalStorage('note', '')
  const [people, setPeople] = useLocalStorage('people', 1)

  function handlePair() {
    setPeople(n => n + 1)
    setPeople(n => n + 1)
  }

  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p>{people} فرد <button onClick={handlePair}>اتنين كمان</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(initial)
  return [value, setValue]
}`,
                checks: [
                  { say: R`أول زيارة: فاضية، و 1 فرد`, run: R`return $('input').value === '' && text('p').includes('1 فرد')` },
                  { say: R`الملحوظة موجودة بعد الـ refresh`, run: R`await type('input', 'سلمى'); await remount(); return $('input').value === 'سلمى'` },
                  { say: R`العدد بيرجع رقم، مش نص`, run: R`await click('button'); await remount(); const a = text('p').includes('3 فرد'); await click('button'); return a && text('p').includes('5 فرد')` },
                  { say: R`كل قيمة تحت مفتاحها`, run: R`await type('input', 'هبة'); await click('button'); return JSON.parse(localStorage.getItem('note')) === 'هبة' && JSON.parse(localStorage.getItem('people')) === 3` },
                  { say: R`الكتابة مبتقراش من التخزين تاني`, run: R`const g = localStorage.getItem; let n = 0; localStorage.getItem = k => { n++; return g(k) }; try { await type('input', 'منى'); return $('input').value === 'منى' && JSON.parse(g('note')) === 'منى' && n === 0 } finally { localStorage.getItem = g }` },
                  { say: R`الكتابة بعد الرسم، مش وقته`, run: R`const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; const { useLocalStorage: u } = exports('useLocalStorage'), s = localStorage.setItem; let isDrawing = false, bad = false, set; localStorage.setItem = (k, v) => { if (isDrawing) bad = true; s(k, v) }; try { const T = () => { isDrawing = true; const [v, change] = u('zz', 1); isDrawing = false; set = change; return el('p', null, v) }; const r = await render(el(T)); await go(() => set(5)); return !bad && text(r) === '5' && JSON.parse(localStorage.getItem('zz')) === 5 } finally { localStorage.setItem = s }` }
                ],
                bad: [
                  { why: "من غير [[JSON]]: العدد بقى نص", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [note, setNote] = useLocalStorage('note', '')
  const [people, setPeople] = useLocalStorage('people', 1)

  function handlePair() {
    setPeople(n => n + 1)
    setPeople(n => n + 1)
  }

  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p>{people} فرد <button onClick={handlePair}>اتنين كمان</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : text
  })

  useEffect(() => {
    localStorage.setItem(key, value)
  }, [key, value])

  return [value, setValue]
}` },
                  { why: "بيقرا مع كل رسمة", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [note, setNote] = useLocalStorage('note', '')
  const [people, setPeople] = useLocalStorage('people', 1)

  function handlePair() {
    setPeople(n => n + 1)
    setPeople(n => n + 1)
  }

  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p>{people} فرد <button onClick={handlePair}>اتنين كمان</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const text = localStorage.getItem(key)
  const [value, setValue] = useState(text === null ? initial : JSON.parse(text))

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}` },
                  { why: "بيكتب مرة واحدة بس", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [note, setNote] = useLocalStorage('note', '')
  const [people, setPeople] = useLocalStorage('people', 1)

  function handlePair() {
    setPeople(n => n + 1)
    setPeople(n => n + 1)
  }

  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p>{people} فرد <button onClick={handlePair}>اتنين كمان</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [])

  return [value, setValue]
}` },
                  { why: "بيكتب وسط الـ hook، وقت الرسم", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [note, setNote] = useLocalStorage('note', '')
  const [people, setPeople] = useLocalStorage('people', 1)

  function handlePair() {
    setPeople(n => n + 1)
    setPeople(n => n + 1)
  }

  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p>{people} فرد <button onClick={handlePair}>اتنين كمان</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  localStorage.setItem(key, JSON.stringify(value))

  return [value, setValue]
}` },
                  { why: "بيقرا في effect بعد ما كتب الابتدائية", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [note, setNote] = useLocalStorage('note', '')
  const [people, setPeople] = useLocalStorage('people', 1)

  function handlePair() {
    setPeople(n => n + 1)
    setPeople(n => n + 1)
  }

  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p>{people} فرد <button onClick={handlePair}>اتنين كمان</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(initial)

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  useEffect(() => {
    setValue(JSON.parse(localStorage.getItem(key)))
  }, [key])

  return [value, setValue]
}` }
                ],
                also: [R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [note, setNote] = useLocalStorage('note', '')
  const [people, setPeople] = useLocalStorage('people', 1)

  function handlePair() {
    setPeople(n => n + 1)
    setPeople(n => n + 1)
  }

  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p>{people} فرد <button onClick={handlePair}>اتنين كمان</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    return JSON.parse(localStorage.getItem(key)) ?? initial
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}`,
                  R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [note, setNote] = useLocalStorage('note', '')
  const [people, setPeople] = useLocalStorage('people', 1)

  function handlePair() {
    setPeople(n => n + 1)
    setPeople(n => n + 1)
  }

  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p>{people} فرد <button onClick={handlePair}>اتنين كمان</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(readSaved)

  function readSaved() {
    const text = localStorage.getItem(key)
    return text ? JSON.parse(text) : initial
  }

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [note, setNote] = useLocalStorage('note', '')
  const [people, setPeople] = useLocalStorage('people', 1)

  function handlePair() {
    setPeople(n => n + 1)
    setPeople(n => n + 1)
  }

  return (
    <main>
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
      <p>{people} فرد <button onClick={handlePair}>اتنين كمان</button></p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
~~~

- القراية في دالة جوه [[useState]]: قبل أول رسمة، ومرة واحدة.
- «اتنين كمان» بتبعت updater مرتين وبتزوّد 2، عشان [[setValue]] هي بتاعة React زي ما هي.
- **الغلطة الشائعة:** القراية في effect. الابتدائية بتتكتب فوق المحفوظ قبل ما تقراه.` },
            { lvl: "تطبيق", t: R`**الصفحة بتقع عند ناس، وعندك شغالة.** المحفوظ عندهم مرة نص بايظ، ومرة [[{"a":1}]] من نسخة قديمة، وواحد التخزين عنده مليان. صلّح الـ hook، وخلّيه ياخد فحص تالت اختياري، و [[App.jsx]] تبعته. وفتح الصفحة لوحده ميكتبش حاجة: القديم يفضل مكانه لحد ما المستخدم يضيف. (من قسم ٢)`,
              done: R`التلات حالات بيبدأوا بـ «0 كشف»، و«ضيف» شغالة. والمحفوظ السليم بيرجع زي ما هو. واللي مش مفهوم متمسحش لمجرد إن الصفحة اتفتحت.`,
              work: { react: true, h: 140, file: "App.jsx",
                start: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [])

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}`,
                checks: [
                  { say: R`المحفوظ السليم بيرجع`, run: R`localStorage.setItem('visits', '["هبة","منى"]'); await remount(); return text('h3').includes('2') && text('p').includes('منى')` },
                  { say: R`نص بايظ: بيبدأ فاضي، و«ضيف» شغالة`, run: R`localStorage.setItem('visits', '["هبة"'); await remount(); const a = text('h3').includes('0'); await click('button'); return a && text('h3').includes('1')` },
                  { say: R`شكل قديم: نفس الكلام`, run: R`localStorage.setItem('visits', '{"a":1}'); await remount(); const a = text('h3').includes('0'); await click('button'); return a && text('p').includes('سلمى')` },
                  { say: R`التخزين مليان: الصفحة بتكمّل`, run: R`const s = localStorage.setItem; localStorage.setItem = () => { throw new DOMException('full', 'QuotaExceededError') }; try { await click('button'); await click('button'); return text('h3').includes('2') } finally { localStorage.setItem = s }` },
                  { say: R`التخزين ممنوع من الأول: برضه`, run: R`const g = localStorage.getItem, s = localStorage.setItem, no = () => { throw new DOMException('no', 'SecurityError') }; localStorage.getItem = no; localStorage.setItem = no; try { await remount(); await click('button'); return text('h3').includes('1') } finally { localStorage.getItem = g; localStorage.setItem = s }` },
                  { say: R`الـ hook نفسه بيرجّع الابتدائية، بالفحص اللي [[App]] بعتته`, run: R`const m = exports('useLocalStorage'), real = m.useLocalStorage, got = []; m.useLocalStorage = (...a) => { const r = real(...a); got.push([a.length, r[0]]); return r }; localStorage.setItem('visits', '{"a":1}'); await render(el('Desk')); return got.length > 0 && got.every(([n, v]) => n === 3 && Array.isArray(v))` },
                  { say: R`فتح الصفحة مبيكتبش فوق القديم، و«ضيف» بتكتب`, run: R`localStorage.setItem('visits', '{"a":1}'); await remount(); const a = localStorage.getItem('visits'); await click('button'); return a === '{"a":1}' && localStorage.getItem('visits') === '["سلمى"]'` }
                ],
                bad: [
                  { why: "بيكتب أول ما الصفحة تفتح: بيانات النسخة التانية راحت", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [], Array.isArray)

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  return [value, setValue]
}` },
                  { why: "الفحص في [[App]]، والـ hook لسه بيرجّع أي حاجة", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [])

  const list = Array.isArray(visits) ? visits : []
  return (
    <main>
      <h3>{list.length} كشف</h3>
      <button onClick={() => setVisits([...list, 'سلمى'])}>ضيف</button>
      <p>{list.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  return [value, setValue]
}` },
                  { why: "[[try]] من غير فحص الشكل", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [])

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  return [value, setValue]
}` },
                  { why: "[[try]] في القراية بس", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [], Array.isArray)

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}` },
                  { why: "بيمسح كل حاجة ويبدأ من جديد", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [], Array.isArray)

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  return [value, setValue]
}` },
                  { why: "الفحص [[typeof]]: الـ object بيعدّي", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [], v => typeof v === 'object')

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  return [value, setValue]
}` }
                ],
                also: [R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [], v => Array.isArray(v) && v.every(x => typeof x === 'string'))

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  return [value, setValue]
}`,
                  R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [], Array.isArray)

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // الصفحة تكمّل من غير حفظ
    }
  }, [key, value])

  return [value, setValue]
}`,
                  R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [], Array.isArray)

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))

  function change(next) {
    setValue(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      console.log('متحفظش')
    }
  }

  return [value, change]
}`]
              },
              sol: R`~~~react 140 الحل App.jsx
import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [visits, setVisits] = useLocalStorage('visits', [], Array.isArray)

  return (
    <main>
      <h3>{visits.length} كشف</h3>
      <button onClick={() => setVisits([...visits, 'سلمى'])}>ضيف</button>
      <p>{visits.join('، ')}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  return [value, setValue]
}
~~~

- كل اللي بيلمس التخزين جوه [[try]]: القراية، والتحويل، والكتابة.
- الفحص عند اللي بينادي، لأنه هو اللي يعرف القيمة شكلها إيه.
- [[saved]] آخر قيمة جت من التخزين أو راحت له. الصفحة فتحت ومحدش غيّر حاجة؟ القيمة هي هي، فمفيش كتابة. من غيرها الـ [[[]]] كانت هتتكتب فوق القديم من أول رسمة.
- **الغلطة الشائعة:** [[typeof value === 'object']]. الـ array و [[{}]] و [[null]] التلاتة [['object']].
- عشان تتأكد بنفسك: DevTools، تاب Application، Local Storage. غيّر القيمة واعمل refresh.` },
            { lvl: "تطبيق", t: R`**التاب التاني نايم.** الحفظ شغال، بس تغيير من تاب تاني مبيوصلش. زوّد الاشتراك في [[useLocalStorage]]: كل قيمة تسمع لمفتاحها بس، و [[clear()]] ترجّع الابتدائية. افتح الصفحة في تابين عندك لو بتجرب برّه الموقع. (من قسم ٣)`,
              done: R`تاب تاني غيّر [[branch]]: الفرع بيتغير هنا، والملحوظة اللي بتكتبها زي ما هي.`,
              work: { react: true, h: 140, file: "App.jsx",
                start: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  return [value, setValue]
}`,
                checks: [
                  { say: R`تغيير من تاب تاني بيبان`, run: R`const tab = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new StorageEvent('storage', { key: k, newValue: JSON.stringify(v) })) }; const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; await go(() => tab('branch', 'ورد')); return text('h3').includes('ورد')` },
                  { say: R`والملحوظة هنا متلمستش`, run: R`const tab = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new StorageEvent('storage', { key: k, newValue: JSON.stringify(v) })) }; const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; await type('input', 'سلمى'); await go(() => tab('branch', 'خطوة')); return text('h3').includes('خطوة') && $('input').value === 'سلمى'` },
                  { say: R`مفتاح ميخصناش مبيرسمش حاجة`, run: R`const tab = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new StorageEvent('storage', { key: k, newValue: JSON.stringify(v) })) }; const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; await go(() => tab('note', 'م')); const a = renders('Desk'); await go(() => tab('theme', 'dark')); return $('input').value === 'م' && renders('Desk') === a` },
                  { say: R`[[clear()]] بترجّع الابتدائية`, run: R`const tab = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new StorageEvent('storage', { key: k, newValue: JSON.stringify(v) })) }; const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; await go(() => tab('branch', 'ورد')); const a = text('h3'); await go(() => { localStorage.clear(); window.dispatchEvent(new StorageEvent('storage', { key: null })) }); return a.includes('ورد') && text('h3').includes('النخيل')` },
                  { say: R`التغيير من هنا لسه بيتحفظ`, run: R`await click('button'); await remount(); return text('h3').includes('ورد')` },
                  { say: R`تاب تاني كتب حاجة بايظة: الصفحة شغالة، ومكتبتش فوقها`, run: R`const tab = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new StorageEvent('storage', { key: k, newValue: JSON.stringify(v) })) }; const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; await go(() => tab('branch', 'ورد')); await go(() => { localStorage.setItem('branch', '{بايظ'); window.dispatchEvent(new StorageEvent('storage', { key: 'branch', newValue: '{بايظ' })) }); return !!$('h3') && errors().length === 0 && localStorage.getItem('branch') === '{بايظ'` },
                  { say: R`مفيش ref بيتكتب وقت الرسم`, run: R`const code = src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''); return ![...code.matchAll(/^([ \t]+)(?:const|let) (\w+) = (?:React\.)?useRef\b/gm)].some(([, pad, x]) => new RegExp('^' + pad + '(?!if \\((?:!' + x + '\\.current|' + x + '\\.current === (?:null|undefined))\\))(?:if \\(.*\\) )?' + x + '\\.current(?:\\.\\w+|\\[\\w+\\])* *[+-]?=(?![=>])', 'm').test(code))` },
                  { say: R`المفتاح اتغير: بيسمع للجديد`, run: R`const tab = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); window.dispatchEvent(new StorageEvent('storage', { key: k, newValue: JSON.stringify(v) })) }; const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; const { useLocalStorage: u } = exports('useLocalStorage'); const T = ({ k }) => { const [v] = u(k, 'فاضي'); return el('p', null, v) }; const box = await render(el(T, { k: 'a1' })); await box.set({ k: 'a2' }); await go(() => tab('a2', 'وصلت')); return text(box) === 'وصلت'` },
                  { say: R`مفيش listener بيفضل`, run: R`const A = window.addEventListener, R = window.removeEventListener, open = new Set(); window.addEventListener = function (t, f, o) { if (t === 'storage') { open.add(f); o?.signal?.addEventListener('abort', () => open.delete(f)) } return A.call(window, t, f, o) }; window.removeEventListener = function (t, f, o) { if (t === 'storage') open.delete(f); return R.call(window, t, f, o) }; try { await remount(); const n = open.size; await click('button'); await click('button'); const m = open.size; await unmount(); return n > 0 && m === n && open.size === 0 } finally { window.addEventListener = A; window.removeEventListener = R }` }
                ],
                bad: [
                  { why: "أي مفتاح بياخد القيمة الجديدة", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    setValue(JSON.parse(localStorage.getItem(event.key)) ?? initial)
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [])

  return [value, setValue]
}` },
                  { why: "ref بيتكتب وقت الرسم", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)
  const latest = useRef(value)
  latest.current = value

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    if (event.key !== key && event.key !== null) return
    const next = localStorage.getItem(key) === null ? initial : read(key, value, isValid)
    saved.current = next
    setValue(next)
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [])

  return [value, setValue]
}` },
                  { why: "نسي [[clear()]]", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    if (event.key !== key) return
    const next = localStorage.getItem(key) === null ? initial : read(key, value, isValid)
    saved.current = next
    setValue(next)
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [])

  return [value, setValue]
}` },
                  { why: "قيمة مش مفهومة: بيرجع للابتدائية ويكتبها فوق التاب التاني", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    if (event.key !== key && event.key !== null) return
    setValue(read(key, initial, isValid))
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [])

  return [value, setValue]
}` },
                  { why: "[[JSON.parse]] من غير [[try]]: قيمة بايظة من التاب التاني بترمي", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    if (event.key !== key && event.key !== null) return
    const next = event.newValue === null ? initial : JSON.parse(event.newValue)
    saved.current = next
    setValue(next)
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [])

  return [value, setValue]
}` },
                  { why: "الـ array فاضية والـ lint متسكّت: لسه بيسمع للمفتاح القديم", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  useEffect(() => {
    const handle = event => {
      if (event.key !== key && event.key !== null) return
      const next = localStorage.getItem(key) === null ? initial : read(key, saved.current, isValid)
      saved.current = next
      setValue(next)
    }
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return [value, setValue]
}` },
                  { why: "من غير cleanup", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    if (event.key !== key && event.key !== null) return
    const next = localStorage.getItem(key) === null ? initial : read(key, value, isValid)
    saved.current = next
    setValue(next)
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    window.addEventListener('storage', handle)
  }, [])

  return [value, setValue]
}` },
                  { why: "بيبص كل ثانية بدل ما يسمع", code: R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  useEffect(() => {
    const id = setInterval(() => setValue(read(key, initial, isValid)), 1000)
    return () => clearInterval(id)
  }, [])

  return [value, setValue]
}` }
                ],
                also: [R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  useEffect(() => {
    function handle(event) {
      if (event.key !== key && event.key !== null) return
      const next = localStorage.getItem(key) === null ? initial : read(key, saved.current, isValid)
      saved.current = next
      setValue(next)
    }
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [key, initial, isValid])

  return [value, setValue]
}`,
                  R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    if (event.key !== key && event.key !== null) return
    const next = localStorage.getItem(key) === null ? initial : read(key, value, isValid)
    saved.current = next
    setValue(next)
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    const stop = new AbortController()
    window.addEventListener('storage', handle, { signal: stop.signal })
    return () => stop.abort()
  }, [])

  return [value, setValue]
}`,
                  R`import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    if (event.key !== key && event.key !== null) return
    setValue(old => (localStorage.getItem(key) === null ? initial : read(key, old, isValid)))
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [])

  return [value, setValue]
}`]
              },
              sol: R`~~~react 140 الحل App.jsx
import { useLocalStorage } from './useLocalStorage'

export default function Desk() {
  const [branch, setBranch] = useLocalStorage('branch', 'النخيل')
  const [note, setNote] = useLocalStorage('note', '')

  return (
    <main>
      <h3>فرع {branch}</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useEffectEvent, useRef, useState } from 'react'

function read(key, initial, isValid) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value !== null && isValid(value) ? value : initial
  } catch {
    return initial
  }
}

export function useLocalStorage(key, initial, isValid = () => true) {
  const [value, setValue] = useState(() => read(key, initial, isValid))
  const saved = useRef(value)

  useEffect(() => {
    if (value === saved.current) return
    saved.current = value
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.log('متحفظش')
    }
  }, [key, value])

  const onStorage = useEffectEvent(event => {
    if (event.key !== key && event.key !== null) return
    const next = localStorage.getItem(key) === null ? initial : read(key, value, isValid)
    saved.current = next
    setValue(next)
  })

  useEffect(() => {
    const handle = event => onStorage(event)
    window.addEventListener('storage', handle)
    return () => window.removeEventListener('storage', handle)
  }, [])

  return [value, setValue]
}
~~~

- الحدث بيوصل للتابات التانية بس، فالتاب اللي كتب مبيسمعش نفسه.
- [[event.key]] هو اللي بيخلّي تغيير الفرع ميمسحش ملحوظة بتتكتب دلوقتي.
- [[read(key, value, isValid)]]: الاحتياطي هنا [[value]] اللي على الشاشة، مش [[initial]]. قيمة مش مفهومة؟ التاب ده يكمّل باللي عنده، والتاني محدش كتب فوقه.
- [[saved.current = next]]: القيمة دي جت من التخزين، فمش محتاجة تتكتب فيه تاني.
- **الغلطة الشائعة:** تبص على التخزين كل ثانية. شغل على الفاضي، والتغيير بيوصل متأخر.` },
            { lvl: "تحدي", t: R`**ملحوظة سلمى راحت لكريم.** اكتب لسلمى، ودوس «كريم»: نفس الكلام عنده، ومحفوظ تحت اسمه. كل مريض له مسودة، والرجوع ليه يلاقيها. وبعد «احفظ» المسودة تفضى. متغيّرش [[useLocalStorage.js]]. (من للرجوع: المفتاح نفسه بيتغير)`,
              done: R`سلمى «ضرس»، وكريم فاضي. اكتب لكريم، وارجع لسلمى: «ضرس». وبعد «شغّل» الاتنين موجودين.`,
              work: { react: true, h: 160, file: "App.jsx",
                start: R`import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Draft({ patientId, onSent }) {
  const [text, setText] = useLocalStorage('draft-' + patientId, '')

  function handleSend() {
    onSent(text)
    setText('')
  }

  return (
    <p>
      <input aria-label="ملحوظة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button disabled={text === ''} onClick={handleSend}>احفظ</button>
    </p>
  )
}

export default function App() {
  const [id, setId] = useState(1)
  const [sent, setSent] = useState('')

  return (
    <main>
      {patients.map(p => (
        <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>
      ))}
      <Draft patientId={id} onSent={setSent} />
      <p id="sent">{sent && 'اتبعت: ' + sent}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}`,
                checks: [
                  { say: R`كريم بيبدأ فاضي`, run: R`await type('input', 'ضرس'); await click($$('button')[1]); return $('input').value === ''` },
                  { say: R`والرجوع لسلمى بيلاقي مسودتها`, run: R`await type('input', 'ضرس'); await click($$('button')[1]); await type('input', 'تنضيف'); await click($$('button')[0]); const a = $('input').value; await click($$('button')[1]); return a === 'ضرس' && $('input').value === 'تنضيف'` },
                  { say: R`المحفوظ: كل واحدة تحت مفتاحها`, run: R`await type('input', 'ضرس'); await click($$('button')[1]); await type('input', 'تنضيف'); const g = i => JSON.parse(localStorage.getItem('draft-' + i)); return g(1) === 'ضرس' && g(2) === 'تنضيف'` },
                  { say: R`بعد الـ refresh الاتنين موجودين`, run: R`await type('input', 'ضرس'); await click($$('button')[1]); await type('input', 'تنضيف'); await remount(); const a = $('input').value; await click($$('button')[1]); return a === 'ضرس' && $('input').value === 'تنضيف'` },
                  { say: R`«احفظ» بيبعت، ويفضّي مسودته بس`, run: R`await type('input', 'ضرس'); await click($$('button')[1]); await type('input', 'تنضيف'); await click($$('button')[2]); const a = $('input').value === '' && text('#sent').includes('تنضيف'); await click($$('button')[0]); return a && $('input').value === 'ضرس'` }
                ],
                bad: [
                  { why: "بيفضّي الخانة مع التبديل: مسودة كريم راحت", code: R`import { useEffect, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Draft({ patientId, onSent }) {
  const [text, setText] = useLocalStorage('draft-' + patientId, '')

  useEffect(() => {
    setText('')
  }, [patientId, setText])

  function handleSend() {
    onSent(text)
    setText('')
  }

  return (
    <p>
      <input aria-label="ملحوظة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button disabled={text === ''} onClick={handleSend}>احفظ</button>
    </p>
  )
}

export default function App() {
  const [id, setId] = useState(1)
  const [sent, setSent] = useState('')

  return (
    <main>
      {patients.map(p => (
        <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>
      ))}
      <Draft patientId={id} onSent={setSent} />
      <p id="sent">{sent && 'اتبعت: ' + sent}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}` },
                  { why: "مفتاح واحد للاتنين", code: R`import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Draft({ patientId, onSent }) {
  const [text, setText] = useLocalStorage('draft', '')

  function handleSend() {
    onSent(text)
    setText('')
  }

  return (
    <p>
      <input aria-label="ملحوظة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button disabled={text === ''} onClick={handleSend}>احفظ</button>
    </p>
  )
}

export default function App() {
  const [id, setId] = useState(1)
  const [sent, setSent] = useState('')

  return (
    <main>
      {patients.map(p => (
        <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>
      ))}
      <Draft patientId={id} onSent={setSent} />
      <p id="sent">{sent && 'اتبعت: ' + sent}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}` },
                  { why: "كتابة المسودة عند كريم بتمسح سلمى", code: R`import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Draft({ patientId, onSent }) {
  const [text, setText] = useLocalStorage('draft-' + (patientId > 1 ? 1 : 2), '')

  function handleSend() {
    onSent(text)
    setText('')
  }

  return (
    <p>
      <input aria-label="ملحوظة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button disabled={text === ''} onClick={handleSend}>احفظ</button>
    </p>
  )
}

export default function App() {
  const [id, setId] = useState(1)
  const [sent, setSent] = useState('')

  return (
    <main>
      {patients.map(p => (
        <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>
      ))}
      <Draft patientId={id} onSent={setSent} />
      <p id="sent">{sent && 'اتبعت: ' + sent}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}` }
                ],
                also: [R`import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Draft({ patientId, onSent }) {
  const [drafts, setDrafts] = useLocalStorage('drafts', {})
  const text = drafts[patientId] ?? ''
  const setText = next => {
    setDrafts({ ...drafts, [patientId]: next })
    localStorage.setItem('draft-' + patientId, JSON.stringify(next))
  }

  function handleSend() {
    onSent(text)
    setText('')
  }

  return (
    <p>
      <input aria-label="ملحوظة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button disabled={text === ''} onClick={handleSend}>احفظ</button>
    </p>
  )
}

export default function App() {
  const [id, setId] = useState(1)
  const [sent, setSent] = useState('')

  return (
    <main>
      {patients.map(p => (
        <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>
      ))}
      <Draft key={id} patientId={id} onSent={setSent} />
      <p id="sent">{sent && 'اتبعت: ' + sent}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}`,
                  R`import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Draft({ patientId, onSent }) {
  const [text, setText] = useLocalStorage('draft-' + patientId, '')

  function handleSend() {
    onSent(text)
    setText('')
  }

  return (
    <p>
      <input aria-label="ملحوظة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button disabled={text === ''} onClick={handleSend}>احفظ</button>
    </p>
  )
}

export default function App() {
  const [id, setId] = useState(1)
  const [sent, setSent] = useState('')

  return (
    <main>
      {patients.map(p => (
        <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>
      ))}
      {patients.map(p => p.id === id && <Draft key={p.id} patientId={p.id} onSent={setSent} />)}
      <p id="sent">{sent && 'اتبعت: ' + sent}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}`]
              },
              sol: R`~~~react 160 الحل App.jsx
import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

const patients = [{ id: 1, name: 'سلمى' }, { id: 2, name: 'كريم' }]

function Draft({ patientId, onSent }) {
  const [text, setText] = useLocalStorage('draft-' + patientId, '')

  function handleSend() {
    onSent(text)
    setText('')
  }

  return (
    <p>
      <input aria-label="ملحوظة" value={text} onChange={e => setText(e.target.value)} />{' '}
      <button disabled={text === ''} onClick={handleSend}>احفظ</button>
    </p>
  )
}

export default function App() {
  const [id, setId] = useState(1)
  const [sent, setSent] = useState('')

  return (
    <main>
      {patients.map(p => (
        <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)}>{p.name}</button>
      ))}
      <Draft key={id} patientId={id} onSent={setSent} />
      <p id="sent">{sent && 'اتبعت: ' + sent}</p>
    </main>
  )
}
//// useLocalStorage.js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    const text = localStorage.getItem(key)
    return text === null ? initial : JSON.parse(text)
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
~~~

سطر واحد: [[key={id}]]. مريض جديد، component جديد، والـ hook يقرا مفتاحه من الأول.

من غيره: [[patientId]] اتغير، والـ state لسه «ضرس». الـ effect شاف مفتاح جديد، فكتب «ضرس» تحت [[draft-2]]، ومسح اللي كان محفوظ لكريم.

**الغلطة الشائعة:** effect بيفضّي الخانة مع التبديل. المسودة نفسها بتتمسح من التخزين بعدها.` }
          ],
          sol: R`بعد «شغّل» لسه 4. ومع [[{بايظ]] هتشوف 1: [[JSON.parse]] رمت، و [[catch]] رجّعت الابتدائية. والبايظ لسه في التخزين لحد ما تدوس، وساعتها [[2]] تتكتب مكانه. شيل السطر بعدها، وإلا هيبوّظها مع كل تشغيل.`,
          ref: [{ t: "React: Reusing Logic with Custom Hooks", url: "https://react.dev/learn/reusing-logic-with-custom-hooks" }, { t: "React: useState (Avoiding recreating the initial state)", url: "https://react.dev/reference/react/useState#avoiding-recreating-the-initial-state" }, { t: "MDN: storage event", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/storage_event" }, { t: "MDN: Storage quotas", url: "https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria" }]
        },
        {
          cmd: "useSyncExternalStore",
          title: "اسمع لحاجة برّه React: حجم الشاشة، والاتصال، و store بتاعك",
          learn: R`تخلّي الشاشة تمشي مع قيمة عايشة برّه React: متغير في ملف، أو حاجة في المتصفح. وتفهم رسالة [[getSnapshot should be cached]] وتصلّحها.`,
          out: R`سلة في ملف عادي، أي component يقراها وأي كود يغيّرها، والشاشة ماشية معاها.`,
          pre: [{ to: "react/custom hook", why: R`هنغلّفها في hook` }, { to: "react/useLocalStorage", why: R`التخزين مثال على حاجة برّه` }, { to: "react/dependency array", why: R`نفس مشكلة الدالة الجديدة` }],
          desc: R`React بترسم لما state تتغير. متغير في ملف، أو حجم الشباك، أو الاتصال: مفيش [[set]] بتتنادى، فمفيش رسمة. [[useSyncExternalStore]] بتقول لـ React حاجتين: تعرف إمتى إن فيه جديد، وتقرا القيمة منين.`,
          example: R`import { useSyncExternalStore } from 'react'

let count = 0
const listeners = new Set()

function add() {
  count = count + 1
  listeners.forEach(listener => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function Badge() {
  const shown = useSyncExternalStore(subscribe, () => count)
  return <p>السلة: {shown}</p>
}

export default function App() {
  return <main><Badge /><button onClick={add}>ضيف خدمة</button><Badge /></main>
}`,
          try: R`امسح سطر [[listeners.forEach]] ودوس. [[count]] بيزيد ولا لأ؟ والشاشة؟ وبعدها رجّعه، واعمل [[<Badge />]] تالتة: عدّلت حاجة في [[add]]؟`,
          flag: "script",
          deep: {
            why: R`مكتبات الـ stores، والمتصفح نفسه، قيمهم برّه React. لازم طريقة تقول لـ React: القيمة دي اتغيرت، ارسم.`,
            how: R`بعد أول رسمة React بتنادي [[subscribe]] وتديها دالة. كل ما الـ store ينادي الدالة دي، React بتنادي [[getSnapshot]]، وتقارن بـ [[Object.is]]: اتغيرت؟ ارسم. وبعد ما تشترك بتقرا مرة كمان: القيمة اتغيرت بين الرسمة والاشتراك؟ ترسم من جديد، ومفيش تغيير بيفوتها. والمقارنة دي هي السبب إن نفس القيمة لازم ترجع نفس الـ object.`,
            when: R`قيمة صاحبها مش React: متصفح، أو store، أو كود قديم جنب React.`,
            mistakes: R`object جديد في [[getSnapshot]]، و [[subscribe]] جوه الـ component (قسم ٣). store لحاجة [[useState]] بتكفيها (قسم ٤).`
          },
          teach: R`## المشكلة: القيمة اتغيرت، والشاشة متعرفش

سلة في متغير، برّه أي component. دوس مرتين:

~~~react 130 App.jsx
let items = []

function add(name) {
  items = [...items, name]
  console.log('في السلة:', items.length)
}

export default function App() {
  return (
    <main>
      <h3>السلة: {items.length}</h3>
      <button onClick={() => add('كشف')}>ضيف كشف</button>
    </main>
  )
}
~~~

الـ Console بيقول 2، والشاشة 0. محدش نادى [[set]]، فمفيش رسمة. ونفس الحال مع [[window.innerWidth]] و [[navigator.onLine]]: بيتغيروا من غير ما يقولوا لـ React.

---

## ١. store: القيمة، واللي عايز يعرف

محتاجين دالتين:

- **[[subscribe(listener)]]:** «لما حاجة تتغير، نادي دي». وترجّع دالة بتلغي.
- **[[getSnapshot()]]:** «القيمة دلوقتي».

~~~react 160 App.jsx
import { useSyncExternalStore } from 'react'
import { add, getItems, subscribe } from './cart'

function Count() {
  const items = useSyncExternalStore(subscribe, getItems)
  return <h3>السلة: {items.length}</h3>
}

function List() {
  const items = useSyncExternalStore(subscribe, getItems)
  return <p>{items.join('، ') || 'فاضية'}</p>
}

export default function App() {
  return (
    <main>
      <Count />
      <button onClick={() => add('كشف')}>كشف</button> <button onClick={() => add('تنضيف')}>تنضيف</button>
      <List />
    </main>
  )
}
//// cart.js
let items = []
const listeners = new Set()

export function add(name) {
  items = [...items, name]
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getItems() {
  return items
}
~~~

[[add]] بتغيّر القيمة، وبعدها بتنادي كل المشتركين. [[Count]] و [[List]] من غير provider ولا props، وأي كود في المشروع يقدر ينادي [[add]]، حتى لو مش component.

---

## ٢. المتصفح نفسه store

عنده القيمة، وعنده حدث بيقول إنها اتغيرت. غلّفهم في hook، واللي بينادي ميشوفش حاجة. صغّر الشباك، أو لف الموبايل:

~~~react 110 App.jsx
import { useOnline, useWidth } from './browser'

export default function App() {
  const width = useWidth()
  const isOnline = useOnline()
  return <main><h3>العرض: {width}</h3><p>{isOnline ? 'متصل' : 'مفيش نت'}</p></main>
}
//// browser.js
import { useSyncExternalStore } from 'react'

function subscribeToSize(listener) {
  window.addEventListener('resize', listener)
  return () => window.removeEventListener('resize', listener)
}

export function useWidth() {
  return useSyncExternalStore(subscribeToSize, () => window.innerWidth)
}

function subscribeToNetwork(listener) {
  window.addEventListener('online', listener)
  window.addEventListener('offline', listener)
  return () => {
    window.removeEventListener('online', listener)
    window.removeEventListener('offline', listener)
  }
}

export function useOnline() {
  return useSyncExternalStore(subscribeToNetwork, () => navigator.onLine)
}
~~~

عندك [[useOnline]] قديمة بـ [[useState]] و [[useEffect]]؟ بدّل اللي جواها بس. ولا component بينادي عليها هيتغير. دي فايدة الـ hook.

---

## ٣. غلطتين هتقابلهم

### [[getSnapshot]] بترجّع حاجة جديدة كل مرة

عايز الكشوفات بس، فكتبت [[filter]] جواها:

~~~react 100 crash App.jsx
import { useSyncExternalStore } from 'react'
import { getItems, subscribe } from './cart'

export default function App() {
  const visits = useSyncExternalStore(subscribe, () => getItems().filter(name => name === 'كشف'))
  return <h3>كشوفات: {visits.length}</h3>
}
//// cart.js
const items = ['كشف', 'تنضيف', 'كشف']

export const getItems = () => items
export const subscribe = () => () => {}
~~~

~~~text الـ Console
The result of getSnapshot should be cached to avoid an infinite loop
~~~

[[filter]] بترجّع array جديدة، فـ React شايفة قيمة جديدة، فترسم، فتقرا، فتلاقي جديدة. وبعدها الصفحة بتقع بـ [[Maximum update depth exceeded]].

رجّع القيمة المخزّنة زي ما هي، واحسب وقت الرسم:

~~~jsx
const items = useSyncExternalStore(subscribe, getItems)
const visits = items.filter(name => name === 'كشف')
~~~

رقم أو نص مفيش معاه المشكلة: [[() => getItems().length]] سليمة، وبترسم لما العدد يتغير بس.

### [[subscribe]] جوه الـ component

~~~react 130 App.jsx
import { useState, useSyncExternalStore } from 'react'

export default function App() {
  const [note, setNote] = useState('')

  function subscribe(listener) {
    console.log('اشتراك')
    window.addEventListener('resize', listener)
    return () => {
      console.log('إلغاء')
      window.removeEventListener('resize', listener)
    }
  }

  const width = useSyncExternalStore(subscribe, () => window.innerWidth)

  return <label>{width} <input value={note} onChange={e => setNote(e.target.value)} /></label>
}
~~~

كل حرف: إلغاء، واشتراك. دالة جديدة كل رسمة، فـ React بتشترك من جديد. مع [[resize]] مش هتحس، ومع خط لسيرفر هتحس. طلّعها برّه. محتاجة prop؟ لفّها بـ [[useCallback]]:

~~~jsx
const subscribe = useCallback(listener => listenTo(room, listener), [room])
~~~

---

## ٤. إمتى؟

| القيمة بتاعة مين؟ | الحل |
| --- | ---|
| component واللي تحته | [[useState]] |
| جزء كامل من الشجرة | reducer و context |
| المتصفح | [[useSyncExternalStore]] في hook |
| store برّه React | [[useSyncExternalStore]]، أو مكتبة مبنية عليها: درس «Zustand» |

الـ store العادي عام: واحد للصفحة كلها. حجزين جنب بعض محتاجين [[useState]] أو provider لكل واحد.

---

## الخلاصة

- [[subscribe]] تبلّغ وترجّع الإلغاء، و [[getSnapshot]] تقرا.
- [[getSnapshot]] ترجّع نفس القيمة طول ما مفيش جديد.
- [[subscribe]] برّه الـ component، أو في [[useCallback]].
- غلّفها في hook باسم اللي بيرجع منها.

---

## للرجوع: التفاصيل

### [[useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot?)]]

- بترجّع اللي [[getSnapshot]] رجّعته.
- **[[getServerSnapshot]]:** القيمة وقت الرسم على السيرفر، لأن مفيش هناك [[window]]. من غيرها السيرفر بيرمي [[Missing getServerSnapshot]] (جربناها بـ [[renderToString]]). ولازم ترجّع نفس القيمة على السيرفر وفي أول رسمة في المتصفح. درس «hydration mismatch».

### من الـ docs: ٣ حدود

- القيمة متتعدّلش في مكانها: [[items.push()]] بترجّع نفس الـ array، فـ React تقول مفيش جديد.
- رسمة جاية من store مبتتأجلش: حتى جوه Transition بتترسم على طول.
- متخليهاش تقرر حاجة بتستنى تحميل، زي component بـ [[lazy]] أو [[use(promise)]] على حسب القيمة: مع كل تغيير الجزء اللي ظاهر يختفي ويبان مكانه الـ fallback.`,
          lines: [
            R`هات الـ hook ده لوحده، من غير [[useState]].`,
            R`القيمة، برّه أي component.`,
            R`اللي عايزين يعرفوا بالتغيير.`,
            R`أي كود يقدر يناديها.`,
            R`غيّر القيمة الأول، وبعدها بلّغ.`,
            R`نادي كل واحد من المشتركين.`,
            R`قفلة [[add]].`,
            R`React بتناديها وتبعتلها دالة تبلّغها بيها.`,
            R`سجّل الدالة دي مع الباقيين.`,
            R`ورجّع اللي يشيلها، لما الـ component يمشي.`,
            R`قفلة [[subscribe]].`,
            R`component بيعرض العدد من الـ store.`,
            R`اعرف بالتغيير منين، واقرا إيه.`,
            R`بتتعرض زي أي قيمة عادية.`,
            R`قفلة [[Badge]].`,
            R`من غير state ولا provider.`,
            R`الاتنين نفس الرقم دايمًا.`,
            R`قفلة الـ component.`
          ],
          practice: [
            { lvl: "سريع", t: R`**state، ولا context، ولا [[useSyncExternalStore]]، ولا ولا حاجة؟** (من قسم ٤)

1. خانة بحث في صفحة.
2. الثيم، وبيتغير من زرار في الهيدر.
3. الموبايل متصل ولا لأ.
4. عدد الحجوزات، وعندك [[visits]] في state.
5. لعبة قديمة مكتوبة من غير React، وعايز النقط في الهيدر. عندها [[game.onScore(fn)]] و [[game.score]].`,
              done: R`٥ اختيارات. وللخامسة اكتب [[subscribe]] و [[getSnapshot]].`,
              sol: R`| | |
|---|---|
| 1 | [[useState]] |
| 2 | [[useState]] فوق، و context |
| 3 | [[useSyncExternalStore]] في [[useOnline]] |
| 4 | ولا حاجة: [[visits.length]] |
| 5 | [[useSyncExternalStore]] |

~~~js
function subscribe(listener) {
  return game.onScore(listener)
}

const score = useSyncExternalStore(subscribe, () => game.score)
~~~

لو [[game.onScore]] مبترجّعش دالة إلغاء، رجّع انت واحدة بـ [[game.offScore(listener)]] أو اللي زيها.

**الغلطة الشائعة:** store عام لكل حاجة. التانية محتاجة React بس، ومش محتاجة تعيش برّه.` },
            { lvl: "تطبيق", t: R`**الطابور بيتحرك، والشاشة واقفة.** [[queue.js]] فيه القيمة وبيغيّرها، ومحدش بيبلّغ React. زوّد [[subscribe]]، وخلّي [[Board]] و [[Next]] يقروا بـ [[useSyncExternalStore]]. (من قسم ١)`,
              done: R`الزرارين بيحرّكوا السطرين مع بعض. وأي كود ينادي [[join]] من برّه React بيبان كمان.`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { callNext, getWaiting, join } from './queue'

function Board() {
  const waiting = getWaiting()
  return <h3>مستنيين: {waiting.length}</h3>
}

function Next() {
  const waiting = getWaiting()
  return <p>اللي عليه الدور: {waiting[0] ?? 'مفيش حد'}</p>
}

export default function App() {
  return (
    <main>
      <Board />
      <Next />
      <button onClick={() => join('هبة')}>هبة وصلت</button> <button onClick={callNext}>نادي اللي بعده</button>
    </main>
  )
}
//// queue.js
let waiting = ['سلمى', 'كريم']

function change(next) {
  waiting = next
}

export const join = name => change([...waiting, name])
export const callNext = () => change(waiting.slice(1))
export const getWaiting = () => waiting`,
                checks: [
                  { say: R`«هبة وصلت» بتزوّد العدد`, run: R`const n = () => +text('h3').match(/\d+/)[0], a = n(); await click($$('button')[0]); return n() === a + 1` },
                  { say: R`«نادي اللي بعده» بيغيّر السطرين`, run: R`const n = () => +text('h3').match(/\d+/)[0], a = n(); await click($$('button')[1]); return n() === a - 1 && text('p').includes('كريم')` },
                  { say: R`ولما الطابور يفضى: «مفيش حد»`, run: R`for (let i = 0; i < 4; i++) await click($$('button')[1]); return text('h3').includes('0') && text('p').includes('مفيش حد')` },
                  { say: R`نداء من برّه React بيبان على طول`, run: R`const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; const q = exports('queue'); await go(() => q.callNext()); const a = text('p').includes('كريم'); await go(() => q.join('منى')); return a && text('h3').includes('2')` },
                  { say: R`تغيير حصل قبل ما الاشتراك يتركّب بيبان`, run: R`const q = exports('queue'); let done = false; const r = await render(el('div', null, el('Board'), el('i', { ref: n => { if (n && !done) { done = true; q.join('منى') } } }))); return done && text(r).includes('3')` },
                  { say: R`[[subscribe]] بترجّع إلغاء شغال`, run: R`const q = exports('queue'); let n = 0; if (!q.subscribe) throw new Error('مفيش subscribe طالعة من queue.js'); const stop = q.subscribe(() => n++); if (typeof stop !== 'function') throw new Error('subscribe المفروض ترجّع دالة تلغي'); q.join('أ'); const a = n; stop(); q.join('ب'); return a === 1 && n === 1` },
                  { say: R`محدش بيبص كل شوية`, run: R`const si = window.setInterval, raf = window.requestAnimationFrame; let n = 0; window.setInterval = (...a) => { n++; return si(...a) }; try { await remount(); return n === 0 && text('h3').includes('2') } finally { window.setInterval = si; window.requestAnimationFrame = raf }` }
                ],
                bad: [
                  { why: "نسي يبلّغ", code: R`import { useSyncExternalStore } from 'react'
import { callNext, getWaiting, join, subscribe } from './queue'

function Board() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <h3>مستنيين: {waiting.length}</h3>
}

function Next() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <p>اللي عليه الدور: {waiting[0] ?? 'مفيش حد'}</p>
}

export default function App() {
  return (
    <main>
      <Board />
      <Next />
      <button onClick={() => join('هبة')}>هبة وصلت</button> <button onClick={callNext}>نادي اللي بعده</button>
    </main>
  )
}
//// queue.js
let waiting = ['سلمى', 'كريم']
const listeners = new Set()

function change(next) {
  waiting = next
}

export const join = name => change([...waiting, name])
export const callNext = () => change(waiting.slice(1))
export const getWaiting = () => waiting

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}` },
                  { why: "[[push]] في نفس الـ array", code: R`import { useSyncExternalStore } from 'react'
import { callNext, getWaiting, join, subscribe } from './queue'

function Board() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <h3>مستنيين: {waiting.length}</h3>
}

function Next() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <p>اللي عليه الدور: {waiting[0] ?? 'مفيش حد'}</p>
}

export default function App() {
  return (
    <main>
      <Board />
      <Next />
      <button onClick={() => join('هبة')}>هبة وصلت</button> <button onClick={callNext}>نادي اللي بعده</button>
    </main>
  )
}
//// queue.js
let waiting = ['سلمى', 'كريم']
const listeners = new Set()

function change(next) {
  waiting = next
  listeners.forEach(listener => listener())
}

export const join = name => { waiting.push(name); change(waiting) }
export const callNext = () => change(waiting.slice(1))
export const getWaiting = () => waiting

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}` },
                  { why: "[[useState]] واشتراك في effect: اللي اتغير بين الرسمة والاشتراك بيضيع", code: R`import { useEffect, useState } from 'react'
import { callNext, getWaiting, join, subscribe } from './queue'

function useWaiting() {
  const [waiting, setWaiting] = useState(getWaiting)
  useEffect(() => subscribe(() => setWaiting(getWaiting())), [])
  return waiting
}

function Board() {
  const waiting = useWaiting()
  return <h3>مستنيين: {waiting.length}</h3>
}

function Next() {
  const waiting = useWaiting()
  return <p>اللي عليه الدور: {waiting[0] ?? 'مفيش حد'}</p>
}

export default function App() {
  return (
    <main>
      <Board />
      <Next />
      <button onClick={() => join('هبة')}>هبة وصلت</button> <button onClick={callNext}>نادي اللي بعده</button>
    </main>
  )
}
//// queue.js
let waiting = ['سلمى', 'كريم']
const listeners = new Set()

function change(next) {
  waiting = next
  listeners.forEach(listener => listener())
}

export const join = name => change([...waiting, name])
export const callNext = () => change(waiting.slice(1))
export const getWaiting = () => waiting

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}` },
                  { why: "مبيرجّعش إلغاء", code: R`import { useSyncExternalStore } from 'react'
import { callNext, getWaiting, join, subscribe } from './queue'

function Board() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <h3>مستنيين: {waiting.length}</h3>
}

function Next() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <p>اللي عليه الدور: {waiting[0] ?? 'مفيش حد'}</p>
}

export default function App() {
  return (
    <main>
      <Board />
      <Next />
      <button onClick={() => join('هبة')}>هبة وصلت</button> <button onClick={callNext}>نادي اللي بعده</button>
    </main>
  )
}
//// queue.js
let waiting = ['سلمى', 'كريم']
const listeners = new Set()

function change(next) {
  waiting = next
  listeners.forEach(listener => listener())
}

export const join = name => change([...waiting, name])
export const callNext = () => change(waiting.slice(1))
export const getWaiting = () => waiting

export function subscribe(listener) {
  listeners.add(listener)
}` },
                  { why: "بيبص كل 100ms", code: R`import { useEffect, useState } from 'react'
import { callNext, getWaiting, join } from './queue'

function Board() {
  const [waiting, setWaiting] = useState(getWaiting)
  useEffect(() => {
    const id = setInterval(() => setWaiting(getWaiting()), 20)
    return () => clearInterval(id)
  }, [])
  return <h3>مستنيين: {waiting.length}</h3>
}

function Next() {
  const [waiting, setWaiting] = useState(getWaiting)
  useEffect(() => {
    const id = setInterval(() => setWaiting(getWaiting()), 20)
    return () => clearInterval(id)
  }, [])
  return <p>اللي عليه الدور: {waiting[0] ?? 'مفيش حد'}</p>
}

export default function App() {
  return (
    <main>
      <Board />
      <Next />
      <button onClick={() => join('هبة')}>هبة وصلت</button> <button onClick={callNext}>نادي اللي بعده</button>
    </main>
  )
}
//// queue.js
let waiting = ['سلمى', 'كريم']

function change(next) {
  waiting = next
}

export const join = name => change([...waiting, name])
export const callNext = () => change(waiting.slice(1))
export const getWaiting = () => waiting` }
                ],
                also: [R`import { useSyncExternalStore } from 'react'
import { callNext, getWaiting, join, subscribe } from './queue'

function Board() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <h3>مستنيين: {waiting.length}</h3>
}

function Next() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <p>اللي عليه الدور: {waiting[0] ?? 'مفيش حد'}</p>
}

export default function App() {
  return (
    <main>
      <Board />
      <Next />
      <button onClick={() => join('هبة')}>هبة وصلت</button> <button onClick={callNext}>نادي اللي بعده</button>
    </main>
  )
}
//// queue.js
let waiting = ['سلمى', 'كريم']
let listeners = []

function change(next) {
  waiting = next
  listeners.forEach(listener => listener())
}

export const join = name => change([...waiting, name])
export const callNext = () => change(waiting.slice(1))
export const getWaiting = () => waiting

export function subscribe(listener) {
  listeners = [...listeners, listener]
  return () => {
    listeners = listeners.filter(l => l !== listener)
  }
}`,
                  R`import { useSyncExternalStore } from 'react'
import { callNext, getWaiting, join, subscribe } from './queue'

function Board() {
  const count = useSyncExternalStore(subscribe, () => getWaiting().length)
  return <h3>مستنيين: {count}</h3>
}

function Next() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <p>اللي عليه الدور: {waiting[0] ?? 'مفيش حد'}</p>
}

export default function App() {
  return (
    <main>
      <Board />
      <Next />
      <button onClick={() => join('هبة')}>هبة وصلت</button> <button onClick={callNext}>نادي اللي بعده</button>
    </main>
  )
}
//// queue.js
let waiting = ['سلمى', 'كريم']
const listeners = new Set()

function change(next) {
  waiting = next
  listeners.forEach(listener => listener())
}

export const join = name => change([...waiting, name])
export const callNext = () => change(waiting.slice(1))
export const getWaiting = () => waiting

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useSyncExternalStore } from 'react'
import { callNext, getWaiting, join, subscribe } from './queue'

function Board() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <h3>مستنيين: {waiting.length}</h3>
}

function Next() {
  const waiting = useSyncExternalStore(subscribe, getWaiting)
  return <p>اللي عليه الدور: {waiting[0] ?? 'مفيش حد'}</p>
}

export default function App() {
  return (
    <main>
      <Board />
      <Next />
      <button onClick={() => join('هبة')}>هبة وصلت</button> <button onClick={callNext}>نادي اللي بعده</button>
    </main>
  )
}
//// queue.js
let waiting = ['سلمى', 'كريم']
const listeners = new Set()

function change(next) {
  waiting = next
  listeners.forEach(listener => listener())
}

export const join = name => change([...waiting, name])
export const callNext = () => change(waiting.slice(1))
export const getWaiting = () => waiting

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
~~~

- [[change]] دالة واحدة بتغيّر وتبلّغ، فمحدش يقدر ينسى التبليغ.
- الترتيب مهم: غيّر، وبعدها بلّغ. لو بلّغت الأول، React هتقرا القديم وتقول مفيش جديد.
- [[useState]] و effect بيعمل [[subscribe]] شكلهم شغالين، بس تغيير حصل بين الرسمة والاشتراك بيضيع. [[useSyncExternalStore]] بتقرا تاني بعد ما تشترك.
- **الغلطة الشائعة:** [[waiting.push(name)]]. بلّغت، و React قرت، ولقت نفس الـ array، فمرسمتش.` },
            { lvl: "تطبيق", t: R`**الصفحة بتقع أول ما تفتح.** اقرا الرسالة في الـ Console، وصلّح [[App.jsx]]. وبعد ما تفتح، «خلص» مش هتعمل حاجة: الغلطة التانية في [[finish]]. (من قسم ٣)`,
              done: R`«فاضل 2 من 3». و«خلص» عند سلمى: «فاضل 1 من 3».`,
              work: { react: true, h: 170, file: "App.jsx",
                start: R`import { useSyncExternalStore } from 'react'
import { finish, getVisits, subscribe } from './visits'

export default function Desk() {
  const { open, total } = useSyncExternalStore(subscribe, () => ({
    open: getVisits().filter(v => !v.isDone),
    total: getVisits().length,
  }))

  return (
    <main>
      <h3>فاضل {open.length} من {total}</h3>
      <ul>
        {open.map(v => <li key={v.id}>{v.name} <button onClick={() => finish(v.id)}>خلص</button></li>)}
      </ul>
    </main>
  )
}
//// visits.js
let visits = [
  { id: 1, name: 'سلمى', isDone: false },
  { id: 2, name: 'كريم', isDone: true },
  { id: 3, name: 'منى', isDone: false },
]
const listeners = new Set()

export const getVisits = () => visits

export function finish(id) {
  visits.find(v => v.id === id).isDone = true
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}`,
                checks: [
                  { say: R`بتفتح: فاضل 2 من 3`, run: R`return /2.*3/.test(text('h3')) && $$('li').length === 2` },
                  { say: R`ولا رسالة حمرا في الـ Console`, run: R`return !!$('h3') && logs('error').length === 0` },
                  { say: R`«خلص» بيشيل صاحبه بس`, run: R`await click($$('li button')[0]); return /1.*3/.test(text('h3')) && $$('li').length === 1 && text('li').includes('منى')` },
                  { say: R`والتغيير من برّه React بيبان`, run: R`const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; await go(() => exports('visits').finish(3)); return /1.*3/.test(text('h3')) && text('li').includes('سلمى')` },
                  { say: R`[[finish]] بتعمل نسخة، ومبتعدّلش القديم`, run: R`const v = exports('visits'), a = v.getVisits(), first = a.find(x => x.id === 1); v.finish(1); return v.getVisits() !== a && first.isDone === false` }
                ],
                bad: [
                  { why: "صلّح القراية، و [[finish]] لسه بتعدّل القديم", code: R`import { useSyncExternalStore } from 'react'
import { finish, getVisits, subscribe } from './visits'

export default function Desk() {
  const visits = useSyncExternalStore(subscribe, getVisits)
  const open = visits.filter(v => !v.isDone)

  return (
    <main>
      <h3>فاضل {open.length} من {visits.length}</h3>
      <ul>
        {open.map(v => <li key={v.id}>{v.name} <button onClick={() => finish(v.id)}>خلص</button></li>)}
      </ul>
    </main>
  )
}
//// visits.js
let visits = [
  { id: 1, name: 'سلمى', isDone: false },
  { id: 2, name: 'كريم', isDone: true },
  { id: 3, name: 'منى', isDone: false },
]
const listeners = new Set()

export const getVisits = () => visits

export function finish(id) {
  visits.find(v => v.id === id).isDone = true
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}` },
                  { why: "array جديدة والعنصر نفسه اتعدّل", code: R`import { useSyncExternalStore } from 'react'
import { finish, getVisits, subscribe } from './visits'

export default function Desk() {
  const visits = useSyncExternalStore(subscribe, getVisits)
  const open = visits.filter(v => !v.isDone)

  return (
    <main>
      <h3>فاضل {open.length} من {visits.length}</h3>
      <ul>
        {open.map(v => <li key={v.id}>{v.name} <button onClick={() => finish(v.id)}>خلص</button></li>)}
      </ul>
    </main>
  )
}
//// visits.js
let visits = [
  { id: 1, name: 'سلمى', isDone: false },
  { id: 2, name: 'كريم', isDone: true },
  { id: 3, name: 'منى', isDone: false },
]
const listeners = new Set()

export const getVisits = () => visits

export function finish(id) {
  visits.find(v => v.id === id).isDone = true
  visits = [...visits]
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}` },
                  { why: "نسخة في [[getVisits]]: نفس الـ loop", code: R`import { useSyncExternalStore } from 'react'
import { finish, getVisits, subscribe } from './visits'

export default function Desk() {
  const visits = useSyncExternalStore(subscribe, getVisits)
  const open = visits.filter(v => !v.isDone)

  return (
    <main>
      <h3>فاضل {open.length} من {visits.length}</h3>
      <ul>
        {open.map(v => <li key={v.id}>{v.name} <button onClick={() => finish(v.id)}>خلص</button></li>)}
      </ul>
    </main>
  )
}
//// visits.js
let visits = [
  { id: 1, name: 'سلمى', isDone: false },
  { id: 2, name: 'كريم', isDone: true },
  { id: 3, name: 'منى', isDone: false },
]
const listeners = new Set()

export const getVisits = () => [...visits]

export function finish(id) {
  visits = visits.map(v => (v.id === id ? { ...v, isDone: true } : v))
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}` },
                  { why: "[[useMemo]] على [[getSnapshot]] مش على النتيجة", code: R`import { useMemo, useSyncExternalStore } from 'react'
import { finish, getVisits, subscribe } from './visits'

export default function Desk() {
  const visits = useSyncExternalStore(subscribe, useMemo(() => () => getVisits().slice(), []))
  const open = visits.filter(v => !v.isDone)

  return (
    <main>
      <h3>فاضل {open.length} من {visits.length}</h3>
      <ul>
        {open.map(v => <li key={v.id}>{v.name} <button onClick={() => finish(v.id)}>خلص</button></li>)}
      </ul>
    </main>
  )
}
//// visits.js
let visits = [
  { id: 1, name: 'سلمى', isDone: false },
  { id: 2, name: 'كريم', isDone: true },
  { id: 3, name: 'منى', isDone: false },
]
const listeners = new Set()

export const getVisits = () => visits

export function finish(id) {
  visits = visits.map(v => (v.id === id ? { ...v, isDone: true } : v))
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}` }
                ],
                also: [R`import { useMemo, useSyncExternalStore } from 'react'
import { finish, getVisits, subscribe } from './visits'

export default function Desk() {
  const visits = useSyncExternalStore(subscribe, getVisits)
  const open = useMemo(() => visits.filter(v => !v.isDone), [visits])

  return (
    <main>
      <h3>فاضل {open.length} من {visits.length}</h3>
      <ul>
        {open.map(v => <li key={v.id}>{v.name} <button onClick={() => finish(v.id)}>خلص</button></li>)}
      </ul>
    </main>
  )
}
//// visits.js
let visits = [
  { id: 1, name: 'سلمى', isDone: false },
  { id: 2, name: 'كريم', isDone: true },
  { id: 3, name: 'منى', isDone: false },
]
const listeners = new Set()

export const getVisits = () => visits

export function finish(id) {
  visits = visits.map(v => (v.id === id ? { ...v, isDone: true } : v))
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}`,
                  R`import { useSyncExternalStore } from 'react'
import { finish, getVisits, subscribe } from './visits'

export default function Desk() {
  const visits = JSON.parse(useSyncExternalStore(subscribe, () => JSON.stringify(getVisits())))
  const open = visits.filter(v => !v.isDone)

  return (
    <main>
      <h3>فاضل {open.length} من {visits.length}</h3>
      <ul>
        {open.map(v => <li key={v.id}>{v.name} <button onClick={() => finish(v.id)}>خلص</button></li>)}
      </ul>
    </main>
  )
}
//// visits.js
let visits = [
  { id: 1, name: 'سلمى', isDone: false },
  { id: 2, name: 'كريم', isDone: true },
  { id: 3, name: 'منى', isDone: false },
]
const listeners = new Set()

export const getVisits = () => visits

export function finish(id) {
  visits = visits.map(v => (v.id === id ? { ...v, isDone: true } : v))
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}`,
                  R`import { useSyncExternalStore } from 'react'
import { finish, getVisits, subscribe } from './visits'

export default function Desk() {
  useSyncExternalStore(subscribe, () => getVisits().filter(v => v.isDone).length)
  const visits = getVisits()
  const open = visits.filter(v => !v.isDone)

  return (
    <main>
      <h3>فاضل {open.length} من {visits.length}</h3>
      <ul>
        {open.map(v => <li key={v.id}>{v.name} <button onClick={() => finish(v.id)}>خلص</button></li>)}
      </ul>
    </main>
  )
}
//// visits.js
let visits = [
  { id: 1, name: 'سلمى', isDone: false },
  { id: 2, name: 'كريم', isDone: true },
  { id: 3, name: 'منى', isDone: false },
]
const listeners = new Set()

export const getVisits = () => visits

export function finish(id) {
  visits = visits.map(v => (v.id === id ? { ...v, isDone: true } : v))
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}`]
              },
              sol: R`~~~react 170 الحل App.jsx
import { useSyncExternalStore } from 'react'
import { finish, getVisits, subscribe } from './visits'

export default function Desk() {
  const visits = useSyncExternalStore(subscribe, getVisits)
  const open = visits.filter(v => !v.isDone)

  return (
    <main>
      <h3>فاضل {open.length} من {visits.length}</h3>
      <ul>
        {open.map(v => <li key={v.id}>{v.name} <button onClick={() => finish(v.id)}>خلص</button></li>)}
      </ul>
    </main>
  )
}
//// visits.js
let visits = [
  { id: 1, name: 'سلمى', isDone: false },
  { id: 2, name: 'كريم', isDone: true },
  { id: 3, name: 'منى', isDone: false },
]
const listeners = new Set()

export const getVisits = () => visits

export function finish(id) {
  visits = visits.map(v => (v.id === id ? { ...v, isDone: true } : v))
  listeners.forEach(listener => listener())
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
~~~

الغلطتين عكس بعض:

| | React بتشوف | النتيجة |
|---|---|---|
| [[getSnapshot]] بتعمل object كل مرة | جديد دايمًا | loop، والصفحة تقع |
| [[finish]] بتعدّل في نفس الـ array | قديم دايمًا | مفيش رسمة |

القاعدة: قيمة جديدة **لما** حاجة تتغير، ونفس القيمة **طول ما** مفيش.

**حل بيعدّي، بس غالي:** [[JSON.stringify]] في [[getSnapshot]]. نصّين زي بعض متساويين، فالـ loop بيقف. بس القايمة كلها بتتحوّل لنص مع كل رسمة وكل تبليغ.

**الغلطة الشائعة:** تصلّح القراية وتسيب [[finish]] بتعدّل في القديم. الصفحة هتفتح، والزرار مش هيعمل حاجة.` },
            { lvl: "تطبيق", t: R`**الخط بيقفل ويفتح مع كل حرف.** [[useWaiting(branch)]] بيشترك في فرع. الكتابة في الملحوظة ملهاش علاقة بالفرع، وبص على الـ Console. صلّح [[useWaiting.js]] بس. (من قسم ٣)`,
              done: R`الكتابة: ولا سطر. «غيّر الفرع»: قفل القديم وفتح الجديد، والعدد 9.`,
              work: { react: true, h: 150, file: "App.jsx",
                start: R`import { useState } from 'react'
import { useWaiting } from './useWaiting'

export default function Screen() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const waiting = useWaiting(branch)

  return (
    <main>
      <h3>{branch}: {waiting} مستنيين</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useWaiting.js
import { useSyncExternalStore } from 'react'
import { countOf, listenTo } from './branches'

export function useWaiting(branch) {
  return useSyncExternalStore(listener => listenTo(branch, listener), () => countOf(branch))
}
//// branches.js helper
const counts = { النخيل: 4, ورد: 9 }
const lines = new Set()

export const countOf = branch => counts[branch]

export function listenTo(branch, listener) {
  const line = { branch, listener }
  lines.add(line)
  console.log('فتح خط', branch)
  return () => {
    lines.delete(line)
    console.log('قفل خط', branch)
  }
}

export function setCount(branch, count) {
  counts[branch] = count
  lines.forEach(line => line.branch === branch && line.listener())
}`,
                checks: [
                  { say: R`الكتابة مبتفتحش خط`, run: R`const a = logs().length; await type('input', 'سلمى'); return a > 0 && $('input').value === 'سلمى' && logs().length === a` },
                  { say: R`تغيير الفرع: قفل القديم وفتح الجديد`, run: R`const a = logs().length; await click('button'); const l = logs().slice(a); return text('h3').includes('9') && l.some(x => x.includes('قفل') && x.includes('النخيل')) && l.at(-1).includes('فتح') && l.at(-1).includes('ورد')` },
                  { say: R`الفرع الجديد وعدده بيبانوا في نفس الرسمة`, run: R`const { useWaiting: u } = exports('useWaiting'), seen = []; const T = ({ b }) => { seen.push(b + ' ' + u(b)); return null }; const box = await render(el(T, { b: 'النخيل' })); await box.set({ b: 'ورد' }); const odd = seen.find(x => x !== 'النخيل 4' && x !== 'ورد 9'); if (odd) throw new Error('اترسمت مرة: ' + odd); return seen.includes('ورد 9')` },
                  { say: R`عدد الفرع المفتوح بيتحدّث`, run: R`const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; await go(() => exports('branches').setCount('النخيل', 6)); const a = text('h3').includes('6'); await click('button'); await go(() => exports('branches').setCount('ورد', 12)); return a && text('h3').includes('12')` },
                  { say: R`مفيش خط بيفضل بعد ما الشاشة تتشال`, run: R`await click('button'); await unmount(); const l = logs(); return l.filter(x => x.includes('فتح')).length === l.filter(x => x.includes('قفل')).length && l.length > 1` }
                ],
                bad: [
                  { why: "array فاضية: لسه بيسمع الفرع القديم", code: R`import { useState } from 'react'
import { useWaiting } from './useWaiting'

export default function Screen() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const waiting = useWaiting(branch)

  return (
    <main>
      <h3>{branch}: {waiting} مستنيين</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useWaiting.js
import { useCallback, useSyncExternalStore } from 'react'
import { countOf, listenTo } from './branches'

export function useWaiting(branch) {
  const subscribe = useCallback(listener => listenTo(branch, listener), [])
  return useSyncExternalStore(subscribe, () => countOf(branch))
}
//// branches.js helper
const counts = { النخيل: 4, ورد: 9 }
const lines = new Set()

export const countOf = branch => counts[branch]

export function listenTo(branch, listener) {
  const line = { branch, listener }
  lines.add(line)
  console.log('فتح خط', branch)
  return () => {
    lines.delete(line)
    console.log('قفل خط', branch)
  }
}

export function setCount(branch, count) {
  counts[branch] = count
  lines.forEach(line => line.branch === branch && line.listener())
}` },
                  { why: "برّه الـ hook، وبفرع ثابت", code: R`import { useState } from 'react'
import { useWaiting } from './useWaiting'

export default function Screen() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const waiting = useWaiting(branch)

  return (
    <main>
      <h3>{branch}: {waiting} مستنيين</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useWaiting.js
import { useCallback, useSyncExternalStore } from 'react'
import { countOf, listenTo } from './branches'

const subscribe = listener => listenTo('النخيل', listener)

export function useWaiting(branch) {
  return useSyncExternalStore(subscribe, () => countOf(branch))
}
//// branches.js helper
const counts = { النخيل: 4, ورد: 9 }
const lines = new Set()

export const countOf = branch => counts[branch]

export function listenTo(branch, listener) {
  const line = { branch, listener }
  lines.add(line)
  console.log('فتح خط', branch)
  return () => {
    lines.delete(line)
    console.log('قفل خط', branch)
  }
}

export function setCount(branch, count) {
  counts[branch] = count
  lines.forEach(line => line.branch === branch && line.listener())
}` },
                  { why: "[[useState]] و effect: أول رسمة فيها الفرع الجديد بعدد القديم", code: R`import { useState } from 'react'
import { useWaiting } from './useWaiting'

export default function Screen() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const waiting = useWaiting(branch)

  return (
    <main>
      <h3>{branch}: {waiting} مستنيين</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useWaiting.js
import { useEffect, useState } from 'react'
import { countOf, listenTo } from './branches'

export function useWaiting(branch) {
  const [count, setCount] = useState(() => countOf(branch))

  useEffect(() => {
    const update = () => setCount(countOf(branch))
    update()
    return listenTo(branch, update)
  }, [branch])

  return count
}
//// branches.js helper
const counts = { النخيل: 4, ورد: 9 }
const lines = new Set()

export const countOf = branch => counts[branch]

export function listenTo(branch, listener) {
  const line = { branch, listener }
  lines.add(line)
  console.log('فتح خط', branch)
  return () => {
    lines.delete(line)
    console.log('قفل خط', branch)
  }
}

export function setCount(branch, count) {
  counts[branch] = count
  lines.forEach(line => line.branch === branch && line.listener())
}` },
                  { why: "من غير إلغاء", code: R`import { useState } from 'react'
import { useWaiting } from './useWaiting'

export default function Screen() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const waiting = useWaiting(branch)

  return (
    <main>
      <h3>{branch}: {waiting} مستنيين</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useWaiting.js
import { useCallback, useSyncExternalStore } from 'react'
import { countOf, listenTo } from './branches'

export function useWaiting(branch) {
  const subscribe = useCallback(listener => { listenTo(branch, listener); return () => {} }, [branch])
  return useSyncExternalStore(subscribe, () => countOf(branch))
}
//// branches.js helper
const counts = { النخيل: 4, ورد: 9 }
const lines = new Set()

export const countOf = branch => counts[branch]

export function listenTo(branch, listener) {
  const line = { branch, listener }
  lines.add(line)
  console.log('فتح خط', branch)
  return () => {
    lines.delete(line)
    console.log('قفل خط', branch)
  }
}

export function setCount(branch, count) {
  counts[branch] = count
  lines.forEach(line => line.branch === branch && line.listener())
}` },
                  { why: "[[useCallback]] على [[getSnapshot]] بس", code: R`import { useState } from 'react'
import { useWaiting } from './useWaiting'

export default function Screen() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const waiting = useWaiting(branch)

  return (
    <main>
      <h3>{branch}: {waiting} مستنيين</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useWaiting.js
import { useCallback, useSyncExternalStore } from 'react'
import { countOf, listenTo } from './branches'

export function useWaiting(branch) {
  const getSnapshot = useCallback(() => countOf(branch), [branch])
  return useSyncExternalStore(listener => listenTo(branch, listener), getSnapshot)
}
//// branches.js helper
const counts = { النخيل: 4, ورد: 9 }
const lines = new Set()

export const countOf = branch => counts[branch]

export function listenTo(branch, listener) {
  const line = { branch, listener }
  lines.add(line)
  console.log('فتح خط', branch)
  return () => {
    lines.delete(line)
    console.log('قفل خط', branch)
  }
}

export function setCount(branch, count) {
  counts[branch] = count
  lines.forEach(line => line.branch === branch && line.listener())
}` }
                ],
                also: [R`import { useState } from 'react'
import { useWaiting } from './useWaiting'

export default function Screen() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const waiting = useWaiting(branch)

  return (
    <main>
      <h3>{branch}: {waiting} مستنيين</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useWaiting.js
import { useMemo, useSyncExternalStore } from 'react'
import { countOf, listenTo } from './branches'

export function useWaiting(branch) {
  const subscribe = useMemo(() => listener => listenTo(branch, listener), [branch])
  return useSyncExternalStore(subscribe, () => countOf(branch))
}
//// branches.js helper
const counts = { النخيل: 4, ورد: 9 }
const lines = new Set()

export const countOf = branch => counts[branch]

export function listenTo(branch, listener) {
  const line = { branch, listener }
  lines.add(line)
  console.log('فتح خط', branch)
  return () => {
    lines.delete(line)
    console.log('قفل خط', branch)
  }
}

export function setCount(branch, count) {
  counts[branch] = count
  lines.forEach(line => line.branch === branch && line.listener())
}`,
                  R`import { useState } from 'react'
import { useWaiting } from './useWaiting'

export default function Screen() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const waiting = useWaiting(branch)

  return (
    <main>
      <h3>{branch}: {waiting} مستنيين</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useWaiting.js
import { useCallback, useSyncExternalStore } from 'react'
import { countOf, listenTo } from './branches'

export function useWaiting(branch) {
  const subscribe = useCallback(listener => listenTo(branch, listener), [branch])
  const getSnapshot = useCallback(() => countOf(branch), [branch])
  return useSyncExternalStore(subscribe, getSnapshot)
}
//// branches.js helper
const counts = { النخيل: 4, ورد: 9 }
const lines = new Set()

export const countOf = branch => counts[branch]

export function listenTo(branch, listener) {
  const line = { branch, listener }
  lines.add(line)
  console.log('فتح خط', branch)
  return () => {
    lines.delete(line)
    console.log('قفل خط', branch)
  }
}

export function setCount(branch, count) {
  counts[branch] = count
  lines.forEach(line => line.branch === branch && line.listener())
}`]
              },
              sol: R`~~~react 150 الحل App.jsx
import { useState } from 'react'
import { useWaiting } from './useWaiting'

export default function Screen() {
  const [branch, setBranch] = useState('النخيل')
  const [note, setNote] = useState('')
  const waiting = useWaiting(branch)

  return (
    <main>
      <h3>{branch}: {waiting} مستنيين</h3>
      <button onClick={() => setBranch(branch === 'ورد' ? 'النخيل' : 'ورد')}>غيّر الفرع</button>{' '}
      <input aria-label="ملحوظة" value={note} onChange={e => setNote(e.target.value)} />
    </main>
  )
}
//// useWaiting.js
import { useCallback, useSyncExternalStore } from 'react'
import { countOf, listenTo } from './branches'

export function useWaiting(branch) {
  const subscribe = useCallback(listener => listenTo(branch, listener), [branch])
  return useSyncExternalStore(subscribe, () => countOf(branch))
}
//// branches.js helper
const counts = { النخيل: 4, ورد: 9 }
const lines = new Set()

export const countOf = branch => counts[branch]

export function listenTo(branch, listener) {
  const line = { branch, listener }
  lines.add(line)
  console.log('فتح خط', branch)
  return () => {
    lines.delete(line)
    console.log('قفل خط', branch)
  }
}

export function setCount(branch, count) {
  counts[branch] = count
  lines.forEach(line => line.branch === branch && line.listener())
}
~~~

[[subscribe]] محتاجة [[branch]]، فمينفعش تطلع برّه. [[useCallback]] بتسيبها نفس الدالة لحد ما الفرع يتغير، وساعتها دالة جديدة معناها خط جديد، وده اللي عايزينه.

[[getSnapshot]] ممكن تبقى دالة جديدة كل رسمة عادي. React بتقارن **اللي بترجّعه**، مش الدالة.

ولو رجعت لـ [[useState]] و effect؟ الخط هيثبت برضه، بس أول رسمة بعد «غيّر الفرع» هتقول «ورد: 4»: العنوان اتغير، والعدد لسه مستني الـ effect.

**الغلطة الشائعة:** array فاضية. الـ Console هدي، والشاشة بتسمع فرع محدش فاتحه.` },
            { lvl: "تحدي", t: R`**نسختين من نفس القيمة.** الزرار بيقول 3، والسطر تحته بيقول 1، مع إن الاتنين [[useStored('people')]]. اكتب [[useStored]] بحيث التخزين هو الأصل الوحيد: من غير [[useState]]، وكل اللي على نفس المفتاح يتحرك مع بعض، والتابات التانية كمان. و [[setPeople]] تاخد قيمة أو دالة، زي [[useState]]. (من قسم ١ و ٣)`,
              done: R`الزرار والسطر رقم واحد دايمًا، وبعد «شغّل» كمان. وتاب تاني غيّر [[staff]]: الاسم بيتغير.`,
              work: { react: true, h: 130, file: "App.jsx",
                start: R`import { useStored } from './useStored'

function Counter() {
  const [people, setPeople] = useStored('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}

function Summary() {
  const [people] = useStored('people', 1)
  const [staff] = useStored('staff', { name: 'هبة' })
  return <p>{people} فرد، على الاستقبال {staff.name}</p>
}

export default function App() {
  return <main><Counter /><Summary /></main>
}
//// useStored.js
import { useState } from 'react'

export function useStored(key, initial) {
  const [value, setValue] = useState(initial)
  return [value, setValue]
}`,
                checks: [
                  { say: R`الاتنين بيتحركوا مع بعض`, run: R`const n = s => +text(s).match(/\d+/)[0]; await click('button'); await click('button'); return n('button') === 3 && n('p') === 3` },
                  { say: R`وموجودين بعد الـ refresh`, run: R`await click('button'); await remount(); return text('button').includes('2') && text('p').includes('2')` },
                  { say: R`تغيير من تاب تاني بيبان في الاتنين`, run: R`const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; localStorage.setItem('people', '7'); await go(() => window.dispatchEvent(new StorageEvent('storage', { key: 'people', newValue: '7' }))); return text('button').includes('7') && text('p').includes('7')` },
                  { say: R`object محفوظ شغال من غير loop`, run: R`const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; localStorage.setItem('staff', '{"name":"عمر"}'); await go(() => window.dispatchEvent(new StorageEvent('storage', { key: 'staff', newValue: '{"name":"عمر"}' }))); return text('p').includes('عمر') && logs('error').length === 0` },
                  { say: R`[[set]] بدالة: مرتين ورا بعض بيزوّدوا اتنين`, run: R`const { useStored: u } = exports('useStored'); const T = () => { const [n, set] = u('nn', 1); return el('button', { onClick: () => { set(x => x + 1); set(x => x + 1) } }, n) }; const r = await render(el(T)); await click(r.querySelector('button')); return text(r) === '3' && localStorage.getItem('nn') === '3'` },
                  { say: R`من غير [[useState]]`, run: R`return !/\buseState\b/.test(src.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ''))` },
                  { say: R`[[clear()]] بترجّع الابتدائية`, run: R`const go = async f => { const act = component('act'); window.IS_REACT_ACT_ENVIRONMENT = true; try { await act(async () => { f() }) } finally { window.IS_REACT_ACT_ENVIRONMENT = false } }; await click('button'); localStorage.clear(); await go(() => window.dispatchEvent(new StorageEvent('storage', { key: null, newValue: null }))); return text('button').includes('1') && text('p').includes('1') && text('p').includes('هبة')` },
                  { say: R`مفيش listener بيفضل`, run: R`const A = window.addEventListener, R = window.removeEventListener, open = new Set(); window.addEventListener = function (t, f, o) { if (t === 'storage') { open.add(f); o?.signal?.addEventListener('abort', () => open.delete(f)) } return A.call(window, t, f, o) }; window.removeEventListener = function (t, f, o) { if (t === 'storage') open.delete(f); return R.call(window, t, f, o) }; try { await remount(); const n = open.size; await click('button'); await unmount(); return n > 0 && open.size === 0 } finally { window.addEventListener = A; window.removeEventListener = R }` }
                ],
                bad: [
                  { why: "[[JSON.parse]] جوه [[getSnapshot]]: object جديد كل مرة", code: R`import { useStored } from './useStored'

function Counter() {
  const [people, setPeople] = useStored('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}

function Summary() {
  const [people] = useStored('people', 1)
  const [staff] = useStored('staff', { name: 'هبة' })
  return <p>{people} فرد، على الاستقبال {staff.name}</p>
}

export default function App() {
  return <main><Counter /><Summary /></main>
}
//// useStored.js
import { useCallback, useMemo, useSyncExternalStore } from 'react'

const parse = (text, initial) => (text === null ? initial : JSON.parse(text))
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStored(key, initial) {
  const value = useSyncExternalStore(subscribe, () => parse(localStorage.getItem(key), initial))

  const setValue = useCallback(next => {
    const old = parse(localStorage.getItem(key), initial)
    localStorage.setItem(key, JSON.stringify(typeof next === 'function' ? next(old) : next))
    listeners.forEach(listener => listener())
  }, [key, initial])

  return [value, setValue]
}` },
                  { why: "[[set]] بتحفظ اللي جالها وبس: الدالة بتتحفظ [[undefined]]، والصفحة تقع", code: R`import { useStored } from './useStored'

function Counter() {
  const [people, setPeople] = useStored('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}

function Summary() {
  const [people] = useStored('people', 1)
  const [staff] = useStored('staff', { name: 'هبة' })
  return <p>{people} فرد، على الاستقبال {staff.name}</p>
}

export default function App() {
  return <main><Counter /><Summary /></main>
}
//// useStored.js
import { useCallback, useMemo, useSyncExternalStore } from 'react'

const parse = (text, initial) => (text === null ? initial : JSON.parse(text))
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStored(key, initial) {
  const text = useSyncExternalStore(subscribe, () => localStorage.getItem(key))
  const value = useMemo(() => parse(text, initial), [text, initial])

  const setValue = useCallback(next => {
    const old = parse(localStorage.getItem(key), initial)
    localStorage.setItem(key, JSON.stringify(next))
    listeners.forEach(listener => listener())
  }, [key, initial])

  return [value, setValue]
}` },
                  { why: "بيسمع [[storage]] بس: الكود اللي هنا ميسمعش نفسه", code: R`import { useStored } from './useStored'

function Counter() {
  const [people, setPeople] = useStored('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}

function Summary() {
  const [people] = useStored('people', 1)
  const [staff] = useStored('staff', { name: 'هبة' })
  return <p>{people} فرد، على الاستقبال {staff.name}</p>
}

export default function App() {
  return <main><Counter /><Summary /></main>
}
//// useStored.js
import { useCallback, useMemo, useSyncExternalStore } from 'react'

const parse = (text, initial) => (text === null ? initial : JSON.parse(text))
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStored(key, initial) {
  const text = useSyncExternalStore(subscribe, () => localStorage.getItem(key))
  const value = useMemo(() => parse(text, initial), [text, initial])

  const setValue = useCallback(next => {
    const old = parse(localStorage.getItem(key), initial)
    localStorage.setItem(key, JSON.stringify(typeof next === 'function' ? next(old) : next))
  }, [key, initial])

  return [value, setValue]
}` },
                  { why: "مبيسمعش التابات التانية", code: R`import { useStored } from './useStored'

function Counter() {
  const [people, setPeople] = useStored('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}

function Summary() {
  const [people] = useStored('people', 1)
  const [staff] = useStored('staff', { name: 'هبة' })
  return <p>{people} فرد، على الاستقبال {staff.name}</p>
}

export default function App() {
  return <main><Counter /><Summary /></main>
}
//// useStored.js
import { useCallback, useMemo, useSyncExternalStore } from 'react'

const parse = (text, initial) => (text === null ? initial : JSON.parse(text))
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStored(key, initial) {
  const text = useSyncExternalStore(subscribe, () => localStorage.getItem(key))
  const value = useMemo(() => parse(text, initial), [text, initial])

  const setValue = useCallback(next => {
    const old = parse(localStorage.getItem(key), initial)
    localStorage.setItem(key, JSON.stringify(typeof next === 'function' ? next(old) : next))
    listeners.forEach(listener => listener())
  }, [key, initial])

  return [value, setValue]
}` },
                  { why: "[[useState]] واشتراك: كل واحد بنسخته", code: R`import { useStored } from './useStored'

function Counter() {
  const [people, setPeople] = useStored('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}

function Summary() {
  const [people] = useStored('people', 1)
  const [staff] = useStored('staff', { name: 'هبة' })
  return <p>{people} فرد، على الاستقبال {staff.name}</p>
}

export default function App() {
  return <main><Counter /><Summary /></main>
}
//// useStored.js
import { useCallback, useEffect, useState } from 'react'

const parse = (text, initial) => (text === null ? initial : JSON.parse(text))
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStored(key, initial) {
  const [value, setLocal] = useState(() => JSON.parse(localStorage.getItem(key)) ?? initial)
  useEffect(() => {
    const read = () => setLocal(JSON.parse(localStorage.getItem(key)) ?? initial)
    window.addEventListener('storage', read)
    return () => window.removeEventListener('storage', read)
  }, [key])

  const setValue = useCallback(next => {
    const old = parse(localStorage.getItem(key), initial)
    localStorage.setItem(key, JSON.stringify(typeof next === 'function' ? next(old) : next))
    setLocal(parse(localStorage.getItem(key), initial))
  }, [key, initial])

  return [value, setValue]
}` }
                ],
                also: [R`import { useStored } from './useStored'

function Counter() {
  const [people, setPeople] = useStored('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}

function Summary() {
  const [people] = useStored('people', 1)
  const [staff] = useStored('staff', { name: 'هبة' })
  return <p>{people} فرد، على الاستقبال {staff.name}</p>
}

export default function App() {
  return <main><Counter /><Summary /></main>
}
//// useStored.js
import { useCallback, useMemo, useSyncExternalStore } from 'react'

const parse = (text, initial) => (text === null ? initial : JSON.parse(text))
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStored(key, initial) {
  const text = useSyncExternalStore(subscribe, () => localStorage.getItem(key))
  const value = parse(text, initial)

  const setValue = useCallback(next => {
    const old = parse(localStorage.getItem(key), initial)
    localStorage.setItem(key, JSON.stringify(typeof next === 'function' ? next(old) : next))
    listeners.forEach(listener => listener())
  }, [key, initial])

  return [value, setValue]
}`,
                  R`import { useStored } from './useStored'

function Counter() {
  const [people, setPeople] = useStored('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}

function Summary() {
  const [people] = useStored('people', 1)
  const [staff] = useStored('staff', { name: 'هبة' })
  return <p>{people} فرد، على الاستقبال {staff.name}</p>
}

export default function App() {
  return <main><Counter /><Summary /></main>
}
//// useStored.js
import { useCallback, useMemo, useSyncExternalStore } from 'react'

const parse = (text, initial) => (text === null ? initial : JSON.parse(text))
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStored(key, initial) {
  const text = useSyncExternalStore(subscribe, () => localStorage.getItem(key))
  const value = useMemo(() => parse(text, initial), [text, initial])

  const setValue = useCallback(next => {
    const old = parse(localStorage.getItem(key), initial)
    localStorage.setItem(key, JSON.stringify(typeof next === 'function' ? next(old) : next))
    window.dispatchEvent(new StorageEvent('storage', { key }))
  }, [key, initial])

  return [value, setValue]
}`]
              },
              sol: R`~~~react 130 الحل App.jsx
import { useStored } from './useStored'

function Counter() {
  const [people, setPeople] = useStored('people', 1)
  return <button onClick={() => setPeople(people + 1)}>{people} فرد</button>
}

function Summary() {
  const [people] = useStored('people', 1)
  const [staff] = useStored('staff', { name: 'هبة' })
  return <p>{people} فرد، على الاستقبال {staff.name}</p>
}

export default function App() {
  return <main><Counter /><Summary /></main>
}
//// useStored.js
import { useCallback, useMemo, useSyncExternalStore } from 'react'

const parse = (text, initial) => (text === null ? initial : JSON.parse(text))
const listeners = new Set()

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useStored(key, initial) {
  const text = useSyncExternalStore(subscribe, () => localStorage.getItem(key))
  const value = useMemo(() => parse(text, initial), [text, initial])

  const setValue = useCallback(next => {
    const old = parse(localStorage.getItem(key), initial)
    localStorage.setItem(key, JSON.stringify(typeof next === 'function' ? next(old) : next))
    listeners.forEach(listener => listener())
  }, [key, initial])

  return [value, setValue]
}
~~~

- [[getSnapshot]] بترجّع **النص**. نفس النص يعني [[Object.is]] تقول مفيش جديد. والـ [[JSON.parse]] برّه، وقت الرسم.
- [[storage]] بيوصل للتابات التانية بس، فمحتاجين [[listeners]] للي في نفس الصفحة.
- [[next(old)]]: من غيرها، [[setPeople(n => n + 1)]] بتحفظ كلمة [[undefined]]، والصفحة تقع كل ما تفتح. و [[old]] بتتقري من التخزين، فمرتين ورا بعض بيتحسبوا صح.
- ناقص هنا [[try]] والفحص من الدرس اللي فات. زوّدهم قبل ما تستخدمه في مشروع.

الأول [[useLocalStorage]]، والتاني [[useStored]]:

| | الأول | التاني |
|---|---|---|
| الأصل | الـ state | التخزين |
| مكانين بنفس المفتاح | كل واحد بنسخته | واحد |
| فتح الصفحة بيكتب؟ | لأ، [[saved]] بتمنعه | لأ، مفيش effect أصلًا |
| التخزين ممنوع | الصفحة شغالة | محتاج قيمة احتياطي |` }
          ],
          sol: R`[[count]] بيزيد، والشاشة واقفة: محدش بلّغ React. رجّع السطر، والتلاتة بيتحركوا مع بعض. و [[add]] متغيرتش: كل [[Badge]] بتسجّل نفسها لما تترسم.`,
          ref: [{ t: "React: useSyncExternalStore", url: "https://react.dev/reference/react/useSyncExternalStore" }, { t: "React: You Might Not Need an Effect (Subscribing to an external store)", url: "https://react.dev/learn/you-might-not-need-an-effect#subscribing-to-an-external-store" }]
        }
      ]
    }
]);
